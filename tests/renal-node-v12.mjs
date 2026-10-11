import assert from 'node:assert/strict';
import * as r from '../src/calculators/renal.ts';
let passed=0;
function check(label, fn){fn();passed++;console.log('PASS',label)}
const near=(x,y,t=0.11)=>assert.ok(Math.abs(x-y)<=t,`${x} vs ${y}`);
check('Cockcroft-Gault male',()=>near(r.calculateCockcroftGault(65,70,1.2,'male').value,60.8));
check('Cockcroft-Gault female',()=>near(r.calculateCockcroftGault(65,70,1.2,'female').value,51.6));
check('CKD-EPI adult',()=>assert.ok(r.calculateCKDEPI2021(1.1,55,'male').value>0));
check('Bedside Schwartz',()=>near(r.calculateBedsideSchwartz(120,.6).value,82.6));
check('Schwartz with coefficient',()=>near(r.calculateSchwartzPediatric(120,.6).value,82.6));
check('FENa',()=>near(r.calculateFENa(40,140,100,1).value,.29,.01));
check('FEUrea',()=>near(r.calculateFEUrea(200,40,100,1).value,5));
check('Free water deficit',()=>near(r.calculateFreeWaterDeficit(150,70,'male').value,3));
for(const [name,run] of [
 ['CG',()=>r.calculateCockcroftGault(65,70,Infinity,'male')],
 ['CG invalid sex',()=>r.calculateCockcroftGault(65,70,1,'other')],
 ['CKD NaN',()=>r.calculateCKDEPI2021(NaN,55,'male')],
 ['CKD infinity',()=>r.calculateCKDEPI2021(Infinity,55,'male')],
 ['CKD age',()=>r.calculateCKDEPI2021(1,17,'male')],
 ['Schwartz negative',()=>r.calculateSchwartzPediatric(-1,.6)],
 ['Schwartz k',()=>r.calculateSchwartzPediatric(120,.6,Infinity)],
 ['Bedside NaN',()=>r.calculateBedsideSchwartz(NaN,.6)],
 ['FENa NaN',()=>r.calculateFENa(NaN,140,100,1)],
 ['FENa negative',()=>r.calculateFENa(-4,140,100,1)],
 ['FEUrea infinity',()=>r.calculateFEUrea(Infinity,40,100,1)],
 ['FEUrea zero',()=>r.calculateFEUrea(200,40,0,1)],
 ['Water weight',()=>r.calculateFreeWaterDeficit(150,-70,'male')],
 ['Water target zero',()=>r.calculateFreeWaterDeficit(150,70,'male','adult',0)],
 ['Water target above sodium',()=>r.calculateFreeWaterDeficit(150,70,'male','adult',160)],
 ['Water sodium infinity',()=>r.calculateFreeWaterDeficit(Infinity,70,'male')],
]) check(name,()=>assert.equal(run().formattedValue,'--'));
console.log(`TOTAL: ${passed} passed`);
