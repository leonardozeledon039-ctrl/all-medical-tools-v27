import { CalculationResult } from '../types';

export interface ApgarInputs {
  heartRate: number; // 0: ausente, 1: <100 lpm, 2: >=100 lpm
  respiration: number; // 0: ausente, 1: débil/irregular/llanto débil, 2: bueno/llanto fuerte
  muscleTone: number; // 0: flácido, 1: cierta flexión de extremidades, 2: movimiento activo
  reflexIrritability: number; // 0: sin respuesta, 1: mueca, 2: tos/estornudo/llanto vigoroso
  color: number; // 0: azul/pálido, 1: cuerpo rosado/extremidades azules (acrocianosis), 2: completamente rosado
}

export function calculateApgar(inputs: ApgarInputs): CalculationResult {
  const score =
    inputs.heartRate +
    inputs.respiration +
    inputs.muscleTone +
    inputs.reflexIrritability +
    inputs.color;

  let interpretation = 'Recién nacido en estado excelente / vigoroso (7 - 10 puntos)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score <= 3) {
    interpretation = 'Depresión neonatal severa (0 - 3 puntos) — Requiere reanimación neonatal inmediata (PRN).';
    riskLevel = 'critical';
  } else if (score <= 6) {
    interpretation = 'Depresión neonatal moderada (4 - 6 puntos) — Requiere asistencia ventilatoria y soporte.';
    riskLevel = 'high';
  }

  return {
    value: score,
    formattedValue: `${score} / 10 puntos`,
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Frecuencia cardíaca', value: `${inputs.heartRate} pts` },
      { label: 'Esfuerzo respiratorio', value: `${inputs.respiration} pts` },
      { label: 'Tono muscular', value: `${inputs.muscleTone} pts` },
      { label: 'Respuesta a estímulos', value: `${inputs.reflexIrritability} pts` },
      { label: 'Coloración', value: `${inputs.color} pts` }
    ]
  };
}

export interface SilvermanAndersenInputs {
  chestThoraxRetraction: number; // 0: sincrónico, 1: retraso inspiratorio, 2: balanceo / paradoja
  intercostalRetraction: number; // 0: ausente, 1: leve, 2: marcada
  xiphoidRetraction: number; // 0: ausente, 1: leve, 2: marcada
  nasalFlaring: number; // 0: ausente, 1: leve, 2: marcado
  expiratoryGrunt: number; // 0: ausente, 1: audible con estetoscopio, 2: audible sin estetoscopio
}

export function calculateSilvermanAndersen(inputs: SilvermanAndersenInputs): CalculationResult {
  // In Silverman: 0 is best, 10 is worst respiratory distress
  const score =
    inputs.chestThoraxRetraction +
    inputs.intercostalRetraction +
    inputs.xiphoidRetraction +
    inputs.nasalFlaring +
    inputs.expiratoryGrunt;

  let interpretation = 'Sin dificultad respiratoria (0 puntos)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score >= 7) {
    interpretation = 'Dificultad respiratoria severa (7 - 10 puntos) — Falla respiratoria inminente; asistencia ventilatoria urgente.';
    riskLevel = 'critical';
  } else if (score >= 4) {
    interpretation = 'Dificultad respiratoria moderada (4 - 6 puntos)';
    riskLevel = 'high';
  } else if (score >= 1) {
    interpretation = 'Dificultad respiratoria leve (1 - 3 puntos)';
    riskLevel = 'moderate';
  }

  return {
    value: score,
    formattedValue: `${score} / 10 puntos`,
    interpretation,
    riskLevel
  };
}

export function calculatePediatricWeightBasedDose(
  weightKg: number,
  dosePerKg: number,
  frequencyDosesPerDay: number = 1,
  maxDailyDose?: number
): CalculationResult {
  if (!weightKg || !dosePerKg || weightKg <= 0 || dosePerKg <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese peso y dosis en mg/kg' };
  }
  const singleDose = weightKg * dosePerKg;
  let totalDailyDose = singleDose * frequencyDosesPerDay;
  let warning: string | undefined = undefined;

  if (maxDailyDose && totalDailyDose > maxDailyDose) {
    warning = `La dosis calculada (${totalDailyDose.toFixed(1)} mg/día) supera la dosis máxima recomendada (${maxDailyDose} mg/día). Se ajusta al tope máximo.`;
    totalDailyDose = maxDailyDose;
  }

  return {
    value: Math.round(singleDose * 10) / 10,
    formattedValue: `${(Math.round(singleDose * 10) / 10).toFixed(1)} mg`,
    unit: 'mg por dosis',
    interpretation: `Dosis por toma: ${(singleDose).toFixed(1)} mg (para ${frequencyDosesPerDay} tomas al día = ${totalDailyDose.toFixed(1)} mg/día total)`,
    riskLevel: warning ? 'high' : 'normal',
    warnings: warning ? [warning] : undefined
  };
}
