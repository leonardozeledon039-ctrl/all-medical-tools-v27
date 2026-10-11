import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AK: three published continuous research/prognostic indices. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yes=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const disclaimer='Solo cálculo de una puntuación publicada; implementación sin revisión clínica independiente. No indica tratamiento, trasplante ni ingreso; el puntaje no equivale a probabilidad individual.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:disclaimer+' '+note});
export const RECOVERED_V27_AK:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('score-clif-c-aclf-insuficiencia-hepatica',[
  yes('aclf','Diagnóstico ACLF EASL-CLIF confirmado'),
  n('clifof','CLIF-C OF calculado separadamente con seis sistemas','puntos (6–18)',6,18),n('age','Edad','años',18,120),n('wbc','Leucocitos','×10⁹/L',0.1,300)],
  'CLIF-C ACLF = 10 × [0.33 × CLIF-C OF + 0.04 × edad + 0.63 × ln(leucocitos ×10⁹/L) − 2]','puntos de CLIF-C ACLF',
  'https://efclif.com/research-infrastructure/score-calculators/clif-c-of-aclf-ad/',
  'Solo adultos con insuficiencia hepática aguda sobre crónica confirmada según EASL-CLIF. CLIF-C OF DEBE calcularse con sus seis sistemas; no usar SOFA clásico como sustituto. No extrapolar a descompensación cirrótica sin ACLF.'),
 mk('score-clif-c-ad-cirrosis-descompensada',[
  yes('ad','Descompensación aguda de cirrosis confirmada SIN ACLF'),
  n('age','Edad','años',18,120),n('creatinine','Creatinina sérica','mg/dL',0.1,20),n('inr','INR','',0.5,20),
  n('wbc','Leucocitos','×10⁹/L',0.1,300),n('na','Sodio sérico','mmol/L',100,170)],
  'CLIF-C AD = 10 × [0.03 × edad + 0.66 × ln(creatinina mg/dL) + 1.71 × ln(INR) + 0.88 × ln(leucocitos ×10⁹/L) − 0.05 × Na + 8]','puntos de CLIF-C AD',
  'https://efclif.com/research-infrastructure/score-calculators/clif-c-ad/',
  'Exclusivo de pacientes con cirrosis y descompensación aguda SIN criterios de ACLF; NO aplicar si ACLF está presente.'),
 mk('mipi-score-linfoma-celulas-manto',[
  yes('confirmed','Linfoma de células del manto confirmado'),n('age','Edad','años',18,120),
  c('ecog','ECOG (0–4)',[0,1,2,3,4].map(value=>({value,label:String(value)}))),
  n('ldh','LDH medida','U/L',1,20000),n('ldhuln','Límite superior normal LDH del laboratorio','U/L',1,20000),
  n('wbc','Leucocitos','×10⁹/L',0.01,300)],
  'MIPI original = 0.03535 × edad + 0.6978 × [ECOG>1] + 1.367 × log₁₀(LDH/ULN) + 0.9393 × log₁₀(leucocitos ×10⁹/L)','puntos (MIPI original)',
  'https://ashpublications.org/blood/article/111/2/558/103675/A-new-prognostic-index-MIPI-for-patients-with',
  'Solo linfoma de células del manto confirmado y definición ECOG estándar. MIPI original sin Ki-67 y sin adaptación genética; los pronósticos modernos dependen de biología molecular y tratamiento.')
].map(e=>[e.slug,e]));
export function calculateRecoveredV27AK(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AK[slug];if(!cfg)throw new Error('Motor AK desconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada fuera de rango: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
 case 'score-clif-c-aclf-insuficiencia-hepatica':{
  if(x('aclf')!==1)throw new Error('El algoritmo requiere ACLF confirmado y un CLIF-C OF evaluado previamente');
  value=10*(0.33*x('clifof')+0.04*x('age')+0.63*Math.log(x('wbc'))-2);
  secondary=`CLIF-C ACLF de cohorte: ${value.toFixed(2)}; OF introducido ${x('clifof')} (no sustituye al score OF completo).`;break;
 }
 case 'score-clif-c-ad-cirrosis-descompensada':{
  if(x('ad')!==1)throw new Error('El modelo CLIF-C AD requiere descompensación de cirrosis SIN ACLF');
  value=10*(0.03*x('age')+0.66*Math.log(x('creatinine'))+1.71*Math.log(x('inr'))+0.88*Math.log(x('wbc'))-0.05*x('na')+8);
  secondary=`CLIF-C AD: ${value.toFixed(2)} (no aplicar en ACLF o ausencia de descompensación cirrótica).`;break;
 }
 case 'mipi-score-linfoma-celulas-manto':{
  if(x('confirmed')!==1)throw new Error('MIPI solo en linfoma de células del manto confirmado');
  value=0.03535*x('age')+0.6978*Number(x('ecog')>1)+1.367*Math.log10(x('ldh')/x('ldhuln'))+0.9393*Math.log10(x('wbc'));
  const category=value<5.7?'bajo':value<6.2?'intermedio':'alto';
  secondary=`MIPI original categoría ${category} (puntos no equivalen a probabilidad de supervivencia).`;break;
 }
 default:throw new Error('Motor AK no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
