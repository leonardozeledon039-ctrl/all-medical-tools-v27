/** Research-only vasopressor exposure index; not a dosing calculator. */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const x=(key:string,label:string,max:number,unit:string):Entry=>({key,label,min:0,max,unit});
const source='https://pubmed.ncbi.nlm.nih.gov/33220576/';
export const RECOVERED_V27_N:Record<string,ExpandedSpec>={
 'equivalente-noradrenalina-shock': {
  slug:'equivalente-noradrenalina-shock',
  inputs:[
   x('norepi','Noradrenalina',10,'µg/kg/min'),x('epi','Adrenalina',10,'µg/kg/min'),
   x('phenyl','Fenilefrina',100,'µg/kg/min'),x('dopamine','Dopamina',100,'µg/kg/min'),
   x('metaraminol','Metaraminol',100,'µg/kg/min'),
   x('vasopressin','Vasopresina',1,'unidades/min'),
   x('angiotensin','Angiotensina II',1,'µg/kg/min')],
  formula:'Goradia (2021): NE = NE + EPI + fenilefrina/10 + dopamina/100 + metaraminol/8 + vasopresina (U/min)×2.5 + angiotensina II×10.',
  unit:'µg/kg/min (índice)',source,
  note:'Equivalencia APROXIMADA propuesta para INVESTIGACIÓN de exposiciones vasopresoras; los cocientes no son recomendaciones ni equivalencias clínicas garantizadas. Nunca utilizar para convertir o ajustar infusiones de pacientes.'
 }
};
export function calculateRecoveredV27N(slug:string,d:Record<string,number>):ExpandedAnswer{
 const c=RECOVERED_V27_N[slug];if(!c)throw new Error('Motor no disponible');
 for(const f of c.inputs){const val=d[f.key];if(!Number.isFinite(val)||val<(f.min??0)||val>(f.max??Infinity))throw new Error('Valor no válido: '+f.label);}
 const value=d.norepi+d.epi+d.phenyl/10+d.dopamine/100+d.metaraminol/8+d.vasopressin*2.5+d.angiotensin*10;
 return {value,unit:c.unit,secondary:'Índice de exposición de vasopresores para INVESTIGACIÓN, sin recomendaciones de titulación.',note:c.note};
}
