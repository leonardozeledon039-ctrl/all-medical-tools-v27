/** A SMALL arithmetic cross-check. It is NOT independent clinical validation. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
 calculateBMI, calculateBSA, calculateIdealBodyWeight,
 calculateEnergyExpenditure,calculateWaistToHipRatio
} from '../src/calculators/anthropometry.ts';
import {
 calculateCockcroftGault,calculateCKDEPI2021,
 calculateSchwartzPediatric,calculateFENa,
 calculateFEUrea,calculateFreeWaterDeficit
} from '../src/calculators/renal.ts';
test('IMC adulto 70 kg / 1.75² y percentiles pediátricos no sustituidos por cortes adultos',()=>{
 assert.equal(calculateBMI(70,175,30,'male').value,22.9);
 const pediatric=calculateBMI(40,145,13,'female');
 assert.match(pediatric.interpretation,/percentiles|Z-score/);
 assert.notEqual(pediatric.riskLevel,'normal');
 assert.equal(calculateBMI(0,175,30,'male').formattedValue,'--');
});
test('Mosteller y peso ideal Devine con casos aritméticos',()=>{
 assert.equal(calculateBSA(70,175).value,1.84);
 assert.equal(calculateIdealBodyWeight(177.8,'male').value,73);
 assert.equal(calculateBSA(70,0).formattedValue,'--');
});
test('Mifflin St Jeor y relación cintura-cadera',()=>{
 assert.equal(calculateEnergyExpenditure(70,175,30,'male').value,1649);
 assert.equal(calculateEnergyExpenditure(70,175,30,'female').value,1483);
 assert.equal(calculateWaistToHipRatio(90,100,'male').value,0.90);
});
test('Cockcroft-Gault y Bedside Schwartz aritméticos',()=>{
 assert.equal(calculateCockcroftGault(60,70,1,'male').value,77.8);
 assert.equal(calculateSchwartzPediatric(120,0.6).value,82.6);
 assert.equal(calculateCockcroftGault(60,70,0,'male').formattedValue,'--');
});
test('CKD-EPI 2021 devuelve un resultado plausible finito en ejemplo controlado',()=>{
 const result=calculateCKDEPI2021(1,50,'male');
 assert.equal(Number.isFinite(result.value),true);
 assert.ok(result.value >= 90 && result.value <= 94);
 assert.equal(calculateCKDEPI2021(1,10,'male').formattedValue,'--');
});
test('FENa, FEUrea y déficit de agua libre con denominadores comprobados',()=>{
 assert.equal(calculateFENa(20,140,100,1).value,0.14);
 assert.equal(calculateFEUrea(100,50,100,1).value,2);
 assert.equal(calculateFreeWaterDeficit(160,70,'male','adult',140).value,6);
 assert.equal(calculateFENa(20,140,0,1).formattedValue,'--');
});
