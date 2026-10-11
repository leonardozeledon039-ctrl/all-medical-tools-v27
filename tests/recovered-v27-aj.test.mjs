import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AJ,calculateRecoveredV27AJ as run} from '../src/calculators/recoveredV27AJ.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AJ[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o={})=>run(s,vals(s,o));
test('AJ entries exist, sourced, validate all inputs',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AJ).length,4);
 for(const [s,cfg] of Object.entries(RECOVERED_V27_AJ)){assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(s,{}));assert.throws(()=>run(s,{...vals(s),[cfg.inputs[0].key]:-999}));}
});
test('CSRS weighted values include ECG strict inequalities and clinical prerequisite',()=>{
 const s='canadian-syncope-risk-score';
 assert.throws(()=>calc(s,{assessment:0}));
 assert.equal(calc(s,{assessment:1,axis:0,qrs:130,qtc:480,edDiagnosis:-2,vasovagalPredisposition:1}).value,-3);
 assert.equal(calc(s,{assessment:1,axis:101,qrs:131,qtc:481,edDiagnosis:2,heartDisease:1,abnormalSBP:1,troponin:1}).value,11);
 assert.equal(calc(s,{assessment:1,axis:-30,qrs:130,qtc:480,edDiagnosis:0}).value,0);
 assert.equal(calc(s,{assessment:1,axis:-30.1,qrs:130,qtc:480,edDiagnosis:0}).value,1);
 assert.throws(()=>calc(s,{assessment:1,edDiagnosis:1}));
});
test('mEGOS admission and day seven MRC interval scores',()=>{
 const s='megos-score-pronostico-guillain-barre';
 assert.equal(calc(s,{age:40,diarrhea:0,mrc:51,time:0}).value,0);
 assert.equal(calc(s,{age:61,diarrhea:1,mrc:30,time:0}).value,9);
 assert.equal(calc(s,{age:61,diarrhea:1,mrc:30,time:7}).value,12);
 assert.equal(calc(s,{age:41,diarrhea:0,mrc:41,time:7}).value,4);
 assert.equal(calc(s,{age:60,diarrhea:1,mrc:40,time:0}).value,6);
});
test('STESS maximal 6 components, with guideline caveat',()=>{
 const s='stess-score-estado-epileptico';
 assert.equal(calc(s,{age:64,conscious:0,seizure:0,prior:1}).value,0);
 assert.equal(calc(s,{age:65,conscious:1,seizure:2,prior:0}).value,6);
 assert.equal(calc(s,{age:65,conscious:1,seizure:1,prior:0}).value,5);
 assert.match(calc(s,{age:65}).secondary,/NO es un predictor suficientemente fiable/);
});
test('Oakland score table 7 inputs, strict cutoffs and 35 total',()=>{
 const s='score-oakland-hemorragia-digestiva-baja';
 assert.equal(calc(s,{age:39,male:0,admitted:0,blood:0,pulse:69,sbp:160,hb:16}).value,0);
 assert.equal(calc(s,{age:70,male:1,admitted:1,blood:1,pulse:110,sbp:50,hb:3.6}).value,35);
 assert.equal(calc(s,{age:40,male:1,admitted:1,blood:0,pulse:70,sbp:130,hb:13}).value,10);
 assert.equal(calc(s,{age:69,male:0,admitted:0,blood:0,pulse:89,sbp:120,hb:11}).value,13);
 assert.throws(()=>calc(s,{hb:3}));
});
