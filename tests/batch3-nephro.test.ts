import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateVereckeiAlgorithm,
  evaluatePegueroLoPresti,
  calculateModifiedShockIndex,
  calculateMdrd4Egfr,
  calculateCkdEpi2012CystatinC,
  calculateCkdEpi2021Combined,
  calculateFasEgfr,
  calculateMayoQuadraticGfr,
  calculateKineticEgfr,
  evaluateKdigoAki,
  evaluateRifleCriteria,
  evaluateAkinCriteria,
  calculateKfre4,
  calculateKfre8,
  calculateFeua,
  calculateFemg,
  calculateFepo4,
  calculateFek,
  calculateTtkg,
  calculateCaPProduct,
  calculateAdrogueMadias,
  calculateEdelmanSodium,
  calculateTotalSodiumDeficit,
  calculateHypertonicSalineRate,
  calculateTotalBodyKDeficit
} from '../src/calculators/nephroBatch3.ts';

describe('Batch 3 Nephrology & Electrolytes Tools Suite (Tools 423 - 447)', () => {
  // Tool 423: Vereckei aVR
  it('Vereckei aVR algorithm detects VT vs SVT', () => {
    const vt = evaluateVereckeiAlgorithm({
      initialRWave: true,
      initialRorQWidthOver40Ms: false,
      notchOnDescendingLimb: false,
      viVtRatioLessOrEqual1: false
    });
    assert.ok(vt.score.toString().includes('TAQUICARDIA VENTRICULAR'));

    const svt = evaluateVereckeiAlgorithm({
      initialRWave: false,
      initialRorQWidthOver40Ms: false,
      notchOnDescendingLimb: false,
      viVtRatioLessOrEqual1: false
    });
    assert.ok(svt.score.toString().includes('TSV con aberrancia'));
  });

  // Tool 424: Peguero-Lo Presti
  it('Peguero-Lo Presti ECG criteria detects LVH', () => {
    const posMale = evaluatePegueroLoPresti({
      deepestSWaveMm: 16,
      sWaveV4Mm: 14,
      sex: 'male'
    });
    // 16 + 14 = 30 >= 28
    assert.strictEqual(posMale.score, '30 mm');
    assert.ok(posMale.riskLevel.includes('Positiva'));

    const negMale = evaluatePegueroLoPresti({
      deepestSWaveMm: 12,
      sWaveV4Mm: 10,
      sex: 'male'
    });
    assert.ok(negMale.riskLevel.includes('Negativo'));
  });

  // Tool 425: Modified Shock Index (MSI)
  it('Modified Shock Index calculates HR/MAP ratio', () => {
    const normal = calculateModifiedShockIndex({
      heartRate: 75,
      sbp: 120,
      dbp: 80
    });
    // MAP = 80 + 40/3 = 93.33; MSI = 75 / 93.33 = 0.80
    assert.strictEqual(normal.score, 0.8);
    assert.ok(normal.riskLevel.includes('Normal'));

    const shock = calculateModifiedShockIndex({
      heartRate: 125,
      sbp: 85,
      dbp: 55
    });
    assert.ok((shock.score as number) > 1.3);
    assert.ok(shock.riskLevel.includes('Alto Riesgo'));
  });

  // Tool 426: MDRD-4 IDMS
  it('MDRD-4 calculates standardized eGFR', () => {
    const res = calculateMdrd4Egfr({
      serumCreatinine: 1.0,
      age: 60,
      sex: 'male'
    });
    assert.ok(parseFloat(res.score as string) > 50);
  });

  // Tool 427: CKD-EPI 2012 Cystatin C
  it('CKD-EPI 2012 Cystatin C calculates eGFR', () => {
    const res = calculateCkdEpi2012CystatinC({
      cystatinC: 0.9,
      age: 55,
      sex: 'female'
    });
    assert.ok(parseFloat(res.score as string) > 60);
  });

  // Tool 428: CKD-EPI 2021 Creatinine-Cystatin C Combined
  it('CKD-EPI 2021 combined formula provides accurate eGFR', () => {
    const res = calculateCkdEpi2021Combined({
      serumCreatinine: 1.1,
      cystatinC: 0.95,
      age: 50,
      sex: 'male'
    });
    assert.ok(parseFloat(res.score as string) > 60);
  });

  // Tool 429: FAS (Full Age Spectrum)
  it('FAS equation calculates continuous eGFR', () => {
    const res = calculateFasEgfr({
      serumCreatinine: 0.90,
      age: 35,
      sex: 'male'
    });
    // Q is 0.90, normalizedCr = 1.0, eGFR = 107.3 / 1 = 107.3
    assert.strictEqual(res.score, '107.3 mL/min/1.73m²');
  });

  // Tool 430: Mayo Clinic Quadratic GFR
  it('Mayo quadratic formula calculates GFR for preserved renal function', () => {
    const res = calculateMayoQuadraticGfr({
      serumCreatinine: 0.8,
      age: 40,
      sex: 'male'
    });
    assert.ok(parseFloat(res.score as string) > 80);
  });

  // Tool 431: Kinetic eGFR
  it('Kinetic eGFR accounts for acute creatinine change', () => {
    const res = calculateKineticEgfr({
      baselineCr: 1.0,
      baselineEgfr: 90,
      initialCr: 1.5,
      currentCr: 2.5,
      hoursBetween: 24,
      weightKg: 70
    });
    assert.ok(typeof res.score === 'string');
  });

  // Tool 432: KDIGO AKI
  it('KDIGO criteria stages acute kidney injury', () => {
    const stage1 = evaluateKdigoAki({
      baselineCr: 1.0,
      currentCr: 1.4,
      crIncrease48h: 0.4,
      urineOutputMlKgH: 0.8,
      oliguriaHours: 0,
      receivedRrt: false
    });
    assert.strictEqual(stage1.score, 'Estadio 1');

    const stage3 = evaluateKdigoAki({
      baselineCr: 1.0,
      currentCr: 4.2,
      crIncrease48h: 2.0,
      urineOutputMlKgH: 0.2,
      oliguriaHours: 24,
      receivedRrt: false
    });
    assert.strictEqual(stage3.score, 'Estadio 3');
  });

  // Tool 433: RIFLE Criteria
  it('RIFLE criteria classifies Risk, Injury, and Failure', () => {
    const res = evaluateRifleCriteria({
      crFoldIncrease: 2.2,
      gfrDecreasePercent: 50,
      urineOutputHoursUnder05: 14
    });
    assert.ok(res.score.toString().includes('Injury'));
  });

  // Tool 434: AKIN Criteria
  it('AKIN criteria stages AKI within 48h window', () => {
    const res = evaluateAkinCriteria({
      crAbsoluteIncrease48h: 0.4,
      crFoldIncrease: 1.5,
      urineOutputHoursUnder05: 8
    });
    assert.strictEqual(res.score, 'Estadio 1');
  });

  // Tool 435: KFRE 4-Variable
  it('KFRE 4-variable equation predicts 2 and 5 year kidney failure risk', () => {
    const res = calculateKfre4({
      age: 65,
      sex: 'male',
      egfr: 28,
      acrMgG: 450
    });
    assert.ok(res.details?.risk2y > 0);
    assert.ok(res.details?.risk5y > 0);
  });

  // Tool 436: KFRE 8-Variable
  it('KFRE 8-variable equation computes calibrated risk', () => {
    const res = calculateKfre8({
      age: 60,
      sex: 'female',
      egfr: 25,
      acrMgG: 300,
      calciumMgDl: 9.2,
      phosphateMgDl: 4.2,
      bicarbonateMeqL: 22,
      albuminGDl: 3.8
    });
    assert.ok(parseFloat(res.score as string) > 0);
  });

  // Tool 437: FEUA (Fractional Excretion of Uric Acid)
  it('FEUA calculates uric acid clearance fraction', () => {
    const res = calculateFeua({
      urineUricAcid: 40,
      serumCreatinine: 1.0,
      serumUricAcid: 3.5,
      urineCreatinine: 80
    });
    // (40 * 1.0) / (3.5 * 80) = 40 / 280 = 14.3%
    assert.strictEqual(res.score, '14.3%');
    assert.ok(res.riskLevel.includes('Elevada'));
  });

  // Tool 438: FEMg (Fractional Excretion of Magnesium)
  it('FEMg determines tubular magnesium wasting', () => {
    const res = calculateFemg({
      urineMgMgDl: 5.0,
      serumMgMgDl: 1.4,
      serumCrMgDl: 1.0,
      urineCrMgDl: 70
    });
    // (5.0 * 1.0) / (0.7 * 1.4 * 70) = 5 / 68.6 = 7.3%
    assert.strictEqual(res.score, '7.3%');
    assert.ok(res.riskLevel.includes('Pérdida Renal'));
  });

  // Tool 439: FEPO4 / TRP
  it('FEPO4 calculates phosphate excretion fraction and TRP', () => {
    const res = calculateFepo4({
      urinePhosphateMgDl: 30,
      serumPhosphateMgDl: 2.0,
      serumCreatinineMgDl: 1.0,
      urineCreatinineMgDl: 60
    });
    // (30 * 1.0) / (2.0 * 60) = 30 / 120 = 25%
    assert.strictEqual(res.details?.fepo4, 25);
    assert.strictEqual(res.details?.trp, 75);
  });

  // Tool 440: FEK (Fractional Excretion of Potassium)
  it('FEK assesses renal potassium handling', () => {
    const res = calculateFek({
      urineKMeqL: 25,
      serumKMeqL: 3.2,
      serumCreatinineMgDl: 1.0,
      urineCreatinineMgDl: 50
    });
    // (25 * 1.0) / (3.2 * 50) = 25 / 160 = 15.6%
    assert.strictEqual(res.score, '15.6%');
  });

  // Tool 441: TTKG
  it('TTKG calculates transtubular potassium gradient', () => {
    const res = calculateTtkg({
      urineKMeqL: 45,
      serumKMeqL: 4.0,
      urineOsmMolecules: 600,
      serumOsmMolecules: 290
    });
    // (45 / 4.0) / (600 / 290) = 11.25 / 2.069 = 5.4
    assert.strictEqual(res.score, 5.4);
  });

  // Tool 442: Ca x P Product
  it('Ca x P product flags calciphylaxis risk threshold', () => {
    const normal = calculateCaPProduct({ serumCalciumMgDl: 9.0, serumPhosphateMgDl: 4.5 });
    assert.strictEqual(normal.score, '40.5 mg²/dL²');
    assert.ok(normal.riskLevel.includes('Objetivo'));

    const high = calculateCaPProduct({ serumCalciumMgDl: 10.5, serumPhosphateMgDl: 6.2 });
    assert.strictEqual(high.score, '65.1 mg²/dL²');
    assert.ok(high.riskLevel.includes('Elevado'));
  });

  // Tool 443: Adrogué-Madias Formula
  it('Adrogue-Madias predicts serum sodium variation with infusate', () => {
    const res = calculateAdrogueMadias({
      serumNaMeqL: 118,
      infusateNaMeqL: 513, // Saline 3%
      infusateKMeqL: 0,
      weightKg: 70,
      sex: 'male',
      isElderly: false
    });
    // TBW = 42 L; delta = (513 - 118) / 43 = 395 / 43 = 9.19
    assert.strictEqual(res.details?.deltaNaPerLiter, 9.19);
  });

  // Tool 444: Edelman Sodium Equation
  it('Edelman equation predicts plasma sodium concentration', () => {
    const res = calculateEdelmanSodium({
      exchangeableNaMeq: 2800,
      exchangeableKMeq: 2400,
      totalBodyWaterLiters: 40
    });
    // 1.11 * 5200 / 40 - 25.6 = 1.11 * 130 - 25.6 = 144.3 - 25.6 = 118.7 mEq/L
    assert.strictEqual(res.score, '118.7 mEq/L');
  });

  // Tool 445: Total Sodium Deficit
  it('Total Sodium Deficit calculates mEq deficit', () => {
    const res = calculateTotalSodiumDeficit({
      currentNaMeqL: 120,
      targetNaMeqL: 128,
      weightKg: 70,
      sex: 'male'
    });
    // TBW = 42 L; deficit = 42 * (128 - 120) = 336 mEq
    assert.strictEqual(res.score, '336 mEq');
  });

  // Tool 446: Hypertonic Saline Rate
  it('Hypertonic Saline Rate calculates emergency protocol bolus and rate', () => {
    const res = calculateHypertonicSalineRate({
      weightKg: 70,
      desiredHourlyRiseMeqL: 1.0,
      currentNaMeqL: 115
    });
    assert.ok(res.score.toString().includes('Bolo: 150 mL'));
    assert.ok(res.score.toString().includes('Infusión: 105 mL/h'));
  });

  // Tool 447: Total Body K+ Deficit
  it('Total Body Potassium Deficit estimates deficit in hypokalemia', () => {
    const res = calculateTotalBodyKDeficit({
      currentKMeqL: 2.8,
      weightKg: 70
    });
    assert.ok(res.score.toString().includes('mEq'));
    assert.ok(res.riskLevel.includes('Hipopotasemia'));
  });
});
