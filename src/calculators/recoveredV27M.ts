/** V27 M: published weights for 5 clinical assessments.
 * NOT prospectively validated in this product; research/education only.
 * No treatment recommendations or individualized survival predictions.
 */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const num=(key:string,label:string,min:number,max:number,unit='',step='any'):Entry=>({key,label,min,max,unit,step});
const b=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const o=(key:string,label:string,items:[number,string][]):Entry=>({key,label,options:items.map(([value,label])=>({value,label}))});
const s=(slug:string,inputs:Entry[],formula:string,source:string,note:string,unit='puntos'):ExpandedSpec=>({slug,inputs,formula,source,note,unit});
const haqSections:[string,string[]][]=[
 ['Vestirse',['Vestirse, incluidos botones/cordones','Lavarse el cabello']],
 ['Levantarse',['Levantarse de una silla','Acostarse/levantarse de la cama']],
 ['Comer',['Cortar carne','Llevar vaso a boca','Abrir envase de leche']],
 ['Caminar',['Caminar en superficie plana','Subir cinco escalones']],
 ['Higiene',['Lavarse/secarse el cuerpo','Tomar baño en tina','Usar inodoro']],
 ['Alcance',['Alcanzar objeto de ~2.3 kg por encima de la cabeza','Agacharse a recoger prenda']],
 ['Agarre',['Abrir puerta de automóvil','Abrir frasco previamente abierto','Abrir y cerrar grifo']],
 ['Actividades',['Hacer compras','Subir o bajar de un automóvil','Hacer tareas del hogar/jardín']]
];
const haqKeys=haqSections.map(([,labels],i)=>labels.map((_,j)=>`c${i}_${j}`));
const haq:Entry[]=haqSections.flatMap(([section,items],i)=>[
 ...items.map((text,j)=>num(`c${i}_${j}`,`${section} — ${text} (0 sin, 1 poca, 2 mucha dificultad, 3 imposible)`,0,3,'','1')),
 b(`aid${i}`,`${section}: ¿requiere ayuda física o equipo adaptativo?`)
]);
const pappred:[[number,string],[number,string],[number,string],[number,string],[number,string],[number,string]]=[
 [0,'Predicción clínica >12 semanas'],[1,'11–12 semanas'],[2,'7–10 semanas'],[3,'5–6 semanas'],[4,'3–4 semanas'],[5,'≤2 semanas']
];
const cancerRef='https://pmc.ncbi.nlm.nih.gov/articles/PMC4159075/';
export const RECOVERED_V27_M:Record<string,ExpandedSpec>=Object.fromEntries([
 s('colecistectomia-dificil-score-g10',[
  o('adhesions','Adherencias vesiculares',[[0,'Sin adherencias'],[1,'<50 % de superficie'],[2,'>50 %'],[3,'Vesícula completamente oculta']]),
  b('distension','Vesícula distendida o contraída'),b('grasp','Imposible sujetar sin descompresión'),
  b('stone','Cálculo >1 cm impactado en bolsa de Hartmann'),b('bmi','IMC >30'),
  b('access','Adherencias por cirugía previa dificultan acceso'),b('pus','Bilis/pus libre fuera de vesícula'),b('fistula','Fístula')],
  'G10 de Sugrue: adherencias (0–3) + 7 factores binarios (1 punto cada uno), máximo 10.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC10456257/',
  'Score INTRAOPERATORIO y dependiente del cirujano; no indica técnica, suspensión, conversión ni decisiones de rescate.'),
 s('palliative-prognostic-score-pap',[
  o('cps','Pronóstico de supervivencia calculado por clínico',pappred),b('dyspnea','Disnea'),b('anorexia','Anorexia'),
  num('kps','Índice de Karnofsky',0,100,'%','10'),num('wbc','Leucocitos',0,100000,'/µL'),
  num('lymph','Porcentaje de linfocitos',0,100,'%')],
  'PaP: supervivencia clínica 0/2/2.5/4.5/6/8.5; disnea 1; anorexia 1.5; KPS≤40 2.5; WBC y linfocitos ponderados.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC4969216/',
  'Modelo poblacional para cuidados paliativos oncológicos; categorías NO estiman esperanza de vida individual y no deben usarse para decisiones exclusivas.'),
 s('criterios-cairo-bishop-lisis-tumoral',[
  o('agegroup','Grupo de edad',[[0,'Adulto'],[1,'Pediátrico']]),
  num('uric','Ácido úrico',0,50,'mg/dL'),num('k','Potasio',0,15,'mmol/L'),
  num('phos','Fosfato',0,25,'mg/dL'),num('ca','Calcio total',0,20,'mg/dL'),
  num('creatRatio','Creatinina / límite normal superior para edad',0,30,'veces LSN'),
  b('arrhythmia','Arritmia clínicamente relevante'),b('seizure','Convulsión'),
  b('window','¿Cifras simultáneas dentro de 24h y entre 3 días antes/7 días después de inicio de terapia?')],
  'Cairo-Bishop por umbrales absolutos: LTLS=al menos 2 de urato≥8, K≥6, P≥4.5(adulto)/6.5(niño), Ca≤7. CTLS=LTLS más daño orgánico.',
  'https://www.aafp.org/pubs/afp/issues/2018/0601/p741.html',
  'ALERTA: este módulo usa únicamente umbrales ABSOLUTOS, no cambios relativos del 25 % desde el basal; NO sustituye definición completa ni evaluación oncológica urgente.','criterios alterados'),
 s('score-carg-toxicidad-quimioterapia',[
  num('age','Edad',65,120,'años','1'),o('sex','Sexo para umbral de Hb',[[0,'Femenino'],[1,'Masculino']]),
  num('hb','Hemoglobina',0,25,'g/dL'),num('crcl','Aclaramiento de creatinina calculado previamente',0,200,'mL/min'),
  b('gigu','Cáncer primario gastrointestinal o genitourinario'),
  b('standard','Quimioterapia a dosis estándar prevista'),b('poly','Más de un fármaco citotóxico'),
  b('hearing','Audición regular o peor'),b('fall','≥1 caída en 6 meses'),
  b('meds','Necesita ayuda para tomar medicamentos'),b('walk','Caminar una cuadra resulta limitado'),
  b('social','Actividad social reducida por salud física/emocional')],
  'CARG: edad≥72 2, GI/GU 2, dosis estándar 2, poliquimio 2, Hb baja 3, CrCl<34 3, caída 3, audición 2, marcha 2, fármacos 1, sociabilidad 1.',
  cancerRef,
  'Estimación poblacional de toxicidad G3–G5 en mayores ≥65 que empiezan tratamiento de tumores sólidos; requiere valoración geriátrica integral y protocolos oncológicos.'),
 s('haq-di-cuestionario-discapacidad',haq,
  'HAQ-DI: ocho dominios, máximo de ítems por dominio; si se usa ayuda/dispositivo, mínimo del dominio=2; promedio de 8 dominios.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC165587/',
  'Versión funcional con descriptores abreviados. Comprobar traducción/instrumento y derechos de uso antes de publicar. Requiere cuestionario completado por paciente.','0–3')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27M(slug:string,data:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_M[slug];if(!cfg)throw new Error('Motor no disponible');
 for(const field of cfg.inputs){const v=data[field.key];if(!Number.isFinite(v)||(field.min!==undefined&&v<field.min)||(field.max!==undefined&&v>field.max)||(field.options&&!field.options.some(o=>o.value===v))||(field.step==='1'&&!Number.isInteger(v))||(field.step==='10'&&(!Number.isInteger(v)||v%10!==0)))throw new Error('Entrada inválida: '+field.label);}
 const d=(key:string)=>data[key];let value=0,secondary='';
 switch(slug){
  case 'colecistectomia-dificil-score-g10':
   value=d('adhesions')+['distension','grasp','stone','bmi','access','pus','fistula'].reduce((sum,k)=>sum+d(k),0);
   secondary=`G10 ${value}/10; hallazgos intraoperatorios, sin decisión terapéutica automática.`;break;
  case 'palliative-prognostic-score-pap':{
   const cpsPoints=[0,2,2.5,4.5,6,8.5];
   value=cpsPoints[d('cps')]+d('dyspnea')+1.5*d('anorexia')+(d('kps')<=40?2.5:0)+
     (d('wbc')>11000?1.5:d('wbc')>8500?0.5:0)+(d('lymph')<12?2.5:d('lymph')<20?1:0);
   secondary=value<=5.5?'PaP grupo A (>70 % supervivencia a 30 días en cohorte original)':value<=11?'PaP grupo B (30–70 % en cohorte original)':'PaP grupo C (<30 % en cohorte original)';break;}
  case 'criterios-cairo-bishop-lisis-tumoral':{
   value=Number(d('uric')>=8)+Number(d('k')>=6)+Number(d('phos')>=(d('agegroup')===1?6.5:4.5))+Number(d('ca')<=7);
   if(d('window')===0)secondary='Ventana temporal NO confirmada; NO clasificable por Cairo-Bishop aunque se enumeren alteraciones.';
   else if(value<2)secondary='Menos de dos criterios de laboratorio por umbrales absolutos; no descarta lisis tumoral.';
   else secondary=(d('creatRatio')>=1.5||d('arrhythmia')||d('seizure'))?'Criterios absolutos COMPATIBLES con lisis tumoral clínica; evaluación urgente.':'Cumple ≥2 umbrales absolutos de lisis tumoral de laboratorio; evaluación clínica urgente.';
   break;}
  case 'score-carg-toxicidad-quimioterapia':{
   value=(d('age')>=72?2:0)+2*(d('gigu')+d('standard')+d('poly')+d('hearing')+d('walk'))+
      3*(Number(d('hb')<(d('sex')===1?11:10))+Number(d('crcl')<34)+d('fall'))+d('meds')+d('social');
   secondary=value<=5?'CARG: categoría baja en modelo original.':value<=9?'CARG: categoría intermedia en modelo original.':'CARG: categoría alta en modelo original.';break;}
  case 'haq-di-cuestionario-discapacidad':{
   const scores=haqKeys.map((keys,i)=>Math.max(...keys.map(k=>d(k)),d('aid'+i)?2:0));
   value=scores.reduce((a,x)=>a+x,0)/8;
   secondary=`Ocho dominios evaluados (0 sin dificultad, 3 máxima discapacidad). Ayudas adaptativas incorporadas.`;break;}
  default:throw new Error('Motor no disponible');
 }
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
