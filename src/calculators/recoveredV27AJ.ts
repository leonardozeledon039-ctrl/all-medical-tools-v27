import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AJ: score equations independently transcribed from published tables. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const common='Aplicación matemática de una publicación. No es validación clínica independiente, no confirma diagnóstico ni decide tratamiento, ingreso o alta.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:common+' '+note});
export const RECOVERED_V27_AJ:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('canadian-syncope-risk-score',[
  n('age','Edad','años',16,120),yn('vasovagalPredisposition','Predisposición vasovagal típica'),yn('heartDisease','Cardiopatía conocida'),
  yn('abnormalSBP','Alguna PAS <90 o >180 mmHg durante la evaluación'),yn('troponin','Troponina superior al percentil 99 del ensayo'),
  n('axis','Eje QRS en ECG','grados',-180,180),n('qrs','Duración QRS en ECG','ms',20,300),n('qtc','QTc en ECG','ms',200,700),
  c('edDiagnosis','Diagnóstico del médico en urgencias',[{value:-2,label:'Síncope vasovagal'},{value:0,label:'Otro/indeterminado'},{value:2,label:'Síncope cardiaco'}]),
  yn('assessment','Evaluación completa en urgencias: troponina y ECG disponibles')],
  'CSRS = −1 predisposición vagal +1 cardiopatía +2 PAS fuera de rango +2 troponina elevada +1 eje QRS anómalo +1 QRS >130 ms +2 QTc >480 ms + diagnóstico ED (−2 / 0 / +2)','puntos (-3 a 11)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7091474/',
  'Solo personas ≥16 años evaluadas en urgencias por síncope; no aplicar si hay causa grave ya identificada, intoxicación, lesión mayor o alteración neurológica persistente. Los hallazgos deben ser introducidos desde historia, ECG y ensayo de troponina. No indica el alta.'),
 mk('megos-score-pronostico-guillain-barre',[
  n('age','Edad al inicio de Guillain–Barré','años',0,120),yn('diarrhea','Diarrea en período previo al GBS'),
  n('mrc','Suma MRC de seis grupos musculares bilaterales','puntos (0–60)',0,60),
  c('time','Momento de evaluación MRC',[{value:0,label:'En el ingreso hospitalario'},{value:7,label:'Día 7 de hospitalización'}])],
  'mEGOS ingreso: edad (0/1/2) + diarrea (0/1) + MRC 51–60:0, 41–50:2, 31–40:4, ≤30:6; día 7 usa MRC 0/3/6/9','puntos (0–9 o 0–12)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC10241707/',
  'Pronóstico a seis meses en SGB bajo condiciones de las cohortes originales; la puntuación NO es una probabilidad individual ni determina necesidad de ventilación.'),
 mk('stess-score-estado-epileptico',[
  n('age','Edad','años',0,120),
  c('conscious','Nivel de conciencia previo a sedación',[{value:0,label:'Despierto o confuso'},{value:1,label:'Estupor o coma'}]),
  c('seizure','Peor tipo de crisis',[{value:0,label:'Focal simple/compleja o ausencia'},{value:1,label:'Convulsiva generalizada'},{value:2,label:'No convulsiva en coma'}]),
  yn('prior','Antecedente de crisis epilépticas previas')],
  'STESS = estado mental (0–1) + peor crisis (0–2) + edad ≥65 (2) + ausencia de crisis previas (1)','puntos (0–6)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC13053593/',
  'La guía de neuropronóstico 2025 explícitamente sugiere NO usar STESS como predictor fiable de mortalidad hospitalaria. No sustituye EEG ni manejo inmediato del estado epiléptico.'),
 mk('score-oakland-hemorragia-digestiva-baja',[
  n('age','Edad','años',18,120),c('male','Sexo para el cálculo',[{value:0,label:'Femenino'},{value:1,label:'Masculino'}]),
  yn('admitted','Hospitalización previa por hemorragia digestiva baja'),yn('blood','Sangre al tacto rectal'),
  n('pulse','Frecuencia cardíaca inicial','lat/min',20,250),n('sbp','Presión sistólica inicial','mmHg',50,260),n('hb','Hemoglobina','g/dL',3.6,24)],
  'Oakland = edad(0–2)+sexo(0–1)+ingreso previo(0–1)+sangre rectal(0–1)+pulso(0–3)+PAS(0–5)+Hb(0–22)','puntos (0–35)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7341175/',
  'Adultos con hemorragia digestiva baja aguda; no es válido para sangrado alto, choque, ni pacientes con indicación incondicional de ingreso. No decide alta; un puntaje bajo no excluye eventos graves.')
 ].map(e=>[e.slug,e]));
export function calculateRecoveredV27AJ(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AJ[slug];if(!cfg)throw new Error('Motor AJ no reconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada no válida: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
 case 'canadian-syncope-risk-score':{
  if(x('assessment')!==1)throw new Error('La Canadian Syncope Risk Score exige evaluación completa, ECG y troponina');
  const axis=Number(x('axis')< -30 || x('axis')>100);
  value=-x('vasovagalPredisposition')+x('heartDisease')+2*x('abnormalSBP')+2*x('troponin')+axis+Number(x('qrs')>130)+2*Number(x('qtc')>480)+x('edDiagnosis');
  const category=value<=-2?'muy bajo':value<=0?'bajo':value<=3?'intermedio':value<=5?'alto':'muy alto';
  secondary=`Categoría de puntuación CSRS: ${category}; no equivale a riesgo clínico individual ni autoriza alta.`;break;
 }
 case 'megos-score-pronostico-guillain-barre':{
  const age=x('age')<=40?0:x('age')<=60?1:2;
  const mrc=x('mrc')>50?0:x('mrc')>40?(x('time')===0?2:3):x('mrc')>30?(x('time')===0?4:6):(x('time')===0?6:9);
  value=age+x('diarrhea')+mrc;
  secondary=`mEGOS ${x('time')===0?'ingreso (0–9)':'día 7 (0–12)'}: edad ${age}, diarrea ${x('diarrhea')}, fuerza MRC ${mrc}`;break;
 }
 case 'stess-score-estado-epileptico':{
  value=x('conscious')+x('seizure')+2*Number(x('age')>=65)+Number(x('prior')===0);
  secondary=`STESS ${value}/6: este puntaje NO es un predictor suficientemente fiable de mortalidad hospitalaria según recomendaciones de 2025.`;break;
 }
 case 'score-oakland-hemorragia-digestiva-baja':{
  const age=x('age')<40?0:x('age')<70?1:2;
  const pulse=x('pulse')<70?0:x('pulse')<90?1:x('pulse')<110?2:3;
  const sbp=x('sbp')>=160?0:x('sbp')>=130?2:x('sbp')>=120?3:x('sbp')>=90?4:5;
  const hb=x('hb')>=16?0:x('hb')>=13?4:x('hb')>=11?8:x('hb')>=9?13:x('hb')>=7?17:22;
  value=age+x('male')+x('admitted')+x('blood')+pulse+sbp+hb;
  secondary=`Oakland ${value}/35: edad ${age}, sexo ${x('male')}, ingreso ${x('admitted')}, tacto ${x('blood')}, FC ${pulse}, PAS ${sbp}, Hb ${hb}. No indica alta.`;break;
 }
 default:throw new Error('Motor AJ desconocido');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
