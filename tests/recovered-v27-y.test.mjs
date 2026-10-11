import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_Y,calculateRecoveredV27Y} from '../src/calculators/recoveredV27Y.ts';
const run=(s,d)=>calculateRecoveredV27Y(s,d);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} ≠ ${b}`);
test('V27-Y tiene tres especificaciones completas',()=>{
 assert.equal(Object.keys(RECOVERED_V27_Y).length,3);
 for(const [slug,s] of Object.entries(RECOVERED_V27_Y)){
  assert.equal(s.slug,slug);assert.ok(s.formula);assert.ok(s.source.startsWith('https://'));assert.ok(s.note.includes('revisión clínica'));
 }
});
test('PALBI fórmula independiente y clase histórica',()=>{
 const b=Math.log10(17.1),p=Math.log10(150);
 const expectation=2.02*b-.37*b*b-.04*40-3.48*p+1.01*p*p;
 const a=run('palbi-grade-hipertension-portal',{bilirubin:17.1,albumin:40,platelet:150});near(a.value,expectation);
 assert.match(a.secondary,/PALBI/);
});
test('PALBI extremos positivos y entradas inválidas',()=>{
 assert.throws(()=>run('palbi-grade-hipertension-portal',{bilirubin:0,albumin:40,platelet:150}));
 assert.throws(()=>run('palbi-grade-hipertension-portal',{bilirubin:17.1,albumin:NaN,platelet:150}));
});
test('MASCC puntaje máximo 26 con síntomas leves',()=>{
 const a=run('score-mascc-neutropenia-febril',{burden:5,noHypotension:1,noCopd:1,malignancy:1,noDehydration:1,outpatient:1,age:45});
 assert.equal(a.value,26);assert.match(a.note,/NO autoriza|No permite/);
});
test('MASCC con síntomas graves y factores negativos es cero',()=>{
 assert.equal(run('score-mascc-neutropenia-febril',{burden:0,noHypotension:0,noCopd:0,malignancy:0,noDehydration:0,outpatient:0,age:70}).value,0);
});
test('MASCC rechaza carga no permitida',()=>{
 assert.throws(()=>run('score-mascc-neutropenia-febril',{burden:4,noHypotension:1,noCopd:1,malignancy:1,noDehydration:1,outpatient:1,age:45}));
});
test('CISNE máximo 8 y mínimo 0',()=>{
 const all={ecog:1,copd:1,cardio:1,mucositis:1,mono:1,stress:1};
 assert.equal(run('score-cisne-neutropenia-febril',all).value,8);
 assert.equal(run('score-cisne-neutropenia-febril',Object.fromEntries(Object.keys(all).map(k=>[k,0]))).value,0);
});
test('CISNE clasificación por cohortes históricas',()=>{
 assert.match(run('score-cisne-neutropenia-febril',{ecog:1,copd:0,cardio:0,mucositis:0,mono:0,stress:0}).secondary,/1–2/);
 assert.match(run('score-cisne-neutropenia-febril',{ecog:1,copd:1,cardio:0,mucositis:0,mono:0,stress:0}).secondary,/≥3/);
});
test('CISNE rechaza respuestas no booleanas',()=>{
 assert.throws(()=>run('score-cisne-neutropenia-febril',{ecog:2,copd:0,cardio:0,mucositis:0,mono:0,stress:0}));
});
test('Todos los motores rechazan campos ausentes',()=>{
 for(const slug of Object.keys(RECOVERED_V27_Y)) assert.throws(()=>run(slug,{}));
});
