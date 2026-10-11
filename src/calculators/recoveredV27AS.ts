import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** Version-labelled published scoring systems; code-based regression != clinical approval. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const pick=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string):Entry=>pick(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
export const RECOVERED_V27_AS:Record<string,ExpandedSpec>={
 'criterios-acr-eular-gota-2015':{
  slug:'criterios-acr-eular-gota-2015',inputs:[
   yn('entry','¿Ocurrió alguna vez dolor, hinchazón o sensibilidad de articulación periférica o bursa? (criterio de entrada)'),
   yn('msuCrystals','¿Cristales de urato monosódico comprobados en articulación/bursa sintomática o tofo?'),
   pick('jointPattern','Patrón articular observado alguna vez',[{value:0,label:'Otras articulaciones / distribución poliarticular sin patrón específico'},{value:1,label:'Tobillo o mediopié en mono/oligoartritis sin 1.ª metatarsofalángica'},{value:2,label:'1.ª metatarsofalángica en mono/oligoartritis'}]),
   yn('redness','Eritema sobre articulación sintomática alguna vez'),
   yn('touch','Incapacidad de tolerar tacto/presión sobre articulación sintomática'),
   yn('walking','Dificultad intensa para caminar/usar articulación sintomática'),
   pick('course','Curso de episodio típico: ≥2 características (máximo dolor <24 h, resolución ≤14 días, resolución completa entre episodios)',[{value:0,label:'Ningún episodio típico'},{value:1,label:'Un episodio típico'},{value:2,label:'Episodios típicos recurrentes'}]),
   yn('tophus','Tofo clínicamente reconocido en localización típica'),
   pick('urate','Uricemia máxima documentada preferiblemente fuera de tratamiento hipouricemiante',[{value:0,label:'No medida / información insuficiente (0 puntos)'},{value:1,label:'<4 mg/dL (−4)'},{value:2,label:'4–<6 mg/dL (0)'},{value:3,label:'6–<8 mg/dL (+2)'},{value:4,label:'8–<10 mg/dL (+3)'},{value:5,label:'≥10 mg/dL (+4)'}]),
   pick('synovial','Búsqueda de cristales MSU en líquido sinovial sintomático por examinador competente',[{value:0,label:'No realizada'},{value:1,label:'Negativa (−2)'},{value:2,label:'Positiva (criterio suficiente)'}]),
   yn('urateImaging','Depósitos de urato confirmados por ecografía (doble contorno) o DECT'),
   yn('erosion','Erosión característica de gota en radiografía de manos/pies'),
  ],
  formula:'ACR/EULAR 2015: articulación (0/1/2) + características (0–3) + episodios típicos (0/1/2) + tofo (0/4) + urato (−4/0/2/3/4) + líquido MSU negativo (−2) + imagen de urato (0/4) + erosión (0/4); umbral de clasificación ≥8/23; cristales MSU positivos bastan sin calcular puntaje.',
  unit:'puntos ACR/EULAR 2015 (máximo 23)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4566153/',
  note:'Criterios de CLASIFICACIÓN para investigación, no diagnóstico aislado de gota. Si se confirman cristales MSU, la clasificación es suficiente sin puntuación. Datos no medidos se puntúan 0 en los dominios previstos pero deben interpretarse como ausencias de evidencia, NO como negativos. Valorar artritis séptica. Pendiente de auditoría clínica independiente.'
 },
 'criterios-akamizu-tormenta-tiroidea':{
  slug:'criterios-akamizu-tormenta-tiroidea',inputs:[
   pick('thyrotoxicosis','Situación de tirotoxicosis',[{value:0,label:'No documentada ni presumida'},{value:1,label:'FT3 o FT4 elevada documentada'},{value:2,label:'Valores actuales faltantes; tirotoxicosis apoyada por datos antes/después del episodio'}]),
   yn('cns','Manifestación del SNC relevante (delirio, psicosis, somnolencia, convulsión, coma, etc.)'),
   num('temperature','Temperatura corporal','°C',30,43),
   num('heartRate','Frecuencia cardíaca (incluye fibrilación auricular)','lat/min',0,280),
   yn('severeChf','Insuficiencia cardiaca grave: edema pulmonar, Killip ≥III o NYHA IV'),
   yn('giHepatic','Náuseas, vómitos, diarrea o bilirrubina total >3 mg/dL'),
   yn('symptomsAttributed','¿Se valoraron causas alternativas/precipitantes de cada manifestación?'),
  ],
  formula:'Akamizu / Japan Thyroid Association 2012, Tabla 9. TS1: tirotoxicosis confirmada + SNC y ≥1 de fiebre ≥38, FC ≥130, IC grave, GI/hepática; O ≥3 de esos cuatro. TS2: tirotoxicosis confirmada + ≥2 de los cuatro; O cuadro TS1 con valores de FT3/FT4 no disponibles pero tirotoxicosis probable retrospectivamente.',
  unit:'categoría Akamizu (2=TS1, 1=TS2, 0=criterios insuficientes)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3387770/',
  note:'Tormenta tiroidea es una emergencia médica. Esta regla histórica de 2012 sirve solo como apoyo al reconocimiento; una categoría 0 NO excluye descompensación. Requiere FT3/FT4 cuando estén disponibles y evaluación clínica de infecciones/causas alternativas. NO prescribe tratamiento. Pendiente de revisión por endocrinología.'
 },
 'score-gpa-metastasis-cerebrales':{
  slug:'score-gpa-metastasis-cerebrales',inputs:[
   num('age','Edad','años',18,120),
   pick('kps','Estado funcional Karnofsky (KPS)',[{value:0,label:'<70'},{value:1,label:'70–80'},{value:2,label:'90–100'}]),
   num('brainMets','Número de metástasis cerebrales','lesiones, entero',1,999),
   yn('extracranial','¿Metástasis extracraneales?'),
  ],
  formula:'GPA clásico Sperduto 2008: edad (<50:1; 50–59:0,5; ≥60:0); KPS (90–100:1; 70–80:0,5; <70:0); número de metástasis cerebrales (1:1; 2–3:0,5; ≥4:0); metástasis extracraneales (ausentes:1; presentes:0). Total 0–4.',
  unit:'GPA clásico 2008 (0–4)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3058011/',
  note:'MODELO HISTÓRICO. Actualmente existen GPA específicos por diagnóstico, marcadores moleculares y modelos actualizados; este GPA clásico NO debe utilizarse para estimar supervivencia individual ni indicar/rechazar terapias. Sin uso clínico aprobado; validación oncológica independiente pendiente.'
 }
};
export function calculateRecoveredV27AS(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AS[slug];if(!cfg)throw new Error('Motor AS no registrado');
 for(const f of cfg.inputs){const n=data[f.key];if(!Number.isFinite(n)||f.min!==undefined&&n<f.min||f.max!==undefined&&n>f.max||f.options&&!f.options.some(o=>o.value===n))throw new Error('Valor inválido: '+f.label);}
 const d=(k:string)=>data[k];let value:number,secondary:string;
 if(slug==='criterios-acr-eular-gota-2015'){
  if(!d('entry'))throw new Error('El criterio de entrada es obligatorio; no se puede clasificar una articulación nunca sintomática.');
  if(d('msuCrystals')&&d('synovial')===1)throw new Error('Resultado cristal MSU contradictorio entre campos.');
  if(d('msuCrystals')||d('synovial')===2){
   return {value:1,unit:'criterio suficiente MSU (sin puntaje)',secondary:'Cristales de urato monosódico confirmados: criterio suficiente de CLASIFICACIÓN ACR/EULAR, sin calcular puntaje numérico.',note:cfg.note};
  }
  const char=d('redness')+d('touch')+d('walking');
  const urate=[0,-4,0,2,3,4][d('urate')];
  value=d('jointPattern')+char+d('course')+4*d('tophus')+urate-2*Number(d('synovial')===1)+4*d('urateImaging')+4*d('erosion');
  if(value>23||value< -6)throw new Error('Puntaje ACR/EULAR fuera de límites definidos');
  secondary=`Puntos ACR/EULAR: ${value}. ${value>=8?'Alcanza umbral de clasificación de gota (≥8), sin diagnóstico automático.':'No alcanza el umbral de clasificación (≥8); no excluye gota ni artritis séptica.'}`;
 } else if(slug==='criterios-akamizu-tormenta-tiroidea'){
  if(!d('symptomsAttributed'))throw new Error('Antes de aplicar Akamizu se deben revisar causas alternativas o precipitantes.');
  const other=Number(d('temperature')>=38)+Number(d('heartRate')>=130)+d('severeChf')+d('giHepatic');
  const storm=d('cns')===1&&other>=1||other>=3;
  value=d('thyrotoxicosis')===1&&storm?2:d('thyrotoxicosis')===1&&other>=2||d('thyrotoxicosis')===2&&storm?1:0;
  secondary=value===2?'Akamizu TS1 (criterios de tormenta tiroidea definida): evaluación y atención de emergencia.':value===1?'Akamizu TS2 (sospecha de tormenta tiroidea): evaluación urgente.':'Criterios insuficientes; resultado negativo NO excluye emergencia endocrina.';
 } else if(slug==='score-gpa-metastasis-cerebrales'){
  if(!Number.isInteger(d('age'))||!Number.isInteger(d('brainMets')))throw new Error('Edad y número de metástasis deben ser enteros');
  const age=d('age')<50?1:d('age')<60?0.5:0;
  const kps=d('kps')===2?1:d('kps')===1?0.5:0;
  const mets=d('brainMets')===1?1:d('brainMets')<=3?0.5:0;
  value=age+kps+mets+Number(d('extracranial')===0);
  secondary=`GPA original 2008: edad ${age}, KPS ${kps}, lesiones ${mets}, sin metástasis extracraneal ${d('extracranial')===0?1:0}. Modelo histórico, no DS-GPA actualizado.`;
 }else throw new Error('Algoritmo AS ausente');
 if(!Number.isFinite(value))throw new Error('Resultado inválido');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
