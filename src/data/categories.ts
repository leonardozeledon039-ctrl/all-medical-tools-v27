import type { SpecialtyCategory } from '../types/index.ts';

export const SPECIALTY_CATEGORIES: SpecialtyCategory[] = [
  {
    id: 'anthropometry',
    name: 'Anthropometry & Nutrition',
    spanishName: 'Antropometría y Nutrición',
    slug: 'antropometria',
    description: 'Calculadoras de composición corporal, gasto energético basal, superficie corporal, masa magra y requerimientos calóricos.',
    iconName: 'Scale',
    badgeColor: 'sky',
    featuredTools: ['imc', 'peso-ideal', 'superficie-corporal-bsa', 'gasto-energetico-basal', 'porcentaje-grasa-corporal']
  },
  {
    id: 'hematology',
    name: 'Hematology',
    spanishName: 'Hematología',
    slug: 'hematologia',
    description: 'Evaluación de anemias, índices eritrocitarios, recuento reticulocitario corregido, déficit de hierro y volumen sanguíneo.',
    iconName: 'Droplet',
    badgeColor: 'rose',
    featuredTools: ['anion-gap', 'indice-mentzer', 'deficit-hierro-ganzoni', 'reticulocitos-corregidos', 'sodio-corregido-hiperglucemia']
  },
  {
    id: 'nephrology',
    name: 'Nephrology & Renal Function',
    spanishName: 'Nefrología y Función Renal',
    slug: 'nefrologia',
    description: 'Fórmulas de filtrado glomerular (CKD-EPI, Cockcroft-Gault, MDRD, Schwartz), excreciones fraccionales y estadificación AKI KDIGO.',
    iconName: 'Activity',
    badgeColor: 'indigo',
    featuredTools: ['tfg-ckd-epi', 'cockcroft-gault', 'fena', 'feurea', 'deficit-agua-libre', 'kdigo-aki']
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    spanishName: 'Cardiología',
    slug: 'cardiologia',
    description: 'Estratificación de riesgo coronario (HEART, TIMI, GRACE), CHA₂DS₂-VASc, HAS-BLED, riesgo ASCVD, SCORE2 e intervalos QTc.',
    iconName: 'Heart',
    badgeColor: 'red',
    featuredTools: ['cha2ds2-vasc', 'has-bled', 'heart-score', 'timi-nste-acs', 'ascvd-risk', 'qt-corregido']
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology & Critical Care',
    spanishName: 'Neumología y Cuidado Crítico',
    slug: 'neumologia',
    description: 'Scores de neumonía (CURB-65, PSI/PORT), gradiente alvéolo-arterial, PaO₂/FiO₂, índice ROX, HACOR y ventilación protectora.',
    iconName: 'Wind',
    badgeColor: 'cyan',
    featuredTools: ['curb-65', 'psi-port', 'gradiente-a-a', 'pao2-fio2', 'indice-rox', 'volumen-corriente-peso-ideal']
  },
  {
    id: 'neurology',
    name: 'Neurology',
    spanishName: 'Neurología',
    slug: 'neurologia',
    description: 'Escalas neurológicas esenciales: Glasgow (GCS), NIHSS, ABCD², Hunt & Hess, WFNS, ICH Score, FOUR Score y modified Rankin.',
    iconName: 'Brain',
    badgeColor: 'amber',
    featuredTools: ['glasgow-coma-scale', 'nihss', 'abcd2', 'ich-score', 'hunt-hess', 'four-score']
  },
  {
    id: 'sepsis',
    name: 'Infectious Diseases & Sepsis',
    spanishName: 'Infecciones y Sepsis',
    slug: 'sepsis',
    description: 'Criterios diagnósticos y pronósticos de sepsis (SOFA, qSOFA, SIRS, NEWS2, APACHE II, SAPS II) y comorbilidad de Charlson.',
    iconName: 'ShieldAlert',
    badgeColor: 'orange',
    featuredTools: ['sofa', 'qsofa', 'sirs', 'news2', 'apache-ii', 'charlson-comorbidity']
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    spanishName: 'Gastroenterología',
    slug: 'gastroenterologia',
    description: 'Scores de pancreatitis (BISAP, Ranson, Glasgow-Imrie), hemorragia digestiva (Glasgow-Blatchford, Rockall, AIMS65) y apendicitis (Alvarado, AIR).',
    iconName: 'Stethoscope',
    badgeColor: 'emerald',
    featuredTools: ['glasgow-blatchford', 'alvarado', 'bisap', 'aims65', 'ranson-pancreatitis']
  },
  {
    id: 'hepatology',
    name: 'Hepatology',
    spanishName: 'Hepatología',
    slug: 'hepatologia',
    description: 'Clasificación de cirrosis y hepatitis (Child-Pugh, MELD, MELD-Na, MELD 3.0, Maddrey, Lille, FIB-4, APRI, NAFLD Score).',
    iconName: 'ShieldCheck',
    badgeColor: 'lime',
    featuredTools: ['child-pugh', 'meld-na', 'meld-3', 'fib-4', 'apri-score', 'maddrey-df']
  },
  {
    id: 'coagulation',
    name: 'Coagulation & Thrombosis',
    spanishName: 'Coagulación y Trombosis',
    slug: 'coagulacion',
    description: 'Predicción de ETV (Wells TVP, Wells TEP, Geneva, Caprini, Padua, IMPROVE) y cálculo de corrección de INR.',
    iconName: 'Disc',
    badgeColor: 'violet',
    featuredTools: ['wells-tep', 'wells-tvp', 'caprini-vte', 'padua-score', 'perc-rule', 'geneva-revisada']
  },
  {
    id: 'surgery',
    name: 'Surgery & Perioperative',
    spanishName: 'Cirugía y Perioperatorio',
    slug: 'cirugia',
    description: 'Evaluación de riesgo quirúrgico (ASA, RCRI / Lee, STOP-BANG, ARISCAT, POSSUM, Surgical Apgar Score).',
    iconName: 'Scissors',
    badgeColor: 'fuchsia',
    featuredTools: ['asa-physical-status', 'rcri-lee', 'stop-bang', 'ariscat-pulmonar', 'surgical-apgar']
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry & Mental Health',
    spanishName: 'Psiquiatría y Salud Mental',
    slug: 'psiquiatria',
    description: 'Cuestionarios clínicos de screening y seguimiento validados: PHQ-9, GAD-7, AUDIT, AUDIT-C, CAGE, DAST-10, CAM y MDQ.',
    iconName: 'Smile',
    badgeColor: 'pink',
    featuredTools: ['phq-9', 'gad-7', 'audit-alcohol', 'cage-alcohol', 'cam-delirium']
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Neonatology',
    spanishName: 'Pediatría y Neonatología',
    slug: 'pediatria',
    description: 'Evaluación pediátrica y neonatal: Apgar, Silverman-Andersen, Schwartz GFR, Westley Croup, PEWS, PRAM y dosificación por peso.',
    iconName: 'Baby',
    badgeColor: 'teal',
    featuredTools: ['apgar', 'silverman-andersen', 'schwartz-pediatrica', 'westley-croup', 'pews-pediatrico', 'dosis-pediatrica-peso']
  },
  {
    id: 'obstetrics',
    name: 'Obstetrics & Gynecology',
    spanishName: 'Obstetricia y Ginecología',
    slug: 'obstetricia',
    description: 'Cálculo de edad gestacional (FUM y regla de Naegele, ecografía), Bishop Score, peso fetal estimado y ganancia ponderal IOM.',
    iconName: 'HeartPulse',
    badgeColor: 'rose',
    featuredTools: ['edad-gestacional-fum', 'regla-naegele', 'bishop-score', 'peso-fetal-estimado', 'shock-index-obstetrico']
  },
  {
    id: 'pharmacology',
    name: 'Pharmacology & Infusions',
    spanishName: 'Farmacología e Infusiones',
    slug: 'farmacologia',
    description: 'Calculadoras de dosificación, velocidad de infusión continua, goteo IV (macro/micro), conversión de corticoides y equivalencias de opioides.',
    iconName: 'Pill',
    badgeColor: 'blue',
    featuredTools: ['dosis-por-peso', 'velocidad-infusion-iv', 'goteo-iv-macrogoteo', 'conversion-corticosteroides', 'conversion-opioides']
  },
  {
    id: 'electrolytes',
    name: 'Electrolytes & Fluids',
    spanishName: 'Electrolitos y Líquidos',
    slug: 'electrolitos',
    description: 'Corrección de sodio en hiperglucemia, déficit de sodio y agua corporal total, déficit de bicarbonato y osmolaridad sérica.',
    iconName: 'FlaskConical',
    badgeColor: 'amber',
    featuredTools: ['deficit-sodio', 'agua-corporal-total', 'osmolaridad-serica', 'deficit-bicarbonato', 'calcio-corregido-albumina']
  },
  {
    id: 'gasometry',
    name: 'Arterial Blood Gas & Acid-Base',
    spanishName: 'Gasometría y Ácido-Base',
    slug: 'gasometria',
    description: 'Analizador integral de gasometría arterial: trastornos primarios, fórmula de Winter, Delta Gap, Delta Ratio y gradiente alvéolo-arterial.',
    iconName: 'Gauge',
    badgeColor: 'sky',
    featuredTools: ['analizador-gasometria', 'formula-winter', 'delta-gap-ratio', 'trastornos-acido-base-mixtos', 'gradiente-a-a']
  },
  {
    id: 'emergency',
    name: 'Emergency Medicine',
    spanishName: 'Medicina de Urgencias',
    slug: 'urgencias',
    description: 'Scores de respuesta rápida y triaje en emergencias: Shock Index, Glasgow, HEART, TIMI, qSOFA, NEWS2, PERC y RACE.',
    iconName: 'Flame',
    badgeColor: 'red',
    featuredTools: ['shock-index', 'glasgow-coma-scale', 'heart-score', 'race-stroke', 'qsofa', 'news2']
  },
  {
    id: 'traumatology',
    name: 'Traumatology & Orthopedics',
    spanishName: 'Traumatología y Ortopedia',
    slug: 'traumatologia',
    description: 'Scores de trauma y clasificación ósea: RTS, ISS, TRISS, MESS, Ottawa Ankle & Knee Rules, Canadian C-Spine, NEXUS y TLICS.',
    iconName: 'Crosshair',
    badgeColor: 'slate',
    featuredTools: ['revised-trauma-score', 'injury-severity-score', 'ottawa-ankle-rules', 'canadian-c-spine', 'mess-score']
  },
  {
    id: 'oncology',
    name: 'Oncology & Chemotherapy',
    spanishName: 'Oncología',
    slug: 'oncologia',
    description: 'Escalas de funcionalidad y pronóstico: ECOG, Karnofsky, Pronóstico Nutricional (PNI), GPS/mGPS, BSA y fórmula de Calvert.',
    iconName: 'Award',
    badgeColor: 'emerald',
    featuredTools: ['ecog-performance', 'karnofsky-performance', 'calvert-carboplatino', 'pni-nutricional', 'glasgow-prognostic-score']
  },
  {
    id: 'laboratory',
    name: 'Laboratory & Unit Converters',
    spanishName: 'Laboratorio y Conversores',
    slug: 'laboratorio',
    description: 'Conversión estricta de unidades clínicas con peso molecular: Creatinina, Glucosa, Urea/BUN, Colesterol, Bilirrubina, Calcio y Electrolitos.',
    iconName: 'Binary',
    badgeColor: 'yellow',
    featuredTools: ['conversor-creatinina', 'conversor-glucosa', 'conversor-urea-bun', 'conversor-mgdl-mmoll', 'conversor-unidades-generales']
  },
  {
    id: 'statistics',
    name: 'Medical Research & Statistics',
    spanishName: 'Investigación y Estadística',
    slug: 'estadistica',
    description: 'Biometría y epidemiología: Sensibilidad, Especificidad, VPP/VPN, LR+, LR-, Riesgo Relativo, Odds Ratio, NNT, NNH y cálculo de Tamaño de Muestra.',
    iconName: 'TrendingUp',
    badgeColor: 'indigo',
    featuredTools: ['tabla-2x2-diagnostica', 'tamano-muestra', 'odds-ratio-riesgo-relativo', 'nnt-nnh', 'estadistica-descriptiva']
  },
  {
    id: 'students',
    name: 'Medical Student Suite',
    spanishName: 'Suite de Estudiantes de Medicina',
    slug: 'estudiantes',
    description: 'Herramientas pedagógicas: Generador de casos clínicos, generador de preguntas tipo USMLE/MIR con razonamiento y flashcards interactivas.',
    iconName: 'GraduationCap',
    badgeColor: 'purple',
    featuredTools: ['generador-casos-clinicos', 'generador-preguntas-examen', 'flashcards-medicas', 'interpretador-hemograma', 'interpretador-electrolitos']
  }
];
