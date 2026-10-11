import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-S: direct equations / scores transcribed from cited clinical publications.
 * Independent clinical review still required before public medical use.
 */
const opt=(key:string,label:string,values:[number,string][]):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const pancreas='https://pmc.ncbi.nlm.nih.gov/articles/PMC4576607/';
export const RECOVERED_V27_S:Record<string,ExpandedSpec>={
 'indice-balthazar-ctsi-pancreatitis':{
  slug:'indice-balthazar-ctsi-pancreatitis',
  inputs:[opt('grade','Hallazgo tomográfico más avanzado de Balthazar',[
   [0,'A: páncreas normal'],[1,'B: aumento pancreático'],[2,'C: inflamación grasa peripancreática'],[3,'D: colección única'],[4,'E: dos o más colecciones, o gas']]),
   opt('necrosis','Extensión de necrosis pancreática en TC contrastada',[
    [0,'Ausente'],[2,'Menos de 30 %'],[4,'30–50 %'],[6,'Más de 50 %']])],
  formula:'CTSI de Balthazar = grado tomográfico (0–4) + necrosis (0/2/4/6).',unit:'puntos / 10',source:pancreas,
  note:'Interpretar exclusivamente sobre TC apropiada y hallazgos reales. La necrosis puede subestimarse al inicio; no equivale a la clasificación de Atlanta ni determina tratamiento.'
 },
 'mctsi-pancreatitis-mortele':{
  slug:'mctsi-pancreatitis-mortele',
  inputs:[opt('inflam','Inflamación pancreática',[[0,'Páncreas normal'],[2,'Cambios pancreáticos y/o inflamación peripancreática'],[4,'Colección líquida o necrosis de grasa peripancreática']]),
  opt('necrosis','Necrosis pancreática',[[0,'Ausente'],[2,'Menos de 30 %'],[4,'30 % o más']]),
  opt('extra','Complicaciones extrapancreáticas',[[0,'No detectadas'],[2,'Una o más: derrame pleural, ascitis, vasculares, parenquimatosas o gastrointestinales']])],
  formula:'CTSI modificado (Mortele) = inflamación (0/2/4) + necrosis (0/2/4) + complicaciones extrapancreáticas (0/2).',unit:'puntos / 10',source:pancreas,
  note:'Clasificación tomográfica descriptiva; usar hallazgos verificados y diferenciar de Balthazar clásico y Atlanta. No determina por sí sola la necesidad de tratamiento.'
 },
 'haps-score-pancreatitis-leve':{
  slug:'haps-score-pancreatitis-leve',
  inputs:[opt('exam','Ausencia de defensa o rebote abdominal',[[1,'Sí, documentado'],[0,'No / hallazgos presentes']]),
  opt('hct','Hematocrito dentro de rango normal según el criterio clínico aplicable',[[1,'Sí'],[0,'No']]),
  opt('creat','Creatinina sérica dentro de rango normal según el criterio clínico aplicable',[[1,'Sí'],[0,'No']])],
  formula:'HAPS favorable = ausencia de signos peritoneales Y hematocrito normal Y creatinina normal.',unit:'criterios completos (1/0)',source:'https://pubmed.ncbi.nlm.nih.gov/19245846/',
  note:'No es diagnóstico de pancreatitis ni regla de alta hospitalaria; parámetros normales requieren interpretación médica y la enfermedad puede evolucionar.'
 },
 'brecha-osmotica-fecal':{
  slug:'brecha-osmotica-fecal',inputs:[num('na','Sodio fecal','mmol/L',0,180),num('k','Potasio fecal','mmol/L',0,180)],
  formula:'Brecha osmótica fecal = 290 − 2 × ([Na] fecal + [K] fecal).',unit:'mOsm/kg',source:'https://www.ncbi.nlm.nih.gov/books/NBK539732/',
  note:'Osmolalidad fecal aproximada de 290 mOsm/kg, no directamente medida. Valores <50 orientan a componente secretor y >125 a componente osmótico; los intermedios no son diagnósticos. Muestra, contaminaciones y dilución pueden afectar el resultado.'
 },
 'score-eckardt-acalasia':{
  slug:'score-eckardt-acalasia',inputs:[
   opt('loss','Pérdida de peso por síntomas',[[0,'Ninguna'],[1,'Menos de 5 kg'],[2,'5 a 10 kg'],[3,'Más de 10 kg']]),
   opt('dys','Disfagia',[[0,'Ninguna'],[1,'Ocasional'],[2,'Diaria'],[3,'En cada comida']]),
   opt('reg','Regurgitación',[[0,'Ninguna'],[1,'Ocasional'],[2,'Diaria'],[3,'En cada comida']]),
   opt('pain','Dolor torácico retroesternal',[[0,'Ninguno'],[1,'Ocasional'],[2,'Diario'],[3,'En cada comida']])],
  formula:'Eckardt = peso + disfagia + regurgitación + dolor retroesternal, cada uno 0–3.',unit:'puntos / 12',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6044194/',
  note:'Mide carga sintomática, no confirma acalasia ni sustituye manometría. Uso de puntos de corte para respuesta requiere contexto y seguimiento.'
 },
 'apri-indice-fibrosis-hepatica':{
  slug:'apri-indice-fibrosis-hepatica',inputs:[num('ast','AST sérica','U/L',0,20000),num('uln','Límite superior normal de AST del laboratorio','U/L',1,500),num('plt','Plaquetas','10⁹/L',1,2000)],
  formula:'APRI = ([AST / límite superior normal AST] / plaquetas [10⁹/L]) × 100.',unit:'APRI',source:'https://www.ncbi.nlm.nih.gov/books/NBK442292/figure/fm.f3/',
  note:'Índice no invasivo para estimación de fibrosis hepática en contextos concretos. No diagnostica cirrosis y su rendimiento depende de población y etiología.'
 },
 'albi-grade-hepatocarcinoma':{
  slug:'albi-grade-hepatocarcinoma',inputs:[num('bilirubin','Bilirrubina total','µmol/L',0.1,1000),num('albumin','Albúmina sérica','g/L',1,80)],
  formula:'ALBI = (log10 bilirrubina [µmol/L] × 0.66) − (albúmina [g/L] × 0.085).',unit:'ALBI',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10989493/',
  note:'Clasifica reserva hepática: grado 1 ≤ −2.60; grado 2 > −2.60 a ≤ −1.39; grado 3 > −1.39. No prescribe ni elige tratamiento oncológico.'
 }
};
export function calculateRecoveredV27S(slug:string,d:Record<string,number>):ExpandedAnswer {
 const cfg=RECOVERED_V27_S[slug];if(!cfg)throw new Error('Ecuación desconocida');
 for(const field of cfg.inputs){const x=d[field.key];if(!Number.isFinite(x)||field.options&&!field.options.some(o=>o.value===x)||field.min!==undefined&&x<field.min||field.max!==undefined&&x>field.max)throw new Error('Valor inválido: '+field.label);}
 let value:number,secondary='';
 switch(slug){
 case 'indice-balthazar-ctsi-pancreatitis':
  if(d.grade===0&&d.necrosis>0)throw new Error('Un páncreas completamente normal no puede tener necrosis radiológica confirmada; revise la clasificación.');
  value=d.grade+d.necrosis;
  secondary=value<=3?'Grado tomográfico: leve':value<=6?'Grado tomográfico: moderado':'Grado tomográfico: alto';break;
 case 'mctsi-pancreatitis-mortele':
  if(d.inflam===0&&d.necrosis>0)throw new Error('No es congruente informar páncreas normal con necrosis pancreática documentada.');
  value=d.inflam+d.necrosis+d.extra;
  secondary=value<=2?'Grado tomográfico: leve':value<=6?'Grado tomográfico: moderado':'Grado tomográfico: alto';break;
 case 'haps-score-pancreatitis-leve':
  value=Number(d.exam===1&&d.hct===1&&d.creat===1);
  secondary=value===1?'Tres criterios HAPS favorables presentes. Esto NO excluye evolución grave.':'HAPS no favorable: al menos un criterio no se cumple; NO predice gravedad con precisión individual.';break;
 case 'brecha-osmotica-fecal':
  value=290-2*(d.na+d.k);
  secondary=value<0?'Valor negativo: revisar muestra, unidades y condiciones preanalíticas.':value<50?'Orientación fisiológica: componente secretor':value>125?'Orientación fisiológica: componente osmótico':'Zona intermedia, interpretación no concluyente';break;
 case 'score-eckardt-acalasia':
  value=d.loss+d.dys+d.reg+d.pain;
  secondary='Suma sintomática; no define por sí sola diagnóstico, fracaso terapéutico ni intervención.';break;
 case 'apri-indice-fibrosis-hepatica':
  value=(d.ast/d.uln)*100/d.plt;
  secondary='APRI calculado con AST, su ULN local y plaquetas; no es estadio histológico de fibrosis.';break;
 case 'albi-grade-hepatocarcinoma':
  value=0.66*Math.log10(d.bilirubin)-0.085*d.albumin;
  secondary=`Grado ALBI ${value<=-2.6?1:value<=-1.39?2:3}; ecuación utiliza g/L y µmol/L.`;break;
 default:throw new Error('Motor no disponible');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
