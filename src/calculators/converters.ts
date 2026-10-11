import { CalculationResult } from '../types';

export interface UnitConverterItem {
  id: string;
  name: string;
  category: string;
  unitFrom: string;
  unitTo: string;
  molecularWeight?: number;
  forwardMultiplier: number;
  reverseMultiplier: number;
  formulaDescription: string;
  normalRangeConventional: string;
  normalRangeSI: string;
}

export const LAB_CONVERTERS: UnitConverterItem[] = [
  {
    id: 'creatinine',
    name: 'Creatinina sérica',
    category: 'Función Renal',
    unitFrom: 'mg/dL',
    unitTo: 'µmol/L',
    molecularWeight: 113.12,
    forwardMultiplier: 88.4,
    reverseMultiplier: 1 / 88.4,
    formulaDescription: 'mg/dL × 88.4 = µmol/L (Peso Molecular: 113.12 g/mol)',
    normalRangeConventional: '0.7 - 1.3 mg/dL (hombres) / 0.6 - 1.1 mg/dL (mujeres)',
    normalRangeSI: '62 - 115 µmol/L (hombres) / 53 - 97 µmol/L (mujeres)'
  },
  {
    id: 'glucose',
    name: 'Glucosa plasmática',
    category: 'Metabolismo',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L',
    molecularWeight: 180.16,
    forwardMultiplier: 0.05551,
    reverseMultiplier: 18.016,
    formulaDescription: 'mg/dL ÷ 18.016 = mmol/L (Peso Molecular: 180.16 g/mol)',
    normalRangeConventional: '70 - 99 mg/dL (ayuno)',
    normalRangeSI: '3.9 - 5.5 mmol/L (ayuno)'
  },
  {
    id: 'urea-bun',
    name: 'BUN / Nitrógeno Ureico',
    category: 'Función Renal',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L (Urea)',
    molecularWeight: 28.01,
    forwardMultiplier: 0.357,
    reverseMultiplier: 2.8,
    formulaDescription: 'BUN (mg/dL) ÷ 2.8 = Urea (mmol/L) | Urea (mg/dL) = BUN × 2.14',
    normalRangeConventional: '7 - 20 mg/dL (BUN)',
    normalRangeSI: '2.5 - 7.1 mmol/L (Urea)'
  },
  {
    id: 'cholesterol',
    name: 'Colesterol total / LDL / HDL',
    category: 'Lípidos',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L',
    molecularWeight: 386.65,
    forwardMultiplier: 0.02586,
    reverseMultiplier: 38.67,
    formulaDescription: 'mg/dL × 0.02586 = mmol/L',
    normalRangeConventional: '< 200 mg/dL (Deseable)',
    normalRangeSI: '< 5.18 mmol/L'
  },
  {
    id: 'triglycerides',
    name: 'Triglicéridos',
    category: 'Lípidos',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L',
    molecularWeight: 885.4,
    forwardMultiplier: 0.01129,
    reverseMultiplier: 88.54,
    formulaDescription: 'mg/dL × 0.01129 = mmol/L',
    normalRangeConventional: '< 150 mg/dL (Normal)',
    normalRangeSI: '< 1.70 mmol/L'
  },
  {
    id: 'bilirubin',
    name: 'Bilirrubina total / directa',
    category: 'Hepatología',
    unitFrom: 'mg/dL',
    unitTo: 'µmol/L',
    molecularWeight: 584.66,
    forwardMultiplier: 17.1,
    reverseMultiplier: 1 / 17.1,
    formulaDescription: 'mg/dL × 17.1 = µmol/L',
    normalRangeConventional: '0.3 - 1.2 mg/dL (Total)',
    normalRangeSI: '5.1 - 20.5 µmol/L'
  },
  {
    id: 'calcium',
    name: 'Calcio sérico',
    category: 'Electrolitos',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L',
    molecularWeight: 40.08,
    forwardMultiplier: 0.2495,
    reverseMultiplier: 4.008,
    formulaDescription: 'mg/dL × 0.2495 = mmol/L | mg/dL × 0.5 = mEq/L',
    normalRangeConventional: '8.5 - 10.5 mg/dL',
    normalRangeSI: '2.12 - 2.62 mmol/L (4.25 - 5.25 mEq/L)'
  },
  {
    id: 'magnesium',
    name: 'Magnesio sérico',
    category: 'Electrolitos',
    unitFrom: 'mg/dL',
    unitTo: 'mmol/L',
    molecularWeight: 24.31,
    forwardMultiplier: 0.4114,
    reverseMultiplier: 2.431,
    formulaDescription: 'mg/dL × 0.4114 = mmol/L | mg/dL × 0.8228 = mEq/L',
    normalRangeConventional: '1.7 - 2.4 mg/dL',
    normalRangeSI: '0.70 - 1.00 mmol/L (1.4 - 2.0 mEq/L)'
  },
  {
    id: 'uric-acid',
    name: 'Ácido Úrico',
    category: 'Reumatología',
    unitFrom: 'mg/dL',
    unitTo: 'µmol/L',
    molecularWeight: 168.11,
    forwardMultiplier: 59.48,
    reverseMultiplier: 1 / 59.48,
    formulaDescription: 'mg/dL × 59.48 = µmol/L',
    normalRangeConventional: '3.5 - 7.2 mg/dL (hombres) / 2.6 - 6.0 mg/dL (mujeres)',
    normalRangeSI: '208 - 428 µmol/L (hombres) / 155 - 357 µmol/L (mujeres)'
  },
  {
    id: 'hemoglobin',
    name: 'Hemoglobina',
    category: 'Hematología',
    unitFrom: 'g/dL',
    unitTo: 'g/L',
    forwardMultiplier: 10,
    reverseMultiplier: 0.1,
    formulaDescription: 'g/dL × 10 = g/L | g/dL × 0.6206 = mmol/L',
    normalRangeConventional: '13.8 - 17.2 g/dL (hombres) / 12.1 - 15.1 g/dL (mujeres)',
    normalRangeSI: '138 - 172 g/L (hombres) / 121 - 151 g/L (mujeres)'
  },
  {
    id: 'albumin',
    name: 'Albúmina sérica',
    category: 'Proteínas',
    unitFrom: 'g/dL',
    unitTo: 'g/L',
    forwardMultiplier: 10,
    reverseMultiplier: 0.1,
    formulaDescription: 'g/dL × 10 = g/L',
    normalRangeConventional: '3.5 - 5.0 g/dL',
    normalRangeSI: '35 - 50 g/L'
  }
];

export function convertLabUnit(
  testId: string,
  value: number,
  direction: 'toSI' | 'toConventional'
): CalculationResult {
  const item = LAB_CONVERTERS.find(c => c.id === testId);
  if (!item || !value || value <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Seleccione un parámetro y valor válido' };
  }

  const resultVal = direction === 'toSI' ? value * item.forwardMultiplier : value * item.reverseMultiplier;
  const rounded = Math.round(resultVal * 100) / 100;
  const targetUnit = direction === 'toSI' ? item.unitTo : item.unitFrom;
  const sourceUnit = direction === 'toSI' ? item.unitFrom : item.unitTo;

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(2)} ${targetUnit}`,
    unit: targetUnit,
    interpretation: `${value} ${sourceUnit} equivalen a ${rounded.toFixed(2)} ${targetUnit}`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Fórmula de conversión', value: item.formulaDescription },
      { label: 'Rango de referencia convencional', value: item.normalRangeConventional },
      { label: 'Rango de referencia SI', value: item.normalRangeSI }
    ]
  };
}

export interface ConverterResult {
  converted: number;
  targetUnit: string;
  formattedValue: string;
  note: string;
}

// Dedicated Converter Helpers
export function convertCreatinine(val: number, unit: 'mg/dL' | 'umol/L' | 'µmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const umol = Math.round(val * 88.4 * 10) / 10;
    return { converted: umol, targetUnit: 'µmol/L', formattedValue: `${umol.toFixed(1)} µmol/L`, note: `${val} mg/dL = ${umol} µmol/L (Factor: × 88.4)` };
  } else {
    const mgdl = Math.round((val / 88.4) * 100) / 100;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(2)} mg/dL`, note: `${val} µmol/L = ${mgdl} mg/dL (Factor: ÷ 88.4)` };
  }
}

export function convertGlucose(val: number, unit: 'mg/dL' | 'mmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round((val / 18.016) * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L', formattedValue: `${mmol.toFixed(2)} mmol/L`, note: `${val} mg/dL = ${mmol} mmol/L (Factor: ÷ 18.016)` };
  } else {
    const mgdl = Math.round(val * 18.016);
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl} mg/dL`, note: `${val} mmol/L = ${mgdl} mg/dL (Factor: × 18.016)` };
  }
}

export function convertBUNUrea(val: number, unit: 'mg/dL' | 'mmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round((val / 2.8) * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L Urea', formattedValue: `${mmol.toFixed(2)} mmol/L Urea`, note: `${val} mg/dL BUN = ${mmol} mmol/L Urea (Factor: ÷ 2.8)` };
  } else {
    const mgdl = Math.round(val * 2.8 * 10) / 10;
    return { converted: mgdl, targetUnit: 'mg/dL BUN', formattedValue: `${mgdl.toFixed(1)} mg/dL BUN`, note: `${val} mmol/L Urea = ${mgdl} mg/dL BUN (Factor: × 2.8)` };
  }
}

export function convertCholesterol(val: number, unit: 'mg/dL' | 'mmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round(val * 0.02586 * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L', formattedValue: `${mmol.toFixed(2)} mmol/L`, note: `${val} mg/dL = ${mmol} mmol/L (Factor: × 0.02586)` };
  } else {
    const mgdl = Math.round(val * 38.67);
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl} mg/dL`, note: `${val} mmol/L = ${mgdl} mg/dL (Factor: × 38.67)` };
  }
}

export function convertTriglycerides(val: number, unit: 'mg/dL' | 'mmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round(val * 0.01129 * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L', formattedValue: `${mmol.toFixed(2)} mmol/L`, note: `${val} mg/dL = ${mmol} mmol/L (Factor: × 0.01129)` };
  } else {
    const mgdl = Math.round(val * 88.54);
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl} mg/dL`, note: `${val} mmol/L = ${mgdl} mg/dL (Factor: × 88.54)` };
  }
}

export function convertBilirubin(val: number, unit: 'mg/dL' | 'umol/L' | 'µmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const umol = Math.round(val * 17.1 * 10) / 10;
    return { converted: umol, targetUnit: 'µmol/L', formattedValue: `${umol.toFixed(1)} µmol/L`, note: `${val} mg/dL = ${umol} µmol/L (Factor: × 17.1)` };
  } else {
    const mgdl = Math.round((val / 17.1) * 100) / 100;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(2)} mg/dL`, note: `${val} µmol/L = ${mgdl} mg/dL (Factor: ÷ 17.1)` };
  }
}

export function convertCalcium(val: number, unit: 'mg/dL' | 'mmol/L' | 'mEq/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round(val * 0.2495 * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L', formattedValue: `${mmol.toFixed(2)} mmol/L`, note: `${val} mg/dL = ${mmol} mmol/L (${(val * 0.5).toFixed(2)} mEq/L)` };
  } else if (unit === 'mmol/L') {
    const mgdl = Math.round(val * 4.008 * 10) / 10;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(1)} mg/dL`, note: `${val} mmol/L = ${mgdl} mg/dL` };
  } else {
    const mgdl = Math.round(val * 2.004 * 10) / 10;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(1)} mg/dL`, note: `${val} mEq/L = ${mgdl} mg/dL` };
  }
}

export function convertMagnesium(val: number, unit: 'mg/dL' | 'mmol/L' | 'mEq/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const mmol = Math.round(val * 0.4114 * 100) / 100;
    return { converted: mmol, targetUnit: 'mmol/L', formattedValue: `${mmol.toFixed(2)} mmol/L`, note: `${val} mg/dL = ${mmol} mmol/L` };
  } else {
    const mgdl = Math.round(val * 2.431 * 10) / 10;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(1)} mg/dL`, note: `${val} mmol/L = ${mgdl} mg/dL` };
  }
}

export function convertUricAcid(val: number, unit: 'mg/dL' | 'umol/L' | 'µmol/L'): ConverterResult {
  if (!val || val <= 0) return { converted: 0, targetUnit: '', formattedValue: '--', note: '--' };
  if (unit === 'mg/dL') {
    const umol = Math.round(val * 59.48);
    return { converted: umol, targetUnit: 'µmol/L', formattedValue: `${umol} µmol/L`, note: `${val} mg/dL = ${umol} µmol/L (Factor: × 59.48)` };
  } else {
    const mgdl = Math.round((val / 59.48) * 100) / 100;
    return { converted: mgdl, targetUnit: 'mg/dL', formattedValue: `${mgdl.toFixed(2)} mg/dL`, note: `${val} µmol/L = ${mgdl} mg/dL (Factor: ÷ 59.48)` };
  }
}
