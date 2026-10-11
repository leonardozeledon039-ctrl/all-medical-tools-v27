import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-bc-'));
try {execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:45000});writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');}
catch(e){rmSync(dir,{recursive:true,force:true});throw e;}
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const ids=['score-cas-asma-pediatrico','sindrome-neuroleptico-maligno-gravedad','dosis-levotiroxina-peso-etiologia','toxicidad-anfotericina-b'];
const base=slug=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??0]));
test('Conexión de cuatro motores reales, fuente y limitación por versión',()=>{
 for(const slug of ids){const cfg=EXPANDED_V27[slug];assert.equal(cfg.slug,slug);assert.ok(cfg.source.startsWith('https://'));assert.ok(cfg.note.length>100);}
});
test('CAS Parkin 1996: rango, límite respiratorio y población',()=>{
 const b={...base(ids[0]),verified:1,age:3,rr:39};
 assert.equal(run(ids[0],b).value,0);
 assert.equal(run(ids[0],{...b,rr:40}).value,1);
 assert.equal(run(ids[0],{...b,rr:60}).value,1);
 assert.equal(run(ids[0],{...b,rr:61}).value,2);
 assert.equal(run(ids[0],{...b,rr:61,wheezing:2,indrawing:2,dyspnea:2,ie:2}).value,10);
 assert.throws(()=>run(ids[0],{...b,age:6}));
});
test('Levenson: 3 mayores o 2 mayores y 4 menores; nunca puntaje de gravedad',()=>{
 const b={...base(ids[1]),verified:1};
 assert.equal(run(ids[1],{...b,fever:1,rigidity:1,ck:1}).value,1);
 assert.equal(run(ids[1],{...b,fever:1,rigidity:1,tachy:1,bp:1,rr:1,mental:1}).value,1);
 assert.equal(run(ids[1],{...b,fever:1,rigidity:1,tachy:1,bp:1,rr:1}).value,0);
 assert.equal(run(ids[1],b).value,0);
});
test('Levotiroxina: 1,6 µg/kg únicamente en elegibles, rechaza factores excluyentes',()=>{
 const b={...base(ids[2]),verified:1,age:32,weight:70,indication:1,cvRisk:0,pregnant:0,longstanding:0};
 assert.equal(run(ids[2],b).value,112);
 for(const k of ['cvRisk','pregnant','longstanding']) assert.throws(()=>run(ids[2],{...b,[k]:1}));
 assert.throws(()=>run(ids[2],{...b,age:60}));
});
test('Anfotericina: estadios KDIGO por creatinina y ventana temporal',()=>{
 const b={...base(ids[3]),verified:1,baseline:1,current:1.2,hours:24,k:4.1,mg:1.8};
 assert.equal(run(ids[3],b).value,0);
 assert.equal(run(ids[3],{...b,current:1.3}).value,1);
 assert.equal(run(ids[3],{...b,current:1.5,hours:100}).value,1);
 assert.equal(run(ids[3],{...b,current:2,hours:100}).value,2);
 assert.equal(run(ids[3],{...b,current:3,hours:100}).value,3);
 assert.equal(run(ids[3],{...b,current:1.3,hours:72}).value,0);
 assert.equal(run(ids[3],{...b,baseline:3.8,current:4.2,hours:24}).value,3);
});
test('BC: cada entrada rechaza NaN, ±Infinity, ausentes y fuera de rango',()=>{
 for(const slug of ids){const cfg=EXPANDED_V27[slug];const b={...base(slug),verified:1};
  assert.throws(()=>run(slug,{...b,verified:0}));
  for(const f of cfg.inputs){const missing={...b};delete missing[f.key];assert.throws(()=>run(slug,missing),slug+'/'+f.key);
   for(const val of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...b,[f.key]:val}));
   if(f.options)assert.throws(()=>run(slug,{...b,[f.key]:999}));
   else {assert.throws(()=>run(slug,{...b,[f.key]:f.min-1}));assert.throws(()=>run(slug,{...b,[f.key]:f.max+1}));}
  }
 }
});
