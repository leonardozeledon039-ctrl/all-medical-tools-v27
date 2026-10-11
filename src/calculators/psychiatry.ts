import { CalculationResult } from '../types';

export function calculatePHQ9(answers: number[]): CalculationResult {
  if (!answers || answers.length !== 9) {
    return { value: 0, formattedValue: '--', interpretation: 'Debe responder las 9 preguntas del cuestionario' };
  }
  const score = answers.reduce((acc, curr) => acc + (Number(curr) || 0), 0);

  let severity = 'Depresión mínima o ausente (0 - 4 puntos)';
  let riskLevel: CalculationResult['riskLevel'] = 'low';

  if (score >= 20) {
    severity = 'Depresión Severa (20 - 27 puntos) — Tratamiento farmacológico y psicoterapéutico inmediato recomendado.';
    riskLevel = 'critical';
  } else if (score >= 15) {
    severity = 'Depresión Moderadamente Severa (15 - 19 puntos) — Indicación de intervención activa.';
    riskLevel = 'high';
  } else if (score >= 10) {
    severity = 'Depresión Moderada (10 - 14 puntos) — Punto de corte validado para detección clínica.';
    riskLevel = 'moderate';
  } else if (score >= 5) {
    severity = 'Depresión Leve (5 - 9 puntos) — Seguimiento y psicoeducación.';
    riskLevel = 'low';
  }

  const suicidalItemAlert = answers[8] > 0;

  return {
    value: score,
    formattedValue: `${score} / 27 puntos`,
    interpretation: severity,
    riskLevel,
    secondaryValues: [
      { label: 'Ítem 9 (Ideación de autolesión/muerte)', value: suicidalItemAlert ? 'POSITIVO — Requiere evaluación de riesgo suicida urgente' : 'Negativo' },
      { label: 'Referencia', value: 'Kroenke K et al., J Gen Intern Med 2001' }
    ],
    warnings: suicidalItemAlert ? ['ALERTA: El paciente ha marcado pensamientos de muerte o autolesión. Requiere contención clínica inmediata.'] : undefined
  };
}

export function calculateGAD7(answers: number[]): CalculationResult {
  if (!answers || answers.length !== 7) {
    return { value: 0, formattedValue: '--', interpretation: 'Debe responder las 7 preguntas del cuestionario' };
  }
  const score = answers.reduce((acc, curr) => acc + (Number(curr) || 0), 0);

  let severity = 'Ansiedad mínima (0 - 4 puntos)';
  let riskLevel: CalculationResult['riskLevel'] = 'low';

  if (score >= 15) {
    severity = 'Ansiedad Severa (15 - 21 puntos) — Requiere evaluación psiquiátrica / psicoterapéutica activa.';
    riskLevel = 'critical';
  } else if (score >= 10) {
    severity = 'Ansiedad Moderada (10 - 14 puntos) — Punto de corte clínico habitual para trastorno de ansiedad generalizada.';
    riskLevel = 'high';
  } else if (score >= 5) {
    severity = 'Ansiedad Leve (5 - 9 puntos).';
    riskLevel = 'moderate';
  }

  return {
    value: score,
    formattedValue: `${score} / 21 puntos`,
    interpretation: severity,
    riskLevel,
    secondaryValues: [
      { label: 'Sensibilidad y especificidad', value: 'Sensibilidad 89%, Especificidad 82% para TAG con corte ≥ 10' },
      { label: 'Referencia', value: 'Spitzer RL et al., Arch Intern Med 2006' }
    ]
  };
}

export function calculateAUDITC(answers: number[], sex: 'male' | 'female'): CalculationResult {
  if (!answers || answers.length !== 3) {
    return { value: 0, formattedValue: '--', interpretation: 'Debe responder las 3 preguntas de AUDIT-C' };
  }
  const score = answers.reduce((acc, curr) => acc + (Number(curr) || 0), 0);
  const cutoff = sex === 'male' ? 4 : 3;
  const isPositive = score >= cutoff;

  return {
    value: score,
    formattedValue: `${score} / 12 puntos`,
    interpretation: isPositive
      ? `AUDIT-C Positivo (≥ ${cutoff} en ${sex === 'male' ? 'hombres' : 'mujeres'}): Consumo de alcohol de riesgo o probable trastorno por uso de alcohol.`
      : 'AUDIT-C Negativo: Consumo de alcohol de bajo riesgo.',
    riskLevel: isPositive ? 'high' : 'low'
  };
}
