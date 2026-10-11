import { CalculationResult } from '../types';

export interface Matrix2x2Inputs {
  truePositives: number; // TP (a)
  falsePositives: number; // FP (b)
  falseNegatives: number; // FN (c)
  trueNegatives: number; // TN (d)
}

export function calculate2x2Matrix(inputs: Matrix2x2Inputs): CalculationResult {
  const { truePositives: tp, falsePositives: fp, falseNegatives: fn, trueNegatives: tn } = inputs;
  const total = tp + fp + fn + tn;

  if (!total || total <= 0 || (tp + fn === 0) || (tn + fp === 0)) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese valores en las 4 celdas de la tabla 2x2' };
  }

  const sensitivity = (tp / (tp + fn)) * 100;
  const specificity = (tn / (tn + fp)) * 100;
  const ppv = (tp / (tp + fp)) * 100;
  const npv = (tn / (tn + fn)) * 100;
  const accuracy = ((tp + tn) / total) * 100;
  const prevalence = ((tp + fn) / total) * 100;

  // Likelihood ratios
  const lrPositive = (sensitivity / 100) / (1 - (specificity / 100));
  const lrNegative = (1 - (sensitivity / 100)) / (specificity / 100);

  // Odds Ratio = (a * d) / (b * c)
  const oddsRatio = (fp * fn > 0) ? (tp * tn) / (fp * fn) : Infinity;

  // Relative Risk (RR) = [a / (a + b)] / [c / (c + d)]
  const riskExposed = tp / (tp + fp);
  const riskUnexposed = fn / (fn + tn);
  const relativeRisk = riskUnexposed > 0 ? riskExposed / riskUnexposed : Infinity;

  return {
    value: Math.round(sensitivity * 10) / 10,
    formattedValue: `Sensibilidad: ${sensitivity.toFixed(1)}% | Especificidad: ${specificity.toFixed(1)}%`,
    interpretation: `Análisis de rendimiento diagnóstico completo (Total de sujetos evaluados: ${total})`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Sensibilidad (S)', value: `${sensitivity.toFixed(1)}%` },
      { label: 'Especificidad (E)', value: `${specificity.toFixed(1)}%` },
      { label: 'Valor Predictivo Positivo (VPP)', value: `${ppv.toFixed(1)}%` },
      { label: 'Valor Predictivo Negativo (VPN)', value: `${npv.toFixed(1)}%` },
      { label: 'Cociente de Probabilidades Positivo (LR+)', value: lrPositive.toFixed(2) },
      { label: 'Cociente de Probabilidades Negativo (LR-)', value: lrNegative.toFixed(2) },
      { label: 'Exactitud diagnóstica (Accuracy)', value: `${accuracy.toFixed(1)}%` },
      { label: 'Prevalencia en la muestra', value: `${prevalence.toFixed(1)}%` },
      { label: 'Odds Ratio (OR)', value: oddsRatio === Infinity ? 'Indefinido' : oddsRatio.toFixed(2) },
      { label: 'Riesgo Relativo (RR)', value: relativeRisk === Infinity ? 'Indefinido' : relativeRisk.toFixed(2) }
    ]
  };
}

export function calculateSampleSizeProportion(
  confidenceLevelPercent: 90 | 95 | 99,
  estimatedProportionPercent: number = 50,
  marginOfErrorPercent: number = 5,
  finitePopulationSize?: number
): CalculationResult {
  const zValues: Record<number, number> = { 90: 1.645, 95: 1.96, 99: 2.576 };
  const z = zValues[confidenceLevelPercent] || 1.96;
  const p = estimatedProportionPercent / 100;
  const d = marginOfErrorPercent / 100;

  // Infinite population formula: n = (Z^2 * p * (1-p)) / d^2
  let n = (Math.pow(z, 2) * p * (1 - p)) / Math.pow(d, 2);

  // Finite population correction: n_adj = n / (1 + (n - 1) / N)
  if (finitePopulationSize && finitePopulationSize > 0) {
    n = n / (1 + (n - 1) / finitePopulationSize);
  }

  const sampleSize = Math.ceil(n);

  return {
    value: sampleSize,
    formattedValue: `${sampleSize} sujetos`,
    unit: 'participantes',
    interpretation: `Tamaño muestral necesario para un nivel de confianza del ${confidenceLevelPercent}% y margen de error de ±${marginOfErrorPercent}%`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Nivel de confianza Z', value: `${z} (IC ${confidenceLevelPercent}%)` },
      { label: 'Proporción esperada p', value: `${estimatedProportionPercent}%` },
      { label: 'Margen de error d', value: `±${marginOfErrorPercent}%` },
      { label: 'Población finita N', value: finitePopulationSize ? finitePopulationSize.toLocaleString() : 'Infinita / No especificada' }
    ]
  };
}
