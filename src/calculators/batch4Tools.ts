/**
 * Batch 4 Calculation Engines: Advanced Nephrology, Acid-Base, Mineral Metabolism & Pulmonary Risk (tools 448-472)
 * Evidence-based clinical formulas and guidelines (KDIGO, ATS/IDSA, GOLD, ERS).
 */

export interface ScoreInterpretation {
  score: number | string;
  riskLevel: string;
  clinicalMeaning: string;
  recommendation: string;
  reference: string;
  details?: Record<string, string | number>;
}

// 448: Renal Failure Index (RFI)
export function calculateRenalFailureIndex(params: {
  uNa: number; // mEq/L
  sCr: number; // mg/dL
  uCr: number; // mg/dL
}): ScoreInterpretation {
  const { uNa, sCr, uCr } = params;
  if (!uCr || uCr <= 0 || !sCr || sCr <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Indeterminado',
      clinicalMeaning: 'Valores de creatinina sérica o urinaria inválidos.',
      recommendation: 'Ingrese valores positivos para creatinina sérica y urinaria.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  }
  const rfi = (uNa * sCr) / uCr;
  const scoreRound = Math.round(rfi * 100) / 100;

  if (rfi < 1.0) {
    return {
      score: scoreRound,
      riskLevel: 'Patrón Prerrenal (Bajo RFI)',
      clinicalMeaning: `RFI de ${scoreRound} (< 1.0) sugiere fuertemente azoemia prerrenal con capacidad tubular preservada de reabsorción de sodio.`,
      recommendation: 'Evaluar respuesta a reposición de volemia y optimización hemodinámica. Monitorizar diuresis y función renal.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  } else {
    return {
      score: scoreRound,
      riskLevel: 'Patrón Tubular Intrínseco (Necrosis Tubular Aguda)',
      clinicalMeaning: `RFI de ${scoreRound} (≥ 1.0) es característico de lesión renal intrínseca / NTA con pérdida de la capacidad tubular de conservar sodio.`,
      recommendation: 'Suspender agentes nefrotóxicos, ajustar fármacos por TFG, evitar sobrecarga hídrica y vigilar indicaciones de terapia de reemplazo renal.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  }
}

// 449: Urine Osmolal Gap (Brecha Osmolal Urinaria)
export function calculateUrineOsmolalGap(params: {
  measuredOsm: number; // mOsm/kg
  uNa: number; // mEq/L
  uK: number; // mEq/L
  uUreaMgDl?: number; // mg/dL
  uUreaMmolL?: number; // mmol/L
  uGlucoseMgDl?: number; // mg/dL
}): ScoreInterpretation {
  const { measuredOsm, uNa, uK, uUreaMgDl, uUreaMmolL, uGlucoseMgDl = 0 } = params;
  let ureaContribution = 0;
  if (uUreaMmolL !== undefined) {
    ureaContribution = uUreaMmolL;
  } else if (uUreaMgDl !== undefined) {
    ureaContribution = uUreaMgDl / 2.8;
  }
  const glucoseContribution = uGlucoseMgDl / 18;

  const calculatedOsm = 2 * (uNa + uK) + ureaContribution + glucoseContribution;
  const osmolalGap = Math.round((measuredOsm - calculatedOsm) * 10) / 10;

  let risk = 'Normal / Acidosis con Excreción Adecuada de Amonio';
  let meaning = `Brecha osmolal urinaria calculada: ${osmolalGap} mOsm/kg.`;
  let rec = 'Acidosis metabólica de causa extrarrenal (p. ej. diarrea, pérdidas digestivas bajas) con respuesta renal acidificante preservada.';

  if (osmolalGap < 40) {
    risk = 'Anormalmente Baja (Sospecha Acidosis Tubular Renal Tipo 1 Distal)';
    meaning = `Brecha osmolal urinaria baja (${osmolalGap} mOsm/kg, < 40-50). Refleja incapacidad del túbulo distal para secretar cationes amonio (NH4+).`;
    rec = 'Descartar acidosis tubular renal distal (tipo 1). Evaluar pH urinario (> 5.5 en acidosis sistémica) y dosaje de potasio sérico.';
  } else if (osmolalGap > 100) {
    meaning += ' Excreción de amonio marcadamente incrementada (> 100 mOsm/kg), respuesta fisiológica íntegra a acidosis metabólica sistémica.';
  }

  return {
    score: osmolalGap,
    riskLevel: risk,
    clinicalMeaning: meaning,
    recommendation: rec,
    reference: 'Halperin ML et al. Clin Invest Med 1988; 11(3):198-204.'
  };
}

// 450: Cociente Creatinina Urinaria / Plasmática (U/P Cr)
export function calculateUpCreatinineRatio(params: {
  uCr: number; // mg/dL
  sCr: number; // mg/dL
}): ScoreInterpretation {
  const { uCr, sCr } = params;
  if (!sCr || sCr <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Creatinina sérica debe ser mayor a 0.',
      recommendation: 'Ingrese valores analíticos válidos.',
      reference: 'Espinel CH, Gregory AW. Clin Nephrol 1980.'
    };
  }
  const ratio = Math.round((uCr / sCr) * 10) / 10;
  if (ratio > 40) {
    return {
      score: ratio,
      riskLevel: 'Azoemia Prerrenal (> 40)',
      clinicalMeaning: `Cociente U/P Creatinina = ${ratio}. Sugiere alta concentración urinaria y reabsorción pasiva tubular conservada.`,
      recommendation: 'Restablecer perfusión renal y corregir déficit de volumen circulante eficaz.',
      reference: 'Espinel CH, Gregory AW. Clin Nephrol 1980; 13(2):73-77.'
    };
  } else if (ratio < 20) {
    return {
      score: ratio,
      riskLevel: 'Necrosis Tubular Aguda (< 20)',
      clinicalMeaning: `Cociente U/P Creatinina = ${ratio}. Sugiere pérdida de la capacidad tubular de concentración y daño de epitelio tubular.`,
      recommendation: 'Tratar causa intrínseca (isquemia, tóxicos). Manejo conservador o TSR según criterios KDIGO.',
      reference: 'Espinel CH, Gregory AW. Clin Nephrol 1980; 13(2):73-77.'
    };
  } else {
    return {
      score: ratio,
      riskLevel: 'Zona Intermedia (20 - 40)',
      clinicalMeaning: `Cociente U/P Creatinina = ${ratio}. Hallazgo indeterminado entre azoemia prerrenal y daño parenquimatoso incipiente.`,
      recommendation: 'Correlacionar con FENa, FEUrea, sedimento urinario y evolución clínica.',
      reference: 'Espinel CH, Gregory AW. Clin Nephrol 1980; 13(2):73-77.'
    };
  }
}

// 451: Cociente Urea Urinaria / Plasmática (U/P Urea)
export function calculateUpUreaRatio(params: {
  uUrea: number; // mg/dL o mmol/L
  sUrea: number; // mg/dL o mmol/L (o BUN)
}): ScoreInterpretation {
  const { uUrea, sUrea } = params;
  if (!sUrea || sUrea <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Urea o BUN sérico debe ser mayor a 0.',
      recommendation: 'Ingrese valores analíticos válidos.',
      reference: 'Miller TR et al. Ann Intern Med 1978.'
    };
  }
  const ratio = Math.round((uUrea / sUrea) * 10) / 10;
  if (ratio > 8) {
    return {
      score: ratio,
      riskLevel: 'Etiología Prerrenal (> 8-10)',
      clinicalMeaning: `Cociente U/P Urea = ${ratio}. Compatible con azoemia prerrenal y ávida reabsorción tubular de agua y solutos.`,
      recommendation: 'Evaluar hipovolemia, falla cardíaca descompensada o hipoperfusión renal.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  } else if (ratio < 3) {
    return {
      score: ratio,
      riskLevel: 'Necrosis Tubular Aguda (< 3)',
      clinicalMeaning: `Cociente U/P Urea = ${ratio}. Indica lesión tubular intrínseca sin gradiente cortico-medular efectivo.`,
      recommendation: 'Monitorizar sobrecarga hídrica, hiperpotasemia y requerimientos dialíticos.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  } else {
    return {
      score: ratio,
      riskLevel: 'Zona Indeterminada (3 - 8)',
      clinicalMeaning: `Cociente U/P Urea = ${ratio}. Superposición clínica o fase de transición entre prerrenal y NTA.`,
      recommendation: 'Evaluar en conjunto con sedimento urinario y FENa/FEUrea.',
      reference: 'Miller TR et al. Ann Intern Med 1978; 89(1):47-50.'
    };
  }
}

// 452: CCCR (Calcium to Creatinine Clearance Ratio / FE Ca)
export function calculateCccr(params: {
  uCa: number; // mg/dL
  sCa: number; // mg/dL
  uCr: number; // mg/dL
  sCr: number; // mg/dL
}): ScoreInterpretation {
  const { uCa, sCa, uCr, sCr } = params;
  if (!sCa || sCa <= 0 || !uCr || uCr <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Valores de calcio y creatinina sérica y urinaria requeridos.',
      recommendation: 'Ingrese parámetros completos y positivos.',
      reference: 'Marx SJ. N Engl J Med 2000; 343(25):1863-1875.'
    };
  }
  const cccr = (uCa * sCr) / (sCa * uCr);
  const scoreRound = Math.round(cccr * 10000) / 10000;

  if (scoreRound < 0.01) {
    return {
      score: scoreRound,
      riskLevel: 'Sugestivo de Hipercalcemia Hipocalciúrica Familiar (FHH)',
      clinicalMeaning: `CCCR = ${scoreRound} (< 0.01). Hipocalciuria desproporcionada para el nivel de calcemia.`,
      recommendation: 'Solicitar estudio genético (gen CASR) y screening de familiares de 1er grado antes de cualquier consideración quirúrgica paratiroidea (cirugía contraindicada e ineficaz en FHH).',
      reference: 'Marx SJ. N Engl J Med 2000; 343(25):1863-1875.'
    };
  } else if (scoreRound > 0.02) {
    return {
      score: scoreRound,
      riskLevel: 'Sugestivo de Hiperparatiroidismo Primario (HPTP)',
      clinicalMeaning: `CCCR = ${scoreRound} (> 0.02). Excreción fraccional de calcio adecuada/elevada típica de adenoma o hiperplasia paratiroidea.`,
      recommendation: 'Evaluar criterios quirúrgicos de paratiroidectomía (criterios de The Endocrine Society / NIH) y localización por imágenes.',
      reference: 'Bilezikian JP et al. J Clin Endocrinol Metab 2014; 99(10):3561-3569.'
    };
  } else {
    return {
      score: scoreRound,
      riskLevel: 'Zona Gris Diagnóstica (0.01 - 0.02)',
      clinicalMeaning: `CCCR = ${scoreRound}. Superposición diagnóstica entre FHH y HPTP (aproximadamente 20% de casos de FHH y HPTP caen en este rango).`,
      recommendation: 'Evaluar 25-hidroxivitamina D (descartar déficit secundario de Vit D que reduce calciuria en HPTP), calciuria en orina de 24h y estudio genético CASR.',
      reference: 'Marx SJ. N Engl J Med 2000; 343(25):1863-1875.'
    };
  }
}

// 453: IPSS (International Prostate Symptom Score)
export function calculateIpss(params: {
  incompleteEmptying: number; // 0-5
  frequency: number; // 0-5
  intermittency: number; // 0-5
  urgency: number; // 0-5
  weakStream: number; // 0-5
  straining: number; // 0-5
  nocturia: number; // 0-5
  qol: number; // 0-6
}): ScoreInterpretation {
  const {
    incompleteEmptying,
    frequency,
    intermittency,
    urgency,
    weakStream,
    straining,
    nocturia,
    qol
  } = params;

  const total = incompleteEmptying + frequency + intermittency + urgency + weakStream + straining + nocturia;

  let risk = 'Sintomatología Leve (0 - 7)';
  let rec = 'Conducta expectante, vigilancia activa y modificaciones del estilo de vida (evitar ingesta hídrica nocturna, reducir cafeína/alcohol).';

  if (total >= 20) {
    risk = 'Sintomatología Severa (20 - 35)';
    rec = 'Iniciar terapia médica combinada (alfabloqueante + inhibidor 5-alfa reductasa) y evaluar indicación urológica quirúrgica o mínimamente invasiva (RTUP, láser, enucleación).';
  } else if (total >= 8) {
    risk = 'Sintomatología Moderada (8 - 19)';
    rec = 'Considerar inicio de monoterapia médica con alfa-1 bloqueantes (tamsulosina, silodosina) y/o inhibidores de 5-alfa reductasa si volumen prostático > 30-40 cc.';
  }

  const qolDescriptions = [
    'Encantado',
    'Muy satisfecho',
    'Mayormente satisfecho',
    'Mixto / Neutral',
    'Mayormente insatisfecho',
    'Desgraciado',
    'Terrible'
  ];

  return {
    score: total,
    riskLevel: risk,
    clinicalMeaning: `Puntaje IPSS = ${total}/35 puntos. Impacto en Calidad de Vida (QoL) = ${qol}/6 (${qolDescriptions[qol] || 'No definido'}).`,
    recommendation: rec,
    reference: 'Barry MJ et al. J Urol 1992; 148(5):1549-1557.'
  };
}

// 454: STONE Score para Cólico Renal
export function calculateStoneScore(params: {
  maleSex: boolean; // +2
  timingHours: 'under6' | 'between6and24' | 'over24'; // under6: 3, 6-24: 1, over24: 0
  nonBlackRace: boolean; // +3
  nauseaVomiting: 'none' | 'nauseaOnly' | 'vomiting'; // none: 0, nausea: 1, vomiting: 2
  erythrocytesUrinalysis: boolean; // +3
}): ScoreInterpretation {
  let score = 0;
  if (params.maleSex) score += 2;
  if (params.timingHours === 'under6') score += 3;
  else if (params.timingHours === 'between6and24') score += 1;
  if (params.nonBlackRace) score += 3;
  if (params.nauseaVomiting === 'vomiting') score += 2;
  else if (params.nauseaVomiting === 'nauseaOnly') score += 1;
  if (params.erythrocytesUrinalysis) score += 3;

  if (score >= 10) {
    return {
      score,
      riskLevel: 'Alta Probabilidad de Litiasis Ureteral (83% - 92%)',
      clinicalMeaning: `Puntaje STONE = ${score}/13. Muy alta probabilidad de nefrolitiasis/urolitiasis sintomática confirmada por TAC.`,
      recommendation: 'Analgesia multimodal con AINEs intravenosos (ketorolaco/dexketoprofeno). Ecografía de urgencia de vías urinarias para valorar hidronefrosis; TAC abdomino-pélvico simple de baja dosis si sospecha de complicación o cálculo > 5 mm.',
      reference: 'Moore CL et al. BMJ 2014; 348:g2191.'
    };
  } else if (score >= 6) {
    return {
      score,
      riskLevel: 'Probabilidad Moderada de Litiasis (43% - 51%)',
      clinicalMeaning: `Puntaje STONE = ${score}/13. Probabilidad intermedia de cálculo ureteral.`,
      recommendation: 'Evaluación diagnóstica por imágenes (ecografía renal y de vías urinarias como primera línea). Monitoreo de signos de alarma o infección urinaria.',
      reference: 'Moore CL et al. BMJ 2014; 348:g2191.'
    };
  } else {
    return {
      score,
      riskLevel: 'Baja Probabilidad de Litiasis (8% - 14%)',
      clinicalMeaning: `Puntaje STONE = ${score}/13. Baja probabilidad de litiasis; considerar fuertemente diagnósticos alternativos.`,
      recommendation: 'Descartar activamente causas alternativas de dolor lumbopélvico agudo (apendicitis, patología anexial/embarazo ectópico, aneurisma aórtico, diverticulitis).',
      reference: 'Moore CL et al. BMJ 2014; 348:g2191.'
    };
  }
}

// 455: Cociente Aldosterona / Renina Plasmática (ARR)
export function calculateArr(params: {
  aldosteroneNgDl: number; // ng/dL
  praNgMlH?: number; // Actividad de Renina Plasmática (ng/mL/h)
  drcPicoGMl?: number; // Concentración Directa de Renina (pg/mL o mIU/L)
}): ScoreInterpretation {
  const { aldosteroneNgDl, praNgMlH, drcPicoGMl } = params;

  if (praNgMlH !== undefined && praNgMlH > 0) {
    const arr = Math.round((aldosteroneNgDl / praNgMlH) * 10) / 10;
    const isScreeningPositive = arr >= 20 && aldosteroneNgDl >= 10;
    return {
      score: arr,
      riskLevel: isScreeningPositive ? 'Tamizaje Positivo para Hiperaldosteronismo Primario' : 'Tamizaje Negativo',
      clinicalMeaning: `Cociente ARR (Aldosterona/ARP) = ${arr} (ng/dL por ng/mL/h). Aldosterona sérica: ${aldosteroneNgDl} ng/dL.`,
      recommendation: isScreeningPositive
        ? 'Criterios de sospecha de hiperaldosteronismo primario (HAP) cumplidos. Proceder a prueba confirmatoria de supresión (sobrecarga salina oral/IV o prueba de fludrocortisona) y TAC de glándulas suprarrenales.'
        : 'Cociente no sugestivo de HAP autónomo en condiciones basales adecuadas (verificar que no reciba espironolactona o eplerenona en las últimas 4-6 semanas).',
      reference: 'Funder JW et al. J Clin Endocrinol Metab 2016; 101(5):1889-1916.'
    };
  } else if (drcPicoGMl !== undefined && drcPicoGMl > 0) {
    // With DRC in pg/mL, cutoff is approximately 2.4 - 3.7 (or 30 if DRC in mIU/L)
    const arr = Math.round((aldosteroneNgDl / drcPicoGMl) * 100) / 100;
    const isScreeningPositive = arr >= 2.4 && aldosteroneNgDl >= 10;
    return {
      score: arr,
      riskLevel: isScreeningPositive ? 'Tamizaje Positivo para Hiperaldosteronismo Primario' : 'Tamizaje Negativo',
      clinicalMeaning: `Cociente ARR (Aldosterona/CDR) = ${arr} (ng/dL por pg/mL).`,
      recommendation: isScreeningPositive
        ? 'Proceder a prueba diagnóstica confirmatoria de HAP y evaluación endocrinológica especializada.'
        : 'Tamizaje negativo para hiperaldosteronismo primario.',
      reference: 'Funder JW et al. J Clin Endocrinol Metab 2016; 101(5):1889-1916.'
    };
  } else {
    return {
      score: 'N/A',
      riskLevel: 'Datos Insuficientes',
      clinicalMeaning: 'Requiere renina plasmática (ARP o CDR) mayor a cero.',
      recommendation: 'Ingrese los valores de laboratorio.',
      reference: 'Funder JW et al. J Clin Endocrinol Metab 2016.'
    };
  }
}

// 456: Aclaramiento de Agua Libre de Electrólitos (E_C_H2O)
export function calculateElectrolyteFreeWaterClearance(params: {
  urineVolumeMlDay: number; // mL/día o mL/h
  sNa: number; // mEq/L
  uNa: number; // mEq/L
  uK: number; // mEq/L
}): ScoreInterpretation {
  const { urineVolumeMlDay, sNa, uNa, uK } = params;
  if (!sNa || sNa <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Sodio sérico debe ser mayor a 0.',
      recommendation: 'Ingrese valores analíticos válidos.',
      reference: 'Rose BD. Kidney Int 1986.'
    };
  }

  const fraction = (uNa + uK) / sNa;
  const clearanceMlDay = Math.round(urineVolumeMlDay * (1 - fraction));

  if (clearanceMlDay > 0) {
    return {
      score: clearanceMlDay,
      riskLevel: 'Aclaramiento Positivo (Pérdida Neta de Agua Libre)',
      clinicalMeaning: `E-C_H2O = +${clearanceMlDay} mL/día. La orina es hipotónica en cationes respecto al plasma. El riñón está excretando agua libre.`,
      recommendation: 'Si no se reemplaza el agua libre perdida, el paciente desarrollará o empeorará hipernatremia. Monitorear natremia y asegurar aporte hídrico hipotónico.',
      reference: 'Rose BD. Kidney Int 1986; 30(3):409-417.'
    };
  } else {
    return {
      score: clearanceMlDay,
      riskLevel: 'Aclaramiento Negativo (Retención Neta de Agua Libre)',
      clinicalMeaning: `E-C_H2O = ${clearanceMlDay} mL/día. La orina es hipertónica en cationes (uNa + uK > sNa). El riñón retiene agua libre en exceso.`,
      recommendation: 'Patrón típico de secreción inapropiada de ADH (SIADH) o estados edematosos. Riesgo de hiponatremia con soluciones hipotónicas; considerar restricción hídrica.',
      reference: 'Rose BD. Kidney Int 1986; 30(3):409-417.'
    };
  }
}

// 457: Tasa de Reducción de Urea en Hemodiálisis (URR %)
export function calculateUrr(params: {
  preDialysisUrea: number; // mg/dL o mmol/L
  postDialysisUrea: number; // mg/dL o mmol/L
}): ScoreInterpretation {
  const { preDialysisUrea, postDialysisUrea } = params;
  if (!preDialysisUrea || preDialysisUrea <= postDialysisUrea || postDialysisUrea <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'La urea predialítica debe ser mayor que la postdialítica.',
      recommendation: 'Compruebe la toma correcta de muestras (técnica slow-flow postdialítica).',
      reference: 'KDOQI Hemodialysis Adequacy Guidelines.'
    };
  }
  const urr = Math.round(((preDialysisUrea - postDialysisUrea) / preDialysisUrea) * 1000) / 10;

  if (urr >= 65) {
    return {
      score: `${urr}%`,
      riskLevel: 'Dosis Adecuada de Hemodiálisis (URR ≥ 65%)',
      clinicalMeaning: `URR de ${urr}%. Cumple la meta estándar KDOQI de adecuación dialítica (equivalente a spKt/V ~ 1.2).`,
      recommendation: 'Mantener parámetros de prescripción dialítica actuales (flujo sanguíneo Qb, flujo dializado Qd, tiempo de sesión y superficie de dializador).',
      reference: 'National Kidney Foundation KDOQI Guidelines. Am J Kidney Dis 2015; 66(5):884-930.'
    };
  } else {
    return {
      score: `${urr}%`,
      riskLevel: 'Subdosis Dialítica (URR < 65%)',
      clinicalMeaning: `URR de ${urr}%. Insuficiente aclaramiento dialítico de toxinas urémicas de pequeño peso molecular.`,
      recommendation: 'Optimizar adecuación: verificar accesos vasculares (descartar recirculación en FAV/catéter), aumentar tiempo de sesión, incrementar Qb o cambiar dializador a mayor KoA.',
      reference: 'National Kidney Foundation KDOQI Guidelines. Am J Kidney Dis 2015; 66(5):884-930.'
    };
  }
}

// 458: Kt/V Monocompartimental de Daugirdas de 2ª Generación (spKt/V)
export function calculateDaugirdasKtv(params: {
  preUrea: number; // mg/dL
  postUrea: number; // mg/dL
  treatmentHours: number; // horas
  ultrafiltrationLiters: number; // L
  postWeightKg: number; // kg
}): ScoreInterpretation {
  const { preUrea, postUrea, treatmentHours, ultrafiltrationLiters, postWeightKg } = params;
  if (!preUrea || !postUrea || preUrea <= postUrea || postWeightKg <= 0 || treatmentHours <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Parámetros inválidos para cálculo de Daugirdas.',
      recommendation: 'Verifique los valores de laboratorio y prescripción.',
      reference: 'Daugirdas JT. J Am Soc Nephrol 1993.'
    };
  }
  const r = postUrea / preUrea;
  const ktv = -Math.log(r - 0.008 * treatmentHours) + (4 - 3.5 * r) * (ultrafiltrationLiters / postWeightKg);
  const scoreRound = Math.round(ktv * 100) / 100;

  if (scoreRound >= 1.4) {
    return {
      score: scoreRound,
      riskLevel: 'Dosis Óptima de Hemodiálisis (spKt/V ≥ 1.4)',
      clinicalMeaning: `spKt/V = ${scoreRound}. Supera la meta recomendada de KDOQI (1.4 por sesión en pauta de 3 veces/semana).`,
      recommendation: 'Adecuación hemodialítica excelente. Continuar monitorización mensual.',
      reference: 'Daugirdas JT. J Am Soc Nephrol 1993; 4(5):1205-1213.'
    };
  } else if (scoreRound >= 1.2) {
    return {
      score: scoreRound,
      riskLevel: 'Dosis Mínima Aceptable (spKt/V 1.2 - 1.39)',
      clinicalMeaning: `spKt/V = ${scoreRound}. Cumple la dosis mínima absoluta de KDOQI (1.20) pero con margen estrecho de seguridad ante variaciones.`,
      recommendation: 'Monitorear estrechamente; considerar leve incremento de tiempo o flujo de bomba de sangre.',
      reference: 'Daugirdas JT. J Am Soc Nephrol 1993; 4(5):1205-1213.'
    };
  } else {
    return {
      score: scoreRound,
      riskLevel: 'Inadecuada / Subdiálisis (spKt/V < 1.2)',
      clinicalMeaning: `spKt/V = ${scoreRound}. Dosis insuficiente de diálisis asociada a mayor morbimortalidad cardiovascular y uremica.`,
      recommendation: 'Ajustar prescripción urgentemente: descartar recirculación del acceso vascular, asegurar cumplimiento horario completo, aumentar flujo sanguíneo o superficie de membrana.',
      reference: 'Daugirdas JT. J Am Soc Nephrol 1993; 4(5):1205-1213.'
    };
  }
}

// 459: Aclaramiento de Creatinina Medido en Orina de 24 Horas
export function calculate24hCreatinineClearance(params: {
  uCrMgDl: number; // mg/dL
  urineVolumeMl: number; // mL en 24h
  sCrMgDl: number; // mg/dL
  weightKg?: number;
  heightCm?: number;
  sex?: 'male' | 'female';
}): ScoreInterpretation {
  const { uCrMgDl, urineVolumeMl, sCrMgDl, weightKg, heightCm, sex } = params;
  if (!sCrMgDl || sCrMgDl <= 0 || !uCrMgDl || uCrMgDl <= 0 || !urineVolumeMl || urineVolumeMl <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Datos de orina de 24h o creatinina sérica incompletos.',
      recommendation: 'Ingrese valores positivos válidos.',
      reference: 'KDIGO 2024 Clinical Practice Guideline for CKD.'
    };
  }

  const crClMlMin = (uCrMgDl * urineVolumeMl) / (sCrMgDl * 1440);
  const rounded = Math.round(crClMlMin * 10) / 10;

  let bsaAdjusted: number | null = null;
  if (weightKg && heightCm) {
    const bsa = 0.007184 * Math.pow(heightCm, 0.725) * Math.pow(weightKg, 0.425);
    bsaAdjusted = Math.round((crClMlMin * 1.73 / bsa) * 10) / 10;
  }

  // Completeness assessment: expected excretion 15-25 mg/kg in men, 10-20 mg/kg in women
  const totalCrExcretedMg = (uCrMgDl * urineVolumeMl) / 100;
  let completenessNote = '';
  if (weightKg && sex) {
    const mgPerKg = Math.round((totalCrExcretedMg / weightKg) * 10) / 10;
    const isAdequate = sex === 'male' ? (mgPerKg >= 15 && mgPerKg <= 25) : (mgPerKg >= 10 && mgPerKg <= 20);
    completenessNote = ` Excreción total: ${Math.round(totalCrExcretedMg)} mg (${mgPerKg} mg/kg/día: recolección ${isAdequate ? 'adecuada' : 'posiblemente incompleta o sobre-colectada'}).`;
  }

  return {
    score: rounded,
    riskLevel: rounded >= 90 ? 'Normal / Filtrado Conservado' : (rounded >= 60 ? 'Descenso Leve' : 'Descenso Moderado a Severo'),
    clinicalMeaning: `Aclaramiento medido: ${rounded} mL/min.${bsaAdjusted ? ` Corregido por SC (1.73 m²): ${bsaAdjusted} mL/min/1.73m².` : ''}${completenessNote}`,
    recommendation: 'Validar con fórmulas estandarizadas (CKD-EPI 2021) si existen sospechas de sobre o sub-recolección urinaria.',
    reference: 'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int 2024; 105(4S):S117-S314.'
  };
}

// 460: Excreción Fraccional de Litio (FELi)
export function calculateFeLi(params: {
  uLiMeqL: number;
  sLiMeqL: number;
  uCrMgDl: number;
  sCrMgDl: number;
}): ScoreInterpretation {
  const { uLiMeqL, sLiMeqL, uCrMgDl, sCrMgDl } = params;
  if (!sLiMeqL || sLiMeqL <= 0 || !uCrMgDl || uCrMgDl <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Requiere litio sérico y creatinina urinaria positivos.',
      recommendation: 'Ingrese valores analíticos válidos.',
      reference: 'Thomsen K. Nephron 1984.'
    };
  }
  const feli = ((uLiMeqL * sCrMgDl) / (sLiMeqL * uCrMgDl)) * 100;
  const rounded = Math.round(feli * 10) / 10;

  if (rounded < 15) {
    return {
      score: `${rounded}%`,
      riskLevel: 'Excreción Fraccional Disminuida (< 15%)',
      clinicalMeaning: `FELi = ${rounded}%. Indica marcada reabsorción proximal de sodio y agua (p. ej. en depleción de volumen, hipovolemia, insuficiencia cardíaca, uso de diuréticos de asa/tiazidas).`,
      recommendation: 'Atención: alto riesgo de toxicidad por litio debido a reabsorción proximal incrementada de litio junto con sodio.',
      reference: 'Thomsen K. Nephron 1984; 37(4):217-223.'
    };
  } else if (rounded > 30) {
    return {
      score: `${rounded}%`,
      riskLevel: 'Excreción Fraccional Aumentada (> 30%)',
      clinicalMeaning: `FELi = ${rounded}%. Refleja inhibición de reabsorción proximal (expansión de volumen, uso de inhibidores de anhidrasa carbónica o defecto proximal tubular).`,
      recommendation: 'Monitorizar niveles terapéuticos de litemia.',
      reference: 'Thomsen K. Nephron 1984; 37(4):217-223.'
    };
  } else {
    return {
      score: `${rounded}%`,
      riskLevel: 'Normal (15% - 30%)',
      clinicalMeaning: `FELi = ${rounded}%. Manejo tubular proximal fisiológico de solutos y agua.`,
      recommendation: 'Continuar monitorización estándar de litemia y función renal.',
      reference: 'Thomsen K. Nephron 1984; 37(4):217-223.'
    };
  }
}

// 461: Superficie de Filtración Glomerular Ajustada por Carga Proteica (Reserva Funcional Renal)
export function calculateRenalFunctionalReserve(params: {
  baselineEgfr: number; // mL/min/1.73m2
  peakEgfrAfterProteinLoad: number; // mL/min/1.73m2
}): ScoreInterpretation {
  const { baselineEgfr, peakEgfrAfterProteinLoad } = params;
  const delta = Math.round((peakEgfrAfterProteinLoad - baselineEgfr) * 10) / 10;
  const percentDelta = Math.round(((peakEgfrAfterProteinLoad - baselineEgfr) / baselineEgfr) * 1000) / 10;

  if (delta >= 15 || percentDelta >= 20) {
    return {
      score: `+${delta} mL/min/1.73m² (+${percentDelta}%)`,
      riskLevel: 'Reserva Funcional Renal Intacta',
      clinicalMeaning: `Incremento de TFG de +${delta} mL/min/1.73m² tras sobrecarga proteica. Respuesta hemodinámica hiperfiltrante fisiológica conservada.`,
      recommendation: 'Población nefrónica y autorregulación glomerular íntegras.',
      reference: 'Sharma A et al. Kidney Int 2016; 90(2):242-249.'
    };
  } else {
    return {
      score: `${delta} mL/min/1.73m² (${percentDelta}%)`,
      riskLevel: 'Reserva Funcional Renal Disminuida o Agotada',
      clinicalMeaning: `Incremento insuficiente (< 15-20%). Refleja pérdida silente de nefronas funcionantes donde los glomérulos remanentes ya están en hiperfiltración basal máxima.`,
      recommendation: 'Mayor susceptibilidad a injuria renal aguda (IRA) tóxica o hemodinámica. Minimizar fármacos nefrotóxicos y realizar seguimiento de albuminuria.',
      reference: 'Sharma A et al. Kidney Int 2016; 90(2):242-249.'
    };
  }
}

// 462: Score KDIGO de Riesgo Combinado TFG y Albuminuria (Heat Map)
export function evaluateKdigoRiskHeatMap(params: {
  egfr: number; // mL/min/1.73m2
  uacrMgG: number; // mg/g (albúmina/creatinina) o mg/24h
}): ScoreInterpretation {
  const { egfr, uacrMgG } = params;

  // Categories
  let gCategory = 'G1';
  let gDesc = 'Normal o alta (≥ 90)';
  if (egfr < 15) { gCategory = 'G5'; gDesc = 'Falla renal (< 15)'; }
  else if (egfr < 30) { gCategory = 'G4'; gDesc = 'Severamente disminuida (15-29)'; }
  else if (egfr < 45) { gCategory = 'G3b'; gDesc = 'Moderada a severamente disminuida (30-44)'; }
  else if (egfr < 60) { gCategory = 'G3a'; gDesc = 'Leve a moderadamente disminuida (45-59)'; }
  else if (egfr < 90) { gCategory = 'G2'; gDesc = 'Levemente disminuida (60-89)'; }

  let aCategory = 'A1';
  let aDesc = 'Normal a levemente incrementada (< 30 mg/g)';
  if (uacrMgG > 300) { aCategory = 'A3'; aDesc = 'Severamente incrementada (> 300 mg/g)'; }
  else if (uacrMgG >= 30) { aCategory = 'A2'; aDesc = 'Moderadamente incrementada (30-300 mg/g)'; }

  // Risk stratification
  let riskLevel = 'Bajo Riesgo (Verde)';
  let recommendation = 'Control anual de TFG y albuminuria si existen factores de riesgo cardiovascular o metabólico.';

  if (gCategory === 'G5' || gCategory === 'G4' && aCategory !== 'A1' || gCategory === 'G3b' && aCategory === 'A3') {
    riskLevel = 'Riesgo Muy Alto (Rojo)';
    recommendation = 'Derivación nefrológica inmediata, preparación para terapia de reemplazo renal o trasplante si G4-G5, bloqueo neurohumoral intensivo (iSGLT2, IECA/ARA2, finerenona) y control estricto de PA.';
  } else if (
    gCategory === 'G4' ||
    (gCategory === 'G3b' && aCategory !== 'A3') ||
    (gCategory === 'G3a' && aCategory === 'A3') ||
    ((gCategory === 'G1' || gCategory === 'G2') && aCategory === 'A3')
  ) {
    riskLevel = 'Riesgo Alto (Naranja)';
    recommendation = 'Monitoreo nefrológico al menos 2-3 veces al año. Iniciar nefroprotección integral farmacológica y control lipídico/glucémico estricto.';
  } else if (
    (gCategory === 'G3a' && aCategory === 'A1') ||
    ((gCategory === 'G1' || gCategory === 'G2') && aCategory === 'A2')
  ) {
    riskLevel = 'Riesgo Moderado (Amarillo)';
    recommendation = 'Control semestral o anual. Optimizar metas de presión arterial (< 120 mmHg sistólica estandarizada) y estilo de vida.';
  }

  return {
    score: `${gCategory}${aCategory}`,
    riskLevel,
    clinicalMeaning: `Estadio KDIGO: ${gCategory} (${gDesc}) y ${aCategory} (${aDesc}).`,
    recommendation,
    reference: 'KDIGO 2024 Clinical Practice Guideline for CKD. Kidney Int 2024; 105(4S):S117-S314.'
  };
}

// 463: Índice de Saturación de Transferrina (ISAT) en ERC
export function calculateTsatinCkd(params: {
  serumIronMcgDl: number; // mcg/dL
  tibcMcgDl?: number; // mcg/dL (TIBC)
  transferrinMgDl?: number; // mg/dL
  ferritinNgMl?: number; // ng/mL
  onDialysis?: boolean;
}): ScoreInterpretation {
  const { serumIronMcgDl, tibcMcgDl, transferrinMgDl, ferritinNgMl, onDialysis = false } = params;

  let tsat = 0;
  if (tibcMcgDl && tibcMcgDl > 0) {
    tsat = Math.round((serumIronMcgDl / tibcMcgDl) * 1000) / 10;
  } else if (transferrinMgDl && transferrinMgDl > 0) {
    // Serum Iron / (Transferrin * 1.42) * 100
    tsat = Math.round((serumIronMcgDl / (transferrinMgDl * 1.42)) * 1000) / 10;
  } else {
    return {
      score: 'N/A',
      riskLevel: 'Datos Insuficientes',
      clinicalMeaning: 'Requiere hierro sérico y TIBC o transferrina.',
      recommendation: 'Ingrese los valores analíticos.',
      reference: 'KDIGO Anemia in CKD Guidelines.'
    };
  }

  let risk = 'ISAT en Rango Diana (20% - 50%)';
  let meaning = `ISAT = ${tsat}%.`;
  let rec = 'Depósitos y biodisponibilidad de hierro adecuados para eritropoyesis.';

  if (tsat < 20) {
    risk = 'Déficit de Hierro (ISAT < 20%)';
    meaning += ' Deficiencia de hierro (absoluta o funcional). Limita la respuesta a agentes estimulantes de la eritropoyesis (AEE).';
    rec = onDialysis
      ? 'Indicada reposición de hierro intravenoso (hierro sacarato, carboximaltosa o derisomaltosa) hasta ISAT > 20% y ferritina > 200-300 ng/mL.'
      : 'Considerar hierro oral o IV según tolerancia gastrointestinal y gravedad del déficit (meta ferritina > 100 ng/mL e ISAT > 20%).';
  } else if (tsat > 50) {
    risk = 'Sobrecarga de Hierro / Saturación Excesiva (ISAT > 50%)';
    meaning += ' Riesgo de sobrecarga tisular y toxicidad oxidativa/infecciosa.';
    rec = 'Suspender suplementos de hierro (especialmente vía intravenosa) y revaluar ferritina.';
  }

  return {
    score: `${tsat}%`,
    riskLevel: risk,
    clinicalMeaning: meaning,
    recommendation: rec,
    reference: 'KDIGO Clinical Practice Guideline for Anemia in CKD. Kidney Int Suppl 2012; 2(4):279-335.'
  };
}

// 464: Cockcroft-Gault Ajustado con Peso Ideal o Corregido
export function calculateCockcroftGaultAdjusted(params: {
  ageYears: number;
  sex: 'male' | 'female';
  weightKg: number;
  heightCm: number;
  sCrMgDl: number;
}): ScoreInterpretation {
  const { ageYears, sex, weightKg, heightCm, sCrMgDl } = params;
  if (!sCrMgDl || sCrMgDl <= 0 || !heightCm || heightCm <= 0 || !weightKg || weightKg <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Parámetros biométricos y de creatinina requeridos.',
      recommendation: 'Ingrese peso, talla, edad y creatinina válidos.',
      reference: 'Winter MA et al. Pharmacotherapy 2012.'
    };
  }

  // Devine IBW
  const heightInches = heightCm / 2.54;
  const inchesOver60 = Math.max(0, heightInches - 60);
  const ibw = sex === 'male' ? 50 + 2.3 * inchesOver60 : 45.5 + 2.3 * inchesOver60;

  // Selected weight logic:
  // If Actual < IBW: use Actual
  // If Actual > 1.2 * IBW (obese): use ABW = IBW + 0.4 * (Actual - IBW)
  // Else: use Actual or IBW
  let weightUsed = weightKg;
  let weightType = 'Peso Real';

  if (weightKg < ibw) {
    weightUsed = weightKg;
    weightType = 'Peso Real (inferior al IBW)';
  } else if (weightKg > 1.2 * ibw) {
    weightUsed = ibw + 0.4 * (weightKg - ibw);
    weightType = `Peso Ajustado ABW (IBW: ${Math.round(ibw * 10) / 10} kg, Real: ${weightKg} kg)`;
  } else {
    weightUsed = weightKg;
    weightType = 'Peso Real (dentro del 120% del IBW)';
  }

  const factorSex = sex === 'female' ? 0.85 : 1.0;
  const crcl = ((140 - ageYears) * weightUsed * factorSex) / (72 * sCrMgDl);
  const rounded = Math.round(crcl * 10) / 10;

  return {
    score: rounded,
    riskLevel: rounded >= 60 ? 'Función Renal Adecuada' : (rounded >= 30 ? 'Insuficiencia Renal Moderada' : 'Insuficiencia Renal Severa'),
    clinicalMeaning: `Aclaramiento estimado de creatinina (Cockcroft-Gault con ${weightType}): ${rounded} mL/min.`,
    recommendation: 'Recomendado por guías farmacocinéticas (FDA / EMA) para dosificación precisa de antibióticos hidrofílicos, NOACs y quimioterapia en pacientes con sobrepeso u obesidad.',
    reference: 'Winter MA et al. Pharmacotherapy 2012; 32(7):604-612.'
  };
}

// 465: Osmolalidad Urinaria Calculada y Brecha Osmolar
export function calculateUrineOsmolalityBreakdown(params: {
  measuredOsm: number; // mOsm/kg
  uNa: number; // mEq/L
  uK: number; // mEq/L
  uUreaMgDl: number; // mg/dL
  uGlucoseMgDl?: number; // mg/dL
}): ScoreInterpretation {
  const { measuredOsm, uNa, uK, uUreaMgDl, uGlucoseMgDl = 0 } = params;
  const calcOsm = 2 * (uNa + uK) + (uUreaMgDl / 2.8) + (uGlucoseMgDl / 18);
  const gap = measuredOsm - calcOsm;
  const roundedCalc = Math.round(calcOsm * 10) / 10;
  const roundedGap = Math.round(gap * 10) / 10;

  return {
    score: `${roundedGap} mOsm/kg`,
    riskLevel: roundedGap > 100 ? 'Brecha Aumentada' : (roundedGap < 40 ? 'Brecha Disminuida' : 'Brecha Fisiológica'),
    clinicalMeaning: `Osmolalidad calculada = ${roundedCalc} mOsm/kg | Osmolalidad medida = ${measuredOsm} mOsm/kg | Brecha = ${roundedGap} mOsm/kg.`,
    recommendation: 'La brecha osmolal urinaria es el reflejo indirecto de cationes no medidos, primariamente sales de amonio (NH4+ con aniones acompañantes).',
    reference: 'Halperin ML et al. Clin Invest Med 1988; 11(3):198-204.'
  };
}

// 466: Cálculo de Bicarbonato Requerido en ATR Tipo 2
export function calculateRtaType2Bicarbonate(params: {
  weightKg: number;
  severityDoseMeqKgDay?: number; // Default 10 to 15 mEq/kg/day
}): ScoreInterpretation {
  const { weightKg, severityDoseMeqKgDay = 12 } = params;
  const totalMeqDay = Math.round(weightKg * severityDoseMeqKgDay);
  // 1 g of sodium bicarbonate = ~12 mEq of HCO3-
  const gramsBicarbDay = Math.round((totalMeqDay / 12) * 10) / 10;

  return {
    score: `${totalMeqDay} mEq/día`,
    riskLevel: 'Dosis Alta Requerida (Defecto Proximal)',
    clinicalMeaning: `Dosis estimada: ${totalMeqDay} mEq/día de álcali (${severityDoseMeqKgDay} mEq/kg/día), equivalente a ~${gramsBicarbDay} g/día de bicarbonato sódico.`,
    recommendation: 'Dividir en 4-6 tomas diarias. En ATR tipo 2 el bicarbonato administrado se excreta rápidamente por orina ("bicarbonaturia"); es imperativo suplementar simultáneamente potasio (citrato de potasio) para prevenir hipopotasemia severa inducida por álcali.',
    reference: 'Palmer BF, Kelepouris E. Am J Kidney Dis 2014; 64(4):614-624.'
  };
}

// 467: Relación Calcio / Creatinina en Orina Aislada
export function calculateSpotUrineCalciumCreatinineRatio(params: {
  uCaMgDl: number;
  uCrMgDl: number;
  isPediatric?: boolean;
  pediatricAgeMonths?: number;
}): ScoreInterpretation {
  const { uCaMgDl, uCrMgDl, isPediatric = false, pediatricAgeMonths } = params;
  if (!uCrMgDl || uCrMgDl <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Creatinina urinaria debe ser mayor a 0.',
      recommendation: 'Ingrese valores analíticos válidos.',
      reference: 'Matos V et al. Pediatr Nephrol 1997.'
    };
  }
  const ratio = Math.round((uCaMgDl / uCrMgDl) * 1000) / 1000;

  let cutoff = 0.20; // Adult standard mg/mg
  if (isPediatric && pediatricAgeMonths !== undefined) {
    if (pediatricAgeMonths < 7) cutoff = 0.86;
    else if (pediatricAgeMonths < 12) cutoff = 0.60;
    else if (pediatricAgeMonths < 24) cutoff = 0.42;
    else if (pediatricAgeMonths < 60) cutoff = 0.30;
    else cutoff = 0.20;
  }

  const isHypercalciuria = ratio > cutoff;

  return {
    score: ratio,
    riskLevel: isHypercalciuria ? 'Hipercalciuria Probable' : 'Excreción Fisiológica de Calcio',
    clinicalMeaning: `Relación U-Ca/Cr = ${ratio} mg/mg (Punto de corte de referencia: ${cutoff} mg/mg).`,
    recommendation: isHypercalciuria
      ? 'Confirmar con calciuria en orina de 24 horas (> 4 mg/kg/día o > 250-300 mg/día). Evaluar riesgo de nefrolitiasis y nefrocalcinosis. Asegurar hidratación abundante y moderar ingesta de sodio.'
      : 'Valores dentro de los límites de normalidad.',
    reference: 'Matos V et al. Pediatr Nephrol 1997; 11(5):601-604.'
  };
}

// 468: PSI / PORT Score (Pneumonia Severity Index)
export function calculatePsiPortScore(params: {
  ageYears: number;
  sex: 'male' | 'female';
  nursingHome: boolean; // +10
  neoplasticDisease: boolean; // +30
  liverDisease: boolean; // +20
  congestiveHeartFailure: boolean; // +10
  cerebrovascularDisease: boolean; // +10
  renalDisease: boolean; // +10
  alteredMentalStatus: boolean; // +20
  rrOver30: boolean; // +20
  sbpUnder90: boolean; // +20
  tempAbnormal: boolean; // <35 or >=40 C (+15)
  pulseOver125: boolean; // +10
  phUnder735: boolean; // +30
  bunOver30: boolean; // +20
  naUnder130: boolean; // +20
  glucoseOver250: boolean; // +10
  hematocritUnder30: boolean; // +10
  pao2Under60OrSpo2Under90: boolean; // +10
  pleuralEffusion: boolean; // +10
}): ScoreInterpretation {
  let score = params.sex === 'male' ? params.ageYears : params.ageYears - 10;
  if (params.nursingHome) score += 10;
  if (params.neoplasticDisease) score += 30;
  if (params.liverDisease) score += 20;
  if (params.congestiveHeartFailure) score += 10;
  if (params.cerebrovascularDisease) score += 10;
  if (params.renalDisease) score += 10;
  if (params.alteredMentalStatus) score += 20;
  if (params.rrOver30) score += 20;
  if (params.sbpUnder90) score += 20;
  if (params.tempAbnormal) score += 15;
  if (params.pulseOver125) score += 10;
  if (params.phUnder735) score += 30;
  if (params.bunOver30) score += 20;
  if (params.naUnder130) score += 20;
  if (params.glucoseOver250) score += 10;
  if (params.hematocritUnder30) score += 10;
  if (params.pao2Under60OrSpo2Under90) score += 10;
  if (params.pleuralEffusion) score += 10;

  if (score <= 70) {
    return {
      score,
      riskLevel: 'Clase de Riesgo II (Bajo Riesgo, Mortalidad 0.6%)',
      clinicalMeaning: `Puntaje PSI = ${score} puntos. Neumonía adquirida en la comunidad de bajo riesgo.`,
      recommendation: 'Candidato a tratamiento ambulatorio seguro salvo factores psicosociales o imposibilidad de tolerancia oral.',
      reference: 'Fine MJ et al. N Engl J Med 1997; 336(4):243-250.'
    };
  } else if (score <= 90) {
    return {
      score,
      riskLevel: 'Clase de Riesgo III (Riesgo Intermedio, Mortalidad 0.9% - 2.8%)',
      clinicalMeaning: `Puntaje PSI = ${score} puntos. Neumonía de gravedad intermedia.`,
      recommendation: 'Considerar breve observación hospitalaria en urgencias (24h) o ingreso en sala de hospitalización de corta estancia.',
      reference: 'Fine MJ et al. N Engl J Med 1997; 336(4):243-250.'
    };
  } else if (score <= 130) {
    return {
      score,
      riskLevel: 'Clase de Riesgo IV (Riesgo Moderado-Alto, Mortalidad 8.2% - 9.3%)',
      clinicalMeaning: `Puntaje PSI = ${score} puntos. Neumonía con indicación clara de ingreso hospitalario.`,
      recommendation: 'Ingreso hospitalario en sala general de agudos. Tratamiento antimicrobiano parenteral empírico precoz.',
      reference: 'Fine MJ et al. N Engl J Med 1997; 336(4):243-250.'
    };
  } else {
    return {
      score,
      riskLevel: 'Clase de Riesgo V (Riesgo Muy Alto, Mortalidad 27% - 29%)',
      clinicalMeaning: `Puntaje PSI = ${score} puntos. Neumonía grave con elevado riesgo de mortalidad.`,
      recommendation: 'Hospitalización inmediata con valoración prioritaria para Unidad de Cuidados Intensivos (UCI) o Cuidados Intermedios.',
      reference: 'Fine MJ et al. N Engl J Med 1997; 336(4):243-250.'
    };
  }
}

// 469: SMART-COP Score para Neumonía Comunitaria Severa
export function calculateSmartCopScore(params: {
  sbpUnder90: boolean; // S: 2 pts
  multilobarInvolvement: boolean; // M: 1 pt
  albuminUnder35: boolean; // A: 1 pt
  respiratoryRateHigh: boolean; // R: (>=25 if <=50yo, >=30 if >50yo) 1 pt
  pulseOver125: boolean; // T: 1 pt
  confusion: boolean; // C: 1 pt
  oxygenLow: boolean; // O: (PaO2<70 o SpO2<=93% if <=50; PaO2<60 o SpO2<=90% if >50) 2 pts
  phUnder735: boolean; // P: 2 pts
}): ScoreInterpretation {
  let score = 0;
  if (params.sbpUnder90) score += 2;
  if (params.multilobarInvolvement) score += 1;
  if (params.albuminUnder35) score += 1;
  if (params.respiratoryRateHigh) score += 1;
  if (params.pulseOver125) score += 1;
  if (params.confusion) score += 1;
  if (params.oxygenLow) score += 2;
  if (params.phUnder735) score += 2;

  if (score >= 5) {
    return {
      score,
      riskLevel: score >= 7 ? 'Muy Alto Riesgo de Soporte Ventilatorio / Vasopresor (~67%)' : 'Alto Riesgo (1 en 3 pacientes requiere UCI/SVI/Vasopresores)',
      clinicalMeaning: `Puntaje SMART-COP = ${score}/11 puntos. Alta probabilidad de requerir soporte ventilatorio intensivo (VMI/VMNI) o soporte vasopresor.`,
      recommendation: 'Ingreso prioritario en UCI o Unidad de Cuidados Críticos. Monitorización hemodinámica y gasométrica continua.',
      reference: 'Charles PG et al. Clin Infect Dis 2008; 47(3):375-384.'
    };
  } else if (score >= 3) {
    return {
      score,
      riskLevel: 'Riesgo Moderado (~12% requiere soporte intensivo)',
      clinicalMeaning: `Puntaje SMART-COP = ${score}/11 puntos. Riesgo intermedio de deterioro respiratorio o hemodinámico.`,
      recommendation: 'Hospitalización en sala monitorizada con vigilancia cercana de signos vitales cada 2-4 horas.',
      reference: 'Charles PG et al. Clin Infect Dis 2008; 47(3):375-384.'
    };
  } else {
    return {
      score,
      riskLevel: 'Bajo Riesgo (~2% requiere soporte intensivo)',
      clinicalMeaning: `Puntaje SMART-COP = ${score}/11 puntos. Baja probabilidad de requerir soporte respiratorio avanzado o aminas.`,
      recommendation: 'Manejo en sala general o ambulatorio según juicio clínico y escala CRB-65 / PSI.',
      reference: 'Charles PG et al. Clin Infect Dis 2008; 47(3):375-384.'
    };
  }
}

// 470: Criterios ATS/IDSA de Neumonía Severa para Ingreso a UCI
export function evaluateAtsIdsaSeverePneumonia(params: {
  // Criterios Mayores (1 basta)
  invasiveMechanicalVentilation: boolean;
  septicShockVasopressors: boolean;
  // Criterios Menores (≥ 3 requeridos)
  rrOver30: boolean;
  pao2Fio2Under250: boolean;
  multilobarInfiltrates: boolean;
  confusion: boolean;
  uremiaBunOver20: boolean;
  leukopeniaWbcUnder4000: boolean;
  thrombocytopeniaPltUnder100k: boolean;
  hypothermiaUnder36: boolean;
  hypotensionAggressiveFluids: boolean;
}): ScoreInterpretation {
  const majorMet = params.invasiveMechanicalVentilation || params.septicShockVasopressors;
  const minorCount = [
    params.rrOver30,
    params.pao2Fio2Under250,
    params.multilobarInfiltrates,
    params.confusion,
    params.uremiaBunOver20,
    params.leukopeniaWbcUnder4000,
    params.thrombocytopeniaPltUnder100k,
    params.hypothermiaUnder36,
    params.hypotensionAggressiveFluids
  ].filter(Boolean).length;

  const requiresUci = majorMet || minorCount >= 3;

  if (requiresUci) {
    return {
      score: majorMet ? 'Criterio Mayor Positivo' : `${minorCount} Criterios Menores`,
      riskLevel: 'Criterios de Neumonía Grave Cumplidos (Indicación de UCI)',
      clinicalMeaning: `Cumple ${majorMet ? 'al menos 1 criterio mayor' : `${minorCount} criterios menores (umbral ≥ 3)`} según guías ATS/IDSA.`,
      recommendation: 'Traslado e ingreso directo en Unidad de Cuidados Intensivos (UCI). Cobertura antibiótica empírica de amplio espectro para NAC grave (betalactámico + macrólido o fluoroquinolona respiratoria).',
      reference: 'Metlay JP et al. Am J Respir Crit Care Med 2019; 200(7):e45-e67.'
    };
  } else {
    return {
      score: `${minorCount} Criterios Menores (0 Mayores)`,
      riskLevel: 'No Cumple Criterios de Ingreso Mandatorio a UCI',
      clinicalMeaning: `No presenta criterios mayores ni alcanza el umbral de 3 criterios menores (${minorCount}/9).`,
      recommendation: 'Manejo en sala convencional de hospitalización con monitorización de signos de progresión clínica.',
      reference: 'Metlay JP et al. Am J Respir Crit Care Med 2019; 200(7):e45-e67.'
    };
  }
}

// 471: Índice BODE para Mortalidad en EPOC
export function calculateBodeIndex(params: {
  bmi: number; // <=21: 1, >21: 0
  fev1PercentPredicted: number; // >=65: 0, 50-64: 1, 36-49: 2, <=35: 3
  mmrcGrade: number; // 0-1: 0, 2: 1, 3: 2, 4: 3
  sixMinuteWalkMeters: number; // >=350: 0, 250-349: 1, 150-249: 2, <=149: 3
}): ScoreInterpretation {
  const { bmi, fev1PercentPredicted, mmrcGrade, sixMinuteWalkMeters } = params;

  let points = 0;
  // B: BMI
  if (bmi <= 21) points += 1;
  // O: Obstruction FEV1
  if (fev1PercentPredicted <= 35) points += 3;
  else if (fev1PercentPredicted <= 49) points += 2;
  else if (fev1PercentPredicted <= 64) points += 1;
  // D: Dyspnea
  if (mmrcGrade === 4) points += 3;
  else if (mmrcGrade === 3) points += 2;
  else if (mmrcGrade === 2) points += 1;
  // E: Exercise 6MWD
  if (sixMinuteWalkMeters <= 149) points += 3;
  else if (sixMinuteWalkMeters <= 249) points += 2;
  else if (sixMinuteWalkMeters <= 349) points += 1;

  let quartile = 'Cuartil 1 (Puntaje 0 - 2)';
  let mort4yr = '18%';
  let rec = 'Tratamiento broncodilatador optimizado y cese tabáquico.';

  if (points >= 7) {
    quartile = 'Cuartil 4 (Puntaje 7 - 10)';
    mort4yr = '80%';
    rec = 'Mortalidad muy elevada a 4 años (~80%). Evaluación para rehabilitación pulmonar intensiva, oxigenoterapia domiciliaria y consideración de trasplante pulmonar o reducción de volumen.';
  } else if (points >= 5) {
    quartile = 'Cuartil 3 (Puntaje 5 - 6)';
    mort4yr = '40%';
    rec = 'Mortalidad a 4 años ~40%. Incorporar en programa formal de rehabilitación respiratoria y triple terapia inhalada si exacerbador.';
  } else if (points >= 3) {
    quartile = 'Cuartil 2 (Puntaje 3 - 4)';
    mort4yr = '32%';
    rec = 'Mortalidad a 4 años ~32%. Optimizar terapia inhalada y actividad física supervisada.';
  }

  return {
    score: points,
    riskLevel: quartile,
    clinicalMeaning: `Índice BODE = ${points}/10 puntos. Mortalidad estimada por cualquier causa a 4 años: ~${mort4yr}.`,
    recommendation: rec,
    reference: 'Celli BR et al. N Engl J Med 2004; 350(10):1005-1012.'
  };
}

// 472: Índice BODEx (Alternativa sin Prueba de Marcha de 6 Minutos)
export function calculateBodexIndex(params: {
  bmi: number; // <=21: 1, >21: 0
  fev1PercentPredicted: number; // >=65: 0, 50-64: 1, 36-49: 2, <=35: 3
  mmrcGrade: number; // 0-1: 0, 2: 1, 3: 2, 4: 3
  hospitalExacerbationsCount: number; // 0: 0, 1-2: 1, >=3: 2
}): ScoreInterpretation {
  const { bmi, fev1PercentPredicted, mmrcGrade, hospitalExacerbationsCount } = params;

  let points = 0;
  if (bmi <= 21) points += 1;

  if (fev1PercentPredicted <= 35) points += 3;
  else if (fev1PercentPredicted <= 49) points += 2;
  else if (fev1PercentPredicted <= 64) points += 1;

  if (mmrcGrade === 4) points += 3;
  else if (mmrcGrade === 3) points += 2;
  else if (mmrcGrade === 2) points += 1;

  if (hospitalExacerbationsCount >= 3) points += 2;
  else if (hospitalExacerbationsCount >= 1) points += 1;

  let risk = 'Riesgo Bajo / Moderado (0 - 4 puntos)';
  let rec = 'Manejo ambulatorio guiado por síntomas según guías GOLD. Vacunación antigripal y antineumocócica.';

  if (points >= 5) {
    risk = 'Riesgo Alto (5 - 9 puntos)';
    rec = 'Elevado riesgo de mortalidad y rehospitalización. Indicación de derivación neumológica especializada y rehabilitación.';
  }

  return {
    score: points,
    riskLevel: risk,
    clinicalMeaning: `Índice BODEx = ${points}/9 puntos. Herramienta validada cuando no se dispone de la prueba de marcha de 6 minutos.`,
    recommendation: rec,
    reference: 'Soler-Cataluña JJ et al. Respir Med 2014; 108(8):1160-1169.'
  };
}
