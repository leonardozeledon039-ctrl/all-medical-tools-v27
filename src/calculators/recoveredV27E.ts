/** V27-E: source-matched decision criteria and observational score arithmetic.
 * No medication dosing or treatment protocol is issued by this module. */
import type {Entry,ExpandedSpec,ExpandedAnswer} from './expandedV27';
const n=(key:string,label:string,unit='',min=0,max=1e6):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,options:[number,string][]):Entry=>({key,label,options:options.map(([value,label])=>({value,label}))});
const ranges=(key:string,label:string,min:number,max:number)=>opt(key,label,Array.from({length:max-min+1},(_,i)=>[i+min,String(i+min)] as [number,string]));
const yes=(key:string,label:string)=>opt(key,label,[[0,'No'],[1,'Sí']]);
const src={imdc:'https://uroweb.org/guidelines/renal-cell-carcinoma/chapter/prognostic-factors',mskcc:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5481727/',cow:'https://nida.nih.gov/sites/default/files/cows.pdf',mna:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6679209/',hunter:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6944154/',push:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5792240/',mess:'https://www.sciencedirect.com/science/article/abs/pii/S0736467908001716',ciwa:'https://www.ncbi.nlm.nih.gov/books/NBK482134/',cam:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3772682/',gds:'https://www.ncbi.nlm.nih.gov/books/NBK547205/',};
const spec=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note='No sustituye valoración clínica, no determina tratamiento.'):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const COW_ITEMS:[string,string,number[]][]=[
 ['pulse','Pulso en reposo (categoría puntuación)',[0,1,2,4]],
 ['sweat','Sudoración en los últimos 30 minutos',[0,1,2,3,4]],
 ['restless','Inquietud observada',[0,1,3,5]],
 ['pupils','Tamaño de pupila',[0,1,2,5]],
 ['aches','Dolor osteomuscular atribuible a abstinencia',[0,1,2,4]],
 ['runny','Rinorrea o lagrimeo',[0,1,2,4]],
 ['gi','Síntomas gastrointestinales',[0,1,2,3,5]],
 ['tremor','Temblor',[0,1,2,4]],
 ['yawn','Bostezos',[0,1,2,4]],
 ['anxiety','Ansiedad o irritabilidad',[0,1,2,4]],
 ['goose','Piloerección',[0,3,5]]
];
export const RECOVERED_V27_E:Record<string,ExpandedSpec>=Object.fromEntries([
 spec('score-imdc-heng-cancer-renal',[n('kps','Karnofsky','%',0,100),n('months','Meses entre diagnóstico y comienzo tratamiento sistémico','meses',0,1200),yes('hb','Hemoglobina bajo límite inferior de referencia'),yes('calcium','Calcio corregido mayor al límite superior'),yes('neut','Neutrófilos absolutos mayores al límite superior'),yes('platelets','Plaquetas mayores al límite superior')],'IMDC = 1 si KPS<80 + 1 si tratamiento <12 meses + 1 por Hb baja, calcio alto, neutrófilos y plaquetas altos','factores',src.imdc,'Pronóstico poblacional para carcinoma renal metastásico, no recomendación terapéutica.'),
 spec('score-motzer-mskcc-cancer-renal',[n('kps','Karnofsky','%',0,100),n('months','Meses desde diagnóstico a tratamiento','meses',0,1200),yes('hb','Hemoglobina baja respecto a referencia'),yes('ldh','LDH >1.5× límite superior normal'),yes('calcium','Calcio corregido >10 mg/dL')],'MSKCC (Motzer) = 1 por KPS<80, tratamiento<12 meses, Hb baja, LDH alta, calcio alto','factores',src.mskcc,'Modelo histórico en carcinoma renal metastásico; verificar población y tratamiento antes de interpretarlo.'),
 spec('escala-cows-abstinencia-opiaceos',COW_ITEMS.map(([key,label,values])=>opt(key,label,values.map(v=>[v,`Puntuación de categoría ${v}`]))),'COWS = suma de 11 puntuaciones con valores permitidos específicos por signo (0–48)','puntos',src.cow,'La puntuación requiere examen realizado por personal entrenado; no determina por sí sola inducción farmacológica.'),
 spec('escala-ciwa-ar-abstinencia-alcohol',[...['Náusea/vómito','Temblor','Sudor paroxístico','Ansiedad','Agitación','Alteraciones táctiles','Alteraciones auditivas','Alteraciones visuales','Cefalea/opresión craneal'].map((label,i)=>ranges('q'+(i+1),label+' (0–7)',0,7)),ranges('q10','Orientación y conciencia (0–4)',0,4)],'CIWA-Ar = 9 dominios 0–7 más orientación 0–4, total 0–67','puntos',src.ciwa,'Instrumento para pacientes evaluables con supervisión médica; no adecuado sin valorar delirium u otras causas.'),
 spec('mna-sf-cribado-nutricional',[opt('intake','Disminución ingesta últimos 3 meses',[[0,'Severa'],[1,'Moderada'],[2,'No']]),opt('weightloss','Pérdida peso 3 meses',[[0,'>3 kg'],[1,'Desconoce'],[2,'1–3 kg'],[3,'Sin pérdida']]),opt('mobility','Movilidad',[[0,'Cama/silla'],[1,'Se levanta sin salir'],[2,'Sale']]),opt('stress','Enfermedad aguda o estrés últimos 3 meses',[[0,'Sí'],[2,'No']]),opt('neuro','Problemas neuropsicológicos',[[0,'Demencia o depresión grave'],[1,'Demencia leve'],[2,'Ninguno']]),n('bmi','Índice de masa corporal','kg/m²',8,80)],'MNA-SF = ingesta(0–2)+peso(0–3)+movilidad(0–2)+estrés(0/2)+neuro(0–2)+IMC(0–3)','puntos',src.mna,'Se usa la variante IMC (no pantorrilla). 0–7 malnutrición; 8–11 riesgo; 12–14 normal.'),
 spec('criterios-hunter-sindrome-serotoninergico',[yes('exposure','Exposición a agente serotoninérgico'),yes('spontaneous','Clonus espontáneo'),yes('inducible','Clonus inducible'),yes('ocular','Clonus ocular'),yes('agitated','Agitación'),yes('sweat','Diaforesis'),yes('tremor','Temblor'),yes('hyperreflexia','Hiperreflexia'),yes('hypertonia','Hipertonía'),n('temp','Temperatura máxima','°C',30,45)],'Hunter: exposición + cualquiera de clonus espontáneo; inducible/ocular con agitación o diaforesis; temblor+hiperreflexia; hipertonía+T>38+clonus','criterio',src.hunter,'La intoxicación serotoninérgica es una urgencia clínica; diagnóstico diferencial y valoración inmediata.'),
 spec('score-push-cicatrizacion-ulceras',[n('area','Área de la úlcera (longitud×anchura)','cm²',0,10000),ranges('exudate','Cantidad de exudado: 0 ninguno – 3 abundante',0,3),ranges('tissue','Tejido 0 cerrada – 4 necrótico',0,4)],'PUSH = puntuación de área (0–10 por tabla) + exudado (0–3) + tejido (0–4)','puntos',src.push,'Mediciones comparables repetidas; herramienta de seguimiento, no diagnóstico de infección o isquemia.'),
 spec('mess-score-salvamento-extremidad',[ranges('energy','Energía lesión ósea/tejidos blandos (1–4)',1,4),ranges('ischemia','Isquemia (0–3)',0,3),yes('prolonged','Isquemia >6 horas'),ranges('shock','Choque (0–2)',0,2),n('age','Edad','años',0,120)],'MESS = energía + isquemia×(2 si >6h) + shock + puntos de edad (0 si <30; 1 si 30–50; 2 si >50)','puntos',src.mess,'NO usar umbrales de MESS aisladamente para decidir amputación/salvamento.'),
 spec('cam-icu-delirium-uci',[yes('rass','RASS ≥−3; paciente evaluable (seleccione Sí)'),yes('acute','Cambio agudo o fluctuación'),yes('inattention','Inatención en examen validado'),yes('altered','Nivel conciencia alterado'),yes('disorganized','Pensamiento desorganizado')],'CAM-ICU positivo si evaluable, cambio agudo + inatención + (conciencia alterada o pensamiento desorganizado)','criterio',src.cam,'Introducir valores derivados de RASS y procedimientos CAM-ICU oficiales, no de preguntas improvisadas.'),
 spec('escala-yesavage-depresion-geriatrica',[...Array.from({length:15},(_,i)=>yes('q'+(i+1),`GDS-15: ¿la respuesta al ítem ${i+1} coincide con la respuesta que puntúa 1 en formulario oficial?`))],'Yesavage GDS-15 = suma de 15 respuestas codificadas como 0/1','puntos',src.gds,'No se incluyen preguntas protegidas del instrumento; realizar GDS-15 en versión validada y codificar respuestas según clave.'),
].map(x=>[x.slug,x]));
export function calculateRecoveredV27E(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_E[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const field of cfg.inputs){const value=data[field.key];if(!Number.isFinite(value)||(field.min!==undefined&&value<field.min)||(field.max!==undefined&&value>field.max)||(field.options&&!field.options.some(x=>x.value===value)))throw new Error(`Dato inválido: ${field.label}`);}
 const d=(key:string)=>data[key],sum=(fields:string[])=>fields.reduce((acc,k)=>acc+d(k),0);
 let value:number,secondary:string|undefined;
 switch(slug){
 case 'score-imdc-heng-cancer-renal':value=(d('kps')<80?1:0)+(d('months')<12?1:0)+sum(['hb','calcium','neut','platelets']);secondary=value===0?'Grupo favorable':value<=2?'Grupo intermedio':'Grupo desfavorable';break;
 case 'score-motzer-mskcc-cancer-renal':value=(d('kps')<80?1:0)+(d('months')<12?1:0)+sum(['hb','ldh','calcium']);secondary=value===0?'Grupo favorable':value<=2?'Grupo intermedio':'Grupo desfavorable';break;
 case 'escala-cows-abstinencia-opiaceos':value=sum(COW_ITEMS.map(([key])=>key));break;
 case 'escala-ciwa-ar-abstinencia-alcohol':value=Array.from({length:10},(_,i)=>d('q'+(i+1))).reduce((a,b)=>a+b,0);break;
 case 'mna-sf-cribado-nutricional':{
 const bmi=d('bmi'),points=bmi<19?0:bmi<21?1:bmi<23?2:3;
 value=sum(['intake','weightloss','mobility','stress','neuro'])+points;
 secondary=value<=7?'Riesgo nutricional elevado según cribado':value<=11?'Riesgo de malnutrición':'Cribado nutricional normal';break;}
 case 'criterios-hunter-sindrome-serotoninergico':value=(d('exposure')&&(
 d('spontaneous')||((d('inducible')||d('ocular'))&&(d('agitated')||d('sweat')))||
 (d('tremor')&&d('hyperreflexia'))||
 (d('hypertonia')&&d('temp')>38&&(d('inducible')||d('ocular')))
 ))?1:0;secondary=value?'Cumple reglas Hunter para evaluación urgente':'No cumple las reglas Hunter con los datos introducidos; no excluye toxicidad';break;
 case 'score-push-cicatrizacion-ulceras': {
 const area=d('area');const thresholds=[0,0.3,0.7,1.1,2.1,3.1,4.1,8.1,12.1,24.1];
 // Standard published size categories are reported at 0.1 cm² resolution.
 let areaScore=area===0?0:area<0.3?1:area<0.7?2:area<1.1?3:area<=2?4:area<=3?5:area<=4?6:area<=8?7:area<=12?8:area<=24?9:10;
 value=areaScore+d('exudate')+d('tissue');break;}
 case 'mess-score-salvamento-extremidad':value=d('energy')+d('ischemia')*(d('prolonged')?2:1)+d('shock')+(d('age')<30?0:d('age')<=50?1:2);break;
 case 'cam-icu-delirium-uci':if(!d('rass'))throw new Error('Con RASS <−3 el paciente no es evaluable por CAM-ICU');value=d('acute')&&d('inattention')&&(d('altered')||d('disorganized'))?1:0;secondary=value?'Algoritmo CAM-ICU positivo':'Algoritmo CAM-ICU negativo según evaluación introducida';break;
 case 'escala-yesavage-depresion-geriatrica':value=Array.from({length:15},(_,i)=>d('q'+(i+1))).reduce((a,b)=>a+b,0);break;
 default:throw new Error('Falta lógica del cálculo');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');return {value,unit:cfg.unit,secondary,note:cfg.note};
}
