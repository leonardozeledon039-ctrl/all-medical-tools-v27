import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AA: independently traceable algorithms; clinical sign-off still required. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>opt(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const note='Para estudio o apoyo descriptivo. No sustituye diagnóstico, evaluación de urgencias, indicación de tratamientos ni revisión médica y de licencias.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,extra=''):ExpandedSpec=>({slug,inputs,formula,unit,source,note:note+(extra?' '+extra:'')});
export const RECOVERED_V27_AA:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('criterios-ranson-pancreatitis',[
  num('age','Edad al ingreso','años',18,110),num('wbc','Leucocitos al ingreso','/µL',0,200000),num('glucose','Glucosa al ingreso','mg/dL',0,1500),num('ldh','LDH al ingreso','UI/L',0,10000),num('ast','AST al ingreso','UI/L',0,10000),
  num('hctFall','Caída del hematocrito en 48 h','puntos porcentuales',0,80),num('bunRise','Aumento de BUN en 48 h','mg/dL',-100,200),num('calcium','Calcio total medido','mg/dL',0.1,20),num('pao2','PaO₂ en 48 h','mmHg',1,250),num('baseDeficit','Déficit de bases','mmol/L',-40,60),num('fluid','Secuestro estimado de líquidos en 48 h','L',0,40),
  opt('type','Etiología documentada',[{value:0,label:'No biliar (Ranson clásico)'},{value:1,label:'Biliar (modificación para cálculos biliares)'}])],
  'Ranson: suma de 5 criterios al ingreso y criterios de 48 h; límites distintos para etiología biliar y no biliar. Solo válida al disponer de mediciones completas a las 48 h.','puntos 0–11',
  'https://jamanetwork.com/journals/jamasurgery/fullarticle/390699', 'Si se desconocen valores o se ha realizado menos de 48 h de seguimiento, NO introducir ceros como datos faltantes. No convierte puntos en riesgo individual.'),
 mk('r-iss-mieloma-multiple',[
  num('b2m','β₂-microglobulina sérica','mg/L',0.01,100),num('albumin','Albúmina','g/dL',0.1,7),yn('highRisk','FISH alto riesgo: del(17p), t(4;14) o t(14;16)'),yn('ldhHigh','LDH superior al límite normal del laboratorio')],
  'R-ISS I si ISS I (β2M<3.5 y albúmina≥3.5) + FISH no alto riesgo + LDH normal; R-ISS III si ISS III (β2M≥5.5) y FISH alto riesgo o LDH alta; resto II',
  'estadio R-ISS (1–3)','https://pmc.ncbi.nlm.nih.gov/articles/PMC4846284/',
  'Solo estratificación histórica de mieloma múltiple de nuevo diagnóstico con FISH disponible; no identifica enfermedad activa ni indica tratamiento.'),
 mk('clasificacion-dengue-oms',[
  yn('confirmed','Caso de dengue probable o confirmado, clínicamente evaluado'),yn('pain','Dolor abdominal intenso / sensibilidad'),yn('vomit','Vómitos persistentes'),yn('fluid','Acumulación clínica de líquidos'),yn('mucosal','Sangrado mucoso'),yn('lethargy','Letargo o inquietud'),yn('liver','Hepatomegalia u otros signos de alarma reconocidos'),yn('shock','Extravasación grave con choque o dificultad respiratoria'),yn('bleeding','Hemorragia grave'),yn('organs','Compromiso grave de órganos')],
  'OMS 2009: dengue sin alarma (1), con signos de alarma (2), dengue grave (3) si extravasación grave, hemorragia grave o disfunción orgánica grave',
  'grupo descriptivo (1–3)','https://www.cdc.gov/dengue/hcp/clinical-signs/guidelines.html',
  'Clasificación clínica dinámica; cualquier signo de alarma/gravedad exige atención inmediata. No proporciona hidratación ni dosis.'),
 mk('flujo-metabolico-glucosa-neonatal',[
  num('glucose','Concentración de dextrosa en solución','% peso/volumen',1,25),num('mlhr','Flujo de solución','mL/h',0.01,500),num('kg','Peso neonatal','kg',0.3,8)],
  'GIR (mg/kg/min) = dextrosa (%) × flujo (mL/h) / [6 × peso (kg)]','mg/kg/min',
  'https://platform.who.int/docs/default-source/mca-documents/policy-documents/by-country/nga/nga-ngcnc-nov-2021-first-edition-print-ready---08-11-2021--mnx38-fu-bpvgkat5x74ppg6.pdf?Status=Master&sfvrsn=e99cf9b0_2',
  'Solo calcula un aporte YA programado; NO recomienda tasa de infusión ni tratamiento. Verificar concentración real de cada solución.'),
].map(x=>[x.slug,x]));

export function calculateRecoveredV27AA(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AA[slug];if(!cfg)throw new Error('Motor AA desconocido');
 for(const f of cfg.inputs){const value=data[f.key];if(!Number.isFinite(value)||(f.min!==undefined&&value<f.min)||(f.max!==undefined&&value>f.max)||(f.options&&!f.options.some(o=>o.value===value)))throw new Error('Entrada inválida: '+f.label);}
 const x=(key:string)=>data[key];let value:number,secondary:string|undefined;
 switch(slug){
  case 'criterios-ranson-pancreatitis':{
   const bili=!!x('type');
   const factors=[x('age')>(bili?70:55),x('wbc')>(bili?18000:16000),x('glucose')>(bili?220:200),x('ldh')>(bili?400:350),x('ast')>250,
    x('hctFall')>10,x('bunRise')>(bili?2:5),x('calcium')<8,...(bili?[]:[x('pao2')<60]),x('baseDeficit')>(bili?5:4),x('fluid')>(bili?4:6)];
   value=factors.filter(Boolean).length;secondary=`${bili?'Biliar':'No biliar'}; ${factors.length} criterios aplicados`;break;}
  case 'r-iss-mieloma-multiple':{
   const iss=x('b2m')>=5.5?3:x('b2m')<3.5&&x('albumin')>=3.5?1:2;
   value=iss===1&&!x('highRisk')&&!x('ldhHigh')?1:iss===3&&(!!x('highRisk')||!!x('ldhHigh'))?3:2;
   secondary=`ISS: ${iss}; R-ISS: ${value}`;break;}
  case 'clasificacion-dengue-oms':{
   if(!x('confirmed'))throw new Error('La clasificación OMS solo se usa en dengue probable/confirmado tras evaluación clínica');
   const alarm=['pain','vomit','fluid','mucosal','lethargy','liver'].some(key=>!!x(key));
   value=['shock','bleeding','organs'].some(key=>!!x(key))?3:alarm?2:1;
   secondary=['','Dengue sin signos de alarma','Dengue con signos de alarma','Dengue grave'][value];break;}
  case 'flujo-metabolico-glucosa-neonatal':value=x('glucose')*x('mlhr')/(6*x('kg'));break;
  default:throw new Error('Motor AA no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
