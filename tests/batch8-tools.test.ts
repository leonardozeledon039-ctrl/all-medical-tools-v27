import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRsi,
  calculateLemon,
  calculate332Rule,
  calculatePlr,
  calculateNihss,
  calculateMrs,
  calculateBarthel,
  calculateAspects,
  calculateHuntHess,
  calculateFisher,
  calculateModifiedFisher,
  calculateWfns,
  calculateIchScore,
  calculateAbc2Volume,
  calculateFuncScore,
  calculateChantScore,
  calculateEdss,
  calculateMoca,
  calculateMmse,
  calculateCdr,
  calculateReisbergGds,
  calculateHoehnYahr,
  calculateOttawaSah,
  calculateMgfa,
  calculateHughes
} from '../src/calculators/batch8Tools.ts';

describe('Batch 8 Medical Calculators Tests (Tools 548 - 572)', () => {
  // 548: RSI
  it('tool-amt-548: RSI calculates accurate doses and warns for succinylcholine contraindications', () => {
    const res = calculateRsi({
      patientWeightKg: 70,
      inductionAgent: 'etomidate',
      paralyticAgent: 'succinylcholine',
      hemodynamicallyUnstable: false,
      hyperkalemiaOrBurnOrCrushRisk: true,
      statusAsthmaticus: false
    });
    assert.equal(res.inductionDoseMg, 21); // 0.3 * 70
    assert.equal(res.paralyticDoseMg, 105); // 1.5 * 70
    assert.ok(res.warnings[0].includes('CONTRAINDICACIÓN'));
  });

  // 549: LEMON
  it('tool-amt-549: LEMON criteria detects high risk difficult airway', () => {
    const diff = calculateLemon({
      lookExternally: true,
      evaluate332Abnormal: true,
      mallampatiClassIIIorIV: true,
      obstructionPresent: false,
      neckMobilityRestricted: false
    });
    assert.equal(diff.score, 3);
    assert.equal(diff.isDifficultAirway, true);
  });

  // 550: 3-3-2 Rule
  it('tool-amt-550: 3-3-2 rule evaluates mouth opening, hyoid-mental, and thyroid-hyoid', () => {
    const normal = calculate332Rule({
      mouthOpeningFingers: 3,
      hyoidMentalFingers: 3,
      thyroidHyoidFingers: 2
    });
    assert.equal(normal.normalCriteria, true);

    const abnormal = calculate332Rule({
      mouthOpeningFingers: 2,
      hyoidMentalFingers: 2,
      thyroidHyoidFingers: 1
    });
    assert.equal(abnormal.normalCriteria, false);
    assert.equal(abnormal.failedCount, 3);
  });

  // 551: PLR
  it('tool-amt-551: PLR identifies fluid responders above threshold', () => {
    const responder = calculatePlr({
      methodUsed: 'stroke_volume',
      baselineValue: 50,
      postPlrValue: 58 // 16% increase
    });
    assert.equal(responder.isFluidResponder, true);
    assert.equal(responder.percentChange, 16);
  });

  // 552: NIHSS
  it('tool-amt-552: NIHSS scores stroke severity', () => {
    const mod = calculateNihss({
      locLevel: 1,
      locQuestions: 1,
      locCommands: 0,
      bestGaze: 1,
      visualFields: 1,
      facialPalsy: 1,
      motorArmLeft: 2,
      motorArmRight: 0,
      motorLegLeft: 2,
      motorLegRight: 0,
      limbAtaxia: 1,
      sensory: 1,
      bestLanguage: 1,
      dysarthria: 1,
      extinctionInattention: 0
    });
    assert.equal(mod.totalScore, 13);
    assert.ok(mod.severity.includes('Ictus Moderado'));
  });

  // 553: mRS
  it('tool-amt-553: mRS categorizes functional status and trial outcomes', () => {
    const favorable = calculateMrs({ grade: 2 });
    assert.equal(favorable.favorableOutcome, true);

    const dependent = calculateMrs({ grade: 4 });
    assert.equal(dependent.favorableOutcome, false);
  });

  // 554: Barthel
  it('tool-amt-554: Barthel Index calculates max 100 points', () => {
    const ind = calculateBarthel({
      feeding: 10,
      bathing: 5,
      grooming: 5,
      dressing: 10,
      bowels: 10,
      bladder: 10,
      toiletUse: 10,
      transfers: 15,
      mobility: 15,
      stairs: 10
    });
    assert.equal(ind.totalScore, 100);
    assert.equal(ind.dependencyLevel, 'Independiente total');
  });

  // 555: ASPECTS
  it('tool-amt-555: ASPECTS deducts points from 10 for ischemic regions', () => {
    const res = calculateAspects({
      subcorticalCaudate: true,
      subcorticalLentiform: true,
      subcorticalInternalCapsule: false,
      subcorticalInsularRibbon: false,
      m1AnteriorMcaCortex: false,
      m2McaCortexLateralInsula: false,
      m3PosteriorMcaCortex: false,
      m4AnteriorMcaSuperior: false,
      m5LateralMcaSuperior: false,
      m6PosteriorMcaSuperior: false
    });
    assert.equal(res.score, 8);
    assert.equal(res.thrombectomyEligible, true);
  });

  // 556: Hunt & Hess
  it('tool-amt-556: Hunt & Hess handles grade and systemic disease penalty', () => {
    const res = calculateHuntHess({
      grade: 2,
      seriousSystemicDiseasePenalty: true
    });
    assert.equal(res.rawGrade, 2);
    assert.equal(res.effectiveGrade, 3);
  });

  // 557: Fisher
  it('tool-amt-557: Fisher CT scale grades 1 to 4', () => {
    const f3 = calculateFisher({ grade: 3 });
    assert.ok(f3.vasospasmRisk.includes('ALTO RIESGO'));
  });

  // 558: Modified Fisher
  it('tool-amt-558: Modified Fisher incorporates IVH and thick cisternal blood', () => {
    const f4 = calculateModifiedFisher({
      sahThickness: 'thick',
      ivhPresent: true
    });
    assert.equal(f4.grade, 4);
  });

  // 559: WFNS
  it('tool-amt-559: WFNS scale assigns grade based on GCS and focal deficit', () => {
    const g1 = calculateWfns({ gcs: 15, focalDeficit: false });
    assert.equal(g1.grade, 1);

    const g3 = calculateWfns({ gcs: 14, focalDeficit: true });
    assert.equal(g3.grade, 3);
  });

  // 560: ICH Score
  it('tool-amt-560: ICH Score computes 0-6 mortality points', () => {
    const ich = calculateIchScore({
      gcsScore: 4, // 2
      ichVolumeCm3: 45, // 1
      ivhPresent: true, // 1
      infratentorialOrigin: true, // 1
      ageYears: 82 // 1 => 6
    });
    assert.equal(ich.score, 6);
    assert.equal(ich.mortality30Day, '100%');
  });

  // 561: ABC/2 Hematoma Volume
  it('tool-amt-561: ABC/2 accurately computes ellipsoid volume', () => {
    // 4 cm * 3 cm * (10 slices * 0.5 cm) / 2 = 12 * 5 / 2 = 30 cm3
    const vol = calculateAbc2Volume({
      diameterACm: 4,
      diameterBCm: 3,
      sliceThicknessMm: 5,
      slicesCount: 10
    });
    assert.equal(vol.volumeCm3, 30);
    assert.equal(vol.isLargeHematoma, true);
  });

  // 562: FUNC Score
  it('tool-amt-562: FUNC score calculates functional independence points', () => {
    const f = calculateFuncScore({
      ichVolumeCm3: 20, // 4
      ageYears: 65, // 2
      ichLocation: 'lobar', // 2
      gcsScore: 12, // 2
      preIchCognitiveImpairment: false // 1 => 11
    });
    assert.equal(f.score, 11);
    assert.ok(f.functionalIndependence90Days.includes('Alta probabilidad'));
  });

  // 563: CHANT Score
  it('tool-amt-563: CHANT score computes 0-5 points', () => {
    const ch = calculateChantScore({
      comaAtAdmissionGcsLess9: true,
      hyperglycemiaOver140: true,
      ageOver70: true,
      neurologicalDeficitSevereNihssOver15: false,
      tachycardiaHeartRateOver100: false
    });
    assert.equal(ch.score, 3);
  });

  // 564: EDSS
  it('tool-amt-564: EDSS identifies key mobility thresholds', () => {
    const cane = calculateEdss({ score: 6.0 });
    assert.ok(cane.mobilityStatus.includes('bastón'));
  });

  // 565: MoCA
  it('tool-amt-565: MoCA adds bonus point for education <= 12 years', () => {
    const m = calculateMoca({
      visuospatialExecutive: 4,
      naming: 3,
      attention: 5,
      language: 2,
      abstraction: 2,
      delayedRecall: 4,
      orientation: 5, // total 25
      educationYears12OrLess: true // +1 => 26
    });
    assert.equal(m.rawScore, 25);
    assert.equal(m.adjustedScore, 26);
    assert.ok(m.diagnosis.includes('Normal'));
  });

  // 566: MMSE
  it('tool-amt-566: MMSE computes adjusted cognitive status', () => {
    const res = calculateMmse({
      orientationTime: 5,
      orientationPlace: 5,
      registration: 3,
      attentionCalculation: 5,
      recall: 3,
      languageNaming: 2,
      languageRepeat: 1,
      languageCommands: 3,
      reading: 1,
      writing: 1,
      copyingDesign: 1, // 30
      ageYears: 70,
      yearsOfEducation: 12
    });
    assert.equal(res.rawScore, 30);
    assert.equal(res.adjustedScore, 30);
  });

  // 567: CDR
  it('tool-amt-567: CDR computes global score and sum of boxes', () => {
    const res = calculateCdr({
      memoryScore: 1,
      orientationScore: 1,
      judgmentProblemSolving: 1,
      communityAffairs: 1,
      homeHobbies: 0.5,
      personalCare: 0.5
    });
    assert.equal(res.globalCdr, 1);
    assert.equal(res.sumOfBoxes, 5);
  });

  // 568: Reisberg GDS
  it('tool-amt-568: Reisberg GDS describes stages 1 to 7', () => {
    const gds = calculateReisbergGds({ stage: 4 });
    assert.ok(gds.clinicalPhase.includes('Demencia Leve'));
  });

  // 569: Hoehn & Yahr
  it('tool-amt-569: Hoehn & Yahr detects postural instability at stage 3', () => {
    const hy = calculateHoehnYahr({ stage: 3 });
    assert.ok(hy.milestone.includes('inestabilidad postural'));
  });

  // 570: Ottawa SAH
  it('tool-amt-570: Ottawa SAH identifies need for CT workup in headache', () => {
    const rule = calculateOttawaSah({
      ageOver40: true,
      neckPainOrStiffness: false,
      witnessedLossOfConsciousness: false,
      onsetDuringExertion: false,
      thunderclapHeadacheInstantPeak: false,
      limitedNeckFlexionOnExam: false
    });
    assert.equal(rule.requiresWorkup, true);
  });

  // 571: MGFA
  it('tool-amt-571: MGFA identifies class V crisis', () => {
    const v = calculateMgfa({ classLevel: 'V' });
    assert.equal(v.isIntubatedOrCrisis, true);
  });

  // 572: Hughes
  it('tool-amt-572: Hughes indicates immunotherapy for grade >= 3', () => {
    const h = calculateHughes({ grade: 3 });
    assert.ok(h.indicationImmunotherapy.includes('Inmunoterapia urgente'));
  });
});
