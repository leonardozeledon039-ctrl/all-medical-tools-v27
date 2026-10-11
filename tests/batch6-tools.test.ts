import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEro2,
  calculateQsQt,
  calculateRrAdjustment,
  calculateMechanicalPower,
  calculateStopBang,
  calculateAlveolarPermeability,
  calculateTimeConstant,
  calculateAutoPeep,
  calculateDlcoCorrection,
  calculateTranspulmonaryPressure,
  calculateP01,
  calculateMahlerBdi,
  calculateApacheII,
  calculateApacheIV,
  calculateSapsII,
  calculateSaps3,
  calculateIss,
  calculateRts,
  calculateTriss,
  calculateGapScore,
  calculateBigScore,
  calculateSipa,
  evaluateNexusCSpine,
  evaluateCanadianCSpine,
  evaluateCanadianCtHead
} from '../src/calculators/batch6Tools.ts';

describe('Batch 6 Calculation Engines Suite (Tools 498-522)', () => {
  it('tool-amt-498: calculateEro2 normal and elevated tissue extraction', () => {
    // Normal case: Hb 13, SaO2 98%, SvO2 75%
    const resNorm = calculateEro2({ hb: 13, sao2: 98, pao2: 95, svo2: 75, pvo2: 40 });
    assert.strictEqual(typeof resNorm.score, 'number');
    assert.ok(Number(resNorm.score) > 20 && Number(resNorm.score) < 30);

    // High extraction: SvO2 55%
    const resHigh = calculateEro2({ hb: 12, sao2: 95, pao2: 80, svo2: 55, pvo2: 32 });
    assert.ok(Number(resHigh.score) > 35);
    assert.ok(resHigh.category.includes('Aumentada'));
  });

  it('tool-amt-499: calculateQsQt physiologic shunt', () => {
    const res = calculateQsQt({ hb: 14, fio2: 0.5, pao2: 120, paco2: 40, svo2: 70, pvo2: 38 });
    assert.strictEqual(typeof res.score, 'number');
    assert.ok(Number(res.score) >= 0);
  });

  it('tool-amt-500: calculateRrAdjustment for target PaCO2', () => {
    // Current RR 16, current PaCO2 50, target PaCO2 40 -> Target RR should be 16 * 50 / 40 = 20
    const res = calculateRrAdjustment({ currentRr: 16, currentPaco2: 50, targetPaco2: 40, currentVt: 450 });
    assert.strictEqual(res.score, 20);
  });

  it('tool-amt-501: calculateMechanicalPower Gattinoni equation', () => {
    // RR 20, Vt 450 mL (0.45 L), Ppeak 28, Pplat 24, PEEP 10
    // MP = 0.098 * 20 * 0.45 * [28 - 0.5*(24 - 10)] = 0.882 * [28 - 7] = 0.882 * 21 = 18.522
    const res = calculateMechanicalPower({ rr: 20, vt: 450, pPeak: 28, pPlat: 24, peep: 10 });
    assert.strictEqual(res.score, 18.5);
    assert.ok(res.category.includes('Riesgo Elevado'));
  });

  it('tool-amt-502: calculateStopBang OSA screening', () => {
    const resLow = calculateStopBang({
      snoring: true, tired: false, observed: false, pressure: false,
      bmiOver35: false, ageOver50: false, neckLarge: false, male: true
    });
    assert.strictEqual(resLow.score, 2);
    assert.ok(resLow.category.includes('Bajo Riesgo'));

    const resHigh = calculateStopBang({
      snoring: true, tired: true, observed: true, pressure: true,
      bmiOver35: true, ageOver50: true, neckLarge: false, male: true
    });
    assert.strictEqual(resHigh.score, 7);
    assert.ok(resHigh.category.includes('Alto Riesgo'));
  });

  it('tool-amt-503: calculateAlveolarPermeability ratio', () => {
    // Cardiogenic: Edema protein 2.0, plasma 6.0 -> ratio 0.33 < 0.65
    const resCardio = calculateAlveolarPermeability({ edemaProtein: 2.0, plasmaProtein: 6.0 });
    assert.strictEqual(resCardio.score, 0.33);
    assert.ok(resCardio.category.includes('Cardiogénico'));

    // ARDS: Edema protein 5.2, plasma 6.5 -> ratio 0.80 >= 0.65
    const resArds = calculateAlveolarPermeability({ edemaProtein: 5.2, plasmaProtein: 6.5 });
    assert.strictEqual(resArds.score, 0.8);
    assert.ok(resArds.category.includes('Permeabilidad'));
  });

  it('tool-amt-504: calculateTimeConstant Tau and Te requirements', () => {
    // R = 15 cmH2O/L/s, C = 40 mL/cmH2O (0.040 L) -> Tau = 15 * 0.040 = 0.60 s
    const res = calculateTimeConstant({ resistance: 15, compliance: 40, setTe: 2.0 });
    assert.strictEqual(res.score, 0.6);
    assert.strictEqual(res.details?.['Tiempo para 3 Tau (95% vaciado)'], '1.80 s');
  });

  it('tool-amt-505: calculateAutoPeep intrinsic peep measurement', () => {
    const res = calculateAutoPeep({ totalPeep: 14, setPeep: 8, compliance: 45 });
    assert.strictEqual(res.score, 6.0);
    assert.ok(res.category.includes('Severa'));
  });

  it('tool-amt-506: calculateDlcoCorrection by hemoglobin', () => {
    // Male, DLCO meas 20, Hb 10 (anemia increases corrected DLCO)
    const res = calculateDlcoCorrection({ measuredDlco: 20, hb: 10, gender: 'male', predictedDlco: 30 });
    assert.ok(Number(res.score) > 20);
    assert.strictEqual(res.details?.['Género'], 'Masculino');
  });

  it('tool-amt-507: calculateTranspulmonaryPressure esophageal balloon', () => {
    const res = calculateTranspulmonaryPressure({ pPlat: 26, peep: 12, pesInsp: 10, pesExp: 8 });
    assert.strictEqual(res.score, 16); // PL_insp = 26 - 10 = 16
    assert.strictEqual(res.details?.['PL Espiratoria (PEEP - Pes_exp)'], '4.0 cmH2O (meta 0 a +5)');
  });

  it('tool-amt-508: calculateP01 respiratory drive', () => {
    const resNorm = calculateP01({ p01: 1.8 });
    assert.strictEqual(resNorm.score, 1.8);
    assert.ok(resNorm.category.includes('Normal'));

    const resHigh = calculateP01({ p01: 4.2 });
    assert.ok(resHigh.category.includes('P-SILI'));
  });

  it('tool-amt-509: calculateMahlerBdi dyspnea index', () => {
    const res = calculateMahlerBdi({ functionalImpairment: 2, magnitudeOfTask: 2, magnitudeOfEffort: 2 });
    assert.strictEqual(res.score, 6);
    assert.ok(res.category.includes('Moderada'));
  });

  it('tool-amt-510: calculateApacheII acute and chronic score', () => {
    const res = calculateApacheII({
      temperature: 38.8,
      map: 85,
      heartRate: 115,
      respiratoryRate: 28,
      fio2: 0.4,
      pao2: 65,
      arterialPh: 7.31,
      sodium: 138,
      potassium: 4.8,
      creatinine: 2.2,
      acuteRenalFailure: true,
      hematocrit: 33,
      wbc: 16,
      gcs: 14,
      age: 68,
      chronicHealth: 'none'
    });
    assert.ok(Number(res.score) > 15);
    assert.ok(res.mortalityRisk !== undefined);
  });

  it('tool-amt-511: calculateApacheIV ICU mortality', () => {
    const res = calculateApacheIV({
      apsScore: 65,
      age: 70,
      lengthOfStayPreIcuDays: 2,
      admissionSource: 'ed',
      admissionDiagnosisCategory: 'respiratory',
      emergencySurgery: false,
      chronicConditionsCount: 1
    });
    assert.strictEqual(res.score, 65);
    assert.ok(Number(parseFloat(res.mortalityRisk!)) > 0);
  });

  it('tool-amt-512: calculateSapsII score and mortality', () => {
    const res = calculateSapsII({
      age: 65,
      heartRate: 105,
      systolicBp: 110,
      temperature: 37.5,
      pao2Fio2OnVent: 180,
      urineOutput24h: 1200,
      bun: 32,
      wbc: 14,
      potassium: 4.2,
      sodium: 139,
      bicarbonate: 22,
      bilirubin: 1.1,
      gcs: 15,
      admissionType: 'medical',
      chronicDisease: 'none'
    });
    assert.ok(Number(res.score) > 20);
    assert.ok(res.mortalityRisk !== undefined);
  });

  it('tool-amt-513: calculateSaps3 hospital mortality prediction', () => {
    const res = calculateSaps3({
      box1PatientScore: 12,
      box2CircumstancesScore: 8,
      box3PhysiologyScore: 24
    });
    assert.strictEqual(res.score, 44);
    assert.ok(res.mortalityRisk !== undefined);
  });

  it('tool-amt-514: calculateIss polytrauma injury severity score', () => {
    // Head: 3, Chest: 4, Abdomen: 2 -> 4^2 + 3^2 + 2^2 = 16 + 9 + 4 = 29
    const res = calculateIss({
      headNeck: 3,
      face: 0,
      chest: 4,
      abdomen: 2,
      extremitiesPelvis: 1,
      external: 0
    });
    assert.strictEqual(res.score, 29);
    assert.ok(res.category.includes('Politrauma Grave'));

    // AIS 6 rule
    const resUnsurvivable = calculateIss({
      headNeck: 6, face: 0, chest: 0, abdomen: 0, extremitiesPelvis: 0, external: 0
    });
    assert.strictEqual(resUnsurvivable.score, 75);
  });

  it('tool-amt-515: calculateRts physiological and triage trauma score', () => {
    const res = calculateRts({ gcs: 15, sbp: 125, rr: 18 });
    assert.strictEqual(res.score, 7.8408);
    assert.strictEqual(res.details?.['RTS Triage (Suma)'], '12 de 12');
  });

  it('tool-amt-516: calculateTriss survival probability', () => {
    const res = calculateTriss({
      rtsPhysiological: 7.84,
      iss: 16,
      age: 45,
      injuryType: 'blunt'
    });
    assert.ok(Number(res.score) > 85);
  });

  it('tool-amt-517: calculateGapScore trauma mortality', () => {
    // GCS 15, Age 35 (<60 -> 3 pts), SBP 130 (>120 -> 5 pts) = 15 + 3 + 5 = 23
    const res = calculateGapScore({ gcs: 15, age: 35, systolicBp: 130 });
    assert.strictEqual(res.score, 23);
    assert.ok(res.category.includes('Bajo Riesgo'));
  });

  it('tool-amt-518: calculateBigScore pediatric trauma severity', () => {
    // Base deficit 4, INR 1.2, GCS 14 -> 4 + 2.5*1.2 + 1 = 4 + 3.0 + 1 = 8.0
    const res = calculateBigScore({ baseDeficit: 4, inr: 1.2, gcs: 14 });
    assert.strictEqual(res.score, 8.0);
    assert.ok(res.category.includes('Bajo Riesgo'));
  });

  it('tool-amt-519: calculateSipa pediatric shock index', () => {
    // Age 5 (threshold 1.22), HR 140, SBP 90 -> SIPA = 1.56 (elevated)
    const res = calculateSipa({ heartRate: 140, systolicBp: 90, ageYears: 5 });
    assert.strictEqual(res.score, 1.56);
    assert.ok(res.category.includes('Elevado'));
  });

  it('tool-amt-520: evaluateNexusCSpine clearance criteria', () => {
    const resNeg = evaluateNexusCSpine({
      posteriorMidlineTenderness: false,
      focalNeurologicDeficit: false,
      alteredAlertness: false,
      evidenceOfIntoxication: false,
      distractingInjury: false
    });
    assert.strictEqual(resNeg.score, 'Negativo (5/5 cumplidos)');
    assert.ok(resNeg.category.includes('Bajo Riesgo'));

    const resPos = evaluateNexusCSpine({
      posteriorMidlineTenderness: true,
      focalNeurologicDeficit: false,
      alteredAlertness: false,
      evidenceOfIntoxication: false,
      distractingInjury: false
    });
    assert.ok(resPos.score.toString().includes('Positivo'));
  });

  it('tool-amt-521: evaluateCanadianCSpine decision rule', () => {
    // High risk factor present
    const resHigh = evaluateCanadianCSpine({
      ageGte65: true,
      dangerousMechanism: false,
      paresthesiasInExtremities: false,
      simpleRearEndMva: false,
      sittingPositionInEd: false,
      ambulatoryAtAnyTime: false,
      delayedOnsetOfNeckPain: false,
      absenceOfMidlineTenderness: false,
      canRotateNeck45Deg: false
    });
    assert.strictEqual(resHigh.score, 'Alto Riesgo');

    // Safe clearance
    const resClear = evaluateCanadianCSpine({
      ageGte65: false,
      dangerousMechanism: false,
      paresthesiasInExtremities: false,
      simpleRearEndMva: true,
      sittingPositionInEd: true,
      ambulatoryAtAnyTime: true,
      delayedOnsetOfNeckPain: true,
      absenceOfMidlineTenderness: true,
      canRotateNeck45Deg: true
    });
    assert.strictEqual(resClear.score, 'Bajo Riesgo');
  });

  it('tool-amt-522: evaluateCanadianCtHead minor head injury rule', () => {
    const resHigh = evaluateCanadianCtHead({
      gcsLessThan15At2h: true,
      suspectedOpenOrDepressedSkullFracture: false,
      signsOfBasalSkullFracture: false,
      vomitingGte2Episodes: false,
      ageGte65: false,
      retrogradeAmnesiaGte30m: false,
      dangerousMechanism: false
    });
    assert.strictEqual(resHigh.score, 'Alto Riesgo');

    const resLow = evaluateCanadianCtHead({
      gcsLessThan15At2h: false,
      suspectedOpenOrDepressedSkullFracture: false,
      signsOfBasalSkullFracture: false,
      vomitingGte2Episodes: false,
      ageGte65: false,
      retrogradeAmnesiaGte30m: false,
      dangerousMechanism: false
    });
    assert.strictEqual(resLow.score, 'Bajo Riesgo');
  });
});
