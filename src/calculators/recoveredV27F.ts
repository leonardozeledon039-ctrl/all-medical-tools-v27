/** V27-F. Specific arithmetic of externally assessed questionnaires and orthopedic classifications.
 * NO questionnaire's protected item wording is redistributed. Usage/license verification is required.
 */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const num=(key:string,label:string,min:number,max:number,unit=''):Entry=>({key,label,min,max,unit});
const choose=(key:string,label:string,values:[number,string][]):Entry=>({key,label,options:values.map(([value,label])=>({value,label}))});
const r=(key:string,label:string,min:number,max:number):Entry=>choose(key,label,Array.from({length:max-min+1},(_,i)=>[min+i,String(min+i)]));
const yes=(key:string,label:string):Entry=>choose(key,label,[[0,'No'],[1,'Sí']]);
const spec=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note='Interpretación clínica pendiente de evaluación independiente.'):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const protectedNote='Respuestas procedentes del instrumento oficial, cuya licencia y traducción deben verificarse; esta web NO reproduce las preguntas. No orienta tratamiento.';
const ITEMS=(n:number,min:number,max:number)=>Array.from({length:n},(_,i)=>r('q'+(i+1),`Puntuación externa del ítem ${i+1}`,min,max));
export const RECOVERED_V27_F:Record<string,ExpandedSpec>=Object.fromEntries([
 spec('criterios-acr-eular-artritis-reumatoide',[yes('synovitis','Sinovitis clínica activa en al menos una articulación'),yes('other','Existe otro diagnóstico que explica mejor la sinovitis'),choose('joints','Categoría de articulaciones afectadas',[[0,'1 articulación grande'],[1,'2–10 grandes'],[2,'1–3 pequeñas'],[3,'4–10 pequeñas'],[5,'Más de 10, incluida al menos una pequeña']]),choose('serology','RF/ACPA respecto al límite superior normal',[[0,'Ambos negativos'],[2,'Al menos uno positivo bajo'],[3,'Al menos uno positivo alto >3×ULN']]),yes('phase','PCR o VSG anormal'),yes('duration','Síntomas al menos 6 semanas')], 'ACR/EULAR 2010: articulaciones (0–5) + serología (0–3) + reactantes (0–1) + duración (0–1); solo si hay sinovitis y ninguna causa alternativa','puntos','https://ard.bmj.com/content/69/9/1580','Criterios de clasificación, no diagnóstico autónomo. Necesita exploración y al menos RF/ACPA y PCR/VSG evaluables.'),
 spec('escala-tinetti-marcha-equilibrio',[num('balance','Subescala equilibrio validada',0,16,'puntos'),num('gait','Subescala marcha validada',0,12,'puntos')],'Tinetti POMA = equilibrio (0–16) + marcha (0–12), máximo 28','puntos','https://www.ncbi.nlm.nih.gov/books/NBK572355/',protectedNote),
 spec('harris-hip-score-cadera',[num('pain','Dolor',0,44),num('function','Función',0,47),num('rom','Rango de movimiento puntuado',0,5),num('deformity','Ausencia de deformidad (dominio)',0,4)],'Harris Hip Score = dolor (0–44) + función (0–47) + movimiento (0–5) + deformidad (0–4)','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC8662711/',protectedNote),
 spec('score-constant-murley-hombro',[num('pain','Dolor',0,15),num('adl','Actividades cotidianas',0,20),num('rom','Movilidad',0,40),num('strength','Fuerza',0,25)],'Constant-Murley = dolor (15) + actividades (20) + movilidad (40) + fuerza (25), máximo 100','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC8151204/',protectedNote),
 spec('ases-score-hombro',[num('pain','Dolor EVA',0,10),...ITEMS(10,0,3)],'ASES = (10−dolor EVA)×5 + suma de 10 ítems de función (0–3)×5/3','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC4133470/',protectedNote),
 spec('score-rowe-inestabilidad-hombro',[num('stability','Estabilidad',0,50),num('motion','Movimiento',0,20),num('function','Función',0,30)],'Rowe versión estabilidad: estabilidad (50) + movimiento (20) + función (30)','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC3861960/','Existe más de una versión de Rowe; solamente se calcula la versión descrita de 100 puntos.'),
 spec('score-merle-daubigne-cadera',[num('pain','Dolor',0,6),num('mobility','Movilidad',0,6),num('gait','Marcha',0,6)],'Merle d’Aubigné-Postel = dolor (0–6) + movilidad (0–6) + marcha (0–6), máximo 18','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC7000429/','Se requiere clasificación externa correcta de los tres dominios.'),
 spec('snot-22-rinosinusitis-cronica',ITEMS(22,0,5),'SNOT-22 = suma de 22 ítems codificados de 0–5; rango 0–110','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC4352104/',protectedNote+' Un valor aislado NO indica cirugía.'),
 spec('quickdash-miembro-superior',ITEMS(11,1,5),'QuickDASH = ((suma de 11 respuestas / 11) − 1) × 25; 0–100','puntos','https://dash.iwh.on.ca/quickdash',protectedNote+' En esta interfaz se requieren los 11 ítems.'),
 spec('score-dash-miembro-superior',ITEMS(30,1,5),'DASH completo = ((suma de 30 respuestas / 30) − 1) × 25; 0–100','puntos','https://www.dash.iwh.on.ca/scoring-instructions',protectedNote+' En esta interfaz se requieren los 30 ítems; no se incluyen módulos opcionales.'),
 spec('dlqi-calidad-vida-dermatologia',ITEMS(10,0,3),'DLQI = suma de 10 ítems de 0 a 3; rango 0–30','puntos','https://www.cardiff.ac.uk/medicine/resources/quality-of-life-questionnaires/dermatology-life-quality-index','Puede haber licencia según uso; solo codificar respuestas con instrumento autorizado.'),
 spec('oxford-knee-score-rodilla',ITEMS(12,0,4),'Oxford Knee Score: suma de 12 ítems codificados 0–4; rango moderno 0–48','puntos','https://www.orthopaedicscore.com/scorepages/oxford_knee_score.html',protectedNote+' Verifique que la codificación externa use la versión moderna 0–48.'),
 spec('escala-lysholm-rodilla',[num('limp','Cojera',0,5),num('support','Soporte',0,5),num('locking','Bloqueo',0,15),num('instability','Inestabilidad',0,25),num('pain','Dolor',0,25),num('swelling','Inflamación',0,10),num('stairs','Escaleras',0,10),num('squat','Cuclillas',0,5)],'Lysholm = cojeras(5)+soporte(5)+bloqueo(15)+inestabilidad(25)+dolor(25)+inflamación(10)+escaleras(10)+cuclillas(5)','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC4345659/',protectedNote+' Dominios deben puntuarse siguiendo las opciones del original, no valores arbitrarios.'),
 spec('cuestionario-prisma-7-fragilidad',Array.from({length:7},(_,i)=>yes('q'+(i+1),`Ítem PRISMA-7 ${i+1}: respuesta afirmativa (de cuestionario autorizado)`)),'PRISMA-7 = suma de 7 respuestas afirmativas (0–7)','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC5643973/',protectedNote),
 spec('clasificacion-schatzker-meseta-tibial',[choose('grade','Tipo de fractura por radiología',[[1,'I: separación lateral'],[2,'II: separación y depresión lateral'],[3,'III: depresión lateral pura'],[4,'IV: meseta medial'],[5,'V: bicondílea'],[6,'VI: disociación metafisodiafisaria']])],'Schatzker = categoría radiológica I–VI introducida por el profesional','tipo','https://radiopaedia.org/articles/schatzker-classification','Solo registra clasificación escogida tras imágenes; NO interpreta radiografías ni indica cirugía.'),
 spec('clasificacion-hawkins-astragalo',[choose('grade','Tipo según fractura de cuello de astrágalo',[[1,'I sin desplazamiento'],[2,'II luxación subtalar'],[3,'III luxación subtalar y tibiotalar'],[4,'IV luxación subtalar, tibiotalar y talonavicular']])],'Hawkins cuello astrágalo = estadio I–IV basado en desplazamiento/luxaciones','tipo','https://radiopaedia.org/articles/hawkins-classification','La selección se basa en valoración especializada de imágenes.'),
 spec('clasificacion-neer-humero-proximal',[choose('parts','Número de fragmentos desplazados',[[1,'1 parte'],[2,'2 partes'],[3,'3 partes'],[4,'4 partes']])],'Neer proximal del húmero = número de partes desplazadas bajo umbrales de la clasificación','partes','https://radiopaedia.org/articles/neer-classification-of-proximal-humeral-fractures','Clasificación manual tras evaluar criterios de desplazamiento; no decide tratamiento.'),
].map(x=>[x.slug,x]));
export function calculateRecoveredV27F(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_F[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const field of cfg.inputs){const value=data[field.key];if(!Number.isFinite(value)||(field.min!==undefined&&value<field.min)||(field.max!==undefined&&value>field.max)||(field.options&&!field.options.some(x=>x.value===value)))throw new Error(`Dato inválido: ${field.label}`);}
 const d=(key:string)=>data[key],total=(keys:string[])=>keys.reduce((acc,k)=>acc+d(k),0),items=(n:number)=>total(Array.from({length:n},(_,i)=>'q'+(i+1)));
 let value:number,secondary:string|undefined;
 switch(slug){
  case 'criterios-acr-eular-artritis-reumatoide':
    if(!d('synovitis')||d('other'))throw new Error('Criterios de entrada no cumplidos: requiere sinovitis y ausencia de mejor explicación.');
    value=total(['joints','serology','phase','duration']);secondary=value>=6?'Cumple umbral de clasificación ACR/EULAR 2010':'No alcanza el umbral de clasificación con los datos actuales';break;
  case 'escala-tinetti-marcha-equilibrio':value=total(['balance','gait']);break;
  case 'harris-hip-score-cadera':value=total(['pain','function','rom','deformity']);break;
  case 'score-constant-murley-hombro':value=total(['pain','adl','rom','strength']);break;
  case 'ases-score-hombro':value=5*(10-d('pain'))+5*items(10)/3;break;
  case 'score-rowe-inestabilidad-hombro':value=total(['stability','motion','function']);break;
  case 'score-merle-daubigne-cadera':value=total(['pain','mobility','gait']);break;
  case 'snot-22-rinosinusitis-cronica':value=items(22);break;
  case 'quickdash-miembro-superior':value=(items(11)/11-1)*25;break;
  case 'score-dash-miembro-superior':value=(items(30)/30-1)*25;break;
  case 'dlqi-calidad-vida-dermatologia':value=items(10);break;
  case 'oxford-knee-score-rodilla':value=items(12);break;
  case 'escala-lysholm-rodilla':value=total(['limp','support','locking','instability','pain','swelling','stairs','squat']);break;
  case 'cuestionario-prisma-7-fragilidad':value=items(7);break;
  case 'clasificacion-schatzker-meseta-tibial':
  case 'clasificacion-hawkins-astragalo':value=d('grade');break;
  case 'clasificacion-neer-humero-proximal':value=d('parts');break;
  default:throw new Error('Falta lógica del cálculo');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
