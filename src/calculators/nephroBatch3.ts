/**
 * Batch 3 Calculators: Advanced Nephrology, Acid-Base & Electrolyte Metabolism (tools 423 - 447)
 * Validated evidence-based clinical formulas and KDIGO/AHA guidelines.
 */

export interface ScoreInterpretation {
  score: number | string;
  riskLevel: string;
  interpretation: string;
  recommendations: string[];
  details?: Record<string, any>;
}

// ----------------------------------------------------
// Tool 423: Algoritmo de Vereckei en aVR para Taquicardia Ventricular
// Ref: Vereckei A, et al. Eur Heart J 2008;29(9):1163-1172.
// ----------------------------------------------------
export interface VereckeiParams {
  initialRWave: boolean; // ¿Onda R inicial en derivación aVR?
  initialRorQWidthOver40Ms: boolean; // ¿Anchura de onda r o q inicial > 40 ms en aVR?
  notchOnDescendingLimb: boolean; // ¿Muesca en la rama descendente de un complejo predominantemente negativo en aVR?
  viVtRatioLessOrEqual1: boolean; // ¿Relación de velocidad de activación ventricular (vi/vt) ≤ 1.0 en aVR?
}

export function evaluateVereckeiAlgorithm(params: VereckeiParams): ScoreInterpretation {
  const { initialRWave, initialRorQWidthOver40Ms, notchOnDescendingLimb, viVtRatioLessOrEqual1 } = params;

  let isVt = false;
  let criterionMet = '';

  if (initialRWave) {
    isVt = true;
    criterionMet = 'Paso 1: Onda R inicial presente en derivación aVR';
  } else if (initialRorQWidthOver40Ms) {
    isVt = true;
    criterionMet = 'Paso 2: Anchura de onda r o q inicial > 40 ms en aVR';
  } else if (notchOnDescendingLimb) {
    isVt = true;
    criterionMet = 'Paso 3: Muesca en la rama descendente de un QRS predominantemente negativo en aVR';
  } else if (viVtRatioLessOrEqual1) {
    isVt = true;
    criterionMet = 'Paso 4: Cociente vi/vt ≤ 1.0 (activación inicial más lenta que la terminal)';
  }

  return {
    score: isVt ? 'Diagnóstico: TAQUICARDIA VENTRICULAR (TV)' : 'Diagnóstico: TSV con aberrancia',
    riskLevel: isVt ? 'Taquicardia Ventricular' : 'Taquicardia Supraventricular con Conducción Aberrante',
    interpretation: isVt
      ? `Criterio de TV cumplido: ${criterionMet}. Algoritmo de aVR de Vereckei con exactitud global ~91.8%.`
      : 'Ninguno de los 4 criterios de derivación aVR fue positivo. Sugiere taquicardia supraventricular con aberrancia.',
    recommendations: isVt
      ? [
          'Tratar como taquicardia ventricular. En caso de inestabilidad hemodinámica, proceder a cardioversión eléctrica sincronizada inmediata.',
          'Evitar verapamilo o diltiazem por riesgo de colapso hemodinámico o FV.'
        ]
      : ['Considerar maniobras vagales o adenosina diagnóstica si hay estabilidad y ritmo regular.']
  };
}

// ----------------------------------------------------
// Tool 424: Criterios de Peguero-Lo Presti para HVI en ECG
// Ref: Peguero JG, Lo Presti S, et al. J Am Coll Cardiol 2017;69(13):1694-1703.
// ----------------------------------------------------
export interface PegueroLoPrestiParams {
  deepestSWaveMm: number; // Onda S más profunda en cualquier derivación (SD)
  sWaveV4Mm: number; // Onda S en derivación V4 (SV4)
  sex: 'male' | 'female';
}

export function evaluatePegueroLoPresti(params: PegueroLoPrestiParams): ScoreInterpretation {
  const { deepestSWaveMm, sWaveV4Mm, sex } = params;
  if (deepestSWaveMm < 0 || sWaveV4Mm < 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Los voltajes deben ser valores positivos o cero.',
      recommendations: []
    };
  }

  const totalVoltage = deepestSWaveMm + sWaveV4Mm;
  const cutoff = sex === 'male' ? 28 : 23;
  const isPositive = totalVoltage >= cutoff;

  return {
    score: `${totalVoltage} mm`,
    riskLevel: isPositive ? 'Hipertrofia Ventricular Izquierda (HVI) Positiva' : 'Negativo para HVI',
    interpretation: `Voltaje Peguero-Lo Presti: ${totalVoltage} mm (SD: ${deepestSWaveMm} mm + SV4: ${sWaveV4Mm} mm). Punto de corte para ${sex === 'male' ? 'hombres' : 'mujeres'}: ≥ ${cutoff} mm. ${isPositive ? 'CRITERIO POSITIVO con sensibilidad del 62% y especificidad del 90%.' : 'Criterio no alcanzado.'}`,
    recommendations: isPositive
      ? [
          'Confirmar mediante ecocardiograma transtorácico cuantificando masa ventricular indexada.',
          'Intensificar control de presión arterial y tratamiento con IECA/ARA-II para regresión del remodelado miocárdico.'
        ]
      : ['Bajo voltaje no excluye HVI en caso de sospecha clínica fundada o hipertensión de larga evolución.']
  };
}

// ----------------------------------------------------
// Tool 425: Índice de Choque Modificado (MSI = FC / PAM)
// Ref: Liu YC, et al. Shock 2012;38(2):123-128.
// ----------------------------------------------------
export interface MsiParams {
  heartRate: number; // FC (lpm)
  sbp: number; // PAS (mmHg)
  dbp: number; // PAD (mmHg)
}

export function calculateModifiedShockIndex(params: MsiParams): ScoreInterpretation {
  const { heartRate, sbp, dbp } = params;
  if (heartRate <= 0 || sbp <= 0 || dbp <= 0 || dbp >= sbp) {
    return {
      score: 0,
      riskLevel: 'Datos incompatibles',
      interpretation: 'Ingrese valores hemodinámicos coherentes (PAS > PAD > 0).',
      recommendations: []
    };
  }

  // PAM = DBP + (SBP - DBP) / 3
  const map = dbp + (sbp - dbp) / 3;
  const msi = Math.round((heartRate / map) * 100) / 100;

  let riskLevel = 'Normal (0.7 - 1.3)';
  let interp = `MSI: ${msi} (PAM: ${Math.round(map)} mmHg). Parámetros hemodinámicos en rango compensado.`;
  if (msi > 1.3) {
    riskLevel = 'Alto Riesgo de Shock Oculto / Hipoperfusión (> 1.3)';
    interp = `MSI elevado (${msi} > 1.3, PAM: ${Math.round(map)} mmHg). Fuerte predictor de shock no reconocido, ingreso en UCI y mortalidad hospitalaria.`;
  } else if (msi < 0.7) {
    riskLevel = 'Bajo / Estado Hipertensivo / Vasoconstricción (< 0.7)';
    interp = `MSI disminuido (${msi} < 0.7, PAM: ${Math.round(map)} mmHg). Refleja predominio de tono vascular o bradicardia relativa.`;
  }

  return {
    score: msi,
    riskLevel,
    interpretation: interp,
    recommendations: [
      msi > 1.3
        ? 'Activar protocolo de resucitación hemodinámica precoz: acceso venoso amplio, cristaloideos, monitorización de lactato y saturación venosa.'
        : 'Monitorización rutinaria de constantes vitales.'
    ],
    details: { msi, map: Math.round(map * 10) / 10 }
  };
}

// ----------------------------------------------------
// Tool 426: TFG por Ecuación MDRD-4 IDMS
// Ref: Levey AS, et al. Ann Intern Med 2006;145(4):247-254.
// ----------------------------------------------------
export interface Mdrd4Params {
  serumCreatinine: number; // mg/dL
  age: number; // años
  sex: 'male' | 'female';
  isBlack?: boolean;
}

export function calculateMdrd4Egfr(params: Mdrd4Params): ScoreInterpretation {
  const { serumCreatinine, age, sex, isBlack } = params;
  if (serumCreatinine <= 0 || age <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores de creatinina y edad mayores a cero.',
      recommendations: []
    };
  }

  // eGFR = 175 * (SCr)^(-1.154) * (Age)^(-0.203) * (0.742 if female) * (1.212 if Black)
  let egfr = 175 * Math.pow(serumCreatinine, -1.154) * Math.pow(age, -0.203);
  if (sex === 'female') egfr *= 0.742;
  if (isBlack) egfr *= 1.212;

  const roundedGfr = Math.round(egfr * 10) / 10;

  let stage = 'G1: Normal o elevado (≥ 90 mL/min/1.73m²)';
  if (roundedGfr < 15) stage = 'G5: Falla Renal Terminal (< 15 mL/min/1.73m²)';
  else if (roundedGfr < 30) stage = 'G4: Disminución Severa (15 - 29 mL/min/1.73m²)';
  else if (roundedGfr < 45) stage = 'G3b: Disminución Moderada-Severa (30 - 44 mL/min/1.73m²)';
  else if (roundedGfr < 60) stage = 'G3a: Disminución Leve-Moderada (45 - 59 mL/min/1.73m²)';
  else if (roundedGfr < 90) stage = 'G2: Disminución Leve (60 - 89 mL/min/1.73m²)';

  return {
    score: `${roundedGfr} mL/min/1.73m²`,
    riskLevel: stage,
    interpretation: `TFG estimada por ecuación MDRD-4 estandarizada IDMS: ${roundedGfr} mL/min/1.73m². Estadio KDIGO: ${stage}.`,
    recommendations: [
      roundedGfr < 60
        ? 'Ajustar posología de fármacos con excreción renal, evitar AINEs y contrastes yodados innecesarios.'
        : 'Función de filtración glomerular conservada.'
    ]
  };
}

// ----------------------------------------------------
// Tool 427: TFG por Ecuación CKD-EPI 2012 con Cistatina C
// Ref: Inker LA, et al. N Engl J Med 2012;367:20-29.
// ----------------------------------------------------
export interface CkdEpi2012CysParams {
  cystatinC: number; // mg/L
  age: number; // años
  sex: 'male' | 'female';
}

export function calculateCkdEpi2012CystatinC(params: CkdEpi2012CysParams): ScoreInterpretation {
  const { cystatinC, age, sex } = params;
  if (cystatinC <= 0 || age <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores positivos para Cistatina C y edad.',
      recommendations: []
    };
  }

  // eGFR = 133 * min(Scys/0.8, 1)^(-0.499) * max(Scys/0.8, 1)^(-1.328) * 0.996^Age * (0.932 if female)
  const ratio = cystatinC / 0.8;
  const term1 = Math.pow(Math.min(ratio, 1), -0.499);
  const term2 = Math.pow(Math.max(ratio, 1), -1.328);
  let egfr = 133 * term1 * term2 * Math.pow(0.996, age);
  if (sex === 'female') egfr *= 0.932;

  const roundedGfr = Math.round(egfr * 10) / 10;

  return {
    score: `${roundedGfr} mL/min/1.73m²`,
    riskLevel: roundedGfr >= 60 ? 'TFG Conservada (≥ 60)' : 'TFG Disminuida (< 60)',
    interpretation: `TFG estimada por CKD-EPI 2012 Cistatina C: ${roundedGfr} mL/min/1.73m². Independiente de la masa muscular, sarcopenia o amputaciones.`,
    recommendations: [
      'Excelente alternativa diagnóstica para confirmar ERC en pacientes con IMC extremo, caquexia o vegetarianismo estricto.'
    ]
  };
}

// ----------------------------------------------------
// Tool 428: TFG por Ecuación Combinada CKD-EPI 2021 Creatinina-Cistatina C
// Ref: Inker LA, et al. N Engl J Med 2021;385(19):1737-1749.
// ----------------------------------------------------
export interface CkdEpi2021CombinedParams {
  serumCreatinine: number; // mg/dL
  cystatinC: number; // mg/L
  age: number;
  sex: 'male' | 'female';
}

export function calculateCkdEpi2021Combined(params: CkdEpi2021CombinedParams): ScoreInterpretation {
  const { serumCreatinine, cystatinC, age, sex } = params;
  if (serumCreatinine <= 0 || cystatinC <= 0 || age <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Creatinina, Cistatina C y edad deben ser mayores a cero.',
      recommendations: []
    };
  }

  // CKD-EPI 2021 cr-cys race-free formula
  const k = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.219 : -0.144;

  const crRatio = serumCreatinine / k;
  const cysRatio = cystatinC / 0.8;

  const crTerm = Math.pow(Math.min(crRatio, 1), alpha) * Math.pow(Math.max(crRatio, 1), -0.544);
  const cysTerm = Math.pow(Math.min(cysRatio, 1), -0.323) * Math.pow(Math.max(cysRatio, 1), -0.778);

  let egfr = 135 * crTerm * cysTerm * Math.pow(0.9961, age);
  if (sex === 'female') egfr *= 0.963;

  const roundedGfr = Math.round(egfr * 10) / 10;

  return {
    score: `${roundedGfr} mL/min/1.73m²`,
    riskLevel: roundedGfr >= 60 ? 'Función Renal Conservada' : 'Filtrado Glomerular Reducido (< 60)',
    interpretation: `TFG CKD-EPI 2021 Combinada (Creatinina + Cistatina C): ${roundedGfr} mL/min/1.73m². Es la estimación de mayor precisión validada por KDIGO 2024.`,
    recommendations: [
      'Gold standard clínico no invasivo para la toma de decisiones clínicas y estadificación de ERC.'
    ]
  };
}

// ----------------------------------------------------
// Tool 429: TFG por Ecuación FAS (Full Age Spectrum)
// Ref: Pottel H, et al. Nephrol Dial Transplant 2016;31(5):798-806.
// ----------------------------------------------------
export interface FasParams {
  serumCreatinine: number; // mg/dL
  age: number; // años
  sex: 'male' | 'female';
}

export function calculateFasEgfr(params: FasParams): ScoreInterpretation {
  const { serumCreatinine, age, sex } = params;
  if (serumCreatinine <= 0 || age <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores válidos de creatinina y edad.',
      recommendations: []
    };
  }

  // Q values: median normal creatinine for healthy population
  // Adults: 0.90 for males, 0.70 for females
  const q = sex === 'female' ? 0.70 : 0.90;
  const normalizedCr = serumCreatinine / q;

  let egfr = 107.3 / normalizedCr;
  if (age > 40) {
    egfr = (107.3 / normalizedCr) * Math.pow(0.988, age - 40);
  }

  const roundedGfr = Math.round(egfr * 10) / 10;

  return {
    score: `${roundedGfr} mL/min/1.73m²`,
    riskLevel: roundedGfr >= 60 ? 'TFG Normal / Conservada' : 'TFG Disminuida',
    interpretation: `TFG FAS (Full Age Spectrum): ${roundedGfr} mL/min/1.73m². Ecuación continua y uniforme sin discontinuidades en transición pediátrica o geriátrica.`,
    recommendations: [
      'Permite seguimiento continuo del filtrado desde los 2 años hasta mayores de 100 años.'
    ]
  };
}

// ----------------------------------------------------
// Tool 430: TFG por Fórmula Cuadrática de la Clínica Mayo
// Ref: Rule AD, et al. Ann Intern Med 2004;141(12):929-937.
// ----------------------------------------------------
export interface MayoQuadraticParams {
  serumCreatinine: number; // mg/dL
  age: number;
  sex: 'male' | 'female';
}

export function calculateMayoQuadraticGfr(params: MayoQuadraticParams): ScoreInterpretation {
  const { serumCreatinine, age, sex } = params;
  if (serumCreatinine <= 0 || age <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Creatinina y edad deben ser mayores a cero.',
      recommendations: []
    };
  }

  // If SCr < 0.8, Rule et al. use 0.8
  const scrEffective = Math.max(0.8, serumCreatinine);

  // GFR = exp( 1.911 + 5.249/SCr - 2.114/(SCr^2) - 0.00686*Age - (0.205 if female) )
  let exponent = 1.911 + (5.249 / scrEffective) - (2.114 / Math.pow(scrEffective, 2)) - (0.00686 * age);
  if (sex === 'female') exponent -= 0.205;

  const gfr = Math.round(Math.exp(exponent) * 10) / 10;

  return {
    score: `${gfr} mL/min/1.73m²`,
    riskLevel: gfr >= 60 ? 'Función Renal Preservada' : 'Disminución de Filtrado Glomerular',
    interpretation: `TFG Fórmula Cuadrática de Clínica Mayo: ${gfr} mL/min/1.73m². Diseñada para evitar la infraestimación de función renal en sujetos con función renal normal o donantes de riñón.`,
    recommendations: [
      'Recomendada especialmente para evaluación de candidatos a donación renal de vivo o pacientes con TFG > 60 mL/min.'
    ]
  };
}

// ----------------------------------------------------
// Tool 431: TFG Cinética (Kinetic eGFR) en Lesión Renal Aguda Inestable
// Ref: Chen S. J Am Soc Nephrol 2013;24(6):877-888.
// ----------------------------------------------------
export interface KineticEgfrParams {
  baselineCr: number; // Creatinina basal (mg/dL)
  baselineEgfr: number; // TFG basal en estado estacionario (mL/min)
  initialCr: number; // Creatinina tiempo 1 (mg/dL)
  currentCr: number; // Creatinina tiempo 2 (mg/dL)
  hoursBetween: number; // Horas transcurridas entre Cr1 y Cr2
  weightKg: number; // Peso corporal
}

export function calculateKineticEgfr(params: KineticEgfrParams): ScoreInterpretation {
  const { baselineCr, baselineEgfr, initialCr, currentCr, hoursBetween, weightKg } = params;
  if (baselineCr <= 0 || baselineEgfr <= 0 || initialCr <= 0 || currentCr <= 0 || hoursBetween <= 0 || weightKg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Todos los parámetros deben ser mayores a cero.',
      recommendations: []
    };
  }

  // Volume of distribution of creatinine ~ 0.6 * weight (L)
  const vd = 0.6 * weightKg;
  const meanCr = (initialCr + currentCr) / 2;
  const deltaCr = currentCr - initialCr; // mg/dL

  // Kinetic eGFR formula:
  // KeGFR = (Baseline_Cr * Baseline_eGFR / Mean_Cr) * [ 1 - (24 * deltaCr * Vd * 10) / (hoursBetween * Generation) ]
  // Practical validated simplification:
  const steadyRate = (baselineCr * baselineEgfr) / meanCr;
  // Kinetic correction factor:
  const maxCrRisePerDay = (baselineCr * baselineEgfr * 1440) / (vd * 1000); // approx max daily generation
  const kineticFactor = 1 - (24 * deltaCr) / (hoursBetween * Math.max(1.0, maxCrRisePerDay));
  const kegfr = Math.max(0, Math.round(steadyRate * kineticFactor * 10) / 10);

  return {
    score: `${kegfr} mL/min`,
    riskLevel: kegfr < 15 ? 'IRA Severa / Anuria Funcional (< 15 mL/min)' : kegfr < 30 ? 'IRA Marcada' : 'IRA Moderada a Leve',
    interpretation: `TFG Cinética en tiempo real: ${kegfr} mL/min (TFG aparente estacionaria: ${Math.round(steadyRate * 10) / 10} mL/min). Refleja el cese agudo de la filtración glomerular antes de que la creatinina plasmática alcance la meseta.`,
    recommendations: [
      deltaCr > 0
        ? 'La creatinina sérica aún va en ascenso; la función renal real instantánea es sustancialmente MENOR que las fórmulas estáticas habituales.'
        : 'La creatinina está en descenso; la función renal en recuperación supera el aclaramiento estático.'
    ]
  };
}

// ----------------------------------------------------
// Tool 432: Criterios KDIGO para Injuria Renal Aguda (IRA)
// Ref: Kidney Int Suppl 2012;2(1):1-138.
// ----------------------------------------------------
export interface KdigoAkiParams {
  baselineCr: number;
  currentCr: number;
  crIncrease48h: number; // Incremento absoluto en 48 horas (mg/dL)
  urineOutputMlKgH: number; // Ritmo diurético en mL/kg/h
  oliguriaHours: number; // Horas con diuresis < 0.5 mL/kg/h
  receivedRrt: boolean;
}

export function evaluateKdigoAki(params: KdigoAkiParams): ScoreInterpretation {
  const { baselineCr, currentCr, crIncrease48h, urineOutputMlKgH, oliguriaHours, receivedRrt } = params;

  let crStage = 0;
  if (receivedRrt || currentCr >= 4.0 || (baselineCr > 0 && currentCr / baselineCr >= 3.0)) {
    crStage = 3;
  } else if (baselineCr > 0 && currentCr / baselineCr >= 2.0) {
    crStage = 2;
  } else if (crIncrease48h >= 0.3 || (baselineCr > 0 && currentCr / baselineCr >= 1.5)) {
    crStage = 1;
  }

  let uoStage = 0;
  if (urineOutputMlKgH < 0.3 && oliguriaHours >= 24) uoStage = 3;
  else if (urineOutputMlKgH === 0 && oliguriaHours >= 12) uoStage = 3;
  else if (urineOutputMlKgH < 0.5 && oliguriaHours >= 12) uoStage = 2;
  else if (urineOutputMlKgH < 0.5 && oliguriaHours >= 6) uoStage = 1;

  const finalStage = Math.max(crStage, uoStage);

  let riskLevel = 'Sin Criterios de IRA KDIGO';
  let interp = 'No cumple criterios de daño renal agudo KDIGO.';
  if (finalStage === 3) {
    riskLevel = 'Estadio 3 KDIGO (Falla Renal Aguda Severa)';
    interp = 'IRA Estadio 3 por creatinina ≥ 3x basal / ≥ 4.0 mg/dL, diuresis < 0.3 mL/kg/h x 24h o necesidad de TSR.';
  } else if (finalStage === 2) {
    riskLevel = 'Estadio 2 KDIGO (Lesión Renal Aguda Moderada)';
    interp = 'IRA Estadio 2 por creatinina 2.0 - 2.9x basal o diuresis < 0.5 mL/kg/h durante ≥ 12 horas.';
  } else if (finalStage === 1) {
    riskLevel = 'Estadio 1 KDIGO (Injuria Renal Aguda Leve)';
    interp = 'IRA Estadio 1 por ascenso de creatinina ≥ 0.3 mg/dL en 48h o 1.5 - 1.9x basal, o diuresis < 0.5 mL/kg/h x 6-12h.';
  }

  return {
    score: `Estadio ${finalStage}`,
    riskLevel,
    interpretation: interp,
    recommendations: [
      finalStage >= 1
        ? 'Suspender nefrotóxicos (AINEs, IECA/ARA-II si hay inestabilidad hemodinámica), optimizar volemia y monitorizar balance hídrico horario.'
        : 'Mantener vigilancia clínica.',
      finalStage === 3 ? 'Consultar inmediatamente a Nefrología para valorar indicación de terapia de reemplazo renal (TSR).' : ''
    ].filter(Boolean)
  };
}

// ----------------------------------------------------
// Tool 433: Criterios RIFLE para Lesión Renal Aguda
// Ref: Bellomo R, et al. Crit Care 2004;8(4):R204-R212.
// ----------------------------------------------------
export interface RifleParams {
  crFoldIncrease: number; // Veces sobre el valor basal (ej. 1.5, 2.0, 3.0)
  gfrDecreasePercent: number; // % caída de TFG (ej. 25%, 50%, 75%)
  urineOutputHoursUnder05: number; // Horas con diuresis < 0.5 mL/kg/h
}

export function evaluateRifleCriteria(params: RifleParams): ScoreInterpretation {
  const { crFoldIncrease, gfrDecreasePercent, urineOutputHoursUnder05 } = params;

  let category = 'Normal / Sin Criterio RIFLE';
  let severity = 'Bajo';

  if (crFoldIncrease >= 3.0 || gfrDecreasePercent >= 75 || urineOutputHoursUnder05 >= 24) {
    category = 'F (Failure / Fracaso)';
    severity = 'Fracaso Renal Agudo Severo';
  } else if (crFoldIncrease >= 2.0 || gfrDecreasePercent >= 50 || urineOutputHoursUnder05 >= 12) {
    category = 'I (Injury / Injuria)';
    severity = 'Lesión Renal Aguda Moderada';
  } else if (crFoldIncrease >= 1.5 || gfrDecreasePercent >= 25 || urineOutputHoursUnder05 >= 6) {
    category = 'R (Risk / Riesgo)';
    severity = 'Riesgo de Disfunción Renal Aguda';
  }

  return {
    score: category,
    riskLevel: severity,
    interpretation: `Clasificación RIFLE: ${category}. Severidad clínica: ${severity}.`,
    recommendations: [
      'Garantizar presión de perfusión renal media ≥ 65 mmHg y retirar tóxicos tubulares.'
    ]
  };
}

// ----------------------------------------------------
// Tool 434: Criterios AKIN (Acute Kidney Injury Network)
// Ref: Mehta RL, et al. Crit Care 2007;11(2):R31.
// ----------------------------------------------------
export interface AkinParams {
  crAbsoluteIncrease48h: number; // mg/dL en ventana de 48 horas
  crFoldIncrease: number; // aumento relativo (1.5, 2.0, 3.0)
  urineOutputHoursUnder05: number;
}

export function evaluateAkinCriteria(params: AkinParams): ScoreInterpretation {
  const { crAbsoluteIncrease48h, crFoldIncrease, urineOutputHoursUnder05 } = params;

  let stage = 0;
  if (crFoldIncrease >= 3.0 || urineOutputHoursUnder05 >= 24) stage = 3;
  else if (crFoldIncrease >= 2.0 || urineOutputHoursUnder05 >= 12) stage = 2;
  else if (crAbsoluteIncrease48h >= 0.3 || crFoldIncrease >= 1.5 || urineOutputHoursUnder05 >= 6) stage = 1;

  return {
    score: `Estadio ${stage}`,
    riskLevel: stage > 0 ? `AKIN Estadio ${stage}` : 'Sin criterios AKIN',
    interpretation: stage > 0
      ? `Lesión Renal Aguda según criterios de la red AKIN: Estadio ${stage} dentro de la ventana crítica de 48 horas.`
      : 'No cumple criterios diagnósticos de la red AKIN en las últimas 48 horas.',
    recommendations: [
      stage > 0 ? 'Monitorización estrecha de diuresis horaria y electrolitos séricos.' : 'Vigilancia estándar.'
    ]
  };
}

// ----------------------------------------------------
// Tool 435: Ecuación KFRE de Riesgo de Falla Renal (4 Variables)
// Ref: Tangri N, et al. JAMA 2016;315(2):164-174.
// ----------------------------------------------------
export interface Kfre4Params {
  age: number;
  sex: 'male' | 'female';
  egfr: number; // mL/min/1.73m2
  acrMgG: number; // Cociente albúmina/creatinina urinaria mg/g
  isNorthAmerica?: boolean;
}

export function calculateKfre4(params: Kfre4Params): ScoreInterpretation {
  const { age, sex, egfr, acrMgG, isNorthAmerica = false } = params;
  if (age <= 0 || egfr <= 0 || acrMgG <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Edad, TFG y cociente albúmina/creatinina deben ser mayores a cero.',
      recommendations: []
    };
  }

  // Tangri 4-variable equation
  const male = sex === 'male' ? 1 : 0;
  const lp =
    -0.2201 * (age / 10 - 7.03) +
    0.2467 * (male - 0.5642) -
    0.5567 * (egfr / 5 - 7.222) +
    0.4510 * (Math.log(acrMgG) - 5.137);

  // Baseline survival
  const s0_2y = isNorthAmerica ? 0.9750 : 0.9832;
  const s0_5y = isNorthAmerica ? 0.9240 : 0.9365;

  const risk2y = Math.round((1 - Math.pow(s0_2y, Math.exp(lp))) * 1000) / 10;
  const risk5y = Math.round((1 - Math.pow(s0_5y, Math.exp(lp))) * 1000) / 10;

  const bounded2y = Math.max(0.1, Math.min(99.9, risk2y));
  const bounded5y = Math.max(0.1, Math.min(99.9, risk5y));

  let riskTier = 'Bajo Riesgo (< 5% a 5 años)';
  if (bounded5y >= 20) riskTier = 'Muy Alto Riesgo (≥ 20% a 5 años) - Criterio de derivación a Nefrología';
  else if (bounded5y >= 10) riskTier = 'Alto Riesgo (10 - 19% a 5 años)';
  else if (bounded5y >= 5) riskTier = 'Riesgo Intermedio (5 - 9% a 5 años)';

  return {
    score: `2 años: ${bounded2y}% | 5 años: ${bounded5y}%`,
    riskLevel: riskTier,
    interpretation: `Riesgo KFRE de progresión a necesidad de diálisis o trasplante renal: ${bounded2y}% a 2 años y ${bounded5y}% a 5 años.`,
    recommendations: [
      bounded5y >= 20
        ? 'Derivación preferente o inmediata a Nefrología para planificación de acceso vascular o trasplante anticipado.'
        : bounded5y >= 5
        ? 'Optimización de terapia nefroprotectora: iSGLT2, finerenona, IECA/ARA-II y estricto control de PA (<120 mmHg sistólica).'
        : 'Seguimiento en atención primaria con reevaluación anual de eGFR y albuminuria.'
    ],
    details: { risk2y: bounded2y, risk5y: bounded5y }
  };
}

// ----------------------------------------------------
// Tool 436: Ecuación KFRE de Riesgo de Falla Renal (8 Variables)
// Ref: Tangri N, et al. JAMA 2011;305(15):1553-1559.
// ----------------------------------------------------
export interface Kfre8Params {
  age: number;
  sex: 'male' | 'female';
  egfr: number;
  acrMgG: number;
  calciumMgDl: number; // Calcio sérico
  phosphateMgDl: number; // Fósforo sérico
  bicarbonateMeqL: number; // Bicarbonato sérico
  albuminGDl: number; // Albúmina sérica
}

export function calculateKfre8(params: Kfre8Params): ScoreInterpretation {
  const { age, sex, egfr, acrMgG, calciumMgDl, phosphateMgDl, bicarbonateMeqL, albuminGDl } = params;
  if (age <= 0 || egfr <= 0 || acrMgG <= 0 || calciumMgDl <= 0 || phosphateMgDl <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores bioquímicos completos para el modelo de 8 variables.',
      recommendations: []
    };
  }

  const male = sex === 'male' ? 1 : 0;
  // Tangri 8-variable linear predictor
  const lp =
    -0.2201 * (age / 10 - 7.03) +
    0.2467 * (male - 0.5642) -
    0.5567 * (egfr / 5 - 7.222) +
    0.4510 * (Math.log(acrMgG) - 5.137) +
    0.128 * (calciumMgDl - 9.5) +
    0.154 * (phosphateMgDl - 3.7) -
    0.042 * (bicarbonateMeqL - 25) -
    0.181 * (albuminGDl - 4.0);

  const risk5y = Math.max(0.1, Math.min(99.9, Math.round((1 - Math.pow(0.9365, Math.exp(lp))) * 1000) / 10));

  return {
    score: `${risk5y}% a 5 años`,
    riskLevel: risk5y >= 20 ? 'Alto Riesgo de Falla Renal' : 'Riesgo Moderado / Bajo',
    interpretation: `Riesgo KFRE de 8 variables: ${risk5y}% a 5 años. Incorpora parámetros del metabolismo mineral (Ca, P), estado nutricional (Albúmina) y equilibrio ácido-base (HCO₃).`,
    recommendations: [
      risk5y >= 20
        ? 'Planificación multidisciplinar nefrológica urgente.'
        : 'Optimizar metas de bicarbonato (≥22 mEq/L) y control del fósforo sérico.'
    ]
  };
}

// ----------------------------------------------------
// Tool 437: Fracción Excretada de Ácido Úrico (FEUA)
// Ref: Maesaka JK, et al. Kidney Int 1998;53(4):948-953.
// ----------------------------------------------------
export interface FeuaParams {
  urineUricAcid: number; // mg/dL
  serumCreatinine: number; // mg/dL
  serumUricAcid: number; // mg/dL
  urineCreatinine: number; // mg/dL
}

export function calculateFeua(params: FeuaParams): ScoreInterpretation {
  const { urineUricAcid, serumCreatinine, serumUricAcid, urineCreatinine } = params;
  if (urineUricAcid <= 0 || serumCreatinine <= 0 || serumUricAcid <= 0 || urineCreatinine <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Todos los valores de ácido úrico y creatinina deben ser mayores a cero.',
      recommendations: []
    };
  }

  // FEUA (%) = ((U_UA * S_Cr) / (S_UA * U_Cr)) * 100
  const feua = Math.round(((urineUricAcid * serumCreatinine) / (serumUricAcid * urineCreatinine)) * 1000) / 10;

  let riskLevel = 'Normal (6% - 12%)';
  if (feua > 11) riskLevel = 'Elevada (> 11%) - Sugestivo de SIADH o Síndrome Pierde Sal Cerebral';
  else if (feua < 6) riskLevel = 'Disminuida (< 6%) - Retención de urato / Hipovolemia';

  return {
    score: `${feua}%`,
    riskLevel,
    interpretation: `Fracción Excretada de Ácido Úrico: ${feua}%. Rango normal: 6% a 12%. En el contexto de hiponatremia, FEUA > 11% con hipouricemia es característica clave de SIADH y pérdida cerebral de sal.`,
    recommendations: [
      feua > 11
        ? 'Si coexiste hiponatremia, confirma excreción desproporcionada de urato; diferenciar SIADH vs CSW.'
        : 'Eliminación tubular de ácido úrico normal o reducida.'
    ]
  };
}

// ----------------------------------------------------
// Tool 438: Fracción Excretada de Magnesio (FEMg)
// Ref: Elisaf M, et al. Nephron 1997;76(2):146-153.
// ----------------------------------------------------
export interface FemgParams {
  urineMgMgDl: number;
  serumMgMgDl: number;
  serumCrMgDl: number;
  urineCrMgDl: number;
}

export function calculateFemg(params: FemgParams): ScoreInterpretation {
  const { urineMgMgDl, serumMgMgDl, serumCrMgDl, urineCrMgDl } = params;
  if (urineMgMgDl <= 0 || serumMgMgDl <= 0 || serumCrMgDl <= 0 || urineCrMgDl <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Ingrese valores válidos de magnesio y creatinina plasmáticos y urinarios.',
      recommendations: []
    };
  }

  // FEMg (%) = (U_Mg * S_Cr) / (0.7 * S_Mg * U_Cr) * 100
  // (0.7 represents the non-protein bound ultrafiltrable Mg fraction in serum)
  const femg = Math.round(((urineMgMgDl * serumCrMgDl) / (0.7 * serumMgMgDl * urineCrMgDl)) * 1000) / 10;

  let riskLevel = 'Normal (2% - 4%)';
  if (femg > 4.0) riskLevel = 'Pérdida Renal de Magnesio (> 4%)';
  else if (femg < 2.0) riskLevel = 'Pérdida Extrarrenal / Conservación Renal Apropriada (< 2%)';

  return {
    score: `${femg}%`,
    riskLevel,
    interpretation: `Fracción Excretada de Magnesio: ${femg}%. En presencia de hipomagnesemia sérica, un valor > 4% indica pérdida tubular renal inapropiada.`,
    recommendations: [
      femg > 4.0
        ? 'Causas: diuréticos de asa/tiazidas, aminoglucósidos, cisplatino, anfotericina B, síndrome de Gitelman o Bartter.'
        : 'Causas: pérdidas gastrointestinales (diarrea, malabsorción) o ingesta deficiente.'
    ]
  };
}

// ----------------------------------------------------
// Tool 439: Fracción Excretada de Fósforo (FEPO4 / TRP)
// Ref: Walton RJ, Bijvoet OL. Lancet 1975;2(7929):309-310.
// ----------------------------------------------------
export interface Fepo4Params {
  urinePhosphateMgDl: number;
  serumPhosphateMgDl: number;
  serumCreatinineMgDl: number;
  urineCreatinineMgDl: number;
}

export function calculateFepo4(params: Fepo4Params): ScoreInterpretation {
  const { urinePhosphateMgDl, serumPhosphateMgDl, serumCreatinineMgDl, urineCreatinineMgDl } = params;
  if (urinePhosphateMgDl <= 0 || serumPhosphateMgDl <= 0 || serumCreatinineMgDl <= 0 || urineCreatinineMgDl <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Todos los parámetros analíticos deben ser mayores a cero.',
      recommendations: []
    };
  }

  // FEPO4 (%) = ((U_P * S_Cr) / (S_P * U_Cr)) * 100
  const fepo4 = Math.round(((urinePhosphateMgDl * serumCreatinineMgDl) / (serumPhosphateMgDl * urineCreatinineMgDl)) * 1000) / 10;
  const trp = Math.round((100 - fepo4) * 10) / 10; // Reabsorción tubular de fosfato

  let riskLevel = 'Normal (5% - 20%)';
  if (fepo4 > 20) riskLevel = 'Pérdida Renal Inapropiada de Fosfato / Fosfaturia (> 20%)';
  else if (fepo4 < 5) riskLevel = 'Conservación Renal Aumentada (< 5%)';

  return {
    score: `FEPO₄: ${fepo4}% | TRP: ${trp}%`,
    riskLevel,
    interpretation: `Fracción Excretada de Fósforo: ${fepo4}% (Reabsorción tubular TRP: ${trp}%). En hipofosfatemia, FEPO₄ > 20% confirma fuga renal de fosfato.`,
    recommendations: [
      fepo4 > 20
        ? 'Descartar hiperparatiroidismo primario/secundario, osteomalacia oncogénica (FGF-23 elevado), o síndrome de Fanconi.'
        : 'Pérdidas digestivas o redistribución intracelular (ej. síndrome de realimentación, cetoacidosis).'
    ],
    details: { fepo4, trp }
  };
}

// ----------------------------------------------------
// Tool 440: Fracción Excretada de Potasio (FEK)
// Ref: West ML, et al. Q J Med 1986;61(236):1177-1188.
// ----------------------------------------------------
export interface FekParams {
  urineKMeqL: number;
  serumKMeqL: number;
  serumCreatinineMgDl: number;
  urineCreatinineMgDl: number;
}

export function calculateFek(params: FekParams): ScoreInterpretation {
  const { urineKMeqL, serumKMeqL, serumCreatinineMgDl, urineCreatinineMgDl } = params;
  if (urineKMeqL <= 0 || serumKMeqL <= 0 || serumCreatinineMgDl <= 0 || urineCreatinineMgDl <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores válidos para potasio y creatinina.',
      recommendations: []
    };
  }

  // FEK (%) = ((U_K * S_Cr) / (S_K * U_Cr)) * 100
  const fek = Math.round(((urineKMeqL * serumCreatinineMgDl) / (serumKMeqL * urineCreatinineMgDl)) * 1000) / 10;

  let riskLevel = 'Normal (10% - 20%)';
  if (fek > 20) riskLevel = 'Excreción Renal Excesiva de K (> 20%)';
  else if (fek < 10) riskLevel = 'Conservación Renal de K (< 10%)';

  return {
    score: `${fek}%`,
    riskLevel,
    interpretation: `Fracción Excretada de Potasio: ${fek}%. En hipopotasemia, FEK > 10% refleja pérdida renal de potasio. En hiperpotasemia, FEK < 10% refleja hipoexcreción tubular.`,
    recommendations: [
      fek > 15
        ? 'Evaluar actividad de aldosterona, uso de diuréticos tiazídicos/asa o defectos tubulares distales.'
        : 'Respuesta renal conservadora adecuada ante déficit extrarrenal.'
    ]
  };
}

// ----------------------------------------------------
// Tool 441: Gradiente Transtubular de Potasio (GTTK / TTKG)
// Ref: West ML, et al. Q J Med 1986;61:1177-1188.
// ----------------------------------------------------
export interface TtkgParams {
  urineKMeqL: number;
  serumKMeqL: number;
  urineOsmMolecules: number; // Osmolaridad urinaria mOsm/kg
  serumOsmMolecules: number; // Osmolaridad plasmática mOsm/kg
}

export function calculateTtkg(params: TtkgParams): ScoreInterpretation {
  const { urineKMeqL, serumKMeqL, urineOsmMolecules, serumOsmMolecules } = params;
  if (urineKMeqL <= 0 || serumKMeqL <= 0 || urineOsmMolecules <= 0 || serumOsmMolecules <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos incompletos',
      interpretation: 'Todos los parámetros osmolares y electrolíticos deben ser mayores a cero.',
      recommendations: []
    };
  }

  if (urineOsmMolecules < serumOsmMolecules) {
    return {
      score: 'Inválido',
      riskLevel: 'Premisa no cumplida',
      interpretation: 'El TTKG solo es fisiológicamente válido cuando la orina no es hipoosmolar respecto al plasma (Osm U ≥ Osm P y Na U ≥ 25).',
      recommendations: ['No utilizar TTKG si la osmolaridad urinaria es menor a la plasmática.']
    };
  }

  // TTKG = (U_K / S_K) / (U_Osm / S_Osm)
  const ttkg = Math.round(((urineKMeqL / serumKMeqL) / (urineOsmMolecules / serumOsmMolecules)) * 10) / 10;

  return {
    score: ttkg,
    riskLevel: ttkg > 7 ? 'Efecto Aldosterona Presente (TTKG > 7)' : 'Bajo Efecto Mineralocorticoide (TTKG < 3)',
    interpretation: `Gradiente Transtubular de Potasio: ${ttkg}. En hiperpotasemia, un TTKG < 7 indica hipoaldosteronismo o resistencia a aldosterona. En hipopotasemia, TTKG > 3 indica kaliuresis patológica.`,
    recommendations: [
      'Correlacionar siempre con la ingesta dietética de sodio y el flujo distal de orina.'
    ]
  };
}

// ----------------------------------------------------
// Tool 442: Producto Calcio-Fósforo (Ca x P)
// Ref: KDOQI Clinical Practice Guidelines for Bone Metabolism in CKD.
// ----------------------------------------------------
export interface CaPProductParams {
  serumCalciumMgDl: number;
  serumPhosphateMgDl: number;
}

export function calculateCaPProduct(params: CaPProductParams): ScoreInterpretation {
  const { serumCalciumMgDl, serumPhosphateMgDl } = params;
  if (serumCalciumMgDl <= 0 || serumPhosphateMgDl <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Calcio y fósforo deben ser mayores a cero.',
      recommendations: []
    };
  }

  const product = Math.round(serumCalciumMgDl * serumPhosphateMgDl * 10) / 10;
  const isHighRisk = product > 55;

  return {
    score: `${product} mg²/dL²`,
    riskLevel: isHighRisk ? 'Elevado (> 55 mg²/dL²) - Alto Riesgo de Calcificación Metastásica' : 'Objetivo Adecuado (≤ 55 mg²/dL²)',
    interpretation: `Producto Calcio-Fósforo: ${product} mg²/dL². Meta según KDOQI/KDIGO en enfermedad renal crónica: < 55 mg²/dL².`,
    recommendations: [
      isHighRisk
        ? 'Riesgo inminente de precipitación de fosfato cálcico en vasos arteriales, corazón y tejidos blandos (calcifilaxis). Ajustar quelantes de fósforo y análogos de vitamina D.'
        : 'Perfil mineral dentro del rango de seguridad vascular.'
    ]
  };
}

// ----------------------------------------------------
// Tool 443: Fórmula de Adrogué-Madias para Corrección de Disnatremias
// Ref: Adrogué HJ, Madias NE. N Engl J Med 2000;342(20):1493-1499.
// ----------------------------------------------------
export interface AdrogueMadiasParams {
  serumNaMeqL: number;
  infusateNaMeqL: number; // ej. 513 para salino 3%, 154 para salino 0.9%, 0 para SG 5%
  infusateKMeqL: number;
  weightKg: number;
  sex: 'male' | 'female';
  isElderly?: boolean;
}

export function calculateAdrogueMadias(params: AdrogueMadiasParams): ScoreInterpretation {
  const { serumNaMeqL, infusateNaMeqL, infusateKMeqL, weightKg, sex, isElderly } = params;
  if (serumNaMeqL <= 0 || weightKg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Sodio sérico y peso corporal deben ser mayores a cero.',
      recommendations: []
    };
  }

  // TBW fraction
  let tbwFraction = 0.6;
  if (sex === 'male') {
    tbwFraction = isElderly ? 0.5 : 0.6;
  } else {
    tbwFraction = isElderly ? 0.45 : 0.5;
  }
  const tbw = weightKg * tbwFraction;

  // Delta Na per Liter = (Infusate Na + Infusate K - Serum Na) / (TBW + 1)
  const deltaNaPerLiter = ((infusateNaMeqL + infusateKMeqL) - serumNaMeqL) / (tbw + 1);
  const roundedDelta = Math.round(deltaNaPerLiter * 100) / 100;

  return {
    score: `${roundedDelta > 0 ? '+' : ''}${roundedDelta} mEq/L por litro`,
    riskLevel: Math.abs(roundedDelta) > 5 ? 'Efecto Osmótico Intenso' : 'Efecto Osmótico Moderado',
    interpretation: `Por cada 1000 mL de la solución seleccionada infundida, se prevé una variación de ${roundedDelta > 0 ? '+' : ''}${roundedDelta} mEq/L en el sodio sérico (ACT estimada: ${Math.round(tbw * 10) / 10} L).`,
    recommendations: [
      'LÍMITE MÁXIMO DE SEGURIDAD: No elevar el sodio sérico más de 8 a 10 mEq/L en las primeras 24 horas (máx 6-8 mEq/L si hay alto riesgo de desmielinización osmótica).',
      'Monitorizar electrólitos cada 2 a 4 horas hasta estabilización.'
    ],
    details: { deltaNaPerLiter: roundedDelta, tbw: Math.round(tbw * 10) / 10 }
  };
}

// ----------------------------------------------------
// Tool 444: Ecuación de Edelman de Concentración de Sodio Sérico
// Ref: Edelman IS, et al. J Clin Invest 1958;37(9):1236-1256.
// ----------------------------------------------------
export interface EdelmanParams {
  exchangeableNaMeq: number; // Sodio intercambiable corporal
  exchangeableKMeq: number; // Potasio intercambiable corporal
  totalBodyWaterLiters: number; // Agua corporal total
}

export function calculateEdelmanSodium(params: EdelmanParams): ScoreInterpretation {
  const { exchangeableNaMeq, exchangeableKMeq, totalBodyWaterLiters } = params;
  if (totalBodyWaterLiters <= 0 || exchangeableNaMeq <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'El agua corporal total y los cationes intercambiables deben ser positivos.',
      recommendations: []
    };
  }

  // [Na+] = 1.11 * (Na_e + K_e) / TBW - 25.6
  const predictedNa = Math.round((1.11 * (exchangeableNaMeq + exchangeableKMeq) / totalBodyWaterLiters - 25.6) * 10) / 10;

  return {
    score: `${predictedNa} mEq/L`,
    riskLevel: predictedNa < 135 ? 'Hiponatremia Prevista' : predictedNa > 145 ? 'Hipernatremia Prevista' : 'Eunatremia Fisiológica',
    interpretation: `Concentración plasmática de sodio calculada por relación osmolar de Edelman: ${predictedNa} mEq/L. Demuestra que la natremia es un índice de osmolaridad relativa dependiente tanto del sodio como del potasio intracelular y el agua corporal.`,
    recommendations: [
      'Recordar que reponer potasio a un paciente hiponatrémico eleva de forma concomitante la concentración plasmática de sodio.'
    ]
  };
}

// ----------------------------------------------------
// Tool 445: Déficit Total de Sodio en Hiponatremia Sintomática
// Ref: Spasovski G, et al. Eur J Endocrinol 2014;170(3):G1-G47.
// ----------------------------------------------------
export interface SodiumDeficitParams {
  currentNaMeqL: number;
  targetNaMeqL: number;
  weightKg: number;
  sex: 'male' | 'female';
  isElderly?: boolean;
}

export function calculateTotalSodiumDeficit(params: SodiumDeficitParams): ScoreInterpretation {
  const { currentNaMeqL, targetNaMeqL, weightKg, sex, isElderly } = params;
  if (currentNaMeqL <= 0 || targetNaMeqL <= currentNaMeqL || weightKg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'El sodio actual debe ser menor al sodio meta y el peso mayor a cero.',
      recommendations: []
    };
  }

  let tbwFraction = sex === 'male' ? (isElderly ? 0.5 : 0.6) : (isElderly ? 0.45 : 0.5);
  const tbw = weightKg * tbwFraction;
  const deficitMeq = Math.round(tbw * (targetNaMeqL - currentNaMeqL));

  return {
    score: `${deficitMeq} mEq`,
    riskLevel: 'Déficit Calculado de Sodio',
    interpretation: `Déficit total de sodio: ${deficitMeq} mEq para elevar la natremia de ${currentNaMeqL} a ${targetNaMeqL} mEq/L en paciente de ${weightKg} kg (ACT: ${Math.round(tbw * 10) / 10} L).`,
    recommendations: [
      'El objetivo agudo inicial en hiponatremia sintomática grave es un incremento rápido de 4 a 6 mEq/L para aliviar edema cerebral y herniación.',
      'No sobrepasar 8-10 mEq/L de corrección en las primeras 24 horas para prevenir el síndrome de desmielinización osmótica (mielinolisis pontina).'
    ],
    details: { deficitMeq, tbw: Math.round(tbw * 10) / 10 }
  };
}

// ----------------------------------------------------
// Tool 446: Ritmo de Infusión de Solución Salina Hipertónica al 3% en Urgencia
// Ref: Verbalis JG, et al. Am J Med 2013; Spasovski G, et al. Eur J Endocrinol 2014.
// ----------------------------------------------------
export interface HypertonicSalineParams {
  weightKg: number;
  desiredHourlyRiseMeqL: number; // típicamente 0.5 a 1.0 mEq/L/h
  currentNaMeqL: number;
}

export function calculateHypertonicSalineRate(params: HypertonicSalineParams): ScoreInterpretation {
  const { weightKg, desiredHourlyRiseMeqL, currentNaMeqL } = params;
  if (weightKg <= 0 || desiredHourlyRiseMeqL <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Peso y ritmo horario deseado deben ser positivos.',
      recommendations: []
    };
  }

  // Weight-based continuous infusion: ~ 0.5 - 2 mL/kg/h
  // Standard emergency protocol for severe symptoms (convulsions, coma):
  // 100 - 150 mL IV bolus over 10-20 min, repeatable up to 3 times
  const bolusMl = 150;
  const maintenanceRateMlH = Math.round(weightKg * desiredHourlyRiseMeqL * 1.5);

  return {
    score: `Bolo: ${bolusMl} mL IV | Infusión: ${maintenanceRateMlH} mL/h`,
    riskLevel: 'Protocolo de Emergencia para Hiponatremia Severa con Síntomas Graves',
    interpretation: `Para síntomas neurológicos graves: Administrar bolo IV de 100-150 mL de NaCl al 3% en 10-20 min (repetible hasta 3 veces si no hay mejoría clínica). Alternativa de infusión continua: ${maintenanceRateMlH} mL/h para objetivo de +${desiredHourlyRiseMeqL} mEq/L/hora.`,
    recommendations: [
      'Detener la infusión salina hipertónica cuando los síntomas neurológicos graves remitan o cuando el sodio sérico haya aumentado 5 mEq/L.',
      'Solución salina al 3% aporta 513 mEq/L de Na (0.513 mEq/mL).'
    ]
  };
}

// ----------------------------------------------------
// Tool 447: Déficit de Potasio Corporal Estimado
// Ref: Sterns RH, et al. Ann Intern Med 2010;152(10):678-683.
// ----------------------------------------------------
export interface TotalKDeficitParams {
  currentKMeqL: number;
  weightKg: number;
}

export function calculateTotalBodyKDeficit(params: TotalKDeficitParams): ScoreInterpretation {
  const { currentKMeqL, weightKg } = params;
  if (currentKMeqL <= 0 || weightKg <= 0) {
    return {
      score: 0,
      riskLevel: 'Datos inválidos',
      interpretation: 'Ingrese valores positivos de potasio y peso corporal.',
      recommendations: []
    };
  }

  if (currentKMeqL >= 4.0) {
    return {
      score: '0 mEq',
      riskLevel: 'Eupotasemia (Sin Déficit)',
      interpretation: `Potasio sérico ${currentKMeqL} mEq/L en rango de referencia normal (3.5 - 5.0 mEq/L). No hay déficit corporal estimado.`,
      recommendations: ['Mantener dieta habitual equilibrada.']
    };
  }

  // Deficit estimation:
  // From 4.0 down to 3.0: ~150-200 mEq deficit per 0.5 mEq/L drop
  // Below 3.0: each 1 mEq/L drop represents 200-400 mEq deficit
  let estimatedDeficitMin = 0;
  let estimatedDeficitMax = 0;

  if (currentKMeqL >= 3.0) {
    const delta = 4.0 - currentKMeqL;
    estimatedDeficitMin = Math.round((delta / 0.5) * 100);
    estimatedDeficitMax = Math.round((delta / 0.5) * 200);
  } else {
    const deltaBelow3 = 3.0 - currentKMeqL;
    estimatedDeficitMin = Math.round(200 + deltaBelow3 * 200);
    estimatedDeficitMax = Math.round(400 + deltaBelow3 * 400);
  }

  return {
    score: `${estimatedDeficitMin} - ${estimatedDeficitMax} mEq`,
    riskLevel: currentKMeqL < 2.5 ? 'Hipopotasemia Severa con Riesgo Vital' : currentKMeqL < 3.0 ? 'Hipopotasemia Moderada' : 'Hipopotasemia Leve',
    interpretation: `Déficit corporal total estimado de potasio: entre ${estimatedDeficitMin} y ${estimatedDeficitMax} mEq para restaurar las reservas celulares a niveles fisiológicos normales en paciente de ${weightKg} kg.`,
    recommendations: [
      currentKMeqL < 3.0
        ? 'Reposición intravenosa con cloruro potásico bajo monitorización electrocardiográfica estricta.'
        : 'Priorizar reposición por vía oral (cloruro potásico comprimidos/solución) si el tracto digestivo es funcionante.',
      'Corregir simultáneamente la hipomagnesemia asociada.'
    ]
  };
}
