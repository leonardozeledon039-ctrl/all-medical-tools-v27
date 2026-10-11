import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** V27-W: explicit additive clinical scores and descriptive classifications.
 * These algorithms can be arithmetically tested but are NOT clinically approved.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opt=(key:string,label:string,options:{value:number,label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>opt(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const note='Requiere evaluación profesional; no excluye enfermedades ni autoriza decisiones terapéuticas mediante la puntuación aislada.';
const c=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,noteExtra=''):ExpandedSpec=>({slug,inputs,formula,unit,source,note:noteExtra+' '+note});
const uc=[n('stool','Frecuencia deposiciones (subscore Mayo)','0–3',0,3),n('blood','Sangrado rectal (subscore Mayo)','0–3',0,3),n('physician','Valoración global del clínico (subscore Mayo)','0–3',0,3)];
const ipi=[n('age','Edad','años',18,110),yn('ldh','LDH superior al límite normal'),yn('advanced','Estadio Ann Arbor III–IV'),yn('ecog','ECOG ≥2'),yn('extra','Más de un sitio extranodal')];
const aspRegions=[['caudate','Caudado'],['lentiform','Núcleo lenticular'],['insular','Ínsula'],['capsule','Cápsula interna'],['m1','M1 cortical'],['m2','M2 cortical'],['m3','M3 cortical'],['m4','M4 cortical'],['m5','M5 cortical'],['m6','M6 cortical']];
const bpp=[yn('breathing','Respiración fetal cumple criterio de BPP'),yn('movement','Movimientos fetales cumplen criterio de BPP'),yn('tone','Tono fetal cumple criterio de BPP'),yn('fluid','Líquido amniótico cumple criterio de BPP'),yn('nst','Prueba sin estrés (NST) reactiva según profesional')];
export const RECOVERED_V27_W:Record<string,ExpandedSpec>={
 'score-pas-apendicitis-pediatrica':c('score-pas-apendicitis-pediatrica',[
 yn('migration','Migración del dolor a cuadrante inferior derecho'),yn('anorexia','Anorexia'),yn('nv','Náusea/vómitos'),yn('fever','Fiebre >38°C'),yn('leuko','Leucocitosis según umbral PAS'),yn('neutro','Neutrofilia según umbral PAS'),yn('rlt','Dolor a palpación en fosa ilíaca derecha (2 puntos)'),yn('hopping','Dolor con tos, percusión o salto (2 puntos)')],
 'PAS = migración + anorexia + náuseas/vómitos + fiebre + leucocitosis + neutrofilia + 2×dolor FID + 2×dolor tos/percusión/salto.','puntos (0–10)','https://pubmed.ncbi.nlm.nih.gov/12037754/','Escala de pacientes pediátricos evaluados por sospecha de apendicitis. Un puntaje bajo no descarta patología quirúrgica.'),
 'criterios-centor-mcisaac':c('criterios-centor-mcisaac',[n('age','Edad','años',3,100),yn('fever','Temperatura >38 °C o historia de fiebre'),yn('absence','Ausencia de tos'),yn('node','Adenopatías cervicales anteriores dolorosas'),yn('tonsil','Exudado o tumefacción amigdalina')],
 'McIsaac = cuatro criterios de Centor +1 si 3–14 años, 0 si 15–44, −1 si ≥45 años.','puntos (−1 a 5)','https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/','No sustituye pruebas microbiológicas ni prescribe antibióticos.'),
 'feverpain-score-faringitis':c('feverpain-score-faringitis',[yn('fever','Fiebre últimas 24 h'),yn('purulent','Exudado purulento'),yn('rapid','Consulta ≤3 días desde comienzo'),yn('inflamed','Amígdalas muy inflamadas'),yn('nocough','Sin tos ni coriza')],
 'FeverPAIN = suma de 5 indicadores presentes.','puntos (0–5)','https://ctu1.phc.ox.ac.uk/feverpain/','No recomienda tratamiento automáticamente.'),
 'score-oesil-sincope':c('score-oesil-sincope',[n('age','Edad','años',18,120),yn('cvd','Antecedentes de enfermedad cardiovascular'),yn('noProdrome','Síncope sin pródromos'),yn('ecg','ECG anormal')],
 'OESIL = (edad >65) + enfermedad cardiovascular + ausencia de pródromos + ECG anormal.','puntos (0–4)','https://pubmed.ncbi.nlm.nih.gov/12727148/','Pronóstico histórico a 12 meses en cohorte de síncope; no decide alta ni derivación.'),
 'regla-san-francisco-sincope-sfsr':c('regla-san-francisco-sincope-sfsr',[yn('chf','Insuficiencia cardíaca congestiva previa'),yn('hct','Hematocrito <30%'),yn('ecg','ECG anormal'),yn('sob','Disnea'),yn('lowBP','Presión sistólica <90 mmHg')],
 'SFSR (CHESS) = 1 por cada criterio: CHF, Hct<30, ECG alterado, disnea, PAS<90.','criterios positivos (0–5)','https://pubmed.ncbi.nlm.nih.gov/15041097/','La validación externa es variable. La ausencia de criterios NO excluye una causa grave.'),
 'mayo-score-colitis-ulcerosa':c('mayo-score-colitis-ulcerosa',[...uc,n('endoscopy','Endoscopia (subscore Mayo)','0–3',0,3)],
 'Mayo total = frecuencia de deposiciones + sangrado + valoración médica + subscore endoscópico.','puntos (0–12)','https://pmc.ncbi.nlm.nih.gov/articles/PMC2597552/','Los cuatro subscores requieren definiciones clínicas estandarizadas; no inferir hallazgos.'),
 'mayo-parcial-no-invasivo':c('mayo-parcial-no-invasivo',uc,
 'Mayo parcial = deposiciones + sangrado rectal + valoración global del clínico (SIN subscore endoscópico).','puntos (0–9)','https://pmc.ncbi.nlm.nih.gov/articles/PMC2597552/','No equivalente al Mayo total endoscópico.'),
 'indice-harvey-bradshaw-hbi-crohn':c('indice-harvey-bradshaw-hbi-crohn',[n('wellbeing','Bienestar general (ayer)','0–4',0,4),n('pain','Dolor abdominal (ayer)','0–3',0,3),n('liquid','Deposiciones líquidas (ayer)','número',0,60),n('mass','Masa abdominal en evaluación profesional','0–3',0,3),n('comp','Complicaciones predefinidas presentes (de 8)','número',0,8)],
 'HBI = bienestar + dolor + número de deposiciones líquidas del día anterior + masa abdominal + número de complicaciones.','puntos','https://pmc.ncbi.nlm.nih.gov/articles/PMC6334085/','Las complicaciones se contabilizan según lista HBI; presencia de estoma/resección puede limitar aplicabilidad.'),
 'score-dipss-mielofibrosis':c('score-dipss-mielofibrosis',[n('age','Edad','años',18,115),n('hb','Hemoglobina','g/dL',1,22),n('wbc','Leucocitos','×10⁹/L',0,150),n('blasts','Blastos circulantes','%',0,100),yn('symptoms','Síntomas constitucionales según DIPSS')],
 'DIPSS = (edad>65) + 2×(Hb<10) + (leucocitos>25×10⁹/L) + (blastos≥1%) + síntomas constitucionales.','puntos (0–6)','https://ashpublications.org/blood/article/116/15/2857/27685/Dynamic-International-Prognostic-Scoring-System','Solo mielofibrosis primaria, no DIPSS-plus. Modelo pronóstico que requiere confirmación de diagnóstico y especialistas.'),
 'score-ips-hasenclever-hodgkin':c('score-ips-hasenclever-hodgkin',[n('age','Edad','años',1,115),opt('male','Sexo para coeficiente del IPS',[{value:0,label:'Femenino'},{value:1,label:'Masculino'}]),n('hb','Hemoglobina','g/dL',1,22),n('albumin','Albúmina','g/dL',0.5,7),n('wbc','Leucocitos','células/µL',1,250000),n('lymph','Linfocitos absolutos','células/µL',0,250000),yn('stage','Estadio IV Ann Arbor')],
 'IPS = 1 c/u por Alb<4, Hb<10.5, varón, edad≥45, estadio IV, leucocitos≥15000 y linfocitos<600 O <8% del total.','factores (0–7)','https://pubmed.ncbi.nlm.nih.gov/9819449/','IPS pronóstico histórico de Hodgkin avanzado; no determina respuesta individual a tratamientos actuales.'),
 'flipi-score-linfoma-folicular':c('flipi-score-linfoma-folicular',[n('age','Edad','años',18,115),yn('advanced','Ann Arbor III–IV'),n('hb','Hemoglobina','g/dL',1,22),n('nodes','Áreas ganglionares involucradas','recuento',0,30),yn('ldh','LDH sobre límite normal')],
 'FLIPI = 1 c/u por edad>60, estadio III/IV, Hb<12 g/dL, >4 áreas ganglionares y LDH elevada.','puntos (0–5)','https://pubmed.ncbi.nlm.nih.gov/15126323/','Versión FLIPI histórica: no confundir con FLIPI2.'),
 'ipi-score-linfoma-dlbcl':c('ipi-score-linfoma-dlbcl',ipi,
 'IPI = 1 c/u por edad>60, LDH alta, estadio III–IV, ECOG≥2 y >1 sitio extranodal.','puntos (0–5)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7727521/','IPI clásico; no determina por sí solo la elección de quimioterapia.'),
 'r-ipi-linfoma-difuso-rituximab':c('r-ipi-linfoma-difuso-rituximab',ipi,
 'R-IPI conserva 5 factores IPI; grupos: 0 muy bueno, 1–2 bueno, 3–5 desfavorable.','factores (0–5)','https://ashpublications.org/blood/article/109/5/1857/23212/The-revised-International-Prognostic-Index-R-IPI','Agrupación observacional para LDCBG tratado con R-CHOP; no representa probabilidad individual ni tratamiento recomendado.'),
 'score-aspects-tac-ictus':c('score-aspects-tac-ictus',aspRegions.map(([key,name])=>yn(key,'Cambios isquémicos tempranos interpretados en TC: '+name)),
 'ASPECTS = 10 − número de regiones del territorio ACM con cambios isquémicos tempranos, por lectura profesional de TC.','puntos (0–10)','https://pmc.ncbi.nlm.nih.gov/articles/PMC8366140/','Clasificación de imagen que necesita neurorradiólogo entrenado. ASPECTS normal no descarta ictus; no decide trombólisis o trombectomía.'),
 'escala-wfns-hemorragia-subaracnoidea':c('escala-wfns-hemorragia-subaracnoidea',[n('gcs','Glasgow Coma Scale','3–15',3,15),yn('motor','Déficit motor focal mayor en exploración neurológica')],
 'WFNS: GCS 15 sin déficit=I; 13–14 sin déficit=II; 13–14 con déficit=III; 7–12=IV; 3–6=V.','grado (I–V)','https://cde.nlm.nih.gov/deView?tinyId=1F_rkZ588GA','No aplicar con Glasgow 15 y déficit focal bajo esta codificación clásica sin reconsiderar clasificación y examen clínico.'),
 'perfil-biofisico-manning-bpp':c('perfil-biofisico-manning-bpp',bpp,
 'BPP = 2 puntos por cada dominio que cumple criterios evaluados: respiración, movimiento, tono, líquido amniótico y NST reactiva.','puntos (0–10)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7052779/','El profesional debe observar movimientos durante tiempo reglado y calificar cada dominio correctamente. No sustituye monitorización obstétrica.'),
 'perfil-biofisico-modificado':c('perfil-biofisico-modificado',[yn('nst','NST reactiva según profesional'),yn('fluid','Volumen de líquido amniótico suficiente con técnica válida')],
 'Perfil biofísico modificado descriptivo: dos condiciones evaluadas (NST y volumen de líquido amniótico), ambas requieren normalidad para resultado completo.','componentes normales (0–2)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7052779/','Esta cuenta de componentes NO equivale a la puntuación del BPP de 10 puntos. No decide vigilancia o parto.'),
 'criterios-iadpsg-diabetes-gestacional':c('criterios-iadpsg-diabetes-gestacional',[n('fast','Glucosa 0 h ayunas 75 g OGTT','mg/dL',10,600),n('one','Glucosa 1 h','mg/dL',10,600),n('two','Glucosa 2 h','mg/dL',10,600)],
 'IADPSG 75 g: contar valores ≥92 ayunas, ≥180 a 1 h, ≥153 a 2 h; 1 o más supera umbral.', 'umbrales alcanzados (0–3)','https://doi.org/10.2337/dc26-s002','Solo prueba estándar de tolerancia oral de 75 g en población gestante apropiada; no prueba casera ni clasificación de diabetes previa.'),
 'criterios-carpenter-coustan-diabetes':c('criterios-carpenter-coustan-diabetes',[n('fast','Glucosa ayunas 100 g OGTT','mg/dL',10,600),n('one','Glucosa 1 h','mg/dL',10,600),n('two','Glucosa 2 h','mg/dL',10,600),n('three','Glucosa 3 h','mg/dL',10,600)],
 'Carpenter–Coustan 100 g: ≥95 ayunas, ≥180 1 h, ≥155 2 h, ≥140 3 h; clasificación clásica requiere 2 o más.', 'umbrales alcanzados (0–4)','https://doi.org/10.2337/dc26-s002','Solo con OGTT venosa de 100 g y protocolo en dos pasos. Existen diferencias entre guías, incluida interpretación de un valor anormal.'),
};
const bool=(x:number)=>x===1;
export function calculateRecoveredV27W(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_W[slug];if(!cfg)throw new Error('Motor W desconocido');
 for(const f of cfg.inputs){const v=d[f.key];if(!Number.isFinite(v)||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.options&&!f.options.some(o=>o.value===v)))throw new Error('Entrada inválida: '+f.label);}
 const discrete=['0–3','0–4','recuento','número'];
 for(const f of cfg.inputs){if(f.unit&&discrete.includes(f.unit)&&!Number.isInteger(d[f.key]))throw new Error('Puntuación/recuento debe ser entero: '+f.label);}
 const sum=(...a:number[])=>a.reduce((x,y)=>x+y,0),ipiScore=()=>sum(Number(d.age>60),d.ldh,d.advanced,d.ecog,d.extra);
 let value:number,secondary:string|undefined;
 switch(slug){
 case 'score-pas-apendicitis-pediatrica':value=sum(d.migration,d.anorexia,d.nv,d.fever,d.leuko,d.neutro,2*d.rlt,2*d.hopping);break;
 case 'criterios-centor-mcisaac':value=sum(d.fever,d.absence,d.node,d.tonsil,d.age<=14?1:d.age>=45?-1:0);break;
 case 'feverpain-score-faringitis':value=sum(d.fever,d.purulent,d.rapid,d.inflamed,d.nocough);break;
 case 'score-oesil-sincope':value=sum(Number(d.age>65),d.cvd,d.noProdrome,d.ecg);break;
 case 'regla-san-francisco-sincope-sfsr':value=sum(d.chf,d.hct,d.ecg,d.sob,d.lowBP);break;
 case 'mayo-score-colitis-ulcerosa':value=sum(d.stool,d.blood,d.physician,d.endoscopy);break;
 case 'mayo-parcial-no-invasivo':value=sum(d.stool,d.blood,d.physician);break;
 case 'indice-harvey-bradshaw-hbi-crohn':value=sum(d.wellbeing,d.pain,d.liquid,d.mass,d.comp);break;
 case 'score-dipss-mielofibrosis':value=sum(Number(d.age>65),2*Number(d.hb<10),Number(d.wbc>25),Number(d.blasts>=1),d.symptoms);secondary=value===0?'Grupo DIPSS bajo':value<=2?'DIPSS intermedio-1':value<=4?'DIPSS intermedio-2':'DIPSS alto';break;
 case 'score-ips-hasenclever-hodgkin':if(d.lymph>d.wbc)throw new Error('Linfocitos no pueden superar leucocitos totales');value=sum(Number(d.albumin<4),Number(d.hb<10.5),d.male,Number(d.age>=45),d.stage,Number(d.wbc>=15000),Number(d.lymph<600||d.lymph/d.wbc<.08));break;
 case 'flipi-score-linfoma-folicular':if(!Number.isInteger(d.nodes))throw new Error('Las áreas ganglionares deben ser enteras');value=sum(Number(d.age>60),d.advanced,Number(d.hb<12),Number(d.nodes>4),d.ldh);secondary=value<=1?'FLIPI: grupo bajo histórico':value===2?'FLIPI: grupo intermedio histórico':'FLIPI: grupo alto histórico';break;
 case 'ipi-score-linfoma-dlbcl':value=ipiScore();break;
 case 'r-ipi-linfoma-difuso-rituximab':value=ipiScore();secondary=value===0?'R-IPI muy bueno':value<=2?'R-IPI bueno':'R-IPI desfavorable';break;
 case 'score-aspects-tac-ictus':value=10-sum(...aspRegions.map(([k])=>d[k]));break;
 case 'escala-wfns-hemorragia-subaracnoidea':if(!Number.isInteger(d.gcs))throw new Error('Glasgow debe ser entero');if(d.gcs===15){if(d.motor)throw new Error('GCS 15 con déficit motor requiere valoración del contexto; no es categoría WFNS estándar');value=1;}else if(d.gcs>=13)value=d.motor?3:2;else if(d.gcs>=7)value=4;else value=5;break;
 case 'perfil-biofisico-manning-bpp':value=2*sum(d.breathing,d.movement,d.tone,d.fluid,d.nst);break;
 case 'perfil-biofisico-modificado':value=sum(d.nst,d.fluid);secondary=value===2?'Ambos componentes marcados como normales':'Uno o ambos componentes no cumplen la evaluación profesional';break;
 case 'criterios-iadpsg-diabetes-gestacional':value=sum(Number(d.fast>=92),Number(d.one>=180),Number(d.two>=153));secondary=value>=1?'Al menos un umbral IADPSG alcanzado':'Ninguno de los tres umbrales IADPSG alcanzado';break;
 case 'criterios-carpenter-coustan-diabetes':value=sum(Number(d.fast>=95),Number(d.one>=180),Number(d.two>=155),Number(d.three>=140));secondary=value>=2?'Dos o más umbrales clásicos alcanzados':'Menos de dos umbrales clásicos alcanzados';break;
 default:throw new Error('Motor W no conectado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no calculable');
 return {value,unit:cfg.unit,secondary:secondary??'Puntuación computada, no decisión clínica.',note:cfg.note};
}
