import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePreciseDapt,
  evaluateArcHbr,
  calculateCrusadeScore,
  calculateAtriaStrokeScore,
  calculateAtriaBleedingScore,
  calculateOrbitScore,
  calculateMehranScore,
  evaluateDukeCriteria,
  evaluateJonesCriteria,
  calculateEuroScore2,
  calculateBogossianQtc,
  calculateSvri,
  calculateFickCardiacOutput,
  calculateGorlinAorticArea,
  calculateContinuityAorticArea,
  classifyForrester,
  calculatePaps,
  calculateHcmRiskScd,
  calculateCha2ds2Va,
  evaluateLvhEcg,
  calculateTeiIndex,
  calculateFractionalShortening,
  calculateTeichholzLvef,
  calculateCardiacKCorrection,
  evaluateBrugadaAlgorithm
} from '../src/calculators/cardiologyBatch2.ts';

describe('Batch 2 Cardiology Tools Suite (Tools 398 - 422)', () => {
  // Tool 398: PRECISE-DAPT
  it('PRECISE-DAPT calculates score and high risk cutoff correctly', () => {
    const lowRisk = calculatePreciseDapt({
      age: 50,
      crcl: 90,
      hemoglobin: 14.5,
      wbc: 7.0,
      priorBleeding: false
    });
    assert.strictEqual(lowRisk.riskLevel, 'Riesgo No Elevado de Sangrado');
    assert.ok((lowRisk.score as number) < 25);

    const highRisk = calculatePreciseDapt({
      age: 78,
      crcl: 35,
      hemoglobin: 10.2,
      wbc: 11.5,
      priorBleeding: true
    });
    assert.strictEqual(highRisk.riskLevel, 'Alto Riesgo de Sangrado (HBR)');
    assert.ok((highRisk.score as number) >= 25);
  });

  // Tool 399: ARC-HBR
  it('ARC-HBR evaluates major and minor bleeding criteria accurately', () => {
    const high1 = evaluateArcHbr({ majorCriteriaCount: 1, minorCriteriaCount: 0 });
    assert.ok(high1.riskLevel.includes('Alto Riesgo'));

    const high2 = evaluateArcHbr({ majorCriteriaCount: 0, minorCriteriaCount: 2 });
    assert.ok(high2.riskLevel.includes('Alto Riesgo'));

    const low = evaluateArcHbr({ majorCriteriaCount: 0, minorCriteriaCount: 1 });
    assert.strictEqual(low.riskLevel, 'Bajo Riesgo de Sangrado');
  });

  // Tool 400: CRUSADE Bleeding
  it('CRUSADE score calculates bleeding risk tiers', () => {
    const low = calculateCrusadeScore({
      hematocrit: 42,
      crcl: 100,
      heartRate: 65,
      sex: 'male',
      signsOfHeartFailure: false,
      priorVascularDisease: false,
      diabetes: false,
      systolicBp: 130
    });
    assert.ok((low.score as number) <= 20);
    assert.strictEqual(low.riskLevel, 'Muy Bajo');

    const high = calculateCrusadeScore({
      hematocrit: 30,
      crcl: 25,
      heartRate: 115,
      sex: 'female',
      signsOfHeartFailure: true,
      priorVascularDisease: true,
      diabetes: true,
      systolicBp: 95
    });
    assert.ok((high.score as number) >= 51);
    assert.strictEqual(high.riskLevel, 'Muy Alto');
  });

  // Tool 401: ATRIA Stroke
  it('ATRIA Stroke evaluates thromboembolic risk in AF', () => {
    const resLow = calculateAtriaStrokeScore({
      priorStroke: false,
      age: 60,
      female: false,
      diabetes: false,
      chf: false,
      hypertension: true,
      proteinuria: false,
      severeRenalDisease: false
    });
    assert.strictEqual(resLow.score, 1);
    assert.ok(resLow.riskLevel.includes('Bajo'));

    const resHigh = calculateAtriaStrokeScore({
      priorStroke: true,
      age: 76,
      female: true,
      diabetes: true,
      chf: false,
      hypertension: true,
      proteinuria: false,
      severeRenalDisease: false
    });
    assert.ok((resHigh.score as number) >= 10);
    assert.ok(resHigh.riskLevel.includes('Alto'));
  });

  // Tool 402: ATRIA Bleeding
  it('ATRIA Bleeding calculates hemorrhagic risk points', () => {
    const res = calculateAtriaBleedingScore({
      anemia: true,
      severeRenalDisease: true,
      age75OrMore: false,
      priorHemorrhage: false,
      hypertension: true
    });
    assert.strictEqual(res.score, 7);
    assert.ok(res.riskLevel.includes('Alto'));
  });

  // Tool 403: ORBIT Score
  it('ORBIT Bleeding identifies high and low risk bleeding', () => {
    const low = calculateOrbitScore({
      age74OrMore: false,
      anemiaOrLowHct: false,
      bleedingHistory: false,
      insufficientRenalFunction: false,
      treatmentWithAntiplatelet: false
    });
    assert.strictEqual(low.score, 0);
    assert.strictEqual(low.riskLevel, 'Bajo');

    const high = calculateOrbitScore({
      age74OrMore: true,
      anemiaOrLowHct: true,
      bleedingHistory: true,
      insufficientRenalFunction: false,
      treatmentWithAntiplatelet: false
    });
    assert.strictEqual(high.score, 5);
    assert.strictEqual(high.riskLevel, 'Alto');
  });

  // Tool 404: Mehran Score
  it('Mehran score assesses contrast nephropathy risk correctly', () => {
    const res = calculateMehranScore({
      hypotension: true,
      iabp: false,
      chf: true,
      ageOver75: true,
      anemia: false,
      diabetes: true,
      contrastVolumeMl: 250,
      serumCreatinine: 1.8
    });
    // 5 + 5 + 4 + 3 + 2 (contrast) + 4 (creat) = 23
    assert.strictEqual(res.score, 23);
    assert.ok(res.riskLevel.includes('Muy Alto'));
  });

  // Tool 405: Modified Duke Criteria
  it('Modified Duke criteria classifies definite and possible IE', () => {
    const def = evaluateDukeCriteria({ majorCriteriaCount: 2, minorCriteriaCount: 0 });
    assert.strictEqual(def.riskLevel, 'Definitiva');

    const poss = evaluateDukeCriteria({ majorCriteriaCount: 1, minorCriteriaCount: 1 });
    assert.strictEqual(poss.riskLevel, 'Posible');

    const rej = evaluateDukeCriteria({ majorCriteriaCount: 0, minorCriteriaCount: 1 });
    assert.strictEqual(rej.riskLevel, 'Criterios No Cumplidos');
  });

  // Tool 406: Jones Criteria
  it('Jones criteria confirms acute rheumatic fever only with antecedent GAS evidence', () => {
    const confirmed = evaluateJonesCriteria({
      gasEvidence: true,
      majorCriteria: 2,
      minorCriteria: 1
    });
    assert.ok(confirmed.riskLevel.includes('Cumplido'));

    const noGas = evaluateJonesCriteria({
      gasEvidence: false,
      majorCriteria: 2,
      minorCriteria: 2
    });
    assert.ok(noGas.riskLevel.includes('Insuficientes'));
  });

  // Tool 407: EuroSCORE II
  it('EuroSCORE II computes surgical mortality percentage', () => {
    const res = calculateEuroScore2({
      age: 65,
      female: false,
      renalDysfunction: 'normal',
      extracardiacArteriopathy: false,
      poorMobility: false,
      previousCardiacSurgery: false,
      chronicLungDisease: false,
      activeEndocarditis: false,
      criticalPreoperativeState: false,
      nyhaClass: 2,
      ccsClass4Angina: false,
      lvef: 'good',
      recentMI: false,
      pulmonaryHypertension: 'none',
      urgency: 'elective',
      weightOfIntervention: 'isolated_cabg',
      thoracicAortaSurgery: false
    });
    assert.ok(typeof res.score === 'string');
    assert.ok(parseFloat(res.score as string) > 0);
  });

  // Tool 408: Bogossian Formula QTc
  it('Bogossian formula corrects QTc for left bundle branch block', () => {
    const res = calculateBogossianQtc({
      measuredQtMs: 520,
      qrsDurationMs: 160,
      heartRateBpm: 60,
      sex: 'male'
    });
    // modified QT = 520 - 80 = 440 ms; Bazett at 60 bpm is 440 / sqrt(1) = 440 ms
    assert.strictEqual(res.score, '440 ms');
    assert.strictEqual(res.riskLevel, 'Normal corregido para BRI');
  });

  // Tool 409: SVRI
  it('SVRI calculates systemic vascular resistance index accurately', () => {
    const normal = calculateSvri({ map: 90, cvp: 5, cardiacIndex: 3.0 });
    // (85 * 80) / 3 = 2267 dyn*s*cm^-5*m^2
    assert.strictEqual(normal.score, '2267 dyn·s·cm⁻⁵·m²');
    assert.ok(normal.riskLevel.includes('Normal'));

    const vasodilated = calculateSvri({ map: 65, cvp: 5, cardiacIndex: 3.5 });
    assert.ok(vasodilated.riskLevel.includes('Disminuido'));
  });

  // Tool 410: Fick Cardiac Output
  it('Fick principle calculates cardiac output and index', () => {
    const res = calculateFickCardiacOutput({
      vo2MlMin: 250,
      bsaM2: 1.8,
      hbGdl: 14.0,
      sao2Percent: 98,
      svo2Percent: 72
    });
    assert.ok(res.details?.cardiacOutput > 4.0);
    assert.ok(res.details?.cardiacIndex > 2.2);
  });

  // Tool 411: Gorlin Aortic Area
  it('Gorlin equation determines aortic valve area', () => {
    const severe = calculateGorlinAorticArea({
      cardiacOutputLMin: 4.5,
      heartRateBpm: 75,
      systolicEjectionPeriodSec: 0.30,
      meanGradientMmHg: 45
    });
    assert.ok(parseFloat(severe.score as string) < 1.0);
    assert.ok(severe.riskLevel.includes('Severa'));
  });

  // Tool 412: Continuity Equation for Aortic Valve Area
  it('Continuity equation calculates echo aortic valve area and DVI', () => {
    const res = calculateContinuityAorticArea({
      lvotDiameterCm: 2.0, // Area = 3.14 cm2
      vtiLvotCm: 20,
      vtiAortaCm: 75
    });
    // AVA = (3.14 * 20) / 75 = 0.84 cm2
    assert.ok(parseFloat(res.score as string) < 1.0);
    assert.ok(res.riskLevel.includes('Severa'));
  });

  // Tool 413: Forrester Hemodynamic Classification
  it('Forrester classification identifies subsets accurately', () => {
    const s1 = classifyForrester({ cardiacIndex: 2.5, pcwp: 14 });
    assert.ok(s1.score.toString().includes('Subgrupo I'));

    const s4 = classifyForrester({ cardiacIndex: 1.8, pcwp: 22 });
    assert.ok(s4.score.toString().includes('Subgrupo IV'));
  });

  // Tool 414: PAPS by Bernoulli
  it('PAPS echocardiography equation computes pulmonary pressure', () => {
    const res = calculatePaps({
      trPeakVelocityMS: 3.2,
      estimatedRapMmHg: 8
    });
    // 4 * (3.2)^2 + 8 = 40.96 + 8 = 49 mmHg
    assert.strictEqual(res.score, '49 mmHg');
    assert.ok(res.riskLevel.includes('Moderada'));
  });

  // Tool 415: HCM Risk-SCD
  it('HCM Risk-SCD ESC calculator calculates 5-year sudden death risk', () => {
    const res = calculateHcmRiskScd({
      ageYears: 45,
      maxWallThicknessMm: 22,
      laDiameterMm: 44,
      maxLvotGradientMmHg: 25,
      familyHistoryScd: true,
      nsvt: true,
      unexplainedSyncope: false
    });
    assert.ok(typeof res.score === 'string');
    assert.ok(parseFloat(res.score as string) > 0);
  });

  // Tool 416: CHA2DS2-VA (ESC 2024 without sex factor)
  it('CHA2DS2-VA scores accurately according to ESC 2024 guideline', () => {
    const zero = calculateCha2ds2Va({
      chf: false,
      hypertension: false,
      age75OrMore: false,
      diabetes: false,
      strokeOrTia: false,
      vascularDisease: false,
      age65To74: false
    });
    assert.strictEqual(zero.score, 0);

    const high = calculateCha2ds2Va({
      chf: true,
      hypertension: true,
      age75OrMore: true,
      diabetes: false,
      strokeOrTia: true,
      vascularDisease: true,
      age65To74: false
    });
    // 1 + 1 + 2 + 2 + 1 = 7
    assert.strictEqual(high.score, 7);
    assert.ok(high.riskLevel.includes('Alto'));
  });

  // Tool 417: ECG LVH Voltage Criteria
  it('ECG LVH evaluates Sokolow-Lyon and Cornell criteria', () => {
    const positive = evaluateLvhEcg({
      sV1Mm: 20,
      rV5OrV6Mm: 22,
      rAvlMm: 14,
      sV3Mm: 18,
      rIMm: 12,
      sIIIMm: 10,
      sex: 'male'
    });
    assert.ok(positive.riskLevel.includes('Detectada'));

    const negative = evaluateLvhEcg({
      sV1Mm: 10,
      rV5OrV6Mm: 12,
      rAvlMm: 6,
      sV3Mm: 8,
      rIMm: 8,
      sIIIMm: 6,
      sex: 'male'
    });
    assert.ok(negative.riskLevel.includes('Sin Criterios'));
  });

  // Tool 418: Tei Index
  it('Tei index assesses global myocardial performance', () => {
    const normal = calculateTeiIndex({
      ivctMs: 35,
      ivrtMs: 45,
      etMs: 250,
      ventricle: 'left'
    });
    // (35 + 45) / 250 = 0.32
    assert.strictEqual(normal.score, 0.32);
    assert.strictEqual(normal.riskLevel, 'Rendimiento Miocárdico Normal');
  });

  // Tool 419: Fractional Shortening
  it('Fractional shortening calculates percentage and detects systolic impairment', () => {
    const res = calculateFractionalShortening({
      lveddMm: 50,
      lvesdMm: 35
    });
    // (50 - 35) / 50 = 30%
    assert.strictEqual(res.score, '30%');
    assert.ok(res.riskLevel.includes('Normal'));
  });

  // Tool 420: Teichholz LVEF
  it('Teichholz formula calculates LVEF and stroke volume', () => {
    const res = calculateTeichholzLvef({
      lveddCm: 5.0,
      lvesdCm: 3.5
    });
    assert.ok(res.details?.lvef > 50);
    assert.ok(res.riskLevel.includes('Normal'));
  });

  // Tool 421: Cardiac K+ Deficit
  it('Cardiac K+ correction calculates replacement needs in ventricular arrhythmia', () => {
    const res = calculateCardiacKCorrection({
      currentK: 3.3,
      targetK: 4.5,
      weightKg: 70
    });
    // Delta = 1.2 -> (1.2 / 0.3) * 100 = 400 mEq
    assert.strictEqual(res.score, '400 mEq');
  });

  // Tool 422: Brugada Algorithm for Wide QRS
  it('Brugada algorithm correctly identifies VT vs SVT with aberrancy', () => {
    const vtStep1 = evaluateBrugadaAlgorithm({
      step1AbsenceOfRS: true,
      step2RsIntervalOver100Ms: false,
      step3AvDissociation: false,
      step4MorphologyCriteria: false
    });
    assert.ok(vtStep1.score.toString().includes('TAQUICARDIA VENTRICULAR'));

    const svt = evaluateBrugadaAlgorithm({
      step1AbsenceOfRS: false,
      step2RsIntervalOver100Ms: false,
      step3AvDissociation: false,
      step4MorphologyCriteria: false
    });
    assert.ok(svt.score.toString().includes('TSV con aberrancia'));
  });
});
