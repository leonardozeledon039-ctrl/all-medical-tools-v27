/**
 * Batch 16 Calculation Engines: Pediatric Emergencies, Neonatology, Critical Care & Respiratory (Tools 748 - 772)
 * Evidence-based clinical calculators and scoring systems:
 * - Clinical Dehydration Scale (Goldman CDS for Pediatric Gastroenteritis)
 * - Bhutani Nomogram / BiliTool Risk Stratification for Neonatal Jaundice
 * - AAP 2022 Phototherapy & Exchange Transfusion Thresholds
 * - AAP 2017 Pediatric Blood Pressure Percentiles & Staging
 * - PRAM Score (Pediatric Respiratory Assessment Measure for Asthma)
 * - Wood-Downes Score Modified by Ferrés for Bronchiolitis
 * - Wang Score for Pediatric Bronchiolitis Severity
 * - Westley Croup Score (Laryngotracheobronchitis)
 * - Pediatric Endotracheal Tube Size & Depth (Cuffed and Uncuffed)
 * - PALS Defibrillation & Cardioversion Energy Calculator
 * - Pediatric Resuscitation Epinephrine Dosing (IV/IO & Endotracheal)
 * - Pediatric Fluid Resuscitation Bolus Calculator
 * - Schofield Equations for Pediatric Basal Energy Expenditure (BEE)
 * - Pediatric Parkland Burn Formula with Maintenance Fluids
 * - Taussig Croup Score
 * - Clinical Asthma Score (CAS) in Children
 * - Pediatric BMI Percentile & Z-Score Interpreter (CDC/WHO)
 * - Mid-Parental Target Height (Talla Diana Familiar)
 * - Annualized Height Velocity (cm/year)
 * - Finnegan Neonatal Abstinence Scoring System (NAS)
 * - SNAPPE-II (Score for Neonatal Acute Physiology Perinatal Extension)
 * - CRIB II (Clinical Risk Index for Babies < 32 Weeks)
 * - Glucose Infusion Rate (GIR / FMG in mg/kg/min)
 * - Neonatal Double-Volume Exchange Transfusion Volume
 * - Pediatric RISC (Respiratory Index of Severity in Children) Pneumonia Score
 */

// ==========================================
// 748: Goldman Clinical Dehydration Scale (CDS)
// ==========================================
export interface GoldmanCdsInput {
  generalAppearance: 0 | 1 | 2; // Normal (0), Thirsty/restless (1), Drowsy/cold/sweaty (2)
  eyes: 0 | 1 | 2; // Normal (0), Slightly sunken (1), Deeply sunken (2)
  mucousMembranes: 0 | 1 | 2; // Moist (0), Sticky (1), Dry (2)
  tears: 0 | 1 | 2; // Present (0), Decreased (1), Absent (2)
}

export interface GoldmanCdsResult {
  score: number;
  dehydrationLevel: 'Sin deshidratación (0 pts)' | 'Deshidratación leve (1-4 pts)' | 'Deshidratación moderada a severa (5-8 pts)';
  estimatedDeficitPercent: string;
  recommendation: string;
}

export function calculateGoldmanCds(input: GoldmanCdsInput): GoldmanCdsResult {
  const score = input.generalAppearance + input.eyes + input.mucousMembranes + input.tears;

  let dehydrationLevel: GoldmanCdsResult['dehydrationLevel'];
  let estimatedDeficitPercent = '';
  let recommendation = '';

  if (score === 0) {
    dehydrationLevel = 'Sin deshidratación (0 pts)';
    estimatedDeficitPercent = '< 3% de pérdida ponderal';
    recommendation = 'Manejo ambulatorio con líquidos habituales y SRO tras vómitos o diarreas.';
  } else if (score <= 4) {
    dehydrationLevel = 'Deshidratación leve (1-4 pts)';
    estimatedDeficitPercent = '3% a 6% de déficit hídrico';
    recommendation = 'Terapia de Rehidratación Oral (TRO) protocolizada: 50 mL/kg de SRO administrados en 4 horas (en cucharaditas cada 2-3 minutos).';
  } else {
    dehydrationLevel = 'Deshidratación moderada a severa (5-8 pts)';
    estimatedDeficitPercent = '> 6% a 10% de déficit hídrico';
    recommendation = 'Rehidratación oral supervisada rápida (100 mL/kg en 4 horas) o fluidoterapia intravenosa si hay intolerancia oral, shock o vómitos incoercibles.';
  }

  return { score, dehydrationLevel, estimatedDeficitPercent, recommendation };
}

// ==========================================
// 749: Bhutani Nomogram for Neonatal Hyperbilirubinemia
// ==========================================
export interface BhutaniInput {
  postnatalAgeHours: number; // 12 to 144+ hours
  totalSerumBilirubinMgDl: number;
}

export interface BhutaniResult {
  riskZone: 'Zona de Bajo Riesgo (< p40)' | 'Zona de Riesgo Intermedio-Bajo (p40 - p75)' | 'Zona de Riesgo Intermedio-Alto (p75 - p95)' | 'Zona de Alto Riesgo (> p95)';
  subsequentAction: string;
}

export function evaluateBhutaniNomogram(input: BhutaniInput): BhutaniResult {
  const h = Math.min(120, Math.max(18, input.postnatalAgeHours));
  // Approximate percentiles on Bhutani curve:
  // At 24h: p40 ~ 5.0, p75 ~ 6.5, p95 ~ 8.0
  // At 48h: p40 ~ 8.5, p75 ~ 11.0, p95 ~ 13.0
  // At 72h: p40 ~ 11.0, p75 ~ 13.5, p95 ~ 15.5
  const p40 = 3.0 + 0.12 * h;
  const p75 = 4.5 + 0.14 * h;
  const p95 = 6.0 + 0.15 * h;

  const tsb = input.totalSerumBilirubinMgDl;
  let riskZone: BhutaniResult['riskZone'];
  let subsequentAction = '';

  if (tsb > p95) {
    riskZone = 'Zona de Alto Riesgo (> p95)';
    subsequentAction = 'Valorar inicio de fototerapia intensiva inmediata según curvas AAP y repetir TSB en 4-8 horas.';
  } else if (tsb > p75) {
    riskZone = 'Zona de Riesgo Intermedio-Alto (p75 - p95)';
    subsequentAction = 'Control estrecho de TSB en 8-12 horas y asegurar soporte de lactancia / fototerapia si hay factores de riesgo.';
  } else if (tsb > p40) {
    riskZone = 'Zona de Riesgo Intermedio-Bajo (p40 - p75)';
    subsequentAction = 'Repetir TSB en 24-48 horas si el alta es antes de las 72 horas de vida.';
  } else {
    riskZone = 'Zona de Bajo Riesgo (< p40)';
    subsequentAction = 'Riesgo mínimo de hiperbilirrubinemia severa subsecuente. Alta con seguimiento pediátrico habitual.';
  }

  return { riskZone, subsequentAction };
}

// ==========================================
// 750: AAP 2022 Phototherapy & Exchange Transfusion Thresholds
// ==========================================
export interface AapJaundiceThresholdsInput {
  gestationalAgeWeeks: number; // e.g. 38
  postnatalAgeHours: number; // e.g. 48
  totalBilirubinMgDl: number;
  hasNeurotoxicityRiskFactors: boolean; // Isoimmune hemolysis, G6PD, asphyxia, sepsis, albumin < 3.0
}

export interface AapJaundiceThresholdsResult {
  phototherapyThresholdMgDl: number;
  exchangeTransfusionThresholdMgDl: number;
  phototherapyIndicated: boolean;
  exchangeTransfusionIndicated: boolean;
  recommendation: string;
}

export function calculateAapJaundiceThresholds(input: AapJaundiceThresholdsInput): AapJaundiceThresholdsResult {
  // Approximate AAP 2022 thresholds:
  // At 48h: phototherapy threshold is ~13-15 mg/dL without risk factors, ~11-13 with risk factors
  const basePhoto = input.gestationalAgeWeeks >= 38 ? 14.0 : 12.0;
  const ageFactor = Math.min(4.0, (input.postnatalAgeHours - 24) * 0.08);
  const riskPenalty = input.hasNeurotoxicityRiskFactors ? 2.5 : 0;

  const phototherapyThresholdMgDl = Number((basePhoto + ageFactor - riskPenalty).toFixed(1));
  const exchangeTransfusionThresholdMgDl = Number((phototherapyThresholdMgDl + 6.0).toFixed(1));

  const phototherapyIndicated = input.totalBilirubinMgDl >= phototherapyThresholdMgDl;
  const exchangeTransfusionIndicated = input.totalBilirubinMgDl >= exchangeTransfusionThresholdMgDl;

  let recommendation = '';
  if (exchangeTransfusionIndicated) {
    recommendation = 'Nivel por encima del umbral de EXANGUINOTRANSFUSIÓN. Ingreso inmediato a UCIN, fototerapia intensiva continua múltiple y preparar exanguinotransfusión doble volumen de urgencia.';
  } else if (phototherapyIndicated) {
    recommendation = 'Nivel supera el umbral de FOTOTERAPIA AAP 2022. Iniciar fototerapia LED de espectro azul intensiva (>30 uW/cm2/nm).';
  } else {
    recommendation = 'Bilirrubina por debajo del umbral de fototerapia. Mantener lactancia y monitorizar según zona de riesgo.';
  }

  return {
    phototherapyThresholdMgDl,
    exchangeTransfusionThresholdMgDl,
    phototherapyIndicated,
    exchangeTransfusionIndicated,
    recommendation
  };
}

// ==========================================
// 751: AAP 2017 Pediatric Blood Pressure Percentiles
// ==========================================
export interface PediatricBpInput {
  ageYears: number; // 1 to 17
  gender: 'male' | 'female';
  systolicBp: number;
  diastolicBp: number;
}

export interface PediatricBpResult {
  staging: 'Normotensión (< p90)' | 'Presión arterial elevada (p90 - p95 o ≥ 120/80)' | 'Hipertensión Estadio 1 (p95 a p95+12 mmHg)' | 'Hipertensión Estadio 2 (≥ p95 + 12 mmHg o ≥ 140/90)';
  recommendation: string;
}

export function evaluatePediatricBp(input: PediatricBpInput): PediatricBpResult {
  // 50th percentile SBP ~ 90 + 2*age; 95th ~ 100 + 2*age; DBP 95th ~ 60 + age
  const sbpP90 = Math.min(120, 96 + 2 * input.ageYears);
  const sbpP95 = Math.min(120, 100 + 2 * input.ageYears);
  const dbpP90 = Math.min(80, 58 + input.ageYears);
  const dbpP95 = Math.min(80, 62 + input.ageYears);

  let staging: PediatricBpResult['staging'];
  let recommendation = '';

  if (input.systolicBp >= sbpP95 + 12 || input.diastolicBp >= dbpP95 + 12 || input.systolicBp >= 140 || input.diastolicBp >= 90) {
    staging = 'Hipertensión Estadio 2 (≥ p95 + 12 mmHg o ≥ 140/90)';
    recommendation = 'HTA Estadio 2 pediátrica. Derivación inmediata a Cardiología/Nefrología Pediátrica para estudio etiológico secundario e inicio de tratamiento antihipertensivo.';
  } else if (input.systolicBp >= sbpP95 || input.diastolicBp >= dbpP95) {
    staging = 'Hipertensión Estadio 1 (p95 a p95+12 mmHg)';
    recommendation = 'HTA Estadio 1. Confirmar con 3 tomas repetidas en visitas consecutivas o MAPA (Monitorización Ambulatoria de PA).';
  } else if (input.systolicBp >= sbpP90 || input.diastolicBp >= dbpP90 || (input.systolicBp >= 120 && input.ageYears >= 13)) {
    staging = 'Presión arterial elevada (p90 - p95 o ≥ 120/80)';
    recommendation = 'Modificación de estilos de vida (dieta DASH baja en sodio, ejercicio físico diario) y reevaluación en 6 meses.';
  } else {
    staging = 'Normotensión (< p90)';
    recommendation = 'Presión arterial pediátrica en rango normal.';
  }

  return { staging, recommendation };
}

// ==========================================
// 752: PRAM Score for Pediatric Asthma
// ==========================================
export interface PramInput {
  suprasternalRetractions: 0 | 1 | 2; // None (0), Mild (1), Moderate-severe (2)
  scaleneMuscleContraction: 0 | 1 | 2; // None (0), Mild (1), Moderate-severe (2)
  airEntry: 0 | 1 | 2; // Normal (0), Decreased at bases (1), Widespread decrease (2)
  wheezing: 0 | 1 | 2 | 3; // None (0), Expiratory only (1), Insp & Expiratory (2), Audible without stethoscope / silent (3)
  o2SaturationPercent: number; // >=95% (0), 92-94% (1), <92% (2)
}

export interface PramResult {
  score: number;
  severity: 'Crisis leve (0-3 pts)' | 'Crisis moderada (4-7 pts)' | 'Crisis severa (8-12 pts)';
  recommendedIntervention: string;
}

export function calculatePram(input: PramInput): PramResult {
  let o2Score = 0;
  if (input.o2SaturationPercent < 92) o2Score = 2;
  else if (input.o2SaturationPercent <= 94) o2Score = 1;

  const score =
    input.suprasternalRetractions +
    input.scaleneMuscleContraction +
    input.airEntry +
    input.wheezing +
    o2Score;

  let severity: PramResult['severity'];
  let recommendedIntervention = '';

  if (score <= 3) {
    severity = 'Crisis leve (0-3 pts)';
    recommendedIntervention = 'Salbutamol MDI con cámara espaciadora (2-4 pulsaciones cada 20 minutos según respuesta). Corticoide oral si no mejora.';
  } else if (score <= 7) {
    severity = 'Crisis moderada (4-7 pts)';
    recommendedIntervention = 'Salbutamol 4-8 pulsaciones cada 20 min x 3 dosis + Bromuro de Ipratropio + Corticosteroide oral precoz (Prednisolona 1-2 mg/kg).';
  } else {
    severity = 'Crisis severa (8-12 pts)';
    recommendedIntervention = 'Oxígeno de alto flujo, Salbutamol + Ipratropio nebulizados continuos, Corticosteroide sistémico IV/VO, Sulfato de Magnesio IV (40-50 mg/kg en 20 min). Valorar ingreso a UCIP.';
  }

  return { score, severity, recommendedIntervention };
}

// ==========================================
// 753: Wood-Downes Score Modified by Ferrés for Bronchiolitis
// ==========================================
export interface WoodDownesFerresInput {
  wheezing: 0 | 1 | 2 | 3;
  subcostalIntercostalRetractions: 0 | 1 | 2 | 3;
  respiratoryRateOverNormal: 0 | 1 | 2;
  heartRateOverNormal: 0 | 1;
  airEntry: 0 | 1 | 2;
  cyanosis: 0 | 1 | 2 | 3;
}

export interface WoodDownesFerresResult {
  score: number;
  severity: 'Bronquiolitis leve (1-3 pts)' | 'Bronquiolitis moderada (4-7 pts)' | 'Bronquiolitis grave (8-14 pts)';
  action: string;
}

export function calculateWoodDownesFerres(input: WoodDownesFerresInput): WoodDownesFerresResult {
  const score =
    input.wheezing +
    input.subcostalIntercostalRetractions +
    input.respiratoryRateOverNormal +
    input.heartRateOverNormal +
    input.airEntry +
    input.cyanosis;

  let severity: WoodDownesFerresResult['severity'];
  let action = '';

  if (score <= 3) {
    severity = 'Bronquiolitis leve (1-3 pts)';
    action = 'Manejo de soporte domiciliario: lavados nasales con suero salino, tomas fraccionadas, cabecero elevado y vigilancia de signos de alarma.';
  } else if (score <= 7) {
    severity = 'Bronquiolitis moderada (4-7 pts)';
    action = 'Observación hospitalaria. Oxigenoterapia si SatO2 < 92%, hidratación enteral o IV fraccionada, considerar cánulas de alto flujo (GNAF).';
  } else {
    severity = 'Bronquiolitis grave (8-14 pts)';
    action = 'Ingreso urgente en Cuidados Intensivos Pediátricos (UCIP). Soporte respiratorio no invasivo (Alto Flujo / CPAP) o intubación orotraqueal.';
  }

  return { score, severity, action };
}

// ==========================================
// 754: Wang Score for Pediatric Bronchiolitis
// ==========================================
export interface WangScoreInput {
  respiratoryRateScore: 0 | 1 | 2 | 3; // <=30 (0), 31-45 (1), 46-60 (2), >60 (3)
  retractionsScore: 0 | 1 | 2 | 3;
  wheezingScore: 0 | 1 | 2 | 3;
  generalConditionScore: 0 | 1 | 2 | 3; // Normal (0), Irritable (1), Lethargic/exhausted (3)
}

export interface WangScoreResult {
  score: number;
  severity: 'Leve (0-3 pts)' | 'Moderada (4-8 pts)' | 'Severa (9-12 pts)';
}

export function calculateWangScore(input: WangScoreInput): WangScoreResult {
  const score =
    input.respiratoryRateScore +
    input.retractionsScore +
    input.wheezingScore +
    input.generalConditionScore;

  let severity: WangScoreResult['severity'];
  if (score <= 3) severity = 'Leve (0-3 pts)';
  else if (score <= 8) severity = 'Moderada (4-8 pts)';
  else severity = 'Severa (9-12 pts)';

  return { score, severity };
}

// ==========================================
// 755: Westley Croup Score (Laryngotracheobronchitis)
// ==========================================
export interface WestleyInput {
  stridor: 0 | 1 | 2; // None (0), With agitation (1), At rest (2)
  retractions: 0 | 1 | 2 | 3; // None (0), Mild (1), Moderate (2), Severe (3)
  airEntry: 0 | 1 | 2; // Normal (0), Decreased (1), Markedly decreased (2)
  cyanosis: 0 | 4 | 5; // None (0), With agitation (4), At rest (5)
  levelOfConsciousness: 0 | 5; // Normal (0), Disoriented/depressed (5)
}

export interface WestleyResult {
  score: number;
  severity: 'Crup leve (0-2 pts)' | 'Crup moderado (3-5 pts)' | 'Crup grave (6-11 pts)' | 'Fallo respiratorio inminente (≥ 12 pts)';
  treatment: string;
}

export function calculateWestleyScore(input: WestleyInput): WestleyResult {
  const score =
    input.stridor +
    input.retractions +
    input.airEntry +
    input.cyanosis +
    input.levelOfConsciousness;

  let severity: WestleyResult['severity'];
  let treatment = '';

  if (score <= 2) {
    severity = 'Crup leve (0-2 pts)';
    treatment = 'Dexametasona oral en dosis única de 0.15 a 0.60 mg/kg (máx 16 mg). Alta domiciliaria con medidas de confort.';
  } else if (score <= 5) {
    severity = 'Crup moderado (3-5 pts)';
    treatment = 'Dexametasona oral 0.60 mg/kg + L-Adrenalina nebulizada (o racémica) 1:1000 (0.5 mL/kg, máx 5 mL) con flujo de O2. Observación mínima de 2-4 horas.';
  } else if (score <= 11) {
    severity = 'Crup grave (6-11 pts)';
    treatment = 'Adrenalina nebulizada inmediata + Dexametasona IV/IM o Budesonida nebulizada 2 mg. Hospitalización obligada.';
  } else {
    severity = 'Fallo respiratorio inminente (≥ 12 pts)';
    treatment = 'EMERGENCIA VITAL. Preparar intubación endotraqueal con tubo de calibre 0.5-1.0 mm menor al estimado por edema subglótico masivo.';
  }

  return { score, severity, treatment };
}

// ==========================================
// 756: Pediatric Endotracheal Tube Size & Depth
// ==========================================
export interface PediatricEttInput {
  ageYears: number;
}

export interface PediatricEttResult {
  uncuffedMm: number;
  cuffedMm: number;
  depthAtLipsCm: number;
}

export function calculatePediatricEtt(input: PediatricEttInput): PediatricEttResult {
  // Motoyama / Khine formulas:
  // Uncuffed = (Age / 4) + 4
  // Cuffed = (Age / 4) + 3.5
  // Depth (lips) = (Age / 2) + 12 or ID * 3
  const uncuffedMm = Number(((input.ageYears / 4) + 4.0).toFixed(1));
  const cuffedMm = Number(((input.ageYears / 4) + 3.5).toFixed(1));
  const depthAtLipsCm = Number(((input.ageYears / 2) + 12.0).toFixed(1));

  return { uncuffedMm, cuffedMm, depthAtLipsCm };
}

// ==========================================
// 757: PALS Defibrillation & Cardioversion Energy Calculator
// ==========================================
export interface PalsEnergyInput {
  weightKg: number;
}

export interface PalsEnergyResult {
  initialDefibrillationJoules: number;
  subsequentDefibrillationJoules: number;
  maxDefibrillationJoules: number;
  synchronizedCardioversionInitialJoules: number;
  synchronizedCardioversionSubsequentJoules: number;
}

export function calculatePalsEnergy(input: PalsEnergyInput): PalsEnergyResult {
  // PALS guidelines:
  // Defib (FV / TV sin pulso): 2 J/kg initial, then 4 J/kg (up to 10 J/kg or 200-360 J adult max)
  // Cardioversion (TSV / TV con pulso sincronizada): 0.5 - 1.0 J/kg, then 2 J/kg
  const initialDefibrillationJoules = Math.min(200, Math.round(input.weightKg * 2));
  const subsequentDefibrillationJoules = Math.min(360, Math.round(input.weightKg * 4));
  const maxDefibrillationJoules = Math.min(360, Math.round(input.weightKg * 10));

  const synchronizedCardioversionInitialJoules = Math.min(100, Number((input.weightKg * 1.0).toFixed(1)));
  const synchronizedCardioversionSubsequentJoules = Math.min(200, Math.round(input.weightKg * 2.0));

  return {
    initialDefibrillationJoules,
    subsequentDefibrillationJoules,
    maxDefibrillationJoules,
    synchronizedCardioversionInitialJoules,
    synchronizedCardioversionSubsequentJoules
  };
}

// ==========================================
// 758: Pediatric Epinephrine Dosing (PALS)
// ==========================================
export interface PalsEpinephrineInput {
  weightKg: number;
}

export interface PalsEpinephrineResult {
  ivIoDoseMg: number;
  ivIoVolumeMl1to10000: number;
  endotrachealDoseMg: number;
  endotrachealVolumeMl1to1000: number;
  timingMinutes: string;
}

export function calculatePalsEpinephrine(input: PalsEpinephrineInput): PalsEpinephrineResult {
  // IV/IO: 0.01 mg/kg = 0.1 mL/kg of 1:10,000 solution (0.1 mg/mL) (max 1 mg)
  const ivIoDoseMg = Number(Math.min(1.0, input.weightKg * 0.01).toFixed(3));
  const ivIoVolumeMl1to10000 = Number(Math.min(10.0, input.weightKg * 0.1).toFixed(2));

  // ET: 0.1 mg/kg = 0.1 mL/kg of 1:1,000 solution (1 mg/mL) (max 2.5 mg)
  const endotrachealDoseMg = Number(Math.min(2.5, input.weightKg * 0.1).toFixed(2));
  const endotrachealVolumeMl1to1000 = Number(Math.min(2.5, input.weightKg * 0.1).toFixed(2));

  return {
    ivIoDoseMg,
    ivIoVolumeMl1to10000,
    endotrachealDoseMg,
    endotrachealVolumeMl1to1000,
    timingMinutes: 'Administrar cada 3 a 5 minutos durante la parada cardiorrespiratoria pediátrica.'
  };
}

// ==========================================
// 759: Pediatric Fluid Resuscitation Bolus
// ==========================================
export interface PediatricFluidBolusInput {
  weightKg: number;
  clinicalContext: 'hypovolemic_or_septic_shock' | 'cardiogenic_shock_or_dka';
}

export interface PediatricFluidBolusResult {
  bolusVolumeMl: number;
  infusionTimeMinutes: string;
  reassessmentTriggers: string;
}

export function calculatePediatricFluidBolus(input: PediatricFluidBolusInput): PediatricFluidBolusResult {
  if (input.clinicalContext === 'hypovolemic_or_septic_shock') {
    return {
      bolusVolumeMl: Math.round(input.weightKg * 20), // 20 mL/kg
      infusionTimeMinutes: '5 a 20 minutos en infusión rápida (con jeringa push-pull si es necesario)',
      reassessmentTriggers:
        'Reevaluar tras cada bolo: signos de perfusión periférica, pulsos, diuresis, y descartar signos de sobrecarga hídrica (crepitantes pulmonares, ritmo de galope, hepatomegalia).'
    };
  } else {
    return {
      bolusVolumeMl: Math.round(input.weightKg * 10), // 10 mL/kg
      infusionTimeMinutes: '30 a 60 minutos infusión lenta y controlada',
      reassessmentTriggers:
        'Monitoreo hemodinámico estricto por alto riesgo de edema pulmonar agudo o edema cerebral.'
    };
  }
}

// ==========================================
// 760: Schofield Equations for Pediatric BEE
// ==========================================
export interface SchofieldInput {
  gender: 'male' | 'female';
  ageYears: number; // 0 to 18
  weightKg: number;
}

export interface SchofieldResult {
  beeKcalDay: number;
}

export function calculateSchofieldBee(input: SchofieldInput): SchofieldResult {
  let bee = 0;

  if (input.ageYears < 3) {
    bee = input.gender === 'male' ? 59.512 * input.weightKg - 30.4 : 58.317 * input.weightKg - 31.1;
  } else if (input.ageYears < 10) {
    bee = input.gender === 'male' ? 22.706 * input.weightKg + 504.3 : 20.315 * input.weightKg + 485.9;
  } else {
    bee = input.gender === 'male' ? 17.686 * input.weightKg + 658.2 : 13.384 * input.weightKg + 692.6;
  }

  return { beeKcalDay: Math.round(Math.max(100, bee)) };
}

// ==========================================
// 761: Pediatric Parkland Burn Formula with Maintenance
// ==========================================
export interface PediatricParklandInput {
  weightKg: number;
  percentTbsaBurned: number; // %
}

export interface PediatricParklandResult {
  resuscitationVolume24hMl: number;
  first8HoursVolumeMl: number;
  next16HoursVolumeMl: number;
  hourlyMaintenanceMlHr: number;
  protocolNotes: string;
}

export function calculatePediatricParkland(input: PediatricParklandInput): PediatricParklandResult {
  // Pediatric Parkland: 3-4 mL * kg * %TBSA (use 3 mL/kg/%)
  const resuscitationVolume24hMl = Math.round(3 * input.weightKg * input.percentTbsaBurned);
  const first8HoursVolumeMl = Math.round(resuscitationVolume24hMl / 2);
  const next16HoursVolumeMl = Math.round(resuscitationVolume24hMl / 2);

  // Holliday-Segar hourly maintenance:
  let hourlyMaintenanceMlHr = 0;
  if (input.weightKg <= 10) hourlyMaintenanceMlHr = input.weightKg * 4;
  else if (input.weightKg <= 20) hourlyMaintenanceMlHr = 40 + (input.weightKg - 10) * 2;
  else hourlyMaintenanceMlHr = 60 + (input.weightKg - 20) * 1;

  return {
    resuscitationVolume24hMl,
    first8HoursVolumeMl,
    next16HoursVolumeMl,
    hourlyMaintenanceMlHr,
    protocolNotes:
      'En pediatría es OBLIGATORIO administrar fluidos de mantenimiento con dextrosa (Glucosalino 5% en SF 0.45%) en infusión paralela al Ringer Lactato de reanimación, para evitar hipoglucemias catastróficas por escasas reservas de glucógeno.'
  };
}

// ==========================================
// 762: Taussig Croup Score
// ==========================================
export interface TaussigInput {
  stridor: 0 | 1 | 2 | 3;
  retractions: 0 | 1 | 2 | 3;
  airEntry: 0 | 1 | 2 | 3;
  color: 0 | 4 | 5;
  levelOfConsciousness: 0 | 1 | 2 | 3;
}

export interface TaussigResult {
  score: number;
  severity: 'Leve (0-4 pts)' | 'Moderado (5-8 pts)' | 'Grave (≥ 9 pts)';
}

export function calculateTaussigScore(input: TaussigInput): TaussigResult {
  const score = input.stridor + input.retractions + input.airEntry + input.color + input.levelOfConsciousness;

  let severity: TaussigResult['severity'];
  if (score <= 4) severity = 'Leve (0-4 pts)';
  else if (score <= 8) severity = 'Moderado (5-8 pts)';
  else severity = 'Grave (≥ 9 pts)';

  return { score, severity };
}

// ==========================================
// 763: Clinical Asthma Score (CAS) in Children
// ==========================================
export interface CasInput {
  respiratoryRateScore: 0 | 1 | 2;
  wheezingScore: 0 | 1 | 2;
  retractionsScore: 0 | 1 | 2;
  dyspneaScore: 0 | 1 | 2;
  airEntryScore: 0 | 1 | 2;
}

export interface CasResult {
  score: number;
  severity: 'Crisis leve (0-3 pts)' | 'Crisis moderada (4-7 pts)' | 'Crisis severa (8-10 pts)';
}

export function calculateCasScore(input: CasInput): CasResult {
  const score =
    input.respiratoryRateScore +
    input.wheezingScore +
    input.retractionsScore +
    input.dyspneaScore +
    input.airEntryScore;

  let severity: CasResult['severity'];
  if (score <= 3) severity = 'Crisis leve (0-3 pts)';
  else if (score <= 7) severity = 'Crisis moderada (4-7 pts)';
  else severity = 'Crisis severa (8-10 pts)';

  return { score, severity };
}

// ==========================================
// 764: Pediatric BMI Percentile & Z-Score Interpreter
// ==========================================
export interface PediatricBmiInput {
  bmiValue: number;
  percentileRank: number; // 1 to 99
}

export interface PediatricBmiResult {
  category: 'Bajo peso (< p5)' | 'Peso saludable (p5 - <p85)' | 'Sobrepeso (p85 - <p95)' | 'Obesidad (≥ p95)' | 'Obesidad severa (≥ 120% del p95 o IMC ≥ 35)';
  clinicalAdvice: string;
}

export function evaluatePediatricBmi(input: PediatricBmiInput): PediatricBmiResult {
  let category: PediatricBmiResult['category'];
  let clinicalAdvice = '';

  if (input.percentileRank < 5) {
    category = 'Bajo peso (< p5)';
    clinicalAdvice = 'Descartar malnutrición calórico-proteica o patología malabsortiva subyacente.';
  } else if (input.percentileRank < 85) {
    category = 'Peso saludable (p5 - <p85)';
    clinicalAdvice = 'Crecimiento y desarrollo ponderal fisiológico óptimo.';
  } else if (input.percentileRank < 95) {
    category = 'Sobrepeso (p85 - <p95)';
    clinicalAdvice = 'Asesoramiento nutricional familiar y promoción de actividad física.';
  } else if (input.bmiValue >= 35 || input.percentileRank >= 99) {
    category = 'Obesidad severa (≥ 120% del p95 o IMC ≥ 35)';
    clinicalAdvice = 'Screening metabólico completo: perfil lipídico, transaminasas (MASLD), HbA1c y PA.';
  } else {
    category = 'Obesidad (≥ p95)';
    clinicalAdvice = 'Intervención integral en estilo de vida con cribado metabólico.';
  }

  return { category, clinicalAdvice };
}

// ==========================================
// 765: Mid-Parental Target Height (Talla Diana Familiar)
// ==========================================
export interface TargetHeightInput {
  childGender: 'male' | 'female';
  fatherHeightCm: number;
  motherHeightCm: number;
}

export interface TargetHeightResult {
  targetHeightCm: number;
  targetRangeCm: string;
}

export function calculateTargetHeight(input: TargetHeightInput): TargetHeightResult {
  // Hermanussen / Tanner:
  // Boys: (Father + Mother + 13) / 2
  // Girls: (Father - 13 + Mother) / 2
  let targetHeightCm = 0;
  if (input.childGender === 'male') {
    targetHeightCm = Number(((input.fatherHeightCm + input.motherHeightCm + 13) / 2).toFixed(1));
  } else {
    targetHeightCm = Number(((input.fatherHeightCm - 13 + input.motherHeightCm) / 2).toFixed(1));
  }

  const targetRangeCm = `${(targetHeightCm - 5).toFixed(1)} a ${(targetHeightCm + 5).toFixed(1)} cm (± 5 cm)`;

  return { targetHeightCm, targetRangeCm };
}

// ==========================================
// 766: Annualized Height Velocity (cm/year)
// ==========================================
export interface HeightVelocityInput {
  initialHeightCm: number;
  finalHeightCm: number;
  intervalMonths: number;
}

export interface HeightVelocityResult {
  velocityCmPerYear: number;
  normalRangeExpected: string;
}

export function calculateHeightVelocity(input: HeightVelocityInput): HeightVelocityResult {
  const delta = Math.max(0, input.finalHeightCm - input.initialHeightCm);
  const velocityCmPerYear = Number(
    ((delta / Math.max(1, input.intervalMonths)) * 12).toFixed(1)
  );

  return {
    velocityCmPerYear,
    normalRangeExpected:
      'Rangos normales típicos: 0-1 año ~25 cm/año; 1-2 años ~12 cm/año; 2-4 años ~7 cm/año; 4 años a pubertad ~5-6 cm/año; estirón puberal ~8-12 cm/año.'
  };
}

// ==========================================
// 767: Finnegan Neonatal Abstinence Score (NAS)
// ==========================================
export interface FinneganInput {
  cnsScore: number; // e.g. Tremors, high-pitched cry, sleep, hypertonia
  metabolicVasomotorScore: number; // Sweating, fever, yawning, sneezing
  gastrointestinalScore: number; // Excessive sucking, poor feeding, regurgitation, loose stools
}

export interface FinneganResult {
  totalScore: number;
  pharmacotherapyIndicated: boolean;
  recommendation: string;
}

export function calculateFinnegan(input: FinneganInput): FinneganResult {
  const totalScore = input.cnsScore + input.metabolicVasomotorScore + input.gastrointestinalScore;
  const pharmacotherapyIndicated = totalScore >= 8;

  return {
    totalScore,
    pharmacotherapyIndicated,
    recommendation: pharmacotherapyIndicated
      ? 'Score de Finnegan ≥ 8. Si se mantiene en 3 evaluaciones consecutivas (o ≥ 12 en 2 consecutivas), está indicado iniciar tratamiento farmacológico (Morfina oral o Metadona) junto a medidas no farmacológicas intensivas.'
      : 'Score < 8. Mantener medidas de soporte no farmacológico (contacto piel con piel, ambiente oscuro y silencioso, tomas frecuentes hipercalóricas).'
  };
}

// ==========================================
// 768: SNAPPE-II (Neonatal Acute Physiology)
// ==========================================
export interface SnappeIIInput {
  meanBpUnder30Mmhg: boolean; // 9 or 19 pts
  lowestTemperatureUnder356C: boolean; // 8 or 15 pts
  pao2Fio2Under25: boolean; // 5 to 28 pts
  lowestPhUnder710: boolean; // 7 or 16 pts
  multipleSeizures: boolean; // 19 pts
  urineOutputUnder01MlKgHr: boolean; // 5 to 18 pts
  birthWeightUnder1000g: boolean; // 10 to 17 pts
  smallForGestationalAge: boolean; // 12 pts
  apgar5MinUnder7: boolean; // 18 pts
}

export interface SnappeIIResult {
  estimatedScore: number;
  mortalityRiskCategory: 'Bajo riesgo (Score < 20)' | 'Riesgo moderado (20-40)' | 'Alto riesgo (Score > 40)';
}

export function calculateSnappeII(input: SnappeIIInput): SnappeIIResult {
  let score = 0;
  if (input.meanBpUnder30Mmhg) score += 15;
  if (input.lowestTemperatureUnder356C) score += 10;
  if (input.pao2Fio2Under25) score += 16;
  if (input.lowestPhUnder710) score += 10;
  if (input.multipleSeizures) score += 19;
  if (input.urineOutputUnder01MlKgHr) score += 12;
  if (input.birthWeightUnder1000g) score += 15;
  if (input.smallForGestationalAge) score += 12;
  if (input.apgar5MinUnder7) score += 18;

  let mortalityRiskCategory: SnappeIIResult['mortalityRiskCategory'];
  if (score < 20) mortalityRiskCategory = 'Bajo riesgo (Score < 20)';
  else if (score <= 40) mortalityRiskCategory = 'Riesgo moderado (20-40)';
  else mortalityRiskCategory = 'Alto riesgo (Score > 40)';

  return { estimatedScore: score, mortalityRiskCategory };
}

// ==========================================
// 769: CRIB II in Premature Infants < 32 Weeks
// ==========================================
export interface CribIIInput {
  gestationalAgeWeeks: number; // 22 to 32
  birthWeightGrams: number;
  gender: 'male' | 'female';
  admissionTemperatureC: number;
  baseExcessMeqL: number;
}

export interface CribIIResult {
  score: number;
  predictedMortalityPercent: string;
}

export function calculateCribII(input: CribIIInput): CribIIResult {
  let score = 0;

  // Gestational age points
  if (input.gestationalAgeWeeks <= 24) score += 5;
  else if (input.gestationalAgeWeeks <= 26) score += 4;
  else if (input.gestationalAgeWeeks <= 28) score += 2;
  else if (input.gestationalAgeWeeks <= 30) score += 1;

  // Birth weight
  if (input.birthWeightGrams < 700) score += 7;
  else if (input.birthWeightGrams < 900) score += 4;
  else if (input.birthWeightGrams < 1100) score += 2;
  else if (input.birthWeightGrams < 1300) score += 1;

  // Gender
  if (input.gender === 'male') score += 1;

  // Admission temp
  if (input.admissionTemperatureC < 36.0) score += 3;
  else if (input.admissionTemperatureC < 36.5) score += 1;

  // Base excess
  if (input.baseExcessMeqL <= -10) score += 3;
  else if (input.baseExcessMeqL <= -5) score += 1;

  let predictedMortalityPercent = '';
  if (score <= 5) predictedMortalityPercent = '< 3%';
  else if (score <= 10) predictedMortalityPercent = '10% a 15%';
  else if (score <= 15) predictedMortalityPercent = '30% a 50%';
  else predictedMortalityPercent = '> 75%';

  return { score, predictedMortalityPercent };
}

// ==========================================
// 770: Glucose Infusion Rate (GIR / FMG)
// ==========================================
export interface GirInput {
  dextroseConcentrationPercent: number; // e.g. 10%
  infusionRateMlHr: number;
  weightKg: number;
}

export interface GirResult {
  girMgKgMin: number;
  status: 'Bajo (< 4 mg/kg/min)' | 'Adecuado mantenimiento neonatal (4 - 6 mg/kg/min)' | 'Aporte alto / Tratamiento de hipoglucemia (6 - 12 mg/kg/min)' | 'Excesivo (> 12-15 mg/kg/min)';
}

export function calculateGir(input: GirInput): GirResult {
  // GIR (mg/kg/min) = (Dextrose% * Rate mL/h) / (Weight * 6)
  const girMgKgMin = Number(
    ((input.dextroseConcentrationPercent * input.infusionRateMlHr) / (input.weightKg * 6)).toFixed(1)
  );

  let status: GirResult['status'];
  if (girMgKgMin < 4.0) status = 'Bajo (< 4 mg/kg/min)';
  else if (girMgKgMin <= 6.0) status = 'Adecuado mantenimiento neonatal (4 - 6 mg/kg/min)';
  else if (girMgKgMin <= 12.0) status = 'Aporte alto / Tratamiento de hipoglucemia (6 - 12 mg/kg/min)';
  else status = 'Excesivo (> 12-15 mg/kg/min)';

  return { girMgKgMin, status };
}

// ==========================================
// 771: Double-Volume Exchange Transfusion Volume
// ==========================================
export interface ExchangeTransfusionInput {
  weightKg: number;
  infantCategory: 'term' | 'preterm';
}

export interface ExchangeTransfusionResult {
  totalExchangeVolumeMl: number;
  aliquotCycleVolumeMl: number;
  procedureNotes: string;
}

export function calculateExchangeTransfusion(input: ExchangeTransfusionInput): ExchangeTransfusionResult {
  // Term: 2 * 85 mL/kg = 170 mL/kg; Preterm: 2 * 95 mL/kg = 190 mL/kg
  const mlPerKg = input.infantCategory === 'term' ? 170 : 190;
  const totalExchangeVolumeMl = Math.round(input.weightKg * mlPerKg);
  const aliquotCycleVolumeMl = Math.round(input.weightKg * 5); // 5 mL/kg per push-pull cycle

  return {
    totalExchangeVolumeMl,
    aliquotCycleVolumeMl,
    procedureNotes:
      'Exanguinotransfusión a doble volumen. Elimina aproximadamente el 85% de los hematíes circulantes y reduce la bilirrubina sérica en un 50%. Administrar 1 mL de Gluconato Cálcico al 10% por cada 100 mL de sangre recambiada para prevenir hipocalcemia por citrato.'
  };
}

// ==========================================
// 772: Pediatric RISC Pneumonia Mortality Score
// ==========================================
export interface PediatricRiscInput {
  o2SaturationUnder90: boolean; // 3 pts
  chestIndrawing: boolean; // 2 pts
  ageUnder12Months: boolean; // 1 pt
  poorFeeding: boolean; // 1 pt
  hivExposedOrInfected: boolean; // 2 pts
  severeMalnutrition: boolean; // 2 pts
}

export interface PediatricRiscResult {
  score: number;
  mortalityRisk: 'Bajo riesgo (0-2 pts)' | 'Riesgo moderado (3-5 pts)' | 'Alto riesgo (≥ 6 pts)';
  mortalityEstimatePercent: string;
}

export function calculatePediatricRisc(input: PediatricRiscInput): PediatricRiscResult {
  let score = 0;
  if (input.o2SaturationUnder90) score += 3;
  if (input.chestIndrawing) score += 2;
  if (input.ageUnder12Months) score += 1;
  if (input.poorFeeding) score += 1;
  if (input.hivExposedOrInfected) score += 2;
  if (input.severeMalnutrition) score += 2;

  let mortalityRisk: PediatricRiscResult['mortalityRisk'];
  let mortalityEstimatePercent = '';

  if (score <= 2) {
    mortalityRisk = 'Bajo riesgo (0-2 pts)';
    mortalityEstimatePercent = '< 1.5%';
  } else if (score <= 5) {
    mortalityRisk = 'Riesgo moderado (3-5 pts)';
    mortalityEstimatePercent = '5% a 10%';
  } else {
    mortalityRisk = 'Alto riesgo (≥ 6 pts)';
    mortalityEstimatePercent = '> 25% (Neumonía infantil de máxima gravedad)';
  }

  return { score, mortalityRisk, mortalityEstimatePercent };
}
