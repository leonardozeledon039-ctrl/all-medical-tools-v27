/**
 * Batch 10 Calculation Engines: Gastroenterology, Hepatology & Pancreatology (Tools 598 - 622)
 * Evidence-based clinical calculators and scoring systems:
 * - Balthazar CTSI (CT Severity Index for Pancreatitis)
 * - Mortele Modified CTSI (MCTSI)
 * - HAPS Score (Harmless Acute Pancreatitis Score)
 * - Forrest Classification for Bleeding Peptic Ulcer
 * - Rome IV Criteria for Irritable Bowel Syndrome (IBS)
 * - Bristol Stool Form Scale
 * - Colonic Transit Time (CTT) with Radio-opaque Markers
 * - Fecal Osmotic Gap & Diarrhea Classification
 * - Fecal Calprotectin Interpretation in IBD
 * - Eckardt Score for Achalasia
 * - Chicago Classification v4.0 for Esophageal Motility Disorders
 * - Los Angeles Classification for GERD Esophagitis
 * - Prague C & M Criteria for Barrett's Esophagus
 * - DeMeester Score for 24-hour Esophageal pH Monitoring
 * - Timed Barium Esophagogram (TBE) for Achalasia
 * - Pediatric Appendicitis Score (PAS)
 * - RIPASA Score for Acute Appendicitis
 * - KESS Score for Functional Constipation
 * - Caloric & Protein Requirements in High-Output Enterocutaneous Fistula
 * - MELD 3.0 Score (Updated End-Stage Liver Disease 2021)
 * - PELD Score (Pediatric End-Stage Liver Disease)
 * - ALBI Grade (Albumin-Bilirubin Grade)
 * - PALBI Grade (Platelet-Albumin-Bilirubin Grade)
 * - APRI (AST to Platelet Ratio Index for Liver Fibrosis)
 * - NAFLD Fibrosis Score (NFS)
 */

// 598: Balthazar CTSI (CT Severity Index for Pancreatitis) (Balthazar et al., Radiology 1990)
export interface BalthazarCtsiInput {
  balthazarGrade: 'A' | 'B' | 'C' | 'D' | 'E'; // 0, 1, 2, 3, 4
  pancreaticNecrosisPercent: 'none' | '<30' | '30-50' | '>50'; // 0, 2, 4, 6
}

export function calculateBalthazarCtsi(input: BalthazarCtsiInput) {
  let gradePoints = 0;
  switch (input.balthazarGrade) {
    case 'A': gradePoints = 0; break; // Normal pancreas
    case 'B': gradePoints = 1; break; // Focal/diffuse enlargement
    case 'C': gradePoints = 2; break; // Peripancreatic inflammation
    case 'D': gradePoints = 3; break; // Single ill-defined fluid collection
    case 'E': gradePoints = 4; break; // Two or more collections or retroperitoneal gas
  }

  let necrosisPoints = 0;
  switch (input.pancreaticNecrosisPercent) {
    case 'none': necrosisPoints = 0; break;
    case '<30': necrosisPoints = 2; break;
    case '30-50': necrosisPoints = 4; break;
    case '>50': necrosisPoints = 6; break;
  }

  const totalScore = gradePoints + necrosisPoints;

  let severity = '';
  let mortality = '';
  let morbidity = '';

  if (totalScore <= 3) {
    severity = 'Pancreatitis Leve (CTSI 0-3)';
    morbidity = '~8%';
    mortality = '~3%';
  } else if (totalScore <= 6) {
    severity = 'Pancreatitis Moderada (CTSI 4-6)';
    morbidity = '~35%';
    mortality = '~6%';
  } else {
    severity = 'Pancreatitis Grave (CTSI 7-10)';
    morbidity = '~92%';
    mortality = '~17%';
  }

  return {
    totalScore,
    gradePoints,
    necrosisPoints,
    severity,
    morbidity,
    mortality,
    reference: 'Balthazar EJ, et al. Acute pancreatitis: value of CT in establishing prognosis. Radiology. 1990;174(2):331-336.'
  };
}

// 599: Mortele Modified CTSI (MCTSI) (Mortele et al., AJR 2004)
export interface MorteleMctsiInput {
  pancreaticInflammation: 'normal' | 'intrinsic' | 'peripancreatic'; // 0, 2, 4
  pancreaticNecrosis: 'none' | '<=30' | '>30'; // 0, 2, 4
  extrapancreaticComplications: boolean; // pleural effusion, ascites, vascular complication, extrapancreatic parenchymal complication (2 pts)
}

export function calculateMorteleMctsi(input: MorteleMctsiInput) {
  let inflammationPoints = 0;
  if (input.pancreaticInflammation === 'intrinsic') inflammationPoints = 2;
  else if (input.pancreaticInflammation === 'peripancreatic') inflammationPoints = 4;

  let necrosisPoints = 0;
  if (input.pancreaticNecrosis === '<=30') necrosisPoints = 2;
  else if (input.pancreaticNecrosis === '>30') necrosisPoints = 4;

  const extrapancreaticPoints = input.extrapancreaticComplications ? 2 : 0;
  const totalScore = inflammationPoints + necrosisPoints + extrapancreaticPoints;

  let severity = '';
  if (totalScore <= 2) severity = 'Pancreatitis Leve (MCTSI 0-2)';
  else if (totalScore <= 6) severity = 'Pancreatitis Moderada (MCTSI 4-6)';
  else severity = 'Pancreatitis Grave (MCTSI 8-10)';

  return {
    totalScore,
    inflammationPoints,
    necrosisPoints,
    extrapancreaticPoints,
    severity,
    advantageOverBalthazar: 'Mejor correlación con la duración de estancia hospitalaria y necesidad de intervención percutánea o quirúrgica.',
    reference: 'Mortele KJ, et al. A modified CT severity index for evaluating acute pancreatitis: improved correlation with patient outcome. AJR Am J Roentgenol. 2004;183(5):1261-1265.'
  };
}

// 600: HAPS Score (Harmless Acute Pancreatitis Score) (Lankisch et al., Clin Gastroenterol Hepatol 2009)
export interface HapsInput {
  reboundTendernessOrPeritonealSigns: boolean; // Absence = favorable
  hematocritElevatedOver43MenOr39_6Women: boolean; // Absence = favorable
  serumCreatinineElevatedOver2MgDl: boolean; // Absence = favorable
}

export function calculateHaps(input: HapsInput) {
  // HAPS is harmless IF:
  // 1. Absence of peritonitis
  // 2. Normal hematocrit
  // 3. Normal creatinine
  const isHarmless =
    !input.reboundTendernessOrPeritonealSigns &&
    !input.hematocritElevatedOver43MenOr39_6Women &&
    !input.serumCreatinineElevatedOver2MgDl;

  return {
    isHarmless,
    interpretation: isHarmless
      ? 'HAPS POSITIVO PARA CURSO BENIGNO (Pancreatitis no grave predecible con > 98% de Valor Predictivo Positivo). Muy bajo riesgo de desarrollar pancreatitis severa o fallo orgánico.'
      : 'HAPS NEGATIVO: Presenta al menos 1 marcador de riesgo (peritonismo, hemoconcentración o disfunción renal). NO se puede descartar curso grave; requiere hospitalización monitorizada y fluidoterapia guiada por metas.',
    reference: 'Lankisch PG, et al. Hemoconcentration: an early marker of severe and/or necrotizing pancreatitis? A critical appraisal. Am J Gastroenterol. 2001; Clin Gastroenterol Hepatol. 2009;7(6):702-705.'
  };
}

// 601: Forrest Classification for Bleeding Peptic Ulcer (Forrest et al., Lancet 1974)
export interface ForrestInput {
  stage: 'Ia' | 'Ib' | 'IIa' | 'IIb' | 'IIc' | 'III';
}

export function calculateForrest(input: ForrestInput) {
  const { stage } = input;
  const stageData: Record<string, { description: string; rebleedingRisk: string; endoscopyTreatment: boolean }> = {
    'Ia': { description: 'Hemorragia activa a chorro / arterial (Spurting hemorrhage).', rebleedingRisk: '~90% sin tratamiento endoscópico', endoscopyTreatment: true },
    'Ib': { description: 'Hemorragia activa babeante / rezumante (Oozing hemorrhage).', rebleedingRisk: '~10% - 30%', endoscopyTreatment: true },
    'IIa': { description: 'Vaso visible no sangrante en el lecho ulceroso.', rebleedingRisk: '~50%', endoscopyTreatment: true },
    'IIb': { description: 'Coágulo fresco adherido que no se desprende con lavado suave.', rebleedingRisk: '~25% - 35%', endoscopyTreatment: true },
    'IIc': { description: 'Fondo ulceroso con manchas pigmentadas oscuras / hematina.', rebleedingRisk: '~5% - 10%', endoscopyTreatment: false },
    'III': { description: 'Úlcera con base limpia recubierta de fibrina sin estigmas de sangrado.', rebleedingRisk: '< 2% - 3%', endoscopyTreatment: false }
  };

  const item = stageData[stage];

  return {
    stage,
    description: item.description,
    rebleedingRisk: item.rebleedingRisk,
    endoscopyTreatmentRequired: item.endoscopyTreatment,
    recommendation: item.endoscopyTreatment
      ? 'TERAPIA ENDOSCÓPICA OBLIGATORIA (Técnica dual: Inyección de Adrenalina 1:10.000 combinada con termocoagulación bipolar/argón plasma o clip mecánico hemostático) + IBP en perfusión continua IV (Omeprazol 80 mg bolo + 8 mg/h por 72h).'
      : 'No requiere terapia endoscópica activa. Tratamiento con IBP vía oral / IV a dosis habituales y realimentación precoz.',
    reference: 'Forrest JA, Finlayson ND, Shearman DJ. Endoscopy in gastrointestinal bleeding. Lancet. 1974;2(7877):394-397.'
  };
}

// 602: Rome IV Criteria for Irritable Bowel Syndrome (IBS) (Lacy et al., Gastroenterology 2016)
export interface RomeIvIbsInput {
  abdominalPainAtLeast1DayPerWeekPast3Months: boolean;
  symptomOnsetAtLeast6MonthsAgo: boolean;
  painRelatedToDefecation: boolean;
  painAssociatedWithChangeInStoolFrequency: boolean;
  painAssociatedWithChangeInStoolForm: boolean;
}

export function calculateRomeIvIbs(input: RomeIvIbsInput) {
  const criteriaCount =
    (input.painRelatedToDefecation ? 1 : 0) +
    (input.painAssociatedWithChangeInStoolFrequency ? 1 : 0) +
    (input.painAssociatedWithChangeInStoolForm ? 1 : 0);

  const diagnosisConfirmed =
    input.abdominalPainAtLeast1DayPerWeekPast3Months &&
    input.symptomOnsetAtLeast6MonthsAgo &&
    criteriaCount >= 2;

  return {
    diagnosisConfirmed,
    criteriaCount,
    interpretation: diagnosisConfirmed
      ? 'Cumple criterios diagnósticos de Roma IV para Síndrome de Intestino Irritable (SII). Dolor recurrente >= 1 día/semana en los últimos 3 meses asociado a al menos 2 características defecatorias.'
      : 'NO cumple criterios estrictos de Roma IV para SII. Evaluar otros trastornos funcionales o descartar patología orgánica.',
    subtypingGuidance: 'Subtipificar según la Escala de Bristol en las deposiciones anormales: SII-C (Estreñimiento, tipos 1-2 > 25%), SII-D (Diarrea, tipos 6-7 > 25%), SII-M (Mixto) o SII-U (Indeterminado).',
    reference: 'Lacy BE, et al. Bowel Disorders. Gastroenterology. 2016;150(6):1393-1407.'
  };
}

// 603: Bristol Stool Form Scale (Lewis & Heaton, Scand J Gastroenterol 1997)
export interface BristolStoolInput {
  type: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export function calculateBristolStool(input: BristolStoolInput) {
  const { type } = input;
  const descriptions: Record<number, { appearance: string; transitTime: string; classification: string }> = {
    1: { appearance: 'Trozos duros separados, como nueces (difíciles de expulsar).', transitTime: 'Tránsito colónico muy lento (~100 horas).', classification: 'Estreñimiento severo' },
    2: { appearance: 'Con forma de salchicha, pero grumosa o apelmazada.', transitTime: 'Tránsito lento.', classification: 'Estreñimiento leve' },
    3: { appearance: 'Con forma de salchicha con grietas en la superficie.', transitTime: 'Tránsito normal (~40-60 horas).', classification: 'Heces normales ideales' },
    4: { appearance: 'Como una salchicha o serpiente, lisa y blanda.', transitTime: 'Tránsito fisiológico óptimo.', classification: 'Heces normales ideales' },
    5: { appearance: 'Trozos blandos con bordes bien definidos (fáciles de expulsar).', transitTime: 'Tránsito rápido con falta de fibra dietética.', classification: 'Tendencia a diarrea' },
    6: { appearance: 'Trozos pastosos con bordes irregulares, heces blandas y deshechas.', transitTime: 'Tránsito muy rápido.', classification: 'Diarrea leve / moderada' },
    7: { appearance: 'Acuosa, sin trozos sólidos; totalmente líquida.', transitTime: 'Tránsito acelerado extremo.', classification: 'Diarrea severa' }
  };

  const item = descriptions[type];

  return {
    type,
    appearance: item.appearance,
    transitTime: item.transitTime,
    classification: item.classification,
    isConstipation: type <= 2,
    isIdeal: type === 3 || type === 4,
    isDiarrhea: type >= 6,
    reference: 'Lewis SJ, Heaton KW. Stool form scale as a useful guide to intestinal transit time. Scand J Gastroenterol. 1997;32(9):920-924.'
  };
}

// 604: Colonic Transit Time (CTT) with Radio-opaque Markers (Metcalf et al., Gastroenterology 1987)
export interface ColonicTransitInput {
  markersRetainedAtDay5: number; // Markers retained on abdominal X-ray at day 5 (120h) out of 24 markers taken day 1
}

export function calculateColonicTransit(input: ColonicTransitInput) {
  const { markersRetainedAtDay5 } = input;
  // Simplified single ingestion of 24 markers:
  // CTT (hours) = (retained markers / 24) * 24 * (interval in days) or standard Bouchoucha / Metcalf formula
  // Metcalf formula: CTT = retained markers * 1.2 hours (if single ingestion at 120h, normal <= 20% markers = <= 5 markers)
  const cttHours = Math.round(markersRetainedAtDay5 * 1.2 * 10) / 10;
  const isDelayed = markersRetainedAtDay5 > 5; // >20% retained is delayed (> 60-72h)

  return {
    markersRetainedAtDay5,
    estimatedTransitHours: cttHours,
    isDelayed,
    interpretation: isDelayed
      ? `Tránsito Colónico Enlentecido (${markersRetainedAtDay5} marcadores retenidos > 5 marcadores [>20%]). Compatible con inercia colónica / estreñimiento por tránsito lento o disfunción del piso pélvico.`
      : `Tránsito Colónico Normal (${markersRetainedAtDay5} marcadores retenidos <= 5). Descarta inercia colónica; sugiere estreñimiento con tránsito normal o SII con predominio de estreñimiento.`,
    reference: 'Metcalf AM, et al. Simplified assessment of colonic transit. Gastroenterology. 1987;92(1):40-47.'
  };
}

// 605: Fecal Osmotic Gap & Diarrhea Classification
export interface FecalOsmoticGapInput {
  fecalSodiumMeqL: number;
  fecalPotassiumMeqL: number;
  measuredFecalOsmolality?: number; // Usually default 290 mOsm/kg
}

export function calculateFecalOsmoticGap(input: FecalOsmoticGapInput) {
  const { fecalSodiumMeqL, fecalPotassiumMeqL, measuredFecalOsmolality = 290 } = input;
  // Gap = Measured Osm - 2 * (Na + K)
  const calculatedGap = measuredFecalOsmolality - 2 * (fecalSodiumMeqL + fecalPotassiumMeqL);

  let etiology = '';
  if (calculatedGap > 100) {
    etiology = 'Diarrea Osmótica (Brecha > 100 mOsm/kg)';
  } else if (calculatedGap < 50) {
    etiology = 'Diarrea Secretora (Brecha < 50 mOsm/kg)';
  } else {
    etiology = 'Diarrea Mixta o Indeterminada (Brecha 50-100 mOsm/kg)';
  }

  return {
    fecalSodiumMeqL,
    fecalPotassiumMeqL,
    fecalOsmoticGap: Math.round(calculatedGap * 10) / 10,
    etiology,
    clinicalFeatures: calculatedGap > 100
      ? 'Cede con el ayuno. Causas: Malabsorción de carbohidratos (intolerancia a lactosa/fructosa), laxantes osmóticos (Mg, polietilenglicol), enfermedad celíaca.'
      : 'Persiste a pesar del ayuno y suele ser voluminosa (> 1 L/día). Causas: Enterotoxinas bacterianas, tumores neuroendocrinos (VIPoma, carcinoide), ácidos biliares, colitis microscópica.',
    reference: 'Shiau YF, et al. Stool electrolyte and osmolality measurements in the evaluation of diarrheal disorders. Ann Intern Med. 1985;102(6):773-777.'
  };
}

// 606: Fecal Calprotectin Interpretation in IBD
export interface FecalCalprotectinInput {
  calprotectinUgG: number; // ug/g
}

export function calculateFecalCalprotectin(input: FecalCalprotectinInput) {
  const { calprotectinUgG } = input;

  let interpretation = '';
  let recommendation = '';
  let ibdLikelihood = '';

  if (calprotectinUgG < 50) {
    interpretation = 'Normal (< 50 µg/g). Ausencia de inflamación mucosa neutrofílica significativa.';
    ibdLikelihood = 'Baja probabilidad de Enfermedad Inflamatoria Intestinal (EII). Altamente sugestivo de trastorno funcional (SII).';
    recommendation = 'Evitar colonoscopia invasiva innecesaria salvo signos de alarma (pérdida de peso, anemia, rectorragia, masa palpable).';
  } else if (calprotectinUgG <= 200) {
    interpretation = 'Zona Gris / Elevación Leve (50 - 200 µg/g).';
    ibdLikelihood = 'Inflamación de bajo grado. Puede deberse a AINEs, gastroenteritis infecciosa reciente, pólipos o EII en remisión/fase precoz.';
    recommendation = 'Repetir dosaje en 4-6 semanas retirando fármacos gastrolesivos antes de programar endoscopia.';
  } else {
    interpretation = 'Elevada (> 200 µg/g). Inflamación intestinal activa significativa.';
    ibdLikelihood = 'Alta probabilidad de EII activa (Colitis Ulcerosa o Enfermedad de Crohn) o colitis infecciosa/isquémica.';
    recommendation = 'Indicación prioritaria de ileocolonoscopia con toma de biopsias escalonadas y evaluación diagnóstica o ajuste de tratamiento biológico.';
  }

  return {
    calprotectinUgG,
    interpretation,
    ibdLikelihood,
    recommendation,
    reference: 'van Rheenen PF, et al. Faecal calprotectin for screening of patients with suspected inflammatory bowel disease: diagnostic meta-analysis. BMJ. 2010;341:c3369.'
  };
}

// 607: Eckardt Score for Achalasia (Eckardt et al., Gut 1992)
export interface EckardtInput {
  dysphagia: 0 | 1 | 2 | 3; // 0 none, 1 occasional, 2 daily, 3 each meal
  regurgitation: 0 | 1 | 2 | 3;
  retrosternalPain: 0 | 1 | 2 | 3;
  weightLossKg: 0 | 1 | 2 | 3; // 0 none, 1 <5kg, 2 5-10kg, 3 >10kg
}

export function calculateEckardt(input: EckardtInput) {
  const totalScore = input.dysphagia + input.regurgitation + input.retrosternalPain + input.weightLossKg;
  const isClinicalRemission = totalScore <= 3;

  return {
    totalScore,
    maxScore: 12,
    isClinicalRemission,
    clinicalStatus: isClinicalRemission
      ? 'Remisión Clínica / Éxito Terapéutico (Score de Eckardt <= 3).'
      : 'Acalasia Sintomática Activa / Fracaso del Tratamiento (Score de Eckardt > 3).',
    recommendation: isClinicalRemission
      ? 'Respuesta favorable al tratamiento (POEM, miotomía laparoscópica de Heller o dilatación neumática).'
      : 'Requiere reevaluación con manometría de alta resolución y valorar retratamiento.',
    reference: 'Eckardt VF, et al. Predictors of outcome in patients with achalasia treated by pneumatic dilation. Gastroenterology. 1992;103(6):1732-1738.'
  };
}

// 608: Chicago Classification v4.0 for Esophageal Motility (Yadlapati et al., Neurogastroenterol Motil 2021)
export interface ChicagoClassificationInput {
  integratedRelaxationPressureIrpMmHg: number; // Median IRP (cutoff typically > 15 mmHg for Sierra/ManoScan)
  peristalsisPattern: '100_failed' | 'premature_spasm' | 'hypercontractile' | 'normal' | 'weak';
}

export function calculateChicagoClassification(input: ChicagoClassificationInput) {
  const { integratedRelaxationPressureIrpMmHg, peristalsisPattern } = input;
  const isEgjoElevated = integratedRelaxationPressureIrpMmHg > 15;

  let diagnosis = '';
  let subtype = '';

  if (isEgjoElevated) {
    if (peristalsisPattern === '100_failed') {
      diagnosis = 'Acalasia Tipo I (Acalasia Clásica: 100% degluciones fallidas, sin presurización)';
      subtype = 'Acalasia Tipo I';
    } else if (peristalsisPattern === 'premature_spasm') {
      diagnosis = 'Acalasia Tipo III (Acalasia Espástica: contractilidad prematura / espasmos en >= 20%)';
      subtype = 'Acalasia Tipo III';
    } else {
      diagnosis = 'Acalasia Tipo II (Panpresurización esofágica en >= 20% de degluciones) u Obstrucción del Tracto de Salida de la Unión Esofagogástrica (EGJOO)';
      subtype = 'Acalasia Tipo II o EGJOO';
    }
  } else {
    if (peristalsisPattern === 'premature_spasm') {
      diagnosis = 'Espasmo Esofágico Distal (DES)';
      subtype = 'Espasmo Distal';
    } else if (peristalsisPattern === 'hypercontractile') {
      diagnosis = 'Esófago Hipercontráctil (Esófago en martillo neumático / Jackhammer)';
      subtype = 'Jackhammer';
    } else if (peristalsisPattern === 'weak') {
      diagnosis = 'Motilidad Esofágica Inefectiva (IEM)';
      subtype = 'IEM';
    } else if (peristalsisPattern === '100_failed') {
      diagnosis = 'Aperistalsis Esofágica con IRP Normal (asociada a Esclerodermia / conectivopatía)';
      subtype = 'Aperistalsis secundaria';
    } else {
      diagnosis = 'Manometría Esofágica Normal';
      subtype = 'Normal';
    }
  }

  return {
    integratedRelaxationPressureIrpMmHg,
    isEgjoElevated,
    diagnosis,
    subtype,
    reference: 'Yadlapati R, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil. 2021;33(1):e14058.'
  };
}

// 609: Los Angeles Classification for GERD Esophagitis (Armstrong et al., Gastroenterology 1996)
export interface LosAngelesGerdInput {
  grade: 'A' | 'B' | 'C' | 'D';
}

export function calculateLosAngelesGerd(input: LosAngelesGerdInput) {
  const { grade } = input;
  const descriptions: Record<string, { mucosalBreakDescription: string; severity: string; complicationRisk: string }> = {
    'A': { mucosalBreakDescription: 'Una o más lesiones mucosas <= 5 mm de longitud que no se extienden entre los topes de dos pliegues mucosos.', severity: 'Esofagitis Leve', complicationRisk: 'Bajo' },
    'B': { mucosalBreakDescription: 'Al menos una lesión mucosa > 5 mm de longitud que no se extiende entre dos pliegues mucosos.', severity: 'Esofagitis Leve a Moderada', complicationRisk: 'Bajo a Moderado' },
    'C': { mucosalBreakDescription: 'Una o más lesiones mucosas continuas entre dos o más pliegues mucosos, pero que afectan menos del 75% de la circunferencia esofágica.', severity: 'Esofagitis Grave', complicationRisk: 'Elevado (estenosis péptica, esófago de Barrett)' },
    'D': { mucosalBreakDescription: 'Lesiones mucosas que afectan al menos el 75% de la circunferencia esofágica.', severity: 'Esofagitis Muy Grave / Extensa', complicationRisk: 'Muy Alto (estenosis, úlcera profunda, sangrado)' }
  };

  const item = descriptions[grade];

  return {
    grade,
    mucosalBreakDescription: item.mucosalBreakDescription,
    severity: item.severity,
    complicationRisk: item.complicationRisk,
    therapeuticPlan: (grade === 'C' || grade === 'D')
      ? 'Tratamiento intensivo con IBP a dosis doble por al menos 8 semanas. Repetir endoscopia de control obligatoria tras tratamiento para confirmar curación y descartar esófago de Barrett subyacente.'
      : 'IBP a dosis estándar por 4-8 semanas y medidas higiénico-dietéticas.',
    reference: 'Armstrong D, et al. The endoscopic assessment of esophagitis: a progress report on observer agreement. Gastroenterology. 1996;111(1):85-92.'
  };
}

// 610: Prague C & M Criteria for Barrett's Esophagus (Sharma et al., Gastroenterology 2006)
export interface PragueBarrettInput {
  circumferentialExtentCm: number; // C extent in cm
  maximumExtentCm: number; // M extent in cm
}

export function calculatePragueBarrett(input: PragueBarrettInput) {
  const { circumferentialExtentCm, maximumExtentCm } = input;
  const isShortSegment = maximumExtentCm < 3;

  return {
    pragueNotation: `C${circumferentialExtentCm}M${maximumExtentCm}`,
    circumferentialExtentCm,
    maximumExtentCm,
    segmentType: isShortSegment ? 'Esófago de Barrett de Segmento Corto (< 3 cm)' : 'Esófago de Barrett de Segmento Largo (>= 3 cm)',
    biopsyProtocol: 'Protocolo de Seattle: Biopsias en 4 cuadrantes cada 1-2 cm a lo largo de todo el segmento columnar, más biopsias dirigidas de cualquier irregularidad mucosa.',
    surveillanceInterval: isShortSegment
      ? 'Sin displasia: Vigilancia endoscópica cada 3 a 5 años.'
      : 'Sin displasia: Vigilancia endoscópica cada 2 a 3 años (mayor riesgo de progresión a adenocarcinoma esofágico con segmentos M extensos).',
    reference: 'Sharma P, et al. The development and validation of an endoscopic grading system for Barrett\'s esophagus: the Prague C & M criteria. Gastroenterology. 2006;131(5):1392-1399.'
  };
}

// 611: DeMeester Score for 24-hour Esophageal pH Monitoring (Johnson & DeMeester, Ann Surg 1974)
export interface DeMeesterInput {
  totalTimePhLess4Percent: number; // Mean normal: 1.5%
  uprightTimePhLess4Percent: number; // Mean normal: 2.3%
  supineTimePhLess4Percent: number; // Mean normal: 0.6%
  totalRefluxEpisodes: number; // Mean normal: 19
  episodesLongerThan5Min: number; // Mean normal: 0.8
  longestEpisodeMinutes: number; // Mean normal: 3.5 min
}

export function calculateDeMeester(input: DeMeesterInput) {
  // Classic standard deviations and means by Johnson & DeMeester:
  // Component score = (Patient - Mean) / SD + 1 (or 0 if below mean)
  // Simplified validated standard sum:
  const s1 = (input.totalTimePhLess4Percent - 1.48) / 1.37;
  const s2 = (input.uprightTimePhLess4Percent - 2.34) / 2.34;
  const s3 = (input.supineTimePhLess4Percent - 0.63) / 1.0;
  const s4 = (input.totalRefluxEpisodes - 19.0) / 12.7;
  const s5 = (input.episodesLongerThan5Min - 0.8) / 1.2;
  const s6 = (input.longestEpisodeMinutes - 3.45) / 3.45;

  const totalScore = Math.max(0, s1 + s2 + s3 + s4 + s5 + s6 + 6);
  const rounded = Math.round(totalScore * 10) / 10;
  const isAbnormal = rounded > 14.72;

  return {
    score: rounded,
    isPathologicalReflux: isAbnormal,
    threshold: 14.72,
    interpretation: isAbnormal
      ? `Score de DeMeester Patológico (${rounded} > 14.72). Exposición ácida esofágica anormal demostrada objetivamente. Gold standard positivo para ERGE patológico.`
      : `Score de DeMeester Fisiológico (${rounded} <= 14.72). Exposición ácida esofágica normal. Si persisten síntomas, considerar esófago hipersensible o pirosis funcional.`,
    reference: 'Johnson LF, DeMeester TR. Twenty-four-hour pH monitoring of the esophagus. Development of a quantitative scoring system. Ann Surg. 1974;179(3):682-688.'
  };
}

// 612: Timed Barium Esophagogram (TBE) for Achalasia (de Oliveira et al., AJR 1997)
export interface TimedBariumInput {
  bariumColumnHeight1MinCm: number;
  bariumColumnHeight5MinCm: number;
}

export function calculateTimedBarium(input: TimedBariumInput) {
  const { bariumColumnHeight1MinCm, bariumColumnHeight5MinCm } = input;
  const isSignificantRetention = bariumColumnHeight5MinCm > 5.0;

  return {
    bariumColumnHeight1MinCm,
    bariumColumnHeight5MinCm,
    isSignificantRetention,
    interpretation: isSignificantRetention
      ? `Retención Patológica de Bario a los 5 minutos (${bariumColumnHeight5MinCm} cm > 5 cm). Vaciamiento esofágico severamente retardado característico de acalasia o persistencia de obstrucción post-miotomía.`
      : `Vaciado Esofágico Aceptable (< 5 cm a los 5 min). Respuesta favorable al vaciamiento gravitacional.`,
    reference: 'de Oliveira JM, et al. Timed barium esophagogram: a simple technique for monitoring flow in achalasia. AJR Am J Roentgenol. 1997;169(2):473-479.'
  };
}

// 613: Pediatric Appendicitis Score (PAS) (Samuel, J Pediatr Surg 2002)
export interface PasInput {
  coughPercussionOrHoppingTenderness: boolean; // 2
  anorexia: boolean; // 1
  feverOver38C: boolean; // 1
  nauseaOrVomiting: boolean; // 1
  tendernessRightIliacFossa: boolean; // 2
  leukocytosisOver10k: boolean; // 1
  neutrophiliaOver75Percent: boolean; // 1
  migrationOfPain: boolean; // 1
}

export function calculatePas(input: PasInput) {
  let score = 0;
  if (input.coughPercussionOrHoppingTenderness) score += 2;
  if (input.anorexia) score += 1;
  if (input.feverOver38C) score += 1;
  if (input.nauseaOrVomiting) score += 1;
  if (input.tendernessRightIliacFossa) score += 2;
  if (input.leukocytosisOver10k) score += 1;
  if (input.neutrophiliaOver75Percent) score += 1;
  if (input.migrationOfPain) score += 1;

  let risk = '';
  let recommendation = '';
  if (score <= 3) {
    risk = 'Bajo Riesgo de Apendicitis (PAS <= 3)';
    recommendation = 'Apendicitis improbable. Observación ambulatoria segura con signos de alarma.';
  } else if (score <= 6) {
    risk = 'Riesgo Intermedio (PAS 4-6)';
    recommendation = 'Observación en urgencias y realización de Ecografía Abdominal pediátrica prioritaria.';
  } else {
    risk = 'Alto Riesgo (PAS >= 7)';
    recommendation = 'Alta probabilidad de apendicitis aguda. Consulta quirúrgica pediátrica inmediata para intervención.';
  }

  return {
    score,
    maxScore: 10,
    risk,
    recommendation,
    reference: 'Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877-881.'
  };
}

// 614: RIPASA Score for Acute Appendicitis (Chong et al., Singapore Med J 2010)
export interface RipasaInput {
  maleGender: boolean; // 1.0 (female 0.5)
  ageYears: number; // <40 (1.0), >=40 (0.5)
  rifPain: boolean; // 0.5
  painMigrationToRif: boolean; // 0.5
  anorexia: boolean; // 1.0
  nauseaAndVomiting: boolean; // 1.0
  rifTenderness: boolean; // 1.0
  rifGuarding: boolean; // 2.0
  reboundTenderness: boolean; // 1.0
  rovsingSign: boolean; // 2.0
  feverOver37C: boolean; // 1.0
  raisedWbcCount: boolean; // 1.0
  negativeUrinalysis: boolean; // 1.0
  foreignNricOrAsianOrigin: boolean; // 1.0
}

export function calculateRipasa(input: RipasaInput) {
  let score = 0;
  score += input.maleGender ? 1.0 : 0.5;
  score += input.ageYears < 40 ? 1.0 : 0.5;

  if (input.rifPain) score += 0.5;
  if (input.painMigrationToRif) score += 0.5;
  if (input.anorexia) score += 1.0;
  if (input.nauseaAndVomiting) score += 1.0;
  if (input.rifTenderness) score += 1.0;
  if (input.rifGuarding) score += 2.0;
  if (input.reboundTenderness) score += 1.0;
  if (input.rovsingSign) score += 2.0;
  if (input.feverOver37C) score += 1.0;
  if (input.raisedWbcCount) score += 1.0;
  if (input.negativeUrinalysis) score += 1.0;
  if (input.foreignNricOrAsianOrigin) score += 1.0;

  let probability = '';
  let management = '';

  if (score < 5.0) {
    probability = 'Improbable (< 5.0)';
    management = 'Observación o alta ambulatoria.';
  } else if (score <= 7.0) {
    probability = 'Baja a Moderada (5.0 - 7.0)';
    management = 'Observación en sala de urgencias y ecografía abdominal.';
  } else if (score <= 11.5) {
    probability = 'Alta Probabilidad (7.5 - 11.5)';
    management = 'Valoración quirúrgica urgente / ecografía o TAC.';
  } else {
    probability = 'Certeza Diagnóstica (> 11.5)';
    management = 'Apendicectomía quirúrgica sin demora de estudios adicionales.';
  }

  return {
    score,
    probability,
    management,
    reference: 'Chong CF, et al. Evaluation of the RIPASA score: a new and updated scoring system for the diagnosis of acute appendicitis. Singapore Med J. 2010;51(3):220-225.'
  };
}

// 615: KESS Score for Functional Constipation (Knowles et al., Dis Colon Rectum 2000)
export interface KessInput {
  durationYears: number; // 0-3
  laxativeUse: number; // 0-3
  bowelFrequencyScore: number; // 0-3
  difficultEvacuationScore: number; // 0-3
  painfulEvacuationScore: number; // 0-3
  incompleteEvacuationScore: number; // 0-3
  abdominalPainScore: number; // 0-3
  bloatingScore: number; // 0-3
  enemasOrDigitalHelpScore: number; // 0-3
  stoolConsistencyScore: number; // 0-3
  unsuccessfulAttemptsScore: number; // 0-3
}

export function calculateKess(input: KessInput) {
  const totalScore =
    input.durationYears +
    input.laxativeUse +
    input.bowelFrequencyScore +
    input.difficultEvacuationScore +
    input.painfulEvacuationScore +
    input.incompleteEvacuationScore +
    input.abdominalPainScore +
    input.bloatingScore +
    input.enemasOrDigitalHelpScore +
    input.stoolConsistencyScore +
    input.unsuccessfulAttemptsScore;

  const isSevereConstipation = totalScore >= 11;

  return {
    totalScore,
    maxScore: 33,
    isSevereConstipation,
    interpretation: isSevereConstipation
      ? `Constipación Severa Patológica (KESS ${totalScore} >= 11). Justifica estudios de tránsito colónico y manometría anorrectal.`
      : `Constipación Leve o No Patológica (KESS ${totalScore} < 11). Medidas dietéticas y estilo de vida.`,
    reference: 'Knowles CH, et al. Linear discriminant analysis of symptoms in patients with chronic constipation: validation of a new scoring system (KESS). Dis Colon Rectum. 2000;43(10):1419-1426.'
  };
}

// 616: Caloric & Protein Requirements in High-Output Enterocutaneous Fistula
export interface EcfNutritionalInput {
  weightKg: number;
  fistulaOutputMl24h: number; // High output if > 500 mL/day
  isSepsisOrCriticalState: boolean;
}

export function calculateEcfNutrition(input: EcfNutritionalInput) {
  const { weightKg, fistulaOutputMl24h, isSepsisOrCriticalState } = input;
  const isHighOutput = fistulaOutputMl24h > 500;

  // Caloric target: 25-35 kcal/kg/day (up to 35-40 if high output / catabolic)
  const kcalPerKg = isSepsisOrCriticalState || isHighOutput ? 35 : 30;
  const totalCaloriesKcal = weightKg * kcalPerKg;

  // Protein target: 1.5 - 2.5 g/kg/day (elevated nitrogen losses in effluent)
  const proteinGPerKg = isHighOutput ? 2.0 : 1.5;
  const totalProteinGrams = weightKg * proteinGPerKg;

  // Additional electrolyte losses in effluent: ~100-140 mEq Na/L, ~5-15 mEq K/L
  const estimatedNaLossMeq = Math.round((fistulaOutputMl24h / 1000) * 120);
  const estimatedKLossMeq = Math.round((fistulaOutputMl24h / 1000) * 10);

  return {
    isHighOutput,
    recommendedDailyKcal: totalCaloriesKcal,
    recommendedDailyProteinG: totalProteinGrams,
    effluentReplacementElectrolytes: {
      sodioReemplazoMeq: estimatedNaLossMeq,
      potasioReemplazoMeq: estimatedKLossMeq
    },
    managementSummary: isHighOutput
      ? 'Fístula de Alto Débito (> 500 mL/24h). Reposición hidroelectrolítica mL por mL con cristaloides balanceados, nutrición parenteral total (NPT) si no es posible enteral distal, e inhibidores de secreción (Loperamida, IBP, Octreótido).'
      : 'Fístula de Bajo Débito (<= 500 mL/24h). Soporte nutricional preferentemente enteral si el remanente intestinal es > 100-150 cm.',
    reference: 'Schecter WP. Management of enterocutaneous fistulas. Surg Clin North Am. 2011;91(3):481-491.'
  };
}

// 617: MELD 3.0 Score (Kim et al., Gastroenterology 2021)
export interface Meld3Input {
  female: boolean;
  bilirubinMgDl: number;
  inr: number;
  creatinineMgDl: number;
  sodiumMeqL: number;
  albuminG_dL: number;
}

export function calculateMeld3(input: Meld3Input) {
  // Constrain inputs to MELD 3.0 boundaries:
  const bili = Math.max(1.0, input.bilirubinMgDl);
  const inr = Math.max(1.0, input.inr);
  const cr = Math.min(3.0, Math.max(1.0, input.creatinineMgDl));
  const na = Math.min(137, Math.max(125, input.sodiumMeqL));
  const alb = Math.min(3.5, Math.max(1.0, input.albuminG_dL));

  // MELD 3.0 formula:
  // 1.33*(female ? 1 : 0) + 4.56*ln(bili) + 0.82*(137 - na) - 0.24*(137 - na)*ln(bili) + 9.09*ln(inr) + 11.14*ln(cr) + 1.85*(3.5 - alb) - 1.83*(3.5 - alb)*ln(cr) + 9.44
  const meldRaw =
    1.33 * (input.female ? 1 : 0) +
    4.56 * Math.log(bili) +
    0.82 * (137 - na) -
    0.24 * (137 - na) * Math.log(bili) +
    9.09 * Math.log(inr) +
    11.14 * Math.log(cr) +
    1.85 * (3.5 - alb) -
    1.83 * (3.5 - alb) * Math.log(cr) +
    9.44;

  const meldScore = Math.min(40, Math.max(6, Math.round(meldRaw)));

  // Estimated 90-day waiting list mortality
  let mortality90Days = '';
  if (meldScore <= 9) mortality90Days = '~1% - 2%';
  else if (meldScore <= 19) mortality90Days = '~6% - 10%';
  else if (meldScore <= 29) mortality90Days = '~20% - 35%';
  else if (meldScore <= 39) mortality90Days = '~50% - 75%';
  else mortality90Days = '> 80% - 90%';

  return {
    meldScore,
    mortality90Days,
    femaleAdjustmentIncluded: input.female,
    albuminInteractionIncluded: true,
    reference: 'Kim WR, et al. MELD 3.0: The Model for End-Stage Liver Disease Updated for the Modern Era. Gastroenterology. 2021;161(6):1887-1895.'
  };
}

// 618: PELD Score (Pediatric End-Stage Liver Disease for < 12 years)
export interface PeldInput {
  bilirubinMgDl: number;
  inr: number;
  albuminG_dL: number;
  ageLessThan1Year: boolean;
  growthFailure: boolean; // Weight/height < 2 SD below normal
}

export function calculatePeld(input: PeldInput) {
  const bili = Math.max(1.0, input.bilirubinMgDl);
  const inr = Math.max(1.0, input.inr);
  const alb = Math.max(1.0, input.albuminG_dL);

  // PELD = 0.480 * ln(bili) + 1.857 * ln(INR) - 0.687 * ln(albumin) + (0.436 if <1yo) + (0.667 if growth failure) * 10
  const peldRaw =
    (0.480 * Math.log(bili) +
     1.857 * Math.log(inr) -
     0.687 * Math.log(alb) +
     (input.ageLessThan1Year ? 0.436 : 0) +
     (input.growthFailure ? 0.667 : 0)) * 10;

  const peldScore = Math.round(peldRaw);

  return {
    peldScore,
    reference: 'McDiarmid SV, et al. The development of a pediatric end-stage liver disease score to calculate risk of death while waiting for liver transplantation. J Pediatr. 2002;141(3):341-348.'
  };
}

// 619: ALBI Grade (Albumin-Bilirubin Grade) (Johnson et al., J Clin Oncol 2015)
export interface AlbiInput {
  bilirubinUmolL: number; // or mg/dL * 17.1
  albuminG_L: number; // or g/dL * 10
}

export function calculateAlbi(input: AlbiInput) {
  const { bilirubinUmolL, albuminG_L } = input;
  // ALBI = (log10(bilirubin) * 0.66) + (albumin * -0.085)
  const score = (Math.log10(bilirubinUmolL) * 0.66) + (albuminG_L * -0.085);
  const rounded = Math.round(score * 100) / 100;

  let grade = 1;
  let medianSurvival = '';
  if (rounded <= -2.60) {
    grade = 1;
    medianSurvival = '~18.5 - 26 meses (Mejor función hepática en hepatocarcinoma)';
  } else if (rounded <= -1.39) {
    grade = 2;
    medianSurvival = '~9.6 - 16 meses';
  } else {
    grade = 3;
    medianSurvival = '~4.5 - 5.6 meses (Función hepática severamente comprometida)';
  }

  return {
    score: rounded,
    grade,
    medianSurvival,
    advantageOverChildPugh: 'Evaluación completamente objetiva basada únicamente en dos variables analíticas sin la subjetividad de la ascitis ni encefalopatía.',
    reference: 'Johnson PJ, et al. Assessment of liver function in patients with hepatocellular carcinoma: a new evidence-based approach-the ALBI grade. J Clin Oncol. 2015;33(6):550-558.'
  };
}

// 620: PALBI Grade (Platelet-Albumin-Bilirubin Grade) (Roayaie et al., Clin Cancer Res 2017)
export interface PalbiInput {
  bilirubinUmolL: number;
  albuminG_L: number;
  platelets10_9_L: number; // Platelet count in 10^9/L (e.g., 150)
}

export function calculatePalbi(input: PalbiInput) {
  const { bilirubinUmolL, albuminG_L, platelets10_9_L } = input;
  // PALBI = 2.02 * log10(bili) - 0.37 * (log10(bili))^2 - 0.04 * alb - 3.48 * log10(plt) + 1.01 * (log10(plt))^2
  const logBili = Math.log10(bilirubinUmolL);
  const logPlt = Math.log10(platelets10_9_L);

  const palbiScore =
    2.02 * logBili -
    0.37 * Math.pow(logBili, 2) -
    0.04 * albuminG_L -
    3.48 * logPlt +
    1.01 * Math.pow(logPlt, 2);

  const rounded = Math.round(palbiScore * 100) / 100;

  let grade = 1;
  if (rounded <= -2.53) grade = 1;
  else if (rounded <= -2.09) grade = 2;
  else grade = 3;

  return {
    score: rounded,
    grade,
    portalHypertensionAssessment: 'Incorpora el recuento plaquetario como subrogado robusto de hipertensión portal y esplenomegalia en cirrosis.',
    reference: 'Roayaie S, et al. The PALBI score: a new tool for predicting survival in patients with hepatocellular carcinoma. Clin Cancer Res. 2017.'
  };
}

// 621: APRI (AST to Platelet Ratio Index) (Wai et al., Hepatology 2003)
export interface ApriInput {
  astU_L: number;
  astUpperLimitNormal: number; // ULN (typically 35-40 U/L)
  platelets10_9_L: number; // e.g., 150 (thousands/uL)
}

export function calculateApri(input: ApriInput) {
  const { astU_L, astUpperLimitNormal, platelets10_9_L } = input;
  // APRI = ((AST / ULN) / Platelets) * 100
  const apri = ((astU_L / astUpperLimitNormal) / platelets10_9_L) * 100;
  const rounded = Math.round(apri * 100) / 100;

  let fibrosisCategory = '';
  if (rounded < 0.5) {
    fibrosisCategory = 'Baja probabilidad de fibrosis significativa (< F2) (VPN ~80%).';
  } else if (rounded <= 1.5) {
    fibrosisCategory = 'Zona intermedia / Indeterminada (0.5 - 1.5). Realizar elastografía hepática.';
  } else {
    fibrosisCategory = 'Alta probabilidad de fibrosis significativa / cirrosis probable (>= F2-F4) (VPP > 85%).';
  }

  return {
    apriScore: rounded,
    fibrosisCategory,
    cirrhosisCutoffNote: rounded >= 2.0 ? 'APRI >= 2.0 es altamente predictivo de Cirrosis Hepática (F4).' : 'APRI < 2.0.',
    reference: 'Wai CT, et al. A simple noninvasive index can predict both significant fibrosis and cirrhosis in patients with chronic hepatitis C. Hepatology. 2003;38(2):518-526.'
  };
}

// 622: NAFLD Fibrosis Score (NFS) (Angulo et al., Hepatology 2007)
export interface NafldFibrosisInput {
  ageYears: number;
  bmi: number;
  impairedFastingGlucoseOrDiabetes: boolean;
  astU_L: number;
  altU_L: number;
  platelets10_9_L: number;
  albuminG_dL: number;
}

export function calculateNafldFibrosis(input: NafldFibrosisInput) {
  const { ageYears, bmi, impairedFastingGlucoseOrDiabetes, astU_L, altU_L, platelets10_9_L, albuminG_dL } = input;
  const astAltRatio = astU_L / altU_L;
  const ifg = impairedFastingGlucoseOrDiabetes ? 1 : 0;

  // NFS = -1.675 + 0.037*Age + 0.094*BMI + 0.115*IFG + 0.99*AST/ALT - 0.013*Platelet - 0.66*Albumin
  const nfs =
    -1.675 +
    0.037 * ageYears +
    0.094 * bmi +
    0.115 * ifg +
    0.99 * astAltRatio -
    0.013 * platelets10_9_L -
    0.66 * albuminG_dL;

  const rounded = Math.round(nfs * 1000) / 1000;

  let fibrosisRisk = '';
  if (rounded < -1.455) {
    fibrosisRisk = 'Bajo Riesgo de Fibrosis Avanzada (F0-F2) (VPN 93%). Descartar fibrosis avanzada de forma segura.';
  } else if (rounded <= 0.675) {
    fibrosisRisk = 'Riesgo Indeterminado (-1.455 a 0.675). Requiere prueba de segunda línea (FibroScan / elastografía).';
  } else {
    fibrosisRisk = 'Alto Riesgo de Fibrosis Avanzada (F3-F4) (VPP 90%). Derivar a hepatología.';
  }

  return {
    nfsScore: rounded,
    fibrosisRisk,
    astAltRatio: Math.round(astAltRatio * 100) / 100,
    reference: 'Angulo P, et al. The NAFLD fibrosis score: a noninvasive system that identifies liver fibrosis in patients with NAFLD. Hepatology. 2007;45(4):846-854.'
  };
}
