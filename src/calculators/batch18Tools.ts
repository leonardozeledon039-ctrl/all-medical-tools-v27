/**
 * Batch 18 Calculation Engines: Obstetrics, Gynecology, Surgery & Anesthesia (Tools 798 - 822)
 * Evidence-based clinical calculators and scoring systems:
 * - Menopause Rating Scale (MRS)
 * - IOM Gestational Weight Gain Targets based on Prepregnancy BMI
 * - Wahl & Parikh Due Date Calculation Rules
 * - Anti-D Immunoglobulin Prophylaxis Dose for Rh Alloimmunization
 * - Kleihauer-Betke Test for Fetomaternal Hemorrhage
 * - Uterine Artery Pulsatility Index (UtA-PI) in Preeclampsia Screening
 * - Malinas Score for Imminent Out-of-Hospital Delivery
 * - Spiegelberg Criteria for Ovarian Ectopic Pregnancy
 * - Beta-hCG Kinetics in Pregnancy of Unknown Location (PUL)
 * - Methotrexate Eligibility in Ectopic Pregnancy
 * - FIGO 2018 Staging for Cervical Cancer
 * - FIGO PALM-COEIN Classification for Abnormal Uterine Bleeding (AUB)
 * - IOTA Simple Rules for Ovarian Tumors
 * - Risk of Malignancy Index 1 (RMI 1 Jacobs) for Ovarian Cancer
 * - ROMA Algorithm (HE4 + CA125)
 * - Preconceptional Folic Acid Dosing by Neural Tube Defect Risk
 * - Modified Ferriman-Gallwey Score for Hirsutism
 * - ASA Physical Status Classification (ASA I - VI + E)
 * - POSSUM Physiological and Operative Score for General Surgery
 * - P-POSSUM (Portsmouth POSSUM) for Surgical Mortality
 * - ARISCAT Score for Postoperative Pulmonary Complications (PPC)
 * - Gupta MICA Score for Perioperative Myocardial Infarction or Cardiac Arrest
 * - Surgical Apgar Score (SAS)
 * - Mallampati Modified Airway Classification (Samsoon & Young)
 * - Cormack-Lehane Laryngoscopy Classification
 */

// 798: Menopause Rating Scale (MRS) (0-44 points: Somato-vegetative, Psychological, Urogenital)
export interface MrsInputs {
  hotFlashes: 0 | 1 | 2 | 3 | 4;
  heartDiscomfort: 0 | 1 | 2 | 3 | 4;
  sleepProblems: 0 | 1 | 2 | 3 | 4;
  depressiveMood: 0 | 1 | 2 | 3 | 4;
  irritability: 0 | 1 | 2 | 3 | 4;
  anxiety: 0 | 1 | 2 | 3 | 4;
  physicalMentalExhaustion: 0 | 1 | 2 | 3 | 4;
  sexualProblems: 0 | 1 | 2 | 3 | 4;
  bladderProblems: 0 | 1 | 2 | 3 | 4;
  vaginalDryness: 0 | 1 | 2 | 3 | 4;
  jointMuscleDiscomfort: 0 | 1 | 2 | 3 | 4;
}

export function calculateMrs(inputs: MrsInputs) {
  const somatovegetative = inputs.hotFlashes + inputs.heartDiscomfort + inputs.sleepProblems + inputs.jointMuscleDiscomfort;
  const psychological = inputs.depressiveMood + inputs.irritability + inputs.anxiety + inputs.physicalMentalExhaustion;
  const urogenital = inputs.sexualProblems + inputs.bladderProblems + inputs.vaginalDryness;
  const totalScore = somatovegetative + psychological + urogenital;

  let severity = 'Sin síntomas o síntomas muy leves (0-4)';
  if (totalScore >= 5 && totalScore <= 8) severity = 'Síntomas leves (5-8)';
  else if (totalScore >= 9 && totalScore <= 16) severity = 'Síntomas moderados (9-16)';
  else if (totalScore >= 17) severity = 'Síntomas severos (≥ 17)';

  return {
    somatovegetative,
    psychological,
    urogenital,
    totalScore,
    severity,
    recommendation: totalScore >= 9
      ? 'Impacto clínicamente significativo en la calidad de vida. Considerar evaluación para Terapia de Reemplazo Hormonal (TRH) o alternativas no hormonales si existen contraindicaciones.'
      : 'Manejo conservador y medidas de estilo de vida.'
  };
}

// 799: IOM Gestational Weight Gain Targets based on Prepregnancy BMI
export function calculateIomWeightGain(prepregnancyBmi: number, isTwinPregnancy = false) {
  if (prepregnancyBmi <= 0) return { error: 'El IMC preconcepcional debe ser mayor a 0' };

  if (isTwinPregnancy) {
    if (prepregnancyBmi < 18.5) return { category: 'Bajo peso', recommendedGainKg: 'No definido formalmente por IOM (individualizar)' };
    if (prepregnancyBmi < 25) return { category: 'Normopeso', recommendedGainKg: '16.8 - 24.5 kg (37 - 54 lb)' };
    if (prepregnancyBmi < 30) return { category: 'Sobrepeso', recommendedGainKg: '14.1 - 22.7 kg (31 - 50 lb)' };
    return { category: 'Obesidad', recommendedGainKg: '11.3 - 19.1 kg (25 - 42 lb)' };
  }

  if (prepregnancyBmi < 18.5) {
    return {
      category: 'Bajo peso (< 18.5 kg/m²)',
      recommendedGainKg: '12.5 - 18.0 kg (28 - 40 lb)',
      weeklyRate2nd3rdTrimKg: '0.44 - 0.58 kg/semana'
    };
  } else if (prepregnancyBmi < 25) {
    return {
      category: 'Normopeso (18.5 - 24.9 kg/m²)',
      recommendedGainKg: '11.5 - 16.0 kg (25 - 35 lb)',
      weeklyRate2nd3rdTrimKg: '0.35 - 0.50 kg/semana'
    };
  } else if (prepregnancyBmi < 30) {
    return {
      category: 'Sobrepeso (25.0 - 29.9 kg/m²)',
      recommendedGainKg: '7.0 - 11.5 kg (15 - 25 lb)',
      weeklyRate2nd3rdTrimKg: '0.23 - 0.33 kg/semana'
    };
  } else {
    return {
      category: 'Obesidad (≥ 30.0 kg/m²)',
      recommendedGainKg: '5.0 - 9.0 kg (11 - 20 lb)',
      weeklyRate2nd3rdTrimKg: '0.17 - 0.27 kg/semana'
    };
  }
}

// 800: Wahl & Parikh Due Date Calculation Rules
export function calculateEddWahlParikh(lmpDate: Date, cycleLengthDays = 28) {
  // Naegele: LMP + 7 days - 3 months + 1 year (assumes 28-day cycle)
  // Wahl rule: LMP + 10 days - 3 months (for first pregnancies or cycles ~30 days)
  // Parikh rule: LMP + 9 months + (cycle length - 21 days)
  const lmpTime = lmpDate.getTime();
  const dayMs = 24 * 60 * 60 * 1000;

  // Naegele (280 days from LMP)
  const naegeleEdd = new Date(lmpTime + 280 * dayMs);

  // Parikh adjustment for non-28 day cycles: 280 + (cycleLengthDays - 28) days
  const cycleDiff = cycleLengthDays - 28;
  const parikhEdd = new Date(lmpTime + (280 + cycleDiff) * dayMs);

  // Wahl: LMP + 10 days - 3 months (~283 days)
  const wahlEdd = new Date(lmpTime + (280 + 3) * dayMs);

  return {
    lmpDate: lmpDate.toISOString().split('T')[0],
    cycleLengthDays,
    naegeleDueDate: naegeleEdd.toISOString().split('T')[0],
    parikhDueDate: parikhEdd.toISOString().split('T')[0],
    wahlDueDate: wahlEdd.toISOString().split('T')[0],
    clinicalNote: 'La regla de Parikh ajusta la ovulación según la fase folicular real (Día de ovulación = ciclo - 14 días).'
  };
}

// 801: Anti-D Immunoglobulin Prophylaxis Dose for Rh Alloimmunization
export function calculateAntiDDose(fetalHemorrhageMl: number) {
  if (fetalHemorrhageMl <= 0) return { error: 'El volumen de hemorragia fetomaterna debe ser positivo.' };
  // Standard standard prophylaxis dose (300 mcg or 1500 IU) covers up to 30 mL of fetal whole blood (or 15 mL of fetal RBCs).
  // Formula: Doses of 300 mcg = ceil(fetalHemorrhageMl / 30) + 1 (safety cushion)
  const calculatedDoses = Math.ceil(fetalHemorrhageMl / 30);
  const recommendedDoses = calculatedDoses + 1; // standard ACOG recommendation to add +1 dose cushion
  const totalMicrograms = recommendedDoses * 300;
  const totalIu = recommendedDoses * 1500;

  return {
    fetalHemorrhageMl,
    recommended300mcgVials: recommendedDoses,
    totalDoseMcg: totalMicrograms,
    totalDoseIu: totalIu,
    timing: 'Administrar dentro de las 72 horas posteriores al evento sensibilizante (parto, aborto, biopsia corial, trauma).'
  };
}

// 802: Kleihauer-Betke Test for Fetomaternal Hemorrhage
export function calculateKleihauerBetke(fetalCellsPercent: number, maternalWeightKg = 60) {
  if (fetalCellsPercent < 0 || fetalCellsPercent > 100) return { error: 'Porcentaje de células fetales inválido' };
  // Maternal blood volume ~ maternalWeightKg * 70 mL/kg (standard ~5000 mL)
  const maternalBvMl = Math.round(maternalWeightKg * 70);
  // Fetal whole blood volume (mL) = (% fetal cells / 100) * maternal BV * (fetal hematocrit / maternal hematocrit correction ~1.22)
  const fmhVolumeMl = Math.round((fetalCellsPercent / 100) * maternalBvMl * 1.22);

  // Anti-D vials needed (each 300 mcg covers 30 mL fetal whole blood)
  const vialsNeeded = Math.ceil(fmhVolumeMl / 30) + 1;

  return {
    fetalCellsPercent,
    maternalBloodVolumeMl: maternalBvMl,
    fmhVolumeMl,
    antiDVials300mcgNeeded: vialsNeeded,
    massiveHemorrhageAlert: fmhVolumeMl >= 30
      ? 'Hemorragia feto-materna masiva (> 30 mL). Requiere monitorización fetal estrecha, hemograma neonatal al nacimiento y múltiples viales de anti-D.'
      : 'Hemorragia feto-materna habitual (< 30 mL).'
  };
}

// 803: Uterine Artery Pulsatility Index (UtA-PI) in Preeclampsia Screening
export function evaluateUterineArteryPi(meanUtAPi: number, gestationalAgeWeeks: number) {
  if (meanUtAPi <= 0) return { error: 'El IP medio debe ser mayor a 0' };
  
  // 11-14 weeks: 95th percentile is typically ~2.35 to 2.50
  // 20-24 weeks: 95th percentile is typically ~1.40 to 1.50
  let isElevated = false;
  if (gestationalAgeWeeks >= 11 && gestationalAgeWeeks <= 14) {
    isElevated = meanUtAPi > 2.35;
  } else if (gestationalAgeWeeks >= 20 && gestationalAgeWeeks <= 24) {
    isElevated = meanUtAPi > 1.45;
  } else {
    isElevated = meanUtAPi > 1.8;
  }

  return {
    meanUtAPi,
    gestationalAgeWeeks,
    isElevated,
    interpretation: isElevated
      ? 'IP medio de arterias uterinas patológico (> percentil 95). Falla de invasión trofoblástica de arterias espirales. Alto riesgo de preeclampsia precoz y RCIU.'
      : 'IP medio de arterias uterinas normal (< percentil 95). Resistencia placentaria adecuada.',
    preventionAdvice: isElevated && gestationalAgeWeeks <= 16
      ? 'Indicación formal de Ácido Acetilsalicílico (AAS 150 mg/noche) antes de la semana 16 de gestación.'
      : 'Continuar tamizaje rutinario.'
  };
}

// 804: Malinas Score for Imminent Out-of-Hospital Delivery (0-10 points)
export interface MalinasInputs {
  parity: 0 | 1 | 2; // 0=primipara, 1=multipara (1-2), 2=grand multipara (>=3)
  intervalBetweenContractionsMin: 0 | 1 | 2; // 0=>5 min, 1=3-5 min, 2=<3 min
  durationOfContractionsSec: 0 | 1 | 2; // 0=<1 min, 1=1 min, 2=>1 min
  membranesRuptured: 0 | 1 | 2; // 0=intact, 1=ruptured < 1h, 2=ruptured > 1h
  bearingDownUrge: 0 | 1 | 2; // 0=none, 1=moderate, 2=irresistible urge to push
}

export function calculateMalinas(inputs: MalinasInputs) {
  const score = inputs.parity + inputs.intervalBetweenContractionsMin +
    inputs.durationOfContractionsSec + inputs.membranesRuptured + inputs.bearingDownUrge;

  let urgency = 'Baja inminencia (< 5 puntos)';
  let action = 'Traslado seguro en ambulancia a centro obstétrico.';
  if (score >= 5 && score <= 6) {
    urgency = 'Parto posible durante el traslado (5-6 puntos)';
    action = 'Traslado con equipo médico listo para atender parto en ruta si progresa.';
  } else if (score >= 7) {
    urgency = 'Parto inminente (≥ 7 puntos)';
    action = '¡NO TRASLADAR! Preparar atención del parto in situ de inmediato. Solicitar apoyo neonatal.';
  }

  return { score, urgency, action };
}

// 805: Spiegelberg Criteria for Ovarian Ectopic Pregnancy
export interface SpiegelbergCriteria {
  ipsilateralTubeIntactAndSeparate: boolean; // The gestational sac must be in the ovary; tube normal and separate
  sacAttachedToUterusViaOvarianLigament: boolean; // Sac connected to uterus by utero-ovarian ligament
  definiteOvarianTissueInSacWall: boolean; // Histologically proven ovarian cortex in the sac wall
}

export function evaluateSpiegelbergCriteria(criteria: SpiegelbergCriteria) {
  const allMet = criteria.ipsilateralTubeIntactAndSeparate &&
    criteria.sacAttachedToUterusViaOvarianLigament &&
    criteria.definiteOvarianTissueInSacWall;

  return {
    allCriteriaMet: allMet,
    diagnosis: allMet
      ? 'Criterios de Spiegelberg cumplidos: Diagnóstico patológico definitivo de Embarazo Ectópico Ovárico Primario.'
      : 'Criterios incompletos. No puede confirmarse embarazo ovárico primario (sospechar embarazo tubárico con aborto o masa anexial compleja).',
    clinicalSignificance: 'El embarazo ovárico representa menos del 1-3% de todos los embarazos ectópicos.'
  };
}

// 806: Beta-hCG Kinetics in Pregnancy of Unknown Location (PUL)
export function calculateHcgKinetics(hcgInitial: number, hcg48h: number) {
  if (hcgInitial <= 0 || hcg48h < 0) return { error: 'Valores de hCG inválidos' };
  const ratio = +(hcg48h / hcgInitial).toFixed(2);
  const percentChange = +(((hcg48h - hcgInitial) / hcgInitial) * 100).toFixed(1);

  let classification = '';
  let interpretation = '';

  if (ratio > 1.35) { // >= 35% rise in 48h
    if (ratio >= 1.53) { // normal intrauterine doubling ~53-66%
      classification = 'Patrón de Embarazo Intrauterino Viable Probable (aumento ≥ 53% en 48h)';
      interpretation = 'La duplicación rápida sugiere gestación intrauterina en curso. Programar ecografía transvaginal cuando la hCG supere la zona de discriminación (~1500-2000 UI/L).';
    } else {
      classification = 'Aumento Subóptimo de hCG (35% a 53% en 48h)';
      interpretation = 'Aumento anormalmente lento. Alta sospecha de embarazo ectópico. Seguimiento estrecho en 48h con ecografía.';
    }
  } else if (ratio < 0.87) { // >= 13% decline
    classification = 'Patrón de Embarazo Espontáneamente Fallido / Aborto en Curso';
    interpretation = 'Descenso sostenido de hCG. Monitorear hasta la negativización (< 5 UI/L).';
  } else { // 0.87 to 1.35 (plateau)
    classification = 'Meseta de hCG (Plateau)';
    interpretation = 'Altamente sugestivo de embarazo ectópico no viable o persistente. Requiere evaluación médica inmediata y ecografía.';
  }

  return {
    hcgInitial,
    hcg48h,
    ratio48h: ratio,
    percentChange,
    classification,
    interpretation
  };
}

// 807: Methotrexate Eligibility in Ectopic Pregnancy (ACOG / RCOG Criteria)
export interface MtxEligibilityInputs {
  hemodynamicallyStable: boolean;
  baselineBetaHcgMiuMl: number;
  ectopicMassSizeCm: number;
  fetalCardiacActivityDetected: boolean;
  freeFluidBeyondPouchOfDouglas: boolean;
  normalLiverRenalPlatelets: boolean;
  patientAbleToFollowUp: boolean;
}

export function evaluateMtxEligibility(inputs: MtxEligibilityInputs) {
  const absoluteContraindications: string[] = [];
  if (!inputs.hemodynamicallyStable) absoluteContraindications.push('Inestabilidad hemodinámica / shock');
  if (!inputs.normalLiverRenalPlatelets) absoluteContraindications.push('Disfunción renal, hepática o hematológica');
  if (!inputs.patientAbleToFollowUp) absoluteContraindications.push('Incapacidad para seguimiento clínico ambulatorio');

  const relativeContraindications: string[] = [];
  if (inputs.baselineBetaHcgMiuMl > 5000) relativeContraindications.push(`hCG inicial muy alta (${inputs.baselineBetaHcgMiuMl} > 5,000 mUI/mL, menor tasa de éxito)`);
  if (inputs.ectopicMassSizeCm > 3.5) relativeContraindications.push(`Masa ectópica > 3.5 cm (${inputs.ectopicMassSizeCm} cm)`);
  if (inputs.fetalCardiacActivityDetected) relativeContraindications.push('Actividad cardíaca embrionaria presente');
  if (inputs.freeFluidBeyondPouchOfDouglas) relativeContraindications.push('Líquido libre extenso en cavidad abdominal');

  const isEligible = absoluteContraindications.length === 0 && relativeContraindications.length === 0;

  return {
    isEligible,
    absoluteContraindications,
    relativeContraindications,
    recommendation: isEligible
      ? 'Candidata idónea para tratamiento médico con Metotrexato (Dosis única de 50 mg/m² IM). Monitoreo de hCG en días 4 y 7.'
      : absoluteContraindications.length > 0
      ? 'CONTRAINDICADO tratamiento médico. Indicación formal de salpinguectomía o salpingostomía laparoscópica urgente.'
      : 'Riesgo elevado de fracaso con Metotrexato. Considerar laparoscopia salvo contraindicación quirúrgica mayor.'
  };
}

// 808: FIGO 2018 Staging for Cervical Cancer
export function getFigo2018CervicalStage(stageCode: 'IA1' | 'IA2' | 'IB1' | 'IB2' | 'IB3' | 'IIA1' | 'IIA2' | 'IIB' | 'IIIA' | 'IIIB' | 'IIIC1' | 'IIIC2' | 'IVA' | 'IVB') {
  const stageMap: Record<string, { stage: string; description: string; treatmentApproach: string }> = {
    IA1: { stage: 'Estadio IA1', description: 'Invasión estromal microscópica ≤ 3 mm de profundidad', treatmentApproach: 'Conización o histerectomía simple' },
    IA2: { stage: 'Estadio IA2', description: 'Invasión estromal > 3 mm y ≤ 5 mm', treatmentApproach: 'Histerectomía radical modificada + linfadenectomía pelviana' },
    IB1: { stage: 'Estadio IB1', description: 'Lesión invasiva clínica > 5 mm profundidad y ≤ 2 cm diámetro máximo', treatmentApproach: 'Histerectomía radical + linfadenectomía' },
    IB2: { stage: 'Estadio IB2', description: 'Lesión clínica > 2 cm y ≤ 4 cm', treatmentApproach: 'Histerectomía radical + quimiorradioterapia' },
    IB3: { stage: 'Estadio IB3', description: 'Lesión clínica > 4 cm', treatmentApproach: 'Quimiorradioterapia concomitante con cisplatino' },
    IIA1: { stage: 'Estadio IIA1', description: 'Compromiso de 2/3 superiores de vagina, lesión ≤ 4 cm', treatmentApproach: 'Histerectomía radical o quimiorradioterapia' },
    IIA2: { stage: 'Estadio IIA2', description: 'Compromiso de 2/3 superiores de vagina, lesión > 4 cm', treatmentApproach: 'Quimiorradioterapia definitiva' },
    IIB: { stage: 'Estadio IIB', description: 'Invasión parametrial sin llegar a la pared pelviana', treatmentApproach: 'Quimiorradioterapia concomitante' },
    IIIA: { stage: 'Estadio IIIA', description: 'Compromiso del tercio inferior de la vagina', treatmentApproach: 'Quimiorradioterapia concomitante' },
    IIIB: { stage: 'Estadio IIIB', description: 'Extensión a pared pélvica o hidronefrosis/riñón no funcionante', treatmentApproach: 'Quimiorradioterapia definitiva' },
    IIIC1: { stage: 'Estadio IIIC1', description: 'Metástasis en ganglios linfáticos pélvicos', treatmentApproach: 'Quimiorradioterapia extendida' },
    IIIC2: { stage: 'Estadio IIIC2', description: 'Metástasis en ganglios linfáticos paraaórticos', treatmentApproach: 'Radioterapia con campo extendido + cisplatino' },
    IVA: { stage: 'Estadio IVA', description: 'Invasión a mucosa vesical o rectal', treatmentApproach: 'Quimiorradioterapia o exenteración pélvica' },
    IVB: { stage: 'Estadio IVB', description: 'Metástasis a distancia fuera de la pelvis', treatmentApproach: 'Quimioterapia sistémica paliativa / Inmunoterapia' }
  };

  return stageMap[stageCode] ?? { stage: stageCode, description: 'Estadio no identificado', treatmentApproach: 'Consulta oncológica' };
}

// 809: FIGO PALM-COEIN Classification for Abnormal Uterine Bleeding (AUB)
export interface PalmCoeinInputs {
  polyp: boolean;
  adenomyosis: boolean;
  leiomyoma: boolean;
  malignancyOrHyperplasia: boolean;
  coagulopathy: boolean;
  ovulatoryDysfunction: boolean;
  endometrial: boolean;
  iatrogenic: boolean;
  notOtherwiseClassified: boolean;
}

export function classifyPalmCoein(inputs: PalmCoeinInputs) {
  const structural: string[] = [];
  if (inputs.polyp) structural.push('P (Pólipo)');
  if (inputs.adenomyosis) structural.push('A (Adenomiosis)');
  if (inputs.leiomyoma) structural.push('L (Leiomioma)');
  if (inputs.malignancyOrHyperplasia) structural.push('M (Malignidad / Hiperplasia premaligna)');

  const nonStructural: string[] = [];
  if (inputs.coagulopathy) nonStructural.push('C (Coagulopatía sistémica)');
  if (inputs.ovulatoryDysfunction) nonStructural.push('O (Disfunción Ovulatoria - SOP, anovulación)');
  if (inputs.endometrial) nonStructural.push('E (Endometrial primaria)');
  if (inputs.iatrogenic) nonStructural.push('I (Iatrogénica - DIU, anticoagulantes, esteroides)');
  if (inputs.notOtherwiseClassified) nonStructural.push('N (No Clasificada en otra categoría)');

  return {
    structuralEtiologies: structural,
    nonStructuralEtiologies: nonStructural,
    summary: `Etiología Estructural: [${structural.join(', ') || 'Ninguna'}]; Etiología No Estructural: [${nonStructural.join(', ') || 'Ninguna'}]`,
    managementDirective: structural.length > 0
      ? 'Requiere estudio por imagen (ecografía transvaginal, histeroscopia) y eventual tratamiento quirúrgico.'
      : 'Requiere evaluación hematológica, endocrinológica o ajuste farmacológico médico.'
  };
}

// 810: IOTA Simple Rules for Ovarian Tumors
export interface IotaSimpleRulesInputs {
  // B-features (Benign):
  unilocular: boolean; // B1
  solidDiameterUnder7mm: boolean; // B2
  acousticShadows: boolean; // B3
  smoothMultilocularUnder100mm: boolean; // B4
  noBloodFlowScore1: boolean; // B5
  // M-features (Malignant):
  irregularSolidTumor: boolean; // M1
  ascites: boolean; // M2
  atLeast4PapillaryProjections: boolean; // M3
  irregularMultilocularSolidOver100mm: boolean; // M4
  veryStrongBloodFlowScore4: boolean; // M5
}

export function evaluateIotaSimpleRules(inputs: IotaSimpleRulesInputs) {
  let bCount = 0;
  if (inputs.unilocular) bCount++;
  if (inputs.solidDiameterUnder7mm) bCount++;
  if (inputs.acousticShadows) bCount++;
  if (inputs.smoothMultilocularUnder100mm) bCount++;
  if (inputs.noBloodFlowScore1) bCount++;

  let mCount = 0;
  if (inputs.irregularSolidTumor) mCount++;
  if (inputs.ascites) mCount++;
  if (inputs.atLeast4PapillaryProjections) mCount++;
  if (inputs.irregularMultilocularSolidOver100mm) mCount++;
  if (inputs.veryStrongBloodFlowScore4) mCount++;

  let result = '';
  let recommendation = '';

  if (mCount > 0 && bCount === 0) {
    result = 'Tumor Maligno por IOTA Simple Rules (Presencia de reglas M sin reglas B)';
    recommendation = 'Derivación inmediata a Ginecología Oncológica para estadificación quirúrgica.';
  } else if (bCount > 0 && mCount === 0) {
    result = 'Tumor Benigno por IOTA Simple Rules (Presencia de reglas B sin reglas M)';
    recommendation = 'Manejo conservador o cirugía conservadora según sintomatología de la paciente.';
  } else {
    result = 'Resultado No Concluyente por IOTA Simple Rules (Presencia simultánea de reglas B y M o ninguna regla)';
    recommendation = 'Requiere ecografía de segundo nivel por experto o cálculo de modelo IOTA ADNEX / RM pélvica.';
  }

  return { bFeaturesCount: bCount, mFeaturesCount: mCount, result, recommendation };
}

// 811: Risk of Malignancy Index 1 (RMI 1 Jacobs) for Ovarian Cancer
export function calculateRmi1(ca125Uml: number, ultrasoundScore: 0 | 1 | 3, menopausalStatus: 'pre' | 'post') {
  if (ca125Uml < 0) return { error: 'CA-125 inválido' };
  // RMI 1 = U * M * CA-125
  // U = 0 (0 ultrasound features), 1 (1 feature), 3 (>=2 features)
  // M = 1 (premenopausal), 3 (postmenopausal)
  const m = menopausalStatus === 'post' ? 3 : 1;
  const u = ultrasoundScore;
  const rmi = Math.round(u * m * ca125Uml);

  const isHighRisk = rmi > 200;
  return {
    ca125Uml,
    ultrasoundScore: u,
    menopausalStatus,
    mScore: m,
    rmiScore: rmi,
    isHighRisk,
    interpretation: isHighRisk
      ? `RMI 1 = ${rmi} (> 200). Alto riesgo de malignidad ovárica (sensibilidad ~78%, especificidad ~87%). Requiere derivación a Oncología Ginecológica.`
      : `RMI 1 = ${rmi} (≤ 200). Bajo riesgo de malignidad. Manejo ginecológico general.`
  };
}

// 812: ROMA Algorithm (Risk of Ovarian Malignancy Algorithm: HE4 + CA125)
export function calculateRoma(he4PmolL: number, ca125Uml: number, menopausalStatus: 'pre' | 'post') {
  if (he4PmolL <= 0 || ca125Uml <= 0) return { error: 'Valores de biomarcadores deben ser positivos' };

  let pi = 0;
  let isHighRisk = false;

  if (menopausalStatus === 'pre') {
    // Predictive Index (PI) Premenopausal:
    // PI = -12.0 + (2.38 * ln(HE4)) + (0.0626 * ln(CA125))
    pi = -12.0 + 2.38 * Math.log(he4PmolL) + 0.0626 * Math.log(ca125Uml);
  } else {
    // Predictive Index (PI) Postmenopausal:
    // PI = -8.09 + (1.04 * ln(HE4)) + (0.732 * ln(CA125))
    pi = -8.09 + 1.04 * Math.log(he4PmolL) + 0.732 * Math.log(ca125Uml);
  }

  const romaPercent = +((Math.exp(pi) / (1 + Math.exp(pi))) * 100).toFixed(1);

  if (menopausalStatus === 'pre') {
    isHighRisk = romaPercent >= 11.4; // standard Roche Elecsys cutoff (or 13.1% depending on assay)
  } else {
    isHighRisk = romaPercent >= 29.9;
  }

  return {
    he4PmolL,
    ca125Uml,
    menopausalStatus,
    predictiveIndex: +pi.toFixed(3),
    romaScorePercent: romaPercent,
    isHighRisk,
    riskInterpretation: isHighRisk
      ? `Alto riesgo de cáncer epitelial de ovario (ROMA: ${romaPercent}%). Recomendada evaluación por ginecólogo oncólogo.`
      : `Bajo riesgo de cáncer de ovario (ROMA: ${romaPercent}%).`
  };
}

// 813: Preconceptional Folic Acid Dosing by Neural Tube Defect Risk
export function calculateFolicAcidDose(riskLevel: 'low' | 'moderate' | 'high') {
  if (riskLevel === 'high') {
    return {
      riskLevel: 'Alto Riesgo (Hijo previo con espina bífida/anencefalia, antecedente materno/paterno, o uso de anticonvulsivantes valproato/carbamazepina)',
      doseMgDaily: '4 a 5 mg/día (4000 a 5000 mcg/día)',
      timing: 'Iniciar al menos 1 a 3 meses antes de la concepción y continuar hasta las 12 semanas de gestación.'
    };
  } else if (riskLevel === 'moderate') {
    return {
      riskLevel: 'Riesgo Moderado (Diabetes pregestacional, IMC materno > 35, antecedente familiar de 2° grado, malabsorción intestinal)',
      doseMgDaily: '1 mg/día (1000 mcg/día)',
      timing: 'Desde 1 mes preconcepcional hasta completar el primer trimestre.'
    };
  } else {
    return {
      riskLevel: 'Bajo Riesgo / Población General',
      doseMgDaily: '0.4 mg/día (400 mcg/día)',
      timing: 'Diario desde 1 mes antes de buscar el embarazo y durante las primeras 12 semanas de gestación.'
    };
  }
}

// 814: Modified Ferriman-Gallwey Score for Hirsutism (0-36 points across 9 body areas)
export function calculateFerrimanGallwey(bodyScores: number[]) {
  if (bodyScores.length !== 9) return { error: 'Debe ingresar las 9 zonas corporales (labio, mentón, pecho, abdomen superior/inferior, brazos, muslos, espalda sup/inf)' };
  const totalScore = bodyScores.reduce((acc, curr) => acc + curr, 0);

  let category = 'Normal (sin hirsutismo significativo)';
  if (totalScore >= 8 && totalScore <= 15) {
    category = 'Hirsutismo leve (8-15 puntos)';
  } else if (totalScore >= 16 && totalScore <= 25) {
    category = 'Hirsutismo moderado (16-25 puntos)';
  } else if (totalScore >= 26) {
    category = 'Hirsutismo severo (≥ 26 puntos)';
  }

  return {
    totalScore,
    category,
    clinicalDirective: totalScore >= 8
      ? 'Indica exceso de andrógenos clínico. Solicitar perfil hormonal (testosterona total, libre, DHEA-S, 17-OH-progesterona para cribado de SOP e hiperplasia suprarrenal congénita no clásica).'
      : 'Puntuación dentro de los límites fisiológicos para la mayoría de las etnias caucásicas/latinas.'
  };
}

// 815: ASA Physical Status Classification (ASA I - VI + E)
export function getAsaClassification(asaGrade: 1 | 2 | 3 | 4 | 5 | 6, isEmergency = false) {
  const definitions: Record<number, { title: string; description: string }> = {
    1: { title: 'ASA I', description: 'Paciente sano normal (sin enfermedad orgánica, fisiológica o psiquiátrica).' },
    2: { title: 'ASA II', description: 'Paciente con enfermedad sistémica leve sin limitaciones funcionales sustanciales (p. ej. HTA controlada, DM sin complicaciones, fumador, IMC 30-40).' },
    3: { title: 'ASA III', description: 'Paciente con enfermedad sistémica grave con limitación funcional sustancial (p. ej. DM mal controlada, EPOC, infarto >3 meses, obesidad mórbida IMC >40, marcapasos).' },
    4: { title: 'ASA IV', description: 'Paciente con enfermedad sistémica grave que es una amenaza constante para la vida (p. ej. IAM <3 meses, angina inestable, sepsis, shock, TFG <15).' },
    5: { title: 'ASA V', description: 'Paciente moribundo que no se espera que sobreviva sin la operación (p. ej. rotura de aneurisma aórtico, traumatismo masivo, hemorragia intracraneal con herniación).' },
    6: { title: 'ASA VI', description: 'Paciente con muerte cerebral declarada cuyos órganos son removidos con fines de donación.' }
  };

  const selected = definitions[asaGrade];
  const formattedGrade = `${selected.title}${isEmergency ? 'E' : ''}`;

  return {
    grade: formattedGrade,
    isEmergency,
    description: selected.description,
    perioperativeMortalityApprox: asaGrade === 1 ? '< 0.1%' : asaGrade === 2 ? '0.2%' : asaGrade === 3 ? '1.8%' : asaGrade === 4 ? '7.8%' : asaGrade === 5 ? '9.4%' : 'N/A'
  };
}

// 816 & 817: POSSUM & P-POSSUM (Portsmouth POSSUM for Surgical Mortality)
export interface PossumInputs {
  physiologicalScore: number; // 12 physiological variables (min 12)
  operativeScore: number; // 6 operative variables (min 6)
}

export function calculatePossumAndPPossum(inputs: PossumInputs) {
  const PS = Math.max(12, inputs.physiologicalScore);
  const OS = Math.max(6, inputs.operativeScore);

  // POSSUM original morbidity:
  // ln(R1 / (1 - R1)) = -5.91 + (0.16 * PS) + (0.19 * OS)
  const logitMorbidity = -5.91 + (0.16 * PS) + (0.19 * OS);
  const morbidityRate = +(1 / (1 + Math.exp(-logitMorbidity))).toFixed(3);

  // Portsmouth POSSUM (P-POSSUM) in-hospital mortality:
  // ln(R2 / (1 - R2)) = -9.065 + (0.1692 * PS) + (0.1550 * OS)
  const logitPPossumMortality = -9.065 + (0.1692 * PS) + (0.1550 * OS);
  const pPossumMortalityRate = +(1 / (1 + Math.exp(-logitPPossumMortality))).toFixed(3);

  return {
    physiologicalScore: PS,
    operativeScore: OS,
    possumPredictedMorbidityPercent: +(morbidityRate * 100).toFixed(1),
    pPossumPredictedMortalityPercent: +(pPossumMortalityRate * 100).toFixed(1),
    recommendation: pPossumMortalityRate > 0.1
      ? 'Alto riesgo quirúrgico (Mortalidad predicha > 10%). Considerar ingreso postoperatorio programado en Unidad de Cuidados Críticos (UCI).'
      : 'Riesgo quirúrgico estándar. Vigilancia habitual en sala de recuperación.'
  };
}

// 818: ARISCAT Score for Postoperative Pulmonary Complications (PPC) (0-123 points)
export interface AriscatInputs {
  ageGroup: 'under50' | '51to80' | 'over80'; // 0, 3, 16 pts
  preopSpo2: 'over95' | '91to95' | 'under90'; // 0, 8, 24 pts
  respiratoryInfectionPastMonth: boolean; // 17 pts
  preopAnemiaHbUnder10: boolean; // 11 pts
  surgicalIncision: 'peripheral' | 'upperAbdominal' | 'intrathoracic'; // 0, 15, 24 pts
  durationOfSurgeryHours: 'under2' | '2to3' | 'over3'; // 0, 16, 23 pts
  emergencyProcedure: boolean; // 8 pts
}

export function calculateAriscat(inputs: AriscatInputs) {
  let score = 0;
  if (inputs.ageGroup === '51to80') score += 3;
  else if (inputs.ageGroup === 'over80') score += 16;

  if (inputs.preopSpo2 === '91to95') score += 8;
  else if (inputs.preopSpo2 === 'under90') score += 24;

  if (inputs.respiratoryInfectionPastMonth) score += 17;
  if (inputs.preopAnemiaHbUnder10) score += 11;

  if (inputs.surgicalIncision === 'upperAbdominal') score += 15;
  else if (inputs.surgicalIncision === 'intrathoracic') score += 24;

  if (inputs.durationOfSurgeryHours === '2to3') score += 16;
  else if (inputs.durationOfSurgeryHours === 'over3') score += 23;

  if (inputs.emergencyProcedure) score += 8;

  let riskCategory = 'Bajo riesgo (< 26 puntos: ~1.6% complicaciones pulmonares)';
  if (score >= 26 && score <= 44) {
    riskCategory = 'Riesgo intermedio (26-44 puntos: ~13.3% complicaciones pulmonares)';
  } else if (score >= 45) {
    riskCategory = 'Alto riesgo (≥ 45 puntos: ~42.1% complicaciones pulmonares)';
  }

  return {
    score,
    riskCategory,
    preventiveInterventions: score >= 26
      ? 'Recomendada fisioterapia respiratoria preoperatoria, espirometría incentivada, analgesia epidural postoperatoria y deambulación precoz.'
      : 'Medidas de cuidado estándar postoperatorio.'
  };
}

// 819: Gupta MICA Score for Perioperative Myocardial Infarction or Cardiac Arrest
export interface GuptaMicaInputs {
  ageYears: number;
  asaClass: 1 | 2 | 3 | 4 | 5;
  functionalStatus: 'independent' | 'partiallyDependent' | 'totallyDependent';
  serumCreatinineOver1_5: boolean;
  highRiskSurgeryType: boolean; // aortic, thoracic, major vascular
}

export function calculateGuptaMica(inputs: GuptaMicaInputs) {
  // Multivariable logistic risk model
  let logit = -6.5;
  logit += 0.04 * inputs.ageYears;
  if (inputs.asaClass >= 3) logit += 0.7 * (inputs.asaClass - 2);
  if (inputs.functionalStatus === 'partiallyDependent') logit += 0.6;
  else if (inputs.functionalStatus === 'totallyDependent') logit += 1.2;
  if (inputs.serumCreatinineOver1_5) logit += 0.65;
  if (inputs.highRiskSurgeryType) logit += 0.9;

  const riskProb = +(1 / (1 + Math.exp(-logit))).toFixed(4);
  const riskPercent = +(riskProb * 100).toFixed(2);

  return {
    riskScoreProb: riskProb,
    predictedRiskPercent: riskPercent,
    interpretation: riskPercent > 1.0
      ? `Riesgo elevado de infarto o paro cardíaco perioperatorio (${riskPercent}% > 1.0%). Se recomienda electrocardiograma preoperatorio, biomarcadores de troponina y monitorización hemodinámica.`
      : `Bajo riesgo de eventos cardíacos perioperatorios mayores (${riskPercent}%).`
  };
}

// 820: Surgical Apgar Score (SAS) (0-10 points)
export function calculateSurgicalApgar(estimatedBloodLossMl: number, lowestMeanArterialPressure: number, lowestHeartRate: number) {
  let score = 0;

  // EBL (mL)
  if (estimatedBloodLossMl <= 100) score += 3;
  else if (estimatedBloodLossMl <= 600) score += 2;
  else if (estimatedBloodLossMl <= 1000) score += 1;
  else score += 0;

  // Lowest MAP (mmHg)
  if (lowestMeanArterialPressure >= 70) score += 3;
  else if (lowestMeanArterialPressure >= 55) score += 2;
  else if (lowestMeanArterialPressure >= 40) score += 1;
  else score += 0;

  // Lowest HR (bpm)
  if (lowestHeartRate >= 55 && lowestHeartRate <= 65) score += 4;
  else if (lowestHeartRate >= 66 && lowestHeartRate <= 75) score += 3;
  else if (lowestHeartRate >= 76 && lowestHeartRate <= 85) score += 2;
  else if (lowestHeartRate > 85) score += 1;
  else score += 0; // bradycardia < 55 bpm

  let riskCategory = 'Riesgo bajo de complicaciones mayores o muerte postoperatoria (SAS 9-10)';
  if (score <= 4) {
    riskCategory = 'Riesgo muy alto de complicaciones postoperatorias a 30 días o muerte (SAS 0-4: tasa de complicaciones ~50%)';
  } else if (score <= 6) {
    riskCategory = 'Riesgo intermedio-alto (SAS 5-6)';
  } else if (score <= 8) {
    riskCategory = 'Riesgo moderado (SAS 7-8)';
  }

  return {
    score,
    riskCategory,
    managementAdvice: score <= 4
      ? 'Priorizar destino a Unidad de Cuidados Críticos / Intermedios y monitorización analítica precoz.'
      : 'Pase a sala de hospitalización general tras recuperación habitual.'
  };
}

// 821: Mallampati Modified Airway Classification (Samsoon & Young)
export function getModifiedMallampati(classGrade: 1 | 2 | 3 | 4) {
  const descriptions: Record<number, { title: string; structuresVisible: string; intubationDifficulty: string }> = {
    1: {
      title: 'Clase I',
      structuresVisible: 'Paladar blando, fauces, úvula completa y pilares amigdalinos visibles.',
      intubationDifficulty: 'Intubación previsiblemente fácil.'
    },
    2: {
      title: 'Clase II',
      structuresVisible: 'Paladar blando, fauces y porción superior de la úvula visibles.',
      intubationDifficulty: 'Intubación previsiblemente fácil a moderada.'
    },
    3: {
      title: 'Clase III',
      structuresVisible: 'Paladar blando y base de la úvula visibles.',
      intubationDifficulty: 'Intubación potencialmente difícil. Disponer de videolaringoscopio y guías elásticas.'
    },
    4: {
      title: 'Clase IV',
      structuresVisible: 'Solo el paladar duro es visible; paladar blando totalmente oculto.',
      intubationDifficulty: 'Vía aérea muy difícil prevista. Preparar carro de vía aérea difícil y videolaringoscopía o intubación con fibrobroncoscopio vigil.'
    }
  };

  return descriptions[classGrade] ?? descriptions[1];
}

// 822: Cormack-Lehane Laryngoscopy Classification
export function getCormackLehane(grade: 1 | 2 | 3 | 4) {
  const data: Record<number, { grade: string; glotticView: string; action: string }> = {
    1: {
      grade: 'Grado I',
      glotticView: 'Visualización completa de las cuerdas vocales y glotis.',
      action: 'Intubación directa sin resistencia técnica esperada.'
    },
    2: {
      grade: 'Grado II',
      glotticView: 'Visualización solo de la comisura posterior o porción posterior de las cuerdas vocales.',
      action: 'Intubación facilitada habitualmente con estilete o guía tipo Eschmann / Bougie.'
    },
    3: {
      grade: 'Grado III',
      glotticView: 'Visualización solo de la epiglotis, sin visión de cuerdas vocales.',
      action: 'Intubación difícil. Requiere maniobra BURP, videolaringoscopio o guía elástica de intubación.'
    },
    4: {
      grade: 'Grado IV',
      glotticView: 'No se visualiza ni siquiera la epiglotis; solo paladar blando o pared faríngea.',
      action: 'Falla de laringoscopía directa. Activar algoritmo de vía aérea difícil, dispositivo supraglótico o rescate instrumental.'
    }
  };

  return data[grade] ?? data[1];
}
