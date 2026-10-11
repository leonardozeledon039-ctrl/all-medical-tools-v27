import { CalculationResult } from '../types';

export interface RCRIInputs {
  highRiskSurgery: boolean; // Suprainguinal vascular, intraperitoneal, intrathoracic: 1
  historyIschemicHeartDisease: boolean; // History of MI, positive stress test, angina, nitrate use, ECG Q-waves: 1
  historyHeartFailure: boolean; // History of HF, pulmonary edema, PND, S3 gallop, rales: 1
  historyCerebrovascularDisease: boolean; // TIA or stroke: 1
  preoperativeInsulinTreatment: boolean; // Insulin therapy for diabetes: 1
  preoperativeCreatinineOver2: boolean; // Preop Cr > 2.0 mg/dL (177 µmol/L): 1
}

export function calculateRCRI(inputs: RCRIInputs): CalculationResult {
  let score = 0;
  if (inputs.highRiskSurgery) score += 1;
  if (inputs.historyIschemicHeartDisease) score += 1;
  if (inputs.historyHeartFailure) score += 1;
  if (inputs.historyCerebrovascularDisease) score += 1;
  if (inputs.preoperativeInsulinTreatment) score += 1;
  if (inputs.preoperativeCreatinineOver2) score += 1;

  let riskTier = 'Clase I: 0.4% de riesgo de eventos cardíacos mayores (MACE)';
  let riskLevel: CalculationResult['riskLevel'] = 'low';

  if (score === 1) {
    riskTier = 'Clase II: 0.9% de riesgo de complicaciones cardíacas mayores';
    riskLevel = 'low';
  } else if (score === 2) {
    riskTier = 'Clase III: 6.6% de riesgo de complicaciones cardíacas mayores';
    riskLevel = 'moderate';
  } else if (score >= 3) {
    riskTier = 'Clase IV: ≥ 11.0% de riesgo de complicaciones cardíacas mayores (MACE / Muerte)';
    riskLevel = 'critical';
  }

  return {
    value: score,
    formattedValue: `${score} / 6 predictores`,
    interpretation: `Índice de Riesgo Cardíaco Revisado (RCRI / Lee Index): ${riskTier}`,
    riskLevel,
    secondaryValues: [
      { label: 'Eventos MACE evaluados', value: 'Infarto de miocardio, paro cardíaco, bloqueo AV completo, edema pulmonar' },
      { label: 'Referencia', value: 'Lee TH et al., Circulation 1999' }
    ]
  };
}

export interface STOPBANGInputs {
  snoringLoudly: boolean; // S: 1
  tiredFatiguedDaytime: boolean; // T: 1
  observedApnea: boolean; // O: 1
  pressureHypertension: boolean; // P: 1
  bmiOver35: boolean; // B: 1
  ageOver50: boolean; // A: 1
  neckCircumferenceLarge: boolean; // N: >40cm in men, >35cm in women: 1
  genderMale: boolean; // G: 1
}

export function calculateSTOPBANG(inputs: STOPBANGInputs): CalculationResult {
  let score = 0;
  if (inputs.snoringLoudly) score += 1;
  if (inputs.tiredFatiguedDaytime) score += 1;
  if (inputs.observedApnea) score += 1;
  if (inputs.pressureHypertension) score += 1;
  if (inputs.bmiOver35) score += 1;
  if (inputs.ageOver50) score += 1;
  if (inputs.neckCircumferenceLarge) score += 1;
  if (inputs.genderMale) score += 1;

  let riskLevel: CalculationResult['riskLevel'] = 'normal';
  let interpretation = '';

  if (score <= 2) {
    interpretation = 'Bajo riesgo de Síndrome de Apnea Obstructiva del Sueño (SAHOS) moderado a severo.';
    riskLevel = 'low';
  } else if (score <= 4) {
    interpretation = 'Riesgo intermedio de SAHOS moderado a severo.';
    riskLevel = 'moderate';
  } else {
    interpretation = 'Alto riesgo de SAHOS moderado a severo (Score 5 - 8). Precaución en manejo de vía aérea y sedación perioperatoria.';
    riskLevel = 'critical';
  }

  return {
    value: score,
    formattedValue: `${score} / 8 puntos`,
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Aplicación perioperatoria', value: 'Identificación de pacientes en riesgo de complicaciones respiratorias postoperatorias' }
    ]
  };
}
