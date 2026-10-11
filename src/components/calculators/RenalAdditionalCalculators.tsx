import React, {useState} from 'react';
import {urine24h,cumulativeFluidBalance,urineAnionGap,urineProteinCreatinineRatio,urineAlbuminCreatinineRatio,creatininePercentChange} from '../../calculators/renalAdditional';
type Key = 'urine24h'|'balanceCumulative'|'uag'|'upcr'|'acr'|'creatinineChange';
const definitions: Record<Key,{labels:string[];units:string[];resultUnit:string;calculate:(v:number[])=>number|null;note:string}> = {
 urine24h:{labels:['Volumen registrado (mL)','Duración del registro (horas)'],units:['mL','h'],resultUnit:'mL/24 h (estimación)',calculate:v=>urine24h(v[0],v[1]),note:'Extrapolación aritmética; no equivale a una recolección real de 24 horas.'},
 balanceCumulative:{labels:['Ingresos totales medidos (mL)','Egresos totales medidos (mL)'],units:['mL','mL'],resultUnit:'mL netos',calculate:v=>cumulativeFluidBalance([{intake:v[0],output:v[1]}]),note:'Introduzca sumas del período completo. No incluye pérdidas insensibles no medidas.'},
 uag:{labels:['Sodio urinario (mmol/L)','Potasio urinario (mmol/L)','Cloro urinario (mmol/L)'],units:['mmol/L','mmol/L','mmol/L'],resultUnit:'mmol/L',calculate:v=>urineAnionGap(v[0],v[1],v[2]),note:'Interpretar con el contexto ácido-base; no sustituye la medición de amonio urinario.'},
 upcr:{labels:['Proteína urinaria (mg/dL)','Creatinina urinaria (mg/dL)'],units:['mg/dL','mg/dL'],resultUnit:'mg/g',calculate:v=>urineProteinCreatinineRatio(v[0],v[1]),note:'Relación de muestra puntual. No equivale necesariamente a proteinuria de 24 horas.'},
 acr:{labels:['Albúmina urinaria (mg/L)','Creatinina urinaria (mg/dL)'],units:['mg/L','mg/dL'],resultUnit:'mg/g',calculate:v=>urineAlbuminCreatinineRatio(v[0],v[1]),note:'Confirme las unidades del laboratorio antes de interpretar el resultado.'},
 creatinineChange:{labels:['Creatinina basal (mg/dL)','Creatinina actual (mg/dL)'],units:['mg/dL','mg/dL'],resultUnit:'% de cambio',calculate:v=>creatininePercentChange(v[0],v[1]),note:'El cambio porcentual aislado no permite establecer estadio KDIGO.'}
};
export function RenalAdditionalCalculator({kind}:{kind:Key}){
 const def=definitions[kind]; const [values,setValues]=useState<string[]>(def.labels.map(()=>''));
 const numbers=values.map(v=>v.trim()===''?NaN:Number(v));
 const result=numbers.every(Number.isFinite)?def.calculate(numbers):null;
 return <section className="space-y-5 rounded-2xl border border-slate-700 p-5 bg-slate-900">
  <div className="grid gap-4 sm:grid-cols-2">{def.labels.map((label,i)=><label key={label} className="text-sm text-slate-200">{label}<input aria-label={label} type="number" step="any" value={values[i]} onChange={e=>setValues(old=>old.map((v,j)=>j===i?e.target.value:v))} className="mt-2 block w-full rounded-lg border border-slate-600 bg-slate-950 p-3 text-white"/><span className="text-xs text-slate-400">{def.units[i]}</span></label>)}</div>
  <div aria-live="polite" className="rounded-xl bg-slate-800 p-4">{result===null?'Introduzca valores válidos para calcular.':<strong className="text-teal-300">{result.toLocaleString('es',{maximumFractionDigits:2})} {def.resultUnit}</strong>}</div>
  <p className="text-xs text-amber-200">{def.note} Herramienta de apoyo, no diagnóstico automático.</p>
 </section>
}
