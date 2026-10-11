/** V27 L: anatomically sourced reference aids + educational exercises.
 * These are reference/educational INTERACTIONS, not patient calculators.
 */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const select=(key:string,label:string,options:string[]):Entry=>({key,label,options:options.map((label,value)=>({label,value}))});
const s=(slug:string,inputs:Entry[],formula:string,source:string,note:string,unit='selección'):ExpandedSpec=>({slug,inputs,formula,source,note,unit});
const cervical=[
 'Ia — submentoniano (triángulo submentoniano)',
 'Ib — submandibular (triángulo submandibular)',
 'IIa — yugular superior, anterior/adherido a yugular interna',
 'IIb — yugular superior, posterior a yugular interna',
 'III — yugular medio: región hioides/cricoides',
 'IV — yugular inferior: región cricoides/clavícula',
 'Va — triángulo posterior cervical superior',
 'Vb — triángulo posterior cervical inferior',
 'VI — compartimento central prelaríngeo/pretraqueal/paratraqueal',
 'VII — mediastino superior'
];
const mandible=[
 'Sínfisis/parasínfisis (sector anterior/intercanino)',
 'Cuerpo mandibular (entre región parasinfisaria y ángulo)',
 'Ángulo mandibular (zona retromolar)',
 'Rama ascendente (entre ángulo y apófisis)',
 'Apófisis condilar',
 'Apófisis coronoides',
 'Región alveolar mandibular'
];
const osce=[
 ['Medicina interna','Adulto con disnea progresiva, ortopnea y edemas de miembros inferiores.','Historia dirigida, examen, diferenciales y explicación al paciente.'],
 ['Pediatría','Lactante con fiebre, rechazo de alimentos y menos pañales mojados.','Evaluar signos de alarma, hidratación, comunicación con cuidadores.'],
 ['Cirugía','Adulto con dolor abdominal migratorio y náuseas.','Diagnóstico diferencial, evaluación física, urgencias e indicación de pruebas.'],
 ['Obstetricia','Embarazada con cefalea intensa y fosfenos.','Reconocer emergencia obstétrica, toma de presión y derivación oportuna.'],
 ['Urgencias','Paciente con dolor torácico y diaforesis.','Priorización, constantes, ECG oportuno, comunicación clínica estructurada.'],
 ['Psiquiatría','Persona con ánimo deprimido e incapacidad funcional progresiva.','Entrevista empática, evaluación directa de seguridad, plan de apoyo profesional.']
] as const;
const quizzes:[string,[string,string,string,string],number][]=[
 ['¿Qué estudio refleja principalmente filtración glomerular?', ['ECG','Creatinina sérica y estimación de TFG','Bilirrubina aislada','VSG'],1],
 ['¿Cuál efecto adverso es característico de los aminoglucósidos?', ['Nefrotoxicidad y ototoxicidad','Hipoglucemia como efecto único','Hiperuricemia obligatoria','Hipercalcemia'],0],
 ['¿Cuál es el mecanismo principal de los inhibidores de bomba de protones?', ['Bloqueo H2','Inhibir ATPasa H+/K+ gástrica','Bloqueo muscarínico','Inhibir receptores NK1'],1],
 ['¿Cuál fármaco suele requerir vigilancia de INR?', ['Enoxaparina','Apixabán','Warfarina','Dabigatrán'],2],
 ['¿Qué grupo farmacológico actúa sobre receptores beta-adrenérgicos?', ['Betabloqueadores','Antifúngicos azólicos','Macrólidos','Bifosfonatos'],0],
 ['¿Cuál es un efecto posible de opioides?', ['Hiperventilación obligada','Depresión respiratoria','Aumento del estado de alerta como efecto primario','Bradicardia sin otros efectos'],1]
];
export const RECOVERED_V27_L:Record<string,ExpandedSpec>=Object.fromEntries([
 s('niveles-ganglionares-cervicales-robbins',[select('level','Nivel cervical anatómico',cervical)],
   'Mapa descriptivo de niveles ganglionares cervicales y subniveles (NO estadio TNM).',
   'https://www.ncbi.nlm.nih.gov/books/NBK513317/',
   'Referencia anatómica; los límites y las subdivisiones deben confirmarse con guías quirúrgicas y estudios de imagen.'),
 s('clasificacion-fracturas-mandibulares',[select('site','Región anatómica en imagen',mandible)],
   'Identificar LOCALIZACIÓN anatómica; no es escala numérica de severidad.',
   'https://pmc.ncbi.nlm.nih.gov/articles/PMC4251718/',
   'No determina desplazamiento, oclusión, estabilidad ni el tratamiento. Una fractura puede afectar varias regiones.'),
 s('generador-escenarios-ecoe-osce',[select('topic','Especialidad/estación educativa',osce.map(x=>x[0]))],
   'Seleccionar estación preparada manualmente, con objetivos de evaluación y caso ficticio.',
   'https://www.ncbi.nlm.nih.gov/books/NBK582054/',
   'Escenarios DEMOSTRATIVOS y ficticios para enseñanza; no son pacientes ni recomendaciones médicas.'),
 s('banco-preguntas-farmacologia-clinica',quizzes.map(([question,answers],i)=>({key:'q'+i,label:question,options:answers.map((label,value)=>({label,value}))})),
   'Cuestionario educativo original de seis preguntas: 1 punto por respuesta correcta.',
   'https://www.ncbi.nlm.nih.gov/books/NBK559021/',
   'Banco DEMOSTRATIVO de 6 preguntas, no examen MIR/USMLE oficial. No se usa para prescribir ni identificar seguridad farmacológica individual.','aciertos')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27L(slug:string,data:Record<string,number>):ExpandedAnswer {
 const spec=RECOVERED_V27_L[slug];if(!spec)throw new Error('Herramienta no disponible');
 for(const field of spec.inputs){const val=data[field.key];if(!Number.isFinite(val)||!field.options?.some(o=>o.value===val))throw new Error('Selección no válida: '+field.label);}
 let value:number;let secondary:string;
 switch(slug){
  case 'niveles-ganglionares-cervicales-robbins': value=data.level+1;secondary=cervical[data.level];break;
  case 'clasificacion-fracturas-mandibulares':value=data.site+1;secondary=mandible[data.site];break;
  case 'generador-escenarios-ecoe-osce': {
   value=data.topic+1;const [topic,caseText,objective]=osce[data.topic];
   secondary=`Estación ${topic}. Caso: ${caseText} Objetivos: ${objective}`;break;}
  case 'banco-preguntas-farmacologia-clinica':{
   value=quizzes.reduce((a,[,,correct],i)=>a+(data['q'+i]===correct?1:0),0);
   secondary=`${value}/${quizzes.length} respuestas correctas. Repase las fuentes bibliográficas y contraste las explicaciones con un docente.`;break;}
  default:throw new Error('Herramienta no disponible');
 }
 return {value,unit:spec.unit,secondary,note:spec.note};
}
