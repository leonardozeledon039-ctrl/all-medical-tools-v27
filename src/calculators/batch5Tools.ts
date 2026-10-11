/**
 * Batch 5 Calculation Engines: Critical Pulmonary Medicine, Mechanical Ventilation & ARDS (tools 473-497)
 * Validated evidence-based clinical formulas and guidelines (GOLD 2024, ARDS Berlin, PALICC, Tobin, Amato).
 */

import { ScoreInterpretation } from './batch4Tools';

// 473: Escala de Disnea mMRC
export function calculateMmrcDyspnea(grade: number): ScoreInterpretation {
  const descriptions: Record<number, { text: string; risk: string; rec: string }> = {
    0: {
      text: 'Disnea solo ante ejercicio físico muy intenso.',
      risk: 'Grado 0 (Normal / Mínima)',
      rec: 'No limita las actividades de la vida diaria.'
    },
    1: {
      text: 'Disnea al andar deprisa en llano o al subir una cuesta poco pronunciada.',
      risk: 'Grado 1 (Leve)',
      rec: 'Monitorear progresión sintomática y factores desencadenantes.'
    },
    2: {
      text: 'Incapacidad de mantener el paso de personas de su misma edad en llano o necesidad de parar a descansar al andar a su propio paso.',
      risk: 'Grado 2 (Moderada - Punto de corte clínico relevante)',
      rec: 'Asociada a impacto clínico significativo en EPOC (umbral para considerar grupo B/E en guías GOLD). Iniciar/optimizar broncodilatadores de larga duración (LAMA/LABA).'
    },
    3: {
      text: 'Necesidad de parar a descansar tras caminar unos 100 metros o a los pocos minutos en llano.',
      risk: 'Grado 3 (Grave)',
      rec: 'Limitación funcional marcada. Indicación de rehabilitación pulmonar y optimización de terapia inhalada máxima.'
    },
    4: {
      text: 'Disnea que impide al paciente salir de casa o que aparece con actividades mínimas como vestirse o desvestirse.',
      risk: 'Grado 4 (Muy Grave / Incapacitante)',
      rec: 'Discapacidad respiratoria severa. Valorar oxigenoterapia crónica domiciliaria si hipoxemia, ventilación no invasiva domiciliaria y cuidados integrales.'
    }
  };

  const current = descriptions[grade] || descriptions[0];

  return {
    score: `Grado ${grade}`,
    riskLevel: current.risk,
    clinicalMeaning: current.text,
    recommendation: current.rec,
    reference: 'Fletcher CM et al. BMJ 1959; Bestall JC et al. Thorax 1999; 54(7):581-586.'
  };
}

// 474: CAT (COPD Assessment Test)
export function calculateCatScore(items: number[]): ScoreInterpretation {
  const total = items.reduce((sum, val) => sum + val, 0);

  let risk = 'Bajo Impacto (< 10 puntos)';
  let meaning = `Puntuación CAT = ${total}/40 puntos. Bajo impacto sintomático en la vida diaria.`;
  let rec = 'Mantener tratamiento de mantenimiento actual y reforzar adherencia al inhalador.';

  if (total >= 30) {
    risk = 'Impacto Muy Alto (> 30 puntos)';
    meaning = `Puntuación CAT = ${total}/40 puntos. Impacto extraordinariamente alto de la EPOC en la calidad de vida y capacidad funcional.`;
    rec = 'Revisión neumológica integral urgente: verificar técnica de inhalación, considerar triple terapia inhalada (LAMA+LABA+CI), rehabilitación pulmonar y despistaje de comorbilidades.';
  } else if (total >= 21) {
    risk = 'Alto Impacto (21 - 30 puntos)';
    meaning = `Puntuación CAT = ${total}/40 puntos. Gran limitación para actividades diarias y fatiga frecuente.`;
    rec = 'Intensificar terapia broncodilatadora doble (LABA + LAMA), evaluar eosinófilos en sangre para corticoides inhalados y programa de rehabilitación respiratoria.';
  } else if (total >= 10) {
    risk = 'Impacto Medio (10 - 20 puntos)';
    meaning = `Puntuación CAT = ${total}/40 puntos. Impacto moderado (umbral GOLD ≥ 10 puntos).`;
    rec = 'Paciente sintomático según clasificación GOLD. Indicar monoterapia o doble terapia broncodilatadora.';
  }

  return {
    score: total,
    riskLevel: risk,
    clinicalMeaning: meaning,
    recommendation: rec,
    reference: 'Jones PW et al. Eur Respir J 2009; 34(3):648-654.'
  };
}

// 475: Clasificación GOLD 2024 de EPOC (Herramienta ABE)
export function calculateGoldClassification(params: {
  fev1Percent: number;
  mmrcOrCat: 'low' | 'high'; // low: mMRC 0-1 o CAT < 10; high: mMRC >=2 o CAT >= 10
  moderateExacerbations: number;
  hospitalExacerbations: number;
}): ScoreInterpretation {
  const { fev1Percent, mmrcOrCat, moderateExacerbations, hospitalExacerbations } = params;

  let goldGrade = 'GOLD 1';
  if (fev1Percent < 30) goldGrade = 'GOLD 4 (Muy Grave)';
  else if (fev1Percent < 50) goldGrade = 'GOLD 3 (Grave)';
  else if (fev1Percent < 80) goldGrade = 'GOLD 2 (Moderado)';
  else goldGrade = 'GOLD 1 (Leve)';

  const isExacerbator = hospitalExacerbations >= 1 || moderateExacerbations >= 2;

  let group = 'Grupo A';
  let rec = 'Iniciar un broncodilatador (LABA o LAMA). Promover cese tabáquico y actividad física.';
  let desc = 'Bajos síntomas y bajo riesgo de agudizaciones.';

  if (isExacerbator) {
    group = 'Grupo E';
    desc = 'Historial de exacerbaciones frecuentes o graves (independientemente del nivel de disnea).';
    rec = 'Terapia inicial preferida: LABA + LAMA. Considerar LABA + LAMA + CI (corticosteroide inhalado) si eosinófilos en sangre ≥ 300 cél/µL o antecedentes de asma coexistente.';
  } else if (mmrcOrCat === 'high') {
    group = 'Grupo B';
    desc = 'Altos síntomas (mMRC ≥ 2 o CAT ≥ 10) y bajo riesgo de agudizaciones (0-1 sin ingreso).';
    rec = 'Terapia inicial preferida según GOLD 2024: Combinación LABA + LAMA desde el inicio.';
  }

  return {
    score: `${goldGrade} - ${group}`,
    riskLevel: group === 'Grupo E' ? 'Grupo E (Alto Riesgo de Agudizaciones)' : (group === 'Grupo B' ? 'Grupo B (Alta Carga de Síntomas)' : 'Grupo A (Bajo Riesgo y Pocos Síntomas)'),
    clinicalMeaning: `Clasificación GOLD 2024: ${goldGrade}, ${group}. ${desc}`,
    recommendation: rec,
    reference: 'Global Strategy for the Diagnosis, Management, and Prevention of COPD (2024 Report).'
  };
}

// 476: PEF Porcentaje del Teórico
export function calculatePefPercent(params: {
  measuredPef: number; // L/min
  ageYears: number;
  heightCm: number;
  sex: 'male' | 'female';
}): ScoreInterpretation {
  const { measuredPef, ageYears, heightCm, sex } = params;
  let predicted = 0;
  if (sex === 'male') {
    predicted = ((heightCm - 100) * 5 + 175) - (0.45 * (ageYears - 25));
  } else {
    predicted = ((heightCm - 100) * 3.6 + 130) - (0.35 * (ageYears - 25));
  }
  predicted = Math.round(predicted);

  const percent = Math.round((measuredPef / predicted) * 100);

  let zone = 'Zona Verde (≥ 80% - Control Bueno)';
  let rec = 'Continuar con el plan de medicación de mantenimiento estándar.';
  if (percent < 50) {
    zone = 'Zona Roja (< 50% - Alerta Médica / Crisis Severa)';
    rec = 'Uso inmediato de broncodilatadores de rescate a dosis altas (SABA + SAMA) y corticoides sistémicos orales/IV. Acudir urgentemente a un centro de urgencias si no mejora en 15 minutos.';
  } else if (percent < 80) {
    zone = 'Zona Amarilla (50% - 79% - Precaución / Pérdida de Control)';
    rec = 'Aumentar dosis de inhalador de rescate y considerar ciclo corto de corticoides orales según el plan de acción de asma.';
  }

  return {
    score: `${percent}%`,
    riskLevel: zone,
    clinicalMeaning: `PEF medido: ${measuredPef} L/min | PEF predicho (teórico): ${predicted} L/min (${percent}% del valor predicho).`,
    recommendation: rec,
    reference: 'Nunn AJ, Gregg I. Br Med J 1989; Global Initiative for Asthma (GINA 2024).'
  };
}

// 477: Criterios de Light para Derrame Pleural
export function evaluateLightsCriteria(params: {
  pleuralProtein: number; // g/dL
  serumProtein: number; // g/dL
  pleuralLdh: number; // U/L
  serumLdh: number; // U/L
  serumLdhUln?: number; // Upper limit of normal, default 250 U/L
}): ScoreInterpretation {
  const { pleuralProtein, serumProtein, pleuralLdh, serumLdh, serumLdhUln = 250 } = params;

  const ratioProtein = Math.round((pleuralProtein / serumProtein) * 100) / 100;
  const ratioLdh = Math.round((pleuralLdh / serumLdh) * 100) / 100;
  const ldhTwoThirdsUln = (2 / 3) * serumLdhUln;

  const criterion1 = ratioProtein > 0.5;
  const criterion2 = ratioLdh > 0.6;
  const criterion3 = pleuralLdh > ldhTwoThirdsUln;

  const isExudate = criterion1 || criterion2 || criterion3;

  if (isExudate) {
    return {
      score: 'Exudado',
      riskLevel: 'Derrame Pleural de Tipo Exudativo',
      clinicalMeaning: `Cumple criterios de Light: Relación proteínas LP/Suero = ${ratioProtein} (>0.5: ${criterion1}), Relación LDH LP/Suero = ${ratioLdh} (>0.6: ${criterion2}), LDH LP = ${pleuralLdh} U/L (>2/3 LSN: ${criterion3}).`,
      recommendation: 'Indica alteración de la permeabilidad capilar o drenaje linfático pleural. Diagnósticos diferenciales clave: paraneumónico/empiema, neoplasia, tuberculosis, tromboembolismo pulmonar. Proceder a estudio citológico, microbiológico, glucosa y pH en líquido pleural.',
      reference: 'Light RW et al. Ann Intern Med 1972; 77(4):507-513.'
    };
  } else {
    return {
      score: 'Trasudado',
      riskLevel: 'Derrame Pleural de Tipo Trasudativo',
      clinicalMeaning: `No cumple ningún criterio de Light (Relación proteínas = ${ratioProtein} ≤ 0.5, Relación LDH = ${ratioLdh} ≤ 0.6, LDH pleural ≤ 2/3 LSN).`,
      recommendation: 'Causado por desbalance de presiones hidrostáticas u oncóticas con pleura intacta. Causas más frecuentes: insuficiencia cardíaca congestiva, cirrosis hepática con hidrotórax, síndrome nefrótico. Tratar la causa sistémica de base.',
      reference: 'Light RW et al. Ann Intern Med 1972; 77(4):507-513.'
    };
  }
}

// 478: Gradiente Albúmina Suero-Líquido Pleural
export function calculatePleuralAlbuminGradient(params: {
  serumAlbumin: number; // g/dL
  pleuralAlbumin: number; // g/dL
}): ScoreInterpretation {
  const { serumAlbumin, pleuralAlbumin } = params;
  const gradient = Math.round((serumAlbumin - pleuralAlbumin) * 10) / 10;

  if (gradient > 1.2) {
    return {
      score: `${gradient} g/dL`,
      riskLevel: 'Trasudado Reclasificado (Gradiente > 1.2 g/dL)',
      clinicalMeaning: `Gradiente Albúmina Suero - Pleura = ${gradient} g/dL (> 1.2 g/dL). Confirma trasudado falso-positivo por criterios de Light (habitualmente en pacientes bajo tratamiento con diuréticos).`,
      recommendation: 'Evita exploraciones invasivas innecesarias (toracoscopia/biopsia pleural). Ajustar tratamiento descongestivo de insuficiencia cardíaca o ascitis.',
      reference: 'Roth BJ et al. Arch Intern Med 1990; Bielsa S et al. Chest 2012; 141(3):739-745.'
    };
  } else {
    return {
      score: `${gradient} g/dL`,
      riskLevel: 'Exudado Verdadero Confirmado (Gradiente ≤ 1.2 g/dL)',
      clinicalMeaning: `Gradiente Albúmina Suero - Pleura = ${gradient} g/dL (≤ 1.2 g/dL). Concuerda con proceso inflamatorio, infeccioso o maligno en la cavidad pleural.`,
      recommendation: 'Completar estudio exhaustivo de causa exudativa.',
      reference: 'Roth BJ et al. Arch Intern Med 1990; 150(8):1685-1689.'
    };
  }
}

// 479: Índice de Horowitz (PaO2/FiO2 o Kirby Index)
export function calculateHorowitzIndex(params: {
  paO2: number; // mmHg
  fiO2DecimalOrPercent: number; // e.g. 0.40 o 40
}): ScoreInterpretation {
  const { paO2, fiO2DecimalOrPercent } = params;
  const fiO2 = fiO2DecimalOrPercent > 1 ? fiO2DecimalOrPercent / 100 : fiO2DecimalOrPercent;
  const ratio = Math.round(paO2 / fiO2);

  if (ratio <= 100) {
    return {
      score: ratio,
      riskLevel: 'SDRA Grave (PaO2/FiO2 ≤ 100 mmHg)',
      clinicalMeaning: `Índice de Horowitz = ${ratio} mmHg. Hipoxemia extrema refractaria, asociada a mortalidad hospitalaria ~45%.`,
      recommendation: 'Ventilación mecánica con protección pulmonar estricta (Vt 4-6 mL/kg peso ideal, Driving Pressure < 14 cmH2O), PEEP alta, posición en decúbito prono precoz (mínimo 16h/día), bloqueo neuromuscular continuo inicial y evaluación de ECMO veno-venoso.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  } else if (ratio <= 200) {
    return {
      score: ratio,
      riskLevel: 'SDRA Moderado (PaO2/FiO2 101 - 200 mmHg)',
      clinicalMeaning: `Índice de Horowitz = ${ratio} mmHg. Lesión alveolar difusa moderada, mortalidad ~32%.`,
      recommendation: 'Ventilación protectora (Vt 6 mL/kg peso ideal), titulación de PEEP media/alta y considerar prono si PaO2/FiO2 < 150 a pesar de optimización.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  } else if (ratio <= 300) {
    return {
      score: ratio,
      riskLevel: 'SDRA Leve (PaO2/FiO2 201 - 300 mmHg)',
      clinicalMeaning: `Índice de Horowitz = ${ratio} mmHg. Compromiso del intercambio gaseoso con PEEP ≥ 5 cmH2O, mortalidad ~27%.`,
      recommendation: 'Monitoreo estrecho del intercambio gaseoso, evitar sobrecarga de volumen y prevenir lesión pulmonar inducida por el ventilador (VILI).',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  } else {
    return {
      score: ratio,
      riskLevel: 'Intercambio Gaseoso Normal / No SDRA (> 300 mmHg)',
      clinicalMeaning: `Índice de Horowitz = ${ratio} mmHg. Oxigenación arterial dentro de límites normales.`,
      recommendation: 'Mantener parámetros ventilatorios estables y monitorizar evolución.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  }
}

// 480: Índice SaO2/FiO2 (Índice de Rice)
export function calculateRiceIndex(params: {
  spO2Percent: number; // %
  fiO2DecimalOrPercent: number;
}): ScoreInterpretation {
  const { spO2Percent, fiO2DecimalOrPercent } = params;
  const fiO2 = fiO2DecimalOrPercent > 1 ? fiO2DecimalOrPercent / 100 : fiO2DecimalOrPercent;
  const sfRatio = Math.round(spO2Percent / fiO2);

  let risk = 'Normal (S/F > 315)';
  let rec = 'Oxigenación no invasiva adecuada.';

  if (sfRatio <= 235) {
    risk = 'Equivalente a PaO2/FiO2 ≤ 200 (SDRA Moderado a Grave)';
    rec = 'Elevada probabilidad de hipoxemia severa. Confirmar con gasometría arterial y optimizar soporte oxigenatorio/ventilatorio.';
  } else if (sfRatio <= 315) {
    risk = 'Equivalente a PaO2/FiO2 ≤ 300 (SDRA Leve)';
    rec = 'Saturación comprometida para la fracción inspirada de oxígeno. Vigilancia estrecha de fatiga respiratoria.';
  }

  return {
    score: sfRatio,
    riskLevel: risk,
    clinicalMeaning: `Índice SpO2/FiO2 (Rice) = ${sfRatio}. Estimación no invasiva validada del intercambio gaseoso alveolar cuando no se dispone de gasometría arterial inmediata.`,
    recommendation: rec,
    reference: 'Rice TW et al. Chest 2007; 132(2):410-417.'
  };
}

// 481: Índice de Oxigenación (OI) Pediátrico y Neonatal
export function calculateOxygenationIndex(params: {
  meanAirwayPressure: number; // MAP en cmH2O
  fiO2Percent: number; // % (e.g. 50 para 50%)
  paO2: number; // mmHg
}): ScoreInterpretation {
  const { meanAirwayPressure, fiO2Percent, paO2 } = params;
  const oi = Math.round(((meanAirwayPressure * fiO2Percent) / paO2) * 10) / 10;

  let risk = 'Normal / Leve (OI < 8)';
  let rec = 'Soporte ventilatorio convencional según metas de oxigenación.';

  if (oi >= 16) {
    risk = 'PARDS Grave (OI ≥ 16) - Alto Riesgo de Falla';
    rec = 'Mortalidad pediátrica significativa (>30-40%). Considerar relajación neuromuscular, decúbito prono, ventilación de alta frecuencia oscilatoria (VAFO) y valorar ECMO si OI persiste ≥ 25-40.';
  } else if (oi >= 8) {
    risk = 'PARDS Moderado (8 ≤ OI < 16)';
    rec = 'Estrategia de protección pulmonar agresiva, titulación de PEEP y monitorización invasiva.';
  }

  return {
    score: oi,
    riskLevel: risk,
    clinicalMeaning: `Índice de Oxigenación (OI) = ${oi}. Medida estándar PALICC en falla respiratoria hipoxémica pediátrica/neonatal que pondera la presión media en la vía aérea.`,
    recommendation: rec,
    reference: 'PALICC Consensus Conference. Pediatr Crit Care Med 2015; 16(5):428-440.'
  };
}

// 482: Índice de Saturación de Oxígeno (OSI)
export function calculateOsiIndex(params: {
  meanAirwayPressure: number; // MAP cmH2O
  fiO2Percent: number;
  spO2: number; // % (óptimo ≤ 97%)
}): ScoreInterpretation {
  const { meanAirwayPressure, fiO2Percent, spO2 } = params;
  const osi = Math.round(((meanAirwayPressure * fiO2Percent) / spO2) * 10) / 10;

  let risk = 'Normal / PARDS Leve (OSI < 7.5)';
  let rec = 'Continuar titulación de parámetros ventilatorios.';

  if (osi >= 12.3) {
    risk = 'PARDS Grave No Invasivo (OSI ≥ 12.3)';
    rec = 'Correlato no invasivo de OI ≥ 16. Hipoxemia severa que requiere escalar cuidados intensivos.';
  } else if (osi >= 7.5) {
    risk = 'PARDS Moderado (7.5 ≤ OSI < 12.3)';
    rec = 'Correlato de OI 8-16. Optimizar reclutamiento alveolar y soporte ventilatorio.';
  }

  return {
    score: osi,
    riskLevel: risk,
    clinicalMeaning: `Índice OSI = ${osi}. Criterio no invasivo recomendado por PALICC cuando la SpO2 está en rango submáximo (≤ 97%).`,
    recommendation: rec,
    reference: 'Khemani RG et al. Intensive Care Med 2015; 41(11):1940-1948.'
  };
}

// 483: Definición de Berlín de SDRA
export function evaluateBerlinArds(params: {
  timingWithin7Days: boolean;
  bilateralOpacitiesXrayOrCt: boolean;
  notFullyExplainedByHeartFailure: boolean;
  peepCmH2O: number;
  paO2FiO2Ratio: number;
}): ScoreInterpretation {
  const { timingWithin7Days, bilateralOpacitiesXrayOrCt, notFullyExplainedByHeartFailure, peepCmH2O, paO2FiO2Ratio } = params;

  if (!timingWithin7Days || !bilateralOpacitiesXrayOrCt || !notFullyExplainedByHeartFailure || peepCmH2O < 5) {
    return {
      score: 'No cumple definición de Berlín',
      riskLevel: 'Criterios de Berlín Incompletos',
      clinicalMeaning: 'Para catalogar como SDRA se requiere inicio agudo (≤ 7 días), infiltrados bilaterales en Rx/TAC no atribuibles enteramente a falla cardíaca/sobrecarga, y PEEP ≥ 5 cmH2O.',
      recommendation: 'Reevaluar radiografía de tórax, ecocardiografía o verificar nivel de PEEP.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  }

  if (paO2FiO2Ratio <= 100) {
    return {
      score: 'SDRA Grave',
      riskLevel: 'SDRA Grave (PaO2/FiO2 ≤ 100 con PEEP ≥ 5)',
      clinicalMeaning: 'Compromiso pulmonar extremo. Mortalidad aproximada: 45%.',
      recommendation: 'Ventilación mecánica ultraprotectora (Vt 4-6 mL/kg de peso predicho), decúbito prono precoz prolongado y bloqueo neuromuscular.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  } else if (paO2FiO2Ratio <= 200) {
    return {
      score: 'SDRA Moderado',
      riskLevel: 'SDRA Moderado (PaO2/FiO2 101 - 200 con PEEP ≥ 5)',
      clinicalMeaning: 'Lesión pulmonar moderada. Mortalidad estimada: 32%.',
      recommendation: 'Ventilación protectora con Vt 6 mL/kg peso ideal, titulación de PEEP moderada-alta y valorar decúbito prono si PaO2/FiO2 < 150.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  } else {
    return {
      score: 'SDRA Leve',
      riskLevel: 'SDRA Leve (PaO2/FiO2 201 - 300 con PEEP ≥ 5)',
      clinicalMeaning: 'Lesión pulmonar leve. Mortalidad estimada: 27%.',
      recommendation: 'Ventilación protectora, evitar barotrauma y sobrecarga hídrica.',
      reference: 'ARDS Definition Task Force. JAMA 2012; 307(23):2526-2533.'
    };
  }
}

// 484: Driving Pressure (Presión de Conducción Alveolar)
export function calculateDrivingPressure(params: {
  plateauPressureCmH2O: number; // Pplat
  totalPeepCmH2O: number; // PEEP total
}): ScoreInterpretation {
  const { plateauPressureCmH2O, totalPeepCmH2O } = params;
  const deltaP = plateauPressureCmH2O - totalPeepCmH2O;

  if (deltaP > 14) {
    return {
      score: `${deltaP} cmH2O`,
      riskLevel: 'Driving Pressure Elevada (> 14 cmH2O) - Alto Riesgo de VILI',
      clinicalMeaning: `ΔP = ${deltaP} cmH2O. Supera el umbral de seguridad de Amato et al. Indica deformación cíclica alveolar excesiva (stress/strain) y se asocia a incremento significativo en la mortalidad hospitalaria.`,
      recommendation: 'Ajustar parámetros ventilatorios inmediatamente: reducir volumen tidal (hacia 4-5 mL/kg de peso ideal) o titular PEEP para mejorar la distensibilidad del parénquima funcional ("baby lung").',
      reference: 'Amato MB et al. N Engl J Med 2015; 372(8):747-755.'
    };
  } else {
    return {
      score: `${deltaP} cmH2O`,
      riskLevel: 'Driving Pressure Segura (≤ 14 cmH2O)',
      clinicalMeaning: `ΔP = ${deltaP} cmH2O. Dentro del rango fisiológico seguro de ventilación protectora.`,
      recommendation: 'Mantener parámetros actuales vigilando variaciones con cambios en la posición o compliancia.',
      reference: 'Amato MB et al. N Engl J Med 2015; 372(8):747-755.'
    };
  }
}

// 485: Compliance Pulmonar Estática (C_stat)
export function calculateStaticCompliance(params: {
  tidalVolumeMl: number;
  plateauPressureCmH2O: number;
  totalPeepCmH2O: number;
}): ScoreInterpretation {
  const { tidalVolumeMl, plateauPressureCmH2O, totalPeepCmH2O } = params;
  const drivingP = plateauPressureCmH2O - totalPeepCmH2O;
  if (drivingP <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Pplat debe ser estrictamente mayor a PEEP.',
      recommendation: 'Realice pausa inspiratoria correcta.',
      reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation.'
    };
  }
  const cstat = Math.round((tidalVolumeMl / drivingP) * 10) / 10;

  let risk = 'Normal (50 - 80 mL/cmH2O)';
  let rec = 'Mecánica elástica del sistema respiratorio conservada.';

  if (cstat < 30) {
    risk = 'Compliancia Severamente Disminuida (< 30 mL/cmH2O)';
    rec = 'Pulmón rígido característico de SDRA avanzado, fibrosis pulmonar o hipertensión intraabdominal. Extremar protección pulmonar.';
  } else if (cstat < 50) {
    risk = 'Compliancia Moderadamente Disminuida (30 - 49 mL/cmH2O)';
    rec = 'Pérdida de volumen pulmonar aireado. Descartar atelectasias, edema o neumotórax.';
  }

  return {
    score: `${cstat} mL/cmH2O`,
    riskLevel: risk,
    clinicalMeaning: `C_stat = ${cstat} mL/cmH2O (Vt ${tidalVolumeMl} mL / ΔP ${drivingP} cmH2O). Refleja la distensibilidad elástica combinada del parénquima pulmonar y la caja torácica.`,
    recommendation: rec,
    reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation. 3rd ed.'
  };
}

// 486: Compliance Pulmonar Dinámica (C_dyn)
export function calculateDynamicCompliance(params: {
  tidalVolumeMl: number;
  peakPressureCmH2O: number;
  totalPeepCmH2O: number;
}): ScoreInterpretation {
  const { tidalVolumeMl, peakPressureCmH2O, totalPeepCmH2O } = params;
  const delta = peakPressureCmH2O - totalPeepCmH2O;
  if (delta <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'Ppeak debe ser mayor a PEEP.',
      recommendation: 'Verifique los valores del ventilador.',
      reference: 'Tobin MJ. Principles of Mechanical Ventilation.'
    };
  }
  const cdyn = Math.round((tidalVolumeMl / delta) * 10) / 10;

  return {
    score: `${cdyn} mL/cmH2O`,
    riskLevel: cdyn < 30 ? 'Muy Disminuida' : (cdyn < 40 ? 'Baja' : 'Adecuada'),
    clinicalMeaning: `C_dyn = ${cdyn} mL/cmH2O. Influenciada tanto por la compliancia estática como por la resistencia friccional al flujo aéreo.`,
    recommendation: 'Si C_dyn cae pero C_stat se mantiene estable, el problema primario es aumento de resistencia en la vía aérea (broncoespasmo, secreciones, acodamiento del TET).',
    reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation.'
  };
}

// 487: Resistencia de la Vía Aérea (R_aw)
export function calculateAirwayResistance(params: {
  peakPressureCmH2O: number; // Ppeak
  plateauPressureCmH2O: number; // Pplat
  inspiratoryFlowLitersMin: number; // L/min (habitualmente 60 L/min = 1.0 L/s)
}): ScoreInterpretation {
  const { peakPressureCmH2O, plateauPressureCmH2O, inspiratoryFlowLitersMin } = params;
  const flowLitersSec = inspiratoryFlowLitersMin / 60;
  if (flowLitersSec <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'El flujo inspiratorio debe ser mayor a 0.',
      recommendation: 'Ingrese el flujo del ventilador en L/min.',
      reference: 'Tobin MJ. Principles of Mechanical Ventilation.'
    };
  }
  const raw = Math.round(((peakPressureCmH2O - plateauPressureCmH2O) / flowLitersSec) * 10) / 10;

  if (raw > 15) {
    return {
      score: `${raw} cmH2O/(L/s)`,
      riskLevel: 'Resistencia Severamente Elevada (> 15 cmH2O/L/s)',
      clinicalMeaning: `R_aw = ${raw} cmH2O/(L/s) (Gradiente Ppeak - Pplat = ${peakPressureCmH2O - plateauPressureCmH2O} cmH2O). Marcada oposición friccional al flujo aéreo.`,
      recommendation: 'Identificar causa inmediatamente: broncoespasmo severo (administrar broncodilatadores inhalados), secreciones endotraqueales abundantes (aspiración), tubo endotraqueal acodado/mordido o de calibre insuficiente.',
      reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation.'
    };
  } else if (raw > 10) {
    return {
      score: `${raw} cmH2O/(L/s)`,
      riskLevel: 'Resistencia Moderadamente Elevada (10 - 15 cmH2O/L/s)',
      clinicalMeaning: `R_aw = ${raw} cmH2O/(L/s). Resistencia superior al valor basal habitual en paciente intubado.`,
      recommendation: 'Aspirar secreciones y vigilar respuesta al tratamiento.',
      reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation.'
    };
  } else {
    return {
      score: `${raw} cmH2O/(L/s)`,
      riskLevel: 'Resistencia Normal en Paciente Intubado (≤ 10 cmH2O/L/s)',
      clinicalMeaning: `R_aw = ${raw} cmH2O/(L/s). Flujo aéreo sin obstrucción resistiva significativa.`,
      recommendation: 'Parámetros resistivos adecuados.',
      reference: 'Tobin MJ. Principles and Practice of Mechanical Ventilation.'
    };
  }
}

// 488: RSBI (Tobin Index de Destete)
export function calculateRsbi(params: {
  respiratoryRate: number; // rpm
  tidalVolumeLiters: number; // Litros (e.g. 0.40 para 400 mL)
}): ScoreInterpretation {
  const { respiratoryRate, tidalVolumeLiters } = params;
  if (!tidalVolumeLiters || tidalVolumeLiters <= 0) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'El volumen corriente debe ser mayor a 0 L.',
      recommendation: 'Ingrese el volumen en litros.',
      reference: 'Yang KL, Tobin MJ. N Engl J Med 1991.'
    };
  }
  const rsbi = Math.round(respiratoryRate / tidalVolumeLiters);

  if (rsbi < 105) {
    return {
      score: rsbi,
      riskLevel: 'RSBI Favorable para Extubación (< 105 respiraciones/min/L)',
      clinicalMeaning: `Índice de Tobin = ${rsbi}. Patrón respiratorio adecuado durante prueba de ventilación espontánea (PVE). Alta probabilidad de éxito del destete ventilatorio (valor predictivo ~80%).`,
      recommendation: 'Si el paciente mantiene reflejo de tos adecuado, bajo volumen de secreciones y estabilidad gasométrica/hemodinámica, proceder a extubación programada.',
      reference: 'Yang KL, Tobin MJ. N Engl J Med 1991; 324(21):1445-1450.'
    };
  } else {
    return {
      score: rsbi,
      riskLevel: 'RSBI Desfavorable (≥ 105 respiraciones/min/L) - Alto Riesgo de Fracaso',
      clinicalMeaning: `Índice de Tobin = ${rsbi}. Patrón taquipneico superficial ineficaz, indicativo de fatiga inminente de la musculatura inspiratoria.`,
      recommendation: 'Detener prueba de respiración espontánea y reconectar a ventilador asistido. Identificar y corregir causa: debilidad muscular/polineuropatía de paciente crítico, sobrecarga de volumen, broncoespasmo, anemia o alcalosis metabólica.',
      reference: 'Yang KL, Tobin MJ. N Engl J Med 1991; 324(21):1445-1450.'
    };
  }
}

// 489: Ventilación Minuto y Ventilación Alveolar Efectiva
export function calculateVentilationVolumes(params: {
  respiratoryRate: number; // rpm
  tidalVolumeMl: number; // mL
  patientWeightKg: number; // kg
}): ScoreInterpretation {
  const { respiratoryRate, tidalVolumeMl, patientWeightKg } = params;
  const minuteVentilationL = Math.round((respiratoryRate * tidalVolumeMl) / 100) / 10;
  // Estimated anatomical dead space: ~ 2.2 mL/kg
  const anatomicalDeadSpaceMl = Math.round(patientWeightKg * 2.2);
  const effectiveAlveolarVentilationL = Math.max(0, Math.round((respiratoryRate * (tidalVolumeMl - anatomicalDeadSpaceMl)) / 100) / 10);

  return {
    score: `${minuteVentilationL} L/min (Alveolar: ${effectiveAlveolarVentilationL} L/min)`,
    riskLevel: minuteVentilationL > 10 ? 'Hiperventilación / Alto Trabajo Respiratorio' : (minuteVentilationL < 5 ? 'Hipoventilación' : 'Ventilación Minuto Normal'),
    clinicalMeaning: `Ventilación Minuto (VE) = ${minuteVentilationL} L/min | Espacio muerto anatómico estimado = ${anatomicalDeadSpaceMl} mL | Ventilación Alveolar Efectiva (VA) = ${effectiveAlveolarVentilationL} L/min.`,
    recommendation: 'Ajustar frecuencia o Vt si PaCO2 se encuentra fuera de objetivo.',
    reference: 'West JB. Respiratory Physiology: The Essentials. 10th ed.'
  };
}

// 490: Fracción de Espacio Muerto Fisiológico (Vd/Vt - Enghoff-Bohr)
export function calculateDeadSpaceFraction(params: {
  paCO2: number; // mmHg
  peCO2MixedExpired: number; // mmHg (PeCO2)
}): ScoreInterpretation {
  const { paCO2, peCO2MixedExpired } = params;
  if (!paCO2 || paCO2 <= peCO2MixedExpired) {
    return {
      score: 'N/A',
      riskLevel: 'Inválido',
      clinicalMeaning: 'PaCO2 debe ser mayor que PeCO2.',
      recommendation: 'Compruebe la calibración del capnógrafo y la muestra de gasometría arterial.',
      reference: 'Enghoff H. 1938; Nuckton TJ et al. N Engl J Med 2002.'
    };
  }
  const vdVt = Math.round(((paCO2 - peCO2MixedExpired) / paCO2) * 100) / 100;

  let risk = 'Normal (0.20 - 0.35)';
  let rec = 'Eficiencia ventilatoria normal.';

  if (vdVt >= 0.60) {
    risk = 'Espacio Muerto Marcada y Críticamente Aumentado (Vd/Vt ≥ 0.60)';
    rec = 'Predictor independiente potente de mortalidad en SDRA. Refleja pérdida masiva de perfusión microvascular alveolar (trombosis microvascular / hipoperfusión).';
  } else if (vdVt > 0.40) {
    risk = 'Espacio Muerto Aumentado (0.40 - 0.59)';
    rec = 'Fracción importante del volumen corriente se destina a ventilar alvéolos no perfundidos (desperdicio ventilatorio).';
  }

  return {
    score: vdVt,
    riskLevel: risk,
    clinicalMeaning: `Vd/Vt = ${vdVt} (${Math.round(vdVt * 100)}% del volumen corriente). Ecuación modificada de Bohr-Enghoff.`,
    recommendation: rec,
    reference: 'Nuckton TJ et al. N Engl J Med 2002; 346(17):1281-1286.'
  };
}

// 491: Ecuación del Aire Alveolar (PAO2 y Gradiente A-a)
export function calculateAlveolarGasEquation(params: {
  fiO2Percent: number; // % (e.g. 21 para aire ambiente)
  paCO2: number; // mmHg
  paO2: number; // mmHg
  patmPressureMmHg?: number; // default 760 mmHg
  respiratoryQuotientR?: number; // default 0.8
}): ScoreInterpretation {
  const { fiO2Percent, paCO2, paO2, patmPressureMmHg = 760, respiratoryQuotientR = 0.8 } = params;
  const fiO2 = fiO2Percent / 100;
  const paO2Alveolar = (patmPressureMmHg - 47) * fiO2 - (paCO2 / respiratoryQuotientR);
  const roundedAlveolar = Math.round(paO2Alveolar * 10) / 10;
  const aaGradient = Math.round((roundedAlveolar - paO2) * 10) / 10;

  let risk = 'Gradiente A-a Fisiológico / Normal';
  let rec = 'Hipoxemia explicada exclusivamente por hipoventilación alveolar pura o FiO2 baja (altura).';

  if (aaGradient > 20) {
    risk = 'Gradiente A-a Aumentado (Falla del Intercambio Pulmonar)';
    rec = 'Indica patología parenquimatosa o vascular pulmonar intrínseca: alteración V/Q, shunt intrapulmonar o defecto de difusión alveolo-capilar (neumonía, TEP, SDRA, edema pulmonar).';
  }

  return {
    score: `P(A-a)O2: ${aaGradient} mmHg (PAO2: ${roundedAlveolar} mmHg)`,
    riskLevel: risk,
    clinicalMeaning: `Presión Alveolar de O2 (PAO2) calculada = ${roundedAlveolar} mmHg | PaO2 arterial medida = ${paO2} mmHg | Gradiente Alvéolo-Arterial = ${aaGradient} mmHg.`,
    recommendation: rec,
    reference: 'West JB. Respiratory Physiology: The Essentials.'
  };
}

// 492: Escala de Somnolencia de Epworth (ESS)
export function calculateEpworthSleepiness(scores: number[]): ScoreInterpretation {
  const total = scores.reduce((sum, s) => sum + s, 0);

  let risk = 'Normal (0 - 10 puntos)';
  let rec = 'Somnolencia diurna dentro de los límites fisiológicos.';

  if (total >= 18) {
    risk = 'Somnolencia Diurna Severa (18 - 24 puntos)';
    rec = 'Alta sospecha de Síndrome de Apnea-Hipopnea del Sueño (SAHOS) severo o narcolepsia. Indicación formal de polisomnografía diagnóstica nocturna de urgencia y advertencia de riesgo para conducir.';
  } else if (total >= 15) {
    risk = 'Somnolencia Diurna Moderada (15 - 17 puntos)';
    rec = 'Derivar a unidad de medicina del sueño para estudio polisomnográfico.';
  } else if (total >= 11) {
    risk = 'Somnolencia Diurna Leve (11 - 14 puntos)';
    rec = 'Higiene del sueño, descartar fármacos sedantes y revaluar.';
  }

  return {
    score: `${total}/24`,
    riskLevel: risk,
    clinicalMeaning: `Puntaje Epworth = ${total} puntos en 8 situaciones cotidianas de somnolencia.`,
    recommendation: rec,
    reference: 'Johns MW. Sleep 1991; 14(6):540-545.'
  };
}

// 493: Score CPIS (Clinical Pulmonary Infection Score)
export function calculateCpisScore(params: {
  temperatureScore: number; // 0, 1, 2
  wbcScore: number; // 0, 1, 2
  secretionsScore: number; // 0, 1, 2
  pao2Fio2Score: number; // 0 o 2
  radiographScore: number; // 0, 1, 2
  microbiologyScore: number; // 0, 1, 2
}): ScoreInterpretation {
  const total = Object.values(params).reduce((a, b) => a + b, 0);

  if (total > 6) {
    return {
      score: total,
      riskLevel: 'Alta Probabilidad de NAVM (CPIS > 6)',
      clinicalMeaning: `Puntaje CPIS = ${total}/12 puntos. Diagnóstico altamente probable de Neumonía Asociada a la Ventilación Mecánica (NAVM).`,
      recommendation: 'Iniciar tratamiento antimicrobiano empírico dirigido de amplio espectro, recolectar muestra de aspirado endotraqueal cuantitativo o lavado broncoalveolar (LBA) y optimizar medidas de prevención de paquete NAVM.',
      reference: 'Pugin J et al. Am Rev Respir Dis 1991; Singh N et al. Am J Respir Crit Care Med 2000.'
    };
  } else {
    return {
      score: total,
      riskLevel: 'Baja Probabilidad de NAVM (CPIS ≤ 6)',
      clinicalMeaning: `Puntaje CPIS = ${total}/12 puntos. No alcanza criterios estándar de sospecha de NAVM activa.`,
      recommendation: 'Si se había iniciado antibioticoterapia empírica previa, considerar desescalamiento o suspensión segura a las 72h si los cultivos resultan negativos.',
      reference: 'Singh N et al. Am J Respir Crit Care Med 2000; 162(2):505-511.'
    };
  }
}

// 494: Murray Lung Injury Score (LIS)
export function calculateMurrayScore(params: {
  xrayQuadrantsScore: number; // 0-4
  pao2Fio2Score: number; // 0-4
  peepScore: number; // 0-4
  complianceScore: number; // 0-4
}): ScoreInterpretation {
  const sum = params.xrayQuadrantsScore + params.pao2Fio2Score + params.peepScore + params.complianceScore;
  const mean = Math.round((sum / 4) * 10) / 10;

  let risk = 'Sin Daño Pulmonar (LIS = 0)';
  let rec = 'Mecánica y oxigenación normales.';

  if (mean > 2.5) {
    risk = 'Daño Pulmonar Severo / SDRA Grave (LIS > 2.5)';
    rec = 'Criterio clásico de Murray para severidad extrema en SDRA. Indicación de escalar soporte a decúbito prono, bloqueo neuromuscular continuo y cribado para oxigenación por membrana extracorpórea (ECMO veno-venoso).';
  } else if (mean >= 0.1) {
    risk = 'Daño Pulmonar Leve a Moderado (LIS 0.1 - 2.5)';
    rec = 'Estrategia ventilatoria protectora estándar con monitorización de mecánica ventilatoria.';
  }

  return {
    score: mean,
    riskLevel: risk,
    clinicalMeaning: `Puntaje de Murray (LIS) = ${mean}/4.0 (Suma total = ${sum}/16 puntos).`,
    recommendation: rec,
    reference: 'Murray JF et al. Am Rev Respir Dis 1988; 138(3):720-723.'
  };
}

// 495: HACOR Score (Fracaso de VMNI en Hipoxemia)
export function calculateHacorScore(params: {
  heartRate: number; // bpm
  ph: number;
  gcs: number;
  pao2Fio2: number;
  respiratoryRate: number; // rpm
}): ScoreInterpretation {
  const { heartRate, ph, gcs, pao2Fio2, respiratoryRate } = params;

  let score = 0;
  // Heart rate
  if (heartRate >= 121) score += 1;

  // Acidosis pH
  if (ph < 7.25) score += 4;
  else if (ph <= 7.29) score += 3;
  else if (ph <= 7.34) score += 2;

  // Consciousness GCS
  if (gcs <= 10) score += 10;
  else if (gcs <= 12) score += 5;
  else if (gcs <= 14) score += 2;

  // Oxygenation PaO2/FiO2
  if (pao2Fio2 <= 100) score += 6;
  else if (pao2Fio2 <= 150) score += 5;
  else if (pao2Fio2 <= 200) score += 3;
  else if (pao2Fio2 <= 250) score += 2;

  // Respiratory rate
  if (respiratoryRate >= 45) score += 4;
  else if (respiratoryRate >= 40) score += 3;
  else if (respiratoryRate >= 35) score += 2;
  else if (respiratoryRate >= 30) score += 1;

  if (score > 5) {
    return {
      score,
      riskLevel: 'Alto Riesgo de Fracaso de VMNI (HACOR > 5: > 80% fracaso)',
      clinicalMeaning: `Puntaje HACOR = ${score} puntos. Probabilidad muy elevada de fracaso de la ventilación mecánica no invasiva e intubación orotraqueal tardía asociada a mayor mortalidad.`,
      recommendation: 'Intubación orotraqueal precoz y conexión a ventilación mecánica invasiva sin demoras.',
      reference: 'Duan J et al. Intensive Care Med 2017; 43(2):192-199.'
    };
  } else {
    return {
      score,
      riskLevel: 'Bajo Riesgo de Fracaso de VMNI (HACOR ≤ 5)',
      clinicalMeaning: `Puntaje HACOR = ${score} puntos. Buena respuesta inicial y tolerancia al soporte no invasivo a la 1ª-2ª hora.`,
      recommendation: 'Continuar prueba de VMNI con monitorización estricta continua de signos vitales y gasometría.',
      reference: 'Duan J et al. Intensive Care Med 2017; 43(2):192-199.'
    };
  }
}

// 496: Conversión SpO2/FiO2 a PaO2/FiO2
export function convertSpo2Fio2ToPao2Fio2(params: {
  spO2Percent: number; // 75 - 97%
  fiO2DecimalOrPercent: number;
}): ScoreInterpretation {
  const { spO2Percent, fiO2DecimalOrPercent } = params;
  const fiO2 = fiO2DecimalOrPercent > 1 ? fiO2DecimalOrPercent / 100 : fiO2DecimalOrPercent;
  const sf = spO2Percent / fiO2;

  // Linear / Severinghaus-Ellis model: eP/F = 0.73 * (S/F) + 21
  const estimatedPf = Math.round(0.73 * sf + 21);
  const estimatedPaO2 = Math.round(estimatedPf * fiO2);

  return {
    score: `PaO2/FiO2 Estimado: ~${estimatedPf} mmHg`,
    riskLevel: estimatedPf <= 100 ? 'SDRA Grave Estimado' : (estimatedPf <= 200 ? 'SDRA Moderado Estimado' : (estimatedPf <= 300 ? 'SDRA Leve Estimado' : 'Oxigenación Estimada Normal')),
    clinicalMeaning: `SpO2/FiO2 = ${Math.round(sf)} -> PaO2/FiO2 estimado = ~${estimatedPf} mmHg (PaO2 aproximada ~${estimatedPaO2} mmHg).`,
    recommendation: 'Válido para saturaciones submáximas (≤ 97%). En saturaciones de 99-100% la curva de disociación de la hemoglobina se aplana y la estimación pierde precisión.',
    reference: 'Ellis SC et al. Crit Care Med 1989; Bilan N et al. J Trop Pediatr 2010; 56(4):272-275.'
  };
}

// 497: Contenido Arterial de Oxígeno (CaO2) y Transporte (DO2)
export function calculateCao2AndDo2(params: {
  hemoglobinGDl: number;
  saO2Percent: number;
  paO2MmHg: number;
  cardiacOutputLMin?: number;
}): ScoreInterpretation {
  const { hemoglobinGDl, saO2Percent, paO2MmHg, cardiacOutputLMin = 5.0 } = params;
  // CaO2 = (1.34 * Hb * SaO2/100) + (0.0031 * PaO2)
  const boundO2 = 1.34 * hemoglobinGDl * (saO2Percent / 100);
  const dissolvedO2 = 0.0031 * paO2MmHg;
  const caO2 = Math.round((boundO2 + dissolvedO2) * 10) / 10;

  // DO2 = CO * CaO2 * 10 (mL O2/min)
  const dO2 = Math.round(cardiacOutputLMin * caO2 * 10);

  return {
    score: `CaO2: ${caO2} mL/dL | DO2: ${dO2} mL/min`,
    riskLevel: caO2 < 14 ? 'Contenido Arterial Críticamente Bajo (Hipoxia Anémica/Hipoxémica)' : 'Contenido Adecuado',
    clinicalMeaning: `CaO2 = ${caO2} mL O2 por 100 mL de sangre (Ligado a Hb: ${Math.round(boundO2 * 10) / 10} mL/dL, Disuelto: ${Math.round(dissolvedO2 * 100) / 100} mL/dL). Transporte global sistémico de O2 (DO2) = ${dO2} mL/min (Gasto Cardíaco: ${cardiacOutputLMin} L/min).`,
    recommendation: caO2 < 14
      ? 'Optimizar transporte tisular: transfundir concentrado de hematíes si Hb < 7-8 g/dL, elevar SaO2 y evaluar soporte inotrópico si gasto cardíaco insuficiente.'
      : 'Transporte de oxígeno adecuado.',
    reference: "Nunn's Applied Respiratory Physiology. 8th ed."
  };
}
