/**
 * Batch 8 Calculation Engines: Airway, Neurology, Stroke & Cognitive Assessment (Tools 548 - 572)
 * Evidence-based clinical calculators and scales:
 * - RSI Sequence & Difficult Airway Algorithm
 * - LEMON Difficult Airway Criteria
 * - 3-3-2 Airway Rule
 * - Fluid Responsiveness & Passive Leg Raising (PLR)
 * - NIHSS (National Institutes of Health Stroke Scale)
 * - Modified Rankin Scale (mRS)
 * - Barthel Index for Activities of Daily Living
 * - ASPECTS (Alberta Stroke Program Early CT Score)
 * - Hunt & Hess Scale for Subarachnoid Hemorrhage
 * - Fisher CT Scale for SAH
 * - Modified Fisher Scale (Claassen)
 * - WFNS Scale for SAH
 * - ICH Score for Intracerebral Hemorrhage Mortality
 * - ABC/2 Intracerebral Hematoma Volume
 * - FUNC Score for Functional Independence in ICH
 * - CHANT Score for ICH Prognosis
 * - EDSS (Expanded Disability Status Scale for MS)
 * - MoCA Test (Montreal Cognitive Assessment)
 * - MMSE (Folstein Mini-Mental State Examination adjusted)
 * - CDR (Clinical Dementia Rating)
 * - Reisberg GDS (Global Deterioration Scale)
 * - Hoehn & Yahr Scale for Parkinson's Disease
 * - Ottawa Subarachnoid Hemorrhage Rule for Acute Headache
 * - MGFA Clinical Classification for Myasthenia Gravis
 * - Hughes Disability Scale for Guillain-Barré Syndrome
 */

// 548: Rapid Sequence Intubation (RSI) & Difficult Airway Algorithm
export interface RsiInput {
  patientWeightKg: number;
  inductionAgent: 'etomidate' | 'ketamine' | 'propofol' | 'midazolam';
  paralyticAgent: 'succinylcholine' | 'rocuronium';
  hemodynamicallyUnstable: boolean;
  hyperkalemiaOrBurnOrCrushRisk: boolean;
  statusAsthmaticus: boolean;
}

export function calculateRsi(input: RsiInput) {
  const { patientWeightKg, inductionAgent, paralyticAgent, hemodynamicallyUnstable, hyperkalemiaOrBurnOrCrushRisk, statusAsthmaticus } = input;

  let inductionDoseMg = 0;
  let inductionNote = '';
  switch (inductionAgent) {
    case 'etomidate':
      inductionDoseMg = Math.round(patientWeightKg * 0.3 * 10) / 10;
      inductionNote = 'Etomidato: 0.3 mg/kg IV. Estabilidad hemodinámica óptima (precaución en sepsis grave por supresión suprarrenal transitoria).';
      break;
    case 'ketamine':
      inductionDoseMg = Math.round(patientWeightKg * 1.5 * 10) / 10;
      inductionNote = 'Ketamina: 1.5 - 2.0 mg/kg IV. Excelente para broncoespasmo (broncodilatador) e inestabilidad hemodinámica.';
      break;
    case 'propofol':
      inductionDoseMg = Math.round(patientWeightKg * (hemodynamicallyUnstable ? 1.0 : 1.5) * 10) / 10;
      inductionNote = 'Propofol: 1.5 - 2.5 mg/kg IV (reducir a 1.0 mg/kg si inestable). Vasodilatador y cardiodepresor.';
      break;
    case 'midazolam':
      inductionDoseMg = Math.round(patientWeightKg * 0.2 * 10) / 10;
      inductionNote = 'Midazolam: 0.2 - 0.3 mg/kg IV. Latencia más prolongada (2-3 min).';
      break;
  }

  let paralyticDoseMg = 0;
  let paralyticWarning = '';
  if (paralyticAgent === 'succinylcholine') {
    paralyticDoseMg = Math.round(patientWeightKg * 1.5 * 10) / 10;
    if (hyperkalemiaOrBurnOrCrushRisk) {
      paralyticWarning = '¡ALERTA CONTRAINDICACIÓN! Succinilcolina contraindicada por riesgo de hiperpotasemia potencialmente mortal (quemaduras > 24h, denervación, rabdomiólisis o hiperpotasemia previa). Usar Rocuronio 1.2 mg/kg.';
    }
  } else {
    paralyticDoseMg = Math.round(patientWeightKg * 1.2 * 10) / 10; // 1.2 mg/kg for rapid RSI
  }

  const warnings: string[] = [];
  if (paralyticWarning) warnings.push(paralyticWarning);
  if (statusAsthmaticus && inductionAgent !== 'ketamine') {
    warnings.push('En asma grave/broncoespasmo, la Ketamina es el agente de inducción de primera elección.');
  }

  return {
    inductionAgent,
    inductionDoseMg,
    inductionNote,
    paralyticAgent,
    paralyticDoseMg,
    paralyticNote: paralyticAgent === 'succinylcholine'
      ? `Succinilcolina: ${paralyticDoseMg} mg IV (1.5 mg/kg). Inicio en 45-60 s, duración 6-10 min.`
      : `Rocuronio dosis RSI: ${paralyticDoseMg} mg IV (1.2 mg/kg para emular latencia de succinilcolina en 60 s). Antídoto específico disponible: Sugammadex 16 mg/kg para reversión de emergencia.`,
    warnings,
    preoxygenationTarget: 'Preoxigenar 3-5 minutos con FiO2 100% o 8 ventilaciones a capacidad vital (meta SpO2 > 95% o EtO2 > 90%).',
    reference: 'Walls RM, et al. Manual of Emergency Airway Management. 5th Edition. Wolters Kluwer, 2018.'
  };
}

// 549: LEMON Difficult Airway Criteria
export interface LemonInput {
  lookExternally: boolean; // Facial trauma, beard, morbid obesity, neck contracture
  evaluate332Abnormal: boolean; // Incisor distance <3, hyoid-mental <3, thyroid-to-hyoid <2
  mallampatiClassIIIorIV: boolean;
  obstructionPresent: boolean; // Stridor, hematoma, epiglottitis, peritonsillar abscess
  neckMobilityRestricted: boolean; // Cervical collar, ankylosing spondylitis
}

export function calculateLemon(input: LemonInput) {
  let score = 0;
  const factors: string[] = [];
  if (input.lookExternally) { score += 1; factors.push('L: Look externally (Rasgos externos desfavorables)'); }
  if (input.evaluate332Abnormal) { score += 1; factors.push('E: Evaluate 3-3-2 (Distancias anatómicas reducidas)'); }
  if (input.mallampatiClassIIIorIV) { score += 1; factors.push('M: Mallampati Clase III o IV'); }
  if (input.obstructionPresent) { score += 1; factors.push('O: Obstruction (Signos de obstrucción de vía aérea)'); }
  if (input.neckMobilityRestricted) { score += 1; factors.push('N: Neck mobility (Movilidad cervical restringida)'); }

  const isDifficultAirway = score >= 3;

  return {
    score,
    maxScore: 5,
    isDifficultAirway,
    factors,
    riskLevel: score >= 3
      ? 'Alto Riesgo de Intubación Difícil (LEMON >= 3)'
      : score >= 1
        ? 'Riesgo Moderado (LEMON 1-2)'
        : 'Bajo Riesgo de Laringoscopía Difícil (LEMON 0)',
    action: isDifficultAirway
      ? 'Preparar videolaringoscopio de primera línea, guía tipo bougie, dispositivos supraglóticos (mascarilla laríngea de rescate) y kit de cricotiroidotomía quirúrgica.'
      : 'Intubación estándar con técnica habitual manteniendo monitorización continua y respaldo de aspiración.',
    reference: 'Reed MJ, et al. Can an airway assessment score predict difficulty at intubation in the emergency department? Emerg Med J. 2005;22(2):99-102.'
  };
}

// 550: 3-3-2 Airway Rule
export interface Airway332Input {
  mouthOpeningFingers: number; // Normal >= 3 fingerbreadths (~4 cm)
  hyoidMentalFingers: number; // Normal >= 3 fingerbreadths
  thyroidHyoidFingers: number; // Normal >= 2 fingerbreadths
}

export function calculate332Rule(input: Airway332Input) {
  const isMouthNarrow = input.mouthOpeningFingers < 3;
  const isHyoidMentalNarrow = input.hyoidMentalFingers < 3;
  const isThyroidHyoidNarrow = input.thyroidHyoidFingers < 2;

  const failedCount = (isMouthNarrow ? 1 : 0) + (isHyoidMentalNarrow ? 1 : 0) + (isThyroidHyoidNarrow ? 1 : 0);

  return {
    isMouthNarrow,
    isHyoidMentalNarrow,
    isThyroidHyoidNarrow,
    failedCount,
    normalCriteria: failedCount === 0,
    interpretation: failedCount === 0
      ? 'Anatomía laríngea favorable (Cumple criterios 3-3-2). Visualización glótica previsiblemente adecuada.'
      : `Restricción anatómica presente (${failedCount} de 3 criterios no cumplidos). Mayor riesgo de laringoscopía difícil (Cormack-Lehane grado III/IV).`,
    details: {
      'Apertura interincisivos': input.mouthOpeningFingers < 3 ? 'REDUCIDA (< 3 dedos)' : 'Adecuada (>= 3 dedos)',
      'Distancia hioides-mentón': input.hyoidMentalFingers < 3 ? 'REDUCIDA (< 3 dedos - retrognatia)' : 'Adecuada (>= 3 dedos)',
      'Distancia tiroides-hioides': input.thyroidHyoidFingers < 2 ? 'REDUCIDA (< 2 dedos - laringe alta)' : 'Adecuada (>= 2 dedos)'
    },
    reference: 'Walls RM. The 3-3-2 rule for difficult intubation assessment. Emerg Med Clin North Am. 2008.'
  };
}

// 551: Fluid Responsiveness & PLR (Passive Leg Raising)
export interface PlrInput {
  methodUsed: 'stroke_volume' | 'cardiac_output' | 'pulse_pressure_variation' | 'end_tidal_co2';
  baselineValue: number;
  postPlrValue: number;
}

export function calculatePlr(input: PlrInput) {
  const { methodUsed, baselineValue, postPlrValue } = input;
  const percentChange = baselineValue > 0 ? ((postPlrValue - baselineValue) / baselineValue) * 100 : 0;

  // Thresholds:
  // Stroke volume / Cardiac output: >= 10-15% (commonly 10% for SV, 10-15% for CO)
  // End-tidal CO2 (PETCO2 in non-arrhythmic mechanically ventilated patients): >= 5%
  // Pulse pressure: >= 10-13%
  let threshold = 10;
  if (methodUsed === 'end_tidal_co2') threshold = 5;

  const isFluidResponder = percentChange >= threshold;

  return {
    methodUsed,
    baselineValue,
    postPlrValue,
    percentChange: Math.round(percentChange * 10) / 10,
    threshold,
    isFluidResponder,
    interpretation: isFluidResponder
      ? `PACIENTE RESPONDEDOR A VOLUMEN (+${percentChange.toFixed(1)}% >= ${threshold}%). La maniobra de PLR moviliza ~300 mL de precarga autóloga reversible, prediciendo aumento del gasto cardíaco con fluidoterapia.`
      : `NO RESPONDEDOR A VOLUMEN (+${percentChange.toFixed(1)}% < ${threshold}%). La administración adicional de volumen no aumentará significativamente el gasto cardíaco y eleva riesgo de congestión pulmonar. Iniciar/titular vasopresores o inotrópicos.`,
    reference: 'Monnet X, et al. Passive leg raising for predicting fluid responsiveness: a systematic review and meta-analysis. Intensive Care Med. 2016;42(12):1935-1947.'
  };
}

// 552: NIHSS (National Institutes of Health Stroke Scale)
export interface NihssInput {
  locLevel: number; // 0-3
  locQuestions: number; // 0-2 (month & age)
  locCommands: number; // 0-2 (open/close eyes & grip)
  bestGaze: number; // 0-2
  visualFields: number; // 0-3
  facialPalsy: number; // 0-3
  motorArmLeft: number; // 0-4 (or 9 untestable)
  motorArmRight: number; // 0-4
  motorLegLeft: number; // 0-4
  motorLegRight: number; // 0-4
  limbAtaxia: number; // 0-2
  sensory: number; // 0-2
  bestLanguage: number; // 0-3
  dysarthria: number; // 0-2
  extinctionInattention: number; // 0-2
}

export function calculateNihss(input: NihssInput) {
  const totalScore =
    input.locLevel +
    input.locQuestions +
    input.locCommands +
    input.bestGaze +
    input.visualFields +
    input.facialPalsy +
    input.motorArmLeft +
    input.motorArmRight +
    input.motorLegLeft +
    input.motorLegRight +
    input.limbAtaxia +
    input.sensory +
    input.bestLanguage +
    input.dysarthria +
    input.extinctionInattention;

  let severity = '';
  let thrombolysisNote = '';

  if (totalScore === 0) {
    severity = 'Sin déficit neurológico evidente (NIHSS 0)';
  } else if (totalScore <= 4) {
    severity = 'Ictus Leve (NIHSS 1-4)';
    thrombolysisNote = 'Evaluar trombolisis IV si el déficit es incapacitante (ej. afasia o hemianopsia severa).';
  } else if (totalScore <= 15) {
    severity = 'Ictus Moderado (NIHSS 5-15)';
    thrombolysisNote = 'Candidato estándar a reperfusión urgente (Trombolisis IV si < 4.5h y/o Trombectomía Mecánica si oclusión de gran vaso).';
  } else if (totalScore <= 20) {
    severity = 'Ictus Moderado a Grave (NIHSS 16-20)';
    thrombolysisNote = 'Alta sospecha de oclusión de gran vaso proximal (LVO). Angio-TAC y Trombectomía mecánica prioritaria.';
  } else {
    severity = 'Ictus Grave / Masivo (NIHSS 21-42)';
    thrombolysisNote = 'Ictus hemisférico severo. Alto riesgo de transformación hemorrágica y edema cerebral maligno.';
  }

  return {
    totalScore,
    maxScore: 42,
    severity,
    thrombolysisNote,
    reference: 'Brott T, et al. Measurements of acute cerebral infarction: a clinical examination scale. Stroke. 1989;20(7):864-870.'
  };
}

// 553: Modified Rankin Scale (mRS)
export interface MrsInput {
  grade: 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

export function calculateMrs(input: MrsInput) {
  const { grade } = input;
  const descriptions: Record<number, { title: string; functionalStatus: string; favorableOutcome: boolean }> = {
    0: { title: '0 - Sin síntomas', functionalStatus: 'Completamente asintomático.', favorableOutcome: true },
    1: { title: '1 - Discapacidad no significativa', functionalStatus: 'Capaz de realizar todas sus actividades habituales a pesar de síntomas mínimos.', favorableOutcome: true },
    2: { title: '2 - Discapacidad leve', functionalStatus: 'Incapaz de realizar todas las actividades previas, pero capaz de cuidar de sí mismo sin ayuda (independiente).', favorableOutcome: true },
    3: { title: '3 - Discapacidad moderada', functionalStatus: 'Requiere algo de ayuda para actividades diarias, pero es capaz de caminar sin asistencia.', favorableOutcome: false },
    4: { title: '4 - Discapacidad moderadamente grave', functionalStatus: 'Incapaz de caminar sin ayuda y no puede atender sus propias necesidades corporales sin asistencia.', favorableOutcome: false },
    5: { title: '5 - Discapacidad grave', functionalStatus: 'Confinado a cama, incontinente, requiere cuidados constantes de enfermería.', favorableOutcome: false },
    6: { title: '6 - Muerte', functionalStatus: 'Fallecido.', favorableOutcome: false }
  };

  const item = descriptions[grade];
  return {
    grade,
    title: item.title,
    functionalStatus: item.functionalStatus,
    favorableOutcome: item.favorableOutcome,
    clinicalTrialDefinition: item.favorableOutcome
      ? 'Buen resultado funcional (mRS 0-2: vida independiente).'
      : 'Resultado funcional desfavorable / dependencia funcional (mRS 3-6).',
    reference: 'van Swieten JC, et al. Interobserver agreement for the assessment of handicap in stroke patients. Stroke. 1988;19(5):604-607.'
  };
}

// 554: Barthel Index for Activities of Daily Living
export interface BarthelInput {
  feeding: 0 | 5 | 10;
  bathing: 0 | 5;
  grooming: 0 | 5;
  dressing: 0 | 5 | 10;
  bowels: 0 | 5 | 10;
  bladder: 0 | 5 | 10;
  toiletUse: 0 | 5 | 10;
  transfers: 0 | 5 | 10 | 15;
  mobility: 0 | 5 | 10 | 15;
  stairs: 0 | 5 | 10;
}

export function calculateBarthel(input: BarthelInput) {
  const totalScore =
    input.feeding +
    input.bathing +
    input.grooming +
    input.dressing +
    input.bowels +
    input.bladder +
    input.toiletUse +
    input.transfers +
    input.mobility +
    input.stairs;

  let dependencyLevel = '';
  if (totalScore === 100) {
    dependencyLevel = 'Independiente total';
  } else if (totalScore >= 91) {
    dependencyLevel = 'Dependencia escasa / leve';
  } else if (totalScore >= 61) {
    dependencyLevel = 'Dependencia moderada';
  } else if (totalScore >= 21) {
    dependencyLevel = 'Dependencia severa';
  } else {
    dependencyLevel = 'Dependencia total (0-20)';
  }

  return {
    totalScore,
    maxScore: 100,
    dependencyLevel,
    rehabilitationPotential: totalScore >= 60
      ? 'Pronóstico favorable para recuperación de marcha y autonomía comunitaria.'
      : 'Alto requerimiento de apoyo institucional o cuidadores primarios continuos.',
    reference: 'Mahoney FI, Barthel DW. Functional evaluation: the Barthel Index. Md State Med J. 1965;14:61-65.'
  };
}

// 555: ASPECTS (Alberta Stroke Program Early CT Score)
export interface AspectsInput {
  // 10 regions in MCA territory (1 point deducted for each ischemic change)
  subcorticalCaudate: boolean; // Caudate
  subcorticalLentiform: boolean; // Lentiform nucleus
  subcorticalInternalCapsule: boolean; // Internal capsule
  subcorticalInsularRibbon: boolean; // Insular cortex
  m1AnteriorMcaCortex: boolean; // M1
  m2McaCortexLateralInsula: boolean; // M2
  m3PosteriorMcaCortex: boolean; // M3
  m4AnteriorMcaSuperior: boolean; // M4
  m5LateralMcaSuperior: boolean; // M5
  m6PosteriorMcaSuperior: boolean; // M6
}

export function calculateAspects(input: AspectsInput) {
  let score = 10;
  const involvedRegions: string[] = [];

  if (input.subcorticalCaudate) { score -= 1; involvedRegions.push('Núcleo Caudado (C)'); }
  if (input.subcorticalLentiform) { score -= 1; involvedRegions.push('Núcleo Lenticular (L)'); }
  if (input.subcorticalInternalCapsule) { score -= 1; involvedRegions.push('Cápsula Interna (IC)'); }
  if (input.subcorticalInsularRibbon) { score -= 1; involvedRegions.push('Ribete Insular (I)'); }
  if (input.m1AnteriorMcaCortex) { score -= 1; involvedRegions.push('M1 (Corteza MCA anterior)'); }
  if (input.m2McaCortexLateralInsula) { score -= 1; involvedRegions.push('M2 (Corteza MCA insular lateral)'); }
  if (input.m3PosteriorMcaCortex) { score -= 1; involvedRegions.push('M3 (Corteza MCA posterior)'); }
  if (input.m4AnteriorMcaSuperior) { score -= 1; involvedRegions.push('M4 (Territorio superior anterior)'); }
  if (input.m5LateralMcaSuperior) { score -= 1; involvedRegions.push('M5 (Territorio superior lateral)'); }
  if (input.m6PosteriorMcaSuperior) { score -= 1; involvedRegions.push('M6 (Territorio superior posterior)'); }

  const thrombectomyEligible = score >= 6;

  return {
    score,
    maxScore: 10,
    involvedRegionsCount: 10 - score,
    involvedRegions,
    thrombectomyEligible,
    recommendation: thrombectomyEligible
      ? `ASPECTS ${score}/10: Isquemia temprana limitada (candidato óptimo a Trombectomía Mecánica según criterios de ensayos pivotales MR CLEAN, SWIFT PRIME, EXTEND-IA).`
      : `ASPECTS ${score}/10: Infarto isquémico extenso establecido (> 1/3 del territorio de la ACM). Mayor riesgo de hemorragia por reperfusión; valorar ensayos recientes de infarto grande (RESCUE-JAPAN LIMIT, SELECT2, ANGEL-ASPECT).`,
    reference: 'Barber PA, et al. Validity and reliability of a quantitative computed tomography score in predicting outcome of hyperacute stroke before thrombolytic therapy. Lancet. 2000;355(9216):1670-1674.'
  };
}

// 556: Hunt & Hess Scale for Subarachnoid Hemorrhage
export interface HuntHessInput {
  grade: 1 | 2 | 3 | 4 | 5;
  seriousSystemicDiseasePenalty: boolean; // Add +1 grade if hypertension, diabetes, arteriosclerosis, severe COPD
}

export function calculateHuntHess(input: HuntHessInput) {
  let effectiveGrade = input.grade;
  if (input.seriousSystemicDiseasePenalty && effectiveGrade < 5) {
    effectiveGrade = (effectiveGrade + 1) as 1 | 2 | 3 | 4 | 5;
  }

  const gradeDetails: Record<number, { clinical: string; surgicalMortality: string; overallSurvival: string }> = {
    1: { clinical: 'Asintomático o cefalea mínima y ligera rigidez de nuca.', surgicalMortality: '~1% - 2%', overallSurvival: '~70% - 90%' },
    2: { clinical: 'Cefalea moderada a severa, rigidez de nuca, sin déficit neurológico focal excepto parálisis de pares craneales.', surgicalMortality: '~5%', overallSurvival: '~60% - 75%' },
    3: { clinical: 'Somnolencia, confusión o déficit focal neurológico leve.', surgicalMortality: '~10% - 15%', overallSurvival: '~50%' },
    4: { clinical: 'Estupor, hemiparesia moderada a severa, posible rigidez de descerebración temprana y trastornos vegetativos.', surgicalMortality: '~60% - 70%', overallSurvival: '~20% - 30%' },
    5: { clinical: 'Coma profundo, rigidez de descerebración, apariencia moribunda.', surgicalMortality: '~70% - 100%', overallSurvival: '< 10%' }
  };

  const item = gradeDetails[effectiveGrade];

  return {
    rawGrade: input.grade,
    effectiveGrade,
    seriousSystemicDiseasePenalty: input.seriousSystemicDiseasePenalty,
    clinicalPresentation: item.clinical,
    surgicalMortality: item.surgicalMortality,
    overallSurvival: item.overallSurvival,
    urgency: effectiveGrade <= 3 ? 'Candidato a exclusión precoz de aneurisma (coiling/clipping) en primeras 24-72h.' : 'Cuidados intensivos neurocríticos agresivos antes de plantear exclusión aneurismática definitiva.',
    reference: 'Hunt WE, Hess RM. Surgical risk as related to time of intervention in the repair of intracranial aneurysms. J Neurosurg. 1968;28(1):14-20.'
  };
}

// 557: Fisher CT Scale for SAH
export interface FisherInput {
  grade: 1 | 2 | 3 | 4;
}

export function calculateFisher(input: FisherInput) {
  const { grade } = input;
  const descriptions: Record<number, { ctFinding: string; vasospasmRisk: string }> = {
    1: { ctFinding: 'Sin sangre detectable en TAC.', vasospasmRisk: 'Muy bajo riesgo de vasoespasmo sintomático (< 10%).' },
    2: { ctFinding: 'Capa difusa o fina de sangre subaracnoidea < 1 mm de espesor vertical sin coágulos.', vasospasmRisk: 'Bajo riesgo de vasoespasmo sintomático (~10% - 15%).' },
    3: { ctFinding: 'Coágulo subaracnoideo localizado y/o capa vertical densa >= 1 mm de espesor.', vasospasmRisk: 'ALTO RIESGO de vasoespasmo sintomático e isquemia cerebral tardía (~30% - 50%).' },
    4: { ctFinding: 'Hematoma intracerebral o hemorragia intraventricular con o sin sangre subaracnoidea difusa.', vasospasmRisk: 'Riesgo moderado de vasoespasmo sintomático (~15% - 25%).' }
  };

  const item = descriptions[grade];
  return {
    grade,
    ctFinding: item.ctFinding,
    vasospasmRisk: item.vasospasmRisk,
    preventionRecommendation: grade === 3
      ? 'Máxima vigilancia para vasoespasmo. Iniciar Nimodipino 60 mg c/4h VO/SNG, mantener euvolemia y monitorizar Doppler transcraneal diario.'
      : 'Iniciar Nimodipino 60 mg c/4h para prevención de déficit isquémico tardío.',
    reference: 'Fisher CM, et al. Relation of cerebral vasospasm to subarachnoid hemorrhage visualized by computerized tomographic scanning. Neurosurgery. 1980;6(1):1-9.'
  };
}

// 558: Modified Fisher Scale (Claassen et al.)
export interface ModifiedFisherInput {
  sahThickness: 'none_or_thin' | 'thick'; // thick: completely filling >=1 cistern or fissure
  ivhPresent: boolean; // Bilateral intraventricular hemorrhage
}

export function calculateModifiedFisher(input: ModifiedFisherInput) {
  const { sahThickness, ivhPresent } = input;

  let grade = 0;
  let vasospasmRate = '';

  if (sahThickness === 'none_or_thin' && !ivhPresent) {
    grade = 1;
    vasospasmRate = '~24% vasoespasmo angiográfico / ~12% infarto cerebral retardado';
  } else if (sahThickness === 'none_or_thin' && ivhPresent) {
    grade = 2;
    vasospasmRate = '~33% vasoespasmo angiográfico / ~15% infarto cerebral retardado';
  } else if (sahThickness === 'thick' && !ivhPresent) {
    grade = 3;
    vasospasmRate = '~33% vasoespasmo angiográfico / ~20% infarto cerebral retardado';
  } else {
    grade = 4;
    vasospasmRate = '~40% vasoespasmo angiográfico / ~35% - 40% infarto cerebral retardado (Máximo Riesgo)';
  }

  return {
    grade,
    sahThickness,
    ivhPresent,
    vasospasmRate,
    interpretation: `Escala de Fisher Modificada Grado ${grade}. Resuelve la paradoja del Grado 4 clásico de Fisher al estratificar de forma lineal el riesgo de isquemia retardada con la combinación de sangre cisternal gruesa y hemorragia intraventricular.`,
    reference: 'Claassen J, et al. Effect of cisternal and ventricular blood on risk of delayed cerebral ischemia after subarachnoid hemorrhage: the Fisher scale revisited. Stroke. 2001;32(9):2012-2020.'
  };
}

// 559: WFNS Scale for SAH (World Federation of Neurosurgical Societies)
export interface WfnsInput {
  gcs: number; // 3 - 15
  focalDeficit: boolean; // Hemiparesia o afasia
}

export function calculateWfns(input: WfnsInput) {
  const { gcs, focalDeficit } = input;

  let grade = 1;
  let prognosis = '';

  if (gcs === 15 && !focalDeficit) {
    grade = 1;
    prognosis = 'Excelente pronóstico. Supervivencia funcional esperada > 80%.';
  } else if ((gcs === 13 || gcs === 14) && !focalDeficit) {
    grade = 2;
    prognosis = 'Buen pronóstico. Supervivencia funcional esperada ~70%.';
  } else if ((gcs === 13 || gcs === 14) && focalDeficit) {
    grade = 3;
    prognosis = 'Pronóstico intermedio. Supervivencia funcional esperada ~50%.';
  } else if (gcs >= 7 && gcs <= 12) {
    grade = 4;
    prognosis = 'Pronóstico reservado a grave. Supervivencia funcional esperada ~30%.';
  } else {
    grade = 5;
    prognosis = 'Pronóstico muy grave / Coma profundo (GCS 3-6). Mortalidad esperada > 70-80%.';
  }

  return {
    grade,
    gcs,
    focalDeficit,
    prognosis,
    reference: 'Drake CG, et al. Report of World Federation of Neurological Surgeons Committee on a Universal Subarachnoid Hemorrhage Grading Scale. J Neurosurg. 1988;68(6):985-986.'
  };
}

// 560: ICH Score for Intracerebral Hemorrhage Mortality (Hemphill et al., Stroke 2001)
export interface IchScoreInput {
  gcsScore: number; // 3-15
  ichVolumeCm3: number; // >= 30 cm3 = 1
  ivhPresent: boolean; // Intraventricular hemorrhage = 1
  infratentorialOrigin: boolean; // 1
  ageYears: number; // >= 80 = 1
}

export function calculateIchScore(input: IchScoreInput) {
  let score = 0;

  // GCS: 3-4 -> 2 pts; 5-12 -> 1 pt; 13-15 -> 0 pts
  if (input.gcsScore <= 4) score += 2;
  else if (input.gcsScore <= 12) score += 1;

  // Age: >= 80 -> 1 pt
  if (input.ageYears >= 80) score += 1;

  // Infratentorial origin: 1 pt
  if (input.infratentorialOrigin) score += 1;

  // Volume: >= 30 cm3 -> 1 pt
  if (input.ichVolumeCm3 >= 30) score += 1;

  // IVH: 1 pt
  if (input.ivhPresent) score += 1;

  const mortalityMap: Record<number, string> = {
    0: '0%',
    1: '13%',
    2: '26%',
    3: '72%',
    4: '97%',
    5: '100%',
    6: '100%'
  };

  const mortality30Day = mortalityMap[score] || '100%';

  return {
    score,
    maxScore: 6,
    mortality30Day,
    riskInterpretation: score >= 4
      ? 'Mortalidad hospitalaria extremadamente elevada (>= 97%).'
      : score >= 2
        ? 'Riesgo moderado a alto de mortalidad (26% - 72%).'
        : 'Bajo riesgo de mortalidad a 30 días (< 15%).',
    reference: 'Hemphill JC 3rd, et al. The ICH score: a simple, reliable grading scale for intracerebral hemorrhage. Stroke. 2001;32(4):891-897.'
  };
}

// 561: ABC/2 Intracerebral Hematoma Volume (Kothari et al., Stroke 1996)
export interface Abc2VolumeInput {
  diameterACm: number; // Maximum diameter on the slice with largest area (cm)
  diameterBCm: number; // Diameter perpendicular to A on the same slice (cm)
  sliceThicknessMm: number; // CT slice thickness (e.g. 5 mm = 0.5 cm)
  slicesCount: number; // Slices showing hemorrhage (>75% area counts as 1, 25-75% as 0.5)
}

export function calculateAbc2Volume(input: Abc2VolumeInput) {
  const { diameterACm, diameterBCm, sliceThicknessMm, slicesCount } = input;
  // C = slicesCount * (sliceThicknessMm / 10)
  const diameterCCm = slicesCount * (sliceThicknessMm / 10);
  // Volume = (A * B * C) / 2
  const volumeCm3 = (diameterACm * diameterBCm * diameterCCm) / 2;

  const isLargeHematoma = volumeCm3 >= 30;

  return {
    diameterACm,
    diameterBCm,
    diameterCCm: Math.round(diameterCCm * 10) / 10,
    volumeCm3: Math.round(volumeCm3 * 10) / 10,
    isLargeHematoma,
    clinicalSignificance: isLargeHematoma
      ? 'Volumen >= 30 cm³: Umbral clásico de mal pronóstico (añade 1 punto en ICH Score) y criterio a considerar para evacuación quirúrgica o craniectomía descompresiva.'
      : 'Volumen < 30 cm³: Hematoma de tamaño pequeño-moderado.',
    reference: 'Kothari RU, et al. The ABCs of measuring intracerebral hemorrhage volumes. Stroke. 1996;27(8):1304-1305.'
  };
}

// 562: FUNC Score for Functional Independence in ICH (Rost et al., Stroke 2008)
export interface FuncScoreInput {
  ichVolumeCm3: number; // <30 (4), 30-60 (2), >60 (0)
  ageYears: number; // <70 (2), 70-79 (1), >=80 (0)
  ichLocation: 'lobar' | 'deep' | 'infratentorial'; // lobar (2), deep (1), infratentorial (0)
  gcsScore: number; // >=11 (2), 8-10 (1), <=7 (0)
  preIchCognitiveImpairment: boolean; // No (1), Yes (0)
}

export function calculateFuncScore(input: FuncScoreInput) {
  let score = 0;

  // Volume
  if (input.ichVolumeCm3 < 30) score += 4;
  else if (input.ichVolumeCm3 <= 60) score += 2;

  // Age
  if (input.ageYears < 70) score += 2;
  else if (input.ageYears <= 79) score += 1;

  // Location
  if (input.ichLocation === 'lobar') score += 2;
  else if (input.ichLocation === 'deep') score += 1;

  // GCS
  if (input.gcsScore >= 11) score += 2;
  else if (input.gcsScore >= 8) score += 1;

  // Pre-ICH cognitive impairment
  if (!input.preIchCognitiveImpairment) score += 1;

  let functionalIndependence90Days = '';
  if (score >= 10) {
    functionalIndependence90Days = 'Alta probabilidad de independencia funcional a los 90 días (~75% - 85% mRS <= 3)';
  } else if (score >= 8) {
    functionalIndependence90Days = 'Probabilidad moderada de independencia funcional (~50% - 60%)';
  } else if (score >= 5) {
    functionalIndependence90Days = 'Baja probabilidad de independencia funcional (~15% - 25%)';
  } else {
    functionalIndependence90Days = 'Muy baja probabilidad de independencia funcional a los 90 días (< 5%)';
  }

  return {
    score,
    maxScore: 11,
    functionalIndependence90Days,
    reference: 'Rost NS, et al. Prediction of functional outcome in patients with primary intracerebral hemorrhage: the FUNC score. Stroke. 2008;39(8):2304-2309.'
  };
}

// 563: CHANT Score for ICH Prognosis (Chiquete et al.)
export interface ChantScoreInput {
  comaAtAdmissionGcsLess9: boolean; // C: Coma (1 pt)
  hyperglycemiaOver140: boolean; // H: Hyperglycemia (1 pt)
  ageOver70: boolean; // A: Age (1 pt)
  neurologicalDeficitSevereNihssOver15: boolean; // N: NIHSS > 15 (1 pt)
  tachycardiaHeartRateOver100: boolean; // T: Tachycardia (1 pt)
}

export function calculateChantScore(input: ChantScoreInput) {
  let score = 0;
  if (input.comaAtAdmissionGcsLess9) score += 1;
  if (input.hyperglycemiaOver140) score += 1;
  if (input.ageOver70) score += 1;
  if (input.neurologicalDeficitSevereNihssOver15) score += 1;
  if (input.tachycardiaHeartRateOver100) score += 1;

  let mortalityRisk = '';
  if (score <= 1) {
    mortalityRisk = 'Riesgo Bajo de Mortalidad Hospitalaria (< 15%)';
  } else if (score <= 3) {
    mortalityRisk = 'Riesgo Moderado de Mortalidad Hospitalaria (~30% - 50%)';
  } else {
    mortalityRisk = 'Riesgo Muy Alto de Mortalidad Hospitalaria (> 75%)';
  }

  return {
    score,
    maxScore: 5,
    mortalityRisk,
    factors: {
      Coma: input.comaAtAdmissionGcsLess9,
      Hiperglucemia: input.hyperglycemiaOver140,
      Edad: input.ageOver70,
      NeurológicoSevero: input.neurologicalDeficitSevereNihssOver15,
      Taquicardia: input.tachycardiaHeartRateOver100
    },
    reference: 'Chiquete E, et al. CHANT score: a clinical scale for predicting mortality in intracerebral hemorrhage. Rev Neurol. 2012.'
  };
}

// 564: EDSS (Expanded Disability Status Scale for Multiple Sclerosis) (Kurtzke, Neurology 1983)
export interface EdssInput {
  score: number; // 0.0 to 10.0 (in steps of 0.5)
}

export function calculateEdss(input: EdssInput) {
  const { score } = input;

  let mobilityStatus = '';
  let interpretation = '';

  if (score === 0.0) {
    mobilityStatus = 'Examen neurológico completamente normal.';
    interpretation = 'Sin discapacidad.';
  } else if (score <= 3.5) {
    mobilityStatus = 'Completamente ambulatorio sin limitaciones para la marcha.';
    interpretation = 'Discapacidad leve en uno o varios sistemas funcionales.';
  } else if (score <= 5.5) {
    mobilityStatus = 'Deambula sin ayuda ni descanso al menos 100 metros (EDSS 5.5) a 500 metros (EDSS 4.0).';
    interpretation = 'Discapacidad moderada; limitación en actividades de la vida diaria.';
  } else if (score === 6.0) {
    mobilityStatus = 'Requiere ayuda unilateral y constante (bastón, muleta) para caminar unos 100 metros.';
    interpretation = 'Hito clave: Asistencia unilateral para deambular.';
  } else if (score === 6.5) {
    mobilityStatus = 'Requiere ayuda bilateral y constante (dos bastones, andador) para caminar 20 metros sin descansar.';
    interpretation = 'Hito clave: Asistencia bilateral para deambular.';
  } else if (score <= 7.5) {
    mobilityStatus = 'Confinado a silla de ruedas la mayor parte del tiempo, pero es capaz de propulsarla o dar unos pasos con ayuda.';
    interpretation = 'Pérdida de la marcha comunitaria.';
  } else if (score <= 9.5) {
    mobilityStatus = 'Confinado en cama; depende totalmente de terceros para alimentación y cuidados.';
    interpretation = 'Discapacidad severa en fase avanzada.';
  } else {
    mobilityStatus = 'Fallecimiento por complicaciones de la esclerosis múltiple.';
    interpretation = 'EDSS 10.0.';
  }

  return {
    score,
    mobilityStatus,
    interpretation,
    clinicalMilestones: 'Puntos de corte clásicos en ensayos clínicos: EDSS 4.0 (inicio de afectación de la marcha), EDSS 6.0 (bastón unilateral), EDSS 7.0 (silla de ruedas).',
    reference: 'Kurtzke JF. Rating neurologic impairment in multiple sclerosis: an expanded disability status scale (EDSS). Neurology. 1983;33(11):1444-1452.'
  };
}

// 565: MoCA Test (Montreal Cognitive Assessment) (Nasreddine et al., J Am Geriatr Soc 2005)
export interface MocaInput {
  visuospatialExecutive: number; // 0-5
  naming: number; // 0-3
  attention: number; // 0-6
  language: number; // 0-3
  abstraction: number; // 0-2
  delayedRecall: number; // 0-5
  orientation: number; // 0-6
  educationYears12OrLess: boolean; // +1 point if <= 12 years of education
}

export function calculateMoca(input: MocaInput) {
  const rawScore =
    input.visuospatialExecutive +
    input.naming +
    input.attention +
    input.language +
    input.abstraction +
    input.delayedRecall +
    input.orientation;

  const adjustedScore = Math.min(30, rawScore + (input.educationYears12OrLess ? 1 : 0));

  let diagnosis = '';
  if (adjustedScore >= 26) {
    diagnosis = 'Rendimiento Cognitivo Normal (>= 26/30)';
  } else if (adjustedScore >= 18) {
    diagnosis = 'Deterioro Cognitivo Leve (DCL / MCI, 18-25/30)';
  } else if (adjustedScore >= 10) {
    diagnosis = 'Demencia Leve a Moderada (10-17/30)';
  } else {
    diagnosis = 'Demencia Severa (< 10/30)';
  }

  return {
    rawScore,
    educationBonus: input.educationYears12OrLess ? 1 : 0,
    adjustedScore,
    maxScore: 30,
    diagnosis,
    superiorityOverMmse: 'MoCA tiene mayor sensibilidad (90% vs 18%) para detectar Deterioro Cognitivo Leve que el MMSE gracias a mayor carga ejecutiva y visuoespacial.',
    reference: 'Nasreddine ZS, et al. The Montreal Cognitive Assessment, MoCA: a brief screening tool for mild cognitive impairment. J Am Geriatr Soc. 2005;53(4):695-699.'
  };
}

// 566: MMSE (Mini-Mental State Examination de Folstein) Ajustado por Edad y Escolaridad
export interface MmseInput {
  orientationTime: number; // 0-5
  orientationPlace: number; // 0-5
  registration: number; // 0-3
  attentionCalculation: number; // 0-5
  recall: number; // 0-3
  languageNaming: number; // 0-2
  languageRepeat: number; // 0-1
  languageCommands: number; // 0-3
  reading: number; // 0-1
  writing: number; // 0-1
  copyingDesign: number; // 0-1
  ageYears: number;
  yearsOfEducation: number;
}

export function calculateMmse(input: MmseInput) {
  const rawScore =
    input.orientationTime +
    input.orientationPlace +
    input.registration +
    input.attentionCalculation +
    input.recall +
    input.languageNaming +
    input.languageRepeat +
    input.languageCommands +
    input.reading +
    input.writing +
    input.copyingDesign;

  // Crum et al. / Bleecker normative adjustment approach
  // Low education (<8y) adds ~1-2 pts, high education (>12y) & young age might subtract
  let educationAdjustment = 0;
  if (input.yearsOfEducation <= 4) educationAdjustment += 2;
  else if (input.yearsOfEducation <= 8) educationAdjustment += 1;
  else if (input.yearsOfEducation > 12 && input.ageYears < 65) educationAdjustment -= 1;

  const adjustedScore = Math.max(0, Math.min(30, rawScore + educationAdjustment));

  let classification = '';
  if (adjustedScore >= 27) {
    classification = 'Función Cognitiva Normal (27-30)';
  } else if (adjustedScore >= 24) {
    classification = 'Sospecha de Deterioro Cognitivo Leve o Límite (24-26)';
  } else if (adjustedScore >= 18) {
    classification = 'Demencia Leve (18-23)';
  } else if (adjustedScore >= 10) {
    classification = 'Demencia Moderada (10-17)';
  } else {
    classification = 'Demencia Grave (< 10)';
  }

  return {
    rawScore,
    educationAdjustment,
    adjustedScore,
    maxScore: 30,
    classification,
    reference: 'Folstein MF, Folstein SE, McHugh PR. "Mini-mental state". A practical method for grading the cognitive state of patients for the clinician. J Psychiatr Res. 1975;12(3):189-198.'
  };
}

// 567: CDR (Clinical Dementia Rating Scale) (Morris, Neurology 1993)
export interface CdrInput {
  memoryScore: 0 | 0.5 | 1 | 2 | 3;
  orientationScore: 0 | 0.5 | 1 | 2 | 3;
  judgmentProblemSolving: 0 | 0.5 | 1 | 2 | 3;
  communityAffairs: 0 | 0.5 | 1 | 2 | 3;
  homeHobbies: 0 | 0.5 | 1 | 2 | 3;
  personalCare: 0 | 0.5 | 1 | 2 | 3;
}

export function calculateCdr(input: CdrInput) {
  // CDR Global Algorithm heavily weights Memory (M)
  // If at least 3 other categories match M, CDR = M
  const { memoryScore, orientationScore, judgmentProblemSolving, communityAffairs, homeHobbies, personalCare } = input;
  const secondary = [orientationScore, judgmentProblemSolving, communityAffairs, homeHobbies, personalCare];
  const sumOfBoxes = memoryScore + orientationScore + judgmentProblemSolving + communityAffairs + homeHobbies + personalCare;

  let globalCdr: 0 | 0.5 | 1 | 2 | 3 = memoryScore;

  // Count secondaries relative to memory
  const equalToM = secondary.filter(s => s === memoryScore).length;
  const greaterThanM = secondary.filter(s => s > memoryScore).length;
  const lessThanM = secondary.filter(s => s < memoryScore).length;

  if (memoryScore === 0) {
    if (greaterThanM >= 2) globalCdr = 0.5;
    else globalCdr = 0;
  } else if (memoryScore === 0.5) {
    if (lessThanM >= 3) globalCdr = 0;
    else globalCdr = 0.5;
  } else {
    if (lessThanM >= 3) {
      globalCdr = (memoryScore - 1) as 1 | 2;
    } else if (greaterThanM >= 3 && memoryScore < 3) {
      globalCdr = (memoryScore + 1) as 2 | 3;
    } else {
      globalCdr = memoryScore;
    }
  }

  const stageLabels: Record<number, string> = {
    0: 'CDR 0: Sin demencia (Cognición normal)',
    0.5: 'CDR 0.5: Demencia cuestionable / Deterioro Cognitivo Leve',
    1: 'CDR 1: Demencia Leve',
    2: 'CDR 2: Demencia Moderada',
    3: 'CDR 3: Demencia Severa'
  };

  return {
    globalCdr,
    sumOfBoxes,
    stageLabel: stageLabels[globalCdr],
    reference: 'Morris JC. The Clinical Dementia Rating (CDR): current version and scoring rules. Neurology. 1993;43(11):2412-2414.'
  };
}

// 568: Reisberg GDS (Global Deterioration Scale for Alzheimer's)
export interface ReisbergGdsInput {
  stage: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export function calculateReisbergGds(input: ReisbergGdsInput) {
  const { stage } = input;
  const stageDescriptions: Record<number, { clinicalPhase: string; characteristicSymptoms: string }> = {
    1: { clinicalPhase: 'Normal (Sin deterioro cognitivo)', characteristicSymptoms: 'Sin quejas subjetivas de memoria ni déficits en la entrevista clínica.' },
    2: { clinicalPhase: 'Olvido benigno senil (Deterioro muy leve)', characteristicSymptoms: 'Quejas subjetivas de olvidar nombres o dónde dejó objetos; sin impacto laboral ni social.' },
    3: { clinicalPhase: 'Deterioro cognitivo leve (DCL compatible)', characteristicSymptoms: 'Dificultad evidente en el rendimiento laboral, perderse al viajar a lugares desconocidos, retención deficiente de lectura.' },
    4: { clinicalPhase: 'Demencia Leve (Enfermedad de Alzheimer en fase temprana)', characteristicSymptoms: 'Déficit en manejo de finanzas personales, compras complejas, memoria de eventos recientes reducida.' },
    5: { clinicalPhase: 'Demencia Moderada (Fase intermedia)', characteristicSymptoms: 'Ya no puede vivir solo sin asistencia. Dificultad para elegir la vestimenta adecuada según la estación.' },
    6: { clinicalPhase: 'Demencia Moderadamente Severa', characteristicSymptoms: 'Olvida el nombre de su cónyuge; requiere asistencia para vestirse, higiene y baño; incontinencia.' },
    7: { clinicalPhase: 'Demencia Severa (Fase terminal)', characteristicSymptoms: 'Pérdida de la capacidad verbal (vocabulario reducido a pocas palabras), incontinencia total, pérdida de la deambulación, rigidez.' }
  };

  const item = stageDescriptions[stage];

  return {
    stage,
    clinicalPhase: item.clinicalPhase,
    characteristicSymptoms: item.characteristicSymptoms,
    fastStagingEquivalence: `Corresponde aproximadamente a estadiaje FAST (Functional Assessment Staging) Nivel ${stage}.`,
    reference: 'Reisberg B, et al. The Global Deterioration Scale for assessment of primary degenerative dementia. Am J Psychiatry. 1982;139(9):1136-1139.'
  };
}

// 569: Hoehn & Yahr Scale for Parkinson's Disease
export interface HoehnYahrInput {
  stage: 1 | 1.5 | 2 | 2.5 | 3 | 4 | 5;
}

export function calculateHoehnYahr(input: HoehnYahrInput) {
  const { stage } = input;
  const descriptions: Record<string, { motorFeatures: string; balanceImpairment: string }> = {
    '1': { motorFeatures: 'Afectación estrictamente unilateral.', balanceImpairment: 'Sin alteración del equilibrio.' },
    '1.5': { motorFeatures: 'Afectación unilateral más compromiso axial.', balanceImpairment: 'Sin alteración del equilibrio.' },
    '2': { motorFeatures: 'Afectación bilateral sin alteración del equilibrio.', balanceImpairment: 'Test de retropulsión negativo (equilibrio preservado).' },
    '2.5': { motorFeatures: 'Enfermedad bilateral leve con recuperación en el test del empujón (retropulsión).', balanceImpairment: 'Recuperación al tirón postural.' },
    '3': { motorFeatures: 'Afectación bilateral leve a moderada; inestabilidad postural.', balanceImpairment: 'Incapaz de recuperar el equilibrio en el test de retropulsión pero físicamente independiente.' },
    '4': { motorFeatures: 'Discapacidad severa; capaz todavía de caminar o permanecer de pie sin ayuda.', balanceImpairment: 'Gran inestabilidad; requiere asistencia para muchas AVD.' },
    '5': { motorFeatures: 'Confinado a silla de ruedas o cama a menos que reciba ayuda total.', balanceImpairment: 'Dependencia física completa.' }
  };

  const item = descriptions[String(stage)];

  return {
    stage,
    motorFeatures: item.motorFeatures,
    balanceImpairment: item.balanceImpairment,
    milestone: stage >= 3
      ? 'Hito clínico de progresión: Aparición de inestabilidad postural (Grado 3 o superior). Mayor riesgo de caídas.'
      : 'Fase temprana de la enfermedad con equilibrio preservado.',
    reference: 'Hoehn MM, Yahr MD. Parkinsonism: onset, progression and mortality. Neurology. 1967;17(5):427-442.'
  };
}

// 570: Ottawa Subarachnoid Hemorrhage Rule for Acute Headache (Perry et al., JAMA 2013)
export interface OttawaSahInput {
  ageOver40: boolean;
  neckPainOrStiffness: boolean;
  witnessedLossOfConsciousness: boolean;
  onsetDuringExertion: boolean;
  thunderclapHeadacheInstantPeak: boolean;
  limitedNeckFlexionOnExam: boolean;
}

export function calculateOttawaSah(input: OttawaSahInput) {
  const criteria: string[] = [];
  if (input.ageOver40) criteria.push('Edad >= 40 años');
  if (input.neckPainOrStiffness) criteria.push('Dolor o rigidez en el cuello');
  if (input.witnessedLossOfConsciousness) criteria.push('Pérdida de conciencia presenciada');
  if (input.onsetDuringExertion) criteria.push('Inicio del dolor durante esfuerzo físico');
  if (input.thunderclapHeadacheInstantPeak) criteria.push('Cefalea en trueno (pico de intensidad instantáneo)');
  if (input.limitedNeckFlexionOnExam) criteria.push('Flexión cervical limitada en la exploración física');

  const requiresWorkup = criteria.length > 0;

  return {
    requiresWorkup,
    positiveCriteriaCount: criteria.length,
    positiveCriteria: criteria,
    recommendation: requiresWorkup
      ? `Indicación de estudio de Hemorragia Subaracnoidea (TAC craneal sin contraste inmediata; si TAC es negativa y han pasado > 6h, realizar punción lumbar para xantocromía o Angio-TAC). Presenta: ${criteria.join(', ')}.`
      : 'Regla de Ottawa Negativa: Riesgo extremadamente bajo de HSA (Sensibilidad ~100%, VPN > 99.9% en cefalea aguda atraumática no focal con pico < 1 hora). No requiere TAC urgente.',
    ruleEligibilityNote: 'Solo aplicable a pacientes conscientes (GCS 15), >= 15 años, con cefalea aguda nueva y pico de intensidad máximo en menos de 1 hora.',
    reference: 'Perry JJ, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248-1255.'
  };
}

// 571: MGFA Clinical Classification for Myasthenia Gravis (Jaretzki et al., Neurology 2000)
export interface MgfaInput {
  classLevel: 'I' | 'IIa' | 'IIb' | 'IIIa' | 'IIIb' | 'IVa' | 'IVb' | 'V';
}

export function calculateMgfa(input: MgfaInput) {
  const { classLevel } = input;
  const descriptions: Record<string, { summary: string; musclesAffected: string; intubation: boolean }> = {
    'I': { summary: 'Miastenia puramente ocular.', musclesAffected: 'Debilidad aislada de músculos extraoculares o ptosis; resto de músculos con fuerza normal.', intubation: false },
    'IIa': { summary: 'Miastenia generalizada leve con predominio en extremidades o músculos axiales.', musclesAffected: 'Extremidades y musculatura axial; mínima afectación orofaríngea.', intubation: false },
    'IIb': { summary: 'Miastenia generalizada leve con predominio orofaríngeo / respiratorio.', musclesAffected: 'Músculos bulbares y orofaríngeos; afectación menor de extremidades.', intubation: false },
    'IIIa': { summary: 'Miastenia generalizada moderada con predominio en extremidades / tronco.', musclesAffected: 'Extremidades y tronco de intensidad moderada.', intubation: false },
    'IIIb': { summary: 'Miastenia generalizada moderada con predominio orofaríngeo / deglutorio.', musclesAffected: 'Disfagia o disartria moderada; posible afectación de extremidades.', intubation: false },
    'IVa': { summary: 'Miastenia generalizada severa con predominio en extremidades.', musclesAffected: 'Debilidad severa en extremidades; musculatura bulbar menos afectada.', intubation: false },
    'IVb': { summary: 'Miastenia generalizada severa con predominio bulbar / orofaríngeo.', musclesAffected: 'Disfagia severa, uso de sonda nasogástrica sin intubación.', intubation: false },
    'V': { summary: 'Crisis miasténica definida.', musclesAffected: 'Compromiso respiratorio que requiere intubación orotraqueal o ventilación mecánica invasiva (excepto en postoperatorio rutinario).', intubation: true }
  };

  const item = descriptions[classLevel];

  return {
    classLevel,
    summary: item.summary,
    musclesAffected: item.musclesAffected,
    isIntubatedOrCrisis: item.intubation,
    therapeuticImplication: item.intubation
      ? 'Crisis Miasténica (Clase V): Ingreso inmediato en UCI, soporte ventilatorio, suspensión temporal de inhibidores de colinesterasa e inicio urgente de Plasmaféresis o Inmunoglobulina IV (IgIV).'
      : classLevel.startsWith('IV')
        ? 'Riesgo inminente de crisis miasténica. Vigilancia estrecha de capacidad vital forzada y deglución.'
        : 'Manejo ambulatorio o en sala con Piridostigmina e inmunosupresión según protocolo.',
    reference: 'Jaretzki A 3rd, et al. Myasthenia gravis: recommendations for clinical research standards. Task Force of the Medical Scientific Advisory Board of the Myasthenia Gravis Foundation of America. Neurology. 2000;55(1):16-23.'
  };
}

// 572: Hughes Disability Scale for Guillain-Barré Syndrome
export interface HughesInput {
  grade: 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

export function calculateHughes(input: HughesInput) {
  const { grade } = input;
  const gradeMap: Record<number, { definition: string; walkingCapacity: string; needVentilation: boolean }> = {
    0: { definition: 'Saludable / Sin síntomas.', walkingCapacity: 'Normal.', needVentilation: false },
    1: { definition: 'Signos o síntomas menores.', walkingCapacity: 'Capaz de correr.', needVentilation: false },
    2: { definition: 'Capaz de caminar al menos 10 metros sin ayuda o soporte, pero incapaz de correr.', walkingCapacity: 'Marcha independiente.', needVentilation: false },
    3: { definition: 'Capaz de caminar al menos 10 metros en un espacio abierto pero requiere ayuda o soporte (bastón, andador o apoyo de una persona).', walkingCapacity: 'Marcha asistida.', needVentilation: false },
    4: { definition: 'Confinado a cama o silla de ruedas.', walkingCapacity: 'Incapaz de caminar 10 metros con ayuda.', needVentilation: false },
    5: { definition: 'Requiere ventilación asistida (durante al menos una parte del día o la noche).', walkingCapacity: 'Ventilación mecánica.', needVentilation: true },
    6: { definition: 'Muerte.', walkingCapacity: 'Fallecido.', needVentilation: false }
  };

  const item = gradeMap[grade];

  return {
    grade,
    definition: item.definition,
    walkingCapacity: item.walkingCapacity,
    indicationImmunotherapy: grade >= 3
      ? 'Indicación formal de Inmunoterapia urgente (Inmunoglobulina IV 2 g/kg en 5 días o Plasmaféresis 5 sesiones). La evidencia demuestra máxima eficacia cuando se inicia en pacientes con Grado Hughes >= 3 en las primeras 2-4 semanas.'
      : 'En grados 1-2 leves, monitorizar estrechamente capacidad vital y deglución para inicio de tratamiento si hay progresión rápida.',
    reference: 'Hughes RA, et al. Controlled trial of prednisolone in acute polyneuropathy. Lancet. 1978;2(8093):750-753.'
  };
}
