/**
 * Batch 12 Calculation Engines: Infectious Diseases, Sepsis, Meningitis & Critical Care (Tools 648 - 672)
 * Evidence-based clinical calculators and scoring systems:
 * - C. difficile Infection Severity Score (IDSA/SHEA 2021)
 * - Isolated SOFA Components (Neurologic, Coagulation, Cardiovascular)
 * - CRB-65 Pneumonia Score for Primary Care
 * - Kocher Criteria for Pediatric Septic Arthritis
 * - Newman & Cerdas Criteria for Pediatric Septic Arthritis
 * - MEDS Score (Mortality in Emergency Department Sepsis)
 * - Aminoglycoside Adjusted Dosing Weight in Obesity
 * - Surgical Antibiotic Prophylaxis Decision Algorithm
 * - CIED-Infection Risk Score (Cardiovascular Implantable Electronic Devices)
 * - Adult Bacterial Meningitis Prognostic Score
 * - CSF to Blood Glucose Ratio (Glucorraquia / Glucemia)
 * - CSF Protein & Lactate Meningitis Diagnostic Engine
 * - Pulmonary Tuberculosis Suspicion Index
 * - WHO 2009 Dengue Severity Classification
 * - Dengue Rehydration Fluid Calculation (Warning Signs)
 * - Pneumocystis jirovecii (PJP) Severity & Steroid Indication
 * - C. difficile Recurrence Prediction Score
 * - Monocyte HLA-DR (mHLA-DR) Sepsis Immunoparalysis Estimator
 * - Febrile UTI Bacteremia Prediction Score
 * - Pseudomonas aeruginosa Risk in COPD / Bronchiectasis
 * - Candida Score in Non-Neutropenic Critically Ill Patients (León et al.)
 * - Candida Colonization Index (Pittet Index)
 * - Acyclovir Dosing in Herpes Encephalitis (Renal & Weight Adjusted)
 * - Aspiration Pneumonia Risk Score (Marik et al.)
 * - Surviving Sepsis Campaign Hour-1 Bundle Compliance Engine
 */

// ==========================================
// 648: C. difficile Infection Severity Score (IDSA / SHEA 2021)
// ==========================================
export interface CdiffSeverityInput {
  wbcCount: number; // /uL
  serumCreatinineMgDl: number; // mg/dL
  baselineCreatinineMgDl?: number;
  hypotensionOrShock: boolean;
  ileusOrToxicMegacolon: boolean;
}

export interface CdiffSeverityResult {
  severity: 'No severa' | 'Severa' | 'Fulminante';
  recommendedTreatment: string;
}

export function calculateCdiffSeverity(input: CdiffSeverityInput): CdiffSeverityResult {
  if (input.hypotensionOrShock || input.ileusOrToxicMegacolon) {
    return {
      severity: 'Fulminante',
      recommendedTreatment:
        'Vancomicina oral 500 mg c/6h (vía SNG o enemas de retención si hay íleo) + Metronidazol IV 500 mg c/8h. Valoración quirúrgica inmediata para colectomía subtotal o ileostomía en asa divergente.'
    };
  }

  const isSevere =
    input.wbcCount >= 15000 ||
    input.serumCreatinineMgDl >= 1.5 ||
    (input.baselineCreatinineMgDl && input.serumCreatinineMgDl >= 1.5 * input.baselineCreatinineMgDl);

  if (isSevere) {
    return {
      severity: 'Severa',
      recommendedTreatment:
        'Fidaxomicina 200 mg VO c/12h por 10 días (de elección) o Vancomicina 125 mg VO c/6h por 10 días.'
    };
  }

  return {
    severity: 'No severa',
    recommendedTreatment:
      'Fidaxomicina 200 mg VO c/12h por 10 días (primera línea) o Vancomicina 125 mg VO c/6h por 10 días. (Metronidazol oral solo si las opciones anteriores no están disponibles).'
  };
}

// ==========================================
// 649: Isolated SOFA Components
// ==========================================
export interface SofaComponentsInput {
  gcs: number;
  plateletsCount: number; // /uL
  mapMmhg: number;
  vasopressor: 'none' | 'dopamine_low' | 'dopamine_high' | 'norepi_low' | 'norepi_high';
}

export interface SofaComponentsResult {
  neuroScore: number;
  coagScore: number;
  cardioScore: number;
  totalSubscore: number;
  interpretation: string;
}

export function calculateSofaComponents(input: SofaComponentsInput): SofaComponentsResult {
  // Neuro
  let neuroScore = 0;
  if (input.gcs < 6) neuroScore = 4;
  else if (input.gcs <= 9) neuroScore = 3;
  else if (input.gcs <= 12) neuroScore = 2;
  else if (input.gcs <= 14) neuroScore = 1;

  // Coag
  let coagScore = 0;
  if (input.plateletsCount < 20000) coagScore = 4;
  else if (input.plateletsCount < 50000) coagScore = 3;
  else if (input.plateletsCount < 100000) coagScore = 2;
  else if (input.plateletsCount < 150000) coagScore = 1;

  // Cardio
  let cardioScore = 0;
  if (input.vasopressor === 'norepi_high' || input.vasopressor === 'dopamine_high') cardioScore = 4;
  else if (input.vasopressor === 'norepi_low' || input.vasopressor === 'dopamine_low') cardioScore = 3;
  else if (input.mapMmhg < 70) cardioScore = 1;

  const totalSubscore = neuroScore + coagScore + cardioScore;

  return {
    neuroScore,
    coagScore,
    cardioScore,
    totalSubscore,
    interpretation: `Subpuntaje SOFA combinado: ${totalSubscore}/12 puntos. Refleja grado de disfunción neurológica (${neuroScore}/4), hematológica (${coagScore}/4) y cardiovascular (${cardioScore}/4).`
  };
}

// ==========================================
// 650: CRB-65 Pneumonia Score for Primary Care
// ==========================================
export interface Crb65Input {
  confusion: boolean;
  respiratoryRateOver30: boolean;
  bloodPressureLow: boolean; // SBP < 90 or DBP <= 60
  age65OrOlder: boolean;
}

export interface Crb65Result {
  score: number;
  riskCategory: 'Bajo riesgo (Score 0)' | 'Riesgo intermedio (Score 1-2)' | 'Alto riesgo (Score 3-4)';
  mortalityRate: string;
  recommendedSiteOfCare: string;
}

export function calculateCrb65(input: Crb65Input): Crb65Result {
  let score = 0;
  if (input.confusion) score++;
  if (input.respiratoryRateOver30) score++;
  if (input.bloodPressureLow) score++;
  if (input.age65OrOlder) score++;

  if (score === 0) {
    return {
      score,
      riskCategory: 'Bajo riesgo (Score 0)',
      mortalityRate: '< 1% de mortalidad a 30 días',
      recommendedSiteOfCare: 'Tratamiento ambulatorio seguro con antibióticos orales (Amoxicilina o Amoxicilina/Clavulánico).'
    };
  } else if (score <= 2) {
    return {
      score,
      riskCategory: 'Riesgo intermedio (Score 1-2)',
      mortalityRate: '1% a 8% de mortalidad a 30 días',
      recommendedSiteOfCare: 'Considerar hospitalización estándar en sala médica o supervisión ambulatoria muy estrecha.'
    };
  } else {
    return {
      score,
      riskCategory: 'Alto riesgo (Score 3-4)',
      mortalityRate: '12% a 30% de mortalidad a 30 días',
      recommendedSiteOfCare: 'Hospitalización URGENTE e inmediata. Considerar ingreso directo a Unidad de Cuidados Intensivos (UCI).'
    };
  }
}

// ==========================================
// 651: Kocher Criteria for Pediatric Septic Arthritis
// ==========================================
export interface KocherInput {
  nonWeightBearing: boolean;
  temperatureOver385C: boolean;
  esrOver40MmHr: boolean;
  wbcOver12000: boolean;
}

export interface KocherResult {
  criteriaMet: number;
  probabilitySepticArthritis: string;
  recommendation: string;
}

export function calculateKocher(input: KocherInput): KocherResult {
  let criteriaMet = 0;
  if (input.nonWeightBearing) criteriaMet++;
  if (input.temperatureOver385C) criteriaMet++;
  if (input.esrOver40MmHr) criteriaMet++;
  if (input.wbcOver12000) criteriaMet++;

  const probMap: Record<number, string> = {
    0: '< 0.2%',
    1: '3.0%',
    2: '40.0%',
    3: '93.1%',
    4: '99.6%'
  };

  const probabilitySepticArthritis = probMap[criteriaMet];
  let recommendation = '';

  if (criteriaMet >= 3) {
    recommendation = 'Alta probabilidad de artritis séptica (≥93%). Emergencia ortopédica pediátrica: artrocentesis diagnóstica y lavado articular quirúrgico urgente.';
  } else if (criteriaMet === 2) {
    recommendation = 'Probabilidad intermedia (~40%). Ecografía articular inmediata para valorar derrame y punción guiada.';
  } else {
    recommendation = 'Baja probabilidad (<3%). Probable sinovitis transitoria de cadera u otra etiología inflamatoria. Observación ambulatoria.';
  }

  return { criteriaMet, probabilitySepticArthritis, recommendation };
}

// ==========================================
// 652: Newman & Cerdas Criteria for Pediatric Septic Arthritis
// ==========================================
export interface NewmanCerdasInput {
  purulentSynovialFluid: boolean;
  positiveSynovialGramOrCulture: boolean;
  positiveBloodCulture: boolean;
  crpOver20MgL: boolean;
}

export interface NewmanCerdasResult {
  category: 'Artritis séptica confirmada (Grupo A)' | 'Artritis séptica probable (Grupo B)' | 'Baja probabilidad';
  recommendation: string;
}

export function evaluateNewmanCerdas(input: NewmanCerdasInput): NewmanCerdasResult {
  if (input.positiveSynovialGramOrCulture || input.purulentSynovialFluid) {
    return {
      category: 'Artritis séptica confirmada (Grupo A)',
      recommendation: 'Artritis séptica microbiológica o macroscópicamente confirmada. Descompresión articular urgente y antibioticoterapia IV dirigida.'
    };
  }

  if (input.positiveBloodCulture && input.crpOver20MgL) {
    return {
      category: 'Artritis séptica probable (Grupo B)',
      recommendation: 'Alta probabilidad con bacteriemia y reactantes elevados. Tratar como artritis séptica hematógena con antibioterapia IV empírica.'
    };
  }

  return {
    category: 'Baja probabilidad',
    recommendation: 'Criterios microbiológicos negativos. Mantener vigilancia clínica y descartar causas no infecciosas.'
  };
}

// ==========================================
// 653: MEDS Score (Mortality in Emergency Department Sepsis)
// ==========================================
export interface MedsInput {
  terminalIllness: boolean; // 6 pts
  tachypneaOrHypoxia: boolean; // 3 pts
  septicShock: boolean; // 3 pts
  plateletsUnder150k: boolean; // 3 pts
  bandsOver5Percent: boolean; // 3 pts
  ageOver65: boolean; // 3 pts
  lowerRespiratoryInfection: boolean; // 2 pts
  nursingHomeResident: boolean; // 2 pts
  alteredMentalStatus: boolean; // 2 pts
}

export interface MedsResult {
  score: number;
  riskGroup: 'Muy bajo (0-4 pts)' | 'Bajo (5-7 pts)' | 'Moderado (8-12 pts)' | 'Alto (13-15 pts)' | 'Muy alto (>15 pts)';
  mortalityRate: string;
}

export function calculateMeds(input: MedsInput): MedsResult {
  let score = 0;
  if (input.terminalIllness) score += 6;
  if (input.tachypneaOrHypoxia) score += 3;
  if (input.septicShock) score += 3;
  if (input.plateletsUnder150k) score += 3;
  if (input.bandsOver5Percent) score += 3;
  if (input.ageOver65) score += 3;
  if (input.lowerRespiratoryInfection) score += 2;
  if (input.nursingHomeResident) score += 2;
  if (input.alteredMentalStatus) score += 2;

  let riskGroup: MedsResult['riskGroup'];
  let mortalityRate = '';

  if (score <= 4) {
    riskGroup = 'Muy bajo (0-4 pts)';
    mortalityRate = '1.1% de mortalidad a 30 días';
  } else if (score <= 7) {
    riskGroup = 'Bajo (5-7 pts)';
    mortalityRate = '4.4% de mortalidad a 30 días';
  } else if (score <= 12) {
    riskGroup = 'Moderado (8-12 pts)';
    mortalityRate = '9.3% de mortalidad a 30 días';
  } else if (score <= 15) {
    riskGroup = 'Alto (13-15 pts)';
    mortalityRate = '16.1% de mortalidad a 30 días';
  } else {
    riskGroup = 'Muy alto (>15 pts)';
    mortalityRate = '39% a 50% de mortalidad a 30 días';
  }

  return { score, riskGroup, mortalityRate };
}

// ==========================================
// 654: Aminoglycoside Dosing Weight in Obesity
// ==========================================
export interface DosingWeightInput {
  gender: 'male' | 'female';
  heightCm: number;
  actualWeightKg: number;
}

export interface DosingWeightResult {
  idealBodyWeightKg: number;
  adjustedDosingWeightKg: number;
  isObese: boolean;
  recommendedWeightForDosingKg: number;
}

export function calculateDosingWeight(input: DosingWeightInput): DosingWeightResult {
  const heightInches = input.heightCm / 2.54;
  const inchesOver60 = Math.max(0, heightInches - 60);

  // Devine formula:
  const baseIbw = input.gender === 'male' ? 50.0 : 45.5;
  const idealBodyWeightKg = Number((baseIbw + 2.3 * inchesOver60).toFixed(1));

  const isObese = input.actualWeightKg > 1.2 * idealBodyWeightKg;
  // Adjusted Dosing Weight = IBW + 0.4 * (ABW - IBW)
  const adjustedDosingWeightKg = Number((idealBodyWeightKg + 0.4 * (input.actualWeightKg - idealBodyWeightKg)).toFixed(1));

  return {
    idealBodyWeightKg,
    adjustedDosingWeightKg,
    isObese,
    recommendedWeightForDosingKg: isObese ? adjustedDosingWeightKg : input.actualWeightKg
  };
}

// ==========================================
// 655: Surgical Antibiotic Prophylaxis Algorithm
// ==========================================
export interface SurgicalProphylaxisInput {
  procedureType: 'clean_ortho_cardiac' | 'colorectal_appendiceal' | 'biliary_gastric' | 'urologic';
  betaLactamAllergy: 'none' | 'mild_rash' | 'severe_anaphylaxis';
  patientWeightKg: number;
}

export interface SurgicalProphylaxisResult {
  firstLineAntibiotic: string;
  alternativeIfAllergy: string;
  timingMinutesPriorToIncision: string;
  redosingIntervalHours: string;
}

export function evaluateSurgicalProphylaxis(input: SurgicalProphylaxisInput): SurgicalProphylaxisResult {
  const cefazolinDose = input.patientWeightKg >= 120 ? '3 g IV' : '2 g IV';

  let firstLineAntibiotic = '';
  let alternativeIfAllergy = '';
  let redosingIntervalHours = '4 horas (Cefazolina)';

  switch (input.procedureType) {
    case 'colorectal_appendiceal':
      firstLineAntibiotic = `Cefazolina ${cefazolinDose} + Metronidazol 500 mg IV`;
      alternativeIfAllergy = 'Ciprofloxacino 400 mg IV + Metronidazol 500 mg IV (o Gentamicina 5 mg/kg + Clindamicina 900 mg)';
      redosingIntervalHours = 'Cefazolina c/4h, Metronidazol no requiere redosificación intraoperatoria habitual';
      break;
    case 'biliary_gastric':
      firstLineAntibiotic = `Cefazolina ${cefazolinDose}`;
      alternativeIfAllergy = 'Vancomicina 15 mg/kg IV o Gentamicina 5 mg/kg IV';
      break;
    case 'urologic':
      firstLineAntibiotic = `Cefazolina ${cefazolinDose} o Ciprofloxacino 400 mg IV`;
      alternativeIfAllergy = 'Gentamicina 5 mg/kg IV o Aztreonam 2 g IV';
      break;
    case 'clean_ortho_cardiac':
    default:
      firstLineAntibiotic = `Cefazolina ${cefazolinDose}`;
      alternativeIfAllergy = 'Vancomicina 15 mg/kg IV (iniciar 120 min antes) o Clindamicina 900 mg IV';
      break;
  }

  const timingMinutesPriorToIncision =
    input.betaLactamAllergy === 'severe_anaphylaxis'
      ? 'Dentro de los 120 minutos previos a la incisión si se utiliza Vancomicina/Fluorquinolonas'
      : 'Dentro de los 30 a 60 minutos previos a la incisión quirúrgica';

  return {
    firstLineAntibiotic:
      input.betaLactamAllergy === 'none' || input.betaLactamAllergy === 'mild_rash'
        ? firstLineAntibiotic
        : alternativeIfAllergy,
    alternativeIfAllergy,
    timingMinutesPriorToIncision,
    redosingIntervalHours
  };
}

// ==========================================
// 656: CIED-Infection Risk Score
// ==========================================
export interface CiedRiskInput {
  generatorReplacementOrRevision: boolean; // 2 pts
  priorCiedInfection: boolean; // 2 pts
  maleGender: boolean; // 1 pt
  ageUnder65: boolean; // 1 pt
  renalFailureOrDialysis: boolean; // 1 pt
  anticoagulationTherapy: boolean; // 1 pt
}

export interface CiedRiskResult {
  score: number;
  riskClass: 'Bajo riesgo (0-1 pts)' | 'Riesgo moderado (2-3 pts)' | 'Alto riesgo (≥4 pts)';
  infectionRateEstimate: string;
  envelopeRecommended: boolean;
}

export function calculateCiedRisk(input: CiedRiskInput): CiedRiskResult {
  let score = 0;
  if (input.generatorReplacementOrRevision) score += 2;
  if (input.priorCiedInfection) score += 2;
  if (input.maleGender) score += 1;
  if (input.ageUnder65) score += 1;
  if (input.renalFailureOrDialysis) score += 1;
  if (input.anticoagulationTherapy) score += 1;

  let riskClass: CiedRiskResult['riskClass'];
  let infectionRateEstimate = '';
  let envelopeRecommended = false;

  if (score <= 1) {
    riskClass = 'Bajo riesgo (0-1 pts)';
    infectionRateEstimate = '< 0.5% a 1 año';
  } else if (score <= 3) {
    riskClass = 'Riesgo moderado (2-3 pts)';
    infectionRateEstimate = '1.0% a 2.5% a 1 año';
    envelopeRecommended = true;
  } else {
    riskClass = 'Alto riesgo (≥4 pts)';
    infectionRateEstimate = '> 4% a 1 año (hasta 10% en reintervenciones complejas)';
    envelopeRecommended = true;
  }

  return { score, riskClass, infectionRateEstimate, envelopeRecommended };
}

// ==========================================
// 657: Adult Bacterial Meningitis Prognostic Score (van de Beek et al.)
// ==========================================
export interface MeningitisScoreInput {
  ageOver60: boolean;
  heartRateOver120: boolean;
  gcsUnder8: boolean;
  cranialNervePalsy: boolean;
  csfWbcUnder1000: boolean;
}

export interface MeningitisScoreResult {
  score: number;
  riskCategory: 'Bajo riesgo de desenlace desfavorable' | 'Riesgo intermedio' | 'Alto riesgo de secuelas o muerte';
  mortalityRisk: string;
}

export function calculateMeningitisPrognostic(input: MeningitisScoreInput): MeningitisScoreResult {
  let score = 0;
  if (input.ageOver60) score++;
  if (input.heartRateOver120) score++;
  if (input.gcsUnder8) score++;
  if (input.cranialNervePalsy) score++;
  if (input.csfWbcUnder1000) score++; // paradoxically low WBC in CSF indicates poor immune response / overwhelming infection

  let riskCategory: MeningitisScoreResult['riskCategory'];
  let mortalityRisk = '';

  if (score <= 1) {
    riskCategory = 'Bajo riesgo de desenlace desfavorable';
    mortalityRisk = '< 10%';
  } else if (score <= 2) {
    riskCategory = 'Riesgo intermedio';
    mortalityRisk = '20% a 30%';
  } else {
    riskCategory = 'Alto riesgo de secuelas o muerte';
    mortalityRisk = '> 50% de mortalidad o secuelas neurológicas permanentes';
  }

  return { score, riskCategory, mortalityRisk };
}

// ==========================================
// 658: CSF to Serum Glucose Ratio (Cociente Glucorraquia / Glucemia)
// ==========================================
export interface CsfGlucoseRatioInput {
  csfGlucoseMgDl: number;
  serumGlucoseMgDl: number;
}

export interface CsfGlucoseRatioResult {
  ratio: number;
  category: 'Normal (≥ 0.6)' | 'Descenso limítrofe (0.4 - 0.59)' | 'Hipoglucorraquia marcada (< 0.4)';
  indicatesBacterialOrTb: boolean;
  interpretation: string;
}

export function calculateCsfGlucoseRatio(input: CsfGlucoseRatioInput): CsfGlucoseRatioResult {
  const ratio = Number((input.csfGlucoseMgDl / Math.max(1, input.serumGlucoseMgDl)).toFixed(2));

  let category: CsfGlucoseRatioResult['category'];
  let indicatesBacterialOrTb = false;
  let interpretation = '';

  if (ratio < 0.4) {
    category = 'Hipoglucorraquia marcada (< 0.4)';
    indicatesBacterialOrTb = true;
    interpretation = 'Alta especificidad (>95%) para meningitis bacteriana aguda, fúngica (Criptococo) o tuberculosa. Consumo activo de glucosa por patógenos y leucocitos.';
  } else if (ratio < 0.6) {
    category = 'Descenso limítrofe (0.4 - 0.59)';
    interpretation = 'Cociente intermedio. En meningitis viral pura suele conservarse >0.6. Correlacionar con celularidad y ácido láctico.';
  } else {
    category = 'Normal (≥ 0.6)';
    interpretation = 'Cociente normal. Hace improbable meningitis bacteriana clásica no tratada.';
  }

  return { ratio, category, indicatesBacterialOrTb, interpretation };
}

// ==========================================
// 659: CSF Protein & Lactate Meningitis Diagnostic Engine
// ==========================================
export interface CsfProteinLactateInput {
  csfLactateMmolL: number;
  csfProteinMgDl: number;
}

export interface CsfProteinLactateResult {
  bacterialMeningitisLikely: boolean;
  lactateInterpretation: string;
  proteinInterpretation: string;
}

export function evaluateCsfProteinLactate(input: CsfProteinLactateInput): CsfProteinLactateResult {
  const bacterialMeningitisLikely = input.csfLactateMmolL >= 3.5 || input.csfProteinMgDl > 150;

  return {
    bacterialMeningitisLikely,
    lactateInterpretation:
      input.csfLactateMmolL >= 3.5
        ? 'Lactato en LCR ≥ 3.5 mmol/L: Sensibilidad y especificidad > 95% para discriminar meningitis bacteriana de meningitis vírica/aséptica.'
        : 'Lactato en LCR < 3.5 mmol/L: Típico de meningitis viral no complicada o líquido cefalorraquídeo normal.',
    proteinInterpretation:
      input.csfProteinMgDl > 150
        ? 'Hiperproteinorraquia marcada (>150 mg/dL): Ruptura severa de la barrera hematoencefálica compatible con infección bacteriana o fúngica.'
        : 'Proteínas normales o levemente elevadas (15-45 normal, 45-150 moderado).'
  };
}

// ==========================================
// 660: Pulmonary Tuberculosis Suspicion Index
// ==========================================
export interface TbSuspicionInput {
  coughOver2Weeks: boolean; // 2 pts
  hemoptysis: boolean; // 3 pts
  nightSweats: boolean; // 2 pts
  unexplainedWeightLoss: boolean; // 2 pts
  feverOrDysthermia: boolean; // 2 pts
  closeContactWithActiveTb: boolean; // 3 pts
  immunosuppressedOrHiv: boolean; // 2 pts
}

export interface TbSuspicionResult {
  score: number;
  suspicionLevel: 'Baja sospecha (0-3 pts)' | 'Moderada sospecha (4-6 pts)' | 'Alta sospecha (≥7 pts)';
  recommendedWorkup: string;
}

export function calculateTbSuspicion(input: TbSuspicionInput): TbSuspicionResult {
  let score = 0;
  if (input.coughOver2Weeks) score += 2;
  if (input.hemoptysis) score += 3;
  if (input.nightSweats) score += 2;
  if (input.unexplainedWeightLoss) score += 2;
  if (input.feverOrDysthermia) score += 2;
  if (input.closeContactWithActiveTb) score += 3;
  if (input.immunosuppressedOrHiv) score += 2;

  let suspicionLevel: TbSuspicionResult['suspicionLevel'];
  let recommendedWorkup = '';

  if (score >= 7) {
    suspicionLevel = 'Alta sospecha (≥7 pts)';
    recommendedWorkup =
      'Aislamiento respiratorio inmediato. Solicitar 3 baciloscopias seriadas de esputo (tinción Ziehl-Neelsen/auramina) + Prueba molecular rápida GeneXpert MTB/RIF + Radiografía de tórax urgente.';
  } else if (score >= 4) {
    suspicionLevel = 'Moderada sospecha (4-6 pts)';
    recommendedWorkup =
      'Indicar Rx tórax y baciloscopia de esputo seriada o GeneXpert. Valorar consulta con Neumología.';
  } else {
    suspicionLevel = 'Baja sospecha (0-3 pts)';
    recommendedWorkup =
      'Baja probabilidad de tuberculosis pulmonar activa. Descartar bronquitis, asma o reflujo gastroesofágico.';
  }

  return { score, suspicionLevel, recommendedWorkup };
}

// ==========================================
// 661: WHO 2009 Dengue Severity Classification
// ==========================================
export interface DengueClassificationInput {
  // Warning signs:
  abdominalPainOrTenderness: boolean;
  persistentVomiting: boolean;
  fluidAccumulationClinical: boolean;
  mucosalBleeding: boolean;
  lethargyOrRestlessness: boolean;
  liverEnlargementOver2cm: boolean;
  hctIncreaseWithPlateletDrop: boolean;
  // Severe signs:
  severePlasmaLeakageWithShock: boolean;
  severeBleedingRequiringTransfusion: boolean;
  severeOrganImpairmentAstAltOver1000: boolean;
  impairedConsciousnessGcsLow: boolean;
}

export interface DengueClassificationResult {
  classification: 'Dengue sin signos de alarma' | 'Dengue con signos de alarma' | 'Dengue grave';
  hospitalizationRequired: boolean;
  managementCategory: 'Grupo A (Ambulatorio)' | 'Grupo B (Hospitalización)' | 'Grupo C (Cuidados Críticos / UCI)';
}

export function classifyDengue(input: DengueClassificationInput): DengueClassificationResult {
  const isSevere =
    input.severePlasmaLeakageWithShock ||
    input.severeBleedingRequiringTransfusion ||
    input.severeOrganImpairmentAstAltOver1000 ||
    input.impairedConsciousnessGcsLow;

  if (isSevere) {
    return {
      classification: 'Dengue grave',
      hospitalizationRequired: true,
      managementCategory: 'Grupo C (Cuidados Críticos / UCI)'
    };
  }

  const hasWarningSigns =
    input.abdominalPainOrTenderness ||
    input.persistentVomiting ||
    input.fluidAccumulationClinical ||
    input.mucosalBleeding ||
    input.lethargyOrRestlessness ||
    input.liverEnlargementOver2cm ||
    input.hctIncreaseWithPlateletDrop;

  if (hasWarningSigns) {
    return {
      classification: 'Dengue con signos de alarma',
      hospitalizationRequired: true,
      managementCategory: 'Grupo B (Hospitalización)'
    };
  }

  return {
    classification: 'Dengue sin signos de alarma',
    hospitalizationRequired: false,
    managementCategory: 'Grupo A (Ambulatorio)'
  };
}

// ==========================================
// 662: Dengue Rehydration Fluid Calculation (Warning Signs)
// ==========================================
export interface DengueRehydrationInput {
  weightKg: number;
  initialRateMlKgHr: 5 | 7 | 10;
}

export interface DengueRehydrationResult {
  initialRateMlHr: number;
  stepDownRate3to5MlHr: string;
  stepDownRate2to3MlHr: string;
  totalVolumeFirst24HoursEstimateMl: number;
  guidelines: string;
}

export function calculateDengueRehydration(input: DengueRehydrationInput): DengueRehydrationResult {
  const initialRateMlHr = Math.round(input.weightKg * input.initialRateMlKgHr);
  const stepDownRate3to5MlHr = `${Math.round(input.weightKg * 3)} - ${Math.round(input.weightKg * 5)} mL/h`;
  const stepDownRate2to3MlHr = `${Math.round(input.weightKg * 2)} - ${Math.round(input.weightKg * 3)} mL/h`;
  const totalVolumeFirst24HoursEstimateMl = Math.round(input.weightKg * 40);

  return {
    initialRateMlHr,
    stepDownRate3to5MlHr,
    stepDownRate2to3MlHr,
    totalVolumeFirst24HoursEstimateMl,
    guidelines:
      'Infusión inicial con cristaloides isotónicos (Ringer Lactato o Solución Salina 0.9%) por 2-4 horas. Si el hematocrito se estabiliza o desciende y la diuresis es ≥ 0.5 mL/kg/h, titular progresivamente a la baja.'
  };
}

// ==========================================
// 663: Pneumocystis jirovecii (PJP) Severity & Steroid Indication
// ==========================================
export interface PjpSeverityInput {
  roomAirPao2Mmhg: number;
  aaGradientMmhg?: number;
}

export interface PjpSeverityResult {
  severity: 'Leve (PaO2 > 70 mmHg)' | 'Moderada-Severa (PaO2 ≤ 70 mmHg o Gradiente A-a ≥ 35)';
  steroidsIndicated: boolean;
  steroidRegimen: string;
  antimicrobialRegimen: string;
}

export function calculatePjpSeverity(input: PjpSeverityInput): PjpSeverityResult {
  const isSevere = input.roomAirPao2Mmhg <= 70 || (input.aaGradientMmhg !== undefined && input.aaGradientMmhg >= 35);

  if (isSevere) {
    return {
      severity: 'Moderada-Severa (PaO2 ≤ 70 mmHg o Gradiente A-a ≥ 35)',
      steroidsIndicated: true,
      steroidRegimen:
        'Prednisona oral / Metilprednisolona IV adyuvante: 40 mg c/12h (días 1-5), 40 mg c/24h (días 6-10), 20 mg c/24h (días 11-21). Iniciar antes o junto con la primera dosis de antimicrobiano.',
      antimicrobialRegimen:
        'Trimetoprima-Sulfametoxazol (TMP-SMX) IV: 15-20 mg/kg/día de TMP dividido cada 6-8 horas por 21 días.'
    };
  }

  return {
    severity: 'Leve (PaO2 > 70 mmHg)',
    steroidsIndicated: false,
    steroidRegimen: 'Corticosteroides adyuvantes NO indicados en neumonía por PJP leve.',
    antimicrobialRegimen: 'TMP-SMX oral: 2 comprimidos de doble dosis (160/800 mg) cada 8 horas por 21 días.'
  };
}

// ==========================================
// 664: C. difficile Recurrence Prediction Score
// ==========================================
export interface CdiRecurrenceInput {
  ageOver65: boolean; // 1 pt
  concomitantAntibioticsDuringFollowup: boolean; // 1 pt
  priorCdiInLast6Months: boolean; // 2 pts
  severeCdiPresentation: boolean; // 1 pt
  ppiUse: boolean; // 1 pt
}

export interface CdiRecurrenceResult {
  score: number;
  riskOfRecurrence: string;
  recommendation: string;
}

export function calculateCdiRecurrence(input: CdiRecurrenceInput): CdiRecurrenceResult {
  let score = 0;
  if (input.ageOver65) score += 1;
  if (input.concomitantAntibioticsDuringFollowup) score += 1;
  if (input.priorCdiInLast6Months) score += 2;
  if (input.severeCdiPresentation) score += 1;
  if (input.ppiUse) score += 1;

  let riskOfRecurrence = '';
  let recommendation = '';

  if (score >= 3) {
    riskOfRecurrence = 'Alto riesgo (> 35-50% de probabilidad de recurrencia)';
    recommendation =
      'Indicar Fidaxomicina en pauta extendida pulsada (200 mg BID x 5d, luego 200 mg cada 48h x 20d) o Bezlotoxumab 10 mg/kg IV en dosis única.';
  } else {
    riskOfRecurrence = 'Bajo a moderado riesgo (< 20% de probabilidad de recurrencia)';
    recommendation = 'Tratamiento estándar de 10 días y suspensión de antimicrobianos concomitantes no esenciales e IBP.';
  }

  return { score, riskOfRecurrence, recommendation };
}

// ==========================================
// 665: Monocyte HLA-DR (mHLA-DR) Sepsis Immunoparalysis Estimator
// ==========================================
export interface MHlaDrInput {
  percentagePositiveMonocytes: number; // %
}

export interface MHlaDrResult {
  status: 'Inmunocompetente (>70%)' | 'Inmunodepresión intermedia (30-70%)' | 'Inmunoparálisis severa (<30%)';
  clinicalRisk: string;
}

export function evaluateMHlaDr(input: MHlaDrInput): MHlaDrResult {
  if (input.percentagePositiveMonocytes < 30) {
    return {
      status: 'Inmunoparálisis severa (<30%)',
      clinicalRisk:
        'Inmunoparálisis inducida por sepsis persistente. Elevada susceptibilidad a infecciones secundarias nosocomiales tardías y reactivación viral (CMV, HSV).'
    };
  } else if (input.percentagePositiveMonocytes <= 70) {
    return {
      status: 'Inmunodepresión intermedia (30-70%)',
      clinicalRisk: 'Fase de recuperación inmune parcial. Monitorizar cinética evolutiva a las 48-72 horas.'
    };
  } else {
    return {
      status: 'Inmunocompetente (>70%)',
      clinicalRisk: 'Expresión normal de mHLA-DR con capacidad conservada de presentación antigénica.'
    };
  }
}

// ==========================================
// 666: Febrile UTI Bacteremia Prediction Score
// ==========================================
export interface FebrileUtiInput {
  temperatureOver388C: boolean; // 1 pt
  shiveringOrRigors: boolean; // 1 pt
  sbpUnder100Mmhg: boolean; // 1 pt
  plateletsUnder150k: boolean; // 1 pt
  crpOver100MgL: boolean; // 1 pt
}

export interface FebrileUtiResult {
  score: number;
  probabilityOfBacteremia: string;
  recommendation: string;
}

export function calculateFebrileUtiBacteremia(input: FebrileUtiInput): FebrileUtiResult {
  let score = 0;
  if (input.temperatureOver388C) score++;
  if (input.shiveringOrRigors) score++;
  if (input.sbpUnder100Mmhg) score++;
  if (input.plateletsUnder150k) score++;
  if (input.crpOver100MgL) score++;

  let probabilityOfBacteremia = '';
  let recommendation = '';

  if (score >= 3) {
    probabilityOfBacteremia = 'Alta (> 45-60%)';
    recommendation = 'Hemocultivos obligatorios x2 previos a antibioticoterapia intravenosa hospitalaria.';
  } else if (score >= 1) {
    probabilityOfBacteremia = 'Moderada (~15-25%)';
    recommendation = 'Extraer hemocultivos si hay factores urológicos complicados o comorbilidades.';
  } else {
    probabilityOfBacteremia = 'Baja (< 5%)';
    recommendation = 'Urosepsis bacterémica improbable. Puede manejarse con urocultivo ambulatorio.';
  }

  return { score, probabilityOfBacteremia, recommendation };
}

// ==========================================
// 667: Pseudomonas aeruginosa Risk in COPD / Bronchiectasis
// ==========================================
export interface PseudomonasRiskInput {
  priorPseudomonasIsolation: boolean; // 3 pts
  fev1Under30PercentOrFrequentExacerbations: boolean; // 2 pts
  recentSystemicAntibioticsLast3Months: boolean; // 2 pts
  chronicOralCorticosteroids: boolean; // 1 pt
}

export interface PseudomonasRiskResult {
  score: number;
  highRisk: boolean;
  antimicrobialRecommendation: string;
}

export function calculatePseudomonasRisk(input: PseudomonasRiskInput): PseudomonasRiskResult {
  let score = 0;
  if (input.priorPseudomonasIsolation) score += 3;
  if (input.fev1Under30PercentOrFrequentExacerbations) score += 2;
  if (input.recentSystemicAntibioticsLast3Months) score += 2;
  if (input.chronicOralCorticosteroids) score += 1;

  const highRisk = score >= 3;

  return {
    score,
    highRisk,
    antimicrobialRecommendation: highRisk
      ? 'ALTO RIESGO de infección por Pseudomonas aeruginosa. Requiere cobertura antibiótica antipseudomónica empírica (Cefepima, Piperacilina-Tazobactam, Ceftazidima, Meropenem o Ciprofloxacino).'
      : 'BAJO RIESGO de Pseudomonas. Cobertura estándar para patógenos habituales (Amoxicilina-Clavulánico, Levofloxacino o Azitromicina).'
  };
}

// ==========================================
// 668: Candida Score in Non-Neutropenic Critically Ill Patients (León et al.)
// ==========================================
export interface CandidaScoreInput {
  totalParenteralNutrition: boolean; // 0.9 pts
  surgeryOnAdmission: boolean; // 0.9 pts
  multifocalCandidaColonization: boolean; // 1.1 pts
  severeSepsisOrShock: boolean; // 1.3 pts
}

export interface CandidaScoreResult {
  score: number;
  highRisk: boolean;
  recommendation: string;
}

export function calculateCandidaScore(input: CandidaScoreInput): CandidaScoreResult {
  let score = 0;
  if (input.totalParenteralNutrition) score += 0.9;
  if (input.surgeryOnAdmission) score += 0.9;
  if (input.multifocalCandidaColonization) score += 1.1;
  if (input.severeSepsisOrShock) score += 1.3;

  score = Number(score.toFixed(1));
  const highRisk = score >= 2.5;

  return {
    score,
    highRisk,
    recommendation: highRisk
      ? 'Candida Score ≥ 2.5: Alto riesgo de candidiasis invasiva (>80% de especificidad). Indicación de tratamiento antifúngico empírico precoz con una Equinocandina (Caspofungina, Micafungina o Anidulafungina).'
      : 'Candida Score < 2.5: Bajo riesgo de candidiasis invasiva. No se recomienda inicio empírico de antifúngicos.'
  };
}

// ==========================================
// 669: Candida Colonization Index (Pittet Index)
// ==========================================
export interface PittetIndexInput {
  totalDistinctSitesSampled: number;
  distinctSitesPositiveForCandida: number;
}

export interface PittetIndexResult {
  index: number;
  indicatesInvasiveRisk: boolean;
  interpretation: string;
}

export function calculatePittetIndex(input: PittetIndexInput): PittetIndexResult {
  const index = Number(
    (input.distinctSitesPositiveForCandida / Math.max(1, input.totalDistinctSitesSampled)).toFixed(2)
  );
  const indicatesInvasiveRisk = index >= 0.5;

  return {
    index,
    indicatesInvasiveRisk,
    interpretation: indicatesInvasiveRisk
      ? 'Índice de Colonización ≥ 0.5: Colonización masiva multifocal por Candida. Alta sensibilidad para el desarrollo inminente de candidiasis sistémica en pacientes críticos.'
      : 'Índice de Colonización < 0.5: Colonización unifocal o ausente.'
  };
}

// ==========================================
// 670: Acyclovir Dosing in Herpes Encephalitis
// ==========================================
export interface AcyclovirDosingInput {
  weightKg: number;
  crClMlMin: number;
}

export interface AcyclovirDosingResult {
  doseMg: number;
  frequency: string;
  durationDays: string;
  renalHydrationAdvice: string;
}

export function calculateAcyclovirDosing(input: AcyclovirDosingInput): AcyclovirDosingResult {
  const baseDoseMg = Math.round(input.weightKg * 10); // 10 mg/kg q8h

  let frequency = 'cada 8 horas IV';
  if (input.crClMlMin < 10) {
    frequency = '5 mg/kg cada 24 horas IV';
  } else if (input.crClMlMin <= 25) {
    frequency = 'cada 24 horas IV';
  } else if (input.crClMlMin <= 50) {
    frequency = 'cada 12 horas IV';
  }

  return {
    doseMg: input.crClMlMin < 10 ? Math.round(input.weightKg * 5) : baseDoseMg,
    frequency,
    durationDays: '14 a 21 días (confirmar PCR negativa en LCR antes de suspender)',
    renalHydrationAdvice:
      'Administrar en infusión IV lenta durante al menos 1 hora y asegurar normovolemia para prevenir la precipitación intratubular de cristales de aciclovir.'
  };
}

// ==========================================
// 671: Aspiration Pneumonia Risk Score (Marik et al.)
// ==========================================
export interface AspirationRiskInput {
  dysphagiaOrNeurologicImpairment: boolean; // 2 pts
  gcsUnder12: boolean; // 2 pts
  supinePositionOrBedridden: boolean; // 1 pt
  nasogastricTubeFeeding: boolean; // 1 pt
  vomitingOrSevereGerd: boolean; // 1 pt
}

export interface AspirationRiskResult {
  score: number;
  riskCategory: 'Bajo riesgo (0-1 pts)' | 'Moderado riesgo (2-3 pts)' | 'Alto riesgo (≥4 pts)';
  preventiveMeasures: string;
}

export function calculateAspirationRisk(input: AspirationRiskInput): AspirationRiskResult {
  let score = 0;
  if (input.dysphagiaOrNeurologicImpairment) score += 2;
  if (input.gcsUnder12) score += 2;
  if (input.supinePositionOrBedridden) score += 1;
  if (input.nasogastricTubeFeeding) score += 1;
  if (input.vomitingOrSevereGerd) score += 1;

  let riskCategory: AspirationRiskResult['riskCategory'];
  let preventiveMeasures = '';

  if (score >= 4) {
    riskCategory = 'Alto riesgo (≥4 pts)';
    preventiveMeasures =
      'Elevación del cabezal a 30-45°, espesantes para deglución o suspensión transitoria de vía oral, higiene oral con clorhexidina al 0.12%, comprobación de residuo gástrico y valoración fonoaudiológica.';
  } else if (score >= 2) {
    riskCategory = 'Moderado riesgo (2-3 pts)';
    preventiveMeasures =
      'Mantener cabecera a >30° durante la ingesta y hasta 2 horas después. Vigilar reflejo nauseoso y deglución.';
  } else {
    riskCategory = 'Bajo riesgo (0-1 pts)';
    preventiveMeasures = 'Medidas universales de confort y deglución segura.';
  }

  return { score, riskCategory, preventiveMeasures };
}

// ==========================================
// 672: Surviving Sepsis Campaign Hour-1 Bundle
// ==========================================
export interface Hour1BundleInput {
  lactateMeasured: boolean;
  bloodCulturesDrawnPriorToAntibiotics: boolean;
  broadSpectrumAntibioticsAdministered: boolean;
  fluidsAdministered30MlKgIfHypotensiveOrLactate4: boolean;
  vasopressorsAppliedIfMapUnder65: boolean;
}

export interface Hour1BundleResult {
  completedElementsCount: number;
  isBundleComplete: boolean;
  missingElements: string[];
  clinicalSignificance: string;
}

export function evaluateHour1Bundle(input: Hour1BundleInput): Hour1BundleResult {
  const missingElements: string[] = [];

  if (!input.lactateMeasured) missingElements.push('1. Medición de lactato sérico');
  if (!input.bloodCulturesDrawnPriorToAntibiotics) missingElements.push('2. Hemocultivos previos a antibióticos');
  if (!input.broadSpectrumAntibioticsAdministered) missingElements.push('3. Antibióticos de amplio espectro en la primera hora');
  if (!input.fluidsAdministered30MlKgIfHypotensiveOrLactate4) missingElements.push('4. Cristaloides a 30 mL/kg si PAM < 65 o lactato ≥ 4 mmol/L');
  if (!input.vasopressorsAppliedIfMapUnder65) missingElements.push('5. Vasopresores si PAM < 65 tras fluidos');

  const completedElementsCount = 5 - missingElements.length;
  const isBundleComplete = missingElements.length === 0;

  return {
    completedElementsCount,
    isBundleComplete,
    missingElements,
    clinicalSignificance: isBundleComplete
      ? 'Paquete de la 1ª Hora COMPLETADO al 100%. Cada hora de retraso en la instauración del bundle incrementa la mortalidad en shock séptico en un ~7%.'
      : `Incompleto (${completedElementsCount}/5 elementos). Faltan elementos críticos para optimizar la supervivencia.`
  };
}
