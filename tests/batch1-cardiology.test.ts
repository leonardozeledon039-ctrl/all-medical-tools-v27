import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTimiStemi,
  calculateTimiNstemi,
  calculateGraceScore,
  calculateAscvdRisk,
  calculateScore2,
  calculateScore2OP,
  calculateFraminghamScore,
  calculateHeartScore,
  evaluateHeartPathway,
  calculateEdacs,
  getNyhaDetails,
  getAccAhaStageDetails,
  calculateMaggic,
  calculateH2fpef,
  calculateHfaPeff,
  calculateDukeTreadmillScore,
  calculateDiamondForrester,
  calculateDasi,
  calculateSgarbossa,
  calculateSmithSgarbossa,
  calculatePesi,
  calculateSpesi,
  calculateGenevaScore,
  evaluatePercRule,
  calculateDaptScore,
} from '../src/calculators/cardiologyBatch1';

describe('Batch 1 Cardiology Calculations (373 - 397)', () => {
  // 1. TIMI STEMI
  it('TIMI STEMI calculates correct score and mortality', () => {
    const low = calculateTimiStemi({
      age: 50,
      systolicBP: 120,
      heartRate: 80,
      killipClass: 1,
      anteriorElevationOrLBBB: false,
      diabetesOrHypertensionOrAngina: false,
      weightKg: 75,
      timeToTreatmentOver4h: false,
    });
    assert.equal(low.score, 0);
    assert.equal(low.riskLevel, 'Bajo');

    const high = calculateTimiStemi({
      age: 76, // 3
      systolicBP: 90, // 3
      heartRate: 110, // 2
      killipClass: 2, // 2
      anteriorElevationOrLBBB: true, // 1
      diabetesOrHypertensionOrAngina: true, // 1
      weightKg: 60, // 1
      timeToTreatmentOver4h: true, // 1
    });
    assert.equal(high.score, 14);
    assert.equal(high.riskLevel, 'Alto');
  });

  // 2. TIMI NSTEMI
  it('TIMI NSTEMI calculates correct score and risk', () => {
    const res = calculateTimiNstemi({
      ageGte65: true,
      cadRiskFactorsGte3: true,
      knownCadStenosisGte50: false,
      aspirinUsePast7d: true,
      severeAnginaPast24h: false,
      stSegmentDeviationGte05mm: true,
      elevatedCardiacMarkers: true,
    });
    assert.equal(res.score, 5);
    assert.equal(res.riskLevel, 'Alto');
  });

  // 3. GRACE Score
  it('GRACE calculates correct score and stratification', () => {
    const res = calculateGraceScore({
      age: 60, // 55
      heartRate: 80, // 9
      systolicBP: 130, // 34
      creatinineMgDl: 1.0, // 7
      killipClass: 1, // 0
      cardiacArrestAtAdmission: false,
      stSegmentDeviation: false,
      elevatedEnzymes: true, // 14
    });
    assert.equal(res.score, 119);
    assert.equal(res.riskLevel, 'Moderado');
  });

  // 4. ASCVD
  it('ASCVD calculates valid 10-year risk percentage', () => {
    const res = calculateAscvdRisk({
      age: 55,
      sex: 'male',
      race: 'white',
      totalCholesterol: 210,
      hdlCholesterol: 45,
      systolicBP: 135,
      treatedForHypertension: true,
      smoker: false,
      diabetic: false,
    });
    assert.ok(res.riskPercent > 0 && res.riskPercent < 100);
    assert.ok(['Bajo', 'Limítrofe', 'Intermedio', 'Alto'].includes(res.riskCategory));
  });

  // 5. SCORE2
  it('SCORE2 calculates risk correctly', () => {
    const res = calculateScore2({
      age: 55,
      sex: 'male',
      smoker: true,
      systolicBP: 140,
      nonHdlCholesterolMmol: 4.5,
      regionRisk: 'moderate',
    });
    assert.ok(res.riskPercent > 0);
  });

  // 6. SCORE2-OP
  it('SCORE2-OP calculates risk correctly for elderly', () => {
    const res = calculateScore2OP({
      age: 75,
      sex: 'female',
      smoker: false,
      systolicBP: 140,
      nonHdlCholesterolMmol: 4.0,
      regionRisk: 'moderate',
    });
    assert.ok(res.riskPercent > 0);
  });

  // 7. Framingham
  it('Framingham calculates point scale and category', () => {
    const res = calculateFraminghamScore({
      age: 50,
      sex: 'male',
      totalCholesterol: 220,
      hdlCholesterol: 40,
      systolicBP: 135,
      bpTreated: false,
      smoker: true,
      diabetes: false,
    });
    assert.ok(res.points > 0);
    assert.ok(res.riskPercent >= 1);
  });

  // 8. HEART Score
  it('HEART score calculates points and MACE risk', () => {
    const low = calculateHeartScore({
      history: 0,
      ecg: 0,
      age: 40,
      riskFactors: 0,
      troponin: 0,
    });
    assert.equal(low.score, 0);
    assert.equal(low.riskLevel, 'Bajo');

    const high = calculateHeartScore({
      history: 2,
      ecg: 2,
      age: 68, // 2
      riskFactors: 2,
      troponin: 2,
    });
    assert.equal(high.score, 10);
    assert.equal(high.riskLevel, 'Alto');
  });

  // 9. HEART Pathway
  it('HEART pathway correctly flags safe early discharge', () => {
    const res = evaluateHeartPathway({
      heartScore: 2,
      serialTroponinsNegative: true,
      knownCadOrHighRiskEcg: false,
    });
    assert.equal(res.candidateForEarlyDischarge, true);
  });

  // 10. EDACS
  it('EDACS correctly identifies low risk threshold < 16', () => {
    const res = calculateEdacs({
      age: 40, // 4
      maleSex: false, // 0
      knownCadOrGte3RiskFactors: false,
      sweatingDiaphoresis: false,
      painRadiatesToArmOrJaw: false,
      painOccurredWithExertion: false,
      painReproducedByPalpation: true, // -10
    });
    assert.ok(res.score < 16);
    assert.equal(res.lowRiskThresholdMet, true);
  });

  // 11. NYHA
  it('NYHA returns comprehensive clinical guidelines', () => {
    const nyha2 = getNyhaDetails('II');
    assert.equal(nyha2.className, 'Clase II');
    assert.ok(nyha2.recommendations.length > 0);
  });

  // 12. ACC/AHA Stages
  it('ACC/AHA HF stages return definitions and guidelines', () => {
    const stageC = getAccAhaStageDetails('C');
    assert.ok(stageC.stageName.includes('Estadio C'));
  });

  // 13. MAGGIC
  it('MAGGIC calculates mortality score', () => {
    const res = calculateMaggic({
      age: 65,
      ejectionFraction: 35,
      systolicBP: 125,
      bmi: 24,
      creatinineMgDl: 1.1,
      nyhaClass: 2,
      maleSex: true,
      smoker: false,
      diabetic: false,
      copd: false,
      firstDiagnosedPast18Mo: false,
      onBetaBlocker: true,
      onAceOrArb: true,
    });
    assert.ok(res.score > 0);
  });

  // 14. H2FPEF
  it('H2FPEF calculates score accurately', () => {
    const res = calculateH2fpef({
      heavy: true, // 2
      hypertensive: true, // 1
      atrialFibrillation: true, // 3
      pulmonaryHypertension: false,
      elderly: true, // 1
      fillingPressures: false,
    });
    assert.equal(res.score, 7);
    assert.equal(res.riskLevel, 'Alto');
  });

  // 15. HFA-PEFF
  it('HFA-PEFF returns diagnostic categorization', () => {
    const res = calculateHfaPeff({
      functionalEchoMajor: true,
      functionalEchoMinor: false,
      morphologicalEchoMajor: true,
      morphologicalEchoMinor: false,
      biomarkerMajor: true,
      biomarkerMinor: false,
    });
    assert.equal(res.score, 6);
    assert.equal(res.result, 'IC-FEp Confirmada');
  });

  // 16. Duke Treadmill Score
  it('Duke Treadmill Score matches Mark DB formula', () => {
    // 9 min, 1 mm ST, angina = 1 -> 9 - (5*1) - (4*1) = 0 (Moderate)
    const res = calculateDukeTreadmillScore(9, 1, 1);
    assert.equal(res.score, 0);
    assert.equal(res.riskCategory, 'Riesgo Moderado');
  });

  // 17. Diamond-Forrester
  it('Diamond-Forrester returns pretest probability', () => {
    const res = calculateDiamondForrester(55, 'male', 'typical');
    assert.equal(res.pretestProbability, 92);
    assert.equal(res.probabilityCategory, 'Alta (> 85%)');
  });

  // 18. DASI
  it('DASI converts daily activities to METs', () => {
    const res = calculateDasi({
      personalCare: true,
      walkIndoors: true,
      walkBlock1or2: true,
      climbStairsOrHill: true,
      runShortDistance: false,
      lightHousework: true,
      moderateHousework: true,
      heavyHousework: false,
      yardwork: false,
      sexualRelations: true,
      moderateRecreation: false,
      strenuousSports: false,
    });
    assert.ok(res.dasiScore > 0);
    assert.ok(res.estimatedMets > 0);
  });

  // 19. Sgarbossa
  it('Sgarbossa identifies concordant ST elevation as positive', () => {
    const res = calculateSgarbossa({
      concordantStElevationGte1mm: true, // 5
      concordantStDepressionV1V3Gte1mm: false,
      excessiveDiscordantStElevationGte5mm: false,
    });
    assert.equal(res.score, 5);
    assert.equal(res.positiveForOmi, true);
  });

  // 20. Smith-Sgarbossa
  it('Smith modified criteria checks ST/S ratio >= 0.25', () => {
    const res = calculateSmithSgarbossa({
      concordantStElevationGte1mm: false,
      concordantStDepressionV1V3Gte1mm: false,
      stElevationMmDiscordant: 3,
      sWaveDepthMm: 10, // 3/10 = 0.30 >= 0.25
    });
    assert.equal(res.stSRatio, 0.3);
    assert.equal(res.positiveModifiedCriteria, true);
  });

  // 21. PESI
  it('PESI calculates pulmonary embolism severity', () => {
    const res = calculatePesi({
      ageYears: 60,
      maleSex: true, // +10
      cancer: false,
      heartFailure: false,
      chronicLungDisease: false,
      heartRateGte110: true, // +20
      sbpLt100: false,
      respiratoryRateGte30: false,
      temperatureLt36: false,
      alteredMentalStatus: false,
      o2SaturationLt90: false,
    });
    assert.equal(res.score, 90);
    assert.equal(res.classLevel, 'Clase III');
    assert.equal(res.riskCategory, 'Moderado');
  });

  // 22. sPESI
  it('sPESI distinguishes low vs high risk', () => {
    const low = calculateSpesi({
      ageGt80: false,
      cancer: false,
      chronicCardiopulmonaryDisease: false,
      heartRateGte110: false,
      sbpLt100: false,
      o2SatLt90: false,
    });
    assert.equal(low.score, 0);
    assert.equal(low.riskCategory, 'Bajo Riesgo');

    const high = calculateSpesi({
      ageGt80: true,
      cancer: false,
      chronicCardiopulmonaryDisease: false,
      heartRateGte110: false,
      sbpLt100: false,
      o2SatLt90: false,
    });
    assert.equal(high.score, 1);
    assert.equal(high.riskCategory, 'Alto Riesgo');
  });

  // 23. Geneva Revised
  it('Revised Geneva score classifies PE probability', () => {
    const res = calculateGenevaScore({
      ageGt65: true, // 1
      previousDvtOrPe: true, // 3
      surgeryOrFracturePastMonth: false,
      activeMalignancy: false,
      unilateralLowerLimbPain: false,
      hemoptysis: false,
      heartRate: 80, // 3
      painOnLowerLimbDeepVenousPalpation: false,
    });
    assert.equal(res.score, 7);
    assert.equal(res.riskLevel, 'Moderado');
  });

  // 24. PERC
  it('PERC correctly rules out PE when 0 criteria present', () => {
    const res = evaluatePercRule({
      ageGte50: false,
      heartRateGte100: false,
      pulseOximetryLt95: false,
      unilateralLegSwelling: false,
      hemoptysis: false,
      recentTraumaOrSurgeryPast4Weeks: false,
      priorDvtOrPe: false,
      hormoneUse: false,
    });
    assert.equal(res.criteriaCount, 0);
    assert.equal(res.canRuleOutPeWithoutTesting, true);
  });

  // 25. DAPT Score
  it('DAPT score calculates favorable prolonged duration', () => {
    const res = calculateDaptScore({
      ageYears: 60, // 0
      cigaretteSmoker: true, // +1
      diabetesMellitus: true, // +1
      miAtPresentation: true, // +1
      priorPciOrPriorMi: false,
      stentDiameterLt3mm: false,
      paclitaxelElutingStent: false,
      chfOrLvefLt30: false,
      saphenousVeinGraftPci: false,
    });
    assert.equal(res.score, 3);
    assert.equal(res.recommendation, 'DAPT Prolongada Favorable (≥ 2)');
  });
});
