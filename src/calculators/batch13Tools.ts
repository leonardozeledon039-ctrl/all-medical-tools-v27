/**
 * Batch 13 Calculation Engines: Hematology, Thrombosis, Transfusion & Lymphoma (Tools 673 - 697)
 * Evidence-based clinical calculators and scoring systems:
 * - Time to First Antibiotic Dose in Septic Shock & Mortality Risk
 * - Giannella Carbapenem-Resistant Enterobacterales (CRE) Prediction Score
 * - Eron Classification for Cellulitis & Soft Tissue Infection Severity
 * - Amphotericin B Nephrotoxicity Risk Calculator
 * - 4Ts Score for Heparin-Induced Thrombocytopenia (HIT)
 * - Padua Prediction Score for VTE in Hospitalized Medical Patients
 * - Caprini Score for Venous Thromboembolism in Surgical Patients
 * - IMPROVE VTE Risk Score for Hospitalized Medical Patients
 * - IMPROVE Bleeding Risk Score for Hospitalized Patients
 * - Corrected Count Increment (CCI) for Platelet Transfusion Refractoriness
 * - Nadler's Formula for Total Blood Volume Estimation
 * - Pediatric Total Blood Volume by Age Group
 * - Pediatric Packed Red Blood Cell Transfusion Volume
 * - Transferrin Saturation Percentage (TSAT / IST %)
 * - Green & King Index for Thalassemia Trait vs Iron Deficiency
 * - Srivastava Index for Microcytic Anemia
 * - Shine & Lal Index for Beta-Thalassemia Trait
 * - Reticulocyte Production Index (RPI / IPR)
 * - Absolute Lymphocyte Count (ALC / RAL)
 * - Absolute Eosinophil Count (AEC / RAE)
 * - Revised IPSS (IPSS-R) for Myelodysplastic Syndromes (MDS 2012)
 * - Dynamic IPSS (DIPSS) for Primary Myelofibrosis
 * - MIPI Score for Mantle Cell Lymphoma
 * - Hasenclever International Prognostic Score (IPS) for Hodgkin Lymphoma
 * - FLIPI Score for Follicular Lymphoma
 */

// ==========================================
// 673: Time to Antibiotic in Septic Shock & Mortality
// ==========================================
export interface SepticShockAntibioticTimeInput {
  delayHoursAfterShockOnset: number;
}

export interface SepticShockAntibioticTimeResult {
  relativeMortalityIncreasePercent: number;
  recommendation: string;
}

export function calculateSepticShockAntibioticDelay(input: SepticShockAntibioticTimeInput): SepticShockAntibioticTimeResult {
  // Kumar et al. (Crit Care Med 2006): each hour of delay in the first 6 hours increases mortality by ~7.6%
  const hours = Math.max(0, input.delayHoursAfterShockOnset);
  const relativeMortalityIncreasePercent = Number((hours * 7.6).toFixed(1));

  return {
    relativeMortalityIncreasePercent,
    recommendation:
      hours <= 1
        ? 'Excelente cumplimiento del paquete de la primera hora (Hour-1 bundle). Mayor probabilidad de supervivencia.'
        : `Retraso de ${hours} hora(s): incremento acumulado de mortalidad de aproximadamente ${relativeMortalityIncreasePercent}%. Prioridad máxima para administración inmediata de antibióticos de amplio espectro.`
  };
}

// ==========================================
// 674: Giannella CRE Prediction Score
// ==========================================
export interface GiannellaCreInput {
  creColonizationSite: 'none' | 'rectal_only' | 'multiple_sites'; // 0, 4, 9 pts
  icuAdmission: boolean; // 3 pts
  priorBroadSpectrumAntibiotics: boolean; // 3 pts
  invasiveDevices: boolean; // 3 pts
}

export interface GiannellaCreResult {
  score: number;
  riskClass: 'Bajo riesgo (< 6 pts)' | 'Riesgo moderado (6-11 pts)' | 'Alto riesgo (≥ 12 pts)';
  creInfectionRiskEstimate: string;
}

export function calculateGiannellaCre(input: GiannellaCreInput): GiannellaCreResult {
  let score = 0;
  if (input.creColonizationSite === 'rectal_only') score += 4;
  else if (input.creColonizationSite === 'multiple_sites') score += 9;

  if (input.icuAdmission) score += 3;
  if (input.priorBroadSpectrumAntibiotics) score += 3;
  if (input.invasiveDevices) score += 3;

  let riskClass: GiannellaCreResult['riskClass'];
  let creInfectionRiskEstimate = '';

  if (score < 6) {
    riskClass = 'Bajo riesgo (< 6 pts)';
    creInfectionRiskEstimate = '< 5% de riesgo de infección invasiva por CRE';
  } else if (score <= 11) {
    riskClass = 'Riesgo moderado (6-11 pts)';
    creInfectionRiskEstimate = '15% a 25% de riesgo de infección invasiva por CRE';
  } else {
    riskClass = 'Alto riesgo (≥ 12 pts)';
    creInfectionRiskEstimate = '> 50% de probabilidad de infección bacteriana por CRE resistente';
  }

  return { score, riskClass, creInfectionRiskEstimate };
}

// ==========================================
// 675: Eron Classification for Cellulitis Severity
// ==========================================
export type EronClass = 1 | 2 | 3 | 4;

export interface EronResult {
  eronClass: EronClass;
  title: string;
  clinicalFeatures: string;
  recommendedSetting: string;
}

export function evaluateEronClassification(eronClass: EronClass): EronResult {
  const map: Record<EronClass, EronResult> = {
    1: {
      eronClass: 1,
      title: 'Clase I de Eron',
      clinicalFeatures: 'Sin signos de toxicidad sistémica, sin comorbilidades inestables.',
      recommendedSetting: 'Tratamiento antibiótico oral en régimen ambulatorio (ej. Cefalexina o Cloxacilina).'
    },
    2: {
      eronClass: 2,
      title: 'Clase II de Eron',
      clinicalFeatures: 'Toxicidad sistémica leve o comorbilidades no controladas (obesidad mórbida, diabetes, insuficiencia venosa severa).',
      recommendedSetting: 'Manejo ambulatorio supervisado con antibióticos orales/parenterales o corta estancia en observación.'
    },
    3: {
      eronClass: 3,
      title: 'Clase III de Eron',
      clinicalFeatures: 'Toxicidad sistémica evidente (fiebre alta, taquicardia, hipotensión limítrofe) o infección rápidamente progresiva.',
      recommendedSetting: 'Ingreso hospitalario obligado para antibioticoterapia intravenosa (ej. Cefazolina, Ceftriaxona o Vancomicina).'
    },
    4: {
      eronClass: 4,
      title: 'Clase IV de Eron',
      clinicalFeatures: 'Shock séptico, infección necrotizante profunda o fallo orgánico agudo.',
      recommendedSetting: 'Emergencia quirúrgica y traslado a UCI. Exploración quirúrgica urgente y cobertura antibiótica de amplio espectro.'
    }
  };
  return map[eronClass];
}

// ==========================================
// 676: Amphotericin B Nephrotoxicity Risk
// ==========================================
export interface AmphotericinNephrotoxicityInput {
  formulation: 'deoxycholate' | 'lipid_complex_or_liposomal';
  baselineCreatinineMgDl: number;
  concomitantNephrotoxicsCount: number; // e.g. Aminoglycosides, Vancomycin, Cyclosporine, NSAIDs
  dailyDoseMgKg: number;
}

export interface AmphotericinNephrotoxicityResult {
  estimatedAkiRiskPercent: number;
  recommendations: string;
}

export function calculateAmphotericinNephrotoxicity(input: AmphotericinNephrotoxicityInput): AmphotericinNephrotoxicityResult {
  let baseRisk = input.formulation === 'deoxycholate' ? 35 : 12;

  if (input.baselineCreatinineMgDl > 1.2) baseRisk += 15;
  baseRisk += input.concomitantNephrotoxicsCount * 10;
  if (input.dailyDoseMgKg > 1.0 && input.formulation === 'deoxycholate') baseRisk += 20;

  const estimatedAkiRiskPercent = Math.min(95, baseRisk);

  return {
    estimatedAkiRiskPercent,
    recommendations:
      input.formulation === 'deoxycholate'
        ? 'Alto riesgo de nefrotoxicidad con Desoxicolato. Prehidratación con 500-1000 mL de Solución Salina 0.9% previa a la infusión, suplementar potasio y magnesio, y priorizar cambio a formulación liposomal.'
        : 'Formulación liposomal con perfil de nefrotoxicidad significativamente menor. Monitorizar función renal y electrolitos 2-3 veces por semana.'
  };
}

// ==========================================
// 677: 4Ts Score for Heparin-Induced Thrombocytopenia (HIT)
// ==========================================
export interface FourTsInput {
  thrombocytopenia: 0 | 1 | 2; // >50% drop or nadir >=20k (2 pts), 30-50% drop or nadir 10-19k (1 pt), <30% drop or nadir <10k (0 pt)
  timing: 0 | 1 | 2; // Days 5-10 or <=1 day with heparin within 30 days (2 pts), >10 days or <=1 day with heparin 30-100 days (1 pt), <4 days without recent exposure (0 pt)
  thrombosis: 0 | 1 | 2; // New thrombosis/skin necrosis/acute reaction (2 pts), Progressive or recurrent (1 pt), None (0 pt)
  otherCauses: 0 | 1 | 2; // None apparent (2 pts), Possible (1 pt), Definite (0 pt)
}

export interface FourTsResult {
  score: number;
  probability: 'Baja probabilidad (0-3 pts)' | 'Probabilidad intermedia (4-5 pts)' | 'Alta probabilidad (6-8 pts)';
  hitRiskPercent: string;
  recommendation: string;
}

export function calculateFourTs(input: FourTsInput): FourTsResult {
  const score = input.thrombocytopenia + input.timing + input.thrombosis + input.otherCauses;

  let probability: FourTsResult['probability'];
  let hitRiskPercent = '';
  let recommendation = '';

  if (score <= 3) {
    probability = 'Baja probabilidad (0-3 pts)';
    hitRiskPercent = '< 1% de probabilidad de TIH confirmada (VPN > 99%)';
    recommendation = 'Se puede continuar la heparina con seguridad; no se requieren pruebas de anticuerpos anti-PF4/heparina rutinarias.';
  } else if (score <= 5) {
    probability = 'Probabilidad intermedia (4-5 pts)';
    hitRiskPercent = '~10% a 14% de probabilidad de TIH';
    recommendation = 'Suspender inmediatamente toda exposición a heparina. Iniciar anticoagulante alternativo no heparínico (Argatrobán, Fondaparinux o Bivalirudina). Solicitar inmunoensayo anti-PF4.';
  } else {
    probability = 'Alta probabilidad (6-8 pts)';
    hitRiskPercent = '> 50% a 65% de probabilidad de TIH confirmada';
    recommendation = 'Suspender de urgencia toda heparina (incluyendo lavados de vías). Iniciar anticoagulación no heparínica a dosis terapéuticas completas. Solicitar ELISA anti-PF4 y test funcional (SRA). Realizar ecografía Doppler bilateral de miembros inferiores por alto riesgo de trombosis silente.';
  }

  return { score, probability, hitRiskPercent, recommendation };
}

// ==========================================
// 678: Padua Prediction Score for VTE in Medical Patients
// ==========================================
export interface PaduaInput {
  activeCancer: boolean; // 3 pts
  previousVte: boolean; // 3 pts
  reducedMobility: boolean; // 3 pts (bed rest >= 3 days)
  knownThrombophilia: boolean; // 3 pts
  recentTraumaOrSurgery: boolean; // 2 pts (<= 1 month)
  age70OrOlder: boolean; // 1 pt
  heartOrRespiratoryFailure: boolean; // 1 pt
  acuteMyocardialInfarctionOrStroke: boolean; // 1 pt
  acuteInfectionOrRheumatologicDisorder: boolean; // 1 pt
  obesityBmi30OrMore: boolean; // 1 pt
  ongoingHormoneTreatment: boolean; // 1 pt
}

export interface PaduaResult {
  score: number;
  highRisk: boolean;
  recommendation: string;
}

export function calculatePadua(input: PaduaInput): PaduaResult {
  let score = 0;
  if (input.activeCancer) score += 3;
  if (input.previousVte) score += 3;
  if (input.reducedMobility) score += 3;
  if (input.knownThrombophilia) score += 3;
  if (input.recentTraumaOrSurgery) score += 2;
  if (input.age70OrOlder) score += 1;
  if (input.heartOrRespiratoryFailure) score += 1;
  if (input.acuteMyocardialInfarctionOrStroke) score += 1;
  if (input.acuteInfectionOrRheumatologicDisorder) score += 1;
  if (input.obesityBmi30OrMore) score += 1;
  if (input.ongoingHormoneTreatment) score += 1;

  const highRisk = score >= 4;

  return {
    score,
    highRisk,
    recommendation: highRisk
      ? 'Score de Padua ≥ 4: Paciente médico de ALTO RIESGO de ETV (11% de eventos trombóticos sin profilaxis). Indicada tromboprofilaxis farmacológica con HBPM (Enoxaparina 40 mg/día) o Fondaparinux, salvo contraindicación de sangrado.'
      : 'Score de Padua < 4: Paciente médico de BAJO RIESGO de ETV (<0.3% de eventos). No se recomienda tromboprofilaxis farmacológica rutinaria; estimular deambulación precoz.'
  };
}

// ==========================================
// 679: Caprini Score for VTE in Surgical Patients
// ==========================================
export interface CapriniInput {
  onePointFactorsCount: number; // Age 41-60, minor surgery, BMI>25, swollen legs, varicose veins, oral contraceptives, etc.
  twoPointFactorsCount: number; // Age 61-74, major open surgery (>45 min), arthroscopic surgery, central line, etc.
  threePointFactorsCount: number; // Age >=75, history of VTE, family history of VTE, Factor V Leiden, etc.
  fivePointFactorsCount: number; // Stroke (<1 mo), elective arthroplasty, hip/pelvis/leg fracture (<1 mo), acute spinal cord injury, etc.
}

export interface CapriniResult {
  score: number;
  riskCategory: 'Muy bajo (0 pts)' | 'Bajo (1-2 pts)' | 'Moderado (3-4 pts)' | 'Alto (≥5 pts)';
  vteIncidenceWithoutProphylaxis: string;
  recommendation: string;
}

export function calculateCaprini(input: CapriniInput): CapriniResult {
  const score =
    input.onePointFactorsCount * 1 +
    input.twoPointFactorsCount * 2 +
    input.threePointFactorsCount * 3 +
    input.fivePointFactorsCount * 5;

  let riskCategory: CapriniResult['riskCategory'];
  let vteIncidenceWithoutProphylaxis = '';
  let recommendation = '';

  if (score === 0) {
    riskCategory = 'Muy bajo (0 pts)';
    vteIncidenceWithoutProphylaxis = '< 0.5%';
    recommendation = 'Deambulación temprana y frecuente. Sin necesidad de profilaxis mecánica ni farmacológica.';
  } else if (score <= 2) {
    riskCategory = 'Bajo (1-2 pts)';
    vteIncidenceWithoutProphylaxis = '1.5%';
    recommendation = 'Profilaxis mecánica (compresión neumática intermitente o medias de compresión graduada).';
  } else if (score <= 4) {
    riskCategory = 'Moderado (3-4 pts)';
    vteIncidenceWithoutProphylaxis = '3.0%';
    recommendation = 'Tromboprofilaxis farmacológica con HBPM o heparina no fraccionada (HNF) + profilaxis mecánica.';
  } else {
    riskCategory = 'Alto (≥5 pts)';
    vteIncidenceWithoutProphylaxis = '> 6.0% (hasta 10-18% en cirugías ortopédicas/oncológicas mayores)';
    recommendation = 'Tromboprofilaxis combinada: farmacológica con HBPM + compresión neumática intermitente. Considerar extensión de profilaxis post-alta (hasta 4 semanas en cirugía oncológica abdominal o artroplastia).';
  }

  return { score, riskCategory, vteIncidenceWithoutProphylaxis, recommendation };
}

// ==========================================
// 680: IMPROVE VTE Risk Score
// ==========================================
export interface ImproveVteInput {
  priorVte: boolean; // 3 pts
  knownThrombophilia: boolean; // 2 pts
  lowerLimbParalysis: boolean; // 2 pts
  activeCancer: boolean; // 2 pts
  immobilizedOver7Days: boolean; // 1 pt
  icuOrCcuStay: boolean; // 1 pt
  age60OrOlder: boolean; // 1 pt
}

export interface ImproveVteResult {
  score: number;
  highRisk: boolean;
  vteRatePercent: string;
}

export function calculateImproveVte(input: ImproveVteInput): ImproveVteResult {
  let score = 0;
  if (input.priorVte) score += 3;
  if (input.knownThrombophilia) score += 2;
  if (input.lowerLimbParalysis) score += 2;
  if (input.activeCancer) score += 2;
  if (input.immobilizedOver7Days) score += 1;
  if (input.icuOrCcuStay) score += 1;
  if (input.age60OrOlder) score += 1;

  const highRisk = score >= 2;

  return {
    score,
    highRisk,
    vteRatePercent: highRisk ? '≥ 2.0% a 90 días (candidato a tromboprofilaxis)' : '< 1.0% a 90 días'
  };
}

// ==========================================
// 681: IMPROVE Bleeding Risk Score
// ==========================================
export interface ImproveBleedInput {
  activeGastroduodenalUlcer: boolean; // 4.5 pts
  bleedingInPrior3Months: boolean; // 4.0 pts
  plateletsUnder50k: boolean; // 4.0 pts
  age85OrOlder: boolean; // 3.5 pts
  hepaticFailureInrOver15: boolean; // 2.5 pts
  severeRenalFailureGfrUnder30: boolean; // 2.5 pts
  icuStay: boolean; // 2.5 pts
  centralVenousCatheter: boolean; // 2.0 pts
  rheumaticDisease: boolean; // 2.0 pts
  activeCancer: boolean; // 2.0 pts
  age40To84: boolean; // 1.5 pts
  maleSex: boolean; // 1.0 pt
  moderateRenalFailureGfr30To59: boolean; // 1.0 pt
}

export interface ImproveBleedResult {
  score: number;
  highBleedingRisk: boolean;
  incidenceMajorBleed: string;
  recommendation: string;
}

export function calculateImproveBleed(input: ImproveBleedInput): ImproveBleedResult {
  let score = 0;
  if (input.activeGastroduodenalUlcer) score += 4.5;
  if (input.bleedingInPrior3Months) score += 4.0;
  if (input.plateletsUnder50k) score += 4.0;
  if (input.age85OrOlder) score += 3.5;
  if (input.hepaticFailureInrOver15) score += 2.5;
  if (input.severeRenalFailureGfrUnder30) score += 2.5;
  if (input.icuStay) score += 2.5;
  if (input.centralVenousCatheter) score += 2.0;
  if (input.rheumaticDisease) score += 2.0;
  if (input.activeCancer) score += 2.0;
  if (input.age40To84 && !input.age85OrOlder) score += 1.5;
  if (input.maleSex) score += 1.0;
  if (input.moderateRenalFailureGfr30To59 && !input.severeRenalFailureGfrUnder30) score += 1.0;

  score = Number(score.toFixed(1));
  const highBleedingRisk = score >= 7.0;

  return {
    score,
    highBleedingRisk,
    incidenceMajorBleed: highBleedingRisk ? '> 4% a 14 días' : '< 1% a 14 días',
    recommendation: highBleedingRisk
      ? 'Score de sangrado IMPROVE ≥ 7.0: Alto riesgo de hemorragia mayor. Se recomienda preferir tromboprofilaxis mecánica en lugar de anticoagulación farmacológica mientras persistan factores de riesgo hemorrágico.'
      : 'Score de sangrado IMPROVE < 7.0: Bajo riesgo de hemorragia. No contraindica tromboprofilaxis farmacológica si el riesgo trombótico lo requiere.'
  };
}

// ==========================================
// 682: Corrected Count Increment (CCI) for Platelets
// ==========================================
export interface CciInput {
  postTransfusionPlatelets: number; // /uL (at 1h or 24h)
  preTransfusionPlatelets: number; // /uL
  bodySurfaceAreaM2: number; // m2
  plateletsTransfused10E11: number; // x 10^11 (typical apheresis pool is ~3.0 x 10^11)
  timePostTransfusion: '1_hour' | '24_hours';
}

export interface CciResult {
  cci: number;
  isRefractory: boolean;
  interpretation: string;
}

export function calculateCci(input: CciInput): CciResult {
  const deltaPlt = Math.max(0, input.postTransfusionPlatelets - input.preTransfusionPlatelets);
  const cci = Math.round((deltaPlt * input.bodySurfaceAreaM2) / Math.max(0.5, input.plateletsTransfused10E11));

  const cutoff = input.timePostTransfusion === '1_hour' ? 7500 : 4500;
  const isRefractory = cci < cutoff;

  return {
    cci,
    isRefractory,
    interpretation: isRefractory
      ? `CCI = ${cci} (< ${cutoff} a las ${input.timePostTransfusion === '1_hour' ? '1h' : '24h'}). Indica REFRACTARIEDAD PLAQUETARIA. Si ocurre a la 1h sugiere causa inmune (Aloanticuerpos anti-HLA o anti-HPA); si ocurre a las 24h con 1h normal sugiere consumo periférico (esplenomegalia, sepsis, CID, fiebre).`
      : `CCI = ${cci} (≥ ${cutoff}). Respuesta transfusional plaquetaria satisfactoria y adecuada.`
  };
}

// ==========================================
// 683: Nadler's Formula for Total Blood Volume
// ==========================================
export interface NadlerInput {
  gender: 'male' | 'female';
  heightMeters: number;
  weightKg: number;
}

export interface NadlerResult {
  bloodVolumeLiters: number;
  bloodVolumeMlPerKg: number;
}

export function calculateNadler(input: NadlerInput): NadlerResult {
  // Nadler:
  // Male: 0.3669 * H^3 + 0.03219 * W + 0.6041
  // Female: 0.3561 * H^3 + 0.03308 * W + 0.1833
  const h3 = Math.pow(input.heightMeters, 3);
  let vol = 0;

  if (input.gender === 'male') {
    vol = 0.3669 * h3 + 0.03219 * input.weightKg + 0.6041;
  } else {
    vol = 0.3561 * h3 + 0.03308 * input.weightKg + 0.1833;
  }

  const bloodVolumeLiters = Number(vol.toFixed(2));
  const bloodVolumeMlPerKg = Number(((bloodVolumeLiters * 1000) / input.weightKg).toFixed(1));

  return { bloodVolumeLiters, bloodVolumeMlPerKg };
}

// ==========================================
// 684: Pediatric Total Blood Volume by Age Group
// ==========================================
export type PediatricAgeGroup =
  | 'premature_neonate'
  | 'term_neonate'
  | 'infant_3_to_12_months'
  | 'child_over_1_year'
  | 'adolescent';

export interface PediatricBloodVolumeInput {
  weightKg: number;
  ageGroup: PediatricAgeGroup;
}

export interface PediatricBloodVolumeResult {
  mlPerKgEstimate: number;
  totalVolumeMl: number;
  description: string;
}

export function calculatePediatricBloodVolume(input: PediatricBloodVolumeInput): PediatricBloodVolumeResult {
  const map: Record<PediatricAgeGroup, { mlPerKg: number; desc: string }> = {
    premature_neonate: { mlPerKg: 95, desc: 'Recién nacido pretérmino (90-100 mL/kg)' },
    term_neonate: { mlPerKg: 85, desc: 'Recién nacido a término (80-90 mL/kg)' },
    infant_3_to_12_months: { mlPerKg: 75, desc: 'Lactante 3 a 12 meses (75-80 mL/kg)' },
    child_over_1_year: { mlPerKg: 70, desc: 'Niño mayor de 1 año (70-75 mL/kg)' },
    adolescent: { mlPerKg: 65, desc: 'Adolescente (65-70 mL/kg)' }
  };

  const selected = map[input.ageGroup];
  const totalVolumeMl = Math.round(input.weightKg * selected.mlPerKg);

  return {
    mlPerKgEstimate: selected.mlPerKg,
    totalVolumeMl,
    description: selected.desc
  };
}

// ==========================================
// 685: Pediatric Packed Red Blood Cell Transfusion Volume
// ==========================================
export interface PediatricPrbcTransfusionInput {
  weightKg: number;
  currentHemoglobinGDl: number;
  targetHemoglobinGDl: number;
}

export interface PediatricPrbcTransfusionResult {
  recommendedVolumeMl: number;
  maxSingleInfusionVolumeMl: number;
  expectedHbIncreaseGDl: number;
  infusionRateAdvice: string;
}

export function calculatePediatricPrbcTransfusion(input: PediatricPrbcTransfusionInput): PediatricPrbcTransfusionResult {
  // Standard pediatric formula: Volume (mL) = Weight (kg) * (Target Hb - Current Hb) * 3
  const deltaHb = Math.max(0, input.targetHemoglobinGDl - input.currentHemoglobinGDl);
  const recommendedVolumeMl = Math.round(input.weightKg * deltaHb * 3);
  const maxSingleInfusionVolumeMl = Math.round(input.weightKg * 15); // max 15 mL/kg per single transfusion

  return {
    recommendedVolumeMl: Math.min(recommendedVolumeMl, maxSingleInfusionVolumeMl),
    maxSingleInfusionVolumeMl,
    expectedHbIncreaseGDl: deltaHb,
    infusionRateAdvice:
      'Administrar a 2-5 mL/kg/hora durante 2 a 4 horas. En pacientes hemodinámicamente inestables o con sobrecarga, transfundir en alícuotas de 5-10 mL/kg con Furosemida 1 mg/kg.'
  };
}

// ==========================================
// 686: Transferrin Saturation Percentage (TSAT / IST %)
// ==========================================
export interface TsatInput {
  serumIronUgDl: number; // Hierro sérico (ug/dL)
  tibcUgDl: number; // Capacidad total de fijación de hierro (TIBC ug/dL)
}

export interface TsatResult {
  tsatPercent: number;
  status: 'Ferropenia profunda (< 16-20%)' | 'Normal (20-45%)' | 'Sobrecarga de hierro / Hemocromatosis (> 45-50%)';
  clinicalInterpretation: string;
}

export function calculateTsat(input: TsatInput): TsatResult {
  const tsatPercent = Number(((input.serumIronUgDl / Math.max(1, input.tibcUgDl)) * 100).toFixed(1));

  let status: TsatResult['status'];
  let clinicalInterpretation = '';

  if (tsatPercent < 20) {
    status = 'Ferropenia profunda (< 16-20%)';
    clinicalInterpretation =
      'Saturación de transferrina baja. Indica déficit funcional o absoluto de hierro. En insuficiencia cardíaca y enfermedad renal crónica, un IST < 20% justifica hierro intravenoso incluso con ferritina hasta 300-500 ng/mL.';
  } else if (tsatPercent > 45) {
    status = 'Sobrecarga de hierro / Hemocromatosis (> 45-50%)';
    clinicalInterpretation =
      'Saturación de transferrina marcadamente elevada. Alta sospecha de hemocromatosis hereditaria (gen HFE C282Y) o sobrecarga secundaria transfusional.';
  } else {
    status = 'Normal (20-45%)';
    clinicalInterpretation = 'Saturación de transferrina dentro del rango fisiológico normal.';
  }

  return { tsatPercent, status, clinicalInterpretation };
}

// ==========================================
// 687: Green & King Index for Thalassemia vs Iron Deficiency
// ==========================================
export interface GreenKingInput {
  mcvFl: number; // fL
  rdwPercent: number; // %
  hemoglobinGDl: number; // g/dL
}

export interface GreenKingResult {
  index: number;
  suggests: 'Rasgo Talasémico (< 65)' | 'Zona indeterminada (65 - 72)' | 'Anemia Ferropénica (> 72)';
  interpretation: string;
}

export function calculateGreenKing(input: GreenKingInput): GreenKingResult {
  // Green & King = (MCV^2 * RDW) / (Hb * 100)
  const index = Number(((Math.pow(input.mcvFl, 2) * input.rdwPercent) / (input.hemoglobinGDl * 100)).toFixed(1));

  let suggests: GreenKingResult['suggests'];
  let interpretation = '';

  if (index < 65) {
    suggests = 'Rasgo Talasémico (< 65)';
    interpretation = 'Índice de Green & King < 65: Sugestivo de rasgo de talasemia menor (microcitosis homogénea con RDW relativamente conservado). Solicitar electroforesis de hemoglobina / HPLC.';
  } else if (index > 72) {
    suggests = 'Anemia Ferropénica (> 72)';
    interpretation = 'Índice de Green & King > 72: Altamente sugestivo de déficit de hierro (anisocitosis marcada con RDW elevado). Solicitar cinética de hierro y ferritina.';
  } else {
    suggests = 'Zona indeterminada (65 - 72)';
    interpretation = 'Zona gris diagnóstica. Solicitar perfil férrico completo y HPLC de hemoglobina.';
  }

  return { index, suggests, interpretation };
}

// ==========================================
// 688: Srivastava Index for Microcytosis
// ==========================================
export interface SrivastavaInput {
  mchPg: number; // pg
  rbcCountMillion: number; // x10^12 / L (millones/uL)
}

export interface SrivastavaResult {
  index: number;
  suggests: 'Rasgo Talasémico (< 3.8)' | 'Anemia Ferropénica (≥ 3.8)';
}

export function calculateSrivastava(input: SrivastavaInput): SrivastavaResult {
  // Srivastava = MCH / RBC
  const index = Number((input.mchPg / Math.max(0.5, input.rbcCountMillion)).toFixed(2));
  const suggests = index < 3.8 ? 'Rasgo Talasémico (< 3.8)' : 'Anemia Ferropénica (≥ 3.8)';

  return { index, suggests };
}

// ==========================================
// 689: Shine & Lal Index for Beta-Thalassemia
// ==========================================
export interface ShineLalInput {
  mcvFl: number;
  mchPg: number;
}

export interface ShineLalResult {
  index: number;
  suggestsThalassemiaTrait: boolean;
}

export function calculateShineLal(input: ShineLalInput): ShineLalResult {
  // Shine & Lal = (MCV^2 * MCH) / 100
  const index = Math.round((Math.pow(input.mcvFl, 2) * input.mchPg) / 100);
  const suggestsThalassemiaTrait = index < 1530;

  return { index, suggestsThalassemiaTrait };
}

// ==========================================
// 690: Reticulocyte Production Index (RPI / IPR)
// ==========================================
export interface RpiInput {
  reticulocytePercent: number; // %
  actualHematocritPercent: number; // %
  normalHematocritPercent?: number; // usually 45%
}

export interface RpiResult {
  correctedReticulocytesPercent: number;
  maturationCorrectionFactor: number;
  rpi: number;
  boneMarrowResponse: 'Respuesta regenerativa / hiperproliferativa (RPI ≥ 2.0)' | 'Respuesta arregenerativa / hipoproliferativa (RPI < 2.0)';
  clinicalExamples: string[];
}

export function calculateRpi(input: RpiInput): RpiResult {
  const normHct = input.normalHematocritPercent || 45;
  const correctedReticulocytesPercent = Number(
    ((input.reticulocytePercent * input.actualHematocritPercent) / normHct).toFixed(2)
  );

  // Maturation factor days based on Hct:
  let maturationCorrectionFactor = 1.0;
  if (input.actualHematocritPercent <= 15) maturationCorrectionFactor = 2.5;
  else if (input.actualHematocritPercent <= 25) maturationCorrectionFactor = 2.0;
  else if (input.actualHematocritPercent <= 35) maturationCorrectionFactor = 1.5;

  const rpi = Number((correctedReticulocytesPercent / maturationCorrectionFactor).toFixed(2));
  const isRegenerative = rpi >= 2.0;

  return {
    correctedReticulocytesPercent,
    maturationCorrectionFactor,
    rpi,
    boneMarrowResponse: isRegenerative
      ? 'Respuesta regenerativa / hiperproliferativa (RPI ≥ 2.0)'
      : 'Respuesta arregenerativa / hipoproliferativa (RPI < 2.0)',
    clinicalExamples: isRegenerative
      ? ['Hemólisis activa', 'Pérdida aguda de sangre / hemorragia', 'Respuesta favorable a reposición de hierro/B12']
      : ['Aplasia medular / Mielodisplasia', 'Déficit nutricional no tratado (Hierro, B12, Folato)', 'Enfermedad renal crónica (déficit de EPO)', 'Anemia de inflamación crónica']
  };
}

// ==========================================
// 691: Absolute Lymphocyte Count (ALC / RAL)
// ==========================================
export interface AlcInput {
  totalWbcCount: number; // /uL
  lymphocytePercent: number; // %
}

export interface AlcResult {
  alcPerUl: number;
  status: 'Linfopenia severa (< 500)' | 'Linfopenia (< 1000)' | 'Normal (1000 - 4000)' | 'Linfocitosis (> 4000)';
}

export function calculateAlc(input: AlcInput): AlcResult {
  const alcPerUl = Math.round((input.totalWbcCount * input.lymphocytePercent) / 100);

  let status: AlcResult['status'];
  if (alcPerUl < 500) status = 'Linfopenia severa (< 500)';
  else if (alcPerUl < 1000) status = 'Linfopenia (< 1000)';
  else if (alcPerUl <= 4000) status = 'Normal (1000 - 4000)';
  else status = 'Linfocitosis (> 4000)';

  return { alcPerUl, status };
}

// ==========================================
// 692: Absolute Eosinophil Count (AEC / RAE)
// ==========================================
export interface AecInput {
  totalWbcCount: number; // /uL
  eosinophilPercent: number; // %
}

export interface AecResult {
  aecPerUl: number;
  status: 'Normal (< 500)' | 'Eosinofilia leve (500 - 1500)' | 'Eosinofilia moderada a severa (> 1500)';
  recommendations: string;
}

export function calculateAec(input: AecInput): AecResult {
  const aecPerUl = Math.round((input.totalWbcCount * input.eosinophilPercent) / 100);

  let status: AecResult['status'];
  let recommendations = '';

  if (aecPerUl > 1500) {
    status = 'Eosinofilia moderada a severa (> 1500)';
    recommendations =
      'Descartar Síndrome Hipereosinofílico (SHE), parasitosis helmíntica invasiva, vasculitis eosinofílica (EGPA - Churg-Strauss), o reacción adversa a fármacos (DRESS).';
  } else if (aecPerUl >= 500) {
    status = 'Eosinofilia leve (500 - 1500)';
    recommendations = 'Frecuente en atopia, asma alérgica, rinitis o fármacos comunes.';
  } else {
    status = 'Normal (< 500)';
    recommendations = 'Recuento eosinofílico absoluto dentro de límites habituales.';
  }

  return { aecPerUl, status, recommendations };
}

// ==========================================
// 693: Revised IPSS (IPSS-R) for Myelodysplastic Syndromes
// ==========================================
export interface IpssRInput {
  cytogeneticCategory: 'very_good' | 'good' | 'intermediate' | 'poor' | 'very_poor'; // 0, 1, 2, 3, 4 pts
  boneMarrowBlastsPercent: number; // %: <=2 (0), >2-<5 (1), 5-10 (2), >10 (3)
  hemoglobinGDl: number; // >=10 (0), 8-<10 (1), <8 (1.5)
  plateletsCount: number; // >=100k (0), 50-100k (0.5), <50k (1)
  ancCount: number; // >=800 (0), <800 (0.5)
}

export interface IpssRResult {
  totalScore: number;
  riskCategory: 'Muy bajo (≤ 1.5)' | 'Bajo (> 1.5 - 3)' | 'Intermedio (> 3 - 4.5)' | 'Alto (> 4.5 - 6)' | 'Muy alto (> 6)';
  medianSurvivalYears: string;
}

export function calculateIpssR(input: IpssRInput): IpssRResult {
  let score = 0;

  // Cytogenetics
  const cytoMap = { very_good: 0, good: 1, intermediate: 2, poor: 3, very_poor: 4 };
  score += cytoMap[input.cytogeneticCategory];

  // Marrow blasts
  if (input.boneMarrowBlastsPercent > 10) score += 3;
  else if (input.boneMarrowBlastsPercent >= 5) score += 2;
  else if (input.boneMarrowBlastsPercent > 2) score += 1;

  // Hemoglobin
  if (input.hemoglobinGDl < 8.0) score += 1.5;
  else if (input.hemoglobinGDl < 10.0) score += 1.0;

  // Platelets
  if (input.plateletsCount < 50000) score += 1.0;
  else if (input.plateletsCount < 100000) score += 0.5;

  // ANC
  if (input.ancCount < 800) score += 0.5;

  score = Number(score.toFixed(1));

  let riskCategory: IpssRResult['riskCategory'];
  let medianSurvivalYears = '';

  if (score <= 1.5) {
    riskCategory = 'Muy bajo (≤ 1.5)';
    medianSurvivalYears = '8.8 años (Mortalidad leucémica muy baja)';
  } else if (score <= 3.0) {
    riskCategory = 'Bajo (> 1.5 - 3)';
    medianSurvivalYears = '5.3 años';
  } else if (score <= 4.5) {
    riskCategory = 'Intermedio (> 3 - 4.5)';
    medianSurvivalYears = '3.0 años';
  } else if (score <= 6.0) {
    riskCategory = 'Alto (> 4.5 - 6)';
    medianSurvivalYears = '1.6 años';
  } else {
    riskCategory = 'Muy alto (> 6)';
    medianSurvivalYears = '0.8 años (Candidato prioritario a alo-TPH o hipometilantes)';
  }

  return { totalScore: score, riskCategory, medianSurvivalYears };
}

// ==========================================
// 694: Dynamic IPSS (DIPSS) for Primary Myelofibrosis
// ==========================================
export interface DipssInput {
  ageOver65: boolean; // 1 pt
  hbUnder10: boolean; // 2 pts
  wbcOver25k: boolean; // 1 pt
  circulatingBlasts1PercentOrMore: boolean; // 1 pt
  constitutionalSymptoms: boolean; // 1 pt
}

export interface DipssResult {
  score: number;
  riskCategory: 'Bajo (0 pts)' | 'Intermedio-1 (1-2 pts)' | 'Intermedio-2 (3-4 pts)' | 'Alto (5-6 pts)';
  medianSurvivalYears: string;
}

export function calculateDipss(input: DipssInput): DipssResult {
  let score = 0;
  if (input.ageOver65) score += 1;
  if (input.hbUnder10) score += 2;
  if (input.wbcOver25k) score += 1;
  if (input.circulatingBlasts1PercentOrMore) score += 1;
  if (input.constitutionalSymptoms) score += 1;

  let riskCategory: DipssResult['riskCategory'];
  let medianSurvivalYears = '';

  if (score === 0) {
    riskCategory = 'Bajo (0 pts)';
    medianSurvivalYears = 'No alcanzada (~14+ años)';
  } else if (score <= 2) {
    riskCategory = 'Intermedio-1 (1-2 pts)';
    medianSurvivalYears = '6.5 años';
  } else if (score <= 4) {
    riskCategory = 'Intermedio-2 (3-4 pts)';
    medianSurvivalYears = '2.9 años';
  } else {
    riskCategory = 'Alto (5-6 pts)';
    medianSurvivalYears = '1.4 años (Indicación de trasplante alogénico o ruxolitinib)';
  }

  return { score, riskCategory, medianSurvivalYears };
}

// ==========================================
// 695: MIPI Score for Mantle Cell Lymphoma
// ==========================================
export interface MipiInput {
  age: number;
  ecogPsOver1: boolean;
  ldhToUlnRatio: number;
  wbcCountThousands: number; // x10^9 / L
}

export interface MipiResult {
  score: number;
  riskClass: 'Bajo riesgo (Score < 5.7)' | 'Riesgo intermedio (5.7 - 6.1)' | 'Alto riesgo (Score ≥ 6.2)';
  medianOverallSurvivalMonths: string;
}

export function calculateMipi(input: MipiInput): MipiResult {
  // MIPI = 0.03535*Age + 0.6978*(if ECOG>1) + 1.367*log10(LDH/ULN) + 0.9393*log10(WBC)
  const ecogVal = input.ecogPsOver1 ? 0.6978 : 0;
  const ldhLog = 1.367 * Math.log10(Math.max(0.1, input.ldhToUlnRatio));
  const wbcLog = 0.9393 * Math.log10(Math.max(1, input.wbcCountThousands));

  const score = Number((0.03535 * input.age + ecogVal + ldhLog + wbcLog).toFixed(2));

  let riskClass: MipiResult['riskClass'];
  let medianOverallSurvivalMonths = '';

  if (score < 5.7) {
    riskClass = 'Bajo riesgo (Score < 5.7)';
    medianOverallSurvivalMonths = 'No alcanzada (> 5 años)';
  } else if (score < 6.2) {
    riskClass = 'Riesgo intermedio (5.7 - 6.1)';
    medianOverallSurvivalMonths = '51 meses';
  } else {
    riskClass = 'Alto riesgo (Score ≥ 6.2)';
    medianOverallSurvivalMonths = '29 meses';
  }

  return { score, riskClass, medianOverallSurvivalMonths };
}

// ==========================================
// 696: Hasenclever IPS for Advanced Hodgkin Lymphoma
// ==========================================
export interface HasencleverIpsInput {
  serumAlbuminUnder4: boolean; // 1 pt
  hemoglobinUnder105: boolean; // 1 pt
  maleSex: boolean; // 1 pt
  age45OrOlder: boolean; // 1 pt
  stageIV: boolean; // 1 pt
  leukocytosis15kOrMore: boolean; // 1 pt
  lymphocytopeniaUnder600OrUnder8Percent: boolean; // 1 pt
}

export interface HasencleverIpsResult {
  score: number;
  freedomFromProgression5YearPercent: string;
  overallSurvival5YearPercent: string;
}

export function calculateHasencleverIps(input: HasencleverIpsInput): HasencleverIpsResult {
  let score = 0;
  if (input.serumAlbuminUnder4) score++;
  if (input.hemoglobinUnder105) score++;
  if (input.maleSex) score++;
  if (input.age45OrOlder) score++;
  if (input.stageIV) score++;
  if (input.leukocytosis15kOrMore) score++;
  if (input.lymphocytopeniaUnder600OrUnder8Percent) score++;

  const ffpMap: Record<number, string> = {
    0: '84%',
    1: '77%',
    2: '67%',
    3: '60%',
    4: '51%',
    5: '42%',
    6: '42%',
    7: '42%'
  };

  const osMap: Record<number, string> = {
    0: '89%',
    1: '90%',
    2: '81%',
    3: '78%',
    4: '61%',
    5: '56%',
    6: '56%',
    7: '56%'
  };

  return {
    score,
    freedomFromProgression5YearPercent: ffpMap[score] || '42%',
    overallSurvival5YearPercent: osMap[score] || '56%'
  };
}

// ==========================================
// 697: FLIPI Score for Follicular Lymphoma
// ==========================================
export interface FlipiInput {
  ageOver60: boolean; // 1 pt
  annArborStageIIIorIV: boolean; // 1 pt
  hemoglobinUnder12: boolean; // 1 pt
  serumLdhOverUln: boolean; // 1 pt
  nodalAreasOver4: boolean; // 1 pt
}

export interface FlipiResult {
  score: number;
  riskGroup: 'Bajo riesgo (0-1 pts)' | 'Riesgo intermedio (2 pts)' | 'Alto riesgo (3-5 pts)';
  tenYearOverallSurvivalPercent: string;
}

export function calculateFlipi(input: FlipiInput): FlipiResult {
  let score = 0;
  if (input.ageOver60) score++;
  if (input.annArborStageIIIorIV) score++;
  if (input.hemoglobinUnder12) score++;
  if (input.serumLdhOverUln) score++;
  if (input.nodalAreasOver4) score++;

  let riskGroup: FlipiResult['riskGroup'];
  let tenYearOverallSurvivalPercent = '';

  if (score <= 1) {
    riskGroup = 'Bajo riesgo (0-1 pts)';
    tenYearOverallSurvivalPercent = '71%';
  } else if (score === 2) {
    riskGroup = 'Riesgo intermedio (2 pts)';
    tenYearOverallSurvivalPercent = '51%';
  } else {
    riskGroup = 'Alto riesgo (3-5 pts)';
    tenYearOverallSurvivalPercent = '36%';
  }

  return { score, riskGroup, tenYearOverallSurvivalPercent };
}
