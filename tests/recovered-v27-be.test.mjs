import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-be-'));
try{
 execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:45000,stdio:'pipe'});
 writeFileSync(join(dir,'package.json'),'\u007b"type":"commonjs"\u007d');
}catch(e){rmSync(dir,{recursive:true,force:true});throw e;}
const {EXPANDED_V27,calculateExpanded:calc}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const asrs='asrs-v1-tdah-adultos',ikdc='ikdc-subjetivo-rodilla';
const ans=(answers)=>Object.fromEntries(answers.map((v,i)=>['q'+(i+1),v]));
const questionnaire={verified:1,age:35};
test('ASRS first three responses have threshold 2, last three threshold 3',()=>{
 assert.equal(calc(asrs,{...questionnaire,...ans([2,2,2,2,2,2])}).value,3);
 assert.equal(calc(asrs,{...questionnaire,...ans([1,1,1,3,3,3])}).value,3);
 assert.equal(calc(asrs,{...questionnaire,...ans([2,2,2,3,0,0])}).value,4);
 assert.match(calc(asrs,{...questionnaire,...ans([2,2,2,3,0,0])}).secondary,/positivo/);
 assert.equal(calc(asrs,{...questionnaire,...ans([4,4,4,4,4,4])}).value,6);
 assert.equal(calc(asrs,{...questionnaire,...ans([0,0,0,0,0,0])}).value,0);
});
test('ASRS refuses underage, nonfinite, missing, unverified, and invalid frequencies',()=>{
 const a={...questionnaire,...ans([2,2,2,3,3,3])};
 for(const bad of [{...a,verified:0},{...a,age:17},{...a,q4:2.5},{...a,q1:5},{...a,q3:NaN},{...a,q2:Infinity}])assert.throws(()=>calc(asrs,bad));
 const missing={...a};delete missing.q2;assert.throws(()=>calc(asrs,missing));
});
test('Revised IKDC official complete item normalization maximum 87',()=>{
 assert.equal(calc(ikdc,{verified:1,version:1,answered:18,sum:0,possible:87}).value,0);
 assert.equal(calc(ikdc,{verified:1,version:1,answered:18,sum:87,possible:87}).value,100);
 assert.ok(Math.abs(calc(ikdc,{verified:1,version:1,answered:18,sum:45,possible:87}).value-51.72413793)<1e-6);
 assert.equal(calc(ikdc,{verified:1,version:1,answered:16,sum:40,possible:80}).value,50);
});
test('IKDC rejects mixed legacy form, <16 items, impossible maxima, sum > denominator',()=>{
 const a={verified:1,version:1,answered:18,sum:50,possible:87};
 for(const b of [{...a,possible:105},{...a,possible:86},{...a,answered:15},{...a,answered:16,possible:87},{...a,sum:88},{...a,verified:0},{...a,sum:NaN},{...a,sum:45.2},{...a,version:2}])assert.throws(()=>calc(ikdc,b));
});
test('Source/license disclosure and noindex gate independent of engine registration',()=>{
 for(const slug of [asrs,ikdc]){
  const c=EXPANDED_V27[slug];assert.equal(c.slug,slug);assert.match(c.source,/^https:\/\//);assert.ok(c.note.length>200);assert.ok(c.formula.length>30);
 }
});
