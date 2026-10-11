import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNewOrleansRule,
  calculatePecarn,
  calculateSfsr,
  calculateCsrs,
  calculateOesil,
  calculateRumackMatthew,
  calculateOsmolarGap,
  calculateBrookeBurn,
  calculateGalveston,
  calculateBauxScore,
  calculateCoKinetics,
  calculatePediatricGcs,
  calculateAclsArrest,
  calculateAclsTachycardia,
  calculateAclsBradycardia,
  calculateAlvarado,
  calculateAirScore,
  calculateMcIsaac,
  calculateFeverPain,
  calculateOttawaAnkle,
  calculateOttawaKnee,
  calculatePittsburghKnee,
  calculateFourScore,
  calculateLithiumToxicity,
  calculateIsthDic
} from '../src/calculators/batch7Tools.ts';

describe('Batch 7 Medical Calculators Tests (Tools 523 - 547)', () => {
  // 523: New Orleans Rule
  it('tool-amt-523: New Orleans Rule correctly detects negative and positive cases', () => {
    const neg = calculateNewOrleansRule({
      gcs15: true,
      headache: false,
      vomiting: false,
      ageOver60: false,
      drugOrAlcoholIntoxication: false,
      persistentAnterogradeAmnesia: false,
      visibleTraumaAboveClavicles: false,
      seizure: false
    });
    assert.equal(neg.requiresCT, false);

    const pos = calculateNewOrleansRule({
      gcs15: true,
      headache: true,
      vomiting: false,
      ageOver60: false,
      drugOrAlcoholIntoxication: false,
      persistentAnterogradeAmnesia: false,
      visibleTraumaAboveClavicles: false,
      seizure: false
    });
    assert.equal(pos.requiresCT, true);
    assert.equal(pos.criteriaPositiveCount, 1);
  });

  // 524: PECARN
  it('tool-amt-524: PECARN differentiates high risk, intermediate risk, and very low risk', () => {
    const low = calculatePecarn({
      ageGroup: '>=2',
      gcsLess15OrAlteredMental: false,
      palpableSkullFractureOrBasilarSign: false,
      lossOfConsciousnessOver5s: false,
      severeMechanism: false,
      actingAbnormalOrSevereHeadache: false,
      hematomaNonFrontal: false
    });
    assert.equal(low.ctRecommended, false);
    assert.equal(low.observationAlternative, false);

    const high = calculatePecarn({
      ageGroup: '<2',
      gcsLess15OrAlteredMental: true,
      palpableSkullFractureOrBasilarSign: false,
      lossOfConsciousnessOver5s: false,
      severeMechanism: false,
      actingAbnormalOrSevereHeadache: false,
      hematomaNonFrontal: false
    });
    assert.equal(high.ctRecommended, true);
  });

  // 525: SFSR
  it('tool-amt-525: SFSR correctly identifies CHESS criteria', () => {
    const safe = calculateSfsr({
      congestiveHeartFailureHistory: false,
      hematocritLess30: false,
      ecgAbnormal: false,
      shortnessOfBreath: false,
      systolicBpLess90: false
    });
    assert.equal(safe.isHighRisk, false);

    const risky = calculateSfsr({
      congestiveHeartFailureHistory: true,
      hematocritLess30: false,
      ecgAbnormal: false,
      shortnessOfBreath: false,
      systolicBpLess90: false
    });
    assert.equal(risky.isHighRisk, true);
  });

  // 526: CSRS
  it('tool-amt-526: Canadian Syncope Risk Score accurately calculates total', () => {
    const low = calculateCsrs({
      predispositionVasovagal: true, // -1
      heartDiseaseHistory: false,
      systolicBpLessThan90OrOver180: false,
      elevatedTroponin: false,
      abnormalQrsAxis: false,
      prolongedQtc: false,
      bundleBranchBlock: false,
      edDiagnosisVasovagal: true, // -2 => total -3
      edDiagnosisCardiovascular: false
    });
    assert.equal(low.score, -3);
    assert.equal(low.riskCategory, 'Riesgo Muy Bajo');

    const high = calculateCsrs({
      predispositionVasovagal: false,
      heartDiseaseHistory: true, // 1
      systolicBpLessThan90OrOver180: true, // 2
      elevatedTroponin: true, // 2
      abnormalQrsAxis: false,
      prolongedQtc: false,
      bundleBranchBlock: false,
      edDiagnosisVasovagal: false,
      edDiagnosisCardiovascular: true // 2 => total 7
    });
    assert.equal(high.score, 7);
    assert.equal(high.riskCategory, 'Riesgo Muy Alto');
  });

  // 527: OESIL
  it('tool-amt-527: OESIL Syncope Score calculates 0-4 points', () => {
    const res = calculateOesil({
      ageOver65: true,
      cardiovascularHistory: true,
      syncopeWithoutProdromes: false,
      abnormalEcg: false
    });
    assert.equal(res.score, 2);
    assert.equal(res.mortality1Year, '19.6%');
  });

  // 528: Rumack-Matthew Nomogram
  it('tool-amt-528: Rumack-Matthew Nomogram correctly identifies threshold at 4 hours and 8 hours', () => {
    const fourHours = calculateRumackMatthew({
      hoursPostIngestion: 4,
      acetaminophenConcentrationUgMl: 160
    });
    assert.equal(fourHours.canPlot, true);
    assert.equal(fourHours.treatmentLine150, 150);
    assert.equal(fourHours.aboveTreatmentLine, true);

    const safe8h = calculateRumackMatthew({
      hoursPostIngestion: 8,
      acetaminophenConcentrationUgMl: 60
    });
    // At 8 hours, 150 * (0.5)^(1) = 75
    assert.equal(safe8h.treatmentLine150, 75);
    assert.equal(safe8h.aboveTreatmentLine, false);
  });

  // 529: Osmolar Gap
  it('tool-amt-529: Osmolar Gap calculates standard formula with ethanol correction', () => {
    // 2*140 + 90/18 + 14/2.8 = 280 + 5 + 5 = 290
    const res = calculateOsmolarGap({
      measuredOsmolality: 315,
      sodium: 140,
      glucose: 90,
      bun: 14,
      ethanolMgDl: 0
    });
    assert.equal(res.calculatedOsmolality, 290);
    assert.equal(res.osmolarGap, 25);
    assert.equal(res.isHighRisk, true);
  });

  // 530: Modified Brooke Formula
  it('tool-amt-530: Modified Brooke calculates 2 mL/kg/%', () => {
    // 70 kg, 30% TBSA = 2 * 70 * 30 = 4200 mL
    const res = calculateBrookeBurn({
      weightKg: 70,
      tbsaPercent: 30
    });
    assert.equal(res.totalVolume24h, 4200);
    assert.equal(res.first8hVolume, 2100);
    assert.equal(res.rateFirst8hMlH, Math.round(2100 / 8));
  });

  // 531: Galveston
  it('tool-amt-531: Galveston pediatric formula calculates burned + maintenance components', () => {
    // child 16 kg, 100 cm -> BSA sqrt(1600/3600) = sqrt(0.4444) = 0.6666 m2
    const res = calculateGalveston({
      weightKg: 16,
      heightCm: 100,
      tbsaPercent: 20
    });
    assert.ok(res.total24hMl > 0);
    assert.ok(res.rateFirst8hMlH > 0);
  });

  // 532: Baux & Revised Baux
  it('tool-amt-532: Revised Baux adds 17 for inhalation injury', () => {
    const res = calculateBauxScore({
      ageYears: 50,
      tbsaPercent: 40,
      inhalationInjury: true
    });
    assert.equal(res.originalBaux, 90);
    assert.equal(res.revisedBaux, 107);
    assert.ok(res.predictedMortalityPercent > 0);
  });

  // 533: Carboxyhemoglobin Kinetics
  it('tool-amt-533: CO Kinetics calculates half-life based on FiO2 and ATA', () => {
    const air = calculateCoKinetics({
      initialCoHbPercent: 25,
      oxygenTherapy: 'room_air',
      hoursSinceExposure: 5.3
    });
    assert.equal(air.halfLifeHours, 5.3);

    const normo = calculateCoKinetics({
      initialCoHbPercent: 25,
      oxygenTherapy: 'normobaric_100',
      hoursSinceExposure: 1.33
    });
    assert.equal(normo.halfLifeHours, 1.3);
  });

  // 534: Pediatric GCS
  it('tool-amt-534: pGCS yields score between 3 and 15', () => {
    const res = calculatePediatricGcs({
      ageMonths: 12,
      eyeOpening: 4,
      verbalResponse: 5,
      motorResponse: 6
    });
    assert.equal(res.totalScore, 15);
  });

  // 535: ACLS Arrest
  it('tool-amt-535: ACLS identifies shockable vs non-shockable rhythms', () => {
    const vf = calculateAclsArrest({
      rhythm: 'vf',
      cyclesCompleted: 0,
      shockDelivered: true,
      epiGivenCount: 0,
      amioOrLidoGiven: false,
      hypoxia: false,
      hypovolemia: false,
      hydrogenIonAcidosis: false,
      hypoHyperKalemia: false,
      hypothermia: false,
      tensionPneumothorax: false,
      tamponadeCardiac: false,
      toxins: false,
      thrombosisPulmonary: false,
      thrombosisCoronary: false
    });
    assert.equal(vf.isShockable, true);

    const asystole = calculateAclsArrest({
      rhythm: 'asystole',
      cyclesCompleted: 0,
      shockDelivered: false,
      epiGivenCount: 0,
      amioOrLidoGiven: false,
      hypoxia: true,
      hypovolemia: false,
      hydrogenIonAcidosis: false,
      hypoHyperKalemia: false,
      hypothermia: false,
      tensionPneumothorax: false,
      tamponadeCardiac: false,
      toxins: false,
      thrombosisPulmonary: false,
      thrombosisCoronary: false
    });
    assert.equal(asystole.isShockable, false);
    assert.equal(asystole.hCausesActive.includes('Hipoxia'), true);
  });

  // 536: ACLS Tachycardia
  it('tool-amt-536: ACLS Tachycardia identifies unstable and stable narrow regular', () => {
    const unstable = calculateAclsTachycardia({
      heartRateBpm: 170,
      hasHypotension: true,
      hasAlteredMentalStatus: false,
      hasSignsOfShock: false,
      hasIschemicChestPain: false,
      hasAcuteHeartFailure: false,
      isQrsWideOver120ms: false,
      isRegularRhythm: true
    });
    assert.equal(unstable.isUnstable, true);

    const stableSvt = calculateAclsTachycardia({
      heartRateBpm: 160,
      hasHypotension: false,
      hasAlteredMentalStatus: false,
      hasSignsOfShock: false,
      hasIschemicChestPain: false,
      hasAcuteHeartFailure: false,
      isQrsWideOver120ms: false,
      isRegularRhythm: true
    });
    assert.equal(stableSvt.isUnstable, false);
    assert.ok(stableSvt.firstLineTreatment.includes('Adenosina'));
  });

  // 537: ACLS Bradycardia
  it('tool-amt-537: ACLS Bradycardia recommends Atropine or Pacing', () => {
    const symptomatic = calculateAclsBradycardia({
      heartRateBpm: 38,
      hasHypotension: true,
      hasAlteredMentalStatus: false,
      hasSignsOfShock: false,
      hasIschemicChestPain: false,
      hasAcuteHeartFailure: false,
      avBlockMobitzIIOrThirdDegree: false
    });
    assert.equal(symptomatic.isSymptomatic, true);
    assert.ok(symptomatic.firstLineDrug.includes('Atropina'));
  });

  // 538: Alvarado
  it('tool-amt-538: Alvarado Score calculates max 10 points', () => {
    const all = calculateAlvarado({
      migrationOfPain: true,
      anorexia: true,
      nauseaVomiting: true,
      tendernessRif: true,
      reboundTenderness: true,
      elevatedTemperature: true,
      leukocytosis: true,
      neutrophiliaShift: true
    });
    assert.equal(all.score, 10);
  });

  // 539: AIR Score
  it('tool-amt-539: AIR Score computes 0-12 scale', () => {
    const high = calculateAirScore({
      vomiting: true, // 1
      painRightLowerQuadrant: true, // 1
      reboundTenderness: 'strong', // 3
      bodyTempOver38_5: true, // 1
      leukocyteCount: '>=15', // 2
      neutrophilPercent: '>=85', // 2
      crpMgL: '>=50' // 2 => 12
    });
    assert.equal(high.score, 12);
    assert.ok(high.riskCategory.includes('Alta Probabilidad'));
  });

  // 540: Centor-McIsaac
  it('tool-amt-540: Centor-McIsaac adapts score for age', () => {
    const child = calculateMcIsaac({
      ageYears: 10,
      feverHistoryOver38: true,
      absenceOfCough: true,
      tenderAnteriorCervicalAdenopathy: true,
      tonsillarExudateOrSwelling: true
    });
    assert.equal(child.score, 5); // 4 criteria + 1 for child
  });

  // 541: FeverPAIN
  it('tool-amt-541: FeverPAIN score ranges 0-5', () => {
    const fp = calculateFeverPain({
      feverInPast24Hours: true,
      purulenceTonsils: true,
      attendRapidlyWithin3Days: true,
      severelyInflamedTonsils: true,
      noCoughOrCoryza: true
    });
    assert.equal(fp.score, 5);
  });

  // 542: Ottawa Ankle
  it('tool-amt-542: Ottawa Ankle rules distinguish ankle vs foot xray', () => {
    const res = calculateOttawaAnkle({
      tendernessPosteriorLateralMalleolus6cm: true,
      tendernessPosteriorMedialMalleolus6cm: false,
      inabilityToBearWeightImmediateAndEd: false,
      tendernessBaseFifthMetatarsal: false,
      tendernessNavicularBone: false
    });
    assert.equal(res.requiresAnkleXray, true);
    assert.equal(res.requiresFootXray, false);
  });

  // 543: Ottawa Knee
  it('tool-amt-543: Ottawa Knee identifies indication for xray', () => {
    const res = calculateOttawaKnee({
      ageOver55: true,
      isolatedTendernessPatella: false,
      tendernessHeadOfFibula: false,
      inabilityToFlex90Degrees: false,
      inabilityToBearWeight4Steps: false
    });
    assert.equal(res.requiresXray, true);
  });

  // 544: Pittsburgh Knee
  it('tool-amt-544: Pittsburgh Knee requires fall or trauma mechanism', () => {
    const noMech = calculatePittsburghKnee({
      fallOrBluntTraumaMechanism: false,
      ageLessThan12OrOver50: true,
      inabilityToBearWeight4Steps: true
    });
    assert.equal(noMech.ruleApplicable, false);

    const withMech = calculatePittsburghKnee({
      fallOrBluntTraumaMechanism: true,
      ageLessThan12OrOver50: true,
      inabilityToBearWeight4Steps: false
    });
    assert.equal(withMech.ruleApplicable, true);
    assert.equal(withMech.requiresXray, true);
  });

  // 545: FOUR Score
  it('tool-amt-545: FOUR score evaluates max 16 points', () => {
    const res = calculateFourScore({
      eyeResponse: 4,
      motorResponse: 4,
      brainstemReflexes: 4,
      respirationPattern: 4
    });
    assert.equal(res.totalScore, 16);
  });

  // 546: Lithium Toxicity
  it('tool-amt-546: Lithium toxicity triggers EXTRIP criteria', () => {
    const severe = calculateLithiumToxicity({
      serumLithiumMeqL: 4.5,
      impairedRenalFunction: true,
      decreasedConsciousnessOrComa: false,
      seizuresOrLifeThreateningDysrhythmia: false,
      hemodynamicInstability: false,
      acuteOrChronic: 'chronic'
    });
    assert.equal(severe.hdRecommended, true);
  });

  // 547: ISTH DIC
  it('tool-amt-547: ISTH DIC requires underlying disorder and scores overt DIC >= 5', () => {
    const res = calculateIsthDic({
      hasUnderlyingDisorder: true,
      plateletCount: '<50k', // 2
      elevatedFibrinMarker: 'strong', // 3
      prolongedPtSeconds: '>6', // 2
      fibrinogenLevel: '<100' // 1 => total 8
    });
    assert.equal(res.score, 8);
    assert.equal(res.isOvertDic, true);
  });
});
