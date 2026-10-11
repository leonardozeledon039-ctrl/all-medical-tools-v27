import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27 AY: calculations transcribed from explicitly named published editions.
 * These are research implementations, not independent clinical verification. */
const yn=(key:string,label:string):Entry=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const choice=(key:string,label:string,rows:[number,string][]):Entry=>({key,label,options:rows.map(([value,label])=>({value,label}))});
// Coeficientes históricos Gupta MICA (2011), redondeados a dos decimales.
const guptaProcedures:[number,string][]= [
  [0,'Reparación de hernia'],[-.16,'Anorrectal'],[1.60,'Aórtica'],[-.25,'Bariátrica'],
  [1.40,'Cerebro'],[-1.61,'Mama'],[1.01,'Cardíaca'],[.71,'Otorrinolaringología no tiroidea'],
  [1.39,'Tracto digestivo superior, hígado, páncreas o vía biliar'],[.59,'Vesícula, apéndice, suprarrenal, bazo'],
  [1.14,'Intestinal'],[.18,'Cuello (tiroides/paratiroides)'],[.76,'Obstetricia/ginecología'],
  [.80,'Ortopedia excluida columna'],[1.13,'Otra abdominal'],[.86,'Vascular periférica'],
  [.54,'Piel'],[.21,'Columna'],[.40,'Tórax no esofágica'],[-1.09,'Venas'],[-.26,'Urología no renal']
];
export const RECOVERED_V27_AY:Record<string,ExpandedSpec>={
  'rehidratacion-dengue-signos-alarma':{
    slug:'rehidratacion-dengue-signos-alarma',
    inputs:[
      yn('suspected','Caso con sospecha clínica o confirmación de dengue (valoración sanitaria)'),
      yn('abdominal','Dolor abdominal intenso o dolor a la palpación'),
      yn('vomiting','Vómitos persistentes (criterio vigente local/CDC)'),
      yn('fluids','Acumulación clínica de líquido (ascitis/derrame)'),
      yn('mucosal','Sangrado de mucosas'),
      yn('mental','Letargo o inquietud / alteración leve del estado mental'),
      yn('liver','Hepatomegalia >2 cm'),
      yn('hct','Hematocrito en aumento concurrente con descenso rápido de plaquetas'),
      yn('shock','Fuga plasmática grave con shock o dificultad respiratoria'),
      yn('bleeding','Hemorragia grave valorada por médico'),
      yn('organ','Afectación orgánica grave: AST/ALT ≥1000, alteración de conciencia o cardiaca')
    ],
    formula:'Clasificación de gravedad de dengue OMS 2009 / CDC: 2 = dengue grave si existe fuga plasmática grave, hemorragia grave o compromiso orgánico grave; 1 = dengue con al menos un signo de alarma; 0 = sin signos registrados (NO excluye dengue ni complicaciones). No se calcula pauta de rehidratación.',
    unit:'categoría de clasificación (0=sin signos registrados, 1=alarma, 2=grave)',
    source:'https://www.cdc.gov/dengue/hcp/clinical-signs/guidelines.html',
    note:'Esta herramienta NO es una prescripción de rehidratación ni evalúa perfusión, embarazo, comorbilidades o determinantes sociales. Dengue con signos de alarma o grave requiere atención hospitalaria. Incluso sin estos signos, se precisa revisión clínica, seguimiento y reevaluación: los signos pueden aparecer al bajar la fiebre. La numeración 0/1/2 es un código informático de las tres categorías, NO un score de riesgo. CDC atención clínica: https://www.cdc.gov/dengue/hcp/clinical-care/index.html'
  },
  'modelo-grobman-vbac-tolac':{
    slug:'modelo-grobman-vbac-tolac',
    inputs:[
      n('age','Edad al momento de la valoración','años',18,55),
      n('weight','Peso previo al embarazo','kg',30,250),
      n('height','Talla','cm',120,210),
      yn('arrest','Cesárea anterior indicada por detención de dilatación o descenso'),
      yn('before','Parto vaginal previo ÚNICAMENTE antes de la cesárea (sin PVDC)'),
      yn('vbac','Parto vaginal previo después de cesárea (PVDC)'),
      yn('hypertension','Hipertensión crónica tratada con medicación'),
      yn('single','Gestación única cefálica y ≥37 semanas al considerar TOLAC'),
      yn('scar','Una sola cesárea anterior documentada con incisión transversa baja'),
    ],
    formula:'Modelo anteparto sin variable de raza MFMU/Grobman 2021: w=−5.952−0.023×edad−0.024×peso[kg]+0.056×talla[cm]−0.597×detención+0.868×vaginal ANTES solamente+1.869×PVDC previa−0.966×HTA crónica tratada; P(PVDC|TOLAC)=100/(1+e^(−w)).',
    unit:'% estimado de PVDC condicionado a intentar TOLAC',
    source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8611105/',
    note:'Versión 2021 libre de variable racial; predice asociación poblacional, NO elegibilidad para TOLAC, probabilidad de rotura uterina ni resultado individual. Estudio: gestaciones a término, únicas, cefálicas, con un antecedente de cesárea transversa baja. La calibración fue peor para estimaciones inferiores a 40%; ACOG exige decisión compartida e información clínica individual. No usar como corte automático para ofrecer/negar TOLAC. https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2021/12/counseling-regarding-approach-to-delivery-after-cesarean-and-the-use-of-a-vaginal-birth-after-cesarean-calculator'
  },
  'score-gupta-mica-riesgo-cardiaco':{
    slug:'score-gupta-mica-riesgo-cardiaco',
    inputs:[
      n('age','Edad de paciente adulto antes de cirugía','años',18,100),
      choice('functional','Estado funcional preoperatorio',[[0,'Independiente'],[1,'Parcialmente dependiente'],[2,'Totalmente dependiente']]),
      choice('asa','Clase de estado físico ASA documentada',[[1,'ASA I'],[2,'ASA II'],[3,'ASA III'],[4,'ASA IV'],[5,'ASA V']]),
      choice('creatinine','Creatinina sérica PREoperatoria medida',[[0,'≤1,5 mg/dL'],[1,'>1,5 mg/dL']]),
      choice('procedure','Tipo de intervención (categoría Gupta 2011)',guptaProcedures.map(([,label],i)=>[i,label])),
      yn('confirmed','Profesional confirmó el procedimiento y las categorías clínicas')
    ],
    formula:'Gupta MICA (2011), coeficientes redondeados: logit=−5,25 + 0,02×edad + β(función) + β(ASA) + β(creatinina) + β(procedimiento); riesgo porcentual = 100/(1+exp(−logit)).',
    unit:'% riesgo MICA perioperatorio (Gupta 2011, estimación)',
    source:'https://pubmed.ncbi.nlm.nih.gov/21730309/',
    note:'Modelo histórico de infarto o paro cardiaco perioperatorio, no mortalidad global ni autorización de cirugía. Coeficientes publicados redondeados a centésimas, cotejados con reproducciones técnicas; posibles pequeñas diferencias de precisión con calculadora NSQIP. No establece umbral universal de cirugía segura ni integra todos los factores actuales. Uso en adultos y evaluación perioperatoria por profesionales. Ver reproducción tabular: https://magentlab.com/docs/gupta-mica.'
  },
  'score-snappe-ii-uci-neonatal':{
    slug:'score-snappe-ii-uci-neonatal',
    inputs:[
      yn('first12','Datos obtenidos en primeras 12 horas de admisión neonatal (sin imputar ausentes)'),
      choice('map','Presión arterial media mínima, mmHg',[[0,'≥30'],[9,'20 a <30'],[19,'<20']]),
      choice('temp','Temperatura mínima registrada, °F',[[0,'>96 °F'],[8,'95–96 °F'],[15,'<95 °F']]),
      choice('oxygen','PaO₂/FiO₂ expresado como mmHg / porcentaje de oxígeno',[[0,'≥2,5'],[5,'1,0 a <2,5'],[16,'0,3 a <1,0'],[28,'<0,3']]),
      choice('ph','pH arterial mínimo',[[0,'≥7,2'],[7,'7,1 a <7,2'],[16,'<7,1']]),
      choice('seizures','Crisis convulsivas múltiples',[[0,'No'],[19,'Sí']]),
      choice('urine','Diuresis mínima, mL/kg/h',[[0,'≥1'],[5,'0,1 a <1'],[18,'<0,1']]),
      choice('apgar','Apgar de 5 minutos',[[0,'≥7'],[18,'<7']]),
      choice('weight','Peso al nacer, gramos',[[0,'≥1000'],[10,'750–999'],[17,'<750']]),
      choice('sga','Tamaño para edad gestacional determinado con curva validada',[[0,'≥percentil 3'],[12,'<percentil 3']]),
    ],
    formula:'SNAPPE-II (Richardson y cols., 2001): suma de 9 contribuciones categóricas fisiológicas/perinatales. Categorías se introducen tras medir cada variable, sin calcular probabilidad de mortalidad.',
    unit:'puntos SNAPPE-II',
    source:'https://pubmed.ncbi.nlm.nih.gov/11148519/',
    note:'Escala pronóstica poblacional neonatal de admisión, no diagnóstico ni probabilidad individual de muerte. Categorías contrastadas con la tabla publicada en https://pmc.ncbi.nlm.nih.gov/articles/PMC4625304/. Los datos deben corresponder a la ventana de observación definida, y el percentil 3 debe provenir de curva validada. Algunas fuentes secundarias difieren en sus límites exactos (p. ej., 7,2/2,5/96°F). Para valores fronterizos o dudosos debe prevalecer el manual oficial y revisión neonatológica: no emitir decisión de cuidados críticos sólo con esta puntuación.'
  },
};
export function calculateRecoveredV27AY(slug:string,data:Record<string,number>):ExpandedAnswer {
  const cfg=RECOVERED_V27_AY[slug];if(!cfg)throw Error('Motor AY desconocido');
  for(const f of cfg.inputs){const val=data[f.key];if(!Number.isFinite(val)||(f.min!==undefined&&val<f.min)||(f.max!==undefined&&val>f.max)||(f.options&&!f.options.some(o=>o.value===val)))throw Error(`Entrada inválida: ${f.label}`);}
  const d=(key:string)=>data[key];let value:number;let secondary='';
  if(slug==='rehidratacion-dengue-signos-alarma'){
    if(!d('suspected'))throw Error('Solo usar ante sospecha o confirmación de dengue por personal sanitario');
    const severe=!!(d('shock')||d('bleeding')||d('organ'));
    const warning=!!(d('abdominal')||d('vomiting')||d('fluids')||d('mucosal')||d('mental')||d('liver')||d('hct'));
    value=severe?2:warning?1:0;
    secondary=severe?'Manifestación compatible con dengue grave: urgencia médica; clasificación documental, no plan de hidratación.':warning?'Dengue con signo(s) de alarma: necesita valoración hospitalaria; no genera volumen ni velocidad de infusión.':'No se marcaron signos de alarma en la evaluación aportada. Esto NO excluye evolución a dengue grave ni factores de hospitalización.';
  }else if(slug==='modelo-grobman-vbac-tolac'){
    if(!d('single')||!d('scar'))throw Error('Fuera de la población de derivación del modelo Grobman 2021');
    if(d('before')&&d('vbac'))throw Error('Las categorías de historial vaginal del modelo son excluyentes: «solo antes» y «PVDC previa»');
    const w=-5.952-.023*d('age')-.024*d('weight')+.056*d('height')-.597*d('arrest')+.868*d('before')+1.869*d('vbac')-.966*d('hypertension');
    value=100/(1+Math.exp(-w));
    secondary=`Predicción poblacional condicionada a TOLAC; predictor lineal w=${w.toFixed(3)}. No predice riesgo de rotura uterina ni determina elegibilidad para parto vaginal.`;
  }else if(slug==='score-gupta-mica-riesgo-cardiaco'){
    if(!d('confirmed'))throw Error('Falta valoración profesional de tipo de cirugía y variables clínicas');
    if(!Number.isInteger(d('procedure')))throw Error('Procedimiento incorrecto');
    const f=[0,.65,1.03][d('functional')],asa=[-5.17,-3.29,-1.92,-.95,0][d('asa')-1],cr=d('creatinine')*.61;
    const proc=guptaProcedures[d('procedure')][0];
    const x=-5.25+.02*d('age')+f+asa+cr+proc;
    value=100/(1+Math.exp(-x));
    secondary=`Coeficientes históricos 2011 con redondeo: logit ${x.toFixed(2)}. Riesgo estimado poblacional; no representa una autorización o contraindicación para cirugía.`;
  }else if(slug==='score-snappe-ii-uci-neonatal'){
    if(!d('first12'))throw Error('Requiere datos completos de la ventana de las primeras 12 horas; no imputar valores ausentes.');
    const items=['map','temp','oxygen','ph','seizures','urine','apgar','weight','sga'];
    value=items.reduce((sum,key)=>sum+d(key),0);
    secondary=`Suma de ${items.length} parámetros categóricos neonatales, sin extrapolar a un porcentaje de mortalidad. Interpretación por neonatología.`;
  }else throw Error('Motor AY no implementado');
  if(!Number.isFinite(value))throw Error('Resultado no finito');
  return {value,unit:cfg.unit,secondary,note:cfg.note};
}
