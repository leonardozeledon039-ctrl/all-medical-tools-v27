/** V27-G: published diagnostic/classification logic with explicit prerequisites.
 * A positive classification is NOT a standalone diagnosis or a clinical treatment order. */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const yes=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const n=(key:string,label:string,min:number,max:number,unit=''):Entry=>({key,label,min,max,unit});
const sp=(slug:string,inputs:Entry[],formula:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit:'criterio',source,note});
export const RECOVERED_V27_G:Record<string,ExpandedSpec>=Object.fromEntries([
 sp('criterios-tokio-colecistitis-aguda',[yes('murphy','Signo de Murphy o dolor/masa/sensibilidad en hipocondrio derecho'),yes('systemic','Fiebre, leucocitos o PCR elevados'),yes('imaging','Hallazgos de imagen característicos')],'TG18 colecistitis: sospecha si signo local + signo sistémico; compatible con criterio definitivo si además hay imagen positiva','https://onlinelibrary.wiley.com/doi/full/10.1002/jhbp.515','Excluir diagnósticos alternativos. Si se sospecha infección biliar, es necesaria evaluación clínica urgente.'),
 sp('criterios-tokio-colangitis-aguda',[yes('inflammation','Inflamación sistémica: fiebre/escalofríos, leucocitos anormales o PCR elevada'),yes('cholestasis','Colestasis: ictericia o enzimas hepáticas elevadas'),yes('imaging','Imagen: dilatación biliar o etiología visible')],'TG18 colangitis: sospecha si inflamación + (colestasis o imagen); criterio definitivo si los tres dominios','https://onlinelibrary.wiley.com/doi/10.1002/jhbp.512','Posible colangitis aguda requiere atención clínica urgente; no usar como regla de exclusión.'),
 sp('criterios-asas-espondiloartritis-axial',[n('onset','Edad de inicio de dolor lumbar',0,120,'años'),n('duration','Duración de dolor lumbar',0,500,'meses'),yes('imaging','Sacroilitis radiológica o RM según definición ASAS'),yes('hla','HLA-B27 positivo'),n('features','Número de características SpA evaluadas sin duplicaciones',0,10)],'ASAS: en dolor lumbar ≥3 meses con comienzo <45 años, imagen + ≥1 característica de SpA O HLA-B27 + ≥2 características SpA','https://pmc.ncbi.nlm.nih.gov/articles/PMC8594762/','Solo criterios de clasificación; los rasgos SpA deben cumplirse según definiciones ASAS y evitar doble cómputo HLA/imagen.'),
 sp('criterios-acr-2010-fibromialgia',[n('wpi','Widespread Pain Index',0,19,'puntos'),n('ss','Symptom Severity Score',0,12,'puntos'),n('regions','Regiones generales con dolor (de 5)',0,5),n('months','Meses con síntomas similares',0,240,'meses')],'Criterios revisados 2016: (WPI≥7 y SS≥5 O WPI4–6 y SS≥9), dolor en ≥4/5 regiones y síntomas ≥3 meses','https://www.ncbi.nlm.nih.gov/sites/books/NBK279092/table/fibromyalgia.T.2016_revisions_to_the_201/','Se utiliza revisión 2016, que no equivale exactamente al criterio preliminar ACR 2010. Requiere evaluación clínica; no es diagnóstico automático.'),
 sp('criterios-recist-1-1-tumores-solidos',[n('baseline','Suma basal de diámetros lesiones diana',0.01,10000,'mm'),n('nadir','Mínima suma documentada durante seguimiento',0,10000,'mm'),n('current','Suma actual de diámetros diana',0,10000,'mm'),yes('newlesion','¿Se identificó alguna lesión nueva?')],'RECIST 1.1 lesiones diana: PR si reducción ≥30% vs basal; PD si aumento ≥20% vs nadir y ≥5 mm absolutos, o lesión nueva. No evalúa lesiones no diana.','https://recist.eortc.org/recist-1-1/','Resultado solo ilustrativo de lesiones diana; no asigna respuesta global RECIST sin evaluación de lesiones no diana, ganglios y lesiones nuevas. La enfermedad oncológica requiere evaluación multidisciplinaria.'),
].map(x=>[x.slug,x]));
export function calculateRecoveredV27G(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_G[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const field of cfg.inputs){const v=data[field.key];if(!Number.isFinite(v)||(field.min!==undefined&&v<field.min)||(field.max!==undefined&&v>field.max)||(field.options&&!field.options.some(x=>x.value===v)))throw new Error(`Dato inválido: ${field.label}`);}
 const d=(k:string)=>data[k];let value:number,secondary:string;
 switch(slug){
  case 'criterios-tokio-colecistitis-aguda':value=d('murphy')&&d('systemic')?(d('imaging')?2:1):0;secondary=['No cumple los dominios con los datos introducidos; no descarta colecistitis','Cumple criterios de sospecha TG18','Cumple dominios de diagnóstico definitivo TG18, sujeto a descartar alternativas'][value];break;
  case 'criterios-tokio-colangitis-aguda':value=d('inflammation')&&(d('cholestasis')||d('imaging'))?(d('cholestasis')&&d('imaging')?2:1):0;secondary=['No cumple los dominios con los datos introducidos; no descarta colangitis','Cumple criterios de sospecha TG18','Cumple dominios de diagnóstico definitivo TG18'][value];break;
  case 'criterios-asas-espondiloartritis-axial':if(d('onset')>=45||d('duration')<3)throw new Error('No reúne criterios de entrada ASAS: inicio <45 años y dolor lumbar ≥3 meses.');value=(d('imaging')&&d('features')>=1)||(d('hla')&&d('features')>=2)?1:0;secondary=value?'Cumple rama de clasificación ASAS descrita':'No cumple la rama de clasificación con estos datos';break;
  case 'criterios-acr-2010-fibromialgia':value=((d('wpi')>=7&&d('ss')>=5)||(d('wpi')>=4&&d('wpi')<=6&&d('ss')>=9))&&d('regions')>=4&&d('months')>=3?1:0;secondary=value?'Cumple criterios revisados de 2016 aportados':'No alcanza todos los criterios revisados de 2016';break;
  case 'criterios-recist-1-1-tumores-solidos':{
    if(d('nadir')>d('baseline'))throw new Error('El nadir histórico no puede superar la suma basal.');
    const progression=d('newlesion')===1||(d('current')>=d('nadir')*1.2&&d('current')-d('nadir')>=5);
    const reduction=d('current')<=d('baseline')*.7;
    value=progression?2:reduction?1:0;
    secondary=progression?'Criterio parcial de progresión de lesiones diana o nueva lesión':reduction?'Reducción ≥30% de lesiones diana frente a basal, evaluación global incompleta':'Cambio de lesiones diana sin criterio de respuesta parcial/progresión; evaluación global incompleta';break;
  }
  default:throw new Error('Falta lógica');
 }
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
