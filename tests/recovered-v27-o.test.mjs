import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const tmp=mkdtempSync('/tmp/amt-v27-o-');
process.on('exit',()=>rmSync(tmp,{force:true,recursive:true}));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--strict','--skipLibCheck','--outDir',tmp,'src/calculators/expandedV27.ts'])),{cwd:root,timeout:40000});
writeFileSync(join(tmp,'package.json'),' {"type":"commonjs"} ');
const {calculateExpanded,EXPANDED_V27}=createRequire(import.meta.url)(join(tmp,'expandedV27.js'));
const s={d:'score-detsky-riesgo-cardiaco',l:'sledai-2k-actividad-lupus',h:'score-sartorius-hidradenitis-supurativa',f:'riesgo-fractura-corticoides-giop',p:'calculo-potencia-estadistica-post-hoc'};
const defaults=(slug)=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,0]));
const val=(slug,changes)=>calculateExpanded(slug,{...defaults(slug),...changes}).value;

test('Detsky: factores ausentes => 0',()=>assert.equal(val(s.d,{}),0));
test('Detsky: edad mayor, IM reciente, CCS IV, estenosis crítica y urgencia => 65',()=>assert.equal(val(s.d,{older:1,mi:2,angina:4,stenosis:1,emergency:1}),65));
test('Detsky: IM antiguo y edema anterior contabilizados una sola vez',()=>assert.equal(val(s.d,{mi:1,edema:1}),10));
test('Detsky: estados incompatibles/rechazo de NaN',()=>{
 assert.throws(()=>val(s.d,{mi:3}));assert.throws(()=>val(s.d,{older:NaN}));
});

test('SLEDAI: todos ausentes => 0',()=>assert.equal(val(s.l,{}),0));
test('SLEDAI: 24 descriptores positivos => exactamente 105',()=>{
 const d=Object.fromEntries(EXPANDED_V27[s.l].inputs.map(f=>[f.key,1]));
 assert.equal(val(s.l,d),105);assert.equal(EXPANDED_V27[s.l].inputs.length,24);
});
test('SLEDAI: artritis (4) + complemento (2) + anti DNA (2) => 8',()=>assert.equal(val(s.l,{arthritis:1,complement:1,dna:1}),8));
test('SLEDAI: rechaza un descriptor no binario',()=>assert.throws(()=>val(s.l,{arthritis:2})));

test('Sartorius: sin lesiones => 0',()=>assert.equal(val(s.h,{}),0));
test('Sartorius: una región <5 cm, dos nódulos y fístula => 13',()=>assert.equal(val(s.h,{nodules:2,fistulas:1,distance0:2}),13));
test('Sartorius: dos regiones, 2 cicatrices y piel no separada en una => 18',()=>assert.equal(val(s.h,{scars:2,distance0:2,distance1:2,unseparated1:1}),18));
test('Sartorius: no permite zonas sin lesiones o recuentos imposibles',()=>{
 assert.throws(()=>val(s.h,{unseparated0:1}));
 assert.throws(()=>val(s.h,{nodules:2}));
 assert.throws(()=>val(s.h,{distance0:2}));
 assert.throws(()=>val(s.h,{nodules:1.5,distance0:2}));
});

test('GIOP: bajo 2.5 mg -> ajustes 0.8 y 0.65',()=>{
 const a=calculateExpanded(s.f,{age:65,major:20,hip:10,dose:2});
 assert.equal(a.value,16);assert.match(a.secondary,/6\.50/);
});
test('GIOP: 5 mg -> sin cambios; 7.5 mg -> aumenta 15%/20%',()=>{
 assert.equal(val(s.f,{age:65,major:20,hip:10,dose:5}),20);
 const a=calculateExpanded(s.f,{age:65,major:20,hip:10,dose:7.5});
 assert.ok(Math.abs(a.value-23)<1e-9);assert.match(a.secondary,/12\.00/);
});
test('GIOP: sin FRAx inicial o edad <40 no calcula',()=>assert.throws(()=>val(s.f,{age:35,major:20,hip:5,dose:10})));

test('Potencia hipotética: d=0 implica α (aprox)',()=>{
 assert.ok(Math.abs(val(s.p,{n:100,delta:0,alpha:.05})-5)<0.0001);
});
test('Potencia hipotética: cuando aumenta n aumenta potencia',()=>{
 const a=val(s.p,{n:20,delta:.3,alpha:.05}),b=val(s.p,{n:150,delta:.3,alpha:.05});
 assert.ok(a<b);
});
test('Potencia hipotética: d grande, n grande -> 100%',()=>{
 assert.ok(val(s.p,{n:1000,delta:1,alpha:.05})>99.99);
});
test('Potencia hipotética: rechaza alfa no especificada e n no entero',()=>{
 assert.throws(()=>val(s.p,{n:20,delta:.4,alpha:0.02}));
 assert.throws(()=>val(s.p,{n:20.5,delta:.4,alpha:.05}));
});

test('Los 5 motores son accesibles en el registro y tienen fuente',()=>{
 for(const slug of Object.values(s)){
  assert.ok(EXPANDED_V27[slug]);
  assert.match(EXPANDED_V27[slug].source,/^https:\/\//);
  assert.ok(EXPANDED_V27[slug].note.length>50);
 }
});
