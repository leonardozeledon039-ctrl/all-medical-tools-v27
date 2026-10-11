import test from 'node:test';
import assert from 'node:assert/strict';

// Import calculation engines
import { calculateEnergyExpenditure, calculateWaistToHipRatio } from '../src/calculators/anthropometry';
import { 
  calculateCorrectedSodiumGlucose, 
  calculateAnionGap, 
  calculateSerumOsmolality, 
  calculateCorrectedCalcium, 
  calculateMentzerIndex, 
  calculateGanzoniIronDeficit, 
  calculateANC 
} from '../src/calculators/hematology';
import { calculateBedsideSchwartz, calculateFEUrea, calculateFreeWaterDeficit } from '../src/calculators/renal';
import { calculateShockIndex } from '../src/calculators/cardiology';
import { calculateAaGradient, calculateROXIndex, calculateTidalVolumePBW } from '../src/calculators/pulmonology';
import { calculateABCD2 } from '../src/calculators/neurology';
import { calculateSIRS, calculateSOFA } from '../src/calculators/sepsis';
import { calculateFIB4, calculateGlasgowBlatchford, calculateAlvarado } from '../src/calculators/hepatology';
import { calculateWellsDVT } from '../src/calculators/coagulation';
import { calculateRCRI, calculateSTOPBANG } from '../src/calculators/perioperative';
import { calculateGAD7 } from '../src/calculators/psychiatry';
import { calculateApgar, calculateSilvermanAndersen, calculatePediatricWeightBasedDose } from '../src/calculators/pediatrics';
import { calculateBishopScore } from '../src/calculators/obstetrics';
import { calculateIVInfusionRate } from '../src/calculators/pharmacology';

test('Medical Batch 0 Validation Suite', async (t) => {

  await t.test('1. BMR & TDEE Energy Expenditure (Mifflin-St Jeor & Harris-Benedict)', () => {
    // Male 70kg, 175cm, 30yo: 10*70 + 6.25*175 - 5*30 + 5 = 700 + 1093.75 - 150 + 5 = 1648.75 -> 1649 kcal
    const maleRes = calculateEnergyExpenditure(70, 175, 30, 'male', 1.2);
    assert.equal(maleRes.value, 1649);
    assert.ok(maleRes.formattedValue.includes('1,649') || maleRes.formattedValue.includes('1.649') || maleRes.formattedValue.includes('1649'));

    // Female 60kg, 165cm, 25yo: 10*60 + 6.25*165 - 5*25 - 161 = 600 + 1031.25 - 125 - 161 = 1345.25 -> 1345 kcal
    const femaleRes = calculateEnergyExpenditure(60, 165, 25, 'female', 1.55);
    assert.equal(femaleRes.value, 1345);

    // Invalid/empty inputs
    const invalidRes = calculateEnergyExpenditure(0, 0, 0, 'male');
    assert.equal(invalidRes.value, 0);
    assert.equal(invalidRes.formattedValue, '--');
  });

  await t.test('2. Waist-to-Hip Ratio (ICC)', () => {
    // Normal male: waist 80, hip 100 -> 0.80 (< 0.90)
    const normalMale = calculateWaistToHipRatio(80, 100, 'male');
    assert.equal(normalMale.value, 0.8);
    assert.equal(normalMale.riskLevel, 'normal');

    // High risk female: waist 90, hip 100 -> 0.90 (>= 0.85)
    const highFemale = calculateWaistToHipRatio(90, 100, 'female');
    assert.equal(highFemale.value, 0.9);
    assert.equal(highFemale.riskLevel, 'high');

    // Invalid input
    assert.equal(calculateWaistToHipRatio(0, 100, 'male').value, 0);
  });

  await t.test('3. Corrected Sodium for Hyperglycemia (Katz & Hillier)', () => {
    // Na 130, Glucose 500 mg/dL: excess = 400. Katz = 130 + 0.016*400 = 130 + 6.4 = 136.4
    const res = calculateCorrectedSodiumGlucose(130, 500);
    assert.equal(res.value, 136.4);
    assert.equal(res.formattedValue, '136.4');
    assert.equal(res.riskLevel, 'normal');

    // Severe hyperglycemia: Na 125, Glucose 1100: excess = 1000. Katz = 125 + 16 = 141
    const severe = calculateCorrectedSodiumGlucose(125, 1100);
    assert.equal(severe.value, 141);

    // Invalid
    assert.equal(calculateCorrectedSodiumGlucose(0, 100).value, 0);
  });

  await t.test('4. Anion Gap and Albumin Correction (Figge-Fencl)', () => {
    // Normal: Na 140, Cl 104, HCO3 24 -> AG = 140 - 128 = 12
    const normal = calculateAnionGap(140, 104, 24);
    assert.equal(normal.value, 12);
    assert.equal(normal.riskLevel, 'normal');

    // High AG: Na 140, Cl 100, HCO3 15 -> AG = 140 - 115 = 25
    const high = calculateAnionGap(140, 100, 15);
    assert.equal(high.value, 25);
    assert.equal(high.riskLevel, 'high');

    // With albumin correction: Albumin 2.0 -> Corr AG = 25 + 2.5*(4.0 - 2.0) = 25 + 5 = 30
    const withAlb = calculateAnionGap(140, 100, 15, 4.0, 2.0);
    const secAlb = withAlb.secondaryValues?.find(s => s.label.includes('Figge-Fencl'));
    assert.ok(secAlb);
    assert.equal(secAlb.value, '30.0');
  });

  await t.test('5. Serum Osmolality and Effective Tonicity', () => {
    // Na 140, Glu 90, BUN 14: 2*140 + 90/18 + 14/2.8 = 280 + 5 + 5 = 290 mOsm/kg
    const normal = calculateSerumOsmolality(140, 90, 14);
    assert.equal(normal.value, 290);
    assert.equal(normal.riskLevel, 'normal');

    // Hyperosmolar: Na 150, Glu 540, BUN 56: 300 + 30 + 20 = 350
    const hyper = calculateSerumOsmolality(150, 540, 56);
    assert.equal(hyper.value, 350);
    assert.equal(hyper.riskLevel, 'high');
  });

  await t.test('6. Corrected Calcium (Payne Formula)', () => {
    // Measured Ca 7.6, Albumin 2.0: Corr = 7.6 + 0.8*(4.0 - 2.0) = 7.6 + 1.6 = 9.2 mg/dL (Normal!)
    const corrected = calculateCorrectedCalcium(7.6, 2.0);
    assert.equal(corrected.value, 9.2);
    assert.equal(corrected.riskLevel, 'normal');

    // Hypercalcemia: Ca 11.5, Albumin 4.0 -> 11.5
    const hyper = calculateCorrectedCalcium(11.5, 4.0);
    assert.equal(hyper.value, 11.5);
    assert.equal(hyper.riskLevel, 'high');
  });

  await t.test('7. Mentzer Index (Thalassemia vs Iron Deficiency)', () => {
    // Thalassemia: MCV 65, RBC 5.5 -> 65 / 5.5 = 11.82 (< 13)
    const thal = calculateMentzerIndex(65, 5.5);
    assert.equal(thal.value, 11.8);
    assert.ok(thal.interpretation.includes('Talasémico'));

    // Iron deficiency: MCV 70, RBC 4.0 -> 70 / 4.0 = 17.5 (>= 13)
    const iron = calculateMentzerIndex(70, 4.0);
    assert.equal(iron.value, 17.5);
    assert.ok(iron.interpretation.includes('Ferropénica'));
  });

  await t.test('8. Ganzoni Total Iron Deficit', () => {
    // Weight 70kg, Actual Hb 8.0 g/dL, Target 15 g/dL, Depot 500: 70 * (15 - 8) * 2.4 + 500 = 70 * 7 * 2.4 + 500 = 1176 + 500 = 1676 mg
    const res = calculateGanzoniIronDeficit(70, 8.0, 15, 500);
    assert.equal(res.value, 1676);
    assert.equal(res.unit, 'mg de Fe elemental');
  });

  await t.test('9. Absolute Neutrophil Count (ANC / RAN)', () => {
    // WBC 4000, Segs 45%, Bands 5% -> 4000 * 50 / 100 = 2000 (Normal)
    const normal = calculateANC(4000, 45, 5);
    assert.equal(normal.value, 2000);
    assert.equal(normal.riskLevel, 'normal');

    // Agranulocytosis / Severe neutropenia: WBC 1200, Segs 20%, Bands 0% -> 1200 * 20 / 100 = 240 (< 500)
    const severe = calculateANC(1200, 20, 0);
    assert.equal(severe.value, 240);
    assert.equal(severe.riskLevel, 'critical');
  });

  await t.test('10. Bedside Schwartz Pediatric eGFR', () => {
    // Child height 120 cm, Creatinine 0.6 mg/dL: 0.413 * 120 / 0.6 = 49.56 / 0.6 = 82.6 mL/min/1.73m2
    const res = calculateBedsideSchwartz(120, 0.6);
    assert.equal(res.value, 82.6);
    assert.equal(res.formattedValue, '82.6 mL/min/1.73m²');
  });

  await t.test('11. Fractional Excretion of Urea (FEUrea)', () => {
    // Prerenal: U_Urea 500, S_Urea 100, U_Cr 100, S_Cr 5.0 -> (500*5)/(100*100)*100 = 25% (< 35%)
    const prerenal = calculateFEUrea(500, 100, 100, 5.0);
    assert.equal(prerenal.value, 25);
    assert.ok(prerenal.interpretation.includes('prerrenal'));

    // ATN / Intrinsic: (U_Urea*S_Cr)/(S_Urea*U_Cr)*100 = 50% (>= 35%)
    const intrinsic = calculateFEUrea(500, 50, 100, 1.0);
    assert.equal(intrinsic.value, 10); // 500*1 / (50*100) * 100 = 10%
  });

  await t.test('12. Free Water Deficit in Hypernatremia', () => {
    // Male 70kg, Na 160 mEq/L, target 140 mEq/L: TBW = 70*0.6 = 42 L. Deficit = 42 * (160/140 - 1) = 42 * (0.142857) = 6.0 L
    const res = calculateFreeWaterDeficit(160, 70, 'male', 'adult', 140);
    assert.equal(res.value, 6.0);
    assert.equal(res.unit, 'Litros');
  });

  await t.test('13. Shock Index (SI)', () => {
    // Normal: HR 70, SBP 120 -> 70/120 = 0.58
    const normal = calculateShockIndex(70, 120);
    assert.equal(normal.value, 0.58);
    assert.equal(normal.riskLevel, 'normal');

    // Critical shock: HR 130, SBP 90 -> 130/90 = 1.44 (>= 1.0)
    const shock = calculateShockIndex(130, 90);
    assert.equal(shock.value, 1.44);
    assert.equal(shock.riskLevel, 'critical');
  });

  await t.test('14. Alveolar-Arterial Oxygen Gradient (A-a)', () => {
    // PaO2 80, PaCO2 40, FiO2 0.21, Patm 760: PAO2 = (760-47)*0.21 - 40/0.8 = 713*0.21 - 50 = 149.73 - 50 = 99.73. Aa = 99.73 - 80 = 19.73 -> 19.7 mmHg
    const res = calculateAaGradient(80, 40, 0.21, 760, 47, 0.8, 40);
    assert.equal(res.value, 19.7);
  });

  await t.test('15. ROX Index for High-Flow Nasal Cannula', () => {
    // Success: SpO2 96%, FiO2 0.40, RR 20: (96 / 0.40) / 20 = 240 / 20 = 12.0 (>= 4.88)
    const success = calculateROXIndex(96, 0.40, 20);
    assert.equal(success.value, 12.0);
    assert.equal(success.riskLevel, 'normal');

    // Failure / High risk: SpO2 88%, FiO2 0.80, RR 32: (88 / 0.80) / 32 = 110 / 32 = 3.44 (< 3.85)
    const fail = calculateROXIndex(88, 0.80, 32);
    assert.equal(fail.value, 3.44);
    assert.equal(fail.riskLevel, 'critical');
  });

  await t.test('16. Tidal Volume by Predicted Body Weight (ARDSNet)', () => {
    // Male 175cm: PBW = 50 + 0.91*(175 - 152.4) = 50 + 0.91*22.6 = 50 + 20.566 = 70.57 kg
    // At 6 mL/kg: 70.57 * 6 = 423.4 mL -> 423 mL
    const maleRes = calculateTidalVolumePBW(175, 'male', 6);
    assert.equal(maleRes.value, 423);
    assert.equal(maleRes.formattedValue, '423 mL');

    // Female 160cm: PBW = 45.5 + 0.91*(160 - 152.4) = 45.5 + 0.91*7.6 = 45.5 + 6.916 = 52.416 kg
    // At 6 mL/kg: 52.416 * 6 = 314.496 mL -> 314 mL
    const femaleRes = calculateTidalVolumePBW(160, 'female', 6);
    assert.equal(femaleRes.value, 314);
  });

  await t.test('17. ABCD2 Score for TIA Stroke Risk', () => {
    // Low risk: Age < 60, normal BP, speech symptom (1), < 10 min (0), no diabetes -> score 1
    const low = calculateABCD2({
      ageOver60: false,
      bpHigh: false,
      clinicalUnilateralWeakness: false,
      clinicalSpeechWithoutWeakness: true,
      durationOver60Min: false,
      duration10to59Min: false,
      diabetes: false
    });
    assert.equal(low.value, 1);
    assert.equal(low.riskLevel, 'low');

    // High risk: Age >= 60 (1), BP high (1), Weakness (2), > 60 min (2), Diabetes (1) -> score 7
    const high = calculateABCD2({
      ageOver60: true,
      bpHigh: true,
      clinicalUnilateralWeakness: true,
      clinicalSpeechWithoutWeakness: false,
      durationOver60Min: true,
      duration10to59Min: false,
      diabetes: true
    });
    assert.equal(high.value, 7);
    assert.equal(high.riskLevel, 'critical');
  });

  await t.test('18. SIRS Criteria', () => {
    // Positive: Temp abnormal + HR > 90 -> 2 criteria
    const positive = calculateSIRS({
      tempAbnormal: true,
      heartRateOver90: true,
      respiratoryRateOver20: false,
      wbcAbnormal: false
    });
    assert.equal(positive.value, 2);
    assert.equal(positive.riskLevel, 'high');

    // Negative: only 1 criterion
    const negative = calculateSIRS({
      tempAbnormal: false,
      heartRateOver90: true,
      respiratoryRateOver20: false,
      wbcAbnormal: false
    });
    assert.equal(negative.value, 1);
    assert.equal(negative.riskLevel, 'normal');
  });

  await t.test('19. SOFA Score Evaluation', () => {
    // Moderate dysfunction: Resp 2, Coag 1, Liver 1, Cardio 1, CNS 1, Renal 1 -> total 7
    const res = calculateSOFA({
      respirationPaO2FiO2: 2,
      coagulationPlatelets: 1,
      liverBilirubin: 1,
      cardiovascularMAP: 1,
      cnsGlasgow: 1,
      renalCreatinineOrUrine: 1
    });
    assert.equal(res.value, 7);
    assert.equal(res.riskLevel, 'high');
  });

  await t.test('20. FIB-4 Liver Fibrosis Index', () => {
    // Age 50, AST 40, ALT 40, Platelets 200: (50 * 40) / (200 * sqrt(40)) = 2000 / (200 * 6.3245) = 2000 / 1264.9 = 1.58 (Indeterminate: 1.30 - 2.67)
    const ind = calculateFIB4(50, 40, 40, 200);
    assert.equal(ind.value, 1.58);
    assert.equal(ind.riskLevel, 'moderate');

    // Low risk: Age 30, AST 25, ALT 35, Platelets 280 -> (30*25)/(280*sqrt(35)) = 750 / (280*5.916) = 750/1656 = 0.45 (< 1.30)
    const low = calculateFIB4(30, 25, 35, 280);
    assert.equal(low.value, 0.45);
    assert.equal(low.riskLevel, 'low');
  });

  await t.test('21. Glasgow-Blatchford Bleeding Score (GBS)', () => {
    // Zero score: low risk outpatient
    const zero = calculateGlasgowBlatchford(15, 13.5, 125, 75, 'male', false, false, false, false);
    assert.equal(zero.value, 0);
    assert.equal(zero.riskLevel, 'low');

    // High risk: BUN 35 (+4), Hb 9.5 (+6), SBP 85 (+3), Pulse 105 (+1), Melena (+1) -> 15 points
    const high = calculateGlasgowBlatchford(35, 9.5, 85, 105, 'male', true, false, false, false);
    assert.equal(high.value, 15);
    assert.equal(high.riskLevel, 'critical');
  });

  await t.test('22. Alvarado Score (Acute Appendicitis)', () => {
    // High probability: Migratory (1) + Tenderness (2) + Rebound (1) + Leukocytosis (2) + Neutrophilia (1) = 7
    const high = calculateAlvarado(true, false, false, true, true, false, true, true);
    assert.equal(high.value, 7);
    assert.equal(high.riskLevel, 'critical');

    // Low probability: Migratory (1) + Nausea (1) = 2
    const low = calculateAlvarado(true, false, true, false, false, false, false, false);
    assert.equal(low.value, 2);
    assert.equal(low.riskLevel, 'low');
  });

  await t.test('23. Wells DVT Score', () => {
    // Likely: Swollen leg (+1), calf swelling > 3cm (+1), pitting edema (+1) -> 3 points (>= 2)
    const likely = calculateWellsDVT({
      activeCancer: false,
      paralysisOrPlasterImmobilization: false,
      bedriddenOver3DaysOrMajorSurgery12Weeks: false,
      localizedTendernessDeepVenous: false,
      entireLegSwollen: true,
      calfSwellingOver3cm: true,
      pittingEdemaGreaterInSymptomaticLeg: true,
      collateralSuperficialVeins: false,
      previousDVT: false,
      alternativeDiagnosisAtLeastAsLikely: false
    });
    assert.equal(likely.value, 3);
    assert.equal(likely.riskLevel, 'high');

    // Unlikely with alternative diagnosis: 1 - 2 = -1
    const unlikely = calculateWellsDVT({
      activeCancer: true,
      paralysisOrPlasterImmobilization: false,
      bedriddenOver3DaysOrMajorSurgery12Weeks: false,
      localizedTendernessDeepVenous: false,
      entireLegSwollen: false,
      calfSwellingOver3cm: false,
      pittingEdemaGreaterInSymptomaticLeg: false,
      collateralSuperficialVeins: false,
      previousDVT: false,
      alternativeDiagnosisAtLeastAsLikely: true
    });
    assert.equal(unlikely.value, -1);
    assert.equal(unlikely.riskLevel, 'low');
  });

  await t.test('24. Revised Cardiac Risk Index (RCRI / Lee Index)', () => {
    // Class I (0 predictors)
    const classI = calculateRCRI({
      highRiskSurgery: false,
      historyIschemicHeartDisease: false,
      historyHeartFailure: false,
      historyCerebrovascularDisease: false,
      preoperativeInsulinTreatment: false,
      preoperativeCreatinineOver2: false
    });
    assert.equal(classI.value, 0);
    assert.equal(classI.riskLevel, 'low');

    // Class IV (3 predictors)
    const classIV = calculateRCRI({
      highRiskSurgery: true,
      historyIschemicHeartDisease: true,
      historyHeartFailure: true,
      historyCerebrovascularDisease: false,
      preoperativeInsulinTreatment: false,
      preoperativeCreatinineOver2: false
    });
    assert.equal(classIV.value, 3);
    assert.equal(classIV.riskLevel, 'critical');
  });

  await t.test('25. STOP-BANG Questionnaire for OSA', () => {
    // High risk: S + T + P + Age + Male = 5 points (>= 5)
    const high = calculateSTOPBANG({
      snoringLoudly: true,
      tiredFatiguedDaytime: true,
      observedApnea: false,
      pressureHypertension: true,
      bmiOver35: false,
      ageOver50: true,
      neckCircumferenceLarge: false,
      genderMale: true
    });
    assert.equal(high.value, 5);
    assert.equal(high.riskLevel, 'critical');
  });

  await t.test('26. GAD-7 Anxiety Scale', () => {
    // Mild anxiety: all 1 -> 7 points
    const mild = calculateGAD7([1, 1, 1, 1, 1, 1, 1]);
    assert.equal(mild.value, 7);
    assert.equal(mild.riskLevel, 'moderate');

    // Severe anxiety: all 3 -> 21 points
    const severe = calculateGAD7([3, 3, 3, 3, 3, 3, 3]);
    assert.equal(severe.value, 21);
    assert.equal(severe.riskLevel, 'critical');
  });

  await t.test('27. Neonatal Apgar Score', () => {
    // Normal newborn: HR 2, Resp 2, Tone 2, Reflex 2, Color 1 -> 9 points
    const normal = calculateApgar({
      heartRate: 2,
      respiration: 2,
      muscleTone: 2,
      reflexIrritability: 2,
      color: 1
    });
    assert.equal(normal.value, 9);
    assert.equal(normal.riskLevel, 'normal');

    // Severe depression: HR 1, Resp 0, Tone 0, Reflex 0, Color 0 -> 1 point
    const severe = calculateApgar({
      heartRate: 1,
      respiration: 0,
      muscleTone: 0,
      reflexIrritability: 0,
      color: 0
    });
    assert.equal(severe.value, 1);
    assert.equal(severe.riskLevel, 'critical');
  });

  await t.test('28. Silverman-Andersen Respiratory Distress Score', () => {
    // No distress: all 0
    const normal = calculateSilvermanAndersen({
      chestThoraxRetraction: 0,
      intercostalRetraction: 0,
      xiphoidRetraction: 0,
      nasalFlaring: 0,
      expiratoryGrunt: 0
    });
    assert.equal(normal.value, 0);
    assert.equal(normal.riskLevel, 'normal');

    // Severe respiratory distress: all 2 -> 10 points
    const severe = calculateSilvermanAndersen({
      chestThoraxRetraction: 2,
      intercostalRetraction: 2,
      xiphoidRetraction: 2,
      nasalFlaring: 2,
      expiratoryGrunt: 2
    });
    assert.equal(severe.value, 10);
    assert.equal(severe.riskLevel, 'critical');
  });

  await t.test('29. Pediatric Weight-Based Dose Calculation', () => {
    // Weight 15 kg, Dose 20 mg/kg, 3 doses/day, max 1000 mg
    // Single dose = 15 * 20 = 300 mg. Daily = 300 * 3 = 900 mg (under max 1000)
    const res = calculatePediatricWeightBasedDose(15, 20, 3, 1000);
    assert.equal(res.value, 300);
    assert.equal(res.formattedValue, '300.0 mg');
    assert.equal(res.riskLevel, 'normal');

    // Over maximum ceiling: 20kg, 25 mg/kg, 3 doses -> 500 * 3 = 1500 mg, with max 1000 mg
    const capped = calculatePediatricWeightBasedDose(20, 25, 3, 1000);
    assert.ok(capped.warnings);
    assert.equal(capped.riskLevel, 'high');
  });

  await t.test('30. Bishop Score for Labor Induction Readiness', () => {
    // Mature cervix: Dilation 3 (+2), Effacement 70% (+2), Station 0 (+2), Consistency soft (+2), Position anterior (+2) = 10 (>= 8)
    const favorable = calculateBishopScore({
      dilationCm: 2,
      effacementPercent: 2,
      stationStation: 2,
      cervicalConsistency: 2,
      cervicalPosition: 2
    });
    assert.equal(favorable.value, 10);
    assert.ok(favorable.interpretation.includes('maduro') || favorable.interpretation.includes('Favorable'));

    // Unfavorable cervix: closed (0), 30% (0), -3 (0), firm (0), posterior (0) = 0 (<= 5)
    const unfavorable = calculateBishopScore({
      dilationCm: 0,
      effacementPercent: 0,
      stationStation: 0,
      cervicalConsistency: 0,
      cervicalPosition: 0
    });
    assert.equal(unfavoriteScore(unfavorable), 0);
    assert.ok(unfavorable.interpretation.includes('inmaduro') || unfavorable.interpretation.includes('Desfavorable'));
  });

  await t.test('31. IV Infusion Rate & Gravity Drip Calculation', () => {
    // 1000 mL in 8 hours with 20 gtt/mL: Rate = 1000 / 8 = 125 mL/h. Drops/min = (1000 * 20) / (8 * 60) = 20000 / 480 = 41.67 -> 42 gtt/min
    const res = calculateIVInfusionRate(1000, 8, 20);
    assert.equal(res.value, 125);
    assert.equal(res.formattedValue, '125.0 mL/h');
    const dripSec = res.secondaryValues?.find(s => s.label.includes('Ritmo de goteo'));
    assert.ok(dripSec);
    assert.equal(dripSec.value, '42 gotas/min');
  });

});

function unfavoriteScore(res: any) {
  return res.value;
}
