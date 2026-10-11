import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';

/**
 * V27-R: six explicit NON-THERAPEUTIC modules.
 * The five simulations are short teaching quizzes, NOT ACLS/ATLS/NRP/PALS certificates.
 * The PSS consolidator never assigns organ grades automatically: a clinician first
 * grades findings against the IPCS/EAPCCT reference chart.
 */
const opt=(key:string,label:string,choices:{value:number,label:string}[]):Entry=>({key,label,options:choices});
const yesNo=[{value:1,label:'Sí'},{value:0,label:'No'}];
const question=(key:string,label:string)=>opt(key,label,yesNo);
const source={
 ac: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support/',
 trauma: 'https://www.facs.org/quality-programs/trauma/education/advanced-trauma-life-support/atls-11/',
 sepsis: 'https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021',
 nrp: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/neonatal-resuscitation',
 pals: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support',
 pss: 'https://www.who.int/publications/m/item/poisoning-severity-score'
};
const educationalNote='Mini evaluación didáctica basada en conceptos generales de guías; NO es simulador fisiológico, entrenamiento acreditado, protocolo clínico ni indicación para tratar pacientes. La puntuación indica solamente respuestas correctas.';
export const V27_R_QUIZ_KEYS: Record<string,{answers:[number,number,number];explanations:[string,string,string]}>={
 'simulador-arritmias-monitor-acls':{
   answers:[1,0,0], explanations:[
     'La fibrilación ventricular es un ritmo desfibrilable.',
     'La actividad eléctrica sin pulso no es un ritmo desfibrilable.',
     'La asistolia no es un ritmo desfibrilable.'
   ]},
 'simulador-politrauma-atls-abcde':{
   answers:[1,1,1], explanations:[
     'ATLS 11 utiliza xABCDE; x destaca control inicial de hemorragia externa exanguinante.',
     'A corresponde a vía aérea con restricción del movimiento cervical.',
     'D evalúa estado neurológico/discapacidad.'
   ]},
 'simulador-codigo-sepsis-hospitalario':{
   answers:[0,1,1], explanations:[
     'Las guías SSC desaconsejan qSOFA como única herramienta de cribado.',
     'En adultos con sospecha de sepsis se sugiere medición de lactato.',
     'Sepsis y shock séptico son emergencias; la evaluación profesional debe ser inmediata.'
   ]},
 'simulador-reanimacion-neonatal-nrp':{
   answers:[1,0,1], explanations:[
     'En el recién nacido estable se favorece contacto piel con piel y conservación de temperatura.',
     'La aspiración rutinaria no está indicada sin sospecha de obstrucción.',
     'La ausencia de respiración o FC menor de 100/min persistente tras pasos iniciales requiere ventilación asistida.'
   ]},
 'simulador-shock-pediatrico-pals':{
   answers:[1,1,0], explanations:[
     'En lactantes y niños, la fibrilación ventricular es desfibrilable.',
     'Durante RCP pediátrica se recomienda minimizar las pausas alrededor de las descargas.',
     'Las guías del recién nacido son distintas de las recomendaciones para niños mayores.'
   ]}
};
export const RECOVERED_V27_R: Record<string,ExpandedSpec>={
 'simulador-arritmias-monitor-acls':{
   slug:'simulador-arritmias-monitor-acls', inputs:[
    question('q1','En un adulto sin pulso, ¿la fibrilación ventricular se considera un ritmo desfibrilable?'),
    question('q2','¿La actividad eléctrica sin pulso (AESP) es un ritmo desfibrilable?'),
    question('q3','¿La asistolia es un ritmo desfibrilable?')],
   formula:'Cuestionario didáctico: 3 decisiones binarias, 1 punto por acierto.',unit:'aciertos / 3',source:source.ac,note:educationalNote},
 'simulador-politrauma-atls-abcde':{
   slug:'simulador-politrauma-atls-abcde',inputs:[
    question('q1','¿ATLS 11 antepone «x» para hemorragia externa exanguinante?'),
    question('q2','¿A equivale a valoración de vía aérea y protección cervical?'),
    question('q3','¿D corresponde a evaluación del estado neurológico?')],
   formula:'Cuestionario didáctico de xABCDE (ATLS 11), 3 respuestas.',unit:'aciertos / 3',source:source.trauma,note:educationalNote},
 'simulador-codigo-sepsis-hospitalario':{
   slug:'simulador-codigo-sepsis-hospitalario',inputs:[
    question('q1','¿Recomiendan las guías usar SOLO qSOFA para detectar sepsis?'),
    question('q2','¿Sugieren medir lactato ante sospecha de sepsis en adultos?'),
    question('q3','¿Sepsis y shock séptico requieren atención de urgencia?')],
   formula:'Cuestionario didáctico SSC 2021, 3 preguntas.',unit:'aciertos / 3',source:source.sepsis,note:educationalNote},
 'simulador-reanimacion-neonatal-nrp':{
   slug:'simulador-reanimacion-neonatal-nrp',inputs:[
    question('q1','¿Se favorece piel con piel y termorregulación en recién nacidos estables?'),
    question('q2','¿Es correcto aspirar rutinariamente a TODOS los recién nacidos?'),
    question('q3','¿La apnea o FC persistente <100/min tras pasos iniciales exige valoración para ventilación asistida?')],
   formula:'Cuestionario didáctico de conceptos NRP/AHA-AAP 2025.',unit:'aciertos / 3',source:source.nrp,note:educationalNote},
 'simulador-shock-pediatrico-pals':{
   slug:'simulador-shock-pediatrico-pals',inputs:[
    question('q1','¿La fibrilación ventricular sin pulso pediátrica es un ritmo desfibrilable?'),
    question('q2','¿Se deben minimizar interrupciones de las compresiones alrededor de la descarga?'),
    question('q3','¿Los algoritmos pediátricos se aplican idénticamente al recién nacido al nacer?')],
   formula:'Cuestionario didáctico PALS/AHA-AAP 2025.',unit:'aciertos / 3',source:source.pals,note:educationalNote}
};
const pssOptions=[
 {value:0,label:'0 — Sin manifestaciones observadas'},
 {value:1,label:'1 — Manifestaciones leves y transitorias'},
 {value:2,label:'2 — Manifestaciones pronunciadas o persistentes'},
 {value:3,label:'3 — Manifestaciones graves o amenazantes para la vida'}
];
const pssOrgans:[string,string][]=[
 ['gi','Digestivo'],['resp','Respiratorio'],['nerv','Sistema nervioso'],
 ['cv','Cardiovascular'],['meta','Metabólico'],['liver','Hígado'],
 ['kidney','Riñón'],['blood','Sangre'],['muscle','Muscular'],
 ['skin','Piel'],['eye','Ojo'],['sting','Mordeduras y picaduras']
];
RECOVERED_V27_R['poisoning-severity-score-ipcs']={
 slug:'poisoning-severity-score-ipcs',
 inputs:[...pssOrgans.map(([key,label])=>opt(key,`Gravedad documentada en ${label.toLowerCase()} (según tabla IPCS/EAPCCT)`,pssOptions)),
   opt('fatal','¿La intoxicación causó fallecimiento?',[{value:0,label:'No'},{value:1,label:'Sí (desenlace fatal)'}])],
 formula:'PSS = máximo grado observado entre sistemas, o 4 si fallecimiento. Clasificación global retrospectiva; grados por órgano DEBEN ser asignados por profesional siguiendo tabla IPCS/EAPCCT completa.',
 unit:'grado PSS (0–4)',source:source.pss,
 note:'No asigna gravedad según dosis ingerida, concentración ni un síntoma aislado de forma automática. Requiere revisión longitudinal del cuadro y consulta de la tabla original; la gravedad es la peor manifestación observada. No usar para pronóstico ni selección de antídotos.'
};
export const RECOVERED_V27_R_EDUCATIONAL=new Set(Object.keys(V27_R_QUIZ_KEYS));
export function calculateRecoveredV27R(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_R[slug]; if(!cfg)throw new Error('Herramienta V27-R desconocida');
 for(const field of cfg.inputs){const value=d[field.key];if(!Number.isFinite(value) || !Number.isInteger(value) || !field.options?.some(o=>o.value===value))throw new Error('Dato incompleto o inválido: '+field.label);}
 if(slug==='poisoning-severity-score-ipcs'){
   const max=Math.max(...pssOrgans.map(([key])=>d[key]));
   const value=d.fatal===1?4:max;
   return {value,unit:cfg.unit,secondary:`${['Sin manifestaciones','Leve','Moderada','Grave','Fallecimiento'][value]}. La selección inicial de cada grado requiere usar la tabla IPCS y la evolución observada; resultado descriptivo, no predictivo.`,note:cfg.note};
 }
 const quiz=V27_R_QUIZ_KEYS[slug];
 const answered=([d.q1,d.q2,d.q3] as number[]);
 const correct=quiz.answers.reduce((total,ans,i)=>total+(ans===answered[i]?1:0),0);
 const feedback=quiz.explanations.map((ex,i)=>`Pregunta ${i+1}: ${answered[i]===quiz.answers[i]?'correcta':'incorrecta'}. ${ex}`).join(' ');
 return {value:correct,unit:cfg.unit,secondary:feedback,note:cfg.note};
}
