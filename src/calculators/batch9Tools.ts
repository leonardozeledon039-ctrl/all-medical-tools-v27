/**
 * Batch 9 Calculation Engines: Neurocritical Care, Stroke Prognosis & Gastroenterology (Tools 573 - 597)
 * Evidence-based clinical calculators and scoring systems:
 * - EGRIS (Erasmus GBS Respiratory Insufficiency Score)
 * - mEGOS (Modified Erasmus GBS Outcome Score)
 * - ABCD3-I Score for TIA Stroke Risk
 * - SEDAN Score for Hemorrhagic Transformation in Stroke
 * - HAT Score for Hemorrhage After Thrombolysis
 * - DRAGON Score for Acute Ischemic Stroke Outcome
 * - STESS (Status Epilepticus Severity Score)
 * - EMSE (Epidemiology Based Mortality Score in Status Epilepticus)
 * - Cerebral Perfusion Pressure (CPP = MAP - ICP)
 * - Cranial Compliance Gradient & Pressure-Volume Index (PVI)
 * - Brain Midline Shift (MLS) Calculation on CT
 * - Stanford Sleepiness Scale (SSS)
 * - Cerebral Abscess Prognosis Score
 * - Perimesencephalic Non-Aneurysmal SAH Criteria
 * - Rockall Score (Pre- and Post-Endoscopy for Upper GI Bleeding)
 * - AIMS65 Score for Upper Gastrointestinal Bleeding
 * - Oakland Score for Acute Lower GI Bleeding
 * - Truelove and Witts Severity Index in Ulcerative Colitis
 * - Complete Mayo Score for Ulcerative Colitis Activity
 * - Partial Mayo Score (Non-Invasive)
 * - CDAI (Crohn's Disease Activity Index)
 * - Harvey-Bradshaw Index (HBI) for Crohn's Disease
 * - BISAP Score for Acute Pancreatitis
 * - Ranson Criteria for Acute Pancreatitis (Admission & 48h)
 * - Revised Atlanta Classification 2012 for Acute Pancreatitis
 */

// 573: EGRIS (Erasmus GBS Respiratory Insufficiency Score) (Walgaard et al., Neurology 2010)
export interface EgrisInput {
  daysBetweenOnsetAndAdmission: '<7' | '>=7'; // <7: 1 pt
  facialOrBulbarWeakness: boolean; // 1 pt
  mrcSumScore: '<40' | '40-50' | '51-60'; // <40: 2 pts, 40-50: 1 pt, 51-60: 0 pts
}

export function calculateEgris(input: EgrisInput) {
  let score = 0;
  if (input.daysBetweenOnsetAndAdmission === '<7') score += 1;
  if (input.facialOrBulbarWeakness) score += 1;
  if (input.mrcSumScore === '<40') score += 2;
  else if (input.mrcSumScore === '40-50') score += 1;

  let ventRisk = '';
  let riskTier = '';
  if (score <= 2) {
    riskTier = 'Bajo Riesgo (EGRIS 0-2)';
    ventRisk = 'Probabilidad de requerir Ventilación Mecánica en la primera semana: ~4%';
  } else if (score <= 4) {
    riskTier = 'Riesgo Moderado (EGRIS 3-4)';
    ventRisk = 'Probabilidad de requerir Ventilación Mecánica en la primera semana: ~15% - 24%';
  } else {
    riskTier = 'Alto Riesgo (EGRIS 5-7)';
    ventRisk = 'Probabilidad de requerir Ventilación Mecánica en la primera semana: > 35% - 65%';
  }

  return {
    score,
    maxScore: 7,
    riskTier,
    ventRisk,
    recommendation: score >= 3
      ? 'Monitorización continua en UCI / Cuidados Intermedios. Monitorizar regla 20/30/40 (Capacidad Vital < 20 mL/kg, PIM < 30 cmH2O, PEM < 40 cmH2O) e intubación electiva antes de fatiga respiratoria aguda.'
      : 'Vigilancia clínica estrecha en sala de hospitalización con espirometría seriada.',
    reference: 'Walgaard C, et al. Prediction of respiratory insufficiency in Guillain-Barré syndrome. Neurology. 2010;75(16):1463-1467.'
  };
}

// 574: mEGOS (Modified Erasmus GBS Outcome Score) (van Doorn et al., Lancet Neurol 2011)
export interface MegosInput {
  ageAtOnset: '<40' | '40-60' | '>60'; // 0, 1, 2
  precedingDiarrhea: boolean; // 1 pt
  mrcScoreAtDay7: '<31' | '31-40' | '41-50' | '51-60'; // 4, 3, 2, 0 pts
}

export function calculateMegos(input: MegosInput) {
  let score = 0;
  if (input.ageAtOnset === '40-60') score += 1;
  else if (input.ageAtOnset === '>60') score += 2;

  if (input.precedingDiarrhea) score += 1;

  if (input.mrcScoreAtDay7 === '<31') score += 4;
  else if (input.mrcScoreAtDay7 === '31-40') score += 3;
  else if (input.mrcScoreAtDay7 === '41-50') score += 2;

  let probabilityUnableToWalkAt6Months = '';
  if (score <= 1) probabilityUnableToWalkAt6Months = '< 5% (Excelente pronóstico funcional)';
  else if (score <= 3) probabilityUnableToWalkAt6Months = '10% - 15%';
  else if (score <= 5) probabilityUnableToWalkAt6Months = '25% - 35%';
  else probabilityUnableToWalkAt6Months = '> 45% - 55% (Alto riesgo de incapacidad para deambular)';

  return {
    score,
    maxScore: 7,
    probabilityUnableToWalkAt6Months,
    reference: 'van Doorn PA, et al. Clinical outcome in Guillain-Barré syndrome: predicting outcome with the modified Erasmus GBS outcome score. Lancet Neurol. 2011.'
  };
}

// 575: ABCD3-I Score for TIA (Kelly et al., Lancet Neurol 2010)
export interface Abcd3IInput {
  ageOver60: boolean; // 1
  bpSysOver140OrDiaOver90: boolean; // 1
  unilateralWeakness: boolean; // 2 (or speech 1)
  speechDisturbanceWithoutWeakness: boolean; // 1
  durationMinutes: '<10' | '10-59' | '>=60'; // 0, 1, 2
  diabetes: boolean; // 1
  dualTiaWithin7Days: boolean; // 2
  carotidStenosisOver50Percent: boolean; // 2
  acuteDwiDiffusionLesionOnMri: boolean; // 2
}

export function calculateAbcd3I(input: Abcd3IInput) {
  let score = 0;
  if (input.ageOver60) score += 1;
  if (input.bpSysOver140OrDiaOver90) score += 1;

  if (input.unilateralWeakness) score += 2;
  else if (input.speechDisturbanceWithoutWeakness) score += 1;

  if (input.durationMinutes === '10-59') score += 1;
  else if (input.durationMinutes === '>=60') score += 2;

  if (input.diabetes) score += 1;
  if (input.dualTiaWithin7Days) score += 2;
  if (input.carotidStenosisOver50Percent) score += 2;
  if (input.acuteDwiDiffusionLesionOnMri) score += 2;

  let risk7Days = '';
  let risk90Days = '';
  let riskCategory = '';

  if (score <= 3) {
    riskCategory = 'Riesgo Bajo (ABCD3-I 0-3)';
    risk7Days = '< 1%';
    risk90Days = '< 2%';
  } else if (score <= 7) {
    riskCategory = 'Riesgo Moderado (ABCD3-I 4-7)';
    risk7Days = '3% - 6%';
    risk90Days = '8% - 12%';
  } else {
    riskCategory = 'Riesgo Muy Alto (ABCD3-I 8-13)';
    risk7Days = '15% - 25%';
    risk90Days = '25% - 35%';
  }

  return {
    score,
    maxScore: 13,
    riskCategory,
    risk7Days,
    risk90Days,
    recommendation: score >= 4
      ? 'Ingreso inmediato en Unidad de Ictus / Telemetría. Doble antiagregación plaquetaria precoz (AAS + Clopidogrel según ensayos CHANCE/POINT) y estudio neurovascular urgente.'
      : 'Evaluación rápida ambulatoria en consulta de alta resolución de AIT en < 24-48h.',
    reference: 'Kelly PJ, et al. Validation and comparison of ABCD3-I in patients with transient ischaemic attack: an international multicentre study. Lancet Neurol. 2012;11(12):1048-1055.'
  };
}

// 576: SEDAN Score for Hemorrhagic Transformation in Stroke (Strbian et al., Stroke 2012)
export interface SedanInput {
  glucoseAdmissionMmolL: '<8' | '8-12' | '>12'; // 0, 1, 2
  earlyInfarctSignsOnBaselineCt: boolean; // 1
  hyperdenseMcaSignOnBaselineCt: boolean; // 1
  ageYears: '<75' | '75-84' | '>=85'; // 0, 1, 2
  nihssBaseline: '<10' | '10-19' | '>=20'; // 0, 1, 2
}

export function calculateSedan(input: SedanInput) {
  let score = 0;
  if (input.glucoseAdmissionMmolL === '8-12') score += 1;
  else if (input.glucoseAdmissionMmolL === '>12') score += 2;

  if (input.earlyInfarctSignsOnBaselineCt) score += 1;
  if (input.hyperdenseMcaSignOnBaselineCt) score += 1;

  if (input.ageYears === '75-84') score += 1;
  else if (input.ageYears === '>=85') score += 2;

  if (input.nihssBaseline === '10-19') score += 1;
  else if (input.nihssBaseline === '>=20') score += 2;

  const sIchRiskMap: Record<number, string> = {
    0: '1.4%',
    1: '2.9%',
    2: '4.8%',
    3: '8.4%',
    4: '12.2%',
    5: '21.7%',
    6: '27.8%'
  };

  const riskSICH = sIchRiskMap[score] || '> 30%';

  return {
    score,
    maxScore: 6,
    riskSICH,
    riskInterpretation: score >= 4
      ? `Alto riesgo de Transformación Hemorrágica Sintomática tras rtPA (${riskSICH}). Requiere estricto control de TA (< 180/105 mmHg) y monitorización neurológica.`
      : `Bajo a moderado riesgo de sICH (${riskSICH}).`,
    reference: 'Strbian D, et al. The SEDAN score: a simple score to predict severe intracerebral hemorrhage after intravenous thrombolysis. Stroke. 2012;43(5):1224-1230.'
  };
}

// 577: HAT Score (Hemorrhage After Thrombolysis) (Lou et al., Stroke 2008)
export interface HatScoreInput {
  nihssScore: '<15' | '15-19' | '>=20'; // 0, 1, 2
  glucoseAdmissionMgDl: '<200' | '>=200'; // 0, 1
  preExistingHypodensityOnCt: 'none' | '<1_3_mca' | '>1_3_mca'; // 0, 1, 2
}

export function calculateHatScore(input: HatScoreInput) {
  let score = 0;
  if (input.nihssScore === '15-19') score += 1;
  else if (input.nihssScore === '>=20') score += 2;

  if (input.glucoseAdmissionMgDl === '>=200') score += 1;

  if (input.preExistingHypodensityOnCt === '<1_3_mca') score += 1;
  else if (input.preExistingHypodensityOnCt === '>1_3_mca') score += 2;

  const riskMap: Record<number, { sICH: string; anyHemorrhage: string }> = {
    0: { sICH: '2%', anyHemorrhage: '6%' },
    1: { sICH: '5%', anyHemorrhage: '14%' },
    2: { sICH: '10%', anyHemorrhage: '24%' },
    3: { sICH: '15%', anyHemorrhage: '38%' },
    4: { sICH: '28%', anyHemorrhage: '53%' },
    5: { sICH: '44%', anyHemorrhage: '78%' }
  };

  const res = riskMap[score] || riskMap[5];

  return {
    score,
    maxScore: 5,
    riskSICH: res.sICH,
    riskAnyHemorrhage: res.anyHemorrhage,
    recommendation: score >= 3
      ? 'Score HAT elevado: Elevado riesgo de sangrado cerebral post-lisis. Monitorización intensiva y TAC de control a las 24h obligatoria antes de iniciar antiagregación.'
      : 'Score HAT favorable: Perfil de seguridad aceptable para trombolisis IV.',
    reference: 'Lou M, et al. The HAT Score: a simple grading scale for predicting hemorrhage after thrombolysis. Stroke. 2008;39(12):3316-3321.'
  };
}

// 578: DRAGON Score for Acute Ischemic Stroke Outcome (Strbian et al., Stroke 2012)
export interface DragonScoreInput {
  denseMcaOrEarlyCtInfarct: boolean; // 1
  baselineRankinOver1: boolean; // 1
  ageYears: '<65' | '65-79' | '>=80'; // 0, 1, 2
  glucoseAdmissionMgDl: '<144' | '>=144'; // 0, 1
  onsetTreatmentOver90min: boolean; // 1
  nihssBaseline: '<5' | '5-9' | '10-15' | '>15'; // 0, 1, 2, 3
}

export function calculateDragonScore(input: DragonScoreInput) {
  let score = 0;
  if (input.denseMcaOrEarlyCtInfarct) score += 1;
  if (input.baselineRankinOver1) score += 1;

  if (input.ageYears === '65-79') score += 1;
  else if (input.ageYears === '>=80') score += 2;

  if (input.glucoseAdmissionMgDl === '>=144') score += 1;
  if (input.onsetTreatmentOver90min) score += 1;

  if (input.nihssBaseline === '5-9') score += 1;
  else if (input.nihssBaseline === '10-15') score += 2;
  else if (input.nihssBaseline === '>15') score += 3;

  let outcomeDescription = '';
  let poorOutcomeRate = '';
  if (score <= 2) {
    outcomeDescription = 'Buen resultado pronóstico a 3 meses (Excelente respuesta)';
    poorOutcomeRate = '< 15% mal pronóstico (mRS 5-6)';
  } else if (score <= 4) {
    outcomeDescription = 'Resultado intermedio / favorable';
    poorOutcomeRate = '~25% - 35% mal pronóstico';
  } else if (score <= 7) {
    outcomeDescription = 'Riesgo alto de dependencia severa o muerte';
    poorOutcomeRate = '~70% - 85% mal pronóstico';
  } else {
    outcomeDescription = 'Pronóstico ominoso a 3 meses';
    poorOutcomeRate = '> 95% - 100% mortalidad o dependencia severa';
  }

  return {
    score,
    maxScore: 10,
    outcomeDescription,
    poorOutcomeRate,
    reference: 'Strbian D, et al. Predicting outcome of IV thrombolysis-treated ischemic stroke patients: the DRAGON score. Neurology. 2012;78(6):427-432.'
  };
}

// 579: STESS (Status Epilepticus Severity Score) (Rossetti et al., Arch Neurol 2008)
export interface StessInput {
  consciousnessBeforeTreatment: 'alert_or_somnolent' | 'stuporous_or_comatose'; // 0 vs 1
  worstSeizureType: 'simple_partial' | 'complex_partial_or_myoclonic' | 'generalized_convulsive' | 'nonconvulsive_in_coma'; // 0, 1, 2, 3
  ageYears: '<65' | '>=65'; // 0 vs 2
  historyOfPreviousEpilepsy: boolean; // Yes = 0, No (de novo) = 1
}

export function calculateStess(input: StessInput) {
  let score = 0;
  if (input.consciousnessBeforeTreatment === 'stuporous_or_comatose') score += 1;

  if (input.worstSeizureType === 'complex_partial_or_myoclonic') score += 1;
  else if (input.worstSeizureType === 'generalized_convulsive') score += 2;
  else if (input.worstSeizureType === 'nonconvulsive_in_coma') score += 3;

  if (input.ageYears === '>=65') score += 2;
  if (!input.historyOfPreviousEpilepsy) score += 1;

  const isFavorable = score <= 2;

  return {
    score,
    maxScore: 6,
    isFavorable,
    survivalProbability: isFavorable
      ? 'STESS 0-2: Pronóstico Favorable (Supervivencia esperada > 95%, VPN > 97% para mortalidad hospitalaria).'
      : 'STESS >= 3: Pronóstico Desfavorable / Severo (Mortalidad hospitalaria ~30% - 40%). Requiere escalada agresiva de fármacos antiepilépticos.',
    reference: 'Rossetti AO, et al. STESS: a simple score for predicting mortality of status epilepticus. Arch Neurol. 2008;65(3):404-410.'
  };
}

// 580: EMSE (Epidemiology Based Mortality Score in Status Epilepticus) (Leitinger et al., Lancet Neurol 2015)
export interface EmseInput {
  etiologyPoints: number; // 0 to 60 based on categories (e.g. alcohol withdrawal 0, anoxia/encephalitis 60)
  agePoints: number; // 0 to 30 based on age
  comorbiditiesPoints: number; // Charlson based (0 to 40)
  eegPatternPoints: number; // 0 to 60 based on periodic discharges / burst suppression
}

export function calculateEmse(input: EmseInput) {
  const totalScore = input.etiologyPoints + input.agePoints + input.comorbiditiesPoints + input.eegPatternPoints;
  const isHighRisk = totalScore >= 64;

  return {
    totalScore,
    isHighRisk,
    mortalityRisk: isHighRisk
      ? 'EMSE >= 64: Alto riesgo de mortalidad en estado epiléptico (> 35% - 50%).'
      : 'EMSE < 64: Bajo riesgo de mortalidad hospitalaria (< 10%).',
    components: {
      Etiología: input.etiologyPoints,
      Edad: input.agePoints,
      Comorbilidades: input.comorbiditiesPoints,
      EEG: input.eegPatternPoints
    },
    reference: 'Leitinger M, et al. Epidemiology-based mortality score in status epilepticus (EMSE). Lancet Neurol. 2015;14(11):1075-1085.'
  };
}

// 581: Cerebral Perfusion Pressure (CPP = MAP - ICP)
export interface CppInput {
  systolicBp: number;
  diastolicBp: number;
  intracranialPressureIcp: number; // mmHg
}

export function calculateCpp(input: CppInput) {
  const { systolicBp, diastolicBp, intracranialPressureIcp } = input;
  // MAP = DBP + (SBP - DBP) / 3
  const map = diastolicBp + (systolicBp - diastolicBp) / 3;
  const cpp = map - intracranialPressureIcp;

  let cppStatus = '';
  if (cpp < 60) {
    cppStatus = 'PPC Insuficiente (< 60 mmHg). Alto riesgo de isquemia cerebral secundaria.';
  } else if (cpp <= 70) {
    cppStatus = 'PPC Óptima (Meta neurocrítica estándar 60-70 mmHg en TCE/HIC según Brain Trauma Foundation).';
  } else {
    cppStatus = 'PPC Elevada (> 70 mmHg). Riesgo de sobre-tratamiento o edema pulmonar si se usan dosis masivas de vasopresores.';
  }

  const icpElevated = intracranialPressureIcp > 20;

  return {
    meanArterialPressureMap: Math.round(map * 10) / 10,
    intracranialPressureIcp,
    cerebralPerfusionPressureCpp: Math.round(cpp * 10) / 10,
    cppStatus,
    icpElevated,
    recommendation: icpElevated
      ? 'Hipertensión Intracraneal detectada (PIC > 20-22 mmHg). Escalar medidas neurocríticas (cabecera a 30°, sedoanalgesia, osmoterapia con Manitol o Salino hipertónico al 3%, valorar drenaje ventricular externo).'
      : 'PIC dentro del rango seguro (<= 20 mmHg). Mantener normocapnia y normotermia.',
    reference: 'Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6-15.'
  };
}

// 582: Cranial Compliance Gradient & Pressure-Volume Index (PVI) (Marmarou et al., J Neurosurg 1978)
export interface PviInput {
  deltaVolumeMl: number; // Injected or withdrawn CSF volume (e.g., 1 mL)
  initialIcpMmHg: number; // Baseline ICP
  finalIcpMmHg: number; // ICP immediately after volume change
}

export function calculatePvi(input: PviInput) {
  const { deltaVolumeMl, initialIcpMmHg, finalIcpMmHg } = input;
  if (initialIcpMmHg <= 0 || finalIcpMmHg <= initialIcpMmHg) {
    return {
      valid: false,
      message: 'Los valores de PIC deben ser positivos y la PIC final mayor a la inicial tras inyección de volumen.',
      pviMl: null,
      complianceEstimate: null
    };
  }

  // PVI = deltaV / log10(P_final / P_initial)
  const pviMl = deltaVolumeMl / Math.log10(finalIcpMmHg / initialIcpMmHg);
  // Volume Pressure Response (VPR) = deltaP / deltaV
  const vpr = (finalIcpMmHg - initialIcpMmHg) / deltaVolumeMl;

  let complianceStatus = '';
  if (pviMl < 13) {
    complianceStatus = 'Distensibilidad Craneal Severamente Agotada (PVI < 13 mL). Riesgo crítico de herniación cerebral con mínimos incrementos de volumen.';
  } else if (pviMl <= 25) {
    complianceStatus = 'Distensibilidad Craneal Normal a Moderada (PVI 13-25 mL). Curva de Monro-Kellie compensada.';
  } else {
    complianceStatus = 'Distensibilidad Craneal Alta (> 25 mL).';
  }

  return {
    valid: true,
    pviMl: Math.round(pviMl * 10) / 10,
    volumePressureResponseVpr: Math.round(vpr * 10) / 10,
    complianceStatus,
    reference: 'Marmarou A, et al. Compartmental analysis of compliance and outflow resistance of the cerebrospinal fluid system. J Neurosurg. 1978;48(3):332-344.'
  };
}

// 583: Brain Midline Shift (MLS) on CT (Liao et al., J Neurosurg 2014)
export interface MidlineShiftInput {
  distanceBetweenInnerSkullsCm: number; // A: Distancia entre tablas internas óseas a nivel del foramen de Monro
  distanceFromSkullToSeptumCm: number; // B: Distancia desde la tabla interna del lado del hematoma hasta el septum pellucidum
}

export function calculateMidlineShift(input: MidlineShiftInput) {
  const { distanceBetweenInnerSkullsCm, distanceFromSkullToSeptumCm } = input;
  // MLS = (A / 2) - B (o valor absoluto de la diferencia)
  const theoreticalMidline = distanceBetweenInnerSkullsCm / 2;
  const shiftCm = Math.abs(theoreticalMidline - distanceFromSkullToSeptumCm);
  const shiftMm = shiftCm * 10;

  const requiresSurgicalEvaluation = shiftMm >= 5;

  return {
    shiftMm: Math.round(shiftMm * 10) / 10,
    requiresSurgicalEvaluation,
    surgicalThresholdCrossed: shiftMm >= 5,
    interpretation: shiftMm >= 5
      ? `Desviación Significativa de la Línea Media (${shiftMm.toFixed(1)} mm >= 5 mm). Criterio clásico neuroquirúrgico para evacuación urgente de hematoma / craniectomía descompresiva.`
      : `Desviación leve o moderada (${shiftMm.toFixed(1)} mm < 5 mm). Monitorizar clínicamente y con TAC de control seriada.`,
    reference: 'Liao CC, et al. Computed tomography measurement of midline shift in patients with traumatic brain injury. J Neurosurg. 2014;121(3):743-749.'
  };
}

// 584: Stanford Sleepiness Scale (SSS) (Hoddes et al., Psychophysiology 1973)
export interface SssInput {
  scaleLevel: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export function calculateSss(input: SssInput) {
  const { scaleLevel } = input;
  const descriptions: Record<number, string> = {
    1: 'Completamente despierto, despejado, activo y enérgico.',
    2: 'Capaz de concentrarse; funcionamiento a nivel elevado, pero no al máximo.',
    3: 'Relajado, despierto pero no al máximo de alerta; receptivo pero no activo.',
    4: 'Un poco nublado, decaído; no del todo despierto.',
    5: 'Somnoliento, enlentecido; prefiriendo recostarse; luchando contra el sueño.',
    6: 'Adormilado, mareado de sueño; preferiría dormir; sueño inminente.',
    7: 'Casi dormido; perdiendo la lucha contra el sueño; pensamientos confusos.'
  };

  const isExcessiveSleepiness = scaleLevel >= 4;

  return {
    scaleLevel,
    description: descriptions[scaleLevel],
    isExcessiveSleepiness,
    interpretation: isExcessiveSleepiness
      ? 'Nivel de somnolencia diurna excesiva subjetiva. Evaluar privación crónica de sueño, apnea obstructiva del sueño (SAHOS) o narcolepsia.'
      : 'Estado de alerta diurno normal.',
    reference: 'Hoddes E, et al. Quantification of sleepiness: a new approach. Psychophysiology. 1973;10(4):431-436.'
  };
}

// 585: Cerebral Abscess Prognosis Score (CAS)
export interface CerebralAbscessInput {
  gcsScoreAdmission: number; // <=8 (2), 9-12 (1), 13-15 (0)
  sizeDiameterCm: number; // >3 cm (1)
  intraventricularRupture: boolean; // 2
  immunosuppressed: boolean; // 1
}

export function calculateCerebralAbscess(input: CerebralAbscessInput) {
  let score = 0;
  if (input.gcsScoreAdmission <= 8) score += 2;
  else if (input.gcsScoreAdmission <= 12) score += 1;

  if (input.sizeDiameterCm > 3.0) score += 1;
  if (input.intraventricularRupture) score += 2;
  if (input.immunosuppressed) score += 1;

  let mortality = '';
  if (score <= 1) mortality = 'Bajo Riesgo de Mortalidad (< 10%)';
  else if (score <= 3) mortality = 'Riesgo Moderado (~25% - 40%)';
  else mortality = 'Riesgo Crítico / Ominoso (> 60% - 80%)';

  return {
    score,
    maxScore: 6,
    mortality,
    drainageIndication: input.sizeDiameterCm >= 2.5 || input.gcsScoreAdmission <= 12
      ? 'Aspiración estereotáxica o drenaje quirúrgico indicado para descompresión y aislamiento microbiológico.'
      : 'Manejo médico conservador con antibióticos intravenosos de amplio espectro guiado por imagen.',
    reference: 'Brouwer MC, et al. Brain abscess. N Engl J Med. 2014;371(5):447-456.'
  };
}

// 586: Perimesencephalic Non-Aneurysmal SAH Criteria (van Gijn et al., Lancet 1991)
export interface PerimesencephalicSahInput {
  centerOfBleedingAnteriorToMidbrain: boolean;
  extensionIntoSylvianOrInterhemisphericFissures: boolean; // Must be ABSENT
  frankIntraventricularHemorrhage: boolean; // Must be ABSENT (small sedimentation in horns allowed)
  angioCtNegativeForAneurysm: boolean;
}

export function calculatePerimesencephalicSah(input: PerimesencephalicSahInput) {
  const fulfillsCriteria =
    input.centerOfBleedingAnteriorToMidbrain &&
    !input.extensionIntoSylvianOrInterhemisphericFissures &&
    !input.frankIntraventricularHemorrhage &&
    input.angioCtNegativeForAneurysm;

  return {
    fulfillsCriteria,
    diagnosis: fulfillsCriteria
      ? 'Compatible con Hemorragia Subaracnoidea Perimesencefálica Benigna (No Aneurismática).'
      : 'NO cumple criterios estrictos de HSA Perimesencefálica (Sospecha persistente de etiología aneurismática oculta).',
    prognosis: fulfillsCriteria
      ? 'Pronóstico excelente: Riesgo casi nulo de resangrado (< 1%) y riesgo mínimo de vasoespasmo sintomático.'
      : 'Alto riesgo de patología aneurismática o malformación vascular subyacente. Realizar arteriografía cerebral digital (DSA) de repetición a los 7-14 días.',
    reference: 'Rinkel GJ, et al. Nonaneurysmal perimesencephalic subarachnoid hemorrhage: etiology, natural history, and prognosis. Lancet. 1991;338(8780):1479-1483.'
  };
}

// 587: Rockall Score (Pre- and Post-Endoscopy for Upper GI Bleeding) (Rockall et al., BMJ 1996)
export interface RockallInput {
  ageYears: '<60' | '60-79' | '>=80'; // 0, 1, 2
  shockStatus: 'no_shock' | 'tachycardia' | 'hypotension'; // 0, 1, 2 (Pulse > 100 = 1; SBP < 100 = 2)
  comorbidities: 'none' | 'major' | 'renal_liver_metastatic'; // 0, 2, 3
  endoscopicDiagnosis?: 'mallory_weiss_no_lesion' | 'ulcer_or_erosion' | 'gi_malignancy'; // 0, 1, 2
  stigmataOfBleeding?: 'none_or_dark_spot' | 'blood_clot_active_spurting'; // 0, 2
}

export function calculateRockall(input: RockallInput) {
  let preEndoscopyScore = 0;
  if (input.ageYears === '60-79') preEndoscopyScore += 1;
  else if (input.ageYears === '>=80') preEndoscopyScore += 2;

  if (input.shockStatus === 'tachycardia') preEndoscopyScore += 1;
  else if (input.shockStatus === 'hypotension') preEndoscopyScore += 2;

  if (input.comorbidities === 'major') preEndoscopyScore += 2;
  else if (input.comorbidities === 'renal_liver_metastatic') preEndoscopyScore += 3;

  let totalRockallScore = preEndoscopyScore;
  const isPostEndoscopy = input.endoscopicDiagnosis !== undefined;

  if (isPostEndoscopy) {
    if (input.endoscopicDiagnosis === 'ulcer_or_erosion') totalRockallScore += 1;
    else if (input.endoscopicDiagnosis === 'gi_malignancy') totalRockallScore += 2;

    if (input.stigmataOfBleeding === 'blood_clot_active_spurting') totalRockallScore += 2;
  }

  let mortality = '';
  let rebleedingRisk = '';

  if (totalRockallScore <= 2) {
    mortality = '< 0.5% - 2%';
    rebleedingRisk = '< 5% (Bajo Riesgo)';
  } else if (totalRockallScore <= 4) {
    mortality = '~5% - 8%';
    rebleedingRisk = '~15%';
  } else if (totalRockallScore <= 7) {
    mortality = '~15% - 25%';
    rebleedingRisk = '~30% - 40%';
  } else {
    mortality = '> 35% - 50%';
    rebleedingRisk = '> 50%';
  }

  return {
    preEndoscopyScore,
    totalRockallScore,
    isPostEndoscopy,
    mortality,
    rebleedingRisk,
    reference: 'Rockall TA, et al. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38(3):316-321.'
  };
}

// 588: AIMS65 Score for Acute Upper GI Bleeding (Saltzman et al., Gastrointest Endosc 2011)
export interface Aims65Input {
  albuminLess30G_L: boolean; // A: Albumin < 3.0 g/dL (or 30 g/L)
  inrGreaterThan1_5: boolean; // I: INR > 1.5
  mentalStatusAlteredGcsLess15: boolean; // M: Mental status altered
  systolicBpLess90: boolean; // S: Systolic BP < 90 mmHg
  ageOver65: boolean; // 65: Age > 65 years
}

export function calculateAims65(input: Aims65Input) {
  let score = 0;
  if (input.albuminLess30G_L) score += 1;
  if (input.inrGreaterThan1_5) score += 1;
  if (input.mentalStatusAlteredGcsLess15) score += 1;
  if (input.systolicBpLess90) score += 1;
  if (input.ageOver65) score += 1;

  const mortalityMap: Record<number, string> = {
    0: '0.3%',
    1: '1.2%',
    2: '5.3%',
    3: '10.3%',
    4: '16.5%',
    5: '24.5%'
  };

  const mortalityRate = mortalityMap[score] || '24.5%';

  return {
    score,
    maxScore: 5,
    mortalityRate,
    riskLevel: score >= 2 ? 'Alto Riesgo de Mortalidad / Ingreso en UCI' : 'Bajo Riesgo',
    reference: 'Saltzman JR, et al. A simple risk score accurately predicts in-hospital mortality, length of stay, and cost in patients with upper GI bleeding (AIMS65). Gastrointest Endosc. 2011;74(6):1215-1224.'
  };
}

// 589: Oakland Score for Acute Lower GI Bleeding (Oakland et al., Lancet 2017)
export interface OaklandInput {
  ageYears: number;
  sex: 'male' | 'female';
  previousLgibAdmission: boolean;
  rectalExamFindingBlood: boolean;
  heartRateBpm: number;
  systolicBpMmHg: number;
  hemoglobinG_dL: number;
}

export function calculateOakland(input: OaklandInput) {
  let score = 0;

  // Age: <40: 0, 40-69: 1, >=70: 2
  if (input.ageYears >= 70) score += 2;
  else if (input.ageYears >= 40) score += 1;

  // Sex: Male: 1
  if (input.sex === 'male') score += 1;

  // Previous LGIB: 1
  if (input.previousLgibAdmission) score += 1;

  // Rectal exam: blood 1
  if (input.rectalExamFindingBlood) score += 1;

  // Heart rate: <70: 0, 70-89: 1, 90-109: 2, >=110: 3
  if (input.heartRateBpm >= 110) score += 3;
  else if (input.heartRateBpm >= 90) score += 2;
  else if (input.heartRateBpm >= 70) score += 1;

  // Systolic BP: <90: 5, 90-119: 4, 120-129: 3, 130-159: 2, >=160: 0
  if (input.systolicBpMmHg < 90) score += 5;
  else if (input.systolicBpMmHg <= 119) score += 4;
  else if (input.systolicBpMmHg <= 129) score += 3;
  else if (input.systolicBpMmHg <= 159) score += 2;

  // Hemoglobin: <7: 22, 7-8.9: 17, 9-10.9: 13, 11-12.9: 8, 13-15.9: 4, >=16: 0
  if (input.hemoglobinG_dL < 7) score += 22;
  else if (input.hemoglobinG_dL <= 8.9) score += 17;
  else if (input.hemoglobinG_dL <= 10.9) score += 13;
  else if (input.hemoglobinG_dL <= 12.9) score += 8;
  else if (input.hemoglobinG_dL <= 15.9) score += 4;

  const safeForDischarge = score <= 8;

  return {
    score,
    safeForDischarge,
    probabilitySafeDischarge: safeForDischarge ? '> 95%' : '< 50%',
    recommendation: safeForDischarge
      ? 'Score <= 8: Paciente de bajo riesgo. Candidato a ALTA HOSPITALARIA SEGURA y estudio ambulatorio (colonoscopia programada).'
      : 'Score > 8: Requiere INGRESO HOSPITALARIO para estabilización hemodinámica, transfusión y/o estudio endoscópico/angiográfico urgente.',
    reference: 'Oakland K, et al. Development and validation of a risk score for identification of low-risk patients with acute lower gastrointestinal bleeding suitable for outpatient management. Lancet. 2017;389(10073):1025-1033.'
  };
}

// 590: Truelove and Witts Severity Index in Ulcerative Colitis (Truelove & Witts, BMJ 1955)
export interface TrueloveWittsInput {
  bowelMovementsPerDay: number;
  bloodInStool: 'none_or_intermittent' | 'frequent_or_continuous';
  pulseRateBpm: number; // >90 = severe
  temperatureCelsius: number; // >37.5 or 37.8 = severe
  hemoglobinG_dL: number; // <10.5 = severe (or ESR > 30)
  esrMmH: number; // >30 = severe
}

export function calculateTrueloveWitts(input: TrueloveWittsInput) {
  const { bowelMovementsPerDay, bloodInStool, pulseRateBpm, temperatureCelsius, hemoglobinG_dL, esrMmH } = input;

  const isSevereMovements = bowelMovementsPerDay >= 6;
  const isSevereBlood = bloodInStool === 'frequent_or_continuous';
  const systemicSignsCount =
    (pulseRateBpm > 90 ? 1 : 0) +
    (temperatureCelsius > 37.5 ? 1 : 0) +
    (hemoglobinG_dL < 10.5 ? 1 : 0) +
    (esrMmH > 30 ? 1 : 0);

  let severity = '';
  if (isSevereMovements && isSevereBlood && systemicSignsCount >= 1) {
    severity = 'Brote Grave de Colitis Ulcerosa (Truelove-Witts Grave)';
  } else if (bowelMovementsPerDay <= 4 && bloodInStool === 'none_or_intermittent' && systemicSignsCount === 0) {
    severity = 'Brote Leve de Colitis Ulcerosa';
  } else {
    severity = 'Brote Moderado de Colitis Ulcerosa';
  }

  return {
    severity,
    bowelMovementsPerDay,
    systemicSignsCount,
    action: severity.includes('Grave')
      ? 'Emergencia médica: Ingreso hospitalario, corticoides intravenosos a dosis altas (Metilprednisolona 60 mg/día), descartar megacolon tóxico con radiografía simple y preparar rescate con Infliximab o Ciclosporina al día 3-5 si no responde.'
      : 'Tratamiento con 5-ASA (Mesalazina) tópica/oral o corticoides orales en caso moderado.',
    reference: 'Truelove SC, Witts LJ. Cortisone in ulcerative colitis; final report on a therapeutic trial. Br Med J. 1955;2(4947):1041-1048.'
  };
}

// 591: Complete Mayo Score for Ulcerative Colitis Activity (Schroeder et al., NEJM 1987)
export interface MayoCompleteInput {
  stoolFrequency: 0 | 1 | 2 | 3;
  rectalBleeding: 0 | 1 | 2 | 3;
  endoscopyFindings: 0 | 1 | 2 | 3;
  physicianGlobalAssessment: 0 | 1 | 2 | 3;
}

export function calculateMayoComplete(input: MayoCompleteInput) {
  const totalScore =
    input.stoolFrequency +
    input.rectalBleeding +
    input.endoscopyFindings +
    input.physicianGlobalAssessment;

  let activity = '';
  if (totalScore <= 2) {
    activity = 'Remisión Clínica (Mayo 0-2)';
  } else if (totalScore <= 5) {
    activity = 'Actividad Leve (Mayo 3-5)';
  } else if (totalScore <= 10) {
    activity = 'Actividad Moderada (Mayo 6-10)';
  } else {
    activity = 'Actividad Grave (Mayo 11-12)';
  }

  return {
    totalScore,
    maxScore: 12,
    activity,
    mucosalHealing: input.endoscopyFindings <= 1 ? 'Curación mucosa presente (Endoscopía 0-1)' : 'Sin curación mucosa',
    reference: 'Schroeder KW, et al. Coated oral 5-aminosalicylic acid therapy for mildly to moderately active ulcerative colitis. N Engl J Med. 1987;317(26):1625-1629.'
  };
}

// 592: Partial Mayo Score (Non-Invasive without Endoscopy)
export interface PartialMayoInput {
  stoolFrequency: 0 | 1 | 2 | 3;
  rectalBleeding: 0 | 1 | 2 | 3;
  physicianGlobalAssessment: 0 | 1 | 2 | 3;
}

export function calculatePartialMayo(input: PartialMayoInput) {
  const totalScore = input.stoolFrequency + input.rectalBleeding + input.physicianGlobalAssessment;

  let activity = '';
  if (totalScore <= 1) {
    activity = 'Remisión Clínica (Partial Mayo 0-1)';
  } else if (totalScore <= 4) {
    activity = 'Actividad Leve (Partial Mayo 2-4)';
  } else if (totalScore <= 6) {
    activity = 'Actividad Moderada (Partial Mayo 5-6)';
  } else {
    activity = 'Actividad Grave (Partial Mayo 7-9)';
  }

  return {
    totalScore,
    maxScore: 9,
    activity,
    utility: 'Excelente correlación con el Score Mayo completo para monitorización no invasiva en consultas de seguimiento sin necesidad de endoscopia recurrente.',
    reference: 'Lewis JD, et al. Use of the noninvasive components of the Mayo score to assess clinical response in ulcerative colitis. Inflamm Bowel Dis. 2008;14(12):1660-1666.'
  };
}

// 593: CDAI (Crohn's Disease Activity Index) (Best et al., Gastroenterology 1976)
export interface CdaiInput {
  liquidStoolsSum7Days: number; // x2
  abdominalPainSum7Days: number; // x5 (0-3 each day, sum x 5)
  generalWellBeingSum7Days: number; // x7 (0-4 each day, sum x 7)
  complicationsCount: number; // x20 (arthritis, iritis, erythema nodosum, fistulae, fever >37.8)
  takingOpiatesForDiarrhea: boolean; // x30
  abdominalMass: 'none' | 'questionable' | 'definite'; // 0, 25, 50 (x10)
  hematocritDeviation: number; // (Standard Hct - Patient Hct) x 6 (Standard: 47 men, 42 women)
  weightDeviationPercent: number; // (1 - (weight / standardWeight)) * 100 x 1
}

export function calculateCdai(input: CdaiInput) {
  let massPoints = 0;
  if (input.abdominalMass === 'questionable') massPoints = 25;
  else if (input.abdominalMass === 'definite') massPoints = 50;

  const score =
    input.liquidStoolsSum7Days * 2 +
    input.abdominalPainSum7Days * 5 +
    input.generalWellBeingSum7Days * 7 +
    input.complicationsCount * 20 +
    (input.takingOpiatesForDiarrhea ? 30 : 0) +
    massPoints +
    Math.max(0, input.hematocritDeviation * 6) +
    input.weightDeviationPercent;

  const roundedScore = Math.round(score);

  let diseaseStatus = '';
  if (roundedScore < 150) {
    diseaseStatus = 'Remisión Clínica (CDAI < 150)';
  } else if (roundedScore <= 220) {
    diseaseStatus = 'Enfermedad Levemente Activa (CDAI 150-220)';
  } else if (roundedScore <= 450) {
    diseaseStatus = 'Enfermedad Moderadamente Activa (CDAI 221-450)';
  } else {
    diseaseStatus = 'Enfermedad Severamente Activa (CDAI > 450)';
  }

  return {
    score: roundedScore,
    diseaseStatus,
    reference: 'Best WR, et al. Development of a Crohn\'s disease activity index. National Cooperative Crohn\'s Disease Study. Gastroenterology. 1976;70(3):439-444.'
  };
}

// 594: Harvey-Bradshaw Index (HBI) for Crohn's Disease (Harvey & Bradshaw, Lancet 1980)
export interface HbiInput {
  generalWellBeing: 0 | 1 | 2 | 3 | 4; // 0 very well, 4 terrible
  abdominalPain: 0 | 1 | 2 | 3; // 0 none, 3 severe
  numberOfLiquidStoolsYesterday: number;
  abdominalMass: 'none' | 'dubious' | 'definite' | 'definite_and_tender'; // 0, 1, 2, 3
  complicationsCount: number; // arthralgia, uveitis, erythema nodosum, aphthous ulcers, pyoderma, anal fissure/fistula (1 each)
}

export function calculateHbi(input: HbiInput) {
  let massScore = 0;
  if (input.abdominalMass === 'dubious') massScore = 1;
  else if (input.abdominalMass === 'definite') massScore = 2;
  else if (input.abdominalMass === 'definite_and_tender') massScore = 3;

  const totalScore =
    input.generalWellBeing +
    input.abdominalPain +
    input.numberOfLiquidStoolsYesterday +
    massScore +
    input.complicationsCount;

  let activity = '';
  if (totalScore < 5) {
    activity = 'Remisión Clínica (HBI < 5)';
  } else if (totalScore <= 7) {
    activity = 'Enfermedad Levemente Activa (HBI 5-7)';
  } else if (totalScore <= 16) {
    activity = 'Enfermedad Moderadamente Activa (HBI 8-16)';
  } else {
    activity = 'Enfermedad Severamente Activa (HBI > 16)';
  }

  return {
    totalScore,
    activity,
    advantageOverCdai: 'Basado en datos de un único día previo sin requerir diario de 7 días ni analítica obligatoria.',
    reference: 'Harvey RF, Bradshaw JM. A simple index of Crohn\'s-disease activity. Lancet. 1980;1(8167):514.'
  };
}

// 595: BISAP Score for Acute Pancreatitis (Wu et al., Gut 2008)
export interface BisapInput {
  bunOver25MgDl: boolean; // B: BUN > 25 mg/dL (>8.9 mmol/L)
  impairedMentalStatusGcsLess15: boolean; // I: Impaired mental status
  sirsCriteriaPositive: boolean; // S: SIRS >= 2 criteria
  ageOver60: boolean; // A: Age > 60
  pleuralEffusionPresent: boolean; // P: Pleural effusion
}

export function calculateBisap(input: BisapInput) {
  let score = 0;
  if (input.bunOver25MgDl) score += 1;
  if (input.impairedMentalStatusGcsLess15) score += 1;
  if (input.sirsCriteriaPositive) score += 1;
  if (input.ageOver60) score += 1;
  if (input.pleuralEffusionPresent) score += 1;

  const mortalityMap: Record<number, string> = {
    0: '< 1%',
    1: '< 1%',
    2: '~1.9%',
    3: '~5.3%',
    4: '~12.7%',
    5: '~22%'
  };

  const mortalityRate = mortalityMap[score] || '> 20%';

  return {
    score,
    maxScore: 5,
    mortalityRate,
    riskGroup: score >= 3
      ? 'Alto Riesgo de Pancreatitis Grave y Fallo Orgánico (BISAP >= 3). Considerar ingreso prioritario en UCI.'
      : 'Bajo Riesgo de Complicaciones Graves (BISAP 0-2).',
    reference: 'Wu BU, et al. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698-1703.'
  };
}

// 596: Ranson Criteria for Acute Pancreatitis (Ranson et al., Surg Gynecol Obstet 1974)
export interface RansonInput {
  isBiliaryPancreatitis: boolean;
  // At admission
  ageYears: number; // Non-biliary >55, biliary >70
  wbcCount: number; // Non-biliary >16k, biliary >18k
  glucoseMgDl: number; // Non-biliary >200, biliary >220
  ldhU_L: number; // Non-biliary >350, biliary >400
  astU_L: number; // >250
  // At 48 hours (optional)
  evaluatedAt48h?: boolean;
  hctFallPercent?: number; // >10
  bunRiseMgDl?: number; // >5
  calciumMgDl?: number; // <8.0
  po2MmHg?: number; // Non-biliary <60
  baseDeficitMeqL?: number; // >4 (or >5)
  fluidSequestrationL?: number; // Non-biliary >6 L, biliary >4 L
}

export function calculateRanson(input: RansonInput) {
  let score = 0;
  const isBil = input.isBiliaryPancreatitis;

  // Admission criteria
  if (isBil ? input.ageYears > 70 : input.ageYears > 55) score += 1;
  if (isBil ? input.wbcCount > 18000 : input.wbcCount > 16000) score += 1;
  if (isBil ? input.glucoseMgDl > 220 : input.glucoseMgDl > 200) score += 1;
  if (isBil ? input.ldhU_L > 400 : input.ldhU_L > 350) score += 1;
  if (input.astU_L > 250) score += 1;

  if (input.evaluatedAt48h) {
    if ((input.hctFallPercent ?? 0) > 10) score += 1;
    if ((input.bunRiseMgDl ?? 0) > (isBil ? 2 : 5)) score += 1;
    if ((input.calciumMgDl ?? 10) < 8.0) score += 1;
    if (!isBil && (input.po2MmHg ?? 100) < 60) score += 1;
    if ((input.baseDeficitMeqL ?? 0) > (isBil ? 5 : 4)) score += 1;
    if ((input.fluidSequestrationL ?? 0) > (isBil ? 4 : 6)) score += 1;
  }

  let mortality = '';
  if (score <= 2) mortality = '< 1% - 3%';
  else if (score <= 4) mortality = '~15%';
  else if (score <= 6) mortality = '~40%';
  else mortality = '> 50% - 100%';

  return {
    score,
    evaluatedAt48h: !!input.evaluatedAt48h,
    mortality,
    interpretation: score >= 3
      ? `Pancreatitis Aguda Grave según Criterios de Ranson (${score} criterios positivos, mortalidad estimada ${mortality}).`
      : `Pancreatitis Aguda Leve (${score} criterios, pronóstico favorable).`,
    reference: 'Ranson JH, et al. Prognostic signs and the role of operative management in acute pancreatitis. Surg Gynecol Obstet. 1974;139(1):69-81.'
  };
}

// 597: Revised Atlanta Classification 2012 for Acute Pancreatitis (Banks et al., Gut 2013)
export interface AtlantaClassificationInput {
  hasOrganFailure: boolean; // Shock (SBP < 90), PaO2/FiO2 <= 300, Cr >= 1.9 mg/dL
  organFailureDurationOver48h: boolean;
  hasLocalOrSystemicComplications: boolean; // Necrosis, pseudocyst, exacerbation of comorbidities
}

export function calculateAtlantaClassification(input: AtlantaClassificationInput) {
  const { hasOrganFailure, organFailureDurationOver48h, hasLocalOrSystemicComplications } = input;

  let severityCategory = '';
  let clinicalDescription = '';

  if (hasOrganFailure && organFailureDurationOver48h) {
    severityCategory = 'Pancreatitis Aguda Grave (Severe)';
    clinicalDescription = 'Presencia de FALLO ORGÁNICO PERSISTENTE (> 48 horas). Mortalidad elevada (~35% - 50%). Ingreso obligado en UCI.';
  } else if (hasOrganFailure && !organFailureDurationOver48h) {
    severityCategory = 'Pancreatitis Aguda Moderadamente Grave (Moderately Severe)';
    clinicalDescription = 'Fallo orgánico transitorio (< 48 horas) Y/O complicaciones locales (colecciones peripancreáticas, necrosis) o sistémicas.';
  } else if (!hasOrganFailure && hasLocalOrSystemicComplications) {
    severityCategory = 'Pancreatitis Aguda Moderadamente Grave (Moderately Severe)';
    clinicalDescription = 'Sin fallo orgánico, pero con complicaciones locales (colección fluida, necrosis) o exacerbación de comorbilidad.';
  } else {
    severityCategory = 'Pancreatitis Aguda Leve (Mild)';
    clinicalDescription = 'Ausencia de fallo orgánico y ausencia de complicaciones locales o sistémicas. Resolución habitual en la primera semana.';
  }

  return {
    severityCategory,
    clinicalDescription,
    reference: 'Banks PA, et al. Classification of acute pancreatitis--2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102-111.'
  };
}
