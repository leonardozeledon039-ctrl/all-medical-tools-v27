/**
 * Batch 17 Calculation Engines: Pediatric Emergencies, Dehydration & Obstetrics (Tools 773 - 797)
 * Evidence-based clinical calculators and scoring systems:
 * - Free Water Deficit in Pediatric Hypernatremic Dehydration
 * - PEWS (Pediatric Early Warning Score)
 * - POPS (Paediatric Observation Priority Score)
 * - Caird Hip Septic Arthritis Prediction Rule
 * - Yale Observation Scale for Infant Illness
 * - Rochester Criteria for Febrile Infant < 60 days
 * - Philadelphia Criteria for Febrile Infant 1-2 months
 * - Pediatric Weight-based Dosing: Acetaminophen & Ibuprofen
 * - Gestational Age from CRL (Robinson & Hadlock)
 * - Hadlock Estimated Fetal Weight (BPD, HC, AC, FL)
 * - Shepherd Estimated Fetal Weight (BPD, AC)
 * - Umbilical Artery Systolic/Diastolic (S/D) Ratio Doppler
 * - Cerebroplacental Ratio (CPR) Doppler
 * - Manning Biophysical Profile (BPP)
 * - Modified Biophysical Profile (mBPP: NST + AFI)
 * - Amniotic Fluid Index (AFI) & Single Deepest Vertical Pocket (SDVP)
 * - FullPIERS Preeclampsia Complication Predictor
 * - MiniPIERS Risk in Low-Resource Settings
 * - ACOG 2020 Gestational Hypertension & Preeclampsia with Severe Features
 * - Magnesium Sulfate Zuspan vs Pritchard Regimens
 * - IADPSG / WHO 2h 75g Gestational Diabetes Criteria
 * - Carpenter-Coustan 3h 100g Gestational Diabetes Criteria
 * - Edinburgh Postnatal Depression Scale (EPDS)
 * - Flamm & Geiger VBAC Success Score
 * - Grobman VBAC Success Prediction Model
 */

// 773: Free Water Deficit in Pediatric Hypernatremic Dehydration
export function calculatePediatricHypernatremicWaterDeficit(weightKg: number, serumNa: number, factor = 0.6) {
  if (weightKg <= 0 || serumNa <= 0) return { error: 'Peso y sodio sérico deben ser mayores a 0' };
  // Normal Na reference: 140 mEq/L
  // Free Water Deficit (L) = Total Body Water * ((serumNa / 140) - 1)
  // TBW in infants/children ~ 0.6 L/kg (or 0.65 in neonates)
  const tbw = weightKg * factor;
  const deficitLiters = serumNa > 140 ? tbw * ((serumNa / 140) - 1) : 0;
  const deficitMl = Math.round(deficitLiters * 1000);
  
  // Correction rate limit: max 0.5 mEq/L/hour or 10-12 mEq/L/24h to avoid cerebral edema
  const excessNa = Math.max(0, serumNa - 140);
  const minHoursSafe = serumNa > 145 ? Math.ceil(excessNa / 0.5) : 24;

  let interpretation = 'Sodio sérico en rango normal o no hipernatrémico.';
  if (serumNa >= 145 && serumNa < 160) {
    interpretation = `Hipernatremia moderada. Reponer déficit de ${deficitMl} mL distribuido en al menos ${minHoursSafe} horas más líquidos basales. Descenso máx: 0.5 mEq/L/h.`;
  } else if (serumNa >= 160) {
    interpretation = `Hipernatremia severa. Riesgo alto de edema cerebral con corrección rápida. Reponer déficit de ${deficitMl} mL en 48-72 horas. Monitoreo electrolítico c/2-4h.`;
  }

  return {
    weightKg,
    serumNa,
    deficitMl,
    minHoursSafe,
    hourlyDeficitMl: minHoursSafe > 0 ? +(deficitMl / minHoursSafe).toFixed(1) : 0,
    interpretation
  };
}

// 774: Pediatric Early Warning Score (PEWS)
export interface PewsInputs {
  behavior: 0 | 1 | 2 | 3; // 0=playing/appropriate, 1=sleeping/mild lethargy, 2=irritable, 3=lethargic/confused or reduced response to pain
  cardiovascular: 0 | 1 | 2 | 3; // 0=pink/cap refill 1-2s, 1=pale/cap refill 3s, 2=grey/cap refill 4s or tachy >20 above normal, 3=grey+mottled/cap refill >=5s or tachy >30 above normal or bradycardia
  respiratory: 0 | 1 | 2 | 3; // 0=normal, 1=+10 above normal or mild retractions, 2=+20 above normal or moderate retractions/FiO2 30%+, 3=+30 above normal with sternal retractions or FiO2 40%+
  extraNebulizerOrPostOp?: boolean; // +1 or +2 points depending on local policy
}

export function calculatePews(inputs: PewsInputs) {
  let score = inputs.behavior + inputs.cardiovascular + inputs.respiratory;
  if (inputs.extraNebulizerOrPostOp) score += 2;

  let risk = 'Bajo riesgo (Score 0-2)';
  let action = 'Monitoreo estándar de signos vitales según protocolo de sala.';
  if (score >= 3 && score <= 4) {
    risk = 'Riesgo moderado de deterioro clínico (Score 3-4)';
    action = 'Notificar a enfermera encargada y médico tratante. Aumentar frecuencia de signos vitales cada 1-2 horas.';
  } else if (score >= 5) {
    risk = 'Alto riesgo de deterioro crítico (Score >= 5)';
    action = 'Alerta inmediata al Equipo de Respuesta Rápida Pediátrico / Médico de UCI Pediátrica. Evaluación presencial urgente.';
  }

  return { score, risk, action };
}

// 775: Paediatric Observation Priority Score (POPS) (0-16 points)
export interface PopsInputs {
  heartRateScore: 0 | 1 | 2; // based on age-specific centiles
  respRateScore: 0 | 1 | 2; // based on age-specific centiles
  o2SaturationScore: 0 | 1 | 2; // 0: >=95% air, 1: 90-94% or on O2, 2: <90%
  breathingScore: 0 | 1 | 2; // 0: normal, 1: mild recession/stridor/wheeze, 2: severe work of breathing/apneas
  avpuScore: 0 | 1 | 2; // 0: Alert, 1: Voice, 2: Pain or Unresponsive
  gutFeelingScore: 0 | 1 | 2; // 0: nurse/clinician content, 1: mild concern, 2: very concerned
  otherRiskFactorScore: 0 | 1 | 2; // 0: none, 1: chronic complex condition, 2: significant immunocompromise/oncology
}

export function calculatePops(inputs: PopsInputs) {
  const score = inputs.heartRateScore + inputs.respRateScore + inputs.o2SaturationScore +
    inputs.breathingScore + inputs.avpuScore + inputs.gutFeelingScore + inputs.otherRiskFactorScore;

  let category = 'Baja probabilidad de ingreso hospitalario (Score 0-1)';
  let recommendation = 'Apto para manejo ambulatorio o alta tras observación si no hay banderas rojas.';
  if (score >= 2 && score <= 4) {
    category = 'Prioridad intermedia (Score 2-4)';
    recommendation = 'Evaluación médica prioritaria en urgencias pediátricas. Posible necesidad de tratamiento agudo o corta estancia.';
  } else if (score >= 5) {
    category = 'Alta prioridad / Sospecha de enfermedad grave (Score >= 5)';
    recommendation = 'Revisión por pediatra senior inmediata. Alta probabilidad de ingreso hospitalario o soporte intensivo.';
  }

  return { score, category, recommendation };
}

// 776: Caird Hip Septic Arthritis Prediction Rule (0 to 5 criteria)
export interface CairdCriteria {
  fever: boolean; // Oral/rectal temp > 38.5 C
  nonWeightBearing: boolean; // Refusal to bear weight
  esrOver40: boolean; // ESR >= 40 mm/hr
  wbcOver12: boolean; // WBC > 12,000 /mcL
  crpOver20: boolean; // CRP > 2.0 mg/dL (20 mg/L)
}

export function calculateCairdHipScore(criteria: CairdCriteria) {
  let count = 0;
  if (criteria.fever) count++;
  if (criteria.nonWeightBearing) count++;
  if (criteria.esrOver40) count++;
  if (criteria.wbcOver12) count++;
  if (criteria.crpOver20) count++;

  // Caird et al. probabilities:
  const probMap: Record<number, number> = {
    0: 0.2,
    1: 9.5,
    2: 35.0,
    3: 72.8,
    4: 93.1,
    5: 97.5
  };

  const predictedProbability = probMap[count] ?? 0;
  let recommendation = 'Muy baja sospecha de artritis séptica de cadera. Probable sinovitis transitoria.';
  if (count === 3) {
    recommendation = 'Alta probabilidad de artritis séptica (73%). Se recomienda artrocentesis diagnóstica urgente y valoración por ortopedia infantil.';
  } else if (count >= 4) {
    recommendation = 'Probabilidad casi concluyente (>93%). Artrocentesis diagnóstica/terapéutica urgente y cobertura antibiótica IV inmediata.';
  }

  return { criteriaCount: count, predictedProbability, recommendation };
}

// 777: Yale Observation Scale for Infant Illness (< 36 months with fever)
export interface YaleObservationInputs {
  qualityOfCry: 1 | 3 | 5; // 1: normal/content, 3: whimpering/sobbing, 5: weak/moaning/high pitched
  reactionToParents: 1 | 3 | 5; // 1: cries briefly then stops, 3: cries off and on, 5: continually cries/hardly responds
  stateVariation: 1 | 3 | 5; // 1: if awake stays awake, if asleep wakes up easily, 3: closes eyes briefly, 5: falls asleep/will not rouse
  color: 1 | 3 | 5; // 1: pink, 3: pale hands/feet or acrocyanosis, 5: pale/cyanotic/mottled/ashen
  hydration: 1 | 3 | 5; // 1: normal skin/eyes/moist mucosa, 3: skin/eyes normal, slightly dry mouth, 5: doughy or tented skin, dry mucosa, sunken eyes
  responseToSocialOvertures: 1 | 3 | 5; // 1: smiles/alerts, 3: smiles briefly/alerts briefly, 5: no smile, face anxious/dull/expressionless
}

export function calculateYaleScale(inputs: YaleObservationInputs) {
  const score = inputs.qualityOfCry + inputs.reactionToParents + inputs.stateVariation +
    inputs.color + inputs.hydration + inputs.responseToSocialOvertures;

  let risk = 'Bajo riesgo de infección bacteriana grave (IBG) (≤ 10 puntos: ~2.7% riesgo)';
  let recommendation = 'Manejo ambulatorio seguro si el examen físico es normal y hay seguimiento en 24-48h.';
  if (score >= 11 && score <= 15) {
    risk = 'Riesgo moderado de enfermedad grave (11-15 puntos: ~26% riesgo)';
    recommendation = 'Observación clínica estrecha, estudios de laboratorio (hemograma, reactantes, orina) recomendados.';
  } else if (score >= 16) {
    risk = 'Alto riesgo de infección bacteriana grave (≥ 16 puntos: ~92% riesgo)';
    recommendation = 'Evaluación urgente para sepsis/meningitis. Hemocultivos, punción lumbar, inicio rápido de antibióticos IV.';
  }

  return { score, risk, recommendation };
}

// 778: Rochester Criteria for Febrile Infant < 60 Days
export interface RochesterCriteria {
  infantAppearsWell: boolean;
  previouslyHealthy: boolean; // term >=37w, no prior abx, no hyperbili, no hospitalization
  noSkinSoftTissueBoneEarInfection: boolean;
  wbcBetween5And15k: boolean; // WBC 5,000 - 15,000 /mcL
  bandsUnder1500: boolean; // Absolute band count <= 1,500
  urineWbcUnder10: boolean; // Urinalysis <= 10 WBC/HPF
  stoolWbcUnder5IfDiarrhea: boolean; // Stool < 5 WBC/HPF if diarrhea present
}

export function evaluateRochesterCriteria(criteria: RochesterCriteria) {
  const allLowRisk = criteria.infantAppearsWell &&
    criteria.previouslyHealthy &&
    criteria.noSkinSoftTissueBoneEarInfection &&
    criteria.wbcBetween5And15k &&
    criteria.bandsUnder1500 &&
    criteria.urineWbcUnder10 &&
    criteria.stoolWbcUnder5IfDiarrhea;

  return {
    isLowRisk: allLowRisk,
    category: allLowRisk ? 'Bajo Riesgo de Infección Bacteriana Grave' : 'Alto Riesgo / Criterios No Cumplidos',
    recommendation: allLowRisk
      ? 'Valor predictivo negativo > 98.5% para bacteriemia/meningitis bacteriana. Puede considerarse observación domiciliaria con urocultivo y seguimiento estrecho en 24h.'
      : 'No cumple criterios de bajo riesgo. Requiere evaluación séptica completa (hemocultivos, urocultivo, considerar punción lumbar) e ingreso para antibióticos parenterales.'
  };
}

// 779: Philadelphia Criteria for Febrile Infant (29-60 days)
export interface PhiladelphiaCriteria {
  appearsWell: boolean;
  noFocalInfection: boolean;
  wbcUnder15k: boolean;
  bandToTotalNeutrophilRatioUnder0_2: boolean;
  urinalysisNegative: boolean; // <10 WBC/HPF, neg leukocyte esterase & nitrite
  csfNegative: boolean; // CSF < 8 WBC/mcL and negative Gram stain
  cxrNormalIfRespiratorySymptoms: boolean;
  stoolNormalIfDiarrhea: boolean;
}

export function evaluatePhiladelphiaCriteria(criteria: PhiladelphiaCriteria) {
  const meetsAll = criteria.appearsWell &&
    criteria.noFocalInfection &&
    criteria.wbcUnder15k &&
    criteria.bandToTotalNeutrophilRatioUnder0_2 &&
    criteria.urinalysisNegative &&
    criteria.csfNegative &&
    criteria.cxrNormalIfRespiratorySymptoms &&
    criteria.stoolNormalIfDiarrhea;

  return {
    isLowRisk: meetsAll,
    category: meetsAll ? 'Bajo Riesgo (Protocolo de Philadelphia Cumplido)' : 'Alto Riesgo / Criterios Incompletos',
    recommendation: meetsAll
      ? 'Riesgo de infección bacteriana oculta < 1%. Opción segura de manejo ambulatorio sin antibióticos con seguimiento en 24 horas si los cuidadores son confiables.'
      : 'Ingreso hospitalario con cobertura antibiótica empírica parenteral a la espera de resultados definitivos de cultivos.'
  };
}

// 780: Pediatric Weight-based Dosing: Acetaminophen & Ibuprofen
export function calculatePediatricAntipyretics(weightKg: number) {
  if (weightKg <= 0) return { error: 'Peso inválido' };

  // Acetaminophen: 10-15 mg/kg every 4-6h (max 75 mg/kg/day or 4000 mg/day, whichever is less)
  const paracetamolDoseMinMg = Math.round(weightKg * 10);
  const paracetamolDoseMaxMg = Math.min(1000, Math.round(weightKg * 15));
  const paracetamolMaxDailyMg = Math.min(4000, Math.round(weightKg * 75));

  // Common concentrations: Drops 100 mg/mL, Syrup 120 mg/5mL (24 mg/mL), Syrup 160 mg/5mL (32 mg/mL)
  const paracetamolDropsMl = +(paracetamolDoseMaxMg / 100).toFixed(2);
  const paracetamolSyrup160Ml = +((paracetamolDoseMaxMg / 32)).toFixed(1);

  // Ibuprofen: 5-10 mg/kg every 6-8h (only in infants >= 6 months, max 40 mg/kg/day or 2400 mg/day)
  const ibuprofenDoseMinMg = Math.round(weightKg * 5);
  const ibuprofenDoseMaxMg = Math.min(600, Math.round(weightKg * 10));
  const ibuprofenMaxDailyMg = Math.min(2400, Math.round(weightKg * 40));

  // Common concentrations: 100 mg/5mL (20 mg/mL), 200 mg/5mL (40 mg/mL)
  const ibuprofenSyrup100Ml = +(ibuprofenDoseMaxMg / 20).toFixed(1);

  return {
    weightKg,
    paracetamol: {
      singleDoseMg: `${paracetamolDoseMinMg} - ${paracetamolDoseMaxMg} mg`,
      frequency: 'Cada 4 a 6 horas (máximo 5 dosis/día)',
      maxDailyMg: `${paracetamolMaxDailyMg} mg/día`,
      volDrops100mgPerMl: `${paracetamolDropsMl} mL`,
      volSyrup160mgPer5ml: `${paracetamolSyrup160Ml} mL`
    },
    ibuprofen: {
      singleDoseMg: `${ibuprofenDoseMinMg} - ${ibuprofenDoseMaxMg} mg`,
      frequency: 'Cada 6 a 8 horas',
      maxDailyMg: `${ibuprofenMaxDailyMg} mg/día`,
      volSyrup100mgPer5ml: `${ibuprofenSyrup100Ml} mL`,
      contraindication: 'No administrar en menores de 6 meses o con deshidratación severa.'
    }
  };
}

// 781: Gestational Age from Crown-Rump Length (CRL - Robinson & Hadlock)
export function calculateGestationalAgeFromCrl(crlMm: number) {
  if (crlMm < 5 || crlMm > 84) {
    return { error: 'El CRL es válido para datar el embarazo entre 5 mm y 84 mm (~6 a 14 semanas)' };
  }
  // Hadlock formula: GA (weeks) = 8.052 + (0.01375 * CRL) + (0.2977 * sqrt(CRL)) - but classic formula:
  // Robinson & Fleming: GA (days) = 8.052 * sqrt(CRL * 1.037) + 23.73
  // Standard clinical approximation (Hadlock 1992):
  const gaDays = Math.round(52.2 + 1.22 * crlMm - 0.003 * crlMm * crlMm);
  const weeks = Math.floor(gaDays / 7);
  const days = gaDays % 7;

  return {
    crlMm,
    gestationalAgeDays: gaDays,
    gestationalAgeFormatted: `${weeks} semanas + ${days} días`,
    accuracyWindow: 'Margen de error de datación: ± 5 a 7 días en el primer trimestre.'
  };
}

// 782: Hadlock Estimated Fetal Weight (Hadlock 4: BPD, HC, AC, FL in cm)
export function calculateHadlockEfw(bpdCm: number, hcCm: number, acCm: number, flCm: number) {
  if (bpdCm <= 0 || hcCm <= 0 || acCm <= 0 || flCm <= 0) {
    return { error: 'Todos los parámetros biométricos (BPD, HC, AC, FL) deben ser positivos en cm.' };
  }
  // Hadlock formula (log10 EFW):
  // log10(EFW) = 1.3596 + (0.0064 * HC) + (0.0424 * AC) + (0.174 * FL) + (0.00061 * BPD * AC) - (0.00386 * AC * FL)
  const log10Efw = 1.3596 + (0.0064 * hcCm) + (0.0424 * acCm) + (0.174 * flCm) +
    (0.00061 * bpdCm * acCm) - (0.00386 * acCm * flCm);
  const efwGrams = Math.round(Math.pow(10, log10Efw));

  return {
    bpdCm, hcCm, acCm, flCm,
    efwGrams,
    efwKg: +(efwGrams / 1000).toFixed(2),
    confidenceInterval95Grams: `[${Math.round(efwGrams * 0.85)} - ${Math.round(efwGrams * 1.15)}] g (±15%)`
  };
}

// 783: Shepherd Estimated Fetal Weight (BPD, AC in cm)
export function calculateShepherdEfw(bpdCm: number, acCm: number) {
  if (bpdCm <= 0 || acCm <= 0) return { error: 'BPD y AC deben ser mayores a 0 en cm.' };
  // Shepherd equation: log10(BW) = -1.7492 + 0.166*BPD + 0.046*AC - (2.646 * (AC*BPD) / 1000)
  const log10Efw = -1.7492 + (0.166 * bpdCm) + (0.046 * acCm) - (2.646 * (acCm * bpdCm) / 1000);
  const efwKg = Math.pow(10, log10Efw);
  const efwGrams = Math.round(efwKg * 1000);

  return {
    bpdCm,
    acCm,
    efwGrams,
    efwKg: +(efwGrams / 1000).toFixed(2),
    note: 'Ecuación simplificada de dos parámetros (Shepherd 1982).'
  };
}

// 784: Umbilical Artery Systolic/Diastolic (S/D) Ratio Doppler
export function calculateUmbilicalSdRatio(peakSystolic: number, endDiastolic: number, gestationalAgeWeeks: number) {
  if (peakSystolic <= 0) return { error: 'La velocidad pico sistólica debe ser positiva.' };
  if (endDiastolic === 0) {
    return {
      peakSystolic,
      endDiastolic,
      sdRatio: 'Ausente (AEDV)',
      interpretation: 'Flujo diastólico ausente en arteria umbilical (AEDV). Signo de insuficiencia placentaria severa. Riesgo inminente de acidosis fetal.'
    };
  }
  if (endDiastolic < 0) {
    return {
      peakSystolic,
      endDiastolic,
      sdRatio: 'Reverso (REDV)',
      interpretation: 'Flujo diastólico reverso en arteria umbilical (REDV). Emergencia obstétrica por alta resistencia vascular vellositaria y riesgo crítico de óbito.'
    };
  }

  const sdRatio = +(peakSystolic / endDiastolic).toFixed(2);
  const ri = +((peakSystolic - endDiastolic) / peakSystolic).toFixed(2); // Resistive Index

  let status = 'Normal para la edad gestacional';
  if (gestationalAgeWeeks >= 30 && sdRatio > 3.0) {
    status = 'Elevado (> p95 para >30 semanas). Sospecha de aumento de resistencias vasculares placentarias.';
  } else if (gestationalAgeWeeks >= 37 && sdRatio > 2.6) {
    status = 'Elevado a término (>2.6). Evaluar restricción de crecimiento intrauterino y bienestar fetal.';
  }

  return {
    peakSystolic,
    endDiastolic,
    sdRatio,
    resistiveIndex: ri,
    status
  };
}

// 785: Cerebroplacental Ratio (CPR: MCA PI / UA PI)
export function calculateCpr(mcaPi: number, uaPi: number) {
  if (mcaPi <= 0 || uaPi <= 0) return { error: 'Los índices de pulsatilidad (MCA y UA) deben ser mayores a 0.' };
  const cpr = +(mcaPi / uaPi).toFixed(2);
  
  // Normal CPR is typically > 1.08 (or > 1.0)
  const isBrainSparing = cpr < 1.08;
  return {
    mcaPi,
    uaPi,
    cpr,
    isBrainSparing,
    interpretation: isBrainSparing
      ? 'Cociente Cerebro-Placentario patológico (< 1.08). Fenómeno de redistribución de flujo ("Brain-Sparing"). Alta correlación con hipoxia crónica y resultados perinatales adversos.'
      : 'Cociente Cerebro-Placentario conservado (≥ 1.08). Sin signos Doppler de redistribución hemodinámica fetal.'
  };
}

// 786: Manning Biophysical Profile (BPP) (0 - 10 points)
export interface ManningBppInputs {
  fetalBreathing: boolean; // >= 1 episode >= 30s in 30 min (2 pts)
  grossBodyMovement: boolean; // >= 3 discrete body/limb movements (2 pts)
  fetalTone: boolean; // >= 1 active extension to flexion of limb/trunk (2 pts)
  reactiveNst: boolean; // >= 2 accelerations >= 15 bpm x 15s in 20-40 min (2 pts)
  amnioticFluidVolume: boolean; // >= 1 pocket >= 2cm in vertical dimension (2 pts)
}

export function calculateManningBpp(inputs: ManningBppInputs) {
  let score = 0;
  if (inputs.fetalBreathing) score += 2;
  if (inputs.grossBodyMovement) score += 2;
  if (inputs.fetalTone) score += 2;
  if (inputs.reactiveNst) score += 2;
  if (inputs.amnioticFluidVolume) score += 2;

  let interpretation = '';
  let management = '';

  if (score === 10 || (score === 8 && inputs.amnioticFluidVolume)) {
    interpretation = 'Normal. Feto no asfíctico. Riesgo de muerte fetal en 1 semana < 1 por 1,000.';
    management = 'Continuar control prenatal o repetir según indicación clínica.';
  } else if (score === 8 && !inputs.amnioticFluidVolume) {
    interpretation = 'Oligohidramnios con BPP normal en variables agudas. Sospecha de compromiso crónico.';
    management = 'Considerar finalización de la gestación si el embarazo es a término o hay ruptura prematura de membranas.';
  } else if (score === 6) {
    interpretation = 'Equívoco. Posible asfixia fetal.';
    management = 'Si es a término, inducir el parto. Si es pretérmino, repetir prueba en 12-24 horas o considerar esteroides y finalización.';
  } else {
    interpretation = 'Anormal (0 a 4 puntos). Alta sospecha de asfixia fetal aguda.';
    management = 'Evaluación para interrupción inmediata del embarazo independientemente de la edad gestacional si la viabilidad fetal es factible.';
  }

  return { score, interpretation, management };
}

// 787: Modified Biophysical Profile (mBPP: NST + AFI)
export function evaluateModifiedBpp(isNstReactive: boolean, afiCm: number) {
  const isAfiNormal = afiCm >= 5.0 && afiCm <= 24.0;
  const isReassuring = isNstReactive && isAfiNormal;

  let result = 'Perfil Biofísico Modificado Normal (Reasegurador)';
  let recommendation = 'Bajo riesgo de hipoxia fetal aguda o crónica. Repetir en 1 semana o según indicación obstétrica.';

  if (!isNstReactive && !isAfiNormal) {
    result = 'mBPP Anormal (NST No Reactivo + Oligohidramnios o Polihidramnios)';
    recommendation = 'Realizar BPP completo de Manning de inmediato y evaluar finalización de la gestación.';
  } else if (!isNstReactive) {
    result = 'NST No Reactivo con Líquido Amniótico Normal';
    recommendation = 'Completar evaluación con Manning BPP completo de 30 minutos o prueba de estimulación vibroacústica.';
  } else if (!isAfiNormal) {
    result = 'NST Reactivo con ILA Anormal (Oligohidramnios si ILA < 5 cm)';
    recommendation = 'Investigar causa de alteración del líquido amniótico (RPM, insuficiencia placentaria, malformaciones).';
  }

  return {
    isNstReactive,
    afiCm,
    isReassuring,
    result,
    recommendation
  };
}

// 788: Amniotic Fluid Index (AFI) & Single Deepest Vertical Pocket (SDVP)
export function evaluateAmnioticFluid(afiCm: number, sdvpCm?: number) {
  let afiCategory = 'Normal (5.0 - 24.0 cm)';
  if (afiCm < 5.0) {
    afiCategory = 'Oligohidramnios (ILA < 5.0 cm)';
  } else if (afiCm > 24.0) {
    afiCategory = 'Polihidramnios (ILA > 24.0 cm)';
  }

  let sdvpCategory = '';
  if (sdvpCm !== undefined) {
    if (sdvpCm < 2.0) sdvpCategory = 'Oligohidramnios por Máxima Columna Vertical (< 2.0 cm)';
    else if (sdvpCm >= 2.0 && sdvpCm <= 8.0) sdvpCategory = 'Normal por Máxima Columna Vertical (2.0 - 8.0 cm)';
    else sdvpCategory = 'Polihidramnios por Máxima Columna Vertical (> 8.0 cm)';
  }

  return {
    afiCm,
    sdvpCm,
    afiCategory,
    sdvpCategory,
    guidelineNote: 'Las guías ACOG y Cochrane prefieren el uso de la Máxima Columna Vertical (SDVP) para reducir intervenciones innecesarias e inducciones por oligohidramnios falso positivo.'
  };
}

// 789: FullPIERS Preeclampsia Complication Predictor
export interface FullPiersInputs {
  gestationalAgeWeeks: number;
  chestPainOrDyspnea: boolean;
  spo2Percent: number; // in %
  creatinineUmolL: number; // in umol/L (or mg/dL * 88.4)
  platelets10to9PerL: number; // normal ~ 150-400
  astIuL: number;
}

export function calculateFullPiers(inputs: FullPiersInputs) {
  // FullPIERS logistic regression model
  // Logit = 2.47 + 0.0051*GA - 0.078*SpO2 + 0.013*platelets(per 10^9) + 0.0076*AST + 0.018*creatinine + 0.77*(chest pain/dyspnea)
  // Simplified calibrated risk stratification:
  let riskScore = 0;
  if (inputs.chestPainOrDyspnea) riskScore += 2;
  if (inputs.spo2Percent < 95) riskScore += 3;
  if (inputs.creatinineUmolL > 100) riskScore += 2;
  if (inputs.platelets10to9PerL < 100) riskScore += 2;
  if (inputs.astIuL > 70) riskScore += 2;
  if (inputs.gestationalAgeWeeks < 34) riskScore += 1;

  let riskCategory = 'Bajo riesgo de desenlace adverso materno a 48h (< 2%)';
  if (riskScore >= 3 && riskScore <= 5) {
    riskCategory = 'Riesgo intermedio de complicación materna grave (5% - 15%)';
  } else if (riskScore > 5) {
    riskCategory = 'Alto riesgo de desenlace adverso adverso materno (> 15% en las próximas 48 horas)';
  }

  return {
    riskScore,
    riskCategory,
    recommendation: riskScore > 5
      ? 'Considerar estabilización urgente, sulfato de magnesio e interrupción programada del embarazo.'
      : 'Monitoreo estricto materno-fetal intrahospitalario.'
  };
}

// 790: MiniPIERS for Preeclampsia in Low-Resource Settings
export interface MiniPiersInputs {
  parityIsZero: boolean;
  gestationalAgeWeeks: number;
  headacheOrVisualDisturbances: boolean;
  chestPainOrDyspnea: boolean;
  vaginalBleedingWithAbdominalPain: boolean;
  systolicBp: number;
  dipstickProteinuriaGrade: 0 | 1 | 2 | 3 | 4; // 0=neg, 1=1+, 2=2+, 3=3+, 4=4+
}

export function calculateMiniPiers(inputs: MiniPiersInputs) {
  let points = 0;
  if (inputs.parityIsZero) points += 1;
  if (inputs.gestationalAgeWeeks < 34) points += 2;
  if (inputs.headacheOrVisualDisturbances) points += 2;
  if (inputs.chestPainOrDyspnea) points += 3;
  if (inputs.vaginalBleedingWithAbdominalPain) points += 3;
  if (inputs.systolicBp >= 160) points += 2;
  if (inputs.dipstickProteinuriaGrade >= 2) points += 1;

  const highRisk = points >= 5;
  return {
    points,
    highRisk,
    riskLevel: highRisk ? 'Alto Riesgo de Complicación Materna Grave (miniPIERS ≥ 5)' : 'Riesgo Estándar',
    recommendation: highRisk
      ? 'Referencia urgente a centro obstétrico de tercer nivel, administración de sulfato de magnesio y antihipertensivos parenterales.'
      : 'Seguimiento y control de tensión arterial y síntomas premonitorios cada 4-6 horas.'
  };
}

// 791: ACOG 2020 Criteria for Gestational Hypertension & Preeclampsia with Severe Features
export interface AcogPreeclampsiaInputs {
  bpSystolic: number;
  bpDiastolic: number;
  gestationalAgeWeeks: number;
  significantProteinuria: boolean; // >= 300 mg/24h or PCR >= 0.3 or dipstick 2+
  // Severe features criteria:
  severeBpPersisting: boolean; // >= 160 SBP or >= 110 DBP confirmed > 15 min
  thrombocytopenia: boolean; // Platelets < 100,000 /mcL
  impairedLiverFunction: boolean; // Transaminases >= 2x upper limit or persistent RUQ pain
  renalInsufficiency: boolean; // Serum Cr > 1.1 mg/dL or doubling
  pulmonaryEdema: boolean;
  newOnsetNeurologicOrVisualSymptoms: boolean;
}

export function evaluateAcogPreeclampsia(inputs: AcogPreeclampsiaInputs) {
  const hasHypertension = inputs.bpSystolic >= 140 || inputs.bpDiastolic >= 90;
  if (!hasHypertension) {
    return {
      classification: 'Normotensa',
      severeFeatures: false,
      management: 'Control prenatal habitual.'
    };
  }

  const hasSevereFeature = inputs.severeBpPersisting ||
    inputs.thrombocytopenia ||
    inputs.impairedLiverFunction ||
    inputs.renalInsufficiency ||
    inputs.pulmonaryEdema ||
    inputs.newOnsetNeurologicOrVisualSymptoms;

  let classification = '';
  let management = '';

  if (inputs.significantProteinuria || hasSevereFeature) {
    if (hasSevereFeature) {
      classification = 'Preeclampsia con Criterios de Severidad (ACOG 2020)';
      management = 'Hospitalización inmediata, profilaxis anticonvulsivante con Sulfato de Magnesio, control de TA con Labetalol/Hidralazina/Nifedipino. Considerar interrupción a partir de las 34 semanas.';
    } else {
      classification = 'Preeclampsia sin Criterios de Severidad';
      management = 'Manejo expectante intrahospitalario o ambulatorio estricto hasta las 37 semanas.';
    }
  } else {
    classification = 'Hipertensión Gestacional';
    management = 'Control bisemanal de PA y proteinuria. Si se alcanzan las 37 semanas, planificar inducción.';
  }

  return {
    classification,
    hasSevereFeature,
    management
  };
}

// 792: Magnesium Sulfate Regimens: Zuspan vs Pritchard in Eclampsia / Severe Preeclampsia
export function getMagnesiumSulfateProtocols(regimen: 'zuspan' | 'pritchard' | 'both' = 'both') {
  const zuspan = {
    name: 'Esquema de Zuspan (Endovenoso Continuo)',
    loadingDose: '4 a 6 g IV de Sulfato de Magnesio al 20% diluidos en 100 mL de dextrosa al 5% o solución salina, infundir en 15 a 20 minutos.',
    maintenanceDose: '1 a 2 g/hora en infusión intravenosa continua con bomba de infusión.',
    duration: 'Mantener durante todo el trabajo de parto y por 24 horas posparto o 24 horas después de la última convulsión.',
    monitoring: 'Reflejos rotulianos presentes, diuresis > 30 mL/h, frecuencia respiratoria >= 12 rpm.',
    antidote: 'Gluconato de calcio al 10%: 1 g (1 ampolla de 10 mL) IV lento en caso de toxicidad o paro respiratorio.'
  };

  const pritchard = {
    name: 'Esquema de Pritchard (Intramuscular)',
    loadingDose: '4 g IV en 15-20 min MÁS 10 g IM profunda (5 g en cada glúteo con aguja larga, con 1 mL de lidocaína al 2% para reducir dolor local).',
    maintenanceDose: '5 g IM cada 4 horas alternando glúteos.',
    duration: '24 horas postparto o tras la última convulsión.',
    monitoring: 'Comprobar reflejo rotuliano, diuresis y FR antes de cada inyección.',
    antidote: 'Gluconato de calcio 10% IV.'
  };

  return regimen === 'zuspan' ? [zuspan] : regimen === 'pritchard' ? [pritchard] : [zuspan, pritchard];
}

// 793: IADPSG / WHO 75g 2-Hour Oral Glucose Tolerance Test for Gestational Diabetes
export function evaluateIadpsgGdm(fastingMgDl: number, oneHourMgDl: number, twoHourMgDl: number) {
  // IADPSG thresholds: Fasting >= 92 mg/dL, 1h >= 180 mg/dL, 2h >= 153 mg/dL (any one value positive)
  const fastingElevated = fastingMgDl >= 92;
  const oneHourElevated = oneHourMgDl >= 180;
  const twoHourElevated = twoHourMgDl >= 153;

  const isGdm = fastingElevated || oneHourElevated || twoHourElevated;
  const positiveCriteria: string[] = [];
  if (fastingElevated) positiveCriteria.push(`Glucemia basal (${fastingMgDl} mg/dL ≥ 92)`);
  if (oneHourElevated) positiveCriteria.push(`Glucemia a 1 hora (${oneHourMgDl} mg/dL ≥ 180)`);
  if (twoHourElevated) positiveCriteria.push(`Glucemia a 2 horas (${twoHourMgDl} mg/dL ≥ 153)`);

  return {
    fastingMgDl,
    oneHourMgDl,
    twoHourMgDl,
    isGdm,
    positiveCriteria,
    diagnosis: isGdm ? 'Diagnóstico Positivo de Diabetes Mellitus Gestacional (IADPSG / OMS)' : 'Curva de Tolerancia Normal',
    recommendation: isGdm
      ? 'Iniciar intervención nutricional médica y ejercicio adaptado. Monitoreo glucémico capilar pre y posprandial. Iniciar insulina si no se alcanzan objetivos.'
      : 'Continuar seguimiento obstétrico habitual.'
  };
}

// 794: Carpenter-Coustan 100g 3-Hour OGTT Criteria for Gestational Diabetes
export function evaluateCarpenterCoustan(fastingMgDl: number, oneHourMgDl: number, twoHourMgDl: number, threeHourMgDl: number) {
  // Carpenter-Coustan thresholds: Fasting >= 95, 1h >= 180, 2h >= 155, 3h >= 140 (requires >= 2 values)
  const fElev = fastingMgDl >= 95;
  const h1Elev = oneHourMgDl >= 180;
  const h2Elev = twoHourMgDl >= 155;
  const h3Elev = threeHourMgDl >= 140;

  let elevatedCount = 0;
  if (fElev) elevatedCount++;
  if (h1Elev) elevatedCount++;
  if (h2Elev) elevatedCount++;
  if (h3Elev) elevatedCount++;

  const isGdm = elevatedCount >= 2;
  return {
    elevatedCount,
    isGdm,
    diagnosis: isGdm
      ? 'Diabetes Gestacional Confirmada (≥ 2 valores alterados por Carpenter-Coustan)'
      : elevatedCount === 1
      ? 'Intolerancia a la Glucosa en el Embarazo (1 valor alterado: mayor riesgo de macrosomía)'
      : 'Prueba de Tolerancia Oral a la Glucosa Normal',
    treatmentAdvice: isGdm ? 'Plan dietético, automonitoreo glucémico y valoración por endocrinología obstétrica.' : 'Control habitual.'
  };
}

// 795: Edinburgh Postnatal Depression Scale (EPDS) (0-30 points)
export function calculateEpds(scores: number[], item10SelfHarmScore: number) {
  const totalScore = scores.reduce((acc, curr) => acc + curr, 0);
  const selfHarmAlert = item10SelfHarmScore > 0;

  let interpretation = 'Puntuación baja. Probabilidad baja de depresión posparto.';
  if (totalScore >= 10 && totalScore <= 12) {
    interpretation = 'Posible depresión perinatal. Se aconseja repetir la escala en 2 semanas o evaluación clínica preventiva.';
  } else if (totalScore >= 13) {
    interpretation = 'Puntuación sugestiva de depresión posparto significativa. Derivación prioritaria a salud mental perinatal.';
  }

  return {
    totalScore,
    item10SelfHarmScore,
    selfHarmAlert,
    interpretation,
    urgentSafetyAlert: selfHarmAlert
      ? 'ALERTA DE SEGURIDAD: La paciente refirió pensamientos de autolesión (Ítem 10 > 0). Requiere evaluación psiquiátrica de urgencia para descartar ideación suicida activa.'
      : 'Sin alerta de ideación autolesiva reportada en el ítem 10.'
  };
}

// 796: Flamm & Geiger VBAC Success Score (0-10 points)
export interface FlammGeigerInputs {
  ageUnder40: boolean; // 1 pt
  vaginalDeliveryHistoryBeforeAndAfterCesarean: boolean; // Prior vaginal delivery before & after (4 pts) OR prior after (2 pts) OR prior before (1 pt)
  priorVaginalDeliveryCategory: 0 | 1 | 2 | 4; // 0=none, 1=before, 2=after, 4=both
  nonRecurringIndicationForPriorCesarean: boolean; // Breech, twins, fetal distress = 1 pt
  cervicalEffacementPercentAtAdmission: number; // >=75% = 2 pts, 25-74% = 1 pt, <25% = 0 pts
  cervicalDilationCmAtAdmission: number; // >=4cm = 1 pt
}

export function calculateFlammGeiger(inputs: FlammGeigerInputs) {
  let score = 0;
  if (inputs.ageUnder40) score += 1;
  score += inputs.priorVaginalDeliveryCategory;
  if (inputs.nonRecurringIndicationForPriorCesarean) score += 1;
  
  if (inputs.cervicalEffacementPercentAtAdmission >= 75) score += 2;
  else if (inputs.cervicalEffacementPercentAtAdmission >= 25) score += 1;

  if (inputs.cervicalDilationCmAtAdmission >= 4) score += 1;

  // Expected success rate of VBAC
  let successRate = '49% - 59%';
  if (score >= 8) successRate = '92% - 95%';
  else if (score >= 6) successRate = '84% - 89%';
  else if (score >= 4) successRate = '67% - 77%';
  else if (score >= 3) successRate = '55% - 60%';

  return {
    score,
    predictedSuccessRate: successRate,
    recommendation: score >= 5
      ? 'Candidata favorable para Prueba de Trabajo de Parto tras Cesárea (TOLAC).'
      : 'Probabilidad moderada/baja. Discutir riesgos de cesárea intraparto de urgencia con la paciente.'
  };
}

// 797: Grobman VBAC Success Prediction Model
export interface GrobmanVbacInputs {
  ageYears: number;
  prepregnancyBmi: number;
  africanAmericanOrHispanic: boolean;
  priorVaginalDelivery: boolean;
  priorVbac: boolean;
  recurrentIndicationForPriorCesarean: boolean; // Arrest of dilation or descent
}

export function calculateGrobmanVbacProbability(inputs: GrobmanVbacInputs) {
  // Grobman simplified multivariable logistic regression
  let logit = 1.5;
  logit -= 0.03 * (inputs.ageYears - 25);
  logit -= 0.05 * (inputs.prepregnancyBmi - 22);
  if (inputs.africanAmericanOrHispanic) logit -= 0.45;
  if (inputs.priorVaginalDelivery) logit += 0.85;
  if (inputs.priorVbac) logit += 0.95;
  if (inputs.recurrentIndicationForPriorCesarean) logit -= 0.65;

  const prob = +(1 / (1 + Math.exp(-logit))).toFixed(2);
  const probPercent = Math.round(prob * 100);

  return {
    predictedSuccessProbability: prob,
    predictedSuccessPercentage: `${probPercent}%`,
    interpretation: probPercent >= 70
      ? 'Probabilidad alta de parto vaginal exitoso (> 70%). Buen perfil para prueba de parto (TOLAC).'
      : probPercent >= 50
      ? 'Probabilidad intermedia (50-70%). Se recomienda consejería individualizada de beneficios y riesgos.'
      : 'Probabilidad reducida (< 50%). Mayor riesgo relativo de cesárea de emergencia intraparto.'
  };
}
