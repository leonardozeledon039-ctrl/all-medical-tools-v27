import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const temp=mkdtempSync(join(tmpdir(),'amt-AY-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',temp,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(temp,'package.json'),'{'+'"type":"commonjs"'+'}');
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(temp,'entry.cjs'))(join(temp,'expandedV27.js'));
process.on('exit',()=>rmSync(temp,{recursive:true,force:true}));
const slugs=['rehidratacion-dengue-signos-alarma','modelo-grobman-vbac-tolac','score-snappe-ii-uci-neonatal','score-gupta-mica-riesgo-cardiaco'];
const defaults=(slug)=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min]));
const calculate=(slug,values)=>run(slug,{...defaults(slug),...values});
const [d,v,s,g]=slugs;
test('AY: cuatro motores conectados y las fuentes en HTTPS',()=>{
 for(const slug of slugs){const cfg=EXPANDED_V27[slug];assert.ok(cfg);assert.match(cfg.source,/^https:\/\//);assert.ok(cfg.note.length>150);assert.throws(()=>run(slug,{}));}
});
test('Dengue: grave predomina sobre alarmas; sin signos no produce tratamiento ni descarta enfermedad',()=>{
 assert.equal(calculate(d,{suspected:1}).value,0);
 assert.match(calculate(d,{suspected:1}).secondary,/NO excluye/);
 assert.equal(calculate(d,{suspected:1,abdominal:1}).value,1);
 assert.equal(calculate(d,{suspected:1,hct:1}).value,1);
 assert.equal(calculate(d,{suspected:1,abdominal:1,shock:1}).value,2);
 assert.equal(calculate(d,{suspected:1,bleeding:1}).value,2);
 assert.equal(calculate(d,{suspected:1,organ:1}).value,2);
 assert.throws(()=>calculate(d,{suspected:0,shock:1}));
});
test('Grobman 2021: coeficientes publicados y selección de población',()=>{
 const baseline={age:30,weight:70,height:165,arrest:0,before:0,vbac:0,hypertension:0,single:1,scar:1};
 const w=-5.952-.023*30-.024*70+.056*165;
 assert.ok(Math.abs(calculate(v,baseline).value-100/(1+Math.exp(-w)))<1e-10);
 assert.ok(calculate(v,{...baseline,vbac:1}).value>calculate(v,baseline).value);
 assert.ok(calculate(v,{...baseline,hypertension:1}).value<calculate(v,baseline).value);
 assert.throws(()=>calculate(v,{...baseline,scar:0}));
 assert.throws(()=>calculate(v,{...baseline,single:0}));
 assert.throws(()=>calculate(v,{...baseline,before:1,vbac:1}));
});
test('SNAPPE-II: base cero, ponderación y caso de máximo',()=>{
 assert.equal(calculate(s,{first12:1}).value,0);
 assert.equal(calculate(s,{first12:1,map:19,temp:15,oxygen:28,ph:16,seizures:19,urine:18,apgar:18,weight:17,sga:12}).value,162);
 assert.equal(calculate(s,{first12:1,map:9,weight:10,apgar:18}).value,37);
 assert.throws(()=>calculate(s,{first12:0}));
});
test('Gupta MICA 2011: predictor publicado, gradiente ASA y bloqueo de valoración ausente',()=>{
  const b={age:40,functional:0,asa:2,creatinine:0,procedure:9,confirmed:1};
  const x=-5.25+40*.02-3.29+.59;
  assert.ok(Math.abs(calculate(g,b).value-100/(1+Math.exp(-x)))<1e-12);
  assert.ok(Math.abs(calculate(g,b).value-.08)<.01);
  assert.ok(calculate(g,{...b,asa:4}).value>calculate(g,b).value);
  assert.throws(()=>calculate(g,{...b,confirmed:0}));
});
test('AY: entradas faltantes, NaN, Inf, fuera de rango o selector arbitrario rechazadas',()=>{
 const samples={
 [d]:{suspected:1},
 [v]:{age:30,weight:70,height:165,single:1,scar:1},
 [s]:{first12:1},[g]:{age:40,functional:0,asa:2,creatinine:0,procedure:9,confirmed:1}
 };
 for(const slug of slugs){
  const cfg=EXPANDED_V27[slug],good={...defaults(slug),...samples[slug]};
  assert.ok(Number.isFinite(run(slug,good).value));
  for(const field of cfg.inputs){
   const missing={...good};delete missing[field.key];assert.throws(()=>run(slug,missing));
   for(const bad of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...good,[field.key]:bad}));
   if(field.options)assert.throws(()=>run(slug,{...good,[field.key]:123456}));
   else {assert.throws(()=>run(slug,{...good,[field.key]:field.min-1}));assert.throws(()=>run(slug,{...good,[field.key]:field.max+1}));}
  }
 }
});
