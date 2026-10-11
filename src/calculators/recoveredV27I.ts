/** Three source-traceable implementations; arithmetic tests do not constitute clinical validation. */
import type {Entry, ExpandedSpec, ExpandedAnswer} from './expandedV27';
const bin=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const num=(key:string,label:string,min:number,max:number,unit=''):Entry=>({key,label,min,max,unit});
const spec=(slug:string,inputs:Entry[],formula:string,source:string,note:string,unit='puntos'):ExpandedSpec=>({slug,inputs,formula,source,note,unit});
const goldman:[string,string,number][]=[
 ['age70','Edad mayor de 70 años',5],['mi6','Infarto de miocardio en los 6 meses previos',10],
 ['s3','Tercer ruido cardíaco o ingurgitación yugular',11],['aortic','Estenosis aórtica importante',3],
 ['rhythm','Ritmo no sinusal o extrasístoles auriculares preoperatorias',7],
 ['pvcs','Más de 5 extrasístoles ventriculares/minuto',7],
 ['poor','Mal estado médico general (criterios originales)',3],
 ['surgery','Cirugía intraperitoneal, intratorácica o aórtica',3],['emergency','Cirugía de emergencia',4]
];
export const RECOVERED_V27_I:Record<string,ExpandedSpec>=Object.fromEntries([
 spec('indice-cci-complicaciones-quirurgicas',[
  ...(['I','II','IIIa','IIIb','IVa','IVb'] as const).map((grade)=>num('grade'+grade,'Número de complicaciones Clavien-Dindo '+grade,0,100)),
  bin('death','Complicación grado V (fallecimiento)')],
  'CCI = min[100, √(300×nI +1750×nII +2750×nIIIa +4550×nIIIb +7200×nIVa +8550×nIVb) / 2]; grado V = 100.',
  'https://www.cci-calculator.com/about-cci',
  'CCI® es marca registrada de la Universidad de Zúrich: revisar licencias y autorización antes de uso público o comercial. Registrar cada complicación una sola vez.','puntos'),
 spec('score-goldman-riesgo-cardiaco',goldman.map(([k,l])=>bin(k,l)),
  'Goldman (1977): suma de 9 factores ponderados (0–53 puntos).',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC10578796/',
  'Índice histórico de 1977; no sustituye RCRI ni evaluación perioperatoria actual. «Mal estado general» exige comprobar la definición clínica original.'),
 spec('score-toss-conjuntivitis-alergica',[
  num('itch','Prurito ocular (0–3)',0,3),num('red','Enrojecimiento ocular (0–3)',0,3),num('tear','Lagrimeo (0–3)',0,3)],
  'rTOSS: suma de prurito, enrojecimiento y lagrimeo (cada síntoma 0–3, total 0–9).',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7585176/',
  'Versión retrospectiva de tres síntomas (0–9); no confundir con el TOSS de provocación conjuntival (0–13). No diagnostica por sí sola conjuntivitis.'),
 spec('hazard-ratio-medianas-supervivencia',[
  num('control','Mediana de supervivencia del control',0.000001,100000,'meses'),
  num('treatment','Mediana de supervivencia del tratamiento',0.000001,100000,'meses')],
  'Bajo supervivencia exponencial y riesgos proporcionales: HR aproximada tratamiento/control = mediana control / mediana tratamiento.',
  'https://pubmed.ncbi.nlm.nih.gov/25063554/',
  'Estimación didáctica MUY incierta y válida únicamente bajo supuestos fuertes; no es una HR observada, ni sustituye Cox/Kaplan-Meier o un análisis de supervivencia.','razón')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27I(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_I[slug]; if(!cfg)throw new Error('Motor no disponible');
 for(const input of cfg.inputs){
  const value=data[input.key];
  if(!Number.isFinite(value)||(input.min!==undefined&&value<input.min)||(input.max!==undefined&&value>input.max)||
    (input.options&&!input.options.some(o=>o.value===value))) throw new Error('Valor no válido: '+input.label);
 }
 let value:number; let secondary:string|undefined;
 if(slug==='indice-cci-complicaciones-quirurgicas'){
  const weights:[string,number][]=[['gradeI',300],['gradeII',1750],['gradeIIIa',2750],['gradeIIIb',4550],['gradeIVa',7200],['gradeIVb',8550]];
  value=data.death===1?100:Math.min(100,Math.sqrt(weights.reduce((total,[k,w])=>total+data[k]*w,0))/2);
  secondary='Carga acumulada de complicaciones según grados Clavien-Dindo. Uso comercial sujeto a revisión de licencia CCI®.';
 }else if(slug==='score-goldman-riesgo-cardiaco'){
  value=goldman.reduce((acc,[key,,points])=>acc+data[key]*points,0);
  secondary=value<=5?'Clase I (0–5)':value<=12?'Clase II (6–12)':value<=25?'Clase III (13–25)':'Clase IV (≥26)';
 }else if(slug==='score-toss-conjuntivitis-alergica'){
  value=data.itch+data.red+data.tear;
  secondary='Puntuación de síntomas 0–9 (mayor puntuación = mayor intensidad reportada).';
 }else if(slug==='hazard-ratio-medianas-supervivencia'){
  value=data.control/data.treatment;
  secondary='APROXIMACIÓN HIPOTÉTICA; no debe reportarse como hazard ratio medida.';
 }else throw new Error('Motor no disponible');
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
