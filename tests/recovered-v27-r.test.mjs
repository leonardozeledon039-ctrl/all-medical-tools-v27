import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const dst=mkdtempSync('/tmp/amt-v27-r-');
process.on('exit',()=>rmSync(dst,{recursive:true,force:true}));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--strict','--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dst,'src/calculators/expandedV27.ts'])),{cwd:root,timeout:30000});
writeFileSync(join(dst,'package.json'),'{"type":"commonjs"}');
const {calculateExpanded,EXPANDED_V27}=createRequire(import.meta.url)(join(dst,'expandedV27.js'));
const cases=[
 ['simulador-arritmias-monitor-acls',[1,0,0]],
 ['simulador-politrauma-atls-abcde',[1,1,1]],
 ['simulador-codigo-sepsis-hospitalario',[0,1,1]],
 ['simulador-reanimacion-neonatal-nrp',[1,0,1]],
 ['simulador-shock-pediatrico-pals',[1,1,0]],
];
for(const [slug,answers] of cases){
 const input={q1:answers[0],q2:answers[1],q3:answers[2]};
 test(`${slug}: 3 respuestas correctas`,()=>{const res=calculateExpanded(slug,input);assert.equal(res.value,3);assert.equal(res.unit,'aciertos / 3');assert.match(res.note,/NO es simulador fisiológico/);});
 test(`${slug}: 0 aciertos`,()=>assert.equal(calculateExpanded(slug,{q1:1-answers[0],q2:1-answers[1],q3:1-answers[2]}).value,0));
 test(`${slug}: rechaza entradas omitidas/inválidas`,()=>{
  assert.throws(()=>calculateExpanded(slug,{q1:1,q2:0}));
  assert.throws(()=>calculateExpanded(slug,{q1:2,q2:0,q3:1}));
  assert.throws(()=>calculateExpanded(slug,{q1:0.2,q2:0,q3:1}));
 });
 test(`${slug}: metadatos explícitos disponibles`,()=>{
  assert.equal(EXPANDED_V27[slug].inputs.length,3);
  assert.match(EXPANDED_V27[slug].source,/https:\/\//);
 });
}
const pssSlug='poisoning-severity-score-ipcs';
const keys=['gi','resp','nerv','cv','meta','liver','kidney','blood','muscle','skin','eye','sting'];
const pss=(patch={})=>calculateExpanded(pssSlug,{...Object.fromEntries(keys.map(k=>[k,0])),fatal:0,...patch});
test('IPCS PSS: 0 sin manifestaciones',()=>assert.equal(pss().value,0));
test('IPCS PSS: grado 1 máximo',()=>assert.equal(pss({gi:1,skin:1}).value,1));
test('IPCS PSS: toma máximo de todos los órganos, no suma',()=>assert.equal(pss({gi:2,resp:3,kidney:1}).value,3));
test('IPCS PSS: 4 reservado para desenlace fatal',()=>assert.equal(pss({gi:1,fatal:1}).value,4));
test('IPCS PSS: grave sin muerte nunca se etiqueta fallecimiento',()=>assert.equal(pss({resp:3,fatal:0}).value,3));
test('IPCS PSS: rechaza fatal fuera de dominio',()=>assert.throws(()=>pss({fatal:4})));
test('IPCS PSS: rechaza gravedad por órgano fuera de dominio',()=>assert.throws(()=>pss({resp:4})));
test('IPCS PSS: rechaza valores incompletos',()=>assert.throws(()=>calculateExpanded(pssSlug,{gi:0})));
test('IPCS PSS: tiene tabla original citada',()=>assert.match(EXPANDED_V27[pssSlug].source,/who\.int/));
test('IPCS PSS: resultado indica carácter descriptivo',()=>assert.match(pss({liver:2}).secondary,/descriptivo, no predictivo/));
