import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBavenoVII,
  calculateMaddrey,
  calculateGahs,
  calculateAbic,
  calculateLille,
  calculateGasa,
  calculateSbp,
  getWestHavenCriteria,
  evaluateHrsAki,
  calculateAgeAdjustedFib4,
  calculateClifAclf,
  calculateClifAd,
  evaluateKingsCollege,
  calculateBclc,
  evaluateMilanCriteria,
  evaluateUcsfCriteria,
  calculatePhoenixScore,
  calculatePittBacteremia,
  calculateMascc,
  calculateCisne,
  calculateVancomycinAuc,
  evaluateHartfordNomogram,
  calculateDaptomycinDose,
  convertColistin,
  calculateLrinec
} from '../src/calculators/batch11Tools.ts';

describe('Batch 11 Clinical Calculation Engines (Tools 623 - 647)', () => {
  it('Tool 623: calculateBavenoVII should rule out varices if LSM < 20 and platelets > 150k', () => {
    const res = calculateBavenoVII({ lsmKPa: 12.5, platelets: 180000, etiology: 'viral' });
    assert.equal(res.canAvoidEndoscopy, true);
    assert.equal(res.csphExcluded, true);

    const highRes = calculateBavenoVII({ lsmKPa: 28, platelets: 90000, etiology: 'nash_alcohol' });
    assert.equal(highRes.canAvoidEndoscopy, false);
    assert.equal(highRes.csphPresent, true);
  });

  it('Tool 624: calculateMaddrey correctly computes MDF score', () => {
    // MDF = 4.6 * (PT_diff) + TotalBili
    const res = calculateMaddrey({ patientPT: 24, controlPT: 12, totalBilirubinMgDl: 15 });
    // 4.6 * 12 + 15 = 55.2 + 15 = 70.2
    assert.equal(res.mdf, 70.2);
    assert.equal(res.severe, true);

    const mild = calculateMaddrey({ patientPT: 14, controlPT: 12, totalBilirubinMgDl: 4 });
    // 4.6 * 2 + 4 = 13.2
    assert.equal(mild.mdf, 13.2);
    assert.equal(mild.severe, false);
  });

  it('Tool 625: calculateGahs calculates score accurately', () => {
    const high = calculateGahs({
      age: 55, // 2 pts
      wbcCount: 18, // 2 pts
      ureaMmolL: 8, // 2 pts
      ptRatioOrInr: 2.2, // 3 pts
      bilirubinMgDl: 12 // 3 pts
    });
    assert.equal(high.score, 12);
    assert.equal(high.highRisk, true);
  });

  it('Tool 626: calculateAbic calculates risk class', () => {
    const res = calculateAbic({
      age: 50,
      serumBilirubinMgDl: 10,
      inr: 1.5,
      serumCreatinineMgDl: 1.2
    });
    // 50*0.1 + 10*0.08 + 1.5*0.8 + 1.2*0.3 = 5 + 0.8 + 1.2 + 0.36 = 7.36
    assert.equal(res.score, 7.36);
    assert.equal(res.riskClass, 'intermediate');
  });

  it('Tool 627: calculateLille identifies steroid responders', () => {
    const resp = calculateLille({
      age: 45,
      albuminGPerL: 32,
      biliDay0MgDl: 20,
      biliDay7MgDl: 8, // significant drop
      renalInsufficiency: false,
      ptSecondsOrInr: 18
    });
    assert.equal(resp.responder, true);
  });

  it('Tool 628: calculateGasa detects portal hypertension with gradient >= 1.1', () => {
    const pht = calculateGasa({ serumAlbuminGDl: 3.5, asciticAlbuminGDl: 1.2 });
    assert.equal(pht.gradient, 2.3);
    assert.equal(pht.portalHypertension, true);

    const nonPht = calculateGasa({ serumAlbuminGDl: 3.5, asciticAlbuminGDl: 2.8 });
    assert.equal(nonPht.gradient, 0.7);
    assert.equal(nonPht.portalHypertension, false);
  });

  it('Tool 629: calculateSbp diagnoses spontaneous bacterial peritonitis', () => {
    const res = calculateSbp({
      asciticPmnCount: 450,
      culturePositive: true,
      totalProteinGDl: 0.8,
      glucoseMgDl: 80,
      ldhUPerL: 120
    });
    assert.equal(res.diagnosis, 'SBP');
    assert.equal(res.antibioticsIndicated, true);
  });

  it('Tool 630: getWestHavenCriteria classifies encephalopathy stage', () => {
    const grade2 = getWestHavenCriteria(2);
    assert.equal(grade2.grade, 2);
    assert.match(grade2.clinicalFeatures, /Asterixis/);
  });

  it('Tool 631: evaluateHrsAki diagnoses hepatorenal syndrome', () => {
    const hrs = evaluateHrsAki({
      hasCirrhosisAndAscites: true,
      baselineCreatinineMgDl: 0.9,
      currentCreatinineMgDl: 2.1,
      diureticsStoppedFor48h: true,
      albuminExpansionGiven: true,
      activeShock: false,
      recentNephrotoxicDrugs: false,
      microscopicHematuriaOrProteinuria: false
    });
    assert.equal(hrs.hasAki, true);
    assert.equal(hrs.meetsHrsCriteria, true);
  });

  it('Tool 632: calculateAgeAdjustedFib4 adjusts cutoffs for age >= 65', () => {
    const young = calculateAgeAdjustedFib4({ age: 40, ast: 60, alt: 50, platelets: 150 });
    assert.match(young.cutoffUsed, /<1.30/);

    const elderly = calculateAgeAdjustedFib4({ age: 70, ast: 60, alt: 50, platelets: 150 });
    assert.match(elderly.cutoffUsed, /<2.0/);
  });

  it('Tool 633: calculateClifAclf computes acute-on-chronic score', () => {
    const res = calculateClifAclf({ clifOfScore: 12, age: 60, wbc: 15 });
    assert.ok(res.score > 40);
  });

  it('Tool 634: calculateClifAd computes decompensated cirrhosis risk', () => {
    const res = calculateClifAd({ age: 55, serumSodiumMeqL: 135, wbc: 8, creatinineMgDl: 1.0, inr: 1.3 });
    assert.ok(res.score > 20);
  });

  it('Tool 635: evaluateKingsCollege tests acute liver failure transplant criteria', () => {
    const res = evaluateKingsCollege({
      etiology: 'acetaminophen',
      arterialPhUnder730: true,
      grade3Or4Encephalopathy: false,
      serumCreatinineOver34: false,
      inrOver65: false
    });
    assert.equal(res.meetsCriteria, true);
  });

  it('Tool 636: calculateBclc classifies HCC stage', () => {
    const early = calculateBclc({
      ecogPs: 0,
      childPughClass: 'A',
      noduleCount: 1,
      maxNoduleDiameterCm: 1.8,
      macrovascularInvasion: false,
      extrahepaticSpread: false,
      preservedLiverFunction: true
    });
    assert.equal(early.stage, '0 (Muy precoz)');
  });

  it('Tool 637: evaluateMilanCriteria checks single <= 5cm or 3 <= 3cm', () => {
    const fit = evaluateMilanCriteria({ numberOfTumors: 1, maxDiameterCm: 4.2, macrovascularInvasion: false, extrahepaticSpread: false });
    assert.equal(fit.withinMilan, true);

    const exceed = evaluateMilanCriteria({ numberOfTumors: 4, maxDiameterCm: 2.0, macrovascularInvasion: false, extrahepaticSpread: false });
    assert.equal(exceed.withinMilan, false);
  });

  it('Tool 638: evaluateUcsfCriteria checks expanded criteria', () => {
    const fit = evaluateUcsfCriteria({
      numberOfTumors: 1,
      maxDiameterCm: 6.0,
      totalTumorDiameterSumCm: 6.0,
      macrovascularInvasion: false,
      extrahepaticSpread: false
    });
    assert.equal(fit.withinUcsf, true);
  });

  it('Tool 639: calculatePhoenixScore detects pediatric sepsis and shock', () => {
    const shock = calculatePhoenixScore({
      respiratoryPoints: 2,
      cardiovascularPoints: 2,
      coagulationPoints: 0,
      neurologicPoints: 0,
      suspectedInfection: true
    });
    assert.equal(shock.sepsis, true);
    assert.equal(shock.septicShock, true);
  });

  it('Tool 640: calculatePittBacteremia computes score', () => {
    const res = calculatePittBacteremia({
      temperatureC: 34.5,
      hypotension: true,
      mechanicalVentilation: false,
      cardiacArrest: false,
      mentalStatus: 'alert'
    });
    assert.equal(res.score, 4);
    assert.equal(res.critical, true);
  });

  it('Tool 641: calculateMascc stratifies febrile neutropenia risk', () => {
    const lowRisk = calculateMascc({
      burdenOfIllness: 'none_or_mild',
      noHypotension: true,
      noCopd: true,
      solidTumorOrNoPriorFungal: true,
      noDehydration: true,
      outpatientAtOnset: true,
      ageUnder60: true
    });
    assert.equal(lowRisk.score, 26);
    assert.equal(lowRisk.lowRisk, true);
  });

  it('Tool 642: calculateCisne computes risk in solid tumors', () => {
    const low = calculateCisne({
      ecogPsOver1: false,
      copd: false,
      chronicCardiovascularDisease: false,
      mucositisNciOver1: false,
      monocytesUnder200: false,
      stressHyperglycemia: false
    });
    assert.equal(low.score, 0);
    assert.equal(low.riskClass, 'Bajo riesgo (0 pts)');
  });

  it('Tool 643: calculateVancomycinAuc calculates AUC24 and target', () => {
    const res = calculateVancomycinAuc({ dailyDoseMg: 2000, clearanceLPerHr: 4.0, micMgL: 1.0 });
    assert.equal(res.auc24, 500);
    assert.equal(res.aucToMicRatio, 500);
    assert.equal(res.therapeuticTargetMet, true);
  });

  it('Tool 644: evaluateHartfordNomogram returns dosing interval', () => {
    const res = evaluateHartfordNomogram({ timePostDoseHours: 8, serumConcentrationUgMl: 4.0 });
    assert.equal(res.recommendedInterval, 'q24h');
  });

  it('Tool 645: calculateDaptomycinDose calculates renal frequency', () => {
    const normal = calculateDaptomycinDose({ weightKg: 70, crClMlMin: 60, indication: 'cSSSI' });
    assert.equal(normal.standardDoseMg, 280);
    assert.equal(normal.intervalHours, 24);

    const renal = calculateDaptomycinDose({ weightKg: 70, crClMlMin: 20, indication: 'cSSSI' });
    assert.equal(renal.intervalHours, 48);
  });

  it('Tool 646: convertColistin converts between IU and CBA', () => {
    const res = convertColistin({ value: 9000000, fromUnit: 'IU' });
    assert.equal(res.mgCba, 300);
  });

  it('Tool 647: calculateLrinec evaluates necrotizing fasciitis', () => {
    const res = calculateLrinec({
      crpMgL: 180, // 4 pts
      wbcCount: 16000, // 1 pt
      hemoglobinGDl: 12.0, // 1 pt
      sodiumMeqL: 130, // 2 pts
      creatinineMgDl: 1.8, // 2 pts
      glucoseMgDl: 200 // 1 pt
    });
    assert.equal(res.score, 11);
    assert.equal(res.riskCategory, 'Alto riesgo (Score ≥ 8)');
  });
});
