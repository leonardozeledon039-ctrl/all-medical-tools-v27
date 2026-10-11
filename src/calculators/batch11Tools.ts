/**
 * Batch 11 Calculation Engines: Hepatology, Infectious Diseases & Sepsis (Tools 623 - 647)
 * Evidence-based clinical calculators and scoring systems:
 * - Baveno VII Criteria for Clinically Significant Portal Hypertension (CSPH)
 * - Maddrey Discriminant Function (MDF)
 * - Glasgow Alcoholic Hepatitis Score (GAHS)
 * - ABIC Score for Alcoholic Hepatitis
 * - Lille Model for Steroid Response in Alcoholic Hepatitis
 * - Serum-Ascites Albumin Gradient (SAAG / GASA)
 * - Spontaneous Bacterial Peritonitis (SBP) Diagnostic Criteria
 * - West Haven Criteria for Hepatic Encephalopathy
 * - International Club of Ascites (ICA) Criteria for HRS-AKI
 * - Age-Adjusted FIB-4 Index
 * - CLIF-C ACLF Score (Acute-on-Chronic Liver Failure)
 * - CLIF-C AD Score (Acutely Decompensated Cirrhosis)
 * - King's College Criteria for Liver Transplantation in Acute Liver Failure
 * - BCLC Staging System for Hepatocellular Carcinoma
 * - Milan Criteria for Liver Transplantation in HCC
 * - UCSF Criteria for Liver Transplantation in HCC
 * - Phoenix Pediatric Sepsis & Organ Dysfunction Score (2024 Consensus)
 * - Pitt Bacteremia Score
 * - MASCC Risk Index for Febrile Neutropenia
 * - CISNE Score for Febrile Neutropenia in Solid Tumors
 * - Vancomycin AUC24 / MIC Calculation
 * - Hartford Nomogram for Once-Daily Aminoglycosides
 * - Daptomycin Clearance & Renal Dosing
 * - Colistin Conversion (IU to mg CBA)
 * - LRINEC Score for Necrotizing Fasciitis
 */

// ==========================================
// 623: Baveno VII Criteria (de Franchis et al., J Hepatol 2022)
// ==========================================
export interface BavenoVIIInput {
  lsmKPa: number; // Liver Stiffness Measurement (FibroScan kPa)
  platelets: number; // Platelets /uL
  etiology: 'viral' | 'nash_alcohol' | 'other';
}

export interface BavenoVIIResult {
  canAvoidEndoscopy: boolean;
  csphExcluded: boolean;
  csphPresent: boolean;
  grayZone: boolean;
  recommendation: string;
  evidence: string;
}

export function calculateBavenoVII(input: BavenoVIIInput): BavenoVIIResult {
  const { lsmKPa, platelets } = input;
  // Baveno VII criteria to rule out CSPH / high-risk varices:
  // LSM < 20 kPa AND platelets > 150,000/uL -> low risk (<5%) of varices needing treatment (VNT)
  const canAvoidEndoscopy = lsmKPa < 20 && platelets > 150000;
  const csphExcluded = lsmKPa < 15 && platelets > 150000;
  const csphPresent = lsmKPa >= 25;
  const grayZone = !csphExcluded && !csphPresent;

  let recommendation = '';
  if (canAvoidEndoscopy) {
    recommendation = 'Bajo riesgo de várices esofágicas con riesgo de sangrado (<5%). Se puede evitar de forma segura la endoscopia digestiva de cribado. Control anual con elastografía y plaquetas.';
  } else if (csphPresent) {
    recommendation = 'Alta probabilidad de Hipertensión Portal Clínicamente Significativa (CSPH). Indicación de endoscopia de cribado o inicio de betabloqueantes no cardioselectivos (Carvedilol / Propranolol) para prevenir descompensación.';
  } else {
    recommendation = 'Zona intermedia / indeterminada. Se sugiere endoscopia alta de tamizaje o monitorización estrecha si existen otros factores de riesgo.';
  }

  return {
    canAvoidEndoscopy,
    csphExcluded,
    csphPresent,
    grayZone,
    recommendation,
    evidence: 'Consenso Baveno VII (J Hepatol 2022;76(4):959-974)'
  };
}

// ==========================================
// 624: Maddrey Discriminant Function (MDF)
// ==========================================
export interface MaddreyInput {
  patientPT: number; // seconds
  controlPT: number; // seconds
  totalBilirubinMgDl: number; // mg/dL
}

export interface MaddreyResult {
  mdf: number;
  severe: boolean;
  interpretation: string;
  thirtyDayMortalityEstimate: string;
}

export function calculateMaddrey(input: MaddreyInput): MaddreyResult {
  const diffPT = Math.max(0, input.patientPT - input.controlPT);
  const mdf = Number((4.6 * diffPT + input.totalBilirubinMgDl).toFixed(1));
  const severe = mdf >= 32;

  return {
    mdf,
    severe,
    interpretation: severe
      ? 'Hepatitis alcohólica severa (MDF ≥ 32). Indicación de tratamiento con corticosteroides (Prednisolona 40 mg/día) salvo contraindicación.'
      : 'Hepatitis alcohólica no severa (MDF < 32). Buen pronóstico a corto plazo, no se benefician de terapia con corticosteroides.',
    thirtyDayMortalityEstimate: severe ? '35% a 50% sin tratamiento' : '< 10%'
  };
}

// ==========================================
// 625: Glasgow Alcoholic Hepatitis Score (GAHS)
// ==========================================
export interface GahsInput {
  age: number;
  wbcCount: number; // 10^9 / L (or x1000/uL)
  ureaMmolL: number; // mmol/L (if mg/dL divide by 6 for BUN or 2.14 for urea)
  ptRatioOrInr: number; // PT ratio (patient PT / control PT)
  bilirubinMgDl: number; // mg/dL
}

export interface GahsResult {
  score: number;
  highRisk: boolean;
  interpretation: string;
}

export function calculateGahs(input: GahsInput): GahsResult {
  let score = 0;
  // Age
  score += input.age < 50 ? 1 : 2;
  // WBC
  score += input.wbcCount < 15 ? 1 : 2;
  // Urea mmol/L
  score += input.ureaMmolL < 5 ? 1 : 2;
  // PT ratio
  if (input.ptRatioOrInr < 1.5) score += 1;
  else if (input.ptRatioOrInr <= 2.0) score += 2;
  else score += 3;
  // Bilirubin: <125 umol/L (~7.3 mg/dL) = 1; 125-175 (~7.3-10.2) = 2; >175 (>10.2) = 3
  if (input.bilirubinMgDl < 7.3) score += 1;
  else if (input.bilirubinMgDl <= 10.2) score += 2;
  else score += 3;

  const highRisk = score >= 9;
  return {
    score,
    highRisk,
    interpretation: highRisk
      ? 'GAHS ≥ 9: Alto riesgo de mortalidad a 28 días (~40-50%). Los pacientes con MDF ≥ 32 y GAHS ≥ 9 presentan beneficio demostrado con corticoides.'
      : 'GAHS < 9: Riesgo moderado/bajo de mortalidad a 28 días (~13%). Supervivencia favorable.'
  };
}

// ==========================================
// 626: ABIC Score for Alcoholic Hepatitis
// ==========================================
export interface AbicInput {
  age: number;
  serumBilirubinMgDl: number;
  inr: number;
  serumCreatinineMgDl: number;
}

export interface AbicResult {
  score: number;
  riskClass: 'low' | 'intermediate' | 'high';
  survival90Days: string;
}

export function calculateAbic(input: AbicInput): AbicResult {
  const score = Number(
    (input.age * 0.1 + input.serumBilirubinMgDl * 0.08 + input.inr * 0.8 + input.serumCreatinineMgDl * 0.3).toFixed(2)
  );

  let riskClass: 'low' | 'intermediate' | 'high' = 'low';
  let survival90Days = '100%';

  if (score < 6.71) {
    riskClass = 'low';
    survival90Days = '100% de supervivencia estimada a 90 días';
  } else if (score <= 8.99) {
    riskClass = 'intermediate';
    survival90Days = '70% de supervivencia estimada a 90 días (Mortalidad ~30%)';
  } else {
    riskClass = 'high';
    survival90Days = '25% de supervivencia estimada a 90 días (Mortalidad ~75%)';
  }

  return { score, riskClass, survival90Days };
}

// ==========================================
// 627: Lille Model (Day 7 Corticosteroid Response)
// ==========================================
export interface LilleInput {
  age: number;
  albuminGPerL: number; // g/L (if g/dL multiply by 10)
  biliDay0MgDl: number; // mg/dL
  biliDay7MgDl: number; // mg/dL
  renalInsufficiency: boolean; // Creatinine > 1.3 mg/dL or CrCl < 40
  ptSecondsOrInr: number; // Prothrombin time in seconds or INR
}

export interface LilleResult {
  score: number;
  responder: boolean;
  recommendation: string;
}

export function calculateLille(input: LilleInput): LilleResult {
  // Convert bili to umol/L (1 mg/dL = 17.1 umol/L)
  const bili0 = input.biliDay0MgDl * 17.1;
  const bili7 = input.biliDay7MgDl * 17.1;
  const diffBili = bili0 - bili7;
  const renal = input.renalInsufficiency ? 1 : 0;

  const R =
    3.19 -
    0.101 * input.age +
    0.147 * input.albuminGPerL +
    0.0165 * diffBili -
    0.206 * renal -
    0.0065 * bili0 -
    0.0096 * input.ptSecondsOrInr;

  const expNegR = Math.exp(-R);
  const score = Number((expNegR / (1 + expNegR)).toFixed(3));
  const responder = score < 0.45;

  return {
    score,
    responder,
    recommendation: responder
      ? 'Respondedor al tratamiento (Score < 0.45). Completar ciclo de 28 días de corticosteroides (supervivencia a 6 meses ~85%).'
      : 'No respondedor (Score ≥ 0.45). Suspender corticosteroides por falta de beneficio y elevado riesgo de infección letal. Evaluar trasplante hepático precoz según criterios.'
  };
}

// ==========================================
// 628: Serum-Ascites Albumin Gradient (GASA / SAAG)
// ==========================================
export interface GasaInput {
  serumAlbuminGDl: number; // g/dL
  asciticAlbuminGDl: number; // g/dL
}

export interface GasaResult {
  gradient: number;
  portalHypertension: boolean;
  differentialDiagnoses: string[];
}

export function calculateGasa(input: GasaInput): GasaResult {
  const gradient = Number((input.serumAlbuminGDl - input.asciticAlbuminGDl).toFixed(2));
  const portalHypertension = gradient >= 1.1;

  return {
    gradient,
    portalHypertension,
    differentialDiagnoses: portalHypertension
      ? [
          'Cirrosis hepática (>80%)',
          'Insuficiencia cardíaca congestiva',
          'Síndrome de Budd-Chiari',
          'Metástasis hepáticas masivas',
          'Trombosis de la vena porta',
          'Mixedema'
        ]
      : [
          'Carcinomatosis peritoneal',
          'Tuberculosis peritoneal',
          'Pancreatitis aguda / pseudoquiste',
          'Síndrome nefrótico',
          'Peritonitis bacteriana secundaria a perforación',
          'Vasculitis'
        ]
  };
}

// ==========================================
// 629: Spontaneous Bacterial Peritonitis (SBP) Criteria
// ==========================================
export interface SbpInput {
  asciticPmnCount: number; // PMN / mm3 (neutrophils)
  culturePositive: boolean;
  totalProteinGDl: number; // g/dL
  glucoseMgDl: number; // mg/dL
  ldhUPerL: number; // U/L
  upperNormalSerumLdh?: number;
}

export interface SbpResult {
  diagnosis: 'SBP' | 'Culture-Negative Neutrocytic Ascites' | 'Monomicrobial Non-neutrocytic Bacterascites' | 'Secondary Peritonitis Suspicion' | 'Negative';
  antibioticsIndicated: boolean;
  recommendation: string;
}

export function calculateSbp(input: SbpInput): SbpResult {
  const hasNeutrocyticAscites = input.asciticPmnCount >= 250;
  const isSecondarySuspicious =
    input.totalProteinGDl > 1.0 &&
    input.glucoseMgDl < 50 &&
    input.ldhUPerL > 250;

  if (isSecondarySuspicious && hasNeutrocyticAscites) {
    return {
      diagnosis: 'Secondary Peritonitis Suspicion',
      antibioticsIndicated: true,
      recommendation: 'Alta sospecha de peritonitis bacteriana secundaria (perforación visceral). Solicitar TC abdominal urgente y valoración quirúrgica inmediata junto a cobertura antibiótica de amplio espectro.'
    };
  }

  if (hasNeutrocyticAscites && input.culturePositive) {
    return {
      diagnosis: 'SBP',
      antibioticsIndicated: true,
      recommendation: 'Peritonitis Bacteriana Espontánea confirmada (PMN ≥ 250 + cultivo +). Iniciar Cefotaxima / Ceftriaxona IV 2g/día + Albúmina IV (1.5 g/kg en día 1 y 1.0 g/kg en día 3) para prevenir síndrome hepatorrenal.'
    };
  }

  if (hasNeutrocyticAscites && !input.culturePositive) {
    return {
      diagnosis: 'Culture-Negative Neutrocytic Ascites',
      antibioticsIndicated: true,
      recommendation: 'Ascitis neutrocítica con cultivo negativo (PMN ≥ 250). Requiere el mismo tratamiento antibiótico y expansión con albúmina que la PBE confirmada.'
    };
  }

  if (!hasNeutrocyticAscites && input.culturePositive) {
    return {
      diagnosis: 'Monomicrobial Non-neutrocytic Bacterascites',
      antibioticsIndicated: false,
      recommendation: 'Bacterascitis no neutrocítica. Si el paciente presenta síntomas sistémicos o dolor, tratar; si está asintomático, repetir paracentesis diagnóstica antes de iniciar antibióticos.'
    };
  }

  return {
    diagnosis: 'Negative',
    antibioticsIndicated: false,
    recommendation: 'Líquido ascítico no inflamatorio (< 250 PMN/mm3). Sin evidencia de infección activa del líquido ascítico.'
  };
}

// ==========================================
// 630: West Haven Criteria for Hepatic Encephalopathy
// ==========================================
export type WestHavenGrade = 0 | 1 | 2 | 3 | 4;

export interface WestHavenResult {
  grade: WestHavenGrade;
  title: string;
  clinicalFeatures: string;
  management: string;
}

export function getWestHavenCriteria(grade: WestHavenGrade): WestHavenResult {
  const map: Record<WestHavenGrade, WestHavenResult> = {
    0: {
      grade: 0,
      title: 'Grado 0 (Encefalopatía mínima / subclínica)',
      clinicalFeatures: 'Sin anomalías clínicas evidentes. Solo detectable con pruebas psicométricas o neurofisiológicas.',
      management: 'No requiere hospitalización. Considerar lactulosa o rifaximina si afecta conducción o calidad de vida.'
    },
    1: {
      grade: 1,
      title: 'Grado 1 (Leve)',
      clinicalFeatures: 'Falta de atención, euforia o ansiedad, irritabilidad, alteración del patrón de sueño (inversión vigilia-sueño). Asterixis ausente o leve temblor.',
      management: 'Buscar factor precipitante (estreñimiento, infección, sangrado, diuréticos). Iniciar Lactulosa VO (20-30 g 2-3 veces/día).'
    },
    2: {
      grade: 2,
      title: 'Grado 2 (Moderada)',
      clinicalFeatures: 'Letargia, apatía, desorientación temporal evidente, cambios de personalidad, comportamiento inapropiado. Asterixis (flapping) presente y fácil de provocar.',
      management: 'Hospitalización. Corregir precipitante. Lactulosa titulada para 2-3 deposiciones blandas/día + Rifaximina 550 mg c/12h.'
    },
    3: {
      grade: 3,
      title: 'Grado 3 (Grave)',
      clinicalFeatures: 'Somnolencia marcada o estupor, pero responde a estímulos verbales o dolorosos. Desorientación temporoespacial completa, lenguaje incoherente o ininteligible.',
      management: 'Monitoreo continuo en unidad de cuidados intermedios/intensivos. Posición semifowler. Lactulosa por sonda nasogástrica o enemas.'
    },
    4: {
      grade: 4,
      title: 'Grado 4 (Coma)',
      clinicalFeatures: 'Coma profundo. No responde a la voz ni al dolor. Postura de decorticación/descerebración o hipotonía flácida.',
      management: 'Ingreso inmediato a UCI. Intubación orotraqueal para protección de vía aérea. Enemas de lactulosa. Tratamiento de edema cerebral si aplica.'
    }
  };
  return map[grade];
}

// ==========================================
// 631: ICA Criteria for HRS-AKI (International Club of Ascites 2015)
// ==========================================
export interface HrsAkiInput {
  hasCirrhosisAndAscites: boolean;
  baselineCreatinineMgDl: number;
  currentCreatinineMgDl: number;
  diureticsStoppedFor48h: boolean;
  albuminExpansionGiven: boolean; // Albumin 1g/kg/day for 2 days
  activeShock: boolean;
  recentNephrotoxicDrugs: boolean;
  microscopicHematuriaOrProteinuria: boolean; // >50 RBC or >500 mg/d
}

export interface HrsAkiResult {
  hasAki: boolean;
  akiStage: 'No AKI' | 'Stage 1A' | 'Stage 1B' | 'Stage 2' | 'Stage 3';
  meetsHrsCriteria: boolean;
  recommendation: string;
}

export function evaluateHrsAki(input: HrsAkiInput): HrsAkiResult {
  const crRise = input.currentCreatinineMgDl - input.baselineCreatinineMgDl;
  const ratio = input.currentCreatinineMgDl / Math.max(0.1, input.baselineCreatinineMgDl);

  let hasAki = false;
  let akiStage: HrsAkiResult['akiStage'] = 'No AKI';

  if (crRise >= 0.3 || ratio >= 1.5) {
    hasAki = true;
    if (ratio >= 3.0 || input.currentCreatinineMgDl >= 4.0) {
      akiStage = 'Stage 3';
    } else if (ratio >= 2.0) {
      akiStage = 'Stage 2';
    } else {
      akiStage = input.currentCreatinineMgDl < 1.5 ? 'Stage 1A' : 'Stage 1B';
    }
  }

  const meetsHrsCriteria =
    input.hasCirrhosisAndAscites &&
    hasAki &&
    input.diureticsStoppedFor48h &&
    input.albuminExpansionGiven &&
    !input.activeShock &&
    !input.recentNephrotoxicDrugs &&
    !input.microscopicHematuriaOrProteinuria;

  let recommendation = '';
  if (meetsHrsCriteria) {
    recommendation =
      'Cumple criterios de Síndrome Hepatorrenal tipo AKI (HRS-AKI). Iniciar tratamiento vasoconstrictor precoz (Terlipresina en infusión continua + Albúmina humana al 20%, o Noradrenalina en UCI) y remitir para trasplante hepático.';
  } else if (!hasAki) {
    recommendation = 'No cumple criterios de daño renal agudo (AKI). Función renal estable.';
  } else if (!input.diureticsStoppedFor48h || !input.albuminExpansionGiven) {
    recommendation =
      'Presenta AKI. Suspender diuréticos e iniciar expansión de volumen plasmático con albúmina (1 g/kg/día por 48 horas) antes de diagnosticar HRS.';
  } else {
    recommendation =
      'Presenta AKI probablemente no HRS (posible NTA, nefropatía intrínseca, shock o nefrotoxicidad). Descartar glomerulopatía asociada o causa parenquimatosa.';
  }

  return { hasAki, akiStage, meetsHrsCriteria, recommendation };
}

// ==========================================
// 632: Age-Adjusted FIB-4 Index
// ==========================================
export interface Fib4Input {
  age: number;
  ast: number; // U/L
  alt: number; // U/L
  platelets: number; // x10^9 / L (e.g. 150 for 150,000/uL)
}

export interface Fib4Result {
  score: number;
  riskCategory: 'Bajo riesgo (F0-F1)' | 'Indeterminado (Zona gris)' | 'Alto riesgo de fibrosis avanzada (F3-F4)';
  cutoffUsed: string;
  recommendation: string;
}

export function calculateAgeAdjustedFib4(input: Fib4Input): Fib4Result {
  const score = Number(((input.age * input.ast) / (input.platelets * Math.sqrt(input.alt))).toFixed(2));
  const isElderly = input.age >= 65;
  const lowerCutoff = isElderly ? 2.0 : 1.3;
  const upperCutoff = 2.67;

  let riskCategory: Fib4Result['riskCategory'];
  let recommendation = '';

  if (score < lowerCutoff) {
    riskCategory = 'Bajo riesgo (F0-F1)';
    recommendation = 'Alta probabilidad de descartar fibrosis avanzada (VPN >90%). Seguimiento clínico en atención primaria cada 1-2 años sin necesidad de elastografía inmediata.';
  } else if (score > upperCutoff) {
    riskCategory = 'Alto riesgo de fibrosis avanzada (F3-F4)';
    recommendation = 'Alta probabilidad de fibrosis avanzada o cirrosis (VPP >80%). Derivación prioritaria a Hepatología para elastografía transitoria (FibroScan) o biopsia hepática.';
  } else {
    riskCategory = 'Indeterminado (Zona gris)';
    recommendation = 'Riesgo intermedio. Se aconseja prueba de segunda línea (Elastografía transitoria FibroScan o ELF test) para estratificación definitiva.';
  }

  return {
    score,
    riskCategory,
    cutoffUsed: `Punto de corte inferior ajustado por edad (${isElderly ? '≥65 años: <2.0' : '<65 años: <1.30'}). Corte superior: >2.67`,
    recommendation
  };
}

// ==========================================
// 633: CLIF-C ACLF Score (Acute-on-Chronic Liver Failure)
// ==========================================
export interface ClifAcflInput {
  clifOfScore: number; // Organ failure score (between 6 and 18)
  age: number;
  wbc: number; // x10^9 / L
}

export interface ClifAcflResult {
  score: number;
  mortality28d: string;
  mortality90d: string;
}

export function calculateClifAclf(input: ClifAcflInput): ClifAcflResult {
  // CLIF-C ACLF = 10 * [0.33 * CLIF-OF + 0.04 * Age + 0.63 * ln(WBC) - 2]
  const score = Math.round(
    10 * (0.33 * input.clifOfScore + 0.04 * input.age + 0.63 * Math.log(Math.max(1, input.wbc)) - 2)
  );

  let mortality28d = '';
  let mortality90d = '';

  if (score <= 32) {
    mortality28d = 'Mortalidad a 28 días < 10%';
    mortality90d = 'Mortalidad a 90 días < 15%';
  } else if (score <= 45) {
    mortality28d = 'Mortalidad a 28 días ~25%';
    mortality90d = 'Mortalidad a 90 días ~40%';
  } else if (score <= 64) {
    mortality28d = 'Mortalidad a 28 días ~50%';
    mortality90d = 'Mortalidad a 90 días ~70%';
  } else {
    mortality28d = 'Mortalidad a 28 días > 80%';
    mortality90d = 'Mortalidad a 90 días > 90% (Fallo multiorgánico extremo)';
  }

  return { score, mortality28d, mortality90d };
}

// ==========================================
// 634: CLIF-C AD Score (Acutely Decompensated Cirrhosis)
// ==========================================
export interface ClifAdInput {
  age: number;
  serumSodiumMeqL: number; // mEq/L
  wbc: number; // x10^9 / L
  creatinineMgDl: number; // mg/dL
  inr: number;
}

export interface ClifAdResult {
  score: number;
  riskGroup: 'Bajo riesgo (Score ≤ 45)' | 'Riesgo intermedio (46 - 59)' | 'Alto riesgo (Score ≥ 60)';
  threeMonthMortality: string;
}

export function calculateClifAd(input: ClifAdInput): ClifAdResult {
  // CLIF-C AD = 10 * [0.03*Age + 0.66*ln(Cr) + 1.71*ln(INR) + 0.88*ln(WBC) - 0.05*Na + 8]
  const score = Math.round(
    10 *
      (0.03 * input.age +
        0.66 * Math.log(Math.max(0.2, input.creatinineMgDl)) +
        1.71 * Math.log(Math.max(0.5, input.inr)) +
        0.88 * Math.log(Math.max(1, input.wbc)) -
        0.05 * input.serumSodiumMeqL +
        8)
  );

  let riskGroup: ClifAdResult['riskGroup'];
  let threeMonthMortality = '';

  if (score <= 45) {
    riskGroup = 'Bajo riesgo (Score ≤ 45)';
    threeMonthMortality = 'Mortalidad a 3 meses < 2% (candidato a alta precoz)';
  } else if (score <= 59) {
    riskGroup = 'Riesgo intermedio (46 - 59)';
    threeMonthMortality = 'Mortalidad a 3 meses ~10% (hospitalización estándar)';
  } else {
    riskGroup = 'Alto riesgo (Score ≥ 60)';
    threeMonthMortality = 'Mortalidad a 3 meses > 30% (considerar monitorización intensiva o trasplante)';
  }

  return { score, riskGroup, threeMonthMortality };
}

// ==========================================
// 635: King's College Criteria for Acute Liver Failure
// ==========================================
export interface KingsCollegeInput {
  etiology: 'acetaminophen' | 'non_acetaminophen';
  arterialPhUnder730: boolean;
  lactateOver30AfterResuscitation?: boolean; // For paracetamol
  grade3Or4Encephalopathy: boolean;
  serumCreatinineOver34: boolean; // > 3.4 mg/dL (300 umol/L)
  inrOver65: boolean; // INR > 6.5 (PT > 100 s)
  // Non-acetaminophen additional:
  ageUnder10OrOver40?: boolean;
  jaundiceToEncephalopathyOver7Days?: boolean;
  bilirubinOver175?: boolean; // > 17.5 mg/dL (300 umol/L)
}

export interface KingsCollegeResult {
  meetsCriteria: boolean;
  mortalityWithoutTransplant: string;
  recommendation: string;
}

export function evaluateKingsCollege(input: KingsCollegeInput): KingsCollegeResult {
  let meetsCriteria = false;

  if (input.etiology === 'acetaminophen') {
    if (input.arterialPhUnder730 || input.lactateOver30AfterResuscitation) {
      meetsCriteria = true;
    } else if (input.grade3Or4Encephalopathy && input.serumCreatinineOver34 && input.inrOver65) {
      meetsCriteria = true;
    }
  } else {
    // Non-acetaminophen
    if (input.inrOver65) {
      meetsCriteria = true;
    } else {
      let nonParacetamolPoints = 0;
      if (input.ageUnder10OrOver40) nonParacetamolPoints++;
      if (input.jaundiceToEncephalopathyOver7Days) nonParacetamolPoints++;
      if (input.bilirubinOver175) nonParacetamolPoints++;
      if (input.inrOver65) nonParacetamolPoints++;
      if (input.grade3Or4Encephalopathy) nonParacetamolPoints++;
      if (nonParacetamolPoints >= 3) meetsCriteria = true;
    }
  }

  return {
    meetsCriteria,
    mortalityWithoutTransplant: meetsCriteria ? '> 80% sin trasplante hepático de urgencia' : '< 40%',
    recommendation: meetsCriteria
      ? 'Criterios de King\'s College POSITIVOS. Indicación de enlistamiento inmediato para trasplante hepático de emergencia (Código 0 / Urgencia Cero).'
      : 'Criterios de King\'s College no cumplidos por el momento. Mantener soporte metabólico intensivo y monitorización continua en UCI.'
  };
}

// ==========================================
// 636: BCLC Staging System (Barcelona Clinic Liver Cancer 2022)
// ==========================================
export interface BclcInput {
  ecogPs: 0 | 1 | 2 | 3 | 4;
  childPughClass: 'A' | 'B' | 'C';
  noduleCount: number;
  maxNoduleDiameterCm: number;
  macrovascularInvasion: boolean;
  extrahepaticSpread: boolean;
  preservedLiverFunction: boolean;
}

export interface BclcResult {
  stage: '0 (Muy precoz)' | 'A (Precoz)' | 'B (Intermedio)' | 'C (Avanzado)' | 'D (Terminal)';
  primaryTreatment: string;
  medianSurvival: string;
}

export function calculateBclc(input: BclcInput): BclcResult {
  if (input.childPughClass === 'C' && input.ecogPs > 2) {
    return {
      stage: 'D (Terminal)',
      primaryTreatment: 'Mejor tratamiento de soporte (BSC) y cuidados paliativos.',
      medianSurvival: '< 3 meses'
    };
  }

  if (input.macrovascularInvasion || input.extrahepaticSpread || input.ecogPs === 1 || input.ecogPs === 2) {
    return {
      stage: 'C (Avanzado)',
      primaryTreatment: 'Inmunoterapia sistémica combinada (Atezolizumab + Bevacizumab, o Durvalumab + Tremelimumab) o inhibidores de tirosina quinasa (Lenvatinib / Sorafenib).',
      medianSurvival: '> 2 años con inmunoterapia'
    };
  }

  if (input.noduleCount === 1 && input.maxNoduleDiameterCm <= 2 && input.ecogPs === 0 && input.childPughClass === 'A') {
    return {
      stage: '0 (Muy precoz)',
      primaryTreatment: 'Ablación térmica percutánea por radiofrecuencia/microondas o resección quirúrgica.',
      medianSurvival: '> 5 años (>70%)'
    };
  }

  if (
    (input.noduleCount === 1 || (input.noduleCount <= 3 && input.maxNoduleDiameterCm <= 3)) &&
    input.ecogPs === 0 &&
    input.childPughClass !== 'C'
  ) {
    return {
      stage: 'A (Precoz)',
      primaryTreatment: 'Resección quirúrgica, trasplante hepático (si cumple Milán) o ablación local.',
      medianSurvival: '> 5 años'
    };
  }

  return {
    stage: 'B (Intermedio)',
    primaryTreatment: 'Quimioembolización transarterial (TACE), trasplante hepático (en criterios extendidos seleccionados) o terapia sistémica.',
    medianSurvival: '> 2.5 - 3 años'
  };
}

// ==========================================
// 637: Milan Criteria for Liver Transplantation in HCC
// ==========================================
export interface MilanInput {
  numberOfTumors: number;
  maxDiameterCm: number;
  macrovascularInvasion: boolean;
  extrahepaticSpread: boolean;
}

export interface MilanResult {
  withinMilan: boolean;
  survivalPostTransplant5y: string;
  recommendation: string;
}

export function evaluateMilanCriteria(input: MilanInput): MilanResult {
  if (input.macrovascularInvasion || input.extrahepaticSpread) {
    return {
      withinMilan: false,
      survivalPostTransplant5y: '< 20% (contraindicación por invasión macrovascular/metástasis)',
      recommendation: 'Fuera de criterios de Milán. No candidato a trasplante estándar; evaluar terapia sistémica o radioterapia interna.'
    };
  }

  const withinMilan =
    (input.numberOfTumors === 1 && input.maxDiameterCm <= 5.0) ||
    (input.numberOfTumors >= 2 && input.numberOfTumors <= 3 && input.maxDiameterCm <= 3.0);

  return {
    withinMilan,
    survivalPostTransplant5y: withinMilan ? '> 70% de supervivencia libre de recurrencia a 5 años' : '< 50%',
    recommendation: withinMilan
      ? 'DENTRO de Criterios de Milán. Candidato a inclusión en lista de trasplante hepático con asignación de puntos MELD prioritarios.'
      : 'FUERA de Criterios de Milán. Evaluar criterios extendidos (UCSF) o protocolo de downstaging tumoral mediante TACE/ablación.'
  };
}

// ==========================================
// 638: UCSF Criteria for Liver Transplantation in HCC
// ==========================================
export interface UcsfInput {
  numberOfTumors: number;
  maxDiameterCm: number;
  totalTumorDiameterSumCm: number;
  macrovascularInvasion: boolean;
  extrahepaticSpread: boolean;
}

export interface UcsfResult {
  withinUcsf: boolean;
  recommendation: string;
}

export function evaluateUcsfCriteria(input: UcsfInput): UcsfResult {
  if (input.macrovascularInvasion || input.extrahepaticSpread) {
    return {
      withinUcsf: false,
      recommendation: 'Excluido por invasión vascular macroscópica o metástasis extrahepáticas.'
    };
  }

  const withinUcsf =
    (input.numberOfTumors === 1 && input.maxDiameterCm <= 6.5) ||
    (input.numberOfTumors >= 2 &&
      input.numberOfTumors <= 3 &&
      input.maxDiameterCm <= 4.5 &&
      input.totalTumorDiameterSumCm <= 8.0);

  return {
    withinUcsf,
    recommendation: withinUcsf
      ? 'Cumple criterios expandidos UCSF. Excelente tasa de supervivencia postrasplante similar a Milán (~70-75% a 5 años) en centros con protocolos extendidos.'
      : 'Supera los límites de los criterios UCSF.'
  };
}

// ==========================================
// 639: Phoenix Pediatric Sepsis Score (JAMA 2024 Consensus)
// ==========================================
export interface PhoenixInput {
  respiratoryPoints: 0 | 1 | 2 | 3;
  cardiovascularPoints: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  coagulationPoints: 0 | 1 | 2;
  neurologicPoints: 0 | 1 | 2;
  suspectedInfection: boolean;
}

export interface PhoenixResult {
  totalScore: number;
  sepsis: boolean;
  septicShock: boolean;
  interpretation: string;
}

export function calculatePhoenixScore(input: PhoenixInput): PhoenixResult {
  const totalScore =
    input.respiratoryPoints +
    input.cardiovascularPoints +
    input.coagulationPoints +
    input.neurologicPoints;

  const sepsis = input.suspectedInfection && totalScore >= 2;
  const septicShock = sepsis && input.cardiovascularPoints >= 1;

  let interpretation = '';
  if (septicShock) {
    interpretation = 'Cumple criterios de SHOCK SÉPTICO PEDIÁTRICO (Phoenix Score ≥2 con disfunción cardiovascular ≥1 punto). Alta mortalidad hospitalaria. Reanimación intensiva inmediata.';
  } else if (sepsis) {
    interpretation = 'Cumple criterios de SEPSIS PEDIÁTRICA (Phoenix Score ≥2 en presencia de sospecha de infección). Disfunción orgánica que amenaza la vida.';
  } else {
    interpretation = 'Sin disfunción orgánica suficiente para sepsis bajo criterios Phoenix 2024 (Puntaje < 2). Monitorizar evolución.';
  }

  return { totalScore, sepsis, septicShock, interpretation };
}

// ==========================================
// 640: Pitt Bacteremia Score
// ==========================================
export interface PittInput {
  temperatureC: number;
  hypotension: boolean; // SBP < 90 or need for pressors
  mechanicalVentilation: boolean;
  cardiacArrest: boolean;
  mentalStatus: 'alert' | 'disoriented' | 'stuporous' | 'comatose';
}

export interface PittResult {
  score: number;
  critical: boolean;
  mortalityEstimate: string;
}

export function calculatePittBacteremia(input: PittInput): PittResult {
  let score = 0;
  // Temp
  if (input.temperatureC <= 35.0 || input.temperatureC >= 40.0) score += 2;
  else if (input.temperatureC <= 36.0 || input.temperatureC >= 39.0) score += 1;

  // Hypotension
  if (input.hypotension) score += 2;

  // Mechanical ventilation
  if (input.mechanicalVentilation) score += 2;

  // Cardiac arrest
  if (input.cardiacArrest) score += 4;

  // Mental status
  if (input.mentalStatus === 'disoriented') score += 1;
  else if (input.mentalStatus === 'stuporous') score += 2;
  else if (input.mentalStatus === 'comatose') score += 4;

  const critical = score >= 4;

  return {
    score,
    critical,
    mortalityEstimate: critical
      ? 'Score ≥ 4: Bacteriemia crítica de alto riesgo (Mortalidad a 14 días ~30-50%). Requiere monitorización en UCI y optimización inmediata de antibióticos.'
      : 'Score < 4: Riesgo moderado/bajo de mortalidad atribuible a bacteriemia (<10%).'
  };
}

// ==========================================
// 641: MASCC Risk Index for Febrile Neutropenia
// ==========================================
export interface MasccInput {
  burdenOfIllness: 'none_or_mild' | 'moderate' | 'severe';
  noHypotension: boolean; // SBP > 90 mmHg (5 pts)
  noCopd: boolean; // No chronic obstructive pulmonary disease (4 pts)
  solidTumorOrNoPriorFungal: boolean; // Solid tumor or hematologic without prior fungal (4 pts)
  noDehydration: boolean; // No dehydration requiring parenteral fluids (3 pts)
  outpatientAtOnset: boolean; // Outpatient status at onset of fever (3 pts)
  ageUnder60: boolean; // Age < 60 years (2 pts)
}

export interface MasccResult {
  score: number;
  lowRisk: boolean;
  recommendation: string;
}

export function calculateMascc(input: MasccInput): MasccResult {
  let score = 0;
  if (input.burdenOfIllness === 'none_or_mild') score += 5;
  else if (input.burdenOfIllness === 'moderate') score += 3;

  if (input.noHypotension) score += 5;
  if (input.noCopd) score += 4;
  if (input.solidTumorOrNoPriorFungal) score += 4;
  if (input.noDehydration) score += 3;
  if (input.outpatientAtOnset) score += 3;
  if (input.ageUnder60) score += 2;

  const lowRisk = score >= 26;

  return {
    score,
    lowRisk,
    recommendation: lowRisk
      ? 'MASCC ≥ 26: Neutropenia febril de BAJO RIESGO (<5% complicaciones graves, mortalidad <1%). Candidato a terapia antibiótica oral y manejo ambulatorio o alta precoz.'
      : 'MASCC < 26: Neutropenia febril de ALTO RIESGO. Requiere ingreso hospitalario inmediato, hemocultivos y antibióticos intravenosos antipseudomónicos (Piperacilina-Tazobactam, Cefepima o Meropenem).'
  };
}

// ==========================================
// 642: CISNE Score for Febrile Neutropenia in Solid Tumors
// ==========================================
export interface CisneInput {
  ecogPsOver1: boolean; // ECOG PS >= 2 (2 pts)
  copd: boolean; // COPD (1 pt)
  chronicCardiovascularDisease: boolean; // (1 pt)
  mucositisNciOver1: boolean; // Mucositis >= Grade 2 (1 pt)
  monocytesUnder200: boolean; // Monocytes < 200/uL (1 pt)
  stressHyperglycemia: boolean; // Blood glucose >= 120 mg/dL (2 pts)
}

export interface CisneResult {
  score: number;
  riskClass: 'Bajo riesgo (0 pts)' | 'Riesgo intermedio (1-2 pts)' | 'Alto riesgo (≥3 pts)';
  severeComplicationRate: string;
}

export function calculateCisne(input: CisneInput): CisneResult {
  let score = 0;
  if (input.ecogPsOver1) score += 2;
  if (input.copd) score += 1;
  if (input.chronicCardiovascularDisease) score += 1;
  if (input.mucositisNciOver1) score += 1;
  if (input.monocytesUnder200) score += 1;
  if (input.stressHyperglycemia) score += 2;

  let riskClass: CisneResult['riskClass'];
  let severeComplicationRate = '';

  if (score === 0) {
    riskClass = 'Bajo riesgo (0 pts)';
    severeComplicationRate = '1.1% de complicaciones mayores. Paciente clínicamente estable candidato a manejo ambulatorio.';
  } else if (score <= 2) {
    riskClass = 'Riesgo intermedio (1-2 pts)';
    severeComplicationRate = '6.2% de complicaciones mayores. Requiere observación hospitalaria estrecha.';
  } else {
    riskClass = 'Alto riesgo (≥3 pts)';
    severeComplicationRate = '36% de complicaciones mayores o shock séptico. Hospitalización obligatoria y monitorización.';
  }

  return { score, riskClass, severeComplicationRate };
}

// ==========================================
// 643: Vancomycin AUC24 / MIC Calculation
// ==========================================
export interface VancomycinAucInput {
  dailyDoseMg: number; // e.g. 2000 mg (1000 mg q12h)
  clearanceLPerHr: number; // Vancomycin clearance in L/h (often ~0.048 * CrCl or 0.65 * CrCl)
  micMgL: number; // MIC in mg/L (usually 1.0 mg/L)
}

export interface VancomycinAucResult {
  auc24: number;
  aucToMicRatio: number;
  therapeuticTargetMet: boolean;
  interpretation: string;
}

export function calculateVancomycinAuc(input: VancomycinAucInput): VancomycinAucResult {
  // Steady state AUC24 = Total daily dose / Clearance
  const auc24 = Number((input.dailyDoseMg / Math.max(0.5, input.clearanceLPerHr)).toFixed(1));
  const aucToMicRatio = Number((auc24 / Math.max(0.1, input.micMgL)).toFixed(1));
  const therapeuticTargetMet = aucToMicRatio >= 400 && aucToMicRatio <= 600;

  let interpretation = '';
  if (aucToMicRatio < 400) {
    interpretation = 'Infraterapéutico (AUC24/MIC < 400). Riesgo elevado de fracaso clínico y emergencia de cepas resistentes (VISA). Aumentar dosis o acortar intervalo.';
  } else if (aucToMicRatio <= 600) {
    interpretation = 'Óptimo terapéutico (AUC24/MIC 400 - 600). Máxima eficacia antibacteriana con mínimo riesgo de nefrotoxicidad según guías IDSA/ASHP 2020.';
  } else {
    interpretation = 'Supraterapéutico (AUC24/MIC > 600). Riesgo significativo de lesión renal aguda (IRA / nefrotoxicidad). Reducir dosis o espaciar intervalo.';
  }

  return { auc24, aucToMicRatio, therapeuticTargetMet, interpretation };
}

// ==========================================
// 644: Hartford Nomogram for Aminoglycosides
// ==========================================
export interface HartfordInput {
  timePostDoseHours: number; // Between 6 and 14 hours
  serumConcentrationUgMl: number; // ug/mL (Gentamicin or Tobramycin 7 mg/kg)
}

export interface HartfordResult {
  recommendedInterval: 'q24h' | 'q36h' | 'q48h' | 'off_nomogram_toxic' | 'invalid_time';
  recommendation: string;
}

export function evaluateHartfordNomogram(input: HartfordInput): HartfordResult {
  const { timePostDoseHours, serumConcentrationUgMl } = input;
  if (timePostDoseHours < 6 || timePostDoseHours > 14) {
    return {
      recommendedInterval: 'invalid_time',
      recommendation: 'La concentración sérica debe medirse estrictamente entre 6 y 14 horas tras el inicio de la infusión de 7 mg/kg.'
    };
  }

  // Linear boundaries on semi-log scale approximated:
  // At 7h: q24h is <= 6.8, q36h is 6.8-10.2, q48h is 10.2-13.5
  // At 12h: q24h is <= 2.2, q36h is 2.2-4.5, q48h is 4.5-7.0
  // Slope approx -0.92 per hour for q24h line:
  const line24 = 13.0 - 0.9 * timePostDoseHours;
  const line36 = 18.0 - 1.1 * timePostDoseHours;
  const line48 = 23.0 - 1.3 * timePostDoseHours;

  if (serumConcentrationUgMl <= line24) {
    return {
      recommendedInterval: 'q24h',
      recommendation: 'Dentro del área de 24 horas. Continuar con dosis de 7 mg/kg cada 24 horas.'
    };
  } else if (serumConcentrationUgMl <= line36) {
    return {
      recommendedInterval: 'q36h',
      recommendation: 'Dentro del área de 36 horas. Espaciar el intervalo a 7 mg/kg cada 36 horas.'
    };
  } else if (serumConcentrationUgMl <= line48) {
    return {
      recommendedInterval: 'q48h',
      recommendation: 'Dentro del área de 48 horas. Espaciar el intervalo a 7 mg/kg cada 48 horas y vigilar función renal.'
    };
  } else {
    return {
      recommendedInterval: 'off_nomogram_toxic',
      recommendation: 'Nivel por encima del área de 48 horas. Suspender dosis, monitorizar niveles hasta que sea indetectable (<1 ug/mL) y ajustar por nefrotoxicidad / acumulación.'
    };
  }
}

// ==========================================
// 645: Daptomycin Clearance & Renal Dosing
// ==========================================
export interface DaptomycinInput {
  weightKg: number;
  crClMlMin: number;
  indication: 'cSSSI' | 'bacteremia_endocarditis';
}

export interface DaptomycinResult {
  standardDoseMg: number;
  intervalHours: number;
  cpkMonitoring: string;
}

export function calculateDaptomycinDose(input: DaptomycinInput): DaptomycinResult {
  const mgPerKg = input.indication === 'cSSSI' ? 4 : 8; // standard 4-6 mg/kg vs 8-10 mg/kg
  const standardDoseMg = Math.round(input.weightKg * mgPerKg);
  const intervalHours = input.crClMlMin < 30 ? 48 : 24;

  return {
    standardDoseMg,
    intervalHours,
    cpkMonitoring:
      input.crClMlMin < 30
        ? 'Aclaramiento < 30 mL/min o hemodiálisis: Administrar cada 48 horas. Monitorear CPK basal y al menos 2 veces por semana (mayor riesgo de miopatía/rabdomiólisis).'
        : 'Aclaramiento ≥ 30 mL/min: Administrar cada 24 horas. Monitorear CPK semanalmente.'
  };
}

// ==========================================
// 646: Colistin Unit Conversion (IU to mg CBA)
// ==========================================
export interface ColistinConversionInput {
  value: number;
  fromUnit: 'IU' | 'mg_CBA' | 'mg_CMS';
}

export interface ColistinConversionResult {
  iu: number;
  mgCba: number;
  mgCms: number;
  loadingDoseRecommendation: string;
}

export function convertColistin(input: ColistinConversionInput): ColistinConversionResult {
  let iu = 0;
  let mgCba = 0;
  let mgCms = 0;

  // Standard international equivalents:
  // 1 Million IU Colistimethate = ~33.33 mg CBA (Colistin Base Activity) = ~80 mg CMS (Colistimethate sodium)
  // 1 mg CBA ≈ 30,000 IU ≈ 2.4 mg CMS
  if (input.fromUnit === 'IU') {
    iu = input.value;
    mgCba = Number((input.value / 30000).toFixed(1));
    mgCms = Number((mgCba * 2.4).toFixed(1));
  } else if (input.fromUnit === 'mg_CBA') {
    mgCba = input.value;
    iu = Math.round(input.value * 30000);
    mgCms = Number((mgCba * 2.4).toFixed(1));
  } else {
    mgCms = input.value;
    mgCba = Number((input.value / 2.4).toFixed(1));
    iu = Math.round(mgCba * 30000);
  }

  return {
    iu,
    mgCba,
    mgCms,
    loadingDoseRecommendation:
      'Dosis de carga recomendada en pacientes críticos: 9 a 10 millones de UI (300 mg CBA) en infusión IV de 1-2 horas, seguida 12h después por dosis de mantenimiento.'
  };
}

// ==========================================
// 647: LRINEC Score for Necrotizing Fasciitis
// ==========================================
export interface LrinecInput {
  crpMgL: number; // mg/L
  wbcCount: number; // /uL (e.g. 16000)
  hemoglobinGDl: number; // g/dL
  sodiumMeqL: number; // mEq/L
  creatinineMgDl: number; // mg/dL
  glucoseMgDl: number; // mg/dL
}

export interface LrinecResult {
  score: number;
  riskCategory: 'Bajo riesgo (Score < 6)' | 'Riesgo intermedio (Score 6-7)' | 'Alto riesgo (Score ≥ 8)';
  probabilityEstimate: string;
  recommendation: string;
}

export function calculateLrinec(input: LrinecInput): LrinecResult {
  let score = 0;

  // CRP
  if (input.crpMgL >= 150) score += 4;

  // WBC
  if (input.wbcCount > 25000) score += 2;
  else if (input.wbcCount >= 15000) score += 1;

  // Hemoglobin
  if (input.hemoglobinGDl < 11.0) score += 2;
  else if (input.hemoglobinGDl <= 13.5) score += 1;

  // Sodium
  if (input.sodiumMeqL < 135) score += 2;

  // Creatinine
  if (input.creatinineMgDl > 1.6) score += 2;

  // Glucose
  if (input.glucoseMgDl > 180) score += 1;

  let riskCategory: LrinecResult['riskCategory'];
  let probabilityEstimate = '';
  let recommendation = '';

  if (score >= 8) {
    riskCategory = 'Alto riesgo (Score ≥ 8)';
    probabilityEstimate = 'Probabilidad > 75% de fascitis necrotizante.';
    recommendation = 'Emergencia quirúrgica. Exploración quirúrgica inmediata en quirófano con desbridamiento amplio; no demorar por pruebas adicionales.';
  } else if (score >= 6) {
    riskCategory = 'Riesgo intermedio (Score 6-7)';
    probabilityEstimate = 'Probabilidad 50-75% de fascitis necrotizante.';
    recommendation = 'Sospecha moderada/alta. Evaluación quirúrgica urgente e inicio inmediato de antibióticos de amplio espectro (Carbapenem o Vancomicina + Clindamicina).';
  } else {
    riskCategory = 'Bajo riesgo (Score < 6)';
    probabilityEstimate = 'Probabilidad < 50% de fascitis necrotizante.';
    recommendation = 'Bajo riesgo según LRINEC, pero el score no excluye completamente fascitis precoz. Guiarse principalmente por clínica (dolor desproporcionado, anestesia cutánea, progresión rápida).';
  }

  return { score, riskCategory, probabilityEstimate, recommendation };
}
