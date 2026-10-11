import { CalculationResult } from '../types';

export function calculateCorrectedSodiumGlucose(measuredSodium: number, glucoseMgDl: number): CalculationResult {
  if (!measuredSodium || !glucoseMgDl) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese sodio y glucosa' };
  }
  // Katz (1973): Na + 0.016 * (Glucose - 100) -> 1.6 mEq/L per 100 mg/dL over 100
  // Hillier (1999): Na + 0.024 * (Glucose - 100) -> 2.4 mEq/L per 100 mg/dL over 100
  const excessGlucose = Math.max(0, glucoseMgDl - 100);
  const katz = measuredSodium + 0.016 * excessGlucose;
  const hillier = measuredSodium + 0.024 * excessGlucose;

  const roundedKatz = Math.round(katz * 10) / 10;

  return {
    value: roundedKatz,
    formattedValue: roundedKatz.toFixed(1),
    unit: 'mEq/L',
    interpretation: 'Sodio Corregido por Hiperglucemia (Fórmula de Katz)',
    riskLevel: roundedKatz < 135 ? 'moderate' : roundedKatz > 145 ? 'high' : 'normal',
    secondaryValues: [
      { label: 'Fórmula de Hillier (2.4 factor)', value: hillier.toFixed(1), unit: 'mEq/L' },
      { label: 'Glucosa en exceso sobre 100 mg/dL', value: excessGlucose.toFixed(0), unit: 'mg/dL' }
    ]
  };
}

export function calculateAnionGap(
  sodium: number,
  chloride: number,
  bicarbonate: number,
  potassium?: number,
  albuminGdl?: number
): CalculationResult {
  if (!sodium || !chloride || !bicarbonate) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Sodio, Cloro y Bicarbonato' };
  }
  const baseAG = sodium - (chloride + bicarbonate);
  let interpretation = 'Anion Gap normal (8 - 12 mEq/L)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (baseAG > 12) {
    interpretation = 'Anion Gap elevado (Acidosis metabólica con hiato aniónico elevado - HAGMA)';
    riskLevel = 'high';
  } else if (baseAG < 8) {
    interpretation = 'Anion Gap disminuido (Considerar hipoalbuminemia, gammapatía monoclonal, intoxicación por bromuro/litio)';
    riskLevel = 'moderate';
  }

  const secondary: { label: string; value: string | number; unit?: string }[] = [];

  if (potassium && potassium > 0) {
    const agWithK = (sodium + potassium) - (chloride + bicarbonate);
    secondary.push({ label: 'Anion Gap con Potasio incluido [Na + K - (Cl + HCO3)]', value: agWithK.toFixed(1), unit: 'mEq/L' });
  }

  if (albuminGdl && albuminGdl > 0) {
    // Figge-Jabor-Kazda-Fencl: AG_corr = AG + 2.5 * (4.0 - Albumin)
    const correctedAG = baseAG + 2.5 * (4.0 - albuminGdl);
    secondary.unshift({ label: 'Anion Gap Corregido por Albúmina (Figge-Fencl)', value: correctedAG.toFixed(1), unit: 'mEq/L' });
  }

  return {
    value: Math.round(baseAG * 10) / 10,
    formattedValue: baseAG.toFixed(1),
    unit: 'mEq/L',
    interpretation,
    riskLevel,
    secondaryValues: secondary
  };
}

export function calculateSerumOsmolality(sodium: number, glucoseMgDl: number, bunMgDl: number): CalculationResult {
  if (!sodium || !glucoseMgDl || !bunMgDl) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Sodio, Glucosa y BUN' };
  }
  // Formula: 2*Na + Glucose/18 + BUN/2.8
  const calculated = 2 * sodium + (glucoseMgDl / 18) + (bunMgDl / 2.8);
  // Effective osmolality (tonicity): 2*Na + Glucose/18
  const effective = 2 * sodium + (glucoseMgDl / 18);

  const rounded = Math.round(calculated * 10) / 10;
  let interpretation = 'Osmolaridad sérica normal (275 - 295 mOsm/kg)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (calculated > 295) {
    interpretation = 'Hiperosmolaridad sérica';
    riskLevel = 'high';
  } else if (calculated < 275) {
    interpretation = 'Hipoosmolaridad sérica';
    riskLevel = 'moderate';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'mOsm/kg',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Osmolaridad efectiva / Tonicidad [2*Na + Glucosa/18]', value: effective.toFixed(1), unit: 'mOsm/kg' }
    ]
  };
}

export function calculateCorrectedCalcium(measuredCalciumMgDl: number, albuminGdl: number): CalculationResult {
  if (!measuredCalciumMgDl || !albuminGdl) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Calcio total y Albúmina' };
  }
  // Payne formula: Corrected Ca = Total Ca + 0.8 * (4.0 - Albumin)
  const corrected = measuredCalciumMgDl + 0.8 * (4.0 - albuminGdl);
  const rounded = Math.round(corrected * 10) / 10;

  let interpretation = 'Calcio corregido normal (8.5 - 10.5 mg/dL)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (corrected < 8.5) {
    interpretation = 'Hipocalcemia corregida';
    riskLevel = 'moderate';
  } else if (corrected > 10.5) {
    interpretation = 'Hipercalcemia corregida';
    riskLevel = 'high';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'mg/dL',
    interpretation,
    riskLevel
  };
}

export function calculateMentzerIndex(mcvFl: number, rbcCountMillions: number): CalculationResult {
  if (!mcvFl || !rbcCountMillions || rbcCountMillions <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese VCM y Recuento de Glóbulos Rojos' };
  }
  const index = mcvFl / rbcCountMillions;
  const rounded = Math.round(index * 10) / 10;

  const isThalassemia = index < 13;

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    interpretation: isThalassemia 
      ? 'Índice < 13: Sugestivo de Rasgo Talasémico (Talasemia menor)' 
      : 'Índice ≥ 13: Sugestivo de Anemia Ferropénica (Déficit de hierro)',
    riskLevel: 'info',
    secondaryValues: [
      { label: 'Criterio diagnóstico', value: '< 13 = Talasemia | ≥ 13 = Ferropenia' }
    ]
  };
}

export function calculateGanzoniIronDeficit(
  weightKg: number,
  actualHbGdl: number,
  targetHbGdl: number = 15,
  ironDepotMg: number = 500
): CalculationResult {
  if (!weightKg || !actualHbGdl || actualHbGdl <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese peso y hemoglobina actual' };
  }
  // Ganzoni formula: Total Iron Deficit (mg) = Weight (kg) × (Target Hb - Actual Hb) × 2.4 + Depot Iron (mg)
  const deficit = Math.max(0, weightKg * (targetHbGdl - actualHbGdl) * 2.4 + ironDepotMg);
  const rounded = Math.round(deficit);

  return {
    value: rounded,
    formattedValue: rounded.toLocaleString(),
    unit: 'mg de Fe elemental',
    interpretation: `Déficit total de hierro según fórmula de Ganzoni (Objetivo Hb: ${targetHbGdl} g/dL, Depósito: ${ironDepotMg} mg)`,
    riskLevel: 'normal'
  };
}

export function calculateANC(wbcTotal: number, neutroPercent: number, bandsPercent: number = 0): CalculationResult {
  if (!wbcTotal || neutroPercent === undefined) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Leucocitos totales y % de neutrófilos' };
  }
  // ANC = WBC * (% Segs + % Bands) / 100
  const anc = (wbcTotal * (neutroPercent + bandsPercent)) / 100;
  const rounded = Math.round(anc);

  let interpretation = 'Recuento Absoluto de Neutrófilos normal (> 1,500 /µL)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (anc < 500) {
    interpretation = 'Neutropenia severa / Agranulocitosis (Alto riesgo de infección)';
    riskLevel = 'critical';
  } else if (anc < 1000) {
    interpretation = 'Neutropenia moderada';
    riskLevel = 'high';
  } else if (anc < 1500) {
    interpretation = 'Neutropenia leve';
    riskLevel = 'moderate';
  }

  return {
    value: rounded,
    formattedValue: rounded.toLocaleString(),
    unit: '/µL',
    interpretation,
    riskLevel
  };
}
