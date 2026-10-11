/** Additional explicit symptom-scale scorers: inputs MUST be qualified clinical ratings.
 * No diagnostic or treatment decisions; review clinical usability and instrument permissions.
 */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const bin=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const ord=(key:string,label:string,max=4):Entry=>({key,label,min:0,max,step:'1'});
const sp=(slug:string,inputs:Entry[],formula:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,source,note,unit:'puntos'});
const ymrs:[string,string,number][]=[
 ['mood','Estado de ánimo elevado',4],['activity','Actividad y energía',4],['sexual','Interés sexual',4],
 ['sleep','Necesidad de sueño',4],['irritability','Irritabilidad',8],['speech','Velocidad/cantidad de habla',8],
 ['thought','Lenguaje y trastorno formal de pensamiento',4],['content','Contenido del pensamiento',8],
 ['disruptive','Conducta disruptiva/agresiva',8],['appearance','Apariencia',4],['insight','Conciencia de enfermedad',4]
];
const hama=[
 'Ánimo ansioso','Tensión','Miedos','Insomnio','Dificultades cognitivas','Ánimo depresivo','Somático muscular',
 'Somático sensorial','Síntomas cardiovasculares','Respiratorios','Gastrointestinales','Genitourinarios','Autonómicos','Conducta observada durante entrevista'
];
const ybocs=['Tiempo empleado en obsesiones','Interferencia por obsesiones','Malestar por obsesiones','Resistencia frente a obsesiones',
 'Control sobre obsesiones','Tiempo empleado en compulsiones','Interferencia por compulsiones','Malestar por compulsiones',
 'Resistencia frente a compulsiones','Control sobre compulsiones'];
const mdq=[
 'Ánimo tan elevado que otras personas lo advirtieron','Irritabilidad inusual o discusiones','Autoconfianza mucho mayor',
 'Dormir mucho menos sin cansancio','Hablar mucho más o más rápido','Pensamientos acelerados',
 'Distracción fácil','Energía extraordinaria','Actividad significativamente aumentada',
 'Mayor sociabilidad/contacto','Interés sexual mucho mayor','Conductas inusuales/excesivas o arriesgadas','Gastos descontrolados/problemáticos'
];
const madrs=[
 'Tristeza observada','Tristeza referida','Tensión interna','Reducción del sueño','Reducción del apetito',
 'Dificultad de concentración','Lassitud','Incapacidad para sentir','Pensamientos pesimistas','Pensamientos suicidas (requiere evaluación urgente si presentes)'
];
export const RECOVERED_V27_K:Record<string,ExpandedSpec>=Object.fromEntries([
 sp('five-factor-score-ffs-vasculitis',[
   bin('age','Edad >65 años'),bin('cardiac','Manifestaciones cardíacas'),bin('gi','Compromiso gastrointestinal'),
   bin('renal','Creatinina estable máxima ≥150 µmol/L'),bin('entAbsent','Ausencia de compromiso ORL (en fenotipos donde aplica)')],
  'FFS revisado 2009/2011: +1 por cada uno de los cinco factores pronósticos.',
  'https://pubmed.ncbi.nlm.nih.gov/21200183/',
  'Modelo de pronóstico poblacional en vasculitis necrosantes específicas; no extrapolar a todas las vasculitis ni interpretar como mortalidad individual.'),
 sp('escala-mania-young-ymrs',ymrs.map(([key,label,max])=>ord(key,label,max)),
  'YMRS: suma de 11 puntuaciones (7 ítems 0–4, 4 ítems 0–8), total 0–60.',
  'https://pubmed.ncbi.nlm.nih.gov/728692/',
  'Evaluación clínica por profesional capacitado en las últimas 48 h. Verificar condiciones de reproducción/licencia del instrumento completo antes de uso público.'),
 sp('escala-ansiedad-hamilton-ham-a',hama.map((label,i)=>ord('q'+(i+1),label)),
  'Hamilton HAM-A: suma de 14 dominios clínicos (0–4 cada uno), rango 0–56.',
  'https://www.intechopen.com/chapters/19365',
  'Escala administrada por clínico; no diagnostica trastornos de ansiedad. Las descripciones breves no sustituyen anclajes completos de puntuación.'),
 sp('escala-y-bocs-toc-obsesiones',ybocs.map((label,i)=>ord('q'+(i+1),label)),
  'Y-BOCS: 5 dominios obsesiones y 5 compulsiones, puntuados 0–4; suma 0–40.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC3590426/',
  'La evaluación completa requiere entrevista estructurada y anclajes estandarizados. El total no diagnostica TOC.'),
 sp('cuestionario-mdq-trastorno-bipolar',[
  ...mdq.map((label,i)=>bin('q'+(i+1),label)),bin('concurrent','¿Ocurrieron varios síntomas en el mismo período?'),
  {key:'impact',label:'Grado de problemas causado por los síntomas',options:[
    {value:0,label:'Ninguno'}, {value:1,label:'Leve'}, {value:2,label:'Moderado'}, {value:3,label:'Grave'}]}],
  'MDQ: cribado positivo (≥7 respuestas afirmativas de 13, síntomas concurrentes y deterioro moderado/grave); resultado presenta número de sí.',
  'https://pubmed.ncbi.nlm.nih.gov/11058490/',
  'Solo CRIBADO. Nunca diagnostica ni descarta bipolaridad; es menos sensible para bipolar II. Confirmar versión, traducción y permisos.'),
 sp('escala-depresion-madrs',madrs.map((label,i)=>ord('q'+(i+1),label,6)),
  'MADRS: 10 dimensiones 0–6 cada una, rango 0–60.',
  'https://pubmed.ncbi.nlm.nih.gov/444788/',
  'Requiere entrevista y anclajes formales; comprobar LICENCIA y derechos antes de publicación comercial. Ítem de suicidio requiere evaluación clínica inmediata, nunca interpretación automática.')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27K(slug:string,data:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_K[slug];if(!cfg)throw new Error('Motor no disponible');
 for(const f of cfg.inputs){const val=data[f.key];if(!Number.isFinite(val)||
  (f.min!==undefined&&val<f.min)||(f.max!==undefined&&val>f.max)||
  (f.options&&!f.options.some(o=>o.value===val))||
  (f.step==='1'&&!Number.isInteger(val)))throw new Error('Calificación inválida: '+f.label);}
 let value=0;let secondary='Puntuación de evaluación clínica; no diagnóstico.';
 if(slug==='five-factor-score-ffs-vasculitis'){
  value=cfg.inputs.reduce((sum,f)=>sum+data[f.key],0);
  secondary=`FFS ${value}; no aplica como porcentaje individual de mortalidad.`;
 }else if(slug==='cuestionario-mdq-trastorno-bipolar'){
  value=mdq.reduce((a,_,i)=>a+data['q'+(i+1)],0);
  const screen=value>=7&&data.concurrent===1&&data.impact>=2;
  secondary=`${screen?'Cribado MDQ positivo':'No se cumple regla de cribado MDQ'}; ${value}/13 síntomas. Se necesita evaluación clínica.`;
 }else{
  value=cfg.inputs.reduce((sum,f)=>sum+data[f.key],0);
  const maxima:{[k:string]:number}={'escala-mania-young-ymrs':60,'escala-ansiedad-hamilton-ham-a':56,
   'escala-y-bocs-toc-obsesiones':40,'escala-depresion-madrs':60};
  secondary=`Puntuación observada ${value}/${maxima[slug]}. No determina diagnóstico ni tratamiento.`;
 }
 return {value,unit:'puntos',secondary,note:cfg.note};
}
