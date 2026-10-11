import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateRecoveredV27I, RECOVERED_V27_I} from '../src/calculators/recoveredV27I.ts';
const zero=(slug)=>Object.fromEntries(RECOVERED_V27_I[slug].inputs.map(x=>[x.key,x.min??0]));
test('CCI 0, one grade II, several complications, fatal event',()=>{
 const slug='indice-cci-complicaciones-quirurgicas'; const base=zero(slug);
 assert.equal(calculateRecoveredV27I(slug,base).value,0);
 assert.ok(Math.abs(calculateRecoveredV27I(slug,{...base,gradeII:1}).value-20.9165)<0.01);
 assert.ok(Math.abs(calculateRecoveredV27I(slug,{...base,gradeI:1,gradeII:1}).value-(Math.sqrt(2050)/2))<1e-8);
 assert.equal(calculateRecoveredV27I(slug,{...base,death:1}).value,100);
});
test('Goldman 0, individual points and maximum 53',()=>{
 const slug='score-goldman-riesgo-cardiaco'; const baseline=zero(slug);
 assert.equal(calculateRecoveredV27I(slug,baseline).value,0);
 assert.equal(calculateRecoveredV27I(slug,{...baseline,s3:1,mi6:1}).value,21);
 const all=Object.fromEntries(Object.keys(baseline).map(x=>[x,1]));
 assert.equal(calculateRecoveredV27I(slug,all).value,53);
});
test('rTOSS range 0–9',()=>{
 const slug='score-toss-conjuntivitis-alergica';
 assert.equal(calculateRecoveredV27I(slug,{itch:0,red:0,tear:0}).value,0);
 assert.equal(calculateRecoveredV27I(slug,{itch:1,red:2,tear:3}).value,6);
 assert.equal(calculateRecoveredV27I(slug,{itch:3,red:3,tear:3}).value,9);
});
test('ratio of medians is presented only as a hypothetical approximation',()=>{
 const slug='hazard-ratio-medianas-supervivencia';
 const r=calculateRecoveredV27I(slug,{control:12,treatment:24});
 assert.equal(r.value,0.5);
 assert.match(r.note,/MUY incierta/);
});
for(const slug of Object.keys(RECOVERED_V27_I)){
 test(slug+' rejects empty and invalid input',()=>{
  assert.throws(()=>calculateRecoveredV27I(slug,{}),/Valor no válido/);
  const valid=zero(slug);
  const key=RECOVERED_V27_I[slug].inputs[0].key;
  assert.throws(()=>calculateRecoveredV27I(slug,{...valid,[key]:NaN}),/Valor no válido/);
 });
}
