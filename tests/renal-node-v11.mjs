import assert from 'node:assert/strict';
import { calculateCockcroftGault as cg, calculateCKDEPI2021 as ckd, calculateBedsideSchwartz as sch, calculateFENa as fena, calculateFEUrea as feurea, calculateFreeWaterDeficit as water } from '../src/calculators/renal.ts';
const near=(a,b,t=0.11)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
near(cg(65,70,1.2,'male').value,60.8);near(cg(65,70,1.2,'female').value,51.6);
for(const x of [cg(65,70,0,'male'),cg(65,-70,1.2,'male'),cg(65,70,NaN,'male')])assert.equal(x.formattedValue,'--');
near(sch(120,0.6).value,82.6);near(fena(40,140,100,1).value,0.29,0.01);near(feurea(200,40,100,1).value,5);near(water(150,70,'male').value,3,0.11);
assert.ok(ckd(1.1,55,'male').value>0);
console.log('PASS: 10 renal numerical and invalid-input assertions');
