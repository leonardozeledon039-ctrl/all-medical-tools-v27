import type { ExpandedSpec,ExpandedAnswer,Entry } from './expandedV27';
/** V27-U: bounded arithmetic indices from primary/reference literature.
 * Outputs are descriptive only, never standalone diagnosis or therapy.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const note='Estimación matemática descriptiva: requiere contexto clínico, limitaciones del método y revisión profesional. No determina diagnóstico ni tratamiento por sí sola.';
const insulin=n('ins','Insulina en ayunas','µUI/mL',.01,300);
const sugar=n('glu','Glucosa en ayunas','mg/dL',1,1000);
const wbc=n('wbc','Leucocitos','×10³/µL',0,250);
const pct=(key:string,label:string):Entry=>n(key,label,'%',0,100);
export const RECOVERED_V27_U:Record<string,ExpandedSpec>={
 'incremento-corregido-plaquetas-cci':{slug:'incremento-corregido-plaquetas-cci',inputs:[n('pre','Plaquetas antes de transfusión','×10⁹/L',0,5000),n('post','Plaquetas después de transfusión','×10⁹/L',0,5000),n('bsa','Superficie corporal','m²',.3,3.5),n('dose','Plaquetas transfundidas','×10¹¹',.01,30)],formula:'CCI = (plaquetas posteriores − anteriores) × 1000 (por µL) × SC (m²) / dosis plaquetaria (×10¹¹).',unit:'CCI (plaquetas/µL·m² por 10¹¹)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9057673/',note:'Una respuesta negativa es posible. El momento de la extracción (10–60 min o 18–24 h), dosis real y contexto modifican su significado. '+note},
 'volumen-sanguineo-total-nadler':{slug:'volumen-sanguineo-total-nadler',inputs:[opt('sex','Coeficientes de Nadler para sexo según fórmula publicada',[{value:1,label:'Coeficientes masculinos'},{value:2,label:'Coeficientes femeninos'}]),n('height','Talla','m',.5,2.5),n('weight','Peso','kg',1,400)],formula:'Nadler, L: masculino 0.3669×talla³ + 0.03219×peso + 0.6041; femenino 0.3561×talla³ + 0.03308×peso + 0.1833.',unit:'L',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5534181/',note:'Ecuación estimativa en población adulta; los coeficientes binarios publicados no abarcan variabilidad fisiológica de cada persona. No determina volúmenes de transfusión. '+note},
 'recuento-absoluto-linfocitos-alc':{slug:'recuento-absoluto-linfocitos-alc',inputs:[wbc,pct('fraction','Linfocitos del diferencial')],formula:'Linfocitos absolutos (/µL) = leucocitos (×10³/µL) × 1000 × porcentaje de linfocitos / 100.',unit:'células/µL',source:'https://www.ncbi.nlm.nih.gov/books/NBK549819/',note:note},
 'recuento-absoluto-eosinofilos-aec':{slug:'recuento-absoluto-eosinofilos-aec',inputs:[wbc,pct('fraction','Eosinófilos del diferencial')],formula:'Eosinófilos absolutos (/µL) = leucocitos (×10³/µL) × 1000 × porcentaje de eosinófilos / 100.',unit:'células/µL',source:'https://www.ncbi.nlm.nih.gov/books/NBK560929/',note:note},
 'recuento-absoluto-reticulocitos':{slug:'recuento-absoluto-reticulocitos',inputs:[n('rbc','Eritrocitos','×10⁶/µL',.01,20),pct('fraction','Reticulocitos')],formula:'Reticulocitos absolutos (/µL) = eritrocitos (×10⁶/µL) × 1 000 000 × reticulocitos (%) / 100.',unit:'células/µL',source:'https://www.ncbi.nlm.nih.gov/books/NBK542172/',note:'El recuento absoluto no equivale al índice reticulocitario corregido ni a la producción medular ajustada por hematocrito. '+note},
 'indice-shine-lal-talasemia':{slug:'indice-shine-lal-talasemia',inputs:[n('mcv','VCM','fL',30,140),n('mch','HCM','pg',5,60)],formula:'Shine–Lal = VCM² × HCM / 100.',unit:'índice',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6128243/',note:'Índice de cribado hematológico: no diferencia de manera definitiva ferropenia y talasemia; confirmar con hemograma, estudios de hierro y pruebas apropiadas. '+note},
 'indice-green-king-talasemia':{slug:'indice-green-king-talasemia',inputs:[n('mcv','VCM','fL',30,140),n('rdw','RDW','%',1,50),n('hb','Hemoglobina','g/dL',1,25)],formula:'Green–King = VCM² × RDW / (Hb × 100).',unit:'índice',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6128243/',note:'Índice de cribado para microcitosis; no confirma ni descarta talasemia. La fórmula usa Hb g/dL. '+note},
 'indice-quicki-sensibilidad-insulina':{slug:'indice-quicki-sensibilidad-insulina',inputs:[insulin,sugar],formula:'QUICKI = 1 / [log10(insulina en ayunas, µUI/mL) + log10(glucosa en ayunas, mg/dL)].',unit:'índice QUICKI',source:'https://www.ncbi.nlm.nih.gov/books/NBK278954/',note:'Índice sustituto de sensibilidad a la insulina, no equivalente a clamp ni diagnóstico individual. Solo muestras en ayunas y unidades indicadas. '+note},
 'homa-beta-funcion-pancreatica':{slug:'homa-beta-funcion-pancreatica',inputs:[insulin,n('glummol','Glucosa en ayunas','mmol/L',3.51,55)],formula:'HOMA-β (%) = 20 × insulina en ayunas (µUI/mL) / [glucosa en ayunas (mmol/L) − 3.5].',unit:'% estimado HOMA-β',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4685128/',note:'Modelo HOMA1 basado en ayuno. Matemáticamente inestable cerca de glucosa 3.5 mmol/L; NO representa porcentaje medido de células beta ni diagnóstico individual. '+note}
};
export function calculateRecoveredV27U(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_U[slug];if(!cfg)throw new Error('Motor desconocido');
 for(const e of cfg.inputs){const v=d[e.key];if(!Number.isFinite(v)||e.min!==undefined&&v<e.min||e.max!==undefined&&v>e.max||e.options&&!e.options.some(x=>x.value===v))throw new Error('Entrada inválida: '+e.label);}
 let value:number;
 switch(slug){
  case 'incremento-corregido-plaquetas-cci':value=(d.post-d.pre)*1000*d.bsa/d.dose;break;
  case 'volumen-sanguineo-total-nadler':value=(d.sex===1?.3669:.3561)*d.height**3+(d.sex===1?.03219:.03308)*d.weight+(d.sex===1?.6041:.1833);break;
  case 'recuento-absoluto-linfocitos-alc':case 'recuento-absoluto-eosinofilos-aec':value=d.wbc*1000*d.fraction/100;break;
  case 'recuento-absoluto-reticulocitos':value=d.rbc*1e6*d.fraction/100;break;
  case 'indice-shine-lal-talasemia':value=d.mcv**2*d.mch/100;break;
  case 'indice-green-king-talasemia':value=d.mcv**2*d.rdw/(d.hb*100);break;
  case 'indice-quicki-sensibilidad-insulina':value=1/(Math.log10(d.ins)+Math.log10(d.glu));break;
  case 'homa-beta-funcion-pancreatica':value=20*d.ins/(d.glummol-3.5);break;
  default:throw new Error('Motor no conectado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no calculable');
 return {value,unit:cfg.unit,secondary:'Ecuación matemática; interpretación clínica pendiente de revisión profesional.',note:cfg.note};
}
