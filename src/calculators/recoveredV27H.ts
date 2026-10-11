/** V27-H: symptom sum scores and classical age-adjusted Charlson.
 * Patient questionnaire content remains external; outputs are not treatment orders. */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const n=(key:string,label:string,min:number,max:number,unit=''):Entry=>({key,label,min,max,unit});
const select=(key:string,label:string,values:[number,string][]):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const r=(key:string,label:string,min:number,max:number):Entry=>select(key,label,Array.from({length:max-min+1},(_,i)=>[min+i,String(min+i)]));
const yes=(key:string,label:string):Entry=>select(key,label,[[0,'No'],[1,'Sí']]);
const sp=(slug:string,inputs:Entry[],formula:string,source:string,note:string,unit='puntos'):ExpandedSpec=>({slug,inputs,formula,source,unit,note});
const condition:[string,string,number][]=[
 ['mi','Infarto de miocardio previo',1],['chf','Insuficiencia cardíaca',1],['pvd','Enfermedad vascular periférica',1],['cvd','Enfermedad cerebrovascular',1],['dementia','Demencia',1],['lung','Enfermedad pulmonar crónica',1],['rheum','Enfermedad del tejido conectivo',1],['ulcer','Enfermedad ulcerosa péptica',1],
 ['liverMild','Hepatopatía leve',1],['dm','Diabetes sin lesión orgánica crónica',1],['hemi','Hemiplejia/paraplejia',2],['kidney','Enfermedad renal moderada-grave',2],['dmComp','Diabetes con daño orgánico',2],['tumor','Tumor sólido no metastásico',2],['leukemia','Leucemia',2],['lymphoma','Linfoma',2],['liverSevere','Hepatopatía moderada-grave',3],['metastases','Tumor sólido metastásico',6],['aids','SIDA',6]];
export const RECOVERED_V27_H:Record<string,ExpandedSpec>=Object.fromEntries([
 sp('escala-abbey-dolor-demencia',[r('vocal','Vocalizaciones de dolor (0–3)',0,3),r('face','Expresión facial (0–3)',0,3),r('body','Lenguaje corporal (0–3)',0,3),r('behavior','Cambio conductual (0–3)',0,3),r('physio','Cambio fisiológico (0–3)',0,3),r('physical','Cambios físicos (0–3)',0,3)],'Abbey = suma de seis observaciones graduadas 0–3 (0–18)','https://pmc.ncbi.nlm.nih.gov/articles/PMC5611807/','Requiere observación clínica; no ordena analgésicos.'),
 sp('escala-sows-subjetiva-opiaceos',Array.from({length:16},(_,i)=>r('q'+(i+1),`Respuesta del ítem SOWS ${i+1} (instrumento original)`,0,4)),'SOWS = suma de 16 ítems de intensidad 0–4, rango 0–64','https://datashare.nida.nih.gov/instrument/subjective-opiate-withdrawal-scale','Utilizar el cuestionario oficial; puntuación no determina por sí sola tratamiento. No se redistribuyen preguntas.'),
 sp('cuestionario-g8-oncologia-geriatrica',[
  select('intake','Ingesta últimos 3 meses',[[0,'Muy disminuida'],[1,'Moderadamente disminuida'],[2,'Sin disminución']]),
  select('weight','Pérdida de peso 3 meses',[[0,'Más de 3 kg'],[1,'Desconoce'],[2,'Entre 1 y 3 kg'],[3,'No perdió peso']]),
  select('mobility','Movilidad',[[0,'Cama/silla'],[1,'Se levanta pero no sale'],[2,'Sale al exterior']]),
  select('neuro','Estado neuropsicológico',[[0,'Trastorno grave'],[1,'Trastorno leve'],[2,'Sin problemas']]),
  n('bmi','IMC',8,80),
  select('meds','Usa más de tres medicamentos al día',[[0,'Sí'],[1,'No']]),
  select('health','Salud percibida frente a pares',[[0,'Peor'],[0.5,'No sabe'],[1,'Igual'],[2,'Mejor']]),
  n('age','Edad',50,120,'años')
 ],'G8 = ingesta(0–2)+pérdida(0–3)+movilidad(0–2)+neuro(0–2)+IMC(0–3)+medicación(0–1)+salud(0–2)+edad(0–2), máximo 17','https://pmc.ncbi.nlm.nih.gov/articles/PMC4263738/','Cribado oncológico geriátrico, no decide quimioterapia. Puntaje ≤14 orienta a valoración geriátrica integral.'),
 sp('indice-comorbilidad-charlson-edad',[n('age','Edad',0,120,'años'),...condition.map(([key,label])=>yes(key,label))],'Charlson clásico ponderado: condiciones de 1, 2, 3 y 6 puntos + 1 punto/década desde 50 años (máximo 4 puntos por edad); las enfermedades jerárquicas no se duplican','https://pmc.ncbi.nlm.nih.gov/articles/PMC6453015/','Índice clásico, no la revisión Quan ni una estimación individual de mortalidad. Diabetes, hígado y tumor sólido usan la categoría más grave sin duplicar.'),
].map(x=>[x.slug,x]));
export function calculateRecoveredV27H(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_H[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(x=>x.value===v)))throw new Error(`Dato inválido: ${f.label}`);}
 const d=(key:string)=>data[key],sum=(keys:string[])=>keys.reduce((total,key)=>total+d(key),0);
 let value:number,secondary:string|undefined;
 switch(slug){
 case 'escala-abbey-dolor-demencia':value=sum(['vocal','face','body','behavior','physio','physical']);secondary=value<=2?'No dolor según escala observacional':value<=7?'Dolor leve observado':value<=13?'Dolor moderado observado':'Dolor intenso observado';break;
 case 'escala-sows-subjetiva-opiaceos':value=sum(Array.from({length:16},(_,i)=>'q'+(i+1)));break;
 case 'cuestionario-g8-oncologia-geriatrica':{
  const bmi=d('bmi');value=sum(['intake','weight','mobility','neuro','meds','health'])+(bmi<18.5?0:bmi<21?1:bmi<23?2:3)+(d('age')>85?0:d('age')>=80?1:2);
  secondary=value<=14?'Cribado alterado: valorar evaluación geriátrica integral':'Cribado G8 no alterado según umbral usual';break;
 }
 case 'indice-comorbilidad-charlson-edad':{
  const age=d('age');const pointsAge=Math.min(4,Math.max(0,Math.floor((age-50)/10)+1));
  value=pointsAge;
  for(const [key,,weight] of condition){
   if(key==='dm'&&d('dmComp'))continue;
   if(key==='liverMild'&&d('liverSevere'))continue;
   if(key==='tumor'&&d('metastases'))continue;
   value+=d(key)*weight;
  }
  secondary=`Comorbilidades ponderadas: ${value-pointsAge}; ajuste por edad: ${pointsAge}.`;break;
 }
 default:throw new Error('Falta lógica del cálculo');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
