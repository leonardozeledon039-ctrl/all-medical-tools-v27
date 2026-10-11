import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const folder=mkdtempSync('/tmp/amt-v27-k-');
process.on('exit',()=>rmSync(folder,{force:true,recursive:true}));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--strict','--skipLibCheck','--outDir',folder,'src/calculators/expandedV27.ts'])),{cwd:root});
writeFileSync(join(folder,'package.json'),'{"type":"commonjs"}');
const {EXPANDED_V27,calculateExpanded}=createRequire(import.meta.url)(join(folder,'expandedV27.js'));
function data(slug,overrides={}){return Object.fromEntries(EXPANDED_V27[slug].inputs.map(x=>[x.key,overrides[x.key]??(x.options?.[0].value??x.min??0)]));}
const cases=[
 ['five-factor-score-ffs-vasculitis',{age:1,renal:1,gi:1},3],
 ['escala-mania-young-ymrs',Object.fromEntries(['mood','activity','sexual','sleep','irritability','speech','thought','content','disruptive','appearance','insight'].map(k=>[k,['irritability','speech','content','disruptive'].includes(k)?8:4])),60],
 ['escala-ansiedad-hamilton-ham-a',Object.fromEntries(Array.from({length:14},(_,i)=>['q'+(i+1),4])),56],
 ['escala-y-bocs-toc-obsesiones',Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),4])),40],
 ['cuestionario-mdq-trastorno-bipolar',{...Object.fromEntries(Array.from({length:7},(_,i)=>['q'+(i+1),1])),concurrent:1,impact:2},7],
 ['escala-depresion-madrs',Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),6])),60],
];
for(const [slug,input,expected] of cases){
 test('Fórmula '+slug,()=>assert.equal(calculateExpanded(slug,data(slug,input)).value,expected));
}
test('MDQ 7 síntomas sin simultaneidad NO es cribado positivo',()=>{
 const slug='cuestionario-mdq-trastorno-bipolar';
 const input={...Object.fromEntries(Array.from({length:7},(_,i)=>['q'+(i+1),1])),impact:2,concurrent:0};
 assert.match(calculateExpanded(slug,data(slug,input)).secondary,/No se cumple/);
});
test('Puntuación no entera rechazada',()=>assert.throws(()=>calculateExpanded('escala-mania-young-ymrs',data('escala-mania-young-ymrs',{mood:1.5}))));
test('Puntuación fuera de rango rechazada',()=>assert.throws(()=>calculateExpanded('escala-y-bocs-toc-obsesiones',data('escala-y-bocs-toc-obsesiones',{q1:5}))));
