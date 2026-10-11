import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AL: original stroke-research scores; never treatment eligibility decisions. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const common='Instrumento de investigación histórica y clasificación descriptiva sin validación clínica independiente de esta implementación. NO retrasa ni determina evaluación urgente, tratamiento, trombólisis, altas o ingresos.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:common+' '+note});
export const RECOVERED_V27_AL:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('score-sedan-hemorragia-trombolisis',[
  yn('stroke','Ictus isquémico valorado por equipo de ictus y TAC inicial interpretada'),
  n('glucose','Glucemia de admisión','mg/dL',20,1000),yn('early','Signos precoces de infarto en TAC inicial'),
  yn('dense','Signo de arteria hiperdensa en TAC inicial'),n('age','Edad','años',18,120),n('nihss','NIHSS inicial','0–42',0,42)],
  'SEDAN = glucosa 145–216 mg/dL (1) o >216 (2) + signos isquémicos precoces TAC (1) + arteria hiperdensa (1) + edad >75 (1) + NIHSS ≥10 (1)','puntos (0–6)',
  'https://pubmed.ncbi.nlm.nih.gov/22522478/',
  'Desarrollado en cohortes históricas con trombólisis IV; NO es un criterio de inclusión/exclusión ni reemplaza protocolos de ictus vigentes. No informar porcentaje individual de hemorragia.'),
 mk('score-abcd3-i-ait',[
  yn('tia','Diagnóstico clínico de AIT evaluado por profesional'),n('age','Edad','años',18,120),
  n('sbp','Primera presión sistólica registrada','mmHg',50,260),n('dbp','Primera presión diastólica registrada','mmHg',20,160),
  c('feature','Clínica del AIT',[{value:0,label:'Otro'},{value:1,label:'Alteración del habla sin debilidad'},{value:2,label:'Debilidad unilateral (con/sin alteración del habla)'}]),
  n('duration','Duración de síntomas del evento índice','minutos',0,1440),yn('diabetes','Diabetes mellitus conocida'),
  yn('dual','Otro AIT dentro de los 7 días previos'),yn('carotid','Estenosis ipsilateral de carótida interna ≥50 % documentada'),
  yn('dwi','Lesión aguda hiperintensa en difusión (RM DWI)')],
  'ABCD³-I = edad ≥60 (1) + PAS ≥140 o PAD ≥90 (1) + clínica 0/1/2 + duración 10–59 (1) o ≥60 (2) + diabetes (1) + AIT dual (2) + carótida ipsilateral ≥50% (2) + DWI positiva (2)','puntos (0–13)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC5834555/',
  'Requiere valoración e imagen vascular/cerebral con interpretación especializada; el score no descarta causas de ictus y no puede usarse para retrasar urgencias. La puntuación no equivale a probabilidad individual.')
].map(e=>[e.slug,e]));
export function calculateRecoveredV27AL(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AL[slug];if(!cfg)throw new Error('Motor AL desconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada inválida: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
 case 'score-sedan-hemorragia-trombolisis':{
  if(x('stroke')!==1)throw new Error('Requiere ictus isquémico y evaluación inicial por equipo especializado');
  const glucose=x('glucose')<145?0:x('glucose')<=216?1:2;
  value=glucose+x('early')+x('dense')+Number(x('age')>75)+Number(x('nihss')>=10);
  secondary=`SEDAN ${value}/6; glucosa ${glucose}, TAC precoz ${x('early')}, arteria densa ${x('dense')}, edad ${Number(x('age')>75)}, NIHSS ${Number(x('nihss')>=10)}. No decide trombólisis.`;break;
 }
 case 'score-abcd3-i-ait':{
  if(x('tia')!==1)throw new Error('Este índice solo se calcula en AIT diagnosticado clínicamente');
  const age=Number(x('age')>=60), bp=Number(x('sbp')>=140||x('dbp')>=90),duration=x('duration')<10?0:x('duration')<60?1:2;
  value=age+bp+x('feature')+duration+x('diabetes')+2*(x('dual')+x('carotid')+x('dwi'));
  secondary=`ABCD³-I ${value}/13; edad ${age}, PA ${bp}, clínica ${x('feature')}, duración ${duration}, DM ${x('diabetes')}, AIT dual ${2*x('dual')}, carótida ${2*x('carotid')}, DWI ${2*x('dwi')}. No descarta riesgo neurológico.`;break;
 }
 default:throw new Error('Motor AL no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
