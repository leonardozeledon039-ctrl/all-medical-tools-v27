import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27 AW: published historical definitions; no clinical approval or treatment instructions. */
const yn=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const opt=(key:string,label:string,values:[number,string][]):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
export const RECOVERED_V27_AW:Record<string,ExpandedSpec>={
 'bclc-carcinoma-hepatocelular':{
  slug:'bclc-carcinoma-hepatocelular',inputs:[
   yn('hcc','Carcinoma hepatocelular confirmado'),
   opt('function','Función hepática y elegibilidad trasplante',[[0,'Preservada / funcionalmente compensada'],[1,'Hepatopatía terminal y SIN opción de trasplante'],[2,'Hepatopatía terminal pero elegible/pendiente de valoración de trasplante']]),
   opt('ps','ECOG performance status atribuible al cáncer',[[0,'0: asintomático'],[1,'1: síntomas atribuibles al cáncer'],[2,'2: síntomas atribuibles al cáncer'],[3,'3: síntomas severos atribuibles al cáncer'],[4,'4: postrado atribuible al cáncer']]),
   n('nodules','Número de nódulos tumorales confirmados','',1,100),
   n('largest','Diámetro del mayor nódulo','cm',0.01,50),
   yn('vascular','Invasión vascular macroscópica'),yn('spread','Extensión extrahepática')
  ],formula:'BCLC versión 2022: D=PS>2 por cáncer o función hepática terminal sin opción de trasplante; C=invasión vascular/extensión extrahepática o PS 1–2 por cáncer (con función preservada); B=multinodular fuera de criterios A, PS0; A=un nódulo de cualquier tamaño o ≤3 nódulos todos ≤3 cm, PS0; 0=nódulo único ≤2 cm, PS0; todos 0–C requieren función preservada en este resumen.',unit:'categoría ordinal BCLC 2022 (0=0, 1=A, 2=B, 3=C, 4=D)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8866082/',note:'Solo clasificación orientativa de versión BCLC 2022. El artículo distingue función hepática, síntomas relacionados con cáncer y criterios de trasplante; la heterogeneidad de BCLC-B exige junta multidisciplinaria. NO recomienda tratamientos, supervivencia ni idoneidad para trasplante. Los casos con función hepática terminal y opción de trasplante se bloquean para revisión especializada.'
 },
 'parkland-pediatrico-con-mantenimiento':{
  slug:'parkland-pediatrico-con-mantenimiento',inputs:[
   n('age','Edad','años',0,17),n('weight','Peso pediátrico','kg',1,30),n('burn','Superficie corporal con quemadura ≥2.º grado','% SCQ',10,95),
   opt('method','Variante seleccionada por protocolo',[[4,'Parkland clásico 4 mL/kg/%SCQ'],[3,'Pauta 3 mL/kg/%SCQ (NO es Parkland clásico)']]),
   yn('confirm','Equipo de quemados confirmó método, área y necesidad de reanimación')
  ],formula:'Volumen histórico de cristaloide en 24h = factor × peso (kg) × %SCQ (sin quemaduras superficiales); mantenimiento pediátrico 4-2-1 = 4 mL/kg/h primeros 10 kg + 2 mL/kg/h siguientes 10 kg + 1 mL/kg/h por encima de 20 kg. TOTAL teórico = volumen quemadura + 24 × mantenimiento.',unit:'mL totales/24h teóricos, no pauta de infusión',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6246875/',note:'Solamente estimación de libro/pauta histórica, NO recomendación de volumen para administrar. Parkland original usa 4 mL; otras guías pediátricas usan 3 mL y ajustes por diuresis. El mantenimiento se suma por separado SOLO a estas fórmulas basadas en peso (no duplicarlo si se usa Galveston). Riesgo grave de sobrecarga/hipovolemia; exige atención de centro de quemados, monitorización y ajuste horario. Peso máximo aquí 30 kg para acotar la población con indicación habitual de mantenimiento separado.'
 },
 'formula-galveston-quemaduras-pediatricas':{
  slug:'formula-galveston-quemaduras-pediatricas',inputs:[
   n('age','Edad','años',0,17),n('weight','Peso','kg',0.5,120),n('height','Talla','cm',30,210),n('burn','Superficie corporal TOTAL quemada, excluyendo quemaduras superficiales','%',1,99),
   yn('assessed','Confirmación: estimación SCQ realizada por personal capacitado')
  ],formula:'Galveston histórico: SC total Mosteller = √(peso[kg] × talla[cm]/3600) m²; SC quemada = SC total × %SCQ/100; estimación teórica 24 h = 5000 mL/m² × SC quemada + 2000 mL/m² × SC total.',unit:'mL/24 h (estimación teórica de Galveston)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11166384/',note:'Fórmula histórica pediátrica; NO constituye prescripción o tasa de infusión. La reposición requiere titulación por perfusión/diuresis, tiempo desde la quemadura, monitorización intensiva y protocolo de centro de quemados. Pueden producirse sobrehidratación o déficit graves; las quemaduras superficiales no deben contabilizarse. No sustituye evaluación inmediata de urgencias.'
 },
 'criterios-philadelphia-fiebre-lactante':{
  slug:'criterios-philadelphia-fiebre-lactante',inputs:[
   n('days','Edad','días completos',29,60),yn('fever','Fiebre documentada ≥38 °C'),
   yn('well','Buen aspecto y examen sin foco'),n('wbc','Leucocitos periféricos','células/µL',0,100000),
   n('bands','Relación bandas / neutrófilos totales','proporción',0,1),
   n('csf','Leucocitos LCR','células/µL',0,100000),yn('csfNeg','Gram de LCR sin bacterias'),
   n('urine','Leucocitos sedimento urinario','por campo alto poder',0,500),yn('urineNeg','Gram/sedimento urinario sin bacterias'),
   opt('cxr','Radiografía de tórax',[[0,'No indicada (sin signos respiratorios)'],[1,'Realizada: sin infiltrado'],[2,'Infiltrado o radiografía indicada no realizada']]),
   opt('stool','Evaluación deposiciones',[[0,'Sin diarrea / no indicada'],[1,'Con diarrea: sin sangre y pocos o ningún leucocito'],[2,'Con diarrea: anormal o estudio indicado no realizado']])
  ],formula:'Criterios históricos Philadelphia (29–60 días): buen aspecto, fiebre, leucocitos <15000/µL, relación bandas/neutrófilos <0.20, LCR <8 leucocitos/µL y Gram negativo, orina <10 leucocitos/campo y sin bacterias, imagen torácica y heces normales cuando estén indicadas.',unit:'1=todos los criterios históricos de bajo riesgo; 0=no cumple',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7173579/',note:'Philadelphia HISTÓRICO, no el protocolo CHOP actual ni la guía AAP 2021. Una clasificación de bajo riesgo NO excluye bacteriemia/meningitis ni permite alta domiciliaria o retrasar cultivos, antimicrobianos o evaluación pediátrica. El algoritmo exige las pruebas especificadas, no genera consejo terapéutico.'
 },
 'criterios-hsa-perimesencefalica':{
  slug:'criterios-hsa-perimesencefalica',inputs:[
   yn('sah','Hemorragia subaracnoidea confirmada por TC'),
   n('hours','Horas desde inicio a TC inicial','h',0,72),
   yn('center','Epicentro del sangrado anterior al mesencéfalo/puente'),
   yn('fissure','Extensión franca lateral en cisura de Silvio o interhemisférica anterior'),
   yn('ivh','Hemorragia intraventricular franca'),yn('iph','Hematoma intraparenquimatoso'),
   opt('angio','Angiografía vascular interpretada',[[0,'No realizada / evaluación pendiente'],[1,'Sin aneurisma ni otra causa identificada'],[2,'Aneurisma u otra causa identificada']])
  ],formula:'Patrón perimesencefálico clásico Rinkel 1991: centro anterior al tronco, sin ocupación franca lateral de cisuras de Silvio/interhemisférica anterior, sin sangrado intraventricular franco ni hematoma intraparenquimatoso. La designación NO aneurismática requiere evaluación vascular adecuada negativa.',unit:'1=compatible con patrón en TC; 0=no cumple patrón',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9475169/',note:'Solo tipología de distribución de hemorragia en TC temprana; NO descarta aneurisma. La hemorragia subaracnoidea es urgencia neurovascular y requiere evaluación especializada incluso con patrón típico. No retirar investigaciones ni alta a partir de este resultado.'
 },
 'conversor-opioides-mme-morfina':{
  slug:'conversor-opioides-mme-morfina',inputs:[
   opt('drug','Opioide oral (sin combinar formulaciones)',[[0,'Codeína oral'],[1,'Hidrocodona oral'],[2,'Hidromorfona oral'],[3,'Morfina oral'],[4,'Oxicodona oral'],[5,'Oximorfona oral'],[6,'Tapentadol oral'],[7,'Tramadol oral']]),
   n('mg','Cantidad total del opioide ya administrada o prescrita por día','mg/día',0.01,10000),
   yn('oral','¿Es exactamente una formulación oral, con dosis total diaria en mg confirmada?')
  ],formula:'CDC 2022 MME/día = mg/día del fármaco oral × factor: codeína 0.15, hidrocodona 1, hidromorfona 5, morfina 1, oxicodona 1.5, oximorfona 3, tapentadol 0.4, tramadol 0.2. No se admiten fentanilo, metadona ni otras vías.',unit:'MME/día para comparación epidemiológica (CDC 2022)',source:'https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm',note:'Equivalente en mg de morfina (MME) de CDC 2022 para registros de opioides: NO es dosis equianalgésica ni una conversión segura para cambiar medicamentos, aumentar o ajustar dosis. Diferente de otras versiones CDC (hidromorfona oral 5 en tabla 2022). No usar para abstinencia, sedación ni decisión de prescripción; algunos fármacos tienen farmacología distinta. Excluye metadona, fentanilo y buprenorfina por complejidad.'
 },
 'exanguinotransfusion-neonatal-doble-volumen':{
  slug:'exanguinotransfusion-neonatal-doble-volumen',inputs:[
   n('weight','Peso del recién nacido','kg',0.35,8),
   opt('gest','Clasificación gestacional',[[0,'A término (≥37 semanas)'],[1,'Pretérmino (<37 semanas)']]),
   opt('blood','Volumen sanguíneo estimado elegido por protocolo local',[[80,'80 mL/kg'],[85,'85 mL/kg'],[90,'90 mL/kg'],[100,'100 mL/kg']]),
   yn('verified','El equipo neonatal confirmó el volumen con protocolo de hemoterapia del centro')
  ],formula:'Volumen teórico doble = 2 × peso (kg) × volumen sanguíneo por kg seleccionado (mL/kg); los protocolos neonatal y de banco de sangre difieren entre 80–100 mL/kg.',unit:'mL teóricos de intercambio doble',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4607607/',note:'NO es indicación de exanguinotransfusión, orden de producto o método de realización. Procedimiento neonatal de alto riesgo: verificar tipo de componente, compatibilidad, hematocrito, monitorización y volumen según protocolo y equipo de neonatología/hemoterapia. El parámetro de volemia debe ser seleccionado explícitamente y justificado institucionalmente.'
 }
};
export function calculateRecoveredV27AW(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AW[slug];if(!cfg)throw Error('AW sin motor');
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||(f.min!==undefined&&x<f.min)||(f.max!==undefined&&x>f.max)||(f.options&&!f.options.some(o=>o.value===x)))throw Error('Entrada inválida/ausente: '+f.label);}
 const d=(k:string)=>data[k]; let value:number,secondary='';
 if(slug==='bclc-carcinoma-hepatocelular'){
  if(!d('hcc'))throw Error('BCLC exige diagnóstico confirmado de HCC');
  if(!Number.isInteger(d('nodules')))throw Error('Nódulos: número entero');
  if(d('function')===2)throw Error('BCLC 2022: paciente con enfermedad hepática avanzada candidato/pendiente a trasplante requiere estadificación clínica individual, no automática');
  if(d('ps')>=3||d('function')===1)value=4;
  else if(d('ps')===1||d('ps')===2||d('vascular')||d('spread'))value=3;
  else if(d('nodules')===1&&d('largest')<=2)value=0;
  else if(d('nodules')===1||(d('nodules')<=3&&d('largest')<=3))value=1;
  else value=2;
  secondary=`BCLC ${['0 (muy precoz)','A (precoz)','B (intermedio)','C (avanzado)','D (terminal)'][value]}, versión 2022. Requiere valoración por equipo hepatología-oncología; no define tratamiento.`;
 }else if(slug==='parkland-pediatrico-con-mantenimiento'){
  if(!d('confirm'))throw Error('Superficie quemada y protocolo deben verificarse en equipo de quemados');
  const w=d('weight'),maintenance=4*Math.min(10,w)+2*Math.max(0,Math.min(10,w-10))+Math.max(0,w-20);
  const burnComponent=d('method')*w*d('burn');
  value=burnComponent+24*maintenance;
  secondary=`Componente de reanimación ${burnComponent.toFixed(1)} mL/24h con factor ${d('method')} + mantenimiento ${maintenance.toFixed(1)} mL/h (${(24*maintenance).toFixed(1)} mL/24h). No usar como velocidad de infusión ni sin titulación clínica.`;
 }else if(slug==='formula-galveston-quemaduras-pediatricas'){
  if(!d('assessed'))throw Error('SCQ requiere valoración profesional');
  const bsa=Math.sqrt(d('weight')*d('height')/3600), loss=5000*bsa*d('burn')/100,maintenance=2000*bsa;
  value=loss+maintenance;
  secondary=`SC Mosteller ${bsa.toFixed(3)} m²; componente quemadura ${loss.toFixed(1)} mL/24h; componente mantenimiento ${maintenance.toFixed(1)} mL/24h. SOLO estimación descriptiva; no representa volumen administrable sin ajuste clínico.`;
 }else if(slug==='criterios-philadelphia-fiebre-lactante'){
  if(!Number.isInteger(d('days'))||!Number.isInteger(d('wbc'))||!Number.isInteger(d('csf'))||!Number.isInteger(d('urine')))throw Error('Edad y conteos celulares deben ser enteros');
  if(!d('fever'))throw Error('Protocolo para lactantes febriles; no extrapolar a afebriles');
  value=Number(!!d('well')&&d('wbc')<15000&&d('bands')<0.20&&d('csf')<8&&!!d('csfNeg')&&d('urine')<10&&!!d('urineNeg')&&d('cxr')!==2&&d('stool')!==2);
  secondary=value?'Cumple el cribado histórico Philadelphia. Esto NO descarta infección bacteriana invasiva.':'No cumple todos los criterios históricos Philadelphia; requiere evaluación pediátrica urgente.';
 }else if(slug==='criterios-hsa-perimesencefalica'){
  if(!d('sah'))throw Error('La clasificación requiere hemorragia subaracnoidea demostrada en TC');
  value=Number(!!d('center')&&!d('fissure')&&!d('ivh')&&!d('iph'));
  if(d('angio')===2&&value)secondary='Patrón perimesencefálico con lesión vascular identificada: NO clasificar como HSA no aneurismática.';
  else secondary=value?(d('angio')===1?'TC compatible y estudio vascular negativo registrado; no reemplaza decisión neurovascular.':'TC compatible solamente; falta descartar aneurisma con estudios adecuados.'):'TC sin patrón perimesencefálico clásico. La valoración neurovascular continúa siendo urgente.';
 }else if(slug==='conversor-opioides-mme-morfina'){
  if(!d('oral'))throw Error('MME CDC 2022 solo para opioides orales en miligramos/día conocidos');
  const factors=[0.15,1,5,1,1.5,3,0.4,0.2];
  value=d('mg')*factors[d('drug')];
  secondary=`Estimación MME CDC 2022: ${d('mg')} mg/día × ${factors[d('drug')]} = ${value.toFixed(2)} MME/día. NO convertir este resultado en una dosis prescribible de otro opioide.`;
 }else if(slug==='exanguinotransfusion-neonatal-doble-volumen'){
  if(!d('verified'))throw Error('Debe existir confirmación del protocolo local por equipo neonatología-hemoterapia');
  if(d('gest')===0&&d('blood')===100)throw Error('100 mL/kg reservado aquí a volemia seleccionada para pretérmino');
  if(d('gest')===1&&d('blood')===80)throw Error('80 mL/kg reservado aquí a volemia seleccionada para término');
  value=2*d('weight')*d('blood');
  secondary=`2 × ${d('weight')} kg × ${d('blood')} mL/kg = ${value.toFixed(1)} mL, volumen solo teórico; transfusión de alto riesgo exclusivamente según prescripción y protocolo.`;
 }else throw Error('Motor AW no implementado');
 if(!Number.isFinite(value))throw Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
