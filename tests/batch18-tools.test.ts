import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMrs,
  calculateIomWeightGain,
  calculateEddWahlParikh,
  calculateAntiDDose,
  calculateKleihauerBetke,
  evaluateUterineArteryPi,
  calculateMalinas,
  evaluateSpiegelbergCriteria,
  calculateHcgKinetics,
  evaluateMtxEligibility,
  getFigo2018CervicalStage,
  classifyPalmCoein,
  evaluateIotaSimpleRules,
  calculateRmi1,
  calculateRoma,
  calculateFolicAcidDose,
  calculateFerrimanGallwey,
  getAsaClassification,
  calculatePossumAndPPossum,
  calculateAriscat,
  calculateGuptaMica,
  calculateSurgicalApgar,
  getModifiedMallampati,
  getCormackLehane
} from '../src/calculators/batch18Tools.ts';

describe('Batch 18 Clinical Calculation Engines (Tools 798 - 822)', () => {
  it('Tool 798: calculateMrs computes Menopause Rating Scale', () => {
    const res = calculateMrs({
      hotFlashes: 2,
      heartDiscomfort: 1,
      sleepProblems: 2,
      depressiveMood: 1,
      irritability: 2,
      anxiety: 1,
      physicalMentalExhaustion: 2,
      sexualProblems: 1,
      bladderProblems: 0,
      vaginalDryness: 2,
      jointMuscleDiscomfort: 1
    });
    assert.strictEqual(res.totalScore, 15);
    assert.strictEqual(res.severity, 'Síntomas moderados (9-16)');
  });

  it('Tool 799: calculateIomWeightGain gives target gestational weight gain', () => {
    const normal = calculateIomWeightGain(22.0);
    assert.strictEqual(normal.category, 'Normopeso (18.5 - 24.9 kg/m²)');
    assert.strictEqual(normal.recommendedGainKg, '11.5 - 16.0 kg (25 - 35 lb)');
  });

  it('Tool 800: calculateEddWahlParikh calculates due dates', () => {
    const lmp = new Date('2026-01-01');
    const res = calculateEddWahlParikh(lmp, 30);
    assert.ok(res.parikhDueDate.length > 5);
  });

  it('Tool 801: calculateAntiDDose determines anti-D vials', () => {
    const res = calculateAntiDDose(45);
    assert.strictEqual(res.recommended300mcgVials, 3);
  });

  it('Tool 802: calculateKleihauerBetke computes feto-maternal hemorrhage', () => {
    const res = calculateKleihauerBetke(1.0, 60);
    assert.strictEqual(res.fmhVolumeMl, 51);
    assert.strictEqual(res.antiDVials300mcgNeeded, 3);
  });

  it('Tool 803: evaluateUterineArteryPi evaluates Doppler screening', () => {
    const res = evaluateUterineArteryPi(2.6, 12);
    assert.strictEqual(res.isElevated, true);
  });

  it('Tool 804: calculateMalinas evaluates out-of-hospital delivery imminence', () => {
    const imminent = calculateMalinas({
      parity: 2,
      intervalBetweenContractionsMin: 2,
      durationOfContractionsSec: 2,
      membranesRuptured: 1,
      bearingDownUrge: 2
    });
    assert.strictEqual(imminent.score, 9);
    assert.ok(imminent.urgency.includes('inminente'));
  });

  it('Tool 805: evaluateSpiegelbergCriteria assesses ovarian ectopic pregnancy', () => {
    const met = evaluateSpiegelbergCriteria({
      ipsilateralTubeIntactAndSeparate: true,
      sacAttachedToUterusViaOvarianLigament: true,
      definiteOvarianTissueInSacWall: true
    });
    assert.strictEqual(met.allCriteriaMet, true);
  });

  it('Tool 806: calculateHcgKinetics detects doubling vs ectopic kinetics', () => {
    const rise = calculateHcgKinetics(1000, 1600);
    assert.ok(rise.classification.includes('Viable Probable'));
    const drop = calculateHcgKinetics(1000, 600);
    assert.ok(drop.classification.includes('Fallido'));
  });

  it('Tool 807: evaluateMtxEligibility assesses methotrexate criteria', () => {
    const eligible = evaluateMtxEligibility({
      hemodynamicallyStable: true,
      baselineBetaHcgMiuMl: 2500,
      ectopicMassSizeCm: 2.8,
      fetalCardiacActivityDetected: false,
      freeFluidBeyondPouchOfDouglas: false,
      normalLiverRenalPlatelets: true,
      patientAbleToFollowUp: true
    });
    assert.strictEqual(eligible.isEligible, true);
  });

  it('Tool 808: getFigo2018CervicalStage returns stage and approach', () => {
    const stage = getFigo2018CervicalStage('IB2');
    assert.strictEqual(stage.stage, 'Estadio IB2');
  });

  it('Tool 809: classifyPalmCoein categorizes abnormal uterine bleeding', () => {
    const res = classifyPalmCoein({
      polyp: true,
      adenomyosis: false,
      leiomyoma: true,
      malignancyOrHyperplasia: false,
      coagulopathy: false,
      ovulatoryDysfunction: false,
      endometrial: false,
      iatrogenic: false,
      notOtherwiseClassified: false
    });
    assert.strictEqual(res.structuralEtiologies.length, 2);
  });

  it('Tool 810: evaluateIotaSimpleRules classifies ovarian masses', () => {
    const benign = evaluateIotaSimpleRules({
      unilocular: true,
      solidDiameterUnder7mm: false,
      acousticShadows: true,
      smoothMultilocularUnder100mm: false,
      noBloodFlowScore1: false,
      irregularSolidTumor: false,
      ascites: false,
      atLeast4PapillaryProjections: false,
      irregularMultilocularSolidOver100mm: false,
      veryStrongBloodFlowScore4: false
    });
    assert.ok(benign.result.includes('Benigno'));
  });

  it('Tool 811: calculateRmi1 computes risk of malignancy index', () => {
    const res = calculateRmi1(150, 3, 'post');
    assert.strictEqual(res.rmiScore, 1350);
    assert.strictEqual(res.isHighRisk, true);
  });

  it('Tool 812: calculateRoma calculates predictive index', () => {
    const res = calculateRoma(85, 120, 'post');
    assert.strictEqual(res.isHighRisk, true);
  });

  it('Tool 813: calculateFolicAcidDose stratifies high risk', () => {
    const high = calculateFolicAcidDose('high');
    assert.ok(high.doseMgDaily.includes('4 a 5 mg'));
  });

  it('Tool 814: calculateFerrimanGallwey evaluates hirsutism', () => {
    const res = calculateFerrimanGallwey([2, 2, 2, 2, 2, 1, 1, 1, 1]);
    assert.strictEqual(res.totalScore, 14);
    assert.ok(res.category.includes('leve'));
  });

  it('Tool 815: getAsaClassification formats status grade', () => {
    const asa = getAsaClassification(3, true);
    assert.strictEqual(asa.grade, 'ASA IIIE');
  });

  it('Tool 816 & 817: calculatePossumAndPPossum calculates morbidity and mortality', () => {
    const res = calculatePossumAndPPossum({ physiologicalScore: 24, operativeScore: 16 });
    assert.ok(res.possumPredictedMorbidityPercent > 0);
    assert.ok(res.pPossumPredictedMortalityPercent > 0);
  });

  it('Tool 818: calculateAriscat stratifies pulmonary risk', () => {
    const res = calculateAriscat({
      ageGroup: '51to80',
      preopSpo2: 'over95',
      respiratoryInfectionPastMonth: false,
      preopAnemiaHbUnder10: true,
      surgicalIncision: 'upperAbdominal',
      durationOfSurgeryHours: '2to3',
      emergencyProcedure: false
    });
    assert.strictEqual(res.score, 45);
    assert.ok(res.riskCategory.includes('Alto riesgo'));
  });

  it('Tool 819: calculateGuptaMica calculates cardiac risk', () => {
    const res = calculateGuptaMica({
      ageYears: 65,
      asaClass: 3,
      functionalStatus: 'partiallyDependent',
      serumCreatinineOver1_5: true,
      highRiskSurgeryType: true
    });
    assert.ok(res.predictedRiskPercent > 1.0);
  });

  it('Tool 820: calculateSurgicalApgar computes SAS', () => {
    const res = calculateSurgicalApgar(150, 65, 70);
    assert.strictEqual(res.score, 7);
  });

  it('Tool 821: getModifiedMallampati returns class info', () => {
    const res = getModifiedMallampati(3);
    assert.strictEqual(res.title, 'Clase III');
  });

  it('Tool 822: getCormackLehane returns laryngoscopy grade', () => {
    const res = getCormackLehane(2);
    assert.strictEqual(res.grade, 'Grado II');
  });
});
