/**
 * Batch 14 Calculation Engines: Lymphoma, Hemophilia, Myeloma, Diabetes & Endocrinology (Tools 698 - 722)
 * Evidence-based clinical calculators and scoring systems:
 * - International Prognostic Index (IPI) for DLBCL
 * - Revised IPI (R-IPI) in R-CHOP Era
 * - Factor VIII and Factor IX Replacement Dosing in Hemophilia A & B
 * - aPTT 1:1 Mixing Study Correction Percentage & Rosner Index
 * - Modified ISTH Criteria for Antiphospholipid Syndrome (APS)
 * - ITP Bleeding Scale (SMOG Criteria)
 * - Absolute Reticulocyte Count & Hemolysis Panel
 * - Iron Overload & Chelation Dosing Guide
 * - PLASMIC Score for Thrombotic Thrombocytopenic Purpura (TTP)
 * - IMWG SLIM-CRAB Criteria for Multiple Myeloma
 * - Revised International Staging System (R-ISS) for Multiple Myeloma
 * - HbA1c to Estimated Average Glucose (eAG) Conversion
 * - HOMA-IR (Homeostatic Model of Insulin Resistance)
 * - HOMA-Beta (%B Pancreatic Beta-Cell Function)
 * - QUICKI (Quantitative Insulin Sensitivity Check Index)
 * - Total Daily Dose of Insulin (TDD) & Basal-Bolus Regimen
 * - Insulin-to-Carbohydrate Ratio (ICR - Rule of 500 / 450)
 * - Insulin Sensitivity Factor (ISF / Rule of 1800)
 * - Insulin Correction Bolus Calculator
 * - Effective Serum Osmolality in Hyperosmolar Hyperglycemic State (HHS)
 * - Diabetic Ketoacidosis (DKA) Severity Classification (ADA)
 * - Expected Potassium Correction in DKA based on Acidosis
 * - Burch-Wartofsky Point Scale (BWPS) for Thyroid Storm
 * - Akamizu Diagnostic Criteria (Japan Thyroid Association) for Thyroid Storm
 * - Free Thyroxine Index (FTI / ITL)
 */

// ==========================================
// 698: International Prognostic Index (IPI) for DLBCL
// ==========================================
export interface IpiInput {
  ageOver60: boolean; // 1 pt
  stageIIIorIV: boolean; // 1 pt
  serumLdhOverUln: boolean; // 1 pt
  ecogPsOver1: boolean; // ECOG >= 2 (1 pt)
  extranodalSitesOver1: boolean; // > 1 extranodal site (1 pt)
}

export interface IpiResult {
  score: number;
  riskGroup: 'Bajo riesgo (0-1 pts)' | 'Bajo-intermedio (2 pts)' | 'Alto-intermedio (3 pts)' | 'Alto riesgo (4-5 pts)';
  fiveYearOverallSurvivalPercent: string;
}

export function calculateIpi(input: IpiInput): IpiResult {
  let score = 0;
  if (input.ageOver60) score++;
  if (input.stageIIIorIV) score++;
  if (input.serumLdhOverUln) score++;
  if (input.ecogPsOver1) score++;
  if (input.extranodalSitesOver1) score++;

  let riskGroup: IpiResult['riskGroup'];
  let fiveYearOverallSurvivalPercent = '';

  if (score <= 1) {
    riskGroup = 'Bajo riesgo (0-1 pts)';
    fiveYearOverallSurvivalPercent = '73%';
  } else if (score === 2) {
    riskGroup = 'Bajo-intermedio (2 pts)';
    fiveYearOverallSurvivalPercent = '51%';
  } else if (score === 3) {
    riskGroup = 'Alto-intermedio (3 pts)';
    fiveYearOverallSurvivalPercent = '43%';
  } else {
    riskGroup = 'Alto riesgo (4-5 pts)';
    fiveYearOverallSurvivalPercent = '26%';
  }

  return { score, riskGroup, fiveYearOverallSurvivalPercent };
}

// ==========================================
// 699: Revised IPI (R-IPI) in R-CHOP Era
// ==========================================
export interface RIpiInput {
  ageOver60: boolean;
  stageIIIorIV: boolean;
  serumLdhOverUln: boolean;
  ecogPsOver1: boolean;
  extranodalSitesOver1: boolean;
}

export interface RIpiResult {
  rawScore: number;
  prognosticGroup: 'Muy bueno (0 pts)' | 'Bueno (1-2 pts)' | 'Pobre (3-5 pts)';
  fourYearOverallSurvivalPercent: string;
  fourYearProgressionFreeSurvivalPercent: string;
}

export function calculateRIpi(input: RIpiInput): RIpiResult {
  let rawScore = 0;
  if (input.ageOver60) rawScore++;
  if (input.stageIIIorIV) rawScore++;
  if (input.serumLdhOverUln) rawScore++;
  if (input.ecogPsOver1) rawScore++;
  if (input.extranodalSitesOver1) rawScore++;

  if (rawScore === 0) {
    return {
      rawScore,
      prognosticGroup: 'Muy bueno (0 pts)',
      fourYearOverallSurvivalPercent: '94%',
      fourYearProgressionFreeSurvivalPercent: '94%'
    };
  } else if (rawScore <= 2) {
    return {
      rawScore,
      prognosticGroup: 'Bueno (1-2 pts)',
      fourYearOverallSurvivalPercent: '79%',
      fourYearProgressionFreeSurvivalPercent: '80%'
    };
  } else {
    return {
      rawScore,
      prognosticGroup: 'Pobre (3-5 pts)',
      fourYearOverallSurvivalPercent: '55%',
      fourYearProgressionFreeSurvivalPercent: '53%'
    };
  }
}

// ==========================================
// 700: Factor VIII & Factor IX Dosing in Hemophilia
// ==========================================
export interface FactorDosingInput {
  hemophiliaType: 'A' | 'B';
  weightKg: number;
  currentFactorPercent: number; // %
  targetFactorPercent: number; // %
}

export interface FactorDosingResult {
  requiredDoseIU: number;
  halfLifeHours: string;
  recommendation: string;
}

export function calculateFactorDose(input: FactorDosingInput): FactorDosingResult {
  const delta = Math.max(0, input.targetFactorPercent - input.currentFactorPercent);

  // Hemophilia A (Factor VIII): 1 IU/kg raises factor VIII by 2% -> Dose = Weight * Delta * 0.5
  // Hemophilia B (Factor IX): 1 IU/kg raises factor IX by 1% (plasma-derived) to 0.8% (recombinant) -> Dose = Weight * Delta * 1.0 (or 1.2 for recombinant)
  let requiredDoseIU = 0;
  let halfLifeHours = '';
  let recommendation = '';

  if (input.hemophiliaType === 'A') {
    requiredDoseIU = Math.round(input.weightKg * delta * 0.5);
    halfLifeHours = '8 - 12 horas';
    recommendation =
      'Para sangrados graves o cirugía mayor, mantener niveles diana de 80-100% y redosificar cada 8-12 horas. Para hemartrosis leve, objetivo de 30-50%.';
  } else {
    requiredDoseIU = Math.round(input.weightKg * delta * 1.0);
    halfLifeHours = '18 - 24 horas';
    recommendation =
      'Para sangrados graves o cirugía mayor, mantener niveles de Factor IX de 60-80% y redosificar cada 24 horas.';
  }

  return { requiredDoseIU, halfLifeHours, recommendation };
}

// ==========================================
// 701: aPTT Mixing Study Correction & Rosner Index
// ==========================================
export interface ApttMixingInput {
  patientApttSeconds: number;
  controlApttSeconds: number;
  mix1to1ApttSeconds: number;
}

export interface ApttMixingResult {
  rosnerIndexPercent: number;
  correctionInterpretation: 'Corrección completa (Déficit de factor)' | 'Falta de corrección (Presencia de inhibidor circulante)';
  nextSteps: string[];
}

export function calculateApttMixing(input: ApttMixingInput): ApttMixingResult {
  // Rosner Index = [(Mix - Control) / Patient] * 100
  const diff = Math.max(0, input.mix1to1ApttSeconds - input.controlApttSeconds);
  const rosnerIndexPercent = Number(((diff / Math.max(1, input.patientApttSeconds)) * 100).toFixed(1));

  // A Rosner index < 12-15% indicates correction (factor deficiency), >= 15% indicates lack of correction (inhibitor)
  const isCorrection = rosnerIndexPercent < 15;

  return {
    rosnerIndexPercent,
    correctionInterpretation: isCorrection
      ? 'Corrección completa (Déficit de factor)'
      : 'Falta de corrección (Presencia de inhibidor circulante)',
    nextSteps: isCorrection
      ? [
          'Medir niveles específicos de factores de coagulación de vía intrínseca (Factor VIII, IX, XI, XII)',
          'Descartar déficit de factor Von Willebrand o hemofilia congénita'
        ]
      : [
          'Solicitar panel de Anticoagulante Lúpico (dRVVT diluido, sílice, tiempo de veneno de víbora)',
          'Realizar prueba de Bethesda si se sospecha inhibidor adquirido específico (anticuerpo anti-Factor VIII en ancianos o posparto)'
        ]
  };
}

// ==========================================
// 702: Modified ISTH Criteria for Antiphospholipid Syndrome (APS)
// ==========================================
export interface ApsCriteriaInput {
  vascularThrombosis: boolean; // >= 1 clinical episode of arterial, venous, or small vessel thrombosis
  pregnancyMorbidity: boolean; // Unexplained fetal loss >=10w, or >=3 consecutive <10w, or premature birth <34w due to preeclampsia/placental insufficiency
  lupusAnticoagulantPositive2Times12wApart: boolean;
  anticardiolipinPositive2Times12wApart: boolean; // IgG or IgM medium-high titer (>40 GPL/MPL or >99th percentile)
  antiBeta2GpIPositive2Times12wApart: boolean; // IgG or IgM >99th percentile
}

export interface ApsCriteriaResult {
  meetsClinicalCriteria: boolean;
  meetsLaboratoryCriteria: boolean;
  definiteApsDiagnosis: boolean;
  recommendation: string;
}

export function evaluateApsCriteria(input: ApsCriteriaInput): ApsCriteriaResult {
  const meetsClinicalCriteria = input.vascularThrombosis || input.pregnancyMorbidity;
  const meetsLaboratoryCriteria =
    input.lupusAnticoagulantPositive2Times12wApart ||
    input.anticardiolipinPositive2Times12wApart ||
    input.antiBeta2GpIPositive2Times12wApart;

  const definiteApsDiagnosis = meetsClinicalCriteria && meetsLaboratoryCriteria;

  return {
    meetsClinicalCriteria,
    meetsLaboratoryCriteria,
    definiteApsDiagnosis,
    recommendation: definiteApsDiagnosis
      ? 'Cumple criterios de Sydney/ISTH para Síndrome Antifosfolípido (SAF) definitivo. Indicación de anticoagulación indefinida con antagonistas de vitamina K (Acenocumarol / Warfarina, INR diana 2.0-3.0) tras trombosis venosa. Los ACOD NO están recomendados en pacientes con triple positividad.'
      : 'No cumple criterios completos de SAF definitivo. Se requiere al menos un criterio clínico y un criterio analítico positivo confirmado con al menos 12 semanas de diferencia.'
  };
}

// ==========================================
// 703: ITP Bleeding Scale (SMOG Criteria)
// ==========================================
export interface ItpBleedingInput {
  skinBleedGrade: 0 | 1 | 2; // None (0), Petechiae/purpura (1), Extensive hematomas (2)
  mucosalBleedGrade: 0 | 1 | 2; // None (0), Epistaxis/gingivorrhagia without intervention (1), Requiring packing/transfusion (2)
  organBleedGrade: 0 | 1 | 2; // None (0), Menorrhagia/hematuria (1), Intracranial or major GI bleed (2)
}

export interface ItpBleedingResult {
  maxGrade: number;
  severity: 'Grado 0 (Asintomático)' | 'Grado 1 (Leve)' | 'Grado 2 (Grave / Amenazante)';
  clinicalManagement: string;
}

export function evaluateItpBleeding(input: ItpBleedingInput): ItpBleedingResult {
  const maxGrade = Math.max(input.skinBleedGrade, input.mucosalBleedGrade, input.organBleedGrade);

  if (maxGrade === 2) {
    return {
      maxGrade: 2,
      severity: 'Grado 2 (Grave / Amenazante)',
      clinicalManagement:
        'Hemorragia severa que requiere tratamiento de urgencia. Iniciar Corticoides a altas dosis (Dexametasona 40 mg/d x 4d o Metilprednisolona IV 1g) + Inmunoglobulina IV (IGIV 1 g/kg/d x 1-2d) + Transfusión de plaquetas si hay compromiso vital.'
    };
  } else if (maxGrade === 1) {
    return {
      maxGrade: 1,
      severity: 'Grado 1 (Leve)',
      clinicalManagement:
        'Hemorragia mucocutánea leve. Si plaquetas < 20,000-30,000/uL, tratar con Prednisona oral 1 mg/kg/día o Dexametasona 40 mg/día por 4 días.'
    };
  } else {
    return {
      maxGrade: 0,
      severity: 'Grado 0 (Asintomático)',
      clinicalManagement:
        'Sin sangrado activo. Si plaquetas > 30,000/uL, conducta expectante y observación sin tratamiento farmacológico activo.'
    };
  }
}

// ==========================================
// 704: Absolute Reticulocyte Count & Hemolysis Panel
// ==========================================
export interface HemolysisPanelInput {
  rbcMillionUl: number; // Millones de hematíes/uL
  reticulocytePercent: number; // %
  indirectBilirubinMgDl: number; // mg/dL
  ldhUPerL: number; // U/L
  haptoglobinMgDl: number; // mg/dL
}

export interface HemolysisPanelResult {
  absoluteReticulocyteCountPerUl: number;
  hemolysisTriadPresent: boolean;
  interpretation: string;
}

export function evaluateHemolysisPanel(input: HemolysisPanelInput): HemolysisPanelResult {
  // ARC = RBC (millions) * 10^6 * (% Retics / 100)
  const absoluteReticulocyteCountPerUl = Math.round(
    input.rbcMillionUl * 1000000 * (input.reticulocytePercent / 100)
  );

  const hasHighRetics = absoluteReticulocyteCountPerUl > 100000;
  const hasHighLdh = input.ldhUPerL > 250;
  const hasHighIndBili = input.indirectBilirubinMgDl > 0.8;
  const hasLowHaptoglobin = input.haptoglobinMgDl < 30;

  const hemolysisTriadPresent = hasHighRetics && (hasHighLdh || hasHighIndBili) && hasLowHaptoglobin;

  return {
    absoluteReticulocyteCountPerUl,
    hemolysisTriadPresent,
    interpretation: hemolysisTriadPresent
      ? 'Panel positivo para HEMÓLISIS ACTIVA (Reticulocitosis absoluta >100,000/uL + consumo de haptoglobina <30 mg/dL + elevación de LDH/Bilirrubina indirecta). Solicitar Test de Coombs directo (inmune vs no inmune) y frotis de sangre periférica (esquistocitos, esferocitos).'
      : 'Panel no concordante con hemólisis intravascular/extravascular aguda típica.'
  };
}

// ==========================================
// 705: Iron Overload & Chelation Dosing Guide
// ==========================================
export interface IronOverloadInput {
  serumFerritinNgMl: number;
  transfusionUnitsLifetime: number;
  patientWeightKg: number;
}

export interface IronOverloadResult {
  overloadCategory: 'Sin sobrecarga significativa' | 'Sobrecarga moderada' | 'Sobrecarga severa (Riesgo cardíaco/hepático)';
  chelationIndicated: boolean;
  recommendedChelatorDose: string;
}

export function evaluateIronOverload(input: IronOverloadInput): IronOverloadResult {
  const isSevere = input.serumFerritinNgMl >= 2500 || input.transfusionUnitsLifetime >= 40;
  const isModerate = input.serumFerritinNgMl >= 1000 || input.transfusionUnitsLifetime >= 20;

  if (isSevere) {
    const deferasiroxMg = Math.round(input.patientWeightKg * 28); // standard film-coated 14-28 mg/kg
    return {
      overloadCategory: 'Sobrecarga severa (Riesgo cardíaco/hepático)',
      chelationIndicated: true,
      recommendedChelatorDose: `Iniciar o intensificar quelación: Deferasirox comprimidos recubiertos ~${deferasiroxMg} mg/día (21-28 mg/kg/día) o Deferoxamina 40-50 mg/kg/día en infusión SC continua. Solicitar RM cardíaca T2* y hepática R2*.`
    };
  } else if (isModerate) {
    const deferasiroxMg = Math.round(input.patientWeightKg * 14);
    return {
      overloadCategory: 'Sobrecarga moderada',
      chelationIndicated: true,
      recommendedChelatorDose: `Indicada quelación de mantenimiento: Deferasirox comprimidos recubiertos ~${deferasiroxMg} mg/día (14 mg/kg/día) con monitorización mensual de función renal y hepática.`
    };
  } else {
    return {
      overloadCategory: 'Sin sobrecarga significativa',
      chelationIndicated: false,
      recommendedChelatorDose: 'No se requiere quelación de hierro en este momento.'
    };
  }
}

// ==========================================
// 706: PLASMIC Score for TTP
// ==========================================
export interface PlasmicInput {
  plateletsUnder30k: boolean; // 1 pt
  hemolysisEvidence: boolean; // 1 pt (retics > 2.5%, undetectable haptoglobin, or ind bili > 2)
  noActiveCancer: boolean; // 1 pt
  noSolidOrganOrStemCellTransplant: boolean; // 1 pt
  mcvUnder90Fl: boolean; // 1 pt
  inrUnder15: boolean; // 1 pt
  creatinineUnder20MgDl: boolean; // 1 pt
}

export interface PlasmicResult {
  score: number;
  riskGroup: 'Bajo riesgo (0-4 pts)' | 'Riesgo intermedio (5 pts)' | 'Alto riesgo (6-7 pts)';
  adamts13DeficiencyProbability: string;
  recommendation: string;
}

export function calculatePlasmic(input: PlasmicInput): PlasmicResult {
  let score = 0;
  if (input.plateletsUnder30k) score++;
  if (input.hemolysisEvidence) score++;
  if (input.noActiveCancer) score++;
  if (input.noSolidOrganOrStemCellTransplant) score++;
  if (input.mcvUnder90Fl) score++;
  if (input.inrUnder15) score++;
  if (input.creatinineUnder20MgDl) score++;

  if (score >= 6) {
    return {
      score,
      riskGroup: 'Alto riesgo (6-7 pts)',
      adamts13DeficiencyProbability: '62% a 82% de probabilidad de déficit grave de ADAMTS13 (<10%)',
      recommendation:
        'EMERGENCIA HEMATOLÓGICA. Iniciar INMEDIATAMENTE Recambio Plasmático Terapéutico (Plasmaféresis) + Corticoides a dosis altas + Caplacizumab y Rituximab. No esperar el resultado de ADAMTS13 para iniciar el tratamiento.'
    };
  } else if (score === 5) {
    return {
      score,
      riskGroup: 'Riesgo intermedio (5 pts)',
      adamts13DeficiencyProbability: '5% a 6% de probabilidad de déficit grave de ADAMTS13',
      recommendation: 'Evaluar diagnósticos diferenciales (SHU atípico, CID, preeclampsia severa). Iniciar plasmaféresis según sospecha clínica.'
    };
  } else {
    return {
      score,
      riskGroup: 'Bajo riesgo (0-4 pts)',
      adamts13DeficiencyProbability: '< 1% de déficit grave de ADAMTS13',
      recommendation: 'PTT extremadamente improbable. Buscar causas alternativas de microangiopatía trombótica o trombocitopenia.'
    };
  }
}

// ==========================================
// 707: IMWG SLIM-CRAB Criteria for Multiple Myeloma
// ==========================================
export interface SlimCrabInput {
  // CRAB:
  hypercalcemiaOver11: boolean;
  renalInsufficiencyCrOver2: boolean;
  anemiaHbUnder10: boolean;
  boneLyticLesionsCount1OrMore: boolean;
  // SLiM:
  sixtyPercentBoneMarrowPlasmaCells: boolean; // S: >= 60%
  lightChainsRatioOver100: boolean; // Li: Involved/uninvolved FLC ratio >= 100
  mriFocalLesionsOver1: boolean; // M: > 1 focal bone lesion on MRI
}

export interface SlimCrabResult {
  hasCrabFeatures: boolean;
  hasSlimBiomarkers: boolean;
  requiresTreatment: boolean;
  diagnosis: 'Mieloma Múltiple Sintomático / Activo' | 'Mieloma Quiescente (Smoldering) / GMSI';
  recommendation: string;
}

export function evaluateSlimCrab(input: SlimCrabInput): SlimCrabResult {
  const hasCrabFeatures =
    input.hypercalcemiaOver11 ||
    input.renalInsufficiencyCrOver2 ||
    input.anemiaHbUnder10 ||
    input.boneLyticLesionsCount1OrMore;

  const hasSlimBiomarkers =
    input.sixtyPercentBoneMarrowPlasmaCells ||
    input.lightChainsRatioOver100 ||
    input.mriFocalLesionsOver1;

  const requiresTreatment = hasCrabFeatures || hasSlimBiomarkers;

  return {
    hasCrabFeatures,
    hasSlimBiomarkers,
    requiresTreatment,
    diagnosis: requiresTreatment
      ? 'Mieloma Múltiple Sintomático / Activo'
      : 'Mieloma Quiescente (Smoldering) / GMSI',
    recommendation: requiresTreatment
      ? 'Cumple criterios de Mieloma Múltiple activo (presencia de daño orgánico CRAB o biomarcador de malignidad SLiM). Indicación formal de iniciar terapia antimieloma (ej. cuatriplete Daratumumab + Bortezomib + Lenalidomida + Dexametasona).'
      : 'Sin criterios CRAB ni biomarcadores SLiM. Corresponde a Mieloma Quiescente (Smoldering) o GMSI. No iniciar tratamiento convencional; seguimiento clínico y analítico estrecho.'
  };
}

// ==========================================
// 708: Revised International Staging System (R-ISS) for Multiple Myeloma
// ==========================================
export interface RIssInput {
  issStage: 'I' | 'II' | 'III'; // ISS I: Beta2M <3.5 & Alb >=3.5; ISS III: Beta2M >=5.5
  highRiskCytogenetics: boolean; // del(17p), t(4;14), t(14;16) by iFISH
  highLdh: boolean; // Serum LDH > ULN
}

export interface RIssResult {
  stage: 'R-ISS Estadio I' | 'R-ISS Estadio II' | 'R-ISS Estadio III';
  fiveYearOverallSurvivalPercent: string;
  fiveYearProgressionFreeSurvivalPercent: string;
}

export function calculateRIss(input: RIssInput): RIssResult {
  if (input.issStage === 'I' && !input.highRiskCytogenetics && !input.highLdh) {
    return {
      stage: 'R-ISS Estadio I',
      fiveYearOverallSurvivalPercent: '82%',
      fiveYearProgressionFreeSurvivalPercent: '55%'
    };
  } else if (input.issStage === 'III' && (input.highRiskCytogenetics || input.highLdh)) {
    return {
      stage: 'R-ISS Estadio III',
      fiveYearOverallSurvivalPercent: '40%',
      fiveYearProgressionFreeSurvivalPercent: '24%'
    };
  } else {
    return {
      stage: 'R-ISS Estadio II',
      fiveYearOverallSurvivalPercent: '62%',
      fiveYearProgressionFreeSurvivalPercent: '36%'
    };
  }
}

// ==========================================
// 709: HbA1c to Estimated Average Glucose (eAG)
// ==========================================
export interface EagInput {
  hba1cPercent: number;
}

export interface EagResult {
  eAgMgDl: number;
  eAgMmolL: number;
}

export function calculateEag(input: EagInput): EagResult {
  // ADAG formula: eAG (mg/dL) = 28.7 * A1C - 46.7
  const eAgMgDl = Math.round(28.7 * input.hba1cPercent - 46.7);
  const eAgMmolL = Number((1.59 * input.hba1cPercent - 2.59).toFixed(1));

  return { eAgMgDl, eAgMmolL };
}

// ==========================================
// 710: HOMA-IR (Insulin Resistance Index)
// ==========================================
export interface HomaIrInput {
  fastingGlucoseMgDl: number;
  fastingInsulinUIuMl: number;
}

export interface HomaIrResult {
  homaIr: number;
  insulinResistancePresent: boolean;
  interpretation: string;
}

export function calculateHomaIr(input: HomaIrInput): HomaIrResult {
  // HOMA-IR = (Glucose * Insulin) / 405
  const homaIr = Number(((input.fastingGlucoseMgDl * input.fastingInsulinUIuMl) / 405).toFixed(2));
  const insulinResistancePresent = homaIr >= 2.5;

  return {
    homaIr,
    insulinResistancePresent,
    interpretation: insulinResistancePresent
      ? `HOMA-IR = ${homaIr} (≥ 2.5). Indica RESISTENCIA A LA INSULINA significativa. Frecuente en síndrome metabólico, esteatosis hepática metabólica (MASLD) y prediabetes.`
      : `HOMA-IR = ${homaIr} (< 2.5). Sensibilidad fisiológica normal a la insulina.`
  };
}

// ==========================================
// 711: HOMA-Beta (%B Pancreatic Beta-Cell Function)
// ==========================================
export interface HomaBetaInput {
  fastingGlucoseMgDl: number;
  fastingInsulinUIuMl: number;
}

export interface HomaBetaResult {
  homaBetaPercent: number;
  interpretation: string;
}

export function calculateHomaBeta(input: HomaBetaInput): HomaBetaResult {
  // HOMA-%B = (360 * Insulin) / (Glucose - 63)
  const denom = Math.max(1, input.fastingGlucoseMgDl - 63);
  const homaBetaPercent = Math.round((360 * input.fastingInsulinUIuMl) / denom);

  return {
    homaBetaPercent,
    interpretation: `Función secretora de células beta pancreáticas estimada: ${homaBetaPercent}%. (El valor de referencia normal en sujetos jóvenes sanos es ~100%). Valores < 50% reflejan fallo progresivo de secreción insulínica.`
  };
}

// ==========================================
// 712: QUICKI (Quantitative Insulin Sensitivity Check Index)
// ==========================================
export interface QuickiInput {
  fastingGlucoseMgDl: number;
  fastingInsulinUIuMl: number;
}

export interface QuickiResult {
  quicki: number;
  interpretation: string;
}

export function calculateQuicki(input: QuickiInput): QuickiResult {
  // QUICKI = 1 / [log10(Insulin) + log10(Glucose)]
  const logIns = Math.log10(Math.max(0.1, input.fastingInsulinUIuMl));
  const logGlu = Math.log10(Math.max(10, input.fastingGlucoseMgDl));
  const quicki = Number((1 / (logIns + logGlu)).toFixed(3));

  return {
    quicki,
    interpretation:
      quicki < 0.33
        ? `QUICKI = ${quicki} (< 0.33). Sensibilidad a la insulina disminuida (resistencia a la insulina severa).`
        : `QUICKI = ${quicki} (≥ 0.33). Sensibilidad a la insulina conservada (normal > 0.38).`
  };
}

// ==========================================
// 713: Total Daily Dose of Insulin (TDD) & Basal-Bolus Regimen
// ==========================================
export interface InsulinTddInput {
  weightKg: number;
  doseMultiplierUnitsPerKg: number; // usually 0.4 to 0.6 U/kg
}

export interface InsulinTddResult {
  totalDailyDoseUnits: number;
  basalDoseUnits: number;
  prandialTotalUnits: number;
  perMealUnitsEstimate: number;
}

export function calculateInsulinTdd(input: InsulinTddInput): InsulinTddResult {
  const totalDailyDoseUnits = Math.round(input.weightKg * input.doseMultiplierUnitsPerKg);
  const basalDoseUnits = Math.round(totalDailyDoseUnits * 0.5);
  const prandialTotalUnits = totalDailyDoseUnits - basalDoseUnits;
  const perMealUnitsEstimate = Math.round(prandialTotalUnits / 3);

  return {
    totalDailyDoseUnits,
    basalDoseUnits,
    prandialTotalUnits,
    perMealUnitsEstimate
  };
}

// ==========================================
// 714: Insulin-to-Carbohydrate Ratio (ICR - Rule of 500 / 450)
// ==========================================
export interface IcrInput {
  totalDailyDoseUnits: number;
  insulinType: 'rapid_analog' | 'regular';
}

export interface IcrResult {
  icrGramsPerUnit: number;
  explanation: string;
}

export function calculateIcr(input: IcrInput): IcrResult {
  const numerator = input.insulinType === 'rapid_analog' ? 500 : 450;
  const icrGramsPerUnit = Math.round(numerator / Math.max(5, input.totalDailyDoseUnits));

  return {
    icrGramsPerUnit,
    explanation: `1 unidad de insulina cubre aproximadamente ${icrGramsPerUnit} gramos de carbohidratos en la comida.`
  };
}

// ==========================================
// 715: Insulin Sensitivity Factor (ISF / Rule of 1800)
// ==========================================
export interface IsfInput {
  totalDailyDoseUnits: number;
}

export interface IsfResult {
  isfMgDlPerUnit: number;
  explanation: string;
}

export function calculateIsf(input: IsfInput): IsfResult {
  const isfMgDlPerUnit = Math.round(1800 / Math.max(5, input.totalDailyDoseUnits));

  return {
    isfMgDlPerUnit,
    explanation: `1 unidad de insulina rápida reduce la glucemia en aproximadamente ${isfMgDlPerUnit} mg/dL.`
  };
}

// ==========================================
// 716: Insulin Correction Bolus Calculator
// ==========================================
export interface CorrectionBolusInput {
  currentGlucoseMgDl: number;
  targetGlucoseMgDl: number;
  isfMgDlPerUnit: number;
}

export interface CorrectionBolusResult {
  correctionDoseUnits: number;
}

export function calculateCorrectionBolus(input: CorrectionBolusInput): CorrectionBolusResult {
  const delta = Math.max(0, input.currentGlucoseMgDl - input.targetGlucoseMgDl);
  const correctionDoseUnits = Number((delta / Math.max(10, input.isfMgDlPerUnit)).toFixed(1));

  return { correctionDoseUnits };
}

// ==========================================
// 717: Effective Serum Osmolality in HHS
// ==========================================
export interface EffectiveOsmolalityInput {
  serumSodiumMeqL: number;
  serumGlucoseMgDl: number;
}

export interface EffectiveOsmolalityResult {
  effectiveOsmolalityMOsmKg: number;
  meetsHhsCriteria: boolean;
  interpretation: string;
}

export function calculateEffectiveOsmolality(input: EffectiveOsmolalityInput): EffectiveOsmolalityResult {
  // Effective Osmolality = 2 * Na + Glucose / 18
  const effectiveOsmolalityMOsmKg = Math.round(
    2 * input.serumSodiumMeqL + input.serumGlucoseMgDl / 18
  );
  const meetsHhsCriteria = effectiveOsmolalityMOsmKg >= 320;

  return {
    effectiveOsmolalityMOsmKg,
    meetsHhsCriteria,
    interpretation: meetsHhsCriteria
      ? `Osmolaridad efectiva = ${effectiveOsmolalityMOsmKg} mOsm/kg (≥ 320 mOsm/kg). Cumple criterio cardinal de Síndrome Hiperglucémico Hiperosmolar (SHH). Alto riesgo de coma osmolar y trombosis.`
      : `Osmolaridad efectiva = ${effectiveOsmolalityMOsmKg} mOsm/kg (< 320 mOsm/kg). Por debajo del umbral hiperosmolar diagnóstico estricto.`
  };
}

// ==========================================
// 718: Diabetic Ketoacidosis (DKA) Severity Classification
// ==========================================
export interface DkaSeverityInput {
  arterialPh: number;
  serumBicarbonateMeqL: number;
  urineOrSerumKetones: boolean;
  anionGapMeqL: number;
  mentalStatus: 'alert' | 'drowsy' | 'stupor_coma';
}

export interface DkaSeverityResult {
  isDka: boolean;
  severity: 'CAD Leve' | 'CAD Moderada' | 'CAD Severa' | 'No cumple criterios de CAD';
  icuIndicated: boolean;
  recommendation: string;
}

export function classifyDkaSeverity(input: DkaSeverityInput): DkaSeverityResult {
  if (!input.urineOrSerumKetones || input.arterialPh > 7.3 || input.serumBicarbonateMeqL > 18) {
    return {
      isDka: false,
      severity: 'No cumple criterios de CAD',
      icuIndicated: false,
      recommendation: 'No cumple criterios diagnósticos estándar ADA para Cetoacidosis Diabética.'
    };
  }

  let severity: DkaSeverityResult['severity'];
  let icuIndicated = false;

  if (input.arterialPh < 7.0 || input.serumBicarbonateMeqL < 10 || input.mentalStatus === 'stupor_coma') {
    severity = 'CAD Severa';
    icuIndicated = true;
  } else if (input.arterialPh <= 7.24 || input.serumBicarbonateMeqL <= 14 || input.mentalStatus === 'drowsy') {
    severity = 'CAD Moderada';
  } else {
    severity = 'CAD Leve';
  }

  return {
    isDka: true,
    severity,
    icuIndicated,
    recommendation: icuIndicated
      ? 'Cetoacidosis Diabética SEVERA: Ingreso inmediato a UCI. Hidratación intensiva con cristaloides isotónicos, bomba de infusión continua de insulina regular (0.1 U/kg/h) tras confirmar K+ > 3.3 mEq/L, y monitorización horaria.'
      : `${severity}: Manejo protocolizado con fluidoterapia, titulación de insulina y reposición rigurosa de potasio.`
  };
}

// ==========================================
// 719: Expected Potassium Deficit in DKA
// ==========================================
export interface DkaPotassiumInput {
  measuredPotassiumMeqL: number;
  arterialPh: number;
}

export interface DkaPotassiumResult {
  potassiumDeficitWarning: string;
  canStartInsulinSafely: boolean;
  replacementRule: string;
}

export function evaluateDkaPotassium(input: DkaPotassiumInput): DkaPotassiumResult {
  // Acidosis shifts K out of cells: each 0.1 decrease in pH elevates extracellular K by ~0.6 mEq/L
  const canStartInsulinSafely = input.measuredPotassiumMeqL >= 3.3;

  return {
    potassiumDeficitWarning:
      input.measuredPotassiumMeqL < 3.3
        ? '¡PELIGRO DE ARRITMIA LETAL! Potasio < 3.3 mEq/L. DETENER / NO INICIAR insulina. Reponer K+ intensivamente a 20-40 mEq/h hasta que K+ > 3.3 mEq/L.'
        : 'Potasio adecuado para iniciar infusión de insulina. Añadir 20-30 mEq de KCl por litro de fluido para mantener K+ entre 4.0 y 5.0 mEq/L.',
    canStartInsulinSafely,
    replacementRule:
      'A pesar de niveles medidos normales o elevados por la acidosis, existe un déficit corporal total masivo de potasio (3-5 mEq/kg) que descenderá rápidamente al infundir insulina y corregir la acidosis.'
  };
}

// ==========================================
// 720: Burch-Wartofsky Point Scale (BWPS) for Thyroid Storm
// ==========================================
export interface BwpsInput {
  temperatureC: number;
  cnsEffects: 'none' | 'mild_agitation' | 'moderate_delirium_psychosis' | 'severe_seizure_coma';
  giEffects: 'none' | 'diarrhea_nausea_vomiting_pain' | 'severe_jaundice';
  heartRateBpm: number;
  heartFailureGrade: 'none' | 'mild_pedal_edema' | 'moderate_bibasilar_rales' | 'severe_pulmonary_edema';
  atrialFibrillation: boolean;
  precipitantHistory: boolean;
}

export interface BwpsResult {
  score: number;
  category: 'Tormenta tiroidea altamente probable (Score ≥ 45)' | 'Tormenta tiroidea inminente (25 - 44)' | 'Poco probable (< 25)';
  recommendation: string;
}

export function calculateBwps(input: BwpsInput): BwpsResult {
  let score = 0;

  // Temperature
  if (input.temperatureC >= 40.0) score += 30;
  else if (input.temperatureC >= 39.5) score += 25;
  else if (input.temperatureC >= 39.0) score += 20;
  else if (input.temperatureC >= 38.4) score += 15;
  else if (input.temperatureC >= 37.8) score += 10;
  else if (input.temperatureC >= 37.2) score += 5;

  // CNS
  if (input.cnsEffects === 'severe_seizure_coma') score += 30;
  else if (input.cnsEffects === 'moderate_delirium_psychosis') score += 20;
  else if (input.cnsEffects === 'mild_agitation') score += 10;

  // GI
  if (input.giEffects === 'severe_jaundice') score += 20;
  else if (input.giEffects === 'diarrhea_nausea_vomiting_pain') score += 10;

  // Tachycardia
  if (input.heartRateBpm >= 140) score += 25;
  else if (input.heartRateBpm >= 130) score += 20;
  else if (input.heartRateBpm >= 120) score += 15;
  else if (input.heartRateBpm >= 110) score += 10;
  else if (input.heartRateBpm >= 100) score += 5;

  // Heart failure
  if (input.heartFailureGrade === 'severe_pulmonary_edema') score += 15;
  else if (input.heartFailureGrade === 'moderate_bibasilar_rales') score += 10;
  else if (input.heartFailureGrade === 'mild_pedal_edema') score += 5;

  // AF
  if (input.atrialFibrillation) score += 10;

  // Precipitant
  if (input.precipitantHistory) score += 10;

  let category: BwpsResult['category'];
  let recommendation = '';

  if (score >= 45) {
    category = 'Tormenta tiroidea altamente probable (Score ≥ 45)';
    recommendation =
      'EMERGENCIA ENDOCRINA. Iniciar tratamiento multimodal inmediato en UCI: 1) Betabloqueantes (Propranolol IV/VO), 2) Tionamidas (Propiltiouracilo 200 mg c/4h o Metimazol 20 mg c/4-6h), 3) Solución de Yodo / Lugol (1 hora DESPUÉS de la tionamida), 4) Corticoides (Hidrocortisona 100 mg c/8h IV).';
  } else if (score >= 25) {
    category = 'Tormenta tiroidea inminente (25 - 44)';
    recommendation = 'Alta sospecha de tormenta tiroidea inminente. Monitorización intensiva y tratamiento agresivo.';
  } else {
    category = 'Poco probable (< 25)';
    recommendation = 'Tormenta tiroidea improbable según criterios de Burch-Wartofsky.';
  }

  return { score, category, recommendation };
}

// ==========================================
// 721: Akamizu Criteria (Japan Thyroid Association) for Thyroid Storm
// ==========================================
export interface AkamizuInput {
  hasConfirmedThyrotoxicosis: boolean;
  cnsManifestation: boolean; // Restlessness, delirium, psychosis, somnolence, coma
  fever38OrHigher: boolean;
  tachycardia130OrHigher: boolean;
  heartFailureFeatures: boolean;
  giOrHepaticFeatures: boolean; // Nausea, diarrhea, jaundice (bilirubin >= 3.0)
}

export interface AkamizuResult {
  diagnosis: 'Tormenta Tiroidea Definitiva (TS1)' | 'Tormenta Tiroidea Sospechada (TS2)' | 'No cumple criterios';
}

export function evaluateAkamizuCriteria(input: AkamizuInput): AkamizuResult {
  if (!input.hasConfirmedThyrotoxicosis) {
    return { diagnosis: 'No cumple criterios' };
  }

  let nonCnsCount = 0;
  if (input.fever38OrHigher) nonCnsCount++;
  if (input.tachycardia130OrHigher) nonCnsCount++;
  if (input.heartFailureFeatures) nonCnsCount++;
  if (input.giOrHepaticFeatures) nonCnsCount++;

  // TS1 Definite:
  // 1. CNS manifestation + at least 1 other symptom (fever, tachycardia, CHF, GI/hepatic)
  // 2. Or Fever + Tachycardia + at least 1 of (CHF or GI/hepatic)
  if (input.cnsManifestation && nonCnsCount >= 1) {
    return { diagnosis: 'Tormenta Tiroidea Definitiva (TS1)' };
  }

  if (input.fever38OrHigher && input.tachycardia130OrHigher && (input.heartFailureFeatures || input.giOrHepaticFeatures)) {
    return { diagnosis: 'Tormenta Tiroidea Definitiva (TS1)' };
  }

  // TS2 Suspected:
  if (input.cnsManifestation || nonCnsCount >= 2) {
    return { diagnosis: 'Tormenta Tiroidea Sospechada (TS2)' };
  }

  return { diagnosis: 'No cumple criterios' };
}

// ==========================================
// 722: Free Thyroxine Index (FTI / ITL)
// ==========================================
export interface FtiInput {
  totalT4UgDl: number; // ug/dL (normal ~4.5 - 12.0)
  t3ResinUptakePercent: number; // % (normal ~25 - 35%)
}

export interface FtiResult {
  fti: number;
  interpretation: string;
}

export function calculateFti(input: FtiInput): FtiResult {
  // FTI = Total T4 * (T3 Uptake % / 100) or normalized
  const fti = Number(((input.totalT4UgDl * input.t3ResinUptakePercent) / 30).toFixed(1)); // normalized to 30% reference

  let interpretation = '';
  if (fti < 4.5) {
    interpretation = 'Índice de Tiroxina Libre disminuido: Compatible con Hipotiroidismo.';
  } else if (fti > 12.0) {
    interpretation = 'Índice de Tiroxina Libre elevado: Compatible con Hipertiroidismo / Tirotoxicosis.';
  } else {
    interpretation = 'Índice de Tiroxina Libre normal: Función tiroidea eutiroidea corregida por variaciones de TBG.';
  }

  return { fti, interpretation };
}
