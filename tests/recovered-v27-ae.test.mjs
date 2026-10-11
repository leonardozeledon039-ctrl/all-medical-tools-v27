import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AE, calculateRecoveredV27AE as run} from '../src/calculators/recoveredV27AE.ts';
const full=(slug,override={})=>Object.fromEntries(RECOVERED_V27_AE[slug].inputs.map(f=>[f.key, override[f.key] ?? f.options?.[0]?.value ?? f.min ?? 0]));
const calc=(s,o={})=>run(s,full(s,o));
const close=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`);
test('AE 9 modules with measured fields, references, and no incomplete inputs',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AE).length,9);
 for (const [slug,entry] of Object.entries(RECOVERED_V27_AE)) {
  assert.equal(slug,entry.slug);assert.ok(entry.source.startsWith('https://'));assert.ok(entry.inputs.length);assert.ok(entry.note.includes('sin validación clínica'));
  assert.throws(()=>run(slug,{}));assert.throws(()=>run(slug,{...full(slug),[entry.inputs[0].key]:NaN}));
  assert.throws(()=>run(slug,{...full(slug),[entry.inputs[0].key]:1e10}));
 }
});
test('Robinson CRL formula and lower/upper boundaries',()=>{
 const s='edad-gestacional-crl-ecografia';close(calc(s,{crl:49}).value,8.052*7+23.73);
 assert.throws(()=>calc(s,{crl:0}));assert.throws(()=>calc(s,{crl:85}));
});
test('Schofield 3–10 and 10–18, sexes, no adult extrapolation',()=>{
 const s='gasto-energetico-schofield-pediatrico';
 close(calc(s,{age:9,kg:20,sex:1}).value,22.706*20+504.3);
 close(calc(s,{age:9,kg:20,sex:0}).value,20.315*20+485.9);
 close(calc(s,{age:10,kg:40,sex:1}).value,17.686*40+658.2);
 close(calc(s,{age:17,kg:40,sex:0}).value,13.384*40+692.6);
 assert.throws(()=>calc(s,{age:2.9}));
});
test('IOM singleton gestational gain has discontinuity at BMI group boundaries',()=>{
 const s='ganancia-peso-gestacional-iom';
 for(const [bmi,min,max] of [[18.49,12.5,18],[18.5,11.5,16],[24.99,11.5,16],[25,7,11.5],[30,5,9]]){
  const out=calc(s,{bmi});close(out.value,min);assert.ok(out.secondary.includes(`${min}–${max}`));
 }
});
test('Pitt features, temperature boundaries, mental status, no auto predicted mortality',()=>{
 const s='score-pitt-bacteriemia';
 assert.equal(calc(s,{temp:37}).value,0);assert.equal(calc(s,{temp:35}).value,2);
 assert.equal(calc(s,{temp:35.5}).value,1);assert.equal(calc(s,{temp:39}).value,1);assert.equal(calc(s,{temp:40}).value,2);
 assert.equal(calc(s,{temp:39.5,hypotension:1,ventilation:1,arrest:1,mental:4}).value,13);
 assert.throws(()=>calc(s,{mental:3}));
});
test('IMPROVE VTE published weights and age >60 (strict)',()=>{
 const s='score-improve-vte-riesgo';
 assert.equal(calc(s,{age:60}).value,0);assert.equal(calc(s,{age:61}).value,1);
 assert.equal(calc(s,{age:70,prev:1,thromb:1,paralysis:1,cancer:1,immobile:1,icu:1}).value,12);
 assert.ok(calc(s,{age:50,prev:1,cancer:1}).secondary.includes('alta'));
});
test('IMPROVE bleeding independent age + renal categories and all weighted risk factors',()=>{
 const s='score-improve-sangrado-medico';
 close(calc(s,{age:39,gfr:60,platelets:200}).value,0);
 close(calc(s,{age:40,gfr:59,platelets:200}).value,2.5);
 close(calc(s,{age:85,gfr:29,platelets:49,male:1}).value,11);
 close(calc(s,{age:85,gfr:29,platelets:49,male:1,hepatic:1,ulcer:1,bleeding:1,icu:1,central:1,rheum:1,cancer:1}).value,30.5);
 assert.throws(()=>calc(s,{age:100,gfr:201}));
});
test('IOTA simple rules do not force classification for mixed/absent findings',()=>{
 const s='reglas-iota-tumores-ovaricos';
 assert.equal(calc(s).value,0);assert.equal(calc(s,{b1:1}).value,1);
 assert.equal(calc(s,{m2:1,m4:1}).value,2);
 assert.equal(calc(s,{b1:1,m2:1}).value,0);
});
test('Timed barium is descriptive and allows no column or increasing height',()=>{
 const s='timed-barium-esophagogram-acalasia';
 close(calc(s,{h1:12,h5:3}).value,3);assert.ok(calc(s,{h1:12,h5:3}).secondary.includes('75.0 %'));
 assert.equal(calc(s,{h1:0,h5:1}).value,1);
});
test('Shepard ultrasound EFW explicitly uses centimeter input and kg-to-gram output',()=>{
 const s='peso-fetal-estimado-shepherd';
 const bpd=8.5,ac=30;close(calc(s,{bpd,ac}).value,1000*10**(-1.7492+0.166*bpd+0.046*ac-0.002546*ac*bpd));
 assert.throws(()=>calc(s,{bpd:85,ac:300}));
});
