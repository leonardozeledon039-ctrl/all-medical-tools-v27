import type { Entry, ExpandedSpec, ExpandedAnswer } from './expandedV27';
/** Evidence-bound implementations for selected previously-blocked routes.
 * These are reference calculators, not clinical review or authorisation.
 * All scoring tools require qualified assessment of the source observations.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const pick=(key:string,label:string,items:[number,string][]):Entry=>({key,label,options:items.map(([value,label])=>({value,label}))});
const binary=(key:string,label:string)=>pick(key,label,[[0,'No'],[1,'Sí']]);
const yes=binary('verified','Evaluación profesional y población aplicable verificadas');
const spec=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const piersSource='https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1001589';
const fullSource='https://pmc.ncbi.nlm.nih.gov/articles/PMC7643272/';
const neonatalSource='https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2764196';
const gbiSource='https://pmc.ncbi.nlm.nih.gov/articles/PMC10092363/';
const finRows:[string,string,[number,string][]][]=[
 ['cry','Llanto agudo',[[0,'Ausente'],[2,'Excesivo'],[3,'Continuo']]],
 ['sleep','Sueño tras la alimentación',[[0,'≥3 horas'],[1,'2 a <3 h'],[2,'1 a <2 h'],[3,'<1 h']]],
 ['moro','Reflejo de Moro',[[0,'Normal'],[2,'Hiperactivo'],[3,'Marcadamente hiperactivo']]],
 ['tremor1','Temblor con estimulación',[[0,'No'],[1,'Leve'],[2,'Moderado / grave']]],
 ['tremor2','Temblor sin estimulación',[[0,'No'],[3,'Leve'],[4,'Moderado / grave']]],
 ['tone','Aumento de tono muscular',[[0,'No'],[2,'Sí']]],
 ['excoriation','Excoriación',[[0,'No'],[1,'Sí']]],
 ['myoclonic','Mioclonías',[[0,'No'],[3,'Sí']]],
 ['seizure','Convulsiones generalizadas',[[0,'No'],[5,'Sí']]],
 ['sweat','Sudoración',[[0,'No'],[1,'Sí']]],
 ['temp','Temperatura documentada',[[0,'<37,2 °C'],[1,'37,2–38,3 °C'],[2,'≥38,4 °C']]],
 ['yawn','Bostezos (>3 durante intervalo)',[[0,'No'],[1,'Sí']]],
 ['mottle','Moteado de piel',[[0,'No'],[1,'Sí']]],
 ['stuffy','Congestión nasal',[[0,'No'],[1,'Sí']]],
 ['sneeze','Estornudos (>3 en intervalo)',[[0,'No'],[1,'Sí']]],
 ['flare','Aleteo nasal',[[0,'No'],[2,'Sí']]],
 ['rr','Frecuencia respiratoria',[[0,'≤60/min'],[1,'>60/min sin retracciones'],[2,'>60/min con retracciones']]],
 ['suck','Succión excesiva',[[0,'No'],[1,'Sí']]],
 ['feed','Dificultad para alimentarse',[[0,'No'],[2,'Sí']]],
 ['vomit','Regurgitación / vómito',[[0,'No'],[2,'Regurgitación'],[3,'Vómito en proyectil']]],
 ['stool','Heces',[[0,'Normales'],[2,'Blandas'],[3,'Acuosas']]],
];
export const RECOVERED_V27_BA:Record<string,ExpandedSpec>={
  'modelo-minipiers-preeclampsia':spec('modelo-minipiers-preeclampsia',[
    yes,n('gest','Edad gestacional al ingreso','semanas',20,42),n('sbp','Presión sistólica medida','mmHg',80,240),
    binary('multip','Multípara'),pick('protein','Proteinuria con tira reactiva',[[0,'Negativa o +'],[2,'2+'],[3,'3+'],[4,'4+']]),
    binary('bleed','Sangrado vaginal y dolor abdominal'),binary('head','Cefalea o cambios visuales'),binary('chest','Dolor torácico o disnea')],
    'miniPIERS 2014: logit(p)=−5,77−0,298·multip−1,07·ln(sem gest)+1,34·ln(PAS)−0,218·I(proteína=2+)+0,424·I(3+)+0,512·I(4+)+1,18·sangrado/dolor+0,422·cefalea/visión+0,847·tórax/disnea.',
    '% riesgo modelado',''+piersSource,'Modelo original de enfermedad hipertensiva gestacional, riesgo de resultado materno adverso en 48 h. Coeficientes redondeados, sin recalibración. NO decide hospitalización ni parto; no se aplica fuera de la población de estudio.'),
  'modelo-fullpiers-preeclampsia':spec('modelo-fullpiers-preeclampsia',[
    yes,n('gest','Edad gestacional','semanas',20,42),binary('chest','Dolor torácico o disnea'),
    n('cr','Creatinina','µmol/L',20,800),n('plate','Plaquetas','10⁹/L',10,700),n('ast','AST','U/L',5,1500),n('spo2','Saturación medida SpO₂','%',50,100)],
    'fullPIERS original: logit(p)=2,68−0,0541·gest+1,23·chest−0,0271·Cr+0,207·plaquetas+0,0000400·plaquetas²+0,0101·AST−0,00000305·AST²+0,000250·Cr·plaquetas−0,0000699·plaquetas·AST−0,00256·plaquetas·SpO₂.',
    '% riesgo modelado',fullSource,'Modelo original fullPIERS para complicaciones maternas dentro de 48 h en preeclampsia; variables y unidades estrictas. No imputar SpO₂ ausente; no sustituir AST por ALT. Solo interpretación especializada.'),
  'adrenalina-rcp-pediatrica':spec('adrenalina-rcp-pediatrica',[
    yes,pick('context','Contexto del protocolo',[[1,'RCP pediátrica (no reanimación del recién nacido)']]),
    pick('route','Vía comprobada',[[1,'IV o intraósea']]),n('weight','Peso','kg',1,150),
    pick('strength','Presentación verificada',[[1,'Epinefrina 0,1 mg/mL']])],
    'AHA PALS 2025: epinefrina IV/IO 0,01 mg/kg (máx. 1 mg); volumen = mg / 0,1 mg/mL. Solo concentración verificada.',
    'mL a concentración 0,1 mg/mL','https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-CA-250123.pdf?sc_lang=es',
    'EMERGENCIA: No usar para reanimación neonatal, anafilaxia ni por vía intramuscular. Solo en equipo entrenado con protocolo PALS 2025 y doble verificación de concentración. Nunca administrar sin identificar ritmo y contexto.'),
  'azul-metileno-metahemoglobinemia':spec('azul-metileno-metahemoglobinemia',[
    yes,n('weight','Peso','kg',1,250),binary('acquired','Metahemoglobinemia adquirida confirmada por cooximetría'),
    binary('g6pd','Deficiencia de G6PD conocida'),binary('serotonin','Uso de agentes serotoninérgicos u opioides concomitantes'),
    binary('hypersensitivity','Hipersensibilidad a azul de metileno conocida'),pick('label','Concentración en ficha comprobada',[[5,'5 mg/mL']])],
    'Etiqueta DailyMed: 1 mg/kg IV; volumen (mL) = peso (kg) ×1 (mg/kg) / 5 (mg/mL). Solo dosis inicial de presentación confirmada.',
    'mL (solución de 5 mg/mL)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eb87d31c-3a8e-4089-9693-20bc17279650',
    'Tratamiento de urgencia. Contraindicado si G6PD o hipersensibilidad; interacción serotoninérgica potencialmente mortal; no automatiza repetición, infusión ni decisiones clínicas.'),
  'dosis-factor-viii-ix-hemofilia':spec('dosis-factor-viii-ix-hemofilia',[
    yes,pick('product','Producto y factor específico',[[1,'FVIII Novoeight (ficha específica)'],[2,'FIX BeneFIX (ficha específica)']]),
    n('age','Edad','años',0,100),
    n('weight','Peso','kg',2,250),n('baseline','Actividad basal del factor seleccionado','IU/dL',0,100),
    n('target','Actividad objetivo confirmada por hematología','IU/dL',1,100),
    binary('inhibitor','Inhibidor del factor seleccionado conocido')],
    'Fórmula específica: Novoeight FVIII: peso × incremento deseado ×0,5. BeneFIX FIX: peso × incremento deseado ×1,3 (≥12 años) o ×1,4 (<12 años), según etiquetas estadounidenses.',
    'UI estimadas del producto identificado','https://www.fda.gov/media/119099/download',
    'Solo para los productos indicados, sin inhibidores. BeneFIX (FIX) según ficha https://www.pfizermedical.com/benefix/dosage-admin. Ambos requieren control de niveles, recuperación individual, presentación, sangrado y hematología. NO extrapolar a otros concentrados o formas de semivida extendida. No es una orden.'),
  'requerimientos-electrolitos-pediatricos':spec('requerimientos-electrolitos-pediatricos',[
    yes,pick('age','Paciente',[[1,'Niño >28 días (no neonato)']]),n('weight','Peso actual','kg',1,80),
    n('sodium','Concentración de sodio en fluido prescrito','mmol/L',0,154),
    n('potassium','Concentración de potasio en fluido prescrito','mmol/L',0,40),
    binary('stable','Estable y elegible para cálculo de mantenimiento estándar')],
    'NICE NG29 Holliday–Segar: líquidos de mantenimiento = 100 mL/kg para 0–10 kg +50 para 10–20 kg +20 para >20 kg. Na (mmol/día) = volumen(L/día) × [Na] prescrita. Calcula aporte, no necesidad individual.',
    'mmol Na en volumen teórico diario','https://www.nice.org.uk/guidance/ng29/chapter/recommendations',
    'No prescribe electrolitos ni volumen: solo aporte nominal en fluido de concentración conocida. Revaluar en enfermedad crítica, fallo renal, neonatos, deshidratación, ADH elevada. Consultar potasio plasmático y función renal antes de administrar K.'),
  'score-finnegan-abstinencia-neonatal':spec('score-finnegan-abstinencia-neonatal',[
    yes,...finRows.map(([key,label,options])=>pick(key,label,options))],
    'Suma de 21 signos ponderados de la versión original Finnegan, según la tabla reproducida en JAMA Network Open 2020. Cada signo utiliza su propio valor ordinal.',
    'puntos Finnegan',neonatalSource,
    'No diagnostica por sí sola abstinencia neonatal ni indica fármacos. Los protocolos han evolucionado e incluyen enfoque Eat-Sleep-Console. Requiere personal neonatal entrenado, intervalo de valoración definido y reevaluación.'),
  'glasgow-benefit-score-audifonos':spec('glasgow-benefit-score-audifonos',[
    yes,...Array.from({length:18},(_,i)=>n('i'+(i+1),'Puntuación codificada del ítem '+(i+1)+' del GBI oficial','1–5',1,5))],
    'Glasgow Benefit Inventory clásico de 18 ítems: [(sumatoria de puntuaciones/18) −3] ×50. Respuestas previamente codificadas según instrumento original, incluido sentido de ítems inversos.',
    'puntos GBI (−100 a +100)',gbiSource,
    'No reproduce las preguntas del cuestionario. Debe emplearse el formulario auténtico autorizado y su guía de codificación; algunas preguntas están invertidas. Este motor calcula únicamente el total una vez codificado.'),
  'equivalencia-benzodiacepinas-diazepam':spec('equivalencia-benzodiacepinas-diazepam',[
    yes,pick('drug','Benzodiacepina ORAL documentada',[[1,'Lorazepam'],[2,'Alprazolam'],[3,'Clonazepam'],[4,'Oxazepam'],[5,'Temazepam']]),
    n('dose','Dosis oral documentada del fármaco','mg',0.01,60),binary('switch','Se pretende usar el número para cambio automático de tratamiento')],
    'NHS SPS 2025: equivalente aproximado diazepam 5 mg para: lorazepam 0,5 mg; alprazolam 0,25 mg; clonazepam 0,25 mg; oxazepam 10 mg; temazepam 10 mg.',
    'mg diazepam equivalentes APROXIMADOS','https://sps.nhs.uk/articles/oral-benzodiazepines-and-choosing-equivalent-doses/',
    'Solo comparación orientativa oral de exposiciones, nunca prescripción, sustitución, retirada ni pauta de reducción. Equivalencia inexacta y depende de edad, farmacocinética, dependencia y situación clínica.'),
  'score-clarke-hipoglucemia-no-percibida':spec('score-clarke-hipoglucemia-no-percibida',[
    yes,...Array.from({length:7},(_,i)=>binary('r'+(i+1),'Dominio ya puntuado '+(i+1)+' del cuestionario Clarke autorizado (R=1; A=0)'))],
    'Clarke original (7 decisiones puntuadas de 8 preguntas): suma de clasificaciones R (conciencia disminuida) de instrumento oficial previamente codificado.',
    'puntos Clarke (0–7)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7336879/',
    'No reproduce ni administra el cuestionario original. El clínico debe puntuar los 8 ítems en el instrumento oficial, incluidos ítems combinados, ANTES de introducir 7 valores A/R. ≥4 sugiere conciencia alterada; no reemplaza valoración profesional.'),
  'escala-panss-esquizofrenia-resumen':spec('escala-panss-esquizofrenia-resumen',[
    yes,...Array.from({length:7},(_,i)=>n('p'+(i+1),'Dominio positivo P'+(i+1)+' ya evaluado','1–7',1,7)),
    ...Array.from({length:7},(_,i)=>n('n'+(i+1),'Dominio negativo N'+(i+1)+' ya evaluado','1–7',1,7)),
    ...Array.from({length:16},(_,i)=>n('g'+(i+1),'Psicopatología general G'+(i+1)+' ya evaluada','1–7',1,7))],
    'PANSS clásico: 7 positivos + 7 negativos + 16 generales (30 ítems de 1–7), total entre 30 y 210.',
    'puntos PANSS','https://www.accessdata.fda.gov/drugsatfda_docs/nda/2013/202971Orig1s000Lbl.pdf',
    'Solo agrega puntuaciones de una administración autorizada efectuada por clínico entrenado. No incluye preguntas ni instrucciones oficiales y no diagnostica ni genera un plan terapéutico.'),
  'escala-ansiedad-social-liebowitz-lsas':spec('escala-ansiedad-social-liebowitz-lsas',[
    yes,...Array.from({length:24},(_,i)=>n('f'+(i+1),'Ítem LSAS '+(i+1)+' — miedo ya puntuado','0–3',0,3)),
    ...Array.from({length:24},(_,i)=>n('a'+(i+1),'Ítem LSAS '+(i+1)+' — evitación ya puntuada','0–3',0,3))],
    'LSAS: 24 ítems de miedo (0–3) + 24 de evitación (0–3); total 0–144. Solo puntuación de respuestas oficiales.',
    'puntos LSAS','https://pmc.ncbi.nlm.nih.gov/articles/PMC6733666/',
    'No incluye ni reproduce las 24 situaciones del instrumento. Requiere cuestionario auténtico autorizado, evaluación clínica e interpretación profesional. No diagnostica trastorno de ansiedad social.'),
  'escala-dts-estres-postraumatico':spec('escala-dts-estres-postraumatico',[
    yes,...Array.from({length:17},(_,i)=>n('f'+(i+1),'Síntoma DTS '+(i+1)+' — frecuencia oficial','0–4',0,4)),
    ...Array.from({length:17},(_,i)=>n('s'+(i+1),'Síntoma DTS '+(i+1)+' — gravedad oficial','0–4',0,4))],
    'Davidson Trauma Scale (DSM-IV): sumatoria de frecuencia y gravedad en 17 ítems, 0–136.',
    'puntos DTS','https://pmc.ncbi.nlm.nih.gov/articles/PMC5399537/',
    'Motor de suma tras usar el formulario original y puntuarlo externamente. La DTS original se fundamenta en DSM-IV; no equivale por sí sola a diagnóstico DSM-5 ni evaluación de seguridad.'),
  'escala-impulsividad-barratt-bis11':spec('escala-impulsividad-barratt-bis11',[
    yes,...Array.from({length:30},(_,i)=>n('i'+(i+1),'BIS-11 respuesta original ítem '+(i+1)+' (antes de inversión)','1–4',1,4))],
    'BIS-11 (Patton 1995): total 30 ítems 1–4; invertir 1,7,8,9,10,12,13,14,15,20,29,30 como 5−respuesta antes de sumar.',
    'puntos BIS-11 (30–120)','https://www.impulsivity.org/bis-11/bis-11-administration-and-scoring/',
    'Solo calcula el total del BIS-11 ORIGINAL de 30 ítems, NO BIS-11A. No reproduce frases del instrumento. Respetar permisos, versión y escalas de subdominio. No es diagnóstico.'),
  'mmse-folstein-cognitivo':spec('mmse-folstein-cognitivo',[
    yes,n('time','Orientación temporal ya evaluada','0–5',0,5),n('place','Orientación espacial ya evaluada','0–5',0,5),
    n('register','Registro de palabras','0–3',0,3),n('attention','Atención/cálculo','0–5',0,5),
    n('recall','Evocación diferida','0–3',0,3),n('language','Lenguaje/praxias','0–9',0,9)],
    'MMSE: orientación temporal (5) + orientación espacial (5) + registro (3) + atención (5) + recuerdo (3) + lenguaje/praxias (9). Suma total 0–30.',
    'puntos MMSE (0–30)','https://www.ncbi.nlm.nih.gov/books/NBK553159/',
    'Calcula solamente puntuaciones PARCIALES obtenidas mediante un formulario MMSE con licencia. No reproduce ítems ni convierte a diagnóstico de demencia. Depende de educación, idioma, cultura y edad.'),

};
export function calculateRecoveredV27BA(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_BA[slug]; if(!cfg)throw Error('Motor BA desconocido');
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x) || (f.options ? !f.options.some(o=>o.value===x):(x<(f.min??-Infinity)||x>(f.max??Infinity))))throw Error('Valor no válido: '+f.label);}
 const d=(key:string)=>data[key];
 if(d('verified')!==1)throw Error('Requiere evaluación profesional y verificación de población');
 const ordinalSlugs=new Set(['score-finnegan-abstinencia-neonatal','glasgow-benefit-score-audifonos','score-clarke-hipoglucemia-no-percibida','escala-panss-esquizofrenia-resumen','escala-ansiedad-social-liebowitz-lsas','escala-dts-estres-postraumatico','escala-impulsividad-barratt-bis11','mmse-folstein-cognitivo']);
 if(ordinalSlugs.has(slug))for(const f of cfg.inputs){if(!Number.isInteger(d(f.key)))throw Error('La puntuación debe ser un número entero: '+f.key);}
 let value:number,secondary:string|undefined;
 switch(slug){
  case 'modelo-minipiers-preeclampsia':{
   const pr=d('protein');const logit=-5.77-.298*d('multip')-1.07*Math.log(d('gest'))+1.34*Math.log(d('sbp'))-.218*Number(pr===2)+.424*Number(pr===3)+.512*Number(pr===4)+1.18*d('bleed')+.422*d('head')+.847*d('chest');
   value=100/(1+Math.exp(-logit));secondary='Probabilidad modelada de desenlace materno adverso en 48 h; no es diagnóstico ni protocolo de parto.';break;
  }
  case 'modelo-fullpiers-preeclampsia':{
   const ga=d('gest'),cp=d('chest'),cr=d('cr'),pl=d('plate'),ast=d('ast'),o=d('spo2');
   const logit=2.68-.0541*ga+1.23*cp-.0271*cr+.207*pl+.00004*pl*pl+.0101*ast-.00000305*ast*ast+.00025*cr*pl-.0000699*pl*ast-.00256*pl*o;
   value=100/(1+Math.exp(-logit));secondary='Riesgo modelado a 48 h. Revisar calibración local, no decidir parto automáticamente.';break;
  }
  case 'adrenalina-rcp-pediatrica':{const mg=Math.min(d('weight')*.01,1);value=mg/.1;secondary=`Dosis etiquetada PALS: ${mg.toFixed(3)} mg IV/IO. Verificar dilución antes de administrar.`;break;}
  case 'azul-metileno-metahemoglobinemia':{
   if(d('acquired')!==1 || d('g6pd')!==0 || d('serotonin')!==0 || d('hypersensitivity')!==0)throw Error('Contexto ausente o contraindicación/interacción de alto riesgo. No calcular.');
   const mg=d('weight');value=mg/5;secondary=`Equivale a ${mg.toFixed(2)} mg. Confirmar etiqueta, vía y monitorización toxicológica.`;break;}
  case 'dosis-factor-viii-ix-hemofilia':{
   if(d('inhibitor')!==0)throw Error('Inhibidor FVIII: requiere protocolo especializado');
   const rise=d('target')-d('baseline');if(rise<=0)throw Error('Objetivo debe superar actividad basal.');
   const factor=d('product')===1?.5:d('age')<12?1.4:1.3;value=d('weight')*rise*factor;secondary=d('product')===1?'Estimación específica FVIII Novoeight. Requiere seguimiento de actividad FVIII.':'Estimación específica FIX BeneFIX para '+(d('age')<12?'<12':'≥12')+' años. Requiere seguimiento de actividad FIX.';break;}
  case 'requerimientos-electrolitos-pediatricos':{
   if(d('stable')!==1)throw Error('Fuera del mantenimiento pediátrico estándar');
   const kg=d('weight');const ml=100*Math.min(kg,10)+50*Math.min(Math.max(kg-10,0),10)+20*Math.max(0,kg-20);
   value=ml/1000*d('sodium');secondary=`Volumen de mantenimiento teórico: ${ml.toFixed(1)} mL/día; aporte K en ese volumen: ${(ml/1000*d('potassium')).toFixed(2)} mmol/día. NO equivale a requerimientos individuales.`;break;}
  case 'score-finnegan-abstinencia-neonatal':{
   value=finRows.reduce((s,[key])=>s+d(key),0);secondary='Puntaje descriptivo neonatal de 21 signos. No convertir automáticamente en una orden de medicación.';break;}
  case 'glasgow-benefit-score-audifonos':{
   value=(Array.from({length:18},(_,i)=>d('i'+(i+1))).reduce((a,b)=>a+b,0)/18-3)*50;
   secondary='Cambio de calidad de vida autoevaluado de −100 a +100. Requiere puntuación codificada previamente.';break;}
  case 'equivalencia-benzodiacepinas-diazepam':{
   if(d('switch')!==0)throw Error('No se permite cálculo dirigido a cambio automático de benzodiacepinas.');
   const ref=[0,.5,.25,.25,10,10][d('drug')];value=d('dose')*5/ref;secondary='Equivalencia aproximada de referencia, NO dosis intercambiable ni autorización de conversión.';break;}
  case 'score-clarke-hipoglucemia-no-percibida':{
   value=Array.from({length:7},(_,i)=>d('r'+(i+1))).reduce((a,b)=>a+b,0);secondary=value>=4?'≥4: cribado compatible con conciencia reducida, confirmar clínicamente.':'<4: no excluye problemas de percepción o riesgo de hipoglucemia.';break;}
  case 'escala-panss-esquizofrenia-resumen':{
   const sums=(prefix:string,ct:number)=>Array.from({length:ct},(_,i)=>d(prefix+(i+1))).reduce((a,b)=>a+b,0);
   const p=sums('p',7),n=sums('n',7),g=sums('g',16);value=p+n+g;secondary=`Positivos: ${p}/49 · Negativos: ${n}/49 · Generales: ${g}/112. Solo administración evaluada externamente.`;break;}
  case 'escala-ansiedad-social-liebowitz-lsas':{
   const f=Array.from({length:24},(_,i)=>d('f'+(i+1))).reduce((a,b)=>a+b,0),a=Array.from({length:24},(_,i)=>d('a'+(i+1))).reduce((x,y)=>x+y,0);
   value=f+a;secondary=`Miedo: ${f}/72 · Evitación: ${a}/72. No diagnostica.`;break;}
  case 'escala-dts-estres-postraumatico':{
   const f=Array.from({length:17},(_,i)=>d('f'+(i+1))).reduce((a,b)=>a+b,0),a=Array.from({length:17},(_,i)=>d('s'+(i+1))).reduce((x,y)=>x+y,0);
   value=f+a;secondary=`Frecuencia: ${f}/68 · Gravedad: ${a}/68. Versión DSM-IV.`;break;}
  case 'escala-impulsividad-barratt-bis11':{
   const rev=new Set([1,7,8,9,10,12,13,14,15,20,29,30]);
   value=Array.from({length:30},(_,i)=>rev.has(i+1)?5-d('i'+(i+1)):d('i'+(i+1))).reduce((a,b)=>a+b,0);
   secondary='Inversiones oficiales aplicadas. Total BIS-11, no BIS-11A; sin interpretación clínica automatizada.';break;}
  case 'mmse-folstein-cognitivo':{
   value=d('time')+d('place')+d('register')+d('attention')+d('recall')+d('language');
   secondary='Suma de dominios de un MMSE ya realizado con formulario autorizado; NO diagnostica demencia.';break;}
  default: throw Error('Motor BA no implementado');
 }
 if(!Number.isFinite(value))throw Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
