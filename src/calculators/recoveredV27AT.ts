import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const s=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string):Entry=>s(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const o=(key:string,label:string,moderate:string,severe:string):Entry=>s(key,label,[
  {value:1,label:'Normal / sin alteración'},
  {value:3,label:moderate},
  {value:5,label:severe}
]);
export const RECOVERED_V27_AT:Record<string,ExpandedSpec>={
 'func-score-independencia-hematoma':{
  slug:'func-score-independencia-hematoma',inputs:[
   n('age','Edad en años cumplidos','años',18,120),
   n('volume','Volumen de hematoma intracerebral medido','mL / cm³',0,1000),
   s('location','Localización de hemorragia intracerebral primaria',[{value:0,label:'Infratentorial'},{value:1,label:'Profunda'},{value:2,label:'Lobar'}]),
   n('gcs','Escala de Glasgow al ingreso','puntos',3,15),
   yn('priorCognitive','Deterioro cognitivo anterior a la hemorragia'),
   yn('primaryICH','¿Hemorragia intracerebral primaria (no traumática)?')
  ],
  formula:'FUNC (Rost et al., Stroke 2008): hematoma <30 mL=4, 30–60=2, >60=0; edad <70=2, 70–79=1, ≥80=0; lobar=2, profunda=1, infratentorial=0; GCS ≥9=2; sin deterioro cognitivo previo=1. Total 0–11.',
  unit:'FUNC (0–11 puntos)',source:'https://pubmed.ncbi.nlm.nih.gov/18556582/',
  note:'Predicción de cohorte sobre independencia funcional a 90 días, NO pronóstico individual ni indicación para suspender tratamientos. Solo hemorragia intraparenquimatosa espontánea primaria, no traumática. No usar para decisiones de limitación de soporte. Revisión independiente pendiente.'
 },
 'escala-yale-observacion-lactante':{
  slug:'escala-yale-observacion-lactante',inputs:[
   n('ageMonths','Edad cronológica','meses',0,24),
   yn('fever','¿Niño febril?'),
   o('cry','Calidad del llanto','Gemidos/sollozos','Llanto débil, quejidos o tono anormal'),
   o('reaction','Reacción ante padres','Llora intermitentemente','Llanto continuo o apenas responde'),
   o('arousal','Variación del estado de alerta','Se adormece brevemente, despierta con estimulación prolongada','Se duerme o no despierta'),
   o('color','Coloración cutánea','Extremidades pálidas o acrocianosis','Palidez intensa, cianosis o moteado'),
   o('hydration','Hidratación observada','Boca levemente seca','Mucosas secas, ojos hundidos o pliegue persistente'),
   o('social','Respuesta ante interacción social','Sonríe o alerta brevemente','No sonríe o no reacciona ante estímulos sociales')
  ],
  formula:'Yale Observation Scale (McCarthy, Pediatrics 1982): 6 dominios clínicos observados, cada uno con 1 (normal), 3 (alteración moderada), o 5 (grave). Suma = 6–30.',
  unit:'puntos Yale Observation Scale (6–30)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5495524/',
  note:'IMPORTANTE: investigaciones más recientes encuentran que Yale NO descarta infección bacteriana grave, especialmente en menores de 60 días. NO usar puntaje bajo para decidir alta o evitar estudios. Observación por personal entrenado; cualquier aspecto tóxico o signo de alarma requiere evaluación urgente. Versión original 1982; sin validación clínica independiente.'
 }
};
export function calculateRecoveredV27AT(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AT[slug];if(!cfg)throw new Error('Motor AT no registrado');
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||f.min!==undefined&&x<f.min||f.max!==undefined&&x>f.max||f.options&&!f.options.some(o=>o.value===x))throw new Error('Entrada inválida: '+f.label);}
 const d=(key:string)=>data[key];let value:number,secondary:string;
 if(slug==='func-score-independencia-hematoma'){
  if(!d('primaryICH'))throw new Error('FUNC solo aplica a hemorragia intracerebral espontánea primaria.');
  if(!Number.isInteger(d('age'))||!Number.isInteger(d('gcs')))throw new Error('Edad y Glasgow deben ser enteros');
  const vol=d('volume')<30?4:d('volume')<=60?2:0;
  const age=d('age')<70?2:d('age')<80?1:0;
  const gcs=d('gcs')>=9?2:0;
  const location=d('location');const cognition=d('priorCognitive')===0?1:0;
  value=vol+age+gcs+location+cognition;
  secondary=`FUNC ${value}/11: volumen ${vol}, edad ${age}, localización ${location}, Glasgow ${gcs}, cognición previa ${cognition}. No utilizar para limitar medidas terapéuticas.`;
 }else if(slug==='escala-yale-observacion-lactante'){
  if(!d('fever'))throw new Error('Yale se estudió en niños febriles; requiere este contexto.');
  if(!Number.isInteger(d('ageMonths')))throw new Error('Edad en meses cumplidos debe ser entera');
  value=['cry','reaction','arousal','color','hydration','social'].reduce((a,k)=>a+d(k),0);
  secondary=`Yale ${value}/30. ${value<=10?'Descripción histórica de menor alteración observacional, NO descarta infección grave.':'Alteración observacional; requiere evaluación médica inmediata según situación.'} ${d('ageMonths')<=2?'Especialmente NO sirve para excluir infección bacteriana grave en lactantes ≤60 días.':''}`;
 }else throw new Error('Algoritmo AT ausente');
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
