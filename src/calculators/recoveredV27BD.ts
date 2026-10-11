import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-BD: narrow, versioned reference calculations, not prescribing engines. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,opts:Array<[number,string]>):Entry=>({key,label,options:opts.map(([value,label])=>({value,label}))});
const yn=(key:string,label:string):Entry=>c(key,label,[[0,'No'],[1,'Sí']]);
const checked=():Entry=>c('verified','Datos y versión de referencia comprobados por profesional clínico',[[0,'No'],[1,'Sí']]);
const rt='https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms';
export const RECOVERED_V27_BD:Record<string,ExpandedSpec>={
 'criterios-metotrexato-ectopico':{
  slug:'criterios-metotrexato-ectopico',
  inputs:[checked(),yn('definitive','Diagnóstico DEFINITIVO de ectópico tubárico y embarazo intrauterino viable excluido'),yn('stable','Hemodinámicamente estable'),yn('ruptured','Rotura o hemorragia intraabdominal significativa'),yn('pain','Dolor significativo'),yn('heartbeat','Latido embrionario visible'),yn('followup','Seguimiento disponible'),yn('contra','Contraindicación clínica o analítica al metotrexato'),n('mass','Tamaño máximo masa anexial','mm',1,100),n('hcg','β-hCG sérica','UI/L',1,30000)],
  formula:'NICE NG126 1.15: estratos por estabilidad, dolor, rotura, latido, masa <35 mm, hCG <1500; 1500–4999; o ≥5000 UI/L; además elegibilidad y seguimiento.',
  source:'https://www.nice.org.uk/guidance/NG126/chapter/management-of-tubal-ectopic-pregnancy',unit:'categoría descriptiva 0=fuera, 1=ofrecer MTX, 2=elección compartida',
  note:'No calcula ni recomienda dosis. La contraindicación al MTX, sospecha de rotura, dificultad de seguimiento o duda diagnóstica impiden usar el algoritmo como selección automática. 0 NO implica siempre cirugía ni excluye juicio clínico. Solamente pacientes con ectópico tubárico confirmado; deben valorarse opciones expectantes, cirugía y protocolos actualizados.'
 },
 'sobrecarga-hierro-quelacion':{
  slug:'sobrecarga-hierro-quelacion',inputs:[checked(),n('units','Unidades completas de concentrado eritrocitario transfundidas','unidades',0,1000)],
  formula:'Hierro transfusional aproximado: unidades × 225 mg; intervalo ≈ unidades × (200–250) mg.',unit:'mg de hierro aportado, estimación',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6142532/',
  note:'Estimación de carga transferida, NO hierro orgánico medido, ni diagnóstico de sobrecarga ni pauta de quelación. Una unidad típica aporta ≈200–250 mg, variable según volumen y hematocrito. Ferritina, hierro hepático por RM, enfermedad y evolución determinan decisiones clínicas.'
 },
 'dosis-gammaglobulina-anti-d':{
  slug:'dosis-gammaglobulina-anti-d',inputs:[checked(),yn('eligible','Paciente RhD negativa NO sensibilizada; exposición RhD positiva confirmada'),yn('product','Presentación RHOPHYLAC 300 µg / 1500 UI y ficha oficial confirmadas'),n('fetal','Volumen medido de ERITROCITOS fetales RhD positivos (no sangre total)','mL',0,200)],
  formula:'Ficha RHOPHYLAC: ≤15 mL de eritrocitos fetales: 300 µg; >15 mL: 300 µg + 20 µg × (mL de eritrocitos fetales −15).',unit:'µg teóricos (NO número de jeringas)',
  source:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c1b5d801-336f-4541-a7d9-a8d4a110a4cc',
  note:'Únicamente dosificación matemática de ficha RHOPHYLAC para hemorragia fetomaterna cuantificada en volumen de eritrocitos fetales RhD+, NO de sangre fetal total. No redondea presentaciones, no sustituye banco de sangre ni evalúa contraindicaciones, tiempo, sensibilización o protocolos obstétricos. 1 µg = 5 UI; comprobar unidades y ensayo usado.'
 },
 'conversion-morfina-oral-sc-iv':{
  slug:'conversion-morfina-oral-sc-iv',inputs:[checked(),c('route','Conversión documentada',[[1,'Morfina oral 24 h → morfina subcutánea 24 h'],[2,'Morfina subcutánea 24 h → morfina oral 24 h'],[3,'Morfina oral 24 h → morfina intravenosa 24 h'],[4,'Morfina intravenosa 24 h → morfina oral 24 h']]),n('mg','Dosis TOTAL del mismo opioide en 24 h','mg/24 h',0.1,1200),yn('adult','Paciente adulto bajo pauta de morfina estable, verificada'),yn('organ','Insuficiencia renal/hepática significativa, toxicidad o fragilidad')],
  formula:'Scottish Palliative Care Guidelines: oral→SC ≈ 2:1. NCI Cancer Pain PDQ: 30 mg morfina oral ≈ 10 mg morfina IV; razón descriptiva 3:1. Versiones y contextos diferentes.',unit:'mg/24 h equivalente aproximado',
  source:'https://www.cancer.gov/about-cancer/treatment/side-effects/pain/pain-hp-pdq',
  note:'SOLO morfina oral↔SC o ↔IV; las equivalencias usan referencias DISTINTAS (2:1 SC y 3:1 IV); no extrapolar una vía a otra ni otros opioides. Equianalgesia aproximada, NO una orden de cambio, ni dosis de rescate; requiere validación por profesional, ajuste a la respuesta y vigilancia. Evitar aplicar en insuficiencia renal/hepática, toxicidad o pacientes frágiles.'
 },
 'rescate-opioides-dolor-irruptivo':{
  slug:'rescate-opioides-dolor-irruptivo',inputs:[checked(),yn('adult','Paciente adulto en cuidados paliativos con morfina oral de mantenimiento estable'),yn('organ','Insuficiencia renal/hepática moderada-grave, toxicidad o sedación significativa'),n('daily','Morfina oral TOTAL de mantenimiento prescrita por día','mg/24 h',1,600)],
  formula:'Guía paliativa escocesa: referencia habitual de rescate oral de morfina = entre 1/10 y 1/6 de la dosis diaria de morfina oral establecida.',unit:'mg de morfina oral, límite inferior teórico',
  source:'https://www.rightdecisions.scot.nhs.uk/scottish-palliative-care-guidelines/pain/pain-management/',
  note:'Muestra un INTERVALO de equivalencia (en texto), no una prescripción ni frecuencia de administración. No para pacientes sin opioides previos, sedación/toxicidad, insuficiencia renal/hepática significativa ni para fentanilo transmucoso. Monitorizar estrechamente; el rescate y los cambios requieren evaluación por especialista.'
 },
 'profilaxis-antibiotica-quirurgica':{
  slug:'profilaxis-antibiotica-quirurgica',inputs:[checked(),yn('prescribed','Antibiótico profiláctico, indicación y dosis establecidos por protocolo quirúrgico local'),c('class','Tiempo de infusión',[[1,'Agente habitual de infusión corta'],[2,'Vancomicina o fluoroquinolona (infusión prolongada)']]),n('minutes','Minutos entre INICIO de administración e incisión prevista','minutos',-120,240)],
  formula:'ASHP: iniciar la dosis profiláctica 0–60 min antes de incisión; vancomicina o fluoroquinolona 0–120 min antes de incisión. El intervalo positivo indica inicio PREVIO.',unit:'cumplimiento temporal (0/1)',
  source:'https://www.ashp.org/surgical-guidelines',
  note:'Solo ventana de INICIO, no selecciona antibiótico, dosis ni necesidad de profilaxis, ni comprueba fin de infusión, redosis, alergias o duración. El comienzo demasiado próximo a incisión puede ser insuficiente para completar infusión; decisión requiere protocolo local y evaluación perioperatoria.'
 },
 'algoritmo-acls-paro-cardiaco':{
  slug:'algoritmo-acls-paro-cardiaco',inputs:[checked(),yn('adult','Paciente adulto con paro confirmado y SIN pulso'),c('rhythm','Ritmo comprobado',[[1,'FV o taquicardia ventricular SIN pulso'],[2,'Asistolia'],[3,'Actividad eléctrica SIN pulso (AESP)']])],
  formula:'AHA ACLS 2025: clasifica FV/TV sin pulso en rama desfibrilable; asistolia/AESP en rama no desfibrilable.',unit:'rama AHA (1=desfibrilable; 0=no desfibrilable)',source:rt,
  note:'Ayuda exclusivamente a ubicar la RAMA del algoritmo 2025, no automatiza reanimación, tiempos ni energía. Iniciar respuesta de emergencia y RCP de alta calidad, confirmar pulso y ritmo, buscar causas reversibles; seguir equipo entrenado y algoritmo AHA original.'
 },
 'algoritmo-acls-bradicardias':{
  slug:'algoritmo-acls-bradicardias',inputs:[checked(),yn('adult','Paciente adulto CON pulso'),n('hr','Frecuencia ventricular','lat/min',20,100),yn('hypotension','Hipotensión atribuible'),yn('mental','Alteración aguda del estado mental atribuible'),yn('shock','Signos de shock atribuibles'),yn('ischemia','Dolor torácico isquémico atribuible'),yn('heartfail','Insuficiencia cardiaca aguda atribuible')],
  formula:'AHA 2025 bradicardia con pulso: identificar compromiso (hipotensión, alteración aguda mental, shock, dolor isquémico, IC aguda), considerando frecuencia típicamente <50/min.',unit:'alerta de compromiso (0/1)',source:rt,
  note:'No es una prescripción ni una indicación automática de atropina o marcapasos. Atribución de síntomas al ritmo exige valoración clínica y monitorización; la frecuencia por sí sola no determina tratamiento.'
 },
 'algoritmo-acls-taquicardias':{
  slug:'algoritmo-acls-taquicardias',inputs:[checked(),yn('adult','Paciente adulto CON pulso y ritmo confirmado'),n('hr','Frecuencia ventricular','lat/min',100,260),yn('hypotension','Hipotensión atribuible'),yn('mental','Alteración mental aguda atribuible'),yn('shock','Signos de shock atribuibles'),yn('ischemia','Dolor torácico isquémico atribuible'),yn('heartfail','Insuficiencia cardiaca aguda atribuible'),n('qrs','Duración QRS','ms',50,300),yn('regular','Ritmo regular (ECG validado)')],
  formula:'AHA 2025 taquiarritmia con pulso: primer discriminador compromiso hemodinámico, después QRS ≥120 ms y regularidad.',unit:'rama descriptiva (0=estrecha estable;1=compromiso;2=ancha estable)',source:rt,
  note:'No determina fármacos, cardioversión, ni energía, ni trata automáticamente ritmos irregulares. Las taquiarritmias causales suelen ≥150/min, pero hay excepciones. ECG de 12 derivaciones, valoración profesional y algoritmo oficial son imprescindibles.'
 }
};
export function calculateRecoveredV27BD(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_BD[slug];if(!cfg)throw new Error('Motor no implementado');
 for(const f of cfg.inputs){const v=data[f.key];if(typeof v!=='number'||!Number.isFinite(v))throw new Error('Entrada no finita/ausente: '+f.label);
  if(f.options){if(!f.options.some(o=>o.value===v))throw new Error('Opción no permitida: '+f.label);}else if(v<(f.min??-Infinity)||v>(f.max??Infinity))throw new Error('Valor fuera del rango: '+f.label);
 }
 if(data.verified!==1)throw new Error('Debe verificarse la población y el modelo.');
 const d=(k:string)=>data[k];let value:number;let secondary='';
 switch(slug){
 case 'criterios-metotrexato-ectopico':{
  if(!d('definitive'))throw new Error('Diagnóstico ectópico definitivo y exclusión de embarazo intrauterino viable indispensables.');
  const suitable=d('stable')===1&&!d('ruptured')&&!d('pain')&&!d('heartbeat')&&d('followup')===1&&!d('contra')&&d('mass')<35;
  value=!suitable||d('hcg')>=5000?0:d('hcg')<1500?1:2;
  secondary=value===1?'Cumple las condiciones de la rama NICE donde se ofrece MTX (no dosis ni decisión individual).':value===2?'Rama NICE de elección entre MTX y cirugía mediante evaluación compartida.':'No cumple la selección de MTX de esta herramienta; revisar evaluación médica urgente y alternativas.';break;
 }
 case 'sobrecarga-hierro-quelacion':value=d('units')*225;secondary=`Intervalo aproximado ${(d('units')*200).toFixed(0)}–${(d('units')*250).toFixed(0)} mg de hierro transfundido; NO equivale a hierro corporal almacenado.`;break;
 case 'dosis-gammaglobulina-anti-d':{
  if(!d('eligible')||!d('product'))throw new Error('Producto específico y elegibilidad obstétrica verificados son obligatorios.');
  value=300+20*Math.max(d('fetal')-15,0);secondary=`Equivalente: ${(value*5).toFixed(0)} UI de actividad. No redondear a jeringas automáticamente.`;break;
 }
 case 'conversion-morfina-oral-sc-iv':{
  if(!d('adult')||d('organ'))throw new Error('Población excluida o sin pauta oral estable.');
  value=d('route')===1?d('mg')/2:d('route')===2?d('mg')*2:d('route')===3?d('mg')/3:d('mg')*3;
  secondary=d('route')<=2?'Referencia Scottish Palliative Care: razón oral:SC 2:1. NO usar como orden de administración.':'Referencia NCI PDQ: razón oral:IV 3:1. NO usar como orden de administración.';break;
 }
 case 'rescate-opioides-dolor-irruptivo':{
  if(!d('adult')||d('organ'))throw new Error('Pauta estable o ausencia de factores de exclusión no confirmadas.');
  value=d('daily')/10;secondary=`Límite superior orientativo: ${(d('daily')/6).toFixed(2)} mg. Intervalo 1/10–1/6 de la pauta oral de 24 h, requiere prescripción independiente.`;break;
 }
 case 'profilaxis-antibiotica-quirurgica':{
  if(!d('prescribed'))throw new Error('No existe prescripción/protocolo local verificado.');
  const interval=d('class')===1?60:120;
  value=d('minutes')>=0&&d('minutes')<=interval?1:0;
  secondary=value?`Inicio dentro de la ventana general ASHP de ${interval} min.`:`Inicio fuera de la ventana ASHP de ${interval} min o posterior a incisión.`;break;
 }
 case 'algoritmo-acls-paro-cardiaco':{
  if(!d('adult'))throw new Error('Ritmo con pulso o paciente no adulto: no es el algoritmo de paro adulto.');
  value=d('rhythm')===1?1:0;secondary=value?'Rama de ritmos DESFIBRILABLES: VF/TV sin pulso. Consultar algoritmo completo.':'Rama NO DESFIBRILABLE: asistolia/AESP. Consultar algoritmo completo.';break;
 }
 case 'algoritmo-acls-bradicardias':{
  if(!d('adult'))throw new Error('Paciente sin pulso: usar algoritmo de paro, no bradicardia con pulso.');
  value=['hypotension','mental','shock','ischemia','heartfail'].some(k=>d(k)===1)?1:0;
  secondary=value?'Signos de compromiso informados: valoración y soporte urgentes conforme ACLS.':'Sin signos reportados de compromiso; evaluar causas reversibles, ECG y evolución.';
  if(d('hr')>=50)secondary+=' Frecuencia ≥50/min: corroborar si realmente es una bradiarritmia relevante.';break;
 }
 case 'algoritmo-acls-taquicardias':{
  if(!d('adult'))throw new Error('Paciente sin pulso: no es algoritmo de taquicardia con pulso.');
  const unstable=['hypotension','mental','shock','ischemia','heartfail'].some(k=>d(k)===1);
  value=unstable?1:d('qrs')>=120?2:0;
  secondary=unstable?'Compromiso informado; activar evaluación urgente de taquiarritmia con pulso.':d('qrs')>=120?'QRS ancho ≥120 ms, sin compromiso informado; consultar rama correspondiente.':'QRS estrecho <120 ms, sin compromiso informado; consultar rama correspondiente.';
  if(d('hr')<150)secondary+=' Frecuencia <150/min: valorar causa sin asumir que ritmo causa compromiso.';break;
 }
 default:throw new Error('Motor no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
