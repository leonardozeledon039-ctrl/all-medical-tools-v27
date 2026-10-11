import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGoldmanCds,
  evaluateBhutaniNomogram,
  calculateAapJaundiceThresholds,
  evaluatePediatricBp,
  calculatePram,
  calculateWoodDownesFerres,
  calculateWangScore,
  calculateWestleyScore,
  calculatePediatricEtt,
  calculatePalsEnergy,
  calculatePalsEpinephrine,
  calculatePediatricFluidBolus,
  calculateSchofieldBee,
  calculatePediatricParkland,
  calculateTaussigScore,
  calculateCasScore,
  evaluatePediatricBmi,
  calculateTargetHeight,
  calculateHeightVelocity,
  calculateFinnegan,
  calculateSnappeII,
  calculateCribII,
  calculateGir,
  calculateExchangeTransfusion,
  calculatePediatricRisc
} from '../src/calculators/batch16Tools.ts';

describe('Batch 16 Clinical Calculation Engines (Tools 748 - 772)', () => {
  it('Tool 748: calculateGoldmanCds calculates dehydration score', () => {
    const res = calculateGoldmanCds({
      generalAppearance: 1,
      eyes: 1,
      mucousMembranes: 1,
      tears: 0
    });
    assert.equal(res.score, 3);
    assert.equal(res.dehydrationLevel, 'Deshidratación leve (1-4 pts)');
  });

  it('Tool 749: evaluateBhutaniNomogram stratifies jaundice risk', () => {
    const res = evaluateBhutaniNomogram({ postnatalAgeHours: 48, totalSerumBilirubinMgDl: 14.5 });
    assert.equal(res.riskZone, 'Zona de Alto Riesgo (> p95)');
  });

  it('Tool 750: calculateAapJaundiceThresholds determines phototherapy and exchange limits', () => {
    const res = calculateAapJaundiceThresholds({
      gestationalAgeWeeks: 38,
      postnatalAgeHours: 48,
      totalBilirubinMgDl: 16.5,
      hasNeurotoxicityRiskFactors: false
    });
    assert.equal(res.phototherapyIndicated, true);
    assert.equal(res.exchangeTransfusionIndicated, false);
  });

  it('Tool 751: evaluatePediatricBp evaluates pediatric blood pressure', () => {
    const normal = evaluatePediatricBp({ ageYears: 6, gender: 'male', systolicBp: 95, diastolicBp: 60 });
    assert.equal(normal.staging, 'Normotensión (< p90)');

    const htn = evaluatePediatricBp({ ageYears: 14, gender: 'male', systolicBp: 145, diastolicBp: 92 });
    assert.equal(htn.staging, 'Hipertensión Estadio 2 (≥ p95 + 12 mmHg o ≥ 140/90)');
  });

  it('Tool 752: calculatePram computes asthma crisis score', () => {
    const res = calculatePram({
      suprasternalRetractions: 2,
      scaleneMuscleContraction: 1,
      airEntry: 1,
      wheezing: 2,
      o2SaturationPercent: 93
    });
    // 2 + 1 + 1 + 2 + 1 = 7
    assert.equal(res.score, 7);
    assert.equal(res.severity, 'Crisis moderada (4-7 pts)');
  });

  it('Tool 753: calculateWoodDownesFerres evaluates bronchiolitis', () => {
    const res = calculateWoodDownesFerres({
      wheezing: 2,
      subcostalIntercostalRetractions: 2,
      respiratoryRateOverNormal: 2,
      heartRateOverNormal: 1,
      airEntry: 1,
      cyanosis: 0
    });
    // 2 + 2 + 2 + 1 + 1 = 8
    assert.equal(res.score, 8);
    assert.equal(res.severity, 'Bronquiolitis grave (8-14 pts)');
  });

  it('Tool 754: calculateWangScore scores bronchiolitis severity', () => {
    const res = calculateWangScore({
      respiratoryRateScore: 2,
      retractionsScore: 1,
      wheezingScore: 1,
      generalConditionScore: 0
    });
    assert.equal(res.score, 4);
    assert.equal(res.severity, 'Moderada (4-8 pts)');
  });

  it('Tool 755: calculateWestleyScore assesses croup', () => {
    const res = calculateWestleyScore({
      stridor: 2, // at rest
      retractions: 2, // moderate
      airEntry: 1, // decreased
      cyanosis: 0,
      levelOfConsciousness: 0
    });
    assert.equal(res.score, 5);
    assert.equal(res.severity, 'Crup moderado (3-5 pts)');
  });

  it('Tool 756: calculatePediatricEtt calculates tube size and depth', () => {
    const res = calculatePediatricEtt({ ageYears: 4 });
    // uncuffed: 4/4 + 4 = 5.0 mm; cuffed: 4/4 + 3.5 = 4.5 mm; depth: 4/2 + 12 = 14 cm
    assert.equal(res.uncuffedMm, 5.0);
    assert.equal(res.cuffedMm, 4.5);
    assert.equal(res.depthAtLipsCm, 14.0);
  });

  it('Tool 757: calculatePalsEnergy calculates shock energy', () => {
    const res = calculatePalsEnergy({ weightKg: 15 });
    assert.equal(res.initialDefibrillationJoules, 30);
    assert.equal(res.subsequentDefibrillationJoules, 60);
    assert.equal(res.synchronizedCardioversionInitialJoules, 15.0);
  });

  it('Tool 758: calculatePalsEpinephrine computes epinephrine doses', () => {
    const res = calculatePalsEpinephrine({ weightKg: 20 });
    assert.equal(res.ivIoDoseMg, 0.2);
    assert.equal(res.ivIoVolumeMl1to10000, 2.0);
  });

  it('Tool 759: calculatePediatricFluidBolus calculates resuscitation fluid', () => {
    const res = calculatePediatricFluidBolus({ weightKg: 10, clinicalContext: 'hypovolemic_or_septic_shock' });
    assert.equal(res.bolusVolumeMl, 200);
  });

  it('Tool 760: calculateSchofieldBee calculates BEE', () => {
    const res = calculateSchofieldBee({ gender: 'male', ageYears: 5, weightKg: 20 });
    // 22.706 * 20 + 504.3 = 454.12 + 504.3 = 958
    assert.equal(res.beeKcalDay, 958);
  });

  it('Tool 761: calculatePediatricParkland calculates burn fluids and maintenance', () => {
    const res = calculatePediatricParkland({ weightKg: 15, percentTbsaBurned: 20 });
    // 3 * 15 * 20 = 900 mL; maintenance: 40 + 5*2 = 50 mL/h
    assert.equal(res.resuscitationVolume24hMl, 900);
    assert.equal(res.first8HoursVolumeMl, 450);
    assert.equal(res.hourlyMaintenanceMlHr, 50);
  });

  it('Tool 762: calculateTaussigScore assesses croup', () => {
    const res = calculateTaussigScore({ stridor: 2, retractions: 2, airEntry: 1, color: 0, levelOfConsciousness: 1 });
    assert.equal(res.score, 6);
    assert.equal(res.severity, 'Moderado (5-8 pts)');
  });

  it('Tool 763: calculateCasScore calculates CAS asthma score', () => {
    const res = calculateCasScore({
      respiratoryRateScore: 1,
      wheezingScore: 2,
      retractionsScore: 1,
      dyspneaScore: 1,
      airEntryScore: 1
    });
    assert.equal(res.score, 6);
    assert.equal(res.severity, 'Crisis moderada (4-7 pts)');
  });

  it('Tool 764: evaluatePediatricBmi classifies BMI percentile', () => {
    const res = evaluatePediatricBmi({ bmiValue: 16.5, percentileRank: 50 });
    assert.equal(res.category, 'Peso saludable (p5 - <p85)');
  });

  it('Tool 765: calculateTargetHeight calculates mid-parental height', () => {
    const res = calculateTargetHeight({ childGender: 'male', fatherHeightCm: 176, motherHeightCm: 163 });
    // (176 + 163 + 13) / 2 = 352 / 2 = 176.0 cm
    assert.equal(res.targetHeightCm, 176.0);
  });

  it('Tool 766: calculateHeightVelocity computes cm per year', () => {
    const res = calculateHeightVelocity({ initialHeightCm: 110, finalHeightCm: 116, intervalMonths: 12 });
    assert.equal(res.velocityCmPerYear, 6.0);
  });

  it('Tool 767: calculateFinnegan checks neonatal abstinence', () => {
    const res = calculateFinnegan({ cnsScore: 5, metabolicVasomotorScore: 2, gastrointestinalScore: 2 });
    assert.equal(res.totalScore, 9);
    assert.equal(res.pharmacotherapyIndicated, true);
  });

  it('Tool 768: calculateSnappeII estimates neonatal mortality risk', () => {
    const res = calculateSnappeII({
      meanBpUnder30Mmhg: true,
      lowestTemperatureUnder356C: false,
      pao2Fio2Under25: true,
      lowestPhUnder710: false,
      multipleSeizures: false,
      urineOutputUnder01MlKgHr: false,
      birthWeightUnder1000g: true,
      smallForGestationalAge: false,
      apgar5MinUnder7: false
    });
    // 15 + 16 + 15 = 46
    assert.equal(res.estimatedScore, 46);
    assert.equal(res.mortalityRiskCategory, 'Alto riesgo (Score > 40)');
  });

  it('Tool 769: calculateCribII computes CRIB II score', () => {
    const res = calculateCribII({
      gestationalAgeWeeks: 27, // 2
      birthWeightGrams: 850, // 4
      gender: 'male', // 1
      admissionTemperatureC: 36.2, // 1
      baseExcessMeqL: -7 // 1
    });
    // 2 + 4 + 1 + 1 + 1 = 9
    assert.equal(res.score, 9);
    assert.equal(res.predictedMortalityPercent, '10% a 15%');
  });

  it('Tool 770: calculateGir calculates glucose infusion rate', () => {
    const res = calculateGir({ dextroseConcentrationPercent: 10, infusionRateMlHr: 9, weightKg: 3.0 });
    // (10 * 9) / (3 * 6) = 90 / 18 = 5.0 mg/kg/min
    assert.equal(res.girMgKgMin, 5.0);
    assert.equal(res.status, 'Adecuado mantenimiento neonatal (4 - 6 mg/kg/min)');
  });

  it('Tool 771: calculateExchangeTransfusion computes double volume', () => {
    const res = calculateExchangeTransfusion({ weightKg: 3.0, infantCategory: 'term' });
    // 3.0 * 170 = 510 mL
    assert.equal(res.totalExchangeVolumeMl, 510);
    assert.equal(res.aliquotCycleVolumeMl, 15);
  });

  it('Tool 772: calculatePediatricRisc stratifies pneumonia risk', () => {
    const res = calculatePediatricRisc({
      o2SaturationUnder90: true,
      chestIndrawing: true,
      ageUnder12Months: true,
      poorFeeding: false,
      hivExposedOrInfected: false,
      severeMalnutrition: false
    });
    // 3 + 2 + 1 = 6
    assert.equal(res.score, 6);
    assert.equal(res.mortalityRisk, 'Alto riesgo (≥ 6 pts)');
  });
});
