import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AN: ARISCAT and historical POSSUM / P-POSSUM indices.
 * Source weights are published. They are for population-level audit, NOT surgical clearance.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const classes=(key:string,label:string,bands:[number,string][]):Entry=>c(key,label,bands.map(([value,label])=>({value,label:`${value} pt: ${label}`})));
const warn='Sin revisión clínica independiente. Herramienta histórica para auditoría o investigación, NO estima con exactitud el pronóstico individual, NO decide operar o suspender cirugía ni permite sustituir valoración anestésica y quirúrgica.';
const phy=[
 n('age','Edad','años',18,120),
 classes('cardiac','Signos cardíacos y radiografía',[[1,'sin fallo/normal'],[2,'tratamiento cardíaco'],[4,'edema, warfarina o cardiomegalia limítrofe'],[8,'presión venosa yugular elevada/cardiomegalia']]),
 classes('resp','Signos respiratorios y radiografía',[[1,'sin disnea/normal'],[2,'disnea de esfuerzo/EPOC leve'],[4,'disnea limitante/EPOC moderada'],[8,'disnea en reposo/fibrosis/consolidación']]),
 n('sbp','Presión sistólica','mmHg',40,300),n('pulse','Frecuencia cardíaca','latidos/min',20,250),
 n('gcs','Glasgow Coma Scale','3–15',3,15),n('hb','Hemoglobina','g/dL',2,25),n('wbc','Leucocitos','×10⁹/L',0.1,150),
 n('urea','Urea','mmol/L',0.1,100),n('na','Sodio','mmol/L',100,180),n('k','Potasio','mmol/L',1,10),
 classes('ecg','ECG',[[1,'normal'],[4,'fibrilación auricular controlada/alteración menor de la tabla'],[8,'ritmo anómalo u otros cambios importantes']])
];
const op=[
 classes('severity','Magnitud de cirugía',[[1,'menor'],[2,'intermedia'],[4,'mayor'],[8,'mayor+']]),
 c('procedures','Número de procedimientos en 30 días',[{value:1,label:'1'},{value:2,label:'2'},{value:3,label:'3 o más'}]),
 n('bloodloss','Pérdida sanguínea total','mL',0,20000),
 classes('soiling','Contaminación peritoneal',[[1,'ninguna'],[2,'líquido seroso'],[4,'pus localizado'],[8,'contenido intestinal libre/pus/sangre']]),
 classes('cancer','Extensión de cáncer',[[1,'no'],[2,'tumor primario solamente'],[4,'ganglios metastásicos'],[8,'metástasis a distancia']]),
 classes('timing','Urgencia de intervención',[[1,'electiva'],[4,'urgencia con >2 h para reanimación / dentro de 24 h'],[8,'inmediata en <2 h']])
];
const surgical=[yn('assessed','Se han evaluado los 12 parámetros fisiológicos y 6 operatorios según tabla POSSUM'),...phy,...op];
export const RECOVERED_V27_AN:Record<string,ExpandedSpec>={
 'score-flamm-geiger-vbac':{
  slug:'score-flamm-geiger-vbac',inputs:[
   yn('case','Cesárea anterior y valoración obstétrica para estudio de la puntuación histórica'),
   n('age','Edad materna','años',15,55),
   c('vaginal','Partos vaginales previos respecto a la primera cesárea',[{value:0,label:'Ninguno'},{value:1,label:'Antes de la primera cesárea'},{value:2,label:'Después de la primera cesárea'},{value:4,label:'Antes y después de la primera cesárea'}]),
   yn('notFTP','Primera cesárea por causa distinta de fracaso de progresión'),
   n('efface','Borramiento del cuello al ingreso','%',0,100),
   n('dilation','Dilatación cervical al ingreso','cm',0,10)],
  formula:'Flamm-Geiger (1997): edad <40 años (2) + parto vaginal previo (0/1/2/4) + indicación no debida a falta de progresión (1) + borramiento 25–75% (1), >75% (2) + dilatación ≥4 cm (1).',
  unit:'puntos (0–10)',source:'https://pubmed.ncbi.nlm.nih.gov/9397100/',
  note:warn+' Solo comparación educativa con la cohorte original; no decide una prueba de trabajo de parto, inducción ni una cesárea. No usa el nomograma Grobman.'
 },
 'score-ariscat-complicaciones-pulmonares':{
  slug:'score-ariscat-complicaciones-pulmonares',inputs:[
   n('age','Edad','años',18,120),n('spo2','SpO₂ preoperatoria respirando aire ambiente','%',50,100),yn('infection','Infección respiratoria en último mes'),
   n('hb','Hemoglobina preoperatoria','g/dL',2,25),
   c('incision','Localización de incisión',[{value:0,label:'Periférica/otra'},{value:15,label:'Abdomen superior'},{value:24,label:'Intratorácica'}]),
   n('duration','Duración quirúrgica estimada','horas',0,30),yn('emergency','Procedimiento de emergencia')],
  formula:'ARISCAT = edad (0/3/16) + SpO₂ (0/8/24) + infección respiratoria reciente (17) + Hb <10 (11) + incisión (0/15/24) + duración <2/2–3/>3 h (0/16/23) + urgencia (8).',unit:'puntos (0–123)',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7047701/',note:warn+' Solo evaluación orientativa en el contexto quirúrgico original; cortes <26, 26–44 y ≥45 puntos.'
 },
 'score-possum-morbimortalidad-quirurgica':{
  slug:'score-possum-morbimortalidad-quirurgica',inputs:surgical,
  formula:'PS = suma de 12 ponderaciones 1/2/4/8; OS = suma de 6 ponderaciones. POSSUM morbilidad: logit(R) = −5.91 + 0.16×PS + 0.19×OS. Se muestra morbilidad estimada (%).',unit:'% morbilidad POSSUM',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7290268/',note:warn+' Requiere datos perioperatorios; no es score exclusivamente preoperatorio. Algunos parámetros utilizan selección clínica de categorías históricas.'
 },
 'p-possum-mortalidad-quirurgica':{
  slug:'p-possum-mortalidad-quirurgica',inputs:surgical,
  formula:'PS = suma de 12 ponderaciones; OS = suma de 6 ponderaciones. P-POSSUM mortalidad: logit(R) = −9.065 + 0.1692×PS + 0.1550×OS. Se muestra mortalidad histórica estimada (%).',unit:'% mortalidad P-POSSUM',
  source:'https://pubmed.ncbi.nlm.nih.gov/9752863/',note:warn+' Requiere datos operatorios y una población quirúrgica comparable con el estudio original; no se usa como autorización quirúrgica.'
 }
};
function validate(cfg:ExpandedSpec,data:Record<string,number>){for(const f of cfg.inputs){const value=data[f.key];if(!Number.isFinite(value)||(f.min!==undefined&&value<f.min)||(f.max!==undefined&&value>f.max)||(f.options&&!f.options.some(o=>o.value===value)))throw new Error('Entrada inválida: '+f.label);}}
const logistic=(z:number)=>1/(1+Math.exp(-z));
function sums(x:(k:string)=>number):{ps:number,os:number}{
 const age=x('age')<=60?1:x('age')<=70?2:4;
 const sbp=x('sbp')<90?8:x('sbp')<100||x('sbp')>=171?4:x('sbp')<110||x('sbp')>130?2:1;
 const pulse=x('pulse')<=39||x('pulse')>=121?8:x('pulse')<50||x('pulse')>80&&x('pulse')<=100?2:x('pulse')<=80?1:4;
 const gcs=x('gcs')===15?1:x('gcs')>=12?2:x('gcs')>=9?4:8;
 const hb=x('hb')<10||x('hb')>18?8:x('hb')<11.5||x('hb')>17?4:x('hb')<13||x('hb')>16?2:1;
 const wbc=x('wbc')<3.1||x('wbc')>20?4:x('wbc')<4||x('wbc')>10?2:1;
 const urea=x('urea')<=7.5?1:x('urea')<=10?2:x('urea')<=15?4:8;
 const na=x('na')>=136?1:x('na')>=131?2:x('na')>=126?4:8;
 const k=x('k')<=2.8||x('k')>=6?8:x('k')<3.2||x('k')>5.3?4:x('k')<3.5||x('k')>5?2:1;
 const ps=age+x('cardiac')+x('resp')+sbp+pulse+gcs+hb+wbc+urea+na+k+x('ecg');
 const blood=x('bloodloss')<=100?1:x('bloodloss')<=500?2:x('bloodloss')<1000?4:8;
 const os=x('severity')+(x('procedures')===1?1:x('procedures')===2?4:8)+blood+x('soiling')+x('cancer')+x('timing');
 return {ps,os};
}
export function calculateRecoveredV27AN(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AN[slug];if(!cfg)throw new Error('Motor AN no implementado');validate(cfg,data);
 const x=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
 case 'score-flamm-geiger-vbac':{
  if(x('case')!==1)throw new Error('Requiere cesárea previa y contexto obstétrico evaluado');
  value=(x('age')<40?2:0)+x('vaginal')+x('notFTP')+(x('efface')<25?0:x('efface')<=75?1:2)+Number(x('dilation')>=4);
  secondary=`Flamm–Geiger ${value}/10 puntos. Asociación original de cohortes; NO predicción individual ni criterio de selección para parto.`;break;
 }
 case 'score-ariscat-complicaciones-pulmonares':{
  value=(x('age')<=50?0:x('age')<=80?3:16)+(x('spo2')>=96?0:x('spo2')>=91?8:24)+17*x('infection')+
   (x('hb')<10?11:0)+x('incision')+(x('duration')<2?0:x('duration')<=3?16:23)+8*x('emergency');
  secondary=`ARISCAT ${value} puntos; categoría histórica ${value<26?'baja':value<45?'intermedia':'alta'}. No equivale a probabilidad individual.`;break;
 }
 case 'score-possum-morbimortalidad-quirurgica':
 case 'p-possum-mortalidad-quirurgica':{
  if(x('assessed')!==1)throw new Error('Debe confirmar la asignación de los 18 componentes de la tabla POSSUM');
  const {ps,os}=sums(x);
  value=100*logistic(slug==='score-possum-morbimortalidad-quirurgica'?-5.91+0.16*ps+0.19*os:-9.065+0.1692*ps+0.1550*os);
  secondary=`PS=${ps} puntos (12 componentes); OS=${os} puntos (6 componentes); estimación histórica de cohorte, no riesgo individual certificado.`;break;
 }
 default:throw new Error('Motor AN no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
