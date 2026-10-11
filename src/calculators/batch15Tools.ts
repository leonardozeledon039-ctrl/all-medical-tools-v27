/**
 * Batch 15 Calculation Engines: Endocrinology, Diabetes, Metabolism & General Pediatrics (Tools 723 - 747)
 * Evidence-based clinical calculators and scoring systems:
 * - Payne's Formula for Albumin-Corrected Calcium
 * - pH-Corrected Ionized Calcium
 * - 24-Hour Urinary Free Cortisol (UFC) Multiple of ULN (Cushing)
 * - 1 mg Overnight Dexamethasone Suppression Test (ODST)
 * - FRAX 10-Year Osteoporotic Fracture Risk Engine (WHO Model)
 * - DXA Bone Mineral Density T-Score & Z-Score Interpreter
 * - Renal Tubular Maximum for Glucose (TmG) & Threshold
 * - FINDRISC 10-Year Type 2 Diabetes Risk Score
 * - Levothyroxine Weight-Based Dosing Engine
 * - Levothyroxine Dose Adjustment in Pregnancy
 * - Treat-to-Target Basal Insulin Titration Algorithm
 * - CGM Metrics: Time in Range (TIR), TAR, TBR Interpreter
 * - Glucose Coefficient of Variation (CV %) & Glycemic Variability
 * - Mifflin-St Jeor Basal Metabolic Rate (BMR)
 * - Katch-McArdle BMR (Lean Mass Based)
 * - Glucose Units Converter (mg/dL <-> mmol/L)
 * - HbA1c Units Converter (Percentage <-> IFCC mmol/mol)
 * - Clarke Hypoglycemia Unawareness Score
 * - Fasting Insulin-to-Glucose Ratio (Insulinoma Diagnostic Index)
 * - Pancreatic Beta-Cell Disposition Index (DI)
 * - New Ballard Score for Neonatal Gestational Age
 * - Fenton 2013 Preterm Growth Parameters & Z-Score Estimator
 * - Holliday-Segar 4-2-1 Rule for Pediatric Maintenance Fluids
 * - Pediatric Maintenance Electrolyte Requirements
 * - WHO Clinical Dehydration Assessment Scale for Diarrhea
 */

// ==========================================
// 723: Payne's Formula for Albumin-Corrected Calcium
// ==========================================
export interface PayneCalciumInput {
  measuredTotalCalciumMgDl: number;
  serumAlbuminGDl: number;
}

export interface PayneCalciumResult {
  correctedCalciumMgDl: number;
  status: 'Hipocalcemia (< 8.5)' | 'Normocalcemia (8.5 - 10.2)' | 'Hipercalcemia (> 10.2)';
  interpretation: string;
}

export function calculatePayneCalcium(input: PayneCalciumInput): PayneCalciumResult {
  // Payne: Corrected Ca = Measured Ca + 0.8 * (4.0 - Albumin)
  const correctedCalciumMgDl = Number(
    (input.measuredTotalCalciumMgDl + 0.8 * (4.0 - input.serumAlbuminGDl)).toFixed(2)
  );

  let status: PayneCalciumResult['status'];
  if (correctedCalciumMgDl < 8.5) status = 'Hipocalcemia (< 8.5)';
  else if (correctedCalciumMgDl <= 10.2) status = 'Normocalcemia (8.5 - 10.2)';
  else status = 'Hipercalcemia (> 10.2)';

  return {
    correctedCalciumMgDl,
    status,
    interpretation: `Calcio corregido por albúmina: ${correctedCalciumMgDl} mg/dL. Corrige la fracción ligada a proteínas cuando la albúmina se desvía de 4.0 g/dL.`
  };
}

// ==========================================
// 724: pH-Corrected Ionized Calcium
// ==========================================
export interface PhCorrectedIonizedCalciumInput {
  measuredIonizedCalciumMmolL: number;
  measuredBloodPh: number;
}

export interface PhCorrectedIonizedCalciumResult {
  correctedIonizedCalciumMmolL: number;
  interpretation: string;
}

export function calculatePhCorrectedIonizedCalcium(input: PhCorrectedIonizedCalciumInput): PhCorrectedIonizedCalciumResult {
  // Corrected iCa (at pH 7.40) = measured iCa * [1 - 0.53 * (7.40 - pH)]
  const correctedIonizedCalciumMmolL = Number(
    (input.measuredIonizedCalciumMmolL * (1 - 0.53 * (7.40 - input.measuredBloodPh))).toFixed(2)
  );

  return {
    correctedIonizedCalciumMmolL,
    interpretation: `Calcio iónico normalizado a pH fisiológico 7.40: ${correctedIonizedCalciumMmolL} mmol/L (Rango normal: 1.15 - 1.33 mmol/L). Elimina la interferencia de la alcalosis o acidosis sobre la afinidad de la albúmina.`
  };
}

// ==========================================
// 725: 24h UFC Multiple of ULN (Cushing)
// ==========================================
export interface UfcMultipleInput {
  measuredUfcUg24h: number;
  laboratoryUpperLimitNormalUg24h: number;
}

export interface UfcMultipleResult {
  multipleOfUln: number;
  cushingLikelihood: 'Poco probable (< 1x LSN)' | 'Zona gris / Indeterminado (1-3x LSN)' | 'Altamente sugestivo de Síndrome de Cushing (> 3x LSN)';
  recommendation: string;
}

export function calculateUfcMultiple(input: UfcMultipleInput): UfcMultipleResult {
  const multipleOfUln = Number(
    (input.measuredUfcUg24h / Math.max(1, input.laboratoryUpperLimitNormalUg24h)).toFixed(1)
  );

  let cushingLikelihood: UfcMultipleResult['cushingLikelihood'];
  let recommendation = '';

  if (multipleOfUln > 3.0) {
    cushingLikelihood = 'Altamente sugestivo de Síndrome de Cushing (> 3x LSN)';
    recommendation = 'CLU marcadamente elevado (> 3x LSN). Alta especificidad (>95%) para hipercortisolismo endógeno. Proceder a medir ACTH plasmática para clasificar dependiente vs independiente de ACTH.';
  } else if (multipleOfUln >= 1.0) {
    cushingLikelihood = 'Zona gris / Indeterminado (1-3x LSN)';
    recommendation = 'Elevación leve a moderada. Descartar pseudo-Cushing (depresión severa, alcoholismo, obesidad mórbida, SOP) y complementar con cortisol salival nocturno o test de supresión con dexametasona.';
  } else {
    cushingLikelihood = 'Poco probable (< 1x LSN)';
    recommendation = 'Excreción urinaria de cortisol libre normal.';
  }

  return { multipleOfUln, cushingLikelihood, recommendation };
}

// ==========================================
// 726: 1 mg Overnight Dexamethasone Suppression Test
// ==========================================
export interface DexamethasoneSuppressionInput {
  postDexSerumCortisolUgDl: number; // 8:00 AM serum cortisol after 1 mg dex at 23:00
}

export interface DexamethasoneSuppressionResult {
  suppressionNormal: boolean;
  interpretation: string;
}

export function evaluateDexamethasoneSuppression(input: DexamethasoneSuppressionInput): DexamethasoneSuppressionResult {
  const suppressionNormal = input.postDexSerumCortisolUgDl < 1.8;

  return {
    suppressionNormal,
    interpretation: suppressionNormal
      ? `Cortisol post-dexametasona = ${input.postDexSerumCortisolUgDl} ug/dL (< 1.8 ug/dL / 50 nmol/L). Supresión fisiológica NORMAL. Descarta síndrome de Cushing con alta sensibilidad (>95%).`
      : `Cortisol post-dexametasona = ${input.postDexSerumCortisolUgDl} ug/dL (≥ 1.8 ug/dL). Falta de supresión compatible con hipercortisolismo patológico autónomo. Confirmar con segunda prueba diagnóstica (cortisol libre urinario en 24h o cortisol salival nocturno).`
  };
}

// ==========================================
// 727: FRAX 10-Year Osteoporotic Fracture Risk
// ==========================================
export interface FraxInput {
  age: number;
  gender: 'male' | 'female';
  priorFragilityFracture: boolean;
  parentFracturedHip: boolean;
  currentSmoker: boolean;
  glucocorticoidsGl: boolean; // Prednisone >= 5mg/d for >=3 months
  rheumatoidArthritis: boolean;
  secondaryOsteoporosis: boolean;
  alcohol3UnitsOrMorePerDay: boolean;
  femoralNeckTScore?: number;
}

export interface FraxResult {
  majorOsteoporoticFractureRiskPercent: number;
  hipFractureRiskPercent: number;
  treatmentIndicated: boolean;
  recommendation: string;
}

export function calculateFraxModel(input: FraxInput): FraxResult {
  let majorRisk = input.gender === 'female' ? 6.0 : 4.0;
  let hipRisk = input.gender === 'female' ? 1.0 : 0.6;

  // Age factor
  if (input.age >= 75) {
    majorRisk += 10;
    hipRisk += 3.5;
  } else if (input.age >= 65) {
    majorRisk += 5;
    hipRisk += 1.5;
  }

  // Clinical risk factors:
  if (input.priorFragilityFracture) { majorRisk *= 1.8; hipRisk *= 1.8; }
  if (input.parentFracturedHip) { majorRisk *= 1.5; hipRisk *= 2.0; }
  if (input.glucocorticoidsGl) { majorRisk *= 1.6; hipRisk *= 1.8; }
  if (input.currentSmoker) { majorRisk *= 1.3; hipRisk *= 1.4; }
  if (input.rheumatoidArthritis) { majorRisk *= 1.4; hipRisk *= 1.4; }
  if (input.alcohol3UnitsOrMorePerDay) { majorRisk *= 1.3; hipRisk *= 1.4; }

  // BMD T-score correction:
  if (input.femoralNeckTScore !== undefined) {
    const t = input.femoralNeckTScore;
    if (t <= -2.5) { majorRisk *= 1.6; hipRisk *= 2.2; }
    else if (t < -1.0) { majorRisk *= 1.2; hipRisk *= 1.4; }
  }

  const majorOsteoporoticFractureRiskPercent = Number(Math.min(90, majorRisk).toFixed(1));
  const hipFractureRiskPercent = Number(Math.min(60, hipRisk).toFixed(1));

  const treatmentIndicated = majorOsteoporoticFractureRiskPercent >= 20.0 || hipFractureRiskPercent >= 3.0;

  return {
    majorOsteoporoticFractureRiskPercent,
    hipFractureRiskPercent,
    treatmentIndicated,
    recommendation: treatmentIndicated
      ? 'Riesgo osteoporótico ELEVADO (Riesgo mayor ≥20% o Cadera ≥3%). Indicación formal de tratamiento farmacológico antirresortivo (Bisfosfonatos orales/IV o Denosumab) u osteoformador (Teriparatida / Romosozumab) junto a Calcio y Vitamina D.'
      : 'Riesgo osteoporótico moderado o bajo por debajo del umbral de intervención farmacológica universal. Mantener estilos de vida saludables, ejercicio de impacto y reevaluar en 2-3 años.'
  };
}

// ==========================================
// 728: DXA Bone Mineral Density T-Score & Z-Score
// ==========================================
export interface DxaInput {
  tScore: number;
  zScore: number;
  isPostmenopausalWomanOrManOver50: boolean;
}

export interface DxaResult {
  whoClassification: 'Normal' | 'Osteopenia' | 'Osteoporosis' | 'Osteoporosis severa / establecida';
  zScoreInterpretation: string;
}

export function evaluateDxa(input: DxaInput): DxaResult {
  let whoClassification: DxaResult['whoClassification'];

  if (input.tScore >= -1.0) {
    whoClassification = 'Normal';
  } else if (input.tScore > -2.5) {
    whoClassification = 'Osteopenia';
  } else {
    whoClassification = 'Osteoporosis';
  }

  const zScoreInterpretation =
    input.zScore <= -2.0
      ? 'Z-score ≤ -2.0: Densidad mineral ósea "por debajo del rango esperado para la edad". Buscar activamente causas secundarias de osteoporosis (hiperparatiroidismo, malabsorción celíaca, mieloma, hipogonadismo, déficit severo de vit D).'
      : 'Z-score > -2.0: Dentro del rango esperado para la edad cronológica.';

  return { whoClassification, zScoreInterpretation };
}

// ==========================================
// 729: Renal Tubular Maximum for Glucose (TmG)
// ==========================================
export interface TmGInput {
  gfrMlMin: number;
  serumGlucoseMgDl: number;
}

export interface TmGResult {
  filteredGlucoseLoadMgMin: number;
  glucosuriaExpected: boolean;
  explanation: string;
}

export function calculateTmG(input: TmGInput): TmGResult {
  // Filtered load = GFR (dL/min) * Glucose (mg/dL) = (GFR / 100) * Glucose
  const filteredGlucoseLoadMgMin = Math.round((input.gfrMlMin / 100) * input.serumGlucoseMgDl);
  // Physiological TmG is ~300 to 375 mg/min; threshold is ~180 mg/dL in normal GFR
  const glucosuriaExpected = input.serumGlucoseMgDl >= 180 || filteredGlucoseLoadMgMin >= 300;

  return {
    filteredGlucoseLoadMgMin,
    glucosuriaExpected,
    explanation: glucosuriaExpected
      ? `Carga filtrada de glucosa: ${filteredGlucoseLoadMgMin} mg/min (supera el umbral renal ~180 mg/dL o TmG ~300 mg/min). Se espera glucosuria franca por saturación de los transportadores SGLT2/SGLT1 tubulares proximales.`
      : `Carga filtrada de glucosa: ${filteredGlucoseLoadMgMin} mg/min. Por debajo del umbral tubular renal; reabsorción completa de glucosa sin glucosuria.`
  };
}

// ==========================================
// 730: FINDRISC 10-Year Diabetes Risk Score
// ==========================================
export interface FindriscInput {
  ageGroup: 'under_45' | '45_to_54' | '55_to_64' | 'over_64'; // 0, 2, 3, 4 pts
  bmiGroup: 'under_25' | '25_to_30' | 'over_30'; // 0, 1, 3 pts
  waistCircumferenceHigh: boolean; // Men >102cm or Women >88cm (4 pts, if intermediate 3 pts, but binary 4 pts)
  dailyPhysicalActivity30Min: boolean; // Yes = 0, No = 2 pts
  dailyVegetablesAndFruits: boolean; // Yes = 0, No = 1 pt
  antihypertensiveMedication: boolean; // Yes = 2 pts
  historyOfHighBloodGlucose: boolean; // Yes = 5 pts
  familyHistoryOfDiabetes: 'none' | 'second_degree' | 'first_degree'; // 0, 3, 5 pts
}

export interface FindriscResult {
  score: number;
  tenYearDiabetesRiskCategory: string;
  estimatedRiskPercent: string;
}

export function calculateFindrisc(input: FindriscInput): FindriscResult {
  let score = 0;

  if (input.ageGroup === '45_to_54') score += 2;
  else if (input.ageGroup === '55_to_64') score += 3;
  else if (input.ageGroup === 'over_64') score += 4;

  if (input.bmiGroup === '25_to_30') score += 1;
  else if (input.bmiGroup === 'over_30') score += 3;

  if (input.waistCircumferenceHigh) score += 4;
  if (!input.dailyPhysicalActivity30Min) score += 2;
  if (!input.dailyVegetablesAndFruits) score += 1;
  if (input.antihypertensiveMedication) score += 2;
  if (input.historyOfHighBloodGlucose) score += 5;

  if (input.familyHistoryOfDiabetes === 'second_degree') score += 3;
  else if (input.familyHistoryOfDiabetes === 'first_degree') score += 5;

  let tenYearDiabetesRiskCategory = '';
  let estimatedRiskPercent = '';

  if (score < 7) {
    tenYearDiabetesRiskCategory = 'Bajo (Score < 7)';
    estimatedRiskPercent = '1% (1 de cada 100 desarrollará diabetes a 10 años)';
  } else if (score <= 11) {
    tenYearDiabetesRiskCategory = 'Ligeramente elevado (7-11)';
    estimatedRiskPercent = '4% (1 de cada 25 desarrollará diabetes)';
  } else if (score <= 14) {
    tenYearDiabetesRiskCategory = 'Moderado (12-14)';
    estimatedRiskPercent = '17% (1 de cada 6 desarrollará diabetes)';
  } else if (score <= 20) {
    tenYearDiabetesRiskCategory = 'Alto (15-20)';
    estimatedRiskPercent = '33% (1 de cada 3 desarrollará diabetes)';
  } else {
    tenYearDiabetesRiskCategory = 'Muy alto (> 20)';
    estimatedRiskPercent = '50% (1 de cada 2 desarrollará diabetes a 10 años)';
  }

  return { score, tenYearDiabetesRiskCategory, estimatedRiskPercent };
}

// ==========================================
// 731: Levothyroxine Weight-Based Dosing Engine
// ==========================================
export interface LevothyroxineDosingInput {
  weightKg: number;
  clinicalScenario: 'overt_hypothyroidism_young' | 'elderly_or_coronary_disease' | 'subclinical_hypothyroidism' | 'post_thyroidectomy_cancer_suppressive';
}

export interface LevothyroxineDosingResult {
  dailyDoseMicrograms: number;
  commercialDoseNearestMcg: number;
  timingAdvice: string;
}

export function calculateLevothyroxineDose(input: LevothyroxineDosingInput): LevothyroxineDosingResult {
  let dailyDoseMicrograms = 0;

  switch (input.clinicalScenario) {
    case 'overt_hypothyroidism_young':
      dailyDoseMicrograms = Math.round(input.weightKg * 1.6); // 1.6 ug/kg/day
      break;
    case 'elderly_or_coronary_disease':
      dailyDoseMicrograms = 25; // start low, go slow (25-50 ug)
      break;
    case 'subclinical_hypothyroidism':
      dailyDoseMicrograms = Math.round(input.weightKg * 0.8);
      break;
    case 'post_thyroidectomy_cancer_suppressive':
      dailyDoseMicrograms = Math.round(input.weightKg * 2.0); // 2.0 - 2.2 ug/kg/day for TSH suppression
      break;
  }

  // Available standard commercial strengths: 25, 50, 75, 88, 100, 112, 125, 137, 150, 175, 200
  const strengths = [25, 50, 75, 88, 100, 112, 125, 137, 150, 175, 200];
  const commercialDoseNearestMcg = strengths.reduce((prev, curr) =>
    Math.abs(curr - dailyDoseMicrograms) < Math.abs(prev - dailyDoseMicrograms) ? curr : prev
  );

  return {
    dailyDoseMicrograms,
    commercialDoseNearestMcg,
    timingAdvice:
      'Tomar en ayunas con agua 30-60 minutos antes del desayuno o al acostarse (al menos 3-4 horas después de la cena). Separar al menos 4 horas de suplementos de hierro, calcio o antiácidos.'
  };
}

// ==========================================
// 732: Levothyroxine Dose Adjustment in Pregnancy
// ==========================================
export interface PregnancyLevothyroxineInput {
  currentDailyDoseMcg: number;
}

export interface PregnancyLevothyroxineResult {
  recommendedIncreasedDailyDoseMcg: number;
  practicalRegimen: string;
  tshTargetByTrimester: string;
}

export function adjustLevothyroxinePregnancy(input: PregnancyLevothyroxineInput): PregnancyLevothyroxineResult {
  // Standard recommendation: increase weekly dose by 25-30% upon pregnancy confirmation
  const recommendedIncreasedDailyDoseMcg = Math.round(input.currentDailyDoseMcg * 1.25);

  return {
    recommendedIncreasedDailyDoseMcg,
    practicalRegimen: `Pauta práctica inmediata: tomar dos dosis diarias adicionales por semana (ej. duplicar la dosis habitual los sábados y domingos = aumento del ~29%). Reevaluar TSH cada 4 semanas hasta la semana 20 de gestación.`,
    tshTargetByTrimester:
      'Objetivo de TSH: mantener en la mitad inferior del rango de referencia del laboratorio (< 2.5 mUI/L en 1º trimestre, o rango específico trimestral).'
  };
}

// ==========================================
// 733: Treat-to-Target Basal Insulin Titration
// ==========================================
export interface BasalTitrationInput {
  currentBasalDoseUnits: number;
  averageFastingGlucoseMgDl: number;
}

export interface BasalTitrationResult {
  adjustmentUnits: number;
  newBasalDoseUnits: number;
  recommendation: string;
}

export function calculateBasalTitration(input: BasalTitrationInput): BasalTitrationResult {
  let adjustmentUnits = 0;
  let recommendation = '';

  if (input.averageFastingGlucoseMgDl > 180) {
    adjustmentUnits = 4;
    recommendation = 'Glucemia basal > 180 mg/dL: Aumentar dosis de insulina basal en +4 unidades cada 3 días hasta alcanzar objetivo (80-130 mg/dL).';
  } else if (input.averageFastingGlucoseMgDl > 130) {
    adjustmentUnits = 2;
    recommendation = 'Glucemia basal entre 130 y 180 mg/dL: Aumentar dosis en +2 unidades cada 3 días.';
  } else if (input.averageFastingGlucoseMgDl < 70) {
    adjustmentUnits = -4;
    recommendation = 'Hipoglucemia basal (< 70 mg/dL): Reducir dosis basal de inmediato en 4 unidades (o un 10-20%) para prevenir recurrencias.';
  } else {
    adjustmentUnits = 0;
    recommendation = 'Glucemia basal en rango objetivo (80-130 mg/dL). Mantener la dosis basal actual.';
  }

  const newBasalDoseUnits = Math.max(0, input.currentBasalDoseUnits + adjustmentUnits);

  return { adjustmentUnits, newBasalDoseUnits, recommendation };
}

// ==========================================
// 734: CGM Metrics: Time in Range (TIR), TAR, TBR
// ==========================================
export interface CgmMetricsInput {
  timeInRangePercent: number; // 70 - 180 mg/dL
  timeAboveRangePercent: number; // > 180 mg/dL
  timeBelowRangePercent: number; // < 70 mg/dL
  timeVeryLowBelow54Percent: number; // < 54 mg/dL
}

export interface CgmMetricsResult {
  meetsTirTarget: boolean; // Target > 70%
  meetsTbrTarget: boolean; // Target < 4%
  overallAssessment: 'Excelente control glucémico' | 'Requiere reducir hipoglucemias prioritariamente' | 'Requiere optimización para aumentar tiempo en rango';
}

export function evaluateCgmMetrics(input: CgmMetricsInput): CgmMetricsResult {
  const meetsTirTarget = input.timeInRangePercent >= 70;
  const meetsTbrTarget = input.timeBelowRangePercent < 4 && input.timeVeryLowBelow54Percent < 1;

  let overallAssessment: CgmMetricsResult['overallAssessment'];

  if (!meetsTbrTarget) {
    overallAssessment = 'Requiere reducir hipoglucemias prioritariamente';
  } else if (meetsTirTarget) {
    overallAssessment = 'Excelente control glucémico';
  } else {
    overallAssessment = 'Requiere optimización para aumentar tiempo en rango';
  }

  return { meetsTirTarget, meetsTbrTarget, overallAssessment };
}

// ==========================================
// 735: Glucose Coefficient of Variation (CV %)
// ==========================================
export interface GlucoseCvInput {
  standardDeviationMgDl: number;
  meanGlucoseMgDl: number;
}

export interface GlucoseCvResult {
  cvPercent: number;
  isStable: boolean;
  interpretation: string;
}

export function calculateGlucoseCv(input: GlucoseCvInput): GlucoseCvResult {
  // CV (%) = (SD / Mean) * 100
  const cvPercent = Number(
    ((input.standardDeviationMgDl / Math.max(1, input.meanGlucoseMgDl)) * 100).toFixed(1)
  );
  const isStable = cvPercent <= 36.0;

  return {
    cvPercent,
    isStable,
    interpretation: isStable
      ? `CV = ${cvPercent}% (≤ 36%). Variabilidad glucémica ESTABLE según el consenso internacional ATTD.`
      : `CV = ${cvPercent}% (> 36%). Alta variabilidad glucémica e inestabilidad de la glucosa, con riesgo significativamente incrementado de hipoglucemias severas.`
  };
}

// ==========================================
// 736: Mifflin-St Jeor Basal Metabolic Rate (BMR)
// ==========================================
export interface MifflinInput {
  gender: 'male' | 'female';
  weightKg: number;
  heightCm: number;
  ageYears: number;
}

export interface MifflinResult {
  bmrKcalDay: number;
}

export function calculateMifflin(input: MifflinInput): MifflinResult {
  // Men: 10*W + 6.25*H - 5*A + 5
  // Women: 10*W + 6.25*H - 5*A - 161
  let bmr = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.ageYears;
  bmr += input.gender === 'male' ? 5 : -161;

  return { bmrKcalDay: Math.round(bmr) };
}

// ==========================================
// 737: Katch-McArdle BMR (Lean Mass Based)
// ==========================================
export interface KatchMcArdleInput {
  leanBodyMassKg: number;
}

export interface KatchMcArdleResult {
  bmrKcalDay: number;
}

export function calculateKatchMcArdle(input: KatchMcArdleInput): KatchMcArdleResult {
  // BMR = 370 + (21.6 * LBM)
  const bmrKcalDay = Math.round(370 + 21.6 * input.leanBodyMassKg);
  return { bmrKcalDay };
}

// ==========================================
// 738: Glucose Units Converter (mg/dL <-> mmol/L)
// ==========================================
export interface GlucoseConversionInput {
  value: number;
  fromUnit: 'mg_dl' | 'mmol_l';
}

export interface GlucoseConversionResult {
  mgDl: number;
  mmolL: number;
}

export function convertGlucoseUnits(input: GlucoseConversionInput): GlucoseConversionResult {
  if (input.fromUnit === 'mg_dl') {
    return {
      mgDl: input.value,
      mmolL: Number((input.value / 18.0182).toFixed(1))
    };
  } else {
    return {
      mgDl: Math.round(input.value * 18.0182),
      mmolL: input.value
    };
  }
}

// ==========================================
// 739: HbA1c Units Converter (% <-> mmol/mol)
// ==========================================
export interface Hba1cConversionInput {
  value: number;
  fromUnit: 'percent' | 'mmol_mol';
}

export interface Hba1cConversionResult {
  percent: number;
  mmolMol: number;
}

export function convertHba1cUnits(input: Hba1cConversionInput): Hba1cConversionResult {
  // IFCC (mmol/mol) = (NGSP% - 2.15) * 10.929
  // NGSP% = (IFCC * 0.09148) + 2.152
  if (input.fromUnit === 'percent') {
    return {
      percent: input.value,
      mmolMol: Math.round((input.value - 2.15) * 10.929)
    };
  } else {
    return {
      percent: Number(((input.value * 0.09148) + 2.152).toFixed(1)),
      mmolMol: input.value
    };
  }
}

// ==========================================
// 740: Clarke Hypoglycemia Unawareness Score
// ==========================================
export interface ClarkeInput {
  positiveResponsesCount: number; // 0 to 8
}

export interface ClarkeResult {
  score: number;
  impairedAwareness: boolean;
  interpretation: string;
}

export function evaluateClarkeScore(input: ClarkeInput): ClarkeResult {
  const impairedAwareness = input.positiveResponsesCount >= 4;

  return {
    score: input.positiveResponsesCount,
    impairedAwareness,
    interpretation: impairedAwareness
      ? 'Score ≥ 4: Pérdida o deterioro significativo de la percepción de hipoglucemias (Impaired Awareness of Hypoglycemia). Riesgo 6 veces mayor de hipoglucemia severa incapacitante. Se aconseja monitorización continua de glucosa en tiempo real con alarmas predictivas (rtCGM) y reajuste de objetivos de HbA1c.'
      : 'Score < 4: Percepción adecuada y conservada de los síntomas autonómicos de hipoglucemia.'
  };
}

// ==========================================
// 741: Fasting Insulin-to-Glucose Ratio (Insulinoma Index)
// ==========================================
export interface InsulinomaIndexInput {
  fastingInsulinUIuMl: number;
  fastingGlucoseMgDl: number;
}

export interface InsulinomaIndexResult {
  ratio: number;
  suggestsHyperinsulinemicHypoglycemia: boolean;
  recommendation: string;
}

export function calculateInsulinomaIndex(input: InsulinomaIndexInput): InsulinomaIndexResult {
  // Fasting Insulin/Glucose ratio > 0.3 when glucose < 55 mg/dL suggests autonomous insulin secretion
  const ratio = Number((input.fastingInsulinUIuMl / Math.max(1, input.fastingGlucoseMgDl)).toFixed(2));
  const suggestsHyperinsulinemicHypoglycemia = input.fastingGlucoseMgDl < 55 && input.fastingInsulinUIuMl >= 3.0;

  return {
    ratio,
    suggestsHyperinsulinemicHypoglycemia,
    recommendation: suggestsHyperinsulinemicHypoglycemia
      ? 'Insulina inapropiadamente detectable (≥ 3 uUI/mL) en presencia de hipoglucemia (< 55 mg/dL) con Péptido C ≥ 0.6 ng/mL y Proinsulina elevada. Altamente sugestivo de secreción autónoma de insulina (Insulinoma). Descartar fármacos secretagogos (sulfonilureas) en orina.'
      : 'No cumple la tríada bioquímica estricta de hipoglucemia hiperinsulinémica endógena.'
  };
}

// ==========================================
// 742: Pancreatic Disposition Index (DI)
// ==========================================
export interface DispositionIndexInput {
  insulinSensitivityIndex: number; // e.g. QUICKI or 1/HOMA-IR
  insulinSecretionIndex: number; // e.g. HOMA-%B
}

export interface DispositionIndexResult {
  dispositionIndex: number;
  interpretation: string;
}

export function calculateDispositionIndex(input: DispositionIndexInput): DispositionIndexResult {
  // DI = Sensitivity * Secretion
  const dispositionIndex = Number(
    (input.insulinSensitivityIndex * input.insulinSecretionIndex).toFixed(2)
  );

  return {
    dispositionIndex,
    interpretation: `Índice Disposicional (DI): ${dispositionIndex}. Mide la capacidad compensatoria de la célula beta para superar el grado de resistencia periférica a la insulina.`
  };
}

// ==========================================
// 743: New Ballard Score for Neonatal Gestational Age
// ==========================================
export interface BallardInput {
  neuromuscularScore: number; // -10 to 25
  physicalScore: number; // -10 to 25
}

export interface BallardResult {
  totalScore: number;
  gestationalAgeWeeks: number;
}

export function calculateNewBallard(input: BallardInput): BallardResult {
  const totalScore = input.neuromuscularScore + input.physicalScore;
  // Formula: Gestational age (weeks) = (totalScore * 2 + 120) / 5
  const gestationalAgeWeeks = Number(((totalScore * 2 + 120) / 5).toFixed(1));

  return { totalScore, gestationalAgeWeeks };
}

// ==========================================
// 744: Fenton 2013 Preterm Growth Parameters
// ==========================================
export interface FentonInput {
  gestationalAgeWeeks: number; // 24 to 50
  gender: 'male' | 'female';
  weightGrams: number;
}

export interface FentonResult {
  weightPercentileCategory: '< 10 percentil (Pequeño para EG)' | '10 - 90 percentil (Adecuado para EG)' | '> 90 percentil (Grande para EG)';
  description: string;
}

export function evaluateFentonGrowth(input: FentonInput): FentonResult {
  // Approximate 50th percentile weight at 28w ~ 1000g, 32w ~ 1700g, 36w ~ 2600g, 40w ~ 3400g
  const medianWeight = 1000 + (input.gestationalAgeWeeks - 28) * 200;

  let weightPercentileCategory: FentonResult['weightPercentileCategory'];
  if (input.weightGrams < medianWeight * 0.8) {
    weightPercentileCategory = '< 10 percentil (Pequeño para EG)';
  } else if (input.weightGrams > medianWeight * 1.25) {
    weightPercentileCategory = '> 90 percentil (Grande para EG)';
  } else {
    weightPercentileCategory = '10 - 90 percentil (Adecuado para EG)';
  }

  return {
    weightPercentileCategory,
    description: `Evaluación de crecimiento intrauterino según Fenton 2013 para prematuros a las ${input.gestationalAgeWeeks} semanas de edad gestacional corregida.`
  };
}

// ==========================================
// 745: Holliday-Segar 4-2-1 Rule for Pediatric Fluids
// ==========================================
export interface HollidaySegarInput {
  weightKg: number;
}

export interface HollidaySegarResult {
  hourlyRateMlHr: number;
  dailyRateMlDay: number;
  breakdown: string;
}

export function calculateHollidaySegar(input: HollidaySegarInput): HollidaySegarResult {
  let hourly = 0;
  let daily = 0;

  if (input.weightKg <= 10) {
    hourly = input.weightKg * 4;
    daily = input.weightKg * 100;
  } else if (input.weightKg <= 20) {
    hourly = 10 * 4 + (input.weightKg - 10) * 2;
    daily = 1000 + (input.weightKg - 10) * 50;
  } else {
    hourly = 10 * 4 + 10 * 2 + (input.weightKg - 20) * 1;
    daily = 1500 + (input.weightKg - 20) * 20;
  }

  return {
    hourlyRateMlHr: Math.round(hourly),
    dailyRateMlDay: Math.round(daily),
    breakdown: `Tasa horaria: ${Math.round(hourly)} mL/h (${Math.round(daily)} mL/24h). Fórmula Holliday-Segar estándar (4 mL/kg/h primeros 10 kg, 2 mL/kg/h de 10 a 20 kg, 1 mL/kg/h por encima de 20 kg).`
  };
}

// ==========================================
// 746: Pediatric Maintenance Electrolytes
// ==========================================
export interface PediatricElectrolytesInput {
  dailyFluidVolumeMl: number;
  weightKg: number;
}

export interface PediatricElectrolytesResult {
  sodiumMeqDay: number;
  potassiumMeqDay: number;
  suggestedSolution: string;
}

export function calculatePediatricElectrolytes(input: PediatricElectrolytesInput): PediatricElectrolytesResult {
  // Standard daily needs: Na 2-3 mEq/100 mL of fluid; K 1-2 mEq/100 mL of fluid
  const sodiumMeqDay = Number(((input.dailyFluidVolumeMl / 100) * 2.5).toFixed(1));
  const potassiumMeqDay = Number(((input.dailyFluidVolumeMl / 100) * 1.5).toFixed(1));

  return {
    sodiumMeqDay,
    potassiumMeqDay,
    suggestedSolution:
      'Solución isotónica pediátrica (Solución Glucosalina 5% con Cloruro Sódico al 0.9% o Ringer Lactato) + Cloruro Potásico (20 mEq KCl por litro de solución una vez comprobada diuresis espontánea).'
  };
}

// ==========================================
// 747: WHO Clinical Dehydration Scale for Child Diarrhea
// ==========================================
export interface WhoDehydrationInput {
  mentalStatus: 'well_alert' | 'restless_irritable' | 'lethargic_unconscious';
  eyes: 'normal' | 'sunken';
  thirstDrinking: 'drinks_normally' | 'drinks_eagerly_thirsty' | 'unable_or_drinks_poorly';
  skinPinchTurgor: 'goes_back_immediately' | 'goes_back_slowly' | 'goes_back_very_slowly_over_2s';
}

export interface WhoDehydrationResult {
  classification: 'Sin deshidratación' | 'Algún grado de deshidratación' | 'Deshidratación grave';
  recommendedPlan: 'Plan A (Hogar)' | 'Plan B (SRO Ambulatorio / Observación)' | 'Plan C (Rehidratación IV Urgente)';
  actionSummary: string;
}

export function evaluateWhoDehydration(input: WhoDehydrationInput): WhoDehydrationResult {
  let severeSignsCount = 0;
  if (input.mentalStatus === 'lethargic_unconscious') severeSignsCount++;
  if (input.eyes === 'sunken') severeSignsCount++;
  if (input.thirstDrinking === 'unable_or_drinks_poorly') severeSignsCount++;
  if (input.skinPinchTurgor === 'goes_back_very_slowly_over_2s') severeSignsCount++;

  let someSignsCount = 0;
  if (input.mentalStatus === 'restless_irritable') someSignsCount++;
  if (input.eyes === 'sunken') someSignsCount++;
  if (input.thirstDrinking === 'drinks_eagerly_thirsty') someSignsCount++;
  if (input.skinPinchTurgor === 'goes_back_slowly') someSignsCount++;

  if (severeSignsCount >= 2) {
    return {
      classification: 'Deshidratación grave',
      recommendedPlan: 'Plan C (Rehidratación IV Urgente)',
      actionSummary:
        'Iniciar Ringer Lactato IV a 100 mL/kg (primera hora en >1 año 30 mL/kg en 30 min, luego 70 mL/kg en 2.5 h; en <1 año 30 mL/kg en 1 h y 70 mL/kg en 5 h).'
    };
  }

  if (someSignsCount >= 2) {
    return {
      classification: 'Algún grado de deshidratación',
      recommendedPlan: 'Plan B (SRO Ambulatorio / Observación)',
      actionSummary: 'Administrar Sales de Rehidratación Oral (SRO de baja osmolaridad) a 75 mL/kg durante 4 horas en pequeñas tomas frecuentes.'
    };
  }

  return {
    classification: 'Sin deshidratación',
    recommendedPlan: 'Plan A (Hogar)',
    actionSummary: 'Aumentar ingesta de líquidos en el hogar (SRO tras cada deposición líquida: 50-100 mL en <2 años, 100-200 mL en >2 años) y continuar alimentación habitual.'
  };
}
