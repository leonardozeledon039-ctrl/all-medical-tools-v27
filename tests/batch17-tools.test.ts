import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePediatricHypernatremicWaterDeficit,
  calculatePews,
  calculatePops,
  calculateCairdHipScore,
  calculateYaleScale,
  evaluateRochesterCriteria,
  evaluatePhiladelphiaCriteria,
  calculatePediatricAntipyretics,
  calculateGestationalAgeFromCrl,
  calculateHadlockEfw,
  calculateShepherdEfw,
  calculateUmbilicalSdRatio,
  calculateCpr,
  calculateManningBpp,
  evaluateModifiedBpp,
  evaluateAmnioticFluid,
  calculateFullPiers,
  calculateMiniPiers,
  evaluateAcogPreeclampsia,
  getMagnesiumSulfateProtocols,
  evaluateIadpsgGdm,
  evaluateCarpenterCoustan,
  calculateEpds,
  calculateFlammGeiger,
  calculateGrobmanVbacProbability
} from '../src/calculators/batch17Tools.ts';

describe('Batch 17 Clinical Calculation Engines (Tools 773 - 797)', () => {
  it('Tool 773: calculatePediatricHypernatremicWaterDeficit calculates free water deficit', () => {
    const res = calculatePediatricHypernatremicWaterDeficit(10, 160);
    assert.strictEqual(res.deficitMl, 857);
    assert.ok(res.minHoursSafe >= 40);
  });

  it('Tool 774: calculatePews computes pediatric warning score', () => {
    const low = calculatePews({ behavior: 0, cardiovascular: 0, respiratory: 1 });
    assert.strictEqual(low.score, 1);
    const high = calculatePews({ behavior: 2, cardiovascular: 2, respiratory: 2 });
    assert.strictEqual(high.score, 6);
  });

  it('Tool 775: calculatePops calculates observation priority score', () => {
    const res = calculatePops({
      heartRateScore: 1,
      respRateScore: 1,
      o2SaturationScore: 1,
      breathingScore: 1,
      avpuScore: 0,
      gutFeelingScore: 1,
      otherRiskFactorScore: 0
    });
    assert.strictEqual(res.score, 5);
  });

  it('Tool 776: calculateCairdHipScore predicts septic arthritis probability', () => {
    const res = calculateCairdHipScore({
      fever: true,
      nonWeightBearing: true,
      esrOver40: true,
      wbcOver12: true,
      crpOver20: false
    });
    assert.strictEqual(res.criteriaCount, 4);
    assert.strictEqual(res.predictedProbability, 93.1);
  });

  it('Tool 777: calculateYaleScale computes Yale infant score', () => {
    const res = calculateYaleScale({
      qualityOfCry: 1,
      reactionToParents: 1,
      stateVariation: 1,
      color: 1,
      hydration: 1,
      responseToSocialOvertures: 1
    });
    assert.strictEqual(res.score, 6);
  });

  it('Tool 778: evaluateRochesterCriteria stratifies infant fever', () => {
    const res = evaluateRochesterCriteria({
      infantAppearsWell: true,
      previouslyHealthy: true,
      noSkinSoftTissueBoneEarInfection: true,
      wbcBetween5And15k: true,
      bandsUnder1500: true,
      urineWbcUnder10: true,
      stoolWbcUnder5IfDiarrhea: true
    });
    assert.strictEqual(res.isLowRisk, true);
  });

  it('Tool 779: evaluatePhiladelphiaCriteria evaluates infant sepsis protocol', () => {
    const res = evaluatePhiladelphiaCriteria({
      appearsWell: true,
      noFocalInfection: true,
      wbcUnder15k: true,
      bandToTotalNeutrophilRatioUnder0_2: true,
      urinalysisNegative: true,
      csfNegative: true,
      cxrNormalIfRespiratorySymptoms: true,
      stoolNormalIfDiarrhea: true
    });
    assert.strictEqual(res.isLowRisk, true);
  });

  it('Tool 780: calculatePediatricAntipyretics calculates acetaminophen & ibuprofen doses', () => {
    const res = calculatePediatricAntipyretics(10);
    assert.strictEqual(res.paracetamol?.singleDoseMg, '100 - 150 mg');
    assert.strictEqual(res.ibuprofen?.singleDoseMg, '50 - 100 mg');
  });

  it('Tool 781: calculateGestationalAgeFromCrl calculates gestational age from CRL', () => {
    const res = calculateGestationalAgeFromCrl(45);
    assert.ok(res.gestationalAgeDays! > 70);
  });

  it('Tool 782: calculateHadlockEfw calculates 4-parameter fetal weight', () => {
    const res = calculateHadlockEfw(8.5, 30.5, 29.0, 6.8);
    assert.ok(res.efwGrams! > 2000 && res.efwGrams! < 3200);
  });

  it('Tool 783: calculateShepherdEfw calculates Shepherd fetal weight', () => {
    const res = calculateShepherdEfw(8.5, 29.0);
    assert.ok(res.efwGrams! > 2000 && res.efwGrams! < 3500);
  });

  it('Tool 784: calculateUmbilicalSdRatio checks umbilical artery Doppler', () => {
    const normal = calculateUmbilicalSdRatio(30, 12, 32);
    assert.strictEqual(normal.sdRatio, 2.5);
    const absent = calculateUmbilicalSdRatio(30, 0, 32);
    assert.strictEqual(absent.sdRatio, 'Ausente (AEDV)');
  });

  it('Tool 785: calculateCpr evaluates cerebroplacental ratio', () => {
    const brainSparing = calculateCpr(1.2, 1.4);
    assert.strictEqual(brainSparing.isBrainSparing, true);
  });

  it('Tool 786: calculateManningBpp computes Manning biophysical profile', () => {
    const res = calculateManningBpp({
      fetalBreathing: true,
      grossBodyMovement: true,
      fetalTone: true,
      reactiveNst: true,
      amnioticFluidVolume: true
    });
    assert.strictEqual(res.score, 10);
  });

  it('Tool 787: evaluateModifiedBpp evaluates mBPP', () => {
    const res = evaluateModifiedBpp(true, 12.0);
    assert.strictEqual(res.isReassuring, true);
  });

  it('Tool 788: evaluateAmnioticFluid evaluates AFI and single deepest pocket', () => {
    const res = evaluateAmnioticFluid(4.0, 1.5);
    assert.ok(res.afiCategory.includes('Oligohidramnios'));
  });

  it('Tool 789: calculateFullPiers stratifies preeclampsia risk', () => {
    const res = calculateFullPiers({
      gestationalAgeWeeks: 32,
      chestPainOrDyspnea: true,
      spo2Percent: 94,
      creatinineUmolL: 110,
      platelets10to9PerL: 85,
      astIuL: 90
    });
    assert.ok(res.riskScore > 5);
  });

  it('Tool 790: calculateMiniPiers calculates resource-limited preeclampsia risk', () => {
    const res = calculateMiniPiers({
      parityIsZero: true,
      gestationalAgeWeeks: 32,
      headacheOrVisualDisturbances: true,
      chestPainOrDyspnea: true,
      vaginalBleedingWithAbdominalPain: false,
      systolicBp: 165,
      dipstickProteinuriaGrade: 2
    });
    assert.strictEqual(res.highRisk, true);
  });

  it('Tool 791: evaluateAcogPreeclampsia evaluates ACOG criteria', () => {
    const res = evaluateAcogPreeclampsia({
      bpSystolic: 165,
      bpDiastolic: 105,
      gestationalAgeWeeks: 34,
      significantProteinuria: true,
      severeBpPersisting: true,
      thrombocytopenia: false,
      impairedLiverFunction: false,
      renalInsufficiency: false,
      pulmonaryEdema: false,
      newOnsetNeurologicOrVisualSymptoms: false
    });
    assert.strictEqual(res.hasSevereFeature, true);
    assert.ok(res.classification.includes('Severidad'));
  });

  it('Tool 792: getMagnesiumSulfateProtocols returns Zuspan and Pritchard guidelines', () => {
    const protocols = getMagnesiumSulfateProtocols('both');
    assert.strictEqual(protocols.length, 2);
  });

  it('Tool 793: evaluateIadpsgGdm diagnoses gestational diabetes on 75g OGTT', () => {
    const res = evaluateIadpsgGdm(95, 175, 140);
    assert.strictEqual(res.isGdm, true);
  });

  it('Tool 794: evaluateCarpenterCoustan diagnoses gestational diabetes on 100g OGTT', () => {
    const res = evaluateCarpenterCoustan(100, 185, 150, 130);
    assert.strictEqual(res.isGdm, true);
  });

  it('Tool 795: calculateEpds scores Edinburgh postnatal depression', () => {
    const res = calculateEpds([2, 1, 2, 2, 1, 1, 2, 2, 1, 1], 1);
    assert.strictEqual(res.totalScore, 15);
    assert.strictEqual(res.selfHarmAlert, true);
  });

  it('Tool 796: calculateFlammGeiger calculates VBAC score', () => {
    const res = calculateFlammGeiger({
      ageUnder40: true,
      vaginalDeliveryHistoryBeforeAndAfterCesarean: false,
      priorVaginalDeliveryCategory: 2,
      nonRecurringIndicationForPriorCesarean: true,
      cervicalEffacementPercentAtAdmission: 80,
      cervicalDilationCmAtAdmission: 4
    });
    assert.strictEqual(res.score, 7);
  });

  it('Tool 797: calculateGrobmanVbacProbability computes Grobman probability', () => {
    const res = calculateGrobmanVbacProbability({
      ageYears: 28,
      prepregnancyBmi: 23,
      africanAmericanOrHispanic: false,
      priorVaginalDelivery: true,
      priorVbac: false,
      recurrentIndicationForPriorCesarean: false
    });
    assert.ok(res.predictedSuccessProbability > 0.7);
  });
});
