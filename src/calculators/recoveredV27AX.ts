import type { ExpandedAnswer, ExpandedSpec, Entry } from './expandedV27';
/** V27 AX. Research/descriptive engines only, never medication orders or clinical clearance. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const yes=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const choices=(key:string,label:string,options:[number,string][]):Entry=>({key,label,options:options.map(([value,label])=>({value,label}))});
const myositisSigns:[string,string,number,number][]=[
 ['upper','Debilidad objetiva proximal de extremidades superiores simétrica',0.7,0.7],
 ['lower','Debilidad objetiva proximal de extremidades inferiores simétrica',0.8,0.5],
 ['neck','Flexores del cuello relativamente más débiles que extensores',1.9,1.6],
 ['legs','Extremidades inferiores: músculos proximales más débiles que distales',0.9,1.2],
 ['heliotrope','Erupción heliotropa',3.1,3.2],
 ['papules','Pápulas de Gottron',2.1,2.7],
 ['sign','Signo de Gottron',3.3,3.7],
 ['dysphagia','Disfagia o dismotilidad esofágica',0.7,0.6],
 ['jo1','Anticuerpos anti-Jo-1 positivos',3.9,3.8],
 ['enzymes','CK, LDH, AST o ALT sobre límite superior del laboratorio',1.3,1.4]
];
const histology:[string,string,number][]=[
 ['endomysial','Infiltrado endomisial rodea sin invadir fibras',1.7],
 ['perimysial','Infiltrado perimisial o perivascular',1.2],
 ['atrophy','Atrofia perifascicular',1.9],
 ['vacuoles','Vacuolas ribeteadas',3.1]
];
export const RECOVERED_V27_AX:Record<string,ExpandedSpec> = {
 'criterios-miositis-inflamatoria-eular':{
  slug:'criterios-miositis-inflamatoria-eular',inputs:[
   yes('alternativeExcluded','Se investigaron otras causas y no hay explicación mejor para los signos'),
   choices('age','Edad al inicio de los primeros síntomas',[[0,'Menor de 18 años'],[1,'18 a 39 años'],[2,'40 años o más']]),
   choices('biopsy','¿Biopsia muscular disponible y completa?',[[0,'No (algoritmo sin biopsia)'],[1,'Sí (algoritmo con biopsia)']]),
   ...myositisSigns.map(([key,label])=>yes(key,label)),
   ...histology.map(([key,label])=>yes(key,label))
  ],formula:'EULAR/ACR 2017: suma de puntos ponderados por criterio presente; pesos distintos con/sin biopsia. Clasificación «probable» ≥5,5 sin biopsia o ≥6,7 con biopsia; «definida» ≥7,5 o ≥8,7 respectivamente.',unit:'puntos EULAR/ACR 2017',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5687535/',note:'Criterios de CLASIFICACIÓN para estudios, no diagnóstico diferencial ni indicación de tratamiento. Solo se usan cuando no hay mejor explicación. La puntuación no debe confundirse con una probabilidad porcentual: este motor NO estima porcentajes ni clasifica subtipos. Biopsia únicamente cuando las 4 variables histológicas han sido evaluadas. Revisión reumatológica requerida.'
 },
 'requerimientos-fistula-alto-gasto':{
  slug:'requerimientos-fistula-alto-gasto',inputs:[
   num('output','Volumen de efluente recolectado durante 24 horas','mL/24h',0,15000),
   num('protein','Proteína medida en efluente (no albúmina sérica)','g/dL',0,20),
   yes('lab','Concentración del efluente medida mediante análisis; no estimada'),
   yes('adult','Paciente adulto con fístula enterocutánea documentada')
  ],formula:'Pérdida medida de proteína por efluente (g/día) = volumen de fístula (mL/24h) × concentración de proteína (g/dL) / 100. Fístula de alto gasto: >500 mL/día (ESPEN 2023).',unit:'g de proteína perdida/24h (medida)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11713215/',note:'Cuantifica SOLO pérdidas de proteína medida, NO establece requerimiento total de proteínas, calorías, fluidos, electrolitos ni nutrición parenteral. No usar una estimación de proteína sin medir el efluente. Valorar sepsis, balance hídrico y electrolitos con equipo quirúrgico y nutrición clínica. Definición de alto gasto >500 mL/día: https://www.sciencedirect.com/science/article/abs/pii/S0261561423002455'
 },
 'calcio-ionico-corregido-ph':{
  slug:'calcio-ionico-corregido-ph',inputs:[
   num('ca','Calcio ionizado medido en muestra','mmol/L',0.2,2.5),
   num('ph','pH medido en la MISMA muestra','pH',7.0,7.8),
   yes('validated','Laboratorio confirmó uso de corrección analítica por pH con pendiente −0,23')
  ],formula:'Calcio ionizado estandarizado al pH de muestra 7,40 = Ca medido × 10^[−0,23 × (7,40 − pH medido)]. Corrección analítica IN VITRO, no del estado ácido-base del paciente.',unit:'mmol/L (pH 7,40, analítico)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6639484/',note:'Pendiente analítica aproximada −0,23 derivada de estudios de suero humano, utilizada por algunos analizadores: no intercambiable con coeficientes propios de cada equipo. No «corregir» el calcio por cambios del pH fisiológico del paciente para decisiones clínicas. Priorizar calcio ionizado MEDIDO y muestras anaeróbicas. El modelo puede no ser válido en enfermedad grave.'
 },
 'toxicidad-teofilina-cinetica':{
  slug:'toxicidad-teofilina-cinetica',inputs:[
   num('first','Primera concentración de teofilina','µg/mL',0.01,500),num('second','Segunda concentración de teofilina','µg/mL',0.01,500),
   num('hours','Tiempo transcurrido entre dos muestras','horas',0.25,72),
   yes('post','Las muestras representan fase de descenso tras absorción y distribución'),
   yes('noIntervention','No hubo nueva dosis, diálisis ni modificación extracorpórea entre muestras')
  ],formula:'Semivida APARENTE de descenso en 2 muestras = ln(2) × Δt / ln(C1/C2), únicamente si C1 > C2 y durante intervalo sin nueva dosis.',unit:'horas (semivida aparente observada)',source:'https://www.ncbi.nlm.nih.gov/books/NBK532962/',note:'En intoxicación por teofilina la cinética puede ser no lineal/saturable, absorción retardada o redistribución; dos muestras NO predicen próximas concentraciones ni aseguran seguridad o alta. No muestra umbrales de intervención, ni calcula dosis. Intoxicación sospechada: valoración toxicológica urgente y serie completa de niveles.'
 },
 'aclaramiento-nivel-digoxina':{
  slug:'aclaramiento-nivel-digoxina',inputs:[
   num('daily','Dosis oral total administrada estable','mg/día',0.01,3),
   num('avg','Concentración MEDIA de estado estable, calculada como AUC/intervalo','ng/mL',0.01,20),
   yes('auc','Existe una AUC real del intervalo que sustenta la concentración MEDIA'),
   yes('steady','Dosis y función renal estables; sin dosis omitidas, interacciones recientes o digitalización')
  ],formula:'Aclaramiento aparente oral CL/F = dosis/tiempo ÷ concentración MEDIA de estado estable (Css,avg). 1 ng/mL = 0,001 mg/L; CL/F (L/día) = mg/día ÷ (ng/mL × 0,001).',unit:'L/día (CL/F aparente, NO aclaramiento absoluto)',source:'https://www.ncbi.nlm.nih.gov/books/NBK553132/',note:'Requiere concentración PROMEDIO obtenida de AUC real: no introducir una concentración aislada de valle o pico. CL/F no equivale a aclaramiento renal ni permite ajustar digoxina. Biodisponibilidad variable, estrecho índice terapéutico y distribución prolongada. NO usar para dosis, seguridad ni decisiones toxicológicas.'
 },
 'interaccion-cyp-aclaramiento':{
  slug:'interaccion-cyp-aclaramiento',inputs:[
   num('doseBase','Dosis de referencia ya observada','mg',0.01,10000),num('aucBase','AUC basal cuantificada','mg·h/L',0.0001,1000000),
   num('doseNew','Dosis con exposición concomitante ya observada','mg',0.01,10000),num('aucNew','AUC concomitante cuantificada','mg·h/L',0.0001,1000000),
   yes('comparable','AUC obtenidas sobre intervalos equivalentes, mismas unidades y sustancia'),
   yes('bioavailability','Misma vía; NO se asume modificación de biodisponibilidad entre condiciones')
  ],formula:'Cambio descriptivo de aclaramiento aparente (CL/F) relativo = (dosis concomitante/AUC concomitante) / (dosis basal/AUC basal). No permite inferir qué enzima CYP es responsable.',unit:'razón de CL/F concomitante / basal',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7241423/',note:'Requiere mediciones de AUC válidas de la misma sustancia, condiciones comparables y cinética lineal. Una diferencia de CL/F no demuestra interacción CYP ni identifica enzimas. En administración oral puede cambiar la biodisponibilidad; no extrapolar a ajuste de dosis, recomendaciones de tratamiento o predicción individual.'
 },
 'umbral-tubular-renal-glucosa-tmg':{
  slug:'umbral-tubular-renal-glucosa-tmg',inputs:[
   num('plasma','Glucemia plasmática simultánea','mg/dL',30,900),num('gfr','Filtrado glomerular MEDIDO absoluto (no indexado)','mL/min',1,250),
   num('urine','Glucosa urinaria de recolección cronometrada','mg/dL',0,25000),num('flow','Caudal urinario del MISMO intervalo','mL/min',0.01,30),
   yes('saturation','Se verificó meseta de reabsorción en un estudio de titulación de glucosa renal'),
   yes('paired','Glucosa plasmática, filtrado y orina se obtuvieron en estado estable simultáneo')
  ],formula:'Reabsorción neta de glucosa = carga filtrada − excreción = (glucemia mg/dL × GFR mL/min − glucosuria mg/dL × caudal mL/min)/100. Sólo bajo saturación documentada (meseta) representa TmG aparente.',unit:'mg/min (reabsorción medida ≈ TmG si meseta)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9832976/',note:'NO es un umbral de glucosuria en mg/dL ni estima TmG a partir de una glucemia aislada. Sólo estudio especializado de titulación renal con GFR medido, colección urinaria emparejada y meseta comprobada; no diagnostica diabetes, glucosuria renal ni efectos de SGLT2. Evitar extrapolar de una medición puntual.'
 }
};

export function calculateRecoveredV27AX(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AX[slug]; if(!cfg)throw Error('Motor AX desconocido');
 for(const field of cfg.inputs){const val=data[field.key];if(!Number.isFinite(val)||(field.min!==undefined&&val<field.min)||(field.max!==undefined&&val>field.max)||(field.options&&!field.options.some(opt=>opt.value===val)))throw Error(`Dato ausente/inválido: ${field.label}`);}
 const d=(key:string)=>data[key]; let value:number;let secondary='';
 switch(slug){
 case 'criterios-miositis-inflamatoria-eular':{
  if(!d('alternativeExcluded'))throw Error('Los criterios EULAR/ACR requieren excluir una mejor explicación de los signos');
  if(!d('biopsy') && histology.some(([key])=>d(key)!==0))throw Error('Hallazgos histológicos incompatibles con modalidad sin biopsia');
  const withBiopsy=d('biopsy')===1;
  value=[0,withBiopsy?1.5:1.3,withBiopsy?2.2:2.1][d('age')];
  for(const [key,_,without,withB] of myositisSigns)value+=d(key)*(withBiopsy?withB:without);
  if(withBiopsy)for(const [key,_,score] of histology)value+=d(key)*score;
  value=Math.round(value*10)/10;
  const definite=withBiopsy?8.7:7.5,probable=withBiopsy?6.7:5.5,possible=withBiopsy?6.5:5.3;
  secondary=value>=definite?'Criterios de clasificación: MIOSITIS DEFINIDA (no establece diagnóstico).':value>=probable?'Criterios de clasificación: MIOSITIS PROBABLE.':value>=possible?'Criterios de clasificación: POSIBLE miositis.':'Puntuación inferior a umbral de clasificación (NO descarta miositis).';
  break;
 }
 case 'requerimientos-fistula-alto-gasto':{
  if(!d('lab')||!d('adult'))throw Error('Se exige efluente analizado de paciente adulto con fístula confirmada');
  value=d('output')*d('protein')/100;
  secondary=`Pérdidas proteicas medidas: ${value.toFixed(2)} g/24h. ${d('output')>500?'Alto gasto (>500 mL/24h)':'No supera 500 mL/24h'}. No representa el requerimiento proteico total.`;
  break;
 }
 case 'calcio-ionico-corregido-ph':{
  if(!d('validated'))throw Error('El laboratorio debe confirmar su pendiente analítica y uso previsto');
  value=d('ca')*Math.pow(10,-0.23*(7.4-d('ph')));
  secondary=`Estandarización analítica a pH 7,40 (no corrección de la acidosis/alcalosis del paciente). Ca medido: ${d('ca')} mmol/L.`;
  break;
 }
 case 'toxicidad-teofilina-cinetica':{
  if(!d('post')||!d('noIntervention'))throw Error('No se cumplen condiciones para caracterizar descenso observado');
  if(d('second')>=d('first'))throw Error('Concentración posterior no menor: no se puede calcular semivida de descenso');
  value=Math.LN2*d('hours')/Math.log(d('first')/d('second'));
  secondary='Semivida aparente entre DOS mediciones; teofilina puede presentar cinética no lineal. No se utiliza para pronosticar niveles posteriores.';
  break;
 }
 case 'aclaramiento-nivel-digoxina':{
  if(!d('auc')||!d('steady'))throw Error('Debe existir AUC y estado estable documentados; no sustituir con nivel de valle');
  value=d('daily')/(d('avg')*0.001);
  secondary=`Aclaramiento aparente CL/F ${value.toFixed(2)} L/día; equivale a ${(value/24).toFixed(2)} L/h. NO prescribir dosis a partir de este índice.`;
  break;
 }
 case 'interaccion-cyp-aclaramiento':{
  if(!d('comparable')||!d('bioavailability'))throw Error('Las AUC deben ser comparables con la misma vía y sin cambios de F');
  value=(d('doseNew')/d('aucNew'))/(d('doseBase')/d('aucBase'));
  secondary=`CL/F relativa ${(value*100).toFixed(1)}% de la condición basal. La razón NO identifica una interacción ni enzima CYP específica.`;
  break;
 }
 case 'umbral-tubular-renal-glucosa-tmg':{
  if(!d('saturation')||!d('paired'))throw Error('Se exige titulación renal en meseta y muestras emparejadas con GFR medido');
  const filtered=d('plasma')*d('gfr')/100,excreted=d('urine')*d('flow')/100;
  if(excreted>filtered+1e-8)throw Error('Excreción superior a carga filtrada: unidades/muestras incompatibles');
  value=Math.max(0,filtered-excreted);
  secondary=`Filtrado ${filtered.toFixed(2)} mg/min, excretado ${excreted.toFixed(2)} mg/min, reabsorbido ${value.toFixed(2)} mg/min. Es TmG sólo si hay meseta confirmada.`;
  break;
 }
 default:throw Error('Motor AX sin implementación');
 }
 if(!Number.isFinite(value))throw Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
