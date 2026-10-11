/** Additional published arithmetic; NOT independent validation or a clinical decision system.
 * All clinical observations are entered by the examining professional.
 */
import type { Entry, ExpandedSpec, ExpandedAnswer } from './expandedV27';
const yesNo = (key:string,label:string):Entry => ({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const pick = (key:string,label:string,pairs:[number,string][]):Entry => ({key,label,options:pairs.map(([value,label])=>({value,label}))});
const num = (key:string,label:string,min:number,max:number,unit='',step='any'):Entry => ({key,label,min,max,unit,step});
const detskyInputs:Entry[]=[
 yesNo('older','Edad mayor de 70 años'),
 pick('mi','Infarto de miocardio',[[0,'Sin infarto previo'],[1,'Hace más de 6 meses'],[2,'En los 6 meses anteriores']]),
 pick('angina','Angina: clase CCS actual',[[0,'Sin angina CCS III o IV'],[3,'Clase III'],[4,'Clase IV']]),
 yesNo('unstable','Angina inestable en los últimos 6 meses'),
 pick('edema','Edema alveolar pulmonar',[[0,'Nunca'],[1,'Anterior, no en última semana'],[2,'En la última semana']]),
 yesNo('stenosis','Sospecha de estenosis aórtica crítica'),
 yesNo('nonsinus','Ritmo distinto de sinusal/sinusal con extrasístoles auriculares'),
 yesNo('pvc','Más de 5 extrasístoles ventriculares por minuto'),
 yesNo('emergency','Intervención de urgencia'),
 yesNo('poor','Mal estado médico general según definición del índice Goldman')
];
const sledaiItems:[string,string,number][]=[
 ['seizure','Convulsión atribuible a lupus',8],['psychosis','Psicosis atribuible a lupus',8],
 ['organic','Síndrome cerebral orgánico',8],['visual','Trastorno visual por lupus',8],
 ['cranial','Alteración de nervio craneal',8],['headache','Cefalea lúpica definida en el instrumento',8],
 ['stroke','Accidente cerebrovascular atribuible a lupus',8],['vasculitis','Vasculitis',8],
 ['arthritis','Artritis inflamatoria (>2 articulaciones)',4],['myositis','Miositis',4],
 ['casts','Cilindros urinarios',4],['hematuria','Hematuria según definición (>5 eritrocitos/campo)',4],
 ['proteinuria','Proteinuria activa (>0.5 g/24 h)',4],['pyuria','Piuria (>5 leucocitos/campo sin infección)',4],
 ['rash','Erupción inflamatoria activa (también persistente)',2],['alopecia','Alopecia activa (también persistente)',2],
 ['ulcers','Úlceras mucosas activas (también persistentes)',2],['pleurisy','Pleuritis',2],
 ['pericarditis','Pericarditis',2],['complement','Complemento disminuido',2],
 ['dna','Actividad anti-ADN bicatenario elevada',2],['fever','Fiebre >38.5 °C atribuible a lupus',1],
 ['platelets','Plaquetas <100 000/µL atribuible a lupus',1],['leukocytes','Leucocitos <3 000/µL atribuible a lupus',1]
];
const regions=['Axila derecha','Axila izquierda','Ingle derecha','Ingle izquierda','Región glútea derecha','Región glútea izquierda','Inframamaria/otra derecha','Inframamaria/otra izquierda'];
const dist:[number,string][]=[[0,'Sin lesiones en esta región'],[2,'<5 cm (o tamaño de única lesión)'],[4,'5–10 cm'],[8,'>10 cm']];
const sartoriusInputs:Entry[]=[
 num('nodules','Total nódulos en TODAS las regiones',0,1000,'','1'),
 num('fistulas','Total fístulas/túneles en TODAS las regiones',0,1000,'','1'),
 num('scars','Total cicatrices en TODAS las regiones',0,1000,'','1'),
 num('other','Total otras lesiones clasificadas en la versión original',0,1000,'','1'),
 ...regions.flatMap((region,i):Entry[]=>[
  pick('distance'+i,`${region}: máxima distancia entre lesiones`,dist),
  yesNo('unseparated'+i,`${region}: ¿hay lesiones NO separadas por piel sana?`)
 ])
];
const frag='https://pmc.ncbi.nlm.nih.gov/articles/PMC5997116/';
export const RECOVERED_V27_O:Record<string,ExpandedSpec>={
 'score-detsky-riesgo-cardiaco':{
  slug:'score-detsky-riesgo-cardiaco',inputs:detskyInputs,
  formula:'Detsky modificado: edad >70=5; IM antiguo/reciente=5/10; angina CCS III/IV=10/20; angina inestable=10; edema pulmonar previo/reciente=5/10; estenosis crítica=20; arritmias=5 por criterio; urgencia=10; mal estado médico=5.',
  unit:'puntos',source:'https://www.aafp.org/pubs/afp/issues/2002/1115/p1889.html',
  note:'Índice histórico de 1986, no la recomendación perioperatoria contemporánea. No convertir automáticamente a probabilidades, ni indicar/cancelar cirugías según la suma. La definición de mal estado general requiere revisión clínica.'
 },
 'sledai-2k-actividad-lupus':{
  slug:'sledai-2k-actividad-lupus',inputs:sledaiItems.map(([key,label])=>yesNo(key,label)),
  formula:'SLEDAI-2K: 24 descriptores en la ventana de los últimos 10 días; 8×8 puntos + 6×4 + 7×2 + 3×1; máximo 105. Se contabiliza cada descriptor una vez.',
  unit:'puntos / 105',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11267658/',
  note:'Registrar exclusivamente actividad atribuible a LES según definiciones originales y excluir otras etiologías (infección, fármacos, etc.). Requiere exploración y pruebas realizadas por profesional; no sustituye valoración reumatológica.'
 },
 'score-sartorius-hidradenitis-supurativa':{
  slug:'score-sartorius-hidradenitis-supurativa',inputs:sartoriusInputs,
  formula:'Sartorius ORIGINAL (2003): 3×regiones afectadas + 2×nódulos + 4×fístulas + cicatrices + otras + suma de distancias por región (2/4/8) + 6×regiones sin separación por piel sana.',
  unit:'puntos',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10149852/',
  note:'Se implementa explícitamente Sartorius ORIGINAL, no Sartorius 2009 modificado. Registrar los recuentos totales y la distancia por cada una de las ocho regiones presentadas; otras localizaciones requieren un registro adicional y no pueden incluirse sin sesgar el resultado.'
 },
 'riesgo-fractura-corticoides-giop':{
  slug:'riesgo-fractura-corticoides-giop',inputs:[
   num('age','Edad',40,120,'años','1'),
   num('major','FRAX a 10 años: fractura osteoporótica mayor (YA calculado con glucocorticoides marcados)',0,100,'%'),
   num('hip','FRAX a 10 años: fractura de cadera (YA calculado con glucocorticoides marcados)',0,100,'%'),
   num('dose','Prednisona/prednisolona o equivalente, dosis diaria',0,100,'mg/día')],
  formula:'Ajuste publicado para FRAX con exposición a glucocorticoides ya incluida: <2.5 mg/día ×0.80 (mayor), ×0.65 (cadera); 2.5–<7.5 ×1; ≥7.5 ×1.15 (mayor), ×1.20 (cadera).',
  unit:'% a 10 años (fractura mayor)',source:frag,
  note:'NO calcula FRAX desde cero. Solo ajusta probabilidades preexistentes. No aplica automáticamente en menores de 40 años, ni calibra dosis muy altas, exposición acumulada, caídas ni fracturas vertebrales; no recomienda medicación.'
 },
 'calculo-potencia-estadistica-post-hoc':{
  slug:'calculo-potencia-estadistica-post-hoc',inputs:[
   num('n','Número de participantes por grupo (dos grupos iguales)',2,1000000,'','1'),
   num('delta','Tamaño del efecto estandarizado SUPUESTO ANTES del cálculo (d de Cohen)',0,5,''),
   pick('alpha','Nivel de significación bilateral',[[0.01,'α=0.01'],[0.05,'α=0.05'],[0.1,'α=0.10']])],
  formula:'Potencia bajo un efecto hipotético: Φ[d√(n/2)−z(1−α/2)] + Φ[−d√(n/2)−z(1−α/2)]; aproximación Z para dos grupos independientes.',
  unit:'% (potencia prospectiva aproximada)',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11193916/',
  note:'Este módulo NO realiza potencia observada/post-hoc calculada a partir del efecto de la muestra, procedimiento estadísticamente desaconsejado. SOLO análisis de sensibilidad con un efecto hipotético externo; para muestras pequeñas corresponde una distribución t no central, no esta aproximación normal.'
 }
};
const gaussianCDF=(x:number):number=>{
  // Approximation of the standard-normal CDF: Abramowitz-Stegun 7.1.26.
  const t=1/(1+0.3275911*Math.abs(x)/Math.SQRT2);
  const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x/2);
  return x>=0?(1+erf)/2:(1-erf)/2;
};
export function calculateRecoveredV27O(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_O[slug];if(!cfg)throw new Error('Motor no implementado');
 for(const input of cfg.inputs){const val=d[input.key];if(!Number.isFinite(val)||
  (input.min!==undefined && val<input.min)||(input.max!==undefined && val>input.max)||
  (input.options&&!input.options.some(o=>o.value===val))||
  (input.step==='1' && !Number.isInteger(val)))throw new Error('Entrada fuera de rango: '+input.label);}
 let value:number,secondary='';
 switch(slug){
  case 'score-detsky-riesgo-cardiaco':
   value=5*d.older+[0,5,10][d.mi]+({0:0,3:10,4:20} as Record<number,number>)[d.angina]+10*d.unstable+
       [0,5,10][d.edema]+20*d.stenosis+5*d.nonsinus+5*d.pvc+10*d.emergency+5*d.poor;
   secondary='Índice histórico: puntaje de factores de riesgo, NO probabilidad calibrada individual.';break;
  case 'sledai-2k-actividad-lupus':
   value=sledaiItems.reduce((sum,[key,,weight])=>sum+weight*d[key],0);
   secondary=`${sledaiItems.reduce((n,[key])=>n+d[key],0)} de 24 descriptores positivos en los últimos 10 días.`;break;
  case 'score-sartorius-hidradenitis-supurativa':{
   let regionsAffected=0,distPts=0,skinPts=0;
   for(let i=0;i<regions.length;i++){
    const distance=d['distance'+i],uns=d['unseparated'+i];
    if(distance===0 && uns===1)throw new Error('Sin lesiones declaradas en '+regions[i]+' no puede seleccionarse ausencia de piel sana.');
    if(distance>0){regionsAffected++;distPts+=distance;skinPts+=uns*6;}
   }
   const lesions=d.nodules+d.fistulas+d.scars+d.other;
   if(regionsAffected===0 && lesions>0)throw new Error('Indique al menos una región afectada si registra lesiones.');
   if(regionsAffected>0 && lesions<regionsAffected)throw new Error('Cada región afectada requiere al menos una lesión registrada.');
   value=3*regionsAffected+2*d.nodules+4*d.fistulas+d.scars+d.other+distPts+skinPts;
   secondary=`${regionsAffected} regiones afectadas; distancia ${distPts} puntos; separación cutánea ${skinPts} puntos.`;break;
  }
  case 'riesgo-fractura-corticoides-giop':{
   const low=d.dose<2.5,high=d.dose>=7.5;
   const factorMajor=low?.8:high?1.15:1, factorHip=low?.65:high?1.2:1;
   value=Math.min(100,d.major*factorMajor);
   const hip=Math.min(100,d.hip*factorHip);
   secondary=`Fractura de cadera: ${hip.toFixed(2)} % a 10 años (multiplicadores ${factorMajor}/${factorHip}).`;
   break;
  }
  case 'calculo-potencia-estadistica-post-hoc':{
   const zCrit=({0.01:2.5758293035489,0.05:1.95996398454005,0.1:1.64485362695147} as Record<number,number>)[d.alpha];
   const nonCentral=d.delta*Math.sqrt(d.n/2);
   value=100*(gaussianCDF(nonCentral-zCrit)+gaussianCDF(-nonCentral-zCrit));
   secondary='Potencia bajo una diferencia poblacional HIPOTÉTICA, no potencia observada; normal asintótica.';
   break;
  }
  default:throw new Error('No disponible');
 }
 if(!Number.isFinite(value))throw new Error('Resultado no finito');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
