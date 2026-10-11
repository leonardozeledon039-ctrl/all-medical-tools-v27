import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AB: classification tools and laboratory equations with traceable methods.
 * Not independently certified for clinical deployment. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const option=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>option(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const grade=(key:string,label:string,items:string[],base=0)=>option(key,label,items.map((s,i)=>({value:i+base,label:`${i+base}: ${s}`})));
const common='Clasificación descriptiva o ensayo de laboratorio para profesionales. No confirma un diagnóstico, no prescribe medicamentos y no sustituye evaluación clínica independiente.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note=common):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const figoLabels=['P: pólipo','A: adenomiosis','L: leiomioma','M: malignidad/hiperplasia','C: coagulopatía','O: trastorno ovulatorio','E: trastorno endometrial','I: iatrogénica','N: no clasificado'];
const figoKeys=['p','a','l','m','c','o','e','i','n'];
export const RECOVERED_V27_AB:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('figo-palm-coein-sangrado-uterino',[
  yn('eligible','Sangrado uterino anormal en paciente no embarazada, en edad reproductiva'),
  ...figoKeys.map((k,j)=>yn(k,`Causa/contribuyente documentado: ${figoLabels[j]}`))],
  'FIGO PALM-COEIN 2018: categorías estructurales PALM y no estructurales COEIN, que pueden coexistir. Contar categorías seleccionadas; no adjudicar etiología por síntomas.','categorías documentadas',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC10952771/',common+' No asignar categorías sin investigación apropiada; PALM/COEIN no es una calculadora de riesgo.'),
 mk('test-mezcla-ttpa-anticoagulante-lupico',[
  num('patient','TTPa plasma paciente (sin mezclar)','segundos',0.1,400),num('mix','TTPa mezcla 1:1 inmediatamente','segundos',0.1,400),num('normal','TTPa pool plasma normal (mismo ensayo)','segundos',0.1,400)],
  'Índice Rosner / ICA (%) = 100 × (TTPa mezcla 1:1 − TTPa plasma normal) / TTPa paciente','%',
  'https://onlinelibrary.wiley.com/doi/10.1111/ijlh.14344',common+' Los umbrales dependen de reactivo y validación local; el índice NO confirma anticoagulante lúpico. Interpretar junto con dRVVT y pruebas específicas.'),
 mk('criterios-slim-crab-mieloma-multiple',[
  yn('plasma','Células plasmáticas clonales médula ≥10% O plasmocitoma probado por biopsia'),
  num('bm','Porcentaje de células plasmáticas clonales en médula','%',0,100),
  num('flcr','Cociente cadenas libres séricas involucrada/no involucrada','razón',0,100000),
  num('involved','Concentración cadena libre involucrada','mg/L',0,100000),
  num('lesions','N.º lesiones focales RM de ≥5 mm','lesiones',0,100),
  yn('calcium','Hipercalcemia CRAB atribuible a discrasia plasmocitaria'),
  yn('renal','Insuficiencia renal CRAB atribuible a discrasia plasmocitaria'),
  yn('anemia','Anemia CRAB atribuible a discrasia plasmocitaria'),
  yn('bone','Lesiones óseas líticas CRAB atribuibles a discrasia plasmocitaria')],
  'IMWG: neoplasia plasmocitaria demostrada + (≥60% plasmáticas clonales, FLC ratio≥100 con involucrada≥100 mg/L, >1 lesión focal RM ≥5 mm, o alguna lesión de órgano CRAB atribuible)','criterio clínico (1=sí)',
  'https://www.myeloma.org/newly-diagnosed/multiple-myeloma-diagnostic-criteria',common+' Requiere laboratorio, imagen, citometría/histología y atribución causal especializada; no equivale a diagnóstico confirmado por software.'),
 mk('indice-truelove-witts-colitis-ulcerosa',[
  num('stools','Deposiciones con sangre por día','n.º/día',0,50),num('temp','Temperatura corporal','°C',30,45),num('hr','Frecuencia cardíaca','lpm',20,250),num('hb','Hemoglobina','g/dL',1,25),num('esr','VSG','mm/h',0,200),num('crp','Proteína C reactiva','mg/L',0,500)],
  'Truelove–Witts modificado: colitis ulcerosa aguda grave si ≥6 deposiciones sanguinolentas/día Y al menos un signo de toxicidad (T≥37.8 °C, FC≥90, Hb<10.5 g/dL, VSG>30 mm/h o PCR>30 mg/L)','criterio de gravedad (1=sí)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC12458075/',common+' Aplicable a CU conocida/sospechada tras evaluación clínica; un resultado 0 NO descarta colitis complicada.'),
 mk('clasificacion-eron-celulitis',[
  yn('infection','Celulitis/infección de piel confirmada clínicamente'),
  yn('complication','Comorbilidad mal controlada o factor que pueda dificultar recuperación'),
  yn('systemic','Malestar o síntomas sistémicos sin respuesta inflamatoria sistémica marcada'),
  yn('marked','Respuesta sistémica marcada, comorbilidad muy descompensada o infección que amenaza extremidad'),
  yn('life','Sepsis con amenaza vital, choque o sospecha de fascitis necrosante')],
  'Eron/CREST I (estable), II (comorbilidad o signos sistémicos no graves), III (alteración sistémica marcada), IV (amenaza vital): grado clínico máximo de las características presentes','clase I–IV',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6303460/',common+' Prioridad clínica a signos de sepsis/fascitis necrosante; clasificación no establece por sí sola lugar de atención ni antibiótico.'),
 mk('clasificacion-mgfa-miastenia-gravis',[
  yn('diagnosed','Diagnóstico de miastenia gravis establecido clínicamente'),
  yn('intubation','Intubación atribuible a miastenia (no posoperatoria rutinaria)'),
  grade('severity','Gravedad debilidad fuera de musculatura ocular',['Solo ocular, resto fuerza normal','Debilidad generalizada leve','Debilidad generalizada moderada','Debilidad generalizada grave']),
  yn('bulbar','Compromiso orofaríngeo o respiratorio predominante (versus extremidades/axial)')],
  'Clasificación MGFA I, IIa–b, IIIa–b, IVa–b, V según distribución y gravedad de debilidad e intubación','código MGFA',
  'https://myasthenia.org/Portals/0/MGFA%20Classification.pdf',common+' El código IIa se representa como 2.1, IIb como 2.2, etc., solo por limitación de visualización numérica.'),
 mk('escala-fisher-tac-hsa',[
  yn('ich','Hemorragia intraventricular o intracerebral en TC relacionada con HSA'),
  option('blood','Patrón de sangre subaracnoidea en TC',[{value:0,label:'No visible'},{value:1,label:'Depósito difuso delgado (<1 mm)'},{value:2,label:'Coágulo localizado o capa vertical ≥1 mm'}])],
  'Fisher original (1980): 1 sin sangre; 2 depósito delgado; 3 coágulo/capa ≥1 mm; 4 sangre intraventricular o intracerebral (en contexto de HSA)','grupo Fisher (1–4)',
  'https://doi.org/10.1227/00006123-198001000-00001',common+' Fisher original NO equivale a Fisher modificado; el grupo 4 no significa riesgo lineal superior al grupo 3.'),
 mk('escala-somnolencia-stanford',[
  grade('state','Estado subjetivo actual de alerta',[ 'Muy alerta, activo y vital','Funcionando bien, pero no máximo alerta','Despierto, relajado y receptivo','Algo confuso o lento; no al máximo rendimiento','Somnoliento; prefiere tumbarse','Somnolencia importante; lucha contra el sueño','Casi dormido; difícil mantenerse despierto'],1)],
  'Escala de somnolencia de Stanford: selección de estado subjetivo 1–7 en el momento de respuesta','nivel subjetivo (1–7)',
  'https://web.stanford.edu/~dement/sss.html',common+' Medida puntual de somnolencia, no diagnóstico de apnea/hipersomnia ni evaluación de capacidad para conducir.')
].map(x=>[x.slug,x]));

export function calculateRecoveredV27AB(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AB[slug];if(!cfg)throw new Error('Motor AB desconocido');
 for(const f of cfg.inputs){const y=data[f.key];if(!Number.isFinite(y)||(f.min!==undefined&&y<f.min)||(f.max!==undefined&&y>f.max)||(f.options&&!f.options.some(o=>o.value===y)))throw new Error(`Dato fuera de rango o sin documentar: ${f.label}`);}
 const x=(key:string)=>data[key]; let value:number,secondary:string|undefined;
 switch(slug){
  case 'figo-palm-coein-sangrado-uterino': {
   if(!x('eligible'))throw new Error('La clasificación se limita a sangrado uterino anormal en población elegible');
   const chosen=figoKeys.filter(k=>x(k)===1);value=chosen.length;
   secondary=chosen.length?chosen.map(k=>figoLabels[figoKeys.indexOf(k)]).join('; '):'Sin causa documentada; pendiente de investigación';break;
  }
  case 'test-mezcla-ttpa-anticoagulante-lupico':{
   if(x('patient')<=x('normal'))throw new Error('Índice de mezcla: comprobar indicación y TTPa basal prolongado frente al plasma normal');
   value=100*(x('mix')-x('normal'))/x('patient');
   secondary='ICA/Rosner; referencia y punto de corte exclusivos del reactivo y laboratorio';break;
  }
  case 'criterios-slim-crab-mieloma-multiple':{
   if(x('bm')>=10&& !x('plasma'))throw new Error('Debe confirmarse la clonalidad/plasmocitoma en lugar de asumirla por porcentaje');
   const mde=x('bm')>=60||(x('flcr')>=100&&x('involved')>=100)||x('lesions')>=2||['calcium','renal','anemia','bone'].some(k=>x(k)===1);
   value=x('plasma')&&mde?1:0;
   secondary=x('plasma')?(mde?'Hay al menos un evento definitorio documentado; requiere diagnóstico especializado':'No se consignan eventos definitorios'):'Falta requisito de neoplasia plasmocitaria demostrada';break;
  }
  case 'indice-truelove-witts-colitis-ulcerosa':{
   const tox=x('temp')>=37.8||x('hr')>=90||x('hb')<10.5||x('esr')>30||x('crp')>30;
   value=x('stools')>=6&&tox?1:0;
   secondary=value?'Cumple regla para colitis ulcerosa aguda grave':'No cumple todos los criterios modificados de gravedad; no descarta urgencia';break;
  }
  case 'clasificacion-eron-celulitis':{
   if(!x('infection'))throw new Error('La escala Eron requiere celulitis / infección de piel evaluada clínicamente');
   value=x('life')?4:x('marked')?3:(x('systemic')||x('complication'))?2:1;
   secondary=['','Clase I','Clase II','Clase III','Clase IV'][value];break;
  }
  case 'clasificacion-mgfa-miastenia-gravis':{
   if(!x('diagnosed'))throw new Error('MGFA aplica únicamente a miastenia gravis evaluada clínicamente');
   value=x('intubation')?5:x('severity')===0?1:x('severity')+(x('bulbar')?1.2:1.1);
   if(!x('intubation')&&x('severity')===0&&x('bulbar'))throw new Error('Los datos se contradicen: solo afectación ocular pero predominio bulbar');
   secondary=value===5?'MGFA V':value===1?'MGFA I':`MGFA ${['','', 'II','III','IV'][Math.floor(value)]}${x('bulbar')?'b':'a'}`;break;
  }
  case 'escala-fisher-tac-hsa':{
   value=x('ich')?4:x('blood')===2?3:x('blood')===1?2:1;
   secondary=`Fisher original grupo ${value}`;break;
  }
  case 'escala-somnolencia-stanford':value=x('state');secondary='Estado subjetivo seleccionado (no es diagnóstico)';break;
  default:throw new Error('Motor AB no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
