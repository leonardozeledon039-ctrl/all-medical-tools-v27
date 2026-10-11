import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const tmp=mkdtempSync(join(tmpdir(),'amt-bb-'));
try{execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',tmp,'src/calculators/expandedV27.ts'])),{timeout:60000});writeFileSync(join(tmp,'package.json'),'{"type":"commonjs"}');}catch(e){rmSync(tmp,{recursive:true,force:true});throw e;}
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(tmp,'entry.cjs'))(join(tmp,'expandedV27.js'));
process.on('exit',()=>rmSync(tmp,{recursive:true,force:true}));
const chicago='clasificacion-chicago-motilidad-esofagica',caprini='score-caprini-tromboprofilaxis-quirurgica',crash='score-crash-toxicidad-quimioterapia';
function base(slug){return Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??0]));}
const chicagoData={...base(chicago),verified:1,complete:1,exclude:1,device:0,supIrp:16,uprIrp:13,failed:10,premature:0,ineffective:10,hyper:0,pep:0,ibp:0,symptoms:0,support:0};
const capData={...base(caprini),verified:1,age:75,bmi:42,surgery:2,over2h:1,mobility:0,vteEpisodes:1,thrombophilia:0,femaleEligible:0};
test('Esquema V27-BB conectado con bibliografía y algoritmo',()=>{for(const slug of [chicago,caprini,crash]){assert.ok(EXPANDED_V27[slug]);assert.ok(EXPANDED_V27[slug].source.startsWith('https://'));assert.ok(EXPANDED_V27[slug].note.length>100);}});
test('Chicago 4.0: acalasia I/II/III y umbrales según fabricante y postura',()=>{
 assert.equal(run(chicago,chicagoData).value,1);
 assert.equal(run(chicago,{...chicagoData,pep:2}).value,2);
 assert.equal(run(chicago,{...chicagoData,failed:8,ineffective:8,premature:2}).value,3);
 assert.equal(run(chicago,{...chicagoData,device:1,supIrp:16,uprIrp:13}).value,6); // IRP normal en ambos para Laborie: contractilidad ausente
 assert.equal(run(chicago,{...chicagoData,supIrp:14.99,uprIrp:11.99,failed:10}).value,6);
});
test('Chicago 4.0: EGJOO requiere prueba de soporte y síntomas, no diagnosticar solo con manometría',()=>{
 const e={...chicagoData,failed:2,ineffective:2,ibp:2};
 assert.equal(run(chicago,e).value,4);
 assert.equal(run(chicago,{...e,symptoms:1,support:1}).value,5);
 assert.equal(run(chicago,{...e,symptoms:0,support:1}).value,4);
});
test('Chicago 4.0: umbrales y patrones de motilidad ineficaz',()=>{
 const b={...chicagoData,supIrp:10,uprIrp:8,failed:0,ineffective:8};
 assert.equal(run(chicago,b).value,9);
 assert.equal(run(chicago,{...b,ineffective:7}).value,10);
 assert.equal(run(chicago,{...b,failed:5,ineffective:5}).value,9);
 assert.equal(run(chicago,{...b,ineffective:4}).value,11);
 assert.throws(()=>run(chicago,{...b,failed:8,ineffective:4}));
 assert.throws(()=>run(chicago,{...b,failed:10,premature:1}));
 assert.throws(()=>run(chicago,{...b,complete:0}));
});
test('Caprini 2013: suma multifactores, edad, IMC, cirugía y TEV',()=>{
 assert.equal(run(caprini,capData).value,3+2+1+1+1+3); // edad, cirugía, duración, BMI>25, BMI>40, TEV
 assert.equal(run(caprini,{...base(caprini),verified:1,age:40,bmi:25,surgery:0,mobility:0}).value,0);
 assert.equal(run(caprini,{...base(caprini),verified:1,age:61,bmi:25,surgery:1,mobility:2}).value,5);
 assert.equal(run(caprini,{...base(caprini),verified:1,age:75,bmi:24,surgery:3,mobility:0}).value,8);
 assert.equal(run(caprini,{...capData,estrogen:1,femaleEligible:1}).value,12);
 assert.throws(()=>run(caprini,{...capData,estrogen:1,femaleEligible:0}));
 assert.throws(()=>run(caprini,{...capData,surgery:3,over2h:1}));
 assert.throws(()=>run(caprini,{...capData,surgery:0,over2h:1}));
});

test('CRASH original: H/NH y MAX2 se cuenta UNA vez; no inferir regímenes',()=>{
 const b={...base(crash),verified:1,regimen:1,age:72,dbp:74,iadl:25,ldh:500,ldhUln:618,max2:.6,ecog:3,mmse:28,mna:27};
 assert.equal(run(crash,b).value,12);
 assert.match(run(crash,b).secondary,/hematológico 6\/6/);
 assert.equal(run(crash,{...b,dbp:72,iadl:26,ldh:450,ldhUln:618,max2:0.44,ecog:0,mmse:30,mna:28}).value,0);
 assert.equal(run(crash,{...b,dbp:72,iadl:26,ldh:450,ldhUln:618,max2:.45,ecog:0,mmse:30,mna:28}).value,1);
 assert.equal(run(crash,{...b,ldh:458}).value,10); // no supera límite original 459, conserva los otros 10
 assert.equal(run(crash,{...b,ldh:460}).value,12);
 assert.throws(()=>run(crash,{...b,regimen:0}));
 assert.throws(()=>run(crash,{...b,age:69}));
 assert.throws(()=>run(crash,{...b,ecog:2.5}));
});

test('BB: sin resultado en entradas faltantes, NaN, códigos desconocidos y falta de validación',()=>{
 for(const slug of [chicago,caprini,crash]){
  const d=slug===chicago?chicagoData:slug===caprini?capData:{...base(crash),verified:1,regimen:1,age:70};
  assert.throws(()=>run(slug,{...d,verified:0}));
  for(const f of EXPANDED_V27[slug].inputs){const missing={...d};delete missing[f.key];assert.throws(()=>run(slug,missing),slug+': '+f.key);
   for(const val of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...d,[f.key]:val}));
   if(f.options)assert.throws(()=>run(slug,{...d,[f.key]:-999}));
   else{assert.throws(()=>run(slug,{...d,[f.key]:f.min-1}));assert.throws(()=>run(slug,{...d,[f.key]:f.max+1}));}
  }
 }
});
