import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AM: five explicitly sourced historical scoring algorithms.
 * Results are research/educational indices, NOT treatment, triage, or transplantation instructions.
 * Sources and exclusion conditions are shown alongside the form.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const note='Cálculo descriptivo con metodología publicada. Esta implementación NO ha recibido validación clínica independiente. Nunca sustituye valoración especializada, protocolos vigentes, ni fundamenta por sí sola un tratamiento, trombólisis, trasplante o alta.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,extra:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:note+' '+extra});
export const RECOVERED_V27_AM:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('modelo-lille-respuesta-corticoides',[
  yn('diagnosis','Diagnóstico confirmado de hepatitis asociada al alcohol grave, bajo tratamiento corticoide supervisado'),
  yn('day7','Datos tomados del día 0 y del día 7 del mismo episodio de tratamiento'),
  n('age','Edad','años',18,110),n('albumin','Albúmina del día 0','g/L',5,70),
  n('bili0','Bilirrubina total del día 0','µmol/L',1,1500),
  n('bili7','Bilirrubina total del día 7','µmol/L',1,1500),
  n('pt','Tiempo de protrombina del día 0','segundos',7,120),
  yn('renal','Insuficiencia renal inicial (creatinina >115 µmol/L o >1.3 mg/dL)')],
  'R = 3.19 − 0.101×edad + 0.147×albúmina(g/L) + 0.0165×(bilirrubina día0−día7, µmol/L) − 0.206×insuficiencia renal − 0.0065×bilirrubina día0 − 0.0096×TP(s); Lille = 1/(1+e^R).',
  'índice (0–1)','https://onlinelibrary.wiley.com/doi/full/10.1002/hep.21607',
  'Solo pacientes seleccionados para corticoides que alcanzaron el día 7. Un resultado ≥0.45 se asoció a menor respuesta en la cohorte original; no genera cambios de medicación.'),
 mk('criterios-kings-college-falla-hepatica-aguda',[
  yn('alf','Insuficiencia hepática aguda confirmada por equipo especialista'),
  c('etiology','Etiología',[{value:1,label:'Paracetamol / acetaminofén'},{value:2,label:'Otra causa'}]),
  yn('resuscitated','Evaluación tras reanimación adecuada'),
  n('ph','pH arterial','',6.5,7.8),n('inr','INR','',0.7,20),n('creat','Creatinina sérica','mg/dL',0.1,20),
  c('enceph','Grado encefalopatía',[0,1,2,3,4].map(value=>({value,label:String(value)}))),
  n('age','Edad','años',0,110),n('bili','Bilirrubina total','mg/dL',0,80),
  n('jaundice','Días desde ictericia hasta encefalopatía','días',0,365),
  yn('etiolHigh','Etiología: hepatitis no A/no B o reacción farmacológica idiosincrásica')],
  'Paracetamol: pH <7.30 tras reanimación, O bien (INR>6.5 Y creatinina>3.4 mg/dL Y encefalopatía III–IV). Otras causas: INR>6.5, O bien ≥3 de 5 variables (edad <10/>40, etiología, ictericia>7 d, INR>3.5, bilirrubina>18 mg/dL).',
  'criterios cumplidos (0–1)','https://pmc.ncbi.nlm.nih.gov/articles/PMC3189562/',
  'Son criterios pronósticos históricos para evaluación especializada, NO una decisión automática de trasplante. La insuficiencia hepática aguda requiere consulta urgente incluso si NO se cumplen.'),
 mk('hat-score-sangrado-trombolisis',[
  yn('stroke','Evaluación de ictus isquémico por equipo especialista; escala histórica en cohortes con trombólisis IV'),
  n('nihss','NIHSS basal','puntos (0–42)',0,42),n('glucose','Glucemia basal','mg/dL',20,1000),
  yn('diabetes','Diabetes mellitus conocida'),
  c('hypo','Hipodensidad inicial visible en TC',[{value:0,label:'Ausente'},{value:1,label:'<1/3 de territorio ACM'},{value:2,label:'≥1/3 de territorio ACM'}])],
  'HAT = NIHSS 15–20 (1), >20 (2) + [diabetes O glucosa >200 mg/dL] (1, NO doble conteo) + hipodensidad TC 0/1/2.',
  'puntos (0–5)','https://pubmed.ncbi.nlm.nih.gov/18955684/',
  'Puntaje histórico de riesgo hemorrágico. No es un criterio de exclusión para trombólisis y NO puede retrasar atención del ictus.'),
 mk('dragon-score-ictus-trombolisis',[
  yn('stroke','Caso de ictus isquémico evaluado por equipo de ictus; modelo derivado en población con trombólisis IV'),
  c('ct','Hallazgos en TC basal',[{value:0,label:'Sin arteria hiperdensa ni signos precoces'},{value:1,label:'Solo uno de los dos signos'},{value:2,label:'Ambos signos'}]),
  n('mrs','Rankin modificada anterior al ictus','puntos (0–5)',0,5),n('age','Edad','años',18,110),
  n('glucose','Glucosa basal','mg/dL',20,1000),n('onset','Tiempo inicio–tratamiento','minutos',0,270),
  n('nihss','NIHSS inicial','puntos (0–42)',0,42)],
  'DRAGON = CT(0–2) + mRS previo >1(1) + edad ≥80(2)/65–79(1) + glucosa >144 mg/dL(1) + inicio-tratamiento >90 min(1) + NIHSS 0–4(0)/5–9(1)/10–15(2)/>15(3).',
  'puntos (0–10)','https://pubmed.ncbi.nlm.nih.gov/22311929/',
  'Índice histórico; no decidir trombólisis, reperfusión ni pronóstico individual con esta puntuación. La población de validación no necesariamente representa los protocolos actuales.'),
 mk('cdai-indice-actividad-crohn',[
  yn('confirmed','Enfermedad de Crohn confirmada por profesional'),
  n('stools','Suma de deposiciones líquidas/blandas durante 7 días','episodios',0,140),
  n('pain','Suma de dolor abdominal diario 0–3, durante 7 días','puntos',0,21),
  n('well','Suma del bienestar diario 0–4, durante 7 días','puntos',0,28),
  n('extra','Manifestaciones extraintestinales agrupadas (0–6)','grupos',0,6),
  yn('antidiarrheal','Antidiarreicos u opiáceos para diarrea en los últimos 7 días'),
  c('mass','Masa abdominal',[{value:0,label:'No'},{value:2,label:'Dudosa'},{value:5,label:'Definida'}]),
  c('sex','Sexo para el valor de hematocrito de referencia',[{value:1,label:'Masculino (47%)'},{value:0,label:'Femenino (42%)'}]),
  n('hct','Hematocrito observado','%',10,70),n('weight','Peso actual','kg',10,300),n('referenceWeight','Peso estándar de referencia','kg',10,300)],
  'CDAI = 2×deposiciones7d + 5×dolor7d + 7×bienestar7d + 20×manifestaciones + 30×antidiarreico + 10×masa + 6×max(hematocrito referencia − observado,0) + max([1−peso actual/peso estándar]×100,−10).',
  'puntos CDAI','https://www.ncbi.nlm.nih.gov/books/NBK100755/',
  'Requiere diario completo de siete días y asignación clínica de manifestaciones y masa. Instrumento de actividad utilizado en estudios; no sustituye valoración endoscópica o terapéutica.')
].map(s=>[s.slug,s]));

export function calculateRecoveredV27AM(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AM[slug];if(!cfg)throw new Error('Motor AM no reconocido');
 for(const f of cfg.inputs){const z=data[f.key];if(!Number.isFinite(z)||(f.min!==undefined&&z<f.min)||(f.max!==undefined&&z>f.max)||(f.options&&!f.options.some(o=>o.value===z)))throw new Error('Entrada inválida: '+f.label);}
 const x=(k:string)=>data[k];let value:number;let secondary='';
 switch(slug){
  case 'modelo-lille-respuesta-corticoides':{
   if(x('diagnosis')!==1||x('day7')!==1)throw new Error('Lille requiere contexto clínico confirmado y datos pareados día 0 / día 7');
   const R=3.19-0.101*x('age')+0.147*x('albumin')+0.0165*(x('bili0')-x('bili7'))-0.206*x('renal')-0.0065*x('bili0')-0.0096*x('pt');
   value=1/(1+Math.exp(R));secondary=`R original ${R.toFixed(4)}; puntuación ${value.toFixed(4)}. Corte de cohorte 0.45; NO ajuste automático de esteroides.`;break;
  }
  case 'criterios-kings-college-falla-hepatica-aguda':{
   if(x('alf')!==1||x('resuscitated')!==1)throw new Error('Requiere diagnóstico de insuficiencia hepática aguda y evaluación tras reanimación');
   if(x('etiology')===1){const acidosis=x('ph')<7.3;const combo=x('inr')>6.5&&x('creat')>3.4&&x('enceph')>=3;value=Number(acidosis||combo);secondary=`Paracetamol: acidosis ${acidosis?'sí':'no'}; combinación INR/creatinina/encefalopatía ${combo?'sí':'no'}. Evaluación urgente con resultado positivo o negativo.`;}
   else {const criteria=[Number(x('age')<10||x('age')>40),x('etiolHigh'),Number(x('jaundice')>7),Number(x('inr')>3.5),Number(x('bili')>18)];const count=criteria.reduce((a,b)=>a+b,0);value=Number(x('inr')>6.5||count>=3);secondary=`Otras causas: INR >6.5 ${x('inr')>6.5?'sí':'no'}; ${count}/5 variables originales. Independientemente del valor: evaluación hepatológica urgente.`;}
   break;
  }
  case 'hat-score-sangrado-trombolisis':{
   if(x('stroke')!==1)throw new Error('HAT requiere contexto de ictus valorado por equipo especialista');
   value=(x('nihss')<15?0:x('nihss')<=20?1:2)+Number(x('glucose')>200||x('diabetes')===1)+x('hypo');
   secondary=`HAT ${value}/5, basado en NIHSS, glucosa/diabetes y TC. No decidir elegibilidad para tratamiento con este índice.`;break;
  }
  case 'dragon-score-ictus-trombolisis':{
   if(x('stroke')!==1)throw new Error('DRAGON requiere contexto clínico de ictus confirmado');
   const age=x('age')<65?0:x('age')<80?1:2;const nihss=x('nihss')<5?0:x('nihss')<10?1:x('nihss')<=15?2:3;
   value=x('ct')+Number(x('mrs')>1)+age+Number(x('glucose')>144)+Number(x('onset')>90)+nihss;
   secondary=`DRAGON ${value}/10. No permite decidir tratamiento ni pronóstico individual.`;break;
  }
  case 'cdai-indice-actividad-crohn':{
   if(x('confirmed')!==1)throw new Error('El CDAI requiere enfermedad de Crohn diagnosticada');
   const hema=Math.max((x('sex')===1?47:42)-x('hct'),0);
   const weight=Math.max((1-x('weight')/x('referenceWeight'))*100,-10);
   value=x('stools')*2+x('pain')*5+x('well')*7+x('extra')*20+x('antidiarrheal')*30+x('mass')*10+hema*6+weight;
   secondary=`CDAI ${value.toFixed(1)}; déficit Hto ${hema.toFixed(1)}, componente peso ${weight.toFixed(1)}. El cálculo requiere diario clínico de siete días.`;break;
  }
  default:throw new Error('Motor no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado fuera de límites');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
