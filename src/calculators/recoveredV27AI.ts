import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AI: symptom scores and a non-diagnostic set of pediatric hip predictors. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const points=(key:string,label:string,descriptions:string[])=>c(key,label,descriptions.map((label,value)=>({value,label:`${value} — ${label}`})));
const common='Instrumento clínico descriptivo sin validación clínica independiente de esta implementación. NO establece diagnóstico, urgencia, pronóstico exacto ni tratamientos; se requiere evaluación profesional.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:common+' '+note});
export const RECOVERED_V27_AI:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('score-wood-downes-ferres-bronquiolitis',[
  n('rr','Frecuencia respiratoria','resp/min',0,150),n('hr','Frecuencia cardíaca','lat/min',0,250),
  points('wheeze','Sibilancias',['Ausentes','Solo al final de la espiración','Durante toda la espiración','Inspiratorias y espiratorias']),
  points('retractions','Tirajes',['Ausentes','Subcostal o intercostal inferior','Anterior + supraclavicular + aleteo nasal','Anterior + supraesternal + intercostal inferior']),
  points('sounds','Entrada de aire inspiratoria',['Normal','Audible y simétrica','Muy disminuida, simétrica','Tórax silencioso sin sibilancias']),
  yn('cyanosis','Cianosis presente')],
  'Wood–Downes modificado por Ferrés: sibilancias 0–3 + tiraje 0–3 + FR 0–3 + FC 0–1 + murmullo inspiratorio 0–3 + cianosis 0–1','puntos (0–14)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC10745017/',
  'Solo valoración clínica pediátrica en bronquiolitis. El puntaje no incluye SpO₂ y no sustituye valoración respiratoria completa. Los valores FR=30 y FC=120 se asignan a la primera categoría elevada para cerrar intervalos no definidos de forma explícita en la tabla publicada.'),
 mk('score-wang-bronquiolitis',[
  n('rr','Frecuencia respiratoria','resp/min',0,150),
  points('wheeze','Sibilancias',['Ninguna','Al final de la espiración o solo con estetoscopio','Toda la espiración o audible al espirar','Inspiratorias y espiratorias audibles sin estetoscopio']),
  points('retractions','Retracciones',['Ninguna','Intercostal','Traqueoesternal','Grave, con aleteo nasal']),
  c('condition','Condición general',[{value:0,label:'Normal'},{value:3,label:'Irritable, letárgico o mala alimentación'}])],
  'Wang = FR 0–3 + sibilancias 0–3 + retracciones 0–3 + estado general 0 o 3','puntos (0–12)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC3433974/',
  'Población pediátrica con bronquiolitis. No usar para decidir altas u oxigenoterapia; un resultado bajo no excluye deterioro clínico.'),
 mk('criterios-caird-artritis-septica',[
  n('temp','Temperatura máxima documentada','°C',33,43),yn('nonweight','Incapacidad de soportar peso en la extremidad'),
  n('wbc','Leucocitos periféricos','células/µL',0,100000),n('esr','Velocidad de sedimentación globular','mm/h',0,200),n('crp','Proteína C reactiva','mg/L',0,500)],
  'Caird (Kocher modificado): un punto por fiebre >38.5 °C, incapacidad de carga, WBC >12 000/µL, VSG ≥40 mm/h, PCR >20 mg/L','criterios cumplidos (0–5)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9254023/',
  'Solo regla auxiliar histórica de artritis séptica de CADERA infantil frente a sinovitis transitoria. No es válida para descartar infección por Kingella kingae y no debe extrapolarse a rodilla, adultos u otras poblaciones. La cantidad de criterios NO es una probabilidad individual de infección.')
 ].map(s=>[s.slug,s]));
export function calculateRecoveredV27AI(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AI[slug];if(!cfg)throw new Error('Motor AI no implementado');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada clínica fuera de rango: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
 case 'score-wood-downes-ferres-bronquiolitis':{
  const rr=x('rr')<30?0:x('rr')<=45?1:x('rr')<=60?2:3;
  const hr=x('hr')<120?0:1;
  value=rr+hr+x('wheeze')+x('retractions')+x('sounds')+x('cyanosis');
  const group=value===0?'sin puntuación de signos':value<=3?'leve':value<=7?'moderada':'grave';
  secondary=`Wood–Downes/Ferrés: ${group}. FR ${rr}, FC ${hr}, sibilancias ${x('wheeze')}, tiraje ${x('retractions')}, entrada aérea ${x('sounds')}, cianosis ${x('cyanosis')}`;break;
 }
 case 'score-wang-bronquiolitis':{
  const rr=x('rr')<30?0:x('rr')<=45?1:x('rr')<=60?2:3;
  value=rr+x('wheeze')+x('retractions')+x('condition');
  secondary=`Wang: FR ${rr}, sibilancias ${x('wheeze')}, retracciones ${x('retractions')}, condición general ${x('condition')}`;break;
 }
 case 'criterios-caird-artritis-septica':{
  const items=[Number(x('temp')>38.5),x('nonweight'),Number(x('wbc')>12000),Number(x('esr')>=40),Number(x('crp')>20)];
  value=items.reduce((a,b)=>a+b,0);
  secondary=`Caird ${value}/5 criterios (fiebre ${items[0]}, no soporta peso ${items[1]}, leucocitos ${items[2]}, VSG ${items[3]}, PCR ${items[4]}). No equivale a probabilidad de infección.`;break;
 }
 default:throw new Error('Motor AI desconocido');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
