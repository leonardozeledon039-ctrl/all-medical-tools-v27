import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** Implementation tied to original source tables, not independent clinical approval. */
const opts=(key:string,label:string,values:[number,string][]):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const yn=(key:string,label:string):Entry=>opts(key,label,[[0,'No'],[1,'Sí']]);
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const band=(key:string,label:string,min:number,max:number):Entry=>opts(key,label,Array.from({length:max-min+1},(_,i)=>{const v=min+i;return [v,`${v} puntos`] as [number,string]}));
const sourceAPS='https://rheumatology.org/api/asset/blt0be481ccff13699a';
export const RECOVERED_V27_AV:Record<string,ExpandedSpec>={
 'score-risc-neumonia-pediatrica':{
  slug:'score-risc-neumonia-pediatrica',inputs:[
   yn('hospitalized','¿Menor de 24 meses hospitalizado con infección respiratoria baja?'),
   opts('hiv','Estado VIH confirmado',[[0,'Sin infección por VIH'],[1,'Con infección por VIH']]),
   num('months','Edad cumplida','meses',0,23),
   num('spo2','Saturación de oxígeno EN AIRE AMBIENTE','%',0,100),
   yn('indrawing','Tiraje/retracciones de pared torácica'),
   yn('wheeze','Sibilancias'),yn('feeds','Rechazo de alimentación'),
   num('waz','Puntuación Z de peso para edad, obtenida con referencia de crecimiento adecuada','Z',-8,6),
   opts('hivClass','Clasificación clínica VIH OMS/CDC (solo en VIH positivo)',[[0,'N: VIH asintomático / no corresponde (VIH negativo)'],[1,'A/B: leve o moderado'],[2,'C: grave']])
  ],
  formula:'RISC original (Reed et al. 2012): sin VIH, SpO₂ ≤90% +3 (o tiraje +2 si >90%), sibilancias −2, rechazo +1, peso Z ≤−3 +2 / ≤−2 +1. Con VIH: SpO₂ ≤90% +2 (o tiraje +1 si >90%), sibilancias −1, rechazo +1, VIH A/B +1 o C +2, edad ≤2 meses +2 o 3–12 meses +1.',
  unit:'puntos RISC original (2012)',source:'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0027793',
  note:'Solo cohorte original: niños menores de 24 meses hospitalizados por infección de vías respiratorias inferiores en Sudáfrica (1998–2001). No extrapolar mortalidad ni decisión de ingreso/alta. VIH negativo: peso Z obligatorio calculado externamente. VIH positivo: valor Z capturado pero no se usa. SpO₂ ambiente; signos clínicos confirmados. No representa RISC Malawi ni validación local.'
 },
 'score-ballard-edad-gestacional':{
  slug:'score-ballard-edad-gestacional',inputs:[
   band('posture','Postura (puntuación en tabla original)',0,4),
   band('square','Ventana cuadrada / flexión de muñeca',-1,4),
   band('arm','Rebote del brazo',0,4),
   band('popliteal','Ángulo poplíteo',-1,5),
   band('scarf','Signo de la bufanda',-1,4),
   band('heel','Talón a oreja',-1,4),
   band('skin','Piel',-1,5),
   band('lanugo','Lanugo',-1,4),
   band('plantar','Superficie plantar',-2,4),
   band('breast','Mamas',-1,4),
   band('ear','Ojos y orejas',-2,4),
   band('genitals','Genitales (según características específicas de sexo)',-1,4)
  ],
  formula:'New Ballard Score: sumar 6 signos neuromusculares y 6 signos físicos según hoja original; edad gestacional estimada (semanas) = 24 + 0.4 × puntuación total (tabla: −10=20 semanas; 0=24; 25=34; 50=44).',
  unit:'semanas gestacionales estimadas',source:'https://www.ballardscore.com/ScoreSheet/ScoreSheet',
  note:'El usuario debe valorar cada signo conforme a ilustraciones/definiciones originales de Ballard y seleccionar puntuación válida. No calcular con signos ausentes ni sin entrenamiento; la estimación postnatal NO reemplaza datación obstétrica confiable. Valores extremos y discordancias requieren evaluación; resultado es continuo por interpolación de tabla original.'
 },
 'criterios-sap-sindrome-antifosfolipido':{
  slug:'criterios-sap-sindrome-antifosfolipido',inputs:[
   yn('entry','¿Criterio clínico y prueba aPL positiva documentados dentro de 3 años entre sí?'),
   yn('exclude','¿El profesional comprobó definiciones, causas alternativas y reglas temporales/laboratorio del estudio original?'),
   opts('vte','D1 Tromboembolismo venoso',[[0,'Ninguno'],[1,'TEV y perfil alto riesgo (1)'],[3,'TEV sin perfil alto riesgo (3)']]),
   opts('arterial','D2 Trombosis arterial',[[0,'Ninguna'],[2,'Arterial con perfil cardiovascular alto riesgo (2)'],[4,'Arterial sin alto riesgo (4)']]),
   opts('micro','D3 Microvascular',[[0,'Sin evidencia'],[2,'Sospechada y criterios cumplidos (2)'],[5,'Establecida (5)']]),
   opts('preg','D4 Obstétrico',[[0,'Ninguno'],[1,'Pérdidas fetales definidas, sin preeclampsia ni insuficiencia placentaria grave (1)'],[3,'Preeclampsia grave O insuficiencia placentaria grave <34 semanas (3)'],[4,'Preeclampsia grave E insuficiencia placentaria grave <34 semanas (4)']]),
   opts('valve','D5 Válvula cardíaca',[[0,'Ausente/no analizado'],[2,'Engrosamiento valvular (2)'],[4,'Vegetación valvular (4)']]),
   opts('plate','D6 Plaquetas',[[0,'Ausente/no analizado'],[2,'Trombocitopenia 20–130 × 10⁹/L sin otra causa (2)']]),
   opts('lac','D7 Anticoagulante lúpico',[[0,'Negativo/no analizado'],[1,'Una prueba positiva (1)'],[5,'Persistente ≥12 semanas (5)']]),
   opts('ab','D8 ELISA aCL / anti-β2GPI',[[0,'Negativo/no analizado'],[1,'IgM moderada/alta aislada persistente (1)'],[4,'IgG moderada persistente (4)'],[5,'IgG alta persistente en una de ambas (5)'],[7,'IgG alta persistente en ambas (7)']])
  ],
  formula:'ACR/EULAR 2023: máximo nivel de CADA dominio, sumar D1–D6 (clínico) y D7–D8 (laboratorio) por separado. Entrada positiva aPL/manifestación ≤3 años, ≥3 puntos clínicos Y ≥3 laboratorio. Los niveles de laboratorio persistentes exigen pruebas ≥12 semanas separadas.',
  unit:'1=cumple clasificación investigativa; 0=no cumple',source:sourceAPS,
  note:'Clasificación de investigación 2023, NO diagnóstico ni predicción clínica. El profesional debe comprobar definiciones por dominio, causas alternativas, temporalidad y exactitud de ensayos ELISA. No usar para descartar APS, seleccionar anticoagulación, o evaluar embarazo sin especialista. Revisión clínica/licencias pendiente antes de indexar.'
 }
};
export function calculateRecoveredV27AV(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AV[slug];if(!cfg)throw new Error('AV sin motor');
 for(const field of cfg.inputs){const x=data[field.key];if(!Number.isFinite(x)||field.min!==undefined&&x<field.min||field.max!==undefined&&x>field.max||field.options&&!field.options.some(o=>o.value===x))throw new Error('Entrada inválida/ausente: '+field.label);}
 const d=(key:string)=>data[key]; let value=0;let secondary='';
 if(slug==='score-risc-neumonia-pediatrica'){
  if(!d('hospitalized'))throw new Error('RISC original solo aplica a población hospitalizada con infección respiratoria inferior.');
  if(!Number.isInteger(d('months')))throw new Error('Edad debe expresarse en meses completos');
  if(d('hiv')===0 && d('hivClass')!==0)throw new Error('Clasificación VIH inconsistente');
  // Only the more severe respiratory item contributes (never add indrawing to hypoxemia).
  const low=d('spo2')<=90;
  if(d('hiv')===0){value=(low?3:d('indrawing')?2:0)-(d('wheeze')?2:0)+(d('feeds')?1:0)+(d('waz')<=-3?2:d('waz')<=-2?1:0);}
  else {value=(low?2:d('indrawing')?1:0)-(d('wheeze')?1:0)+(d('feeds')?1:0)+d('hivClass')+(d('months')<=2?2:d('months')<=12?1:0);}
  secondary=`RISC ${value} puntos, grupo ${d('hiv')?'con':'sin'} VIH. Puntuación de cohorte histórica; no establece porcentaje individual de mortalidad.`;
 }else if(slug==='score-ballard-edad-gestacional'){
  const total=cfg.inputs.reduce((sum,f)=>sum+d(f.key),0);
  if(total<-10||total>50)throw new Error('Puntuación total fuera de tabla New Ballard (−10 a 50). Revise puntuaciones por signo.');
  value=24+0.4*total;secondary=`Suma New Ballard: ${total}. Equivale a ${value.toFixed(1)} semanas; requiere cotejo con hoja de signos y datación obstétrica.`;
 }else if(slug==='criterios-sap-sindrome-antifosfolipido'){
  if(d('exclude')!==1)throw new Error('Requiere confirmación profesional de definiciones, causas alternativas y persistencia.');
  const clinical=['vte','arterial','micro','preg','valve','plate'].reduce((sum,k)=>sum+d(k),0);
  const laboratory=d('lac')+d('ab');
  if(d('entry')===1&&(clinical===0||laboratory===0))throw new Error('Entrada positiva incompatible con ausencia total de criterios clínicos o aPL.');
  value=Number(d('entry')===1&&clinical>=3&&laboratory>=3);
  secondary=`Dominio clínico: ${clinical} puntos; laboratorio: ${laboratory} puntos; criterio de entrada: ${d('entry')?'sí':'no'}. ${value?'Cumple clasificación para investigación, NO diagnóstico.':'No alcanza los criterios de clasificación investigativa, NO excluye APS.'}`;
 }else throw new Error('Motor AV no implementado');
 if(!Number.isFinite(value))throw new Error('Resultado numérico inválido');return {value,unit:cfg.unit,secondary,note:cfg.note};
}

/** AAST OIS 2018 CT descriptors. Not an operative decision or a full radiology report. */
RECOVERED_V27_AV['clasificacion-aast-trauma-hepatico-esplenico']={
 slug:'clasificacion-aast-trauma-hepatico-esplenico',inputs:[
  opts('organ','Órgano evaluado',[[0,'Bazo'],[1,'Hígado']]),
  opts('capsule','Hematoma subcapsular / rotura',[[0,'Ausente'],[1,'<10% superficie (I)'],[2,'10–50% superficie (II)'],[3,'>50% o hematoma roto (III)']]),
  opts('laceration','Profundidad máxima de laceración',[[0,'Sin laceración'],[1,'<1 cm (I)'],[2,'1–3 cm (II; hígado además ≤10 cm de longitud)'],[3,'>3 cm (III)']]),
  num('lacLength','Longitud laceración hepática (0 si no procede)','cm',0,100),
  opts('hematoma','Hematoma intraparenquimatoso',[[0,'Ausente'],[2,'<5 cm bazo / <10 cm hígado (II)'],[3,'≥5 cm bazo / >10 cm hígado (III)']]),
  opts('vascular','Lesión vascular o hemorragia activa',[[0,'Ninguna'],[3,'HÍGADO: vaso lesionado / sangrado contenido dentro del parénquima (III)'],[4,'BAZO: lesión vascular o sangrado contenido dentro de cápsula; HÍGADO: sangrado extraparénquima (IV)'],[5,'BAZO: sangrado activo peritoneal; HÍGADO: lesión venosa yuxtahepática (V)']]),
  opts('disruption','Destrucción / desvascularización',[[0,'Ninguna'],[4,'BAZO: >25% desvascularización segmentaria; HÍGADO: disrupción 25–75% de lóbulo (IV)'],[5,'BAZO: estallido esplénico; HÍGADO: disrupción >75% de lóbulo (V)']]),
  yn('multiple','¿Hay múltiples lesiones del MISMO órgano (aplicar regla +1 hasta grado III)?'),
  yn('confirmed','¿Hallazgos revisados por profesional en TC o cirugía con datos suficientes?')
 ],
 formula:'AAST Organ Injury Scale 2018: seleccionar la lesión de MAYOR grado por órgano; si existen múltiples lesiones del mismo órgano, aumentar un grado exclusivamente hasta el grado III. Clasificación hepática y esplénica con patrones vasculares específicos.',
 unit:'grado AAST 2018 (I–V)',source:'https://www.aast.org/resources/trauma-tools/organ-injury-scale.html',
 note:'Interpretación de TC/cirugía por especialista. Para hígado, laceración de 1–3 cm debe medir ≤10 cm de longitud para opción II. Ciertas lesiones son ambiguas y requieren lectura de tabla 2018 original. No establece necesidad de cirugía o embolización; depende de estabilidad y otros hallazgos. No aplicar a riñón ni otras escalas y no clasificar si hay datos incompletos.'
};
// Wrap AV engine to handle grade selection without touching other implementations.
const originalAV=calculateRecoveredV27AV;
export function calculateRecoveredV27AVOrAAST(slug:string,data:Record<string,number>):ExpandedAnswer{
 if(slug!=='clasificacion-aast-trauma-hepatico-esplenico')return originalAV(slug,data);
 const cfg=RECOVERED_V27_AV[slug];
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||f.min!==undefined&&x<f.min||f.max!==undefined&&x>f.max||f.options&&!f.options.some(o=>o.value===x))throw new Error('Dato ausente o inválido: '+f.label);}
 const d=(x:string)=>data[x];
 if(!d('confirmed'))throw new Error('No clasificar trauma sin evaluación profesional de los hallazgos.');
 if(!d('organ')&&d('vascular')===3)throw new Error('La opción vascular grado III corresponde solo a hígado, no a bazo.');
 if(d('organ')===1&&d('laceration')===2&&(d('lacLength')<=0||d('lacLength')>10))throw new Error('AAST hígado grado II: laceración 1–3 cm de profundidad y ≤10 cm de longitud; revisar patrón fuera de tabla.');
 if(d('organ')&&d('vascular')===4&&!d('confirmed'))throw new Error('Confirmar localización del sangrado hepático.');
 const grades=['capsule','laceration','hematoma','vascular','disruption'].map(k=>d(k));
 let value=Math.max(...grades);
 if(value===0)throw new Error('No hay lesión AAST documentada; no asignar grado I a órgano sano.');
 if(d('multiple')&&value<3)value+=1;
 const roman=['','I','II','III','IV','V'][value];
 return {value,unit:cfg.unit,secondary:`Trauma ${d('organ')?'hepático':'esplénico'}: grado AAST ${roman} (${value}) según los hallazgos introducidos. Confirmar con informe especializado.`,note:cfg.note};
}

RECOVERED_V27_AV['cied-infection-risk-score']={
 slug:'cied-infection-risk-score',inputs:[
  num('age','Edad','años',18,120),
  opts('previous','Procedimientos previos del mismo bolsillo / dispositivos previos',[[0,'Ninguno (0)'],[1,'Uno (1)'],[2,'Dos o más (4)']]),
  num('egfr','Filtrado glomerular estimado, previo al procedimiento','mL/min/1.73 m²',0,180),
  yn('immune','Inmunodepresión clínica o terapéutica documentada'),
  opts('procedure','Tipo de procedimiento',[[0,'Marcapasos nuevo o recambio de generador (0)'],[2,'Desfibrilador ICD nuevo (2)'],[4,'Resincronizador CRT (4)'],[5,'Revisión/actualización del sistema (5)']]),
  yn('eligible','¿Paciente adulto con procedimiento CIED y categorías PADIT aplicables?')
 ],
 formula:'PADIT original (Birnie et al., JACC 2019): procedimientos previos 1→1 punto, ≥2→4; edad <60→2, 60–69→1, ≥70→0; eGFR<30→1; inmunodepresión→3; tipo de intervención ICD 2, CRT 4, revisión/upgrade 5; pacemaker 0. Total 0–15.',
 unit:'puntos PADIT (0–15)',source:'https://pubmed.ncbi.nlm.nih.gov/31806127/',
 note:'Puntuación de riesgo de infección a un año tras procedimiento de dispositivo cardíaco implantable de cohorte PADIT. No representa riesgo individual exacto ni propone profilaxis antibiótica. Existen transcripciones secundarias discrepantes de los pesos: se implementó el algoritmo descrito por la publicación original Birnie 2019. Confirme denominación y combinaciones de procedimiento antes de aplicación. Uso clínico aún NO aprobado.'
};
RECOVERED_V27_AV['score-malinas-parto-inminente']={
 slug:'score-malinas-parto-inminente',inputs:[
  opts('parity','Paridad (clasificación de Malinas, ordinal)',[[0,'I: primípara'],[1,'II: segundo parto'],[2,'III o más: tercer parto o posterior']]),
  opts('labor','Duración de trabajo de parto',[[0,'Menos de 3 horas'],[1,'Entre 3 y 5 horas'],[2,'Más de 5 horas']]),
  opts('contraction','Duración de cada contracción',[[0,'Menos de 1 minuto'],[1,'Aproximadamente 1 minuto'],[2,'Más de 1 minuto']]),
  opts('interval','Tiempo entre contracciones',[[0,'Más de 5 minutos'],[1,'3–5 minutos'],[2,'Menos de 3 minutos']]),
  opts('rupture','Rotura de membranas / salida de líquido',[[0,'No'],[1,'Hace menos de una hora'],[2,'Hace más de una hora']]),
  yn('urge','¿Deseo intenso/involuntario de pujar?')
 ],
 formula:'Malinas histórico: suma de cinco criterios ordinales (paridad, duración del parto, duración de contracciones, intervalos y rotura de membranas), 0–2 puntos cada uno. El sitio SFMU comunica alarma cuando suma >7 o deseo de pujar.',
 unit:'puntos Malinas (0–10)',source:'https://www.sfmu.org/calculateurs/MALINAS.html',
 note:'Escala empírica de urgencias extrahospitalarias NO validada científicamente. NUNCA usar para retrasar traslado, negar atención ni decidir parto domiciliario; el deseo de pujar es emergencia independientemente de puntuación. Si se sospecha parto inminente, contactar emergencias/obstetricia.'
};
const precedingAV=calculateRecoveredV27AVOrAAST;
export function calculateRecoveredV27AVAll(slug:string,data:Record<string,number>):ExpandedAnswer{
 if(slug!=='cied-infection-risk-score'&&slug!=='score-malinas-parto-inminente')return precedingAV(slug,data);
 const cfg=RECOVERED_V27_AV[slug];
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||f.min!==undefined&&x<f.min||f.max!==undefined&&x>f.max||f.options&&!f.options.some(o=>o.value===x))throw new Error('Entrada inválida/ausente: '+f.label);}
 const d=(k:string)=>data[k];let value=0,secondary='';
 if(slug==='cied-infection-risk-score'){
  if(!d('eligible'))throw new Error('PADIT solo aplica a procedimiento CIED definido.');
  if(!Number.isInteger(d('age')))throw new Error('Edad debe ser entero de años cumplidos.');
  value=(d('age')<60?2:d('age')<70?1:0)+(d('previous')===2?4:d('previous'))+(d('egfr')<30?1:0)+(d('immune')?3:0)+d('procedure');
  secondary=`PADIT ${value}/15: estrato histórico ${value<=4?'bajo':value<=6?'intermedio':'alto'}; no es probabilidad individual ni recomendación de profilaxis.`;
 }else{
  value=['parity','labor','contraction','interval','rupture'].reduce((total,k)=>total+d(k),0);
  secondary=`Malinas ${value}/10. ${value>7||d('urge')?'Alarma de parto inminente: evaluación obstétrica/emergencias inmediata.':'No descarta parto inminente; el puntaje no es criterio seguro de traslado.'}`;
 }
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
