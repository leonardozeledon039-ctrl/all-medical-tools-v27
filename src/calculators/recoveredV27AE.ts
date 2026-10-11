import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AE: independently sourced arithmetic/score encodings; NOT independent clinical validation. */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opts=(key:string,label:string,choices:{value:number,label:string}[]):Entry=>({key,label,options:choices});
const yes=(key:string,label:string)=>opts(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const caution='Herramienta de apoyo educativo; sin validación clínica independiente. No permite prescribir ni sustituye valoración profesional.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note:caution+' '+note});
const binary=(keys:[string,string][])=>keys.map(([key,label])=>yes(key,label));
export const RECOVERED_V27_AE:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('edad-gestacional-crl-ecografia',[
  n('crl','Longitud cráneo-rabadilla medida','mm',2,84)],
  'Edad gestacional (días) = 8.052 × √(CRL mm) + 23.73','días',
  'https://loinc.org/11914-9',
  'Robinson-Fleming: ecuación de datación aproximada de primer trimestre, no extrapolar fuera del rango indicado; confirmar con protocolo ecográfico.'),
 mk('gasto-energetico-schofield-pediatrico',[
  n('age','Edad','años',3,18),n('kg','Peso','kg',5,180),opts('sex','Sexo definido por el estudio',[{value:1,label:'Masculino'},{value:0,label:'Femenino'}])],
  'Schofield 1985: varones 3–<10 años 22.706×kg+504.3; 10–18 años 17.686×kg+658.2; mujeres 3–<10 años 20.315×kg+485.9; 10–18 años 13.384×kg+692.6','kcal/día',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8685418/',
  'Estima gasto basal, NO necesidades totales, alimentación o nutrición parenteral. Población pediátrica: ecuaciones poblacionales con error de estimación.'),
 mk('ganancia-peso-gestacional-iom',[
  n('bmi','IMC previo al embarazo','kg/m²',12,65)],
  'Rango total IOM/NRC 2009 para gestación ÚNICA: IMC <18.5: 12.5–18 kg; 18.5–<25: 11.5–16; 25–<30: 7–11.5; ≥30: 5–9','kg (mínimo orientativo)',
  'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2013/01/weight-gain-during-pregnancy',
  'SOLO embarazo único. Muestra límite inferior y superior en el resultado secundario; no establece recomendación individual ni se aplica a gestaciones múltiples.'),
 mk('score-pitt-bacteriemia',[
  n('temp','Temperatura extrema del intervalo estudiado','°C',30,43),yes('hypotension','Hipotensión definida clínicamente o vasopresores'),yes('ventilation','Ventilación mecánica'),yes('arrest','Paro cardíaco'),
  opts('mental','Estado mental más alterado',[{value:0,label:'Alerta'},{value:1,label:'Desorientado'},{value:2,label:'Estupor'},{value:4,label:'Coma'}])],
  'Pitt = temperatura (0–2) + hipotensión×2 + ventilación×2 + paro×4 + estado mental (0/1/2/4)','puntos',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7156778/',
  'Usar alteraciones en el período definido por el estudio alrededor del hemocultivo; distintas versiones históricas del score tienen reglas de fiebre diferentes.'),
 mk('score-improve-vte-riesgo',[
  n('age','Edad','años',18,120),...binary([
   ['prev','Tromboembolismo venoso previo'],['thromb','Trombofilia conocida'],['paralysis','Parálisis actual de miembro inferior'],['cancer','Neoplasia activa'],['immobile','Inmovilización completa ≥7 días'],['icu','Ingreso en UCI/unidad coronaria']])],
  'IMPROVE-VTE = TEV previa×3 + trombofilia×2 + parálisis×2 + cáncer×2 + inmovilización×1 + UCI×1 + edad>60×1','puntos',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC4338701/',
  'Escala para pacientes médicos hospitalizados; 0–1 bajo, 2–3 intermedio, ≥4 alto según modelo. NO prescribe ni decide profilaxis por sí sola.'),
 mk('score-improve-sangrado-medico',[
  n('age','Edad','años',18,120),opts('male','Sexo del modelo',[{value:0,label:'Femenino'},{value:1,label:'Masculino'}]),
  n('gfr','Filtrado glomerular estimado','mL/min',0,200),
  yes('hepatic','Insuficiencia hepática con INR >1.5'),n('platelets','Plaquetas','10⁹/L',0,2000),
  ...binary([['ulcer','Úlcera gastroduodenal activa'],['bleeding','Hemorragia en los 3 meses previos'],['icu','UCI/unidad coronaria'],['central','Catéter venoso central'],['rheum','Enfermedad reumática'],['cancer','Neoplasia activa']])],
  'IMPROVE sangrado = edad (0/1.5/3.5), sexo (0/1), TFG (0/1/2.5), hepática (2.5), plaquetas<50 (4), úlcera (4.5), sangrado reciente (4), UCI (2.5), catéter (2), reumática (2), cáncer (2)','puntos',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8147884/',
  'Solo pacientes médicos hospitalizados, con factores evaluados correctamente; ≥7 se ha usado para riesgo alto. No decide profilaxis ni tratamiento.'),
 mk('reglas-iota-tumores-ovaricos',[
  ...binary([
   ['b1','B1: quiste unilocular'],['b2','B2: componente sólido máximo <7 mm'],['b3','B3: sombras acústicas'],['b4','B4: multilocular liso <100 mm'],['b5','B5: ausencia de flujo Doppler'],
   ['m1','M1: tumor sólido irregular'],['m2','M2: ascitis'],['m3','M3: ≥4 proyecciones papilares'],['m4','M4: multilocular-sólido irregular ≥100 mm'],['m5','M5: flujo Doppler muy intenso']])],
  'Reglas simples IOTA: ≥1 B y ninguna M → B; ≥1 M y ninguna B → M; ambos grupos o ninguno → indeterminado','categoría (0=indeterminada, 1=B, 2=M)',
  'https://www.bmj.com/content/341/bmj.c6839',
  'Clasificación ecográfica de hallazgos por un profesional capacitado, NO diagnóstico histológico ni probabilidad porcentual. Si es indeterminada requiere evaluación experta.'),
 mk('timed-barium-esophagogram-acalasia',[
  n('h1','Altura de columna de bario a 1 minuto','cm',0,30),n('h5','Altura de columna de bario a 5 minutos','cm',0,30)],
  'Columna de bario residual a 5 minutos; descenso absoluto = altura a 1 minuto − altura a 5 minutos','cm',
  'https://gi.org/guideline/diagnosis-and-management-of-achalasia/',
  'Describe mediciones de un esofagograma cronometrado. No aplica cortes diagnósticos universales ni determina éxito/fracaso del tratamiento por sí solo.'),
 mk('peso-fetal-estimado-shepherd',[
  n('bpd','Diámetro biparietal medido','cm',2,12),n('ac','Circunferencia abdominal fetal medida','cm',8,45)],
  'Shepard: log10(peso kg)=−1.7492+0.166×BPD+0.046×AC−0.002546×AC×BPD','g',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9020636/',
  'BPD y AC se expresan en cm, no en mm. Estimación ecográfica con error poblacional; no es peso fetal observado ni criterio único de intervención.')
].map(cfg=>[cfg.slug,cfg]));

export function calculateRecoveredV27AE(slug:string, data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AE[slug];if(!cfg)throw new Error('Motor AE desconocido');
 for(const field of cfg.inputs){const val=data[field.key];if(!Number.isFinite(val)||(field.min!==undefined&&val<field.min)||(field.max!==undefined&&val>field.max)||(field.options&&!field.options.some(o=>o.value===val)))throw new Error('Entrada inválida: '+field.label);}
 const x=(key:string)=>data[key];let value:number,secondary:string|undefined;
 switch(slug){
 case 'edad-gestacional-crl-ecografia':value=8.052*Math.sqrt(x('crl'))+23.73;secondary=`≈ ${Math.floor(Math.round(value)/7)} semanas y ${Math.round(value)%7} días, redondeo orientativo`;break;
 case 'gasto-energetico-schofield-pediatrico':{
  const w=x('kg'),boy=x('sex')===1,young=x('age')<10;
  value=boy?(young?22.706*w+504.3:17.686*w+658.2):(young?20.315*w+485.9:13.384*w+692.6);break;
 }
 case 'ganancia-peso-gestacional-iom':{
  const bmi=x('bmi');const lo=bmi<18.5?12.5:bmi<25?11.5:bmi<30?7:5;
  const hi=bmi<18.5?18:bmi<25?16:bmi<30?11.5:9;
  const rates=bmi<18.5?'0.44–0.58':bmi<25?'0.35–0.50':bmi<30?'0.23–0.33':'0.17–0.27';
  value=lo;secondary=`Rango total orientativo: ${lo}–${hi} kg. Semanas 2.º/3.º trimestre: ${rates} kg/semana`;break;
 }
 case 'score-pitt-bacteriemia':{
  const t=x('temp');const tp=t<=35||t>=40?2:t<36.1||t>=39?1:0;
  value=tp+2*x('hypotension')+2*x('ventilation')+4*x('arrest')+x('mental');secondary=`Temperatura: ${tp} puntos; no es porcentaje de mortalidad`;break;
 }
 case 'score-improve-vte-riesgo':{
  value=3*x('prev')+2*(x('thromb')+x('paralysis')+x('cancer'))+x('immobile')+x('icu')+Number(x('age')>60);
  secondary=value<=1?'Categoría del score: baja (0–1)':value<=3?'Categoría del score: moderada (2–3)':'Categoría del score: alta (≥4)';break;
 }
 case 'score-improve-sangrado-medico':{
  const age=x('age')>=85?3.5:x('age')>=40?1.5:0;
  const renal=x('gfr')<30?2.5:x('gfr')<60?1:0;
  value=age+x('male')+renal+2.5*x('hepatic')+4*Number(x('platelets')<50)+4.5*x('ulcer')+4*x('bleeding')+2.5*x('icu')+2*(x('central')+x('rheum')+x('cancer'));
  secondary=value>=7?'≥7 puntos, categoría elevada del modelo':'<7 puntos, por debajo del umbral elevado del modelo';break;
 }
 case 'reglas-iota-tumores-ovaricos':{
  const b=[1,2,3,4,5].filter(i=>x('b'+i)===1).length;const m=[1,2,3,4,5].filter(i=>x('m'+i)===1).length;
  value=b&&!m?1:m&&!b?2:0;
  secondary=value===1?`Solo reglas benignas (${b} B), sin rasgos M`:value===2?`Solo reglas malignas (${m} M), sin rasgos B`:`Indeterminada: ${b} reglas B y ${m} reglas M`;break;
 }
 case 'timed-barium-esophagogram-acalasia':{
  value=x('h5');const diff=x('h1')-x('h5');secondary=`Cambio de altura entre minutos 1 y 5: ${diff.toFixed(2)} cm${x('h1')>0?`; descenso relativo ${(100*diff/x('h1')).toFixed(1)} %`:''}`;break;
 }
 case 'peso-fetal-estimado-shepherd':{
  const bpd=x('bpd'),ac=x('ac');value=1000*Math.pow(10,-1.7492+0.166*bpd+0.046*ac-0.002546*bpd*ac);break;
 }
 default:throw new Error('Motor AE no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
