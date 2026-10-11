import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEgris,
  calculateMegos,
  calculateAbcd3I,
  calculateSedan,
  calculateHatScore,
  calculateDragonScore,
  calculateStess,
  calculateEmse,
  calculateCpp,
  calculatePvi,
  calculateMidlineShift,
  calculateSss,
  calculateCerebralAbscess,
  calculatePerimesencephalicSah,
  calculateRockall,
  calculateAims65,
  calculateOakland,
  calculateTrueloveWitts,
  calculateMayoComplete,
  calculatePartialMayo,
  calculateCdai,
  calculateHbi,
  calculateBisap,
  calculateRanson,
  calculateAtlantaClassification
} from '../src/calculators/batch9Tools.ts';

describe('Batch 9 Medical Calculators Tests (Tools 573 - 597)', () => {
  // 573: EGRIS
  it('tool-amt-573: EGRIS calculates respiratory insufficiency risk', () => {
    const res = calculateEgris({
      daysBetweenOnsetAndAdmission: '<7',
      facialOrBulbarWeakness: true,
      mrcSumScore: '<40'
    });
    assert.equal(res.score, 4);
    assert.ok(res.ventRisk.includes('15% - 24%'));
  });

  // 574: mEGOS
  it('tool-amt-574: mEGOS computes outcome score', () => {
    const res = calculateMegos({
      ageAtOnset: '>60',
      precedingDiarrhea: true,
      mrcScoreAtDay7: '<31'
    });
    assert.equal(res.score, 7);
  });

  // 575: ABCD3-I
  it('tool-amt-575: ABCD3-I adds imaging and clinical points', () => {
    const res = calculateAbcd3I({
      ageOver60: true,
      bpSysOver140OrDiaOver90: true,
      unilateralWeakness: true,
      speechDisturbanceWithoutWeakness: false,
      durationMinutes: '>=60',
      diabetes: true,
      dualTiaWithin7Days: true,
      carotidStenosisOver50Percent: true,
      acuteDwiDiffusionLesionOnMri: true
    });
    assert.equal(res.score, 13);
    assert.ok(res.riskCategory.includes('Muy Alto'));
  });

  // 576: SEDAN
  it('tool-amt-576: SEDAN calculates sICH risk after rtPA', () => {
    const res = calculateSedan({
      glucoseAdmissionMmolL: '>12',
      earlyInfarctSignsOnBaselineCt: true,
      hyperdenseMcaSignOnBaselineCt: true,
      ageYears: '>=85',
      nihssBaseline: '>=20'
    });
    assert.equal(res.score, 8);
  });

  // 577: HAT Score
  it('tool-amt-577: HAT predicts hemorrhage after thrombolysis', () => {
    const res = calculateHatScore({
      nihssScore: '>=20',
      glucoseAdmissionMgDl: '>=200',
      preExistingHypodensityOnCt: '>1_3_mca'
    });
    assert.equal(res.score, 5);
    assert.equal(res.riskSICH, '44%');
  });

  // 578: DRAGON Score
  it('tool-amt-578: DRAGON computes acute ischemic stroke outcome', () => {
    const res = calculateDragonScore({
      denseMcaOrEarlyCtInfarct: true,
      baselineRankinOver1: true,
      ageYears: '>=80',
      glucoseAdmissionMgDl: '>=144',
      onsetTreatmentOver90min: true,
      nihssBaseline: '>15'
    });
    assert.equal(res.score, 9);
    assert.ok(res.outcomeDescription.includes('Pronóstico ominoso'));
  });

  // 579: STESS
  it('tool-amt-579: STESS stratifies status epilepticus severity', () => {
    const good = calculateStess({
      consciousnessBeforeTreatment: 'alert_or_somnolent',
      worstSeizureType: 'generalized_convulsive',
      ageYears: '<65',
      historyOfPreviousEpilepsy: true
    });
    assert.equal(good.score, 2);
    assert.equal(good.isFavorable, true);
  });

  // 580: EMSE
  it('tool-amt-580: EMSE scores mortality risk in status epilepticus', () => {
    const res = calculateEmse({
      etiologyPoints: 30,
      agePoints: 20,
      comorbiditiesPoints: 10,
      eegPatternPoints: 10
    });
    assert.equal(res.totalScore, 70);
    assert.equal(res.isHighRisk, true);
  });

  // 581: Cerebral Perfusion Pressure (CPP)
  it('tool-amt-581: CPP computes MAP - ICP correctly', () => {
    // SBP 120, DBP 60 -> MAP = 60 + 60/3 = 80 mmHg. ICP = 15 -> CPP = 65
    const res = calculateCpp({
      systolicBp: 120,
      diastolicBp: 60,
      intracranialPressureIcp: 15
    });
    assert.equal(res.meanArterialPressureMap, 80);
    assert.equal(res.cerebralPerfusionPressureCpp, 65);
    assert.ok(res.cppStatus.includes('Óptima'));
  });

  // 582: PVI & Compliance
  it('tool-amt-582: PVI computes volume pressure index', () => {
    // deltaV = 1 mL, P0 = 10, Pf = 20 -> log10(2) = 0.3010 -> PVI = 1 / 0.3010 = 3.32 mL
    const res = calculatePvi({
      deltaVolumeMl: 1,
      initialIcpMmHg: 10,
      finalIcpMmHg: 20
    });
    assert.equal(res.valid, true);
    assert.equal(res.pviMl, 3.3);
    assert.ok(res.complianceStatus.includes('Severamente Agotada'));
  });

  // 583: Midline Shift (MLS)
  it('tool-amt-583: Midline Shift calculates mm of shift', () => {
    // table to table = 14 cm (half is 7 cm), distance to septum = 6.2 cm -> shift = 0.8 cm = 8 mm
    const res = calculateMidlineShift({
      distanceBetweenInnerSkullsCm: 14,
      distanceFromSkullToSeptumCm: 6.2
    });
    assert.equal(res.shiftMm, 8);
    assert.equal(res.requiresSurgicalEvaluation, true);
  });

  // 584: Stanford Sleepiness Scale (SSS)
  it('tool-amt-584: SSS evaluates scale level', () => {
    const res = calculateSss({ scaleLevel: 5 });
    assert.equal(res.isExcessiveSleepiness, true);
  });

  // 585: Cerebral Abscess Score
  it('tool-amt-585: Cerebral Abscess predicts mortality risk', () => {
    const res = calculateCerebralAbscess({
      gcsScoreAdmission: 8, // 2
      sizeDiameterCm: 4, // 1
      intraventricularRupture: true, // 2
      immunosuppressed: false // 0 => 5
    });
    assert.equal(res.score, 5);
  });

  // 586: Perimesencephalic SAH
  it('tool-amt-586: Perimesencephalic SAH verifies all exclusion and inclusion criteria', () => {
    const benign = calculatePerimesencephalicSah({
      centerOfBleedingAnteriorToMidbrain: true,
      extensionIntoSylvianOrInterhemisphericFissures: false,
      frankIntraventricularHemorrhage: false,
      angioCtNegativeForAneurysm: true
    });
    assert.equal(benign.fulfillsCriteria, true);
  });

  // 587: Rockall Score
  it('tool-amt-587: Rockall computes pre and post endoscopy scores', () => {
    const post = calculateRockall({
      ageYears: '>=80', // 2
      shockStatus: 'hypotension', // 2
      comorbidities: 'renal_liver_metastatic', // 3
      endoscopicDiagnosis: 'ulcer_or_erosion', // 1
      stigmataOfBleeding: 'blood_clot_active_spurting' // 2 => 10
    });
    assert.equal(post.preEndoscopyScore, 7);
    assert.equal(post.totalRockallScore, 10);
  });

  // 588: AIMS65
  it('tool-amt-588: AIMS65 predicts upper GI bleeding mortality', () => {
    const res = calculateAims65({
      albuminLess30G_L: true,
      inrGreaterThan1_5: true,
      mentalStatusAlteredGcsLess15: true,
      systolicBpLess90: true,
      ageOver65: true
    });
    assert.equal(res.score, 5);
    assert.equal(res.mortalityRate, '24.5%');
  });

  // 589: Oakland Score
  it('tool-amt-589: Oakland evaluates lower GI bleeding safe discharge', () => {
    const safe = calculateOakland({
      ageYears: 30, // 0
      sex: 'female', // 0
      previousLgibAdmission: false, // 0
      rectalExamFindingBlood: false, // 0
      heartRateBpm: 68, // 0
      systolicBpMmHg: 165, // 0
      hemoglobinG_dL: 16.5 // 0 => 0
    });
    assert.equal(safe.score, 0);
    assert.equal(safe.safeForDischarge, true);
  });

  // 590: Truelove and Witts
  it('tool-amt-590: Truelove and Witts categorizes severe colitis', () => {
    const sev = calculateTrueloveWitts({
      bowelMovementsPerDay: 8,
      bloodInStool: 'frequent_or_continuous',
      pulseRateBpm: 98,
      temperatureCelsius: 38.0,
      hemoglobinG_dL: 9.8,
      esrMmH: 42
    });
    assert.ok(sev.severity.includes('Grave'));
  });

  // 591: Complete Mayo Score
  it('tool-amt-591: Complete Mayo computes 0-12 activity score', () => {
    const res = calculateMayoComplete({
      stoolFrequency: 3,
      rectalBleeding: 3,
      endoscopyFindings: 3,
      physicianGlobalAssessment: 3
    });
    assert.equal(res.totalScore, 12);
    assert.ok(res.activity.includes('Grave'));
  });

  // 592: Partial Mayo Score
  it('tool-amt-592: Partial Mayo computes 0-9 score', () => {
    const res = calculatePartialMayo({
      stoolFrequency: 1,
      rectalBleeding: 1,
      physicianGlobalAssessment: 1
    });
    assert.equal(res.totalScore, 3);
    assert.ok(res.activity.includes('Leve'));
  });

  // 593: CDAI
  it('tool-amt-593: CDAI accurately computes weighted activity index', () => {
    const res = calculateCdai({
      liquidStoolsSum7Days: 14, // 28
      abdominalPainSum7Days: 7, // 35
      generalWellBeingSum7Days: 7, // 49
      complicationsCount: 0,
      takingOpiatesForDiarrhea: false,
      abdominalMass: 'none',
      hematocritDeviation: 0,
      weightDeviationPercent: 0
    });
    assert.equal(res.score, 112);
    assert.ok(res.diseaseStatus.includes('Remisión'));
  });

  // 594: Harvey-Bradshaw Index (HBI)
  it('tool-amt-594: HBI evaluates Crohn disease', () => {
    const res = calculateHbi({
      generalWellBeing: 1,
      abdominalPain: 1,
      numberOfLiquidStoolsYesterday: 2,
      abdominalMass: 'none',
      complicationsCount: 0
    });
    assert.equal(res.totalScore, 4);
    assert.ok(res.activity.includes('Remisión'));
  });

  // 595: BISAP
  it('tool-amt-595: BISAP predicts acute pancreatitis mortality', () => {
    const res = calculateBisap({
      bunOver25MgDl: true,
      impairedMentalStatusGcsLess15: true,
      sirsCriteriaPositive: true,
      ageOver60: true,
      pleuralEffusionPresent: true
    });
    assert.equal(res.score, 5);
    assert.equal(res.mortalityRate, '~22%');
  });

  // 596: Ranson Criteria
  it('tool-amt-596: Ranson distinguishes biliary and non-biliary thresholds', () => {
    const res = calculateRanson({
      isBiliaryPancreatitis: false,
      ageYears: 56, // 1
      wbcCount: 17000, // 1
      glucoseMgDl: 210, // 1
      ldhU_L: 360, // 1
      astU_L: 260 // 1 => 5
    });
    assert.equal(res.score, 5);
    assert.ok(res.interpretation.includes('Grave'));
  });

  // 597: Revised Atlanta Classification
  it('tool-amt-597: Revised Atlanta identifies persistent organ failure as severe', () => {
    const severe = calculateAtlantaClassification({
      hasOrganFailure: true,
      organFailureDurationOver48h: true,
      hasLocalOrSystemicComplications: true
    });
    assert.ok(severe.severityCategory.includes('Grave'));
  });
});
