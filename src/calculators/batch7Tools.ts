/**
 * Batch 7 Calculation Engines: Emergency Medicine, Toxicology & Clinical Decision Rules (Tools 523 - 547)
 * Evidence-based clinical calculators and scoring systems:
 * - New Orleans Head CT Rule
 * - PECARN Pediatric Head Injury
 * - San Francisco Syncope Rule (SFSR)
 * - Canadian Syncope Risk Score (CSRS)
 * - OESIL Syncope Score
 * - Rumack-Matthew Nomogram for Acetaminophen Toxicity
 * - Osmolar Gap & Toxic Alcohol Ingestion
 * - Modified Brooke Formula for Burns
 * - Galveston Pediatric Burn Resuscitation
 * - Baux & Revised Baux Score for Burn Mortality
 * - Carboxyhemoglobin Kinetics (CO Poisoning half-life)
 * - Pediatric Glasgow Coma Scale (pGCS)
 * - ACLS Cardiac Arrest Protocol Engine
 * - ACLS Tachycardia Management Engine
 * - ACLS Bradycardia Management Engine
 * - Modified Alvarado Score (MANTRELS)
 * - AIR Score (Appendicitis Inflammatory Response)
 * - Centor-McIsaac Criteria for Strep Pharyngitis
 * - FeverPAIN Score for Acute Pharyngotonsillitis
 * - Ottawa Ankle and Midfoot Rules
 * - Ottawa Knee Rule
 * - Pittsburgh Knee Rule
 * - FOUR Score (Full Outline of UnResponsiveness)
 * - Lithium Toxicity & Hemodialysis Criteria (EXTRIP)
 * - ISTH Overt DIC Score
 */

// 523: New Orleans Head CT Rule (Haydel et al., NEJM 2000)
export interface NewOrleansInput {
  gcs15: boolean; // Must be 15 to apply rule
  headache: boolean;
  vomiting: boolean;
  ageOver60: boolean;
  drugOrAlcoholIntoxication: boolean;
  persistentAnterogradeAmnesia: boolean;
  visibleTraumaAboveClavicles: boolean;
  seizure: boolean;
}

export function calculateNewOrleansRule(input: NewOrleansInput) {
  if (!input.gcs15) {
    return {
      requiresCT: true,
      criteriaPositive: ['GCS < 15 (No cumple criterio de inclusión de TCE leve normal; requiere TAC inmediata)'],
      recommendation: 'TAC de cráneo indicada obligatoriamente. La regla de New Orleans solo aplica a pacientes con GCS exacto de 15.',
      risk: 'Alto Riesgo de Lesión Neuroquirúrgica',
      sensitivity: 'N/A'
    };
  }

  const positiveItems: string[] = [];
  if (input.headache) positiveItems.push('Cefalea');
  if (input.vomiting) positiveItems.push('Vómitos');
  if (input.ageOver60) positiveItems.push('Edad > 60 años');
  if (input.drugOrAlcoholIntoxication) positiveItems.push('Intoxicación por drogas o alcohol');
  if (input.persistentAnterogradeAmnesia) positiveItems.push('Amnesia retrógrada o anterógrada persistente');
  if (input.visibleTraumaAboveClavicles) positiveItems.push('Traumatismo visible por encima de las clavículas');
  if (input.seizure) positiveItems.push('Crisis convulsiva postraumática');

  const requiresCT = positiveItems.length > 0;

  return {
    requiresCT,
    criteriaPositiveCount: positiveItems.length,
    positiveItems,
    risk: requiresCT ? 'Criterio Positivo: Indicación de TAC Craneal' : 'Bajo Riesgo: No Requiere TAC Craneal',
    recommendation: requiresCT
      ? `Se recomienda TAC de cráneo sin contraste. Presenta ${positiveItems.length} criterio(s) positivo(s): ${positiveItems.join(', ')}.`
      : 'No se requiere TAC de cráneo de urgencia según New Orleans Criteria (Sensibilidad 100% para lesiones neuroquirúrgicas en la cohorte de derivación). Observación clínica.',
    reference: 'Haydel MJ, et al. Indications for computed tomography in patients with minor head injury. N Engl J Med. 2000;343(2):100-105.'
  };
}

// 524: PECARN Pediatric Head Injury (<2 years and >=2 years) (Kuppermann et al., Lancet 2009)
export interface PecarnInput {
  ageGroup: '<2' | '>=2';
  // High risk factors
  gcsLess15OrAlteredMental: boolean;
  palpableSkullFractureOrBasilarSign: boolean; // Palpable in <2, Signs of basilar in >=2
  // Intermediate risk factors
  lossOfConsciousnessOver5s: boolean; // In <2 (>5s) or any LOC in >=2
  severeMechanism: boolean; // Rollover MVC, ejection, pedestrian vs car, bike without helmet, fall >0.9m (<2yo) or >1.5m (>=2yo), high-impact object
  actingAbnormalOrSevereHeadache: boolean; // Acting abnormal according to parents in <2, severe headache in >=2
  hematomaNonFrontal: boolean; // Non-frontal scalp hematoma in <2; vomiting in >=2
}

export function calculatePecarn(input: PecarnInput) {
  const isInfant = input.ageGroup === '<2';
  const highRisk = input.gcsLess15OrAlteredMental || input.palpableSkullFractureOrBasilarSign;
  const intermediateRisk =
    input.lossOfConsciousnessOver5s ||
    input.severeMechanism ||
    input.actingAbnormalOrSevereHeadache ||
    input.hematomaNonFrontal;

  if (highRisk) {
    return {
      riskTier: 'Alto Riesgo (Riesgo de ciTBI ~4.4%)',
      recommendation: 'Se recomienda TAC de cráneo inmediata. Consulta neuroquirúrgica prioritaria.',
      ctRecommended: true,
      observationAlternative: false,
      details: isInfant
        ? 'Presencia de GCS < 15, alteración mental evidente o fractura craneal palpable.'
        : 'Presencia de GCS < 15, alteración del estado de conciencia o signos de fractura de base de cráneo.',
      ciTbiRisk: '~4.4% de Lesión Traumática Encefálica Clínicamente Significativa (ciTBI)',
      reference: 'Kuppermann N, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160-1170.'
    };
  }

  if (intermediateRisk) {
    return {
      riskTier: 'Riesgo Intermedio (Riesgo de ciTBI ~0.9%)',
      recommendation: 'TAC de cráneo o período de observación clínica de 4-6 horas en urgencias según criterio clínico, experiencia del médico, empeoramiento de síntomas o preferencia informada de los padres.',
      ctRecommended: false,
      observationAlternative: true,
      details: 'Presencia de factores de riesgo intermedios (pérdida de conciencia, mecanismo severo de trauma, cefalea/conducta anormal o hematoma no frontal/vómitos).',
      ciTbiRisk: '~0.9% de ciTBI',
      reference: 'Kuppermann N, et al. PECARN criteria. Lancet 2009.'
    };
  }

  return {
    riskTier: 'Muy Bajo Riesgo (Riesgo de ciTBI < 0.05% [<2a: <0.02%])',
    recommendation: 'No se recomienda TAC de cráneo. El riesgo de radiación supera ampliamente el beneficio diagnóstico. Alta con signos de alarma.',
    ctRecommended: false,
    observationAlternative: false,
    details: 'Ningún factor de riesgo PECARN presente.',
    ciTbiRisk: '< 0.05% de ciTBI (VPN > 99.9%)',
    reference: 'PECARN Head Injury Prediction Rules. Lancet 2009.'
  };
}

// 525: San Francisco Syncope Rule (SFSR) (Quinn et al., Ann Emerg Med 2004)
export interface SfsrInput {
  congestiveHeartFailureHistory: boolean;
  hematocritLess30: boolean;
  ecgAbnormal: boolean;
  shortnessOfBreath: boolean;
  systolicBpLess90: boolean;
}

export function calculateSfsr(input: SfsrInput) {
  const flags: string[] = [];
  if (input.congestiveHeartFailureHistory) flags.push('C: Insuficiencia Cardíaca Congestiva (Historia)');
  if (input.hematocritLess30) flags.push('H: Hematocrito < 30%');
  if (input.ecgAbnormal) flags.push('E: ECG Anormal (Nuevo ritmo no sinusal o nuevas anomalías)');
  if (input.shortnessOfBreath) flags.push('S: Disnea (Shortness of breath)');
  if (input.systolicBpLess90) flags.push('S: Presión Arterial Sistólica < 90 mmHg en urgencias');

  const isHighRisk = flags.length > 0;
  return {
    isHighRisk,
    positiveFlagsCount: flags.length,
    flags,
    risk: isHighRisk ? 'Alto Riesgo de Evento Adverso Grave a 30 Días' : 'Bajo Riesgo',
    adverseEventRisk: isHighRisk ? 'Riesgo elevado (~15-30% según series de validación)' : '< 2% de eventos adversos a 30 días',
    recommendation: isHighRisk
      ? `Paciente de alto riesgo según regla CHESS (${flags.length} criterio(s)). Requiere monitorización continua, interconsulta cardiológica y considerar ingreso hospitalario.`
      : 'Paciente de bajo riesgo. Candidato a manejo ambulatorio si no existen otras banderas rojas no contempladas.',
    reference: 'Quinn JV, et al. Prospective validation of the San Francisco Syncope Rule to predict patients with serious outcomes. Ann Emerg Med. 2006;47(5):448-454.'
  };
}

// 526: Canadian Syncope Risk Score (CSRS) (Thiruganasambandamoorthy et al., CMAJ 2016)
export interface CsrsInput {
  predispositionVasovagal: boolean; // -1 point if vasovagal predisposition
  heartDiseaseHistory: boolean; // +1 point
  systolicBpLessThan90OrOver180: boolean; // +2 points
  elevatedTroponin: boolean; // +2 points (>99th percentile)
  abnormalQrsAxis: boolean; // +1 point (axis < -30 or > 100)
  prolongedQtc: boolean; // +2 points (>480 ms)
  bundleBranchBlock: boolean; // +2 points
  edDiagnosisVasovagal: boolean; // -2 points
  edDiagnosisCardiovascular: boolean; // +2 points
}

export function calculateCsrs(input: CsrsInput) {
  let score = 0;
  if (input.predispositionVasovagal) score -= 1;
  if (input.heartDiseaseHistory) score += 1;
  if (input.systolicBpLessThan90OrOver180) score += 2;
  if (input.elevatedTroponin) score += 2;
  if (input.abnormalQrsAxis) score += 1;
  if (input.prolongedQtc) score += 2;
  if (input.bundleBranchBlock) score += 2;
  if (input.edDiagnosisVasovagal) score -= 2;
  if (input.edDiagnosisCardiovascular) score += 2;

  let riskCategory = '';
  let riskPercentage = '';
  let disposition = '';

  if (score <= -2) {
    riskCategory = 'Riesgo Muy Bajo';
    riskPercentage = '0.4% riesgo de evento adverso serio a 30 días';
    disposition = 'Alta precoz segura sin estudios adicionales intrahospitalarios.';
  } else if (score === -1) {
    riskCategory = 'Riesgo Bajo';
    riskPercentage = '0.7% riesgo de evento adverso serio a 30 días';
    disposition = 'Considerar alta con seguimiento ambulatorio.';
  } else if (score >= 0 && score <= 3) {
    riskCategory = 'Riesgo Medio';
    riskPercentage = '3.6% - 8.7% riesgo de evento adverso serio';
    disposition = 'Observación en urgencias (monitorización por telemetría) y valoración cardiológica.';
  } else if (score >= 4 && score <= 5) {
    riskCategory = 'Riesgo Alto';
    riskPercentage = '13.2% - 19.2% riesgo de evento adverso serio';
    disposition = 'Ingreso hospitalario con monitorización y evaluación cardiológica exhaustiva.';
  } else {
    riskCategory = 'Riesgo Muy Alto';
    riskPercentage = '> 30% - 50% riesgo de evento adverso serio a 30 días';
    disposition = 'Ingreso urgente en telemetría / cuidados intensivos o intermedios.';
  }

  return {
    score,
    riskCategory,
    riskPercentage,
    disposition,
    reference: 'Thiruganasambandamoorthy V, et al. Development of the Canadian Syncope Risk Score. CMAJ. 2016;188(12):E289-E298.'
  };
}

// 527: OESIL Syncope Score (Colivicchi et al., Eur Heart J 2003)
export interface OesilInput {
  ageOver65: boolean;
  cardiovascularHistory: boolean;
  syncopeWithoutProdromes: boolean;
  abnormalEcg: boolean;
}

export function calculateOesil(input: OesilInput) {
  let score = 0;
  if (input.ageOver65) score += 1;
  if (input.cardiovascularHistory) score += 1;
  if (input.syncopeWithoutProdromes) score += 1;
  if (input.abnormalEcg) score += 1;

  const mortalityMap: Record<number, { mortality1Year: string; riskLevel: string }> = {
    0: { mortality1Year: '0%', riskLevel: 'Bajo Riesgo' },
    1: { mortality1Year: '0.6% - 0.8%', riskLevel: 'Bajo-Moderado Riesgo' },
    2: { mortality1Year: '19.6%', riskLevel: 'Riesgo Moderado-Alto' },
    3: { mortality1Year: '34.7%', riskLevel: 'Alto Riesgo' },
    4: { mortality1Year: '57.1%', riskLevel: 'Muy Alto Riesgo' }
  };

  const res = mortalityMap[score] || mortalityMap[4];

  return {
    score,
    mortality1Year: res.mortality1Year,
    riskLevel: res.riskLevel,
    recommendation: score >= 2
      ? 'Puntuación OESIL >= 2 se asocia a incremento brusco de mortalidad a 1 año. Se recomienda ingreso para estudio etiológico y estratificación.'
      : 'Puntuación OESIL 0-1 se asocia a pronóstico favorable (<1% mortalidad a 1 año). Manejo ambulatorio si no hay otros signos de alarma.',
    reference: 'Colivicchi F, et al. Development and prospective validation of a risk stratification system for patients with syncope in the emergency department: the OESIL risk score. Eur Heart J. 2003;24(9):811-819.'
  };
}

// 528: Rumack-Matthew Nomogram for Acetaminophen Toxicity (Rumack & Matthew, Pediatrics 1975)
export interface RumackMatthewInput {
  hoursPostIngestion: number; // 4 to 24 hours
  acetaminophenConcentrationUgMl: number; // in ug/mL (or mcg/mL, mg/L)
}

export function calculateRumackMatthew(input: RumackMatthewInput) {
  const { hoursPostIngestion, acetaminophenConcentrationUgMl } = input;

  if (hoursPostIngestion < 4) {
    return {
      canPlot: false,
      recommendation: 'La concentración de paracetamol obtenida antes de las 4 horas pos-ingesta no se puede interpretar en el nomograma por fase de absorción incompleta. Repetir dosaje a las 4 horas exactas pos-ingesta.',
      threshold150Line: null,
      isToxic: false,
      action: 'Esperar a cumplir las 4 horas pos-ingesta para medir nivel plasmático.'
    };
  }

  if (hoursPostIngestion > 24) {
    return {
      canPlot: false,
      recommendation: 'Han pasado > 24 horas pos-ingesta. El nomograma de Rumack-Matthew solo es válido entre 4 y 24 horas. En ingestas tardías > 24h, administrar N-acetilcisteína (NAC) de inmediato si hay elevación de transaminasas o paracetamol detectable.',
      threshold150Line: null,
      isToxic: acetaminophenConcentrationUgMl > 5,
      action: 'Iniciar N-acetilcisteína (NAC) empírica y monitorizar transaminasas, INR y función renal.'
    };
  }

  // Treatment line starts at 150 ug/mL at 4 hours and has half-life of 4 hours
  // C(t) = 150 * (0.5)^((t - 4) / 4)
  const treatmentLine150 = 150 * Math.pow(0.5, (hoursPostIngestion - 4) / 4);
  const toxicLine200 = 200 * Math.pow(0.5, (hoursPostIngestion - 4) / 4);

  const aboveTreatmentLine = acetaminophenConcentrationUgMl >= treatmentLine150;
  const aboveToxicLine = acetaminophenConcentrationUgMl >= toxicLine200;

  return {
    canPlot: true,
    hoursPostIngestion,
    acetaminophenConcentrationUgMl,
    treatmentLine150: Math.round(treatmentLine150 * 10) / 10,
    toxicLine200: Math.round(toxicLine200 * 10) / 10,
    aboveTreatmentLine,
    aboveToxicLine,
    recommendation: aboveTreatmentLine
      ? `Nivel plasmático (${acetaminophenConcentrationUgMl} µg/mL) POR ENCIMA de la línea de tratamiento de 150 µg/mL (${treatmentLine150.toFixed(1)} µg/mL a las ${hoursPostIngestion}h). Iniciar INMEDIATAMENTE N-acetilcisteína (NAC) intravenosa o vía oral.`
      : `Nivel plasmático (${acetaminophenConcentrationUgMl} µg/mL) por debajo de la línea de tratamiento (${treatmentLine150.toFixed(1)} µg/mL a las ${hoursPostIngestion}h). Muy bajo riesgo de hepatotoxicidad inducida por paracetamol si fue una ingesta única aguda.`,
    nacProtocol: aboveTreatmentLine
      ? 'Protocolo IV habitual (150 mg/kg en 1h, luego 50 mg/kg en 4h, luego 100 mg/kg en 16h) o protocolo simplificado de 2 bolsas (200 mg/kg en 4h + 100 mg/kg en 16h).'
      : 'No requiere NAC si la anamnesis de ingesta aguda única es confiable.',
    reference: 'Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics. 1975;55(6):871-876.'
  };
}

// 529: Osmolar Gap & Toxic Alcohol Ingestion
export interface OsmolarGapInput {
  measuredOsmolality: number; // mOsm/kg
  sodium: number; // mEq/L
  glucose: number; // mg/dL
  bun: number; // mg/dL (or urea / 2.14)
  ethanolMgDl?: number; // mg/dL
}

export function calculateOsmolarGap(input: OsmolarGapInput) {
  const { measuredOsmolality, sodium, glucose, bun, ethanolMgDl = 0 } = input;

  // Standard calculated osmolality: 2 * Na + Glucose/18 + BUN/2.8
  let calculatedOsm = 2 * sodium + (glucose / 18) + (bun / 2.8);
  if (ethanolMgDl > 0) {
    calculatedOsm += (ethanolMgDl / 4.6);
  }

  const osmolarGap = measuredOsmolality - calculatedOsm;
  const isElevated = osmolarGap > 10;
  const isHighRisk = osmolarGap > 20;

  // Potential toxic alcohol estimations if osmolar gap is unexplained:
  // Methanol: PM 32 mg/dL per 10 mOsm/kg gap
  // Ethylene glycol: PM 62 mg/dL per 10 mOsm/kg gap
  const estimatedMethanolMgDl = osmolarGap > 10 ? (osmolarGap * 3.2).toFixed(1) : '0';
  const estimatedEthyleneGlycolMgDl = osmolarGap > 10 ? (osmolarGap * 6.2).toFixed(1) : '0';

  return {
    calculatedOsmolality: Math.round(calculatedOsm * 10) / 10,
    osmolarGap: Math.round(osmolarGap * 10) / 10,
    isElevated,
    isHighRisk,
    interpretation: isHighRisk
      ? 'Brecha Osmolar Marcada (> 20 mOsm/kg). Altísima sospecha de intoxicación por alcoholes tóxicos (Metanol, Etilenglicol) o Cetoacidosis severa.'
      : isElevated
        ? 'Brecha Osmolar Levemente Elevada (10-20 mOsm/kg). Considerar cetoacidosis, insuficiencia renal, metanol o etilenglicol en fases precoces o tardías.'
        : 'Brecha Osmolar Normal (<= 10 mOsm/kg). Descarta concentraciones elevadas de alcoholes de bajo peso molecular no metabolizados.',
    recommendation: isHighRisk
      ? 'Indicar antídoto Fomepizol (o etanol) de inmediato, solicitar niveles específicos de metanol/etilenglicol, gasometría arterial con anión gap y evaluar hemodiálisis urgente.'
      : 'Continuar evaluación etiológica de acidosis o alteración mental.',
    estimatedEquivalents: isElevated
      ? {
          'Equivalente estimado de Metanol si gap atribuible': `${estimatedMethanolMgDl} mg/dL`,
          'Equivalente estimado de Etilenglicol si gap atribuible': `${estimatedEthyleneGlycolMgDl} mg/dL`
        }
      : null,
    reference: 'Kraut JA, Xing SX. Approach to the Evaluation of a Patient with an Increased Serum Osmol Gap and High-Anion-Gap Metabolic Acidosis. Clin J Am Soc Nephrol. 2011;6(10):2509-2517.'
  };
}

// 530: Modified Brooke Formula for Burns (2 mL/kg/%TBSA)
export interface BrookeBurnInput {
  weightKg: number;
  tbsaPercent: number; // Second and third degree burns only
}

export function calculateBrookeBurn(input: BrookeBurnInput) {
  const { weightKg, tbsaPercent } = input;
  // Brooke modificada = 2 mL * kg * % SCTQ
  const totalVolume24h = 2 * weightKg * tbsaPercent;
  const first8hVolume = totalVolume24h / 2;
  const next16hVolume = totalVolume24h / 2;

  const rateFirst8h = first8hVolume / 8;
  const rateNext16h = next16hVolume / 16;

  return {
    totalVolume24h: Math.round(totalVolume24h),
    first8hVolume: Math.round(first8hVolume),
    next16hVolume: Math.round(next16hVolume),
    rateFirst8hMlH: Math.round(rateFirst8h),
    rateNext16hMlH: Math.round(rateNext16h),
    fluidType: 'Solución Ringer Lactato / Hartman (Cristaloide balanceado)',
    targetDiuresis: '0.5 - 1.0 mL/kg/h en adultos (titular infusión según débito urinario horario)',
    comparisonParkland: `En comparación, la fórmula de Parkland (4 mL/kg/%) administraría ${Math.round(4 * weightKg * tbsaPercent)} mL en 24h. La tendencia moderna previene la sobre-reanimación ("fluid creep").`,
    reference: 'Pruitt BA Jr. Fluid and electrolyte replacement in the burned patient. Surg Clin North Am. 1978;58(6):1291-1312.'
  };
}

// 531: Galveston Pediatric Burn Resuscitation (5000 mL/m2 BSA burned + 2000 mL/m2 Total BSA maintenance)
export interface GalvestonInput {
  weightKg: number;
  heightCm: number;
  tbsaPercent: number; // % BSA burned
}

export function calculateGalveston(input: GalvestonInput) {
  const { weightKg, heightCm, tbsaPercent } = input;
  // BSA via Mosteller: sqrt( (height * weight) / 3600 )
  const bsaTotalM2 = Math.sqrt((heightCm * weightKg) / 3600);
  const bsaBurnedM2 = bsaTotalM2 * (tbsaPercent / 100);

  // Resuscitation component: 5000 mL / m2 BSA burned
  const resuscitationComponent = 5000 * bsaBurnedM2;
  // Maintenance component: 2000 mL / m2 total BSA
  const maintenanceComponent = 2000 * bsaTotalM2;

  const total24h = resuscitationComponent + maintenanceComponent;
  const first8h = total24h / 2;
  const next16h = total24h / 2;

  return {
    bsaTotalM2: Math.round(bsaTotalM2 * 100) / 100,
    bsaBurnedM2: Math.round(bsaBurnedM2 * 100) / 100,
    resuscitationComponentMl: Math.round(resuscitationComponent),
    maintenanceComponentMl: Math.round(maintenanceComponent),
    total24hMl: Math.round(total24h),
    first8hMl: Math.round(first8h),
    next16hMl: Math.round(next16h),
    rateFirst8hMlH: Math.round(first8h / 8),
    rateNext16hMlH: Math.round(next16h / 16),
    recommendedFluid: 'Ringer Lactato con Dextrosa al 5% para prevenir hipoglucemia pediátrica.',
    targetPediatricDiuresis: '1.0 - 1.5 mL/kg/h en niños < 30 kg.',
    reference: 'Carvajal HF. A physiologic approach to fluid resuscitation of severely burned children. Ann Surg. 1980;191(4):489-498.'
  };
}

// 532: Baux & Revised Baux Score for Burn Mortality
export interface BauxScoreInput {
  ageYears: number;
  tbsaPercent: number;
  inhalationInjury: boolean;
}

export function calculateBauxScore(input: BauxScoreInput) {
  const { ageYears, tbsaPercent, inhalationInjury } = input;
  const originalBaux = ageYears + tbsaPercent;
  const revisedBaux = originalBaux + (inhalationInjury ? 17 : 0);

  // Revised Baux logistic mortality model (Osler et al., J Am Coll Surg 2010):
  // Logit = -8.8163 + 0.0775 * RevisedBaux
  const logit = -8.8163 + 0.0775 * revisedBaux;
  const mortalityProbabilityPercent = Math.min(99.9, Math.max(0.1, (1 / (1 + Math.exp(-logit))) * 100));

  return {
    originalBaux,
    revisedBaux,
    inhalationPenalty: inhalationInjury ? 17 : 0,
    predictedMortalityPercent: Math.round(mortalityProbabilityPercent * 10) / 10,
    riskCategory: revisedBaux >= 140
      ? 'Mortalidad Extrema (> 85%)'
      : revisedBaux >= 110
        ? 'Riesgo Muy Alto (Mortalidad ~50 - 80%)'
        : revisedBaux >= 80
          ? 'Riesgo Moderado (Mortalidad ~15 - 40%)'
          : 'Riesgo Bajo (Mortalidad < 10%)',
    reference: 'Osler T, et al. Simplified estimates of the probability of death after burn injuries: extending and verifying the Baux score. Ann Surg. 2010;251(4):761-766.'
  };
}

// 533: Carboxyhemoglobin Kinetics (CO Poisoning)
export interface CoKineticsInput {
  initialCoHbPercent: number; // e.g., 25%
  oxygenTherapy: 'room_air' | 'normobaric_100' | 'hyperbaric_3atm';
  hoursSinceExposure: number;
}

export function calculateCoKinetics(input: CoKineticsInput) {
  const { initialCoHbPercent, oxygenTherapy, hoursSinceExposure } = input;

  // Typical half-lives:
  // Room air: ~320 min (~5.3 hours)
  // 100% Normobaric O2 (non-rebreather): ~80 min (~1.33 hours)
  // Hyperbaric O2 (2.5-3.0 ATA): ~23 min (~0.38 hours)
  let halfLifeHours = 5.3;
  let therapyLabel = 'Aire ambiente (FiO2 21%)';

  if (oxygenTherapy === 'normobaric_100') {
    halfLifeHours = 1.33;
    therapyLabel = 'Oxígeno normobárico al 100% (Mascarilla con reservorio)';
  } else if (oxygenTherapy === 'hyperbaric_3atm') {
    halfLifeHours = 0.38;
    therapyLabel = 'Oxigenoterapia hiperbárica (OHB 2.8 - 3.0 ATA)';
  }

  // Estimated current level: CoHb(t) = baseline + (Initial - baseline) * (0.5)^(t / t1/2)
  // Baseline physiological CoHb is ~1-2% in non-smokers, up to 5-9% in smokers
  const baseline = 1.0;
  const decayValue = Math.max(baseline, baseline + (initialCoHbPercent - baseline) * Math.pow(0.5, hoursSinceExposure / halfLifeHours));

  const hboIndications: string[] = [];
  if (initialCoHbPercent >= 25) hboIndications.push('CoHb >= 25%');
  if (initialCoHbPercent >= 15) hboIndications.push('CoHb >= 15% en mujeres embarazadas (afinidad fetal por CO)');

  return {
    initialCoHbPercent,
    therapyLabel,
    halfLifeHours: Math.round(halfLifeHours * 10) / 10,
    estimatedCurrentCoHb: Math.round(decayValue * 10) / 10,
    timeToNormalLevelHours: Math.round((halfLifeHours * Math.log2(Math.max(1, initialCoHbPercent / 2))) * 10) / 10,
    hboIndicationsCriteria: 'Indicaciones formales de Cámara Hiperbárica: CoHb > 25% (> 15% embarazo), pérdida de conciencia, coma, déficit neurológico focal, isquemia miocárdica o acidosis metabólica severa (pH < 7.25).',
    reference: 'Weaver LK. Carbon monoxide poisoning. N Engl J Med. 2009;360(12):1217-1225.'
  };
}

// 534: Pediatric Glasgow Coma Scale (pGCS)
export interface PediatricGcsInput {
  ageMonths: number;
  eyeOpening: number; // 1-4
  verbalResponse: number; // 1-5 (adapted for infant vs child)
  motorResponse: number; // 1-6 (adapted for infant)
}

export function calculatePediatricGcs(input: PediatricGcsInput) {
  const { ageMonths, eyeOpening, verbalResponse, motorResponse } = input;
  const totalScore = eyeOpening + verbalResponse + motorResponse;

  let severity = '';
  if (totalScore >= 13) {
    severity = 'TCE Leve (GCS 13-15)';
  } else if (totalScore >= 9) {
    severity = 'TCE Moderado (GCS 9-12)';
  } else {
    severity = 'TCE Grave (GCS <= 8). Considerar intubación orotraqueal inmediata.';
  }

  return {
    totalScore,
    eyeOpening,
    verbalResponse,
    motorResponse,
    severity,
    isInfantScore: ageMonths < 24,
    recommendation: totalScore <= 8
      ? 'Asegurar vía aérea de inmediato (IOT), protección cervical, monitorización neurológica continua y TAC urgente.'
      : totalScore <= 12
        ? 'Ingreso en UCI/observación pediátrica, TAC de cráneo urgente y monitorización seriada.'
        : 'Observación y seguimiento de criterios PECARN.',
    reference: 'Reilly PL, et al. Assessing the conscious level in infants and young children: a paediatric version of the Glasgow Coma Scale. Childs Nerv Syst. 1988;4(1):30-33.'
  };
}

// 535: ACLS Cardiac Arrest Algorithm Engine
export interface AclsArrestInput {
  rhythm: 'vf' | 'pvt' | 'asystole' | 'pea';
  cyclesCompleted: number;
  shockDelivered: boolean;
  epiGivenCount: number;
  amioOrLidoGiven: boolean;
  hypoxia: boolean;
  hypovolemia: boolean;
  hydrogenIonAcidosis: boolean;
  hypoHyperKalemia: boolean;
  hypothermia: boolean;
  tensionPneumothorax: boolean;
  tamponadeCardiac: boolean;
  toxins: boolean;
  thrombosisPulmonary: boolean;
  thrombosisCoronary: boolean;
}

export function calculateAclsArrest(input: AclsArrestInput) {
  const isShockable = input.rhythm === 'vf' || input.rhythm === 'pvt';

  const hList: string[] = [];
  if (input.hypovolemia) hList.push('Hipovolemia');
  if (input.hypoxia) hList.push('Hipoxia');
  if (input.hydrogenIonAcidosis) hList.push('Hidrogeniones (Acidosis)');
  if (input.hypoHyperKalemia) hList.push('Hipo/Hiperpotasemia');
  if (input.hypothermia) hList.push('Hipotermia');

  const tList: string[] = [];
  if (input.tensionPneumothorax) tList.push('Neumotórax a Tensión');
  if (input.tamponadeCardiac) tList.push('Taponamiento Cardíaco');
  if (input.toxins) tList.push('Tóxicos');
  if (input.thrombosisPulmonary) tList.push('Trombosis Pulmonar (TEP)');
  if (input.thrombosisCoronary) tList.push('Trombosis Coronaria (IAM)');

  let immediateAction = '';
  let drugRecommendation = '';

  if (isShockable) {
    immediateAction = 'DESFIBRILACIÓN INMEDIATA (120-200 J bifásico o 360 J monofásico). Reanudar RCP 2 minutos sin pausa.';
    if (input.cyclesCompleted >= 1 && input.epiGivenCount === 0) {
      drugRecommendation = 'Adrenalina 1 mg IV/IO cada 3-5 minutos tras el 2º choque.';
    } else if (input.cyclesCompleted >= 2 && !input.amioOrLidoGiven) {
      drugRecommendation = 'Amiodarona 300 mg bolo IV/IO (o Lidocaína 1-1.5 mg/kg) tras el 3er choque refractario. Segunda dosis de Amiodarona 150 mg.';
    } else {
      drugRecommendation = 'Continuar Adrenalina 1 mg c/3-5 min. Optimizar compresiones y vía aérea avanzada con capnografía (PETCO2 meta > 10-20 mmHg).';
    }
  } else {
    immediateAction = 'NO DESFIBRILABLE. Iniciar RCP de alta calidad de inmediato. Administrar Adrenalina 1 mg IV/IO LO ANTES POSIBLE.';
    drugRecommendation = 'Adrenalina 1 mg IV/IO cada 3-5 minutos. Identificar y tratar causas reversibles (H y T). No se indica Amiodarona.';
  }

  return {
    rhythmCategory: isShockable ? 'Ritmo Desfibrilable (FV / TVSP)' : 'Ritmo No Desfibrilable (Asistolia / AESP)',
    isShockable,
    immediateAction,
    drugRecommendation,
    hCausesActive: hList,
    tCausesActive: tList,
    reversibleCausesWarning: hList.length + tList.length > 0
      ? `Causas reversibles activas a corregir de inmediato: ${[...hList, ...tList].join(', ')}.`
      : 'Búsqueda sistemática activa de las 5H y 5T.',
    reference: 'American Heart Association (AHA) Guidelines for CPR and ECC. Circulation 2020;142(16_suppl_2).'
  };
}

// 536: ACLS Tachycardia Management Engine
export interface AclsTachycardiaInput {
  heartRateBpm: number;
  hasHypotension: boolean;
  hasAlteredMentalStatus: boolean;
  hasSignsOfShock: boolean;
  hasIschemicChestPain: boolean;
  hasAcuteHeartFailure: boolean;
  isQrsWideOver120ms: boolean;
  isRegularRhythm: boolean;
}

export function calculateAclsTachycardia(input: AclsTachycardiaInput) {
  const isUnstable =
    input.hasHypotension ||
    input.hasAlteredMentalStatus ||
    input.hasSignsOfShock ||
    input.hasIschemicChestPain ||
    input.hasAcuteHeartFailure;

  if (isUnstable) {
    return {
      status: 'Taquicardia Inestable con Signos de Compromiso Hemodinámico',
      isUnstable: true,
      firstLineTreatment: 'CARDIOVERSIÓN ELÉCTRICA SINCRONIZADA INMEDIATA.',
      joules: input.isQrsWideOver120ms
        ? 'Taquicardia QRS ancho monomórfica: 100 J iniciales. Si polimórfica (ej. Torsades), desfibrilar a dosis no sincronizada.'
        : input.isRegularRhythm
          ? 'QRS estrecho regular (TSV/Flutter): 50 - 100 J sincrónico inicial.'
          : 'QRS estrecho irregular (Fibrilación Auricular): 120 - 200 J bifásico sincrónico.',
      sedationNote: 'Administrar sedoanalgesia si el paciente está consciente y no retrasa de forma crítica la descarga.',
      reference: 'AHA Guidelines 2020: Adult Tachycardia with a Pulse Algorithm.'
    };
  }

  // Stable branch
  if (!input.isQrsWideOver120ms) {
    // Narrow QRS (< 0.12 s)
    if (input.isRegularRhythm) {
      return {
        status: 'Taquicardia Estable de Complejo Estrecho Regular (Probable TSV)',
        isUnstable: false,
        firstLineTreatment: '1. Maniobras Vagales (Valsalva modificada de REVERT).\n2. Si no revierte: Adenosina 6 mg bolo IV rápido + flush salino 20 mL.\n3. Si persiste: Adenosina 12 mg bolo IV rápido (máx 2ª dosis).\n4. Si no responde: Betabloqueante o Bloqueador de canales de Ca (Diltiazem/Verapamilo).',
        reference: 'AHA Guidelines 2020 & ESC Guidelines for Supraventricular Tachycardia.'
      };
    } else {
      return {
        status: 'Taquicardia Estable de Complejo Estrecho Irregular (Probable FA / Flutter con conducción variable)',
        isUnstable: false,
        firstLineTreatment: 'Control de frecuencia: Betabloqueantes (Metoprolol IV) o Calcioantagonistas no dihidropiridínicos (Diltiazem IV).\nEstratificar riesgo tromboembólico (CHA2DS2-VASc) antes de cardioversión diferida.',
        reference: 'AHA Guidelines 2020: Atrial Fibrillation Management.'
      };
    }
  } else {
    // Wide QRS (>= 0.12 s)
    if (input.isRegularRhythm) {
      return {
        status: 'Taquicardia Estable de Complejo Ancho Regular (Asumir TV Monomórfica hasta demostrar lo contrario)',
        isUnstable: false,
        firstLineTreatment: '1. Consultar experto.\n2. Si monomórfica y regular, considerar infusión de antiarrítmicos: Procainamida 20-50 mg/min (máx 17 mg/kg) o Amiodarona 150 mg IV en 10 min seguido de 1 mg/min por 6h.\n3. Si TSV con aberrancia sospechada, se puede probar Adenosina con precaución.',
        reference: 'AHA Guidelines 2020: Stable Wide-Complex Tachycardia.'
      };
    } else {
      return {
        status: 'Taquicardia Estable de Complejo Ancho Irregular (Riesgo de FA preexcitada por WPW o TV Polimórfica)',
        isUnstable: false,
        firstLineTreatment: '¡CONTRAINDICADOS FÁRMACOS DE NÓDULO AV (Adenosina, Digoxina, Diltiazem, Verapamilo, Betabloqueantes)! Pueden precipitar FV en WPW con FA. Primera línea: Procainamida IV o Cardioversión.',
        reference: 'AHA Guidelines 2020: Pre-excited AF.'
      };
    }
  }
}

// 537: ACLS Bradycardia Management Engine
export interface AclsBradycardiaInput {
  heartRateBpm: number;
  hasHypotension: boolean;
  hasAlteredMentalStatus: boolean;
  hasSignsOfShock: boolean;
  hasIschemicChestPain: boolean;
  hasAcuteHeartFailure: boolean;
  avBlockMobitzIIOrThirdDegree: boolean;
}

export function calculateAclsBradycardia(input: AclsBradycardiaInput) {
  const isSymptomatic =
    input.hasHypotension ||
    input.hasAlteredMentalStatus ||
    input.hasSignsOfShock ||
    input.hasIschemicChestPain ||
    input.hasAcuteHeartFailure;

  if (!isSymptomatic) {
    return {
      status: 'Bradicardia Asintomática / Estable',
      isSymptomatic: false,
      management: 'Monitorización, oximetría, acceso venoso y ECG de 12 derivaciones. Observación y búsqueda de causas reversibles (hipotiroidismo, fármacos cronotrópicos negativos, isquemia inferior). No requiere fármacos inmediatos.',
      reference: 'AHA Adult Bradycardia Algorithm 2020.'
    };
  }

  return {
    status: 'Bradicardia Sintomática / Inestable',
    isSymptomatic: true,
    firstLineDrug: 'Atropina 1 mg bolo IV (repetir cada 3-5 minutos hasta dosis máxima de 3 mg).',
    secondLineOptions: input.avBlockMobitzIIOrThirdDegree
      ? 'En Bloqueo AV de 2º grado Mobitz II o Bloqueo AV Completo (3er grado): la atropina suele ser ineficaz. Preparar MARCAPASOS TRANSCUTÁNEO inmediato y/o infusión de Dopamina (5-20 mcg/kg/min) o Adrenalina (2-10 mcg/min).'
      : 'Si Atropina ineficaz: Marcapasos transcutáneo inmediato O infusión de Dopamina (5-20 mcg/kg/min) / Adrenalina (2-10 mcg/min). Interconsulta urgente para marcapasos transvenoso.',
    reference: 'AHA Adult Bradycardia Algorithm 2020. Circulation 2020;142(16_suppl_2).'
  };
}

// 538: Modified Alvarado Score (MANTRELS)
export interface AlvaradoInput {
  migrationOfPain: boolean; // 1
  anorexia: boolean; // 1
  nauseaVomiting: boolean; // 1
  tendernessRif: boolean; // 2
  reboundTenderness: boolean; // 1
  elevatedTemperature: boolean; // 1 (>=37.3 C)
  leukocytosis: boolean; // 2 (>= 10,000 /uL)
  neutrophiliaShift: boolean; // 1 (> 75% neutrophils)
}

export function calculateAlvarado(input: AlvaradoInput) {
  let score = 0;
  if (input.migrationOfPain) score += 1;
  if (input.anorexia) score += 1;
  if (input.nauseaVomiting) score += 1;
  if (input.tendernessRif) score += 2;
  if (input.reboundTenderness) score += 1;
  if (input.elevatedTemperature) score += 1;
  if (input.leukocytosis) score += 2;
  if (input.neutrophiliaShift) score += 1;

  let risk = '';
  let recommendation = '';

  if (score <= 4) {
    risk = 'Bajo Riesgo de Apendicitis Aguda (Probabilidad < 5%)';
    recommendation = 'Apendicitis muy improbable. Considerar alta con pautas de alarma o diagnóstico alternativo.';
  } else if (score <= 6) {
    risk = 'Riesgo Intermedio / Dudoso (Probabilidad ~30 - 50%)';
    recommendation = 'Observación clínica activa con analítica seriada y ecografía o TAC de abdomen con contraste.';
  } else {
    risk = 'Alto Riesgo / Muy Probable Apendicitis (Probabilidad > 75 - 90%)';
    recommendation = 'Valoración quirúrgica urgente para apendicectomía y/o TAC confirmatoria.';
  }

  return {
    score,
    maxScore: 10,
    risk,
    recommendation,
    reference: 'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-564.'
  };
}

// 539: AIR Score (Appendicitis Inflammatory Response Score) (Andersson & Andersson, World J Surg 2008)
export interface AirScoreInput {
  vomiting: boolean; // 1
  painRightLowerQuadrant: boolean; // 1
  reboundTenderness: 'none' | 'light' | 'medium' | 'strong'; // 0, 1, 2, 3
  bodyTempOver38_5: boolean; // 1
  leukocyteCount: '<10' | '10-14.9' | '>=15'; // 0, 1, 2
  neutrophilPercent: '<70' | '70-84' | '>=85'; // 0, 1, 2
  crpMgL: '<10' | '10-49' | '>=50'; // 0, 1, 2
}

export function calculateAirScore(input: AirScoreInput) {
  let score = 0;
  if (input.vomiting) score += 1;
  if (input.painRightLowerQuadrant) score += 1;

  if (input.reboundTenderness === 'light') score += 1;
  else if (input.reboundTenderness === 'medium') score += 2;
  else if (input.reboundTenderness === 'strong') score += 3;

  if (input.bodyTempOver38_5) score += 1;

  if (input.leukocyteCount === '10-14.9') score += 1;
  else if (input.leukocyteCount === '>=15') score += 2;

  if (input.neutrophilPercent === '70-84') score += 1;
  else if (input.neutrophilPercent === '>=85') score += 2;

  if (input.crpMgL === '10-49') score += 1;
  else if (input.crpMgL === '>=50') score += 2;

  let riskCategory = '';
  let probability = '';
  let management = '';

  if (score <= 4) {
    riskCategory = 'Baja Probabilidad (AIR 0-4)';
    probability = 'Probabilidad de apendicitis ~2-3%';
    management = 'Manejo ambulatorio seguro con pautas claras de reconsulta si persiste dolor.';
  } else if (score <= 8) {
    riskCategory = 'Grupo Indeterminado (AIR 5-8)';
    probability = 'Probabilidad de apendicitis ~35%';
    management = 'Observación intrahospitalaria con re-evaluación estructurada y ecografía o TAC abdominal.';
  } else {
    riskCategory = 'Alta Probabilidad (AIR 9-12)';
    probability = 'Probabilidad de apendicitis > 70%';
    management = 'Intervención quirúrgica / Laparoscopía diagnóstica indicada sin demora.';
  }

  return {
    score,
    maxScore: 12,
    riskCategory,
    probability,
    management,
    reference: 'Andersson M, Andersson RE. The appendicitis inflammatory response score: a tool for systemic diagnosis in acute appendicitis. World J Surg. 2008;32(7):1453-1460.'
  };
}

// 540: Centor-McIsaac Criteria for Strep Pharyngitis
export interface McIsaacInput {
  ageYears: number;
  feverHistoryOver38: boolean;
  absenceOfCough: boolean;
  tenderAnteriorCervicalAdenopathy: boolean;
  tonsillarExudateOrSwelling: boolean;
}

export function calculateMcIsaac(input: McIsaacInput) {
  let score = 0;
  if (input.feverHistoryOver38) score += 1;
  if (input.absenceOfCough) score += 1;
  if (input.tenderAnteriorCervicalAdenopathy) score += 1;
  if (input.tonsillarExudateOrSwelling) score += 1;

  if (input.ageYears >= 3 && input.ageYears <= 14) {
    score += 1;
  } else if (input.ageYears >= 45) {
    score -= 1;
  }

  let probabilityGABHS = '';
  let recommendation = '';

  if (score <= 0) {
    probabilityGABHS = '1% - 2.5%';
    recommendation = 'No se indica test rápido ni antibiótico. Tratamiento sintomático.';
  } else if (score === 1) {
    probabilityGABHS = '5% - 10%';
    recommendation = 'Tratamiento sintomático. No precisa cultivo ni antibiótico de rutina.';
  } else if (score === 2) {
    probabilityGABHS = '11% - 17%';
    recommendation = 'Test rápido de estreptococo (RADT) o cultivo faríngeo. Tratar solo si positivo.';
  } else if (score === 3) {
    probabilityGABHS = '28% - 35%';
    recommendation = 'Test rápido de estreptococo (RADT). Iniciar antibiótico si positivo (o empírico si alto riesgo clínico).';
  } else {
    probabilityGABHS = '51% - 53%';
    recommendation = 'Alta probabilidad de Streptococcus pyogenes. Indicar test rápido o antibiótico empírico (Penicilina V / Amoxicilina).';
  }

  return {
    score,
    probabilityGABHS,
    recommendation,
    reference: 'McIsaac WJ, et al. A clinical score to reduce unnecessary antibiotic use in patients with sore throat. CMAJ. 1998;158(1):75-83.'
  };
}

// 541: FeverPAIN Score for Acute Pharyngotonsillitis (Little et al., BMJ 2013)
export interface FeverPainInput {
  feverInPast24Hours: boolean; // Fever
  purulenceTonsils: boolean; // P
  attendRapidlyWithin3Days: boolean; // A (pain <= 3 days)
  severelyInflamedTonsils: boolean; // I
  noCoughOrCoryza: boolean; // N
}

export function calculateFeverPain(input: FeverPainInput) {
  let score = 0;
  if (input.feverInPast24Hours) score += 1;
  if (input.purulenceTonsils) score += 1;
  if (input.attendRapidlyWithin3Days) score += 1;
  if (input.severelyInflamedTonsils) score += 1;
  if (input.noCoughOrCoryza) score += 1;

  let strepLikelihood = '';
  let managementStrategy = '';

  if (score <= 1) {
    strepLikelihood = 'Baja probabilidad de estreptococo (13% - 18%)';
    managementStrategy = 'No se recomiendan antibióticos. Manejo con analgésicos/antiinflamatorios.';
  } else if (score <= 3) {
    strepLikelihood = 'Probabilidad intermedia (34% - 40%)';
    managementStrategy = 'Considerar prescripción antibiótica diferida (iniciar si no mejora en 3-5 días) o test rápido.';
  } else {
    strepLikelihood = 'Alta probabilidad de estreptococo (62% - 65%)';
    managementStrategy = 'Considerar antibiótico inmediato o test rápido con inicio precoz de tratamiento.';
  }

  return {
    score,
    maxScore: 5,
    strepLikelihood,
    managementStrategy,
    reference: 'Little P, et al. Validating FeverPAIN: a clinical score for sore throat, whether to treat with antibiotics. BMJ. 2013;347:f6008.'
  };
}

// 542: Ottawa Ankle and Midfoot Rules (Stiell et al., Ann Emerg Med 1992)
export interface OttawaAnkleInput {
  // Ankle zone
  tendernessPosteriorLateralMalleolus6cm: boolean;
  tendernessPosteriorMedialMalleolus6cm: boolean;
  inabilityToBearWeightImmediateAndEd: boolean;
  // Foot zone
  tendernessBaseFifthMetatarsal: boolean;
  tendernessNavicularBone: boolean;
}

export function calculateOttawaAnkle(input: OttawaAnkleInput) {
  const requiresAnkleXray =
    input.tendernessPosteriorLateralMalleolus6cm ||
    input.tendernessPosteriorMedialMalleolus6cm ||
    input.inabilityToBearWeightImmediateAndEd;

  const requiresFootXray =
    input.tendernessBaseFifthMetatarsal ||
    input.tendernessNavicularBone ||
    input.inabilityToBearWeightImmediateAndEd;

  return {
    requiresAnkleXray,
    requiresFootXray,
    recommendationAnkle: requiresAnkleXray
      ? 'Radiografía de Tobillo INDICADA (dolor en borde posterior/punta de maléolos o incapacidad de cargar peso 4 pasos).'
      : 'NO requiere Radiografía de Tobillo (Sensibilidad ~98-100% para fractura de maléolo).',
    recommendationFoot: requiresFootXray
      ? 'Radiografía de Pie INDICADA (dolor en base del 5º metatarsiano, navicular o incapacidad de apoyo).'
      : 'NO requiere Radiografía de Pie.',
    clinicalAdvice: (!requiresAnkleXray && !requiresFootXray)
      ? 'Puede excluirse fractura ósea significativa con altísima seguridad. Manejo de esguince con reposo, hielo, compresión y elevación (RICE/PEACE & LOVE).'
      : 'Realizar serie radiográfica correspondiente para descartar fractura.',
    reference: 'Stiell IG, et al. Implementation of the Ottawa ankle rules. JAMA. 1994;271(11):827-832.'
  };
}

// 543: Ottawa Knee Rule (Stiell et al., JAMA 1997)
export interface OttawaKneeInput {
  ageOver55: boolean;
  isolatedTendernessPatella: boolean;
  tendernessHeadOfFibula: boolean;
  inabilityToFlex90Degrees: boolean;
  inabilityToBearWeight4Steps: boolean; // Both immediately after trauma and in ED
}

export function calculateOttawaKnee(input: OttawaKneeInput) {
  const positiveCriteria: string[] = [];
  if (input.ageOver55) positiveCriteria.push('Edad >= 55 años');
  if (input.isolatedTendernessPatella) positiveCriteria.push('Dolor aislado a la palpación de la rótula (sin dolor óseo adyacente)');
  if (input.tendernessHeadOfFibula) positiveCriteria.push('Dolor a la palpación de la cabeza del peroné');
  if (input.inabilityToFlex90Degrees) positiveCriteria.push('Incapacidad para flexionar la rodilla a 90 grados');
  if (input.inabilityToBearWeight4Steps) positiveCriteria.push('Incapacidad para soportar peso 4 pasos de inmediato y en urgencias');

  const requiresXray = positiveCriteria.length > 0;

  return {
    requiresXray,
    positiveCriteria,
    recommendation: requiresXray
      ? `Radiografía de rodilla INDICADA por presencia de ${positiveCriteria.length} criterio(s): ${positiveCriteria.join(', ')}.`
      : 'NO requiere Radiografía de rodilla. La Regla de Ottawa tiene una sensibilidad cercana al 100% para detectar fracturas de rodilla.',
    reference: 'Stiell IG, et al. Prospective validation of a decision rule for the use of radiography in acute knee injuries. JAMA. 1997;278(23):2075-2079.'
  };
}

// 544: Pittsburgh Knee Rule (Seaberg & Jackson, Ann Emerg Med 1994)
export interface PittsburghKneeInput {
  fallOrBluntTraumaMechanism: boolean; // Must be true for rule to apply
  ageLessThan12OrOver50: boolean;
  inabilityToBearWeight4Steps: boolean;
}

export function calculatePittsburghKnee(input: PittsburghKneeInput) {
  if (!input.fallOrBluntTraumaMechanism) {
    return {
      ruleApplicable: false,
      requiresXray: false,
      recommendation: 'La regla de Pittsburgh solo aplica en presencia de mecanismo de caída o traumatismo directo cerrado en la rodilla.',
      reference: 'Seaberg DC, Jackson R. Clinical decision rule for knee radiographs. Ann Emerg Med. 1994;24(6):1118-1123.'
    };
  }

  const positiveCriteria: string[] = [];
  if (input.ageLessThan12OrOver50) positiveCriteria.push('Edad < 12 años o > 50 años');
  if (input.inabilityToBearWeight4Steps) positiveCriteria.push('Incapacidad para soportar peso (4 pasos completos en urgencias)');

  const requiresXray = positiveCriteria.length > 0;

  return {
    ruleApplicable: true,
    requiresXray,
    positiveCriteria,
    recommendation: requiresXray
      ? `Radiografía de rodilla recomendada según Criterios de Pittsburgh (${positiveCriteria.join(' / ')}).`
      : 'NO requiere Radiografía de rodilla según Criterios de Pittsburgh (Sensibilidad > 99%, especificidad ~60%, superior a Ottawa en varios estudios comparativos).',
    reference: 'Seaberg DC, et al. Multicenter validation of the Pittsburgh Knee Rule. Ann Emerg Med. 1998;32(4):428-433.'
  };
}

// 545: FOUR Score (Full Outline of UnResponsiveness) (Wijdicks et al., Ann Neurol 2005)
export interface FourScoreInput {
  eyeResponse: number; // 0-4
  motorResponse: number; // 0-4
  brainstemReflexes: number; // 0-4
  respirationPattern: number; // 0-4
}

export function calculateFourScore(input: FourScoreInput) {
  const { eyeResponse, motorResponse, brainstemReflexes, respirationPattern } = input;
  const totalScore = eyeResponse + motorResponse + brainstemReflexes + respirationPattern;

  let interpretation = '';
  let mortalityRisk = '';

  if (totalScore >= 13) {
    interpretation = 'Conciencia preservada o deterioro leve. Reflejos de tronco intactos.';
    mortalityRisk = 'Mortalidad hospitalaria baja (< 15%).';
  } else if (totalScore >= 9) {
    interpretation = 'Deterioro moderado del estado de vigilia. Evaluar causas metabólicas o estructurales.';
    mortalityRisk = 'Mortalidad hospitalaria moderada (~25 - 35%).';
  } else if (totalScore >= 4) {
    interpretation = 'Coma severo con compromiso de reflejos troncoencefálicos o patrón respiratorio irregular.';
    mortalityRisk = 'Mortalidad hospitalaria elevada (~50 - 65%).';
  } else {
    interpretation = 'Coma profundo / Sospecha de muerte encefálica si se confirma ausencia de reflejos y apnea.';
    mortalityRisk = 'Mortalidad hospitalaria muy alta (> 85%).';
  }

  return {
    totalScore,
    maxScore: 16,
    components: {
      eyeResponse,
      motorResponse,
      brainstemReflexes,
      respirationPattern
    },
    interpretation,
    mortalityRisk,
    ventilatedPatientAdvantage: 'Ventaja sobre Glasgow: evalúa pacientes intubados sin penalizar el componente verbal y documenta reflejos troncoencefálicos (pupilar, corneal) y esfuerzo respiratorio.',
    reference: 'Wijdicks EF, et al. Validation of a new coma scale: The FOUR score. Ann Neurol. 2005;58(4):585-593.'
  };
}

// 546: Lithium Toxicity & EXTRIP Hemodialysis Criteria (Decker et al., CJASN 2015)
export interface LithiumToxicityInput {
  serumLithiumMeqL: number;
  impairedRenalFunction: boolean;
  decreasedConsciousnessOrComa: boolean;
  seizuresOrLifeThreateningDysrhythmia: boolean;
  hemodynamicInstability: boolean;
  acuteOrChronic: 'acute' | 'chronic' | 'acute_on_chronic';
}

export function calculateLithiumToxicity(input: LithiumToxicityInput) {
  const { serumLithiumMeqL } = input;

  // EXTRIP Workgroup Guidelines criteria
  const absoluteExtripIndications: string[] = [];
  if (serumLithiumMeqL > 4.0 && input.impairedRenalFunction) {
    absoluteExtripIndications.push('Litio > 4.0 mEq/L con deterioro de la función renal');
  }
  if (input.decreasedConsciousnessOrComa || input.seizuresOrLifeThreateningDysrhythmia) {
    absoluteExtripIndications.push('Coma, convulsiones o arritmias potencialmente mortales');
  }
  if (serumLithiumMeqL > 5.0) {
    absoluteExtripIndications.push('Litio sérico > 5.0 mEq/L independiente de la clínica');
  }

  const relativeIndications: string[] = [];
  if (serumLithiumMeqL > 4.0) {
    relativeIndications.push('Litio > 4.0 mEq/L');
  }
  if (serumLithiumMeqL > 2.5 && input.impairedRenalFunction) {
    relativeIndications.push('Litio > 2.5 mEq/L con deterioro significativo de función renal');
  }
  if (input.hemodynamicInstability) {
    relativeIndications.push('Inestabilidad hemodinámica que compromete depuración renal');
  }

  const hdRecommended = absoluteExtripIndications.length > 0;
  const hdConsider = relativeIndications.length > 0 && !hdRecommended;

  return {
    serumLithiumMeqL,
    hdRecommended,
    hdConsider,
    absoluteExtripIndications,
    relativeIndications,
    recommendation: hdRecommended
      ? `HEMODIÁLISIS INDICADA FORMALMENTE (Consenso EXTRIP). Criterio: ${absoluteExtripIndications.join('; ')}.`
      : hdConsider
        ? `Considerar Hemodiálisis si la respuesta a hidratación con suero fisiológico es inadecuada o el nivel de litio no desciende a semivida < 36h.`
        : 'Manejo conservador con hidratación vigorosa con SF 0.9% para forzar calciuresis y natriuresis, suspensión de litio y fármacos nefrotóxicos.',
    reference: 'Decker BS, et al. Extracorporeal Treatment for Lithium Poisoning: Systematic Review and Recommendations from the EXTRIP Workgroup. Clin J Am Soc Nephrol. 2015;10(5):875-887.'
  };
}

// 547: ISTH Overt DIC Score (Taylor et al., Thromb Haemost 2001)
export interface IsthDicInput {
  hasUnderlyingDisorder: boolean; // Must have sepsis, trauma, malignancy, obstetric complication, etc.
  plateletCount: '<50k' | '50k-100k' | '>=100k'; // 2, 1, 0
  elevatedFibrinMarker: 'none' | 'moderate' | 'strong'; // D-dimer / FDP: 0, 2, 3
  prolongedPtSeconds: '<3' | '3-6' | '>6'; // 0, 1, 2
  fibrinogenLevel: '<100' | '>=100'; // 1, 0 (mg/dL)
}

export function calculateIsthDic(input: IsthDicInput) {
  if (!input.hasUnderlyingDisorder) {
    return {
      score: 0,
      isOvertDic: false,
      warning: 'El score ISTH solo debe calcularse si el paciente tiene una enfermedad de base asociada a Coagulación Intravascular Diseminada (sepsis, trauma severo, leucemia promielocítica, desprendimiento placentario, etc.).',
      recommendation: 'Descartar primero patología desencadenante antes de aplicar el algoritmo.'
    };
  }

  let score = 0;
  // Platelets
  if (input.plateletCount === '<50k') score += 2;
  else if (input.plateletCount === '50k-100k') score += 1;

  // Fibrin-related marker (D-dimer / FDP)
  if (input.elevatedFibrinMarker === 'moderate') score += 2;
  else if (input.elevatedFibrinMarker === 'strong') score += 3;

  // Prolonged PT
  if (input.prolongedPtSeconds === '3-6') score += 1;
  else if (input.prolongedPtSeconds === '>6') score += 2;

  // Fibrinogen
  if (input.fibrinogenLevel === '<100') score += 1;

  const isOvertDic = score >= 5;

  return {
    score,
    maxScore: 8,
    isOvertDic,
    interpretation: isOvertDic
      ? 'Compatible con CID Manifiesta (Overt DIC, puntuación >= 5). Altísima mortalidad hospitalaria.'
      : 'No compatible con CID Manifiesta en este momento (puntuación < 5). Puede corresponder a CID no manifiesta / compensada.',
    management: isOvertDic
      ? 'Tratamiento agresivo de la causa subyacente. Soporte hemostático guiado por sangrado activo o procedimiento invasivo (plaquetas si < 50k, plasma fresco congelado si TP prolongado, crioprecipitados si fibrinógeno < 150 mg/dL).'
      : 'Repetir la puntuación en las próximas 24-48 horas si persiste la condición de base.',
    reference: 'Taylor FB Jr, et al. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327-1330.'
  };
}
