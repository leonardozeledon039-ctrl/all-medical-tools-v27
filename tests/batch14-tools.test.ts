import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIpi,
  calculateRIpi,
  calculateFactorDose,
  calculateApttMixing,
  evaluateApsCriteria,
  evaluateItpBleeding,
  evaluateHemolysisPanel,
  evaluateIronOverload,
  calculatePlasmic,
  evaluateSlimCrab,
  calculateRIss,
  calculateEag,
  calculateHomaIr,
  calculateHomaBeta,
  calculateQuicki,
  calculateInsulinTdd,
  calculateIcr,
  calculateIsf,
  calculateCorrectionBolus,
  calculateEffectiveOsmolality,
  classifyDkaSeverity,
  evaluateDkaPotassium,
  calculateBwps,
  evaluateAkamizuCriteria,
  calculateFti
} from '../src/calculators/batch14Tools.ts';

describe('Batch 14 Clinical Calculation Engines (Tools 698 - 722)', () => {
  it('Tool 698: calculateIpi computes DLBCL prognosis', () => {
    const res = calculateIpi({
      ageOver60: true,
      stageIIIorIV: true,
      serumLdhOverUln: true,
      ecogPsOver1: true,
      extranodalSitesOver1: false
    });
    assert.equal(res.score, 4);
    assert.equal(res.riskGroup, 'Alto riesgo (4-5 pts)');
  });

  it('Tool 699: calculateRIpi classifies into R-CHOP era groups', () => {
    const good = calculateRIpi({
      ageOver60: true,
      stageIIIorIV: false,
      serumLdhOverUln: false,
      ecogPsOver1: false,
      extranodalSitesOver1: false
    });
    assert.equal(good.rawScore, 1);
    assert.equal(good.prognosticGroup, 'Bueno (1-2 pts)');
  });

  it('Tool 700: calculateFactorDose calculates Factor VIII and IX doses', () => {
    const doseFVIII = calculateFactorDose({
      hemophiliaType: 'A',
      weightKg: 70,
      currentFactorPercent: 10,
      targetFactorPercent: 100
    });
    // 70 * 90 * 0.5 = 3150
    assert.equal(doseFVIII.requiredDoseIU, 3150);

    const doseFIX = calculateFactorDose({
      hemophiliaType: 'B',
      weightKg: 70,
      currentFactorPercent: 10,
      targetFactorPercent: 80
    });
    // 70 * 70 * 1.0 = 4900
    assert.equal(doseFIX.requiredDoseIU, 4900);
  });

  it('Tool 701: calculateApttMixing differentiates factor deficiency from inhibitor', () => {
    const inhibitor = calculateApttMixing({
      patientApttSeconds: 70,
      controlApttSeconds: 30,
      mix1to1ApttSeconds: 55
    });
    // (25 / 70) * 100 = 35.7%
    assert.ok(inhibitor.rosnerIndexPercent >= 15);
    assert.match(inhibitor.correctionInterpretation, /inhibidor/);

    const deficiency = calculateApttMixing({
      patientApttSeconds: 70,
      controlApttSeconds: 30,
      mix1to1ApttSeconds: 34
    });
    // (4 / 70) * 100 = 5.7%
    assert.ok(deficiency.rosnerIndexPercent < 15);
    assert.match(deficiency.correctionInterpretation, /Déficit de factor/);
  });

  it('Tool 702: evaluateApsCriteria confirms definite APS', () => {
    const res = evaluateApsCriteria({
      vascularThrombosis: true,
      pregnancyMorbidity: false,
      lupusAnticoagulantPositive2Times12wApart: true,
      anticardiolipinPositive2Times12wApart: false,
      antiBeta2GpIPositive2Times12wApart: false
    });
    assert.equal(res.definiteApsDiagnosis, true);
  });

  it('Tool 703: evaluateItpBleeding classifies bleeding severity', () => {
    const res = evaluateItpBleeding({
      skinBleedGrade: 1,
      mucosalBleedGrade: 0,
      organBleedGrade: 2
    });
    assert.equal(res.maxGrade, 2);
    assert.equal(res.severity, 'Grado 2 (Grave / Amenazante)');
  });

  it('Tool 704: evaluateHemolysisPanel identifies active hemolysis triad', () => {
    const res = evaluateHemolysisPanel({
      rbcMillionUl: 3.0,
      reticulocytePercent: 5.0, // 150,000 /uL
      indirectBilirubinMgDl: 1.8,
      ldhUPerL: 450,
      haptoglobinMgDl: 10
    });
    assert.equal(res.hemolysisTriadPresent, true);
  });

  it('Tool 705: evaluateIronOverload advises chelation', () => {
    const res = evaluateIronOverload({
      serumFerritinNgMl: 2800,
      transfusionUnitsLifetime: 35,
      patientWeightKg: 70
    });
    assert.equal(res.chelationIndicated, true);
    assert.match(res.overloadCategory, /severa/i);
  });

  it('Tool 706: calculatePlasmic identifies high risk TTP', () => {
    const res = calculatePlasmic({
      plateletsUnder30k: true,
      hemolysisEvidence: true,
      noActiveCancer: true,
      noSolidOrganOrStemCellTransplant: true,
      mcvUnder90Fl: true,
      inrUnder15: true,
      creatinineUnder20MgDl: true
    });
    assert.equal(res.score, 7);
    assert.equal(res.riskGroup, 'Alto riesgo (6-7 pts)');
  });

  it('Tool 707: evaluateSlimCrab identifies multiple myeloma', () => {
    const res = evaluateSlimCrab({
      hypercalcemiaOver11: true,
      renalInsufficiencyCrOver2: false,
      anemiaHbUnder10: true,
      boneLyticLesionsCount1OrMore: true,
      sixtyPercentBoneMarrowPlasmaCells: false,
      lightChainsRatioOver100: false,
      mriFocalLesionsOver1: false
    });
    assert.equal(res.requiresTreatment, true);
    assert.equal(res.diagnosis, 'Mieloma Múltiple Sintomático / Activo');
  });

  it('Tool 708: calculateRIss computes R-ISS stage', () => {
    const res = calculateRIss({
      issStage: 'III',
      highRiskCytogenetics: true,
      highLdh: true
    });
    assert.equal(res.stage, 'R-ISS Estadio III');
  });

  it('Tool 709: calculateEag converts HbA1c to average glucose', () => {
    const res = calculateEag({ hba1cPercent: 7.0 });
    // 28.7 * 7 - 46.7 = 154.2
    assert.equal(res.eAgMgDl, 154);
  });

  it('Tool 710: calculateHomaIr detects insulin resistance', () => {
    const res = calculateHomaIr({ fastingGlucoseMgDl: 110, fastingInsulinUIuMl: 15 });
    // (110 * 15) / 405 = 4.07
    assert.equal(res.homaIr, 4.07);
    assert.equal(res.insulinResistancePresent, true);
  });

  it('Tool 711: calculateHomaBeta calculates beta cell function', () => {
    const res = calculateHomaBeta({ fastingGlucoseMgDl: 100, fastingInsulinUIuMl: 10 });
    // (360 * 10) / (100 - 63) = 3600 / 37 = 97%
    assert.equal(res.homaBetaPercent, 97);
  });

  it('Tool 712: calculateQuicki computes sensitivity index', () => {
    const res = calculateQuicki({ fastingGlucoseMgDl: 90, fastingInsulinUIuMl: 5 });
    assert.ok(res.quicki > 0.35);
  });

  it('Tool 713: calculateInsulinTdd divides into basal and bolus', () => {
    const res = calculateInsulinTdd({ weightKg: 80, doseMultiplierUnitsPerKg: 0.5 });
    assert.equal(res.totalDailyDoseUnits, 40);
    assert.equal(res.basalDoseUnits, 20);
    assert.equal(res.prandialTotalUnits, 20);
  });

  it('Tool 714: calculateIcr calculates grams of carbs per unit', () => {
    const res = calculateIcr({ totalDailyDoseUnits: 50, insulinType: 'rapid_analog' });
    assert.equal(res.icrGramsPerUnit, 10);
  });

  it('Tool 715: calculateIsf calculates glucose drop per unit', () => {
    const res = calculateIsf({ totalDailyDoseUnits: 45 });
    assert.equal(res.isfMgDlPerUnit, 40);
  });

  it('Tool 716: calculateCorrectionBolus calculates dose', () => {
    const res = calculateCorrectionBolus({
      currentGlucoseMgDl: 250,
      targetGlucoseMgDl: 130,
      isfMgDlPerUnit: 40
    });
    // (250 - 130) / 40 = 3.0
    assert.equal(res.correctionDoseUnits, 3.0);
  });

  it('Tool 717: calculateEffectiveOsmolality detects hyperosmolar state', () => {
    const res = calculateEffectiveOsmolality({ serumSodiumMeqL: 145, serumGlucoseMgDl: 720 });
    // 2 * 145 + 720 / 18 = 290 + 40 = 330
    assert.equal(res.effectiveOsmolalityMOsmKg, 330);
    assert.equal(res.meetsHhsCriteria, true);
  });

  it('Tool 718: classifyDkaSeverity stratifies DKA severity', () => {
    const res = classifyDkaSeverity({
      arterialPh: 6.95,
      serumBicarbonateMeqL: 8,
      urineOrSerumKetones: true,
      anionGapMeqL: 22,
      mentalStatus: 'drowsy'
    });
    assert.equal(res.severity, 'CAD Severa');
    assert.equal(res.icuIndicated, true);
  });

  it('Tool 719: evaluateDkaPotassium warns if K < 3.3', () => {
    const unsafe = evaluateDkaPotassium({ measuredPotassiumMeqL: 3.1, arterialPh: 7.1 });
    assert.equal(unsafe.canStartInsulinSafely, false);

    const safe = evaluateDkaPotassium({ measuredPotassiumMeqL: 4.5, arterialPh: 7.1 });
    assert.equal(safe.canStartInsulinSafely, true);
  });

  it('Tool 720: calculateBwps scores thyroid storm', () => {
    const res = calculateBwps({
      temperatureC: 39.8, // 25
      cnsEffects: 'moderate_delirium_psychosis', // 20
      giEffects: 'diarrhea_nausea_vomiting_pain', // 10
      heartRateBpm: 142, // 25
      heartFailureGrade: 'mild_pedal_edema', // 5
      atrialFibrillation: true, // 10
      precipitantHistory: false
    });
    assert.ok(res.score >= 45);
    assert.match(res.category, /Tormenta tiroidea altamente probable/);
  });

  it('Tool 721: evaluateAkamizuCriteria evaluates Japanese thyroid criteria', () => {
    const res = evaluateAkamizuCriteria({
      hasConfirmedThyrotoxicosis: true,
      cnsManifestation: true,
      fever38OrHigher: true,
      tachycardia130OrHigher: true,
      heartFailureFeatures: false,
      giOrHepaticFeatures: false
    });
    assert.equal(res.diagnosis, 'Tormenta Tiroidea Definitiva (TS1)');
  });

  it('Tool 722: calculateFti computes Free Thyroxine Index', () => {
    const res = calculateFti({ totalT4UgDl: 8.0, t3ResinUptakePercent: 30 });
    assert.equal(res.fti, 8.0);
    assert.match(res.interpretation, /normal/i);
  });
});
