/** APACHE II 1985 ICU descriptive score. Original values are the worst in first 24 hours.
 * Not an emergency department triage score; NO patient-specific mortality percentage.
 */
import type { Entry, ExpandedSpec, ExpandedAnswer } from './expandedV27';
const n=(key:string,label:string,min:number,max:number,unit='',step='any'):Entry=>({key,label,min,max,unit,step});
const opts=(key:string,label:string,a:[number,string][]):Entry=>({key,label,options:a.map(([value,label])=>({value,label}))});
export const RECOVERED_V27_Q:Record<string,ExpandedSpec>={
 'apache-ii-emergencia-quirurgica':{
  slug:'apache-ii-emergencia-quirurgica',inputs:[
   n('temp','Temperatura central más alterada de primeras 24 h',25,43,'°C'),
   n('map','Presión arterial media más alterada de primeras 24 h',0,300,'mmHg'),
   n('hr','Frecuencia cardíaca más alterada de primeras 24 h',0,250,'/min'),
   n('rr','Frecuencia respiratoria más alterada de primeras 24 h',0,100,'/min'),
   n('fio2','Fracción inspirada de oxígeno (0.21–1)',.21,1,''),
   n('oxygen','PaO₂ si FIO₂ <0.5; GRADIENTE A−a si FIO₂ ≥0.5',0,1000,'mmHg'),
   n('ph','pH arterial',6.5,8,''),
   n('sodium','Sodio sérico',80,220,'mmol/L'),
   n('potassium','Potasio sérico',1,10,'mmol/L'),
   n('creatinine','Creatinina sérica',.01,30,'mg/dL'),
   opts('arf','¿Insuficiencia renal AGUDA según la versión original?',[[0,'No'],[1,'Sí (duplicar puntuación de creatinina)']]),
   n('hct','Hematocrito',0,85,'%'),
   n('wbc','Leucocitos',.01,150,'×10³/µL'),
   n('gcs','Escala de Glasgow (puntuación observada)',3,15,'','1'),
   n('age','Edad',16,120,'años','1'),
   opts('chronic','Estado previo de insuficiencia orgánica grave o inmunodepresión',[
    [0,'No cumple criterios crónicos (0)'],
    [2,'Sí, después de cirugía ELECTIVA (+2)'],
    [5,'Sí, no quirúrgico o poscirugía de URGENCIA (+5)']])
  ],
  formula:'APACHE II (Knaus 1985) = suma de 12 puntuaciones fisiológicas extremas (GCS=15−Glasgow) + edad (0/2/3/5/6) + estado crónico (0/2/5). Oxigenación usa PaO₂ cuando FIO₂ <0.5 o gradiente A−a cuando ≥0.5. Duplicar puntos de creatinina si fracaso renal agudo.',
  unit:'puntos / 71',source:'https://www.msdmanuals.com/professional/multimedia/table/acute-physiologic-assessment-and-chronic-health-evaluation-apache-ii-scoring-system',
  note:'Se aplica a pacientes ADULTOS de UCI, utilizando el peor valor de las primeras 24 horas de UCI; NO es escala de triaje de urgencias ni validación de riesgo específica de cirugía. Requiere revisión del historial e interpretación experta. La mortalidad no se puede inferir del total sin diagnóstico y calibración de cohorte.'
 }
};
const point=(value:number,rules:[number,number][],above:number)=>{
 for(const [upper,score] of rules)if(value<upper)return score;
 return above;
};
export function calculateRecoveredV27Q(slug:string,d:Record<string,number>):ExpandedAnswer{
 const cfg=RECOVERED_V27_Q[slug];if(!cfg)throw new Error('Motor inexistente');
 for(const field of cfg.inputs){const x=d[field.key];if(!Number.isFinite(x)||
  (field.min!==undefined&&x<field.min)||(field.max!==undefined&&x>field.max)||
  (field.step==='1'&&!Number.isInteger(x))||
  (field.options&&!field.options.some(opt=>opt.value===x))) throw new Error('Valor no válido: '+field.label);}
 const x=d;
 const temperature=point(x.temp,[[30,4],[32,3],[34,2],[36,1],[38.5,0],[39,1],[41,3]],4);
 const map=point(x.map,[[50,4],[70,2],[110,0],[130,2],[160,3]],4);
 const heart=point(x.hr,[[40,4],[55,3],[70,2],[110,0],[140,2],[180,3]],4);
 const resp=point(x.rr,[[6,4],[10,2],[12,1],[25,0],[35,1],[50,3]],4);
 const oxygen=x.fio2<.5
  ?point(x.oxygen,[[55,4],[61,3],[71,1]],0)
  :point(x.oxygen,[[200,0],[350,2],[500,3]],4);
 const ph=point(x.ph,[[7.15,4],[7.25,3],[7.33,2],[7.5,0],[7.6,1],[7.7,3]],4);
 const sodium=point(x.sodium,[[111,4],[120,3],[130,2],[150,0],[155,1],[160,2],[180,3]],4);
 const potassium=point(x.potassium,[[2.5,4],[3,2],[3.5,1],[5.5,0],[6,1],[7,3]],4);
 const creat=point(x.creatinine,[[.6,2],[1.5,0],[2,2],[3.5,3]],4)*(x.arf?2:1);
 const hct=point(x.hct,[[20,4],[30,2],[46,0],[50,1],[60,2]],4);
 const white=point(x.wbc,[[1,4],[3,2],[15,0],[20,1],[40,2]],4);
 const gcs=15-x.gcs;
 const phys=temperature+map+heart+resp+oxygen+ph+sodium+potassium+creat+hct+white+gcs;
 const age=point(x.age,[[45,0],[55,2],[65,3],[75,5]],6);
 const value=phys+age+x.chronic;
 const secondary=`Puntuación fisiológica: ${phys}; edad: ${age}; estado crónico: ${x.chronic}. No es mortalidad individual ni pauta de tratamiento.`;
 if(value>71)throw new Error('Puntuación APACHE II fuera del máximo publicado; revise los datos.');
 return {value,unit:cfg.unit,secondary,note:cfg.note};
}
