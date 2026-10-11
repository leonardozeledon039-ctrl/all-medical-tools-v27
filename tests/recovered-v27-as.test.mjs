import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AS-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const require=createRequire(join(dir,'entry.cjs'));
const {EXPANDED_V27,calculateExpanded:calc}=require(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const gout={entry:1,msuCrystals:0,jointPattern:0,redness:0,touch:0,walking:0,course:0,tophus:0,urate:2,synovial:0,urateImaging:0,erosion:0};
const thyroid={thyrotoxicosis:1,cns:0,temperature:37,heartRate:95,severeChf:0,giHepatic:0,symptomsAttributed:1};
const gpa={age:60,kps:0,brainMets:4,extracranial:1};
test('Gout ACR/EULAR 2015 entry, crystal sufficient path, negative urate',()=>{
 const s='criterios-acr-eular-gota-2015';
 assert.equal(calc(s,gout).value,0);
 assert.equal(calc(s,{...gout,urate:1,synovial:1}).value,-6);
 const sufficient=calc(s,{...gout,msuCrystals:1});
 assert.match(sufficient.unit,/sin puntaje/);
 assert.equal(calc(s,{...gout,urate:5,jointPattern:2,redness:1,touch:1,walking:1,course:2,tophus:1,urateImaging:1,erosion:1}).value,23);
 assert.equal(calc(s,{...gout,jointPattern:2,urate:4,redness:1,touch:1,walking:1}).value,8);
 assert.throws(()=>calc(s,{...gout,entry:0}));
 assert.throws(()=>calc(s,{...gout,msuCrystals:1,synovial:1}));
});
test('Thyroid storm Akamizu: TS1, TS2, presumed with missing FT3/FT4 and priority',()=>{
 const s='criterios-akamizu-tormenta-tiroidea';
 assert.equal(calc(s,thyroid).value,0);
 assert.equal(calc(s,{...thyroid,cns:1,temperature:38}).value,2);
 assert.equal(calc(s,{...thyroid,temperature:38,heartRate:130,severeChf:1}).value,2);
 assert.equal(calc(s,{...thyroid,temperature:38,heartRate:130}).value,1);
 assert.equal(calc(s,{...thyroid,temperature:38,heartRate:130,thyrotoxicosis:2}).value,0);
 assert.equal(calc(s,{...thyroid,temperature:38,heartRate:130,cns:1,thyrotoxicosis:2}).value,1);
 assert.equal(calc(s,{...thyroid,cns:1,heartRate:129,temperature:37.9}).value,0);
 assert.throws(()=>calc(s,{...thyroid,symptomsAttributed:0}));
});
test('GPA original 2008: all maxima, all minima, correct boundaries and integers',()=>{
 const s='score-gpa-metastasis-cerebrales';
 assert.equal(calc(s,gpa).value,0);
 assert.equal(calc(s,{age:49,kps:2,brainMets:1,extracranial:0}).value,4);
 assert.equal(calc(s,{age:50,kps:1,brainMets:2,extracranial:0}).value,2.5);
 assert.equal(calc(s,{age:59,kps:1,brainMets:3,extracranial:1}).value,1.5);
 assert.equal(calc(s,{age:60,kps:2,brainMets:4,extracranial:1}).value,1);
 assert.throws(()=>calc(s,{...gpa,age:60.4}));
 assert.throws(()=>calc(s,{...gpa,brainMets:2.4}));
});
test('All AS fields reject NaN, missing, Infinity, and invalid enumeration',()=>{
 for(const [slug,base] of [['criterios-acr-eular-gota-2015',gout],['criterios-akamizu-tormenta-tiroidea',thyroid],['score-gpa-metastasis-cerebrales',gpa]]){
  for(const f of EXPANDED_V27[slug].inputs){
   assert.throws(()=>calc(slug,{...base,[f.key]:NaN}),f.key);
   assert.throws(()=>calc(slug,{...base,[f.key]:Infinity}),f.key);
   const del={...base}; delete del[f.key]; assert.throws(()=>calc(slug,del),f.key);
   if(f.options)assert.throws(()=>calc(slug,{...base,[f.key]:-42}),f.key);
  }
 }
});
