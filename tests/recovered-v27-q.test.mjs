import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url))),dst=mkdtempSync('/tmp/amt-v27-q-');
process.on('exit',()=>rmSync(dst,{force:true,recursive:true}));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--strict','--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dst,'src/calculators/expandedV27.ts'])),{cwd:root,timeout:30000});
writeFileSync(join(dst,'package.json'),' {"type":"commonjs"} ');
const {calculateExpanded}=createRequire(import.meta.url)(join(dst,'expandedV27.js'));
const slug='apache-ii-emergencia-quirurgica';
const baseline={temp:37,map:90,hr:80,rr:16,fio2:.21,oxygen:90,ph:7.4,sodium:140,potassium:4,creatinine:1,arf:0,hct:40,wbc:8,gcs:15,age:40,chronic:0};
const calc=(patch={})=>calculateExpanded(slug,{...baseline,...patch}).value;
test('APACHE II: 12 fisiológicas normales, 40 años, sin criterios crónicos -> 0',()=>assert.equal(calc(),0));
test('APACHE II: 45 años +2; 65 años +5; 75 años +6',()=>{
 assert.equal(calc({age:45}),2);assert.equal(calc({age:65}),5);assert.equal(calc({age:75}),6);
});
test('APACHE II: valores máximamente alterados + renal agudo + edad + cronicidad = 71',()=>{
 assert.equal(calc({temp:25,map:0,hr:0,rr:0,fio2:.5,oxygen:1000,ph:6.5,sodium:80,potassium:1,creatinine:30,arf:1,hct:0,wbc:.01,gcs:3,age:80,chronic:5}),71);
});
test('APACHE II: pH 7.3 suma 2 y Pao2 60 suma 3',()=>assert.equal(calc({ph:7.3,oxygen:60}),5));
test('APACHE II: FiO2 0.50 activa gradiente A-a y no PaO2',()=>{
 assert.equal(calc({fio2:.5,oxygen:220}),2);
 assert.equal(calc({fio2:.49,oxygen:220}),0);
});
test('APACHE II: creatinina >=3.5 suma 4 o 8 si FRA',()=>{
 assert.equal(calc({creatinine:4}),4);assert.equal(calc({creatinine:4,arf:1}),8);
});
test('APACHE II: no concede puntos crónicos sin órgano previo',()=>assert.equal(calc({chronic:0}),0));
test('APACHE II: crónico electivo +2, crónico urgente +5',()=>{
 assert.equal(calc({chronic:2}),2);assert.equal(calc({chronic:5}),5);
});
test('APACHE II: rechaza pH, FiO2 y puntuación de GCS inválidos',()=>{
 assert.throws(()=>calc({ph:8.5}));assert.throws(()=>calc({fio2:0.1}));assert.throws(()=>calc({gcs:2}));assert.throws(()=>calc({gcs:14.3}));
});
test('APACHE II: resultado sin mortalidad individual',()=>{
 const a=calculateExpanded(slug,baseline);assert.match(a.secondary,/No es mortalidad individual/i);assert.match(a.note,/UCI/);
});
