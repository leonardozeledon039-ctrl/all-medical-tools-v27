import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AF,calculateRecoveredV27AF as run} from '../src/calculators/recoveredV27AF.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AF[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o)=>run(s,vals(s,o));
test('AF four measured algorithms with references and required inputs',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AF).length,4);
 for(const [s,tool] of Object.entries(RECOVERED_V27_AF)){
  assert.ok(tool.source.startsWith('https://'));assert.throws(()=>run(s,{}));assert.throws(()=>run(s,{...vals(s),[tool.inputs[0].key]:Infinity}));
 }
});
test('NIH Pneumocystis mild/moderate/severe on room air',()=>{
 const s='gravedad-pneumocystis-jirovecii';
 assert.equal(calc(s,{pa:90,gradient:20}).value,0);
 assert.equal(calc(s,{pa:69,gradient:30}).value,1);
 assert.equal(calc(s,{pa:90,gradient:35}).value,1);
 assert.equal(calc(s,{pa:90,gradient:45}).value,2);
});
test('2024 DKA recognizes prerequisites and highest severity across biochemical findings',()=>{
 const s='criterios-gravedad-cetoacidosis-diabetica';
 assert.throws(()=>calc(s,{diabetes:0,ketones:5,ph:7.28,hco3:16,mental:0}));
 assert.throws(()=>calc(s,{diabetes:1,ketones:2,ph:7.28,hco3:16,mental:0}));
 assert.equal(calc(s,{diabetes:1,ketones:4,ph:7.28,hco3:16,mental:0}).value,1);
 assert.equal(calc(s,{diabetes:1,ketones:4,ph:7.2,hco3:14,mental:0}).value,2);
 assert.equal(calc(s,{diabetes:1,ketones:7,ph:7.28,hco3:16,mental:0}).value,3);
 assert.equal(calc(s,{diabetes:1,ketones:4,ph:6.98,hco3:8,mental:0}).value,3);
});
test('WHO TB screen only adult/adolescent with HIV and counts current symptoms',()=>{
 const s='sospecha-tuberculosis-pulmonar';
 assert.throws(()=>calc(s,{hiv:0,cough:1}));
 assert.equal(calc(s,{hiv:1,cough:0,fever:0,weight:0,sweats:0}).value,0);
 assert.equal(calc(s,{hiv:1,cough:1,fever:0,weight:1,sweats:0}).value,2);
});
test('1mg DST only reads performed laboratory result; cutoff boundary',()=>{
 const s='test-supresion-dexametasona-1mg';
 assert.throws(()=>calc(s,{done:0,cortisol:0.4}));
 assert.ok(calc(s,{done:1,cortisol:1.79}).secondary.includes('por debajo'));
 assert.ok(calc(s,{done:1,cortisol:1.8}).secondary.includes('igual o superior'));
});
