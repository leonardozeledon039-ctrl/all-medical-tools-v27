import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-AH: published numeric rule sets. No prognosis or treatment automation. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const c=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>c(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const disclaimer='Codifica una puntuación publicada, pero no está validada clínicamente de forma independiente. No sustituye valoración médica ni decide procedimientos, ingresos o medicamentos.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:disclaimer+' '+note});
export const RECOVERED_V27_AH:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('score-egris-insuficiencia-respiratoria-gbs',[
  n('days','Días entre comienzo de debilidad y hospitalización','días',0,90),
  yn('bulbar','Debilidad facial y/o bulbar al ingreso'),
  n('mrc','Suma MRC al ingreso (seis grupos musculares bilaterales)','0–60',0,60)],
  'EGRIS = días hasta ingreso (≤3:2, 4–7:1, >7:0) + debilidad facial/bulbar (sí:1) + MRC (≤20:4, 21–30:3, 31–40:2, 41–50:1, 51–60:0)','puntos (0–7)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9306880/',
  'Solo Guillain-Barré documentado y evaluación realizada al INGRESO. Un EGRIS bajo no garantiza ausencia de fallo respiratorio. No establece necesidad de ventilación.'),
 mk('score-meds-sepsis-urgencias',[
  n('age','Edad del paciente','años',18,120),
  yn('terminal','Enfermedad rápidamente terminal según definición MEDS'),yn('tachypnea','Taquipnea o hipoxemia según MEDS'),
  yn('shock','Choque documentado según MEDS'),n('platelets','Plaquetas','×10⁹/L',0,1500),n('bands','Neutrófilos en banda','%',0,100),
  yn('nursing','Residencia en centro de cuidados de larga estancia'),yn('lowerresp','Infección del tracto respiratorio inferior'),yn('mental','Estado mental alterado')],
  'MEDS = terminal×6 + edad>65×3 + taquipnea/hipoxemia×3 + shock×3 + plaquetas<150×3 + bandas>5%×3 + institución×2 + infección respiratoria baja×2 + cambio mental×2','puntos (0–27)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC2966566/',
  'Modelo de mortalidad en urgencias de adultos evaluados por sospecha de infección; no predice una probabilidad exacta individual. No usar para descartar sepsis ni retrasar medidas indicadas.'),
 mk('score-ipss-r-mielodisplasia',[
  c('cyto','Grupo citogenético asignado por especialista con cariotipo completo',[
   {value:0,label:'Muy bueno (0)'},{value:1,label:'Bueno (1)'},{value:2,label:'Intermedio (2)'},{value:3,label:'Malo (3)'},{value:4,label:'Muy malo (4)'}]),
  n('blast','Blastos en médula ósea','%',0,30),n('hb','Hemoglobina','g/dL',0,23),
  n('platelets','Plaquetas','×10⁹/L',0,1500),n('anc','Neutrófilos absolutos','×10⁹/L',0,200)],
  'IPSS-R (2012) = citogenética 0–4 + blastos 0/1/2/3 + Hb 0/1/1.5 + plaquetas 0/0.5/1 + ANC 0/0.5','puntos IPSS-R',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC4425443/',
  'Modelo IPSS-R de 2012, NO sustituye sistemas más recientes (IPSS-M). La categoría citogenética debe derivarse de un cariotipo interpretado por hematopatología; NO se deduce de diagnóstico o una sola mutación. Población y edad afectan pronóstico.')
].map(t=>[t.slug,t]));
export function calculateRecoveredV27AH(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AH[slug];if(!cfg)throw new Error('Motor AH desconocido');
 for(const f of cfg.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada fuera de rango: '+f.label);}
 const x=(k:string)=>data[k];let value:number,secondary:string|undefined;
 switch(slug){
 case 'score-egris-insuficiencia-respiratoria-gbs':{
  const time=x('days')<=3?2:x('days')<=7?1:0;
  const mrc=x('mrc')<=20?4:x('mrc')<=30?3:x('mrc')<=40?2:x('mrc')<=50?1:0;
  value=time+x('bulbar')+mrc;
  secondary=`Tiempo al ingreso ${time}/2; debilidad facial/bulbar ${x('bulbar')}/1; fuerza MRC ${mrc}/4`;break;
 }
 case 'score-meds-sepsis-urgencias':{
  value=6*x('terminal')+3*(Number(x('age')>65)+x('tachypnea')+x('shock')+Number(x('platelets')<150)+Number(x('bands')>5))+2*(x('nursing')+x('lowerresp')+x('mental'));
  secondary=`MEDS de cohortes de sospecha infecciosa: ${value}/27; sin porcentaje individual de mortalidad`;break;
 }
 case 'score-ipss-r-mielodisplasia':{
  const blasts=x('blast')<=2?0:x('blast')<5?1:x('blast')<=10?2:3;
  const hb=x('hb')>=10?0:x('hb')>=8?1:1.5;
  const plate=x('platelets')>=100?0:x('platelets')>=50?0.5:1;
  const anc=x('anc')>=0.8?0:0.5;
  value=x('cyto')+blasts+hb+plate+anc;
  const group=value<=1.5?'muy baja':value<=3?'baja':value<=4.5?'intermedia':value<=6?'alta':'muy alta';
  secondary=`Categoría IPSS-R 2012: ${group}; citogenética ${x('cyto')}, blastos ${blasts}, Hb ${hb}, plaquetas ${plate}, ANC ${anc}`;break;
 }
 default:throw new Error('Motor AH no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
