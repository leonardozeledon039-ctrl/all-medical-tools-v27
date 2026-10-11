import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AL,calculateRecoveredV27AL as run} from '../src/calculators/recoveredV27AL.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AL[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o={})=>run(s,vals(s,o));
test('AL sources, safe prerequisites and structured data validation',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AL).length,2);
 for(const [s,cfg] of Object.entries(RECOVERED_V27_AL)){
  assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(s,{}));
  assert.throws(()=>calc(s));assert.throws(()=>run(s,{...vals(s),[cfg.inputs[0].key]:3}));
 }
});
test('SEDAN 0-6; glucose cutoff 145/216, age>75, NIHSS>=10',()=>{
 const s='score-sedan-hemorragia-trombolisis';
 assert.equal(calc(s,{stroke:1,glucose:144,age:75,nihss:9}).value,0);
 assert.equal(calc(s,{stroke:1,glucose:145,age:75,nihss:10}).value,2);
 assert.equal(calc(s,{stroke:1,glucose:216,age:75,nihss:9}).value,1);
 assert.equal(calc(s,{stroke:1,glucose:217,early:1,dense:1,age:76,nihss:10}).value,6);
 assert.throws(()=>calc(s,{stroke:1,nihss:43}));
});
test('ABCD3-I complete 0-13, clinical factor mutually exclusive, age and BP boundaries',()=>{
 const s='score-abcd3-i-ait';
 assert.equal(calc(s,{tia:1,age:59,sbp:139,dbp:89,feature:0,duration:9}).value,0);
 assert.equal(calc(s,{tia:1,age:60,sbp:140,dbp:89,feature:1,duration:10}).value,4);
 assert.equal(calc(s,{tia:1,age:80,sbp:200,dbp:100,feature:2,duration:60,diabetes:1,dual:1,carotid:1,dwi:1}).value,13);
 assert.throws(()=>calc(s,{tia:1,feature:3}));
 assert.throws(()=>calc(s,{tia:0}));
});
