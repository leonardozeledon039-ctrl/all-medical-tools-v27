import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AV-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const {EXPANDED_V27,calculateExpanded:calc}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const sR='score-risc-neumonia-pediatrica',sB='score-ballard-edad-gestacional',sA='criterios-sap-sindrome-antifosfolipido',sT='clasificacion-aast-trauma-hepatico-esplenico';
const risc={hospitalized:1,hiv:0,months:3,spo2:95,indrawing:0,wheeze:0,feeds:0,waz:0,hivClass:0};
const aps={entry:1,exclude:1,vte:0,arterial:0,micro:0,preg:0,valve:0,plate:0,lac:0,ab:0};
const trauma={organ:0,capsule:0,laceration:0,lacLength:0,hematoma:0,vascular:0,disruption:0,multiple:0,confirmed:1};
const ballard=Object.fromEntries(EXPANDED_V27[sB].inputs.map(f=>[f.key,0]));
test('AV cuatro motores registrados y con URL de fuente',()=>{
 for(const slug of [sR,sB,sA,sT]){assert.ok(EXPANDED_V27[slug]);assert.ok(EXPANDED_V27[slug].source.startsWith('https://'));assert.ok(EXPANDED_V27[slug].note.length>20)}
});
test('RISC sin VIH, selecciona peor signo respiratorio sin doble suma; bordes Z y SatO2',()=>{
 assert.equal(calc(sR,risc).value,0);
 assert.equal(calc(sR,{...risc,spo2:90,indrawing:1,wheeze:1}).value,1);
 assert.equal(calc(sR,{...risc,spo2:90.01,indrawing:1}).value,2);
 assert.equal(calc(sR,{...risc,spo2:80,feeds:1,waz:-3}).value,6);
 assert.equal(calc(sR,{...risc,waz:-2}).value,1);
 assert.equal(calc(sR,{...risc,waz:-2.99}).value,1);
 assert.equal(calc(sR,{...risc,waz:-3}).value,2);
});
test('RISC con VIH conserva categorías de edad y riesgo HIV',()=>{
 assert.equal(calc(sR,{...risc,hiv:1,months:0,hivClass:2,spo2:90,feeds:1}).value,7);
 assert.equal(calc(sR,{...risc,hiv:1,months:3,hivClass:1,indrawing:1}).value,3);
 assert.equal(calc(sR,{...risc,hiv:1,months:13,hivClass:0,wheeze:1}).value,-1);
 assert.throws(()=>calc(sR,{...risc,hiv:0,hivClass:1}));
 assert.throws(()=>calc(sR,{...risc,hospitalized:0}));
});
test('Ballard convierte totales documentados y bloquea valores fuera de la tabla',()=>{
 assert.equal(calc(sB,ballard).value,24);
 assert.equal(calc(sB,{...ballard,posture:4,square:1}).value,26);
 assert.equal(calc(sB,{...ballard,posture:4,square:4,arm:4,popliteal:5,scarf:4,heel:4}).value,34);
 assert.throws(()=>calc(sB,{...ballard,posture:5}));
 assert.equal(calc(sB,{...ballard,skin:5,lanugo:4,plantar:4,breast:4,ear:4,genitals:4,posture:4,square:4,arm:4,popliteal:5,scarf:4,heel:4}).value,44);
 assert.throws(()=>calc(sB,{...ballard,square:-1,popliteal:-1,scarf:-1,heel:-1,skin:-1,lanugo:-1,plantar:-2,breast:-1,ear:-2,genitals:-1}));
});
test('ACR/EULAR 2023 requiere entrada y umbrales por separado, sin promediar dominios',()=>{
 assert.equal(calc(sA,{...aps,vte:3,ab:4}).value,1);
 assert.equal(calc(sA,{...aps,arterial:2,ab:7}).value,0);
 assert.equal(calc(sA,{...aps,vte:1,arterial:2,lac:1,ab:1}).value,0);
 assert.equal(calc(sA,{...aps,micro:5,lac:5,entry:0}).value,0);
 assert.throws(()=>calc(sA,{...aps,exclude:0,vte:3,ab:7}));
 assert.throws(()=>calc(sA,{...aps,vte:1,ab:2}));
 assert.throws(()=>calc(sA,{...aps}));
});
test('AAST 2018: grados, órgano, regla lesiones múltiples y no asignar grade en sano',()=>{
 assert.equal(calc(sT,{...trauma,capsule:1}).value,1);
 assert.equal(calc(sT,{...trauma,capsule:1,multiple:1}).value,2);
 assert.equal(calc(sT,{...trauma,capsule:3,multiple:1}).value,3);
 assert.equal(calc(sT,{...trauma,vascular:4}).value,4);
 assert.equal(calc(sT,{...trauma,disruption:5}).value,5);
 assert.equal(calc(sT,{...trauma,organ:1,vascular:3}).value,3);
 assert.throws(()=>calc(sT,{...trauma,organ:0,vascular:3}));
 assert.equal(calc(sT,{...trauma,organ:1,laceration:2,lacLength:10}).value,2);
 assert.throws(()=>calc(sT,{...trauma,organ:1,laceration:2,lacLength:10.01}));
 assert.throws(()=>calc(sT,trauma));
 assert.throws(()=>calc(sT,{...trauma,confirmed:0,capsule:3}));
});
test('AV: cada motor rechaza omisiones, NaN, Inf, opciones fuera de enum',()=>{
 for(const [slug,good] of [[sR,risc],[sB,ballard],[sA,{...aps,vte:3,ab:4}],[sT,{...trauma,capsule:1}]]){
  for(const key of Object.keys(good)){
   assert.throws(()=>calc(slug,{...good,[key]:NaN}),slug+key);
   assert.throws(()=>calc(slug,{...good,[key]:Infinity}),slug+key);
   assert.throws(()=>calc(slug,{...good,[key]:-9999}),slug+key);
   const missing={...good};delete missing[key];assert.throws(()=>calc(slug,missing),slug+key);
  }
 }
});
const sP='cied-infection-risk-score',sM='score-malinas-parto-inminente';
const padit={age:70,previous:0,egfr:80,immune:0,procedure:0,eligible:1};
const malinas={parity:0,labor:0,contraction:0,interval:0,rupture:0,urge:0};
test('PADIT Birnie 2019: 0 a 15 y bordes de categorías de edad / filtrado',()=>{
 assert.ok(EXPANDED_V27[sP]);assert.equal(calc(sP,padit).value,0);
 assert.equal(calc(sP,{...padit,age:59,previous:2,egfr:29.9,immune:1,procedure:5}).value,15);
 assert.equal(calc(sP,{...padit,age:60}).value,1);
 assert.equal(calc(sP,{...padit,age:69}).value,1);
 assert.equal(calc(sP,{...padit,egfr:30}).value,0);
 assert.equal(calc(sP,{...padit,egfr:29.999}).value,1);
 assert.throws(()=>calc(sP,{...padit,eligible:0}));
});
test('Malinas 0–10; urgencia si deseo de pujar incluso con puntuación 0',()=>{
 assert.ok(EXPANDED_V27[sM]);assert.equal(calc(sM,malinas).value,0);
 assert.equal(calc(sM,{...malinas,parity:2,labor:2,contraction:2,interval:2,rupture:2}).value,10);
 assert.match(calc(sM,{...malinas,urge:1}).secondary,/Alarma/);
 assert.match(calc(sM,malinas).secondary,/No descarta/);
});
test('PADIT y Malinas: rechazan entradas incompletas, no finitas y fuera de dominio',()=>{
 for(const [slug,good] of [[sP,padit],[sM,malinas]])for(const key of Object.keys(good)){
  for(const value of [NaN,Infinity,-9999])assert.throws(()=>calc(slug,{...good,[key]:value}));
  const d={...good};delete d[key];assert.throws(()=>calc(slug,d));
 }
});
