import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AG,calculateRecoveredV27AG as run} from '../src/calculators/recoveredV27AG.ts';
const slug='sofa-componentes-individuales';
const dat=(o={})=>Object.fromEntries(RECOVERED_V27_AG[slug].inputs.map(f=>[f.key,o[f.key]??(f.key==='gcs'?15:f.key==='map'?80:f.key==='pafi'?450:f.key==='platelets'?200:f.key==='urine'?2000:f.options?.[0]?.value??f.min??0)]));
const calc=(o={})=>run(slug,dat(o));
test('SOFA component table complete: normal 0, all organs max 24',()=>{
 assert.equal(calc().value,0);
 const t=calc({pafi:90,support:1,platelets:10,bilirubin:20,norepinephrine:0.2,gcs:3,creatinine:7,urine:100});assert.equal(t.value,24);
 assert.ok(t.secondary.includes('respiratorio 4/4'));assert.ok(t.secondary.includes('renal 4/4'));
});
test('SOFA non-invasive breathing without qualified support does not get 3/4 even at low P/F',()=>{
 assert.equal(calc({pafi:95,support:0}).value,2);
 assert.equal(calc({pafi:95,support:1}).value,4);
 assert.equal(calc({pafi:195,support:1}).value,3);
 assert.equal(calc({pafi:300,support:1}).value,1);
 assert.equal(calc({pafi:400,support:1}).value,0);
});
test('SOFA platelet, bilirubin, CNS and kidney cutoffs',()=>{
 assert.equal(calc({platelets:149}).value,1);
 assert.equal(calc({platelets:99}).value,2);
 assert.equal(calc({platelets:49}).value,3);
 assert.equal(calc({platelets:19}).value,4);
 assert.equal(calc({bilirubin:1.2}).value,1);
 assert.equal(calc({bilirubin:2}).value,2);
 assert.equal(calc({bilirubin:6}).value,3);
 assert.equal(calc({bilirubin:12}).value,4);
 assert.equal(calc({gcs:14}).value,1);assert.equal(calc({gcs:12}).value,2);
 assert.equal(calc({gcs:9}).value,3);assert.equal(calc({gcs:5}).value,4);
 assert.equal(calc({creatinine:1.2}).value,1);assert.equal(calc({creatinine:2}).value,2);
 assert.equal(calc({creatinine:3.5}).value,3);assert.equal(calc({creatinine:5}).value,4);
 assert.equal(calc({urine:400}).value,3);assert.equal(calc({urine:199}).value,4);
});
test('SOFA catecholamines highest tier and MAP; no fabricated data',()=>{
 assert.equal(calc({map:60}).value,1);assert.equal(calc({dopamine:4}).value,2);
 assert.equal(calc({dobutamine:1}).value,2);assert.equal(calc({dopamine:7}).value,3);
 assert.equal(calc({norepinephrine:0.1}).value,3);assert.equal(calc({norepinephrine:0.101}).value,4);
 assert.throws(()=>run(slug,{}));assert.throws(()=>calc({gcs:2}));
});
