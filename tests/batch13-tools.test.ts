import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSepticShockAntibioticDelay,
  calculateGiannellaCre,
  evaluateEronClassification,
  calculateAmphotericinNephrotoxicity,
  calculateFourTs,
  calculatePadua,
  calculateCaprini,
  calculateImproveVte,
  calculateImproveBleed,
  calculateCci,
  calculateNadler,
  calculatePediatricBloodVolume,
  calculatePediatricPrbcTransfusion,
  calculateTsat,
  calculateGreenKing,
  calculateSrivastava,
  calculateShineLal,
  calculateRpi,
  calculateAlc,
  calculateAec,
  calculateIpssR,
  calculateDipss,
  calculateMipi,
  calculateHasencleverIps,
  calculateFlipi
} from '../src/calculators/batch13Tools.ts';

describe('Batch 13 Clinical Calculation Engines (Tools 673 - 697)', () => {
  it('Tool 673: calculateSepticShockAntibioticDelay calculates mortality impact', () => {
    const res = calculateSepticShockAntibioticDelay({ delayHoursAfterShockOnset: 3 });
    assert.equal(res.relativeMortalityIncreasePercent, 22.8);
  });

  it('Tool 674: calculateGiannellaCre estimates CRE infection risk', () => {
    const res = calculateGiannellaCre({
      creColonizationSite: 'multiple_sites',
      icuAdmission: true,
      priorBroadSpectrumAntibiotics: true,
      invasiveDevices: false
    });
    // 9 + 3 + 3 = 15
    assert.equal(res.score, 15);
    assert.equal(res.riskClass, 'Alto riesgo (≥ 12 pts)');
  });

  it('Tool 675: evaluateEronClassification gives classification setting', () => {
    const res = evaluateEronClassification(3);
    assert.equal(res.eronClass, 3);
    assert.match(res.recommendedSetting, /hospitalario/i);
  });

  it('Tool 676: calculateAmphotericinNephrotoxicity calculates AKI risk', () => {
    const res = calculateAmphotericinNephrotoxicity({
      formulation: 'deoxycholate',
      baselineCreatinineMgDl: 1.5,
      concomitantNephrotoxicsCount: 2,
      dailyDoseMgKg: 1.2
    });
    assert.ok(res.estimatedAkiRiskPercent >= 70);
  });

  it('Tool 677: calculateFourTs computes HIT score and probability', () => {
    const res = calculateFourTs({
      thrombocytopenia: 2,
      timing: 2,
      thrombosis: 2,
      otherCauses: 1
    });
    assert.equal(res.score, 7);
    assert.equal(res.probability, 'Alta probabilidad (6-8 pts)');
  });

  it('Tool 678: calculatePadua stratifies medical VTE risk', () => {
    const res = calculatePadua({
      activeCancer: true,
      previousVte: true,
      reducedMobility: false,
      knownThrombophilia: false,
      recentTraumaOrSurgery: false,
      age70OrOlder: false,
      heartOrRespiratoryFailure: false,
      acuteMyocardialInfarctionOrStroke: false,
      acuteInfectionOrRheumatologicDisorder: false,
      obesityBmi30OrMore: false,
      ongoingHormoneTreatment: false
    });
    assert.equal(res.score, 6);
    assert.equal(res.highRisk, true);
  });

  it('Tool 679: calculateCaprini stratifies surgical VTE risk', () => {
    const res = calculateCaprini({
      onePointFactorsCount: 2,
      twoPointFactorsCount: 1,
      threePointFactorsCount: 1,
      fivePointFactorsCount: 0
    });
    // 2*1 + 1*2 + 1*3 = 7
    assert.equal(res.score, 7);
    assert.equal(res.riskCategory, 'Alto (≥5 pts)');
  });

  it('Tool 680: calculateImproveVte computes IMPROVE VTE score', () => {
    const res = calculateImproveVte({
      priorVte: true,
      knownThrombophilia: false,
      lowerLimbParalysis: false,
      activeCancer: false,
      immobilizedOver7Days: false,
      icuOrCcuStay: false,
      age60OrOlder: true
    });
    assert.equal(res.score, 4);
    assert.equal(res.highRisk, true);
  });

  it('Tool 681: calculateImproveBleed evaluates bleeding risk', () => {
    const res = calculateImproveBleed({
      activeGastroduodenalUlcer: true,
      bleedingInPrior3Months: true,
      plateletsUnder50k: false,
      age85OrOlder: false,
      hepaticFailureInrOver15: false,
      severeRenalFailureGfrUnder30: false,
      icuStay: false,
      centralVenousCatheter: false,
      rheumaticDisease: false,
      activeCancer: false,
      age40To84: true,
      maleSex: false,
      moderateRenalFailureGfr30To59: false
    });
    // 4.5 + 4.0 + 1.5 = 10.0
    assert.equal(res.score, 10.0);
    assert.equal(res.highBleedingRisk, true);
  });

  it('Tool 682: calculateCci computes platelet increment and refractoriness', () => {
    const ref = calculateCci({
      postTransfusionPlatelets: 25000,
      preTransfusionPlatelets: 20000,
      bodySurfaceAreaM2: 1.8,
      plateletsTransfused10E11: 3.0,
      timePostTransfusion: '1_hour'
    });
    // (5000 * 1.8) / 3.0 = 3000
    assert.equal(ref.cci, 3000);
    assert.equal(ref.isRefractory, true);
  });

  it('Tool 683: calculateNadler calculates blood volume in adult male', () => {
    const res = calculateNadler({ gender: 'male', heightMeters: 1.75, weightKg: 75 });
    assert.ok(res.bloodVolumeLiters > 4.5 && res.bloodVolumeLiters < 5.5);
  });

  it('Tool 684: calculatePediatricBloodVolume estimates volume by age', () => {
    const res = calculatePediatricBloodVolume({ weightKg: 10, ageGroup: 'infant_3_to_12_months' });
    assert.equal(res.totalVolumeMl, 750);
  });

  it('Tool 685: calculatePediatricPrbcTransfusion calculates transfusion volume', () => {
    const res = calculatePediatricPrbcTransfusion({
      weightKg: 12,
      currentHemoglobinGDl: 7.0,
      targetHemoglobinGDl: 10.0
    });
    // 12 * 3 * 3 = 108 mL
    assert.equal(res.recommendedVolumeMl, 108);
  });

  it('Tool 686: calculateTsat computes transferrin saturation', () => {
    const res = calculateTsat({ serumIronUgDl: 40, tibcUgDl: 350 });
    assert.equal(res.tsatPercent, 11.4);
    assert.equal(res.status, 'Ferropenia profunda (< 16-20%)');
  });

  it('Tool 687: calculateGreenKing discriminates thalassemia trait', () => {
    const thal = calculateGreenKing({ mcvFl: 65, rdwPercent: 13.5, hemoglobinGDl: 11.0 });
    assert.ok(thal.index < 65);
    assert.equal(thal.suggests, 'Rasgo Talasémico (< 65)');
  });

  it('Tool 688: calculateSrivastava computes MCH/RBC ratio', () => {
    const res = calculateSrivastava({ mchPg: 20, rbcCountMillion: 6.0 });
    assert.equal(res.index, 3.33);
    assert.equal(res.suggests, 'Rasgo Talasémico (< 3.8)');
  });

  it('Tool 689: calculateShineLal checks index', () => {
    const res = calculateShineLal({ mcvFl: 65, mchPg: 20 });
    assert.equal(res.suggestsThalassemiaTrait, true);
  });

  it('Tool 690: calculateRpi evaluates bone marrow response', () => {
    const res = calculateRpi({ reticulocytePercent: 6.0, actualHematocritPercent: 25 });
    // Corrected = 6 * 25 / 45 = 3.33
    // Maturation factor at Hct 25 = 2.0
    // RPI = 3.33 / 2.0 = 1.67
    assert.equal(res.rpi, 1.67);
    assert.match(res.boneMarrowResponse, /hipoproliferativa/);
  });

  it('Tool 691: calculateAlc calculates absolute lymphocytes', () => {
    const res = calculateAlc({ totalWbcCount: 4000, lymphocytePercent: 20 });
    assert.equal(res.alcPerUl, 800);
    assert.equal(res.status, 'Linfopenia (< 1000)');
  });

  it('Tool 692: calculateAec calculates absolute eosinophils', () => {
    const res = calculateAec({ totalWbcCount: 10000, eosinophilPercent: 18 });
    assert.equal(res.aecPerUl, 1800);
    assert.equal(res.status, 'Eosinofilia moderada a severa (> 1500)');
  });

  it('Tool 693: calculateIpssR stratifies myelodysplastic syndrome', () => {
    const res = calculateIpssR({
      cytogeneticCategory: 'good',
      boneMarrowBlastsPercent: 4,
      hemoglobinGDl: 9.5,
      plateletsCount: 80000,
      ancCount: 600
    });
    // 1 + 1 + 1 + 0.5 + 0.5 = 4.0
    assert.equal(res.totalScore, 4.0);
    assert.equal(res.riskCategory, 'Intermedio (> 3 - 4.5)');
  });

  it('Tool 694: calculateDipss stratifies myelofibrosis', () => {
    const res = calculateDipss({
      ageOver65: true,
      hbUnder10: true,
      wbcOver25k: false,
      circulatingBlasts1PercentOrMore: false,
      constitutionalSymptoms: true
    });
    // 1 + 2 + 1 = 4
    assert.equal(res.score, 4);
    assert.equal(res.riskCategory, 'Intermedio-2 (3-4 pts)');
  });

  it('Tool 695: calculateMipi computes MIPI score for mantle cell', () => {
    const res = calculateMipi({ age: 60, ecogPsOver1: false, ldhToUlnRatio: 1.2, wbcCountThousands: 12 });
    assert.ok(res.score > 0);
  });

  it('Tool 696: calculateHasencleverIps predicts Hodgkin prognosis', () => {
    const res = calculateHasencleverIps({
      serumAlbuminUnder4: true,
      hemoglobinUnder105: true,
      maleSex: true,
      age45OrOlder: false,
      stageIV: false,
      leukocytosis15kOrMore: false,
      lymphocytopeniaUnder600OrUnder8Percent: false
    });
    assert.equal(res.score, 3);
  });

  it('Tool 697: calculateFlipi evaluates follicular lymphoma', () => {
    const res = calculateFlipi({
      ageOver60: true,
      annArborStageIIIorIV: true,
      hemoglobinUnder12: false,
      serumLdhOverUln: true,
      nodalAreasOver4: false
    });
    assert.equal(res.score, 3);
    assert.equal(res.riskGroup, 'Alto riesgo (3-5 pts)');
  });
});
