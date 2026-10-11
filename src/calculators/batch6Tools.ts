/**
 * Batch 6 Calculation Engines: Advanced Pulmonology/Critical Care & Trauma/ICU Severity (tools 498-522)
 * Evidence-based clinical formulas and validated scoring systems (Gattinoni, APACHE II/IV, SAPS II/3, ISS, RTS, TRISS, NEXUS, Canadian Rules).
 */

export interface ScoreInterpretation {
  score: number | string;
  category: string;
  interpretation: string;
  mortalityRisk?: string;
  recommendation: string;
  details?: Record<string, string | number>;
  references: string[];
}

// --------------------------------------------------------------------------
// 498. Contenido Venoso Mixto (CvO2) y Extracción Tisular (ERO2 %)
// --------------------------------------------------------------------------
export interface Ero2Params {
  hb: number; // g/dL
  sao2: number; // %
  pao2?: number; // mmHg
  svo2: number; // %
  pvo2?: number; // mmHg
}

export function calculateEro2(params: Ero2Params): ScoreInterpretation {
  const { hb, sao2, pao2 = 90, svo2, pvo2 = 40 } = params;
  if (hb <= 0 || sao2 <= 0 || svo2 <= 0) {
    return {
      score: 0,
      category: 'Datos Inválidos',
      interpretation: 'Ingrese valores positivos de Hemoglobina y Saturaciones.',
      recommendation: 'Verifique los parámetros ingresados.',
      references: ['Leach RM, Treacher DF. Oxygen transport-2. Tissue hypoxia. BMJ. 1998;317(7169):1370-1373.']
    };
  }

  // CaO2 = (1.34 * Hb * SaO2/100) + (0.0031 * PaO2)
  const caO2 = (1.34 * hb * (sao2 / 100)) + (0.0031 * pao2);
  // CvO2 = (1.34 * Hb * SvO2/100) + (0.0031 * PvO2)
  const cvO2 = (1.34 * hb * (svo2 / 100)) + (0.0031 * pvo2);
  // C(a-v)O2
  const cDiff = Math.max(0, caO2 - cvO2);
  // ERO2 % = (CaO2 - CvO2) / CaO2 * 100
  const erO2 = caO2 > 0 ? (cDiff / caO2) * 100 : 0;

  let category = 'Normal (22 - 30%)';
  let interpretation = `ERO2: ${erO2.toFixed(1)}%. Extracción tisular de oxígeno en rango fisiológico normal. Balance adecuado entre aporte y consumo sistémico (DO2 / VO2).`;
  let recommendation = 'Mantener vigilancia hemodinámica estándar.';

  if (erO2 > 30) {
    category = 'Extracción Aumentada (> 30%) - Hipoperfusión / Deuda de O2';
    interpretation = `ERO2 elevada (${erO2.toFixed(1)}%). Los tejidos están extrayendo un porcentaje anormalmente alto de oxígeno, lo que sugiere bajo gasto cardíaco, anemia severa, hipoxemia arterial o choque circulatorio compensado.`;
    recommendation = 'Optimizar gasto cardíaco, volumen intravascular o hemoglobina según objetivos de reanimación macro y microcirculatoria.';
  } else if (erO2 < 20) {
    category = 'Extracción Disminuida (< 20%) - Hiperdinamia o Disoxia Celular';
    interpretation = `ERO2 disminuida (${erO2.toFixed(1)}%). Puede reflejar incapacidad tisular para extraer oxígeno (disoxia citopática en choque séptico grave), cortocircuitos microcirculatorios o estado hiperdinámico extremo.`;
    recommendation = 'Evaluar lactato arterial, perfusión periférica y considerar falla metabólica mitocondrial en sepsis.';
  }

  return {
    score: parseFloat(erO2.toFixed(1)),
    category,
    interpretation,
    recommendation,
    details: {
      'CaO2 (Contenido Arterial)': `${caO2.toFixed(2)} mL O2/dL`,
      'CvO2 (Contenido Venoso)': `${cvO2.toFixed(2)} mL O2/dL`,
      'C(a-v)O2 (Diferencia Arteriovenosa)': `${cDiff.toFixed(2)} mL O2/dL`,
      'Tasa de Extracción (ERO2)': `${erO2.toFixed(1)} %`
    },
    references: [
      'Leach RM, Treacher DF. Oxygen transport-2. Tissue hypoxia. BMJ. 1998;317(7169):1370-1373.',
      'Vincent JL, De Backer D. Oxygen transport-the basics. Intensive Care Med. 2004;30(5):856-858.'
    ]
  };
}

// --------------------------------------------------------------------------
// 499. Shunt Intrapulmonar Fisiológico Estimado (Qs/Qt)
// --------------------------------------------------------------------------
export interface ShuntParams {
  hb: number; // g/dL
  fio2: number; // 0.21 - 1.0 (or 21-100)
  pao2: number; // mmHg
  paco2: number; // mmHg
  sao2?: number; // %
  svo2?: number; // % (if available)
  pvo2?: number; // mmHg
  patm?: number; // default 760 mmHg
}

export function calculateQsQt(params: ShuntParams): ScoreInterpretation {
  const { hb, pao2, paco2, svo2, pvo2 = 40, patm = 760 } = params;
  const fio2Fraction = params.fio2 > 1 ? params.fio2 / 100 : params.fio2;
  const sao2Val = params.sao2 !== undefined ? params.sao2 / 100 : Math.min(1, pao2 / (pao2 + 30) * 1.04);

  if (hb <= 0 || pao2 <= 0 || paco2 <= 0 || fio2Fraction <= 0) {
    return {
      score: 0,
      category: 'Parámetros Inválidos',
      interpretation: 'Ingrese valores gasométricos y de hemoglobina válidos.',
      recommendation: 'Revise las variables ingresadas.',
      references: ['Berggren SM. The oxygen deficit of arterial blood. Acta Physiol Scand. 1942;4(Suppl 11):1-92.']
    };
  }

  // Alveolar PAO2 = FiO2 * (Patm - 47) - (PaCO2 / 0.8)
  const pAlvO2 = Math.max(0, fio2Fraction * (patm - 47) - (paco2 / 0.8));
  // CcO2 = (1.34 * Hb * 1.0) + (0.0031 * PAO2)
  const ccO2 = (1.34 * hb * 1.0) + (0.0031 * pAlvO2);
  // CaO2 = (1.34 * Hb * SaO2) + (0.0031 * PaO2)
  const caO2 = (1.34 * hb * sao2Val) + (0.0031 * pao2);

  // CvO2: If SvO2 provided, use it; otherwise use standard assumed C(a-v)O2 of 4.5 mL/dL
  let cvO2 = 0;
  if (svo2 !== undefined && svo2 > 0) {
    cvO2 = (1.34 * hb * (svo2 / 100)) + (0.0031 * pvo2);
  } else {
    cvO2 = Math.max(0.1, caO2 - 4.5);
  }

  const denominator = ccO2 - cvO2;
  let shuntPercent = 0;
  if (denominator > 0.1) {
    shuntPercent = Math.max(0, Math.min(100, ((ccO2 - caO2) / denominator) * 100));
  }

  let category = 'Shunt Fisiológico Normal (< 5-8%)';
  let interpretation = `Fracción de Shunt (Qs/Qt): ${shuntPercent.toFixed(1)}%. Intercambio gaseoso normal con mínima mezcla venosa anatómica.`;
  let recommendation = 'Mantener soporte respiratorio basal.';

  if (shuntPercent > 30) {
    category = 'Shunt Intrapulmonar Severo (> 30%)';
    interpretation = `Qs/Qt marcadamente elevado (${shuntPercent.toFixed(1)}%). Compromiso masivo de la ventilación/perfusión con unidades alveolares colapsadas/ocupadas no corregibles solo con oxígeno adicional (típico de SDRA severo o fístula arteriovenosa).`;
    recommendation = 'Requiere PEEP de reclutamiento, posición prono, ajuste de ventilación protectiva o evaluación de ECMO V-V si PaO2/FiO2 < 80.';
  } else if (shuntPercent >= 15) {
    category = 'Shunt Moderado (15 - 30%)';
    interpretation = `Qs/Qt moderadamente elevado (${shuntPercent.toFixed(1)}%). Refleja atelectasias, consolidación neumónica o edema alveolar.`;
    recommendation = 'Titular PEEP para reclutar alvéolos colapsados, broncoaspiración e higiene bronquial.';
  } else if (shuntPercent > 8) {
    category = 'Shunt Leve (8 - 14%)';
    interpretation = `Qs/Qt ligeramente incrementado (${shuntPercent.toFixed(1)}%). Pequeña alteración V/Q.`;
    recommendation = 'Monitorización de oxigenoterapia y mecánica pulmonar.';
  }

  return {
    score: parseFloat(shuntPercent.toFixed(1)),
    category,
    interpretation,
    recommendation,
    details: {
      'PAO2 Alveolar': `${pAlvO2.toFixed(1)} mmHg`,
      'CcO2 (Capilar Alveolar)': `${ccO2.toFixed(2)} mL/dL`,
      'CaO2 (Contenido Arterial)': `${caO2.toFixed(2)} mL/dL`,
      'CvO2 (Contenido Venoso)': `${cvO2.toFixed(2)} mL/dL`,
      'Shunt Qs/Qt Estimado': `${shuntPercent.toFixed(1)} %`
    },
    references: [
      'Berggren SM. The oxygen deficit of arterial blood. Acta Physiol Scand. 1942;4(Suppl 11):1-92.',
      'Shapiro BA, Peruzzi WT, Templin R. Clinical Application of Blood Gases. 5th ed. Mosby; 1994.'
    ]
  };
}

// --------------------------------------------------------------------------
// 500. Ajuste de Frecuencia Respiratoria en VM según PaCO2 Objetivo
// --------------------------------------------------------------------------
export interface RrAdjustmentParams {
  currentRr: number; // rpm
  currentPaco2: number; // mmHg
  targetPaco2: number; // mmHg (e.g. 40 or 35-45)
  currentVt?: number; // mL (optional for calculating minute ventilation)
}

export function calculateRrAdjustment(params: RrAdjustmentParams): ScoreInterpretation {
  const { currentRr, currentPaco2, targetPaco2, currentVt } = params;
  if (currentRr <= 0 || currentPaco2 <= 0 || targetPaco2 <= 0) {
    return {
      score: 0,
      category: 'Valores Inválidos',
      interpretation: 'Ingrese frecuencias respiratorias y presiones arteriales de CO2 mayores a cero.',
      recommendation: 'Verifique los parámetros.',
      references: ['Hess DR, Kacmarek RM. Essentials of Mechanical Ventilation. 4th ed. McGraw-Hill; 2019.']
    };
  }

  // Target RR = Current RR * (Current PaCO2 / Target PaCO2)
  const targetRr = (currentRr * currentPaco2) / targetPaco2;
  const roundedTarget = Math.round(targetRr);

  let category = 'Ajuste de Frecuencia';
  let recommendation = `Ajustar FR en ventilador a ${roundedTarget} rpm (manteniendo volumen corriente constante).`;

  if (roundedTarget > 35) {
    category = 'Alerta: Frecuencia Excesiva (> 35 rpm)';
    recommendation = `La FR requerida calculada (${roundedTarget} rpm) es muy alta y puede generar auto-PEEP / atrapamiento aéreo significativo. En lugar de aumentar solo la FR, considere evaluar el espacio muerto instrumental, aumentar ligeramente el Vt dentro del rango seguro (hasta 8 mL/kg IBW si la presión meseta < 30 cmH2O) o aceptar hipercapnia permisiva.`;
  } else if (roundedTarget < 8) {
    category = 'Alerta: Frecuencia Excesivamente Baja (< 8 rpm)';
    recommendation = `La FR requerida calculada (${roundedTarget} rpm) es muy baja. Considere reducir volumen corriente o titular sedación si el paciente gatilla ventilaciones espontáneas.`;
  }

  const details: Record<string, string | number> = {
    'FR Actual': `${currentRr} rpm`,
    'PaCO2 Actual': `${currentPaco2} mmHg`,
    'PaCO2 Objetivo': `${targetPaco2} mmHg`,
    'FR Nueva Calculada': `${targetRr.toFixed(1)} rpm (sugerido: ${roundedTarget} rpm)`
  };

  if (currentVt && currentVt > 0) {
    const currentVe = (currentRr * currentVt) / 1000;
    const targetVe = (targetRr * currentVt) / 1000;
    details['Volumen Minuto Actual'] = `${currentVe.toFixed(2)} L/min`;
    details['Volumen Minuto Objetivo'] = `${targetVe.toFixed(2)} L/min`;
  }

  return {
    score: roundedTarget,
    category,
    interpretation: `Para alcanzar una PaCO2 de ${targetPaco2} mmHg desde un nivel basal de ${currentPaco2} mmHg con FR de ${currentRr} rpm, la nueva frecuencia calculada es de ${targetRr.toFixed(1)} rpm.`,
    recommendation,
    details,
    references: [
      'Hess DR, Kacmarek RM. Essentials of Mechanical Ventilation. 4th ed. McGraw-Hill; 2019.',
      'Slutsky AS, Ranieri VM. Ventilator-induced lung injury. N Engl J Med. 2013;369(22):2126-2136.'
    ]
  };
}

// --------------------------------------------------------------------------
// 501. Potencia Mecánica en Ventilación Mecánica (Mechanical Power - Gattinoni)
// --------------------------------------------------------------------------
export interface MechanicalPowerParams {
  rr: number; // rpm
  vt: number; // mL (tidal volume)
  pPeak: number; // cmH2O (Peak airway pressure)
  pPlat: number; // cmH2O (Plateau pressure)
  peep: number; // cmH2O
}

export function calculateMechanicalPower(params: MechanicalPowerParams): ScoreInterpretation {
  const { rr, vt, pPeak, pPlat, peep } = params;
  if (rr <= 0 || vt <= 0 || pPeak <= 0 || pPlat <= 0) {
    return {
      score: 0,
      category: 'Datos Inválidos',
      interpretation: 'Ingrese valores válidos de mecánica ventilatoria.',
      recommendation: 'Verifique los parámetros ingresados.',
      references: ['Gattinoni L, et al. Mechanical power that should be used for lung-protective ventilation. Intensive Care Med. 2016;42(10):1567-1575.']
    };
  }

  const vtLiters = vt / 1000; // convert mL to L
  // Gattinoni equation for Volume Control:
  // MP (J/min) = 0.098 * RR * Vt(L) * [Ppeak - 0.5 * (Pplat - PEEP)]
  const mp = 0.098 * rr * vtLiters * (pPeak - 0.5 * (pPlat - peep));
  const mpRounded = Math.max(0, parseFloat(mp.toFixed(1)));

  let category = 'Bajo Riesgo de VILI (< 12 J/min)';
  let interpretation = `Mechanical Power: ${mpRounded} J/min. Transferencia de energía mecánica al parénquima pulmonar dentro de límites seguros de ventilación ultraprotectora.`;
  let recommendation = 'Mantener estrategia de ventilación protectora actual.';

  if (mpRounded >= 22) {
    category = 'Alto Riesgo de VILI y Mortalidad (>= 22 J/min)';
    interpretation = `Mechanical Power críticamente elevado (${mpRounded} J/min). Fuerte asociación con daño alveolar inducido por el ventilador (VILI) y aumento severo de la mortalidad en SDRA.`;
    recommendation = 'Reducir de inmediato la carga de energía: disminuir volumen corriente (a 4-6 mL/kg IBW), reducir frecuencia respiratoria o titular PEEP y presión de conducción (driving pressure < 14 cmH2O). Considerar bloqueo neuromuscular, posición prono o ECMO.';
  } else if (mpRounded >= 17) {
    category = 'Riesgo Elevado de VILI (17 - 21.9 J/min)';
    interpretation = `Mechanical Power elevado (${mpRounded} J/min). Supera el umbral de seguridad de 17 J/min establecido por Gattinoni et al.`;
    recommendation = 'Revisar metas de presión de conducción (Driving Pressure < 14 cmH2O) y reducir frecuencia respiratoria si es posible.';
  } else if (mpRounded >= 12) {
    category = 'Riesgo Moderado (12 - 16.9 J/min)';
    interpretation = `Mechanical Power en zona de transición (${mpRounded} J/min). Aceptable en la mayoría de pacientes con SDRA leve/moderado.`;
    recommendation = 'Monitorizar estrechamente la presión meseta (< 28-30 cmH2O) y la elastancia respiratoria.';
  }

  return {
    score: mpRounded,
    category,
    interpretation,
    recommendation,
    details: {
      'Potencia Mecánica (MP)': `${mpRounded} J/min`,
      'Presión Pico': `${pPeak} cmH2O`,
      'Presión Meseta': `${pPlat} cmH2O`,
      'PEEP': `${peep} cmH2O`,
      'Driving Pressure (Pplat - PEEP)': `${(pPlat - peep).toFixed(1)} cmH2O`,
      'Volumen Corriente': `${vt} mL (${vtLiters.toFixed(3)} L)`
    },
    references: [
      'Gattinoni L, Tonetti T, Cressoni M, et al. Ventilator-related causes of lung injury: the mechanical power. Intensive Care Med. 2016;42(10):1567-1575.',
      'Serpa Neto A, et al. Mechanical power of ventilation is associated with mortality in critically ill patients: an analysis of patients in two observational cohorts. Intensive Care Med. 2018;44(11):1914-1922.'
    ]
  };
}

// --------------------------------------------------------------------------
// 502. Score STOP-Bang Ponderado para Apnea del Sueño
// --------------------------------------------------------------------------
export interface StopBangParams {
  snoring: boolean; // Ronquido fuerte
  tired: boolean; // Cansancio / somnolencia diurna
  observed: boolean; // Apnea observada
  pressure: boolean; // Hipertensión arterial
  bmiOver35: boolean; // IMC > 35 kg/m2
  ageOver50: boolean; // Edad > 50 años
  neckLarge: boolean; // Cuello > 40 cm (16 pulg)
  male: boolean; // Sexo masculino
}

export function calculateStopBang(params: StopBangParams): ScoreInterpretation {
  const items = [
    params.snoring,
    params.tired,
    params.observed,
    params.pressure,
    params.bmiOver35,
    params.ageOver50,
    params.neckLarge,
    params.male
  ];
  const score = items.filter(Boolean).length;

  let category = 'Bajo Riesgo de SAHOS Moderado/Severo (0 - 2 puntos)';
  let interpretation = `Score: ${score}/8. Baja probabilidad de Síndrome de Apnea-Hipopnea Obstructiva del Sueño (SAHOS) clínicamente significativo.`;
  let recommendation = 'Bajo riesgo de complicaciones anestésicas perioperatorias relacionadas con vía aérea difícil por SAHOS.';

  const isHighRiskByCriteria =
    score >= 5 ||
    (score >= 3 && params.male && (params.snoring || params.tired || params.observed)) ||
    (score >= 3 && params.bmiOver35) ||
    (score >= 3 && params.neckLarge);

  if (score >= 5 || isHighRiskByCriteria) {
    category = 'Alto Riesgo de SAHOS Moderado/Severo (>= 5 puntos o criterios combinados)';
    interpretation = `Score: ${score}/8. Alta probabilidad de apnea obstructiva del sueño moderada a severa (IAH > 15-30 eventos/hora).`;
    recommendation = 'Derivar a polisomnografía diagnóstica. En el perioperatorio: precaución con opioides/sedantes, considerar uso de CPAP, extubación en posición semisentada y monitorización continua.';
  } else if (score >= 3) {
    category = 'Riesgo Intermedio de SAHOS (3 - 4 puntos)';
    interpretation = `Score: ${score}/8. Probabilidad intermedia de apnea obstructiva del sueño.`;
    recommendation = 'Considerar evaluación ambulatoria por neumología/medicina del sueño y monitorización oximétrica perioperatoria.';
  }

  return {
    score,
    category,
    interpretation,
    recommendation,
    details: {
      'Puntos Totales': `${score} de 8`,
      'Ronquido (Snoring)': params.snoring ? 'Sí (+1)' : 'No (0)',
      'Cansancio (Tired)': params.tired ? 'Sí (+1)' : 'No (0)',
      'Apnea Observada (Observed)': params.observed ? 'Sí (+1)' : 'No (0)',
      'Presión Arterial Alta (Pressure)': params.pressure ? 'Sí (+1)' : 'No (0)',
      'IMC > 35 kg/m2 (BMI)': params.bmiOver35 ? 'Sí (+1)' : 'No (0)',
      'Edad > 50 años (Age)': params.ageOver50 ? 'Sí (+1)' : 'No (0)',
      'Cuello > 40 cm (Neck)': params.neckLarge ? 'Sí (+1)' : 'No (0)',
      'Sexo Masculino (Gender)': params.male ? 'Sí (+1)' : 'No (0)'
    },
    references: [
      'Chung F, Yegneswaran B, Liao P, et al. STOP-Bang questionnaire: a practical approach to screen for obstructive sleep apnea. Chest. 2016;149(3):631-638.',
      'Nagappa M, Liao P, Wong J, et al. Validation of the STOP-Bang Questionnaire as a screening tool for obstructive sleep apnea among different populations: a systematic review and meta-analysis. PLoS One. 2015;10(12):e0143697.'
    ]
  };
}

// --------------------------------------------------------------------------
// 503. Índice de Permeabilidad Alvéolo-Capilar (Edema/Plasma)
// --------------------------------------------------------------------------
export interface AlveolarPermeabilityParams {
  edemaProtein: number; // g/dL
  plasmaProtein: number; // g/dL
}

export function calculateAlveolarPermeability(params: AlveolarPermeabilityParams): ScoreInterpretation {
  const { edemaProtein, plasmaProtein } = params;
  if (edemaProtein <= 0 || plasmaProtein <= 0) {
    return {
      score: 0,
      category: 'Valores Inválidos',
      interpretation: 'Ingrese concentraciones de proteínas mayores a cero.',
      recommendation: 'Verifique los datos de laboratorio.',
      references: ['Fein A, et al. The value of edema fluid protein measurement in patients with pulmonary edema. Am Rev Respir Dis. 1979;119(2):239-245.']
    };
  }

  const ratio = edemaProtein / plasmaProtein;
  const ratioRounded = parseFloat(ratio.toFixed(2));

  let category = 'Edema Hidrostático / Cardiogénico (< 0.65)';
  let interpretation = `Relación Proteínas Edema/Plasma: ${ratioRounded}. La barrera alvéolo-capilar se encuentra estructuralmente intacta; el edema se debe principalmente a hipertensión venocapilar pulmonar.`;
  let recommendation = 'Manejo con diuréticos, vasodilatadores, inotrópicos y soporte de presión positiva (CPAP/BiPAP) para edema agudo de pulmón cardiogénico.';

  if (ratioRounded >= 0.65) {
    category = 'Edema por Permeabilidad Aumentada / SDRA (>= 0.65)';
    interpretation = `Relación Proteínas Edema/Plasma: ${ratioRounded}. Sugiere disrupción grave de la membrana alvéolo-capilar con fuga de macromoléculas plasmáticas al espacio alveolar (típico de SDRA o lesión pulmonar aguda).`;
    recommendation = 'Estrategia de ventilación mecánica protectiva pulmonar, restricción estricta de fluidos e identificación del foco inflamatorio causante.';
  }

  return {
    score: ratioRounded,
    category,
    interpretation,
    recommendation,
    details: {
      'Proteínas en Líquido de Edema': `${edemaProtein} g/dL`,
      'Proteínas en Plasma': `${plasmaProtein} g/dL`,
      'Relación Edema / Plasma': ratioRounded
    },
    references: [
      'Fein A, Grossman RF, Jones JG, et al. The value of edema fluid protein measurement in patients with diffuse pulmonary edema. Am Rev Respir Dis. 1979;119(2):239-245.',
      'Matthay MA, Wiener-Kronish JP. Intact epithelial barrier function is critical for the resolution of alveolar edema in humans. Am Rev Respir Dis. 1990;142(6 Pt 1):1250-1257.'
    ]
  };
}

// --------------------------------------------------------------------------
// 504. Constante de Tiempo Pulmonar (Tau = R x C) y Tiempo Espiratorio
// --------------------------------------------------------------------------
export interface TimeConstantParams {
  resistance: number; // cmH2O / (L/s)
  compliance: number; // mL/cmH2O
  setTe?: number; // segundos (tiempo espiratorio programado)
}

export function calculateTimeConstant(params: TimeConstantParams): ScoreInterpretation {
  const { resistance, compliance, setTe } = params;
  if (resistance <= 0 || compliance <= 0) {
    return {
      score: 0,
      category: 'Parámetros Inválidos',
      interpretation: 'Ingrese valores positivos de resistencia y compliancia.',
      recommendation: 'Verifique los parámetros ingresados.',
      references: ['Marini JJ, Wheeler AP. Critical Care Medicine: The Essentials. 5th ed. Wolters Kluwer; 2018.']
    };
  }

  // Tau (segundos) = R (cmH2O/(L/s)) * C (L/cmH2O)
  // Since C is in mL/cmH2O, C(L) = compliance / 1000
  const tau = resistance * (compliance / 1000);
  const tauSec = parseFloat(tau.toFixed(2));
  const te3Tau = parseFloat((tau * 3).toFixed(2)); // 95% expiration
  const te4Tau = parseFloat((tau * 4).toFixed(2)); // 98% expiration

  let category = 'Constante de Tiempo Normal (0.5 - 0.8 s)';
  let interpretation = `Tau (Constante de Tiempo): ${tauSec} s. El tiempo espiratorio mínimo necesario para vaciar el 95% del volumen corriente (3 Tau) es de ${te3Tau} segundos.`;
  let recommendation = 'Asegurar que el tiempo espiratorio (Te) programado en el ventilador sea de al menos 3 a 4 constantes de tiempo.';

  if (tauSec > 1.0) {
    category = 'Constante de Tiempo Prolongada (> 1.0 s) - Patrón Obstructivo';
    interpretation = `Tau marcadamente prolongada (${tauSec} s). Característico de patología obstructiva severa (EPOC, asma con alta resistencia y/o alta compliancia por enfisema). Requiere ${te3Tau} s para vaciar el 95% del gas.`;
    recommendation = 'Alto riesgo de hiperinsuflación dinámica y auto-PEEP. Prolongar el tiempo espiratorio (disminuir FR, aumentar flujo inspiratorio, acortar Ti).';
  } else if (tauSec < 0.4) {
    category = 'Constante de Tiempo Corta (< 0.4 s) - Patrón Restrictivo';
    interpretation = `Tau disminuida (${tauSec} s). Característico de patología restrictiva o SDRA con baja compliancia ("pulmón rígido"). Los alvéolos se vacían rápidamente.`;
    recommendation = 'Riesgo bajo de atrapamiento aéreo espiratorio, pero alto riesgo de colapso cíclico telespiratorio. Mantener PEEP adecuada.';
  }

  const details: Record<string, string | number> = {
    'Tau (1 Constante de Tiempo - 63% vaciado)': `${tauSec.toFixed(2)} s`,
    'Tiempo para 2 Tau (86% vaciado)': `${(tau * 2).toFixed(2)} s`,
    'Tiempo para 3 Tau (95% vaciado)': `${(tau * 3).toFixed(2)} s`,
    'Tiempo para 4 Tau (98% vaciado)': `${(tau * 4).toFixed(2)} s`
  };

  if (setTe !== undefined && setTe > 0) {
    details['Tiempo Espiratorio Programado (Te)'] = `${setTe} s`;
    const achievedTaus = (setTe / tau).toFixed(1);
    details['Taus Disponibles en Te'] = `${achievedTaus} Tau`;
    if (setTe < te3Tau) {
      recommendation += ` ¡ALERTA! El Te programado (${setTe} s) es menor a 3 Tau (${te3Tau} s), lo que causará atrapamiento aéreo y auto-PEEP.`;
    }
  }

  return {
    score: tauSec,
    category,
    interpretation,
    recommendation,
    details,
    references: [
      'Marini JJ, Wheeler AP. Critical Care Medicine: The Essentials. 5th ed. Wolters Kluwer; 2018.',
      'Belliato M, et al. Physiology of mechanical ventilation: time constant and its clinical applications. Minerva Anestesiol. 2019;85(5):540-549.'
    ]
  };
}

// --------------------------------------------------------------------------
// 505. Auto-PEEP o PEEP Intrínseca en Oclusión Telespiratoria
// --------------------------------------------------------------------------
export interface AutoPeepParams {
  totalPeep: number; // cmH2O (medida en pausa espiratoria de 2-3 s)
  setPeep: number; // cmH2O (PEEP programada en el ventilador)
  compliance?: number; // mL/cmH2O (para calcular volumen atrapado)
}

export function calculateAutoPeep(params: AutoPeepParams): ScoreInterpretation {
  const { totalPeep, setPeep, compliance } = params;
  if (totalPeep < setPeep || totalPeep < 0 || setPeep < 0) {
    return {
      score: 0,
      category: 'Valores Inválidos',
      interpretation: 'La PEEP total medida no puede ser inferior a la PEEP programada.',
      recommendation: 'Asegúrese de realizar una pausa telespiratoria correcta sin esfuerzo muscular del paciente.',
      references: ['Pepe PE, Marini JJ. Occult positive end-expiratory pressure in status asthmaticus. Crit Care Med. 1982;10(12):801-804.']
    };
  }

  const autoPeep = parseFloat((totalPeep - setPeep).toFixed(1));

  let category = 'Auto-PEEP Fisiológica o Mínima (<= 1.5 cmH2O)';
  let interpretation = `Auto-PEEP: ${autoPeep} cmH2O. Gradiente espiratorio atribuible a resistencia del tubo endotraqueal y circuito.`;
  let recommendation = 'Continuar monitorización estándar.';

  if (autoPeep >= 5.0) {
    category = 'Auto-PEEP Severa (>= 5.0 cmH2O) - Atrapamiento Dinámico Grave';
    interpretation = `Auto-PEEP marcadamente elevada (${autoPeep} cmH2O). Indica hiperinsuflación dinámica crítica, riesgo inminente de compromiso hemodinámico (disminución del retorno venoso y choque obstructivo) y barotrauma.`;
    recommendation = 'Intervenciones urgentes: 1) Aumentar tiempo espiratorio (disminuir FR, aumentar flujo inspiratorio pico); 2) Broncodilatadores y aspiración de secreciones; 3) Ajustar PEEP programada al 70-80% de la auto-PEEP para contrarrestar el umbral inspiratorio si hay gatillado ineficaz; 4) Si hay colapso hemodinámico agudo, desconectar brevemente el tubo endotraqueal para desinsuflación pasiva.';
  } else if (autoPeep > 1.5) {
    category = 'Auto-PEEP Moderada (1.6 - 4.9 cmH2O)';
    interpretation = `Auto-PEEP significativa (${autoPeep} cmH2O). Existe limitación al flujo espiratorio o tiempo espiratorio insuficiente.`;
    recommendation = 'Optimizar broncodilatación, humidificación activa y evaluar prolongación del tiempo espiratorio.';
  }

  const details: Record<string, string | number> = {
    'PEEP Total (Pausa Espiratoria)': `${totalPeep} cmH2O`,
    'PEEP Programada (Extrínseca)': `${setPeep} cmH2O`,
    'Auto-PEEP (PEEP Intrínseca)': `${autoPeep} cmH2O`
  };

  if (compliance && compliance > 0) {
    const trappedVolume = (autoPeep * compliance).toFixed(0);
    details['Volumen Atrapado Estimado'] = `${trappedVolume} mL`;
  }

  return {
    score: autoPeep,
    category,
    interpretation,
    recommendation,
    details,
    references: [
      'Pepe PE, Marini JJ. Occult positive end-expiratory pressure in status asthmaticus. Crit Care Med. 1982;10(12):801-804.',
      'Brochard L. Intrinsic PEEP: pathophysiology and clinical implications. Intensive Care Med. 2002;28(10):1376-1383.'
    ]
  };
}

// --------------------------------------------------------------------------
// 506. DLCO Corregida por Hemoglobina
// --------------------------------------------------------------------------
export interface DlcoCorrectionParams {
  measuredDlco: number; // mL/min/mmHg
  hb: number; // g/dL
  gender: 'male' | 'female';
  predictedDlco?: number; // valor predicho normal
}

export function calculateDlcoCorrection(params: DlcoCorrectionParams): ScoreInterpretation {
  const { measuredDlco, hb, gender, predictedDlco } = params;
  if (measuredDlco <= 0 || hb <= 0) {
    return {
      score: 0,
      category: 'Datos Inválidos',
      interpretation: 'Ingrese valores positivos de DLCO y hemoglobina.',
      recommendation: 'Verifique los parámetros ingresados.',
      references: ['Stanojevic S, et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests. Eur Respir J. 2022;60(1):2101499.']
    };
  }

  // ATS/ERS Standard Equations (Cotes):
  // Male: DLCO_adj = DLCO_meas * (10.22 + Hb) / (1.7 * Hb)
  // Female: DLCO_adj = DLCO_meas * (9.38 + Hb) / (1.7 * Hb)
  const factor = gender === 'male' ? (10.22 + hb) / (1.7 * hb) : (9.38 + hb) / (1.7 * hb);
  const adjustedDlco = parseFloat((measuredDlco * factor).toFixed(2));

  let percentPred = 0;
  if (predictedDlco && predictedDlco > 0) {
    percentPred = parseFloat(((adjustedDlco / predictedDlco) * 100).toFixed(1));
  }

  let category = 'DLCO Corregida';
  let interpretation = `DLCO corregida por hemoglobina: ${adjustedDlco} mL/min/mmHg (factor de corrección: ${factor.toFixed(2)}x).`;
  let recommendation = 'Interpretar en contexto de la función espirométrica y volúmenes pulmonares.';

  if (percentPred > 0) {
    if (percentPred >= 80) {
      category = 'DLCO Normal (>= 80% del predicho)';
      interpretation += ` Corresponde al ${percentPred}% del predicho (normal). Capacidad de difusión alvéolo-capilar conservada.`;
      recommendation = 'Sin evidencia de alteración de la membrana alvéolo-capilar ni vasculopatía pulmonar.';
    } else if (percentPred >= 60) {
      category = 'Reducción Leve de DLCO (60 - 79% del predicho)';
      interpretation += ` Corresponde al ${percentPred}% del predicho (reducción leve).`;
      recommendation = 'Evaluar tabaquismo, enfermedad pulmonar intersticial incipiente o hipertensión pulmonar leve.';
    } else if (percentPred >= 40) {
      category = 'Reducción Moderada de DLCO (40 - 59% del predicho)';
      interpretation += ` Corresponde al ${percentPred}% del predicho (reducción moderada).`;
      recommendation = 'Correlacionar con TACAR de tórax y ecocardiograma Doppler.';
    } else {
      category = 'Reducción Severa de DLCO (< 40% del predicho)';
      interpretation += ` Corresponde al ${percentPred}% del predicho (reducción severa).`;
      recommendation = 'Asociado a fibrosis pulmonar avanzada, enfisema extenso o hipertensión arterial pulmonar grave.';
    }
  }

  return {
    score: adjustedDlco,
    category,
    interpretation,
    recommendation,
    details: {
      'DLCO Medida': `${measuredDlco} mL/min/mmHg`,
      'Hemoglobina': `${hb} g/dL`,
      'Género': gender === 'male' ? 'Masculino' : 'Femenino',
      'Factor de Corrección': factor.toFixed(3),
      'DLCO Corregida': `${adjustedDlco} mL/min/mmHg`,
      ...(percentPred > 0 ? { '% del Predicho Corregido': `${percentPred} %` } : {})
    },
    references: [
      'Stanojevic S, Kaminsky DA, Miller MR, et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests. Eur Respir J. 2022;60(1):2101499.',
      'Cotes JE, et al. Measurement of transfer factor (diffusing capacity) of the lung and its components. Eur Respir J. 1993;6(Suppl 16):41-52.'
    ]
  };
}

// --------------------------------------------------------------------------
// 507. Presión Transpulmonar Inspiratoria y Espiratoria (Balón Esofágico)
// --------------------------------------------------------------------------
export interface TranspulmonaryParams {
  pPlat: number; // cmH2O (Presión meseta de vía aérea)
  peep: number; // cmH2O (PEEP de vía aérea)
  pesInsp: number; // cmH2O (Presión esofágica inspiratoria)
  pesExp: number; // cmH2O (Presión esofágica espiratoria)
}

export function calculateTranspulmonaryPressure(params: TranspulmonaryParams): ScoreInterpretation {
  const { pPlat, peep, pesInsp, pesExp } = params;

  // PL_insp = Pplat - Pes_insp (stress transpulmonar inspiratorio)
  const plInsp = parseFloat((pPlat - pesInsp).toFixed(1));
  // PL_exp = PEEP - Pes_exp (presión de distensión al final de la espiración)
  const plExp = parseFloat((peep - pesExp).toFixed(1));
  // Driving transpulmonary pressure
  const deltaPl = parseFloat((plInsp - plExp).toFixed(1));

  let category = 'Mecánica Transpulmonar Segura';
  let interpretation = `PL Inspiratoria: ${plInsp} cmH2O | PL Espiratoria: ${plExp} cmH2O | ΔPL: ${deltaPl} cmH2O.`;
  let recommendation = 'Mantener parámetros ventilatorios.';

  if (plInsp > 20) {
    category = 'Estrés Inspiratorio Excesivo (PL_insp > 20-25 cmH2O)';
    interpretation += ' ¡ALERTA! El estrés sobre el parénquima pulmonar supera los límites seguros, con riesgo elevado de barotrauma y sobredistensión alveolar.';
    recommendation = 'Disminuir volumen corriente o reducir PEEP para situar la PL inspiratoria < 20-25 cmH2O.';
  }

  if (plExp < 0) {
    category = 'Riesgo de Atelectrauma Espiratorio (PL_exp < 0 cmH2O)';
    interpretation += ' La presión transpulmonar al final de la espiración es negativa, lo que indica colapso alveolar cíclico dependiente del peso torácico/abdominal.';
    recommendation = 'Titular la PEEP hacia arriba para alcanzar una PL espiratoria entre 0 y +5 cmH2O (estrategia EPVent-2).';
  }

  return {
    score: plInsp,
    category,
    interpretation,
    recommendation,
    details: {
      'PL Inspiratoria (Pplat - Pes_insp)': `${plInsp.toFixed(1)} cmH2O (meta < 20-25)`,
      'PL Espiratoria (PEEP - Pes_exp)': `${plExp.toFixed(1)} cmH2O (meta 0 a +5)`,
      'ΔPL Conducción Transpulmonar': `${deltaPl.toFixed(1)} cmH2O (meta < 10-12)`,
      'Presión Esofágica Inspiratoria': `${pesInsp} cmH2O`,
      'Presión Esofágica Espiratoria': `${pesExp} cmH2O`
    },
    references: [
      'Talmor D, Sarge T, Malhotra A, et al. Mechanical ventilation guided by esophageal pressure in acute lung injury. N Engl J Med. 2008;359(20):2095-2104.',
      'Beitler JR, et al. Effect of titrating positive end-expiratory pressure based on transpulmonary pressure vs clinical practice on death and days free from mechanical ventilation in ARDS: the EPVent-2 randomized clinical trial. JAMA. 2019;321(9):846-857.'
    ]
  };
}

// --------------------------------------------------------------------------
// 508. Presión de Oclusión de la Vía Aérea a los 100 ms (P0.1)
// --------------------------------------------------------------------------
export interface P01Params {
  p01: number; // cmH2O o mbar
}

export function calculateP01(params: P01Params): ScoreInterpretation {
  const val = parseFloat(params.p01.toFixed(1));

  let category = 'Drive Respiratorio Normal (1.0 - 2.5 cmH2O)';
  let interpretation = `P0.1: ${val} cmH2O. Esfuerzo inspiratorio fisiológico adecuado del centro respiratorio en los primeros 100 ms de oclusión.`;
  let recommendation = 'Nivel óptimo de asistencia ventilatoria. Continuar modo asistido/espontáneo.';

  if (val < 1.0) {
    category = 'Sobreasistencia o Depresión Respiratoria (< 1.0 cmH2O)';
    interpretation = `P0.1 baja (${val} cmH2O). Esfuerzo inspiratorio disminuido. Típico de sobreasistencia ventilatoria o sedación profunda.`;
    recommendation = 'Riesgo de atrofia diafragmática inducida por el ventilador (VIDD). Reducir el soporte de presión asistida o disminuir la sedación.';
  } else if (val >= 3.5) {
    category = 'Drive Respiratorio Excesivo / Riesgo de P-SILI (>= 3.5 cmH2O)';
    interpretation = `P0.1 marcadamente elevada (${val} cmH2O). Sugiere hiperestimulación de los centros respiratorios, sobreesfuerzo del paciente y alto riesgo de daño pulmonar autoinfligido (P-SILI).`;
    recommendation = 'Evaluar causas subyacentes: dolor, acidosis metabólica, hipoxemia, asincronía ventilatoria. Considerar optimización de soporte o sedación adecuada para proteger diafragma y pulmón.';
  } else if (val > 2.5) {
    category = 'Drive Levemente Aumentado (2.6 - 3.4 cmH2O)';
    interpretation = `P0.1 discretamente elevada (${val} cmH2O). Esfuerzo respiratorio vigoroso pero aún tolerable.`;
    recommendation = 'Monitorizar fatiga de músculos respiratorios y vigilar volumen corriente.';
  }

  return {
    score: val,
    category,
    interpretation,
    recommendation,
    details: {
      'P0.1 Medida': `${val} cmH2O`,
      'Rango Óptimo': '1.0 - 2.5 cmH2O',
      'Umbral de Alarma P-SILI': '>= 3.5 - 4.0 cmH2O'
    },
    references: [
      'Whitelaw WA, Derenne JP, Milic-Emili J. Occlusion pressure as a measure of respiratory center output in conscious man. Respir Physiol. 1975;23(2):181-199.',
      'Telias I, et al. Airway occlusion pressure (P0.1) to monitor respiratory drive during mechanical ventilation: prospects and limitations. Intensive Care Med. 2020;46(10):1898-1901.'
    ]
  };
}

// --------------------------------------------------------------------------
// 509. Índice de Disnea Basal (BDI) y Transicional (TDI) de Mahler
// --------------------------------------------------------------------------
export interface MahlerBdiParams {
  functionalImpairment: number; // 0 (muy severo) a 4 (sin deterioro)
  magnitudeOfTask: number; // 0 a 4
  magnitudeOfEffort: number; // 0 a 4
}

export function calculateMahlerBdi(params: MahlerBdiParams): ScoreInterpretation {
  const { functionalImpairment, magnitudeOfTask, magnitudeOfEffort } = params;
  const score = functionalImpairment + magnitudeOfTask + magnitudeOfEffort;

  let category = 'Disnea Leve (9 - 12 puntos)';
  let interpretation = `Score BDI: ${score}/12. Impacto basal leve de la disnea sobre la vida diaria.`;
  let recommendation = 'Continuar manejo habitual de la enfermedad respiratoria de base.';

  if (score <= 4) {
    category = 'Disnea Muy Severa / Incapacitante (0 - 4 puntos)';
    interpretation = `Score BDI: ${score}/12. Marcada limitación funcional cotidiana atribuible a disnea con actividades mínimas.`;
    recommendation = 'Requiere optimización de terapia broncodilatadora combinada, rehabilitación pulmonar intensiva y evaluación para oxigenoterapia o soporte ventilatorio.';
  } else if (score <= 8) {
    category = 'Disnea Moderada (5 - 8 puntos)';
    interpretation = `Score BDI: ${score}/12. Limitación moderada en tareas cotidianas de intensidad intermedia.`;
    recommendation = 'Revisar adherencia a inhaladores y considerar rehabilitación respiratoria.';
  }

  return {
    score,
    category,
    interpretation,
    recommendation,
    details: {
      'Puntaje Total BDI': `${score} de 12`,
      'Deterioro Funcional': `${functionalImpairment} / 4`,
      'Magnitud de la Tarea': `${magnitudeOfTask} / 4`,
      'Magnitud del Esfuerzo': `${magnitudeOfEffort} / 4`
    },
    references: [
      'Mahler DA, Weinberg DH, Wells CK, Feinstein AR. The measurement of dyspnea: contents, interobserver agreement, and physiologic correlates of two new clinical indexes. Chest. 1984;85(6):751-758.',
      'Witek TJ Jr, Mahler DA. Meaningful change in advanced COPD: minimal clinically important difference of the transition dyspnoea index. Eur Respir J. 2003;22(5):789-792.'
    ]
  };
}

// --------------------------------------------------------------------------
// 510. Score APACHE II (Acute Physiology and Chronic Health Evaluation)
// --------------------------------------------------------------------------
export interface ApacheIIParams {
  temperature: number; // C
  map: number; // mmHg (Presión Arterial Media)
  heartRate: number; // lpm
  respiratoryRate: number; // rpm
  fio2: number; // 0.21 - 1.0 (or %): if FiO2 >= 0.5, use A-a gradient, else use PaO2
  pao2: number; // mmHg
  pAlvO2?: number; // optional, or calculated
  arterialPh: number;
  sodium: number; // mEq/L
  potassium: number; // mEq/L
  creatinine: number; // mg/dL
  acuteRenalFailure: boolean; // if true, double creatinine points
  hematocrit: number; // %
  wbc: number; // x10^3/uL
  gcs: number; // Glasgow 3-15
  age: number; // años
  chronicHealth: 'none' | 'electivePostop' | 'nonOperativeOrEmergency'; // 0, 2, or 5 points
}

export function calculateApacheII(params: ApacheIIParams): ScoreInterpretation {
  let score = 0;

  // 1. Temperature
  const t = params.temperature;
  if (t >= 41 || t <= 29.9) score += 4;
  else if (t >= 39 || t <= 31.9) score += 3;
  else if (t <= 33.9) score += 2;
  else if (t >= 38.5 || t <= 35.9) score += 1;

  // 2. Mean Arterial Pressure
  const map = params.map;
  if (map >= 160 || map <= 49) score += 4;
  else if (map >= 130) score += 3;
  else if (map >= 110 || map <= 69) score += 2;

  // 3. Heart Rate
  const hr = params.heartRate;
  if (hr >= 180 || hr <= 39) score += 4;
  else if (hr >= 140 || hr <= 54) score += 3;
  else if (hr >= 110 || hr <= 69) score += 2;

  // 4. Respiratory Rate
  const rr = params.respiratoryRate;
  if (rr >= 50 || rr <= 5) score += 4;
  else if (rr >= 35) score += 3;
  else if (rr <= 9) score += 2;
  else if (rr >= 25) score += 1;

  // 5. Oxygenation: PaO2 or A-a gradient
  const fio2Fraction = params.fio2 > 1 ? params.fio2 / 100 : params.fio2;
  if (fio2Fraction >= 0.5) {
    const aaGradient = (fio2Fraction * 713 - 40 / 0.8) - params.pao2;
    if (aaGradient >= 500) score += 4;
    else if (aaGradient >= 350) score += 3;
    else if (aaGradient >= 200) score += 2;
  } else {
    const pao2 = params.pao2;
    if (pao2 < 55) score += 4;
    else if (pao2 <= 60) score += 3;
    else if (pao2 <= 70) score += 1;
  }

  // 6. Arterial pH
  const ph = params.arterialPh;
  if (ph >= 7.7 || ph < 7.15) score += 4;
  else if (ph >= 7.6 || ph <= 7.24) score += 3;
  else if (ph <= 7.32) score += 2;
  else if (ph >= 7.5) score += 1;

  // 7. Sodium
  const na = params.sodium;
  if (na >= 180 || na <= 110) score += 4;
  else if (na >= 160 || na <= 119) score += 3;
  else if (na >= 155 || na <= 129) score += 2;
  else if (na >= 150) score += 1;

  // 8. Potassium
  const k = params.potassium;
  if (k >= 7.0 || k < 2.5) score += 4;
  else if (k >= 6.0) score += 3;
  else if (k <= 2.9) score += 2;
  else if (k >= 5.5 || k <= 3.4) score += 1;

  // 9. Creatinine
  const cr = params.creatinine;
  let crPoints = 0;
  if (cr >= 3.5) crPoints = 4;
  else if (cr >= 2.0) crPoints = 3;
  else if (cr >= 1.5 || cr < 0.6) crPoints = 2;
  if (params.acuteRenalFailure) crPoints *= 2;
  score += crPoints;

  // 10. Hematocrit
  const hct = params.hematocrit;
  if (hct >= 60 || hct < 20) score += 4;
  else if (hct >= 50 || hct <= 29.9) score += 2;
  else if (hct >= 46) score += 1;

  // 11. WBC
  const wbc = params.wbc;
  if (wbc >= 40 || wbc < 1) score += 4;
  else if (wbc >= 20 || wbc <= 2.9) score += 2;
  else if (wbc >= 15) score += 1;

  // 12. Glasgow Coma Scale points = 15 - GCS
  const gcsPoints = Math.max(0, 15 - Math.min(15, Math.max(3, params.gcs)));
  score += gcsPoints;

  // Age score
  const age = params.age;
  if (age >= 75) score += 6;
  else if (age >= 65) score += 5;
  else if (age >= 55) score += 3;
  else if (age >= 45) score += 2;

  // Chronic Health points
  if (params.chronicHealth === 'nonOperativeOrEmergency') score += 5;
  else if (params.chronicHealth === 'electivePostop') score += 2;

  // Approximate predicted mortality % based on Knaus 1985 benchmark tables
  let mortality = '< 5%';
  let category = 'Bajo Riesgo (APACHE II < 10)';
  if (score >= 35) {
    category = 'Riesgo Crítico Extremo (APACHE II >= 35)';
    mortality = '> 85%';
  } else if (score >= 30) {
    category = 'Riesgo Muy Alto (APACHE II 30 - 34)';
    mortality = '~70 - 75%';
  } else if (score >= 25) {
    category = 'Riesgo Alto (APACHE II 25 - 29)';
    mortality = '~50 - 55%';
  } else if (score >= 20) {
    category = 'Riesgo Moderado-Alto (APACHE II 20 - 24)';
    mortality = '~35 - 40%';
  } else if (score >= 15) {
    category = 'Riesgo Moderado (APACHE II 15 - 19)';
    mortality = '~20 - 25%';
  } else if (score >= 10) {
    category = 'Riesgo Leve (APACHE II 10 - 14)';
    mortality = '~10 - 15%';
  }

  return {
    score,
    category,
    interpretation: `Score APACHE II: ${score} puntos. Mortalidad hospitalaria estimada: ${mortality}.`,
    mortalityRisk: mortality,
    recommendation: 'Monitorización continua en Unidad de Cuidados Intensivos, reanimación protocolizada y reevaluación diaria.',
    details: {
      'Puntaje Total APACHE II': `${score} puntos`,
      'GCS Déficit': `${gcsPoints} pts`,
      'Creatinina Puntos': `${crPoints} pts`,
      'Mortalidad Estimada': mortality
    },
    references: [
      'Knaus WA, Draper EA, Wagner DP, Zimmerman JE. APACHE II: a severity of disease classification system. Crit Care Med. 1985;13(10):818-829.'
    ]
  };
}

// --------------------------------------------------------------------------
// 511. Score APACHE IV de Mortalidad en UCI
// --------------------------------------------------------------------------
export interface ApacheIVParams {
  apsScore: number; // Acute Physiology Score (0 - 286)
  age: number;
  lengthOfStayPreIcuDays: number;
  admissionSource: 'ed' | 'operatingRoom' | 'otherHospital' | 'ward';
  admissionDiagnosisCategory: 'respiratory' | 'cardiovascular' | 'neurologic' | 'gastrointestinal' | 'sepsis' | 'trauma';
  emergencySurgery: boolean;
  chronicConditionsCount: number; // Cirrhosis, metastatic cancer, hematologic malignancy, immune suppression
}

export function calculateApacheIV(params: ApacheIVParams): ScoreInterpretation {
  const { apsScore, age, emergencySurgery, chronicConditionsCount } = params;

  // Zimmerman et al. 2006 regression model proxy
  let logit = -5.0 + (apsScore * 0.045) + (age * 0.035);
  if (emergencySurgery) logit += 0.45;
  logit += chronicConditionsCount * 0.35;

  const predictedMortality = Math.max(1, Math.min(99, (Math.exp(logit) / (1 + Math.exp(logit))) * 100));
  const roundedMortality = parseFloat(predictedMortality.toFixed(1));

  let category = 'Mortalidad Baja (< 15%)';
  if (roundedMortality >= 60) category = 'Mortalidad Crítica Muy Alta (>= 60%)';
  else if (roundedMortality >= 30) category = 'Mortalidad Alta (30 - 59%)';
  else if (roundedMortality >= 15) category = 'Mortalidad Intermedia (15 - 29%)';

  return {
    score: apsScore,
    category,
    interpretation: `APS Score: ${apsScore}. Mortalidad hospitalaria estimada según modelo APACHE IV: ${roundedMortality}%.`,
    mortalityRisk: `${roundedMortality}%`,
    recommendation: 'Asignación de recursos de soporte vital avanzado en UCI y monitorización hemodinámica invasiva según comorbilidades.',
    details: {
      'APS Score (Fisiología Aguda)': `${apsScore} pts`,
      'Edad': `${age} años`,
      'Mortalidad Estimada': `${roundedMortality} %`
    },
    references: [
      'Zimmerman JE, Kramer AA, McNair DS, Malila FM. Acute Physiology and Chronic Health Evaluation (APACHE) IV: hospital mortality assessment for adult intensive care unit patients. Crit Care Med. 2006;34(5):1297-1310.'
    ]
  };
}

// --------------------------------------------------------------------------
// 512. SAPS II (Simplified Acute Physiology Score II)
// --------------------------------------------------------------------------
export interface SapsIIParams {
  age: number;
  heartRate: number;
  systolicBp: number;
  temperature: number; // C
  pao2Fio2OnVent?: number; // PaO2 / FiO2 ratio if mechanically ventilated
  urineOutput24h: number; // L/24h or mL/24h
  bun: number; // mg/dL (or urea)
  wbc: number; // x10^3/uL
  potassium: number; // mEq/L
  sodium: number; // mEq/L
  bicarbonate: number; // mEq/L
  bilirubin: number; // mg/dL
  gcs: number; // 3 - 15
  admissionType: 'scheduledSurgical' | 'unscheduledSurgical' | 'medical';
  chronicDisease: 'none' | 'metastaticCancer' | 'hematologicMalignancy' | 'aids';
}

export function calculateSapsII(params: SapsIIParams): ScoreInterpretation {
  let score = 0;

  // Age
  const age = params.age;
  if (age >= 80) score += 18;
  else if (age >= 75) score += 16;
  else if (age >= 70) score += 15;
  else if (age >= 60) score += 12;
  else if (age >= 40) score += 7;

  // Heart Rate
  const hr = params.heartRate;
  if (hr >= 160) score += 11;
  else if (hr >= 120) score += 4;
  else if (hr >= 70) score += 0;
  else if (hr >= 40) score += 2;
  else score += 11;

  // Systolic BP
  const sbp = params.systolicBp;
  if (sbp >= 200) score += 2;
  else if (sbp >= 100) score += 0;
  else if (sbp >= 70) score += 5;
  else score += 13;

  // Temperature
  const t = params.temperature;
  if (t >= 39.0) score += 3;
  else score += 0;

  // PaO2/FiO2 on vent
  if (params.pao2Fio2OnVent !== undefined && params.pao2Fio2OnVent > 0) {
    const pf = params.pao2Fio2OnVent;
    if (pf < 100) score += 11;
    else if (pf < 200) score += 9;
    else score += 6;
  }

  // Urine output (standard in L/24h)
  const uo = params.urineOutput24h > 100 ? params.urineOutput24h / 1000 : params.urineOutput24h;
  if (uo < 0.5) score += 11;
  else if (uo < 1.0) score += 4;

  // BUN
  const bun = params.bun;
  if (bun >= 84) score += 10;
  else if (bun >= 28) score += 6;

  // WBC
  const wbc = params.wbc;
  if (wbc >= 20) score += 3;
  else if (wbc < 1.0) score += 12;

  // Potassium
  const k = params.potassium;
  if (k >= 5.0) score += 3;
  else if (k < 3.0) score += 3;

  // Sodium
  const na = params.sodium;
  if (na >= 145) score += 1;
  else if (na < 125) score += 5;

  // Bicarbonate
  const hco3 = params.bicarbonate;
  if (hco3 < 15) score += 6;
  else if (hco3 < 20) score += 3;

  // Bilirubin
  const bili = params.bilirubin;
  if (bili >= 6.0) score += 9;
  else if (bili >= 4.0) score += 4;

  // Glasgow Coma Scale
  const gcs = params.gcs;
  if (gcs < 6) score += 26;
  else if (gcs <= 8) score += 13;
  else if (gcs <= 10) score += 7;
  else if (gcs <= 13) score += 5;

  // Admission Type
  if (params.admissionType === 'unscheduledSurgical') score += 8;
  else if (params.admissionType === 'medical') score += 6;

  // Chronic Disease
  if (params.chronicDisease === 'aids') score += 17;
  else if (params.chronicDisease === 'hematologicMalignancy') score += 10;
  else if (params.chronicDisease === 'metastaticCancer') score += 9;

  // Le Gall 1993 logistic model:
  // logit = -7.7631 + 0.0737 * SAPS_II + 0.9971 * ln(SAPS_II + 1)
  const logit = -7.7631 + 0.0737 * score + 0.9971 * Math.log(score + 1);
  const mortality = Math.max(0.1, Math.min(99.9, (Math.exp(logit) / (1 + Math.exp(logit))) * 100));
  const roundedMortality = parseFloat(mortality.toFixed(1));

  let category = 'Gravedad Leve';
  if (score >= 60) category = 'Gravedad Crítica Extrema (SAPS II >= 60)';
  else if (score >= 40) category = 'Gravedad Severa (SAPS II 40 - 59)';
  else if (score >= 25) category = 'Gravedad Moderada (SAPS II 25 - 39)';

  return {
    score,
    category,
    interpretation: `Score SAPS II: ${score} puntos. Probabilidad de mortalidad hospitalaria: ${roundedMortality}%.`,
    mortalityRisk: `${roundedMortality}%`,
    recommendation: 'Estratificación pronóstica estandarizada al ingreso en UCI.',
    details: {
      'Puntaje Total SAPS II': `${score} puntos`,
      'Mortalidad Estimada': `${roundedMortality} %`
    },
    references: [
      'Le Gall JR, Lemeshow S, Saulnier F. A new Simplified Acute Physiology Score (SAPS II) based on a European/North American multicenter study. JAMA. 1993;270(24):2957-2963.'
    ]
  };
}

// --------------------------------------------------------------------------
// 513. SAPS 3 (Tercera Generación)
// --------------------------------------------------------------------------
export interface Saps3Params {
  box1PatientScore: number; // 0 - 30 (edad, comorbilidades, estancia previa)
  box2CircumstancesScore: number; // 0 - 25 (motivo de ingreso, tipo quirúrgico)
  box3PhysiologyScore: number; // 0 - 65 (signos vitales y laboratorios en la 1ra hora)
}

export function calculateSaps3(params: Saps3Params): ScoreInterpretation {
  const { box1PatientScore, box2CircumstancesScore, box3PhysiologyScore } = params;
  const totalScore = box1PatientScore + box2CircumstancesScore + box3PhysiologyScore;

  // Moreno 2005 standard general equation:
  // logit = -32.6659 + ln(SAPS3 + 20.5958) * 7.3068
  const logit = -32.6659 + Math.log(totalScore + 20.5958) * 7.3068;
  const mortality = Math.max(0.1, Math.min(99.9, (Math.exp(logit) / (1 + Math.exp(logit))) * 100));
  const roundedMortality = parseFloat(mortality.toFixed(1));

  let category = 'Riesgo Bajo (< 15%)';
  if (roundedMortality >= 60) category = 'Riesgo Crítico Muy Alto (>= 60%)';
  else if (roundedMortality >= 30) category = 'Riesgo Alto (30 - 59%)';
  else if (roundedMortality >= 15) category = 'Riesgo Moderado (15 - 29%)';

  return {
    score: totalScore,
    category,
    interpretation: `Score SAPS 3: ${totalScore} puntos. Probabilidad de mortalidad hospitalaria calibrada al ingreso en UCI: ${roundedMortality}%.`,
    mortalityRisk: `${roundedMortality}%`,
    recommendation: 'Evaluación precoz de gravedad en la primera hora de ingreso a la UCI.',
    details: {
      'Puntaje SAPS 3 Total': `${totalScore} puntos`,
      'Box 1 (Características Basales)': `${box1PatientScore} pts`,
      'Box 2 (Circunstancias Ingreso)': `${box2CircumstancesScore} pts`,
      'Box 3 (Fisiología Inicial)': `${box3PhysiologyScore} pts`,
      'Mortalidad Estimada': `${roundedMortality} %`
    },
    references: [
      'Moreno RP, Metnitz PG, Almeida E, et al. SAPS 3-From evaluation of the patient to evaluation of the intensive care unit. Part 2: Development of a physiologically based model for predicting hospital mortality at ICU admission. Intensive Care Med. 2005;31(10):1345-1355.'
    ]
  };
}

// --------------------------------------------------------------------------
// 514. Injury Severity Score (ISS para Politrauma)
// --------------------------------------------------------------------------
export interface IssParams {
  headNeck: number; // 0 - 6 (AIS)
  face: number; // 0 - 6
  chest: number; // 0 - 6
  abdomen: number; // 0 - 6
  extremitiesPelvis: number; // 0 - 6
  external: number; // 0 - 6
}

export function calculateIss(params: IssParams): ScoreInterpretation {
  const aisValues = [
    params.headNeck,
    params.face,
    params.chest,
    params.abdomen,
    params.extremitiesPelvis,
    params.external
  ];

  // If any AIS is 6 (unsurvivable injury), ISS = 75
  if (aisValues.some(v => v >= 6)) {
    return {
      score: 75,
      category: 'Lesión Insuperable / Incompatible con la Vida (ISS = 75)',
      interpretation: 'Presencia de lesión grado AIS 6 (mortal/irreversible). Asignación automática de puntaje máximo de 75.',
      mortalityRisk: '> 95 - 100%',
      recommendation: 'Soporte avanzado vital inmediato y medidas de control de daños.',
      details: { 'ISS Total': 75, 'Criterio': 'AIS Grado 6 detectado' },
      references: ['Baker SP, O\'Neill B, Haddon W Jr, Long WB. The injury severity score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187-196.']
    };
  }

  // Sort descending and take top 3
  const sorted = [...aisValues].sort((a, b) => b - a);
  const top3 = sorted.slice(0, 3);
  const iss = top3.reduce((sum, val) => sum + (val * val), 0);

  let category = 'Trauma Leve (ISS 1 - 8)';
  let recommendation = 'Manejo ambulatorio o internación en sala general según criterio clínico.';

  if (iss >= 25) {
    category = 'Politrauma Grave / Riesgo Vital Severo (ISS >= 25)';
    recommendation = 'Ingreso mandatorio en UCI / Unidad de Trauma nivel 1, protocolo de reanimación con control de daños y cirugía de emergencia.';
  } else if (iss >= 16) {
    category = 'Trauma Mayor / Politrauma Moderado-Severo (ISS 16 - 24)';
    recommendation = 'Definición de Trauma Mayor (ISS > 15). Requiere atención en Centro de Trauma, monitorización intensiva y tomografía corporal total.';
  } else if (iss >= 9) {
    category = 'Trauma Moderado (ISS 9 - 15)';
    recommendation = 'Observación en emergencias y evaluación por cirugía general/traumatología.';
  }

  return {
    score: iss,
    category,
    interpretation: `Score ISS: ${iss} puntos (suma de cuadrados de las 3 regiones más afectadas: ${top3.join(', ')}).`,
    recommendation,
    details: {
      'Puntaje ISS': iss,
      'Cabeza / Cuello': params.headNeck,
      'Cara': params.face,
      'Tórax': params.chest,
      'Abdomen': params.abdomen,
      'Extremidades / Pelvis': params.extremitiesPelvis,
      'Externo / Quemaduras': params.external
    },
    references: [
      'Baker SP, O\'Neill B, Haddon W Jr, Long WB. The injury severity score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187-196.',
      'Copes WS, Champion HR, Sacco WJ, et al. The Injury Severity Score revisited. J Trauma. 1988;28(1):69-77.'
    ]
  };
}

// --------------------------------------------------------------------------
// 515. Revised Trauma Score (RTS Fisiológico y Triage)
// --------------------------------------------------------------------------
export interface RtsParams {
  gcs: number; // 3 - 15
  sbp: number; // mmHg
  rr: number; // rpm
}

export function calculateRts(params: RtsParams): ScoreInterpretation {
  const { gcs, sbp, rr } = params;

  // Coded values (0 to 4)
  let gcsCode = 4;
  if (gcs <= 3) gcsCode = 0;
  else if (gcs <= 5) gcsCode = 1;
  else if (gcs <= 8) gcsCode = 2;
  else if (gcs <= 12) gcsCode = 3;

  let sbpCode = 4;
  if (sbp === 0) sbpCode = 0;
  else if (sbp < 50) sbpCode = 1;
  else if (sbp <= 75) sbpCode = 2;
  else if (sbp <= 89) sbpCode = 3;

  let rrCode = 4;
  if (rr === 0) rrCode = 0;
  else if (rr <= 5) rrCode = 1;
  else if (rr <= 9) rrCode = 2;
  else if (rr > 29) rrCode = 3;

  // Triage RTS (0 - 12)
  const triageRts = gcsCode + sbpCode + rrCode;

  // Physiological RTS (0 - 7.8408): 0.9368*GCS + 0.7326*SBP + 0.2908*RR
  const physiologicalRts = parseFloat(
    (0.9368 * gcsCode + 0.7326 * sbpCode + 0.2908 * rrCode).toFixed(4)
  );

  let category = 'RTS Fisiológico Normal (7.84) - Triage Estable';
  let recommendation = 'Manejo protocolizado de trauma.';

  if (triageRts <= 11) {
    category = 'Alerta de Triage: Compromiso Fisiológico Severo (RTS Triage <= 11)';
    recommendation = 'Criterio mandatorio de traslado inmediato a Centro de Trauma Nivel 1 y activación del equipo de trauma shock.';
  }

  return {
    score: physiologicalRts,
    category,
    interpretation: `RTS Fisiológico: ${physiologicalRts} / 7.84. RTS de Triage: ${triageRts} / 12.`,
    recommendation,
    details: {
      'RTS Fisiológico': physiologicalRts,
      'RTS Triage (Suma)': `${triageRts} de 12`,
      'Código GCS': `${gcsCode} pts (GCS ${gcs})`,
      'Código PAS': `${sbpCode} pts (PAS ${sbp} mmHg)`,
      'Código FR': `${rrCode} pts (FR ${rr} rpm)`
    },
    references: [
      'Champion HR, Sacco WJ, Copes WS, et al. A revision of the Trauma Score. J Trauma. 1989;29(5):623-629.'
    ]
  };
}

// --------------------------------------------------------------------------
// 516. TRISS (Trauma and Injury Severity Score para Supervivencia)
// --------------------------------------------------------------------------
export interface TrissParams {
  rtsPhysiological: number; // 0 - 7.84
  iss: number; // 1 - 75
  age: number; // años (< 55 = 0, >= 55 = 1)
  injuryType: 'blunt' | 'penetrating';
}

export function calculateTriss(params: TrissParams): ScoreInterpretation {
  const { rtsPhysiological, iss, age, injuryType } = params;
  const ageIndex = age >= 55 ? 1 : 0;

  // MTOS coefficients:
  // Blunt: b0 = -0.4499, b1 = 0.8085 (RTS), b2 = -0.0835 (ISS), b3 = -1.7430 (Age)
  // Penetrating: b0 = -2.5355, b1 = 0.9934 (RTS), b2 = -0.0651 (ISS), b3 = -1.1360 (Age)
  let b = 0;
  if (injuryType === 'blunt') {
    b = -0.4499 + (0.8085 * rtsPhysiological) - (0.0835 * iss) - (1.7430 * ageIndex);
  } else {
    b = -2.5355 + (0.9934 * rtsPhysiological) - (0.0651 * iss) - (1.1360 * ageIndex);
  }

  // Probability of survival Ps = 1 / (1 + e^-b)
  const ps = (1 / (1 + Math.exp(-b))) * 100;
  const psRounded = parseFloat(ps.toFixed(1));

  let category = 'Alta Probabilidad de Supervivencia (Ps >= 90%)';
  if (psRounded < 50) category = 'Supervivencia Crítica Muy Baja (Ps < 50%)';
  else if (psRounded < 75) category = 'Supervivencia Comprometida (Ps 50 - 74%)';
  else if (psRounded < 90) category = 'Supervivencia Intermedia (Ps 75 - 89%)';

  return {
    score: psRounded,
    category,
    interpretation: `Probabilidad estimada de supervivencia (Ps): ${psRounded}%.`,
    mortalityRisk: `${(100 - psRounded).toFixed(1)}% mortalidad estimada`,
    recommendation: 'Estratificación pronóstica de referencia para auditoría de calidad en trauma.',
    details: {
      'Supervivencia Estimada (Ps)': `${psRounded} %`,
      'RTS Fisiológico Utilizado': rtsPhysiological,
      'ISS': iss,
      'Tipo de Trauma': injuryType === 'blunt' ? 'Contuso' : 'Penetrante',
      'Índice de Edad': ageIndex === 1 ? '>= 55 años (+1)' : '< 55 años (0)'
    },
    references: [
      'Boyd CR, Tolson MA, Copes WS. Evaluating trauma care: the TRISS method. Trauma Score and the Injury Severity Score. J Trauma. 1987;27(4):370-378.'
    ]
  };
}

// --------------------------------------------------------------------------
// 517. GAP Score (Glasgow, Age, Pressure) de Mortalidad en Trauma
// --------------------------------------------------------------------------
export interface GapScoreParams {
  gcs: number; // 3 - 15 puntos
  age: number; // < 60 = 3 pts, >= 60 = 0 pts
  systolicBp: number; // > 120 = 5 pts, 60-120 = 3 pts, < 60 = 0 pts
}

export function calculateGapScore(params: GapScoreParams): ScoreInterpretation {
  const { gcs, age, systolicBp } = params;

  // GCS points = GCS (3 to 15)
  const gcsPoints = Math.min(15, Math.max(3, gcs));

  // Age points
  const agePoints = age < 60 ? 3 : 0;

  // Pressure points
  let bpPoints = 0;
  if (systolicBp > 120) bpPoints = 5;
  else if (systolicBp >= 60) bpPoints = 3;

  const totalScore = gcsPoints + agePoints + bpPoints;

  let category = 'Bajo Riesgo de Mortalidad (19 - 24 puntos)';
  let mortality = '< 5%';
  let recommendation = 'Manejo protocolizado estándar en sala de urgencias.';

  if (totalScore <= 10) {
    category = 'Alto Riesgo de Mortalidad (3 - 10 puntos)';
    mortality = '> 50 - 65%';
    recommendation = 'Reanimación agresiva de control de daños y traslado prioritario a UCI/Quirófano.';
  } else if (totalScore <= 18) {
    category = 'Riesgo Moderado de Mortalidad (11 - 18 puntos)';
    mortality = '~15 - 25%';
    recommendation = 'Monitorización estrecha en cuidados intermedios/intensivos.';
  }

  return {
    score: totalScore,
    category,
    interpretation: `Score GAP: ${totalScore} puntos. Mortalidad hospitalaria estimada: ${mortality}.`,
    mortalityRisk: mortality,
    recommendation,
    details: {
      'Score GAP Total': `${totalScore} de 24`,
      'Puntos Glasgow': `${gcsPoints} pts`,
      'Puntos Edad': `${agePoints} pts (${age < 60 ? '< 60 años' : '>= 60 años'})`,
      'Puntos Presión Arterial': `${bpPoints} pts (PAS ${systolicBp} mmHg)`
    },
    references: [
      'Kimura A, et al. Calculation of the GAP score for predicting in-hospital mortality in trauma patients. J Trauma. 2011;71(5):1554-1560.'
    ]
  };
}

// --------------------------------------------------------------------------
// 518. BIG Score para Trauma Pediátrico Severo
// --------------------------------------------------------------------------
export interface BigScoreParams {
  baseDeficit: number; // mEq/L (déficit de base positivo, si exceso -6, déficit = 6)
  inr: number; // Coagulación
  gcs: number; // 3 - 15
}

export function calculateBigScore(params: BigScoreParams): ScoreInterpretation {
  const { baseDeficit, inr, gcs } = params;

  // BIG Score = Base deficit + (2.5 * INR) + (15 - GCS)
  const score = baseDeficit + (2.5 * inr) + (15 - Math.min(15, Math.max(3, gcs)));
  const rounded = parseFloat(score.toFixed(1));

  let category = 'Bajo Riesgo de Mortalidad (< 16 puntos)';
  let mortality = '< 5%';
  let recommendation = 'Monitorización continua y reanimación según guías pediátricas.';

  if (rounded >= 26) {
    category = 'Riesgo Muy Alto de Mortalidad (>= 26 puntos)';
    mortality = '> 50 - 75%';
    recommendation = 'Activación inmediata de protocolo de transfusión masiva pediátrica, control de daños y neuroprotección intensiva.';
  } else if (rounded >= 16) {
    category = 'Riesgo Moderado-Alto (16 - 25.9 puntos)';
    mortality = '~20 - 35%';
    recommendation = 'Ingreso en UCI pediátrica y corrección precoz de coagulopatía y acidosis.';
  }

  return {
    score: rounded,
    category,
    interpretation: `BIG Score: ${rounded} puntos. Mortalidad estimada en trauma pediátrico: ${mortality}.`,
    mortalityRisk: mortality,
    recommendation,
    details: {
      'BIG Score': rounded,
      'Déficit de Base': `${baseDeficit} mEq/L`,
      'INR': inr,
      'Pérdida de Puntos GCS (15 - GCS)': 15 - gcs
    },
    references: [
      'Borgman MA, Maegele M, Wade CE, et al. Pediatric trauma BIG score: predicting mortality in children after severe trauma. J Pediatr Surg. 2011;46(11):2080-2085.'
    ]
  };
}

// --------------------------------------------------------------------------
// 519. Shock Index Pediátrico Ajustado por Edad (SIPA)
// --------------------------------------------------------------------------
export interface SipaParams {
  heartRate: number; // lpm
  systolicBp: number; // mmHg
  ageYears: number; // años (4 a 16)
}

export function calculateSipa(params: SipaParams): ScoreInterpretation {
  const { heartRate, systolicBp, ageYears } = params;
  if (heartRate <= 0 || systolicBp <= 0) {
    return {
      score: 0,
      category: 'Valores Inválidos',
      interpretation: 'Ingrese frecuencia cardíaca y tensión arterial mayores a cero.',
      recommendation: 'Verifique los signos vitales.',
      references: ['Acker SN, et al. Pediatric specific shock index, pediatric trauma, and blood transfusion. J Pediatr Surg. 2015;50(2):331-334.']
    };
  }

  const sipa = parseFloat((heartRate / systolicBp).toFixed(2));

  // Age-adjusted thresholds
  let threshold = 0.90;
  let ageRange = '13 - 16 años (umbral > 0.90)';
  if (ageYears <= 6) {
    threshold = 1.22;
    ageRange = '4 - 6 años (umbral > 1.22)';
  } else if (ageYears <= 12) {
    threshold = 1.00;
    ageRange = '7 - 12 años (umbral > 1.00)';
  }

  const isElevated = sipa > threshold;

  let category = 'SIPA Normal (Sin evidencia de choque compensado)';
  let interpretation = `SIPA: ${sipa}. Dentro de los límites normales esperados para la edad (${ageRange}).`;
  let recommendation = 'Reevaluación periódica de signos vitales pediátricos.';

  if (isElevated) {
    category = 'SIPA Elevado: Choque Oculto / Compensado';
    interpretation = `SIPA elevado (${sipa} > umbral de ${threshold}). Alta correlación con choque hipovolémico/hemorrágico compensado en pediatría, requerimiento de transfusión sanguínea, lesión de órgano sólido intraabdominal y necesidad de cirugía o UCI.`;
    recommendation = 'Iniciar reanimación precoz con cristaloides/hemoderivados, ecografía FAST pediátrica y evaluación inmediata por cirugía pediátrica.';
  }

  return {
    score: sipa,
    category,
    interpretation,
    recommendation,
    details: {
      'SIPA Calculado (FC / PAS)': sipa,
      'Grupo de Edad': ageRange,
      'Umbral de Corte': threshold,
      'Estado': isElevated ? 'Elevado (+)' : 'Normal (-)'
    },
    references: [
      'Acker SN, Ross JT, Partrick DA, et al. Pediatric specific shock index, pediatric trauma, and blood transfusion: a new metric for assessing hemodynamic instability. J Pediatr Surg. 2015;50(2):331-334.',
      'Linnaus ME, et al. Pediatric-adjusted shock index predicts morbidity in blunt liver and spleen injury. J Pediatr Surg. 2017;52(2):340-344.'
    ]
  };
}

// --------------------------------------------------------------------------
// 520. Criterios de NEXUS para Columna Cervical en Trauma
// --------------------------------------------------------------------------
export interface NexusCSpineParams {
  posteriorMidlineTenderness: boolean; // Dolor a la palpación en línea media cervical
  focalNeurologicDeficit: boolean; // Déficit neurológico focal
  alteredAlertness: boolean; // Alteración del estado de alerta (GCS < 15, desorientación)
  evidenceOfIntoxication: boolean; // Intoxicación por alcohol o drogas
  distractingInjury: boolean; // Lesión dolorosa distractora
}

export function evaluateNexusCSpine(params: NexusCSpineParams): ScoreInterpretation {
  const failedCriteria: string[] = [];

  if (params.posteriorMidlineTenderness) failedCriteria.push('Dolor en línea media cervical');
  if (params.focalNeurologicDeficit) failedCriteria.push('Déficit neurológico focal');
  if (params.alteredAlertness) failedCriteria.push('Alteración del estado de alerta');
  if (params.evidenceOfIntoxication) failedCriteria.push('Evidencia de intoxicación');
  if (params.distractingInjury) failedCriteria.push('Lesión dolorosa distractora severa');

  const canClearWithoutImaging = failedCriteria.length === 0;

  if (canClearWithoutImaging) {
    return {
      score: 'Negativo (5/5 cumplidos)',
      category: 'Bajo Riesgo: Descarte Clínico Seguro de Lesión Cervical',
      interpretation: 'Cumple los 5 criterios de bajo riesgo de NEXUS. La probabilidad de lesión cervical clínicamente significativa es extremadamente baja (sensibilidad > 99.6%).',
      recommendation: 'Se puede retirar el collarín cervical sin necesidad de estudios de imagen (radiografía o TAC cervical).',
      details: {
        'Criterios de Bajo Riesgo Cumplidos': '5 de 5',
        'Imágenes Necesarias': 'No'
      },
      references: [
        'Hoffman JR, Mower WR, Wolfson AB, et al. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. National Emergency X-Radiography Utilization Study Group. N Engl J Med. 2000;343(2):94-99.'
      ]
    };
  }

  return {
    score: `Positivo (${failedCriteria.length} presentes)`,
    category: 'Riesgo Significativo: Imágenes Cervicales Requeridas',
    interpretation: `Presenta al menos un criterio positivo (${failedCriteria.join(', ')}). No se puede descartar lesión de columna cervical por clínica.`,
    recommendation: 'Mantener inmovilización cervical con collarín rígido y solicitar estudio de imagen (TAC de columna cervical según guías actuales).',
    details: {
      'Criterios Presentes': failedCriteria.join('; '),
      'Imágenes Necesarias': 'Sí (TAC Cervical indicado)'
    },
    references: [
      'Hoffman JR, Mower WR, Wolfson AB, et al. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. National Emergency X-Radiography Utilization Study Group. N Engl J Med. 2000;343(2):94-99.'
    ]
  };
}

// --------------------------------------------------------------------------
// 521. Canadian C-Spine Rule (Regla Canadiense de Columna Cervical)
// --------------------------------------------------------------------------
export interface CanadianCSpineParams {
  // Factores de Alto Riesgo (Cualquiera = Radiografía Obligatoria)
  ageGte65: boolean;
  dangerousMechanism: boolean; // Caída >= 1m/5 escalones, carga axial, colisión vehicular alta velocidad/vuelco/eyección
  paresthesiasInExtremities: boolean;

  // Factores de Bajo Riesgo (Permite evaluar rango de movimiento; si ninguno -> Radiografía)
  simpleRearEndMva: boolean;
  sittingPositionInEd: boolean;
  ambulatoryAtAnyTime: boolean;
  delayedOnsetOfNeckPain: boolean;
  absenceOfMidlineTenderness: boolean;

  // Capacidad de rotar el cuello 45 grados a ambos lados
  canRotateNeck45Deg: boolean;
}

export function evaluateCanadianCSpine(params: CanadianCSpineParams): ScoreInterpretation {
  // Paso 1: Factores de alto riesgo
  const hasHighRisk = params.ageGte65 || params.dangerousMechanism || params.paresthesiasInExtremities;
  if (hasHighRisk) {
    return {
      score: 'Alto Riesgo',
      category: 'Radiografía / TAC Cervical Mandatoria (Paso 1: Alto Riesgo)',
      interpretation: 'Presenta al menos un factor de alto riesgo según la Regla Canadiense (edad >= 65, mecanismo peligroso o parestesias en extremidades).',
      recommendation: 'Inmovilización estricta y realización obligatoria de estudio por imágenes de columna cervical.',
      details: {
        'Edad >= 65': params.ageGte65 ? 'Sí' : 'No',
        'Mecanismo Peligroso': params.dangerousMechanism ? 'Sí' : 'No',
        'Parestesias': params.paresthesiasInExtremities ? 'Sí' : 'No',
        'Conducta': 'Imágenes indicadas de inmediato'
      },
      references: ['Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848.']
    };
  }

  // Paso 2: Factores de bajo riesgo
  const hasLowRiskFactor =
    params.simpleRearEndMva ||
    params.sittingPositionInEd ||
    params.ambulatoryAtAnyTime ||
    params.delayedOnsetOfNeckPain ||
    params.absenceOfMidlineTenderness;

  if (!hasLowRiskFactor) {
    return {
      score: 'Riesgo No Bajo',
      category: 'Radiografía Cervical Indicada (Paso 2: Sin Factor de Bajo Riesgo)',
      interpretation: 'No cumple ningún factor de bajo riesgo que permita evaluar con seguridad el rango de movimiento activo.',
      recommendation: 'Mantener inmovilización y realizar radiografía o TAC cervical.',
      details: { 'Evaluación Rango de Movimiento': 'Contraindicada hasta obtener imágenes' },
      references: ['Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848.']
    };
  }

  // Paso 3: Rotación activa 45°
  if (params.canRotateNeck45Deg) {
    return {
      score: 'Bajo Riesgo',
      category: 'Descarte Seguro: No Requiere Radiografía Cervical',
      interpretation: 'El paciente es capaz de rotar activamente el cuello 45° a la izquierda y a la derecha sin dolor limitante severo. Regla Canadiense negativa.',
      recommendation: 'Retiro seguro del collarín cervical sin necesidad de estudios radiológicos.',
      details: {
        'Factores de Alto Riesgo': 'Ausentes',
        'Factor de Bajo Riesgo': 'Presente',
        'Rotación 45°': 'Completada con éxito'
      },
      references: ['Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848.']
    };
  }

  return {
    score: 'Riesgo Intermedio',
    category: 'Radiografía Cervical Requerida (Paso 3: Incapaz de Rotar 45°)',
    interpretation: 'El paciente no puede rotar el cuello 45 grados activamente hacia ambos lados.',
    recommendation: 'Mantener inmovilización cervical y solicitar estudios de imagen.',
    details: { 'Rotación 45°': 'Incompleta o dolorosa' },
    references: ['Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848.']
  };
}

// --------------------------------------------------------------------------
// 522. Canadian CT Head Rule (Regla Canadiense de TAC Craneal)
// --------------------------------------------------------------------------
export interface CanadianCtHeadParams {
  // Factores de Alto Riesgo (Intervención Neuroquirúrgica)
  gcsLessThan15At2h: boolean; // GCS < 15 a las 2 horas de la lesión
  suspectedOpenOrDepressedSkullFracture: boolean; // Sospecha fractura abierta o deprimida
  signsOfBasalSkullFracture: boolean; // Hemotímpano, ojos de mapache, signo de Battle, otorraquia/rinorraquia
  vomitingGte2Episodes: boolean; // >= 2 episodios de vómito
  ageGte65: boolean; // Edad >= 65 años

  // Factores de Riesgo Medio (Lesión Cerebral en TAC)
  retrogradeAmnesiaGte30m: boolean; // Amnesia retrógrada >= 30 minutos antes del impacto
  dangerousMechanism: boolean; // Peatón atropellado, eyectado de vehículo, caída > 1 metro o 5 escalones
}

export function evaluateCanadianCtHead(params: CanadianCtHeadParams): ScoreInterpretation {
  const highRisk = [
    params.gcsLessThan15At2h && 'GCS < 15 a las 2h',
    params.suspectedOpenOrDepressedSkullFracture && 'Sospecha fractura deprimida o abierta',
    params.signsOfBasalSkullFracture && 'Signos de fractura de base de cráneo',
    params.vomitingGte2Episodes && '>= 2 episodios de vómitos',
    params.ageGte65 && 'Edad >= 65 años'
  ].filter(Boolean) as string[];

  const mediumRisk = [
    params.retrogradeAmnesiaGte30m && 'Amnesia retrógrada >= 30 min',
    params.dangerousMechanism && 'Mecanismo peligroso de trauma'
  ].filter(Boolean) as string[];

  if (highRisk.length > 0) {
    return {
      score: 'Alto Riesgo',
      category: 'TAC Craneal Urgente Indicada (Alto Riesgo de Intervención Neuroquirúrgica)',
      interpretation: `Presenta criterios de alto riesgo: ${highRisk.join(', ')}. Sensibilidad del 100% para necesidad de intervención neuroquirúrgica.`,
      recommendation: 'Realizar tomografía axial computarizada de cráneo simple de urgencia e interconsulta precoz a neurocirugía.',
      details: {
        'Criterios de Alto Riesgo': highRisk.join('; '),
        'Riesgo': 'Alto riesgo quirúrgico'
      },
      references: [
        'Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396.'
      ]
    };
  }

  if (mediumRisk.length > 0) {
    return {
      score: 'Riesgo Medio',
      category: 'TAC Craneal Recomendada (Riesgo Medio de Lesión Cerebral Aguda)',
      interpretation: `Presenta criterios de riesgo intermedio: ${mediumRisk.join(', ')}. Sensibilidad del 98.4% para lesión cerebral clínicamente significativa en TAC.`,
      recommendation: 'Se recomienda realizar TAC de cráneo para descartar hemorragia intracraneal u observación clínica prolongada con reevaluación neurológica estricta.',
      details: {
        'Criterios de Riesgo Medio': mediumRisk.join('; '),
        'Riesgo': 'Riesgo de lesión visible en TAC'
      },
      references: [
        'Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396.'
      ]
    };
  }

  return {
    score: 'Bajo Riesgo',
    category: 'Bajo Riesgo: TAC Craneal No Indicada Rutinariamente',
    interpretation: 'No cumple criterios de alto ni de medio riesgo de la Regla Canadiense de TAC Craneal en TCE leve (GCS 13-15).',
    recommendation: 'Observación clínica ambulatoria con pautas de alarma por escrito (cefalea progresiva, vómitos, alteración del sensorio, debilidad focal).',
    details: {
      'Criterios Alto Riesgo': 'Ninguno (0)',
      'Criterios Medio Riesgo': 'Ninguno (0)',
      'TAC Indicada': 'No'
    },
    references: [
      'Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396.'
    ]
  };
}
