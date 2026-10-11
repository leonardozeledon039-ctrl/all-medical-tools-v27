import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AF: published screening and severity criteria encoded with explicit prerequisites. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const choose=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>choose(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const common='Implementación educativa de criterios publicados, sin auditoría clínica independiente; no establece tratamientos ni sustituye una evaluación médica.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:common+' '+note});
export const RECOVERED_V27_AF:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('gravedad-pneumocystis-jirovecii',[
  n('pa','PaO₂ arterial medida EN AIRE AMBIENTE','mmHg',20,150),n('gradient','Gradiente alveoloarterial A−a medido EN AIRE AMBIENTE','mmHg',0,200)],
  'Clasificación descriptiva NIH: A−a <35 y PaO₂ ≥70: leve; A−a 35–<45 o PaO₂ <70: al menos moderada; A−a ≥45: grave','nivel (0 leve, 1 moderada, 2 grave)',
  'https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/pneumocystis',
  'Solo contexto de neumonía por Pneumocystis. La gasometría DEBE ser tomada en aire ambiente. El criterio de PaO₂ <70 indica al menos moderada; la categoría grave requiere gradiente ≥45. No indica corticoides ni dosis.'),
 mk('criterios-gravedad-cetoacidosis-diabetica',[
  choose('diabetes','Diabetes conocida O hiperglucemia ≥200 mg/dL documentada',[{value:0,label:'No'},{value:1,label:'Sí'}]),
  n('ketones','β-hidroxibutirato cuantitativo','mmol/L',0,20),n('ph','pH venoso','',6.6,7.7),n('hco3','Bicarbonato','mmol/L',0,40),
  choose('mental','Estado neurológico',[{value:0,label:'Alerta'},{value:1,label:'Somnoliento'},{value:2,label:'Estupor o coma'}])],
  'Consenso ADA/EASD 2024: cetonemia ≥3 + acidosis (pH <7.3 o HCO₃ <18); gravedad según pH, HCO₃, β-hidroxibutirato y estado mental','nivel orientativo (1 leve, 2 moderada, 3 grave)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/',
  'Solo adultos con criterios clínicos de cetoacidosis. No todas las variables tienen que concordar para asignar gravedad; discrepancias requieren evaluación urgente. No proporciona pautas de insulina ni reanimación.'),
 mk('sospecha-tuberculosis-pulmonar',[
  yn('hiv','Se aplica a adulto o adolescente con VIH: población definida por OMS'),
  yn('cough','Tos actual'),yn('fever','Fiebre'),yn('weight','Pérdida de peso'),yn('sweats','Sudoración nocturna')],
  'Tamizaje OMS de 4 síntomas en adultos/adolescentes con VIH: positivo si al menos uno es presente','número de síntomas positivos (0–4)',
  'https://www.ncbi.nlm.nih.gov/books/NBK569343/',
  'Cribado exclusivamente para personas adultas o adolescentes con VIH. Positivo NO confirma TB. Negativo NO descarta TB; seguir programa local de diagnóstico y descarte de infección.'),
 mk('test-supresion-dexametasona-1mg',[
  yn('done','Se ha realizado correctamente el test nocturno de supresión con dexametasona 1 mg'),
  n('cortisol','Cortisol sérico matutino posterior al test','µg/dL',0,100)],
  'Comparación de cortisol matutino post-DST con umbral 1.8 µg/dL (50 nmol/L)','µg/dL',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC2386281/',
  'Esta herramienta SOLO interpreta un resultado obtenido de una prueba realizada y supervisada por profesional; no prescribe dosis. Interacciones farmacológicas, estrógenos, adherencia y método analítico pueden modificar la interpretación.')
].map(e=>[e.slug,e]));
export function calculateRecoveredV27AF(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AF[slug];if(!cfg)throw new Error('Motor AF no reconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Valor inválido: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string|undefined;
 switch(slug){
  case 'gravedad-pneumocystis-jirovecii':{
   value=x('gradient')>=45?2:x('gradient')>=35||x('pa')<70?1:0;
   secondary=['Patrón leve según criterios gasométricos','Patrón al menos moderado según criterios gasométricos','Patrón grave por gradiente A−a ≥45'][value];break;
  }
  case 'criterios-gravedad-cetoacidosis-diabetica':{
   if(x('diabetes')!==1||x('ketones')<3||!(x('ph')<7.3||x('hco3')<18))throw new Error('No reúne los prerrequisitos bioquímicos usados por este clasificador de CAD');
   value=x('ph')<7||x('hco3')<10||x('ketones')>6||x('mental')===2?3:
    x('ph')<=7.25||x('hco3')<15||x('mental')===1?2:1;
   secondary=`Categorización orientativa: ${['','leve','moderada','grave'][value]}; confirmar cuando los parámetros discordantes`;break;
  }
  case 'sospecha-tuberculosis-pulmonar':{
   if(x('hiv')!==1)throw new Error('El algoritmo OMS de cuatro síntomas mostrado se limita a adultos/adolescentes con VIH');
   value=x('cough')+x('fever')+x('weight')+x('sweats');
   secondary=value>0?'Tamizaje positivo: necesita evaluación de TB y otras causas':'Sin los cuatro síntomas: cribado negativo, no descarta TB';break;
  }
  case 'test-supresion-dexametasona-1mg':{
   if(x('done')!==1)throw new Error('Solo interpretar una prueba nocturna ya realizada bajo supervisión');
   value=x('cortisol');secondary=value<1.8?'Cortisol por debajo del umbral de 1.8 µg/dL':'Cortisol igual o superior a 1.8 µg/dL: revisar protocolo, interferencias y contexto clínico';break;
  }
  default:throw new Error('Motor AF no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
