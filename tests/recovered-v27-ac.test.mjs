import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_AC,calculateRecoveredV27AC as run} from '../src/calculators/recoveredV27AC.ts';
const vals=(slug,extra={})=>Object.fromEntries(RECOVERED_V27_AC[slug].inputs.map(f=>[f.key,extra[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(slug,extra={})=>run(slug,vals(slug,extra));
test('Six AC engines and missing input blockers',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AC).length,6);
 for(const [slug,cfg] of Object.entries(RECOVERED_V27_AC)){
  assert.equal(cfg.slug,slug);assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(slug,{}));
 }
});
test('Barthel all independent 100, all disabled 0',()=>{
 const slug='indice-barthel-actividades-vida-diaria';const options=RECOVERED_V27_AC[slug].inputs;
 const high=Object.fromEntries(options.map(f=>[f.key,f.options.at(-1).value]));
 const low=Object.fromEntries(options.map(f=>[f.key,f.options[0].value]));
 assert.equal(run(slug,high).value,100);
 assert.equal(run(slug,low).value,0);
 assert.throws(()=>run(slug,{...high,bathing:10}));
});
test('AIR full clinical score =12, threshold and unit boundaries',()=>{
 const s='air-score-apendicitis-aguda';
 assert.equal(calc(s,{vomiting:1,pain:1,rebound:3,temp:39,wbc:16,neut:86,crp:55}).value,12);
 assert.equal(calc(s,{vomiting:0,pain:0,rebound:0,temp:38.49,wbc:9.99,neut:69.9,crp:9.99}).value,0);
 assert.equal(calc(s,{temp:38.5,wbc:10,neut:70,crp:10}).value,4);
 assert.equal(calc(s,{temp:38.5,wbc:15,neut:85,crp:50}).value,7);
});
test('Rockall full score: age/HR/SBP and endoscopy',()=>{
 const s='score-rockall-completo-hda';
 assert.equal(calc(s,{age:40,sbp:120,hr:80,co:0,diag:0,stigma:0}).value,0);
 assert.equal(calc(s,{age:80,sbp:90,hr:120,co:3,diag:2,stigma:2}).value,11);
 assert.equal(calc(s,{age:65,sbp:130,hr:100,co:2,diag:1,stigma:0}).value,5);
});
test('ISTH overt DIC legacy gates and platelets limits',()=>{
 const s='isth-score-cid-sobreaguda';
 assert.throws(()=>calc(s,{platelets:25,fibrin:3,pt:6,fg:0.5}));
 assert.equal(calc(s,{compatible:1,platelets:25,fibrin:3,pt:6,fg:0.5}).value,8);
 assert.equal(calc(s,{compatible:1,platelets:100,fibrin:0,pt:2.99,fg:1}).value,0);
 assert.equal(calc(s,{compatible:1,platelets:50,fibrin:2,pt:3,fg:0.5}).value,5);
});
test('3-3-2 descriptive anatomy boundaries',()=>{
 const s='regla-3-3-2-via-aerea';
 assert.equal(calc(s,{inter:3,mental:3,thyroid:2}).value,0);
 assert.equal(calc(s,{inter:2.9,mental:2.9,thyroid:1.9}).value,3);
});
test('LEMON checklist descriptive 0–5 and numeric rejection',()=>{
 const s='criterios-lemon-via-aerea-dificil';
 assert.equal(calc(s).value,0);
 assert.equal(calc(s,{look:1,geometry:1,mallampati:1,obstruction:1,neck:1}).value,5);
 assert.throws(()=>calc(s,{neck:2}));
});
