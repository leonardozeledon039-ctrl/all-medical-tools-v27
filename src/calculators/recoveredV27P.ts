/** Two educational assessment tools, not therapeutic decision algorithms. */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const choice=(key:string,label:string,items:[number,string][]):Entry=>({key,label,options:items.map(([value,label])=>({value,label}))});
const yn=(key:string,label:string):Entry=>choice(key,label,[[0,'No afectado'],[1,'Afectado']]);
const nine:[string,string][]=[
 ['1','Labio derecho'],['2','Alvéolo derecho'],['3','Premaxila/paladar primario derecho'],
 ['4','Labio izquierdo'],['5','Alvéolo izquierdo'],['6','Premaxila/paladar primario izquierdo'],
 ['7','Paladar duro secundario (primer segmento)'],['8','Paladar duro secundario (segundo segmento)'],
 ['9','Paladar blando']
];
export const RECOVERED_V27_P:Record<string,ExpandedSpec>={
 'disfuncion-glandulas-meibomio-mgd':{
  slug:'disfuncion-glandulas-meibomio-mgd',inputs:[
   choice('margin','Signos de margen palpebral (irregularidad, vascularización, orificios obstruidos)',[[0,'Ninguno (0)'],[1,'1 signo (1)'],[2,'2 signos (2)'],[3,'3 signos (3)']]),
   choice('express','Expresibilidad de cinco glándulas examinadas',[[0,'5 glándulas (0)'],[1,'3–4 glándulas (1)'],[2,'1–2 glándulas (2)'],[3,'Ninguna (3)']]),
   choice('quality','Calidad de meibum expresado',[[0,'Claro (0)'],[1,'Turbio (1)'],[2,'Turbio con partículas (2)'],[3,'Espeso tipo pasta (3)']]),
   choice('dropout','Pérdida glandular observada por meibografía',[[0,'Sin pérdida (0)'],[1,'<1/3 del área (1)'],[2,'1/3 a 2/3 del área (2)'],[3,'>2/3 del área (3)']])
  ],formula:'Registro exploratorio de cuatro dominios 0–3: margen palpebral + expresibilidad + calidad de meibum + pérdida glandular (suma descriptiva 0–12).',
  unit:'puntos descriptivos (0–12)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10276722/',
  note:'La SUMA es descriptiva; NO existe un umbral universal 0–12 para diagnosticar MGD o indicar tratamiento. Cada componente exige exploración oftalmológica o meibografía y solo puede compararse cuando se aplica el mismo protocolo.'
 },
 'clasificacion-kernahan-labio-paladar-hendido':{
  slug:'clasificacion-kernahan-labio-paladar-hendido',inputs:nine.map(([n,label])=>yn('z'+n,`Zona ${n}: ${label}`)),
  formula:'Kernahan Y, esquema ORIGINAL de nueve segmentos; identificar cada segmento anatómico comprometido (sí/no). El conteo de segmentos NO es índice clínico de gravedad.',
  unit:'segmentos marcados (sin gravedad)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3891101/',
  note:'DESCRIPTOR ANATÓMICO educativo, no calculadora de severidad ni plan quirúrgico. Las variantes originales, Millard y Smith-modificadas usan subdivisiones distintas; registrar la versión empleada.'
 }
};
export function calculateRecoveredV27P(slug:string,data:Record<string,number>):ExpandedAnswer{
 const c=RECOVERED_V27_P[slug];if(!c)throw new Error('Motor inexistente');
 for(const f of c.inputs){const v=data[f.key];if(!Number.isFinite(v)||!f.options?.some(x=>x.value===v))throw new Error('Seleccione un valor válido: '+f.label);}
 let value=0,secondary='';
 if(slug==='disfuncion-glandulas-meibomio-mgd'){
  value=data.margin+data.express+data.quality+data.dropout;
  secondary=`Márgenes ${data.margin}/3 · expresibilidad ${data.express}/3 · calidad ${data.quality}/3 · pérdida glandular ${data.dropout}/3. Sin umbral diagnóstico validado para esta suma.`;
 }else{
  const zones=nine.filter(([n])=>data['z'+n]===1);
  value=zones.length;
  secondary=zones.length?'Segmentos anotados: '+zones.map(([n,label])=>`${n} (${label})`).join(', '):'No se han marcado segmentos afectados.';
 }
 return {value,unit:c.unit,secondary,note:c.note};
}
