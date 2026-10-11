import type {ExpandedSpec, ExpandedAnswer, Entry} from './expandedV27';
/** V27-BE: verified, restricted scoring of pre-administered official forms.
 * Not a copy of either instrument, and not clinical diagnostic validation.
 */
const option=(key:string,label:string,items:readonly [number,string][]):Entry=>({key,label,options:items.map(([value,label])=>({value,label}))});
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const yes=option('verified','Formulario y versión oficial ya revisados (sin modificar preguntas)',[[0,'No'],[1,'Sí']]);
const frequency:readonly [number,string][]=[[0,'Nunca'],[1,'Rara vez'],[2,'A veces'],[3,'Con frecuencia'],[4,'Muy frecuentemente']];
export const RECOVERED_V27_BE:Record<string,ExpandedSpec>={
 'asrs-v1-tdah-adultos':{
   slug:'asrs-v1-tdah-adultos',
   inputs:[yes,n('age','Edad del adulto','años',18,120),...Array.from({length:6},(_,i)=>option('q'+(i+1),`Respuesta original ítem ${i+1} de ASRS v1.1 oficial (en orden)`,frequency))],
   unit:'respuestas en casillas sombreadas (0–6)',
   formula:'ASRS v1.1 6Q original: ítems 1–3 se marcan si respuesta ≥A veces; ítems 4–6 si ≥Con frecuencia. Suma de 6 marcas; ≥4 requiere evaluación clínica ulterior.',
   source:'https://license.tov.med.nyu.edu/product/asrs6Qscreener',
   note:'Uso del instrumento reconocido como gratuito también comercial con atribución por NYU; no se reproducen aquí las preguntas. © New York University y President and Fellows of Harvard College. Screener original por Lenard Adler y Ronald Kessler. Introducir respuestas de una copia OFICIAL, sin alterar idioma, texto ni orden de ítems. No diagnostica TDAH ni autoriza tratamientos. Evaluación clínica independiente obligatoria. No almacenar datos identificables.'
 },
 'ikdc-subjetivo-rodilla':{
   slug:'ikdc-subjetivo-rodilla',
   inputs:[yes,option('version','Versión oficial de puntuación',[[1,'IKDC 2000 revisada, respuestas de 0 a máximo por ítem']]),option('answered','Ítems puntuables efectivamente respondidos (18 en total)',[[16,'16'],[17,'17'],[18,'18']]),n('sum','Suma de puntuaciones de los ítems respondidos, sin 10a','puntos',0,87),n('possible','Suma de puntuaciones máximas POSIBLES solo para ítems respondidos','puntos',1,87)],
   unit:'IKDC subjetivo (%)',
   formula:'IKDC 2000 versión revisada: 100 × suma de puntuaciones obtenidas / suma de puntuaciones máximas posibles de los mismos ítems; se admiten 16–18/18 ítems. 18/18 completos: máximo 87 puntos. NO usar la fórmula histórica con mínimo de 18 puntos.',
   source:'https://msa.maryland.gov/megafile/msa/speccol/sc5300/sc5339/000113/021000/021772/unrestricted/20160016e.pdf',
   note:'Solo módulo de PUNTUACIÓN de un formulario oficial completado; NO reproduce el cuestionario ni calcula percentiles ni diagnostica lesiones. La puntuación de cada ítem y su máximo deben provenir del formulario versión IKDC 2000 REVISADA (mínimo cero por ítem); excluir función previa a la lesión (10a). Con <16 respuestas la escala no es puntuable. No combinar el algoritmo anterior de puntuaciones mínimas 1–11 con la versión 0–10.'
 }
};
export function calculateRecoveredV27BE(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_BE[slug];if(!cfg)throw new Error('Motor BE desconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(typeof v!=='number'||!Number.isFinite(v))throw new Error('Falta un valor numérico finito: '+f.label);
  if(f.options){if(!f.options.some(o=>o.value===v))throw new Error('Opción inválida: '+f.label);}
  else if(v<(f.min??-Infinity)||v>(f.max??Infinity))throw new Error('Valor fuera de rango: '+f.label);
 }
 if(data.verified!==1)throw new Error('Se requiere formulario oficial sin modificación.');
 let value:number;let secondary:string;
 switch(slug){
  case 'asrs-v1-tdah-adultos':{
   value=Array.from({length:6},(_,i)=>Number(data['q'+(i+1)] >= (i<3?2:3))).reduce((a,b)=>a+b,0);
   secondary=value>=4?`ASRS original: ${value}/6 casillas sombreadas (≥4): cribado positivo; requiere evaluación profesional, NO diagnóstico.`:`ASRS original: ${value}/6 casillas sombreadas (<4): cribado no positivo; NO excluye TDAH.`;
   break;
  }
  case 'ikdc-subjetivo-rodilla':{
   if(!Number.isInteger(data.sum)||!Number.isInteger(data.possible))throw new Error('Las puntuaciones oficiales deben ser números enteros.');
   if(data.answered===18&&data.possible!==87)throw new Error('Con los 18 ítems respondidos, el máximo oficial revisado es 87.');
   if(data.answered<18&&data.possible>=87)throw new Error('Si faltan respuestas, el máximo completado debe ser inferior a 87.');
   if(data.answered===17&&(data.possible<77||data.possible>86))throw new Error('El máximo disponible para 17 ítems debe estar entre 77 y 86 puntos.');
   if(data.answered===16&&(data.possible<67||data.possible>85))throw new Error('El máximo disponible para 16 ítems debe estar entre 67 y 85 puntos.');
   if(data.sum>data.possible)throw new Error('La suma no puede superar el máximo de los ítems contestados.');
   value=100*data.sum/data.possible;
   secondary=`IKDC versión revisada: ${data.sum}/${data.possible} puntos máximos de ${data.answered}/18 ítems respondidos. Mayor puntuación indica menor limitación; sin inferencia diagnóstica.`;
   break;
  }
  default:throw new Error('Motor no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
