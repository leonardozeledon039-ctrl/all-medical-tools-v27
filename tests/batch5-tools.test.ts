import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMmrcDyspnea,
  calculateCatScore,
  calculateGoldClassification,
  calculatePefPercent,
  evaluateLightsCriteria,
  calculatePleuralAlbuminGradient,
  calculateHorowitzIndex,
  calculateRiceIndex,
  calculateOxygenationIndex,
  calculateOsiIndex,
  evaluateBerlinArds,
  calculateDrivingPressure,
  calculateStaticCompliance,
  calculateDynamicCompliance,
  calculateAirwayResistance,
  calculateRsbi,
  calculateVentilationVolumes,
  calculateDeadSpaceFraction,
  calculateAlveolarGasEquation,
  calculateEpworthSleepiness,
  calculateCpisScore,
  calculateMurrayScore,
  calculateHacorScore,
  convertSpo2Fio2ToPao2Fio2,
  calculateCao2AndDo2
} from '../src/calculators/batch5Tools.ts';

describe('Batch 5 Clinical Tools Suite (473 - 497)', () => {
  // 473: mMRC
  it('473 - evaluates mMRC dyspnea grades', () => {
    const g2 = calculateMmrcDyspnea(2);
    assert.strictEqual(g2.score, 'Grado 2');
    assert.match(g2.riskLevel, /Moderada/i);

    const g4 = calculateMmrcDyspnea(4);
    assert.strictEqual(g4.score, 'Grado 4');
    assert.match(g4.riskLevel, /Muy Grave/i);
  });

  // 474: CAT
  it('474 - calculates COPD Assessment Test total and impact level', () => {
    const low = calculateCatScore([1, 1, 0, 1, 1, 1, 1, 1]); // 7
    assert.strictEqual(low.score, 7);
    assert.match(low.riskLevel, /Bajo Impacto/i);

    const high = calculateCatScore([4, 4, 3, 4, 3, 4, 3, 3]); // 28
    assert.strictEqual(low.score, 7);
    assert.strictEqual(high.score, 28);
    assert.match(high.riskLevel, /Alto Impacto/i);
  });

  // 475: GOLD 2024 ABE
  it('475 - classifies COPD by GOLD 2024 ABE tool', () => {
    const groupE = calculateGoldClassification({
      fev1Percent: 45,
      mmrcOrCat: 'low',
      moderateExacerbations: 1,
      hospitalExacerbations: 1
    });
    assert.strictEqual(groupE.score, 'GOLD 3 (Grave) - Grupo E');
    assert.match(groupE.riskLevel, /Grupo E/i);

    const groupB = calculateGoldClassification({
      fev1Percent: 65,
      mmrcOrCat: 'high',
      moderateExacerbations: 0,
      hospitalExacerbations: 0
    });
    assert.strictEqual(groupB.score, 'GOLD 2 (Moderado) - Grupo B');
  });

  // 476: PEF
  it('476 - calculates PEF % predicted and clinical traffic light zone', () => {
    // 40yo male, 175cm -> predicted = ((75)*5 + 175) - (0.45*15) = 550 - 6.75 = 543 L/min.
    // If measured = 450 -> 450 / 543 = 83% (Green)
    const green = calculatePefPercent({ measuredPef: 450, ageYears: 40, heightCm: 175, sex: 'male' });
    assert.match(green.riskLevel, /Zona Verde/i);

    const red = calculatePefPercent({ measuredPef: 200, ageYears: 40, heightCm: 175, sex: 'male' });
    assert.match(red.riskLevel, /Zona Roja/i);
  });

  // 477: Light's Criteria
  it('477 - differentiates exudate vs transudate using Light criteria', () => {
    // Exudate: pleural/serum protein = 3.5 / 6.0 = 0.58 (> 0.5)
    const exudate = evaluateLightsCriteria({
      pleuralProtein: 3.5,
      serumProtein: 6.0,
      pleuralLdh: 200,
      serumLdh: 250
    });
    assert.strictEqual(exudate.score, 'Exudado');

    // Transudate: all criteria negative
    const transudate = evaluateLightsCriteria({
      pleuralProtein: 2.0,
      serumProtein: 6.5,
      pleuralLdh: 80,
      serumLdh: 220
    });
    assert.strictEqual(transudate.score, 'Trasudado');
  });

  // 478: Serum-Pleural Albumin Gradient
  it('478 - calculates serum-pleural albumin gradient to reclassify diuresed transudates', () => {
    // Serum alb 3.8, Pleural alb 2.2 -> gradient 1.6 (> 1.2 -> transudate)
    const transudate = calculatePleuralAlbuminGradient({ serumAlbumin: 3.8, pleuralAlbumin: 2.2 });
    assert.strictEqual(transudate.score, '1.6 g/dL');
    assert.match(transudate.riskLevel, /Trasudado/i);

    // True exudate: gradient 0.8 (<= 1.2)
    const trueExudate = calculatePleuralAlbuminGradient({ serumAlbumin: 3.5, pleuralAlbumin: 2.7 });
    assert.strictEqual(trueExudate.score, '0.8 g/dL');
    assert.match(trueExudate.riskLevel, /Exudado Verdadero/i);
  });

  // 479: Horowitz Index
  it('479 - calculates Horowitz index across Berlin ARDS tiers', () => {
    const severe = calculateHorowitzIndex({ paO2: 70, fiO2DecimalOrPercent: 0.8 }); // 88 mmHg
    assert.strictEqual(severe.score, 88);
    assert.match(severe.riskLevel, /SDRA Grave/i);

    const normal = calculateHorowitzIndex({ paO2: 95, fiO2DecimalOrPercent: 21 }); // 452
    assert.ok(typeof normal.score === 'number' && normal.score > 300);
    assert.match(normal.riskLevel, /Normal/i);
  });

  // 480: Rice Index (SaO2/FiO2)
  it('480 - calculates non-invasive Rice index (SpO2/FiO2)', () => {
    // SpO2 90% on FiO2 0.50 -> S/F = 180 (<= 235: moderate-severe)
    const severe = calculateRiceIndex({ spO2Percent: 90, fiO2DecimalOrPercent: 0.5 });
    assert.strictEqual(severe.score, 180);
    assert.match(severe.riskLevel, /Moderado a Grave/i);
  });

  // 481: Oxygenation Index (OI)
  it('481 - calculates Oxygenation Index in pediatric PARDS', () => {
    // MAP = 18 cmH2O, FiO2 = 80%, PaO2 = 60 mmHg -> OI = (18 * 80) / 60 = 24 (Severe PARDS)
    const severe = calculateOxygenationIndex({ meanAirwayPressure: 18, fiO2Percent: 80, paO2: 60 });
    assert.strictEqual(severe.score, 24);
    assert.match(severe.riskLevel, /PARDS Grave/i);
  });

  // 482: OSI Index
  it('482 - calculates non-invasive Oxygen Saturation Index (OSI)', () => {
    // MAP = 14 cmH2O, FiO2 = 60%, SpO2 = 92% -> OSI = (14 * 60) / 92 = 9.1 (Moderate)
    const mod = calculateOsiIndex({ meanAirwayPressure: 14, fiO2Percent: 60, spO2: 92 });
    assert.strictEqual(mod.score, 9.1);
    assert.match(mod.riskLevel, /PARDS Moderado/i);
  });

  // 483: Berlin Definition
  it('483 - evaluates Berlin definition of ARDS', () => {
    const ardsCase = evaluateBerlinArds({
      timingWithin7Days: true,
      bilateralOpacitiesXrayOrCt: true,
      notFullyExplainedByHeartFailure: true,
      peepCmH2O: 10,
      paO2FiO2Ratio: 90
    });
    assert.strictEqual(ardsCase.score, 'SDRA Grave');
  });

  // 484: Driving Pressure
  it('484 - calculates Driving Pressure and safety cutoff', () => {
    // Pplat = 28, PEEP = 10 -> deltaP = 18 (> 14 cmH2O: elevated risk)
    const high = calculateDrivingPressure({ plateauPressureCmH2O: 28, totalPeepCmH2O: 10 });
    assert.strictEqual(high.score, '18 cmH2O');
    assert.match(high.riskLevel, /Elevada/i);

    const safe = calculateDrivingPressure({ plateauPressureCmH2O: 22, totalPeepCmH2O: 10 });
    assert.strictEqual(safe.score, '12 cmH2O');
    assert.match(safe.riskLevel, /Segura/i);
  });

  // 485: Static Compliance
  it('485 - calculates static compliance C_stat', () => {
    // Vt = 420 mL, Pplat = 24, PEEP = 10 -> deltaP = 14 -> C_stat = 420 / 14 = 30 mL/cmH2O
    const res = calculateStaticCompliance({ tidalVolumeMl: 420, plateauPressureCmH2O: 24, totalPeepCmH2O: 10 });
    assert.strictEqual(res.score, '30 mL/cmH2O');
    assert.match(res.riskLevel, /Moderadamente Disminuida/i);
  });

  // 486: Dynamic Compliance
  it('486 - calculates dynamic compliance C_dyn', () => {
    // Vt = 450, Ppeak = 30, PEEP = 10 -> delta = 20 -> C_dyn = 22.5 mL/cmH2O
    const res = calculateDynamicCompliance({ tidalVolumeMl: 450, peakPressureCmH2O: 30, totalPeepCmH2O: 10 });
    assert.strictEqual(res.score, '22.5 mL/cmH2O');
    assert.match(res.riskLevel, /Muy Disminuida/i);
  });

  // 487: Airway Resistance
  it('487 - calculates airway resistance R_aw', () => {
    // Ppeak = 35, Pplat = 20 -> gradient = 15. Flow = 60 L/min (= 1.0 L/s) -> Raw = 15 cmH2O/L/s
    const res = calculateAirwayResistance({
      peakPressureCmH2O: 35,
      plateauPressureCmH2O: 20,
      inspiratoryFlowLitersMin: 60
    });
    assert.strictEqual(res.score, '15 cmH2O/(L/s)');
  });

  // 488: RSBI (Tobin Index)
  it('488 - calculates Rapid Shallow Breathing Index (RSBI) for extubation readiness', () => {
    // RR = 20, Vt = 0.45 L -> 20 / 0.45 = 44 (< 105: favorable)
    const success = calculateRsbi({ respiratoryRate: 20, tidalVolumeLiters: 0.45 });
    assert.strictEqual(success.score, 44);
    assert.match(success.riskLevel, /Favorable/i);

    // RR = 35, Vt = 0.25 L -> 35 / 0.25 = 140 (>= 105: failure risk)
    const fail = calculateRsbi({ respiratoryRate: 35, tidalVolumeLiters: 0.25 });
    assert.strictEqual(fail.score, 140);
    assert.match(fail.riskLevel, /Desfavorable/i);
  });

  // 489: Minute Ventilation
  it('489 - calculates minute ventilation and effective alveolar ventilation', () => {
    // RR = 15, Vt = 500 mL -> VE = 7.5 L/min. Weight = 70 kg -> Vd ~ 154 mL -> VA = 15 * 346 = 5.2 L/min
    const res = calculateVentilationVolumes({ respiratoryRate: 15, tidalVolumeMl: 500, patientWeightKg: 70 });
    assert.match(res.score as string, /7.5 L\/min/);
  });

  // 490: Dead Space Fraction
  it('490 - calculates Bohr-Enghoff dead space fraction Vd/Vt', () => {
    // PaCO2 = 50, PeCO2 = 25 -> Vd/Vt = (50 - 25) / 50 = 0.50
    const res = calculateDeadSpaceFraction({ paCO2: 50, peCO2MixedExpired: 25 });
    assert.strictEqual(res.score, 0.5);
    assert.match(res.riskLevel, /Aumentado/i);
  });

  // 491: Alveolar Gas Equation
  it('491 - calculates PAO2 and Alveolar-Arterial gradient', () => {
    // FiO2 21%, PaCO2 40, PaO2 95 -> PAO2 = (760 - 47)*0.21 - (40 / 0.8) = 149.7 - 50 = 99.7 mmHg
    // A-a gradient = 99.7 - 95 = 4.7 mmHg (Normal)
    const res = calculateAlveolarGasEquation({ fiO2Percent: 21, paCO2: 40, paO2: 95 });
    assert.match(res.score as string, /4.7 mmHg/);
    assert.match(res.riskLevel, /Fisiológico/i);
  });

  // 492: Epworth Sleepiness Scale
  it('492 - calculates Epworth Sleepiness Scale (ESS)', () => {
    // High sleepiness: score = 19
    const severe = calculateEpworthSleepiness([3, 2, 3, 2, 2, 3, 2, 2]);
    assert.strictEqual(severe.score, '19/24');
    assert.match(severe.riskLevel, /Severa/i);
  });

  // 493: CPIS Score
  it('493 - calculates Clinical Pulmonary Infection Score (CPIS) for VAP', () => {
    // Temp (2), WBC (1), Secretions (2), PaO2/FiO2 (2), Infiltrates (1), Micro (0) -> 8 (> 6)
    const vap = calculateCpisScore({
      temperatureScore: 2,
      wbcScore: 1,
      secretionsScore: 2,
      pao2Fio2Score: 2,
      radiographScore: 1,
      microbiologyScore: 0
    });
    assert.strictEqual(vap.score, 8);
    assert.match(vap.riskLevel, /Alta Probabilidad/i);
  });

  // 494: Murray Score
  it('494 - calculates Murray lung injury score (LIS)', () => {
    // 3, 3, 3, 3 -> sum 12 -> mean 3.0 (> 2.5: severe)
    const severe = calculateMurrayScore({
      xrayQuadrantsScore: 3,
      pao2Fio2Score: 3,
      peepScore: 3,
      complianceScore: 3
    });
    assert.strictEqual(severe.score, 3.0);
    assert.match(severe.riskLevel, /Severo/i);
  });

  // 495: HACOR Score
  it('495 - calculates HACOR score for NIV failure', () => {
    // HR 125 (+1), pH 7.28 (+3), GCS 13 (+2), P/F 140 (+5), RR 36 (+2) -> total 13 (> 5)
    const fail = calculateHacorScore({
      heartRate: 125,
      ph: 7.28,
      gcs: 13,
      pao2Fio2: 140,
      respiratoryRate: 36
    });
    assert.strictEqual(fail.score, 13);
    assert.match(fail.riskLevel, /Alto Riesgo de Fracaso/i);
  });

  // 496: SpO2/FiO2 to PaO2/FiO2
  it('496 - converts SpO2/FiO2 to estimated PaO2/FiO2', () => {
    // SpO2 92% on FiO2 0.50 -> S/F = 184 -> eP/F = 0.73 * 184 + 21 = 155 mmHg (Moderate ARDS)
    const res = convertSpo2Fio2ToPao2Fio2({ spO2Percent: 92, fiO2DecimalOrPercent: 0.5 });
    assert.match(res.score as string, /155 mmHg/);
    assert.match(res.riskLevel, /SDRA Moderado/i);
  });

  // 497: CaO2 and DO2
  it('497 - calculates arterial oxygen content (CaO2) and delivery (DO2)', () => {
    // Hb = 14 g/dL, SaO2 = 98%, PaO2 = 90 mmHg, CO = 5.0 L/min
    // CaO2 = 1.34 * 14 * 0.98 + 0.0031 * 90 = 18.38 + 0.28 = 18.7 mL/dL
    // DO2 = 5.0 * 18.66 * 10 = ~933 mL/min
    const res = calculateCao2AndDo2({
      hemoglobinGDl: 14,
      saO2Percent: 98,
      paO2MmHg: 90,
      cardiacOutputLMin: 5.0
    });
    assert.match(res.score as string, /CaO2: 18.7 mL\/dL/);
    assert.match(res.riskLevel, /Adecuado/i);
  });
});
