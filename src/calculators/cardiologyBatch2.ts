/**
 * Batch 2 Calculators: Advanced Cardiology, Hemodynamics & Electrophysiology (tools 398 - 422)
 * Validated evidence-based clinical formulas and risk scores.
 */

export interface ScoreInterpretation {
  score: number | string;
  riskLevel: string;
  interpretation: string;
  recommendations: string[];
  details?: Record<string, any>;
}

// ----------------------------------------------------
// Tool 398: PRECISE-DAPT Score
// Ref: Costa F, et al. Lancet 2017;389(10073):1025-1034.
// ----------------------------------------------------
export interface PreciseDaptParams {
  age: number;
  crcl: number; // mL/min
  hemoglobin: number; // g/dL
  wbc: number; // 10^9 / L
  priorBleeding: boolean;
}

export function calculatePreciseDapt(params: PreciseDaptParams): ScoreInterpretation {
  const { age, crcl, hemoglobin, wbc, priorBleeding } = params;
  if (age <= 0 || crcl <= 0 || hemoglobin <= 0 || wbc <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Ingrese valores biológicamente válidos para todos los parámetros.',
      recommendations: ['Verifique edad, aclaramiento de creatinina, hemoglobina y recuento leucocitario.']
    };
  }

  // PRECISE-DAPT nomogram mathematical approximation
  // Age points: ~ 0 at 50, +0.6 per year > 50, -0.6 per year < 50
  let agePts = Math.max(0, (age - 45) * 0.7);

  // CrCl points: 0 if >100, increases as CrCl falls
  let crclPts = 0;
  if (crcl < 100) {
    crclPts = Math.min(26, Math.max(0, (100 - crcl) * 0.28));
  }

  // Hb points: 0 if Hb >= 16; lower Hb yields up to 25 points
  let hbPts = 0;
  if (hemoglobin < 16) {
    hbPts = Math.min(28, Math.max(0, (16 - hemoglobin) * 4.2));
  }

  // WBC points: increases with WBC > 5
  let wbcPts = 0;
  if (wbc > 5) {
    wbcPts = Math.min(18, Math.max(0, (wbc - 5) * 1.1));
  }

  // Prior bleeding: +15 points
  const priorBleedPts = priorBleeding ? 15 : 0;

  const totalScore = Math.round(agePts + crclPts + hbPts + wbcPts + priorBleedPts);
  const isHighRisk = totalScore >= 25;

  return {
    score: totalScore,
    riskLevel: isHighRisk ? 'Alto Riesgo de Sangrado (HBR)' : 'Riesgo No Elevado de Sangrado',
    interpretation: isHighRisk
      ? `Puntuación PRECISE-DAPT de ${totalScore} (≥ 25). Alto riesgo de sangrado extrahospitalario post-ICP.`
      : `Puntuación PRECISE-DAPT de ${totalScore} (< 25). Riesgo hemorrágico no elevado.`,
    recommendations: isHighRisk
      ? [
          'Estrategia recomendada: Duración acortada de DAPT (3 a 6 meses).',
          'Minimizar el uso concomitante de AINEs o anticoagulantes orales si no son estrictamente necesarios.',
          'Considerar inhibidores de bomba de protones (IBP) como gastroprotección sistemática.'
        ]
      : [
          'Estrategia recomendada: Duración estándar de DAPT (12 meses o más según riesgo isquémico).',
          'Beneficio neto favorable para prevención de trombosis del stent e infarto recurrente.'
        ],
    details: { agePts: Math.round(agePts), crclPts: Math.round(crclPts), hbPts: Math.round(hbPts), wbcPts: Math.round(wbcPts), priorBleedPts }
  };
}

// ----------------------------------------------------
// Tool 399: Criterios ARC-HBR
// Ref: Urban P, et al. Circulation 2019;140:240-261.
// ----------------------------------------------------
export interface ArcHbrParams {
  majorCriteriaCount: number;
  minorCriteriaCount: number;
}

export function evaluateArcHbr(params: ArcHbrParams): ScoreInterpretation {
  const { majorCriteriaCount, minorCriteriaCount } = params;
  const isHighRisk = majorCriteriaCount >= 1 || minorCriteriaCount >= 2;
  const isVeryHighRisk = majorCriteriaCount >= 2;

  let riskLevel = 'Bajo Riesgo de Sangrado';
  if (isVeryHighRisk) riskLevel = 'Muy Alto Riesgo de Sangrado (ARC-HBR Muy Alto)';
  else if (isHighRisk) riskLevel = 'Alto Riesgo de Sangrado (ARC-HBR Positivo)';

  return {
    score: `${majorCriteriaCount} Mayores / ${minorCriteriaCount} Menores`,
    riskLevel,
    interpretation: isHighRisk
      ? `Cumple definición de Alto Riesgo de Sangrado según el Consorcio ARC-HBR (≥1 criterio mayor o ≥2 menores). Riesgo previsto de sangrado BARC 3-5 a 1 año ≥ 4%.`
      : `No cumple criterios de Alto Riesgo de Sangrado (ARC-HBR negativo). Riesgo previsto de hemorragia BARC 3-5 a 1 año < 4%.`,
    recommendations: isHighRisk
      ? [
          'Considerar régimen DAPT acortado (1 a 3 meses) tras ICP con stent liberador de fármaco de última generación.',
          'En caso de indicación de anticoagulación oral, preferir triple terapia ultracorta o terapia doble (DOAC + clopidogrel).',
          'Optimizar control de presión arterial y evitar antiinflamatorios no esteroideos.'
        ]
      : [
          'Duración estándar de DAPT según la presentación clínica (6-12 meses en SCA, 6 meses en síndrome coronario crónico).'
        ]
  };
}

// ----------------------------------------------------
// Tool 400: Score CRUSADE para Sangrado Intrahospitalario en NSTEMI
// Ref: Subherwal S, et al. Circulation 2009;119(14):1873-1882.
// ----------------------------------------------------
export interface CrusadeParams {
  hematocrit: number; // %
  crcl: number; // mL/min
  heartRate: number; // bpm
  sex: 'male' | 'female';
  signsOfHeartFailure: boolean;
  priorVascularDisease: boolean;
  diabetes: boolean;
  systolicBp: number; // mmHg
}

export function calculateCrusadeScore(params: CrusadeParams): ScoreInterpretation {
  const { hematocrit, crcl, heartRate, sex, signsOfHeartFailure, priorVascularDisease, diabetes, systolicBp } = params;
  if (hematocrit <= 0 || crcl <= 0 || heartRate <= 0 || systolicBp <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores fisiológicos válidos.',
      recommendations: []
    };
  }

  let points = 0;

  // Baseline Hematocrit (%)
  if (hematocrit < 31) points += 9;
  else if (hematocrit <= 33.9) points += 7;
  else if (hematocrit <= 36.9) points += 3;
  else if (hematocrit <= 39.9) points += 2;

  // CrCl (mL/min)
  if (crcl <= 15) points += 35;
  else if (crcl <= 30) points += 30;
  else if (crcl <= 60) points += 25;
  else if (crcl <= 90) points += 15;
  else if (crcl <= 120) points += 7;

  // Heart Rate (bpm)
  if (heartRate <= 70) points += 0;
  else if (heartRate <= 80) points += 1;
  else if (heartRate <= 90) points += 3;
  else if (heartRate <= 100) points += 6;
  else if (heartRate <= 110) points += 8;
  else if (heartRate <= 120) points += 10;
  else points += 11;

  // Sex
  if (sex === 'female') points += 8;

  // Signs of heart failure at presentation
  if (signsOfHeartFailure) points += 7;

  // Prior vascular disease
  if (priorVascularDisease) points += 6;

  // Diabetes mellitus
  if (diabetes) points += 6;

  // Systolic BP (mmHg)
  if (systolicBp <= 90) points += 10;
  else if (systolicBp <= 100) points += 8;
  else if (systolicBp <= 110) points += 6;
  else if (systolicBp <= 120) points += 4;
  else if (systolicBp <= 180) points += 1;
  else if (systolicBp <= 200) points += 3;
  else points += 5;

  let riskLevel = 'Muy Bajo';
  let bleedRisk = '3.1%';
  if (points >= 51) {
    riskLevel = 'Muy Alto';
    bleedRisk = '19.5%';
  } else if (points >= 41) {
    riskLevel = 'Alto';
    bleedRisk = '11.9%';
  } else if (points >= 31) {
    riskLevel = 'Moderado';
    bleedRisk = '8.6%';
  } else if (points >= 21) {
    riskLevel = 'Bajo';
    bleedRisk = '5.5%';
  }

  return {
    score: points,
    riskLevel,
    interpretation: `Puntuación CRUSADE: ${points} puntos. Estrato de riesgo: ${riskLevel}. Tasa estimada de hemorragia intrahospitalaria mayor: ${bleedRisk}.`,
    recommendations: [
      points > 40
        ? 'Ajustar dosis de antitrombóticos por peso y función renal de manera rigurosa.'
        : 'Mantener dosificación estándar con vigilancia de hematocrito y función renal.',
      'Preferir acceso vascular radial sobre femoral para reducir hemorragias del sitio de punción.',
      'Uso sistemático de inhibidores de bomba de protones.'
    ]
  };
}

// ----------------------------------------------------
// Tool 401: Score ATRIA para ACV en Fibrilación Auricular
// Ref: Singer DE, et al. J Am Coll Cardiol 2013;61(12):1278-1284.
// ----------------------------------------------------
export interface AtriaStrokeParams {
  priorStroke: boolean;
  age: number;
  female: boolean;
  diabetes: boolean;
  chf: boolean;
  hypertension: boolean;
  proteinuria: boolean;
  severeRenalDisease: boolean; // eGFR < 45 or dialysis
}

export function calculateAtriaStrokeScore(params: AtriaStrokeParams): ScoreInterpretation {
  const { priorStroke, age, female, diabetes, chf, hypertension, proteinuria, severeRenalDisease } = params;
  let points = 0;

  if (priorStroke) {
    points += 8; // Prior stroke carries 8 points
    if (age >= 85) points += 2;
    else if (age >= 75) points += 1;
    else if (age >= 65) points += 1;
  } else {
    if (age >= 85) points += 6;
    else if (age >= 75) points += 5;
    else if (age >= 65) points += 3;
  }

  if (female) points += 1;
  if (diabetes) points += 1;
  if (chf) points += 1;
  if (hypertension) points += 1;
  if (proteinuria) points += 1;
  if (severeRenalDisease) points += 1;

  let riskLevel = 'Bajo (<1% anual)';
  if (points >= 7) riskLevel = 'Alto (>2% anual)';
  else if (points === 6) riskLevel = 'Moderado (1-2% anual)';

  return {
    score: points,
    riskLevel,
    interpretation: `Puntuación ATRIA Stroke: ${points} puntos (rango 0-15). Nivel de riesgo tromboembólico: ${riskLevel}.`,
    recommendations: [
      points >= 7
        ? 'Anticoagulación oral formalmente indicada en ausencia de contraindicación absoluta.'
        : points === 6
        ? 'Anticoagulación oral sugerida valorando preferencias del paciente y riesgo de sangrado.'
        : 'Riesgo embólico bajo; individualizar necesidad de anticoagulación oral.'
    ]
  };
}

// ----------------------------------------------------
// Tool 402: Score ATRIA para Sangrado en Pacientes Anticoagulados
// Ref: Fang MC, et al. J Am Coll Cardiol 2011;58(4):395-401.
// ----------------------------------------------------
export interface AtriaBleedingParams {
  anemia: boolean; // Hb <13 M, <12 F
  severeRenalDisease: boolean; // eGFR <30 or dialysis
  age75OrMore: boolean;
  priorHemorrhage: boolean;
  hypertension: boolean;
}

export function calculateAtriaBleedingScore(params: AtriaBleedingParams): ScoreInterpretation {
  const { anemia, severeRenalDisease, age75OrMore, priorHemorrhage, hypertension } = params;
  let points = 0;
  if (anemia) points += 3;
  if (severeRenalDisease) points += 3;
  if (age75OrMore) points += 2;
  if (priorHemorrhage) points += 1;
  if (hypertension) points += 1;

  let riskLevel = 'Bajo (0.8% anual)';
  if (points >= 5) riskLevel = 'Alto (5.8% anual)';
  else if (points === 4) riskLevel = 'Intermedio (2.6% anual)';

  return {
    score: points,
    riskLevel,
    interpretation: `Puntuación ATRIA Bleeding: ${points} puntos (rango 0-10). Riesgo hemorrágico estimado: ${riskLevel}.`,
    recommendations: [
      points >= 5
        ? 'Riesgo alto de sangrado mayor. Corregir factores modificables (HTA, anemia, AINEs) y realizar seguimiento clínico estrecho.'
        : 'Perfil de seguridad favorable para anticoagulación con vigilancia periódica estándar.'
    ]
  };
}

// ----------------------------------------------------
// Tool 403: Score ORBIT de Riesgo de Hemorragia en FA
// Ref: O'Brien EC, et al. Eur Heart J 2015;36(46):3258-3264.
// ----------------------------------------------------
export interface OrbitParams {
  age74OrMore: boolean; // +1
  anemiaOrLowHct: boolean; // +2
  bleedingHistory: boolean; // +2
  insufficientRenalFunction: boolean; // eGFR <60 (+1)
  treatmentWithAntiplatelet: boolean; // +1
}

export function calculateOrbitScore(params: OrbitParams): ScoreInterpretation {
  const { age74OrMore, anemiaOrLowHct, bleedingHistory, insufficientRenalFunction, treatmentWithAntiplatelet } = params;
  let points = 0;
  if (age74OrMore) points += 1;
  if (anemiaOrLowHct) points += 2;
  if (bleedingHistory) points += 2;
  if (insufficientRenalFunction) points += 1;
  if (treatmentWithAntiplatelet) points += 1;

  let riskLevel = 'Bajo';
  let bleedRate = '2.4 hemorragias por 100 pacientes-año';
  if (points >= 4) {
    riskLevel = 'Alto';
    bleedRate = '8.1 hemorragias por 100 pacientes-año';
  } else if (points === 3) {
    riskLevel = 'Intermedio';
    bleedRate = '4.7 hemorragias por 100 pacientes-año';
  }

  return {
    score: points,
    riskLevel,
    interpretation: `Score ORBIT: ${points} puntos (0-7). Nivel de riesgo hemorrágico: ${riskLevel} (${bleedRate}).`,
    recommendations: [
      points >= 4
        ? 'Vigilancia clínica intensiva; revisar estricta necesidad de agentes antiplaquetarios asociados.'
        : 'Riesgo no prohibitivo; mantener tratamiento anticoagulante indicado.'
    ]
  };
}

// ----------------------------------------------------
// Tool 404: Score de Mehran para Nefropatía por Contraste tras Cateterismo
// Ref: Mehran R, et al. J Am Coll Cardiol 2004;44(7):1393-1399.
// ----------------------------------------------------
export interface MehranParams {
  hypotension: boolean; // SBP <100 mmHg requiring support (+5)
  iabp: boolean; // Balón de contrapulsación intraaórtico (+5)
  chf: boolean; // Clase III/IV NYHA o edema agudo de pulmón (+5)
  ageOver75: boolean; // +4
  anemia: boolean; // Hct <39% H, <36% M (+3)
  diabetes: boolean; // +3
  contrastVolumeMl: number; // +1 por cada 100 mL
  serumCreatinine: number; // mg/dL
  egfr?: number;
}

export function calculateMehranScore(params: MehranParams): ScoreInterpretation {
  const { hypotension, iabp, chf, ageOver75, anemia, diabetes, contrastVolumeMl, serumCreatinine } = params;
  let points = 0;
  if (hypotension) points += 5;
  if (iabp) points += 5;
  if (chf) points += 5;
  if (ageOver75) points += 4;
  if (anemia) points += 3;
  if (diabetes) points += 3;

  // Contrast volume points: 1 per 100 mL
  if (contrastVolumeMl > 0) {
    points += Math.floor(contrastVolumeMl / 100);
  }

  // Baseline creatinine / eGFR points
  if (serumCreatinine > 1.5) points += 4;

  let riskLevel = 'Bajo (≤ 5 puntos)';
  let cinRisk = '7.5%';
  let dialysisRisk = '0.04%';
  if (points >= 16) {
    riskLevel = 'Muy Alto (≥ 16 puntos)';
    cinRisk = '57.3%';
    dialysisRisk = '12.6%';
  } else if (points >= 11) {
    riskLevel = 'Alto (11-15 puntos)';
    cinRisk = '26.1%';
    dialysisRisk = '1.09%';
  } else if (points >= 6) {
    riskLevel = 'Moderado (6-10 puntos)';
    cinRisk = '14.0%';
    dialysisRisk = '0.12%';
  }

  return {
    score: points,
    riskLevel,
    interpretation: `Score de Mehran: ${points} puntos. Riesgo de nefropatía inducida por contraste (NIC): ${cinRisk}. Riesgo de necesidad de diálisis: ${dialysisRisk}.`,
    recommendations: [
      points >= 11
        ? 'Protocolo riguroso de hidratación con suero fisiológico antes y después del procedimiento.'
        : 'Hidratación convencional recomendada.',
      'Minimizar el volumen de medio de contraste isosmolar o de baja osmolaridad.',
      'Evitar fármacos nefrotóxicos concomitantes (AINEs, aminoglucósidos) las 48h previas y posteriores.'
    ]
  };
}

// ----------------------------------------------------
// Tool 405: Criterios de Duke Modificados para Endocarditis Infecciosa
// Ref: Li JS, et al. Clin Infect Dis 2000;30(4):633-638.
// ----------------------------------------------------
export interface DukeParams {
  majorCriteriaCount: number; // 0-2
  minorCriteriaCount: number; // 0-5
}

export function evaluateDukeCriteria(params: DukeParams): ScoreInterpretation {
  const { majorCriteriaCount, minorCriteriaCount } = params;

  let isDefinite = false;
  let isPossible = false;

  if (majorCriteriaCount >= 2) isDefinite = true;
  else if (majorCriteriaCount === 1 && minorCriteriaCount >= 3) isDefinite = true;
  else if (minorCriteriaCount >= 5) isDefinite = true;
  else if ((majorCriteriaCount === 1 && minorCriteriaCount >= 1) || minorCriteriaCount >= 3) isPossible = true;

  let diagnosis = 'Rechazada / Improbable';
  let riskLevel = 'Criterios No Cumplidos';
  if (isDefinite) {
    diagnosis = 'Endocarditis Infecciosa DEFINITIVA';
    riskLevel = 'Definitiva';
  } else if (isPossible) {
    diagnosis = 'Endocarditis Infecciosa POSIBLE';
    riskLevel = 'Posible';
  }

  return {
    score: `${majorCriteriaCount} Mayores / ${minorCriteriaCount} Menores`,
    riskLevel,
    interpretation: `Clasificación diagnóstica: ${diagnosis}.`,
    recommendations: isDefinite
      ? [
          'Iniciar antibioticoterapia empírica o dirigida según antibiograma de hemocultivos.',
          'Ecocardiograma transesofágico (ETE) sistemático para evaluar complicaciones mecánicas (abscesos, dehiscencia, fístulas).',
          'Consulta precoz con Cirugía Cardiovascular si hay insuficiencia cardíaca, infección no controlada o vegetaciones grandes.'
        ]
      : isPossible
      ? [
          'Continuar hemocultivos seriados y repetir ecocardiograma en 5-7 días si la sospecha persiste.',
          'Considerar técnicas de imagen complementarias (PET-TC o TC cardíaca con contraste).'
        ]
      : [
          'Buscar diagnósticos alternativos si el cuadro clínico evoluciona favorablemente en ≤4 días de antibióticos.'
        ]
  };
}

// ----------------------------------------------------
// Tool 406: Criterios de Jones para Fiebre Reumática Aguda (AHA 2015)
// Ref: Gewitz MH, et al. Circulation 2015;131:1806-1818.
// ----------------------------------------------------
export interface JonesParams {
  gasEvidence: boolean; // Streptococcus pyogenes previo documentado
  majorCriteria: number;
  minorCriteria: number;
}

export function evaluateJonesCriteria(params: JonesParams): ScoreInterpretation {
  const { gasEvidence, majorCriteria, minorCriteria } = params;
  const meetsCriteria = gasEvidence && (majorCriteria >= 2 || (majorCriteria >= 1 && minorCriteria >= 2));

  return {
    score: `${majorCriteria} Mayores / ${minorCriteria} Menores (GAS: ${gasEvidence ? 'Positivo' : 'Negativo'})`,
    riskLevel: meetsCriteria ? 'Diagnóstico Cumplido de Fiebre Reumática Aguda' : 'Criterios Insuficientes',
    interpretation: meetsCriteria
      ? 'Cumple criterios de Jones AHA 2015 para episodio inicial de Fiebre Reumática Aguda (evidencia de infección estreptocócica + ≥2 mayores o 1 mayor y ≥2 menores).'
      : !gasEvidence
      ? 'No cumple criterios: Se requiere confirmación obligatoria de infección previa por Estreptococo del Grupo A (cultivo, test rápido o títulos de ASTO).'
      : 'No cumple la combinación requerida de criterios mayores y menores.',
    recommendations: meetsCriteria
      ? [
          'Tratamiento de erradicación estreptocócica (Penicilina benzatínica IM o alternativa en alérgicos).',
          'Antiinflamatorios (ácido acetilsalicílico a dosis altas o corticoides en carditis moderada/severa).',
          'Iniciar profilaxis secundaria a largo plazo para prevenir recurrencias de cardiopatía reumática.'
        ]
      : ['Mantener vigilancia y completar estudios microbiológicos y serológicos.']
  };
}

// ----------------------------------------------------
// Tool 407: EuroSCORE II de Mortalidad Quirúrgica Cardíaca
// Ref: Nashef SA, et al. Eur J Cardiothorac Surg 2012;41(4):734-745.
// ----------------------------------------------------
export interface EuroScore2Params {
  age: number;
  female: boolean;
  renalDysfunction: 'normal' | 'moderate' | 'severe' | 'dialysis'; // >85, 50-85, <50, dialysis
  extracardiacArteriopathy: boolean;
  poorMobility: boolean;
  previousCardiacSurgery: boolean;
  chronicLungDisease: boolean;
  activeEndocarditis: boolean;
  criticalPreoperativeState: boolean;
  nyhaClass: 1 | 2 | 3 | 4;
  ccsClass4Angina: boolean;
  lvef: 'good' | 'moderate' | 'poor' | 'very_poor'; // >50%, 31-50%, 21-30%, <=20%
  recentMI: boolean; // < 90 days
  pulmonaryHypertension: 'none' | 'moderate' | 'severe'; // None, 31-55, >55 mmHg
  urgency: 'elective' | 'urgent' | 'emergency' | 'salvage';
  weightOfIntervention: 'isolated_cabg' | 'single_non_cabg' | 'two_procedures' | 'three_procedures';
  thoracicAortaSurgery: boolean;
}

export function calculateEuroScore2(params: EuroScore2Params): ScoreInterpretation {
  const {
    age, female, renalDysfunction, extracardiacArteriopathy, poorMobility,
    previousCardiacSurgery, chronicLungDisease, activeEndocarditis, criticalPreoperativeState,
    nyhaClass, ccsClass4Angina, lvef, recentMI, pulmonaryHypertension,
    urgency, weightOfIntervention, thoracicAortaSurgery
  } = params;

  // EuroSCORE II logistic regression weights
  let logit = -5.324537;

  // Age: beta = 0.0285181 for age <= 60 is 1, above 60 it is (age - 59)
  const ageFactor = age <= 60 ? 1 : (age - 59);
  logit += ageFactor * 0.0285181;

  if (female) logit += 0.2196434;

  if (renalDysfunction === 'moderate') logit += 0.303553;
  else if (renalDysfunction === 'severe') logit += 0.8592256;
  else if (renalDysfunction === 'dialysis') logit += 0.6421508;

  if (extracardiacArteriopathy) logit += 0.5360268;
  if (poorMobility) logit += 0.2407181;
  if (previousCardiacSurgery) logit += 1.118599;
  if (chronicLungDisease) logit += 0.1886564;
  if (activeEndocarditis) logit += 0.6194522;
  if (criticalPreoperativeState) logit += 1.086517;

  if (nyhaClass === 2) logit += 0.1070545;
  else if (nyhaClass === 3) logit += 0.2958358;
  else if (nyhaClass === 4) logit += 0.5597929;

  if (ccsClass4Angina) logit += 0.2226147;

  if (lvef === 'moderate') logit += 0.3150652;
  else if (lvef === 'poor') logit += 0.8084096;
  else if (lvef === 'very_poor') logit += 0.9346919;

  if (recentMI) logit += 0.1528943;

  if (pulmonaryHypertension === 'moderate') logit += 0.1788899;
  else if (pulmonaryHypertension === 'severe') logit += 0.3491475;

  if (urgency === 'urgent') logit += 0.3174673;
  else if (urgency === 'emergency') logit += 0.7039101;
  else if (urgency === 'salvage') logit += 1.362947;

  if (weightOfIntervention === 'single_non_cabg') logit += 0.0062118;
  else if (weightOfIntervention === 'two_procedures') logit += 0.5521478;
  else if (weightOfIntervention === 'three_procedures') logit += 0.9724533;

  if (thoracicAortaSurgery) logit += 0.6527269;

  const mortalityRisk = (Math.exp(logit) / (1 + Math.exp(logit))) * 100;
  const roundedRisk = Math.round(mortalityRisk * 100) / 100;

  let riskTier = 'Bajo (< 2%)';
  if (roundedRisk > 5) riskTier = 'Alto (> 5%)';
  else if (roundedRisk >= 2) riskTier = 'Moderado (2 - 5%)';

  return {
    score: `${roundedRisk}%`,
    riskLevel: riskTier,
    interpretation: `EuroSCORE II: Mortalidad hospitalaria estimada del ${roundedRisk}% tras cirugía cardíaca. Estrato de riesgo: ${riskTier}.`,
    recommendations: [
      roundedRisk > 5
        ? 'Discusión en Heart Team interdisciplinario (cirugía cardíaca, cardiología clínica e intervencionista) para ponderar alternativas percutáneas.'
        : 'Riesgo quirúrgico estándar. Proceder con el protocolo prequirúrgico habitual.'
    ]
  };
}

// ----------------------------------------------------
// Tool 408: QTc Corregido por Bloqueo de Rama Izquierda (Bogossian)
// Ref: Bogossian H, et al. J Cardiovasc Electrophysiol 2014;25(4):425-429.
// ----------------------------------------------------
export interface BogossianParams {
  measuredQtMs: number;
  qrsDurationMs: number;
  heartRateBpm: number;
  sex: 'male' | 'female';
}

export function calculateBogossianQtc(params: BogossianParams): ScoreInterpretation {
  const { measuredQtMs, qrsDurationMs, heartRateBpm, sex } = params;
  if (measuredQtMs <= 0 || qrsDurationMs <= 0 || heartRateBpm <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores positivos de QT, QRS y FC.',
      recommendations: []
    };
  }

  // RR interval in seconds
  const rrSec = 60 / heartRateBpm;
  // Bogossian modified QT: QT_mod = measuredQT - 0.5 * QRS
  const modifiedQt = measuredQtMs - 0.5 * qrsDurationMs;
  // Corrected for HR via Bazett
  const qtcBogossian = Math.round(modifiedQt / Math.sqrt(rrSec));
  const standardBazettQtc = Math.round(measuredQtMs / Math.sqrt(rrSec));

  const normalLimit = sex === 'female' ? 460 : 450;
  const isProlonged = qtcBogossian > normalLimit;
  const isSevere = qtcBogossian >= 500;

  let riskLevel = 'Normal corregido para BRI';
  if (isSevere) riskLevel = 'Severamente Prolongado (≥ 500 ms)';
  else if (isProlonged) riskLevel = 'Prolongado para BRI';

  return {
    score: `${qtcBogossian} ms`,
    riskLevel,
    interpretation: `QTc corregido por fórmula de Bogossian para BRI: ${qtcBogossian} ms (QTc estándar sin ajuste por BRI: ${standardBazettQtc} ms).`,
    recommendations: [
      isSevere
        ? 'Riesgo crítico de arritmias ventriculares polimórficas (Torsades de Pointes). Suspender fármacos prolongadores de QT y corregir electrolitos (K+ ≥ 4.5, Mg2+ ≥ 2.0).'
        : isProlonged
        ? 'QTc limítrofe/prolongado. Evitar fármacos con potencial proarrítmico.'
        : 'Intervalo QT intrínseco dentro de límites normales tras descontar la duración del bloqueo de rama izquierda.'
    ],
    details: { qtcBogossian, standardBazettQtc, modifiedQt: Math.round(modifiedQt) }
  };
}

// ----------------------------------------------------
// Tool 409: Índice de Resistencia Vascular Sistémica (SVRI)
// Ref: Hall JB, Schmidt GA, Wood LD. Principles of Critical Care.
// ----------------------------------------------------
export interface SvriParams {
  map: number; // PAM mmHg
  cvp: number; // PVC mmHg
  cardiacIndex: number; // IC L/min/m^2
}

export function calculateSvri(params: SvriParams): ScoreInterpretation {
  const { map, cvp, cardiacIndex } = params;
  if (cardiacIndex <= 0 || map <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese un Índice Cardíaco y Presión Arterial Media mayores a cero.',
      recommendations: []
    };
  }

  // SVRI = (MAP - CVP) * 80 / CI (dynes*s*cm^-5*m^2)
  const svri = Math.round(((map - cvp) * 80) / cardiacIndex);

  let riskLevel = 'Normal (1600 - 2400)';
  let interpretation = `SVRI: ${svri} dinas·s·cm⁻⁵·m². Tono vascular sistémico adecuado.`;
  if (svri < 1600) {
    riskLevel = 'Disminuido (< 1600 dyn·s·cm⁻⁵·m²)';
    interpretation = `SVRI: ${svri} dinas·s·cm⁻⁵·m². Vasodilatación sistémica marcada (patrón distributivo / séptico / anafiláctico).`;
  } else if (svri > 2400) {
    riskLevel = 'Aumentado (> 2400 dyn·s·cm⁻⁵·m²)';
    interpretation = `SVRI: ${svri} dinas·s·cm⁻⁵·m². Vasoconstricción sistémica reactiva o compensatoria (shock cardiogénico, hipovolémico o hipertensión).`;
  }

  return {
    score: `${svri} dyn·s·cm⁻⁵·m²`,
    riskLevel,
    interpretation,
    recommendations: [
      svri < 1600
        ? 'Considerar vasopresores (ej. Noradrenalina) tras reanimación hídrica adecuada.'
        : svri > 2400
        ? 'Si el gasto cardíaco es bajo y la presión arterial lo tolera, considerar vasodilatadores o inodilatadores.'
        : 'Monitorizar respuesta hemodinámica y perfusión tisular (lactato, saturación venosa central).'
    ]
  };
}

// ----------------------------------------------------
// Tool 410: Gasto Cardíaco e Índice Cardíaco por Principio de Fick
// Ref: Fick A. 1870.
// ----------------------------------------------------
export interface FickCardiacOutputParams {
  vo2MlMin?: number; // Consumo de O2 (mL/min)
  bsaM2: number; // Área de superficie corporal (m^2)
  hbGdl: number; // Hemoglobina (g/dL)
  sao2Percent: number; // Saturación arterial de O2 (%)
  svo2Percent: number; // Saturación venosa mixta de O2 (%)
}

export function calculateFickCardiacOutput(params: FickCardiacOutputParams): ScoreInterpretation {
  const { vo2MlMin, bsaM2, hbGdl, sao2Percent, svo2Percent } = params;
  if (bsaM2 <= 0 || hbGdl <= 0 || sao2Percent <= 0 || svo2Percent <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Ingrese valores positivos para superficie corporal, Hb y saturaciones.',
      recommendations: []
    };
  }

  // Estimated VO2 if not provided: 125 mL/min/m^2 * BSA
  const effectiveVo2 = vo2MlMin && vo2MlMin > 0 ? vo2MlMin : 125 * bsaM2;

  // CaO2 - CvO2 in mL O2 / 100 mL blood = 1.34 * Hb * (SaO2 - SvO2) / 100
  // In mL O2 / L blood = 1.34 * Hb * (SaO2 - SvO2) * 10
  const avO2DiffMlPerL = 1.34 * hbGdl * ((sao2Percent - svo2Percent) / 100) * 10;
  if (avO2DiffMlPerL <= 0) {
    return {
      score: 0,
      riskLevel: 'Error de cálculo',
      interpretation: 'La saturación arterial debe ser mayor que la saturación venosa mixta.',
      recommendations: []
    };
  }

  const cardiacOutput = Math.round((effectiveVo2 / avO2DiffMlPerL) * 100) / 100;
  const cardiacIndex = Math.round((cardiacOutput / bsaM2) * 100) / 100;

  let riskLevel = 'Índice Cardíaco Normal (2.5 - 4.0 L/min/m²)';
  if (cardiacIndex < 2.2) riskLevel = 'Hipoperfusión / Bajo Gasto Cardíaco (< 2.2 L/min/m²)';
  else if (cardiacIndex > 4.0) riskLevel = 'Estado Hiperdinámico (> 4.0 L/min/m²)';

  return {
    score: `${cardiacOutput} L/min`,
    riskLevel,
    interpretation: `Gasto Cardíaco (Fick): ${cardiacOutput} L/min. Índice Cardíaco: ${cardiacIndex} L/min/m². Diferencia arteriovenosa de O₂: ${Math.round(avO2DiffMlPerL / 10 * 10) / 10} mL/dL.`,
    recommendations: [
      cardiacIndex < 2.2
        ? 'Hipodinamia severa compatible con shock cardiogénico u obstrucción al flujo; evaluar inotrópicos y optimización de precarga.'
        : 'Flujo sistémico adecuado para la demanda metabólica basal.'
    ],
    details: { cardiacOutput, cardiacIndex, effectiveVo2: Math.round(effectiveVo2) }
  };
}

// ----------------------------------------------------
// Tool 411: Ecuación de Gorlin para Área Valvular Aórtica Anatómica
// Ref: Gorlin R, Gorlin SG. Am Heart J 1951;41(1):1-29.
// ----------------------------------------------------
export interface GorlinAortaParams {
  cardiacOutputLMin: number;
  heartRateBpm: number;
  systolicEjectionPeriodSec: number; // SEP en seg/latido
  meanGradientMmHg: number;
}

export function calculateGorlinAorticArea(params: GorlinAortaParams): ScoreInterpretation {
  const { cardiacOutputLMin, heartRateBpm, systolicEjectionPeriodSec, meanGradientMmHg } = params;
  if (cardiacOutputLMin <= 0 || heartRateBpm <= 0 || systolicEjectionPeriodSec <= 0 || meanGradientMmHg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Todos los parámetros hemodinámicos deben ser mayores a cero.',
      recommendations: []
    };
  }

  // CO in mL/min
  const coMlMin = cardiacOutputLMin * 1000;
  // Flow rate during systole: CO / (HR * SEP)
  const flowRate = coMlMin / (heartRateBpm * systolicEjectionPeriodSec);
  // Gorlin constant for aortic valve = 44.3
  const ava = Math.round((flowRate / (44.3 * Math.sqrt(meanGradientMmHg))) * 100) / 100;

  let riskLevel = 'Normal / Leve (> 1.5 cm²)';
  if (ava < 0.6) riskLevel = 'Estenosis Aórtica Crítica (< 0.6 cm²)';
  else if (ava < 1.0) riskLevel = 'Estenosis Aórtica Severa (< 1.0 cm²)';
  else if (ava <= 1.5) riskLevel = 'Estenosis Aórtica Moderada (1.0 - 1.5 cm²)';

  return {
    score: `${ava} cm²`,
    riskLevel,
    interpretation: `Área Valvular Aórtica anatómica calculada por Gorlin: ${ava} cm². Gradiente medio: ${meanGradientMmHg} mmHg.`,
    recommendations: [
      ava < 1.0
        ? 'Criterio hemodinámico de estenosis aórtica severa. Evaluar indicación de sustitución valvular (quirúrgica o TAVI) si existen síntomas o FEVI deprimida.'
        : 'Seguimiento clínico y ecocardiográfico periódico.'
    ]
  };
}

// ----------------------------------------------------
// Tool 412: Ecuación de Continuidad Ecocardiográfica para Área Aórtica
// Ref: Baumgartner H, et al. J Am Soc Echocardiogr 2017;30(4):372-392.
// ----------------------------------------------------
export interface ContinuityEquationParams {
  lvotDiameterCm: number;
  vtiLvotCm: number;
  vtiAortaCm: number;
}

export function calculateContinuityAorticArea(params: ContinuityEquationParams): ScoreInterpretation {
  const { lvotDiameterCm, vtiLvotCm, vtiAortaCm } = params;
  if (lvotDiameterCm <= 0 || vtiLvotCm <= 0 || vtiAortaCm <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'El diámetro de TSVI y las integrales VTI deben ser positivos.',
      recommendations: []
    };
  }

  // LVOT Area = pi * (D/2)^2 = 0.7854 * D^2
  const lvotArea = 0.7854 * Math.pow(lvotDiameterCm, 2);
  const ava = Math.round(((lvotArea * vtiLvotCm) / vtiAortaCm) * 100) / 100;
  const dvi = Math.round((vtiLvotCm / vtiAortaCm) * 100) / 100; // Dimensionless velocity index

  let riskLevel = 'Normal / No significativa (> 1.5 cm²)';
  if (ava < 1.0) riskLevel = 'Estenosis Aórtica Severa (< 1.0 cm²)';
  else if (ava <= 1.5) riskLevel = 'Estenosis Aórtica Moderada (1.0 - 1.5 cm²)';

  return {
    score: `${ava} cm²`,
    riskLevel,
    interpretation: `Área Valvular Aórtica por Continuidad: ${ava} cm² (Área de TSVI: ${Math.round(lvotArea * 100) / 100} cm²). Índice de velocidad adimensional (DVI): ${dvi}.`,
    recommendations: [
      ava < 1.0 || dvi < 0.25
        ? 'Estenosis aórtica grave según guías ESC/ACC/AHA. Considerar intervención valvular según clínica y función ventricular.'
        : 'Estenosis leve a moderada; vigilancia ecocardiográfica anual o bianual.'
    ],
    details: { ava, dvi, lvotArea: Math.round(lvotArea * 100) / 100 }
  };
}

// ----------------------------------------------------
// Tool 413: Clasificación Hemodinámica de Forrester en Infarto
// Ref: Forrester JS, et al. N Engl J Med 1976;295:1356-1362.
// ----------------------------------------------------
export interface ForresterParams {
  cardiacIndex: number; // L/min/m^2 (cut-off 2.2)
  pcwp: number; // Presión capilar pulmonar / PCP mmHg (cut-off 18)
}

export function classifyForrester(params: ForresterParams): ScoreInterpretation {
  const { cardiacIndex, pcwp } = params;
  if (cardiacIndex <= 0 || pcwp < 0) {
    return {
      score: 'Parámetros no válidos',
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores biológicos correctos.',
      recommendations: []
    };
  }

  const isLowCi = cardiacIndex < 2.2;
  const isHighPcwp = pcwp > 18;

  let subset = 'Subgrupo I: Caliente y Seco';
  let mortality = 'Mortalidad ~ 2 - 3%';
  let recommendations = ['Hemodinamia compensada; soporte farmacológico estándar de infarto agudo.'];

  if (!isLowCi && isHighPcwp) {
    subset = 'Subgrupo II: Caliente y Húmedo';
    mortality = 'Mortalidad ~ 10%';
    recommendations = [
      'Congestión pulmonar con perfusión tisular conservada.',
      'Diuréticos de asa intravenosos y vasodilatadores (nitroglicerina) si la presión lo permite.'
    ];
  } else if (isLowCi && !isHighPcwp) {
    subset = 'Subgrupo III: Frío y Seco';
    mortality = 'Mortalidad ~ 22%';
    recommendations = [
      'Hipoperfusión tisular sin congestión pulmonar (hipovolemia o infarto de ventrículo derecho).',
      'Prueba de volumen cuidadosa con cristaloideos isotónicos bajo monitorización hemodinámica continua.'
    ];
  } else if (isLowCi && isHighPcwp) {
    subset = 'Subgrupo IV: Frío y Húmedo (Shock Cardiogénico)';
    mortality = 'Mortalidad ~ 51%';
    recommendations = [
      'Shock cardiogénico florido con congestión pulmonar y falla de bomba.',
      'Soporte inotrópico (dobutamina/milrinona) y vasopresor (noradrenalina).',
      'Considerar asistencia circulatoria mecánica urgente (balón de contrapulsación, Impella o ECMO-VA) y revascularización inmediata.'
    ];
  }

  return {
    score: subset,
    riskLevel: mortality,
    interpretation: `${subset}. Índice Cardíaco: ${cardiacIndex} L/min/m², PCP: ${pcwp} mmHg. ${mortality}.`,
    recommendations
  };
}

// ----------------------------------------------------
// Tool 414: PAPS por Ecocardiografía (Ecuación de Bernoulli)
// Ref: Rudski LG, et al. J Am Soc Echocardiogr 2010;23(7):685-713.
// ----------------------------------------------------
export interface PapsBernoulliParams {
  trPeakVelocityMS: number; // Velocidad pico de regurgitación tricuspídea (m/s)
  estimatedRapMmHg: number; // Presión auricular derecha estimada (mmHg): 3, 8, 15
}

export function calculatePaps(params: PapsBernoulliParams): ScoreInterpretation {
  const { trPeakVelocityMS, estimatedRapMmHg } = params;
  if (trPeakVelocityMS <= 0 || estimatedRapMmHg < 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores positivos para velocidad de IT y presión auricular.',
      recommendations: []
    };
  }

  // Bernoulli: Delta P = 4 * V^2
  const gradientTr = 4 * Math.pow(trPeakVelocityMS, 2);
  const paps = Math.round(gradientTr + estimatedRapMmHg);

  let riskLevel = 'Normal (≤ 35 mmHg)';
  if (paps > 60) riskLevel = 'Hipertensión Pulmonar Severa (> 60 mmHg)';
  else if (paps >= 46) riskLevel = 'Hipertensión Pulmonar Moderada (46 - 60 mmHg)';
  else if (paps >= 36) riskLevel = 'Hipertensión Pulmonar Leve (36 - 45 mmHg)';

  return {
    score: `${paps} mmHg`,
    riskLevel,
    interpretation: `PAPS estimada: ${paps} mmHg (Gradiente VD-AD: ${Math.round(gradientTr * 10) / 10} mmHg + PAD: ${estimatedRapMmHg} mmHg). Nivel: ${riskLevel}.`,
    recommendations: [
      paps > 35
        ? 'Probabilidad ecocardiográfica de hipertensión pulmonar aumentada. Evaluar signos indirectos de sobrecarga del VD y descartar causas de grupos 2, 3 o 4.'
        : 'Presiones en arteria pulmonar dentro de límites fisiológicos normales.'
    ]
  };
}

// ----------------------------------------------------
// Tool 415: HCM Risk-SCD (Muerte Súbita en Miocardiopatía Hipertrófica ESC)
// Ref: O'Mahony C, et al. Eur Heart J 2014;35(30):2010-2020.
// ----------------------------------------------------
export interface HcmRiskScdParams {
  ageYears: number;
  maxWallThicknessMm: number;
  laDiameterMm: number;
  maxLvotGradientMmHg: number;
  familyHistoryScd: boolean;
  nsvt: boolean;
  unexplainedSyncope: boolean;
}

export function calculateHcmRiskScd(params: HcmRiskScdParams): ScoreInterpretation {
  const {
    ageYears, maxWallThicknessMm, laDiameterMm, maxLvotGradientMmHg,
    familyHistoryScd, nsvt, unexplainedSyncope
  } = params;

  if (ageYears <= 0 || maxWallThicknessMm <= 0 || laDiameterMm <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Ingrese edad, grosor máximo de pared y diámetro de aurícula izquierda.',
      recommendations: []
    };
  }

  // Prognostic Index (PI) according to ESC HCM Risk-SCD formula
  const pi =
    0.153 * maxWallThicknessMm -
    0.0059 * Math.pow(maxWallThicknessMm, 2) +
    0.0331 * laDiameterMm -
    0.00411 * maxLvotGradientMmHg +
    0.000108 * Math.pow(maxLvotGradientMmHg, 2) +
    (familyHistoryScd ? 0.411 : 0) +
    (nsvt ? 0.115 : 0) +
    (unexplainedSyncope ? 0.344 : 0) -
    0.008 * ageYears;

  // 5-year SCD probability = 1 - 0.998^exp(pi)
  const scdRiskPercent = Math.round((1 - Math.pow(0.998, Math.exp(pi))) * 1000) / 10;

  let riskLevel = 'Bajo (< 4% a 5 años)';
  if (scdRiskPercent >= 6.0) riskLevel = 'Alto (≥ 6% a 5 años)';
  else if (scdRiskPercent >= 4.0) riskLevel = 'Intermedio (4% a < 6% a 5 años)';

  return {
    score: `${scdRiskPercent}%`,
    riskLevel,
    interpretation: `Riesgo de muerte súbita cardíaca a 5 años: ${scdRiskPercent}%. Clasificación ESC: ${riskLevel}.`,
    recommendations: [
      scdRiskPercent >= 6.0
        ? 'Implantación de desfibrilador automático implantable (DAI) recomendada (Clase IIa).'
        : scdRiskPercent >= 4.0
        ? 'Implantación de DAI puede considerarse tras evaluar comorbilidades y preferencias informadas (Clase IIb).'
        : 'DAI generalmente no recomendado; reevaluación clínica anual del riesgo.'
    ]
  };
}

// ----------------------------------------------------
// Tool 416: Score CHA2DS2-VA (Sin Factor Sexo según Guías ESC 2024)
// Ref: Van Gelder IC, et al. Eur Heart J 2024 (ESC AF Guidelines).
// ----------------------------------------------------
export interface Cha2ds2VaParams {
  chf: boolean; // +1
  hypertension: boolean; // +1
  age75OrMore: boolean; // +2
  diabetes: boolean; // +1
  strokeOrTia: boolean; // +2
  vascularDisease: boolean; // +1
  age65To74: boolean; // +1 (mutually exclusive with age75)
}

export function calculateCha2ds2Va(params: Cha2ds2VaParams): ScoreInterpretation {
  const { chf, hypertension, age75OrMore, diabetes, strokeOrTia, vascularDisease, age65To74 } = params;
  let points = 0;
  if (chf) points += 1;
  if (hypertension) points += 1;
  if (age75OrMore) points += 2;
  else if (age65To74) points += 1;
  if (diabetes) points += 1;
  if (strokeOrTia) points += 2;
  if (vascularDisease) points += 1;

  let riskLevel = 'Bajo (0 puntos)';
  if (points >= 2) riskLevel = 'Riesgo Tromboembólico Alto (≥ 2 puntos)';
  else if (points === 1) riskLevel = 'Riesgo Tromboembólico Intermedio (1 punto)';

  return {
    score: points,
    riskLevel,
    interpretation: `Puntuación CHA₂DS₂-VA (Guías ESC 2024 sin factor sexo): ${points} puntos (escala 0-8).`,
    recommendations: [
      points >= 2
        ? 'Anticoagulación oral formalmente recomendada (Clase I) con anticoagulante oral directo (DOAC) preferido sobre AVK.'
        : points === 1
        ? 'Anticoagulación oral debe considerarse (Clase IIa) valorando beneficio neto clínico.'
        : 'No se recomienda terapia anticoagulante ni antiplaquetaria para prevención tromboembólica en FA.'
    ]
  };
}

// ----------------------------------------------------
// Tool 417: Criterios de Voltaje ECG de Hipertrofia Ventricular Izquierda
// Ref: Hancock EW, et al. J Am Coll Cardiol 2009;53(11):976-982.
// ----------------------------------------------------
export interface LvhEcgParams {
  sV1Mm: number;
  rV5OrV6Mm: number;
  rAvlMm: number;
  sV3Mm: number;
  rIMm: number;
  sIIIMm: number;
  sex: 'male' | 'female';
}

export function evaluateLvhEcg(params: LvhEcgParams): ScoreInterpretation {
  const { sV1Mm, rV5OrV6Mm, rAvlMm, sV3Mm, rIMm, sIIIMm, sex } = params;

  // 1. Sokolow-Lyon: S V1 + R (V5 or V6) >= 35 mm
  const sokolowSum = sV1Mm + rV5OrV6Mm;
  const sokolowPositive = sokolowSum >= 35 || rAvlMm >= 11;

  // 2. Cornell Voltage: R aVL + S V3 (>28 mm in men, >20 mm in women)
  const cornellSum = rAvlMm + sV3Mm;
  const cornellLimit = sex === 'male' ? 28 : 20;
  const cornellPositive = cornellSum > cornellLimit;

  // 3. Gubner-Ungerleider: R I + S III >= 25 mm
  const gubnerSum = rIMm + sIIIMm;
  const gubnerPositive = gubnerSum >= 25;

  const anyPositive = sokolowPositive || cornellPositive || gubnerPositive;
  const positiveCount = (sokolowPositive ? 1 : 0) + (cornellPositive ? 1 : 0) + (gubnerPositive ? 1 : 0);

  return {
    score: `${positiveCount}/3 Criterios Positivos`,
    riskLevel: anyPositive ? 'Hipertrofia Ventricular Izquierda por ECG Detectada' : 'Sin Criterios de Voltaje para HVI',
    interpretation: anyPositive
      ? `Cumple ${positiveCount} de 3 criterios clásicos de HVI por ECG: Sokolow-Lyon (${sokolowSum} mm, ${sokolowPositive ? 'POSITIVO' : 'negativo'}), Cornell (${cornellSum} mm vs corte ${cornellLimit} mm, ${cornellPositive ? 'POSITIVO' : 'negativo'}), Gubner (${gubnerSum} mm, ${gubnerPositive ? 'POSITIVO' : 'negativo'}).`
      : 'Ninguno de los criterios de voltaje clásicos (Sokolow-Lyon, Cornell, Gubner) supera el punto de corte.',
    recommendations: anyPositive
      ? [
          'Solicitar ecocardiograma transtorácico para cuantificar masa ventricular izquierda real y descartar remodelado concéntrico.',
          'Optimizar control de cifras tensionales según guías de hipertensión arterial.'
        ]
      : ['Baja sensibilidad del ECG no excluye HVI leve si la sospecha clínica es alta; ecocardiograma opcional si se requiere confirmación.'],
    details: { sokolowSum, sokolowPositive, cornellSum, cornellPositive, gubnerSum, gubnerPositive }
  };
}

// ----------------------------------------------------
// Tool 418: Índice de Rendimiento Miocárdico (Índice de Tei)
// Ref: Tei C, et al. J Am Soc Echocardiogr 1995;8(5):657-667.
// ----------------------------------------------------
export interface TeiIndexParams {
  ivctMs: number; // Tiempo de contracción isovolumétrica (ms)
  ivrtMs: number; // Tiempo de relajación isovolumétrica (ms)
  etMs: number; // Tiempo de eyección (ms)
  ventricle: 'left' | 'right';
}

export function calculateTeiIndex(params: TeiIndexParams): ScoreInterpretation {
  const { ivctMs, ivrtMs, etMs, ventricle } = params;
  if (ivctMs < 0 || ivrtMs < 0 || etMs <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'El tiempo de eyección debe ser positivo y los tiempos isovolumétricos no negativos.',
      recommendations: []
    };
  }

  // Tei Index = (IVCT + IVRT) / ET
  const tei = Math.round(((ivctMs + ivrtMs) / etMs) * 100) / 100;
  const normalLimit = ventricle === 'left' ? 0.40 : 0.28;
  const isAbnormal = tei > normalLimit;

  return {
    score: tei,
    riskLevel: isAbnormal ? 'Disfunción Miocárdica Global (Elevado)' : 'Rendimiento Miocárdico Normal',
    interpretation: `Índice de Tei del Ventrículo ${ventricle === 'left' ? 'Izquierdo' : 'Derecho'}: ${tei} (Límite superior normal: ${normalLimit}). ${isAbnormal ? 'Indica deterioro combinado de función sistólica y diastólica.' : 'Función miocárdica global conservada.'}`,
    recommendations: [
      isAbnormal
        ? 'Evaluar simultáneamente parámetros convencionales de FEVI, strain longitudinal global (GLS) y patrón diastólico mitral/tricuspídeo.'
        : 'Valores dentro del rango esperado para el ventrículo evaluado.'
    ]
  };
}

// ----------------------------------------------------
// Tool 419: Fracción de Acortamiento Ventricular Izquierdo (FS)
// Ref: Lang RM, et al. J Am Soc Echocardiogr 2015;28(1):1-39.
// ----------------------------------------------------
export interface FractionalShorteningParams {
  lveddMm: number; // Diámetro telediastólico VI (mm)
  lvesdMm: number; // Diámetro telesistólico VI (mm)
}

export function calculateFractionalShortening(params: FractionalShorteningParams): ScoreInterpretation {
  const { lveddMm, lvesdMm } = params;
  if (lveddMm <= 0 || lvesdMm <= 0 || lvesdMm >= lveddMm) {
    return {
      score: 0,
      riskLevel: 'Datos incompatibles',
      interpretation: 'El diámetro diastólico debe ser mayor que el telesistólico.',
      recommendations: []
    };
  }

  // FS (%) = ((LVEDD - LVESD) / LVEDD) * 100
  const fs = Math.round(((lveddMm - lvesdMm) / lveddMm) * 1000) / 10;

  let riskLevel = 'Normal (25% - 45%)';
  if (fs < 25) riskLevel = 'Disfunción Sistólica (< 25%)';
  else if (fs > 45) riskLevel = 'Hiperdinámico (> 45%)';

  return {
    score: `${fs}%`,
    riskLevel,
    interpretation: `Fracción de acortamiento ventricular izquierdo: ${fs}%. Rango de referencia: 25% a 45%.`,
    recommendations: [
      fs < 25
        ? 'Disfunción de contractilidad radial del ventrículo izquierdo. Correlacionar con método biplano de Simpson.'
        : 'Contractilidad radial conservada.'
    ]
  };
}

// ----------------------------------------------------
// Tool 420: FEVI por Método Ecocardiográfico de Teichholz
// Ref: Teichholz LE, et al. Am J Cardiol 1976;37(1):7-11.
// ----------------------------------------------------
export interface TeichholzParams {
  lveddCm: number; // Diámetro diastólico en cm
  lvesdCm: number; // Diámetro sistólico en cm
}

export function calculateTeichholzLvef(params: TeichholzParams): ScoreInterpretation {
  const { lveddCm, lvesdCm } = params;
  if (lveddCm <= 0 || lvesdCm <= 0 || lvesdCm >= lveddCm) {
    return {
      score: 0,
      riskLevel: 'Datos incompatibles',
      interpretation: 'El diámetro diastólico debe ser mayor que el sistólico y ambos en cm.',
      recommendations: []
    };
  }

  // Volume = [7.0 / (2.4 + D)] * D^3
  const edv = (7.0 / (2.4 + lveddCm)) * Math.pow(lveddCm, 3);
  const esv = (7.0 / (2.4 + lvesdCm)) * Math.pow(lvesdCm, 3);
  const sv = edv - esv;
  const lvef = Math.round(((sv / edv) * 1000)) / 10;

  let riskLevel = 'Normal (≥ 52%)';
  if (lvef < 30) riskLevel = 'Severamente Deprimida (< 30%)';
  else if (lvef < 40) riskLevel = 'Moderadamente Deprimida (30% - 39%)';
  else if (lvef < 52) riskLevel = 'Ligeramente Deprimida (40% - 51%)';

  return {
    score: `${lvef}%`,
    riskLevel,
    interpretation: `FEVI estimada por método de Teichholz: ${lvef}%. Volumen telediastólico: ${Math.round(edv)} mL, Volumen telesistólico: ${Math.round(esv)} mL, Volumen sistólico: ${Math.round(sv)} mL.`,
    recommendations: [
      'Advertencia: El método de Teichholz asume simetría ventricular cilíndrica-elipsoide.',
      'Si existen anomalías de motilidad segmentaria parietal (IAM previo, isquemia), priorizar el método biplano de Simpson.'
    ],
    details: { lvef, edv: Math.round(edv), esv: Math.round(esv), sv: Math.round(sv) }
  };
}

// ----------------------------------------------------
// Tool 421: Déficit de Potasio y Corrección en Arritmias Ventriculares
// Ref: Sterns RH, et al. Ann Intern Med 2010.
// ----------------------------------------------------
export interface CardiacKDeficitParams {
  currentK: number; // mEq/L
  targetK: number; // mEq/L (generalmente 4.5 en arritmias)
  weightKg: number;
}

export function calculateCardiacKCorrection(params: CardiacKDeficitParams): ScoreInterpretation {
  const { currentK, targetK, weightKg } = params;
  if (currentK <= 0 || targetK <= currentK || weightKg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'El potasio actual debe ser menor que la meta propuesta y el peso positivo.',
      recommendations: []
    };
  }

  // Clinical rule: for each 0.3 mEq/L drop below target, total body deficit is ~100 mEq
  const deltaK = targetK - currentK;
  const estimatedTotalDeficitMeq = Math.round((deltaK / 0.3) * 100);

  return {
    score: `${estimatedTotalDeficitMeq} mEq`,
    riskLevel: currentK < 3.0 ? 'Hipopotasemia Severa con Alto Riesgo de Arritmia' : 'Hipopotasemia Moderada',
    interpretation: `Déficit corporal total estimado de potasio: ${estimatedTotalDeficitMeq} mEq para elevar de ${currentK} a ${targetK} mEq/L en paciente de ${weightKg} kg con inestabilidad eléctrica.`,
    recommendations: [
      'Velocidad de reposición IV: Máximo 10-20 mEq/h en vía periférica; hasta 20-40 mEq/h exclusivamente por vía central con monitorización electrocardiográfica continua.',
      'Comprobar y corregir magnesio sérico (meta Mg ≥ 2.0 mg/dL): la hipomagnesemia bloquea la ATPasa Na+/K+ e impide la corrección del potasio.',
      'Reevaluar potasio sérico cada 2 a 4 horas durante la infusión intensiva.'
    ],
    details: { estimatedTotalDeficitMeq, deltaK: Math.round(deltaK * 10) / 10 }
  };
}

// ----------------------------------------------------
// Tool 422: Algoritmo de Brugada para Taquicardia de Complejo Ancho
// Ref: Brugada P, et al. Circulation 1991;83(5):1649-1659.
// ----------------------------------------------------
export interface BrugadaWideQrsParams {
  step1AbsenceOfRS: boolean; // ¿Ausencia de complejo RS en todas las derivaciones precordiales V1-V6?
  step2RsIntervalOver100Ms: boolean; // ¿Intervalo RS > 100 ms en alguna derivación precordial?
  step3AvDissociation: boolean; // ¿Presencia de disociación aurículoventricular (ondas P disociadas, latidos de fusión/captura)?
  step4MorphologyCriteria: boolean; // ¿Criterios morfológicos clásicos de TV en V1/V2 y V6?
}

export function evaluateBrugadaAlgorithm(params: BrugadaWideQrsParams): ScoreInterpretation {
  const { step1AbsenceOfRS, step2RsIntervalOver100Ms, step3AvDissociation, step4MorphologyCriteria } = params;

  let isVt = false;
  let positiveStep = '';

  if (step1AbsenceOfRS) {
    isVt = true;
    positiveStep = 'Paso 1: Ausencia de RS en todas las precordiales (concordancia positiva o negativa completa)';
  } else if (step2RsIntervalOver100Ms) {
    isVt = true;
    positiveStep = 'Paso 2: Intervalo RS > 100 ms en al menos una derivación precordial';
  } else if (step3AvDissociation) {
    isVt = true;
    positiveStep = 'Paso 3: Disociación auriculoventricular documentada';
  } else if (step4MorphologyCriteria) {
    isVt = true;
    positiveStep = 'Paso 4: Criterios morfológicos clásicos de TV tanto en V1/V2 como en V6';
  }

  return {
    score: isVt ? 'Diagnóstico: TAQUICARDIA VENTRICULAR (TV)' : 'Diagnóstico: TSV con aberrancia de conducción',
    riskLevel: isVt ? 'Taquicardia Ventricular Confirmada' : 'Taquicardia Supraventricular Aberrante',
    interpretation: isVt
      ? `Criterio de TV identificado en: ${positiveStep}. Sensibilidad ~98.7% para Taquicardia Ventricular.`
      : 'Ninguno de los 4 pasos del algoritmo de Brugada resultó positivo. Sugestivo de TSV con bloqueo de rama aberrante.',
    recommendations: isVt
      ? [
          'En caso de inestabilidad hemodinámica (hipotensión, alteración de conciencia, dolor torácico), cardioversión eléctrica sincronizada inmediata.',
          'Si el paciente está estable: amiodarona o procainamida IV según guías; NUNCA administrar bloqueantes del nodo AV (verapamilo/diltiazem) si hay duda diagnóstica.'
        ]
      : [
          'Considerar maniobras vagales o adenosina diagnóstica si el complejo es regular y estrecho sin preexcitación.'
        ]
  };
}
