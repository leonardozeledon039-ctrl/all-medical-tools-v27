import { CalculationResult } from '../types';

export interface QSOFAInputs {
  alteredMentalStatus?: boolean;
  respiratoryRateOver22?: boolean;
  systolicBpUnder100?: boolean;
  systolicBPUnder100?: boolean;
}

export function calculateQSOFA(
  amsOrInputs: QSOFAInputs | boolean,
  rrOver22?: boolean,
  sbpUnder100?: boolean
): CalculationResult {
  let inputs: QSOFAInputs;
  if (typeof amsOrInputs === 'boolean') {
    inputs = {
      alteredMentalStatus: amsOrInputs,
      respiratoryRateOver22: rrOver22 ?? false,
      systolicBpUnder100: sbpUnder100 ?? false
    };
  } else {
    inputs = amsOrInputs;
  }

  let score = 0;
  if (inputs.alteredMentalStatus) score += 1;
  if (inputs.respiratoryRateOver22) score += 1;
  if (inputs.systolicBpUnder100 || inputs.systolicBPUnder100) score += 1;


  const isPositive = score >= 2;
  const riskLevel: CalculationResult['riskLevel'] = isPositive ? 'critical' : 'normal';

  return {
    value: score,
    formattedValue: `${score} / 3 puntos`,
    interpretation: isPositive
      ? 'qSOFA POSITIVO (≥ 2 criterios): Alto riesgo de deterioro clínico, estancia prolongada en UCI y mortalidad hospitalaria. Evaluar disfunción orgánica (SOFA completo).'
      : 'qSOFA Negativo (< 2 criterios): No excluye sepsis pero indica menor riesgo inmediato de mortalidad.',
    riskLevel,
    secondaryValues: [
      { label: 'Criterios cumplidos', value: `${score} de 3 variables clínicas` },
      { label: 'Consenso Sepsis-3', value: 'Singer et al., JAMA 2016' }
    ]
  };
}

export interface SIRSInputs {
  tempAbnormal: boolean; // Temp > 38°C or < 36°C
  heartRateOver90: boolean; // HR > 90 bpm
  respiratoryRateOver20: boolean; // RR > 20 rpm or PaCO2 < 32 mmHg
  wbcAbnormal: boolean; // WBC > 12,000, < 4,000 or > 10% bands
}

export function calculateSIRS(inputs: SIRSInputs): CalculationResult {
  let score = 0;
  if (inputs.tempAbnormal) score += 1;
  if (inputs.heartRateOver90) score += 1;
  if (inputs.respiratoryRateOver20) score += 1;
  if (inputs.wbcAbnormal) score += 1;

  const isSIRS = score >= 2;

  return {
    value: score,
    formattedValue: `${score} / 4 criterios`,
    interpretation: isSIRS
      ? 'Criterios de SIRS Positivos (≥ 2). Si existe sospecha de foco infeccioso, clasifica como Sepsis (Consenso Sepsis-2).'
      : 'Criterios de SIRS Negativos (< 2).',
    riskLevel: isSIRS ? 'high' : 'normal'
  };
}

export interface SOFAInputs {
  respirationPaO2FiO2: number; // 0: >=400, 1: <400, 2: <300, 3: <200 w/ vent, 4: <100 w/ vent
  coagulationPlatelets: number; // 0: >=150, 1: <150, 2: <100, 3: <50, 4: <20
  liverBilirubin: number; // 0: <1.2, 1: 1.2-1.9, 2: 2.0-5.9, 3: 6.0-11.9, 4: >=12.0
  cardiovascularMAP: number; // 0: MAP>=70, 1: MAP<70, 2: Dopamina <=5, 3: Dopamina >5 o Norepi <=0.1, 4: Norepi >0.1
  cnsGlasgow: number; // 0: 15, 1: 13-14, 2: 10-12, 3: 6-9, 4: <6
  renalCreatinineOrUrine: number; // 0: <1.2, 1: 1.2-1.9, 2: 2.0-3.4, 3: 3.5-4.9 o <500ml/d, 4: >=5.0 o <200ml/d
}

export function calculateSOFA(inputs: SOFAInputs): CalculationResult {
  const total =
    inputs.respirationPaO2FiO2 +
    inputs.coagulationPlatelets +
    inputs.liverBilirubin +
    inputs.cardiovascularMAP +
    inputs.cnsGlasgow +
    inputs.renalCreatinineOrUrine;

  let mortality = '< 10%';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (total >= 15) {
    mortality = '> 80%';
    riskLevel = 'critical';
  } else if (total >= 12) {
    mortality = '50% - 80%';
    riskLevel = 'critical';
  } else if (total >= 9) {
    mortality = '30% - 50%';
    riskLevel = 'high';
  } else if (total >= 6) {
    mortality = '15% - 30%';
    riskLevel = 'high';
  } else if (total >= 2) {
    mortality = '10% - 15%';
    riskLevel = 'moderate';
  }

  return {
    value: total,
    formattedValue: `${total} / 24 puntos`,
    interpretation: `Score SOFA total. Mortalidad estimada en UCI: ${mortality}. Un incremento agudo de ≥ 2 puntos define disfunción orgánica en sepsis (Sepsis-3).`,
    riskLevel,
    secondaryValues: [
      { label: 'Respiratorio (PaO₂/FiO₂)', value: `${inputs.respirationPaO2FiO2} pts` },
      { label: 'Coagulación (Plaquetas)', value: `${inputs.coagulationPlatelets} pts` },
      { label: 'Hepático (Bilirrubina)', value: `${inputs.liverBilirubin} pts` },
      { label: 'Cardiovascular (PAM/Vasopresores)', value: `${inputs.cardiovascularMAP} pts` },
      { label: 'Neurológico (GCS)', value: `${inputs.cnsGlasgow} pts` },
      { label: 'Renal (Creatinina/Diuresis)', value: `${inputs.renalCreatinineOrUrine} pts` }
    ]
  };
}

export const calculateqSOFA = calculateQSOFA;
export const calculateSOFAScore = calculateSOFA;

