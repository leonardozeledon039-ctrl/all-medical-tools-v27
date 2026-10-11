import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** Explicit measurement transformations; educational only, NOT clinical approval.
 * Never returns therapy doses, prescriptions or diagnostic decisions.
 */
const number=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const binary=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const basicNote='Operación descriptiva sin validación clínica independiente. No sustituye el criterio del profesional ni protocolos locales.';
export const RECOVERED_V27_AP: Record<string,ExpandedSpec> = {
 'lactato-lcr-meningitis-bacteriana': {
  slug:'lactato-lcr-meningitis-bacteriana',
  inputs:[
   number('lactate','Lactato del líquido cefalorraquídeo','mmol/L',0,50),
   binary('priorAntibiotics','¿Se administraron antibióticos antes de obtener el LCR?'),
  ],
  formula:'Conversión de unidades: lactato LCR (mg/dL) = lactato LCR (mmol/L) × 9.008, con masa molecular del lactato ≈ 90.08 g/mol.',
  unit:'mg/dL',
  source:'https://pubmed.ncbi.nlm.nih.gov/21382412/',
  note:`${basicNote} Lactato elevado NO confirma meningitis bacteriana, y un valor bajo NO la descarta. Los umbrales propuestos varían por población y contexto; los antibióticos previos reducen la sensibilidad diagnóstica. No retrasar tratamiento ni punción por esta herramienta.`,
 },
 'marcador-mhladr-inmunoparalisis': {
  slug:'marcador-mhladr-inmunoparalisis',
  inputs:[
   number('initial','Expresión mHLA-DR basal','anticuerpos/célula',1,200000),
   number('followup','Expresión mHLA-DR de control','anticuerpos/célula',0,200000),
   binary('sameMethod','¿Mismo laboratorio, citómetro y método cuantitativo estandarizado en ambas muestras?'),
  ],
  formula:'Variación relativa seriada (%) = 100 × (mHLA-DR control − mHLA-DR basal) / mHLA-DR basal. La comparación exige mediciones con el mismo método.',
  unit:'% de cambio',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9942705/',
  note:`${basicNote} Una variación porcentual NO diagnostica inmunoparálisis, NO define tratamiento y no es una escala pronóstica validada. Los puntos de corte dependen del laboratorio y la metodología de citometría; valorar niveles absolutos y trayectoria con inmunología/UCI.`,
 },
 'tiempo-antibiotico-shock-septico': {
  slug:'tiempo-antibiotico-shock-septico',
  inputs:[
   number('recognition','Minuto de reconocimiento del cuadro desde un origen de registro','min',0,1000000),
   number('administration','Minuto de la primera administración antimicrobiana desde EL MISMO origen','min',0,1000000),
   binary('adult','¿Paciente adulto?'),
  ],
  formula:'Intervalo observado = minuto de primera administración − minuto de reconocimiento (mismo origen temporal y huso).',
  unit:'minutos',
  source:'https://doi.org/10.1097/CCM.0000000000007075',
  note:`${basicNote} Medida retrospectiva para auditoría de tiempos, NO indicación de iniciar, omitir o modificar antibióticos. Las guías de sepsis diferencian choque, sepsis probable y sospecha sin choque; el objetivo depende del contexto y no reemplaza evaluación clínica.`,
 },
 'doppler-arterias-uterinas-primer-trimestre': {
  slug:'doppler-arterias-uterinas-primer-trimestre',
  inputs:[
   number('week','Edad gestacional al examen','semanas',11,14),
   number('left','Índice de pulsatilidad (PI) arteria uterina izquierda','adimensional',0.01,10),
   number('right','Índice de pulsatilidad (PI) arteria uterina derecha','adimensional',0.01,10),
   binary('qualified','¿Mediciones obtenidas por personal capacitado con protocolo Doppler apropiado?'),
  ],
  formula:'PI uterino medio = (PI izquierdo + PI derecho) / 2. Se introducen los dos PI medidos por Doppler, NO velocidades.',
  unit:'PI medio',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6944283/',
  note:`${basicNote} Solo media aritmética del PI; NO estima percentiles, múltiplos de mediana, riesgo de preeclampsia ni necesidad de aspirina. La interpretación depende de semanas, equipo, técnica, población y modelos combinados.`,
 },
 'score-respuesta-volumen-plr': {
  slug:'score-respuesta-volumen-plr',
  inputs:[
   number('baseline','Gasto cardíaco basal inmediatamente antes de elevar las piernas','L/min',0.1,30),
   number('plr','Gasto cardíaco durante elevación pasiva de piernas','L/min',0.1,30),
   binary('directMeasure','¿Ambas cifras son medidas de gasto cardíaco por método continuo o inmediato fiable?'),
  ],
  formula:'ΔGC (%) = 100 × (gasto cardíaco durante PLR − gasto cardíaco basal) / gasto cardíaco basal.',
  unit:'% de variación de gasto cardíaco',
  source:'https://pubmed.ncbi.nlm.nih.gov/26825952/',
  note:`${basicNote} Estudios de adultos hallaron un umbral cercano a +10% (±2%) como predictor estadístico, no universal. No usar presión de pulso como sustituto de gasto cardíaco y NO indicar bolos de fluidos a partir de este resultado.`,
 }
};
export function calculateRecoveredV27AP(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AP[slug];
 if(!cfg)throw new Error('Motor AP desconocido');
 for(const f of cfg.inputs){
  const x=data[f.key];
  if(!Number.isFinite(x) || (f.min!==undefined&&x<f.min) || (f.max!==undefined&&x>f.max) || (f.options&&!f.options.some(o=>o.value===x)))throw new Error('Dato inválido: '+f.label);
 }
 const x=(key:string)=>data[key];let value:number,secondary='';
 switch(slug){
  case 'lactato-lcr-meningitis-bacteriana':
   value=x('lactate')*9.008;
   secondary=`Conversión: ${x('lactate').toFixed(2)} mmol/L; ${x('priorAntibiotics')?'Antibióticos previos: la interpretación diagnóstica se altera.':'Sin antibióticos previos declarados: aun así no es prueba diagnóstica única.'}`;
   break;
  case 'marcador-mhladr-inmunoparalisis':
   if(x('sameMethod')!==1)throw new Error('La comparación requiere mediciones con metodología equivalente');
   value=100*(x('followup')-x('initial'))/x('initial');
   secondary=`Valor basal ${x('initial').toFixed(0)}; control ${x('followup').toFixed(0)} anticuerpos/célula. Cambio descriptivo, no diagnóstico.`;
   break;
  case 'tiempo-antibiotico-shock-septico':
   if(x('adult')!==1)throw new Error('La referencia empleada corresponde a adultos; no aplicar a población pediátrica');
   if(x('administration')<x('recognition'))throw new Error('El registro de administración no puede preceder al reconocimiento con el origen temporal indicado');
   value=x('administration')-x('recognition');
   secondary=`Intervalo observado: ${(value/60).toFixed(2)} horas. No constituye valoración de calidad clínica sin contexto.`;
   break;
  case 'doppler-arterias-uterinas-primer-trimestre':
   if(x('qualified')!==1)throw new Error('Se necesitan mediciones Doppler fiables para el promedio');
   value=(x('left')+x('right'))/2;
   secondary='Promedio bilateral de PI; sin percentil ni riesgo calculado.';
   break;
  case 'score-respuesta-volumen-plr':
   if(x('directMeasure')!==1)throw new Error('PLR requiere un gasto cardíaco medido, no una estimación basada en presión arterial');
   value=100*(x('plr')-x('baseline'))/x('baseline');
   secondary='Cambio relativo observado, sin recomendación de reanimación o administración de líquidos.';
   break;
  default:throw new Error('Motor no reconocido');
 }
 if(!Number.isFinite(value))throw new Error('Resultado numérico inválido');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
