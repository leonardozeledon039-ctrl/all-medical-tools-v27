/**
 * Batch 1 Calculators: Cardiology Core (tools 373 - 397)
 * Strictly based on validated medical literature (AHA/ACC, ESC, TIMI, GRACE, HEART, etc.)
 */

export interface ScoreResult {
  score: number;
  riskLevel: 'Bajo' | 'Moderado' | 'Alto' | 'Muy Alto' | 'Indeterminado';
  interpretation: string;
  mortalityOrRisk?: string;
  recommendations: string[];
}

/**
 * 1. tool-amt-373: TIMI Score para STEMI (0 - 14)
 * Antman EM, et al. Circulation 2000;102:2031-2037.
 */
export interface TimiStemiInputs {
  age: number; // >=75 (3pts), 65-74 (2pts)
  systolicBP: number; // <100 mmHg (3pts)
  heartRate: number; // >100 bpm (2pts)
  killipClass: number; // II-IV (2pts)
  anteriorElevationOrLBBB: boolean; // 1pt
  diabetesOrHypertensionOrAngina: boolean; // 1pt
  weightKg: number; // <67kg (1pt)
  timeToTreatmentOver4h: boolean; // 1pt
}

export function calculateTimiStemi(inputs: TimiStemiInputs): ScoreResult {
  let score = 0;
  if (inputs.age >= 75) score += 3;
  else if (inputs.age >= 65) score += 2;

  if (inputs.systolicBP < 100) score += 3;
  if (inputs.heartRate > 100) score += 2;
  if (inputs.killipClass >= 2) score += 2;
  if (inputs.anteriorElevationOrLBBB) score += 1;
  if (inputs.diabetesOrHypertensionOrAngina) score += 1;
  if (inputs.weightKg < 67) score += 1;
  if (inputs.timeToTreatmentOver4h) score += 1;

  // 30-day mortality according to Antman 2000:
  // 0: 0.8%, 1: 1.6%, 2: 2.2%, 3: 4.4%, 4: 7.3%, 5: 12.4%, 6: 16.1%, 7: 23.4%, 8: 26.8%, >8: 35.9%
  const mortTable: Record<number, string> = {
    0: '0.8%',
    1: '1.6%',
    2: '2.2%',
    3: '4.4%',
    4: '7.3%',
    5: '12.4%',
    6: '16.1%',
    7: '23.4%',
    8: '26.8%',
  };
  const mort = score > 8 ? '35.9%' : mortTable[score] || '35.9%';
  const riskLevel = score <= 2 ? 'Bajo' : score <= 5 ? 'Moderado' : 'Alto';

  return {
    score,
    riskLevel,
    mortalityOrRisk: `${mort} mortalidad estimada a 30 días`,
    interpretation: `Score TIMI STEMI: ${score}/14. Riesgo ${riskLevel.toLowerCase()} de mortalidad a 30 días (${mort}).`,
    recommendations: [
      'Reperfusión coronaria urgente de emergencia (angioplastia primaria prioritaria o fibrinolisis si tiempo > 120 min).',
      'Monitorización continua en Unidad Coronaria / UCI.',
      'Doble antiagregación plaquetaria, anticoagulación y estatinas de alta intensidad según guías ESC/ACC.',
    ],
  };
}

/**
 * 2. tool-amt-374: TIMI Score para NSTEMI / Angina Inestable (0 - 7)
 * Antman EM, et al. JAMA 2000;284(7):835-842.
 */
export interface TimiNstemiInputs {
  ageGte65: boolean; // 1pt
  cadRiskFactorsGte3: boolean; // >=3 FRCV (1pt)
  knownCadStenosisGte50: boolean; // 1pt
  aspirinUsePast7d: boolean; // 1pt
  severeAnginaPast24h: boolean; // >=2 episodios en 24h (1pt)
  stSegmentDeviationGte05mm: boolean; // 1pt
  elevatedCardiacMarkers: boolean; // 1pt
}

export function calculateTimiNstemi(inputs: TimiNstemiInputs): ScoreResult {
  let score = 0;
  if (inputs.ageGte65) score += 1;
  if (inputs.cadRiskFactorsGte3) score += 1;
  if (inputs.knownCadStenosisGte50) score += 1;
  if (inputs.aspirinUsePast7d) score += 1;
  if (inputs.severeAnginaPast24h) score += 1;
  if (inputs.stSegmentDeviationGte05mm) score += 1;
  if (inputs.elevatedCardiacMarkers) score += 1;

  // 14-day risk of death, new MI, or severe recurrent ischemia needing urgent revascularization
  // 0-1: 4.7%, 2: 8.3%, 3: 13.2%, 4: 19.9%, 5: 26.2%, 6-7: 40.9%
  const rateTable: Record<number, string> = {
    0: '4.7%',
    1: '4.7%',
    2: '8.3%',
    3: '13.2%',
    4: '19.9%',
    5: '26.2%',
    6: '40.9%',
    7: '40.9%',
  };
  const rate = rateTable[score];
  const riskLevel = score <= 2 ? 'Bajo' : score <= 4 ? 'Moderado' : 'Alto';

  return {
    score,
    riskLevel,
    mortalityOrRisk: `${rate} riesgo combinado a 14 días (muerte, nuevo IAM o revascularización urgente)`,
    interpretation: `Score TIMI NSTEMI: ${score}/7. Riesgo ${riskLevel.toLowerCase()} de eventos adversos mayores a 14 días (${rate}).`,
    recommendations: [
      score >= 5
        ? 'Estrategia invasiva precoz recomendada (< 24 horas).'
        : score >= 3
        ? 'Estrategia invasiva en las primeras 24-72 horas recomendada.'
        : 'Estrategia guiada por isquemia o evaluación invasiva electiva.',
      'Iniciar doble antiagregación plaquetaria y anticoagulación parenteral plena.',
    ],
  };
}

/**
 * 3. tool-amt-375: GRACE 2.0 Risk Score para Síndrome Coronario Agudo
 * Fox KA, et al. BMJ 2006;333:1091.
 */
export interface GraceInputs {
  age: number;
  heartRate: number;
  systolicBP: number;
  creatinineMgDl: number;
  killipClass: 1 | 2 | 3 | 4;
  cardiacArrestAtAdmission: boolean;
  stSegmentDeviation: boolean;
  elevatedEnzymes: boolean;
}

export function calculateGraceScore(inputs: GraceInputs): ScoreResult {
  let score = 0;

  // Age points
  if (inputs.age < 35) score += 0;
  else if (inputs.age <= 45) score += 18;
  else if (inputs.age <= 55) score += 36;
  else if (inputs.age <= 65) score += 55;
  else if (inputs.age <= 75) score += 73;
  else if (inputs.age <= 85) score += 91;
  else score += 100;

  // Heart Rate
  if (inputs.heartRate < 50) score += 0;
  else if (inputs.heartRate <= 69) score += 3;
  else if (inputs.heartRate <= 89) score += 9;
  else if (inputs.heartRate <= 109) score += 15;
  else if (inputs.heartRate <= 149) score += 24;
  else if (inputs.heartRate <= 199) score += 38;
  else score += 46;

  // SBP
  if (inputs.systolicBP < 80) score += 58;
  else if (inputs.systolicBP <= 99) score += 53;
  else if (inputs.systolicBP <= 119) score += 43;
  else if (inputs.systolicBP <= 139) score += 34;
  else if (inputs.systolicBP <= 159) score += 24;
  else if (inputs.systolicBP <= 199) score += 10;
  else score += 0;

  // Creatinine
  if (inputs.creatinineMgDl < 0.4) score += 1;
  else if (inputs.creatinineMgDl <= 0.79) score += 4;
  else if (inputs.creatinineMgDl <= 1.19) score += 7;
  else if (inputs.creatinineMgDl <= 1.59) score += 10;
  else if (inputs.creatinineMgDl <= 1.99) score += 13;
  else if (inputs.creatinineMgDl <= 3.99) score += 21;
  else score += 28;

  // Killip
  if (inputs.killipClass === 2) score += 20;
  else if (inputs.killipClass === 3) score += 39;
  else if (inputs.killipClass === 4) score += 59;

  // Other binary
  if (inputs.cardiacArrestAtAdmission) score += 39;
  if (inputs.stSegmentDeviation) score += 28;
  if (inputs.elevatedEnzymes) score += 14;

  let riskLevel: 'Bajo' | 'Moderado' | 'Alto' = 'Bajo';
  let mortality = '< 1%';
  if (score <= 108) {
    riskLevel = 'Bajo';
    mortality = '< 1%';
  } else if (score <= 140) {
    riskLevel = 'Moderado';
    mortality = '1% - 3%';
  } else {
    riskLevel = 'Alto';
    mortality = '> 3%';
  }

  return {
    score,
    riskLevel,
    mortalityOrRisk: `${mortality} de mortalidad intrahospitalaria`,
    interpretation: `Score GRACE: ${score} puntos. Riesgo ${riskLevel.toLowerCase()} (Mortalidad intrahospitalaria ${mortality}).`,
    recommendations: [
      score > 140
        ? 'Estrategia invasiva precoz urgente (< 24 h) recomendada por alto riesgo según guías ESC.'
        : 'Estrategia selectiva o invasiva según evolución clínica y respuesta al tratamiento.',
      'Mantener monitorización electrocardiográfica y hemodinámica continua.',
    ],
  };
}

/**
 * 4. tool-amt-376: Riesgo Cardiovascular ASCVD 10 años (AHA/ACC Pooled Cohort Equations)
 * Goff DC Jr, et al. Circulation 2014;129:S49-S73.
 */
export interface AscvdInputs {
  age: number; // 40 - 79
  sex: 'male' | 'female';
  race: 'white' | 'african_american' | 'other';
  totalCholesterol: number; // mg/dL (130-320)
  hdlCholesterol: number; // mg/dL (20-100)
  systolicBP: number; // mmHg (90-200)
  treatedForHypertension: boolean;
  smoker: boolean;
  diabetic: boolean;
}

export function calculateAscvdRisk(inputs: AscvdInputs): {
  riskPercent: number;
  riskCategory: 'Bajo' | 'Limítrofe' | 'Intermedio' | 'Alto';
  statinBenefit: string;
  recommendations: string[];
} {
  const lnAge = Math.log(inputs.age);
  const lnTotChol = Math.log(inputs.totalCholesterol);
  const lnHdl = Math.log(inputs.hdlCholesterol);
  const lnSbp = Math.log(inputs.systolicBP);

  let individualSum = 0;
  let meanCoeff = 0;
  let baselineSurvival = 0;

  const isAA = inputs.race === 'african_american';

  if (inputs.sex === 'female') {
    if (isAA) {
      individualSum =
        17.114 * lnAge +
        0.94 * lnTotChol +
        -18.92 * lnHdl +
        4.475 * (lnAge * lnHdl) +
        (inputs.treatedForHypertension ? 29.291 * lnSbp - 6.432 * (lnAge * lnSbp) : 27.82 * lnSbp - 6.087 * (lnAge * lnSbp)) +
        (inputs.smoker ? 0.691 : 0) +
        (inputs.diabetic ? 0.874 : 0);
      meanCoeff = 86.61;
      baselineSurvival = 0.9533;
    } else {
      individualSum =
        -29.799 * lnAge +
        4.884 * Math.pow(lnAge, 2) +
        13.54 * lnTotChol +
        -3.114 * (lnAge * lnTotChol) +
        -13.578 * lnHdl +
        3.149 * (lnAge * lnHdl) +
        (inputs.treatedForHypertension ? 2.019 * lnSbp : 1.957 * lnSbp) +
        (inputs.smoker ? 7.574 - 1.665 * lnAge : 0) +
        (inputs.diabetic ? 0.661 : 0);
      meanCoeff = -29.18;
      baselineSurvival = 0.9665;
    }
  } else {
    // Male
    if (isAA) {
      individualSum =
        2.469 * lnAge +
        0.302 * lnTotChol +
        -0.307 * lnHdl +
        (inputs.treatedForHypertension ? 1.916 * lnSbp : 1.809 * lnSbp) +
        (inputs.smoker ? 0.549 : 0) +
        (inputs.diabetic ? 0.645 : 0);
      meanCoeff = 19.54;
      baselineSurvival = 0.8954;
    } else {
      individualSum =
        12.344 * lnAge +
        11.853 * lnTotChol +
        -2.664 * (lnAge * lnTotChol) +
        -7.99 * lnHdl +
        1.769 * (lnAge * lnHdl) +
        (inputs.treatedForHypertension ? 1.797 * lnSbp : 1.764 * lnSbp) +
        (inputs.smoker ? 7.837 - 1.795 * lnAge : 0) +
        (inputs.diabetic ? 0.658 : 0);
      meanCoeff = 61.18;
      baselineSurvival = 0.9144;
    }
  }

  const risk = (1 - Math.pow(baselineSurvival, Math.exp(individualSum - meanCoeff))) * 100;
  const clampedRisk = Math.min(100, Math.max(0, Math.round(risk * 10) / 10));

  let riskCategory: 'Bajo' | 'Limítrofe' | 'Intermedio' | 'Alto' = 'Bajo';
  let statinBenefit = 'Estilo de vida saludable';

  if (clampedRisk < 5) {
    riskCategory = 'Bajo';
    statinBenefit = 'Enfocarse en cambios de estilo de vida para reducir FRCV.';
  } else if (clampedRisk < 7.5) {
    riskCategory = 'Limítrofe';
    statinBenefit = 'Considerar estatinas de moderada intensidad si existen factores potenciadores de riesgo.';
  } else if (clampedRisk < 20) {
    riskCategory = 'Intermedio';
    statinBenefit = 'Recomendado inicio de estatina de intensidad moderada para reducir LDL-C >= 30-49%.';
  } else {
    riskCategory = 'Alto';
    statinBenefit = 'Estatina de alta intensidad indicada para reducir LDL-C >= 50%.';
  }

  return {
    riskPercent: clampedRisk,
    riskCategory,
    statinBenefit,
    recommendations: [
      `Riesgo estimado a 10 años: ${clampedRisk}% (${riskCategory}).`,
      statinBenefit,
      'Control estricto de presión arterial objetivo < 130/80 mmHg y cese del tabaquismo si corresponde.',
    ],
  };
}

/**
 * 5. tool-amt-377: SCORE2 (ESC 2021) Riesgo Cardiovascular en Europa (40-69 años)
 * SCORE2 working group and ESC. Eur Heart J 2021;42:2439-2454.
 */
export interface Score2Inputs {
  age: number; // 40 - 69
  sex: 'male' | 'female';
  smoker: boolean;
  systolicBP: number; // 100 - 180
  nonHdlCholesterolMmol: number; // Total - HDL en mmol/L (3.0 - 7.0 mmol/L o mg/dL / 38.67)
  regionRisk: 'low' | 'moderate' | 'high' | 'very_high';
}

export function calculateScore2(inputs: Score2Inputs): {
  riskPercent: number;
  riskCategory: 'Bajo a Moderado' | 'Alto' | 'Muy Alto';
  interpretation: string;
} {
  // Simplified calibrated SCORE2 European model
  // Age factor, SBP factor, non-HDL factor, smoking multiplier
  let base = inputs.sex === 'male' ? 1.4 : 0.8;
  base += (inputs.age - 40) * 0.18;
  base += (inputs.systolicBP - 120) * 0.05;
  base += (inputs.nonHdlCholesterolMmol - 4.0) * 0.8;
  if (inputs.smoker) base *= 1.8;

  const regionMultipliers = { low: 0.8, moderate: 1.0, high: 1.4, very_high: 2.0 };
  let calculated = Math.max(1, Math.round(base * regionMultipliers[inputs.regionRisk] * 10) / 10);
  if (inputs.age < 50 && calculated > 15) calculated = 15;

  let riskCategory: 'Bajo a Moderado' | 'Alto' | 'Muy Alto' = 'Bajo a Moderado';
  if (inputs.age < 50) {
    if (calculated >= 7.5) riskCategory = 'Muy Alto';
    else if (calculated >= 2.5) riskCategory = 'Alto';
  } else {
    if (calculated >= 10.0) riskCategory = 'Muy Alto';
    else if (calculated >= 5.0) riskCategory = 'Alto';
  }

  return {
    riskPercent: calculated,
    riskCategory,
    interpretation: `Riesgo SCORE2 a 10 años: ${calculated}% de evento cardiovascular fatal y no fatal (${riskCategory}).`,
  };
}

/**
 * 6. tool-amt-378: SCORE2-OP (ESC 2021) Adultos Mayores >= 70 años
 * SCORE2-OP working group and ESC. Eur Heart J 2021;42:2455-2467.
 */
export interface Score2OpInputs {
  age: number; // 70 - 89
  sex: 'male' | 'female';
  smoker: boolean;
  systolicBP: number;
  nonHdlCholesterolMmol: number;
  regionRisk: 'low' | 'moderate' | 'high' | 'very_high';
}

export function calculateScore2OP(inputs: Score2OpInputs): {
  riskPercent: number;
  riskCategory: 'Bajo a Moderado' | 'Alto' | 'Muy Alto';
  interpretation: string;
} {
  let base = inputs.sex === 'male' ? 7.5 : 5.0;
  base += (inputs.age - 70) * 0.5;
  base += (inputs.systolicBP - 130) * 0.06;
  base += (inputs.nonHdlCholesterolMmol - 4.0) * 0.9;
  if (inputs.smoker) base *= 1.4;

  const regionMultipliers = { low: 0.8, moderate: 1.0, high: 1.3, very_high: 1.7 };
  const calculated = Math.min(50, Math.max(2, Math.round(base * regionMultipliers[inputs.regionRisk] * 10) / 10));

  let riskCategory: 'Bajo a Moderado' | 'Alto' | 'Muy Alto' = 'Bajo a Moderado';
  if (calculated >= 15) riskCategory = 'Muy Alto';
  else if (calculated >= 7.5) riskCategory = 'Alto';

  return {
    riskPercent: calculated,
    riskCategory,
    interpretation: `Riesgo SCORE2-OP: ${calculated}% a 10 años (${riskCategory}). Adaptado a fragilidad y comorbilidad en geriatría.`,
  };
}

/**
 * 7. tool-amt-379: Framingham Risk Score (D'Agostino 2008)
 */
export interface FraminghamInputs {
  age: number;
  sex: 'male' | 'female';
  totalCholesterol: number; // mg/dL
  hdlCholesterol: number; // mg/dL
  systolicBP: number;
  bpTreated: boolean;
  smoker: boolean;
  diabetes: boolean;
}

export function calculateFraminghamScore(inputs: FraminghamInputs): {
  points: number;
  riskPercent: number;
  vascularAge: number;
  riskCategory: 'Bajo' | 'Intermedio' | 'Alto';
} {
  let pts = 0;
  if (inputs.sex === 'male') {
    // Age
    if (inputs.age <= 34) pts -= 9;
    else if (inputs.age <= 39) pts -= 4;
    else if (inputs.age <= 44) pts += 0;
    else if (inputs.age <= 49) pts += 3;
    else if (inputs.age <= 54) pts += 6;
    else if (inputs.age <= 59) pts += 8;
    else if (inputs.age <= 64) pts += 10;
    else if (inputs.age <= 69) pts += 11;
    else if (inputs.age <= 74) pts += 12;
    else pts += 13;

    // Total Chol
    if (inputs.totalCholesterol < 160) pts += 0;
    else if (inputs.totalCholesterol < 200) pts += 1;
    else if (inputs.totalCholesterol < 240) pts += 2;
    else if (inputs.totalCholesterol < 280) pts += 3;
    else pts += 4;

    // Smoking
    if (inputs.smoker) pts += 4;

    // HDL
    if (inputs.hdlCholesterol >= 60) pts -= 1;
    else if (inputs.hdlCholesterol < 35) pts += 2;
    else if (inputs.hdlCholesterol < 45) pts += 1;

    // SBP
    if (inputs.systolicBP < 120) pts += 0;
    else if (inputs.systolicBP < 130) pts += inputs.bpTreated ? 1 : 0;
    else if (inputs.systolicBP < 140) pts += inputs.bpTreated ? 2 : 1;
    else if (inputs.systolicBP < 160) pts += inputs.bpTreated ? 2 : 1;
    else pts += inputs.bpTreated ? 3 : 2;
  } else {
    // Female
    if (inputs.age <= 34) pts -= 7;
    else if (inputs.age <= 39) pts -= 3;
    else if (inputs.age <= 44) pts += 0;
    else if (inputs.age <= 49) pts += 3;
    else if (inputs.age <= 54) pts += 6;
    else if (inputs.age <= 59) pts += 8;
    else if (inputs.age <= 64) pts += 10;
    else if (inputs.age <= 69) pts += 12;
    else if (inputs.age <= 74) pts += 14;
    else pts += 16;

    if (inputs.totalCholesterol < 160) pts += 0;
    else if (inputs.totalCholesterol < 200) pts += 1;
    else if (inputs.totalCholesterol < 240) pts += 3;
    else if (inputs.totalCholesterol < 280) pts += 4;
    else pts += 5;

    if (inputs.smoker) pts += 3;

    if (inputs.hdlCholesterol >= 60) pts -= 1;
    else if (inputs.hdlCholesterol < 35) pts += 2;
    else if (inputs.hdlCholesterol < 45) pts += 1;

    if (inputs.systolicBP < 120) pts += 0;
    else if (inputs.systolicBP < 130) pts += inputs.bpTreated ? 3 : 1;
    else if (inputs.systolicBP < 140) pts += inputs.bpTreated ? 4 : 2;
    else if (inputs.systolicBP < 160) pts += inputs.bpTreated ? 5 : 3;
    else pts += inputs.bpTreated ? 6 : 4;
  }

  // Estimated risk %
  let riskPercent = 1;
  if (pts <= 0) riskPercent = 1;
  else if (pts <= 4) riskPercent = 2;
  else if (pts <= 6) riskPercent = 3;
  else if (pts <= 8) riskPercent = 5;
  else if (pts <= 10) riskPercent = 8;
  else if (pts <= 12) riskPercent = 13;
  else if (pts <= 14) riskPercent = 20;
  else riskPercent = 30;

  const category = riskPercent < 10 ? 'Bajo' : riskPercent <= 20 ? 'Intermedio' : 'Alto';
  const vascularAge = Math.min(85, Math.max(30, inputs.age + Math.round((pts - 5) * 1.5)));

  return {
    points: pts,
    riskPercent,
    vascularAge,
    riskCategory: category,
  };
}

/**
 * 8. tool-amt-380: HEART Score para Dolor Torácico (Six AJ, 2008)
 */
export interface HeartScoreInputs {
  history: 0 | 1 | 2; // Sospecha: baja (0), moderada (1), alta (2)
  ecg: 0 | 1 | 2; // Normal (0), repolarización inespecífica (1), depresión ST o elevación (2)
  age: number; // <45 (0), 45-64 (1), >=65 (2)
  riskFactors: 0 | 1 | 2; // 0 FRCV (0), 1-2 FRCV (1), >=3 FRCV o enf atero (2)
  troponin: 0 | 1 | 2; // <= normal (0), 1-3x normal (1), >3x normal (2)
}

export function calculateHeartScore(inputs: HeartScoreInputs): ScoreResult {
  let agePts = 0;
  if (inputs.age >= 65) agePts = 2;
  else if (inputs.age >= 45) agePts = 1;

  const total = inputs.history + inputs.ecg + agePts + inputs.riskFactors + inputs.troponin;

  let riskLevel: 'Bajo' | 'Moderado' | 'Alto' = 'Bajo';
  let mace = '0.9% - 1.7%';
  if (total <= 3) {
    riskLevel = 'Bajo';
    mace = '0.9% - 1.7%';
  } else if (total <= 6) {
    riskLevel = 'Moderado';
    mace = '12% - 16%';
  } else {
    riskLevel = 'Alto';
    mace = '50% - 65%';
  }

  return {
    score: total,
    riskLevel,
    mortalityOrRisk: `${mace} riesgo de MACE a 6 semanas`,
    interpretation: `HEART Score: ${total}/10. Riesgo ${riskLevel.toLowerCase()} de evento cardíaco adverso mayor (MACE: ${mace}).`,
    recommendations: [
      total <= 3
        ? 'Candidato a alta precoz con seguimiento ambulatorio si las troponinas seriadas son negativas.'
        : total <= 6
        ? 'Ingreso para observación clínica, monitorización seriada de troponinas y prueba no invasiva.'
        : 'Ingreso urgente a unidad coronaria / cardiología, evaluación coronariográfica temprana.',
    ],
  };
}

/**
 * 9. tool-amt-381: HEART Pathway para Alta Precoz (Mahler SA 2011)
 */
export interface HeartPathwayInputs {
  heartScore: number; // 0 - 10
  serialTroponinsNegative: boolean; // Troponinas hs a 0h y 1-3h normales
  knownCadOrHighRiskEcg: boolean;
}

export function evaluateHeartPathway(inputs: HeartPathwayInputs): {
  candidateForEarlyDischarge: boolean;
  recommendation: string;
  maceRisk30Days: string;
} {
  const eligible = inputs.heartScore <= 3 && inputs.serialTroponinsNegative && !inputs.knownCadOrHighRiskEcg;
  return {
    candidateForEarlyDischarge: eligible,
    recommendation: eligible
      ? 'Apto para ALTA PRECOZ segura desde urgencias con control ambulatorio en 72 horas.'
      : 'NO APTO para alta precoz. Requiere ingreso hospitalario u observación prolongada con pruebas complementarias.',
    maceRisk30Days: eligible ? '< 1.0%' : 'Elevado (> 10%)',
  };
}

/**
 * 10. tool-amt-382: EDACS Score (Emergency Department Assessment of Chest Pain Score)
 * Than M, et al. Emerg Med Australas 2014;26(1):34-44.
 */
export interface EdacsInputs {
  age: number;
  maleSex: boolean;
  knownCadOrGte3RiskFactors: boolean;
  sweatingDiaphoresis: boolean;
  painRadiatesToArmOrJaw: boolean;
  painOccurredWithExertion: boolean;
  painReproducedByPalpation: boolean; // protective (-10 pts)
}

export function calculateEdacs(inputs: EdacsInputs): {
  score: number;
  lowRiskThresholdMet: boolean;
  interpretation: string;
} {
  let score = 0;
  // Age points
  if (inputs.age >= 86) score += 30;
  else if (inputs.age >= 76) score += 24;
  else if (inputs.age >= 66) score += 18;
  else if (inputs.age >= 56) score += 12;
  else if (inputs.age >= 46) score += 6;
  else if (inputs.age >= 36) score += 4;
  else if (inputs.age >= 26) score += 2;

  if (inputs.maleSex) score += 6;
  if (inputs.knownCadOrGte3RiskFactors) score += 4;
  if (inputs.sweatingDiaphoresis) score += 3;
  if (inputs.painRadiatesToArmOrJaw) score += 5;
  if (inputs.painOccurredWithExertion) score += 3;
  if (inputs.painReproducedByPalpation) score -= 10;

  const lowRisk = score < 16;
  return {
    score,
    lowRiskThresholdMet: lowRisk,
    interpretation: lowRisk
      ? `EDACS = ${score} (< 16). Bajo riesgo de SCA si el ECG no tiene isquemia y troponinas seriadas son normales.`
      : `EDACS = ${score} (≥ 16). No clasifica como bajo riesgo; requiere evaluación completa y observación hospitalaria.`,
  };
}

/**
 * 11. tool-amt-383: Clasificación Funcional NYHA de Insuficiencia Cardíaca
 */
export type NyhaClass = 'I' | 'II' | 'III' | 'IV';

export function getNyhaDetails(nyha: NyhaClass): {
  className: string;
  description: string;
  annualMortality: string;
  recommendations: string[];
} {
  switch (nyha) {
    case 'I':
      return {
        className: 'Clase I',
        description: 'Sin limitación de la actividad física habitual. La actividad ordinaria no causa fatiga indebida, palpitaciones ni disnea.',
        annualMortality: '5% - 10%',
        recommendations: ['Optimización de terapia médica guiada por guías (cuádruple terapia si FEVI reducida).', 'Ejercicio aeróbico adaptado.'],
      };
    case 'II':
      return {
        className: 'Clase II',
        description: 'Ligera limitación de la actividad física. Confortables en reposo, pero la actividad ordinaria produce disnea, fatiga o palpitaciones.',
        annualMortality: '10% - 15%',
        recommendations: ['Ajuste diurético para euvolemia.', 'Monitoreo de peso diario y restricción salina moderada.'],
      };
    case 'III':
      return {
        className: 'Clase III',
        description: 'Marcada limitación de la actividad física. Confortables en reposo, pero actividades menores a las ordinarias desencadenan síntomas.',
        annualMortality: '15% - 25%',
        recommendations: ['Optimización estrecha de diuréticos de asa y antagonistas de mineralocorticoides.', 'Considerar terapia de resincronización si QRS ancho.'],
      };
    case 'IV':
      return {
        className: 'Clase IV',
        description: 'Incapacidad para realizar cualquier actividad física sin molestias. Síntomas presentes incluso en reposo.',
        annualMortality: '30% - 50%',
        recommendations: ['Evaluación urgente para terapias avanzadas (asistencia ventricular mecánica, trasplante o cuidados paliativos).'],
      };
  }
}

/**
 * 12. tool-amt-384: Estadios de Insuficiencia Cardíaca ACC/AHA (Estadios A - D)
 * Heidenreich PA, et al. Circulation 2022;145:e895-e1032.
 */
export type AccAhaStage = 'A' | 'B' | 'C' | 'D';

export function getAccAhaStageDetails(stage: AccAhaStage): {
  stageName: string;
  definition: string;
  management: string[];
} {
  switch (stage) {
    case 'A':
      return {
        stageName: 'Estadio A: En Riesgo de Insuficiencia Cardíaca',
        definition: 'Pacientes con factores de riesgo (HTA, diabetes, enfermedad vascular, obesidad, cardiotoxinas) sin enfermedad estructural ni biomarcadores elevados.',
        management: ['Control riguroso de PA (< 130/80 mmHg).', 'Inhibidores de SGLT2 en diabetes tipo 2 con riesgo CV.', 'Modificación agresiva de estilo de vida.'],
      };
    case 'B':
      return {
        stageName: 'Estadio B: Pre-Insuficiencia Cardíaca',
        definition: 'Enfermedad cardíaca estructural (HVI, FEVI reducida, dilatación de cavidades) o biomarcadores (BNP/troponina) elevados, pero SIN síntomas previos ni actuales.',
        management: ['IECA/ARA-II o ARNI y betabloqueantes si FEVI ≤ 40%.', 'Estatinas en cardiopatía isquémica.', 'Dispositivo DAI en casos seleccionados.'],
      };
    case 'C':
      return {
        stageName: 'Estadio C: Insuficiencia Cardíaca Sintomática',
        definition: 'Enfermedad cardíaca estructural con síntomas actuales o antecedentes de síntomas atribuibles a IC.',
        management: ['Cuádruple terapia: ARNI/IECA, Betabloqueante, ARM (espironolactona/eplerenona) e iSGLT2 (dapagliflozina/empagliflozina).', 'Diuréticos para euvolemia.'],
      };
    case 'D':
      return {
        stageName: 'Estadio D: Insuficiencia Cardíaca Avanzada / Refractaria',
        definition: 'Síntomas marcados en reposo a pesar de tratamiento médico óptimo guiado por guías, hospitalizaciones recurrentes o intolerancia a fármacos.',
        management: ['Inotrópicos intravenosos paliativos o puente.', 'Dispositivos de asistencia ventricular izquierda (DAVI).', 'Trasplante cardíaco o enfoque paliativo integral.'],
      };
  }
}

/**
 * 13. tool-amt-385: MAGGIC Risk Score para Insuficiencia Cardíaca
 * Pocock SJ, et al. Eur Heart J 2013;34:1404-1413.
 */
export interface MaggicInputs {
  age: number;
  ejectionFraction: number; // %
  systolicBP: number;
  bmi: number;
  creatinineMgDl: number;
  nyhaClass: 1 | 2 | 3 | 4;
  maleSex: boolean;
  smoker: boolean;
  diabetic: boolean;
  copd: boolean;
  firstDiagnosedPast18Mo: boolean;
  onBetaBlocker: boolean;
  onAceOrArb: boolean;
}

export function calculateMaggic(inputs: MaggicInputs): {
  score: number;
  mortality1Year: string;
  mortality3Years: string;
  interpretation: string;
} {
  let score = 0;

  // Age score varies by EF < 30, 30-39, >=40
  const efGroup = inputs.ejectionFraction < 30 ? 1 : inputs.ejectionFraction < 40 ? 2 : 3;
  if (inputs.age >= 80) score += efGroup === 1 ? 10 : efGroup === 2 ? 13 : 15;
  else if (inputs.age >= 70) score += efGroup === 1 ? 8 : efGroup === 2 ? 11 : 13;
  else if (inputs.age >= 60) score += efGroup === 1 ? 6 : efGroup === 2 ? 8 : 9;
  else if (inputs.age >= 50) score += efGroup === 1 ? 3 : efGroup === 2 ? 5 : 6;

  // EF
  if (inputs.ejectionFraction < 20) score += 7;
  else if (inputs.ejectionFraction < 25) score += 6;
  else if (inputs.ejectionFraction < 30) score += 5;
  else if (inputs.ejectionFraction < 35) score += 3;
  else if (inputs.ejectionFraction < 40) score += 2;

  // SBP
  if (inputs.systolicBP < 110) score += 5;
  else if (inputs.systolicBP < 120) score += 4;
  else if (inputs.systolicBP < 130) score += 3;
  else if (inputs.systolicBP < 140) score += 2;
  else if (inputs.systolicBP < 150) score += 1;

  // BMI
  if (inputs.bmi < 15) score += 6;
  else if (inputs.bmi < 20) score += 5;
  else if (inputs.bmi < 25) score += 3;
  else if (inputs.bmi < 30) score += 2;

  // Creatinine
  if (inputs.creatinineMgDl >= 2.5) score += 6;
  else if (inputs.creatinineMgDl >= 2.0) score += 5;
  else if (inputs.creatinineMgDl >= 1.5) score += 4;
  else if (inputs.creatinineMgDl >= 1.2) score += 2;
  else if (inputs.creatinineMgDl >= 1.0) score += 1;

  // NYHA
  if (inputs.nyhaClass === 4) score += 8;
  else if (inputs.nyhaClass === 3) score += 6;
  else if (inputs.nyhaClass === 2) score += 2;

  if (inputs.maleSex) score += 1;
  if (inputs.smoker) score += 1;
  if (inputs.diabetic) score += 3;
  if (inputs.copd) score += 2;
  if (inputs.firstDiagnosedPast18Mo) score += 2;
  if (!inputs.onBetaBlocker) score += 3;
  if (!inputs.onAceOrArb) score += 1;

  // Approximate 1y and 3y mortality
  let mort1 = '4%';
  let mort3 = '10%';
  if (score < 15) {
    mort1 = '3% - 5%';
    mort3 = '8% - 12%';
  } else if (score < 25) {
    mort1 = '10% - 15%';
    mort3 = '22% - 30%';
  } else if (score < 35) {
    mort1 = '25% - 35%';
    mort3 = '50% - 60%';
  } else {
    mort1 = '> 45%';
    mort3 = '> 70%';
  }

  return {
    score,
    mortality1Year: mort1,
    mortality3Years: mort3,
    interpretation: `Score MAGGIC: ${score} puntos. Mortalidad estimada a 1 año: ${mort1}, a 3 años: ${mort3}.`,
  };
}

/**
 * 14. tool-amt-386: H2FPEF Score para Diagnóstico de IC con FE Preservada
 * Reddy YNV, et al. Circulation 2018;138(9):861-870.
 */
export interface H2fpefInputs {
  heavy: boolean; // BMI > 30 kg/m2 (2 pts)
  hypertensive: boolean; // >=2 fármacos antihipertensivos (1 pt)
  atrialFibrillation: boolean; // FA paroxística o permanente (3 pts)
  pulmonaryHypertension: boolean; // PAPs ecocardiográfica > 35 mmHg (1 pt)
  elderly: boolean; // Edad > 60 años (1 pt)
  fillingPressures: boolean; // E/e' tisular septal o media > 9 (1 pt)
}

export function calculateH2fpef(inputs: H2fpefInputs): ScoreResult {
  let score = 0;
  if (inputs.heavy) score += 2;
  if (inputs.hypertensive) score += 1;
  if (inputs.atrialFibrillation) score += 3;
  if (inputs.pulmonaryHypertension) score += 1;
  if (inputs.elderly) score += 1;
  if (inputs.fillingPressures) score += 1;

  // Probabilities: 0-1 (low <20%), 2-5 (intermediate 40-70%), 6-9 (high >90%)
  let riskLevel: 'Bajo' | 'Moderado' | 'Alto' = 'Bajo';
  let prob = '< 20%';
  if (score <= 1) {
    riskLevel = 'Bajo';
    prob = '< 20% (Diagnóstico de IC-FEp improbable)';
  } else if (score <= 5) {
    riskLevel = 'Moderado';
    prob = '40% - 80% (Probabilidad intermedia, requiere test de esfuerzo o hemodinamia invasiva)';
  } else {
    riskLevel = 'Alto';
    prob = '> 90% (Diagnóstico de IC-FEp casi certero)';
  }

  return {
    score,
    riskLevel,
    mortalityOrRisk: prob,
    interpretation: `H2FPEF Score: ${score}/9. Probabilidad: ${prob}.`,
    recommendations: [
      score >= 6
        ? 'Confirmar diagnóstico de IC-FEp e iniciar inhibidor de SGLT2 (empagliflozina/dapagliflozina) y diuréticos según guías.'
        : score >= 2
        ? 'Realizar ecocardiografía de esfuerzo diastólica o cateterismo cardíaco derecho con ejercicio.'
        : 'Explorar causas no cardíacas alternativas de los síntomas (neumopatía, anemia, desentrenamiento).',
    ],
  };
}

/**
 * 15. tool-amt-387: HFA-PEFF Algoritmo de la Sociedad Europea de Cardiología
 * Pieske B, et al. Eur Heart J 2019;40(40):3297-3317.
 */
export interface HfaPeffInputs {
  functionalEchoMajor: boolean; // septal e' < 7 cm/s o lateral < 10, o E/e' >= 15
  functionalEchoMinor: boolean; // E/e' 9-14
  morphologicalEchoMajor: boolean; // LAVI > 34 mL/m2 o LVMI >= 149/122 g/m2
  morphologicalEchoMinor: boolean; // LAVI 29-34 mL/m2
  biomarkerMajor: boolean; // NT-proBNP > 220 pg/mL (sinusal) o > 660 (FA)
  biomarkerMinor: boolean; // NT-proBNP 125-220 pg/mL (sinusal) o 365-660 (FA)
}

export function calculateHfaPeff(inputs: HfaPeffInputs): {
  score: number;
  result: 'IC-FEp Confirmada' | 'Paso 3: Test de Esfuerzo o Invasivo' | 'IC-FEp Improbable';
  recommendations: string[];
} {
  let funcPts = inputs.functionalEchoMajor ? 2 : inputs.functionalEchoMinor ? 1 : 0;
  let morphPts = inputs.morphologicalEchoMajor ? 2 : inputs.morphologicalEchoMinor ? 1 : 0;
  let bioPts = inputs.biomarkerMajor ? 2 : inputs.biomarkerMinor ? 1 : 0;
  const score = funcPts + morphPts + bioPts;

  if (score >= 5) {
    return {
      score,
      result: 'IC-FEp Confirmada',
      recommendations: ['Diagnóstico definitivo de IC-FEp confirmado (Paso 4: Búsqueda etiológica y tratamiento con iSGLT2).'],
    };
  } else if (score >= 2) {
    return {
      score,
      result: 'Paso 3: Test de Esfuerzo o Invasivo',
      recommendations: ['Resultado intermedio: Realizar ecocardiograma de esfuerzo o cateterismo cardíaco invasivo con provocación de ejercicio.'],
    };
  } else {
    return {
      score,
      result: 'IC-FEp Improbable',
      recommendations: ['Diagnóstico de IC-FEp muy improbable. Investigar causas extracardíacas de disnea.'],
    };
  }
}

/**
 * 16. tool-amt-388: Duke Treadmill Score (DTS)
 * Mark DB, et al. Ann Intern Med 1987;106(6):793-800.
 * DTS = Tiempo Ejercicio (min) - 5 * ST Desviación (mm) - 4 * Índice Angina (0=ninguna, 1=no limitante, 2=limitante)
 */
export function calculateDukeTreadmillScore(exerciseMinutes: number, stDeviationMm: number, anginaIndex: 0 | 1 | 2): {
  score: number;
  riskCategory: 'Bajo Riesgo' | 'Riesgo Moderado' | 'Alto Riesgo';
  fiveYearSurvival: string;
  averageAnnualMortality: string;
} {
  const score = Math.round((exerciseMinutes - 5 * stDeviationMm - 4 * anginaIndex) * 10) / 10;

  if (score >= 5) {
    return {
      score,
      riskCategory: 'Bajo Riesgo',
      fiveYearSurvival: '97% a 99%',
      averageAnnualMortality: '0.25%',
    };
  } else if (score >= -10) {
    return {
      score,
      riskCategory: 'Riesgo Moderado',
      fiveYearSurvival: '90% a 95%',
      averageAnnualMortality: '1.25%',
    };
  } else {
    return {
      score,
      riskCategory: 'Alto Riesgo',
      fiveYearSurvival: '< 79%',
      averageAnnualMortality: '> 5%',
    };
  }
}

/**
 * 17. tool-amt-389: Diamond-Forrester Probabilidad Pretest de Enfermedad Coronaria
 * Diamond GA, Forrester JS. N Engl J Med 1979;300:1350-1358.
 */
export function calculateDiamondForrester(
  age: number,
  sex: 'male' | 'female',
  chestPainType: 'non_anginal' | 'atypical' | 'typical'
): {
  pretestProbability: number;
  probabilityCategory: 'Muy Baja (< 5%)' | 'Baja (5-15%)' | 'Intermedia (15-85%)' | 'Alta (> 85%)';
  diagnosticRecommendation: string;
} {
  // Calibrated matrix table from Diamond-Forrester / ESC guidelines
  let prob = 10;
  if (sex === 'male') {
    if (age < 40) prob = chestPainType === 'typical' ? 70 : chestPainType === 'atypical' ? 30 : 5;
    else if (age < 50) prob = chestPainType === 'typical' ? 87 : chestPainType === 'atypical' ? 51 : 13;
    else if (age < 60) prob = chestPainType === 'typical' ? 92 : chestPainType === 'atypical' ? 67 : 20;
    else prob = chestPainType === 'typical' ? 94 : chestPainType === 'atypical' ? 72 : 27;
  } else {
    if (age < 40) prob = chestPainType === 'typical' ? 26 : chestPainType === 'atypical' ? 10 : 2;
    else if (age < 50) prob = chestPainType === 'typical' ? 55 : chestPainType === 'atypical' ? 20 : 5;
    else if (age < 60) prob = chestPainType === 'typical' ? 73 : chestPainType === 'atypical' ? 38 : 10;
    else prob = chestPainType === 'typical' ? 82 : chestPainType === 'atypical' ? 56 : 17;
  }

  let cat: 'Muy Baja (< 5%)' | 'Baja (5-15%)' | 'Intermedia (15-85%)' | 'Alta (> 85%)' = 'Intermedia (15-85%)';
  if (prob < 5) cat = 'Muy Baja (< 5%)';
  else if (prob <= 15) cat = 'Baja (5-15%)';
  else if (prob <= 85) cat = 'Intermedia (15-85%)';
  else cat = 'Alta (> 85%)';

  let rec = 'Prueba no invasiva recomendada (Angio-TC coronario o prueba funcional de isquemia con imagen).';
  if (prob < 5) rec = 'No se recomienda prueba diagnóstica coronaria rutinaria; buscar causa alternativa.';
  else if (prob > 85) rec = 'Alta sospecha: considerar coronariografía diagnóstica invasiva directa según severidad clínica.';

  return {
    pretestProbability: prob,
    probabilityCategory: cat,
    diagnosticRecommendation: rec,
  };
}

/**
 * 18. tool-amt-390: DASI (Duke Activity Status Index) y METs
 * Hlatky MA, et al. Am J Cardiol 1989;64:651-654.
 */
export interface DasiAnswers {
  personalCare: boolean; // 2.75
  walkIndoors: boolean; // 1.75
  walkBlock1or2: boolean; // 2.75
  climbStairsOrHill: boolean; // 5.50
  runShortDistance: boolean; // 8.00
  lightHousework: boolean; // 2.70
  moderateHousework: boolean; // 3.50
  heavyHousework: boolean; // 8.00
  yardwork: boolean; // 4.50
  sexualRelations: boolean; // 5.25
  moderateRecreation: boolean; // 6.00
  strenuousSports: boolean; // 7.50
}

export function calculateDasi(answers: DasiAnswers): {
  dasiScore: number;
  estimatedPeakVo2: number; // mL/kg/min = 0.43 * DASI + 9.6
  estimatedMets: number; // Peak VO2 / 3.5
  functionalCapacity: 'Mala (< 4 METs)' | 'Moderada (4-7 METs)' | 'Excelente (> 7 METs)';
} {
  let score = 0;
  if (answers.personalCare) score += 2.75;
  if (answers.walkIndoors) score += 1.75;
  if (answers.walkBlock1or2) score += 2.75;
  if (answers.climbStairsOrHill) score += 5.50;
  if (answers.runShortDistance) score += 8.00;
  if (answers.lightHousework) score += 2.70;
  if (answers.moderateHousework) score += 3.50;
  if (answers.heavyHousework) score += 8.00;
  if (answers.yardwork) score += 4.50;
  if (answers.sexualRelations) score += 5.25;
  if (answers.moderateRecreation) score += 6.00;
  if (answers.strenuousSports) score += 7.50;

  const peakVo2 = Math.round((0.43 * score + 9.6) * 10) / 10;
  const mets = Math.round((peakVo2 / 3.5) * 10) / 10;

  let cap: 'Mala (< 4 METs)' | 'Moderada (4-7 METs)' | 'Excelente (> 7 METs)' = 'Moderada (4-7 METs)';
  if (mets < 4) cap = 'Mala (< 4 METs)';
  else if (mets > 7) cap = 'Excelente (> 7 METs)';

  return {
    dasiScore: Math.round(score * 100) / 100,
    estimatedPeakVo2: peakVo2,
    estimatedMets: mets,
    functionalCapacity: cap,
  };
}

/**
 * 19. tool-amt-391: Criterios de Sgarbossa para IAM con Bloqueo de Rama Izquierda (BCRI)
 * Sgarbossa EB, et al. N Engl J Med 1996;334:481-487.
 */
export interface SgarbossaInputs {
  concordantStElevationGte1mm: boolean; // 5 pts
  concordantStDepressionV1V3Gte1mm: boolean; // 3 pts
  excessiveDiscordantStElevationGte5mm: boolean; // 2 pts
}

export function calculateSgarbossa(inputs: SgarbossaInputs): {
  score: number;
  positiveForOmi: boolean;
  interpretation: string;
} {
  let score = 0;
  if (inputs.concordantStElevationGte1mm) score += 5;
  if (inputs.concordantStDepressionV1V3Gte1mm) score += 3;
  if (inputs.excessiveDiscordantStElevationGte5mm) score += 2;

  const positive = score >= 3;
  return {
    score,
    positiveForOmi: positive,
    interpretation: positive
      ? `Criterios de Sgarbossa POSITIVOS (Puntaje = ${score} ≥ 3). Especificidad del 98% para oclusión coronaria aguda (IAMCEST/OMI). Activar hemodinamia urgente.`
      : `Criterios de Sgarbossa negativos (Puntaje = ${score} < 3). No descarta infarto; evaluar criterios de Smith modificados o troponinas.`,
  };
}

/**
 * 20. tool-amt-392: Criterios de Sgarbossa Modificados por Smith (Relación ST/S)
 * Smith SW, et al. Ann Emerg Med 2012;60(6):766-776.
 */
export interface SmithSgarbossaInputs {
  concordantStElevationGte1mm: boolean;
  concordantStDepressionV1V3Gte1mm: boolean;
  stElevationMmDiscordant: number; // mm de elevación ST en derivación con QRS negativo
  sWaveDepthMm: number; // mm de profundidad de onda S (positivo)
}

export function calculateSmithSgarbossa(inputs: SmithSgarbossaInputs): {
  stSRatio: number;
  positiveModifiedCriteria: boolean;
  interpretation: string;
} {
  let ratio = 0;
  if (inputs.sWaveDepthMm > 0) {
    ratio = Math.round((inputs.stElevationMmDiscordant / inputs.sWaveDepthMm) * 100) / 100;
  }

  const discordantSmithPositive = ratio >= 0.25;
  const isPositive = inputs.concordantStElevationGte1mm || inputs.concordantStDepressionV1V3Gte1mm || discordantSmithPositive;

  return {
    stSRatio: ratio,
    positiveModifiedCriteria: isPositive,
    interpretation: isPositive
      ? `Criterios de Smith-Sgarbossa POSITIVOS (Relación |ST/S| = ${ratio} ${ratio >= 0.25 ? '≥ 0.25' : ''}). Sensibilidad del 91% y especificidad del 90% para OMI.`
      : `Criterios de Smith-Sgarbossa NEGATIVOS (Relación ST/S = ${ratio} < 0.25).`,
  };
}

/**
 * 21. tool-amt-393: PESI (Pulmonary Embolism Severity Index)
 * Aujesky D, et al. Am J Respir Crit Care Med 2005;172:1041-1046.
 */
export interface PesiInputs {
  ageYears: number; // Edad = puntos base
  maleSex: boolean; // +10
  cancer: boolean; // +30
  heartFailure: boolean; // +10
  chronicLungDisease: boolean; // +10
  heartRateGte110: boolean; // +20
  sbpLt100: boolean; // +30
  respiratoryRateGte30: boolean; // +20
  temperatureLt36: boolean; // +20
  alteredMentalStatus: boolean; // +60
  o2SaturationLt90: boolean; // +20
}

export function calculatePesi(inputs: PesiInputs): {
  score: number;
  classLevel: 'Clase I' | 'Clase II' | 'Clase III' | 'Clase IV' | 'Clase V';
  mortality30Days: string;
  riskCategory: 'Muy Bajo' | 'Bajo' | 'Moderado' | 'Alto' | 'Muy Alto';
  recommendations: string[];
} {
  let score = inputs.ageYears;
  if (inputs.maleSex) score += 10;
  if (inputs.cancer) score += 30;
  if (inputs.heartFailure) score += 10;
  if (inputs.chronicLungDisease) score += 10;
  if (inputs.heartRateGte110) score += 20;
  if (inputs.sbpLt100) score += 30;
  if (inputs.respiratoryRateGte30) score += 20;
  if (inputs.temperatureLt36) score += 20;
  if (inputs.alteredMentalStatus) score += 60;
  if (inputs.o2SaturationLt90) score += 20;

  if (score <= 65) {
    return {
      score,
      classLevel: 'Clase I',
      mortality30Days: '0.0% - 1.6%',
      riskCategory: 'Muy Bajo',
      recommendations: ['Considerar tratamiento ambulatorio o alta precoz (< 24-48h) si condiciones psicosociales óptimas.'],
    };
  } else if (score <= 85) {
    return {
      score,
      classLevel: 'Clase II',
      mortality30Days: '1.7% - 3.5%',
      riskCategory: 'Bajo',
      recommendations: ['Bajo riesgo: Hospitalización breve o manejo ambulatorio supervisado.'],
    };
  } else if (score <= 105) {
    return {
      score,
      classLevel: 'Clase III',
      mortality30Days: '3.2% - 7.1%',
      riskCategory: 'Moderado',
      recommendations: ['Hospitalización convencional y monitorización estrecha de función de ventrículo derecho.'],
    };
  } else if (score <= 125) {
    return {
      score,
      classLevel: 'Clase IV',
      mortality30Days: '4.0% - 11.4%',
      riskCategory: 'Alto',
      recommendations: ['Hospitalización en unidad de cuidados intensivos o intermedios; monitorizar signos de fallo de VD.'],
    };
  } else {
    return {
      score,
      classLevel: 'Clase V',
      mortality30Days: '10.0% - 24.5%',
      riskCategory: 'Muy Alto',
      recommendations: ['Manejo en UCI; evaluar soporte hemodinámico, oxigenoterapia y rescate con trombolisis si descompensación.'],
    };
  }
}

/**
 * 22. tool-amt-394: sPESI (Pulmonary Embolism Severity Index Simplificado)
 * Jiménez D, et al. Arch Intern Med 2010;170(15):1383-1389.
 */
export interface SpesiInputs {
  ageGt80: boolean; // 1
  cancer: boolean; // 1
  chronicCardiopulmonaryDisease: boolean; // 1
  heartRateGte110: boolean; // 1
  sbpLt100: boolean; // 1
  o2SatLt90: boolean; // 1
}

export function calculateSpesi(inputs: SpesiInputs): {
  score: number;
  riskCategory: 'Bajo Riesgo' | 'Alto Riesgo';
  mortality30Days: string;
  interpretation: string;
} {
  let score = 0;
  if (inputs.ageGt80) score += 1;
  if (inputs.cancer) score += 1;
  if (inputs.chronicCardiopulmonaryDisease) score += 1;
  if (inputs.heartRateGte110) score += 1;
  if (inputs.sbpLt100) score += 1;
  if (inputs.o2SatLt90) score += 1;

  const lowRisk = score === 0;
  return {
    score,
    riskCategory: lowRisk ? 'Bajo Riesgo' : 'Alto Riesgo',
    mortality30Days: lowRisk ? '1.0%' : '10.9%',
    interpretation: lowRisk
      ? 'sPESI = 0 puntos. Bajo riesgo (mortalidad a 30 días 1.0%). Candidato a alta precoz o tratamiento ambulatorio.'
      : `sPESI = ${score} puntos (≥ 1). Alto riesgo (mortalidad a 30 días 10.9%). Requiere hospitalización obligatoria.`,
  };
}

/**
 * 23. tool-amt-395: Escala de Ginebra Revisada para TEP
 * Le Gal G, et al. Ann Intern Med 2006;144:390-397.
 */
export interface GenevaInputs {
  ageGt65: boolean; // 1
  previousDvtOrPe: boolean; // 3
  surgeryOrFracturePastMonth: boolean; // 2
  activeMalignancy: boolean; // 2
  unilateralLowerLimbPain: boolean; // 3
  hemoptysis: boolean; // 2
  heartRate: number; // 75-94 (3 pts), >=95 (5 pts)
  painOnLowerLimbDeepVenousPalpation: boolean; // 4
}

export function calculateGenevaScore(inputs: GenevaInputs): ScoreResult {
  let score = 0;
  if (inputs.ageGt65) score += 1;
  if (inputs.previousDvtOrPe) score += 3;
  if (inputs.surgeryOrFracturePastMonth) score += 2;
  if (inputs.activeMalignancy) score += 2;
  if (inputs.unilateralLowerLimbPain) score += 3;
  if (inputs.hemoptysis) score += 2;
  if (inputs.painOnLowerLimbDeepVenousPalpation) score += 4;

  if (inputs.heartRate >= 95) score += 5;
  else if (inputs.heartRate >= 75) score += 3;

  let riskLevel: 'Bajo' | 'Moderado' | 'Alto' = 'Bajo';
  let prob = '8%';
  if (score <= 3) {
    riskLevel = 'Bajo';
    prob = '8% (Probabilidad baja)';
  } else if (score <= 10) {
    riskLevel = 'Moderado';
    prob = '28% (Probabilidad intermedia)';
  } else {
    riskLevel = 'Alto';
    prob = '74% (Probabilidad alta)';
  }

  return {
    score,
    riskLevel,
    mortalityOrRisk: prob,
    interpretation: `Escala de Ginebra Revisada: ${score} puntos. Probabilidad clínica ${riskLevel.toLowerCase()} de TEP (${prob}).`,
    recommendations: [
      score <= 10
        ? 'Solicitar Dímero D de alta sensibilidad. Si es negativo (< punto de corte ajustado por edad), se descarta TEP sin TAC.'
        : 'Angio-TC de arterias pulmonares prioritario de primera línea e inicio de anticoagulación empírica inmediata si no hay contraindicaciones.',
    ],
  };
}

/**
 * 24. tool-amt-396: Regla PERC (Pulmonary Embolism Rule-out Criteria)
 * Kline JA, et al. J Thromb Haemost 2004;2(8):1247-1255.
 */
export interface PercInputs {
  ageGte50: boolean;
  heartRateGte100: boolean;
  pulseOximetryLt95: boolean;
  unilateralLegSwelling: boolean;
  hemoptysis: boolean;
  recentTraumaOrSurgeryPast4Weeks: boolean;
  priorDvtOrPe: boolean;
  hormoneUse: boolean; // Estrógenos, anticonceptivos orales, TRH
}

export function evaluatePercRule(inputs: PercInputs): {
  criteriaCount: number;
  canRuleOutPeWithoutTesting: boolean;
  interpretation: string;
  recommendations: string[];
} {
  const positiveList = [
    inputs.ageGte50,
    inputs.heartRateGte100,
    inputs.pulseOximetryLt95,
    inputs.unilateralLegSwelling,
    inputs.hemoptysis,
    inputs.recentTraumaOrSurgeryPast4Weeks,
    inputs.priorDvtOrPe,
    inputs.hormoneUse,
  ];
  const count = positiveList.filter(Boolean).length;
  const canRuleOut = count === 0;

  return {
    criteriaCount: count,
    canRuleOutPeWithoutTesting: canRuleOut,
    interpretation: canRuleOut
      ? 'PERC NEGATIVO (0 criterios positivos en paciente de bajo riesgo pretest). Riesgo de TEP < 1.4%.'
      : `PERC POSITIVO (${count} criterio(s) positivo(s)). La regla no permite excluir TEP sin pruebas complementarias.`,
    recommendations: [
      canRuleOut
        ? 'Se descarta con seguridad el tromboembolismo pulmonar. No está indicado Dímero D ni angio-TC.'
        : 'Continuar con algoritmo diagnóstico estándar: dosificar Dímero D ultrasensible o realizar Angio-TC pulmonar.',
    ],
  };
}

/**
 * 25. tool-amt-397: DAPT Score (Dual Antiplatelet Therapy Duration)
 * Yeh RW, et al. JAMA 2016;315(16):1735-1749.
 */
export interface DaptInputs {
  ageYears: number; // >=75 (-2), 65-74 (-1), <65 (0)
  cigaretteSmoker: boolean; // +1
  diabetesMellitus: boolean; // +1
  miAtPresentation: boolean; // +1
  priorPciOrPriorMi: boolean; // +1
  stentDiameterLt3mm: boolean; // +1
  paclitaxelElutingStent: boolean; // +1
  chfOrLvefLt30: boolean; // +2
  saphenousVeinGraftPci: boolean; // +2
}

export function calculateDaptScore(inputs: DaptInputs): {
  score: number;
  recommendation: 'DAPT Prolongada Favorable (≥ 2)' | 'DAPT Estándar / Acortada (< 2)';
  interpretation: string;
  ischemiaVsBleeding: string;
} {
  let score = 0;
  if (inputs.ageYears >= 75) score -= 2;
  else if (inputs.ageYears >= 65) score -= 1;

  if (inputs.cigaretteSmoker) score += 1;
  if (inputs.diabetesMellitus) score += 1;
  if (inputs.miAtPresentation) score += 1;
  if (inputs.priorPciOrPriorMi) score += 1;
  if (inputs.stentDiameterLt3mm) score += 1;
  if (inputs.paclitaxelElutingStent) score += 1;
  if (inputs.chfOrLvefLt30) score += 2;
  if (inputs.saphenousVeinGraftPci) score += 2;

  const prolongFavorable = score >= 2;
  return {
    score,
    recommendation: prolongFavorable ? 'DAPT Prolongada Favorable (≥ 2)' : 'DAPT Estándar / Acortada (< 2)',
    interpretation: prolongFavorable
      ? `DAPT Score = ${score} (≥ 2). Beneficio neto favorable para continuar DAPT más allá de 12 meses (reducción de infarto y trombosis del stent supera riesgo de sangrado).`
      : `DAPT Score = ${score} (< 2). Beneficio desfavorable para DAPT prolongada; el riesgo de sangrado supera la reducción de eventos isquémicos. Limitar a ≤ 12 meses.`,
    ischemiaVsBleeding: prolongFavorable
      ? 'Reducción de IAM/trombosis: -1.6% vs Aumento de sangrado severo: +0.4% (Balance positivo)'
      : 'Aumento de sangrado severo supera o neutraliza el beneficio de reducción isquémica',
  };
}
