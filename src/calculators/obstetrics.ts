import { CalculationResult } from '../types';

export function calculateGestationalAgeLMP(lmpDateString: string, evaluationDateString?: string): CalculationResult {
  if (!lmpDateString) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese la fecha de última menstruación (FUM)' };
  }
  const lmp = new Date(lmpDateString);
  const evalDate = evaluationDateString ? new Date(evaluationDateString) : new Date();

  const diffMs = evalDate.getTime() - lmp.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0 || diffDays > 300) {
    return { value: 0, formattedValue: '--', interpretation: 'Fecha de FUM fuera de rango gestacional viable (0 a 43 semanas)' };
  }

  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;

  // Naegele's Rule: LMP + 1 year - 3 months + 7 days = LMP + 280 days
  const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
  const eddFormatted = edd.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' });

  let trimester = 'Primer Trimestre (< 14 semanas)';
  if (weeks >= 28) {
    trimester = 'Tercer Trimestre (≥ 28 semanas)';
  } else if (weeks >= 14) {
    trimester = 'Segundo Trimestre (14 - 27.6 semanas)';
  }

  return {
    value: weeks + days / 7,
    formattedValue: `${weeks} semanas + ${days} días`,
    interpretation: `Edad Gestacional por FUM: ${weeks} semanas y ${days} días (${trimester})`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Fecha Probable de Parto (Regla de Naegele)', value: eddFormatted },
      { label: 'Días totales transcurridos', value: `${diffDays} días` }
    ]
  };
}

export interface BishopScoreInputs {
  dilationCm: number; // 0: 0, 1: 1-2, 2: 3-4, 3: >=5
  effacementPercent: number; // 0: 0-30%, 1: 40-50%, 2: 60-70%, 3: >=80%
  stationStation: number; // 0: -3, 1: -2, 2: -1/0, 3: +1/+2
  cervicalConsistency: number; // 0: firme, 1: media, 2: blanda
  cervicalPosition: number; // 0: posterior, 1: intermedia, 2: anterior
}

export function calculateBishopScore(inputs: BishopScoreInputs): CalculationResult {
  const score =
    inputs.dilationCm +
    inputs.effacementPercent +
    inputs.stationStation +
    inputs.cervicalConsistency +
    inputs.cervicalPosition;

  let interpretation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score >= 8) {
    interpretation = 'Cuello uterino maduro / Favorable (Score ≥ 8). Alta probabilidad de parto vaginal exitoso con inducción con oxitocina.';
    riskLevel = 'normal';
  } else if (score <= 5) {
    interpretation = 'Cuello uterino inmaduro / Desfavorable (Score ≤ 5). Se recomienda maduración cervical previa (prostaglandinas / balón mecánico) antes de inducir.';
    riskLevel = 'moderate';
  } else {
    interpretation = 'Cuello uterino intermedio (Score 6 - 7).';
    riskLevel = 'normal';
  }

  return {
    value: score,
    formattedValue: `${score} / 13 puntos`,
    interpretation,
    riskLevel
  };
}

export const calculateGestationalAgeByLMP = calculateGestationalAgeLMP;

