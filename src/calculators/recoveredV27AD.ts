import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AD: documented measurements and descriptive criteria; clinical review pending. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,choices:{value:number,label:string}[]):Entry=>({key,label,options:choices});
const yn=(key:string,label:string)=>opt(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const caution='Uso descriptivo y formativo, sin validación clínica independiente. No indica tratamiento ni procedimientos.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,extra=''):ExpandedSpec=>({slug,inputs,formula,unit,source,note:caution+' '+extra});
export const RECOVERED_V27_AD:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('calprotectina-fecal-interpretacion',[
  num('result','Calprotectina fecal medida','µg/g',0,20000),
  num('low','Límite inferior/local para rango equívoco','µg/g',0,20000),
  num('high','Límite superior/local para rango equívoco','µg/g',0,20000)],
  'Comparación del resultado con puntos de corte del método LOCAL: <límite inferior, entre límites, >límite superior','banda definida por laboratorio (0–2)',
  'https://www.nice.org.uk/guidance/htg320/chapter/6-Considerations',
  'El uso del corte y valores de referencia varían entre métodos y poblaciones. No diagnostica ni descarta enfermedad inflamatoria intestinal. Signos de alarma requieren evaluación.'),
 mk('desviacion-linea-media-tac-cerebral',[
  num('width','Anchura intracraneal A a nivel del foramen de Monro','mm',20,250),
  num('distance','Distancia B desde tabla interna al septum pellucidum','mm',0,250)],
  'Desviación absoluta de línea media = |(anchura intracraneal A/2) − distancia B al septum pellucidum|','mm',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8947005/',
  'La geometría y puntos anatómicos se determinan por experto en TC, evitando imágenes oblicuas. No infiere indicación quirúrgica.'),
 mk('indice-disposicional-celulas-beta',[
  num('si','Sensibilidad a insulina derivada de estudio IVGTT/minimal model','unidades del estudio',0,100000),
  num('air','Respuesta aguda insulínica AIR derivada del mismo estudio','unidades del estudio',0,100000)],
  'Índice de disposición (IVGTT) = Sᵢ × AIR (respuesta aguda insulínica)','producto Sᵢ·AIR',
  'https://diabetesjournals.org/care/article/33/9/2098/27089/Disposition-Index-Glucose-Effectiveness-and',
  'NO combinar métricas IVGTT con sustitutos OGTT/HOMA sin fórmula correspondiente. Las unidades numéricas dependen del modelo y estudio.'),
 mk('criterios-spiegelberg-ectopico-ovarico',[
  yn('tube','Trompa ipsilateral intacta y separada del ovario'),
  yn('sac','Saco gestacional ocupa la ubicación normal del ovario'),
  yn('ligament','Saco conectado al útero por el ligamento ovárico'),
  yn('histology','Tejido ovárico demostrado histológicamente en pared del saco')],
  'Spiegelberg: los cuatro criterios anatomopatológicos clásicos deben cumplirse para clasificar embarazo ovárico primario','criterios completos (1=sí)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC4729730/',
  'Requiere confirmación quirúrgica e histopatológica. No es útil para descartar embarazo ectópico de urgencia.'),
 mk('distensibilidad-craneal-pvi',[
  num('vol','Cambio de volumen registrado por estudio de infusión ya realizado','mL',0.001,100),
  num('pre','Presión basal registrada Pb','mmHg',0.01,150),
  num('post','Presión pico registrada Pp','mmHg',0.01,250),
  num('offset','Presión de referencia P0 determinada por el modelo','mmHg',-50,100)],
  'PVI = ΔV / log₁₀[(Pp−P0)/(Pb−P0)]; requiere Pp > Pb > P0','mL',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9135922/',
  'Solo procesamiento de resultados de investigación invasiva YA realizada. No indica efectuar infusión, punción, administración de volumen ni diagnóstico de hipertensión intracraneal.')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27AD(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AD[slug];if(!cfg)throw new Error('Motor AD desconocido');
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||(f.min!==undefined&&x<f.min)||(f.max!==undefined&&x>f.max)||(f.options&&!f.options.some(o=>o.value===x)))throw new Error('Dato inválido: '+f.label);}
 const x=(key:string)=>data[key];let value:number,secondary:string|undefined;
 switch(slug){
  case 'calprotectina-fecal-interpretacion':{
   if(x('low')>=x('high'))throw new Error('Los límites locales deben cumplir límite inferior < superior');
   value=x('result')<x('low')?0:x('result')>x('high')?2:1;
   secondary=['Inferior al límite inferior LOCAL','Intervalo indeterminado LOCAL','Superior al límite superior LOCAL'][value];break;
  }
  case 'desviacion-linea-media-tac-cerebral':{
   if(x('distance')>x('width'))throw new Error('Distancia desde tabla interna no puede exceder anchura intracraneal');
   value=Math.abs(x('width')/2-x('distance'));break;
  }
  case 'indice-disposicional-celulas-beta':value=x('si')*x('air');break;
  case 'criterios-spiegelberg-ectopico-ovarico':{
   const sum=x('tube')+x('sac')+x('ligament')+x('histology');value=Number(sum===4);secondary=`${sum}/4 criterios anatomopatológicos consignados`;break;
  }
  case 'distensibilidad-craneal-pvi':{
   if(!(x('post')>x('pre')&&x('pre')>x('offset')))throw new Error('El cálculo requiere Pp > Pb > P0 para una relación positiva');
   value=x('vol')/Math.log10((x('post')-x('offset'))/(x('pre')-x('offset')));break;
  }
  default:throw new Error('Motor AD sin algoritmo');
 }
 if(!Number.isFinite(value))throw new Error('Resultado fuera de rango');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
