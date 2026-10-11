import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AN,calculateRecoveredV27AN as run} from '../src/calculators/recoveredV27AN.ts';
const fields=(slug,values={})=>Object.fromEntries(RECOVERED_V27_AN[slug].inputs.map(f=>[f.key,values[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(slug,values={})=>run(slug,fields(slug,values));
const f='score-flamm-geiger-vbac';
const a='score-ariscat-complicaciones-pulmonares',p='score-possum-morbimortalidad-quirurgica',q='p-possum-mortalidad-quirurgica';
const base={assessed:1,age:60,cardiac:1,resp:1,sbp:120,pulse:65,gcs:15,hb:14,wbc:7,urea:5,na:140,k:4,ecg:1,severity:1,procedures:1,bloodloss:0,soiling:1,cancer:1,timing:1};
test('Four AN engines, sources, and rejection of missing or invalid fields',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AN).length,4);
 for(const [slug,s] of Object.entries(RECOVERED_V27_AN)){
  assert.ok(s.source.startsWith('https://'));
  assert.match(s.note,/Sin revisión clínica independiente/);
  assert.throws(()=>run(slug,{}));
  assert.throws(()=>run(slug,{...fields(slug),[s.inputs[0].key]:NaN}));
 }
});
test('ARISCAT: baseline, cut points 50/51/80/81, oxygenation 90/91/95/96',()=>{
 const baseA={age:50,spo2:96,infection:0,hb:12,incision:0,duration:1.99,emergency:0};
 assert.equal(calc(a,baseA).value,0);
 assert.equal(calc(a,{...baseA,age:51}).value,3);
 assert.equal(calc(a,{...baseA,age:80}).value,3);
 assert.equal(calc(a,{...baseA,age:81}).value,16);
 assert.equal(calc(a,{...baseA,spo2:95}).value,8);
 assert.equal(calc(a,{...baseA,spo2:91}).value,8);
 assert.equal(calc(a,{...baseA,spo2:90}).value,24);
 assert.equal(calc(a,{...baseA,duration:2}).value,16);
 assert.equal(calc(a,{...baseA,duration:3}).value,16);
 assert.equal(calc(a,{...baseA,duration:3.1}).value,23);
 assert.equal(calc(a,{age:90,spo2:80,infection:1,hb:9,incision:24,duration:4,emergency:1}).value,123);
});
test('POSSUM baseline 12+6 and known published logistic morbidity coefficient',()=>{
 const v=calc(p,base);const expected=100/(1+Math.exp(2.85));
 assert.ok(Math.abs(v.value-expected)<1e-9);
 assert.match(v.secondary,/PS=12 puntos.*OS=6 puntos/);
 assert.throws(()=>calc(p,{...base,assessed:0}));
 assert.throws(()=>calc(p,{...base,cardiac:3}));
 assert.throws(()=>calc(p,{...base,na:99}));
});
test('P-POSSUM baseline 12+6, exact logistic coefficients and monotonicity',()=>{
 const v=calc(q,base);const R=-9.065+0.1692*12+0.1550*6;
 assert.ok(Math.abs(v.value-100/(1+Math.exp(-R)))<1e-9);
 assert.ok(calc(q,{...base,age:90,cardiac:8,resp:8,bloodloss:1200}).value>v.value);
 assert.match(v.secondary,/PS=12 puntos.*OS=6 puntos/);
});

test('Flamm-Geiger historical VBAC points 0 to 10 and cervical boundaries',()=>{
 const x={case:1,age:40,vaginal:0,notFTP:0,efface:24,dilation:3.9};
 assert.equal(calc(f,x).value,0);
 assert.equal(calc(f,{...x,age:39}).value,2);
 assert.equal(calc(f,{...x,efface:25}).value,1);
 assert.equal(calc(f,{...x,efface:75}).value,1);
 assert.equal(calc(f,{...x,efface:76}).value,2);
 assert.equal(calc(f,{...x,age:39,vaginal:4,notFTP:1,efface:80,dilation:4}).value,10);
 assert.throws(()=>calc(f,{...x,case:0}));
});
