import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** Historical case definition for septic arthritis, not a screening or exclusion rule. */
const choice=(key:string,label:string):Entry=>({key,label,options:[
 {value:0,label:'No (se investigó y no está presente)'},
 {value:1,label:'Sí (comprobado)'},
 {value:2,label:'Desconocido / no investigado'}
]});
export const RECOVERED_V27_AU:Record<string,ExpandedSpec> = {
 'criterios-newman-artritis-septica':{
  slug:'criterios-newman-artritis-septica',inputs:[
   choice('painfulJoint','Articulación con dolor e inflamación compatibles'),
   choice('jointPathogen','Patógeno aislado de articulación afectada (líquido sinovial/tejido)'),
   choice('otherPathogen','Patógeno aislado de otra localización (p. ej. sangre)'),
   choice('histOrImaging','Evidencia histológica o radiológica de infección articular'),
   choice('turbidFluid','Líquido sinovial turbio o purulento aspirado'),
   choice('priorAntibiotics','Antibioterapia antes de la aspiración, para la variante D conservadora')
  ],
  formula:'Definición de Newman (1976), según operacionalización moderna documentada: A) microorganismo aislado de articulación; B) microorganismo aislado de otro lugar Y articulación clínicamente inflamada; C) signos histológicos/radiológicos compatibles; D) aspirado turbio tras antibióticos previos. Un criterio basta para concordancia descriptiva. No es puntuación de descarte.',
  unit:'Newman, descripción (1=uno o más criterios, 0=ninguno tras evaluación, 2=incompleto)',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12619981/',
  note:'El original de Newman (1976) tiene variantes de aplicación posteriores. Se emplea aquí la definición conservadora D que incluye antibióticos previos, como en la fuente de 2025. Un resultado 0 NUNCA excluye artritis séptica, por sensibilidad imperfecta de cultivos/imágenes; aspiración y consulta traumatológica/infectológica urgente si existe sospecha. No prescribe antibióticos ni reemplaza diagnóstico. Sin aprobación clínica independiente.'
 }
};
export function calculateRecoveredV27AU(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AU[slug];if(!cfg)throw new Error('Motor AU no registrado');
 for(const f of cfg.inputs){const n=data[f.key];if(!Number.isFinite(n)||!f.options?.some(o=>o.value===n))throw new Error('Valor inválido u omitido: '+f.label);}
 const d=(key:string)=>data[key];
 const A=d('jointPathogen')===1;
 const B=d('painfulJoint')===1&&d('otherPathogen')===1;
 const C=d('painfulJoint')===1&&d('histOrImaging')===1;
 const D=d('painfulJoint')===1&&d('turbidFluid')===1&&d('priorAntibiotics')===1;
 const hits=[['A',A],['B',B],['C',C],['D',D]].filter(([,v])=>v).map(([key])=>key);
 if(hits.length) return {value:1,unit:cfg.unit,secondary:`Cumple definición clínica histórica Newman: criterio(s) ${hits.join(', ')}. Requiere evaluación profesional urgente.`,note:cfg.note};
 const missing=Object.values(data).some(x=>x===2);
 return {value:missing?2:0,unit:cfg.unit,secondary:missing?'Evaluación incompleta; la ausencia de criterios documentados no excluye infección articular.':'No cumple los criterios descriptivos registrados; NO se puede excluir artritis séptica.',note:cfg.note};
}
