import type {ExpandedSpec, ExpandedAnswer, Entry} from './expandedV27';
/** V27-BB — explicit versions and restrictions; NOT independently validated for clinical use. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opts=(key:string,label:string,pairs:Array<[number,string]>):Entry=>({key,label,options:pairs.map(([value,label])=>({value,label}))});
const yn=(key:string,label:string):Entry=>opts(key,label,[[0,'No'],[1,'Sí']]);
const yes=()=>yn('verified','Evaluación integral por profesional y fuente/versión verificadas');
const cap1=[
 ['varices','Varices visibles'],['ibd','Enfermedad inflamatoria intestinal'],['legEdema','Edema de piernas'],
 ['recentMI','Infarto miocardio en último mes'],['chf','Insuficiencia cardíaca'],['infection','Infección grave reciente'],
 ['lung','Enfermedad pulmonar crónica aplicable'],['smoking','Tabaco en el último mes'],
 ['insulin','Diabetes tratada con insulina'],['chemotherapy','Quimioterapia'],['transfusion','Transfusiones'],
 ['priorMajor','Cirugía mayor previa en último mes'],['estrogen','Terapia hormonal de riesgo'],
 ['pregnant','Embarazo o puerperio en último mes'],['obstetric','Antecedentes obstétricos trombofílicos aplicables']
] as const;
const cap2=[['cancer','Cáncer actual o pasado, excluido cutáneo no melanoma'],['cast','Yeso inmovilizador en el último mes'],
 ['centralLine','Acceso venoso central último mes'],['bed72','Inmovilidad ≥72 horas']] as const;
const cap3=[['familyVte','Antecedente familiar de TEV']] as const;
const cap5=[['fracture','Fractura cadera, pelvis o pierna'],['trauma','Trauma grave último mes'],
 ['spinal','Lesión medular con parálisis último mes'],['stroke','Ictus último mes']] as const;
export const RECOVERED_V27_BB:Record<string,ExpandedSpec>={
 'clasificacion-chicago-motilidad-esofagica':{
  slug:'clasificacion-chicago-motilidad-esofagica',
  inputs:[yes(),opts('device','Sistema de manometría HRM',[[0,'Medtronic (umbral IRP 15/12)'],[1,'Laborie/Diversatek (22/15)']]),
   yn('complete','Protocolo HRM completo con 10 degluciones supinas y posición erguida'),
   n('supIrp','Mediana IRP supina','mmHg',0,100),n('uprIrp','Mediana IRP erguida','mmHg',0,100),
   n('failed','Degluciones con peristalsis fallida (DCI <100) de 10','conteo',0,10),
   n('premature','Contracciones prematuras/espásticas confirmadas de 10','conteo',0,10),
   n('ineffective','Degluciones ineficaces totales de 10 (INCLUYE fallidas)','conteo',0,10),
   n('hyper','Degluciones hipercontráctiles (DCI >8000) de 10','conteo',0,10),
   n('pep','Degluciones con presurización panesofágica de 10','conteo',0,10),
   n('ibp','Degluciones supinas con presión intrabolo elevada de 10','conteo',0,10),
   yn('symptoms','Disfagia o dolor torácico no cardíaco documentado'),yn('support','Prueba adicional TBE/FLIP compatible con obstrucción'),
   yn('exclude','Se han descartado causas secundarias y artefactos relevantes')],
  formula:'Chicago Classification v4.0: umbrales IRP específicos de fabricante/postura; 100% fallidas, ≥20% prematuras, ≥20% hipercontráctiles, >70% ineficaces o ≥50% fallidas. EGJOO necesita IRP anormal en ambas posturas, ≥20% presión intrabolo, síntomas y confirmación TBE/FLIP para relevancia clínica.',
  unit:'código de patrón manométrico CCv4.0 (NO escala ordinal)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8034247/',
  note:'Evaluación informativa limitada al protocolo HRM supino primario. El código numérico es solo identificador de categoría: NO gravedad ni probabilidad. El diagnóstico definitivo necesita lectura integral de la manometría y pruebas confirmatorias; patrones discordantes/inconclusos no se tratan como normales. No indica tratamiento.'
 },
 'score-crash-toxicidad-quimioterapia':{
  slug:'score-crash-toxicidad-quimioterapia',
  inputs:[yes(),n('age','Edad de persona mayor candidata a quimioterapia','años',70,120),
    n('dbp','Presión arterial diastólica previa','mmHg',20,150),n('iadl','IADL (escala original 10–29) ya puntuado','puntos',10,29),
    n('ldh','LDH sérica','U/L',0,5000),n('ldhUln','Límite superior normal LDH local','U/L',100,1500),
    n('max2','Índice MAX2 REAL del esquema quimioterápico (0 a 1)','probabilidad histórica',0,1),
    n('ecog','ECOG PS documentado (0–4)','puntos',0,4),
    n('mmse','Mini-Mental previamente administrado y puntuado','0–30',0,30),
    n('mna','Mini Nutritional Assessment puntuado por profesional','0–30',0,30),
    yn('regimen','MAX2 obtenido del mismo régimen y población aplicable, no estimado por el sitio')],
  formula:'CRASH original (Extermann 2012): hematológico = (PAD>72) + (IADL<26) + 2(LDH>459 U/L si LSN=618; en otros laboratorios LDH>0,74×LSN) + puntos MAX2; no hematológico = ECOG 0/1/2 + 2(MMSE<30) + 2(MNA<28) + puntos MAX2; total combinado = H + NH − puntos MAX2.',
  unit:'puntos CRASH combinado (0–12)',source:'https://acsjournals.onlinelibrary.wiley.com/doi/full/10.1002/cncr.26646',
  note:'Modelo histórico de adultos ≥70 años. MAX2 DEBE proceder de datos originales verificables del mismo esquema, no de una estimación del usuario ni de la aplicación. Instrumentos MMSE, MNA e IADL requieren sus formularios oficiales autorizados. No estima probabilidad individual ni determina reducir/suspender quimioterapia. Validación y licencias comerciales pendientes.'
 },
 'score-caprini-tromboprofilaxis-quirurgica':{
  slug:'score-caprini-tromboprofilaxis-quirurgica',
  inputs:[yes(),n('age','Edad','años',18,120),n('bmi','IMC','kg/m²',12,80),
   opts('surgery','Procedimiento quirúrgico',[[0,'Ninguno'],[1,'Menor <45 min'],[2,'Mayor >45 min'],[3,'Artroplastia programada de cadera/rodilla']]),
   yn('over2h','Cirugía supera 2 horas incluyendo anestesia'),
   opts('mobility','Movilidad reducida',[[0,'No'],[1,'Menos de 72 h'],[2,'72 horas o más']]),
   yn('femaleEligible','Paciente con factores reproductivos/hormonales femeninos aplicables'),
   ...cap1.map(([key,label])=>yn(key,label)),...cap2.map(([key,label])=>yn(key,label)),...cap3.map(([key,label])=>yn(key,label)),...cap5.map(([key,label])=>yn(key,label)),
   n('vteEpisodes','Episodios TEV previos distintos (TVP/EP/TVS; no contar TVP+EP simultáneos doble)','episodios',0,6),
   n('thrombophilia','Marcadores de trombofilia confirmados distintos','marcadores',0,8)],
  formula:'Caprini RAM edición 2013: suma factores de 1, 2, 3 y 5 puntos. Edad 41–60=1, 61–74=2, ≥75=3; cirugía menor=1, mayor=2, artroplastia cadera/rodilla=5. Añadir factores aplicables; TEV previo y marcadores trombofilia: 3 puntos por evento/ marcador distintos.',
  unit:'puntos Caprini 2013',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6714938/',
  note:'Modelo 2013, no 2005. Evaluación perioperatoria completa y revisión de combinaciones y episodios indispensables; ninguna puntuación prescribe profilaxis, anticoagulación ni duración. Contiene factores introducidos en 2013 con evidencia variable. Derechos de uso clínico/comercial por revisar antes de difusión, y validación por subpoblación pendiente.'
 }
};
export function calculateRecoveredV27BB(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_BB[slug];if(!cfg)throw Error('Motor BB desconocido');
 // Validate all fields, including enumerations, integer counts and non-finite numbers.
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)|| (f.options?!f.options.some(o=>o.value===x):x<(f.min??-Infinity)||x>(f.max??Infinity)))throw Error('Entrada inválida: '+f.key);}
 const d=(k:string)=>data[k];if(d('verified')!==1)throw Error('Requiere revisión profesional del instrumento completo');
 let value=0,secondary='';
 if(slug==='score-crash-toxicidad-quimioterapia'){
  for(const k of ['age','iadl','ecog','mmse','mna'])if(!Number.isInteger(d(k)))throw Error('Puntuación ordinal o edad no entera: '+k);
  if(d('regimen')!==1)throw Error('CRASH requiere MAX2 original del régimen; no se puede deducir por nombre de medicamento');
  const chem=d('max2')<0.45?0:d('max2')<=0.57?1:2;
  const h=Number(d('dbp')>72)+Number(d('iadl')<26)+2*Number(d('ldh')>(d('ldhUln')===618?459:0.74*d('ldhUln')))+chem;
  const nh=(d('ecog')===0?0:d('ecog')<=2?1:2)+2*Number(d('mmse')<30)+2*Number(d('mna')<28)+chem;
  value=h+nh-chem;
  secondary=`CRASH hematológico ${h}/6 · no hematológico ${nh}/8 · total combinado ${value}/12 (MAX2 contado una sola vez). Sin predicción individual de mortalidad ni recomendaciones de quimioterapia.`;
 }else if(slug==='clasificacion-chicago-motilidad-esofagica'){
  if(d('complete')!==1||d('exclude')!==1)throw Error('Protocolo manométrico incompleto o posibles causas secundarias. Clasificación bloqueada.');
  for(const k of ['failed','premature','ineffective','hyper','pep','ibp'])if(!Number.isInteger(d(k)))throw Error('Conteos deben ser enteros');
  if(d('failed')+d('premature')>10||d('ineffective')<d('failed')||d('hyper')+d('failed')>10)throw Error('Inconsistencia de clasificación de degluciones');
  const sup=d('supIrp')>=[15,22][d('device')],upr=d('uprIrp')>=[12,15][d('device')];
  let name='Patrón inconcluso; ampliar estudio';value=12;
  if(sup && d('failed')===10){ value=d('pep')>=2?2:1;name=value===2?'Acalasia tipo II (patrón)':'Acalasia tipo I (patrón)'; }
  else if(sup && d('premature')>=2&&d('failed')+d('premature')===10){value=3;name='Acalasia tipo III (patrón espástico sin peristalsis conservada)';}
  else if(sup&&upr&&d('ibp')>=2){value=d('symptoms')&&d('support')?5:4;name=value===5?'EGJOO clínicamente relevante con soporte':'EGJOO: solo patrón manométrico, clínicamente inconcluso';}
  else if(!sup&&!upr){
   if(d('failed')===10){value=6;name='Contractilidad ausente';}
   else if(d('premature')>=2){value=d('symptoms')?7:12;name=d('symptoms')?'Espasmo esofágico distal (patrón compatible)':'Patrón espástico sin síntomas; relevancia inconclusa';}
   else if(d('hyper')>=2){value=d('symptoms')?8:12;name=d('symptoms')?'Patrón de esófago hipercontráctil':'Hipercontractilidad sin síntomas; relevancia inconclusa';}
   else if(d('ineffective')>=8||d('failed')>=5){value=9;name='Motilidad esofágica ineficaz concluyente';}
   else if(d('ineffective')>=5){value=10;name='Motilidad ineficaz inconclusa; solicitar pruebas complementarias';}
   else {value=11;name='No se documentan patrones mayores con los datos aportados';}
  }
  secondary=name+'. Código '+value+' NO expresa intensidad. Revisar imágenes, límites de equipo, pruebas y síntomas.';
 } else if(slug==='score-caprini-tromboprofilaxis-quirurgica'){
  if(!Number.isInteger(d('age'))||!Number.isInteger(d('vteEpisodes'))||!Number.isInteger(d('thrombophilia')))throw Error('Edad, episodios y marcadores deben ser enteros');
  if(d('surgery')===0&&d('over2h')===1)throw Error('Tiempo de cirugía sin cirugía documentada');
  if(d('surgery')===3&&d('over2h')===1)throw Error('2013: tiempo >2h no se añade a artroplastia cadera/rodilla');
  if(!d('femaleEligible')&&['estrogen','pregnant','obstetric'].some(k=>d(k)))throw Error('Factores reproductivos inconsistentes con paciente');
  value=(d('age')>=75?3:d('age')>=61?2:d('age')>=41?1:0)+[0,1,2,5][d('surgery')]+(d('over2h')?1:0)+(d('mobility')===1?1:d('mobility')===2?2:0)+(d('bmi')>25?1:0)+(d('bmi')>40?1:0);
  for(const [key] of cap1)value+=d(key);
  for(const [key] of cap2)value+=2*d(key);
  for(const [key] of cap3)value+=3*d(key);
  for(const [key] of cap5)value+=5*d(key);
  value+=3*(d('vteEpisodes')+d('thrombophilia'));
  const group=value<=1?'bajo':value===2?'moderado':value<=4?'alto':'muy alto';
  secondary=`Estratificación clásica Caprini 2013: ${group}. NO define dosis de anticoagulantes ni necesidad individual de profilaxis. Confirmar derechos y factores acumulables.`;
 }else throw Error('Motor no implementado');
 if(!Number.isFinite(value))throw Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
