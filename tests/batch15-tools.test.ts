import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePayneCalcium,
  calculatePhCorrectedIonizedCalcium,
  calculateUfcMultiple,
  evaluateDexamethasoneSuppression,
  calculateFraxModel,
  evaluateDxa,
  calculateTmG,
  calculateFindrisc,
  calculateLevothyroxineDose,
  adjustLevothyroxinePregnancy,
  calculateBasalTitration,
  evaluateCgmMetrics,
  calculateGlucoseCv,
  calculateMifflin,
  calculateKatchMcArdle,
  convertGlucoseUnits,
  convertHba1cUnits,
  evaluateClarkeScore,
  calculateInsulinomaIndex,
  calculateDispositionIndex,
  calculateNewBallard,
  evaluateFentonGrowth,
  calculateHollidaySegar,
  calculatePediatricElectrolytes,
  evaluateWhoDehydration
} from '../src/calculators/batch15Tools.ts';

describe('Batch 15 Clinical Calculation Engines (Tools 723 - 747)', () => {
  it('Tool 723: calculatePayneCalcium calculates albumin corrected calcium', () => {
    const res = calculatePayneCalcium({ measuredTotalCalciumMgDl: 7.8, serumAlbuminGDl: 2.5 });
    // 7.8 + 0.8 * (4.0 - 2.5) = 7.8 + 1.2 = 9.0
    assert.equal(res.correctedCalciumMgDl, 9.0);
    assert.equal(res.status, 'Normocalcemia (8.5 - 10.2)');
  });

  it('Tool 724: calculatePhCorrectedIonizedCalcium corrects for pH deviation', () => {
    const res = calculatePhCorrectedIonizedCalcium({ measuredIonizedCalciumMmolL: 1.10, measuredBloodPh: 7.55 });
    assert.ok(res.correctedIonizedCalciumMmolL > 0);
  });

  it('Tool 725: calculateUfcMultiple calculates ratio to ULN', () => {
    const res = calculateUfcMultiple({ measuredUfcUg24h: 300, laboratoryUpperLimitNormalUg24h: 50 });
    assert.equal(res.multipleOfUln, 6.0);
    assert.match(res.cushingLikelihood, /Altamente sugestivo/);
  });

  it('Tool 726: evaluateDexamethasoneSuppression evaluates overnight test', () => {
    const normal = evaluateDexamethasoneSuppression({ postDexSerumCortisolUgDl: 1.2 });
    assert.equal(normal.suppressionNormal, true);

    const cushing = evaluateDexamethasoneSuppression({ postDexSerumCortisolUgDl: 4.5 });
    assert.equal(cushing.suppressionNormal, false);
  });

  it('Tool 727: calculateFraxModel estimates 10 year fracture risks', () => {
    const res = calculateFraxModel({
      age: 72,
      gender: 'female',
      priorFragilityFracture: true,
      parentFracturedHip: true,
      currentSmoker: false,
      glucocorticoidsGl: true,
      rheumatoidArthritis: false,
      secondaryOsteoporosis: false,
      alcohol3UnitsOrMorePerDay: false,
      femoralNeckTScore: -2.8
    });
    assert.ok(res.majorOsteoporoticFractureRiskPercent >= 20);
    assert.equal(res.treatmentIndicated, true);
  });

  it('Tool 728: evaluateDxa classifies osteoporosis', () => {
    const res = evaluateDxa({ tScore: -2.7, zScore: -2.2, isPostmenopausalWomanOrManOver50: true });
    assert.equal(res.whoClassification, 'Osteoporosis');
    assert.match(res.zScoreInterpretation, /por debajo del rango esperado/);
  });

  it('Tool 729: calculateTmG determines glucosuria threshold', () => {
    const res = calculateTmG({ gfrMlMin: 100, serumGlucoseMgDl: 220 });
    assert.equal(res.filteredGlucoseLoadMgMin, 220);
    assert.equal(res.glucosuriaExpected, true);
  });

  it('Tool 730: calculateFindrisc computes FINDRISC score', () => {
    const res = calculateFindrisc({
      ageGroup: '55_to_64', // 3
      bmiGroup: 'over_30', // 3
      waistCircumferenceHigh: true, // 4
      dailyPhysicalActivity30Min: false, // 2
      dailyVegetablesAndFruits: false, // 1
      antihypertensiveMedication: true, // 2
      historyOfHighBloodGlucose: true, // 5
      familyHistoryOfDiabetes: 'first_degree' // 5
    });
    assert.equal(res.score, 25);
    assert.equal(res.tenYearDiabetesRiskCategory, 'Muy alto (> 20)');
  });

  it('Tool 731: calculateLevothyroxineDose calculates weight-based dose', () => {
    const res = calculateLevothyroxineDose({ weightKg: 70, clinicalScenario: 'overt_hypothyroidism_young' });
    // 70 * 1.6 = 112 mcg
    assert.equal(res.dailyDoseMicrograms, 112);
    assert.equal(res.commercialDoseNearestMcg, 112);
  });

  it('Tool 732: adjustLevothyroxinePregnancy calculates pregnancy increase', () => {
    const res = adjustLevothyroxinePregnancy({ currentDailyDoseMcg: 100 });
    assert.equal(res.recommendedIncreasedDailyDoseMcg, 125);
  });

  it('Tool 733: calculateBasalTitration titrates insulin', () => {
    const res = calculateBasalTitration({ currentBasalDoseUnits: 20, averageFastingGlucoseMgDl: 195 });
    assert.equal(res.adjustmentUnits, 4);
    assert.equal(res.newBasalDoseUnits, 24);
  });

  it('Tool 734: evaluateCgmMetrics evaluates TIR and TBR', () => {
    const res = evaluateCgmMetrics({
      timeInRangePercent: 75,
      timeAboveRangePercent: 22,
      timeBelowRangePercent: 3,
      timeVeryLowBelow54Percent: 0.5
    });
    assert.equal(res.meetsTirTarget, true);
    assert.equal(res.meetsTbrTarget, true);
    assert.equal(res.overallAssessment, 'Excelente control glucémico');
  });

  it('Tool 735: calculateGlucoseCv evaluates glucose variability', () => {
    const res = calculateGlucoseCv({ standardDeviationMgDl: 40, meanGlucoseMgDl: 130 });
    // (40 / 130) * 100 = 30.8%
    assert.equal(res.cvPercent, 30.8);
    assert.equal(res.isStable, true);
  });

  it('Tool 736: calculateMifflin calculates BMR', () => {
    const res = calculateMifflin({ gender: 'male', weightKg: 80, heightCm: 180, ageYears: 40 });
    // 10*80 + 6.25*180 - 5*40 + 5 = 800 + 1125 - 200 + 5 = 1730
    assert.equal(res.bmrKcalDay, 1730);
  });

  it('Tool 737: calculateKatchMcArdle calculates BMR by lean mass', () => {
    const res = calculateKatchMcArdle({ leanBodyMassKg: 65 });
    // 370 + 21.6 * 65 = 370 + 1404 = 1774
    assert.equal(res.bmrKcalDay, 1774);
  });

  it('Tool 738: convertGlucoseUnits converts between mg/dL and mmol/L', () => {
    const res = convertGlucoseUnits({ value: 180, fromUnit: 'mg_dl' });
    assert.equal(res.mmolL, 10.0);
  });

  it('Tool 739: convertHba1cUnits converts between percent and mmol/mol', () => {
    const res = convertHba1cUnits({ value: 7.0, fromUnit: 'percent' });
    // (7.0 - 2.15) * 10.929 = 4.85 * 10.929 = 53 mmol/mol
    assert.equal(res.mmolMol, 53);
  });

  it('Tool 740: evaluateClarkeScore checks hypoglycemia awareness', () => {
    const res = evaluateClarkeScore({ positiveResponsesCount: 5 });
    assert.equal(res.impairedAwareness, true);
  });

  it('Tool 741: calculateInsulinomaIndex assesses hyperinsulinemic hypoglycemia', () => {
    const res = calculateInsulinomaIndex({ fastingGlucoseMgDl: 42, fastingInsulinUIuMl: 12 });
    assert.equal(res.suggestsHyperinsulinemicHypoglycemia, true);
  });

  it('Tool 742: calculateDispositionIndex computes disposition index', () => {
    const res = calculateDispositionIndex({ insulinSensitivityIndex: 0.35, insulinSecretionIndex: 90 });
    assert.equal(res.dispositionIndex, 31.5);
  });

  it('Tool 743: calculateNewBallard estimates gestational age', () => {
    const res = calculateNewBallard({ neuromuscularScore: 18, physicalScore: 17 });
    // total = 35; (35*2 + 120)/5 = 190/5 = 38 weeks
    assert.equal(res.totalScore, 35);
    assert.equal(res.gestationalAgeWeeks, 38.0);
  });

  it('Tool 744: evaluateFentonGrowth classifies preterm growth', () => {
    const res = evaluateFentonGrowth({ gestationalAgeWeeks: 32, gender: 'male', weightGrams: 1750 });
    assert.equal(res.weightPercentileCategory, '10 - 90 percentil (Adecuado para EG)');
  });

  it('Tool 745: calculateHollidaySegar calculates 4-2-1 rule', () => {
    const res = calculateHollidaySegar({ weightKg: 25 });
    // Hourly: 10*4 + 10*2 + 5*1 = 65 mL/h
    // Daily: 1500 + 5*20 = 1600 mL/d
    assert.equal(res.hourlyRateMlHr, 65);
    assert.equal(res.dailyRateMlDay, 1600);
  });

  it('Tool 746: calculatePediatricElectrolytes calculates maintenance electrolytes', () => {
    const res = calculatePediatricElectrolytes({ dailyFluidVolumeMl: 1000, weightKg: 10 });
    assert.equal(res.sodiumMeqDay, 25.0);
    assert.equal(res.potassiumMeqDay, 15.0);
  });

  it('Tool 747: evaluateWhoDehydration classifies child dehydration', () => {
    const severe = evaluateWhoDehydration({
      mentalStatus: 'lethargic_unconscious',
      eyes: 'sunken',
      thirstDrinking: 'unable_or_drinks_poorly',
      skinPinchTurgor: 'goes_back_very_slowly_over_2s'
    });
    assert.equal(severe.classification, 'Deshidratación grave');
    assert.equal(severe.recommendedPlan, 'Plan C (Rehidratación IV Urgente)');
  });
});
