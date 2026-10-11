import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AI,calculateRecoveredV27AI as run} from '../src/calculators/recoveredV27AI.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AI[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o={})=>run(s,vals(s,o));
test('AI inputs, sources and basic clinical safety',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AI).length,3);
 for(const [s,cfg] of Object.entries(RECOVERED_V27_AI)){
  assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(s,{}));
  assert.throws(()=>run(s,{...vals(s),[cfg.inputs[0].key]:-999}));
  assert.ok(cfg.note.includes('NO establece diagnóstico'));
 }
});
test('Wood-Downes–Ferrés published 0-14 weighted components and thresholds',()=>{
 const s='score-wood-downes-ferres-bronquiolitis';
 assert.equal(calc(s,{rr:29,hr:119}).value,0);
 assert.equal(calc(s,{rr:30,hr:120}).value,2);
 assert.equal(calc(s,{rr:46,hr:120,wheeze:1,retractions:1,sounds:1,cyanosis:0}).value,6);
 assert.equal(calc(s,{rr:61,hr:121,wheeze:3,retractions:3,sounds:3,cyanosis:1}).value,14);
 assert.throws(()=>calc(s,{cyanosis:2}));
});
test('Wang 4-component bronchiolitis score has 0-12 boundary',()=>{
 const s='score-wang-bronquiolitis';
 assert.equal(calc(s,{rr:29}).value,0);
 assert.equal(calc(s,{rr:30}).value,1);
 assert.equal(calc(s,{rr:46,wheeze:1,retractions:2,condition:0}).value,5);
 assert.equal(calc(s,{rr:61,wheeze:3,retractions:3,condition:3}).value,12);
 assert.throws(()=>calc(s,{condition:2}));
});
test('Caird 5 predictors with explicit unit and inclusive ESR threshold',()=>{
 const s='criterios-caird-artritis-septica';
 assert.equal(calc(s,{temp:38.5,nonweight:0,wbc:12000,esr:39.99,crp:20}).value,0);
 assert.equal(calc(s,{temp:38.6,nonweight:1,wbc:12001,esr:40,crp:20.1}).value,5);
 assert.equal(calc(s,{temp:38.5,nonweight:0,wbc:12000,esr:40,crp:20}).value,1);
 assert.throws(()=>calc(s,{esr:201}));
 assert.ok(calc(s,{temp:38.6}).secondary.includes('No equivale a probabilidad'));
});
