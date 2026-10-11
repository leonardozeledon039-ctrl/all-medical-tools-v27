import type { MedicalTool } from '../types/index.ts';
export { SPECIALTY_CATEGORIES } from './categories.ts';
import { BATCH1_TOOLS } from './batch1_entries.ts';
import { BATCH2_TOOLS } from './batch2_entries.ts';
import { BATCH3_TOOLS } from './batch3_entries.ts';
import { BATCH4_TOOLS } from './batch4_entries.ts';
import { BATCH5_TOOLS } from './batch5_entries.ts';
import { BATCH6_TOOLS } from './batch6_entries.ts';
import { BATCH7_TOOLS } from './batch7_entries.ts';
import { BATCH8_TOOLS } from './batch8_entries.ts';
import { BATCH9_TOOLS } from './batch9_entries.ts';
import { BATCH10_TOOLS } from './batch10_entries.ts';
import { BATCH11_TOOLS } from './batch11_entries.ts';
import { BATCH12_TOOLS } from './batch12_entries.ts';
import { BATCH13_TOOLS } from './batch13_entries.ts';
import { BATCH14_TOOLS } from './batch14_entries.ts';
import { BATCH15_TOOLS } from './batch15_entries.ts';
import { BATCH16_TOOLS } from './batch16_entries.ts';
import { BATCH17_TOOLS } from './batch17_entries.ts';
import { BATCH18_TOOLS } from './batch18_entries.ts';
import { BATCH19_TOOLS } from './batch19_entries.ts';
import { BATCH20_TOOLS } from './batch20_entries.ts';
import { BATCH21_TOOLS } from './batch21_entries.ts';
import { BATCH22_TOOLS } from './batch22_entries.ts';
import { BATCH23_TOOLS } from './batch23_entries.ts';
import { BATCH24_TOOLS } from './batch24_entries.ts';
import { BATCH25_TOOLS } from './batch25_entries.ts';
import { BATCH26_TOOLS } from './batch26_entries.ts';
import { BATCH27_TOOLS } from './batch27_entries.ts';
import { BATCH28_TOOLS } from './batch28_entries.ts';
import { BATCH29_TOOLS } from './batch29_entries.ts';
import { BATCH30_TOOLS } from './batch30_entries.ts';

type ToolRegistryEntry = Omit<MedicalTool, 'synonyms' | 'relatedToolSlugs'> & {
  synonyms?: string[];
  relatedToolSlugs?: string[];
};

function completeToolRegistry(
  entries: ToolRegistryEntry[]
): MedicalTool[] {
  return entries.map(tool => ({
    ...tool,
    synonyms: tool.synonyms ?? [],
    relatedToolSlugs: tool.relatedToolSlugs ?? [],
  }));
}


export const TOOLS_REGISTRY: MedicalTool[] = [...completeToolRegistry([  { id: 'tool-amt-043', catalogNumber: 43, slug: 'diuresis-24-horas', name: 'Diuresis estimada de 24 horas', shortName: 'Diuresis estimada de 24 horas', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/diuresis-24-horas', canonicalUrl: 'https://allmedicaltools.com/calculadoras/diuresis-24-horas', status: 'draft', seoTitle: 'Diuresis estimada de 24 horas | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalUrine24h', references: [] },
  { id: 'tool-amt-045', catalogNumber: 45, slug: 'balance-hidrico-acumulado', name: 'Balance hídrico acumulado', shortName: 'Balance hídrico acumulado', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/balance-hidrico-acumulado', canonicalUrl: 'https://allmedicaltools.com/calculadoras/balance-hidrico-acumulado', status: 'draft', seoTitle: 'Balance hídrico acumulado | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalBalanceCumulative', references: [] },
  { id: 'tool-amt-050', catalogNumber: 50, slug: 'cambio-porcentual-creatinina', name: 'Cambio porcentual de creatinina', shortName: 'Cambio porcentual de creatinina', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/cambio-porcentual-creatinina', canonicalUrl: 'https://allmedicaltools.com/calculadoras/cambio-porcentual-creatinina', status: 'draft', seoTitle: 'Cambio porcentual de creatinina | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalCreatinineChange', references: [] },
  { id: 'tool-amt-063', catalogNumber: 63, slug: 'brecha-anionica-urinaria', name: 'Brecha aniónica urinaria', shortName: 'Brecha aniónica urinaria', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/brecha-anionica-urinaria', canonicalUrl: 'https://allmedicaltools.com/calculadoras/brecha-anionica-urinaria', status: 'draft', seoTitle: 'Brecha aniónica urinaria | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalUAG', references: [] },
  { id: 'tool-amt-064', catalogNumber: 64, slug: 'relacion-albumina-creatinina-urinaria', name: 'Relación albúmina/creatinina urinaria', shortName: 'Relación albúmina/creatinina urinaria', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/relacion-albumina-creatinina-urinaria', canonicalUrl: 'https://allmedicaltools.com/calculadoras/relacion-albumina-creatinina-urinaria', status: 'draft', seoTitle: 'Relación albúmina/creatinina urinaria | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalACR', references: [] },
  { id: 'tool-amt-065', catalogNumber: 65, slug: 'relacion-proteina-creatinina-urinaria', name: 'Relación proteína/creatinina urinaria', shortName: 'Relación proteína/creatinina urinaria', description: 'Cálculo renal aritmético con control de unidades y entradas.', shortDescription: 'Herramienta renal con validación de entradas.', category: 'nephrology', specialties: ['nephrology'], type: 'calculator', keywords: ['nefrología','orina','renal'], route: '/calculadoras/relacion-proteina-creatinina-urinaria', canonicalUrl: 'https://allmedicaltools.com/calculadoras/relacion-proteina-creatinina-urinaria', status: 'draft', seoTitle: 'Relación proteína/creatinina urinaria | All Medical Tools', seoDescription: 'Herramienta de nefrología con cálculo y explicación de unidades.', formula: 'Consultar el componente de cálculo', componentId: 'RenalUPCR', references: [] },
  // ==========================================
  // GENERAL / ANTHROPOMETRY (1 - 21)
  // ==========================================
  {
    id: 'tool-imc',
    catalogNumber: 1,
    slug: 'imc',
    name: 'Índice de Masa Corporal (IMC / BMI)',
    shortName: 'IMC',
    acronym: 'BMI',
    synonyms: ['Índice de Quetelet', 'BMI', 'Body Mass Index', 'Estado nutricional'],
    description: 'Calcula el Índice de Masa Corporal estándar de la OMS para evaluar el estado ponderal (bajo peso, normopeso, sobrepeso y grados de obesidad).',
    shortDescription: 'Evaluación rápida del estado ponderal y clasificación nutricional según la OMS.',
    category: 'anthropometry',
    specialties: ['anthropometry', 'general', 'cardiology', 'surgery'],
    type: 'calculator',
    keywords: ['imc', 'bmi', 'peso', 'talla', 'obesidad', 'sobrepeso', 'quetetet'],
    route: '/calculadoras/imc',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/imc',
    status: 'published',
    seoTitle: 'Calculadora de IMC (Índice de Masa Corporal) Online — OMS',
    seoDescription: 'Calcula tu IMC con la fórmula estándar de la OMS. Interpretación clínica de rangos de peso normal, sobrepeso y obesidad.',
    formula: 'IMC = Peso (kg) / [Talla (m)]²',
    componentId: 'imc-calculator',
    references: [
      {
        title: 'Physical status: the use and interpretation of anthropometry. Report of a WHO Expert Committee',
        journal: 'World Health Organ Tech Rep Ser',
        year: 1995,
        url: 'https://www.who.int'
      }
    ],
    relatedToolSlugs: ['peso-ideal', 'superficie-corporal-bsa', 'gasto-energetico-basal', 'indice-cintura-cadera']
  },
  {
    id: 'tool-peso-ideal',
    catalogNumber: 2,
    slug: 'peso-ideal',
    name: 'Peso Corporal Ideal y Peso Ajustado',
    shortName: 'Peso Ideal (IBW)',
    acronym: 'IBW',
    synonyms: ['Ideal Body Weight', 'Devine Formula', 'Peso ajustado para obesidad', 'Robinson', 'Hamwi'],
    description: 'Estima el peso corporal ideal mediante las ecuaciones validadas de Devine, Robinson, Hamwi y Miller, así como el peso ajustado para dosificación en obesidad.',
    shortDescription: 'Cálculo de peso ideal y peso ajustado para prescripción farmacológica y ventilación.',
    category: 'anthropometry',
    specialties: ['anthropometry', 'pharmacology', 'pulmonology', 'surgery'],
    type: 'calculator',
    keywords: ['peso ideal', 'ibw', 'devine', 'robinson', 'hamwi', 'peso ajustado'],
    route: '/calculadoras/peso-ideal',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/peso-ideal',
    status: 'published',
    seoTitle: 'Calculadora de Peso Ideal y Peso Ajustado (Fórmula de Devine)',
    seoDescription: 'Calcula el peso corporal ideal (IBW) y peso ajustado (ABW) según Devine, Robinson y Hamwi para ajuste de fármacos y ventilación.',
    formula: 'Varones: 50 + 2.3 × (Talla en pulgadas - 60) | Mujeres: 45.5 + 2.3 × (Talla en pulgadas - 60)',
    componentId: 'ideal-weight-calculator',
    references: [
      {
        title: 'Gentamicin therapy: clinical use and review',
        authors: 'Devine BJ',
        journal: 'Drug Intell Clin Pharm',
        year: 1974
      }
    ],
    relatedToolSlugs: ['imc', 'superficie-corporal-bsa', 'volumen-corriente-peso-ideal', 'dosis-por-peso']
  },
  {
    id: 'tool-bsa',
    catalogNumber: 5,
    slug: 'superficie-corporal-bsa',
    name: 'Superficie Corporal (BSA)',
    shortName: 'BSA',
    acronym: 'BSA',
    synonyms: ['Body Surface Area', 'Fórmula de Mosteller', 'DuBois', 'Haycock', 'Superficie corporal para quimioterapia'],
    description: 'Calcula el área de superficie corporal total mediante la fórmula de Mosteller estándar, DuBois & DuBois y Haycock para dosificación de quimioterapia y hemodinámica.',
    shortDescription: 'Cálculo de BSA mediante Mosteller y DuBois para dosificación oncológica y ecocardiografía.',
    category: 'anthropometry',
    specialties: ['anthropometry', 'oncology', 'cardiology', 'nephrology', 'pediatrics'],
    type: 'calculator',
    keywords: ['bsa', 'superficie corporal', 'mosteller', 'dubois', 'quimioterapia', 'indice cardiaco'],
    route: '/calculadoras/superficie-corporal-bsa',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/superficie-corporal-bsa',
    status: 'published',
    seoTitle: 'Calculadora de Superficie Corporal (BSA) — Mosteller y DuBois',
    seoDescription: 'Calcula el área de superficie corporal (BSA en m²) con Mosteller y DuBois para dosificación de quimioterapia y parámetros hemodinámicos.',
    formula: 'Mosteller: BSA (m²) = √([Talla (cm) × Peso (kg)] / 3600)',
    componentId: 'bsa-calculator',
    references: [
      {
        title: 'Simplified calculation of body-surface area',
        authors: 'Mosteller RD',
        journal: 'N Engl J Med',
        year: 1987,
        doi: '10.1056/NEJM198710223171717'
      }
    ],
    relatedToolSlugs: ['imc', 'peso-ideal', 'calvert-carboplatino', 'dosis-superficie-corporal']
  },
  {
    id: 'tool-bmr-tdee',
    catalogNumber: 14,
    slug: 'gasto-energetico-basal',
    name: 'Gasto Energético Basal y Gasto Total (TMB / TDEE)',
    shortName: 'TMB / TDEE',
    acronym: 'BMR',
    synonyms: ['Tasa Metabólica Basal', 'Mifflin-St Jeor', 'Harris-Benedict', 'Calorías diarias', 'Requerimiento calórico'],
    description: 'Estima la Tasa Metabólica Basal (TMB) y el Gasto Energético Total Diario (TDEE) mediante las fórmulas de Mifflin-St Jeor y Harris-Benedict revisada.',
    shortDescription: 'Cálculo de requerimientos calóricos diarios basales y totales según nivel de actividad.',
    category: 'anthropometry',
    specialties: ['anthropometry', 'general', 'surgery'],
    type: 'calculator',
    keywords: ['tmb', 'bmr', 'tdee', 'calorias', 'mifflin', 'harris benedict', 'metabolismo'],
    route: '/calculadoras/gasto-energetico-basal',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/gasto-energetico-basal',
    status: 'published',
    seoTitle: 'Calculadora de Gasto Energético Basal (TMB) y TDEE — Mifflin-St Jeor',
    seoDescription: 'Calcula tu tasa metabólica basal y calorías diarias totales según nivel de actividad con Mifflin-St Jeor y Harris-Benedict.',
    formula: 'Mifflin-St Jeor: Hombres: 10×P + 6.25×T - 5×E + 5 | Mujeres: 10×P + 6.25×T - 5×E - 161',
    componentId: 'bmr-calculator',
    references: [
      {
        title: 'A new predictive equation for resting energy expenditure in healthy individuals',
        authors: 'Mifflin MD, St Jeor ST, et al.',
        journal: 'Am J Clin Nutr',
        year: 1990
      }
    ],
    relatedToolSlugs: ['imc', 'peso-ideal', 'indice-cintura-cadera']
  },
  {
    id: 'tool-waist-hip',
    catalogNumber: 6,
    slug: 'indice-cintura-cadera',
    name: 'Índice Cintura-Cadera (ICC)',
    shortName: 'ICC',
    acronym: 'WHR',
    synonyms: ['Waist-to-Hip Ratio', 'Relación cintura cadera', 'Riesgo cardiovascular androide'],
    description: 'Evalúa la distribución del tejido adiposo abdominal y el riesgo cardiometabólico asociado a la obesidad central.',
    shortDescription: 'Estratificación del riesgo cardiovascular según distribución de grasa corporal.',
    category: 'anthropometry',
    specialties: ['anthropometry', 'cardiology', 'general'],
    type: 'calculator',
    keywords: ['cintura', 'cadera', 'icc', 'whr', 'grasa visceral', 'obesidad central'],
    route: '/calculadoras/indice-cintura-cadera',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/indice-cintura-cadera',
    status: 'published',
    seoTitle: 'Calculadora de Índice Cintura-Cadera (ICC) y Riesgo Cardiovascular',
    seoDescription: 'Calcula el índice cintura-cadera para evaluar riesgo metabólico y distribución de grasa androide vs ginoide según la OMS.',
    formula: 'ICC = Perímetro de cintura (cm) / Perímetro de cadera (cm)',
    componentId: 'waist-hip-calculator',
    references: [
      {
        title: 'Waist circumference and waist-hip ratio: report of a WHO expert consultation',
        journal: 'World Health Organization',
        year: 2008
      }
    ],
    relatedToolSlugs: ['imc', 'gasto-energetico-basal', 'framingham-cardiovascular']
  },

  // ==========================================
  // HEMATOLOGY & METABOLISM (22 - 42)
  // ==========================================
  {
    id: 'tool-sodium-corrected-glucose',
    catalogNumber: 22,
    slug: 'sodio-corregido-hiperglucemia',
    name: 'Sodio Corregido por Hiperglucemia',
    shortName: 'Sodio Corregido',
    synonyms: ['Fórmula de Katz', 'Fórmula de Hillier', 'Pseudohiponatremia hiperglucémica', 'Sodio en cetoacidosis'],
    description: 'Corrige el efecto osmótico del desplazamiento de agua inducido por la hiperglucemia para estimar el sodio sérico real (Katz y Hillier).',
    shortDescription: 'Cálculo del sodio sérico real en cetoacidosis y estados hiperosmolares.',
    category: 'hematology',
    specialties: ['hematology', 'electrolytes', 'emergency', 'nephrology'],
    type: 'calculator',
    keywords: ['sodio corregido', 'glucosa', 'katz', 'hillier', 'cetoacidosis', 'hiperglucemia'],
    route: '/calculadoras/sodio-corregido-hiperglucemia',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/sodio-corregido-hiperglucemia',
    status: 'published',
    seoTitle: 'Calculadora de Sodio Corregido por Glucosa (Fórmula de Katz y Hillier)',
    seoDescription: 'Calcula el sodio corregido en hiperglucemia severa. Ecuaciones validadas de Katz (1.6) y Hillier (2.4) para manejo hidroelectrolítico.',
    formula: 'Na Corregido = Na medido + 0.016 × (Glucosa - 100)',
    componentId: 'corrected-sodium-calculator',
    references: [
      {
        title: 'Hyperglycemia-induced hypo-osmolar state: Katz formula',
        authors: 'Katz MA',
        journal: 'N Engl J Med',
        year: 1973
      },
      {
        title: 'Temporal changes in serum sodium in response to hyperglycemia',
        authors: 'Hillier TA, et al.',
        journal: 'Am J Med',
        year: 1999
      }
    ],
    relatedToolSlugs: ['anion-gap', 'osmolaridad-serica', 'deficit-agua-libre', 'analizador-gasometria']
  },
  {
    id: 'tool-anion-gap',
    catalogNumber: 23,
    slug: 'anion-gap',
    name: 'Anion Gap y Anion Gap Corregido por Albúmina',
    shortName: 'Anion Gap',
    acronym: 'AG',
    synonyms: ['Hiato aniónico', 'Brecha aniónica', 'Figge-Fencl', 'Anion gap con albúmina'],
    description: 'Calcula la brecha aniónica sérica y aplica la corrección de Figge-Fencl en pacientes con hipoalbuminemia para diagnosticar acidosis metabólica (HAGMA).',
    shortDescription: 'Diagnóstico diferencial de acidosis metabólica con hiato aniónico elevado y corrección por albúmina.',
    category: 'hematology',
    specialties: ['hematology', 'gasometry', 'electrolytes', 'nephrology', 'emergency'],
    type: 'calculator',
    keywords: ['anion gap', 'hiato anionico', 'brecha anionica', 'figge', 'albumina', 'hagma', 'acidosis'],
    route: '/calculadoras/anion-gap',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/anion-gap',
    status: 'published',
    seoTitle: 'Calculadora de Anion Gap y Corrección por Albúmina (Figge-Fencl)',
    seoDescription: 'Calcula el Anion Gap sérico y corregido por albúmina para el diagnóstico certero de acidosis metabólica con hiato aumentado (HAGMA).',
    formula: 'AG = Na - (Cl + HCO3) | AG Corregido = AG + 2.5 × (4.0 - Albúmina)',
    componentId: 'anion-gap-calculator',
    references: [
      {
        title: 'Anion gap and hypoalbuminemia: Critical evaluation',
        authors: 'Figge J, Jabor A, Kazda A, Fencl V',
        journal: 'Crit Care Med',
        year: 1998,
        doi: '10.1097/00003246-199811000-00019'
      }
    ],
    relatedToolSlugs: ['analizador-gasometria', 'osmolaridad-serica', 'formula-winter', 'delta-gap-ratio']
  },
  {
    id: 'tool-serum-osmolality',
    catalogNumber: 25,
    slug: 'osmolaridad-serica',
    name: 'Osmolaridad Sérica y Tonicidad Efectiva',
    shortName: 'Osmolaridad Sérica',
    synonyms: ['Osmolalidad calculada', 'Tonicidad plasmática', 'Gap osmolar', 'Hiperosmolaridad'],
    description: 'Calcula la osmolaridad sérica y la osmolaridad efectiva (tonicidad) a partir de sodio, glucosa y BUN, identificando estados hiperosmolares y brecha osmolar.',
    shortDescription: 'Cálculo de osmolaridad plasmática y tonicidad efectiva en urgencias y nefrología.',
    category: 'hematology',
    specialties: ['hematology', 'electrolytes', 'nephrology', 'emergency'],
    type: 'calculator',
    keywords: ['osmolaridad', 'osmolalidad', 'tonicidad', 'gap osmolar', 'sodio', 'glucosa', 'bun'],
    route: '/calculadoras/osmolaridad-serica',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/osmolaridad-serica',
    status: 'published',
    seoTitle: 'Calculadora de Osmolaridad Sérica y Osmolaridad Efectiva',
    seoDescription: 'Calcula la osmolaridad sérica y tonicidad plasmática. Identifica hiperosmolaridad y brecha osmolar en intoxicaciones y cetoacidosis.',
    formula: 'Osm = 2×Na + Glucosa/18 + BUN/2.8 | Tonicidad = 2×Na + Glucosa/18',
    componentId: 'osmolality-calculator',
    references: [
      {
        title: 'Assessment of serum osmolality and osmolar gap in critical illness',
        authors: 'Rasouli M',
        journal: 'Clin Chem Lab Med',
        year: 2016
      }
    ],
    relatedToolSlugs: ['anion-gap', 'sodio-corregido-hiperglucemia', 'deficit-agua-libre']
  },
  {
    id: 'tool-corrected-calcium',
    catalogNumber: 28,
    slug: 'calcio-corregido-albumina',
    name: 'Calcio Corregido por Albúmina',
    shortName: 'Calcio Corregido',
    synonyms: ['Fórmula de Payne', 'Calcio corregido', 'Hipoalbuminemia calcio'],
    description: 'Corrige la concentración sérica de calcio total en función de los niveles de albúmina según la fórmula clásica de Payne.',
    shortDescription: 'Ajuste del calcio total sérico en presencia de hipoalbuminemia.',
    category: 'hematology',
    specialties: ['hematology', 'electrolytes', 'nephrology', 'oncology'],
    type: 'calculator',
    keywords: ['calcio corregido', 'payne', 'albumina', 'hipocalcemia', 'hipercalcemia'],
    route: '/calculadoras/calcio-corregido-albumina',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/calcio-corregido-albumina',
    status: 'published',
    seoTitle: 'Calculadora de Calcio Corregido por Albúmina (Fórmula de Payne)',
    seoDescription: 'Calcula el calcio sérico corregido por hipoalbuminemia mediante la fórmula de Payne para evitar falsos diagnósticos de hipocalcemia.',
    formula: 'Calcio Corregido (mg/dL) = Calcio medido + 0.8 × (4.0 - Albúmina)',
    componentId: 'corrected-calcium-calculator',
    references: [
      {
        title: 'Interpretation of serum calcium in patients with abnormal serum proteins',
        authors: 'Payne RB, et al.',
        journal: 'Br Med J',
        year: 1973
      }
    ],
    relatedToolSlugs: ['anion-gap', 'osmolaridad-serica', 'conversor-calcio']
  },
  {
    id: 'tool-mentzer-index',
    catalogNumber: 37,
    slug: 'indice-mentzer',
    name: 'Índice de Mentzer (Talasemia vs Ferropenia)',
    shortName: 'Índice de Mentzer',
    synonyms: ['Mentzer Index', 'Diferenciación de anemia microcítica', 'Rasgo talasémico'],
    description: 'Diferencia de manera rápida y coste-efectiva el rasgo de beta-talasemia menor de la anemia ferropénica en anemias microcíticas.',
    shortDescription: 'Discriminación rápida entre anemia ferropénica y rasgo talasémico a partir del hemograma.',
    category: 'hematology',
    specialties: ['hematology', 'pediatrics', 'general', 'laboratory'],
    type: 'calculator',
    keywords: ['mentzer', 'talasemia', 'ferropenia', 'vcm', 'globulos rojos', 'anemia microcitica'],
    route: '/calculadoras/indice-mentzer',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/indice-mentzer',
    status: 'published',
    seoTitle: 'Calculadora del Índice de Mentzer — Diferenciación de Anemia Microcítica',
    seoDescription: 'Calcula el Índice de Mentzer (VCM / Glóbulos Rojos). < 13 orienta a rasgo talasémico y ≥ 13 a anemia por déficit de hierro.',
    formula: 'Índice de Mentzer = VCM (fL) / Recuento de Hematíes (millones/µL)',
    componentId: 'mentzer-calculator',
    references: [
      {
        title: 'Differentiation of iron deficiency from thalassaemia trait',
        authors: 'Mentzer WC',
        journal: 'Lancet',
        year: 1973,
        doi: '10.1016/s0140-6736(73)90706-9'
      }
    ],
    relatedToolSlugs: ['deficit-hierro-ganzoni', 'anc-neutrofilos-absolutos']
  },
  {
    id: 'tool-ganzoni-iron',
    catalogNumber: 34,
    slug: 'deficit-hierro-ganzoni',
    name: 'Déficit Total de Hierro (Fórmula de Ganzoni)',
    shortName: 'Fórmula de Ganzoni',
    synonyms: ['Ganzoni Formula', 'Hierro parenteral', 'Déficit de hierro elemental'],
    description: 'Calcula la dosis acumulada total de hierro elemental requerida para reponer la hemoglobina diana y los depósitos corporales de hierro.',
    shortDescription: 'Cálculo de la dosis total acumulada de hierro parenteral para anemia ferropénica.',
    category: 'hematology',
    specialties: ['hematology', 'nephrology', 'gastroenterology', 'obstetrics'],
    type: 'calculator',
    keywords: ['ganzoni', 'hierro', 'deficit de hierro', 'anemia ferropenica', 'hierro sacarosa', 'carboximaltosa'],
    route: '/calculadoras/deficit-hierro-ganzoni',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/deficit-hierro-ganzoni',
    status: 'published',
    seoTitle: 'Calculadora de Déficit de Hierro de Ganzoni — Dosis de Hierro IV',
    seoDescription: 'Calcula los miligramos totales de hierro parenteral según la ecuación de Ganzoni para reponer hemoglobina y depósitos en anemia ferropénica.',
    formula: 'Déficit de Fe (mg) = Peso (kg) × (Hb diana - Hb actual) × 2.4 + Depósito (500 mg)',
    componentId: 'ganzoni-calculator',
    references: [
      {
        title: 'Intravenous iron-dextran: therapeutic and experimental study',
        authors: 'Ganzoni AM',
        journal: 'Schweiz Med Wochenschr',
        year: 1970
      }
    ],
    relatedToolSlugs: ['indice-mentzer', 'anc-neutrofilos-absolutos']
  },
  {
    id: 'tool-anc',
    catalogNumber: 40,
    slug: 'anc-neutrofilos-absolutos',
    name: 'Recuento Absoluto de Neutrófilos (ANC / RAN)',
    shortName: 'ANC / RAN',
    acronym: 'ANC',
    synonyms: ['Absolute Neutrophil Count', 'RAN', 'Neutropenia febril', 'Neutrófilos absolutos'],
    description: 'Calcula el recuento absoluto de neutrófilos a partir del recuento leucocitario total y el porcentaje de segmentados y abastonados, estratificando el riesgo de neutropenia.',
    shortDescription: 'Estratificación del grado de neutropenia e inmunocompromiso en oncología y hematología.',
    category: 'hematology',
    specialties: ['hematology', 'oncology', 'pediatrics', 'infectious-diseases'],
    type: 'calculator',
    keywords: ['anc', 'ran', 'neutrofilos', 'neutropenia', 'leucocitos', 'quimioterapia'],
    route: '/calculadoras/anc-neutrofilos-absolutos',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/anc-neutrofilos-absolutos',
    status: 'published',
    seoTitle: 'Calculadora de Recuento Absoluto de Neutrófilos (ANC / RAN)',
    seoDescription: 'Calcula el recuento absoluto de neutrófilos (ANC) e interpreta los grados de neutropenia leve, moderada y severa (< 500/µL).',
    formula: 'ANC (/µL) = Leucocitos totales × (% Segmentados + % Cayados/Abastonados) / 100',
    componentId: 'anc-calculator',
    references: [
      {
        title: 'Management of Febrile Neutropenia in Adult Oncology Patients',
        journal: 'ASCO / IDSA Clinical Practice Guideline',
        year: 2018
      }
    ],
    relatedToolSlugs: ['indice-mentzer', 'deficit-hierro-ganzoni']
  },

  { id: 'tool-diuresis-horaria', catalogNumber: 41, slug: 'calculadora-diuresis', name: 'Calculadora de diuresis horaria y por peso', shortName: 'Diuresis', description: 'Calcula volumen urinario por hora y por kilogramo de peso a partir de un registro.', shortDescription: 'Diuresis en mL/h y mL/kg/h.', category: 'nephrology', specialties: ['nephrology','emergency'], type: 'calculator', keywords: ['diuresis','orina','ml/kg/h','oliguria'], route: '/calculadoras/calculadora-diuresis', canonicalUrl: 'https://allmedicaltools.com/calculadoras/calculadora-diuresis', status: 'draft', seoTitle: 'Calculadora de diuresis horaria y mL/kg/h', seoDescription: 'Calcula la diuresis en mL/h y mL/kg/h usando volumen, horas y peso.', formula: 'mL/h = volumen / horas; mL/kg/h = volumen / horas / peso', componentId: 'DiuresisCalculator', references: [] },
  { id: 'tool-balance-hidrico', catalogNumber: 44, slug: 'calculadora-balance-hidrico', name: 'Calculadora de balance hídrico', shortName: 'Balance hídrico', description: 'Suma ingresos y egresos medidos para obtener el balance neto del intervalo.', shortDescription: 'Ingresos menos egresos medidos.', category: 'nephrology', specialties: ['nephrology','emergency'], type: 'calculator', keywords: ['balance hidrico','ingresos','egresos','liquidos'], route: '/calculadoras/calculadora-balance-hidrico', canonicalUrl: 'https://allmedicaltools.com/calculadoras/calculadora-balance-hidrico', status: 'draft', seoTitle: 'Calculadora de balance hídrico — Ingresos y egresos', seoDescription: 'Calcula el balance hídrico neto a partir de ingresos y egresos medidos.', formula: 'Balance neto = ingresos - egresos', componentId: 'FluidBalanceCalculator', references: [] },

  // ==========================================
  // NEPHROLOGY & RENAL FUNCTION (43 - 62)
  // ==========================================
  {
    id: 'tool-cockcroft-gault',
    catalogNumber: 43,
    slug: 'cockcroft-gault',
    name: 'Aclaramiento de Creatinina (Cockcroft-Gault)',
    shortName: 'Cockcroft-Gault',
    acronym: 'CrCl',
    synonyms: ['Creatinine Clearance', 'CrCl', 'Clearance de creatinina', 'Ajuste renal farmacológico'],
    description: 'Ecuación estándar de referencia utilizada en las fichas técnicas farmacológicas de la FDA/EMA para el ajuste de dosificación renal.',
    shortDescription: 'Fórmula de referencia para ajuste de dosis farmacológicas según función renal.',
    category: 'nephrology',
    specialties: ['nephrology', 'pharmacology', 'geriatrics', 'cardiology'],
    type: 'calculator',
    keywords: ['cockcroft', 'gault', 'crcl', 'aclaramiento', 'creatinina', 'ajuste renal', 'dosis'],
    route: '/calculadoras/cockcroft-gault',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/cockcroft-gault',
    status: 'published',
    seoTitle: 'Calculadora de Cockcroft-Gault — Aclaramiento de Creatinina (CrCl)',
    seoDescription: 'Calcula el aclaramiento de creatinina (CrCl) con la fórmula de Cockcroft-Gault para dosificación y ajuste posológico de medicamentos.',
    formula: 'CrCl = [ (140 - Edad) × Peso (kg) ] / [ 72 × Creatinina (mg/dL) ] × (0.85 si mujer)',
    componentId: 'cockcroft-gault-calculator',
    references: [
      {
        title: 'Prediction of creatinine clearance from serum creatinine',
        authors: 'Cockcroft DW, Gault MH',
        journal: 'Nephron',
        year: 1976,
        doi: '10.1159/000180580'
      }
    ],
    relatedToolSlugs: ['tfg-ckd-epi', 'fena', 'feurea', 'dosis-por-peso']
  },
  {
    id: 'tool-ckd-epi',
    catalogNumber: 44,
    slug: 'tfg-ckd-epi',
    name: 'Tasa de Filtrado Glomerular CKD-EPI 2021 (Sin Raza)',
    shortName: 'CKD-EPI 2021',
    acronym: 'eGFR',
    synonyms: ['TFG', 'eGFR', 'Filtrado Glomerular Estimado', 'CKD-EPI 2021 Creatinine', 'KDIGO eGFR'],
    description: 'Calcula la Tasa de Filtrado Glomerular Estimada (eGFR) mediante la ecuación recomendada por las guías internacionales KDIGO 2021 (sin ajuste racial).',
    shortDescription: 'Ecuación estándar internacional KDIGO 2021 para diagnóstico y estadificación de ERC.',
    category: 'nephrology',
    specialties: ['nephrology', 'general', 'cardiology', 'geriatrics'],
    type: 'calculator',
    keywords: ['tfg', 'egfr', 'ckd-epi', 'filtrado glomerular', 'kdigo', 'erc', 'creatinina'],
    route: '/calculadoras/tfg',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/tfg',
    status: 'published',
    seoTitle: 'Calculadora de TFG CKD-EPI 2021 (eGFR) — Guías KDIGO',
    seoDescription: 'Calcula el filtrado glomerular estimado (eGFR) con la fórmula CKD-EPI 2021 sin coeficiente de raza. Estadificación estandarizada KDIGO G1 a G5.',
    formula: 'eGFR = 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^(-1.200) × 0.9938^Edad × (1.012 si mujer)',
    componentId: 'ckd-epi-calculator',
    references: [
      {
        title: 'New Creatinine- and Cystatin C–Based Equations to Estimate GFR without Race',
        authors: 'Inker LA, Eneanya ND, Coresh J, et al.',
        journal: 'N Engl J Med',
        year: 2021,
        doi: '10.1056/NEJMoa2102953'
      }
    ],
    relatedToolSlugs: ['cockcroft-gault', 'fena', 'feurea', 'deficit-agua-libre', 'schwartz-pediatrica']
  },
  {
    id: 'tool-schwartz-pediatric',
    catalogNumber: 47,
    slug: 'schwartz-pediatrica',
    name: 'TFG Pediátrica Bedside Schwartz',
    shortName: 'Bedside Schwartz',
    acronym: 'Bedside eGFR',
    synonyms: ['Schwartz Formula', 'Filtrado glomerular pediátrico', 'eGFR niños'],
    description: 'Ecuación estandarizada Bedside Schwartz (k=0.413) para la estimación de la tasa de filtrado glomerular en pacientes pediátricos (1 a 18 años).',
    shortDescription: 'Estimación del filtrado glomerular en niños y adolescentes.',
    category: 'nephrology',
    specialties: ['nephrology', 'pediatrics'],
    type: 'calculator',
    keywords: ['schwartz', 'pediatria', 'tfg pediatrica', 'egfr ninos', 'creatinina ninos'],
    route: '/pediatria/schwartz-egfr',
    canonicalUrl: 'https://allmedicaltools.com/pediatria/schwartz-egfr',
    status: 'published',
    seoTitle: 'Calculadora de TFG Pediátrica Bedside Schwartz (eGFR en Niños)',
    seoDescription: 'Calcula el filtrado glomerular pediátrico mediante la fórmula Bedside Schwartz actualizada con creatinina estandarizada IDMS.',
    formula: 'eGFR (mL/min/1.73 m²) = (0.413 × Talla en cm) / Creatinina sérica (mg/dL)',
    componentId: 'schwartz-calculator',
    references: [
      {
        title: 'New equations to estimate GFR in children with CKD',
        authors: 'Schwartz GJ, et al.',
        journal: 'J Am Soc Nephrol',
        year: 2009,
        doi: '10.1681/ASN.2008030287'
      }
    ],
    relatedToolSlugs: ['tfg-ckd-epi', 'dosis-pediatrica-peso', 'superficie-corporal-bsa']
  },
  {
    id: 'tool-fena',
    catalogNumber: 49,
    slug: 'fena',
    name: 'Fracción Excretada de Sodio (FENa)',
    shortName: 'FENa',
    acronym: 'FENa',
    synonyms: ['Fractional Excretion of Sodium', 'Diferenciación de IRA', 'Falla prerrenal vs NTA'],
    description: 'Diferencia la lesión renal aguda de origen prerrenal (< 1%) de la necrosis tubular aguda intrínseca (> 2%) mediante la relación de sodio y creatinina urinarios/séricos.',
    shortDescription: 'Discriminación diagnóstica entre insuficiencia renal prerrenal y necrosis tubular aguda.',
    category: 'nephrology',
    specialties: ['nephrology', 'emergency', 'electrolytes'],
    type: 'calculator',
    keywords: ['fena', 'sodio urinario', 'fraccion excretada', 'prerrenal', 'nta', 'ira', 'aki'],
    route: '/calculadoras/fena',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/fena',
    status: 'published',
    seoTitle: 'Calculadora de FENa (Fracción Excretada de Sodio) — Diagnóstico de LRA',
    seoDescription: 'Calcula la Fracción Excretada de Sodio (FENa). < 1% orienta a causa prerrenal y > 2% a necrosis tubular aguda intrínseca.',
    formula: 'FENa (%) = [ (U_Na × S_Cr) / (S_Na × U_Cr) ] × 100',
    componentId: 'fena-calculator',
    references: [
      {
        title: 'Diagnostic value of fractional excretion of sodium in acute renal failure',
        authors: 'Espinel CH',
        journal: 'JAMA',
        year: 1976
      }
    ],
    relatedToolSlugs: ['feurea', 'tfg-ckd-epi', 'cockcroft-gault']
  },
  {
    id: 'tool-feurea',
    catalogNumber: 50,
    slug: 'feurea',
    name: 'Fracción Excretada de Urea (FEUrea)',
    shortName: 'FEUrea',
    acronym: 'FEUrea',
    synonyms: ['Fractional Excretion of Urea', 'FEUrea con diuréticos', 'IRA prerrenal con diuréticos'],
    description: 'Herramienta de elección para diferenciar causa prerrenal (< 35%) de NTA intrínseca en pacientes con falla renal aguda que reciben diuréticos de asa.',
    shortDescription: 'Diagnóstico de lesión renal aguda prerrenal en pacientes que reciben diuréticos.',
    category: 'nephrology',
    specialties: ['nephrology', 'emergency', 'cardiology'],
    type: 'calculator',
    keywords: ['feurea', 'urea', 'diureticos', 'furosemida', 'prerrenal', 'aki', 'lra'],
    route: '/calculadoras/feurea',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/feurea',
    status: 'published',
    seoTitle: 'Calculadora de FEUrea (Fracción Excretada de Urea) con Diuréticos',
    seoDescription: 'Calcula la fracción excretada de urea (FEUrea). Ideal para diagnosticar etiología prerrenal (< 35%) cuando el paciente toma diuréticos.',
    formula: 'FEUrea (%) = [ (U_Urea × S_Cr) / (S_Urea × U_Cr) ] × 100',
    componentId: 'feurea-calculator',
    references: [
      {
        title: 'Fractional excretion of urea in acute renal failure with diuretics',
        authors: 'Carvounis CP, et al.',
        journal: 'Kidney Int',
        year: 2002
      }
    ],
    relatedToolSlugs: ['fena', 'tfg-ckd-epi', 'cockcroft-gault']
  },
  {
    id: 'tool-free-water-deficit',
    catalogNumber: 60,
    slug: 'deficit-agua-libre',
    name: 'Déficit de Agua Libre en Hipernatremia',
    shortName: 'Déficit de Agua',
    synonyms: ['Free Water Deficit', 'Agua corporal total', 'Corrección de hipernatremia'],
    description: 'Estima el volumen en litros de agua libre requerido para corregir la hipernatremia de forma segura (meta de descenso ≤ 10-12 mEq/L/día).',
    shortDescription: 'Cálculo del déficit de agua corporal en pacientes con hipernatremia.',
    category: 'nephrology',
    specialties: ['nephrology', 'electrolytes', 'emergency', 'geriatrics'],
    type: 'calculator',
    keywords: ['deficit de agua', 'hipernatremia', 'sodio alto', 'act', 'agua corporal total', 'adrogue'],
    route: '/calculadoras/deficit-agua-libre',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/deficit-agua-libre',
    status: 'published',
    seoTitle: 'Calculadora de Déficit de Agua Libre en Hipernatremia',
    seoDescription: 'Calcula el déficit de agua libre y el agua corporal total (ACT) para guiar la reposición hídrica segura en hipernatremia.',
    formula: 'Déficit de Agua (L) = ACT × [ (Na sérico / Na objetivo) - 1 ]',
    componentId: 'free-water-deficit-calculator',
    references: [
      {
        title: 'Hypernatremia: mechanisms and treatment',
        authors: 'Adrogué HJ, Madias NE',
        journal: 'N Engl J Med',
        year: 2000,
        doi: '10.1056/NEJM200005183422006'
      }
    ],
    relatedToolSlugs: ['sodio-corregido-hiperglucemia', 'osmolaridad-serica', 'tfg-ckd-epi']
  },

  // ==========================================
  // CARDIOLOGY (63 - 88)
  // ==========================================
  {
    id: 'tool-cha2ds2-vasc',
    catalogNumber: 63,
    slug: 'cha2ds2-vasc',
    name: 'Score CHA₂DS₂-VASc (Riesgo de ACV en Fibrilación Auricular)',
    shortName: 'CHA₂DS₂-VASc',
    acronym: 'CHA2DS2-VASc',
    synonyms: ['Escala CHA2DS2-VASc', 'Riesgo cardioembólico', 'Anticoagulación en FA', 'ESC AF Guidelines'],
    description: 'Score validado por las guías ESC/AHA/ACC para estratificar el riesgo tromboembólico anual y definir la indicación de anticoagulación oral en fibrilación auricular no valvular.',
    shortDescription: 'Estratificación del riesgo embólico y decisión de anticoagulación en fibrilación auricular.',
    category: 'cardiology',
    specialties: ['cardiology', 'neurology', 'emergency', 'geriatrics', 'coagulation'],
    type: 'score',
    keywords: ['cha2ds2-vasc', 'fibrilacion auricular', 'acv', 'anticoagulacion', 'doac', 'warfarina', 'esc'],
    route: '/scores/cha2ds2-vasc',
    canonicalUrl: 'https://allmedicaltools.com/scores/cha2ds2-vasc',
    status: 'published',
    seoTitle: 'Calculadora del Score CHA₂DS₂-VASc — Guías ESC Fibrilación Auricular',
    seoDescription: 'Calcula el puntaje CHA2DS2-VASc y el riesgo anual de ictus embólico en FA. Criterios de indicación de anticoagulación oral Clase I y IIa.',
    formula: 'IC (1) + HTA (1) + Edad ≥75 (2) + DM (1) + ACV previo (2) + Enf. Vascular (1) + Edad 65-74 (1) + Femenino (1)',
    componentId: 'cha2ds2-vasc-calculator',
    references: [
      {
        title: '2020 ESC Guidelines for the diagnosis and management of atrial fibrillation',
        journal: 'European Heart Journal',
        year: 2020,
        doi: '10.1093/eurheartj/ehaa612'
      }
    ],
    relatedToolSlugs: ['has-bled', 'cockcroft-gault', 'heart-score', 'qt-corregido']
  },
  {
    id: 'tool-has-bled',
    catalogNumber: 64,
    slug: 'has-bled',
    name: 'Score HAS-BLED (Riesgo de Sangrado en Anticoagulación)',
    shortName: 'HAS-BLED',
    acronym: 'HAS-BLED',
    synonyms: ['Escala HAS-BLED', 'Riesgo hemorrágico en FA', 'Hemorragia mayor anticoagulante'],
    description: 'Estratifica el riesgo de sangrado mayor a 1 año en pacientes con fibrilación auricular bajo tratamiento anticoagulante, identificando factores de riesgo modificables.',
    shortDescription: 'Evaluación del riesgo de sangrado mayor e identificación de factores modificables.',
    category: 'cardiology',
    specialties: ['cardiology', 'coagulation', 'emergency', 'geriatrics'],
    type: 'score',
    keywords: ['has-bled', 'sangrado', 'hemorragia', 'anticoagulacion', 'inr labil', 'fibrilacion auricular'],
    route: '/scores/has-bled',
    canonicalUrl: 'https://allmedicaltools.com/scores/has-bled',
    status: 'published',
    seoTitle: 'Calculadora del Score HAS-BLED — Riesgo de Sangrado en FA',
    seoDescription: 'Calcula el score HAS-BLED para evaluar el riesgo de hemorragia mayor en anticoagulación y corregir factores modificables.',
    formula: 'HTA (1) + Renal/Hepático (1 o 2) + ACV (1) + Sangrado previo (1) + INR lábil (1) + Edad >65 (1) + Fármacos/Alcohol (1 o 2)',
    componentId: 'has-bled-calculator',
    references: [
      {
        title: 'A novel user-friendly score (HAS-BLED) to assess 1-year risk of major bleeding in patients with atrial fibrillation',
        authors: 'Pisters R, Lane DA, Nieuwlaat R, et al.',
        journal: 'Chest',
        year: 2010,
        doi: '10.1378/chest.10-0134'
      }
    ],
    relatedToolSlugs: ['cha2ds2-vasc', 'cockcroft-gault', 'wells-tvp', 'wells-tep']
  },
  {
    id: 'tool-qt-corrected',
    catalogNumber: 79,
    slug: 'qt-corregido',
    name: 'Intervalo QT Corregido (Bazett, Fridericia, Framingham, Hodges)',
    shortName: 'QTc',
    acronym: 'QTc',
    synonyms: ['QTc', 'Bazett Formula', 'Fridericia', 'Framingham QT', 'Torsades de Pointes'],
    description: 'Calcula el intervalo QT corregido por frecuencia cardíaca mediante las 4 fórmulas estándar para monitorizar fármacos proarrítmicos y riesgo de Torsades de Pointes.',
    shortDescription: 'Cálculo simultáneo del QTc por Bazett, Fridericia, Framingham y Hodges.',
    category: 'cardiology',
    specialties: ['cardiology', 'emergency', 'pharmacology', 'psychiatry'],
    type: 'calculator',
    keywords: ['qtc', 'qt corregido', 'bazett', 'fridericia', 'torsades', 'ecg', 'arritmia', 'psicofarmacos'],
    route: '/calculadoras/qt-corregido',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/qt-corregido',
    status: 'published',
    seoTitle: 'Calculadora de Intervalo QT Corregido (QTc) — Bazett y Fridericia',
    seoDescription: 'Calcula el intervalo QTc en el electrocardiograma con las fórmulas de Bazett, Fridericia, Framingham y Hodges para prevenir arritmias ventriculares.',
    formula: 'Bazett: QTc = QT / √(RR en s) | Fridericia: QTc = QT / ∛(RR en s)',
    componentId: 'qtc-calculator',
    references: [
      {
        title: 'An analysis of the time-relations of electrocardiograms',
        authors: 'Bazett HC',
        journal: 'Heart',
        year: 1920
      },
      {
        title: 'Electrocardiogram analysis in rate extremes',
        authors: 'Fridericia LS',
        journal: 'Acta Med Scand',
        year: 1920
      }
    ],
    relatedToolSlugs: ['cha2ds2-vasc', 'shock-index', 'presion-arterial-media']
  },
  {
    id: 'tool-map',
    catalogNumber: 84,
    slug: 'presion-arterial-media',
    name: 'Presión Arterial Media (PAM) y Presión de Pulso',
    shortName: 'PAM / MAP',
    acronym: 'MAP',
    synonyms: ['Mean Arterial Pressure', 'PAM', 'Presión de perfusión', 'Presión de pulso'],
    description: 'Calcula la Presión Arterial Media para monitorizar la perfusión tisular sistémica y la presión de pulso en cuidados críticos y anestesia.',
    shortDescription: 'Monitorización de la presión de perfusión tisular y hemodinámica básica.',
    category: 'cardiology',
    specialties: ['cardiology', 'emergency', 'sepsis', 'surgery', 'obstetrics'],
    type: 'calculator',
    keywords: ['pam', 'map', 'presion arterial media', 'shock', 'hipotension', 'perfusion'],
    route: '/calculadoras/presion-arterial-media',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/presion-arterial-media',
    status: 'published',
    seoTitle: 'Calculadora de Presión Arterial Media (PAM) y Presión de Pulso',
    seoDescription: 'Calcula la Presión Arterial Media (PAM = PAD + 1/3[PAS - PAD]) para evaluar la perfusión tisular sistémica en urgencias y UCI.',
    formula: 'PAM = (2 × PAD + PAS) / 3 | Presión de Pulso = PAS - PAD',
    componentId: 'map-calculator',
    references: [
      {
        title: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock',
        journal: 'Crit Care Med',
        year: 2021
      }
    ],
    relatedToolSlugs: ['shock-index', 'sofa', 'qsofa', 'glasgow-coma-scale']
  },
  {
    id: 'tool-shock-index',
    catalogNumber: 82,
    slug: 'shock-index',
    name: 'Índice de Shock (Shock Index - SI)',
    shortName: 'Índice de Shock',
    acronym: 'SI',
    synonyms: ['Shock Index', 'SI', 'Hemorragia oculta', 'Inestabilidad hemodinámica'],
    description: 'Identifica precozmente la hipovolemia oculta, el shock hemorrágico y el riesgo de transfusión masiva antes de la caída manifiesta de la presión arterial.',
    shortDescription: 'Marcador temprano de inestabilidad hemodinámica y shock hemorrágico.',
    category: 'cardiology',
    specialties: ['cardiology', 'emergency', 'traumatology', 'obstetrics', 'surgery'],
    type: 'calculator',
    keywords: ['shock index', 'indice de shock', 'fc/pas', 'hemorragia', 'trauma', 'hipovolemia'],
    route: '/calculadoras/shock-index',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/shock-index',
    status: 'published',
    seoTitle: 'Calculadora de Índice de Shock (Shock Index) — Triaje de Urgencias',
    seoDescription: 'Calcula el Índice de Shock (FC / PAS). Valores ≥ 0.9 detectan shock hemodinámico temprano y alto riesgo de hemorragia masiva.',
    formula: 'Índice de Shock = Frecuencia Cardíaca (lpm) / Presión Arterial Sistólica (mmHg)',
    componentId: 'shock-index-calculator',
    references: [
      {
        title: 'Shock index as a marker for significant injury in trauma patients',
        authors: 'Rady MY, et al.',
        journal: 'Ann Emerg Med',
        year: 1994
      }
    ],
    relatedToolSlugs: ['presion-arterial-media', 'qsofa', 'revised-trauma-score', 'glasgow-coma-scale']
  },

  // ==========================================
  // PULMONOLOGY (89 - 104)
  // ==========================================
  {
    id: 'tool-curb65',
    catalogNumber: 89,
    slug: 'curb-65',
    name: 'Score CURB-65 (Severidad de Neumonía Adquirida en la Comunidad)',
    shortName: 'CURB-65',
    acronym: 'CURB-65',
    synonyms: ['CURB-65 Score', 'Neumonía NAC', 'Mortalidad por neumonía', 'BTS Guidelines'],
    description: 'Estratifica la gravedad y el riesgo de mortalidad a 30 días en pacientes con neumonía adquirida en la comunidad (NAC) para decidir el ámbito de manejo (ambulatorio, sala o UCI).',
    shortDescription: 'Estratificación pronóstica y lugar de ingreso para neumonía adquirida en la comunidad.',
    category: 'pulmonology',
    specialties: ['pulmonology', 'emergency', 'infectious-diseases', 'geriatrics'],
    type: 'score',
    keywords: ['curb-65', 'neumonia', 'nac', 'infeccion respiratoria', 'bts', 'mortalidad'],
    route: '/scores/curb-65',
    canonicalUrl: 'https://allmedicaltools.com/scores/curb-65',
    status: 'published',
    seoTitle: 'Calculadora del Score CURB-65 para Neumonía Adquirida en la Comunidad',
    seoDescription: 'Calcula el puntaje CURB-65 para evaluar severidad de NAC y mortalidad a 30 días. Guía clínica para ingreso hospitalario o manejo domiciliario.',
    formula: 'Confusión (1) + Urea >7 mmol/L / BUN >19 (1) + FR ≥30 (1) + PAS <90 o PAD ≤60 (1) + Edad ≥65 (1)',
    componentId: 'curb65-calculator',
    references: [
      {
        title: 'Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study',
        authors: 'Lim WS, van der Eerden MM, Laing R, et al.',
        journal: 'Thorax',
        year: 2003,
        doi: '10.1136/thorax.58.5.377'
      }
    ],
    relatedToolSlugs: ['gradiente-a-a', 'indice-rox', 'qsofa', 'volumen-corriente-peso-ideal']
  },
  {
    id: 'tool-aa-gradient',
    catalogNumber: 93,
    slug: 'gradiente-a-a',
    name: 'Gradiente Alvéolo-Arterial de Oxígeno (Gradiente A-a)',
    shortName: 'Gradiente A-a',
    acronym: 'A-a O2',
    synonyms: ['Alveolar-arterial Gradient', 'Diferencia alveolo arterial', 'Hipoxemia mecanismo'],
    description: 'Calcula la diferencia entre la PAO₂ alveolar y la PaO₂ arterial para diferenciar causas de hipoxemia (hipoventilación pura vs alteración V/Q, shunt o difusión).',
    shortDescription: 'Diferenciación etiológica y fisiopatológica de la hipoxemia arterial.',
    category: 'pulmonology',
    specialties: ['pulmonology', 'gasometry', 'emergency', 'sepsis'],
    type: 'calculator',
    keywords: ['gradiente a-a', 'hipoxemia', 'gasometria', 'pao2', 'paco2', 'fio2', 'shunt'],
    route: '/gasometria/gradiente-a-a',
    canonicalUrl: 'https://allmedicaltools.com/gasometria/gradiente-a-a',
    status: 'published',
    seoTitle: 'Calculadora de Gradiente Alvéolo-Arterial (Gradiente A-a de Oxígeno)',
    seoDescription: 'Calcula el gradiente alvéolo-arterial de O2 y el valor esperado por la edad para identificar el mecanismo fisiopatológico de la hipoxemia.',
    formula: 'Gradiente A-a = PAO₂ - PaO₂ | PAO₂ = (Patm - 47) × FiO₂ - (PaCO₂ / 0.8)',
    componentId: 'aa-gradient-calculator',
    references: [
      {
        title: 'The alveolar-arterial oxygen tension gradient in normal subjects',
        authors: 'Mellemgaard K',
        journal: 'Acta Physiol Scand',
        year: 1966
      }
    ],
    relatedToolSlugs: ['analizador-gasometria', 'formula-winter', 'indice-rox', 'curb-65']
  },
  {
    id: 'tool-rox-index',
    catalogNumber: 95,
    slug: 'indice-rox',
    name: 'Índice ROX (Éxito o Fracaso de Cánula de Alto Flujo - CNAF)',
    shortName: 'Índice ROX',
    acronym: 'ROX',
    synonyms: ['ROX Index', 'Alto flujo nasal', 'Predicción de intubación CNAF'],
    description: 'Predice el éxito o fracaso de la terapia con cánula nasal de alto flujo (CNAF) en insuficiencia respiratoria hipoxémica para guiar la intubación temprana.',
    shortDescription: 'Predicción de fracaso de CNAF y necesidad de intubación orotraqueal en insuficiencia respiratoria.',
    category: 'pulmonology',
    specialties: ['pulmonology', 'emergency', 'sepsis'],
    type: 'calculator',
    keywords: ['rox', 'cnaf', 'alto flujo', 'insuficiencia respiratoria', 'intubacion', 'spo2/fio2'],
    route: '/calculadoras/indice-rox',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/indice-rox',
    status: 'published',
    seoTitle: 'Calculadora del Índice ROX — Cánula Nasal de Alto Flujo (CNAF)',
    seoDescription: 'Calcula el índice ROX [(SpO2 / FiO2) / FR]. Valores < 3.85 indican alto riesgo de fracaso de CNAF y necesidad de intubación.',
    formula: 'Índice ROX = [ (SpO₂ / FiO₂) ] / Frecuencia Respiratoria',
    componentId: 'rox-calculator',
    references: [
      {
        title: 'Predicting success of high-flow nasal cannula in pneumonia patients with hypoxemic respiratory failure: The utility of the ROX index',
        authors: 'Roca O, Messika J, Caralt B, et al.',
        journal: 'J Crit Care',
        year: 2016,
        doi: '10.1016/j.jcrc.2016.05.022'
      }
    ],
    relatedToolSlugs: ['gradiente-a-a', 'analizador-gasometria', 'volumen-corriente-peso-ideal']
  },
  {
    id: 'tool-tidal-volume-pbw',
    catalogNumber: 104,
    slug: 'volumen-corriente-peso-ideal',
    name: 'Volumen Corriente por Peso Predicho (Ventilación Protectora ARDSNet)',
    shortName: 'Volumen Corriente (Vt)',
    acronym: 'PBW Vt',
    synonyms: ['Tidal Volume ARDSNet', 'Ventilación protectora', 'Peso predicho ventilación', 'SDRA ventilación'],
    description: 'Calcula el volumen corriente protector (4 a 8 mL/kg de Peso Corporal Predicho - PBW) según el protocolo ARDSNet para prevenir el daño pulmonar inducido por ventilación.',
    shortDescription: 'Cálculo de volumen corriente protector según peso predicho para ventilación mecánica.',
    category: 'pulmonology',
    specialties: ['pulmonology', 'surgery', 'emergency'],
    type: 'calculator',
    keywords: ['volumen corriente', 'peso predicho', 'pbw', 'ardsnet', 'sdra', 'ventilacion mecanica', 'barotrauma'],
    route: '/calculadoras/volumen-corriente-peso-ideal',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/volumen-corriente-peso-ideal',
    status: 'published',
    seoTitle: 'Calculadora de Volumen Corriente por Peso Predicho (ARDSNet)',
    seoDescription: 'Calcula el volumen tidal en mL para ventilación mecánica protectora (4 a 8 mL/kg de PBW) según el estándar del protocolo ARDSNet.',
    formula: 'PBW Varones: 50 + 0.91 × (Talla cm - 152.4) | PBW Mujeres: 45.5 + 0.91 × (Talla cm - 152.4)',
    componentId: 'tidal-volume-calculator',
    references: [
      {
        title: 'Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome',
        authors: 'ARDSNet Investigators',
        journal: 'N Engl J Med',
        year: 2000,
        doi: '10.1056/NEJM200005043421801'
      }
    ],
    relatedToolSlugs: ['peso-ideal', 'superficie-corporal-bsa', 'gradiente-a-a']
  },

  // ==========================================
  // NEUROLOGY (105 - 116)
  // ==========================================
  {
    id: 'tool-gcs',
    catalogNumber: 105,
    slug: 'glasgow-coma-scale',
    name: 'Escala de Coma de Glasgow (GCS)',
    shortName: 'Glasgow (GCS)',
    acronym: 'GCS',
    synonyms: ['Glasgow Coma Scale', 'Escala de Glasgow', 'Nivel de conciencia', 'GCS-40'],
    description: 'Instrumento neurológico estándar internacional para evaluar objetivamente el nivel de conciencia y la gravedad del traumatismo craneoencefálico (3 a 15 puntos).',
    shortDescription: 'Evaluación neurológica universal del estado de conciencia y trauma craneal.',
    category: 'neurology',
    specialties: ['neurology', 'emergency', 'traumatology', 'sepsis'],
    type: 'score',
    keywords: ['glasgow', 'gcs', 'conciencia', 'coma', 'tce', 'trauma', 'apertura ocular'],
    route: '/scores/glasgow',
    canonicalUrl: 'https://allmedicaltools.com/scores/glasgow',
    status: 'published',
    seoTitle: 'Calculadora de la Escala de Coma de Glasgow (GCS) Oficial',
    seoDescription: 'Calcula la Escala de Coma de Glasgow (3-15 puntos) con los criterios de apertura ocular, respuesta verbal y respuesta motora para evaluación neurológica.',
    formula: 'Apertura Ocular (1-4) + Respuesta Verbal (1-5) + Respuesta Motora (1-6)',
    componentId: 'gcs-calculator',
    references: [
      {
        title: 'Assessment of coma and impaired consciousness. A practical scale',
        authors: 'Teasdale G, Jennett B',
        journal: 'Lancet',
        year: 1974,
        doi: '10.1016/s0140-6736(74)91639-0'
      }
    ],
    relatedToolSlugs: ['abcd2', 'sofa', 'qsofa', 'revised-trauma-score']
  },
  {
    id: 'tool-abcd2',
    catalogNumber: 107,
    slug: 'abcd2',
    name: 'Score ABCD² (Riesgo de ACV tras Accidente Isquémico Transitorio)',
    shortName: 'ABCD²',
    acronym: 'ABCD2',
    synonyms: ['ABCD2 Score', 'AIT riesgo de ACV', 'TIA stroke risk'],
    description: 'Estratifica el riesgo de sufrir un accidente cerebrovascular isquémico a los 2, 7 y 90 días posteriores a un ataque isquémico transitorio (AIT).',
    shortDescription: 'Estratificación del riesgo de infarto cerebral tras un ataque isquémico transitorio.',
    category: 'neurology',
    specialties: ['neurology', 'emergency', 'cardiology'],
    type: 'score',
    keywords: ['abcd2', 'ait', 'tia', 'acv', 'isquemia', 'neurologia', 'paresia'],
    route: '/scores/abcd2',
    canonicalUrl: 'https://allmedicaltools.com/scores/abcd2',
    status: 'published',
    seoTitle: 'Calculadora del Score ABCD² — Riesgo de ACV tras AIT',
    seoDescription: 'Calcula el puntaje ABCD2 para predecir el riesgo de ictus a las 48 horas post-AIT e identificar pacientes que requieren hospitalización urgente.',
    formula: 'Edad ≥60 (1) + PA ≥140/90 (1) + Clínica (Paresia: 2, Disartria: 1) + Duración (≥60m: 2, 10-59m: 1) + Diabetes (1)',
    componentId: 'abcd2-calculator',
    references: [
      {
        title: 'Validation and refinement of scores to predict very early stroke risk after transient ischaemic attack',
        authors: 'Johnston SC, Rothwell PM, et al.',
        journal: 'Lancet',
        year: 2007,
        doi: '10.1016/S0140-6736(07)60150-0'
      }
    ],
    relatedToolSlugs: ['glasgow-coma-scale', 'cha2ds2-vasc', 'nihss']
  },

  // ==========================================
  // SEPSIS & INFECTIONS (117 - 130)
  // ==========================================
  {
    id: 'tool-qsofa',
    catalogNumber: 118,
    slug: 'qsofa',
    name: 'Score qSOFA (Quick SOFA para Sepsis fuera de UCI)',
    shortName: 'qSOFA',
    acronym: 'qSOFA',
    synonyms: ['Quick SOFA', 'Criterios Sepsis-3 rápido', 'Disfunción orgánica temprana'],
    description: 'Score rápido a la cabecera del paciente (Glasgow < 15, FR ≥ 22, PAS ≤ 100) propuesto por el Consenso Sepsis-3 para identificar riesgo de mala evolución.',
    shortDescription: 'Cribado rápido a pie de cama de pacientes con sospecha de infección y alto riesgo.',
    category: 'sepsis',
    specialties: ['sepsis', 'emergency', 'infectious-diseases', 'pulmonology'],
    type: 'score',
    keywords: ['qsofa', 'sepsis', 'sepsis-3', 'sofa', 'choque septico', 'infeccion grave'],
    route: '/scores/qsofa',
    canonicalUrl: 'https://allmedicaltools.com/scores/qsofa',
    status: 'published',
    seoTitle: 'Calculadora del Score qSOFA — Consenso Internacional Sepsis-3',
    seoDescription: 'Calcula el score qSOFA (Quick SOFA). ≥ 2 criterios identifican pacientes con sospecha de infección en alto riesgo de deterioro y mortalidad.',
    formula: 'Alteración mental GCS <15 (1) + FR ≥22 rpm (1) + PAS ≤100 mmHg (1)',
    componentId: 'qsofa-calculator',
    references: [
      {
        title: 'The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)',
        authors: 'Singer M, Deutschman CS, Seymour CW, et al.',
        journal: 'JAMA',
        year: 2016,
        doi: '10.1001/jama.2016.0287'
      }
    ],
    relatedToolSlugs: ['sofa', 'sirs', 'shock-index', 'glasgow-coma-scale']
  },
  {
    id: 'tool-sirs',
    catalogNumber: 119,
    slug: 'sirs',
    name: 'Criterios de SIRS (Síndrome de Respuesta Inflamatoria Sistémica)',
    shortName: 'SIRS',
    acronym: 'SIRS',
    synonyms: ['Systemic Inflammatory Response Syndrome', 'Criterios de SIRS', 'Respuesta inflamatoria'],
    description: 'Evalúa la presencia de respuesta inflamatoria sistémica según los criterios clásicos de Bone (temperatura, frecuencia cardíaca, frecuencia respiratoria y leucocitos).',
    shortDescription: 'Detección clínica del síndrome de respuesta inflamatoria sistémica.',
    category: 'sepsis',
    specialties: ['sepsis', 'emergency', 'surgery', 'infectious-diseases'],
    type: 'score',
    keywords: ['sirs', 'inflamacion', 'sepsis', 'leucocitos', 'taquicardia', 'fiebre'],
    route: '/scores/sirs',
    canonicalUrl: 'https://allmedicaltools.com/scores/sirs',
    status: 'published',
    seoTitle: 'Calculadora de Criterios de SIRS (Respuesta Inflamatoria Sistémica)',
    seoDescription: 'Calcula el cumplimiento de los 4 criterios de SIRS para cribado de inflamación sistémica y sepsis según las definiciones de consenso.',
    formula: 'Temp >38 o <36 (1) + FC >90 (1) + FR >20 o PaCO2 <32 (1) + Leucocitos >12k, <4k o >10% bandas (1)',
    componentId: 'sirs-calculator',
    references: [
      {
        title: 'Definitions for sepsis and organ failure and guidelines for the use of innovative therapies in sepsis',
        authors: 'Bone RC, Balk RA, Cerra FB, et al.',
        journal: 'Chest',
        year: 1992
      }
    ],
    relatedToolSlugs: ['qsofa', 'sofa', 'shock-index']
  },
  {
    id: 'tool-sofa',
    catalogNumber: 117,
    slug: 'sofa',
    name: 'Score SOFA Completo (Sequential Organ Failure Assessment)',
    shortName: 'SOFA',
    acronym: 'SOFA',
    synonyms: ['SOFA Score', 'Evaluación de falla orgánica secuencial', 'Sepsis-3 Definición'],
    description: 'Evalúa cuantitativamente la disfunción orgánica en 6 sistemas (respiratorio, coagulación, hepático, cardiovascular, SNC y renal). Un aumento agudo de ≥ 2 puntos define sepsis.',
    shortDescription: 'Cuantificación de disfunción orgánica y mortalidad en UCI (Consenso Sepsis-3).',
    category: 'sepsis',
    specialties: ['sepsis', 'emergency', 'pulmonology', 'nephrology'],
    type: 'score',
    keywords: ['sofa', 'sepsis', 'falla multiorganica', 'uci', 'mortalidad uci', 'pao2/fio2', 'plaquetas'],
    route: '/scores/sofa',
    canonicalUrl: 'https://allmedicaltools.com/scores/sofa',
    status: 'published',
    seoTitle: 'Calculadora del Score SOFA Completo — Guías Sepsis-3',
    seoDescription: 'Calcula el score SOFA (0-24 puntos) en 6 órganos clave. Herramienta diagnóstica oficial de sepsis y disfunción orgánica según Sepsis-3.',
    formula: 'Suma de puntajes de PaO2/FiO2 (0-4) + Plaquetas (0-4) + Bilirrubina (0-4) + Cardiovascular (0-4) + GCS (0-4) + Renal (0-4)',
    componentId: 'sofa-calculator',
    references: [
      {
        title: 'The SOFA (Sepsis-related Organ Failure Assessment) score to describe organ dysfunction/failure',
        authors: 'Vincent JL, Moreno R, Takala J, et al.',
        journal: 'Intensive Care Med',
        year: 1996,
        doi: '10.1007/BF01709751'
      }
    ],
    relatedToolSlugs: ['qsofa', 'sirs', 'shock-index', 'presion-arterial-media']
  },

  // ==========================================
  // HEPATOLOGY & GASTROENTEROLOGY (131 - 151)
  // ==========================================
  {
    id: 'tool-child-pugh',
    catalogNumber: 131,
    slug: 'child-pugh',
    name: 'Clasificación de Child-Pugh para Cirrosis Hepática',
    shortName: 'Child-Pugh',
    acronym: 'Child-Pugh',
    synonyms: ['Score de Child-Turcotte-Pugh', 'Estadificación de cirrosis', 'Reserva hepática'],
    description: 'Estadifica la gravedad y el pronóstico de supervivencia a 1 y 2 años en pacientes con cirrosis hepática (Clases A, B y C) a partir de 5 parámetros clínicos y analíticos.',
    shortDescription: 'Evaluación pronóstica y función hepatocelular en pacientes cirróticos.',
    category: 'hepatology',
    specialties: ['hepatology', 'gastroenterology', 'surgery', 'pharmacology'],
    type: 'score',
    keywords: ['child-pugh', 'cirrosis', 'hepatopatia', 'bilirrubina', 'ascitis', 'encefalopatia', 'inr'],
    route: '/scores/child-pugh',
    canonicalUrl: 'https://allmedicaltools.com/scores/child-pugh',
    status: 'published',
    seoTitle: 'Calculadora de Child-Pugh para Cirrosis Hepática (Clases A, B y C)',
    seoDescription: 'Calcula el score de Child-Pugh (5-15 puntos) para clasificar la severidad de la cirrosis hepática y predecir mortalidad y riesgo quirúrgico.',
    formula: 'Bilirrubina (1-3) + Albúmina (1-3) + INR (1-3) + Ascitis (1-3) + Encefalopatía (1-3)',
    componentId: 'child-pugh-calculator',
    references: [
      {
        title: 'Surgery in patients with cirrhosis: the Child-Turcotte-Pugh score',
        authors: 'Pugh RN, Murray-Lyon IM, et al.',
        journal: 'Br J Surg',
        year: 1973
      }
    ],
    relatedToolSlugs: ['meld-na', 'fib-4', 'glasgow-blatchford']
  },
  {
    id: 'tool-meld-na',
    catalogNumber: 133,
    slug: 'meld-na',
    name: 'Score MELD-Na (Model for End-Stage Liver Disease con Sodio)',
    shortName: 'MELD-Na',
    acronym: 'MELD-Na',
    synonyms: ['MELD Score', 'Prioridad trasplante hepático', 'MELD OPTN/UNOS', 'Mortalidad cirrosis 90 días'],
    description: 'Score oficial de la UNOS/OPTN para calcular la mortalidad a 3 meses en hepatopatía terminal y priorizar pacientes en lista activa de trasplante hepático.',
    shortDescription: 'Modelo oficial para priorización en lista de trasplante hepático y mortalidad a 90 días.',
    category: 'hepatology',
    specialties: ['hepatology', 'gastroenterology', 'surgery', 'nephrology'],
    type: 'score',
    keywords: ['meld', 'meld-na', 'trasplante hepatico', 'cirrosis', 'bilirrubina', 'inr', 'creatinina', 'sodio'],
    route: '/scores/meld-na',
    canonicalUrl: 'https://allmedicaltools.com/scores/meld-na',
    status: 'published',
    seoTitle: 'Calculadora de MELD-Na Oficial (UNOS/OPTN) — Trasplante Hepático',
    seoDescription: 'Calcula el score MELD y MELD-Na con bilirrubina, INR, creatinina y sodio sérico. Predice mortalidad a 90 días y priorización en trasplante.',
    formula: 'MELD-Na = MELD + 1.32 × (137 - Na) - [0.033 × MELD × (137 - Na)]',
    componentId: 'meld-na-calculator',
    references: [
      {
        title: 'Serum sodium and mortality in patients with end-stage liver disease (MELD-Na)',
        authors: 'Kim WR, Biggins SW, Kremers WK, et al.',
        journal: 'N Engl J Med',
        year: 2008,
        doi: '10.1056/NEJMoa0708360'
      }
    ],
    relatedToolSlugs: ['child-pugh', 'fib-4', 'glasgow-blatchford']
  },
  {
    id: 'tool-fib4',
    catalogNumber: 138,
    slug: 'fib-4',
    name: 'Índice FIB-4 (Fibrosis Hepática No Invasiva)',
    shortName: 'FIB-4',
    acronym: 'FIB-4',
    synonyms: ['FIB-4 Index', 'Fibrosis hepática', 'NAFLD fibrosis', 'MASLD esteatosis'],
    description: 'Biomarcador no invasivo de primera línea recomendado por guías EASL/AASLD para descartar o detectar fibrosis avanzada en esteatosis hepática metabólica (MASLD) y hepatitis viral.',
    shortDescription: 'Cribado no invasivo de fibrosis hepática avanzada en esteatosis metabólica y hepatitis.',
    category: 'hepatology',
    specialties: ['hepatology', 'gastroenterology', 'general', 'laboratory'],
    type: 'calculator',
    keywords: ['fib-4', 'fibrosis', 'nafld', 'masld', 'higado graso', 'ast', 'alt', 'plaquetas'],
    route: '/calculadoras/fib-4',
    canonicalUrl: 'https://allmedicaltools.com/calculadoras/fib-4',
    status: 'published',
    seoTitle: 'Calculadora del Índice FIB-4 de Fibrosis Hepática — Guías EASL/AASLD',
    seoDescription: 'Calcula el índice FIB-4 con edad, AST, ALT y plaquetas para descartar (<1.30) o sospechar (>2.67) fibrosis hepática avanzada no invasiva.',
    formula: 'FIB-4 = (Edad × AST) / [ Plaquetas (10³/µL) × √(ALT) ]',
    componentId: 'fib4-calculator',
    references: [
      {
        title: 'Development of a simple noninvasive index to predict significant fibrosis in patients with HIV/HCV coinfection',
        authors: 'Sterling RK, Lissen E, Clumeck N, et al.',
        journal: 'Hepatology',
        year: 2006,
        doi: '10.1002/hep.21178'
      }
    ],
    relatedToolSlugs: ['child-pugh', 'meld-na', 'indice-mentzer']
  },
  {
    id: 'tool-glasgow-blatchford',
    catalogNumber: 148,
    slug: 'glasgow-blatchford',
    name: 'Score de Glasgow-Blatchford (GBS para Hemorragia Digestiva Alta)',
    shortName: 'Glasgow-Blatchford',
    acronym: 'GBS',
    synonyms: ['GBS Score', 'HDA no varicosa', 'Hemorragia digestiva alta', 'Alta ambulatoria HDA'],
    description: 'Estratifica el riesgo en pacientes que acuden con hemorragia digestiva alta para identificar con alta seguridad a aquellos de muy bajo riesgo (Score = 0) candidatos a manejo ambulatorio.',
    shortDescription: 'Estratificación del riesgo y necesidad de intervención urgente en hemorragia digestiva alta.',
    category: 'gastroenterology',
    specialties: ['gastroenterology', 'emergency', 'hematology'],
    type: 'score',
    keywords: ['glasgow-blatchford', 'gbs', 'hda', 'hemorragia digestiva', 'melena', 'endoscopia'],
    route: '/scores/glasgow-blatchford',
    canonicalUrl: 'https://allmedicaltools.com/scores/glasgow-blatchford',
    status: 'published',
    seoTitle: 'Calculadora del Score de Glasgow-Blatchford (GBS) — Hemorragia Digestiva',
    seoDescription: 'Calcula el score de Glasgow-Blatchford (0-23) para estratificar riesgo y necesidad de transfusión o endoscopia en hemorragia digestiva alta.',
    formula: 'Suma ponderada de BUN, Hemoglobina según sexo, PAS, FC, melena, síncope, hepatopatía e IC',
    componentId: 'glasgow-blatchford-calculator',
    references: [
      {
        title: 'A risk score to predict need for treatment for upper-gastrointestinal haemorrhage',
        authors: 'Blatchford O, Murray WR, Blatchford M',
        journal: 'Lancet',
        year: 2000,
        doi: '10.1016/S0140-6736(00)02686-4'
      }
    ],
    relatedToolSlugs: ['child-pugh', 'alvarado', 'shock-index']
  },
  {
    id: 'tool-alvarado',
    catalogNumber: 149,
    slug: 'alvarado',
    name: 'Score de Alvarado (Sospecha de Apendicitis Aguda)',
    shortName: 'Alvarado (MANTRELS)',
    acronym: 'MANTRELS',
    synonyms: ['MANTRELS Score', 'Escala de Alvarado', 'Apendicitis aguda diagnóstica'],
    description: 'Sistema de puntuación de 10 puntos basado en síntomas, signos y laboratorio para estratificar la probabilidad de apendicitis aguda en dolor en fosa ilíaca derecha.',
    shortDescription: 'Estratificación clínica de probabilidad diagnóstica de apendicitis aguda.',
    category: 'gastroenterology',
    specialties: ['gastroenterology', 'surgery', 'emergency', 'pediatrics'],
    type: 'score',
    keywords: ['alvarado', 'apendicitis', 'fosa iliaca derecha', 'mantrels', 'dolor abdominal', 'cirugia'],
    route: '/scores/alvarado',
    canonicalUrl: 'https://allmedicaltools.com/scores/alvarado',
    status: 'published',
    seoTitle: 'Calculadora del Score de Alvarado para Apendicitis Aguda (MANTRELS)',
    seoDescription: 'Calcula la escala de Alvarado (0-10 puntos) en dolor abdominal para confirmar o descartar apendicitis aguda y guiar la indicación quirúrgica o tomográfica.',
    formula: 'Migración (1) + Anorexia (1) + Náusea/Vómito (1) + Dolor FID (2) + Rebote (1) + Fiebre (1) + Leucocitosis (2) + Neutrofilia (1)',
    componentId: 'alvarado-calculator',
    references: [
      {
        title: 'A practical score for the early diagnosis of acute appendicitis',
        authors: 'Alvarado A',
        journal: 'Ann Emerg Med',
        year: 1986,
        doi: '10.1016/s0196-0644(86)80350-9'
      }
    ],
    relatedToolSlugs: ['glasgow-blatchford', 'rcri-lee', 'anc-neutrofilos-absolutos']
  },

  // ==========================================
  // COAGULATION & THROMBOSIS (152 - 165)
  // ==========================================
  {
    id: 'tool-wells-pe',
    catalogNumber: 155,
    slug: 'wells-tep',
    name: 'Criterios de Wells para Tromboembolismo Pulmonar (TEP)',
    shortName: 'Wells TEP',
    acronym: 'Wells PE',
    synonyms: ['Wells Pulmonary Embolism', 'Probabilidad clínica de TEP', 'Criterios de Wells TEP'],
    description: 'Estratifica la probabilidad clínica pretest de embolia pulmonar para guiar la indicación de Dímero D vs Angio-TC de tórax (modelos dicotómico y de 3 niveles).',
    shortDescription: 'Probabilidad clínica pretest para el diagnóstico racional de embolia pulmonar.',
    category: 'coagulation',
    specialties: ['coagulation', 'pulmonology', 'emergency', 'cardiology'],
    type: 'score',
    keywords: ['wells tep', 'wells pe', 'tromboembolismo pulmonar', 'tep', 'dimero d', 'angiotc', 'disnea'],
    route: '/scores/wells-tep',
    canonicalUrl: 'https://allmedicaltools.com/scores/wells-tep',
    status: 'published',
    seoTitle: 'Calculadora de Criterios de Wells para TEP (Embolia Pulmonar)',
    seoDescription: 'Calcula el Score de Wells para TEP. Evalúa probabilidad clínica pretest e indica cuándo solicitar Dímero D o Angio-TC torácico.',
    formula: 'Signos TVP (3) + TEP más probable (3) + FC >100 (1.5) + Cirugía/Inmovilización (1.5) + ETV previa (1.5) + Hemoptisis (1) + Cáncer (1)',
    componentId: 'wells-pe-calculator',
    references: [
      {
        title: 'Derivation of a simple clinical model to categorize patients probability of pulmonary embolism: the Wells score',
        authors: 'Wells PS, Anderson DR, Rodger M, et al.',
        journal: 'Thromb Haemost',
        year: 2000
      }
    ],
    relatedToolSlugs: ['wells-tvp', 'cha2ds2-vasc', 'curb-65', 'has-bled']
  },
  {
    id: 'tool-wells-dvt',
    catalogNumber: 154,
    slug: 'wells-tvp',
    name: 'Criterios de Wells para Trombosis Venosa Profunda (TVP)',
    shortName: 'Wells TVP',
    acronym: 'Wells DVT',
    synonyms: ['Wells Deep Vein Thrombosis', 'Score TVP', 'Probabilidad de TVP'],
    description: 'Clasifica la probabilidad clínica de trombosis venosa profunda en miembros inferiores para determinar la necesidad de Dímero D o Ecografía Doppler venosa.',
    shortDescription: 'Estratificación clínica pretest para sospecha de trombosis venosa profunda.',
    category: 'coagulation',
    specialties: ['coagulation', 'emergency', 'cardiology', 'surgery'],
    type: 'score',
    keywords: ['wells tvp', 'wells dvt', 'trombosis venosa', 'tvp', 'edema pierna', 'ecodoppler', 'dimero d'],
    route: '/scores/wells-tvp',
    canonicalUrl: 'https://allmedicaltools.com/scores/wells-tvp',
    status: 'published',
    seoTitle: 'Calculadora de Criterios de Wells para TVP (Trombosis Venosa Profunda)',
    seoDescription: 'Calcula el score de Wells para TVP (probabilidad baja vs probable ≥2). Guía para indicación de Eco-Doppler o Dímero D.',
    formula: 'Suma de 9 predictores (+1 cada uno) menos diagnóstico alternativo (-2)',
    componentId: 'wells-dvt-calculator',
    references: [
      {
        title: 'Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis',
        authors: 'Wells PS, Anderson DR, Bormanis J, et al.',
        journal: 'N Engl J Med',
        year: 2003,
        doi: '10.1056/NEJMoa023153'
      }
    ],
    relatedToolSlugs: ['wells-tep', 'caprini-vte', 'has-bled']
  },

  // ==========================================
  // SURGERY & PERIOPERATIVE (166 - 179)
  // ==========================================
  {
    id: 'tool-rcri-lee',
    catalogNumber: 167,
    slug: 'rcri-lee',
    name: 'Índice de Riesgo Cardíaco Revisado (RCRI / Lee Index)',
    shortName: 'RCRI (Lee)',
    acronym: 'RCRI',
    synonyms: ['Lee Index', 'Revised Cardiac Risk Index', 'Riesgo perioperatorio MACE'],
    description: 'Estratifica el riesgo de complicaciones cardíacas mayores (infarto, paro cardíaco, edema pulmonar) en pacientes sometidos a cirugía no cardíaca (Clases I a IV).',
    shortDescription: 'Evaluación del riesgo cardiovascular en cirugía no cardíaca.',
    category: 'surgery',
    specialties: ['surgery', 'cardiology', 'geriatrics'],
    type: 'score',
    keywords: ['rcri', 'lee', 'riesgo perioperatorio', 'cirugia no cardiaca', 'mace', 'infarto postquirurgico'],
    route: '/scores/rcri-lee',
    canonicalUrl: 'https://allmedicaltools.com/scores/rcri-lee',
    status: 'published',
    seoTitle: 'Calculadora de Riesgo Cardíaco Perioperatorio RCRI (Índice de Lee)',
    seoDescription: 'Calcula el Índice de Lee (RCRI) para cuantificar el riesgo de eventos cardiacos adversos mayores (MACE) en cirugía no cardíaca.',
    formula: 'Cirugía alto riesgo (1) + Cardiopatía isquémica (1) + IC (1) + Enf. cerebrovascular (1) + Insulina (1) + Cr >2.0 mg/dL (1)',
    componentId: 'rcri-calculator',
    references: [
      {
        title: 'Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery',
        authors: 'Lee TH, Marcantonio ER, Mangione CM, et al.',
        journal: 'Circulation',
        year: 1999,
        doi: '10.1161/01.cir.100.10.1043'
      }
    ],
    relatedToolSlugs: ['stop-bang', 'cha2ds2-vasc', 'presion-arterial-media']
  },
  {
    id: 'tool-stop-bang',
    catalogNumber: 173,
    slug: 'stop-bang',
    name: 'Cuestionario STOP-BANG (Apnea Obstructiva del Sueño - SAHOS)',
    shortName: 'STOP-BANG',
    acronym: 'STOP-BANG',
    synonyms: ['STOP-BANG Questionnaire', 'Cribado de apnea del sueño', 'Riesgo de vía aérea difícil'],
    description: 'Cuestionario validado de 8 ítems para identificar pacientes en alto riesgo de Síndrome de Apnea-Hipopnea Obstructiva del Sueño (SAHOS) y complicaciones respiratorias perioperatorias.',
    shortDescription: 'Cribado de apnea obstructiva del sueño y vía aérea difícil perioperatoria.',
    category: 'surgery',
    specialties: ['surgery', 'pulmonology', 'general'],
    type: 'score',
    keywords: ['stop-bang', 'apnea', 'sahos', 'ronquidos', 'via aerea dificil', 'anestesia', 'perioperatorio'],
    route: '/scores/stop-bang',
    canonicalUrl: 'https://allmedicaltools.com/scores/stop-bang',
    status: 'published',
    seoTitle: 'Calculadora del Cuestionario STOP-BANG para Apnea del Sueño (SAHOS)',
    seoDescription: 'Calcula el score STOP-BANG (0-8) para detectar apnea obstructiva del sueño y prevenir eventos adversos de vía aérea en anestesia.',
    formula: 'Ronquido (1) + Cansancio (1) + Apnea observada (1) + HTA (1) + IMC >35 (1) + Edad >50 (1) + Cuello ancho (1) + Masculino (1)',
    componentId: 'stop-bang-calculator',
    references: [
      {
        title: 'STOP questionnaire: a tool to screen patients for obstructive sleep apnea',
        authors: 'Chung F, Yegneswaran B, Liao P, et al.',
        journal: 'Anesthesiology',
        year: 2008,
        doi: '10.1097/ALN.0b013e31816d83e4'
      }
    ],
    relatedToolSlugs: ['rcri-lee', 'imc', 'curb-65']
  },

  // ==========================================
  // PSYCHIATRY & MENTAL HEALTH (180 - 190)
  // ==========================================
  {
    id: 'tool-phq9',
    catalogNumber: 180,
    slug: 'phq-9',
    name: 'Cuestionario de Salud del Paciente PHQ-9 (Depresión)',
    shortName: 'PHQ-9',
    acronym: 'PHQ-9',
    synonyms: ['Patient Health Questionnaire-9', 'Escala de depresión PHQ9', 'Cribado de depresión'],
    description: 'Instrumento autoadministrado de 9 ítems ampliamente validado para el cribado, diagnóstico y monitorización de la gravedad del episodio depresivo mayor.',
    shortDescription: 'Cribado y evaluación estandarizada de la severidad de la depresión.',
    category: 'psychiatry',
    specialties: ['psychiatry', 'general'],
    type: 'score',
    keywords: ['phq-9', 'depresion', 'salud mental', 'anhedonia', 'trastorno depresivo mayor', 'suicidio'],
    route: '/scores/phq-9',
    canonicalUrl: 'https://allmedicaltools.com/scores/phq-9',
    status: 'published',
    seoTitle: 'Calculadora y Test PHQ-9 de Depresión Online — Validación Clínica',
    seoDescription: 'Calcula el puntaje del cuestionario PHQ-9 (0-27 puntos) para cuantificar la severidad de la depresión y evaluar la respuesta al tratamiento.',
    formula: 'Suma de los 9 ítems de frecuencia de síntomas en las últimas 2 semanas (0 a 3 cada uno)',
    componentId: 'phq9-calculator',
    references: [
      {
        title: 'The PHQ-9: validity of a brief depression severity measure',
        authors: 'Kroenke K, Spitzer RL, Williams JB',
        journal: 'J Gen Intern Med',
        year: 2001,
        doi: '10.1046/j.1525-1497.2001.016009606.x'
      }
    ],
    relatedToolSlugs: ['gad-7', 'audit-c', 'glasgow-coma-scale']
  },
  {
    id: 'tool-gad7',
    catalogNumber: 181,
    slug: 'gad-7',
    name: 'Escala de Trastorno de Ansiedad Generalizada GAD-7',
    shortName: 'GAD-7',
    acronym: 'GAD-7',
    synonyms: ['General Anxiety Disorder-7', 'Test de ansiedad GAD7', 'Cuestionario de ansiedad'],
    description: 'Herramienta de cribado y medición de severidad de 7 ítems para el Trastorno de Ansiedad Generalizada (TAG), pánico y fobia social.',
    shortDescription: 'Evaluación rápida de la gravedad del trastorno de ansiedad generalizada.',
    category: 'psychiatry',
    specialties: ['psychiatry', 'general'],
    type: 'score',
    keywords: ['gad-7', 'ansiedad', 'tag', 'preocupacion', 'salud mental', 'ataque de panico'],
    route: '/scores/gad-7',
    canonicalUrl: 'https://allmedicaltools.com/scores/gad-7',
    status: 'published',
    seoTitle: 'Calculadora de la Escala GAD-7 de Ansiedad Generalizada',
    seoDescription: 'Calcula el test GAD-7 (0-21 puntos) para el despistaje y seguimiento de la gravedad del trastorno de ansiedad generalizada.',
    formula: 'Suma de los 7 ítems de frecuencia de síntomas en las últimas 2 semanas (0 a 3 cada uno)',
    componentId: 'gad7-calculator',
    references: [
      {
        title: 'A brief measure for assessing generalized anxiety disorder: the GAD-7',
        authors: 'Spitzer RL, Kroenke K, Williams JB, Löwe B',
        journal: 'Arch Intern Med',
        year: 2006,
        doi: '10.1001/archinte.166.10.1092'
      }
    ],
    relatedToolSlugs: ['phq-9', 'audit-c']
  },

  // ==========================================
  // PEDIATRICS (191 - 208)
  // ==========================================
  {
    id: 'tool-apgar',
    catalogNumber: 201,
    slug: 'apgar',
    name: 'Test de Apgar Neonatal (1 min y 5 min)',
    shortName: 'Apgar',
    acronym: 'APGAR',
    synonyms: ['Apgar Score', 'Test de Apgar', 'Evaluación del recién nacido', 'Depresión neonatal'],
    description: 'Método rápido y reproducible para evaluar el estado clínico y la vitalidad del recién nacido al minuto 1 y 5 de vida (frecuencia cardíaca, respiración, tono, reflejos y color).',
    shortDescription: 'Evaluación inmediata de la adaptación y vitalidad neonatal al nacimiento.',
    category: 'pediatrics',
    specialties: ['pediatrics', 'obstetrics', 'emergency'],
    type: 'score',
    keywords: ['apgar', 'neonatologia', 'parto', 'recien nacido', 'vitalidad', 'asfixia neonatal'],
    route: '/pediatria/apgar',
    canonicalUrl: 'https://allmedicaltools.com/pediatria/apgar',
    status: 'published',
    seoTitle: 'Calculadora del Test de Apgar Neonatal (1 y 5 Minutos)',
    seoDescription: 'Calcula el puntaje de Apgar neonatal (0-10 puntos). Valora la vitalidad y necesidad de reanimación del recién nacido al minuto 1 y 5.',
    formula: 'FC (0-2) + Esfuerzo respiratorio (0-2) + Tono muscular (0-2) + Irritabilidad refleja (0-2) + Color (0-2)',
    componentId: 'apgar-calculator',
    references: [
      {
        title: 'A proposal for a new method of evaluation of the newborn infant',
        authors: 'Apgar V',
        journal: 'Curr Res Anesth Analg',
        year: 1953
      }
    ],
    relatedToolSlugs: ['silverman-andersen', 'edad-gestacional-fum', 'schwartz-pediatrica']
  },
  {
    id: 'tool-silverman-andersen',
    catalogNumber: 202,
    slug: 'silverman-andersen',
    name: 'Test de Silverman-Andersen (Dificultad Respiratoria Neonatal)',
    shortName: 'Silverman-Andersen',
    synonyms: ['Silverman Score', 'Dificultad respiratoria recién nacido', 'Distrés respiratorio neonatal'],
    description: 'Evalúa la gravedad de la dificultad respiratoria en recién nacidos mediante 5 signos clínicos (disociación toracoabdominal, tiraje, retracción xifoidea, aleteo nasal y quejido).',
    shortDescription: 'Graduación clínica del distrés respiratorio en neonatos y prematuros.',
    category: 'pediatrics',
    specialties: ['pediatrics', 'pulmonology', 'emergency'],
    type: 'score',
    keywords: ['silverman', 'silverman andersen', 'distres neonatal', 'dificultad respiratoria', 'aleteo', 'quejido'],
    route: '/pediatria/silverman-andersen',
    canonicalUrl: 'https://allmedicaltools.com/pediatria/silverman-andersen',
    status: 'published',
    seoTitle: 'Calculadora del Test de Silverman-Andersen — Distrés Respiratorio Neonatal',
    seoDescription: 'Calcula la escala de Silverman-Andersen (0-10 puntos) para valorar la severidad del distrés respiratorio neonatal. Menor puntuación = mejor estado.',
    formula: 'Disociación toracoabdominal (0-2) + Tiraje intercostal (0-2) + Retracción xifoidea (0-2) + Aleteo nasal (0-2) + Quejido espiratorio (0-2)',
    componentId: 'silverman-calculator',
    references: [
      {
        title: 'A clinical evaluation of the respiratory status in the newborn infant',
        authors: 'Silverman WA, Andersen DH',
        journal: 'Pediatrics',
        year: 1956
      }
    ],
    relatedToolSlugs: ['apgar', 'schwartz-pediatrica', 'dosis-pediatrica-peso']
  },
  {
    id: 'tool-pediatric-dosing',
    catalogNumber: 197,
    slug: 'dosis-pediatrica-peso',
    name: 'Calculadora de Dosificación Pediátrica por Peso (mg/kg)',
    shortName: 'Dosis Pediátrica',
    synonyms: ['Dosis por peso niños', 'mg/kg/día', 'Posología pediátrica', 'Tope máximo de dosis'],
    description: 'Calcula con precisión la dosis unitaria, volumen de jarabe/suspensión y dosis diaria total en mg/kg/día para pacientes pediátricos, verificando el techo de dosis máxima de adulto.',
    shortDescription: 'Cálculo de dosis farmacológica en mg/kg y volumen de suspensión con alertas de tope.',
    category: 'pediatrics',
    specialties: ['pediatrics', 'pharmacology', 'general'],
    type: 'calculator',
    keywords: ['dosis pediatrica', 'mg/kg', 'jarabe', 'suspension', 'peso', 'posologia ninos'],
    route: '/farmacologia/dosis-pediatrica',
    canonicalUrl: 'https://allmedicaltools.com/farmacologia/dosis-pediatrica',
    status: 'published',
    seoTitle: 'Calculadora de Dosis Pediátrica por Peso (mg/kg y mL de Suspensión)',
    seoDescription: 'Calcula la dosis pediátrica exacta en mg y mL según el peso del niño y concentración del jarabe, con comprobación de dosis máxima diaria.',
    formula: 'Dosis (mg) = Peso (kg) × Dosis (mg/kg) | Dosis Diaria = Dosis × Número de tomas',
    componentId: 'pediatric-dosing-calculator',
    references: [
      {
        title: 'Pediatric & Neonatal Dosage Handbook',
        authors: 'Taketomo CK, et al.',
        journal: 'Lexicomp / American Pharmacists Association',
        year: 2022
      }
    ],
    relatedToolSlugs: ['superficie-corporal-bsa', 'schwartz-pediatrica', 'dosis-por-peso']
  },

  // ==========================================
  // OBSTETRICS & GYNECOLOGY (209 - 221)
  // ==========================================
  {
    id: 'tool-gestational-age-lmp',
    catalogNumber: 209,
    slug: 'edad-gestacional-fum',
    name: 'Edad Gestacional por FUM y Regla de Naegele',
    shortName: 'Edad Gestacional',
    acronym: 'EG / FPP',
    synonyms: ['Calculadora obstétrica', 'FUM', 'Fecha probable de parto', 'Regla de Naegele', 'Semanas de embarazo'],
    description: 'Calcula con precisión las semanas y días de gestación a partir de la Fecha de Última Menstruación (FUM) y determina la Fecha Probable de Parto (FPP) con la regla de Naegele.',
    shortDescription: 'Cálculo de semanas de gestación y fecha probable de parto por FUM.',
    category: 'obstetrics',
    specialties: ['obstetrics', 'general', 'pediatrics'],
    type: 'calculator',
    keywords: ['edad gestacional', 'fum', 'fpp', 'naegele', 'embarazo', 'semanas de gestacion', 'parto'],
    route: '/obstetricia/edad-gestacional',
    canonicalUrl: 'https://allmedicaltools.com/obstetricia/edad-gestacional',
    status: 'published',
    seoTitle: 'Calculadora de Edad Gestacional por FUM y Fecha Probable de Parto',
    seoDescription: 'Calcula las semanas de embarazo y la Fecha Probable de Parto (FPP) según la Regla de Naegele y FUM. Calendario gestacional obstétrico.',
    formula: 'FPP = FUM + 1 año - 3 meses + 7 días (Regla de Naegele)',
    componentId: 'gestational-age-calculator',
    references: [
      {
        title: 'ACOG Committee Opinion No. 700: Methods for Estimating the Due Date',
        journal: 'Obstet Gynecol',
        year: 2017,
        doi: '10.1097/AOG.0000000000002046'
      }
    ],
    relatedToolSlugs: ['bishop-score', 'apgar', 'presion-arterial-media']
  },
  {
    id: 'tool-bishop-score',
    catalogNumber: 217,
    slug: 'bishop-score',
    name: 'Score de Bishop (Maduración Cervical e Inducción del Parto)',
    shortName: 'Bishop Score',
    acronym: 'Bishop',
    synonyms: ['Índice de Bishop', 'Maduración cervical', 'Inducción de parto', 'Test de Bishop'],
    description: 'Evalúa la favorabilidad del cuello uterino (dilatación, borramiento, estación, consistencia y posición) para predecir el éxito del parto vaginal en la inducción con oxitocina.',
    shortDescription: 'Predicción de éxito en la inducción del trabajo de parto y madurez cervical.',
    category: 'obstetrics',
    specialties: ['obstetrics', 'surgery'],
    type: 'score',
    keywords: ['bishop', 'cuello uterino', 'induccion', 'parto', 'dilatacion', 'oxitocina', 'obstetricia'],
    route: '/obstetricia/bishop-score',
    canonicalUrl: 'https://allmedicaltools.com/obstetricia/bishop-score',
    status: 'published',
    seoTitle: 'Calculadora del Score de Bishop — Inducción del Parto',
    seoDescription: 'Calcula el Score de Bishop (0-13 puntos) para evaluar madurez cervical y predecir el éxito de la inducción del parto vaginal.',
    formula: 'Dilatación (0-3) + Borramiento (0-3) + Estación (0-3) + Consistencia (0-2) + Posición (0-2)',
    componentId: 'bishop-calculator',
    references: [
      {
        title: 'Pelvic scoring for elective induction',
        authors: 'Bishop EH',
        journal: 'Obstet Gynecol',
        year: 1964
      }
    ],
    relatedToolSlugs: ['edad-gestacional-fum', 'apgar']
  },

  // ==========================================
  // PHARMACOLOGY & INFUSIONS (222 - 237)
  // ==========================================
  {
    id: 'tool-dose-by-weight',
    catalogNumber: 222,
    slug: 'dosis-por-peso',
    name: 'Calculadora de Dosis por Peso y Posología',
    shortName: 'Dosis por Peso',
    synonyms: ['Weight-based Dosing', 'Dosis mg/kg', 'Cálculo de posología'],
    description: 'Calcula la dosificación en función del peso corporal o peso ajustado, ajustando por frecuencia de tomas y verificando límites de seguridad.',
    shortDescription: 'Cálculo genérico de prescripción farmacológica en mg/kg.',
    category: 'pharmacology',
    specialties: ['pharmacology', 'general', 'pediatrics', 'emergency'],
    type: 'calculator',
    keywords: ['dosis por peso', 'mg/kg', 'posologia', 'farmacos', 'medicamentos'],
    route: '/farmacologia/dosis-por-peso',
    canonicalUrl: 'https://allmedicaltools.com/farmacologia/dosis-por-peso',
    status: 'published',
    seoTitle: 'Calculadora de Dosis por Peso Corporal (mg/kg)',
    seoDescription: 'Calcula la dosis de medicamentos por kilogramo de peso corporal y determina la distribución por tomas horarias.',
    formula: 'Dosis Total = Peso (kg) × Dosis unitaria (mg/kg)',
    componentId: 'weight-dosing-calculator',
    references: [
      {
        title: 'Goodman & Gilman\'s: The Pharmacological Basis of Therapeutics',
        year: 2022
      }
    ],
    relatedToolSlugs: ['dosis-pediatrica-peso', 'velocidad-infusion-iv', 'peso-ideal']
  },
  {
    id: 'tool-iv-infusion-rate',
    catalogNumber: 224,
    slug: 'velocidad-infusion-iv',
    name: 'Calculadora de Infusión IV y Ritmo de Goteo (Macro/Micro)',
    shortName: 'Infusión IV y Goteo',
    synonyms: ['IV Drip Rate', 'Goteo intravenoso', 'mL/hora', 'Macrogotas', 'Microgotas'],
    description: 'Calcula la velocidad de infusión en bomba volumétrica (mL/h) y el ritmo de goteo por gravedad en macrogotas (10, 15, 20 gtt/mL) y microgotas (60 gtt/mL).',
    shortDescription: 'Conversión de volúmenes y tiempos en mL/h, gotas/minuto y microgotas/minuto.',
    category: 'pharmacology',
    specialties: ['pharmacology', 'emergency', 'pediatrics', 'surgery'],
    type: 'calculator',
    keywords: ['infusion iv', 'goteo', 'macrogoteo', 'microgoteo', 'ml/hora', 'gotas por minuto', 'suero'],
    route: '/farmacologia/infusion-iv',
    canonicalUrl: 'https://allmedicaltools.com/farmacologia/infusion-iv',
    status: 'published',
    seoTitle: 'Calculadora de Infusión IV y Ritmo de Goteo (mL/h y Gotas/min)',
    seoDescription: 'Calcula la velocidad de perfusión intravenosa en mL/hora y el ritmo de goteo en macrogotas y microgotas por minuto.',
    formula: 'Velocidad = Volumen (mL) / Tiempo (h) | Gotas/min = (Volumen × Factor de goteo) / (Horas × 60)',
    componentId: 'iv-infusion-calculator',
    references: [
      {
        title: 'Intravenous fluid therapy in adults in hospital',
        journal: 'NICE Clinical Guideline [CG174]',
        year: 2017
      }
    ],
    relatedToolSlugs: ['dosis-por-peso', 'dosis-pediatrica-peso']
  },
  {
    id: 'tool-steroid-conversion',
    catalogNumber: 236,
    slug: 'conversion-corticosteroides',
    canonicalSlug: 'corticoides-equivalencia',
    name: 'Conversor de Equivalencias de Corticosteroides',
    shortName: 'Equivalencia de Corticoides',
    synonyms: ['Corticosteroid Equivalence', 'Prednisona a Dexametasona', 'Metilprednisolona', 'Hidrocortisona'],
    description: 'Convierte de manera segura dosis antiinflamatorias equivalentes entre Hidrocortisona, Prednisona, Metilprednisolona, Dexametasona, Betametasona y Deflazacort.',
    shortDescription: 'Tabla de conversión de potencia antiinflamatoria de corticoides sistémicos.',
    category: 'pharmacology',
    specialties: ['pharmacology', 'endocrinology', 'pulmonology', 'rheumatology', 'emergency'],
    type: 'converter',
    keywords: ['corticosteroides', 'corticoides', 'prednisona', 'dexametasona', 'hidrocortisona', 'metilprednisolona', 'equivalencia'],
    route: '/farmacologia/conversion-corticosteroides',
    canonicalUrl: 'https://allmedicaltools.com/farmacologia/conversion-corticosteroides',
    status: 'published',
    seoTitle: 'Conversor de Equivalencia de Corticosteroides — Dosis Antiinflamatoria',
    seoDescription: 'Convierte dosis equivalentes entre corticoides: Prednisona, Dexametasona, Metilprednisolona, Hidrocortisona y Deflazacort.',
    formula: 'Equivalencias relativas: Hidrocortisona 20mg = Prednisona 5mg = Metilprednisolona 4mg = Dexametasona 0.75mg = Betametasona 0.6mg',
    componentId: 'steroid-converter',
    references: [
      {
        title: 'Systemic Corticosteroid Therapy: Pharmacology and Principles of Use',
        authors: 'Liu D, et al.',
        journal: 'Neurohospitalist',
        year: 2013
      }
    ],
    relatedToolSlugs: ['dosis-por-peso', 'cockcroft-gault']
  },

  // ==========================================
  // ARTERIAL BLOOD GAS & ACID-BASE (254 - 265)
  // ==========================================
  {
    id: 'tool-gasometry-analyzer',
    catalogNumber: 254,
    slug: 'analizador-gasometria',
    canonicalSlug: 'gasometria-arterial',
    name: 'Analizador Integral de Gasometría Arterial y Trastornos Ácido-Base',
    shortName: 'Analizador de Gasometría',
    acronym: 'ABG / GSA',
    synonyms: ['Arterial Blood Gas Analyzer', 'Analizador acido-base', 'Gases arteriales', 'Interpretador de gasometria'],
    description: 'Analizador de alta precisión que evalúa el estado ácido-base primario, la fórmula de Winter, la compensación respiratoria/metabólica, el Anion Gap, Delta Gap y la oxigenación (PaO₂/FiO₂).',
    shortDescription: 'Análisis diagnóstico completo de gases arteriales, compensaciones esperadas y trastornos mixtos.',
    category: 'gasometry',
    specialties: ['gasometry', 'pulmonology', 'emergency', 'sepsis', 'nephrology'],
    type: 'analyzer',
    keywords: ['gasometria', 'gases arteriales', 'abg', 'ph', 'paco2', 'hco3', 'winter', 'acidosis', 'alcalosis', 'delta ratio'],
    route: '/gasometria/analizador',
    canonicalUrl: 'https://allmedicaltools.com/gasometria/analizador',
    status: 'published',
    seoTitle: 'Analizador de Gasometría Arterial y Trastornos Ácido-Base Online',
    seoDescription: 'Interpreta gases arteriales (pH, PaCO2, HCO3, PaO2). Calcula la fórmula de Winter, Anion Gap, Delta Ratio e identifica trastornos mixtos complejos.',
    formula: 'Winter: PaCO₂ = 1.5×[HCO₃⁻] + 8 ± 2 | Delta Ratio = (AG - 12) / (24 - HCO₃⁻)',
    componentId: 'gasometry-analyzer',
    references: [
      {
        title: 'Acid-base disorders: basic concepts and clinical approaches',
        authors: 'Kraut JA, Madias NE',
        journal: 'Am J Kidney Dis',
        year: 2010
      },
      {
        title: 'Respiratory response to metabolic acidosis (Winter\'s formula)',
        authors: 'Albert MS, Dell RB, Winters RW',
        journal: 'Ann Intern Med',
        year: 1967
      }
    ],
    relatedToolSlugs: ['anion-gap', 'gradiente-a-a', 'indice-rox', 'osmolaridad-serica']
  },

  // ==========================================
  // LABORATORY & UNIT CONVERTERS (310 - 328)
  // ==========================================
  {
    id: 'tool-lab-converters-hub',
    catalogNumber: 310,
    slug: 'conversor-unidades-laboratorio',
    name: 'Conversor Universal de Unidades de Laboratorio Clínico',
    shortName: 'Conversores de Laboratorio',
    synonyms: ['Conversor mg/dL a mmol/L', 'Unidades SI a convencionales', 'Conversor de creatinina', 'Conversor de glucosa'],
    description: 'Conversor estandarizado con pesos moleculares exactos para Creatinina (mg/dL ↔ µmol/L), Glucosa (mg/dL ↔ mmol/L), BUN/Urea, Colesterol, Bilirrubina, Calcio y Electrolitos.',
    shortDescription: 'Conversiones exactas entre unidades convencionales y el Sistema Internacional (SI).',
    category: 'laboratory',
    specialties: ['laboratory', 'general', 'nephrology', 'hematology'],
    type: 'converter',
    keywords: ['conversor unidades', 'mg/dl', 'mmol/l', 'umol/l', 'creatinina', 'glucosa', 'laboratorio clinico'],
    route: '/conversores/laboratorio',
    canonicalUrl: 'https://allmedicaltools.com/conversores/laboratorio',
    status: 'published',
    seoTitle: 'Conversor de Unidades de Laboratorio Clínico (mg/dL ↔ mmol/L ↔ µmol/L)',
    seoDescription: 'Convierte parámetros clínicos entre unidades convencionales y SI: Creatinina, Glucosa, Urea, Colesterol, Bilirrubina, Calcio y Proteínas.',
    formula: 'Factor de conversión exacto basado en peso molecular (g/mol)',
    componentId: 'lab-converters-hub',
    references: [
      {
        title: 'SI Units in Clinical Laboratory Practice',
        journal: 'IFCC & IUPAC Recommendations',
        year: 2018
      }
    ],
    relatedToolSlugs: ['tfg-ckd-epi', 'sodio-corregido-hiperglucemia', 'anion-gap']
  },

  // ==========================================
  // MEDICAL RESEARCH & STATISTICS (329 - 355)
  // ==========================================
  {
    id: 'tool-matrix-2x2-diagnostics',
    catalogNumber: 350,
    slug: 'tabla-2x2-diagnostica',
    canonicalSlug: 'matriz-2x2-diagnostica',
    name: 'Matriz 2x2 para Pruebas Diagnósticas y Epidemiología',
    shortName: 'Tabla 2x2 Diagnóstica',
    acronym: '2x2',
    synonyms: ['Sensibilidad y Especificidad', 'VPP VPN', 'Likelihood Ratio', 'Odds Ratio', 'Riesgo Relativo', 'Curvas ROC'],
    description: 'Calcula exhaustivamente todos los parámetros de validez diagnóstica y asociación epidemiológica: Sensibilidad, Especificidad, VPP, VPN, LR+, LR-, Accuracy, OR y Riesgo Relativo.',
    shortDescription: 'Cálculo de Sensibilidad, Especificidad, VPP, VPN, Likelihood Ratios, OR y Riesgo Relativo.',
    category: 'statistics',
    specialties: ['statistics', 'general'],
    type: 'statistic',
    keywords: ['sensibilidad', 'especificidad', 'vpp', 'vpn', 'likelihood ratio', 'odds ratio', 'riesgo relativo', 'tabla 2x2'],
    route: '/investigacion/tabla-2x2',
    canonicalUrl: 'https://allmedicaltools.com/investigacion/tabla-2x2',
    status: 'published',
    seoTitle: 'Calculadora de Tabla 2x2: Sensibilidad, Especificidad, VPP, VPN y Odds Ratio',
    seoDescription: 'Calcula parámetros de rendimiento diagnóstico y epidemiología: Sensibilidad, Especificidad, Valores Predictivos, Likelihood Ratio, OR y RR.',
    formula: 'Sens = VP/(VP+FN) | Espec = VN/(VN+FP) | VPP = VP/(VP+FP) | VPN = VN/(VN+FN)',
    componentId: 'diagnostic-2x2-calculator',
    references: [
      {
        title: 'Users\' Guides to the Medical Literature: How to use an article about a diagnostic test',
        authors: 'Jaeschke R, Guyatt GH, Sackett DL',
        journal: 'JAMA',
        year: 1994,
        doi: '10.1001/jama.1994.03510290072044'
      }
    ],
    relatedToolSlugs: ['tamano-muestra']
  },
  {
    id: 'tool-sample-size',
    catalogNumber: 339,
    slug: 'tamano-muestra',
    name: 'Calculadora de Tamaño de Muestra en Investigación Médica',
    shortName: 'Tamaño de Muestra',
    synonyms: ['Sample Size Calculator', 'Cálculo muestral', 'Población finita', 'Nivel de confianza'],
    description: 'Determina el número mínimo de pacientes requeridos para estudios observacionales de prevalencia o proporción con ajuste para poblaciones finitas.',
    shortDescription: 'Cálculo del tamaño muestral para estimación de proporciones con corrección finita.',
    category: 'statistics',
    specialties: ['statistics', 'general'],
    type: 'statistic',
    keywords: ['tamano de muestra', 'sample size', 'estadistica medica', 'prevalencia', 'confianza 95%', 'margen de error'],
    route: '/investigacion/tamano-muestra',
    canonicalUrl: 'https://allmedicaltools.com/investigacion/tamano-muestra',
    status: 'published',
    seoTitle: 'Calculadora de Tamaño de Muestra para Investigación y Epidemiología',
    seoDescription: 'Calcula el tamaño de muestra necesario para estimar proporciones con niveles de confianza del 90%, 95% o 99% y ajuste poblacional finito.',
    formula: 'n = [ Z² × p × (1-p) ] / d² | Ajuste finito: n_adj = n / [ 1 + (n-1)/N ]',
    componentId: 'sample-size-calculator',
    references: [
      {
        title: 'Sample size determination in health studies: a practical manual',
        authors: 'Lwanga SK, Lemeshow S',
        journal: 'World Health Organization',
        year: 1991
      }
    ],
    relatedToolSlugs: ['tabla-2x2-diagnostica']
  },

  // ==========================================
  // MEDICAL STUDENT TOOLS (356 - 372)
  // ==========================================
  {
    id: 'tool-student-flashcards',
    catalogNumber: 372,
    slug: 'flashcards-medicas',
    name: 'Flashcards Médicas Interactivas de Alta Rentabilidad',
    shortName: 'Flashcards Médicas',
    synonyms: ['Tarjetas de estudio medicina', 'High yield flashcards', 'Repaso MIR USMLE'],
    description: 'Tarjetas de memoria de alta rentabilidad clínica organizadas por especialidad para repasar fórmulas, tríadas diagnósticas, signos clínicos y scores.',
    shortDescription: 'Tarjetas interactivas de memorización activa de fórmulas, signos y tríadas clínicas.',
    category: 'students',
    specialties: ['students', 'general', 'cardiology', 'nephrology', 'emergency'],
    type: 'educational',
    keywords: ['flashcards', 'estudiantes medicina', 'mir', 'usmle', 'triadas', 'signos medicos'],
    route: '/estudiantes/flashcards',
    canonicalUrl: 'https://allmedicaltools.com/estudiantes/flashcards',
    status: 'published',
    seoTitle: 'Flashcards Médicas Interactivas de Alta Rentabilidad (High-Yield)',
    seoDescription: 'Repasa conceptos médicos de alta rentabilidad para exámenes y rotaciones clínicas con nuestras tarjetas interactivas de estudio.',
    componentId: 'student-flashcards',
    references: [
      {
        title: 'Spaced repetition promotes efficient and effective learning in medical education',
        authors: 'Augustin M',
        journal: 'Med Educ Online',
        year: 2014
      }
    ],
    relatedToolSlugs: ['generador-casos-clinicos', 'generador-preguntas-examen']
  },
  {
    id: 'tool-clinical-cases',
    catalogNumber: 370,
    slug: 'generador-casos-clinicos',
    name: 'Simulador y Generador de Casos Clínicos Interactivos',
    shortName: 'Casos Clínicos',
    synonyms: ['Simulador clinico', 'Casos razonados', 'Aprendizaje basado en problemas'],
    description: 'Casos clínicos estructurados con antecedentes, constantes vitales, analíticas y preguntas de razonamiento diagnóstico paso a paso.',
    shortDescription: 'Casos clínicos interactivos con toma de decisiones diagnósticas y terapéuticas.',
    category: 'students',
    specialties: ['students', 'general', 'emergency', 'pulmonology'],
    type: 'educational',
    keywords: ['casos clinicos', 'simulador', 'razonamiento clinico', 'estudiantes de medicina'],
    route: '/estudiantes/casos-clinicos',
    canonicalUrl: 'https://allmedicaltools.com/estudiantes/casos-clinicos',
    status: 'published',
    seoTitle: 'Simulador de Casos Clínicos Interactivos para Estudiantes de Medicina',
    seoDescription: 'Practica el razonamiento diagnóstico con viñetas clínicas completas, análisis de analíticas y resolución de preguntas comentadas.',
    componentId: 'clinical-cases-simulator',
    references: [
      {
        title: 'Clinical Reasoning: The Core of Medical Practice',
        authors: 'Kassirer JP',
        journal: 'Am J Med Sci',
        year: 2010
      }
    ],
    relatedToolSlugs: ['flashcards-medicas', 'generador-preguntas-examen']
  },
  {
    id: 'tool-exam-questions',
    catalogNumber: 371,
    slug: 'generador-preguntas-examen',
    name: 'Banco de Preguntas Tipo Examen Clínico (MIR / USMLE)',
    shortName: 'Banco de Preguntas',
    synonyms: ['Preguntas tipo test', 'Examen MIR', 'USMLE Step 2 CK questions', 'Casos de opcion multiple'],
    description: 'Preguntas clínicas tipo test de opción múltiple con explicaciones pedagógicas exhaustivas y perlas diagnósticas clave.',
    shortDescription: 'Preguntas tipo test con razonamiento justificado y perlas de aprendizaje.',
    category: 'students',
    specialties: ['students', 'general', 'cardiology', 'nephrology'],
    type: 'educational',
    keywords: ['preguntas examen', 'mir', 'usmle', 'banco de preguntas', 'medicina test'],
    route: '/estudiantes/preguntas-examen',
    canonicalUrl: 'https://allmedicaltools.com/estudiantes/preguntas-examen',
    status: 'published',
    seoTitle: 'Banco de Preguntas Clínicas Tipo Examen con Razonamiento y Explicación',
    seoDescription: 'Pon a prueba tus conocimientos con viñetas clínicas tipo examen y retroalimentación razonada basada en guías clínicas.',
    componentId: 'exam-questions-bank',
    references: [
      {
        title: 'Test-enhanced learning in medical education',
        authors: 'Larsen DP, Butler AC, Roediger HL',
        journal: 'Med Educ',
        year: 2008
      }
    ],
    relatedToolSlugs: ['flashcards-medicas', 'generador-casos-clinicos']
  }
]), ...BATCH1_TOOLS, ...BATCH2_TOOLS, ...BATCH3_TOOLS, ...BATCH4_TOOLS, ...BATCH5_TOOLS, ...BATCH6_TOOLS, ...BATCH7_TOOLS, ...BATCH8_TOOLS, ...BATCH9_TOOLS, ...BATCH10_TOOLS, ...BATCH11_TOOLS, ...BATCH12_TOOLS, ...BATCH13_TOOLS, ...BATCH14_TOOLS, ...BATCH15_TOOLS, ...BATCH16_TOOLS, ...BATCH17_TOOLS, ...BATCH18_TOOLS, ...BATCH19_TOOLS, ...BATCH20_TOOLS, ...BATCH21_TOOLS, ...BATCH22_TOOLS, ...BATCH23_TOOLS, ...BATCH24_TOOLS, ...BATCH25_TOOLS, ...BATCH26_TOOLS, ...BATCH27_TOOLS, ...BATCH28_TOOLS, ...BATCH29_TOOLS, ...BATCH30_TOOLS];

export function getToolBySlug(slug: string): MedicalTool | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim().replace(/^\//, '').replace(/\/$/, '');
  const lastSegment = clean.split('/').pop() || clean;
  return TOOLS_REGISTRY.find(t => 
    t.slug === clean || 
    t.slug === lastSegment ||
    t.canonicalSlug === clean || 
    t.canonicalSlug === lastSegment ||
    t.id === clean ||
    t.id === lastSegment ||
    t.route === `/${clean}` ||
    t.route === clean ||
    t.route.endsWith(`/${lastSegment}`) ||
    t.route.endsWith(`/${clean}`)
  );
}

export function searchTools(query: string): MedicalTool[] {
  const q = query.toLowerCase().trim();
  if (!q) return TOOLS_REGISTRY.slice(0, 12);

  return TOOLS_REGISTRY.filter(t => {
    const matchName = t.name.toLowerCase().includes(q);
    const matchShort = t.shortName.toLowerCase().includes(q);
    const matchAcronym = t.acronym ? t.acronym.toLowerCase().includes(q) : false;
    const matchSynonyms = (t.synonyms || []).some(s => s.toLowerCase().includes(q));
    const matchKeywords = (t.keywords || []).some(k => k.toLowerCase().includes(q));
    const matchDesc = t.description.toLowerCase().includes(q);
    const matchCat = t.category.toLowerCase().includes(q);

    return matchName || matchShort || matchAcronym || matchSynonyms || matchKeywords || matchDesc || matchCat;
  });
}

export function getToolsByCategory(categoryId: string): MedicalTool[] {
  return TOOLS_REGISTRY.filter(t => 
    t.category === categoryId || 
    t.specialties.includes(categoryId as any)
  );
}
