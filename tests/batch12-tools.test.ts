import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCdiffSeverity,
  calculateSofaComponents,
  calculateCrb65,
  calculateKocher,
  evaluateNewmanCerdas,
  calculateMeds,
  calculateDosingWeight,
  evaluateSurgicalProphylaxis,
  calculateCiedRisk,
  calculateMeningitisPrognostic,
  calculateCsfGlucoseRatio,
  evaluateCsfProteinLactate,
  calculateTbSuspicion,
  classifyDengue,
  calculateDengueRehydration,
  calculatePjpSeverity,
  calculateCdiRecurrence,
  evaluateMHlaDr,
  calculateFebrileUtiBacteremia,
  calculatePseudomonasRisk,
  calculateCandidaScore,
  calculatePittetIndex,
  calculateAcyclovirDosing,
  calculateAspirationRisk,
  evaluateHour1Bundle
} from '../src/calculators/batch12Tools.ts';

describe('Batch 12 Clinical Calculation Engines (Tools 648 - 672)', () => {
  it('Tool 648: calculateCdiffSeverity classifies severe C. diff', () => {
    const res = calculateCdiffSeverity({
      wbcCount: 18000,
      serumCreatinineMgDl: 1.8,
      hypotensionOrShock: false,
      ileusOrToxicMegacolon: false
    });
    assert.equal(res.severity, 'Severa');
  });

  it('Tool 649: calculateSofaComponents calculates isolated organ scores', () => {
    const res = calculateSofaComponents({
      gcs: 14,
      plateletsCount: 80000,
      mapMmhg: 65,
      vasopressor: 'none'
    });
    assert.equal(res.neuroScore, 1);
    assert.equal(res.coagScore, 2);
    assert.equal(res.cardioScore, 1);
    assert.equal(res.totalSubscore, 4);
  });

  it('Tool 650: calculateCrb65 classifies pneumonia risk', () => {
    const res = calculateCrb65({
      confusion: false,
      respiratoryRateOver30: true,
      bloodPressureLow: false,
      age65OrOlder: true
    });
    assert.equal(res.score, 2);
    assert.equal(res.riskCategory, 'Riesgo intermedio (Score 1-2)');
  });

  it('Tool 651: calculateKocher predicts septic arthritis', () => {
    const res = calculateKocher({
      nonWeightBearing: true,
      temperatureOver385C: true,
      esrOver40MmHr: true,
      wbcOver12000: true
    });
    assert.equal(res.criteriaMet, 4);
    assert.equal(res.probabilitySepticArthritis, '99.6%');
  });

  it('Tool 652: evaluateNewmanCerdas identifies confirmed arthritis', () => {
    const res = evaluateNewmanCerdas({
      purulentSynovialFluid: true,
      positiveSynovialGramOrCulture: true,
      positiveBloodCulture: false,
      crpOver20MgL: true
    });
    assert.equal(res.category, 'Artritis séptica confirmada (Grupo A)');
  });

  it('Tool 653: calculateMeds calculates emergency sepsis mortality', () => {
    const res = calculateMeds({
      terminalIllness: false,
      tachypneaOrHypoxia: true,
      septicShock: true,
      plateletsUnder150k: false,
      bandsOver5Percent: false,
      ageOver65: true,
      lowerRespiratoryInfection: true,
      nursingHomeResident: false,
      alteredMentalStatus: false
    });
    // 3 + 3 + 3 + 2 = 11 pts
    assert.equal(res.score, 11);
    assert.equal(res.riskGroup, 'Moderado (8-12 pts)');
  });

  it('Tool 654: calculateDosingWeight computes adjusted weight in obesity', () => {
    const res = calculateDosingWeight({ gender: 'male', heightCm: 178, actualWeightKg: 120 });
    assert.equal(res.isObese, true);
    assert.ok(res.adjustedDosingWeightKg < 120 && res.adjustedDosingWeightKg > res.idealBodyWeightKg);
  });

  it('Tool 655: evaluateSurgicalProphylaxis selects antibiotics and dose', () => {
    const res = evaluateSurgicalProphylaxis({
      procedureType: 'colorectal_appendiceal',
      betaLactamAllergy: 'none',
      patientWeightKg: 75
    });
    assert.match(res.firstLineAntibiotic, /Cefazolina 2 g/);
    assert.match(res.firstLineAntibiotic, /Metronidazol/);
  });

  it('Tool 656: calculateCiedRisk computes cardiac device infection risk', () => {
    const res = calculateCiedRisk({
      generatorReplacementOrRevision: true,
      priorCiedInfection: false,
      maleGender: true,
      ageUnder65: true,
      renalFailureOrDialysis: false,
      anticoagulationTherapy: true
    });
    assert.equal(res.score, 5);
    assert.equal(res.riskClass, 'Alto riesgo (≥4 pts)');
  });

  it('Tool 657: calculateMeningitisPrognostic scores adult meningitis', () => {
    const res = calculateMeningitisPrognostic({
      ageOver60: true,
      heartRateOver120: true,
      gcsUnder8: false,
      cranialNervePalsy: true,
      csfWbcUnder1000: false
    });
    assert.equal(res.score, 3);
    assert.equal(res.riskCategory, 'Alto riesgo de secuelas o muerte');
  });

  it('Tool 658: calculateCsfGlucoseRatio calculates ratio', () => {
    const res = calculateCsfGlucoseRatio({ csfGlucoseMgDl: 30, serumGlucoseMgDl: 100 });
    assert.equal(res.ratio, 0.3);
    assert.equal(res.indicatesBacterialOrTb, true);
  });

  it('Tool 659: evaluateCsfProteinLactate flags bacterial meningitis', () => {
    const res = evaluateCsfProteinLactate({ csfLactateMmolL: 4.2, csfProteinMgDl: 180 });
    assert.equal(res.bacterialMeningitisLikely, true);
  });

  it('Tool 660: calculateTbSuspicion indexes TB probability', () => {
    const res = calculateTbSuspicion({
      coughOver2Weeks: true,
      hemoptysis: true,
      nightSweats: true,
      unexplainedWeightLoss: true,
      feverOrDysthermia: false,
      closeContactWithActiveTb: false,
      immunosuppressedOrHiv: false
    });
    // 2 + 3 + 2 + 2 = 9
    assert.equal(res.score, 9);
    assert.equal(res.suspicionLevel, 'Alta sospecha (≥7 pts)');
  });

  it('Tool 661: classifyDengue categorizes according to WHO 2009', () => {
    const warning = classifyDengue({
      abdominalPainOrTenderness: true,
      persistentVomiting: true,
      fluidAccumulationClinical: false,
      mucosalBleeding: false,
      lethargyOrRestlessness: false,
      liverEnlargementOver2cm: false,
      hctIncreaseWithPlateletDrop: false,
      severePlasmaLeakageWithShock: false,
      severeBleedingRequiringTransfusion: false,
      severeOrganImpairmentAstAltOver1000: false,
      impairedConsciousnessGcsLow: false
    });
    assert.equal(warning.classification, 'Dengue con signos de alarma');
    assert.equal(warning.hospitalizationRequired, true);
  });

  it('Tool 662: calculateDengueRehydration calculates fluid rate', () => {
    const res = calculateDengueRehydration({ weightKg: 60, initialRateMlKgHr: 7 });
    assert.equal(res.initialRateMlHr, 420);
  });

  it('Tool 663: calculatePjpSeverity detects steroid indication', () => {
    const res = calculatePjpSeverity({ roomAirPao2Mmhg: 62 });
    assert.equal(res.steroidsIndicated, true);
  });

  it('Tool 664: calculateCdiRecurrence calculates recurrence risk', () => {
    const res = calculateCdiRecurrence({
      ageOver65: true,
      concomitantAntibioticsDuringFollowup: true,
      priorCdiInLast6Months: true,
      severeCdiPresentation: false,
      ppiUse: false
    });
    assert.equal(res.score, 4);
    assert.match(res.riskOfRecurrence, /Alto riesgo/);
  });

  it('Tool 665: evaluateMHlaDr detects sepsis immunoparalysis', () => {
    const res = evaluateMHlaDr({ percentagePositiveMonocytes: 22 });
    assert.equal(res.status, 'Inmunoparálisis severa (<30%)');
  });

  it('Tool 666: calculateFebrileUtiBacteremia computes score', () => {
    const res = calculateFebrileUtiBacteremia({
      temperatureOver388C: true,
      shiveringOrRigors: true,
      sbpUnder100Mmhg: true,
      plateletsUnder150k: false,
      crpOver100MgL: false
    });
    assert.equal(res.score, 3);
    assert.match(res.probabilityOfBacteremia, /Alta/);
  });

  it('Tool 667: calculatePseudomonasRisk identifies high risk', () => {
    const res = calculatePseudomonasRisk({
      priorPseudomonasIsolation: true,
      fev1Under30PercentOrFrequentExacerbations: false,
      recentSystemicAntibioticsLast3Months: true,
      chronicOralCorticosteroids: false
    });
    assert.equal(res.highRisk, true);
  });

  it('Tool 668: calculateCandidaScore computes Candida score', () => {
    const res = calculateCandidaScore({
      totalParenteralNutrition: true,
      surgeryOnAdmission: true,
      multifocalCandidaColonization: true,
      severeSepsisOrShock: false
    });
    // 0.9 + 0.9 + 1.1 = 2.9
    assert.equal(res.score, 2.9);
    assert.equal(res.highRisk, true);
  });

  it('Tool 669: calculatePittetIndex computes colonization ratio', () => {
    const res = calculatePittetIndex({ totalDistinctSitesSampled: 4, distinctSitesPositiveForCandida: 3 });
    assert.equal(res.index, 0.75);
    assert.equal(res.indicatesInvasiveRisk, true);
  });

  it('Tool 670: calculateAcyclovirDosing adjusts for renal failure', () => {
    const res = calculateAcyclovirDosing({ weightKg: 70, crClMlMin: 20 });
    assert.equal(res.frequency, 'cada 24 horas IV');
  });

  it('Tool 671: calculateAspirationRisk evaluates risk', () => {
    const res = calculateAspirationRisk({
      dysphagiaOrNeurologicImpairment: true,
      gcsUnder12: true,
      supinePositionOrBedridden: true,
      nasogastricTubeFeeding: false,
      vomitingOrSevereGerd: false
    });
    assert.equal(res.score, 5);
    assert.equal(res.riskCategory, 'Alto riesgo (≥4 pts)');
  });

  it('Tool 672: evaluateHour1Bundle checks all bundle elements', () => {
    const complete = evaluateHour1Bundle({
      lactateMeasured: true,
      bloodCulturesDrawnPriorToAntibiotics: true,
      broadSpectrumAntibioticsAdministered: true,
      fluidsAdministered30MlKgIfHypotensiveOrLactate4: true,
      vasopressorsAppliedIfMapUnder65: true
    });
    assert.equal(complete.isBundleComplete, true);
    assert.equal(complete.completedElementsCount, 5);
  });
});
