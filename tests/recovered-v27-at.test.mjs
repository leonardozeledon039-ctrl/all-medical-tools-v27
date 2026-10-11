import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AT-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const require=createRequire(join(dir,'entry.cjs'));
const {EXPANDED_V27,calculateExpanded:calc}=require(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const func={age:60,volume:15,location:2,gcs:14,priorCognitive:0,primaryICH:1};
const yale={ageMonths:12,fever:1,cry:1,reaction:1,arousal:1,color:1,hydration:1,social:1};
test('FUNC: published extrema and clinical thresholds',()=>{
 const s='func-score-independencia-hematoma';
 assert.equal(calc(s,func).value,11);
 assert.equal(calc(s,{...func,age:80,volume:61,location:0,gcs:8,priorCognitive:1}).value,0);
 assert.equal(calc(s,{...func,age:70,volume:30,location:1,gcs:9}).value,7);
 assert.equal(calc(s,{...func,age:79,volume:60,location:1,gcs:9}).value,7);
 assert.equal(calc(s,{...func,age:80,volume:60.1,location:1,gcs:9}).value,4);
 assert.throws(()=>calc(s,{...func,primaryICH:0}));
 assert.throws(()=>calc(s,{...func,gcs:9.5}));
});
test('Yale: six original 1,3,5 domains, 6..30 and caution on <=2 months',()=>{
 const s='escala-yale-observacion-lactante';
 assert.equal(calc(s,yale).value,6);
 assert.equal(calc(s,{...yale,cry:3,social:3}).value,10);
 const max=calc(s,{...yale,cry:5,reaction:5,arousal:5,color:5,hydration:5,social:5});assert.equal(max.value,30);
 assert.match(calc(s,{...yale,ageMonths:1}).secondary,/NO sirve para excluir/);
 assert.throws(()=>calc(s,{...yale,fever:0}));
 assert.throws(()=>calc(s,{...yale,cry:2}));
 assert.throws(()=>calc(s,{...yale,ageMonths:12.5}));
});
test('AT: rejects missing, NaN and Infinity in every input',()=>{
 for(const [slug,base] of [['func-score-independencia-hematoma',func],['escala-yale-observacion-lactante',yale]]){
  assert.match(EXPANDED_V27[slug].source,/^https:\/\//);
  for(const f of EXPANDED_V27[slug].inputs){
   assert.throws(()=>calc(slug,{...base,[f.key]:NaN}),f.key);
   assert.throws(()=>calc(slug,{...base,[f.key]:Infinity}),f.key);
   const other={...base};delete other[f.key];assert.throws(()=>calc(slug,other),f.key);
   if(f.options)assert.throws(()=>calc(slug,{...base,[f.key]:-99}),f.key);
  }
 }
});
