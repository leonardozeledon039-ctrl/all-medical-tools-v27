import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';

/** RIPASA 14-parameter adaptation without the non-generalizable foreign-nationality variable.
 * The demographic component and threshold are cohort-dependent. NOT a diagnosis.
 * Reference: American Family Physician 2026, doi/source listed below.
 */
const yesNo=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const age:Entry={key:'age',label:'Edad',unit:'años',min:16,max:120};
const duration:Entry={key:'hours',label:'Duración de síntomas',unit:'horas',min:0.01,max:720};
const source='https://www.aafp.org/afp/2026/0600/pocg-acute-appendicitis-clinical-scoring-systems';
const slug='score-ripasa-apendicitis';
export const RECOVERED_V27_AO:Record<string,ExpandedSpec>={
 [slug]:{
  slug,inputs:[age,yesNo('male','Sexo masculino para el componente demográfico'),
  yesNo('rifi','Dolor en fosa ilíaca derecha'),yesNo('migr','Migración del dolor'),
  yesNo('anorexia','Anorexia'),yesNo('nausea','Náuseas o vómitos'),duration,
  yesNo('tender','Dolor a la palpación en fosa ilíaca derecha'),
  yesNo('guard','Defensa muscular en fosa ilíaca derecha'),
  yesNo('rebound','Dolor a la descompresión'),yesNo('rovsing','Signo de Rovsing'),
  yesNo('fever','Fiebre documentada'),yesNo('wbc','Leucocitosis según laboratorio'),
  yesNo('ua','Análisis de orina sin hallazgos relevantes')],
  formula:'RIPASA adaptada de 14 parámetros: edad (≤40: 1; >40: 0,5), sexo (masculino 1; femenino 0,5), dolor FID (0,5), migración (0,5), anorexia (1), náuseas/vómitos (1), duración ≤48 h (1) o >48 h (0,5), dolor a palpación FID (1), defensa (2), rebote (1), Rovsing (2), fiebre (1), leucocitosis (1), análisis de orina normal (1). Se omite la nacionalidad del modelo de derivación.',
  unit:'puntos RIPASA (adaptada)',source,
  note:'Modelo de apoyo descriptivo: no confirma ni excluye apendicitis, y no decide cirugía ni evita evaluación presencial. Su rendimiento y puntos de corte varían entre poblaciones. La versión original incluyó una variable de nacionalidad que aquí se omite expresamente: NO comparar el total numérico con umbrales de la versión original sin ajustar esa diferencia. No cuenta con revisión clínica independiente.'
 },
 'algoritmo-roma-cancer-ovario':{
  slug:'algoritmo-roma-cancer-ovario',
  inputs:[
   {key:'age',label:'Edad de la paciente',unit:'años',min:18,max:120},
   {key:'he4',label:'HE4 sérico',unit:'pmol/L',min:0.1,max:10000},
   {key:'ca125',label:'CA125 sérico',unit:'U/mL',min:0.01,max:50000},
   {key:'post',label:'Estado menopáusico',options:[{value:0,label:'Premenopausia'},{value:1,label:'Posmenopausia'}]},
   {key:'context',label:'Se ha documentado masa anexial y evaluación médica',options:[{value:0,label:'No / se desconoce'},{value:1,label:'Sí'}]}
  ],
  formula:'Índice ROMA del estudio original: premenopausia PI = −12 + 2,38×ln(HE4) + 0,0626×ln(CA125); posmenopausia PI = −8,09 + 1,04×ln(HE4) + 0,732×ln(CA125). ROMA = 100/(1+e^(−PI)).',
  unit:'% índice ROMA',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3594110/',
  note:'Usar solo en el contexto para el que fue evaluado: mujeres adultas con masa anexial y determinaciones HE4/CA125 mediante ensayos compatibles. Los umbrales cambian según fabricante: NO se aplica un umbral universal, NO representa la probabilidad absoluta individual de cáncer y NO sustituye ecografía ni oncología ginecológica. Sin validación clínica independiente.'
 }
};
export function calculateRecoveredV27AO(requestedSlug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AO[requestedSlug];if(!cfg)throw new Error('Motor no disponible');
 for(const field of cfg.inputs){
  const x=data[field.key];
  if(!Number.isFinite(x)||(field.min!==undefined&&x<field.min)||(field.max!==undefined&&x>field.max)||(field.options&&!field.options.some(o=>o.value===x)))throw new Error('Entrada inválida: '+field.label);
 }
 const n=(key:string)=>data[key];
 if(requestedSlug==='algoritmo-roma-cancer-ovario'){
  if(n('context')!==1)throw new Error('Este modelo se limita a casos con masa anexial y evaluación médica documentada');
  const pi=n('post')===0?-12+2.38*Math.log(n('he4'))+0.0626*Math.log(n('ca125')):-8.09+1.04*Math.log(n('he4'))+0.732*Math.log(n('ca125'));
  const index=pi>=0?100/(1+Math.exp(-pi)):100*Math.exp(pi)/(1+Math.exp(pi));
  return {value:index,unit:cfg.unit,secondary:'Índice calculado con los coeficientes originales. La categoría de riesgo depende de ensayos y umbrales validados localmente; no se determina aquí.',note:cfg.note};
 }
 const value=(n('age')<=40?1:0.5)+(n('male')===1?1:0.5)
   +0.5*n('rifi')+0.5*n('migr')+n('anorexia')+n('nausea')+(n('hours')<=48?1:0.5)
   +n('tender')+2*n('guard')+n('rebound')+2*n('rovsing')+n('fever')+n('wbc')+n('ua');
 return {value,unit:cfg.unit,secondary:'Puntuación descriptiva de síntomas, exploración y laboratorio; no usar umbrales diagnósticos de la variante con nacionalidad.',note:cfg.note};
}
