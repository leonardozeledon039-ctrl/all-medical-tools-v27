/** V27-B. Explicit, locally testable arithmetic and named category mappings.
 * These are NOT independently clinically validated and MUST NOT be interpreted as
 * discharge/treatment orders. Never assign a generic risk from these outputs.
 */
import type { Entry, ExpandedSpec, ExpandedAnswer } from './expandedV27';
const n=(key:string,label:string,unit='',min=0,max=1e6):Entry=>({key,label,unit,min,max});
const o=(key:string,label:string,choices:{value:number;label:string}[]):Entry=>({key,label,options:choices});
const values=(label:string,values:number[],names?:string[])=> values.map((value,i)=>({value,label:names?.[i]??String(value)}));
const range=(key:string,label:string,min:number,max:number):Entry=>o(key,label,values(label,Array.from({length:max-min+1},(_,i)=>i+min)));
const yes=(key:string,label:string):Entry=>o(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const s=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const refs={
 aldrete:'https://www.ncbi.nlm.nih.gov/books/NBK594237/table/article-155763.table2/',
 padss:'https://www.ncbi.nlm.nih.gov/books/NBK594237/table/article-155763.table3/',
 scorten:'https://www.msdmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/stevens-johnson-syndrome-sjs-and-toxic-epidermal-necrolysis-ten',
 painad:'https://www.ncbi.nlm.nih.gov/books/NBK610831/table/ptxi.tab5/',
 khorana:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7794203/',
 mgps:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7160506/',
 frail:'https://efrailty.hsl.harvard.edu/ToolFRAILScale.html',
 park:'https://www.ncbi.nlm.nih.gov/books/NBK459323/',
 statistics:'https://www.bmj.com/about-bmj/resources-readers/publications/statistics-square-one',
 pharmacokinetics:'https://www.ncbi.nlm.nih.gov/books/NBK557744/',
 palliative:'https://www.ncbi.nlm.nih.gov/books/NBK537153/',
 clinical:'https://www.ncbi.nlm.nih.gov/books/',
};
const choices02=(key:string,label:string)=>range(key,label,0,2);
const chooseScore=(labels:string[],prefix:string,min:number,max:number)=>labels.map((label,i)=>range(`${prefix}${i+1}`,label,min,max));
const withNumbers=(label:string,arr:number[])=>o(label,label,arr.map(i=>({value:i,label:String(i)})));
const caution='Solo cálculo o clasificación descriptiva; no establece por sí solo un diagnóstico, tratamiento o alta.';

export const RECOVERED_V27_B:Record<string,ExpandedSpec> = Object.fromEntries([
  s('score-aldrete-modificado-pacu',[
   choices02('activity','Actividad: 0 ninguna / 1 dos extremidades / 2 cuatro'),
   choices02('resp','Respiración: 0 apnea o ventilación / 1 limitada / 2 profunda y tos'),
   choices02('circulation','PA frente a basal: 0 ≥50% / 1 20–49% / 2 ≤20%'),
   choices02('conscious','Conciencia: 0 no responde / 1 responde al llamarlo / 2 despierto'),
   choices02('oxygen','Oxigenación: 0 SpO₂ <90% pese a O₂ / 1 requiere O₂ / 2 >92% aire')
  ],'Aldrete modificado = suma de 5 dominios (0–10)','puntos',refs.aldrete,'No autoriza el alta; requiere evaluación médica y criterios locales.'),
  s('score-padss-cirugia-ambulatoria',chooseScore(['Signos vitales: 0 fuera de 40%; 1 dentro de 20–40%; 2 dentro de 20%', 'Deambulación: 0 no puede; 1 requiere ayuda; 2 estable','Náuseas/vómitos: 0 graves; 1 moderados; 2 mínimos','Dolor: 0 severo; 1 moderado; 2 mínimo','Sangrado: 0 importante; 1 moderado; 2 mínimo'],'p',0,2),'PADSS (variante de 5 criterios) = suma (0–10)','puntos',refs.padss,'Algunas variantes contienen otros criterios. No usar puntuación aislada para dar alta.'),
  s('grados-hipertension-intraabdominal-wsacs',[n('iap','Presión intraabdominal medida','mmHg',0,80)],'WSACS: I 12–15, II 16–20, III 21–25, IV >25 mmHg','grado',refs.clinical,'Un valor aislado no confirma hipertensión intraabdominal sostenida.'),
  s('perdida-sanguinea-permisible-abl',[n('ebv','Volumen sanguíneo estimado','mL',100,20000),n('hbstart','Hemoglobina inicial','g/dL',1,25),n('hbmin','Hemoglobina mínima aceptada (definida por equipo)','g/dL',1,25)],'ABL = VSE × (Hb inicial − Hb mínima) / [(Hb inicial + Hb mínima)/2]','mL',refs.clinical,'Modelo aproximado; no determina transfusión ni tolerancia real a hemorragia.'),
  s('escala-ecog-performance-status',[range('ecog','Estado funcional ECOG observado',0,5)],'ECOG = categoría clínica elegida de 0 a 5','categoría',refs.palliative,'Registrar categoría solo tras observar y evaluar al paciente.'),
  s('escala-karnofsky-kps',[o('kps','Estado funcional Karnofsky',Array.from({length:11},(_,i)=>({value:i*10,label:`${i*10} %` })))],'KPS = puntuación categórica de 0–100 en intervalos de 10','%',refs.palliative,'Seleccionar según descriptores oficiales; no convertir directamente desde ECOG.'),
  s('score-khorana-trombosis-cancer',[o('site','Localización del tumor',[{value:0,label:'Otra localización'},{value:1,label:'Pulmón, linfoma, ginecológico, vejiga o testículo'},{value:2,label:'Estómago o páncreas'}]),n('platelets','Plaquetas previas a quimioterapia','10⁹/L',0,3000),n('hb','Hemoglobina','g/dL',0,25),yes('esa','Uso de factor estimulante eritropoyético'),n('wbc','Leucocitos previos a quimioterapia','10⁹/L',0,300),n('bmi','IMC','kg/m²',10,100)],'Khorana = 0–2 sitio + 1 si plaquetas ≥350 + 1 si Hb <10 o ESA + 1 si leucocitos >11 + 1 si IMC ≥35','puntos',refs.khorana,'Validado para riesgo de ETV en pacientes oncológicos ambulatorios antes de quimioterapia; no prescribe profilaxis.'),
  s('score-mgps-inflamacion-cancer',[n('crp','Proteína C reactiva','mg/L',0,1000),n('albumin','Albúmina','g/L',0,70)],'mGPS: PCR ≤10 →0; PCR >10 y albúmina ≥35 →1; PCR >10 y albúmina <35 →2','puntos',refs.mgps,caution),
  s('escala-painad-dolor-demencia',chooseScore(['Respiración independiente de vocalización','Vocalización negativa','Expresión facial','Lenguaje corporal','Consolabilidad'],'q',0,2),'PAINAD = 5 dominios de 0–2; total 0–10','puntos',refs.painad,'No equivale directamente a intensidad numérica autorreportada del dolor.'),
  s('basfi-funcional-espondilitis',chooseScore(Array.from({length:10},(_,i)=>`Pregunta funcional BASFI ${i+1} (0–10)`),'q',0,10),'BASFI = suma de 10 respuestas de 0–10 / 10','puntos',refs.clinical,'Introducir respuestas de la versión autorizada y validada del cuestionario BASFI.'),
  s('rapid3-artritis-reumatoide',[n('function','Función física transformada (MDHAQ)','0–10',0,10),n('pain','Dolor','0–10',0,10),n('global','Evaluación global del paciente','0–10',0,10)],'RAPID3 = MDHAQ (0–10) + dolor (0–10) + global (0–10)','puntos',refs.clinical,'La subescala MDHAQ debe calcularse con instrumento autorizado; no introducir suma bruta de preguntas.'),
  s('audit-c-consumo-alcohol',[range('frequency','Frecuencia de consumo (pregunta 1; 0–4)',0,4),range('quantity','Cantidad típica (pregunta 2; 0–4)',0,4),range('binge','Consumo episódico elevado (pregunta 3; 0–4)',0,4)],'AUDIT-C = suma de 3 reactivos (0–12)','puntos',refs.clinical,'Aplicar los enunciados y puntos de corte de la versión adaptada y validada.'),
  s('audit-completo-alcohol-oms',[...chooseScore(Array.from({length:8},(_,i)=>`AUDIT pregunta ${i+1} (0–4)`),'q',0,4),o('q9','Pregunta 9 (0, 2, 4)',values('',[0,2,4])),o('q10','Pregunta 10 (0, 2, 4)',values('',[0,2,4]))],'AUDIT = suma 10 reactivos; preguntas 9 y 10 solo 0/2/4 (total 0–40)','puntos',refs.clinical,'Los reactivos deben proceder del cuestionario OMS adaptado; el puntaje no diagnostica dependencia.'),
  s('dosis-carga-mantenimiento-farmacocinetica',[n('target','Concentración plasmática objetivo','mg/L',0.001,10000),n('vd','Volumen de distribución aparente','L',0.001,100000),n('clearance','Aclaramiento del fármaco','L/h',0.00001,100000),n('interval','Intervalo de dosificación','h',0.1,1000),n('bioavail','Biodisponibilidad F (0–1)','fracción',0.001,1)],'Dosis de carga = Cobjetivo×Vd/F; mantenimiento por intervalo = Cobjetivo×CL×τ/F','mg',refs.pharmacokinetics,'Modelo monocompartimental simplificado. No utilizar para prescribir sin farmacocinética del fármaco y revisión profesional.'),
  s('semivida-eliminacion-steady-state',[n('half','Semivida de eliminación','h',0.001,100000)],'t½ = ln(2)/k; tiempo a 90%≈3.322 t½; 95%≈4.322 t½; 97%≈5 t½','h',refs.pharmacokinetics,'Asume cinética lineal de primer orden, administración estable y función orgánica constante.'),
  s('fenitoina-corregida-sheiner-tozer',[n('measured','Fenitoína total medida','µg/mL',0.001,100),n('albumin','Albúmina','g/dL',0.1,6)],'C corregida = C medida / (0.2 × albúmina + 0.1)','µg/mL',refs.pharmacokinetics,'Aproximación imperfecta: preferir fenitoína libre en hipoalbuminemia, enfermedad crítica y otras alteraciones de unión.'),
  s('fenitoina-corregida-uremia-winter-tozer',[n('measured','Fenitoína total medida','µg/mL',0.001,100),n('albumin','Albúmina','g/dL',0.1,6)],'C corregida (uremia) = C medida / (0.1 × albúmina + 0.1)','µg/mL',refs.pharmacokinetics,'Imprecisa en insuficiencia renal y críticos. No ajustar tratamiento sin medida libre y juicio clínico.'),
  s('vasoactive-inotrope-score-vis',[n('dopamine','Dopamina','µg/kg/min',0,100),n('dobutamine','Dobutamina','µg/kg/min',0,100),n('epi','Adrenalina','µg/kg/min',0,10),n('norepi','Noradrenalina','µg/kg/min',0,10),n('milrinone','Milrinona','µg/kg/min',0,10),n('vasopressin','Vasopresina','U/kg/min',0,0.01)],'VIS = dopamina + dobutamina + 100×adrenalina + 100×noradrenalina + 10×milrinona + 10000×vasopresina','puntos',refs.clinical,'Comprobar unidades; la vasopresina se introduce en U/kg/min, no en U/min.'),
  s('inotrope-score-is',[n('dopamine','Dopamina','µg/kg/min',0,100),n('dobutamine','Dobutamina','µg/kg/min',0,100),n('epi','Adrenalina','µg/kg/min',0,10)],'IS clásico = dopamina + dobutamina + 100×adrenalina','puntos',refs.clinical,'Existen variantes; esta incluye solamente los 3 componentes explicitados.'),
  s('cmax-infusion-intravenosa',[n('rate','Velocidad de perfusión','mg/h',0.0001,100000),n('clearance','Aclaramiento','L/h',0.0001,100000),n('half','Semivida','h',0.0001,100000),n('tinf','Duración de infusión','h',0.001,100000),n('interval','Intervalo entre dosis','h',0.001,100000)],'Css,max = (R0/CL)×(1−e^(−k·Tinf))/(1−e^(−k·τ)), k=ln(2)/t½','mg/L',refs.pharmacokinetics,'Modelo de infusión repetida de un compartimento a estado estable; no válido para farmacocinética no lineal.'),
  s('indice-severidad-insomnio-isi',chooseScore(Array.from({length:7},(_,i)=>`ISI ítem ${i+1} (0–4)`),'q',0,4),'ISI = suma de 7 ítems de 0–4 (0–28)','puntos',refs.clinical,'Usar los ítems originales de una versión autorizada; una puntuación no equivale a diagnóstico.'),
  s('escala-frail-cribado-fragilidad',[yes('fatigue','Fatiga frecuente'),yes('resistance','Dificultad para subir escaleras'),yes('ambulation','Dificultad para caminar varios cientos de metros'),n('illnesses','Número de las 11 comorbilidades listadas por FRAIL','',0,11),yes('loss','Pérdida de peso >5% último año')],'FRAIL = 1 por F + R + A + ≥5 enfermedades + pérdida de peso >5% (0–5)','puntos',refs.frail,'No sustituye una evaluación geriátrica integral.'),
  s('escala-braden-ulceras-presion',[range('sensation','Percepción sensorial (1–4)',1,4),range('moisture','Humedad (1–4)',1,4),range('activity','Actividad (1–4)',1,4),range('mobility','Movilidad (1–4)',1,4),range('nutrition','Nutrición (1–4)',1,4),range('friction','Fricción/cizallamiento (1–3)',1,3)],'Braden = 5 dominios de 1–4 + fricción/cizallamiento de 1–3 (6–23)','puntos',refs.clinical,'El riesgo debe evaluarse conforme a contexto y políticas asistenciales, no por puntuación aislada.'),
  s('escala-norton-ulceras-presion',chooseScore(['Estado físico general','Estado mental','Actividad','Movilidad','Incontinencia'],'q',1,4),'Norton = suma de 5 dominios de 1–4 (5–20)','puntos',refs.clinical,'Seleccionar el valor de cada dominio según la versión validada localmente.'),
  s('test-tug-riesgo-caidas-geriatria',[n('seconds','Tiempo cronometrado de levantarse, caminar 3 m, volver y sentarse','segundos',0.1,600)],'Timed Up and Go = tiempo observado en segundos','s',refs.clinical,'Puntos de corte dependen de población; no se calcula una probabilidad universal de caída.'),
  s('score-scorten-net-sjs',[n('age','Edad','años',0,120),yes('malignancy','Neoplasia maligna asociada'),n('pulse','Frecuencia cardiaca','lat/min',0,300),n('bsa','Superficie corporal afectada','%',0,100),n('bun','Nitrógeno ureico BUN (NO urea)','mg/dL',0,300),n('glucose','Glucosa','mg/dL',0,2000),n('hco3','Bicarbonato','mmol/L',0,60)],'SCORTEN = 1 por edad ≥40, cáncer, FC ≥120, SC ≥10%, BUN >28, glucosa >250, HCO₃ <20','puntos',refs.scorten,'No estima por sí solo el pronóstico individual; valores umbral difieren ligeramente entre publicaciones.'),
  s('regla-nueves-wallace-quemados',[n('head','Porcentaje afectado de cabeza/cuello (máximo 9)','%',0,9),n('anterior','Porcentaje afectado de tronco anterior (máximo 18)','%',0,18),n('posterior','Porcentaje afectado de tronco posterior (máximo 18)','%',0,18),n('armleft','Porcentaje afectado de brazo izquierdo (máximo 9)','%',0,9),n('armright','Porcentaje afectado de brazo derecho (máximo 9)','%',0,9),n('legleft','Porcentaje afectado de pierna izquierda (máximo 18)','%',0,18),n('legright','Porcentaje afectado de pierna derecha (máximo 18)','%',0,18),n('perineum','Porcentaje afectado de periné (máximo 1)','%',0,1)],'SCQ adultos = suma del porcentaje quemado en cada región (regla de los nueves)','%',refs.clinical,'Válida orientativamente en ADULTOS. Excluir quemaduras superficiales; en pediatría utilizar Lund–Browder.'),
  s('regla-palma-mano-quemaduras',[n('palms','Palmas completas (con dedos) equivalentes a superficie afectada','',0,100)],'Área aproximada = número de palmas del propio paciente × ~1% de superficie corporal','%',refs.clinical,'Es una aproximación; el porcentaje palmar real y la anatomía varían con paciente y método.'),
  s('score-nose-obstruccion-nasal',chooseScore(['Congestión nasal','Obstrucción nasal','Dificultad para respirar por nariz','Dificultad para dormir','Incapacidad para obtener aire por nariz durante ejercicio'],'q',0,4),'NOSE = suma de 5 ítems (0–4) × 5 (0–100)','puntos',refs.clinical,'Usar instrumento original validado; no interpreta etiología de obstrucción.'),
  s('conversor-agudeza-visual-snellen-logmar',[n('num','Numerador de Snellen (pies o metros)','',0.01,100),n('den','Denominador de Snellen (misma unidad)','',0.01,10000)],'LogMAR = log₁₀(denominador / numerador)','logMAR',refs.clinical,'Para razones Snellen convencionales; no sustituye medición visual estandarizada.'),
  s('conversion-dimero-d-feu-ddu',[n('feu','Dímero D','ng/mL FEU',0,100000)],'DDU ≈ FEU / 2, solo como equivalencia aproximada de unidades','ng/mL DDU',refs.clinical,'Los valores FEU y DDU no son intercambiables entre métodos; comprobar informe del laboratorio.'),
  s('intervalos-confianza-wilson-pruebas-diagnosticas',[n('events','Eventos/positivos observados','',0,10000000),n('total','Total de observaciones','',1,10000000)],'IC Wilson 95%: [p + z²/2n ± z√(p(1−p)/n+z²/4n²)] / (1+z²/n), z=1.96','%',refs.statistics,'Intervalo de confianza binomial aproximado. Eventos no puede superar el total.'),
  s('tamano-muestra-dos-medias-independientes',[n('sigma','Desviación estándar común estimada','unidades de variable',0.0001,1e6),n('delta','Diferencia entre medias a detectar','mismas unidades',0.0001,1e6),o('alpha','Confianza bilateral',[{value:1.96,label:'95% (α=0.05)'},{value:2.576,label:'99% (α=0.01)'}]),o('power','Potencia deseada',[{value:0.841621,label:'80%'},{value:1.281552,label:'90%'}])],'n/grupo = 2×(Zα/2+Zβ)²×σ²/δ² (grupos iguales)','personas/grupo',refs.statistics,'Aproximación sin pérdidas, efecto de diseño ni corrección por muestras pequeñas.'),
  s('tamano-muestra-dos-proporciones',[n('p1','Proporción esperada grupo 1','%',0.01,99.99),n('p2','Proporción esperada grupo 2','%',0.01,99.99),o('alpha','Confianza bilateral',[{value:1.96,label:'95% (α=0.05)'},{value:2.576,label:'99% (α=0.01)'}]),o('power','Potencia deseada',[{value:0.841621,label:'80%'},{value:1.281552,label:'90%'}])],'n/grupo = [Zα√(2p̄(1−p̄))+Zβ√(p1(1−p1)+p2(1−p2))]²/(p1−p2)²','personas/grupo',refs.statistics,'Aproximación de dos proporciones independientes, grupos del mismo tamaño, sin pérdidas.'),
  s('superficie-corporal-boyd',[n('kg','Peso corporal','kg',0.05,500),n('cm','Estatura','cm',10,260)],'Boyd BSA (m²) = 0.0003207 × (peso_g)^(0.7285−0.0188log₁₀(peso_g)) × altura_cm^0.3','m²',refs.clinical,'Validar fórmula y aplicabilidad en extremos de edad/tamaño antes de uso terapéutico.'),
  s('exceso-base-estandar-sbe',[n('ph','pH arterial','',6.6,7.8),n('hco3','Bicarbonato','mmol/L',0.01,70)],'SBE ≈ 0.9287 × [(HCO₃−24.4)+14.83×(pH−7.4)]','mmol/L',refs.clinical,'Aproximación de Siggaard-Andersen; no reemplaza gasometría y cálculo instrumental.'),
  s('circunferencia-pantorrilla-sarcopenia',[n('calf','Perímetro máximo de pantorrilla','cm',5,100)],'Perímetro medido (cm), sin diagnóstico automático','cm',refs.clinical,'Los puntos de corte cambian por sexo, población y criterios; la medida aislada no diagnostica sarcopenia.'),
  s('auc-trapezoidal-farmacocinetica',[n('t0','Tiempo inicial','h',0,100000),n('t1','Segundo tiempo','h',0,100000),n('c0','Concentración inicial','mg/L',0,100000),n('c1','Concentración segunda medición','mg/L',0,100000)],'AUC entre 2 muestras = (C0+C1)×(t1−t0)/2','mg·h/L',refs.pharmacokinetics,'Área de un único intervalo: no representa AUC completa sin todos los puntos y extrapolación adecuada.'),
].map(c=>[c.slug,c]));

// Aliases deliberately omitted: a different slug may mean a different method.
export function calculateRecoveredV27B(slug:string,data:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_B[slug];if(!cfg)throw new Error('No existe motor específico');
 for(const field of cfg.inputs){const v=data[field.key];if(!Number.isFinite(v)|| (field.min!==undefined&&v<field.min)||(field.max!==undefined&&v>field.max)||(field.options&&!field.options.some(q=>q.value===v)))throw new Error(`Valor inválido: ${field.label}`);}
 const d=(key:string)=>data[key], sum=(keys:string[])=>keys.reduce((acc,k)=>acc+d(k),0), q=(i:number,p='q')=>d(`${p}${i}`);
 let value:number, secondary:string|undefined;
 switch(slug){
 case 'score-aldrete-modificado-pacu':value=sum(['activity','resp','circulation','conscious','oxygen']);break;
 case 'score-padss-cirugia-ambulatoria':value=Array.from({length:5},(_,i)=>q(i+1,'p')).reduce((a,b)=>a+b,0);break;
 case 'grados-hipertension-intraabdominal-wsacs': {const x=d('iap');value=x<12?0:x<16?1:x<=20?2:x<=25?3:4;secondary=['No alcanza umbral de HIA (PIA <12)','Grado I (12–15 mmHg)','Grado II (16–20 mmHg)','Grado III (21–25 mmHg)','Grado IV (>25 mmHg)'][value];break;}
 case 'perdida-sanguinea-permisible-abl':if(d('hbmin')>=d('hbstart'))throw new Error('Hb mínima debe ser menor que Hb inicial');value=d('ebv')*(d('hbstart')-d('hbmin'))/((d('hbstart')+d('hbmin'))/2);break;
 case 'escala-ecog-performance-status':value=d('ecog');secondary=['0: plena actividad','1: limitación para esfuerzo, deambula','2: autocuidado, ambulante >50% tiempo','3: autocuidado limitado, cama/silla >50%','4: discapacidad total','5: fallecido'][value];break;
 case 'escala-karnofsky-kps':value=d('kps');break;
 case 'score-khorana-trombosis-cancer':value=d('site')+(d('platelets')>=350?1:0)+(d('hb')<10||d('esa')?1:0)+(d('wbc')>11?1:0)+(d('bmi')>=35?1:0);break;
 case 'score-mgps-inflamacion-cancer':value=d('crp')<=10?0:d('albumin')<35?2:1;break;
 case 'escala-painad-dolor-demencia':value=Array.from({length:5},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0);break;
 case 'basfi-funcional-espondilitis':value=Array.from({length:10},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0)/10;break;
 case 'rapid3-artritis-reumatoide':value=sum(['function','pain','global']);break;
 case 'audit-c-consumo-alcohol':value=sum(['frequency','quantity','binge']);break;
 case 'audit-completo-alcohol-oms':value=Array.from({length:8},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0)+d('q9')+d('q10');break;
 case 'dosis-carga-mantenimiento-farmacocinetica':value=d('target')*d('vd')/d('bioavail');secondary=`Mantenimiento teórico por intervalo: ${(d('target')*d('clearance')*d('interval')/d('bioavail')).toFixed(3)} mg`;break;
 case 'semivida-eliminacion-steady-state':value=3.32192809489*d('half');secondary=`95% ≈ ${(4.32192809489*d('half')).toFixed(3)} h; 96.875% ≈ ${(5*d('half')).toFixed(3)} h`;break;
 case 'fenitoina-corregida-sheiner-tozer':value=d('measured')/(0.2*d('albumin')+0.1);break;
 case 'fenitoina-corregida-uremia-winter-tozer':value=d('measured')/(0.1*d('albumin')+0.1);break;
 case 'vasoactive-inotrope-score-vis':value=d('dopamine')+d('dobutamine')+100*(d('epi')+d('norepi'))+10*d('milrinone')+10000*d('vasopressin');break;
 case 'inotrope-score-is':value=d('dopamine')+d('dobutamine')+100*d('epi');break;
 case 'cmax-infusion-intravenosa':{if(d('tinf')>d('interval'))throw new Error('Duración de infusión supera intervalo');const k=Math.LN2/d('half');value=(d('rate')/d('clearance'))*(-Math.expm1(-k*d('tinf')))/(-Math.expm1(-k*d('interval')));break;}
 case 'indice-severidad-insomnio-isi':value=Array.from({length:7},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0);break;
 case 'escala-frail-cribado-fragilidad':value=sum(['fatigue','resistance','ambulation','loss'])+(d('illnesses')>=5?1:0);secondary=value===0?'Sin criterios FRAIL':value<=2?'Prefragilidad (1–2)':'Fragilidad probable (≥3)';break;
 case 'escala-braden-ulceras-presion':value=sum(['sensation','moisture','activity','mobility','nutrition','friction']);break;
 case 'escala-norton-ulceras-presion':value=Array.from({length:5},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0);break;
 case 'test-tug-riesgo-caidas-geriatria':value=d('seconds');break;
 case 'score-scorten-net-sjs':value=(d('age')>=40?1:0)+d('malignancy')+(d('pulse')>=120?1:0)+(d('bsa')>=10?1:0)+(d('bun')>28?1:0)+(d('glucose')>250?1:0)+(d('hco3')<20?1:0);break;
 case 'regla-nueves-wallace-quemados':value=sum(['head','anterior','posterior','armleft','armright','legleft','legright','perineum']);break;
 case 'regla-palma-mano-quemaduras':value=d('palms');break;
 case 'score-nose-obstruccion-nasal':value=5*Array.from({length:5},(_,i)=>q(i+1)).reduce((a,b)=>a+b,0);break;
 case 'conversor-agudeza-visual-snellen-logmar':value=Math.log10(d('den')/d('num'));break;
 case 'conversion-dimero-d-feu-ddu':value=d('feu')/2;break;
 case 'intervalos-confianza-wilson-pruebas-diagnosticas':{
 const x=d('events'),n=d('total');if(!Number.isInteger(x)||!Number.isInteger(n)||x>n)throw new Error('Eventos y total deben ser enteros, con eventos ≤ total');const p=x/n,z=1.96,z2=z*z,base=(p+z2/(2*n))/(1+z2/n),width=z*Math.sqrt((p*(1-p)+z2/(4*n))/n)/(1+z2/n);
 value=100*base;secondary=`IC95% de proporción: ${(100*(base-width)).toFixed(2)} % – ${(100*(base+width)).toFixed(2)} %`;break;}
 case 'tamano-muestra-dos-medias-independientes':value=Math.ceil(2*(d('alpha')+d('power'))**2*d('sigma')**2/d('delta')**2);break;
 case 'tamano-muestra-dos-proporciones':{
 const p1=d('p1')/100,p2=d('p2')/100,pbar=(p1+p2)/2;if(p1===p2)throw new Error('Proporciones idénticas: no se puede detectar una diferencia nula');value=Math.ceil(((d('alpha')*Math.sqrt(2*pbar*(1-pbar)))+d('power')*Math.sqrt(p1*(1-p1)+p2*(1-p2)))**2/(p1-p2)**2);break;}
 case 'superficie-corporal-boyd': {const wg=1000*d('kg');value=0.0003207*wg**(0.7285-0.0188*Math.log10(wg))*d('cm')**0.3;break;}
 case 'exceso-base-estandar-sbe':value=0.9287*(d('hco3')-24.4+14.83*(d('ph')-7.4));break;
 case 'circunferencia-pantorrilla-sarcopenia':value=d('calf');break;
 case 'auc-trapezoidal-farmacocinetica':if(d('t1')<=d('t0'))throw new Error('El segundo tiempo debe ser posterior al primero');value=(d('c0')+d('c1'))*(d('t1')-d('t0'))/2;break;
 default:throw new Error('Motor inexistente');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
