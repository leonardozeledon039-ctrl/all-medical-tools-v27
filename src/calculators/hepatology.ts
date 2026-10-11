import { CalculationResult } from '../types';

export interface ChildPughInputs {
  bilirubinMgDl?: number;
  totalBilirubin?: number;
  albuminGdl?: number;
  serumAlbumin?: number;
  inr?: number;
  ascites?: 'none' | 'slight' | 'moderate' | 'slight_controlled' | 'moderate_refractory' | string;
  encephalopathy?: 'none' | 'grade1_2' | 'grade3_4' | 'grade_1_2' | 'grade_3_4' | string;
}

export function calculateChildPugh(inputs: ChildPughInputs): CalculationResult {
  let score = 0;

  const bili = inputs.bilirubinMgDl ?? inputs.totalBilirubin ?? 1.0;
  const alb = inputs.albuminGdl ?? inputs.serumAlbumin ?? 4.0;
  const inrVal = inputs.inr ?? 1.0;

  // Bilirubin
  if (bili < 2.0) score += 1;
  else if (bili <= 3.0) score += 2;
  else score += 3;

  // Albumin
  if (alb > 3.5) score += 1;
  else if (alb >= 2.8) score += 2;
  else score += 3;

  // INR
  if (inrVal < 1.7) score += 1;
  else if (inrVal <= 2.3) score += 2;
  else score += 3;

  // Ascites
  if (inputs.ascites === 'none') score += 1;
  else if (inputs.ascites === 'slight' || inputs.ascites === 'slight_controlled') score += 2;
  else score += 3;

  // Encephalopathy
  if (inputs.encephalopathy === 'none') score += 1;
  else if (inputs.encephalopathy === 'grade1_2' || inputs.encephalopathy === 'grade_1_2') score += 2;
  else score += 3;


  let childClass = 'Clase A (5 - 6 puntos)';
  let oneYearSurvival = '100%';
  let twoYearSurvival = '85%';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score >= 10) {
    childClass = 'Clase C (10 - 15 puntos) — Cirrosis descompensada avanzada';
    oneYearSurvival = '45%';
    twoYearSurvival = '35%';
    riskLevel = 'critical';
  } else if (score >= 7) {
    childClass = 'Clase B (7 - 9 puntos) — Compromiso funcional significativo';
    oneYearSurvival = '80%';
    twoYearSurvival = '60%';
    riskLevel = 'high';
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: `Clasificación de Child-Pugh: ${childClass}`,
    riskLevel,
    secondaryValues: [
      { label: 'Supervivencia a 1 año', value: oneYearSurvival },
      { label: 'Supervivencia a 2 años', value: twoYearSurvival },
      { label: 'Mortalidad perioperatoria abdominal', value: score <= 6 ? '10%' : score <= 9 ? '30%' : '80%' }
    ]
  };
}

export function calculateMELDNa(
  bilirubinMgDl: number,
  inr: number,
  creatinineMgDl: number,
  sodiumMeqL: number,
  dialysisTwiceInPastWeek: boolean = false
): CalculationResult {
  if (!bilirubinMgDl || !inr || !creatinineMgDl || !sodiumMeqL) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese Bilirrubina, INR, Creatinina y Sodio' };
  }
  // MELD lower bounds: values < 1.0 are set to 1.0
  const bili = Math.max(1.0, bilirubinMgDl);
  const inrVal = Math.max(1.0, inr);
  let cr = Math.max(1.0, creatinineMgDl);

  // If dialysis in past week or Cr > 4.0, set Cr = 4.0
  if (dialysisTwiceInPastWeek || cr > 4.0) {
    cr = 4.0;
  }

  // Original MELD (UNOS 2002):
  // 9.57 * ln(Cr) + 3.78 * ln(Bili) + 11.2 * ln(INR) + 6.43
  const rawMeld = 9.57 * Math.log(cr) + 3.78 * Math.log(bili) + 11.2 * Math.log(inrVal) + 6.43;
  const meldScore = Math.min(40, Math.max(6, Math.round(rawMeld)));

  // MELD-Na (OPTN 2016):
  // If MELD > 11:
  // MELD-Na = MELD + 1.32 * (137 - Na) - [0.033 * MELD * (137 - Na)]
  // where Na is bounded between 125 and 137
  const boundedNa = Math.min(137, Math.max(125, sodiumMeqL));
  let meldNa = meldScore;

  if (meldScore > 11) {
    const naDiff = 137 - boundedNa;
    meldNa = meldScore + 1.32 * naDiff - 0.033 * meldScore * naDiff;
    meldNa = Math.min(40, Math.max(6, Math.round(meldNa)));
  }

  let mortality3Month = '< 2%';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (meldNa >= 30) {
    mortality3Month = '> 50% (Mortalidad a 3 meses crítica - Alta prioridad en lista de trasplante)';
    riskLevel = 'critical';
  } else if (meldNa >= 20) {
    mortality3Month = '20% - 50%';
    riskLevel = 'high';
  } else if (meldNa >= 15) {
    mortality3Month = '6% - 15%';
    riskLevel = 'moderate';
  } else if (meldNa >= 10) {
    mortality3Month = '2% - 6%';
    riskLevel = 'low';
  }

  return {
    value: meldNa,
    formattedValue: `${meldNa} puntos`,
    interpretation: `Score MELD-Na (OPTN/UNOS 2016). Mortalidad a 3 meses estimada: ${mortality3Month}`,
    riskLevel,
    secondaryValues: [
      { label: 'Score MELD clásico (sin sodio)', value: `${meldScore} pts` },
      { label: 'Sodio sérico acotado (125-137)', value: `${boundedNa} mEq/L` },
      { label: 'Criterio de trasplante', value: 'MELD-Na ≥ 15 generalmente justifica inclusión en lista activa de trasplante hepático' }
    ]
  };
}

export function calculateFIB4(
  ageYears: number,
  astUL: number,
  altUL: number,
  plateletsThousands: number
): CalculationResult {
  if (!ageYears || !astUL || !altUL || !plateletsThousands || plateletsThousands <= 0 || altUL <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese edad, AST, ALT y Recuento plaquetario (10³/µL)' };
  }
  // FIB-4 = (Age * AST) / (Platelets * sqrt(ALT))
  const fib4 = (ageYears * astUL) / (plateletsThousands * Math.sqrt(altUL));
  const rounded = Math.round(fib4 * 100) / 100;

  let interpretation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (fib4 < 1.30) {
    interpretation = 'FIB-4 < 1.30: Bajo riesgo de fibrosis avanzada (F0 - F1). VPN > 90%.';
    riskLevel = 'low';
  } else if (fib4 <= 2.67) {
    interpretation = 'FIB-4 1.30 - 2.67: Zona indeterminada. Se recomienda elastografía hepática (FibroScan) o biomarcador de 2da línea.';
    riskLevel = 'moderate';
  } else {
    interpretation = 'FIB-4 > 2.67: Alto riesgo de fibrosis hepática avanzada / Cirrosis (F3 - F4). VPP elevado.';
    riskLevel = 'critical';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(2),
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Relación AST/ALT (De Ritis)', value: (astUL / altUL).toFixed(2) },
      { label: 'Guía de referencia', value: 'EASL / AASLD Guidelines on NAFLD/MASLD & Viral Hepatitis' }
    ]
  };
}

export function calculateGlasgowBlatchford(
  bunMgDl: number,
  hemoglobinGdl: number,
  systolicBp: number,
  pulseBpm: number,
  sex: 'male' | 'female',
  presentationMelena: boolean = false,
  presentationSyncope: boolean = false,
  hepaticDisease: boolean = false,
  heartFailure: boolean = false
): CalculationResult {
  let score = 0;

  // Blood urea nitrogen (BUN)
  if (bunMgDl >= 70) score += 6;
  else if (bunMgDl >= 28) score += 4;
  else if (bunMgDl >= 22.4) score += 3;
  else if (bunMgDl >= 18.2) score += 2;

  // Hemoglobin for Men
  if (sex === 'male') {
    if (hemoglobinGdl < 10.0) score += 6;
    else if (hemoglobinGdl < 12.0) score += 3;
    else if (hemoglobinGdl < 13.0) score += 1;
  } else {
    // Hemoglobin for Women
    if (hemoglobinGdl < 10.0) score += 6;
    else if (hemoglobinGdl < 12.0) score += 1;
  }

  // Systolic BP
  if (systolicBp < 90) score += 3;
  else if (systolicBp < 100) score += 2;
  else if (systolicBp < 110) score += 1;

  // Pulse
  if (pulseBpm >= 100) score += 1;

  // Other markers
  if (presentationMelena) score += 1;
  if (presentationSyncope) score += 2;
  if (hepaticDisease) score += 2;
  if (heartFailure) score += 2;

  let riskLevel: CalculationResult['riskLevel'] = 'normal';
  let interpretation = '';

  if (score === 0) {
    interpretation = 'Score GBS = 0: Muy bajo riesgo de requerir intervención endoscópica o transfusión (< 0.5%). Candidato a manejo ambulatorio seguro.';
    riskLevel = 'low';
  } else if (score === 1) {
    interpretation = 'Score GBS = 1: Bajo riesgo. Hospitalización breve u observación según criterio clínico.';
    riskLevel = 'low';
  } else {
    interpretation = `Score GBS = ${score}: Alto riesgo de intervención endoscópica, transfusión sanguínea o re-sangrado. Ingreso hospitalario y endoscopia urgente recomendada.`;
    riskLevel = score >= 6 ? 'critical' : 'high';
  }

  return {
    value: score,
    formattedValue: `${score} / 23 puntos`,
    interpretation,
    riskLevel
  };
}

export function calculateAlvarado(
  migratoryPainRLQ: boolean, // 1
  anorexia: boolean, // 1
  nauseaVomiting: boolean, // 1
  tendernessRLQ: boolean, // 2
  reboundTenderness: boolean, // 1
  elevatedTemp: boolean, // Temp >= 37.3 C: 1
  leukocytosis: boolean, // WBC > 10,000: 2
  neutrophiliaShift: boolean // Neutrophils >= 75%: 1
): CalculationResult {
  let score = 0;
  if (migratoryPainRLQ) score += 1;
  if (anorexia) score += 1;
  if (nauseaVomiting) score += 1;
  if (tendernessRLQ) score += 2;
  if (reboundTenderness) score += 1;
  if (elevatedTemp) score += 1;
  if (leukocytosis) score += 2;
  if (neutrophiliaShift) score += 1;

  let interpretation = '';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (score <= 4) {
    interpretation = 'Puntaje 0 - 4: Apendicitis muy improbable. Considerar alta con pautas de alarma o diagnóstico alternativo.';
    riskLevel = 'low';
  } else if (score <= 6) {
    interpretation = 'Puntaje 5 - 6: Cuadro compatible / Dudoso. Observación activa e imagen complementaria (Ecografía / TAC abdominal).';
    riskLevel = 'moderate';
  } else {
    interpretation = 'Puntaje 7 - 10: Alta probabilidad de apendicitis aguda. Consulta quirúrgica inmediata.';
    riskLevel = 'critical';
  }

  return {
    value: score,
    formattedValue: `${score} / 10 puntos`,
    interpretation,
    riskLevel
  };
}
