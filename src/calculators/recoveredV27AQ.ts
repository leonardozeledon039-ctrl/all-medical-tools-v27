import type {ExpandedSpec, ExpandedAnswer, Entry} from './expandedV27';
/** Distinct, versioned source-backed algorithms. NOT authorization for clinical use. */
const numeric=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const choice=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const bool=(key:string,label:string):Entry=>choice(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const sourcePhoenix='https://pmc.ncbi.nlm.nih.gov/articles/PMC10900964/';
const sourceCMS='https://www.ema.europa.eu/en/news/european-medicines-agency-completes-review-polymyxin-based-medicines';
export const RECOVERED_V27_AQ:Record<string,ExpandedSpec>={
  'score-phoenix-sepsis-pediatrica': {
    slug:'score-phoenix-sepsis-pediatrica',
    inputs:[
      numeric('ageMonths','Edad cronológica','meses cumplidos (0–215)',0,215),
      choice('ratioType','Relación oxigenación disponible',[{value:0,label:'PaO₂/FiO₂ (mmHg)'},{value:1,label:'SpO₂/FiO₂ (SpO₂ en %)'}]),
      numeric('ratio','Relación de oxigenación (unidades según selector)','mmHg o cociente',0.1,1000),
      choice('support','Soporte respiratorio actual',[{value:0,label:'Ninguno'},{value:1,label:'Oxígeno suplementario o soporte NO invasivo'},{value:2,label:'Ventilación mecánica INVASIVA'}]),
      bool('validSpO2','Si se usa SpO₂/FiO₂, ¿la SpO₂ medida es ≤97 %?'),
      choice('vasoactives','Número de fármacos vasoactivos sistémicos simultáneos',[{value:0,label:'Ninguno'},{value:1,label:'Uno'},{value:2,label:'Dos o más'}]),
      numeric('lactate','Lactato sanguíneo','mmol/L',0,60),
      numeric('map','Presión arterial media','mmHg',0,200),
      numeric('platelets','Plaquetas','10³/µL',0,2000),
      numeric('inr','INR','razón',0.1,20),
      numeric('ddimer','Dímero D','mg/L FEU',0,150),
      numeric('fibrinogen','Fibrinógeno','mg/dL',0,1500),
      numeric('gcs','Escala de Glasgow (evaluada en contexto)','puntos enteros',3,15),
      bool('fixedPupils','¿Ambas pupilas están fijas y no reactivas?'),
      bool('suspectedInfection','¿Existe sospecha o confirmación clínica de infección?'),
    ],
    formula:'Phoenix Sepsis Score 2024 = Respiratorio (0–3) + Cardiovascular (0–6) + Coagulación (0–2) + Neurológico (0–2). Resp: cociente PF o SF condicionado a soporte; CV: vasoactivos + lactato + PAM por edad; coagulación: máximo 2 hallazgos; neuro: Glasgow o pupilas.',
    unit:'puntos Phoenix (0–13)',source:sourcePhoenix,
    note:'Referencia: Schlapbach et al., JAMA 2024, DOI 10.1001/jama.2024.0196. Versión 2024 exclusivamente para menores de 18 años. El algoritmo exige datos completos y medidos; si faltan datos NO se debe asumir puntuación cero. SF solo si SpO₂ ≤97 %. Una puntuación ≥2 con sospecha de infección identifica criterios de definición, NO sustituye juicio clínico ni decide tratamiento; condiciones de sedación y prematuridad pueden alterar la interpretación. Pendiente de revisión médica independiente.'
  },
  'score-peld-trasplante-pediatrico':{
    slug:'score-peld-trasplante-pediatrico',
    inputs:[
      numeric('ageYears','Edad en años fraccionarios al REPORTE del laboratorio más reciente','años',0,11.999999999),
      numeric('albumin','Albúmina sérica','g/dL',0.5,9.9),
      numeric('bilirubin','Bilirrubina total','mg/dL',0,99),
      numeric('inr','INR','razón',0.5,99),
      numeric('creatinine','Creatinina sérica','mg/dL',0.01,40),
      numeric('cdcZ','MENOR Z-score CDC 2000 validado de talla o peso para sexo y edad','desviaciones estándar',-20,20),
      bool('cdcConfirmed','¿Z-score obtenido con curvas CDC y condiciones de medición apropiadas?'),
      bool('dialysis','¿≥2 sesiones diálisis o ≥24 h CVVHD en últimos 7 días antes de creatinina?'),
    ],
    formula:'PELD-Cr OPTN 2023: redondear[(contribución edad + albúmina + bilirrubina + INR + mínimo Z-score CDC + creatinina + 1,5287) × 10 + 2,82], con mínimo 6 y límites por variable según tabla 9-1. NO usar fórmula PELD pre-2023.',
    unit:'puntos PELD-Cr (mínimo 6)',
    source:'https://www.hrsa.gov/sites/default/files/hrsa/optn/meld-peld-calculator-user-guide.pdf',
    note:'OPTN 9.1.E / guía PELD-Cr vigente desde 13-jul-2023. Requiere Z-score MINIMO entre talla/edad y peso/edad calculado EXTERNAMENTE con tablas CDC 2000, sexo de nacimiento y fecha de medición; esta interfaz NO lo calcula ni revisa su calidad. Edad fraccionaria calculada como días entre nacimiento y reporte del laboratorio/365,25; no edad redondeada. NO asigna prioridad oficial, excepciones ni puntos por trasplante combinado; confirmar siempre con herramienta oficial HRSA/OPTN y equipo de trasplante. Sin aprobación clínica independiente.'
  },
  'colistina-conversion-ui-mg-cba':{
    slug:'colistina-conversion-ui-mg-cba',
    inputs:[
      choice('direction','Sentido de conversión',[{value:0,label:'Millones UI de colistimetato sódico (CMS) → mg CBA'},{value:1,label:'mg actividad de colistina base (CBA) → millones UI CMS'}]),
      numeric('amount','Cantidad del rótulo (según dirección elegida)','millones UI o mg CBA',0.0001,1000)
    ],
    formula:'Equivalencia NOMINAL: 1 millón UI de colistimetato sódico ≈ 33,333 mg de actividad de colistina base (CBA). No confundir CBA, masa de CMS y colistina activa.',
    unit:'mg CBA o millones UI CMS',source:sourceCMS,
    note:'EMA/643444/2014. Conversión NOMINAL para lectura de etiquetas; no es calculadora de dosis, frecuencia, carga, reconstitución ni vía de administración. Los factores de potencia pueden variar según presentación y normativa local. Riesgo de errores graves de medicación: verificar siempre producto y protocolo con farmacia clínica. Revisión independiente obligatoria antes de cualquier uso clínico.'
  }
};

/** Explicit fail-closed validation, including integer ages/Glasgow and enumerated inputs. */
export function calculateRecoveredV27AQ(slug:string, data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AQ[slug];
 if(!cfg)throw new Error('Motor AQ no reconocido');
 for(const f of cfg.inputs){
  const value=data[f.key];
  if(!Number.isFinite(value) || (f.min!==undefined&&value<f.min) || (f.max!==undefined&&value>f.max) || (f.options&&!f.options.some(o=>o.value===value)))throw new Error('Entrada inválida: '+f.label);
 }
 if(slug==='score-peld-trasplante-pediatrico'){
  const d=data;
  if(d.cdcConfirmed!==1)throw new Error('Se requiere Z-score validado de curvas CDC 2000; no asumir un valor sin medir.');
  const years=Math.max(1,Math.min(5.5,d.ageYears));
  const albumin=Math.max(1,Math.min(d.albumin,1.9));
  const bili=Math.max(1,d.bilirubin);
  const inr=Math.max(1,d.inr);
  const creat=d.dialysis===1?1.3:Math.min(1.3,Math.max(.2,d.creatinine));
  const z=Math.min(-2.1,Math.max(-5,d.cdcZ));
  const sum=-.1967*years-1.842*Math.log(albumin)
    +.7854*Math.log(Math.min(4,bili))+.3434*Math.log(Math.min(40,Math.max(4,bili)))
    +1.981*Math.log(Math.min(2,inr))+.7298*Math.log(Math.min(10,Math.max(2,inr)))
    -.1807*z+1.453*Math.log(creat);
  const unrounded=(sum+1.5287)*10+2.82;
  const value=Math.max(6,Math.round(unrounded));
  if(!Number.isFinite(value))throw new Error('PELD-Cr no calculable');
  return {value,unit:cfg.unit,secondary:`PELD-Cr calculado ${unrounded.toFixed(3)} antes de redondear. Aportes usando Z-score CDC ${z.toFixed(2)}, creatinina ${creat.toFixed(2)} mg/dL y edad ${years.toFixed(4)} años. Verificar con calculadora oficial OPTN.`,note:cfg.note};
 }
 if(slug==='colistina-conversion-ui-mg-cba'){
  // EMA labelled IU↔CBA table: 4.5 MIU ≈ 150 mg CBA.
  const inMiu=data.direction===0;
  const value=inMiu?data.amount*(100/3):data.amount*(3/100);
  return {value,unit:inMiu?'mg CBA':'millones UI CMS',secondary:'Conversión aproximada, NO prescripción; compruebe el rótulo y la unidad de potencia del producto.',note:cfg.note};
 }
 const d=data;
 if(!Number.isInteger(d.ageMonths)||!Number.isInteger(d.gcs))throw new Error('Edad en meses y Glasgow deben ser números enteros');
 if(d.ratioType===1 && d.validSpO2!==1)throw new Error('No aplicar relación SpO₂/FiO₂ cuando la saturación medida supera 97 % o se desconoce.');
 const pf=d.ratioType===0, cut1=pf?400:292,cut2=pf?200:220,cut3=pf?100:148;
 let respiratory=0;
 if(d.support!==0 && d.ratio<cut1){
  respiratory=1;
  if(d.support===2 && d.ratio<=cut2)respiratory=2;
  if(d.support===2 && d.ratio<cut3)respiratory=3;
 }
 const age=d.ageMonths;
 const thresholds:readonly [number,number,number][]=[
  [1,17,31],[12,25,39],[24,31,44],[60,32,45],[144,36,49],[216,38,52]
 ];
 const [,low,normal]=thresholds.find(row=>age<row[0])!;
 const bp=d.map<low?2:d.map<normal?1:0;
 const lactate=d.lactate>=11?2:d.lactate>=5?1:0;
 const cardiovascular=d.vasoactives+lactate+bp;
 const abnormalities=Number(d.platelets<100)+Number(d.inr>1.3)+Number(d.ddimer>2)+Number(d.fibrinogen<100);
 const coagulation=Math.min(2,abnormalities);
 const neurological=d.fixedPupils===1?2:d.gcs<=10?1:0;
 const value=respiratory+cardiovascular+coagulation+neurological;
 const qualifies=d.suspectedInfection===1&&value>=2;
 const secondary=`Respiratorio ${respiratory}/3; cardiovascular ${cardiovascular}/6; coagulación ${coagulation}/2; neurológico ${neurological}/2. ${d.suspectedInfection===0?'Sin sospecha de infección declarada: NO se cumplen los criterios de definición de sepsis independientemente del puntaje.':qualifies?`Cumple umbral numérico para criterios Phoenix de sepsis; ${cardiovascular>=1?'con componente cardiovascular (criterio de choque séptico).':'sin componente cardiovascular.'} Confirmar contexto clínico.`:'Puntuación por debajo de 2; NO excluye infección grave ni deterioro posterior.'}`;
 if(!Number.isFinite(value)||value<0||value>13)throw new Error('Puntaje Phoenix fuera de rango');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
