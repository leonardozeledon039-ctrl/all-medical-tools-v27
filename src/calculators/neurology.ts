import { CalculationResult } from '../types';

export interface GCSInputs {
  eyeResponse?: number;
  verbalResponse?: number;
  motorResponse?: number;
}

export function calculateGCS(
  eyeOrInputs: GCSInputs | number,
  verbal?: number,
  motor?: number
): CalculationResult {
  let inputs: { eyeResponse: number; verbalResponse: number; motorResponse: number };

  if (typeof eyeOrInputs === 'number') {
    inputs = {
      eyeResponse: eyeOrInputs,
      verbalResponse: verbal ?? 5,
      motorResponse: motor ?? 6
    };
  } else {
    inputs = {
      eyeResponse: eyeOrInputs.eyeResponse ?? 4,
      verbalResponse: eyeOrInputs.verbalResponse ?? 5,
      motorResponse: eyeOrInputs.motorResponse ?? 6
    };
  }

  const total = inputs.eyeResponse + inputs.verbalResponse + inputs.motorResponse;


  let severity = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (total <= 8) {
    severity = 'Trauma Craneoencefálico Severo / Coma (GCS ≤ 8). Indicación clásica de aislamiento de vía aérea / intubación.';
    riskLevel = 'critical';
  } else if (total <= 12) {
    severity = 'Trauma Craneoencefálico Moderado (GCS 9 - 12). Monitorización neurológica continua e imagen urgente.';
    riskLevel = 'high';
  } else {
    severity = 'Trauma Craneoencefálico Leve (GCS 13 - 15).';
    riskLevel = 'low';
  }

  return {
    value: total,
    formattedValue: `${total} / 15`,
    interpretation: severity,
    riskLevel,
    secondaryValues: [
      { label: 'Apertura ocular (E)', value: `${inputs.eyeResponse} / 4` },
      { label: 'Respuesta verbal (V)', value: `${inputs.verbalResponse} / 5` },
      { label: 'Respuesta motora (M)', value: `${inputs.motorResponse} / 6` },
      { label: 'Nomenclatura estándar', value: `E${inputs.eyeResponse}V${inputs.verbalResponse}M${inputs.motorResponse}` }
    ]
  };
}

export interface ABCD2Inputs {
  ageOver60: boolean; // 1
  bpHigh: boolean; // SBP >= 140 or DBP >= 90: 1
  clinicalUnilateralWeakness: boolean; // 2
  clinicalSpeechWithoutWeakness: boolean; // 1
  durationOver60Min: boolean; // 2
  duration10to59Min: boolean; // 1
  diabetes: boolean; // 1
}

export function calculateABCD2(inputs: ABCD2Inputs): CalculationResult {
  let score = 0;
  if (inputs.ageOver60) score += 1;
  if (inputs.bpHigh) score += 1;
  
  if (inputs.clinicalUnilateralWeakness) {
    score += 2;
  } else if (inputs.clinicalSpeechWithoutWeakness) {
    score += 1;
  }

  if (inputs.durationOver60Min) {
    score += 2;
  } else if (inputs.duration10to59Min) {
    score += 1;
  }

  if (inputs.diabetes) score += 1;

  let riskTier = '';
  let twoDayRisk = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score <= 3) {
    riskTier = 'Bajo riesgo de ACV tras AIT (Puntaje 0 - 3)';
    twoDayRisk = '1.0% de riesgo de ACV a las 48 horas';
    riskLevel = 'low';
  } else if (score <= 5) {
    riskTier = 'Riesgo moderado de ACV tras AIT (Puntaje 4 - 5)';
    twoDayRisk = '4.1% de riesgo de ACV a las 48 horas';
    riskLevel = 'moderate';
  } else {
    riskTier = 'Alto riesgo de ACV tras AIT (Puntaje 6 - 7)';
    twoDayRisk = '8.1% de riesgo de ACV a las 48 horas';
    riskLevel = 'critical';
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: `${riskTier} — ${twoDayRisk}`,
    riskLevel,
    secondaryValues: [
      { label: 'Riesgo a 7 días', value: score <= 3 ? '1.2%' : score <= 5 ? '5.9%' : '11.7%' },
      { label: 'Riesgo a 90 días', value: score <= 3 ? '3.1%' : score <= 5 ? '9.8%' : '17.8%' }
    ]
  };
}

export interface ICHScoreInputs {
  gcs: number; // 3-4: 2, 5-12: 1, 13-15: 0
  ichVolumeOver30ml: boolean; // 1
  intraventricularHemorrhage: boolean; // 1
  infratentorialOrigin: boolean; // 1
  ageOver80: boolean; // 1
}

export function calculateICHScore(inputs: ICHScoreInputs): CalculationResult {
  let score = 0;
  if (inputs.gcs <= 4) {
    score += 2;
  } else if (inputs.gcs <= 12) {
    score += 1;
  }

  if (inputs.ichVolumeOver30ml) score += 1;
  if (inputs.intraventricularHemorrhage) score += 1;
  if (inputs.infratentorialOrigin) score += 1;
  if (inputs.ageOver80) score += 1;

  const mortality30dTable: { [key: number]: string } = {
    0: '0%',
    1: '13%',
    2: '26%',
    3: '72%',
    4: '97%',
    5: '100%',
    6: '100%'
  };

  const mortality = mortality30dTable[score] || '100%';
  const riskLevel: CalculationResult['riskLevel'] = score >= 3 ? 'critical' : score >= 1 ? 'high' : 'normal';

  return {
    value: score,
    formattedValue: `${score} / 6 puntos`,
    interpretation: `Mortalidad estimada a 30 días en hemorragia intracerebral: ${mortality}`,
    riskLevel,
    secondaryValues: [
      { label: 'Referencia', value: 'Hemphill et al., Stroke 2001' }
    ]
  };
}
