/**
 * All Medical Tools - Core TypeScript Types & Interfaces
 * Production Standard v1.0
 */

export type ToolStatus = 'published' | 'needs-review' | 'draft' | 'deprecated';

export type ToolType = 
  | 'calculator' 
  | 'score' 
  | 'converter' 
  | 'analyzer' 
  | 'assessment' 
  | 'educational' 
  | 'reference' 
  | 'statistic';

export type SpecialtyId =
  | 'anthropometry'
  | 'hematology'
  | 'nephrology'
  | 'cardiology'
  | 'pulmonology'
  | 'neurology'
  | 'sepsis'
  | 'gastroenterology'
  | 'hepatology'
  | 'coagulation'
  | 'surgery'
  | 'psychiatry'
  | 'pediatrics'
  | 'obstetrics'
  | 'pharmacology'
  | 'electrolytes'
  | 'gasometry'
  | 'emergency'
  | 'traumatology'
  | 'oncology'
  | 'laboratory'
  | 'statistics'
  | 'students'
  | 'general'
  | 'infectious-diseases'
  | 'geriatrics'
  | 'endocrinology'
  | 'rheumatology';


export interface MedicalReference {
  title: string;
  authors?: string;
  journal?: string;
  year?: number | string;
  doi?: string;
  pmid?: string;
  url?: string;
  society?: string;
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ClinicalExample {
  title: string;
  patientContext: string;
  inputDescription: string;
  resultInterpretation: string;
}

export interface ClinicalVariable {
  name: string;
  symbol?: string;
  unit?: string;
  normalRange?: string;
  description: string;
}

export interface MedicalTool {
  id: string;
  catalogNumber: number;
  slug: string;
  canonicalSlug?: string; // If this tool maps to a canonical implementation
  name: string;
  shortName: string;
  acronym?: string;
  synonyms: string[];
  description: string;
  shortDescription: string;
  category: SpecialtyId;
  subcategory?: string;
  specialties: SpecialtyId[];
  type: ToolType;
  keywords: string[];
  route: string;
  canonicalUrl: string;
  status: ToolStatus;
  seoTitle: string;
  seoDescription: string;
  formula?: string;
  variables?: ClinicalVariable[];
  limitations?: string[];
  references: MedicalReference[];
  faqs?: ToolFAQ[];
  examples?: ClinicalExample[];
  relatedToolSlugs: string[];
  componentId?: string; // ID of the specific interactive calculator engine component
}

export interface SpecialtyCategory {
  id: SpecialtyId;
  name: string;
  spanishName: string;
  slug: string;
  description: string;
  iconName: string;
  badgeColor: string;
  featuredTools: string[];
}

export interface CalculationResult {
  value: number | string;
  formattedValue: string;
  unit?: string;
  interpretation?: string;
  riskLevel?: 'normal' | 'low' | 'moderate' | 'high' | 'critical' | 'info';
  secondaryValues?: { label: string; value: string | number; unit?: string }[];
  clinicalNotes?: string[];
  warnings?: string[];
  recommendations?: string[];
}
