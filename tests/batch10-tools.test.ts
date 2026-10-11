import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBalthazarCtsi,
  calculateMorteleMctsi,
  calculateHaps,
  calculateForrest,
  calculateRomeIvIbs,
  calculateBristolStool,
  calculateColonicTransit,
  calculateFecalOsmoticGap,
  calculateFecalCalprotectin,
  calculateEckardt,
  calculateChicagoClassification,
  calculateLosAngelesGerd,
  calculatePragueBarrett,
  calculateDeMeester,
  calculateTimedBarium,
  calculatePas,
  calculateRipasa,
  calculateKess,
  calculateEcfNutrition,
  calculateMeld3,
  calculatePeld,
  calculateAlbi,
  calculatePalbi,
  calculateApri,
  calculateNafldFibrosis
} from '../src/calculators/batch10Tools.ts';

describe('Batch 10 Medical Calculators Tests (Tools 598 - 622)', () => {
  // 598: Balthazar CTSI
  it('tool-amt-598: Balthazar CTSI sums grade and necrosis points', () => {
    const res = calculateBalthazarCtsi({
      balthazarGrade: 'E', // 4
      pancreaticNecrosisPercent: '>50' // 6 => 10
    });
    assert.equal(res.totalScore, 10);
    assert.ok(res.severity.includes('Grave'));
  });

  // 599: Mortele MCTSI
  it('tool-amt-599: Mortele MCTSI includes extrapancreatic points', () => {
    const res = calculateMorteleMctsi({
      pancreaticInflammation: 'peripancreatic', // 4
      pancreaticNecrosis: '>30', // 4
      extrapancreaticComplications: true // 2 => 10
    });
    assert.equal(res.totalScore, 10);
  });

  // 600: HAPS
  it('tool-amt-600: HAPS identifies harmless acute pancreatitis', () => {
    const harmless = calculateHaps({
      reboundTendernessOrPeritonealSigns: false,
      hematocritElevatedOver43MenOr39_6Women: false,
      serumCreatinineElevatedOver2MgDl: false
    });
    assert.equal(harmless.isHarmless, true);
  });

  // 601: Forrest
  it('tool-amt-601: Forrest identifies high risk peptic ulcers requiring endoscopy', () => {
    const ia = calculateForrest({ stage: 'Ia' });
    assert.equal(ia.endoscopyTreatmentRequired, true);

    const iii = calculateForrest({ stage: 'III' });
    assert.equal(iii.endoscopyTreatmentRequired, false);
  });

  // 602: Rome IV IBS
  it('tool-amt-602: Rome IV verifies IBS duration and defecation criteria', () => {
    const confirmed = calculateRomeIvIbs({
      abdominalPainAtLeast1DayPerWeekPast3Months: true,
      symptomOnsetAtLeast6MonthsAgo: true,
      painRelatedToDefecation: true,
      painAssociatedWithChangeInStoolFrequency: true,
      painAssociatedWithChangeInStoolForm: false
    });
    assert.equal(confirmed.diagnosisConfirmed, true);
  });

  // 603: Bristol Stool
  it('tool-amt-603: Bristol stool categorizes constipation and diarrhea', () => {
    const hard = calculateBristolStool({ type: 1 });
    assert.equal(hard.isConstipation, true);

    const water = calculateBristolStool({ type: 7 });
    assert.equal(water.isDiarrhea, true);
  });

  // 604: Colonic Transit
  it('tool-amt-604: Colonic transit detects retention above 20%', () => {
    const res = calculateColonicTransit({ markersRetainedAtDay5: 12 });
    assert.equal(res.isDelayed, true);
  });

  // 605: Fecal Osmotic Gap
  it('tool-amt-605: Fecal osmotic gap calculates osmotic vs secretory diarrhea', () => {
    // 290 - 2 * (30 + 20) = 290 - 100 = 190 mOsm/kg
    const osmotic = calculateFecalOsmoticGap({
      fecalSodiumMeqL: 30,
      fecalPotassiumMeqL: 20
    });
    assert.equal(osmotic.fecalOsmoticGap, 190);
    assert.ok(osmotic.etiology.includes('Osmótica'));
  });

  // 606: Fecal Calprotectin
  it('tool-amt-606: Fecal calprotectin categorizes mucosal inflammation', () => {
    const high = calculateFecalCalprotectin({ calprotectinUgG: 450 });
    assert.ok(high.ibdLikelihood.includes('Alta probabilidad'));
  });

  // 607: Eckardt Score
  it('tool-amt-607: Eckardt evaluates achalasia remission', () => {
    const res = calculateEckardt({
      dysphagia: 1,
      regurgitation: 1,
      retrosternalPain: 0,
      weightLossKg: 0
    });
    assert.equal(res.totalScore, 2);
    assert.equal(res.isClinicalRemission, true);
  });

  // 608: Chicago Classification
  it('tool-amt-608: Chicago Classification differentiates Achalasia types', () => {
    const achI = calculateChicagoClassification({
      integratedRelaxationPressureIrpMmHg: 24,
      peristalsisPattern: '100_failed'
    });
    assert.equal(achI.subtype, 'Acalasia Tipo I');
  });

  // 609: Los Angeles Classification
  it('tool-amt-609: Los Angeles GERD classifies esophagitis severity', () => {
    const c = calculateLosAngelesGerd({ grade: 'C' });
    assert.ok(c.severity.includes('Grave'));
  });

  // 610: Prague Barrett
  it('tool-amt-610: Prague criteria formats C and M', () => {
    const res = calculatePragueBarrett({
      circumferentialExtentCm: 2,
      maximumExtentCm: 4
    });
    assert.equal(res.pragueNotation, 'C2M4');
  });

  // 611: DeMeester Score
  it('tool-amt-611: DeMeester score flags pathological reflux > 14.72', () => {
    const res = calculateDeMeester({
      totalTimePhLess4Percent: 8,
      uprightTimePhLess4Percent: 9,
      supineTimePhLess4Percent: 6,
      totalRefluxEpisodes: 60,
      episodesLongerThan5Min: 4,
      longestEpisodeMinutes: 18
    });
    assert.equal(res.isPathologicalReflux, true);
  });

  // 612: Timed Barium Esophagogram
  it('tool-amt-612: Timed Barium assesses 5-min column height', () => {
    const res = calculateTimedBarium({
      bariumColumnHeight1MinCm: 12,
      bariumColumnHeight5MinCm: 7
    });
    assert.equal(res.isSignificantRetention, true);
  });

  // 613: PAS
  it('tool-amt-613: Pediatric Appendicitis Score computes 0-10 points', () => {
    const res = calculatePas({
      coughPercussionOrHoppingTenderness: true, // 2
      anorexia: true, // 1
      feverOver38C: true, // 1
      nauseaOrVomiting: true, // 1
      tendernessRightIliacFossa: true, // 2
      leukocytosisOver10k: true, // 1
      neutrophiliaOver75Percent: true, // 1
      migrationOfPain: true // 1 => 10
    });
    assert.equal(res.score, 10);
  });

  // 614: RIPASA
  it('tool-amt-614: RIPASA calculates high probability score', () => {
    const res = calculateRipasa({
      maleGender: true,
      ageYears: 25,
      rifPain: true,
      painMigrationToRif: true,
      anorexia: true,
      nauseaAndVomiting: true,
      rifTenderness: true,
      rifGuarding: true,
      reboundTenderness: true,
      rovsingSign: true,
      feverOver37C: true,
      raisedWbcCount: true,
      negativeUrinalysis: true,
      foreignNricOrAsianOrigin: false
    });
    assert.ok(res.score >= 12);
  });

  // 615: KESS
  it('tool-amt-615: KESS detects constipation >= 11 points', () => {
    const res = calculateKess({
      durationYears: 2,
      laxativeUse: 2,
      bowelFrequencyScore: 2,
      difficultEvacuationScore: 2,
      painfulEvacuationScore: 1,
      incompleteEvacuationScore: 2,
      abdominalPainScore: 1,
      bloatingScore: 1,
      enemasOrDigitalHelpScore: 0,
      stoolConsistencyScore: 2,
      unsuccessfulAttemptsScore: 1
    });
    assert.equal(res.totalScore, 16);
    assert.equal(res.isSevereConstipation, true);
  });

  // 616: ECF Nutrition
  it('tool-amt-616: ECF computes caloric and protein demands for fistula', () => {
    const res = calculateEcfNutrition({
      weightKg: 70,
      fistulaOutputMl24h: 800,
      isSepsisOrCriticalState: false
    });
    assert.equal(res.isHighOutput, true);
    assert.equal(res.recommendedDailyProteinG, 140); // 70 * 2.0
  });

  // 617: MELD 3.0
  it('tool-amt-617: MELD 3.0 computes updated score incorporating albumin and female sex', () => {
    const res = calculateMeld3({
      female: true,
      bilirubinMgDl: 2.5,
      inr: 1.8,
      creatinineMgDl: 1.9,
      sodiumMeqL: 132,
      albuminG_dL: 2.8
    });
    assert.ok(res.meldScore >= 20);
    assert.equal(res.femaleAdjustmentIncluded, true);
  });

  // 618: PELD
  it('tool-amt-618: PELD computes pediatric liver score', () => {
    const res = calculatePeld({
      bilirubinMgDl: 3.0,
      inr: 1.5,
      albuminG_dL: 2.5,
      ageLessThan1Year: true,
      growthFailure: true
    });
    assert.ok(res.peldScore > 0);
  });

  // 619: ALBI Grade
  it('tool-amt-619: ALBI Grade classifies liver function into grades 1-3', () => {
    const g1 = calculateAlbi({
      bilirubinUmolL: 15,
      albuminG_L: 42
    });
    assert.equal(g1.grade, 1);
  });

  // 620: PALBI Grade
  it('tool-amt-620: PALBI incorporates platelet count', () => {
    const res = calculatePalbi({
      bilirubinUmolL: 20,
      albuminG_L: 38,
      platelets10_9_L: 90
    });
    assert.ok([1, 2, 3].includes(res.grade));
  });

  // 621: APRI
  it('tool-amt-621: APRI calculates AST to platelet index', () => {
    // AST 80, ULN 40, Platelets 100 -> ((80/40) / 100) * 100 = 2.0
    const res = calculateApri({
      astU_L: 80,
      astUpperLimitNormal: 40,
      platelets10_9_L: 100
    });
    assert.equal(res.apriScore, 2.0);
    assert.ok(res.cirrhosisCutoffNote.includes('Cirrosis'));
  });

  // 622: NAFLD Fibrosis Score
  it('tool-amt-622: NFS computes non-invasive fibrosis score', () => {
    const low = calculateNafldFibrosis({
      ageYears: 35,
      bmi: 24,
      impairedFastingGlucoseOrDiabetes: false,
      astU_L: 25,
      altU_L: 35,
      platelets10_9_L: 280,
      albuminG_dL: 4.5
    });
    assert.ok(low.nfsScore < -1.455);
    assert.ok(low.fibrosisRisk.includes('Bajo Riesgo'));
  });
});
