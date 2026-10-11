import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AK,calculateRecoveredV27AK as run} from '../src/calculators/recoveredV27AK.ts';
const vals=(s,o={})=>Object.fromEntries(RECOVERED_V27_AK[s].inputs.map(f=>[f.key,o[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(s,o={})=>run(s,vals(s,o));
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} !== ${b}`);
test('AK defines sourced variables, validates all entries and population confirmations',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AK).length,3);
 for(const [s,cfg] of Object.entries(RECOVERED_V27_AK)){assert.ok(cfg.source.startsWith('https://'));assert.throws(()=>run(s,{}));assert.throws(()=>calc(s));}
});
test('CLIF-C ACLF uses CLIF-C OF 6–18 (not SOFA classic), age and natural log',()=>{
 const s='score-clif-c-aclf-insuficiencia-hepatica';
 approx(calc(s,{aclf:1,clifof:10,age:50,wbc:10}).value,10*(0.33*10+0.04*50+0.63*Math.log(10)-2));
 assert.throws(()=>calc(s,{aclf:1,clifof:5,age:50,wbc:10}));
});
test('CLIF-C AD uses five parameters and natural logarithms in patients without ACLF',()=>{
 const s='score-clif-c-ad-cirrosis-descompensada';
 approx(calc(s,{ad:1,age:55,creatinine:2,inr:1.8,wbc:12,na:130}).value,
  10*(0.03*55+0.66*Math.log(2)+1.71*Math.log(1.8)+0.88*Math.log(12)-0.05*130+8));
 assert.throws(()=>calc(s,{ad:0}));
 assert.throws(()=>calc(s,{ad:1,inr:0}));
});
test('Original MIPI includes log10 of 10^9/L WBC count and LDH/ULN',()=>{
 const s='mipi-score-linfoma-celulas-manto';
 const x={confirmed:1,age:60,ecog:2,ldh:400,ldhuln:200,wbc:10};
 approx(calc(s,x).value,0.03535*60+0.6978+1.367*Math.log10(2)+0.9393*Math.log10(10));
 assert.throws(()=>calc(s,{...x,confirmed:0}));assert.throws(()=>calc(s,{...x,ldhuln:0}));
});
