import type { CalculationResult } from '../types';

const validPositive = (n: number): boolean => Number.isFinite(n) && n > 0;
const validSex = (sex: string): boolean => sex === 'male' || sex === 'female';


export function calculateCockcroftGault(
  ageYears: number,
  weightKg: number,
  serumCreatinineMgDl: number,
  sex: 'male' | 'female'
): CalculationResult {
  if (!Number.isFinite(ageYears) || !Number.isFinite(weightKg) || !Number.isFinite(serumCreatinineMgDl) || ageYears <= 0 || ageYears >= 140 || weightKg <= 0 || serumCreatinineMgDl <= 0 || !validSex(sex)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese edad, peso, creatinina y sexo' };
  }
  // Formula: ((140 - Age) * Weight) / (72 * SCr) * (0.85 if female)
  let crcl = ((140 - ageYears) * weightKg) / (72 * serumCreatinineMgDl);
  if (sex === 'female') {
    crcl *= 0.85;
  }

  const rounded = Math.round(crcl * 10) / 10;
  let interpretation = 'Aclaramiento calculado ≥ 90 mL/min; interpretar según contexto clínico';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (crcl < 15) {
    interpretation = 'Aclaramiento de creatinina muy disminuido (< 15 mL/min); no establece por sí solo diagnóstico de ERC';
    riskLevel = 'critical';
  } else if (crcl < 30) {
    interpretation = 'Disminución severa del aclaramiento (15 - 29 mL/min)';
    riskLevel = 'high';
  } else if (crcl < 60) {
    interpretation = 'Disminución moderada del aclaramiento (30 - 59 mL/min)';
    riskLevel = 'moderate';
  } else if (crcl < 90) {
    interpretation = 'Disminución leve del aclaramiento (60 - 89 mL/min)';
    riskLevel = 'low';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'mL/min',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Uso clínico principal', value: 'Ajuste de dosis farmacológicas según ficha técnica' }
    ]
  };
}

export function calculateCKDEPI2021(
  serumCreatinineMgDl: number,
  ageYears: number,
  sex: 'male' | 'female'
): CalculationResult {
  if (!validPositive(serumCreatinineMgDl) || !Number.isFinite(ageYears) || ageYears < 18 || ageYears >= 140 || !validSex(sex)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese creatinina válida y edad ≥ 18 años' };
  }
  // 2021 CKD-EPI Refit Creatinine Equation (Inker et al., NEJM 2021 - Sin coeficiente de raza)
  // eGFR = 142 * min(Scr/kappa, 1)^alpha * max(Scr/kappa, 1)^(-1.200) * 0.9938^Age * (1.012 if female)
  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.241 : -0.302;
  const femaleMult = sex === 'female' ? 1.012 : 1.0;

  const minTerm = Math.pow(Math.min(serumCreatinineMgDl / kappa, 1), alpha);
  const maxTerm = Math.pow(Math.max(serumCreatinineMgDl / kappa, 1), -1.200);
  const ageTerm = Math.pow(0.9938, ageYears);

  const egfr = 142 * minTerm * maxTerm * ageTerm * femaleMult;
  const rounded = Math.round(egfr);

  let ckdStage = 'G1: TFG Normal o Elevada (≥ 90 mL/min/1.73m²)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (egfr < 15) {
    ckdStage = 'G5: TFG < 15 mL/min/1.73m² (no establece por sí sola ERC)' ;
    riskLevel = 'critical';
  } else if (egfr < 30) {
    ckdStage = 'G4: TFG Severamente disminuida (15 - 29 mL/min/1.73m²)';
    riskLevel = 'high';
  } else if (egfr < 45) {
    ckdStage = 'G3b: TFG Moderada a severamente disminuida (30 - 44 mL/min/1.73m²)';
    riskLevel = 'high';
  } else if (egfr < 60) {
    ckdStage = 'G3a: TFG Leve a moderadamente disminuida (45 - 59 mL/min/1.73m²)';
    riskLevel = 'moderate';
  } else if (egfr < 90) {
    ckdStage = 'G2: TFG Levemente disminuida (60 - 89 mL/min/1.73m²)';
    riskLevel = 'low';
  }

  return {
    value: rounded,
    formattedValue: rounded.toString(),
    unit: 'mL/min/1.73 m²',
    interpretation: `TFG estimada (CKD-EPI 2021): ${ckdStage}. La clasificación de ERC requiere persistencia y evaluación de albuminuria u otros marcadores.`,
    riskLevel,
    secondaryValues: [
      { label: 'Ecuación estándar', value: 'CKD-EPI 2021 (KDIGO Guidelines, sin ajuste por raza)' }
    ]
  };
}

export function calculateSchwartzPediatric(
  heightCm: number,
  serumCreatinineMgDl: number,
  kFactor: number = 0.413
): CalculationResult {
  if (!validPositive(heightCm) || !validPositive(serumCreatinineMgDl) || !Number.isFinite(kFactor) || kFactor <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese talla en cm y creatinina sérica' };
  }
  // Bedside Schwartz equation: eGFR = (0.413 * Height_cm) / Serum_Cr
  const egfr = (kFactor * heightCm) / serumCreatinineMgDl;
  const rounded = Math.round(egfr * 10) / 10;

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'mL/min/1.73 m²',
    interpretation: 'Tasa de Filtrado Glomerular Pediátrica estimada (Fórmula Bedside Schwartz)',
    riskLevel: rounded < 60 ? 'high' : rounded < 90 ? 'moderate' : 'normal'
  };
}

export function calculateFENa(
  urineSodium: number,
  serumSodium: number,
  urineCreatinine: number,
  serumCreatinine: number
): CalculationResult {
  if (![urineSodium, serumSodium, urineCreatinine, serumCreatinine].every(validPositive)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese todos los valores de Sodio y Creatinina séricos y urinarios' };
  }
  // FENa (%) = (U_Na * S_Cr) / (S_Na * U_Cr) * 100
  const fena = ((urineSodium * serumCreatinine) / (serumSodium * urineCreatinine)) * 100;
  const rounded = Math.round(fena * 100) / 100;

  let interpretation = 'FENa > 2%: Sugestivo de Causa Intrínseca / Necrosis Tubular Aguda (NTA)';
  let riskLevel: CalculationResult['riskLevel'] = 'high';

  if (fena < 1.0) {
    interpretation = 'FENa < 1%: Sugestivo de Causa Prerrenal (Hipoperfusión / Avidez de sodio)';
    riskLevel = 'moderate';
  } else if (fena >= 1.0 && fena <= 2.0) {
    interpretation = 'FENa 1 - 2%: Zona indeterminada / Causa mixta';
    riskLevel = 'normal';
  }

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(2)}%`,
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Nota clínica', value: 'Puede ser poco fiable con diuréticos, sepsis, ERC u otras situaciones; FEUrea también tiene limitaciones' }
    ]
  };
}

export function calculateFEUrea(
  urineUrea: number,
  serumUrea: number,
  urineCreatinine: number,
  serumCreatinine: number
): CalculationResult {
  if (![urineUrea, serumUrea, urineCreatinine, serumCreatinine].every(validPositive)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese valores de Urea y Creatinina séricos y urinarios' };
  }
  // FEUrea (%) = (U_Urea * S_Cr) / (S_Urea * U_Cr) * 100
  const feUrea = ((urineUrea * serumCreatinine) / (serumUrea * urineCreatinine)) * 100;
  const rounded = Math.round(feUrea * 10) / 10;

  const isPrerenal = feUrea < 35;

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(1)}%`,
    interpretation: isPrerenal
      ? 'FEUrea < 35%: Puede apoyar etiología prerrenal; interpretar con contexto clínico, incluso si recibe diuréticos'
      : 'FEUrea ≥ 35%: No confirma etiología intrínseca; interpretar con contexto clínico',
    riskLevel: isPrerenal ? 'moderate' : 'high'
  };
}

export function calculateBedsideSchwartz(
  heightCm: number,
  serumCreatinineMgDl: number
): CalculationResult {
  if (!validPositive(heightCm) || !validPositive(serumCreatinineMgDl)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese talla en cm y creatinina sérica en mg/dL' };
  }
  // Bedside Schwartz equation (2009 update): eGFR = 0.413 * Height (cm) / SCr (mg/dL)
  const egfr = (0.413 * heightCm) / serumCreatinineMgDl;
  const rounded = Math.round(egfr * 10) / 10;

  let interpretation = 'Filtrado glomerular pediátrico estimado (Fórmula de Schwartz revisada 2009)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (egfr < 15) {
    riskLevel = 'critical';
    interpretation = 'TFG pediátrica estimada < 15 mL/min/1.73m²; requiere evaluación clínica urgente, no diagnóstico aislado';
  } else if (egfr < 60) {
    riskLevel = 'high';
    interpretation = 'Disminución moderada a severa del filtrado glomerular pediátrico';
  } else if (egfr < 90) {
    riskLevel = 'moderate';
    interpretation = 'Disminución leve del filtrado glomerular pediátrico';
  }

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(1)} mL/min/1.73m²`,
    unit: 'mL/min/1.73m²',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Constante k', value: '0.413 (estandarizada con método enzimático trazable por IDMS)' },
      { label: 'Población diana', value: 'Pacientes de 1 a 18 años' }
    ]
  };
}

export function calculateFreeWaterDeficit(
  serumSodium: number,
  weightKg: number,
  sex: 'male' | 'female',
  ageCategory: 'adult' | 'elderly' = 'adult',
  targetSodium: number = 140
): CalculationResult {
  if (!Number.isFinite(serumSodium) || serumSodium <= 140 || !validPositive(weightKg) || !validPositive(targetSodium) || targetSodium >= serumSodium || !validSex(sex) || !['adult', 'elderly'].includes(ageCategory)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Sodio sérico (> 140 mEq/L) y Peso' };
  }
  let factor = 0.6;
  if (sex === 'male') {
    factor = ageCategory === 'elderly' ? 0.5 : 0.6;
  } else {
    factor = ageCategory === 'elderly' ? 0.45 : 0.5;
  }

  const tbw = weightKg * factor;
  const deficit = tbw * ((serumSodium / targetSodium) - 1);
  const rounded = Math.round(deficit * 10) / 10;

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'Litros',
    interpretation: `Déficit de Agua Libre estimado para alcanzar Na de ${targetSodium} mEq/L`,
    riskLevel: 'high',
    secondaryValues: [
      { label: 'Agua Corporal Total estimada (ACT)', value: `${tbw.toFixed(1)} L` },
      { label: 'Precaución', value: 'La velocidad de corrección requiere valoración individual según duración, síntomas y riesgo clínico.' }
    ]
  };
}


