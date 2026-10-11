import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AH, calculateRecoveredV27AH as run} from '../src/calculators/recoveredV27AH.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AH[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o={})=>run(s,vals(s,o));
test('AH models require documented fields, honor bounds, cite source',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AH).length,3);
 for(const [s,cfg] of Object.entries(RECOVERED_V27_AH)){
  assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(s,{}));assert.throws(()=>run(s,{...vals(s),[cfg.inputs[0].key]:-50}));
 }
});
test('EGRIS uses original 0-7 points across 3 admission factors',()=>{
 const s='score-egris-insuficiencia-respiratoria-gbs';
 assert.equal(calc(s,{days:9,bulbar:0,mrc:60}).value,0);
 assert.equal(calc(s,{days:3,bulbar:1,mrc:0}).value,7);
 assert.equal(calc(s,{days:4,bulbar:0,mrc:40}).value,3);
 assert.equal(calc(s,{days:7,bulbar:0,mrc:21}).value,4);
 assert.equal(calc(s,{days:8,bulbar:1,mrc:50}).value,2);
});
test('MEDS weighted risks, adult age threshold, platelet and band strict threshold',()=>{
 const s='score-meds-sepsis-urgencias';
 assert.equal(calc(s,{age:65,platelets:150,bands:5}).value,0);
 assert.equal(calc(s,{age:66,platelets:149,bands:5.1}).value,9);
 assert.equal(calc(s,{age:80,terminal:1,tachypnea:1,shock:1,platelets:20,bands:10,nursing:1,lowerresp:1,mental:1}).value,27);
});
test('IPSS-R 2012 cytogenetic and hematologic boundary groups',()=>{
 const s='score-ipss-r-mielodisplasia';
 assert.equal(calc(s,{cyto:0,blast:2,hb:10,platelets:100,anc:0.8}).value,0);
 assert.equal(calc(s,{cyto:4,blast:11,hb:7,platelets:49,anc:0.79}).value,10);
 assert.equal(calc(s,{cyto:1,blast:4.9,hb:9,platelets:75,anc:0.8}).value,3.5);
 assert.ok(calc(s,{cyto:1,blast:4.9,hb:9,platelets:75,anc:0.8}).secondary.includes('intermedia'));
 assert.equal(calc(s,{cyto:0,blast:5,hb:10,platelets:100,anc:0.8}).value,2);
 assert.throws(()=>calc(s,{blast:31}));assert.throws(()=>calc(s,{cyto:0.5}));
});
