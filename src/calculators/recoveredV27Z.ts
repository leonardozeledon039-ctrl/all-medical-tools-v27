import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-Z: rules, clinical descriptors and measurements. Not independent clinical validation. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,values:{value:number;label:string}[]):Entry=>({key,label,options:values});
const yn=(key:string,label:string)=>opt(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const grades=(key:string,label:string,entries:string[],base=0)=>opt(key,label,entries.map((v,i)=>({value:i+base,label:`${i+base}: ${v}`})));
const warning='Solo apoyo formativo para profesionales. No confirma diagnósticos, decisiones de imagen, triaje ni tratamiento. Requiere revisión clínica independiente.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note=warning):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
export const RECOVERED_V27_Z:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('criterios-roma-iv-intestino-irritable',[
  n('pain','Días por semana con dolor abdominal (promedio últimos 3 meses)','días/semana',0,7),
  n('months','Meses desde el inicio de síntomas','meses',0,120),
  yn('defecation','Dolor relacionado con defecación'),yn('frequency','Dolor asociado con cambio de frecuencia de heces'),yn('appearance','Dolor asociado con cambio de forma de heces')],
  'Roma IV adulto: dolor ≥1 día/semana en últimos 3 meses, comienzo ≥6 meses y ≥2 de 3 asociaciones','criterios (1=sí)',
  'https://theromefoundation.org/rome-iv/rome-iv-criteria/',warning+' La exclusión de causas orgánicas y signos de alarma se realiza externamente.'),
 mk('clasificacion-los-angeles-esofagitis',[grades('grade','Peor hallazgo endoscópico erosivo',[ 'Sin erosiones observadas','A: rotura mucosa ≤5 mm, sin continuidad entre pliegues','B: rotura >5 mm, sin continuidad entre pliegues','C: continua entre pliegues, <75% de circunferencia','D: ≥75% de circunferencia'])],
 'Los Ángeles: asignación A–D de la peor lesión erosiva visible (0 = sin rotura mucosa)','grado categórico 0–4',
 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3423514/',warning+' No clasificar por síntomas aislados ni esófago no erosivo.'),
 mk('criterios-pbe-peritonitis-bacteriana',[n('pmn','Neutrófilos absolutos en líquido ascítico','células/mm³',0,100000)],
 'Criterio analítico: PMN en ascitis ≥250 células/mm³; verificar etiología, cultivos y diagnósticos alternativos','criterio (1=sí)',
 'https://aasldpubs.onlinelibrary.wiley.com/doi/full/10.1002/hep.31884',warning+' Una cifra baja no excluye infección en todos los contextos; no prescribe antibióticos.'),
 mk('score-four-coma-uci',[
  grades('eyes','Respuesta ocular',[ 'Sin apertura al dolor','Abre al dolor','Abre a voz fuerte','Abiertos, sin seguimiento','Sigue con la mirada o parpadea a orden']),
  grades('motor','Respuesta motora',[ 'Sin respuesta / mioclonía generalizada','Extensión al dolor','Flexión al dolor','Localiza dolor','Señal con mano a orden']),
  grades('brainstem','Reflejos de tronco cerebral',[ 'Pupilar, corneal y tusígeno ausentes','Pupilar y corneal ausentes; tusígeno presente','Ausencia de pupilar o corneal','Una pupila fija y dilatada','Reflejos pupilares y corneales presentes']),
  grades('breathing','Patrón respiratorio',[ 'Apnea o respira a frecuencia del ventilador','Respira sobre la frecuencia del ventilador','No intubado: respiración irregular','No intubado: Cheyne–Stokes','No intubado: respiración regular'])],
  'FOUR = ocular (0–4) + motor (0–4) + tronco (0–4) + respiración (0–4)','puntos (0–16)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9639022/',warning+' Evaluación por personal entrenado; no inferir muerte encefálica a partir de puntuación.'),
 mk('glasgow-pediatrico-tce',[
  grades('eye','Apertura ocular',[ 'No abre','Al dolor','A voz/sonido','Espontánea'],1),
  grades('verbal','Respuesta verbal según desarrollo',[ 'Ninguna','Sonidos incomprensibles / quejido','Llanto inapropiado / palabras inadecuadas','Llanto consolable / vocaliza','Balbuceo/sonrisa/apropiada a edad'],1),
  grades('motor','Mejor respuesta motora según desarrollo',[ 'Ninguna','Extensión anormal','Flexión anormal','Retirada al dolor','Localiza estímulo','Movimiento espontáneo / obedece según edad'],1)],
  'GCS pediátrico = respuesta ocular 1–4 + verbal 1–5 + motora 1–6','puntos (3–15)',
  'https://www.glasgowcomascale.org/faq/',warning+' Los descriptores verbales y motores deben ajustarse al desarrollo. Registrar E/V/M; una respuesta no evaluable no puede puntuarse.'),
 mk('reglas-ottawa-tobillo-pie',[
  yn('anklePain','Dolor en zona maleolar'),yn('midfootPain','Dolor en mediopié'),
  yn('lat','Dolor óseo en borde posterior/punta maléolo lateral (6 cm distales)'),yn('med','Dolor óseo en borde posterior/punta maléolo medial (6 cm distales)'),
  yn('nav','Dolor óseo en navicular'),yn('met','Dolor óseo en base del 5.º metatarsiano'),yn('walk','Incapacidad de 4 pasos inmediatamente y en la evaluación')],
  'Ottawa: tobillo = dolor maleolar y (dolor óseo malleolar o sin 4 pasos); pie = dolor mediopié y (navicular, 5.º metatarsiano o sin 4 pasos)','regla positiva (1=sí)',
  'https://www.healthcare.uiowa.edu/familymedicine/fpinfo/rules.htm',warning+' No aplicar con deformidad grave, múltiples lesiones, alteraciones sensitivas o escenarios no validados.'),
 mk('regla-ottawa-rodilla',[
  n('age','Edad','años',5,110),yn('fib','Dolor óseo en cabeza de peroné'),yn('pat','Dolor aislado en rótula'),yn('flex','No puede flexionar rodilla 90°'),yn('walk','Incapacidad de 4 pasos inmediatamente y en evaluación')],
  'Ottawa rodilla: edad ≥55 o dolor cabeza peroné o dolor aislado rótula o flexión <90° o incapacidad de 4 pasos','regla positiva (1=sí)',
  'https://www.aafp.org/afp/1999/1201/p2599',warning+' Regla para trauma agudo; no sustituye valoración de fractura ni decide por sí sola imagen.'),
 mk('criterios-pittsburgh-rodilla',[
  yn('mechanism','Lesión por caída o traumatismo contuso'),n('age','Edad','años',1,110),yn('walk','Incapacidad de 4 pasos en urgencias')],
  'Pittsburgh: solo trauma contuso/caída; positivo si edad <12 o >50 o sin 4 pasos','regla positiva (1=sí)',
  'https://www.aafp.org/afp/1999/1201/p2599',warning+' Fuera de trauma contuso o caída, la regla NO es aplicable.'),
 mk('regla-ottawa-cefalea-hsa',[
  yn('eligible','Paciente alerta >15 años, cefalea intensa atraumática nueva con pico ≤1 h y sin exclusiones'),
  n('age','Edad','años',16,110),yn('neck','Dolor o rigidez de cuello'),yn('loss','Pérdida de conciencia presenciada'),yn('exercise','Inicio durante esfuerzo'),yn('thunder','Cefalea en trueno (pico inmediato)'),yn('flex','Limitación de flexión cervical')],
  'Ottawa HSA: en población estrictamente elegible, positiva si ≥1 de 6 indicadores','regla positiva (1=sí)',
  'https://jamanetwork.com/journals/jama/fullarticle/1741823',warning+' No aplicar con déficit neurológico nuevo, aneurisma/HSA previos, tumor cerebral o cefaleas similares recurrentes; si no cumple elegibilidad se bloquea.'),
 mk('escala-rankin-modificada-mrs',[grades('grade','Dependencia funcional observada',[ 'Sin síntomas','Síntomas sin discapacidad significativa','Discapacidad leve: asuntos propios sin ayuda','Moderada: requiere ayuda, camina sin ayuda','Moderadamente grave: no camina ni se atiende sin ayuda','Grave: encamado, incontinente, cuidados constantes','Fallecido'])],
  'mRS: asignación de grado clínico 0–6 según discapacidad funcional','grado (0–6)',
  'https://www.ncbi.nlm.nih.gov/books/NBK580624/table/Ch6-t0001/',warning+' Clasificación por observación clínica; no calcula pronóstico individual.'),
 mk('escala-hunt-hess-hsa',[grades('grade','Exploración en HSA',[ 'Sin HSA diagnosticada (no clasificar)','I: cefalea leve/rigidez mínima','II: cefalea intensa/rigidez nucal sin déficit salvo parálisis craneal','III: somnolencia/confusión o déficit focal leve','IV: estupor y hemiparesia moderada o grave','V: coma profundo/rigidez de descerebración'])],
  'Hunt–Hess: asignación de grado I–V a HSA confirmada','grado (1–5)',
  'https://www.aafp.org/afp/2023/1000/nontraumatic-sah-ruptured-intracranial-aneurysm',warning+' Requiere hemorragia subaracnoidea confirmada y examen neurológico experto.'),
 mk('escala-fisher-modificada-claassen',[
  opt('blood','Sangre subaracnoidea en TC',[{value:0,label:'No hay HSA'},{value:1,label:'Delgada (<1 mm)'},{value:2,label:'Gruesa (>1 mm)'}]),yn('ivh','Hemorragia intraventricular')],
  'Fisher modificada: 0 ninguna; 1 fina sin HIV; 2 fina con HIV; 3 gruesa sin HIV; 4 gruesa con HIV','grado (0–4)',
  'https://cde.nlm.nih.gov/deView?tinyId=g2T3x6vuCpc',warning+' No interpretar grado 0 con hemorragia intraventricular aislada; requiere TC interpretada.'),
 mk('escala-hughes-guillain-barre',[grades('grade','Estado funcional en síndrome de Guillain–Barré',[ 'Sano','Síntomas leves, capaz de correr','Camina al menos 5 m sin ayuda','Camina al menos 5 m con apoyo','Postrado en cama o silla','Requiere ventilación asistida','Fallecido'])],
  'Hughes/GBS disability: grado funcional 0–6','grado (0–6)',
  'https://onlinelibrary.wiley.com/doi/10.1111/jns.70064',warning+' La versión original de Hughes y sus modificaciones difieren ligeramente; documentar versión utilizada.'),
 mk('escala-hoehn-yahr-parkinson',[opt('stage','Estadio motor de Hoehn–Yahr (modificado)',[
  {value:0,label:'0: sin signos'},{value:1,label:'1: unilateral'},{value:1.5,label:'1,5: unilateral con axial'},{value:2,label:'2: bilateral sin problemas de equilibrio'},
  {value:2.5,label:'2,5: bilateral leve, se recupera al pull test'},{value:3,label:'3: inestabilidad postural, independencia'},{value:4,label:'4: limitación severa, puede permanecer en pie/caminar sin ayuda'},{value:5,label:'5: silla/encamado salvo ayuda'}])],
  'Hoehn–Yahr modificado: selección de estadio observacional','estadio 0–5',
  'https://www.parkinsons.va.gov/PARKINSONS/resources/HY.asp',warning+' Clasifica predominantemente discapacidad motora; no representa todos los síntomas.'),
 mk('escala-gds-reisberg-alzheimer',[grades('stage','Etapa clínica GDS de Reisberg',[ 'Sin etapa 0 (seleccione 1–7)','1: sin deterioro','2: declive subjetivo leve','3: deterioro cognitivo leve','4: deterioro cognitivo moderado','5: deterioro moderadamente grave, necesita ayuda','6: deterioro grave, dependencia','7: deterioro muy grave'],0)],
  'GDS de Reisberg: asignación clínica de 7 etapas (1–7)','etapa (1–7)',
  'https://www.ncbi.nlm.nih.gov/books/NBK566126/table/Ch1-t0001/',warning+' Estadio asignado clínicamente; no prueba ni diagnostica Alzheimer.'),
 mk('clasificacion-mallampati-modificada',[grades('grade','Visualización orofaríngea',[ 'Sin observación (no válido)','I: pilares, paladar blando y úvula visibles','II: paladar blando, úvula parcialmente visible','III: solo paladar blando/base de úvula','IV: solo paladar duro'])],
  'Mallampati modificado: clase observacional I–IV','clase (1–4)',
  'https://www.ncbi.nlm.nih.gov/books/NBK585119/',warning+' Técnica estandarizada sentado, boca abierta y lengua afuera; por sí sola no predice intubación difícil.'),
 mk('clasificacion-cormack-lehane',[grades('grade','Vista laríngea durante laringoscopia directa',[ 'Sin laringoscopia (no válido)','I: glotis completa visible','II: glotis parcial visible','III: solo epiglotis visible','IV: no se observa epiglotis ni glotis'])],
  'Cormack–Lehane: descripción de la vista laringoscópica I–IV','grado (1–4)',
  'https://www.ncbi.nlm.nih.gov/books/NBK585119/',warning+' Solo clasifica una visualización laringoscópica real, no pronostica por exploración externa.'),
 mk('clasificacion-atlanta-pancreatitis',[
  opt('organ','Falla orgánica',[{value:0,label:'Ausente'},{value:1,label:'Transitoria (≤48 h)'},{value:2,label:'Persistente (>48 h)'}]),yn('complications','Complicaciones locales o sistémicas')],
  'Atlanta revisada: grave si falla orgánica persistente; moderadamente grave si falla transitoria o complicaciones; leve en ausencia de ambas','gravedad (1=leve, 2=moderada, 3=grave)',
  'https://doi.org/10.1136/gutjnl-2012-302779',warning+' Solo aplica en pancreatitis aguda diagnosticada y requiere evaluación dinámica.'),
 mk('indice-srivastava-microcitosis',[
  n('mch','Hemoglobina corpuscular media (HCM)','pg',5,50),n('rbc','Eritrocitos','millones/µL',0.1,10)],
  'Índice de Srivastava = HCM (pg) / eritrocitos (10^6/µL)','índice',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC5760065/',warning+' Cribado de microcitosis; no diagnostica ferropenia ni talasemia, requiere ferritina/electroforesis según contexto.'),
 mk('indice-tiroxina-libre-fti',[
  n('t4','Tiroxina total (T4)','µg/dL',0.1,40),n('uptake','T3 uptake medido','%',1,100),n('normalUptake','T3 uptake de referencia del laboratorio','%',1,100)],
  'Índice T4 libre (FTI) = T4 total × (captación T3 medida / captación T3 de referencia)','FTI estimado',
  'https://www.ncbi.nlm.nih.gov/books/NBK249/',warning+' Índice histórico dependiente del ensayo y referencia; no sustituye T4 libre medida.'),
 mk('volumen-sanguineo-pediatrico',[
  n('kg','Peso','kg',0.3,100),opt('factor','Factor para estimación (mL/kg)',[
   {value:70,label:'70 mL/kg (niño mayor; escenario)'},{value:80,label:'80 mL/kg (lactante; escenario)'},{value:85,label:'85 mL/kg (neonato término; escenario)'},{value:90,label:'90 mL/kg (prematuro; escenario)'}])],
  'Volumen sanguíneo estimado = peso (kg) × factor fisiológico seleccionado (mL/kg)','mL',
  'https://www.ncbi.nlm.nih.gov/books/NBK499824/',warning+' Factor aproximado variable por edad, prematuridad, enfermedad y metodología; no prescribe transfusión.'),
 mk('grafico-lund-browder-quemados',[
  opt('ageBand','Banda de edad de la tabla Lund–Browder',[{value:0,label:'Hasta 1 año'},{value:1,label:'1–4 años'},{value:2,label:'5–9 años'},{value:3,label:'10–14 años'},{value:4,label:'15 años o mayor (tabla pediátrica)'}]),
  ...['head','neck','front','back','rightButtock','leftButtock','genital','rightUpperArm','leftUpperArm','rightLowerArm','leftLowerArm','rightHand','leftHand','rightThigh','leftThigh','rightLowerLeg','leftLowerLeg','rightFoot','leftFoot'].map((key)=>n(key,({head:'Cabeza',neck:'Cuello',front:'Tronco anterior',back:'Tronco posterior',rightButtock:'Glúteo derecho',leftButtock:'Glúteo izquierdo',genital:'Periné/genitales',rightUpperArm:'Brazo derecho',leftUpperArm:'Brazo izquierdo',rightLowerArm:'Antebrazo derecho',leftLowerArm:'Antebrazo izquierdo',rightHand:'Mano derecha',leftHand:'Mano izquierda',rightThigh:'Muslo derecho',leftThigh:'Muslo izquierdo',rightLowerLeg:'Pierna derecha',leftLowerLeg:'Pierna izquierda',rightFoot:'Pie derecho',leftFoot:'Pie izquierdo'} as Record<string,string>)[key]+' — proporción quemada de la región','0–100 %',0,100))],
  'Superficie quemada (%) = suma de (superficie total de cada región según edad × porcentaje de esa región quemado / 100)','% superficie corporal total',
  'https://www.hopkinsmedicine.org/-/media/files/allchildrens/clinical-pathways/burn-clinical-pathway-2_13_2026_final.pdf?openpdf=1',warning+' No incluir eritema aislado ni quemaduras epidérmicas superficiales. Edad y extensión deben ser verificadas por personal entrenado.'),
].map(x=>[x.slug,x]));

export function calculateRecoveredV27Z(slug:string,data:Record<string,number>):ExpandedAnswer{
 const spec=RECOVERED_V27_Z[slug];if(!spec)throw new Error('Motor Z desconocido');
 for(const f of spec.inputs){const x=data[f.key];if(!Number.isFinite(x)|| (f.min!==undefined&&x<f.min) || (f.max!==undefined&&x>f.max) || (f.options&&!f.options.some(o=>o.value===x)))throw new Error('Valor ausente o inválido: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string|undefined;
 switch(slug){
  case 'criterios-roma-iv-intestino-irritable':value=Number(x('pain')>=1&&x('months')>=6&&x('defecation')+x('frequency')+x('appearance')>=2);secondary=value?'Se satisface el patrón sintomático temporal declarado, no el diagnóstico':'No se satisface el patrón sintomático Roma IV declarado';break;
  case 'clasificacion-los-angeles-esofagitis':value=x('grade');secondary=['Sin erosiones según la entrada','Los Ángeles A','Los Ángeles B','Los Ángeles C','Los Ángeles D'][value];break;
  case 'criterios-pbe-peritonitis-bacteriana':value=Number(x('pmn')>=250);secondary=value?'Se alcanza el umbral analítico PMN ≥250':'PMN por debajo del umbral; requiere contexto clínico';break;
  case 'score-four-coma-uci':value=x('eyes')+x('motor')+x('brainstem')+x('breathing');secondary=`E${x('eyes')} M${x('motor')} B${x('brainstem')} R${x('breathing')}`;break;
  case 'glasgow-pediatrico-tce':value=x('eye')+x('verbal')+x('motor');secondary=`E${x('eye')} V${x('verbal')} M${x('motor')}`;break;
  case 'reglas-ottawa-tobillo-pie':{const a=!!x('anklePain')&&(!!x('lat')||!!x('med')||!!x('walk')),f=!!x('midfootPain')&&(!!x('nav')||!!x('met')||!!x('walk'));value=Number(a||f);secondary=`Regla de tobillo: ${a?'positiva':'no positiva'}; regla de pie: ${f?'positiva':'no positiva'}`;break;}
  case 'regla-ottawa-rodilla':value=Number(x('age')>=55||x('fib')===1||x('pat')===1||x('flex')===1||x('walk')===1);break;
  case 'criterios-pittsburgh-rodilla':if(!x('mechanism'))throw new Error('Regla Pittsburgh no aplicable: mecanismo distinto de caída o traumatismo contuso');value=Number(x('age')<12||x('age')>50||x('walk')===1);break;
  case 'regla-ottawa-cefalea-hsa':if(!x('eligible'))throw new Error('Fuera de la población de validación de la regla Ottawa HSA');value=Number(x('age')>=40||x('neck')===1||x('loss')===1||x('exercise')===1||x('thunder')===1||x('flex')===1);secondary=value?'Regla positiva: amerita valoración de HSA':'Regla negativa SOLO para población estrictamente elegible';break;
  case 'escala-rankin-modificada-mrs':case 'escala-hunt-hess-hsa':case 'escala-hughes-guillain-barre':case 'clasificacion-mallampati-modificada':case 'clasificacion-cormack-lehane':value=x('grade');if((slug==='escala-hunt-hess-hsa'||slug==='clasificacion-mallampati-modificada'||slug==='clasificacion-cormack-lehane')&&value===0)throw new Error('No existe observación válida para esta clasificación');break;
  case 'escala-hoehn-yahr-parkinson':value=x('stage');break;
  case 'escala-gds-reisberg-alzheimer':value=x('stage');if(value===0)throw new Error('Seleccione etapa GDS válida (1 a 7)');break;
  case 'escala-fisher-modificada-claassen':if(!x('blood')&&x('ivh'))throw new Error('Fisher modificada no representa HIV aislada sin HSA');value=x('blood')===0?0:x('blood')===1?(x('ivh')?2:1):(x('ivh')?4:3);break;
  case 'clasificacion-atlanta-pancreatitis':value=x('organ')===2?3:x('organ')===1||x('complications')?2:1;secondary=['','Leve','Moderadamente grave','Grave'][value];break;
  case 'indice-srivastava-microcitosis':value=x('mch')/x('rbc');break;
  case 'indice-tiroxina-libre-fti':value=x('t4')*x('uptake')/x('normalUptake');break;
  case 'volumen-sanguineo-pediatrico':value=x('kg')*x('factor');break;
  case 'grafico-lund-browder-quemados':{
   const a=x('ageBand');const areas:Record<string,number>={head:[19,17,13,11,9][a],neck:2,front:13,back:13,rightButtock:2.5,leftButtock:2.5,genital:1,rightUpperArm:4,leftUpperArm:4,rightLowerArm:3,leftLowerArm:3,rightHand:2.5,leftHand:2.5,rightThigh:[5.5,6.5,8,8.5,9][a],leftThigh:[5.5,6.5,8,8.5,9][a],rightLowerLeg:[5,5,5.5,6,6.5][a],leftLowerLeg:[5,5,5.5,6,6.5][a],rightFoot:3.5,leftFoot:3.5};
   value=Object.entries(areas).reduce((sum,[key,weight])=>sum+weight*x(key)/100,0);
   if(value>100.00000001)throw new Error('Superficie calculada supera 100%');break;
  }
  default:throw new Error('Motor Z sin implementación');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:spec.unit,secondary,note:spec.note};
}
