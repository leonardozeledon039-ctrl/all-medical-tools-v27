/**
 * Recovery J — traceable algorithms / clinical classification aids.
 * Calculations are deterministic; NOT independently clinically validated.
 * Explicitly avoid prescribing medication and synthetic risk probabilities.
 */
import type {Entry, ExpandedSpec, ExpandedAnswer} from './expandedV27';
const n=(key:string,label:string,min=0,max=1e6,unit=''):Entry=>({key,label,min,max,unit});
const q=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const choice=(key:string,label:string,entries:[number,string][]):Entry=>({key,label,options:entries.map(([value,label])=>({value,label}))});
const s=(slug:string,inputs:Entry[],formula:string,source:string,note:string,unit='puntos'):ExpandedSpec=>({slug,inputs,formula,source,note,unit});
const ny='https://www.asahq.org/standards-and-practice-parameters/practice-guidelines-for-preoperative-fasting';
const pmr='https://pmc.ncbi.nlm.nih.gov/articles/PMC3298664/';
const gca='https://pubmed.ncbi.nlm.nih.gov/36351706/';
const lupus='https://pmc.ncbi.nlm.nih.gov/articles/PMC6827566/';
const iol='https://www.cancer.gov/about-cancer/treatment/drugs/carboplatin';
const acid='https://pmc.ncbi.nlm.nih.gov/articles/PMC270679/';
const lab='https://www.labcorp.com/resource/si-unit-conversion-table';
const bp='https://www.cancer.gov/publications/dictionaries/cancer-terms/def/breslow-thickness';
const bin=(labels:[string,string][])=>labels.map(([k,label])=>q(k,label));
const gcaFactors:[string,string,number][]=[
 ['biopsy','Biopsia de arteria temporal positiva o signo del halo',5],
 ['inflamm','VSG ≥50 mm/h o PCR ≥10 mg/L',3],['visual','Pérdida visual súbita',3],
 ['stiff','Rigidez matinal de hombros/cuello',2],['jaw','Claudicación de mandíbula o lengua',2],
 ['headache','Cefalea temporal de nueva aparición',2],['scalp','Sensibilidad del cuero cabelludo',2],
 ['temporal','Alteración de arteria temporal al examen',2],['axillary','Compromiso axilar bilateral en imágenes',2],
 ['aorta','Captación aórtica difusa en PET-FDG',2]
];
const lupusClinical:[string,string][]=[
 ['acute','Lupus cutáneo agudo'],['chronic','Lupus cutáneo crónico'],['ulcers','Úlceras orales/nasales'],
 ['alopecia','Alopecia no cicatricial'],['joint','Sinovitis ≥2 articulaciones o sensibilidad con rigidez'],
 ['serositis','Serositis'],['renal','Proteinuria >500 mg/24 h o cilindros eritrocitarios'],
 ['neuro','Convulsiones/psicosis/mononeuritis/mielitis/neuropatía/estado confusional sin mejor explicación'],
 ['hemolysis','Anemia hemolítica'],['wbc','Leucopenia/linfopenia'],['plate','Trombocitopenia']
];
const lupusImmune:[string,string][]=[
 ['ana','ANA positivo'],['dsdna','Anti-dsDNA positivo'],['sm','Anti-Sm positivo'],
 ['apl','Anticuerpos antifosfolípidos positivos'],['compl','Complemento bajo'],['coombs','Coombs directo positivo (sin anemia hemolítica)']
];
const siUnits:[string,string,number][]=[
 ['Glucosa','mg/dL → mmol/L',0.0555],['Colesterol total','mg/dL → mmol/L',0.02586],
 ['Triglicéridos','mg/dL → mmol/L',0.01129],['Creatinina','mg/dL → µmol/L',88.4],
 ['Urea nitrogenada BUN','mg/dL → mmol/L',0.3571],['Ácido úrico','mg/dL → µmol/L',59.48],
 ['Calcio total','mg/dL → mmol/L',0.2495],['Fósforo','mg/dL → mmol/L',0.3229],
 ['Magnesio','mg/dL → mmol/L',0.4114],['Albúmina','g/dL → g/L',10],
 ['Bilirrubina total','mg/dL → µmol/L',17.1],['Hemoglobina','g/dL → g/L',10],
 ['Lactato','mg/dL → mmol/L',0.111],['Proteínas totales','g/dL → g/L',10],
 ['Sodio','mEq/L → mmol/L',1],['Potasio','mEq/L → mmol/L',1],
 ['Cloruro','mEq/L → mmol/L',1],['25-OH vitamina D','ng/mL → nmol/L',2.5],
 ['Cortisol','µg/dL → nmol/L',27.59],['Testosterona total','ng/dL → nmol/L',0.0347]
];
const clField=n('cl','Cloruro sérico',20,200,'mmol/L');
const naField=n('na','Sodio sérico',80,200,'mmol/L');
const albField=n('alb','Albúmina sérica',0,70,'g/L');
const pmrFields:Entry[]=[n('age','Edad',0,120,'años'),q('shoulders','Dolor bilateral de hombros'),q('inflammation','VSG o PCR elevadas'),
 q('stiff','Rigidez matinal >45 minutos'),q('hip','Dolor/capacidad de movilidad coxofemoral afectada'),
 q('rfneg','FR y anti-CCP negativos'),q('otherneg','Sin dolor de otras articulaciones'),
 q('us1','Ecografía: hombro y cadera con hallazgos descritos en criterio'),q('us2','Ecografía: ambos hombros con hallazgos descritos en criterio'),
 q('useus','Aplicar umbral con ecografía (requiere exploración completa)')];
const eularDomains: [string,string,[number,string][]][]=[
 ['constitutional','Constitucional',[[0,'Sin criterio'],[2,'Fiebre (>38,3 °C)']]],
 ['hemat','Hematológico',[[0,'Sin criterio'],[3,'Leucopenia'],[4,'Trombocitopenia o hemólisis autoinmune']]],
 ['neuro','Neuropsiquiátrico',[[0,'Sin criterio'],[2,'Delirio'],[3,'Psicosis'],[5,'Convulsiones']]],
 ['skin','Mucocutáneo',[[0,'Sin criterio'],[2,'Alopecia o úlceras orales'],[4,'Lupus cutáneo subagudo/discoide'],[6,'Lupus cutáneo agudo']]],
 ['serosal','Serosas',[[0,'Sin criterio'],[5,'Derrame pleural/pericárdico'],[6,'Pericarditis aguda']]],
 ['joint','Musculoesquelético',[[0,'Sin criterio'],[6,'Afectación articular definida']]],
 ['renal','Renal',[[0,'Sin criterio'],[4,'Proteinuria >0.5 g/día'],[8,'Biopsia clase II/V'],[10,'Biopsia clase III/IV']]],
 ['apl','Antifosfolípidos',[[0,'No'],[2,'Sí']]],
 ['complement','Complemento',[[0,'Normal'],[3,'C3 O C4 bajos'],[4,'C3 Y C4 bajos']]],
 ['specific','Anticuerpos específicos',[[0,'Ninguno'],[6,'Anti-Sm o anti-dsDNA altamente específico']]]
];
export const RECOVERED_V27_J:Record<string,ExpandedSpec> = Object.fromEntries([
 s('tiempo-ayuno-preoperatorio-asa',[
  choice('food','Última ingesta',[[0,'Líquidos claros'],[1,'Leche materna'],[2,'Fórmula infantil/leche no humana/comida ligera'],[3,'Comida grasa o carne']]),
  n('elapsed','Horas transcurridas desde la última ingesta',0,100,'h')],
  'Horas restantes = max(0, [2 / 4 / 6 / 8] − horas transcurridas), según alimento.','https://doi.org/10.1097/ALN.0000000000004381',
  'Orientativo SOLO para pacientes sanos y procedimientos electivos. Situaciones especiales (embarazo, gastroparesia, obesidad severa, urgencias) requieren evaluación anestésica; NO da autorización para anestesia.','h'),
 s('clasificacion-csendes-fistulas-digestivas',[q('fistula','¿Hay fístula colecistobiliar?'),n('erosion','Porcentaje circunferencial de pared biliar erosionada',0,100,'%')],
  'Csendes I: compresión extrínseca; II: fístula con <1/3 de erosión; III: hasta 2/3; IV: destrucción completa.',
  'https://doi.org/10.1002/bjs.1800761110',
  'Corrección conceptual: Csendes es clasificación del síndrome de Mirizzi y fístula colecistobiliar, NO clasificación general de fístulas digestivas. Requiere evaluación anatómica especializada.','tipo'),
 s('criterios-fukuoka-ipmn-pancreas',[
   q('jaundice','Ictericia obstructiva con quiste de cabeza pancreática'),q('solid','Componente sólido realzante'),
   q('cytology','Citología sospechosa o positiva'),n('nodule','Nódulo mural realzante',0,30,'mm'),
   n('duct','Diámetro conducto pancreático principal',0,30,'mm'),n('cyst','Diámetro quiste',0,200,'mm'),
   q('pancreatitis','Pancreatitis aguda atribuible a IPMN'),q('ca199','CA19-9 elevado'),
   q('diabetes','Diabetes de nueva aparición o empeoramiento reciente'),q('wall','Pared engrosada/realzante'),
   q('atrophy','Cambio abrupto calibre conducto con atrofia distal'),q('nodes','Adenopatías'),
   n('growth','Crecimiento del quiste',0,100,'mm/año')],
  'Kyoto 2024: clasifica hallazgos de alto riesgo (HRS), rasgos preocupantes (WF) o ninguno de los enumerados.',
  'https://doi.org/10.1016/j.pan.2023.12.009',
  'Esta herramienta utiliza actualización Kyoto 2024 (más reciente que Fukuoka 2017). No recomienda cirugía ni descarta malignidad; requiere comité pancreático.','categoría'),
 s('indice-biespectral-bis-anestesia',[n('bis','Valor BIS indicado por monitor',0,100)],
  'Visualización orientativa de rangos BIS del monitor (0–100).',
  'https://www.ncbi.nlm.nih.gov/books/NBK539809/',
  'BIS no es medida independiente de analgesia, conciencia ni profundidad; interferencias electromiográficas y fármacos alteran el valor. No ajustar anestesia por esta pantalla.','BIS'),
 s('formula-calvert-carboplatino-auc',[n('auc','AUC objetivo prescrito por oncología',0.1,12,'mg·min/mL'),n('gfr','Filtrado glomerular ABSOLUTO medido/validado',0,200,'mL/min')],
  'Calvert: dosis teórica (mg) = AUC objetivo × (TFG absoluta [mL/min] + 25).',
  'https://www.cancer.gov/about-cancer/treatment/drugs/carboplatin',
  'CÁLCULO TEÓRICO de fármaco citotóxico, NO dosis para administrar. El equipo oncológico debe validar método de GFR, topes, obesidad, dialítica, protocolo y prescripción.','mg'),
 s('superficie-corporal-quimioterapia-tope',[n('kg','Peso corporal',0.1,500,'kg'),n('cm','Estatura',30,250,'cm'),choice('cap','Tope institucional explícito',[[0,'Sin tope'],[1.8,'1.8 m²'],[2,'2.0 m²'],[2.2,'2.2 m²']])],
  'Mosteller: SC sin tope = √(peso[kg]×talla[cm]/3600); si existe tope prescrito SC=min(SC,tope).',
  'https://pubmed.ncbi.nlm.nih.gov/3657876/',
  'El tope NO es universal y puede causar infradosificación. Nunca aplicar límites no especificados por protocolo oncológico.','m²'),
 s('criterios-polimialgia-reumatica',pmrFields,
  'ACR/EULAR 2012: 2×rigidez + cadera + 2×seronegatividad + ausencia otras artralgias + US hasta 2; prerrequisitos obligatorios.',
  pmr,'Criterios de CLASIFICACIÓN para investigación, no diagnóstico. Se deben descartar causas alternativas.','puntos'),
 s('criterios-arteritis-celulas-gigantes',[n('age','Edad al diagnóstico',0,120,'años'),...gcaFactors.map(([key,label])=>q(key,label))],
  'ACR/EULAR 2022: biopsia/halo 5; VSG/PCR elevada o pérdida visual 3; otros ocho ítems 2 puntos. Umbral ≥6 y edad ≥50.',
  gca,'Criterios de clasificación para investigación; no usar para descartar ni demorar tratamiento ante sospecha de arteritis temporal con síntomas visuales.','puntos'),
 s('criterios-slicc-2012-lupus',[...bin(lupusClinical),...bin(lupusImmune),q('biopsy','Biopsia renal compatible con nefritis lúpica')],
  'SLICC 2012: ≥4 criterios, ≥1 clínico y ≥1 inmunológico; O nefritis lúpica histológica más ANA o anti-dsDNA.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7220972/',
  'Criterios para clasificación, no para diagnóstico aislado. Atribuir cada criterio solo si no hay explicación más probable; Coombs sin hemólisis.','criterios'),
 s('criterios-eular-acr-2019-lupus',[q('ana','ANA ≥1:80 alguna vez (prerrequisito)'),...eularDomains.map(([key,label,opts])=>choice(key,label,opts))],
  'EULAR/ACR 2019: ANA positivo obligatorio, suma MÁXIMA de un criterio por dominio (≥10 puntos y ≥1 criterio clínico).',
  lupus,'Criterios para CLASIFICACIÓN, no diagnóstico. Cada hallazgo debe ser atribuible al lupus, sin alternativa más probable.','puntos'),
 s('regla-abcde-melanoma-cutaneo',bin([['asym','Asimetría'],['border','Bordes irregulares'],['color','Color variable'],['diam','Diámetro >6 mm'],['evolve','Evolución/cambios de lesión']]),
  'Conteo descriptivo de características ABCDE presentes (0–5); NO es probabilidad de melanoma.',
  'https://www.aad.org/public/diseases/skin-cancer/find/at-risk/abcdes',
  'Cualquier lesión cambiante o preocupante puede requerir dermatología incluso sin rasgos ABCDE; el conteo no descarta melanoma.','hallazgos'),
 s('breslow-clark-melanoma-estadiaje',[n('thickness','Espesor de Breslow en informe histológico',0.01,50,'mm'),q('ulcer','Ulceración histológica presente')],
  'AJCC8 melanoma cutáneo: T1 ≤1 mm (T1a <0.8 sin ulceración; T1b 0.8–1.0 o ulcerado), T2 >1–2, T3 >2–4, T4 >4; b si ulcerado.',
  'https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq',
  'Clasifica solamente T histológico. No determina TNM completo, estadio clínico ni pronóstico. Clark no sustituye el Breslow/AJCC actual.','categoría T'),
 s('anisometropia-magnificacion-retiniana',[n('sphR','Esfera ojo derecho',-30,30,'D'),n('cylR','Cilindro ojo derecho',-15,15,'D'),n('sphL','Esfera ojo izquierdo',-30,30,'D'),n('cylL','Cilindro ojo izquierdo',-15,15,'D')],
  'Equivalente esférico ojo = esfera + cilindro/2; anisometropía = |EE derecho − EE izquierdo|.',
  'https://www.ncbi.nlm.nih.gov/books/NBK585108/',
  'NO estima magnificación retiniana ni predice tolerancia binocular: exige geometría del lente, distancia al vértice y examen oftalmológico.','D'),
 s('conversor-universal-20-analitos-laboratorio',[
   choice('analyte','Analito',siUnits.map(([name],i)=>[i,name])),n('amount','Concentración a convertir',0,10000000),
   choice('direction','Dirección',[[0,'Convencional → SI'],[1,'SI → convencional']])],
  'Aplicar factor específico por analito. Inversa = dividir por factor (no cambiar de analito).',
  lab,'Conversión NUMÉRICA, no interpretación diagnóstica. Confirmar método analítico y unidades exactas del laboratorio.','ver unidad del analito'),
 s('conversion-bnp-nt-probnp-edad',[choice('analyte','Marcador',[[0,'BNP'],[1,'NT-proBNP']]),n('age','Edad',0,120,'años'),n('value','Concentración de marcador medida',0,1000000,'pg/mL')],
  'No existe conversión directa universal BNP↔NT-proBNP. Compara concentración aislada con referencia orientativa de evaluación aguda.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6239918/',
  'No convertir BNP en NT-proBNP. La interpretación depende de edad, situación aguda/crónica, función renal, obesidad y laboratorio; no diagnostica IC.','pg/mL'),
 s('diferencia-iones-fuertes-side-efectiva',[n('hco3','Bicarbonato',0,60,'mmol/L'),n('ph','pH arterial',6.5,7.9),albField,n('phos','Fosfato',0,12,'mmol/L')],
  'SIDe=HCO₃⁻ + albúmina[g/L]×(0.123×pH−0.631) + fosfato[mmol/L]×(0.309×pH−0.469).',
  acid,'Las concentraciones deben estar en las unidades EXACTAS indicadas; estimación bioquímica no es diagnóstico aislado.','mEq/L'),
 s('strong-ion-gap-sig-stewart',[n('sida','Diferencia de iones fuertes aparente SIDa',0,150,'mEq/L'),n('side','Diferencia de iones fuertes efectiva SIDe',0,150,'mEq/L')],
  'SIG = SIDa − SIDe.',acid,'Comprobar el cálculo correcto de SIDa/SIDe antes de interpretar aniones no medidos.','mEq/L'),
 s('metodo-simplificado-fencl-stewart',[naField,clField,albField,n('sbe','Exceso de base estándar medido',-40,40,'mEq/L')],
  'BECl≈102−Cl×(140/Na); BEAlb≈0.25×(42−albúmina[g/L]); BEresidual≈SBE−BECl−BEAlb.',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC1472985/',
  'Aproximación simplificada de Fencl; las constantes de referencia y el reparto no son universales. Revisar con gasometría, lactato y contexto clínico.','mEq/L'),
 s('efecto-cloro-exceso-base',[naField,clField],
  'Componente aproximado de base por cloruro: BECl≈102−Cl×(140/Na).',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC1472985/',
  'No equivale al exceso de bases TOTAL ni cuantifica todos los trastornos ácido-base.','mEq/L'),
 s('criterios-ctcae-neuropatia-quimioterapia',[
  q('symptoms','Síntomas de neuropatía sensitiva atribuible a quimioterapia'),
  q('instrumental','Limitación de actividades instrumentales de la vida diaria'),
  q('selfcare','Limitación de autocuidado cotidiano'),q('life','Consecuencias que ponen en riesgo la vida')],
  'CTCAE v5.0 neuropatía sensitiva periférica: grado 1=leve; 2=limita AIVD; 3=limita autocuidado; 4=amenaza vital.',
  'https://ctep.cancer.gov/protocolDevelopment/electronic_applications/ctc.htm',
  'Graduación ORIENTATIVA solo del término neuropatía sensitiva periférica; evaluación clínica y versión CTCAE aplicable obligatorias.','grado'),
 s('escala-aims-discinesia-tardia',[
  n('face','Movimientos de músculos de expresión facial',0,4),n('lips','Labios/perioral',0,4),n('jaw','Mandíbula',0,4),n('tongue','Lengua',0,4),
  n('upper','Miembros superiores',0,4),n('lower','Miembros inferiores',0,4),n('trunk','Tronco',0,4)],
  'AIMS: suma DESCRIPTIVA de ítems 1–7 de movimientos anormales (cada uno 0–4, total 0–28).',
  'https://www.ncbi.nlm.nih.gov/books/NBK519503/',
  'El instrumento AIMS completo también evalúa severidad global, conciencia y dentición. Esta suma no determina por sí sola discinesia tardía ni un umbral clínico.','puntos')
].map(x=>[x.slug,x]));

export function calculateRecoveredV27J(slug:string,data:Record<string,number>):ExpandedAnswer {
 const c=RECOVERED_V27_J[slug]; if(!c)throw new Error('Motor no disponible');
 for(const f of c.inputs){const v=data[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada no válida: '+f.label);}
 const d=(key:string)=>data[key];
 let value=0;let secondary='';
 switch(slug){
  case 'tiempo-ayuno-preoperatorio-asa': {
   const minHours=[2,4,6,8][d('food')];value=Math.max(0,minHours-d('elapsed'));
   secondary=value===0?'Intervalo de ayuno orientativo transcurrido. NO equivale a autorización anestésica.':`Quedan ${value} horas respecto al intervalo orientativo de ${minHours} h.`;break;}
  case 'clasificacion-csendes-fistulas-digestivas': {
   if(d('fistula')===0 && d('erosion')!==0)throw new Error('Sin fístula, la erosión debe ser 0%.');
   if(d('fistula')===1 && d('erosion')<=0)throw new Error('Con fístula, la erosión debe ser mayor a 0%.');
   value=d('fistula')===0?1:d('erosion')<100/3?2:d('erosion')<100?d('erosion')<=200/3?3:4:4;
   // Rule Csendes III includes erosion up to ~2/3; >2/3 and <100 not unambiguously IV (complete destruction). Reject the gap.
   if(d('fistula')===1&&d('erosion')>200/3&&d('erosion')<100)throw new Error('Erosión >2/3 pero no completa: requiere clasificación quirúrgica, no asignación automática.');
   secondary=`Clasificación anatómica de Mirizzi tipo ${['','I','II','III','IV'][value]}.`;break;}
  case 'criterios-fukuoka-ipmn-pancreas': {
   const high=d('jaundice')||d('solid')||d('cytology')||d('nodule')>=5||d('duct')>=10;
   const worry=d('pancreatitis')||d('ca199')||d('diabetes')||d('wall')||d('atrophy')||d('nodes')||d('cyst')>=30||d('nodule')>0||d('duct')>=5||d('growth')>=2.5;
   value=high?2:worry?1:0;
   secondary=['No se identificaron en el formulario los rasgos enumerados; esto NO descarta cáncer.','Uno o más rasgos preocupantes (WF).','Uno o más estigmas de alto riesgo (HRS).'][value];break;}
  case 'indice-biespectral-bis-anestesia':value=d('bis');secondary=value<40?'BIS bajo: posible supresión o anestesia muy profunda, contexto imprescindible.':value<=60?'Intervalo frecuentemente descrito en anestesia general.':'Valor >60, interpretación dependiente de situación y equipo.';break;
  case 'formula-calvert-carboplatino-auc':value=d('auc')*(d('gfr')+25);secondary='Dosis CALCULADA, no prescripción ni autorización de administración.';break;
  case 'superficie-corporal-quimioterapia-tope': {
   const bsa=Math.sqrt(d('kg')*d('cm')/3600);value=d('cap')===0?bsa:Math.min(bsa,d('cap'));
   secondary=`Superficie Mosteller sin limitar: ${bsa.toFixed(4)} m². ${d('cap')?'Tope institucional aplicado por selección del usuario.':'Sin tope seleccionado.'}`;break;}
  case 'criterios-polimialgia-reumatica': {
   value=2*d('stiff')+d('hip')+2*d('rfneg')+d('otherneg')+(d('useus')?d('us1')+d('us2'):0);
   const required=d('age')>=50&&d('shoulders')===1&&d('inflammation')===1;
   secondary=!required?'NO cumple prerrequisitos de clasificación.':value>=(d('useus')?5:4)?'Alcanza umbral de CLASIFICACIÓN en ausencia de diagnósticos alternativos.':'No alcanza umbral de clasificación.';break;}
  case 'criterios-arteritis-celulas-gigantes': {
   value=gcaFactors.reduce((a,[k,,w])=>a+w*d(k),0);
   secondary=d('age')<50?'NO cumple requisito de edad ≥50 años.':value>=6?'Alcanza umbral de CLASIFICACIÓN ≥6 puntos.':'No alcanza umbral de CLASIFICACIÓN; no descarta la enfermedad.';break;}
  case 'criterios-slicc-2012-lupus': {
   const clinical=lupusClinical.reduce((a,[k])=>a+d(k),0);
   const immune=lupusImmune.reduce((a,[k])=>a+d(k),0);
   if(d('hemolysis')===1&&d('coombs')===1)throw new Error('Coombs sin anemia hemolítica no puede contarse simultáneamente con anemia hemolítica.');
   value=clinical+immune;
   const classified=(value>=4&&clinical>=1&&immune>=1)||(d('biopsy')===1&&(d('ana')===1||d('dsdna')===1));
   secondary=classified?'Se cumple regla de clasificación SLICC 2012, sujeto a atribución y revisión clínica.':'No se cumple la regla de clasificación SLICC 2012.';break;}
  case 'criterios-eular-acr-2019-lupus': {
   value=eularDomains.reduce((a,[k])=>a+d(k),0);
   const clinical=eularDomains.slice(0,7).some(([k])=>d(k)>0);
   secondary=d('ana')!==1?'SIN prerrequisito ANA positivo.':value>=10&&clinical?'Alcanza umbral de CLASIFICACIÓN de ≥10 puntos con criterio clínico.':'No alcanza las condiciones de clasificación EULAR/ACR 2019.';break;}
  case 'regla-abcde-melanoma-cutaneo':value=['asym','border','color','diam','evolve'].reduce((a,k)=>a+d(k),0);secondary='Conteo de características observadas; NO hay umbral que confirme o descarte melanoma.';break;
  case 'breslow-clark-melanoma-estadiaje': {
   const thick=d('thickness'),ulcer=d('ulcer')===1;
   value=thick<=1?1:thick<=2?2:thick<=4?3:4;
   secondary=`T${value}${(value===1?(thick>=0.8||ulcer):ulcer)?'b':'a'} (AJCC8; solo categoría T histopatológica).`;break;}
  case 'anisometropia-magnificacion-retiniana': {
   const right=d('sphR')+d('cylR')/2,left=d('sphL')+d('cylL')/2;
   value=Math.abs(right-left);secondary=`Equivalentes esféricos: OD ${right.toFixed(2)} D; OI ${left.toFixed(2)} D. NO calcula magnificación retiniana.`;break;}
  case 'conversor-universal-20-analitos-laboratorio': {
   const [name,units,factor]=siUnits[d('analyte')];value=d('direction')===0?d('amount')*factor:d('amount')/factor;
   secondary=`${name}: ${d('direction')===0?units:units.split(' → ').reverse().join(' → ')} (factor convencional→SI ${factor}).`;break;}
  case 'conversion-bnp-nt-probnp-edad': {
   value=d('value');
   const nt=d('analyte')===1,age=d('age');
   const threshold=nt?(age<50?450:age<=75?900:1800):100;
   secondary=`${nt?'NT-proBNP':'BNP'}: ${(value>=threshold?'supera':'no supera')} la referencia orientativa de evaluación AGUDA de ${threshold} pg/mL. NO hay conversión a ${nt?'BNP':'NT-proBNP'}.`;break;}
  case 'diferencia-iones-fuertes-side-efectiva':value=d('hco3')+d('alb')*(0.123*d('ph')-0.631)+d('phos')*(0.309*d('ph')-0.469);break;
  case 'strong-ion-gap-sig-stewart':value=d('sida')-d('side');break;
  case 'metodo-simplificado-fencl-stewart':{
   const cl=102-d('cl')*140/d('na'),alb=0.25*(42-d('alb'));
   value=d('sbe')-cl-alb;secondary=`BE-Cl ${cl.toFixed(2)}; BE-albúmina ${alb.toFixed(2)}; BE residual ${value.toFixed(2)} mEq/L (aproximados).`;break;}
  case 'efecto-cloro-exceso-base':value=102-d('cl')*140/d('na');break;
  case 'criterios-ctcae-neuropatia-quimioterapia': {
   if(d('life')===1)value=4;else if(d('selfcare')===1)value=3;else if(d('instrumental')===1)value=2;else if(d('symptoms')===1)value=1;else value=0;
   secondary=['Sin síntomas consignados en el formulario.','Síntomas leves.','Limitación AIVD.','Limitación autocuidado.','Consecuencias potencialmente mortales.'][value];break;}
  case 'escala-aims-discinesia-tardia':value=['face','lips','jaw','tongue','upper','lower','trunk'].reduce((a,k)=>a+d(k),0);secondary='Suma descriptiva de movimientos, no diagnóstico ni punto de corte clínico.';break;
  default:throw new Error('Motor no disponible');
 }
 if(!Number.isFinite(value))throw new Error('Resultado matemático no finito');
 const unit=slug==='conversor-universal-20-analitos-laboratorio' ? (d('direction')===0?siUnits[d('analyte')][1].split(' → ')[1]:siUnits[d('analyte')][1].split(' → ')[0]) : c.unit;
 return {value,unit,secondary,note:c.note};
}
