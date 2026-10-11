import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRenalFailureIndex,
  calculateUrineOsmolalGap,
  calculateUpCreatinineRatio,
  calculateUpUreaRatio,
  calculateCccr,
  calculateIpss,
  calculateStoneScore,
  calculateArr,
  calculateElectrolyteFreeWaterClearance,
  calculateUrr,
  calculateDaugirdasKtv,
  calculate24hCreatinineClearance,
  calculateFeLi,
  calculateRenalFunctionalReserve,
  evaluateKdigoRiskHeatMap,
  calculateTsatinCkd,
  calculateCockcroftGaultAdjusted,
  calculateUrineOsmolalityBreakdown,
  calculateRtaType2Bicarbonate,
  calculateSpotUrineCalciumCreatinineRatio,
  calculatePsiPortScore,
  calculateSmartCopScore,
  evaluateAtsIdsaSeverePneumonia,
  calculateBodeIndex,
  calculateBodexIndex
} from '../src/calculators/batch4Tools.ts';

describe('Batch 4 Clinical Tools Suite (448 - 472)', () => {
  // 448: RFI
  it('448 - calculates RFI for prerenal azotemia (< 1.0)', () => {
    // UNa = 15, SCr = 1.2, UCr = 40 -> RFI = (15 * 1.2) / 40 = 0.45
    const res = calculateRenalFailureIndex({ uNa: 15, sCr: 1.2, uCr: 40 });
    assert.strictEqual(res.score, 0.45);
    assert.match(res.riskLevel, /Prerrenal/i);
  });

  it('448 - calculates RFI for acute tubular necrosis (>= 1.0)', () => {
    // UNa = 60, SCr = 3.0, UCr = 50 -> RFI = (60 * 3.0) / 50 = 3.6
    const res = calculateRenalFailureIndex({ uNa: 60, sCr: 3.0, uCr: 50 });
    assert.strictEqual(res.score, 3.6);
    assert.match(res.riskLevel, /Intrínseco/i);
  });

  // 449: Urine Osmolal Gap
  it('449 - evaluates urine osmolal gap for normal vs impaired ammonium excretion', () => {
    // measured = 600, uNa = 40, uK = 30, uUrea = 140 mg/dL (140/2.8 = 50) -> calc = 2*(70) + 50 = 190 -> gap = 410
    const normalRes = calculateUrineOsmolalGap({ measuredOsm: 600, uNa: 40, uK: 30, uUreaMgDl: 140 });
    assert.strictEqual(normalRes.score, 410);

    // Impaired in distal RTA: measured = 280, uNa = 60, uK = 50, uUreaMmolL = 40 -> calc = 220 + 40 = 260 -> gap = 20
    const rtaRes = calculateUrineOsmolalGap({ measuredOsm: 280, uNa: 60, uK: 50, uUreaMmolL: 40 });
    assert.strictEqual(rtaRes.score, 20);
    assert.match(rtaRes.riskLevel, /Tipo 1 Distal/i);
  });

  // 450: U/P Cr
  it('450 - evaluates U/P Creatinine ratio', () => {
    const prerenal = calculateUpCreatinineRatio({ uCr: 120, sCr: 1.5 }); // 80 -> > 40
    assert.strictEqual(prerenal.score, 80);
    assert.match(prerenal.riskLevel, /Prerrenal/i);

    const nta = calculateUpCreatinineRatio({ uCr: 30, sCr: 2.0 }); // 15 -> < 20
    assert.strictEqual(nta.score, 15);
    assert.match(nta.riskLevel, /Necrosis Tubular/i);
  });

  // 451: U/P Urea
  it('451 - evaluates U/P Urea ratio', () => {
    const prerenal = calculateUpUreaRatio({ uUrea: 300, sUrea: 30 }); // 10 -> > 8
    assert.strictEqual(prerenal.score, 10);
    assert.match(prerenal.riskLevel, /Prerrenal/i);

    const atn = calculateUpUreaRatio({ uUrea: 50, sUrea: 25 }); // 2 -> < 3
    assert.strictEqual(atn.score, 2);
    assert.match(atn.riskLevel, /Necrosis Tubular/i);
  });

  // 452: CCCR
  it('452 - calculates CCCR for FHH vs Primary Hyperparathyroidism', () => {
    // FHH case: uCa = 4, sCr = 1.0, sCa = 11.5, uCr = 80 -> (4 * 1.0) / (11.5 * 80) = 4 / 920 = 0.0043 (< 0.01)
    const fhh = calculateCccr({ uCa: 4, sCa: 11.5, uCr: 80, sCr: 1.0 });
    assert.strictEqual(fhh.score, 0.0043);
    assert.match(fhh.riskLevel, /FHH/i);

    // PHPT case: uCa = 25, sCr = 1.0, sCa = 11.0, uCr = 60 -> (25 * 1.0) / (11.0 * 60) = 25 / 660 = 0.0379 (> 0.02)
    const phpt = calculateCccr({ uCa: 25, sCa: 11.0, uCr: 60, sCr: 1.0 });
    assert.strictEqual(phpt.score, 0.0379);
    assert.match(phpt.riskLevel, /Hiperparatiroidismo Primario/i);
  });

  // 453: IPSS
  it('453 - calculates IPSS score and severity category', () => {
    const mild = calculateIpss({
      incompleteEmptying: 1, frequency: 1, intermittency: 0, urgency: 1,
      weakStream: 1, straining: 0, nocturia: 1, qol: 1
    });
    assert.strictEqual(mild.score, 5);
    assert.match(mild.riskLevel, /Leve/i);

    const severe = calculateIpss({
      incompleteEmptying: 4, frequency: 4, intermittency: 3, urgency: 4,
      weakStream: 4, straining: 3, nocturia: 4, qol: 5
    });
    assert.strictEqual(severe.score, 26);
    assert.match(severe.riskLevel, /Severa/i);
  });

  // 454: STONE Score
  it('454 - calculates STONE score for ureteral stone risk', () => {
    const high = calculateStoneScore({
      maleSex: true, // 2
      timingHours: 'under6', // 3
      nonBlackRace: true, // 3
      nauseaVomiting: 'vomiting', // 2
      erythrocytesUrinalysis: true // 3
    });
    assert.strictEqual(high.score, 13);
    assert.match(high.riskLevel, /Alta Probabilidad/i);

    const low = calculateStoneScore({
      maleSex: false, // 0
      timingHours: 'over24', // 0
      nonBlackRace: false, // 0
      nauseaVomiting: 'none', // 0
      erythrocytesUrinalysis: false // 0
    });
    assert.strictEqual(low.score, 0);
    assert.match(low.riskLevel, /Baja Probabilidad/i);
  });

  // 455: ARR
  it('455 - evaluates ARR with PRA for primary aldosteronism screening', () => {
    // Aldosterone = 35 ng/dL, PRA = 0.5 ng/mL/h -> ARR = 70 (>= 20)
    const positive = calculateArr({ aldosteroneNgDl: 35, praNgMlH: 0.5 });
    assert.strictEqual(positive.score, 70);
    assert.match(positive.riskLevel, /Positivo/i);

    // Aldosterone = 8 ng/dL, PRA = 1.6 ng/mL/h -> ARR = 5
    const negative = calculateArr({ aldosteroneNgDl: 8, praNgMlH: 1.6 });
    assert.strictEqual(negative.score, 5);
    assert.match(negative.riskLevel, /Negativo/i);
  });

  // 456: Electrolyte Free Water Clearance
  it('456 - calculates Electrolyte Free Water Clearance', () => {
    // V = 2000 mL, sNa = 140, uNa = 30, uK = 20 -> fraction = 50/140 = 0.357 -> E-CH2O = 2000 * (1 - 0.3571) = +1286 mL
    const pos = calculateElectrolyteFreeWaterClearance({ urineVolumeMlDay: 2000, sNa: 140, uNa: 30, uK: 20 });
    assert.strictEqual(pos.score, 1286);
    assert.match(pos.riskLevel, /Positivo/i);

    // Hypertonic urine: V = 1500, sNa = 130, uNa = 100, uK = 50 -> (150/130) > 1 -> negative
    const neg = calculateElectrolyteFreeWaterClearance({ urineVolumeMlDay: 1500, sNa: 130, uNa: 100, uK: 50 });
    assert.ok(typeof neg.score === 'number' && neg.score < 0);
    assert.match(neg.riskLevel, /Negativo/i);
  });

  // 457: URR
  it('457 - calculates Urea Reduction Ratio in hemodialysis', () => {
    // pre = 100, post = 30 -> URR = 70%
    const res = calculateUrr({ preDialysisUrea: 100, postDialysisUrea: 30 });
    assert.strictEqual(res.score, '70%');
    assert.match(res.riskLevel, /Adecuada/i);

    // subdialysis: pre = 80, post = 40 -> 50%
    const sub = calculateUrr({ preDialysisUrea: 80, postDialysisUrea: 40 });
    assert.strictEqual(sub.score, '50%');
    assert.match(sub.riskLevel, /Subdosis/i);
  });

  // 458: Kt/V Daugirdas
  it('458 - calculates spKt/V Daugirdas 2nd generation', () => {
    // pre = 80, post = 25 (r = 0.3125), t = 4h, UF = 2.5L, W = 70kg
    const res = calculateDaugirdasKtv({
      preUrea: 80,
      postUrea: 25,
      treatmentHours: 4,
      ultrafiltrationLiters: 2.5,
      postWeightKg: 70
    });
    assert.ok(typeof res.score === 'number' && res.score >= 1.2);
    assert.match(res.riskLevel, /Dosis/i);
  });

  // 459: 24h Creatinine Clearance
  it('459 - calculates measured 24h creatinine clearance and BSA normalization', () => {
    // uCr = 100 mg/dL, V = 1800 mL, sCr = 1.0 mg/dL -> (100 * 1800) / (1.0 * 1440) = 125 mL/min
    const res = calculate24hCreatinineClearance({
      uCrMgDl: 100,
      urineVolumeMl: 1800,
      sCrMgDl: 1.0,
      weightKg: 70,
      heightCm: 175,
      sex: 'male'
    });
    assert.strictEqual(res.score, 125);
    assert.match(res.riskLevel, /Conservado/i);
  });

  // 460: FELi
  it('460 - calculates Fractional Excretion of Lithium', () => {
    // uLi = 1.5, sLi = 0.8, uCr = 100, sCr = 1.0 -> (1.5 * 1.0) / (0.8 * 100) * 100 = 1.875 -> 1.9%
    const res = calculateFeLi({ uLiMeqL: 1.5, sLiMeqL: 0.8, uCrMgDl: 100, sCrMgDl: 1.0 });
    assert.strictEqual(res.score, '1.9%');
    assert.match(res.riskLevel, /Disminuida/i);
  });

  // 461: Renal Functional Reserve
  it('461 - evaluates renal functional reserve after protein load', () => {
    const intact = calculateRenalFunctionalReserve({ baselineEgfr: 90, peakEgfrAfterProteinLoad: 115 });
    assert.match(intact.riskLevel, /Intacta/i);

    const exhausted = calculateRenalFunctionalReserve({ baselineEgfr: 50, peakEgfrAfterProteinLoad: 52 });
    assert.match(exhausted.riskLevel, /Disminuida/i);
  });

  // 462: KDIGO Heat Map
  it('462 - evaluates KDIGO combined GFR and albuminuria heat map', () => {
    const lowRisk = evaluateKdigoRiskHeatMap({ egfr: 95, uacrMgG: 15 });
    assert.strictEqual(lowRisk.score, 'G1A1');
    assert.match(lowRisk.riskLevel, /Bajo Riesgo/i);

    const veryHighRisk = evaluateKdigoRiskHeatMap({ egfr: 25, uacrMgG: 450 });
    assert.strictEqual(veryHighRisk.score, 'G4A3');
    assert.match(veryHighRisk.riskLevel, /Muy Alto/i);
  });

  // 463: TSAT in CKD
  it('463 - calculates TSAT and evaluates iron deficiency', () => {
    // Iron = 45 mcg/dL, TIBC = 300 mcg/dL -> 15% (deficient)
    const deficient = calculateTsatinCkd({ serumIronMcgDl: 45, tibcMcgDl: 300 });
    assert.strictEqual(deficient.score, '15%');
    assert.match(deficient.riskLevel, /Déficit de Hierro/i);

    // Iron = 90, TIBC = 300 -> 30% (target)
    const target = calculateTsatinCkd({ serumIronMcgDl: 90, tibcMcgDl: 300 });
    assert.strictEqual(target.score, '30%');
    assert.match(target.riskLevel, /Rango Diana/i);
  });

  // 464: Cockcroft-Gault Adjusted
  it('464 - calculates Cockcroft-Gault adjusted for obesity', () => {
    // 50yo male, 120 kg, 175 cm (68.9 inches -> IBW ~ 70.5 kg). Obese -> ABW used. sCr = 1.2
    const res = calculateCockcroftGaultAdjusted({
      ageYears: 50,
      sex: 'male',
      weightKg: 120,
      heightCm: 175,
      sCrMgDl: 1.2
    });
    assert.ok(typeof res.score === 'number' && res.score > 70 && res.score < 110);
  });

  // 465: Calculated Urine Osmolality Breakdown
  it('465 - calculates urine osmolality and gap breakdown', () => {
    const res = calculateUrineOsmolalityBreakdown({
      measuredOsm: 550,
      uNa: 50,
      uK: 30,
      uUreaMgDl: 140,
      uGlucoseMgDl: 0
    });
    // calc = 2*(80) + 50 = 210 -> gap = 340
    assert.strictEqual(res.score, '340 mOsm/kg');
    assert.match(res.riskLevel, /Brecha Aumentada/i);
  });

  // 466: RTA Type 2 Bicarbonate
  it('466 - calculates high-dose bicarbonate requirement in Type 2 RTA', () => {
    const res = calculateRtaType2Bicarbonate({ weightKg: 20, severityDoseMeqKgDay: 15 });
    assert.strictEqual(res.score, '300 mEq/día');
    assert.match(res.riskLevel, /Dosis Alta/i);
  });

  // 467: Spot Urine Ca/Cr
  it('467 - evaluates spot urine calcium/creatinine ratio', () => {
    const adultNormal = calculateSpotUrineCalciumCreatinineRatio({ uCaMgDl: 10, uCrMgDl: 100 });
    assert.strictEqual(adultNormal.score, 0.1);
    assert.match(adultNormal.riskLevel, /Fisiológica/i);

    const hypercalciuria = calculateSpotUrineCalciumCreatinineRatio({ uCaMgDl: 25, uCrMgDl: 80 });
    assert.strictEqual(hypercalciuria.score, 0.313);
    assert.match(hypercalciuria.riskLevel, /Hipercalciuria/i);
  });

  // 468: PSI / PORT
  it('468 - calculates PSI/PORT pneumonia risk class', () => {
    // Male 75yo (+75), neoplastic (+30), RR>30 (+20), BUN>30 (+20) -> 145 points (Class V)
    const severe = calculatePsiPortScore({
      ageYears: 75,
      sex: 'male',
      nursingHome: false,
      neoplasticDisease: true,
      liverDisease: false,
      congestiveHeartFailure: false,
      cerebrovascularDisease: false,
      renalDisease: false,
      alteredMentalStatus: false,
      rrOver30: true,
      sbpUnder90: false,
      tempAbnormal: false,
      pulseOver125: false,
      phUnder735: false,
      bunOver30: true,
      naUnder130: false,
      glucoseOver250: false,
      hematocritUnder30: false,
      pao2Under60OrSpo2Under90: false,
      pleuralEffusion: false
    });
    assert.strictEqual(severe.score, 145);
    assert.match(severe.riskLevel, /Clase de Riesgo V/i);

    // Female 45yo (45 - 10 = 35), no comorbidities -> 35 (Class II)
    const low = calculatePsiPortScore({
      ageYears: 45,
      sex: 'female',
      nursingHome: false,
      neoplasticDisease: false,
      liverDisease: false,
      congestiveHeartFailure: false,
      cerebrovascularDisease: false,
      renalDisease: false,
      alteredMentalStatus: false,
      rrOver30: false,
      sbpUnder90: false,
      tempAbnormal: false,
      pulseOver125: false,
      phUnder735: false,
      bunOver30: false,
      naUnder130: false,
      glucoseOver250: false,
      hematocritUnder30: false,
      pao2Under60OrSpo2Under90: false,
      pleuralEffusion: false
    });
    assert.strictEqual(low.score, 35);
    assert.match(low.riskLevel, /Clase de Riesgo II/i);
  });

  // 469: SMART-COP
  it('469 - calculates SMART-COP score for severe pneumonia', () => {
    const high = calculateSmartCopScore({
      sbpUnder90: true, // 2
      multilobarInvolvement: true, // 1
      albuminUnder35: false, // 0
      respiratoryRateHigh: true, // 1
      pulseOver125: false, // 0
      confusion: false, // 0
      oxygenLow: true, // 2
      phUnder735: true // 2
    });
    assert.strictEqual(high.score, 8);
    assert.match(high.riskLevel, /Muy Alto Riesgo/i);
  });

  // 470: ATS/IDSA Severe Pneumonia
  it('470 - evaluates ATS/IDSA criteria for ICU admission', () => {
    // Septic shock major met
    const majorCase = evaluateAtsIdsaSeverePneumonia({
      invasiveMechanicalVentilation: false,
      septicShockVasopressors: true,
      rrOver30: false,
      pao2Fio2Under250: false,
      multilobarInfiltrates: false,
      confusion: false,
      uremiaBunOver20: false,
      leukopeniaWbcUnder4000: false,
      thrombocytopeniaPltUnder100k: false,
      hypothermiaUnder36: false,
      hypotensionAggressiveFluids: false
    });
    assert.match(majorCase.riskLevel, /Cumplidos/i);

    // 3 minor criteria met
    const minorCase = evaluateAtsIdsaSeverePneumonia({
      invasiveMechanicalVentilation: false,
      septicShockVasopressors: false,
      rrOver30: true,
      pao2Fio2Under250: true,
      multilobarInfiltrates: true,
      confusion: false,
      uremiaBunOver20: false,
      leukopeniaWbcUnder4000: false,
      thrombocytopeniaPltUnder100k: false,
      hypothermiaUnder36: false,
      hypotensionAggressiveFluids: false
    });
    assert.match(minorCase.riskLevel, /Cumplidos/i);
  });

  // 471: BODE Index
  it('471 - calculates BODE index for COPD mortality', () => {
    // BMI 20 (1), FEV1 40% (2), mMRC 3 (2), 6MWD 200m (2) -> 7 points (Q4)
    const q4 = calculateBodeIndex({
      bmi: 20,
      fev1PercentPredicted: 40,
      mmrcGrade: 3,
      sixMinuteWalkMeters: 200
    });
    assert.strictEqual(q4.score, 7);
    assert.match(q4.riskLevel, /Cuartil 4/i);
  });

  // 472: BODEx Index
  it('472 - calculates BODEx index alternative without 6MWD', () => {
    // BMI 24 (0), FEV1 60% (1), mMRC 2 (1), exacerbations 2 (1) -> 3 points
    const res = calculateBodexIndex({
      bmi: 24,
      fev1PercentPredicted: 60,
      mmrcGrade: 2,
      hospitalExacerbationsCount: 2
    });
    assert.strictEqual(res.score, 3);
    assert.match(res.riskLevel, /Bajo \/ Moderado/i);
  });
});
