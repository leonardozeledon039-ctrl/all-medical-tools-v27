import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-BC: narrowly scoped, reference-based implementations; independent clinical review required. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const choice=(key:string,label:string,values:Array<[number,string]>):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const yes=(key:string,label:string):Entry=>choice(key,label,[[0,'No'],[1,'Sí']]);
const confirm=(label='Confirmo que los datos fueron medidos y el contexto clínico cumple la población indicada'):Entry=>choice('verified',label,[[0,'No'],[1,'Sí']]);
const points=(key:string,label:string,max:number):Entry=>choice(key,label,Array.from({length:max+1},(_,i)=>[i,`Categoría ${i} (consultar definición de la escala)`]));
const ITEMS_MAJOR=[['fever','Hipertermia documentada'],['rigidity','Rigidez muscular'],['ck','CPK elevada']];
const ITEMS_MINOR=[['tachy','Taquicardia'],['bp','Presión arterial anormal/lábil'],['rr','Taquipnea'],['mental','Alteración del estado mental'],['sweat','Diaforesis'],['wbc','Leucocitosis']];
export const RECOVERED_V27_BC:Record<string,ExpandedSpec>={
 'score-cas-asma-pediatrico':{
  slug:'score-cas-asma-pediatrico',
  inputs:[confirm('Niño observado en reposo, sin llorar; cinco componentes CAS de Parkin 1996 comprobados'),num('age','Edad','años',1,5),num('rr','Frecuencia respiratoria en reposo','resp/min',1,100),
   choice('wheezing','Sibilancias auscultadas',[[0,'Ausentes'],[1,'Solo espiratorias'],[2,'Inspiratorias y espiratorias']]),
   choice('indrawing','Tiraje',[[0,'Ninguno'],[1,'Solo subcostal'],[2,'Subcostal e intercostal']]),
   choice('dyspnea','Disnea observada',[[0,'Ninguna'],[1,'Leve'],[2,'Marcada']]),
   choice('ie','Relación inspiración:espiración',[[0,'Inspiración más larga que espiración (I>E)'],[1,'I=E'],[2,'Espiración más larga que inspiración (I<E)']])],
  formula:'CAS Parkin 1996 = FR (<40=0; 40–60=1; >60=2) + sibilancias(0–2) + tiraje(0–2) + disnea observada(0–2) + I:E(0–2)',
  unit:'puntos (0–10)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5425314/',
  note:'Escala CAS original de Parkin (1996) para niños de 1–5 años hospitalizados, en reposo y sin llorar. No sustituye exploración, oximetría, juicio clínico ni algoritmos actuales. NO usar los puntos por sí solos para determinar alta, intubación o medicación.'
 },
 'sindrome-neuroleptico-maligno-gravedad':{
  slug:'sindrome-neuroleptico-maligno-gravedad',
  inputs:[confirm('Comprobé exposición clínica compatible y valoré diagnósticos alternativos'),
   ...ITEMS_MAJOR.map(([key,label])=>yes(key,label)),...ITEMS_MINOR.map(([key,label])=>yes(key,label))],
  formula:'Levenson (1985): 3 criterios mayores, o 2 mayores y ≥4 de 6 menores, con historia compatible',
  unit:'cumplimiento de patrón (0/1)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3526146/',
  note:'No existe puntuación cuantitativa de GRAVEDAD derivada de Levenson. Se muestra únicamente coincidencia con criterios históricos; no excluye el síndrome si no se cumplen ni permite retrasar atención urgente. Valoración diferencial y de exposición a fármacos indispensable.'
 },
 'dosis-levotiroxina-peso-etiologia':{
  slug:'dosis-levotiroxina-peso-etiologia',
  inputs:[confirm('Caso de sustitución COMPLETA en adulto sin cardiopatía ni fibrilación auricular, no gestante'),
   num('age','Edad','años',18,59),num('weight','Peso medido','kg',20,200),
   choice('indication','Indicación que requiere reemplazo hormonal completo',[[1,'Hipotiroidismo manifiesto con sustitución completa indicada'],[2,'Ablación/tiroidectomía con sustitución completa indicada']]),
   yes('cvRisk','¿Cardiopatía, arritmia, riesgo de fibrilación auricular o fragilidad?'),
   yes('pregnant','¿Embarazo o posparto reciente?'),
   yes('longstanding','¿Hipotiroidismo intenso y de larga evolución?')],
  formula:'Dosis de reemplazo completa orientativa (adulto elegible) = 1.6 µg × peso(kg) / día; no redondear automáticamente a comprimidos',
  unit:'µg/día orientativos',source:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e1b322a6-9161-45b9-bf77-3c44502d5efd',
  note:'No sirve como dosis inicial universal, no aplica a hipotiroidismo subclínico, supresión de TSH por cáncer diferenciado de tiroides, cardiopatía, ancianos ni embarazo. TSH/T4, etiología, medicamentos, peso y titulación clínica determinan la pauta real. Dosis >200 µg/día requieren revisión especial; cálculo educativo y NO receta.'
 },
 'toxicidad-anfotericina-b':{
  slug:'toxicidad-anfotericina-b',
  inputs:[confirm('Se dispone de dos creatininas fechadas; no se atribuirá causalidad a anfotericina B'),
   num('baseline','Creatinina sérica previa','mg/dL',0.1,20),num('current','Creatinina sérica actual','mg/dL',0.1,25),
   num('hours','Horas transcurridas entre creatininas','horas',1,168),
   num('k','Potasio sérico medido','mmol/L',1,9),num('mg','Magnesio sérico medido','mg/dL',0.3,10)],
  formula:'KDIGO por creatinina: Δ≥0.3 mg/dL ≤48 h; o relación≥1.5 ≤7 días; estadio 2 si ≥2, estadio 3 si ≥3 o creatinina ≥4 mg/dL con elevación aguda',
  unit:'estadio renal observado (0–3)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4089595/',
  note:'Monitorización renal y electrolítica durante tratamiento, NO score validado de toxicidad por anfotericina ni prueba de causalidad. Faltan diuresis, terapia renal, tendencia completa y criterios individualizados; el estadio calculado puede infraestimar la LRA. Requiere revisar K/Mg frente a intervalos del laboratorio y el resto de toxicidades.'
 }
};
export function calculateRecoveredV27BC(slug:string,data:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_BC[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const f of cfg.inputs){const n=data[f.key];if(typeof n!=='number'||!Number.isFinite(n))throw new Error(`Falta entrada numérica válida: ${f.label}`);
  if(f.options){if(!f.options.some(x=>x.value===n))throw new Error(`Opción inválida: ${f.label}`);}else if(n<(f.min??-Infinity)||n>(f.max??Infinity))throw new Error(`Fuera de rango: ${f.label}`);
 }
 if(data.verified!==1)throw new Error('Falta verificar la evaluación y población aplicable');
 const d=(key:string)=>data[key];let value:number;let secondary='';
 if(slug==='score-cas-asma-pediatrico'){
  value=(d('rr')<40?0:d('rr')<=60?1:2)+d('wheezing')+d('indrawing')+d('dyspnea')+d('ie');
  secondary='CAS Parkin 1996: puntuación clínica observacional (0–10) para niños de 1–5 años. No establece por sí sola conducta terapéutica.';
 }else if(slug==='sindrome-neuroleptico-maligno-gravedad'){
  const a=ITEMS_MAJOR.reduce((n,[k])=>n+d(k),0),b=ITEMS_MINOR.reduce((n,[k])=>n+d(k),0);
  value=(a===3||(a>=2&&b>=4))?1:0;
  secondary=`Mayores: ${a}/3; menores: ${b}/6. ${value?'Coincide con patrón histórico de Levenson, requiere evaluación urgente.':'No reúne la regla histórica. NO descarta síndrome ni estima gravedad.'}`;
 }else if(slug==='dosis-levotiroxina-peso-etiologia'){
  if(d('cvRisk')||d('pregnant')||d('longstanding'))throw new Error('Paciente fuera del grupo de reemplazo completo sin factores de riesgo; requiere titulación individual.');
  value=1.6*d('weight');secondary='Solo cálculo teórico de sustitución completa; no redondear, prescribir ni modificar medicación sin evaluación clínica.';
 }else if(slug==='toxicidad-anfotericina-b'){
  const ratio=d('current')/d('baseline'),delta=d('current')-d('baseline'),h=d('hours');
  const aki=(ratio>=1.5)||(h<=48&&delta>=0.3-1e-9);
  value=(!aki)?0:ratio>=3||(d('current')>=4&&delta>=0.3)?3:ratio>=2?2:1;
  secondary=`Relación de creatinina ${ratio.toFixed(2)}×, cambio ${delta.toFixed(2)} mg/dL en ${h} h; K ${d('k')} mmol/L y Mg ${d('mg')} mg/dL. Estadio SOLO por creatinina (no integra diuresis).`;
 }else throw new Error('Motor no implementado');
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
