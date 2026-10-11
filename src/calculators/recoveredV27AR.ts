import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27 AR: published, version-labelled criteria; educational only, not clinical approval. */
const number=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const select=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const yes=(key:string,label:string):Entry=>select(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
export const RECOVERED_V27_AR:Record<string,ExpandedSpec> = {
 'deshidratacion-oms-pediatrica':{
  slug:'deshidratacion-oms-pediatrica',
  inputs:[
   yes('hasDiarrhea','¿Niño con diarrea? (población de referencia)'),
   select('mental','Estado general',[{value:0,label:'Alerta, tranquilo'},{value:1,label:'Inquieto o irritable'},{value:2,label:'Letárgico o inconsciente'}]),
   yes('sunkenEyes','Ojos hundidos'),
   select('drinking','Capacidad / actitud al beber',[{value:0,label:'Bebe normalmente'},{value:1,label:'Sediento, bebe con avidez'},{value:2,label:'No puede beber o bebe poco'}]),
   select('skin','Pliegue cutáneo',[{value:0,label:'Vuelve rápidamente'},{value:1,label:'Vuelve lentamente (<2 s)'},{value:2,label:'Vuelve muy lentamente (≥2 s)'}]),
  ],
  formula:'OMS (Pocket Book 2013, tabla 12): deshidratación grave si ≥2 signos graves; si no, alguna deshidratación con ≥2 signos moderados. Sin estas combinaciones, sin deshidratación según el esquema. La deshidratación grave tiene precedencia.',
  unit:'clasificación OMS 0=sin, 1=alguna, 2=grave',source:'https://www.ncbi.nlm.nih.gov/sites/books/NBK154434/',
  note:'Solo para evaluación de niños con diarrea; otros procesos y desnutrición grave pueden alterar los signos. No prescribe volúmenes ni tratamiento. Clasificación orientativa: signos de choque o compromiso de conciencia requieren atención inmediata. Revisión clínica independiente pendiente.'
 },
 'criterios-hemodialisis-litio':{
  slug:'criterios-hemodialisis-litio',inputs:[
   number('lithium','Litio sérico','mEq/L',0,20),
   yes('impairedKidney','Función renal deteriorada según EXTRIP'),
   yes('decreasedConsciousness','Disminución del nivel de conciencia'),
   yes('seizures','Convulsiones'),
   yes('lifeThreateningArrhythmia','Arritmia potencialmente mortal'),
   yes('significantConfusion','Confusión significativa'),
   number('hoursToBelowOne','Tiempo estimado (con manejo óptimo) hasta litio <1 mEq/L','horas',0,300),
  ],
  formula:'EXTRIP 2015, intoxicación por litio: recomienda extracción extracorpórea si función renal alterada y Li>4 mEq/L O disminución de conciencia, convulsiones o arritmia grave. Sugiere si Li>5 mEq/L O confusión significativa O tiempo estimado a Li<1 mEq/L >36 h.',
  unit:'criterio EXTRIP (2=recomendado, 1=sugerido, 0=sin criterio marcado)',source:'https://www.extrip-workgroup.org/lithium',
  note:'Herramienta de identificación de criterios publicados, NO decide iniciar diálisis; evaluación toxicológica urgente. La ausencia de criterios no excluye intoxicación grave; valoración clínica, evolución y cinética seriada. No estima tiempo de eliminación automáticamente. Evidencia EXTRIP de calidad muy baja (1D/2D).'
 },
 'criterios-hrs-aki-sindrome-hepatorrenal':{
  slug:'criterios-hrs-aki-sindrome-hepatorrenal',inputs:[
   yes('cirrhosisAndAscites','¿Cirrosis con ascitis confirmada?'),
   yes('sCrRise48h','¿Creatinina ↑≥0,3 mg/dL en 48 h?'),
   yes('sCrRise7d','¿Creatinina ↑≥50 % del basal en 7 días?'),
   yes('oliguria6h','¿Diuresis ≤0,5 mL/kg/h durante ≥6 h?'),
   select('volumeAssessment','Estado de volemia y reevaluación',[{value:0,label:'No evaluado / datos insuficientes'},{value:1,label:'Hipovolemia: reanimación adecuada, sin mejoría en 24 h'},{value:2,label:'Euvolemia / sobrecarga: sin mejoría tras evaluación de 24 h'},{value:3,label:'Mejoró tras optimización de volumen'}]),
   select('alternativeExplanation','¿Existe una explicación alternativa fuerte como causa principal de lesión renal?',[{value:0,label:'No, después de evaluar causas relevantes'},{value:1,label:'Sí'},{value:2,label:'Aún no se ha evaluado'}]),
  ],
  formula:'ADQI–ICA 2024: cirrosis+ascitis; AKI (creatinina +0,3/48h o +50 %/7 días o oliguria 0,5 mL/kg/h ≥6h); no mejoría tras reevaluación de volumen (cuando se indica reanimación); ninguna causa alternativa fuerte como explicación principal.',
  unit:'criterios ADQI–ICA 2024 (1=cumple criterios documentados; 0=no; 2=datos incompletos)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/',
  note:'2024 ICA/ADQI, NO reutilizar criterio obsoleto de 48 horas de albúmina obligatoria. Se requiere investigación de causas renales alternas; patología renal coexistente no excluye automáticamente HRS-AKI. Esta lista no establece un diagnóstico definitivo ni recomienda vasoconstrictores. Revisión por nefrología/hepatología obligatoria.'
 },
 'criterios-rochester-fiebre-lactante':{
  slug:'criterios-rochester-fiebre-lactante',inputs:[
   number('ageDays','Edad','días completos',0,60),
   number('temperature','Temperatura rectal máxima','°C',35,43),
   yes('wellAppearing','Buen aspecto clínico evaluado por profesional'),
   yes('previouslyHealthy','Previamente sano (a término, sin enfermedad significativa/antibióticos previos, según criterios originales)'),
   yes('noFocalInfection','Sin evidencia de infección focal en exploración'),
   number('wbc','Leucocitos sangre','células/µL',0,100000),
   number('bands','Bandas absolutas sangre','células/µL',0,50000),
   number('urineWbc','Leucocitos urinarios (sedimento centrifugado)','por campo de gran aumento',0,100),
   yes('diarrhea','¿Hay diarrea?'),
   number('stoolWbc','Leucocitos en frotis de heces (si hay diarrea)','por campo de gran aumento',0,100),
   yes('urineExamConfirmed','¿Se examinó al microscopio el sedimento urinario centrifugado?'),
   yes('stoolExamConfirmed','Si hay diarrea, ¿se examinó frotis fecal al microscopio?'),
  ],
  formula:'Rochester (Jaskiewicz et al. 1994) para fiebre rectal ≥38 °C en lactantes ≤60 días: buen estado general, previamente sano, sin foco, leucocitos 5.000–15.000/µL, bandas ≤1.500/µL, sedimento urinario <10 leucocitos/campo y en caso de diarrea, heces ≤5/campo.',
  unit:'criterios Rochester originales (1=cumple perfil bajo riesgo; 0=no cumple)',source:'https://pubmed.ncbi.nlm.nih.gov/8065869/',
  note:'BAJO RIESGO NO ES RIESGO CERO ni indicación para alta o evitar antibióticos. Herramienta histórica: valoración de lactante febril y protocolos modernos AAP 2021 según edad y contexto prevalecen; un recién nacido febril necesita atención urgente. Requiere hemocultivo/estudios indicados conforme a normativa clínica vigente.'
 },
 'clasificacion-figo-cancer-cervix':{
  slug:'clasificacion-figo-cancer-cervix',inputs:[
   yes('stagingComplete','¿Datos de imagen/anatomía patológica y extensión revisados por profesional?'),
   yes('distant','Metástasis a distancia'),
   yes('bladderRectumMucosa','Invasión comprobada de mucosa vesical/rectal o extensión más allá de pelvis verdadera'),
   yes('paraAortic','Ganglios paraaórticos positivos'),
   yes('pelvicNodes','Ganglios pélvicos positivos'),
   select('nodeMethod','Si hay ganglios positivos, fundamento',[{value:0,label:'Sin ganglios positivos'},{value:1,label:'Imagen radiológica (r)'},{value:2,label:'Patología (p)'}]),
   yes('pelvicWallHydro','Extensión pared pélvica o hidronefrosis atribuible al tumor'),
   yes('lowerVagina','Invasión del tercio inferior de la vagina'),
   yes('parametrium','Invasión parametrial (sin pared pélvica)'),
   yes('upperVagina','Invasión 2/3 superiores de la vagina (sin parametrios)'),
   yes('microscopicOnly','Carcinoma solo visible por microscopía'),
   number('invasion','Profundidad máxima de invasión estromal','mm',0.001,100),
   number('diameter','Mayor diámetro tumoral medido','cm',0.01,40),
  ],
  formula:'FIGO cérvix revisión 2018 publicada 2019: IVB metástasis distante; IVA órganos pélvicos; IIIC2 ganglios paraaórticos; IIIC1 ganglios pélvicos; IIIB pared/hidronefrosis; IIIA vagina distal; IIB parametrio; IIA vagina superior; IA microinvasión <5mm (IA1 <3; IA2 ≥3); IB diámetro (<2, 2–<4, ≥4cm).',
  unit:'estadio FIGO 2018',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6393641/',
  note:'Solo clasificación descriptiva FIGO 2018, no recomendaciones terapéuticas. Interpretación con comité oncológico; existe actualización de definiciones en publicaciones posteriores: verificar versión clínica local. No utilizar con resultados incompletos, no mezclar supuestos radiológicos/patológicos de ganglios; documentar r/p. NO corresponde a algoritmo de estadificación independiente.'
 },
};
export function calculateRecoveredV27AR(slug:string,data:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_AR[slug]; if(!cfg) throw new Error('Motor V27 AR inexistente');
 for(const f of cfg.inputs){const n=data[f.key];if(!Number.isFinite(n)||f.min!==undefined&&n<f.min||f.max!==undefined&&n>f.max||f.options&&!f.options.some(o=>o.value===n)) throw new Error('Entrada inválida o faltante: '+f.label);}
 const d=(k:string)=>data[k]; let value=0,unit=cfg.unit,secondary='';
 switch(slug){
  case 'deshidratacion-oms-pediatrica':{
   if(!d('hasDiarrhea'))throw new Error('La clasificación OMS aquí exige diarrea como contexto de evaluación.');
   const severe=Number(d('mental')===2)+d('sunkenEyes')+Number(d('drinking')===2)+Number(d('skin')===2);
   const some=Number(d('mental')===1)+d('sunkenEyes')+Number(d('drinking')===1)+Number(d('skin')===1);
   // WHO also counts one severe and one some-dehydration sign as some dehydration.
   // Count DISTINCT abnormal domains: do not double count sunken eyes.
   const any=Number(d('mental')!==0)+d('sunkenEyes')+Number(d('drinking')!==0)+Number(d('skin')!==0);
   value=severe>=2?2:any>=2?1:0;
   secondary=`Signos graves: ${severe}/4. Signos de alguna deshidratación: ${some}/4. ${['No alcanza combinación de signos OMS para deshidratación; reevaluar clínicamente.','Compatible con alguna deshidratación (Plan B según contexto).','Compatible con deshidratación GRAVE: situación de urgencia pediátrica.'][value]}`;
   break;
  }
  case 'criterios-hemodialisis-litio':{
   const recommend=d('impairedKidney')===1&&d('lithium')>4||d('decreasedConsciousness')===1||d('seizures')===1||d('lifeThreateningArrhythmia')===1;
   const suggest=d('lithium')>5||d('significantConfusion')===1||d('hoursToBelowOne')>36;
   value=recommend?2:suggest?1:0;
   secondary=['No se han marcado criterios EXTRIP (esto NO excluye toxicidad).','EXTRIP: criterio de tratamiento extracorpóreo SUGERIDO (2D).','EXTRIP: criterio de tratamiento extracorpóreo RECOMENDADO (1D).'][value]+' Consultar toxicología y nefrología de urgencia.';
   break;
  }
  case 'criterios-hrs-aki-sindrome-hepatorrenal':{
   const aki=d('sCrRise48h')===1||d('sCrRise7d')===1||d('oliguria6h')===1;
   const missing=d('volumeAssessment')===0||d('alternativeExplanation')===2;
   value=!d('cirrhosisAndAscites')||!aki||d('volumeAssessment')===3||d('alternativeExplanation')===1?0:missing?2:1;
   secondary=value===1?'Cumple los criterios declarados HRS-AKI ADQI/ICA 2024: exige confirmación y exclusión etiológica presencial.':value===2?'Insuficientes datos de volemia/evaluación de causas para clasificar.':'No documenta simultáneamente los criterios ADQI/ICA 2024; no excluye otra AKI.';
   break;
  }
  case 'criterios-rochester-fiebre-lactante':{
   if(!Number.isInteger(d('ageDays'))||!Number.isInteger(d('urineWbc'))||!Number.isInteger(d('stoolWbc')))throw new Error('Edad y recuentos microscópicos deben ser enteros');
   if(d('bands')>d('wbc'))throw new Error('Las bandas no pueden superar leucocitos absolutos.');
   if(!d('urineExamConfirmed')||(d('diarrhea')&&!d('stoolExamConfirmed')))throw new Error('Rochester requiere resultados reales de microscopía de orina y heces cuando hay diarrea.');
   if(d('temperature')<38)throw new Error('Rochester solo corresponde a lactantes febriles con temperatura rectal ≥38 °C.');
   if(!d('diarrhea')&&d('stoolWbc')!==0)throw new Error('Si no hay diarrea, el campo de leucocitos fecales debe ser cero.');
   value=Number(d('wellAppearing')===1&&d('previouslyHealthy')===1&&d('noFocalInfection')===1&&d('wbc')>=5000&&d('wbc')<=15000&&d('bands')<=1500&&d('urineWbc')<10&&(d('diarrhea')===0||d('stoolWbc')<=5));
   secondary=value===1?'Cumple condiciones históricas Rochester de menor riesgo de infección bacteriana grave. NO autoriza alta ni omisión de estudios o antibióticos.':'No cumple uno o más requisitos históricos Rochester; amerita evaluación de riesgo acorde con protocolos actuales.';
   break;
  }
  case 'clasificacion-figo-cancer-cervix':{
   if(!d('stagingComplete'))throw new Error('Se requiere revisión profesional de estudios completos para estadificar.');
   if((d('paraAortic')||d('pelvicNodes'))&&d('nodeMethod')===0)throw new Error('Registrar si afectación ganglionar se confirmó por imagen o patología.');
   if(!(d('paraAortic')||d('pelvicNodes'))&&d('nodeMethod')!==0)throw new Error('Sin ganglios positivos, método ganglionar debe ser ninguno.');
   if(d('microscopicOnly')&&d('invasion')>=5)throw new Error('La etapa microinvasiva FIGO IA requiere invasión menor a 5 mm (versión 2018).');
   if(!d('microscopicOnly')&&d('invasion')<5&&!d('distant')&&!d('bladderRectumMucosa')&&!d('paraAortic')&&!d('pelvicNodes')&&!d('pelvicWallHydro')&&!d('lowerVagina')&&!d('parametrium')&&!d('upperVagina'))throw new Error('Para FIGO IB sin extensión extra-cervical se exige invasión estromal de ≥5 mm documentada; revisar la categoría microinvasiva y los datos.');
   let stage='';
   if(d('distant'))stage='IVB';
   else if(d('bladderRectumMucosa'))stage='IVA';
   else if(d('paraAortic'))stage='IIIC2'+(d('nodeMethod')===1?'r':'p');
   else if(d('pelvicNodes'))stage='IIIC1'+(d('nodeMethod')===1?'r':'p');
   else if(d('pelvicWallHydro'))stage='IIIB';
   else if(d('lowerVagina'))stage='IIIA';
   else if(d('parametrium'))stage='IIB';
   else if(d('upperVagina'))stage=d('diameter')<4?'IIA1':'IIA2';
   else if(d('microscopicOnly'))stage=d('invasion')<3?'IA1':'IA2';
   else stage=d('diameter')<2?'IB1':d('diameter')<4?'IB2':'IB3';
   value=Number(stage.startsWith('IV')?4:stage.startsWith('III')?3:stage.startsWith('II')?2:1);
   unit=`estadio FIGO ${stage} (2018)`;
   secondary=`Estadio descriptivo ${stage}. Se aplicó precedencia de extensión distante, órganos, ganglios y luego extensión local; confirmar con comité oncológico y versión FIGO correspondiente.`;
   break;
  }
  default: throw new Error('Motor V27 AR sin algoritmo');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit,secondary,note:cfg.note};
}
