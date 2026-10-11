import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const dest=mkdtempSync('/tmp/amt-v27-n-');
process.on('exit',()=>rmSync(dest,{force:true,recursive:true}));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--strict','--skipLibCheck','--outDir',dest,'src/calculators/expandedV27.ts'])),{cwd:root,timeout:30000});
writeFileSync(join(dest,'package.json'),' {"type":"commonjs"} ');
const {calculateExpanded,EXPANDED_V27}=createRequire(import.meta.url)(join(dest,'expandedV27.js'));
const slug='equivalente-noradrenalina-shock';
const zero=Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,0]));
test('vasopresores: todas las infusiones cero producen un índice cero',()=>{assert.equal(calculateExpanded(slug,zero).value,0)});
test('vasopresores: la equivalencia reproduce la fórmula declarada, NO una dosis de tratamiento',()=>{
 const v={...zero,norepi:.1,epi:.2,phenyl:1,dopamine:10,metaraminol:.8,vasopressin:.04,angiotensin:.01};
 assert.ok(Math.abs(calculateExpanded(slug,v).value-.8)<1e-12);
});
test('vasopresores: no permite valores negativos, ausentes o no numéricos',()=>{
 for(const val of [-1,NaN,undefined,Infinity]) assert.throws(()=>calculateExpanded(slug,{...zero,norepi:val}));
});
test('vasopresores: el índice está inequívocamente etiquetado para investigación',()=>{
 const result=calculateExpanded(slug,zero);
 assert.match(result.secondary,/INVESTIGACI[ÓO]N/i);
 assert.match(result.note,/Nunca utilizar para convertir o ajustar/i);
});
