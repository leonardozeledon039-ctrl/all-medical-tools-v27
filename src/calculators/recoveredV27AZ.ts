import type { ExpandedSpec, ExpandedAnswer, Entry } from './expandedV27';
/** V27 AZ: pharmacology reference computations, from identified source versions.
 * CONNECTED != clinical approval. Inputs deliberately require context and restrict scope.
 * Never use these outputs as standalone prescriptions or emergency treatment orders.
 */
const n=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const opts=(key:string,label:string,choices:[number,string][]):Entry=>({key,label,options:choices.map(([value,label])=>({value,label}))});
const yes=(key:string,label:string):Entry=>opts(key,label,[[0,'No / no comprobado'],[1,'Sí, verificado por profesional']]);
const ref={
  dapt:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b1a8885-2198-4a0e-8105-0c76c1cba6c2',
  acy:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=babdbce2-5cbd-4943-bc38-9ebdd696a77a',
  diabetes:'https://professional.diabetes.org/sites/default/files/media/sat_130_and_330_issacs.pdf',
  carb:'https://www.sfh-tr.nhs.uk/media/rcclnwtt/karen-diabetic-workbook.pdf',
  correction:'https://www.worcsacute.nhs.uk/leaflets/carbohydrate-counting-and-insulin-dose-adjustment/',
  ada:'https://doi.org/10.2337/dc26-S016',
  folic:'https://www.cdc.gov/folic-acid/hcp/clinical-overview/index.html',
  fluid:'https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_fluids/',
  rbc:'https://www.rch.org.au/clinicalguide/guideline_index/Blood_product_prescription/',
  nal:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=724df050-5332-4d0a-9a5f-17bf08a547e1',
  cyan:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56fcc8d-bd64-46ab-b0c0-2124bd745a6b',
  prax:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34',
  fome:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=911312e2-3a7c-4c97-88a8-b8d92cd12923',
  lt4:'https://www.thyroid.org/hipotiroidismo-durante-el-embarazo/',
  nac:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c206c659-16ea-444a-8c60-8a3343400ada',
  kcentra:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42'
};
const spec=(slug:string,inputs:Entry[],formula:string,unit:string,source:string,note:string):ExpandedSpec=>({slug,inputs,formula,unit,source,note});
const rx='Esta ficha reproduce exclusivamente cálculos de referencia bajo las condiciones declaradas; no es una prescripción. Deben verificarse función renal, indicación, interacciones, preparación, alergias y normativa/local farmacéutica antes de cualquier decisión.';
const weight=n('weight','Peso verificado','kg',0.5,250);
const confirmed=yes('confirmed','Profesional confirmó indicación, parámetros y documentación');
const adult=yes('adult','Paciente adulto (≥18 años) confirmado');
export const RECOVERED_V27_AZ:Record<string,ExpandedSpec> = {
  'dosificacion-daptomicina-renal':spec('dosificacion-daptomicina-renal',[
    adult,confirmed,n('weight','Peso actual','kg',25,250),n('crcl','Aclaramiento de creatinina calculado (mL/min)','mL/min',1,200),
    opts('indication','Indicación de la ficha técnica',[[4,'Infección complicada de piel/tejidos blandos (cSSSI): 4 mg/kg'],[6,'Bacteriemia S. aureus: 6 mg/kg']]),
    yes('noDialysis','Sin hemodiálisis ni diálisis peritoneal (si hay diálisis, consultar protocolo específico)')
  ],'Referencia CUBICIN RF adultos: 4 o 6 mg/kg según indicación; intervalo 24 h si CLcr ≥30, 48 h si CLcr <30 sin diálisis. No es una sugerencia fuera de ficha técnica.','mg por dosis IV',ref.dapt,
  'NO utilizar para neumonía ni extrapolar a endocarditis de lado izquierdo, otras infecciones o esquemas 8–12 mg/kg; vigilar CPK y miopatía. Uso pediátrico y diálisis excluidos de este motor. '+rx),
  'aciclovir-dosificacion-encefalitis':spec('aciclovir-dosificacion-encefalitis',[
    adult,confirmed,n('weight','Peso aplicable según ficha','kg',25,200),
    n('crcl','CLcr normalizado para dosificación de la ficha','mL/min/1,73 m²',0,200),
    yes('nonObese','Sin obesidad que requiera uso de peso ideal'),
    yes('noDialysis','Sin diálisis ni terapia renal sustitutiva')
  ],'Aciclovir IV encefalitis HSV (adulto): 10 mg/kg por dosis; CLcr >50: c/8 h, >25–50: c/12 h, >10–25: c/24 h, ≤10: 50% de dosis c/24 h.','mg por dosis IV',ref.acy,
  'Tabla de ficha estadounidense; variaciones por producto, edad y región. Infusión al menos una hora, control renal/hidratación y monitorización de neurotoxicidad. No aplicar a neonatos, menores, obesidad, diálisis ni urgencias sin especialista. '+rx),
  'volumen-transfusion-hematies-pediatrico':spec('volumen-transfusion-hematies-pediatrico',[
    confirmed,n('weight','Peso de niño no neonato y sin sangrado activo','kg',3,19.9),
    n('hbCurrent','Hemoglobina actual','g/L',20,180), n('hbTarget','Objetivo de hemoglobina clínicamente documentado','g/L',20,180),
    yes('nonNeonate','No neonato; sin hemorragia activa ni hiperviscosidad')
  ],'RCH: mL = peso (kg) × 0,5 × aumento de hemoglobina objetivo en g/L. Solo niños <20 kg, sin sangrado activo y aumento ≤20 g/L.','mL de concentrado eritrocitario estimado',ref.rbc,
  'Fórmula RCH específica para niños <20 kg no sangrantes; por encima de 20 kg otra estrategia. No decide si transfundir, producto especial, velocidad ni tolerancia cardiopulmonar. '+rx),
  'dosis-total-diaria-insulina-basal-bolo':spec('dosis-total-diaria-insulina-basal-bolo',[
    confirmed,n('tdd','Dosis diaria total YA APROBADA','unidades/día',1,250),n('basalPct','Porcentaje basal YA INDICADO','%',1,99)
  ],'Parte basal (unidades/día) = TDD prescrita × porcentaje basal indicado / 100. La parte prandial restante es TDD − basal. No estima una nueva TDD a partir de peso.','unidades/día (basal)',ref.ada,
  'No determina elección ni duración de insulina, distribución de bolos por comidas, objetivos ni ajustes por enfermedad/ayuno. El porcentaje debe venir del prescriptor. '+rx),
  'ratio-insulina-carbohidratos-icr':spec('ratio-insulina-carbohidratos-icr',[
    confirmed,n('tdd','Insulina diaria TOTAL basal + bolos en régimen ESTABLE','U/día',5,250),
    yes('rapid','Se usa insulina de acción rápida y la regla 500 fue indicada para educación')
  ],'Regla de 500: gramos aproximados de hidratos cubiertos por 1 unidad de insulina rápida = 500 / TDD estable.','g de carbohidratos por unidad',ref.carb,
  'Regla de inicio, NO proporción individual validada. Puede variar por comida, edad, pubertad y sensibilidad; necesita ajuste por equipo de diabetes. No calcula ni indica un bolo. '+rx),
  'factor-sensibilidad-insulina-isf':spec('factor-sensibilidad-insulina-isf',[
    confirmed,n('tdd','Insulina total diaria basal + bolo ESTABLE','U/día',5,250),
    yes('rapid','Insulina rápida y regla de 1800 aprobadas en el plan educativo')
  ],'Regla de 1800: descenso de glucosa estimado por 1 unidad de insulina rápida (mg/dL por unidad) = 1800 / TDD estable.','mg/dL por unidad',ref.diabetes,
  'Estimación inicial, NO sensibilidad individual ni ajuste directo de dosis. Para mg/dL se usa 1800; NO combinar con regla 100 en mmol/L sin convertir correctamente. '+rx),
  'bolo-corrector-insulina':spec('bolo-corrector-insulina',[
    confirmed,n('current','Glucosa actual medida','mg/dL',70,450),
    n('target','Objetivo de glucosa PRESCRITO','mg/dL',70,250),
    n('isf','Factor sensibilidad PRESCRITO','mg/dL por unidad',5,150),
    yes('noActive','Sin insulina rápida activa según plan individual (verificado)')
  ],'Corrección teórica en unidades = máximo(0, [glucosa actual − objetivo prescrito] / factor de sensibilidad prescrito).','unidades teóricas de insulina rápida',ref.correction,
  'PELIGRO DE HIPOGLUCEMIA: cálculo didáctico sin insulina residual, tendencias CGM, actividad, cetosis o enfermedad. No ejecutar como orden terapéutica ni repetir correcciones sin el plan sanitario. '+rx),
  'acido-folico-preconcepcional-dosis':spec('acido-folico-preconcepcional-dosis',[
    confirmed,yes('lowRisk','Prevención poblacional sin indicación de suplemento de dosis alta'),
    opts('unit','Unidad a mostrar',[[0,'microgramos por día'],[1,'miligramos por día']])
  ],'Recomendación de salud pública CDC (2026): 400 microgramos de ácido fólico al día; conversión 0,4 mg = 400 µg.','µg/día o mg/día',ref.folic,
  'Prevención de defectos del tubo neural. Factores de alto riesgo pueden requerir otra pauta: esta calculadora no debe determinarla. No sustituye la valoración prenatal individual. '+rx),
  'bolo-liquidos-urgencias-pediatrico':spec('bolo-liquidos-urgencias-pediatrico',[
    confirmed,weight,n('ordered','Bolo mL/kg YA PRESCRITO por profesional','mL/kg',5,20),
    yes('assessed','Reanimación vigilada, sin contexto que exija otro protocolo (desnutrición grave, cardiopatía, etc.)')
  ],'Volumen (mL) = peso × bolo mL/kg ya PRESCRITO. La indicación de 10–20 mL/kg de cristaloide isotónico exige reevaluar al niño tras cada bolo.','mL de cristaloide (volumen matemático)',ref.fluid,
  'No prescribe bolos, tiempos de administración ni selección de líquidos. Reanimación pediátrica y dengue/desnutrición grave/cardiopatía precisan protocolos diferentes. '+rx),
  'naloxona-sobredosis-opiaceos':spec('naloxona-sobredosis-opiaceos',[
    yes('suspicion','Sospecha de intoxicación por opioide / depresión respiratoria'),
    yes('device','Dispositivo Narcan nasal monodosis 4 mg/0,1 mL confirmado'),
    yes('emergency','Se ha solicitado asistencia de emergencia'),
    opts('sprays','Número de dispositivos NUEVOS disponibles para verificar contenido total',[[1,'1'],[2,'2'],[3,'3']])
  ],'Contenido total disponible = 4 mg por dispositivo nasal monodosis × número de dispositivos. La etiqueta indica 1 dispositivo por administración y otro NUEVO cada 2–3 min si persiste o reaparece depresión respiratoria.','mg en dispositivos disponibles (NO dosis de administración)',ref.nal,
  'URGENCIA: solicitar ayuda médica, apoyar respiración/ventilación y vigilar recurrencia. El resultado NO indica cuántos dispositivos administrar; no reutilizarlos. La naloxona no reemplaza RCP ni atención médica. '+rx),
  'hidroxocobalamina-intoxicacion-cianuro':spec('hidroxocobalamina-intoxicacion-cianuro',[
    adult,confirmed,yes('kit','CYANOKIT 5 g y preparación profesional confirmados'),
    opts('vials','Número de viales documentados',[[1,'Un vial de 5 g'],[2,'Dos viales de 5 g']])
  ],'Contenido nominal = viales × 5 g; el etiquetado describe dosis inicial adulta de 5 g en infusión IV de 15 minutos y segunda solo según respuesta y criterio médico.','g de hidroxocobalamina disponibles',ref.cyan,
  'No sugiere repetir dosis: segunda infusión depende de gravedad/observación. La reconstitución 200 mL/vial y efectos analíticos interferentes exigen etiqueta completa. '+rx),
  'reversion-dabigatran-idarucizumab':spec('reversion-dabigatran-idarucizumab',[
    adult,confirmed,yes('dabigatran','Tratamiento con dabigatrán confirmado'),
    yes('urgency','Sangrado incontrolable o procedimiento urgente valorado por profesional'),
    opts('vials','Viales disponibles de 2,5 g/50 mL',[[1,'1 vial'],[2,'2 viales']])
  ],'Contenido = 2,5 g por vial; el etiquetado PRAXBIND exige 5 g (2 viales de 2,5 g) para la pauta aprobada.','g disponibles (NO pauta sugerida)',ref.prax,
  'Con un solo vial NO está completa la presentación aprobada. Uso intrahospitalario de urgencias; riesgo trombótico y necesidad de reanudar anticoagulación bajo valoración especializada. '+rx),

  'levotiroxina-embarazo-ajuste':spec('levotiroxina-embarazo-ajuste',[
    confirmed,yes('already','Hipotiroidismo previo con dosis diaria estable de LT4'),
    yes('pregnancy','Embarazo confirmado y seguimiento TSH/FT4 solicitado'),
    n('daily','Dosis diaria de LT4 previa al embarazo','µg/día',12.5,300),
    opts('increase','Estrategia de aumento discutida y aprobada',[[20,'20% más por día'],[25,'25% más por día'],[30,'30% más por día'],[29,'Dos comprimidos diarios adicionales por semana (9/7)']])
  ],'Dosis diaria equivalente = LT4 diaria estable × (1 + aumento/100), o ×9/7 si se eligen dos tomas habituales extra por semana.','µg/día equivalente (NO comprimidos)',ref.lt4,
  'Solo para mujeres con hipotiroidismo establecido que ya reciben LT4; no aplica a inicio de tratamiento ni hipertiroidismo/terapias T3. Una equivalencia no es receta de comprimidos disponibles. TSH y FT4 cada ~4 semanas iniciales, consultar endocrinología. '+rx),
  'dosis-n-acetilcisteina-paracetamol':spec('dosis-n-acetilcisteina-paracetamol',[
    adult,confirmed,n('weight','Peso adulto para esquema de tres bolsas','kg',41,200),
    yes('threeBag','Protocolo IV de 3 bolsas (21 h) elegido por toxicología'),
    opts('bag','Bolsa indicada del esquema de ficha',[[1,'Bolsa 1: 150 mg/kg (1 h)'],[2,'Bolsa 2: 50 mg/kg (4 h)'],[3,'Bolsa 3: 100 mg/kg (16 h)']])
  ],'N-acetilcisteína IV 3 bolsas, etiqueta estadounidense: 150 mg/kg en 1 h, 50 mg/kg en 4 h, 100 mg/kg en 16 h. Peso de referencia limitado a 100 kg según esta presentación.','mg de NAC para bolsa seleccionada',ref.nac,
  'No indica si dar NAC según hora de ingesta, paracetamol, función hepática o intoxicación prolongada. Los volúmenes de diluyente y manejo de reacciones requieren la etiqueta específica; NO confundir con pauta de 2 bolsas o SNAP. '+rx),
  'reversion-warfarina-4f-pcc':spec('reversion-warfarina-4f-pcc',[
    adult,confirmed,yes('vka','Paciente toma antagonista vitamina K (p. ej., warfarina)'),
    yes('emergency','Hemorragia mayor o cirugía urgente bajo criterio de especialista'),
    yes('vitk','Plan de vitamina K concomitante y control INR confirmado'),
    yes('noHit','Ausencia de HIT, CID y reacción grave a heparina/componentes'),
    yes('noRecentThrombosis','Ausencia de tromboembolia reciente (<3 meses), requiere revisión especializada'),
    n('weight','Peso corporal real','kg',25,200),n('inr','INR inmediatamente previo al tratamiento','',2,15)
  ],'KCENTRA (solo esta marca): INR 2 a <4: 25 UI/kg máx 2500; INR 4–6: 35 UI/kg máx 3500; INR >6: 50 UI/kg máx 5000; peso máximo usado 100 kg.','UI de factor IX (KCENTRA)',ref.kcentra,
  'La potencia real por vial varía y se debe calcular volumen por etiqueta del lote, no por este motor. Reversión con riesgo de eventos trombóticos, contraindicaciones HIT/CID/alergia y vitamina K concurrente. NO sirve para reversión de anticoagulantes DOAC. '+rx),
  'fomepizol-intoxicacion-alcoholes':spec('fomepizol-intoxicacion-alcoholes',[
    adult,confirmed,n('weight','Peso','kg',25,250),yes('noDialysis','Sin hemodiálisis concurrente'),
    opts('phase','Fase del esquema cuya indicación está CONFIRMADA',[[0,'Dosis de carga 15 mg/kg'],[1,'Mantenimiento inicial 10 mg/kg'],[2,'Mantenimiento posterior 15 mg/kg']])
  ],'Fomepizol IV (ficha): carga 15 mg/kg; cuatro dosis siguientes 10 mg/kg cada 12 h; después 15 mg/kg cada 12 h (sin diálisis). Calcula únicamente mg de la fase elegida.','mg por dosis etiquetada',ref.fome,
  'No decide necesidad de fomepizol, inicio/suspensión, criterio de diálisis ni diagnóstico de metanol/etilenglicol. En diálisis hay ajustes COMPLEJOS que quedan fuera y se bloquean. '+rx),
};
export function calculateRecoveredV27AZ(slug:string,data:Record<string,number>):ExpandedAnswer{
  const cfg=RECOVERED_V27_AZ[slug]; if(!cfg) throw Error('Motor AZ desconocido');
  for(const f of cfg.inputs){const x=data[f.key]; if(!Number.isFinite(x)||(f.options?!f.options.some(o=>o.value===x):(x<(f.min??-Infinity)||x>(f.max??Infinity))))throw Error('Valor o contexto no válido: '+f.label);}
  const d=(key:string)=>data[key];
  if('confirmed' in data && d('confirmed')!==1)throw Error('Requiere comprobación por profesional antes de efectuar el cálculo');
  const requireYes=(...keys:string[])=>{for(const k of keys)if(d(k)!==1)throw Error('Condición de seguridad no verificada: '+k)};
  let value:number, secondary:string|undefined;
  switch(slug){
    case 'dosificacion-daptomicina-renal':requireYes('adult','noDialysis');value=d('weight')*d('indication');secondary=`Referencia de ficha: cada ${d('crcl')<30?48:24} horas. Solo indicación etiquetada seleccionada.`;break;
    case 'aciclovir-dosificacion-encefalitis':{requireYes('adult','nonObese','noDialysis'); const c=d('crcl');const factor=c<=10?0.5:1;value=10*d('weight')*factor;secondary=`Referencia de ficha: ${factor*100}% de dosis, cada ${c>50?8:c>25?12:24} horas; infusión IV ≥1 hora.`;break;}
    case 'volumen-transfusion-hematies-pediatrico':{requireYes('nonNeonate');const delta=d('hbTarget')-d('hbCurrent');if(delta<=0||delta>20)throw Error('Incremento Hb debe ser >0 y ≤20 g/L');value=d('weight')*0.5*delta;secondary='Estimación RCH en niño no sangrante <20 kg. Confirmar con banco de sangre.';break;}
    case 'dosis-total-diaria-insulina-basal-bolo':value=d('tdd')*d('basalPct')/100;secondary=`Parte prandial total preasignada: ${(d('tdd')-value).toFixed(2)} U/día (distribución por comidas no calculada).`;break;
    case 'ratio-insulina-carbohidratos-icr':requireYes('rapid');value=500/d('tdd');secondary='Razón ORIENTATIVA; requiere calibración individual.';break;
    case 'factor-sensibilidad-insulina-isf':requireYes('rapid');value=1800/d('tdd');secondary='Descenso ORIENTATIVO por unidad rápida, no demostrado individualmente.';break;
    case 'bolo-corrector-insulina':{requireYes('noActive');value=Math.max(0,(d('current')-d('target'))/d('isf'));secondary='Número teórico educativo, NO indicación de inyectar. Valorar glucosa, tendencia y plan sanitario.';break;}
    case 'acido-folico-preconcepcional-dosis':requireYes('lowRisk');value=d('unit')===1?0.4:400;secondary='Prevención poblacional; casos de alto riesgo deben consultar su pauta profesional.';break;
    case 'bolo-liquidos-urgencias-pediatrico':requireYes('assessed');value=d('weight')*d('ordered');secondary='Volumen aritmético de bolo previamente prescrito, reevaluar tras cada administración.';break;
    case 'naloxona-sobredosis-opiaceos':requireYes('suspicion','device','emergency');value=4*d('sprays');secondary=`${d('sprays')} dispositivo(s) de 4 mg. Solo UN dispositivo por administración; asistir ventilación y pedir ayuda.`;break;
    case 'hidroxocobalamina-intoxicacion-cianuro':requireYes('adult','kit');value=5*d('vials');secondary=`Inventario: ${d('vials')} vial(es) de 5 g. Segunda dosis requiere indicación médica individual.`;break;
    case 'reversion-dabigatran-idarucizumab':requireYes('adult','dabigatran','urgency');value=2.5*d('vials');secondary=d('vials')===2?'Dos viales constituyen la presentación de 5 g de ficha técnica.':'INCOMPLETO: un vial no constituye la presentación etiquetada de 5 g.';break;
    case 'levotiroxina-embarazo-ajuste':{requireYes('already','pregnancy');value=d('daily')*(d('increase')===29?9/7:1+d('increase')/100);secondary='Equivalencia promedio diaria; no especifica comprimidos ni calendario individual.';break;}
    case 'dosis-n-acetilcisteina-paracetamol':{requireYes('adult','threeBag');const kg=Math.min(d('weight'),100);const factor=d('bag')===1?150:d('bag')===2?50:100;value=kg*factor;secondary=`Bolsa ${d('bag')} del esquema 3 bolsas: ${d('bag')===1?1:d('bag')===2?4:16} h. Ver dilución de etiqueta por categoría de peso.`;break;}
    case 'reversion-warfarina-4f-pcc':{requireYes('adult','vka','emergency','vitk','noHit','noRecentThrombosis');const inr=d('inr');const factor=inr<4?25:inr<=6?35:50;const max=factor*100;value=Math.min(max,Math.min(d('weight'),100)*factor);secondary=`Tabla KCENTRA, INR ${inr}: ${factor} UI/kg, máximo ${max} UI; ajustar a potencia lote real.`;break;}
    case 'fomepizol-intoxicacion-alcoholes':requireYes('adult','noDialysis');value=d('weight')*(d('phase')===1?10:15);secondary='Fase seleccionada y documentada; intervalo y suspensión según toxicología y ficha técnica.';break;
    default:throw Error('Motor no implementado');
  }
  if(!Number.isFinite(value))throw Error('Resultado no finito');
  return {value,unit:slug==='acido-folico-preconcepcional-dosis'?(d('unit')===1?'mg/día':'µg/día'):cfg.unit,secondary,note:cfg.note};
}
