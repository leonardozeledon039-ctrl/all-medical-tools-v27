import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-Y. Three published indices with structured, arithmetically testable inputs.
 * Clinical suitability and licensing require independent expert review.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const o=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yes=(key:string,label:string):Entry=>o(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const note='Fórmula o puntuación orientativa de investigación. No permite decidir alta, antibióticos, internamiento ni tratamiento. Solo aplicable a la población validada. Requiere revisión clínica externa.';
export const RECOVERED_V27_Y:Record<string,ExpandedSpec>={
 'palbi-grade-hipertension-portal':{
  slug:'palbi-grade-hipertension-portal',inputs:[n('bilirubin','Bilirrubina total','µmol/L',0.1,1000),n('albumin','Albúmina','g/L',1,70),n('platelet','Plaquetas','10⁹/L',1,2000)],
  formula:'PALBI = 2.02 log10(bilirrubina) − 0.37 log10(bilirrubina)² − 0.04 albúmina − 3.48 log10(plaquetas) + 1.01 log10(plaquetas)²; rangos de grado: ≤−2.53, −2.53 a −2.09, >−2.09.',
  unit:'PALBI',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6034750/',note:'El PALBI se estudió para valorar reserva hepática y pronóstico en hepatocarcinoma/cirrosis; no mide presión portal en mmHg ni diagnostica hipertensión portal. '+note
 },
 'score-mascc-neutropenia-febril':{
  slug:'score-mascc-neutropenia-febril',inputs:[
   o('burden','Carga de enfermedad evaluada clínicamente',[{value:5,label:'Asintomática o síntomas leves (5)'},{value:3,label:'Síntomas moderados (3)'},{value:0,label:'Síntomas graves (0)'}]),
   yes('noHypotension','Presión sistólica >90 mmHg'),yes('noCopd','No hay EPOC'),yes('malignancy','Tumor sólido O neoplasia hematológica sin infección fúngica previa'),yes('noDehydration','No precisa líquidos IV por deshidratación'),yes('outpatient','Ambulatorio al comienzo de fiebre'),n('age','Edad','años',18,110)],
  formula:'MASCC = carga de enfermedad (0/3/5) + 5 si no hipotensión + 4 si no EPOC + 4 si tumor sólido/neoplasia hematológica sin infección fúngica + 3 si no deshidratación IV + 3 si ambulatorio al inicio + 2 si edad <60; 0–26.',
  unit:'puntos MASCC (0–26)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4500479/',note:'Riesgo histórico de complicaciones en neutropenia febril; puntaje ≥21 NO autoriza manejo ambulatorio sin evaluación completa. '+note
 },
 'score-cisne-neutropenia-febril':{
  slug:'score-cisne-neutropenia-febril',inputs:[
   yes('ecog','ECOG ≥2'),yes('copd','EPOC'),yes('cardio','Enfermedad cardiovascular crónica'),yes('mucositis','Mucositis ≥grado 2'),yes('mono','Monocitos absolutos <200/µL'),yes('stress','Hiperglucemia inducida por estrés')],
  formula:'CISNE = 2×(ECOG≥2) + EPOC + enfermedad cardiovascular crónica + mucositis≥2 + monocitos<200 + 2×hiperglucemia de estrés; 0–8.',
  unit:'puntos CISNE (0–8)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7120136/',note:'Solo desarrollado para pacientes con tumor sólido, neutropenia febril aparentemente estable y quimioterapia; NO es válido para inestabilidad, sepsis ni otras poblaciones. '+note
 }
};
export function calculateRecoveredV27Y(slug:string,data:Record<string,number>):ExpandedAnswer{
 const spec=RECOVERED_V27_Y[slug];if(!spec)throw new Error('Motor Y desconocido');
 for(const f of spec.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada inválida: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string|undefined;
 switch(slug){
  case 'palbi-grade-hipertension-portal':{
   const b=Math.log10(x('bilirubin')),p=Math.log10(x('platelet'));
   value=2.02*b-.37*b*b-.04*x('albumin')-3.48*p+1.01*p*p;
   secondary=value<=-2.53?'Grado PALBI 1':value<=-2.09?'Grado PALBI 2':'Grado PALBI 3';break;
  }
  case 'score-mascc-neutropenia-febril':
   value=x('burden')+5*x('noHypotension')+4*x('noCopd')+4*x('malignancy')+3*x('noDehydration')+3*x('outpatient')+2*Number(x('age')<60);
   secondary=value>=21?'Grupo MASCC ≥21 (no autoriza alta)':'Grupo MASCC <21 (requiere evaluación clínica)';break;
  case 'score-cisne-neutropenia-febril':
   value=2*x('ecog')+x('copd')+x('cardio')+x('mucositis')+x('mono')+2*x('stress');
   secondary=value===0?'Grupo CISNE 0':value<=2?'Grupo CISNE 1–2':'Grupo CISNE ≥3';break;
  default:throw new Error('Motor Y sin implementación');
 }
 if(!Number.isFinite(value))throw new Error('Cálculo no finito');
 return {value,unit:spec.unit,secondary,note:spec.note};
}
