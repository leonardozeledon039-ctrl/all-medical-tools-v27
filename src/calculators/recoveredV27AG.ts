import type {ExpandedSpec,ExpandedAnswer,Entry} from './expandedV27';
/** Classic SOFA-1 organ scores. Does NOT implement the separate 2025 SOFA-2 system. */
const num=(key:string,label:string,unit:string,min:number,max:number):Entry=>({key,label,unit,min,max});
const choice=(key:string,label:string)=>({key,label,options:[{value:0,label:'No'},{value:1,label:'Sí'}]});
export const RECOVERED_V27_AG:Record<string,ExpandedSpec>={
 'sofa-componentes-individuales':{
  slug:'sofa-componentes-individuales',
  inputs:[
   num('pafi','Cociente PaO₂/FiO₂ documentado (NO SpO₂/FiO₂)','mmHg',10,700),choice('support','Soporte respiratorio cualificado por SOFA clásico'),
   num('platelets','Plaquetas','×10⁹/L',0,1500),num('bilirubin','Bilirrubina total','mg/dL',0,50),
   num('map','Presión arterial media (PAM)','mmHg',0,180),
   num('dopamine','Dopamina administrada ≥1 hora','µg/kg/min',0,100),choice('dobutamine','Dobutamina administrada ≥1 hora, cualquier dosis'),
   num('norepinephrine','Noradrenalina administrada ≥1 hora','µg/kg/min',0,10),num('epinephrine','Adrenalina administrada ≥1 hora','µg/kg/min',0,10),
   num('gcs','Glasgow sin puntuación atribuida a sedación','puntos',3,15),
   num('creatinine','Creatinina sérica','mg/dL',0,25),num('urine','Diuresis total registrada en 24 horas','mL/día',0,12000)
  ],
  formula:'SOFA clásico: suma de 6 subscores (respiratorio, plaquetas, bilirrubina, cardiovascular, Glasgow, renal), cada uno 0–4. PaO₂/FiO₂ <200 y <100 requiere soporte respiratorio para asignar 3/4. Catecolaminas ≥1 h.',
  unit:'puntos (0–24)',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6429642/',
  note:'Es el SOFA CLÁSICO de 1996, NO SOFA-2. Requiere las mediciones del MISMO período clínico, detalles verificables de soporte y fármacos, y criterio para GCS en sedación. No predice una probabilidad fija de muerte ni determina tratamientos. No validado clínicamente de forma independiente.'
 }
};
export function calculateRecoveredV27AG(slug:string,data:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_AG[slug];if(!cfg)throw new Error('Motor AG desconocido');
 for(const f of cfg.inputs){const x=data[f.key];if(!Number.isFinite(x)||(f.min!==undefined&&x<f.min)||(f.max!==undefined&&x>f.max)||(f.options&&!f.options.some(o=>o.value===x)))throw new Error('Dato no válido: '+f.label);}
 const x=(k:string)=>data[k];
 const pf=x('pafi'),resp=x('support')===1?(pf<100?4:pf<200?3:pf<300?2:pf<400?1:0):(pf<300?2:pf<400?1:0);
 const p=x('platelets'),coag=p<20?4:p<50?3:p<100?2:p<150?1:0;
 const b=x('bilirubin'),liver=b>=12?4:b>=6?3:b>=2?2:b>=1.2?1:0;
 const cv=x('dopamine')>15||x('norepinephrine')>0.1||x('epinephrine')>0.1?4:
  x('dopamine')>5||x('norepinephrine')>0||x('epinephrine')>0?3:
  x('dopamine')>0||x('dobutamine')===1?2:x('map')<70?1:0;
 const g=x('gcs'),cns=g<6?4:g<10?3:g<13?2:g<15?1:0;
 const c=x('creatinine'),ur=x('urine'),renal=Math.max(c>=5?4:c>=3.5?3:c>=2?2:c>=1.2?1:0,ur<200?4:ur<500?3:0);
 const value=resp+coag+liver+cv+cns+renal;
 return {value,unit:cfg.unit,secondary:`Desglose clásico: respiratorio ${resp}/4; coagulación ${coag}/4; hígado ${liver}/4; cardiovascular ${cv}/4; neurológico ${cns}/4; renal ${renal}/4.`,note:cfg.note};
}
