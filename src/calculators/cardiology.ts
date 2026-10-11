import { CalculationResult } from '../types';

export interface CHA2DS2VAScInputs {
  age: number; // <65: 0, 65-74: 1, >=75: 2
  sex?: 'male' | 'female';
  gender?: 'male' | 'female';
  chf?: boolean;
  congestiveHeartFailure?: boolean;
  hypertension: boolean;
  strokeTiaThromboembolism?: boolean;
  priorStrokeTIA?: boolean;
  vascularDisease: boolean;
  diabetes: boolean;
}

export function calculateCHA2DS2VASc(inputs: CHA2DS2VAScInputs): CalculationResult {
  let score = 0;
  const hasCHF = Boolean(inputs.chf ?? inputs.congestiveHeartFailure);
  const hasStroke = Boolean(inputs.strokeTiaThromboembolism ?? inputs.priorStrokeTIA);
  const isFemale = (inputs.sex === 'female' || inputs.gender === 'female');

  if (hasCHF) score += 1;
  if (inputs.hypertension) score += 1;
  if (inputs.age >= 75) {
    score += 2;
  } else if (inputs.age >= 65) {
    score += 1;
  }
  if (inputs.diabetes) score += 1;
  if (hasStroke) score += 2;
  if (inputs.vascularDisease) score += 1;
  if (isFemale) score += 1;

  // Annual stroke risk according to Lip et al. / ESC Guidelines
  const strokeRiskTable: { [key: number]: string } = {
    0: '0.2%',
    1: '0.6%',
    2: '2.2%',
    3: '3.2%',
    4: '4.8%',
    5: '7.2%',
    6: '9.7%',
    7: '11.2%',
    8: '12.5%',
    9: '15.2%'
  };

  const riskText = strokeRiskTable[Math.min(9, score)] || '> 15%';

  let recommendation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  // Recommendation thresholds differ by sex:
  // Male: 0 = No AC, 1 = Consider AC (Class IIa), >=2 = Recommend AC (Class I)
  // Female: 1 = No AC (lone female point), 2 = Consider AC, >=3 = Recommend AC
  if (inputs.sex === 'male') {
    if (score === 0) {
      recommendation = 'Bajo riesgo. No se recomienda anticoagulación oral (ACO).';
      riskLevel = 'low';
    } else if (score === 1) {
      recommendation = 'Riesgo intermedio. Se debe considerar anticoagulación oral (ACO) (Guías ESC Clase IIa).';
      riskLevel = 'moderate';
    } else {
      recommendation = 'Alto riesgo tromboembólico. Anticoagulación oral (DOAC o AVK) recomendada (Guías ESC Clase I).';
      riskLevel = 'critical';
    }
  } else {
    if (score === 1) {
      recommendation = 'Bajo riesgo (1 punto atribuible únicamente a sexo femenino). No se recomienda ACO.';
      riskLevel = 'low';
    } else if (score === 2) {
      recommendation = 'Riesgo intermedio (1 factor no dependiente del sexo). Se debe considerar ACO (Clase IIa).';
      riskLevel = 'moderate';
    } else {
      recommendation = 'Alto riesgo tromboembólico (≥ 2 factores no dependientes del sexo). Anticoagulación oral recomendada (Clase I).';
      riskLevel = 'critical';
    }
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: recommendation,
    riskLevel,
    secondaryValues: [
      { label: 'Riesgo anual de ACV isquémico/embolia', value: riskText },
      { label: 'Guía de referencia', value: 'ESC / AHA / ACC Guidelines for Atrial Fibrillation' }
    ]
  };
}

export interface HASBLEDInputs {
  hypertension?: boolean;
  uncontrolledHypertension?: boolean;
  abnormalRenal?: boolean;
  renalDisease?: boolean;
  abnormalLiver?: boolean;
  liverDisease?: boolean;
  strokeHistory?: boolean;
  bleedingHistory?: boolean;
  priorBleeding?: boolean;
  labileINRs?: boolean;
  labileINR?: boolean;
  elderlyAge65?: boolean;
  ageOver65?: boolean;
  drugsAntiplateletNSAIDs?: boolean;
  medicationPredisposing?: boolean;
  alcoholExcess?: boolean;
}

export function calculateHASBLED(inputs: HASBLEDInputs): CalculationResult {
  let score = 0;
  if (inputs.hypertension || inputs.uncontrolledHypertension) score += 1;
  if (inputs.abnormalRenal || inputs.renalDisease) score += 1;
  if (inputs.abnormalLiver || inputs.liverDisease) score += 1;
  if (inputs.strokeHistory) score += 1;
  if (inputs.bleedingHistory || inputs.priorBleeding) score += 1;
  if (inputs.labileINRs || inputs.labileINR) score += 1;
  if (inputs.elderlyAge65 || inputs.ageOver65) score += 1;
  if (inputs.drugsAntiplateletNSAIDs || inputs.medicationPredisposing) score += 1;
  if (inputs.alcoholExcess) score += 1;

  let riskLevel: CalculationResult['riskLevel'] = 'normal';
  let interpretation = '';

  if (score >= 3) {
    riskLevel = 'high';
    interpretation = 'Alto riesgo de sangrado mayor (Score ≥ 3). Precaución, seguimiento estrecho y corrección de factores de riesgo modificables.';
  } else {
    riskLevel = 'low';
    interpretation = 'Bajo o moderado riesgo de sangrado mayor (Score 0 - 2).';
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Interpretación clínica', value: 'Un score ≥3 NO contraindica el ACO per se, sino que obliga a corregir factores modificables.' }
    ]
  };
}

export function calculateCorrectedQT(
  qtMs: number,
  heartRateBpm: number,
  sex: 'male' | 'female' | string = 'male'
): CalculationResult {
  if (!qtMs || !heartRateBpm || qtMs <= 0 || heartRateBpm <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese intervalo QT (ms) y Frecuencia Cardíaca (lpm)' };
  }
  const rrSeconds = 60 / heartRateBpm;

  // Bazett: QTc = QT / sqrt(RR)
  const bazett = qtMs / Math.sqrt(rrSeconds);
  // Fridericia: QTc = QT / (RR)^(1/3)
  const fridericia = qtMs / Math.cbrt(rrSeconds);
  // Framingham: QTc = QT + 0.154 * (1 - RR) * 1000
  const framingham = qtMs + 154 * (1 - rrSeconds);
  // Hodges: QTc = QT + 1.75 * (HR - 60)
  const hodges = qtMs + 1.75 * (heartRateBpm - 60);

  const roundedBazett = Math.round(bazett);

  const threshold = sex === 'female' ? 460 : 450;
  let interpretation = `QTc dentro de límites normales (< ${threshold} ms)`;
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (roundedBazett > 500) {
    interpretation = 'QTc severamente prolongado (> 500 ms) — Alto riesgo de Torsades de Pointes y arritmias ventriculares letales.';
    riskLevel = 'critical';
  } else if (roundedBazett > threshold) {
    interpretation = `QTc prolongado (> ${threshold} ms). Evaluar fármacos que alargan el QT y corregir hidroelectrólitos (K+, Mg2+, Ca2+).`;
    riskLevel = 'high';
  } else if (roundedBazett < 340) {
    interpretation = 'QTc corto (< 340 ms). Sospecha de Síndrome de QT Corto o hipercalcemia/hiperpotasemia.';
    riskLevel = 'moderate';
  }

  return {
    value: roundedBazett,
    formattedValue: `${roundedBazett} ms`,
    unit: 'ms',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Fórmula de Fridericia (más exacta en taqui/bradicardia)', value: `${Math.round(fridericia)} ms` },
      { label: 'Fórmula de Framingham', value: `${Math.round(framingham)} ms` },
      { label: 'Fórmula de Hodges', value: `${Math.round(hodges)} ms` },
      { label: 'Intervalo RR', value: `${(rrSeconds * 1000).toFixed(0)} ms` }
    ]
  };
}

export const calculateQTc = calculateCorrectedQT;

export function calculateMAP(systolicBp: number, diastolicBp: number): CalculationResult {
  if (!systolicBp || !diastolicBp || systolicBp <= diastolicBp) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese presiones válidas (PAS > PAD)' };
  }
  // Formula: MAP = PAD + 1/3 * (PAS - PAD) = (2*PAD + PAS)/3
  const map = (2 * diastolicBp + systolicBp) / 3;
  const pulsePressure = systolicBp - diastolicBp;
  const rounded = Math.round(map * 10) / 10;

  let riskLevel: CalculationResult['riskLevel'] = 'normal';
  let interpretation = 'Presión Arterial Media adecuada (70 - 100 mmHg)';

  if (map < 65) {
    riskLevel = 'critical';
    interpretation = 'PAM < 65 mmHg: Hipoperfusión tisular / Criterio de shock hemodinámico';
  } else if (map > 105) {
    riskLevel = 'moderate';
    interpretation = 'PAM elevada (> 105 mmHg)';
  }

  return {
    value: rounded,
    formattedValue: `${rounded.toFixed(1)} mmHg`,
    unit: 'mmHg',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Presión de Pulso (PAS - PAD)', value: `${pulsePressure} mmHg` },
      { label: 'Objetivo de perfusión estándar', value: 'PAM ≥ 65 mmHg' }
    ]
  };
}

export function calculateShockIndex(heartRateBpm: number, systolicBp: number): CalculationResult {
  if (!heartRateBpm || !systolicBp || systolicBp <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese FC y PAS' };
  }
  const si = heartRateBpm / systolicBp;
  const rounded = Math.round(si * 100) / 100;

  let interpretation = 'Índice de Shock normal (0.5 - 0.7)';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (si >= 1.0) {
    interpretation = 'Índice de Shock ≥ 1.0: Alto riesgo de shock, hemorragia masiva y mortalidad.';
    riskLevel = 'critical';
  } else if (si >= 0.9) {
    interpretation = 'Índice de Shock ≥ 0.9: Marcador temprano de inestabilidad hemodinámica oculta.';
    riskLevel = 'high';
  } else if (si > 0.7) {
    interpretation = 'Índice de Shock límite (0.7 - 0.9)';
    riskLevel = 'moderate';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(2),
    interpretation,
    riskLevel
  };
}
