import { CalculationResult } from '../types';

export interface CURB65Inputs {
  confusion?: boolean;
  bunOver19?: boolean;
  respiratoryRateOver30?: boolean;
  rrOver30?: boolean;
  lowBloodPressure?: boolean;
  lowBp?: boolean;
  ageOver65?: boolean;
}

export function calculateCURB65(
  confusionOrInputs: CURB65Inputs | boolean,
  bunOver19?: boolean,
  rrOver30?: boolean,
  lowBp?: boolean,
  ageOver65?: boolean
): CalculationResult {
  let inputs: CURB65Inputs;
  if (typeof confusionOrInputs === 'boolean') {
    inputs = {
      confusion: confusionOrInputs,
      bunOver19: bunOver19 ?? false,
      respiratoryRateOver30: rrOver30 ?? false,
      lowBloodPressure: lowBp ?? false,
      ageOver65: ageOver65 ?? false
    };
  } else {
    inputs = confusionOrInputs;
  }

  let score = 0;
  if (inputs.confusion) score += 1;
  if (inputs.bunOver19) score += 1;
  if (inputs.respiratoryRateOver30 || inputs.rrOver30) score += 1;
  if (inputs.lowBloodPressure || inputs.lowBp) score += 1;
  if (inputs.ageOver65) score += 1;


  let mortality = '';
  let recommendation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  switch (score) {
    case 0:
    case 1:
      mortality = '0.6% - 2.7%';
      recommendation = 'Bajo riesgo. Considerar manejo ambulatorio seguro.';
      riskLevel = 'low';
      break;
    case 2:
      mortality = '6.8%';
      recommendation = 'Riesgo moderado. Considerar hospitalización en sala general o estancia corta supervisada.';
      riskLevel = 'moderate';
      break;
    case 3:
      mortality = '14.0%';
      recommendation = 'Alto riesgo. Hospitalización obligatoria. Evaluar ingreso a UCI.';
      riskLevel = 'high';
      break;
    case 4:
    case 5:
      mortality = '27.8% - 30.0%';
      recommendation = 'Riesgo severo / Crítico. Hospitalización urgente. Valoración inmediata para ingreso en UCI.';
      riskLevel = 'critical';
      break;
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: recommendation,
    riskLevel,
    secondaryValues: [
      { label: 'Mortalidad a 30 días estimada', value: mortality },
      { label: 'Estratificación', value: score <= 1 ? 'Grupo 1 (Bajo riesgo)' : score === 2 ? 'Grupo 2 (Riesgo intermedio)' : 'Grupo 3 (Alto riesgo)' }
    ]
  };
}

export function calculateAaGradient(
  pao2: number,
  paco2: number,
  fio2Fraction: number = 0.21,
  patm: number = 760,
  waterVaporPressure: number = 47,
  respiratoryQuotient: number = 0.8,
  patientAgeYears?: number
): CalculationResult {
  if (!pao2 || !paco2 || pao2 <= 0 || paco2 <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese PaO₂ y PaCO₂' };
  }
  // PAO2 = (Patm - PH2O) * FiO2 - (PaCO2 / R)
  const alveolarO2 = (patm - waterVaporPressure) * fio2Fraction - (paco2 / respiratoryQuotient);
  const aaGradient = alveolarO2 - pao2;
  const rounded = Math.round(aaGradient * 10) / 10;

  // Expected Aa gradient by age: (Age / 4) + 4  OR  (Age + 10) / 4
  let expectedByAge: number | null = null;
  if (patientAgeYears && patientAgeYears > 0) {
    expectedByAge = Math.round(((patientAgeYears / 4) + 4) * 10) / 10;
  }

  let interpretation = 'Gradiente A-a normal (≤ 10 - 15 mmHg en aire ambiente)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (aaGradient > (expectedByAge ? expectedByAge + 5 : 20)) {
    interpretation = 'Gradiente A-a aumentado (Sugiere cortocircuito/shunt intrapulmonar, alteración V/Q o alteración de difusión)';
    riskLevel = 'high';
  }

  const secondary: { label: string; value: string | number; unit?: string }[] = [
    { label: 'PAO₂ alveolar calculada', value: alveolarO2.toFixed(1), unit: 'mmHg' }
  ];

  if (expectedByAge !== null) {
    secondary.push({ label: 'Gradiente A-a esperado para la edad', value: `${expectedByAge} mmHg` });
  }

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(1)} mmHg`,
    unit: 'mmHg',
    interpretation,
    riskLevel,
    secondaryValues: secondary
  };
}

export function calculateROXIndex(
  spo2Percent: number,
  fio2Fraction: number,
  respiratoryRateRpm: number
): CalculationResult {
  if (!spo2Percent || !fio2Fraction || !respiratoryRateRpm || fio2Fraction <= 0 || respiratoryRateRpm <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese SpO₂ (%), FiO₂ (0.21 - 1.0) y Frecuencia Respiratoria' };
  }
  // ROX Index = (SpO2 / FiO2) / RR
  const rox = (spo2Percent / fio2Fraction) / respiratoryRateRpm;
  const rounded = Math.round(rox * 100) / 100;

  let interpretation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (rox >= 4.88) {
    interpretation = 'ROX ≥ 4.88: Bajo riesgo de fracaso de Cánula Nasal de Alto Flujo (CNAF). Continuar terapia.';
    riskLevel = 'normal';
  } else if (rox >= 3.85 && rox < 4.88) {
    interpretation = 'ROX 3.85 - 4.87: Zona intermedia. Revaluar estrechamente en 1 - 2 horas.';
    riskLevel = 'moderate';
  } else {
    interpretation = 'ROX < 3.85: Alto riesgo de fracaso de CNAF. Considerar intubación orotraqueal / ventilación mecánica invasiva temprana.';
    riskLevel = 'critical';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(2),
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Relación SpO₂ / FiO₂', value: (spo2Percent / fio2Fraction).toFixed(1) },
      { label: 'Momento de evaluación validado', value: 'Evaluar a las 2h, 6h y 12h de iniciada la CNAF' }
    ]
  };
}

export function calculateTidalVolumePBW(
  heightCm: number,
  sex: 'male' | 'female',
  targetMlKg: number = 6
): CalculationResult {
  if (!heightCm || heightCm < 120 || heightCm > 230) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese talla en cm (120 - 230 cm)' };
  }
  const heightInches = heightCm / 2.54;
  const inchesOver5Ft = Math.max(0, heightInches - 60);

  // Predicted Body Weight (PBW / ARDSNet)
  const pbw = sex === 'male' ? 50 + 0.91 * (heightCm - 152.4) : 45.5 + 0.91 * (heightCm - 152.4);
  const targetVt = pbw * targetMlKg;

  return {
    value: Math.round(targetVt),
    formattedValue: `${Math.round(targetVt)} mL`,
    unit: 'mL',
    interpretation: `Volumen corriente de ${targetMlKg} mL/kg de Peso Predicho (Ventilación Protectora ARDSNet)`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Peso Corporal Predicho (PBW)', value: pbw.toFixed(1), unit: 'kg' },
      { label: '4 mL/kg (Mínimo ARDS)', value: `${Math.round(pbw * 4)} mL` },
      { label: '6 mL/kg (Estándar ARDS)', value: `${Math.round(pbw * 6)} mL` },
      { label: '8 mL/kg (Máximo protector)', value: `${Math.round(pbw * 8)} mL` }
    ]
  };
}
