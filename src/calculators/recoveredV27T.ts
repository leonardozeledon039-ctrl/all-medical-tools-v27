import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** Equations use *paired* specimens and the same units for serum/urine analytes.
 * These are physiologic indices only, not treatment orders or standalone diagnoses.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const options=(key:string,label:string,v:{value:number,label:string}[]):Entry=>({key,label,options:v});
const si=(key:string,label:string)=>options(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const cre=n('ucr','Creatinina urinaria','mg/dL',.01,2000);
const scr=n('scr','Creatinina plasmática','mg/dL',.01,40);
const renalNote='Se necesitan muestras sérica y urinaria próximas en el tiempo; interpretar según función renal, diuréticos, excreción variable y condiciones clínicas. No indica por sí solo causa ni tratamiento.';
export const RECOVERED_V27_T:Record<string,ExpandedSpec>={
 'feua-fraccion-excretada-acido-urico':{
  slug:'feua-fraccion-excretada-acido-urico',inputs:[n('u','Ácido úrico urinario','mg/dL',0,500),n('s','Ácido úrico plasmático','mg/dL',.01,50),cre,scr],
  formula:'FEUA (%) = (urato urinario × creatinina plasmática) / (urato plasmático × creatinina urinaria) × 100.',unit:'%',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6852918/',note:renalNote
 },
 'femg-fraccion-excretada-magnesio':{
  slug:'femg-fraccion-excretada-magnesio',inputs:[n('u','Magnesio urinario','mg/dL',0,500),n('s','Magnesio plasmático total','mg/dL',.01,20),cre,scr],
  formula:'FEMg (%) = (Mg urinario × creatinina plasmática) / (0.7 × Mg plasmático TOTAL × creatinina urinaria) × 100.',unit:'%',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5440500/',note:'Se aproxima una fracción plasmática ultrafiltrable del 70%. '+renalNote
 },
 'fepo4-reabsorcion-tubular-fosfato':{
  slug:'fepo4-reabsorcion-tubular-fosfato',inputs:[n('u','Fosfato urinario','mg/dL',0,500),n('s','Fosfato plasmático','mg/dL',.01,25),cre,scr],
  formula:'TRP (%) = [1 − (fosfato urinario × creatinina plasmática) / (fosfato plasmático × creatinina urinaria)] × 100.',unit:'% de reabsorción tubular (TRP)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12746488/',note:'TRP es reabsorción tubular; NO confundir con FEPO4, que es 100 − TRP. Datos pareados preferentemente en ayunas. '+renalNote
 },
 'fek-fraccion-excretada-potasio':{
  slug:'fek-fraccion-excretada-potasio',inputs:[n('u','Potasio urinario','mmol/L',0,300),n('s','Potasio plasmático','mmol/L',1,12),cre,scr],
  formula:'FEK (%) = (K urinario × creatinina plasmática) / (K plasmático × creatinina urinaria) × 100.',unit:'%',source:'https://www.aafp.org/afp/2006/0115/p283',note:renalNote
 },
 'score-baux-revisado-quemaduras':{
  slug:'score-baux-revisado-quemaduras',inputs:[n('age','Edad de persona adulta','años',18,120),n('tbsa','Superficie corporal quemada','%',0.01,100),si('inhale','Lesión inhalatoria clínicamente confirmada')],
  formula:'Revised Baux = edad (años) + porcentaje SCQ + 17 si lesión por inhalación.',unit:'puntos Baux',source:'https://pubmed.ncbi.nlm.nih.gov/20038856/',
  note:'Índice pronóstico histórico en adultos quemados, NO una probabilidad individual de mortalidad. Calibración variable entre centros; no determina atención ni pronóstico de un paciente individual.'
 },
 'volumen-hematoma-cerebral-abc2':{
  slug:'volumen-hematoma-cerebral-abc2',inputs:[n('a','Mayor diámetro de hematoma (A)','cm',.01,40),n('b','Diámetro perpendicular en la misma imagen (B)','cm',.01,40),n('c','Extensión cráneo-caudal (número de cortes × espesor de corte) (C)','cm',.01,40)],
  formula:'Volumen aproximado ABC/2 = A × B × C / 2.',unit:'cm³ ≈ mL',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3026070/',
  note:'Aproximación geométrica para hematomas intraparenquimatosos, menos exacta en formas irregulares y distribución multilobulada. No reemplaza volumetría de imagen ni decisiones neuroquirúrgicas.'
 }
};
export function calculateRecoveredV27T(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_T[slug];if(!cfg)throw new Error('Motor no encontrado');
 for(const f of cfg.inputs){const x=d[f.key];if(!Number.isFinite(x)||f.options&&!f.options.some(o=>o.value===x)||f.min!==undefined&&x<f.min||f.max!==undefined&&x>f.max)throw new Error('Valor inválido: '+f.label);}
 let value:number;
 if(slug==='score-baux-revisado-quemaduras') value=d.age+d.tbsa+17*d.inhale;
 else if(slug==='volumen-hematoma-cerebral-abc2') value=d.a*d.b*d.c/2;
 else if(slug==='fepo4-reabsorcion-tubular-fosfato')value=(1-d.u*d.scr/(d.s*d.ucr))*100;
 else if(slug==='femg-fraccion-excretada-magnesio')value=d.u*d.scr/(.7*d.s*d.ucr)*100;
 else value=d.u*d.scr/(d.s*d.ucr)*100;
 if(!Number.isFinite(value))throw new Error('Resultado matemático indefinido');
 let secondary='Cálculo descriptivo; no establece diagnóstico ni modifica tratamientos.';
 if(slug==='fepo4-reabsorcion-tubular-fosfato')secondary=`Reabsorción tubular de fosfato: ${value.toFixed(2)}%. Excreción fraccional de fosfato (FEPO4): ${(100-value).toFixed(2)}%.`;
 if(slug==='score-baux-revisado-quemaduras')secondary='Puntos Revised Baux, sin conversión automática a mortalidad individual.';
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
