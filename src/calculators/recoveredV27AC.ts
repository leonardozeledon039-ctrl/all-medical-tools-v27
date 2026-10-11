import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27-AC: transparent scoring methods; each source/threshold is documented. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const pick=(key:string,label:string,options:{value:number;label:string}[]):Entry=>({key,label,options});
const yn=(key:string,label:string)=>pick(key,label,[{value:0,label:'No'},{value:1,label:'Sí'}]);
const points=(key:string,label:string,choices:[number,string][])=>pick(key,label,choices.map(([value,txt])=>({value,label:`${value} puntos: ${txt}`})));
const disclaimer='Herramienta descriptiva para profesionales: no confirma diagnóstico ni determina tratamiento. Población de aplicación y exactitud requieren revisión clínica independiente.';
const mk=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note=disclaimer):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const barthel:[string,string,number[],string[]][]=[
 ['feeding','Alimentación',[0,5,10],['Dependiente','Necesita ayuda para cortar/preparar','Independiente']],
 ['bathing','Baño',[0,5],['Dependiente','Independiente']],
 ['groom','Aseo personal',[0,5],['Dependiente','Independiente']],
 ['dressing','Vestirse',[0,5,10],['Dependiente','Ayuda parcial','Independiente']],
 ['bowels','Control intestinal',[0,5,10],['Incontinente','Accidentes ocasionales','Continente']],
 ['bladder','Control vesical',[0,5,10],['Incontinente o no maneja sonda','Accidentes ocasionales','Continente']],
 ['toilet','Uso del retrete',[0,5,10],['Dependiente','Ayuda parcial','Independiente']],
 ['transfer','Transferencia cama-silla',[0,5,10,15],['Sin equilibrio sentado','Ayuda importante','Ayuda mínima','Independiente']],
 ['mobility','Movilidad',[0,5,10,15],['Inmóvil','Silla de ruedas independiente','Camina con ayuda','Camina independiente']],
 ['stairs','Escaleras',[0,5,10],['Incapaz','Necesita ayuda','Independiente']]
];
export const RECOVERED_V27_AC:Record<string,ExpandedSpec>=Object.fromEntries([
 mk('indice-barthel-actividades-vida-diaria',barthel.map(([key,label,values,labels])=>pick(key,label,values.map((v,i)=>({value:v,label:`${v}: ${labels[i]}`})))),
  'Índice de Barthel 0–100 = suma ponderada de 10 actividades de vida diaria: alimentación, baño, aseo, vestido, esfínteres, WC, transferencia, movilidad y escaleras','puntos (0–100)',
  'https://www.sralab.org/rehabilitation-measures/barthel-index',disclaimer+' Puntuar funcionamiento habitual real, no capacidad teórica. Diferenciar versión original 0–100 de versión 0–20 o Shah modificada.'),
 mk('air-score-apendicitis-aguda',[
  yn('vomiting','Vómitos'),yn('pain','Dolor localizado fosa ilíaca derecha'),
  pick('rebound','Rebote/defensa muscular',[{value:0,label:'No'},{value:1,label:'Leve'},{value:2,label:'Moderada'},{value:3,label:'Intensa'}]),
  num('temp','Temperatura corporal','°C',30,45),num('wbc','Leucocitos totales','×10^9/L',0,100),num('neut','Neutrófilos','%',0,100),num('crp','PCR','mg/L',0,500)],
  'AIR: vómitos 1; FID 1; defensa 0–3; fiebre T≥38.5 °C 1; leucocitos 10–14.9=1/≥15=2; neutrófilos 70–84%=1/≥85=2; PCR 10–49=1/≥50=2','puntos (0–12)',
  'https://academic.oup.com/bjsopen/article/9/2/zrae165/8109438',disclaimer+' No descarta apendicitis ni decide cirugía o imagen por sí solo.'),
 mk('score-rockall-completo-hda',[
  num('age','Edad','años',0,120),num('sbp','Presión arterial sistólica','mmHg',35,300),num('hr','Frecuencia cardíaca','lpm',25,250),
  pick('co','Comorbilidad más importante',[{value:0,label:'No significativa'},{value:2,label:'Cardiopatía isquémica, fallo cardíaco u otra mayor'},{value:3,label:'Insuficiencia renal/hepática o neoplasia diseminada'}]),
  pick('diag','Diagnóstico endoscópico',[{value:0,label:'Mallory-Weiss o sin lesión'},{value:1,label:'Otros hallazgos benignos'},{value:2,label:'Neoplasia de tracto digestivo alto'}]),
  pick('stigma','Estigmas de sangrado reciente en endoscopia',[{value:0,label:'Sin estigmas o mancha plana oscura'},{value:2,label:'Sangre, coágulo adherido, vaso visible o sangrado activo'}])],
  'Rockall completo = edad (0–2) + choque/FC/PAS (0–2) + comorbilidad (0–3) + endoscopia diagnóstico (0–2) + estigmas (0–2)','puntos (0–11)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC2660506/',disclaimer+' Requiere endoscopia realizada; no usar para negar cuidados ni calcular probabilidad individual.'),
 mk('isth-score-cid-sobreaguda',[
  yn('compatible','Hay una enfermedad subyacente asociada con coagulación intravascular diseminada'),
  num('platelets','Plaquetas','×10^9/L',0,2000),
  pick('fibrin','Marcador fibrínico elevado según rango LOCAL',[{value:0,label:'Sin elevación'},{value:2,label:'Elevación moderada documentada'},{value:3,label:'Elevación intensa documentada'}]),
  num('pt','Prolongación del TP frente a control local','segundos',-20,100),num('fg','Fibrinógeno','g/L',0,20)],
  'CID manifiesta ISTH: plaquetas (<100=1,<50=2), marcador fibrina (0/2/3), prolongación TP (≥3=1,≥6=2), fibrinógeno (<1=1); umbral ≥5 solo con trastorno predisponente','puntos (0–8)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8719959/',disclaimer+' Versión ISTH histórica con aumentos de dímero-D cualitativos locales; hay criterios ISTH revisados en 2025. Un resultado no sustituye diagnóstico clínico ni seriación.'),
 mk('regla-3-3-2-via-aerea',[
  num('inter','Apertura interincisiva medida en anchos de dedo','dedos',0,8),
  num('mental','Distancia mentón-hioides medida en anchos de dedo','dedos',0,8),
  num('thyroid','Distancia hioides-cartílago tiroides en anchos de dedo','dedos',0,8)],
  'Regla 3-3-2: contar cuántos parámetros no alcanzan su umbral anatómico (interincisiva<3, mentón-hioides<3, hioides-tiroides<2)','hallazgos de alarma (0–3)',
  'https://www.ncbi.nlm.nih.gov/books/NBK493235/',disclaimer+' Conteo DESCRIPTIVO sin sensibilidad/predicción propia. Una exploración favorable no descarta vía aérea difícil; requiere planificación experta.'),
 mk('criterios-lemon-via-aerea-dificil',[
  yn('look','L: hallazgo externo sugestivo de vía aérea difícil'),
  yn('geometry','E: cualquier distancia 3-3-2 menor al umbral'),
  yn('mallampati','M: Mallampati III o IV evaluable'),
  yn('obstruction','O: obstrucción potencial de vía aérea'),
  yn('neck','N: movilidad cervical limitada')],
  'LEMON: listado de cinco grupos de hallazgos exploratorios (Look, Evaluate 3-3-2, Mallampati, Obstruction, Neck). Se muestra el conteo, NO un score clínico validado.','grupos positivos (0–5)',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC3848683/',disclaimer+' No interpretar como riesgo porcentual ni emplear para decidir una intubación de urgencia.')
].map(x=>[x.slug,x]));
export function calculateRecoveredV27AC(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AC[slug];if(!cfg)throw new Error('Motor AC desconocido');
 for(const f of cfg.inputs){const y=data[f.key];if(!Number.isFinite(y)||(f.min!==undefined&&y<f.min)||(f.max!==undefined&&y>f.max)||(f.options&&!f.options.some(o=>o.value===y)))throw new Error('Dato no válido: '+f.label);}
 const x=(k:string)=>data[k]; let value:number,secondary:string|undefined;
 switch(slug){
  case 'indice-barthel-actividades-vida-diaria':{
   value=barthel.reduce((sum,[k])=>sum+x(k),0);
   secondary=value===100?'Independiente para las 10 actividades valoradas':`Puntuación de independencia funcional ${value}/100`;break;
  }
  case 'air-score-apendicitis-aguda':{
   value=x('vomiting')+x('pain')+x('rebound')+(x('temp')>=38.5?1:0)+
    (x('wbc')>=15?2:x('wbc')>=10?1:0)+(x('neut')>=85?2:x('neut')>=70?1:0)+
    (x('crp')>=50?2:x('crp')>=10?1:0);
   secondary=value<=4?'Zona AIR 0–4':value<=8?'Zona AIR 5–8':'Zona AIR 9–12';break;
  }
  case 'score-rockall-completo-hda':{
   const age=x('age')>=80?2:x('age')>=60?1:0;
   const shock=x('sbp')<100?2:x('hr')>=100?1:0;
   value=age+shock+x('co')+x('diag')+x('stigma');secondary=`Edad ${age}; choque ${shock}; comorbilidad ${x('co')}; endoscopia ${x('diag')}; estigmas ${x('stigma')}`;break;
  }
  case 'isth-score-cid-sobreaguda':{
   if(!x('compatible'))throw new Error('El puntaje ISTH solo corresponde a enfermedad predisponente documentada');
   value=(x('platelets')<50?2:x('platelets')<100?1:0)+x('fibrin')+(x('pt')>=6?2:x('pt')>=3?1:0)+(x('fg')<1?1:0);
   secondary=value>=5?'≥5: compatible con CID manifiesta si se confirma clínicamente':'<5: no alcanza corte del sistema, considerar evolución y repetición';break;
  }
  case 'regla-3-3-2-via-aerea':{
   value=Number(x('inter')<3)+Number(x('mental')<3)+Number(x('thyroid')<2);
   secondary=`${value} de 3 medidas por debajo del umbral exploratorio`;break;
  }
  case 'criterios-lemon-via-aerea-dificil':{
   value=['look','geometry','mallampati','obstruction','neck'].reduce((sum,k)=>sum+x(k),0);
   secondary=`${value} de 5 grupos de hallazgos; no es probabilidad ni score validado`;break;
  }
  default:throw new Error('Motor AC no implementado');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
