import React, { useState } from 'react';
import { calculateExpanded, EXPANDED_V27 } from '../../calculators/expandedV27';
import { RECOVERED_V27_R_EDUCATIONAL } from '../../calculators/recoveredV27R';

/** Each slug is bound to an explicit equation; no auto-generated clinical scoring. */
export const ExpandedV27Calculator: React.FC<{slug:string}> = ({slug}) => {
  const cfg=EXPANDED_V27[slug];
  const educational=RECOVERED_V27_R_EDUCATIONAL.has(slug);
  const [inputs,setInputs]=useState<Record<string,string>>({});
  if(!cfg)return null;
  const missing=cfg.inputs.some(x=>inputs[x.key]===undefined||inputs[x.key]==='');
  let answer:ReturnType<typeof calculateExpanded>|undefined;
  let error='';
  if(!missing){
    try {
      const parsed=Object.fromEntries(cfg.inputs.map(x=>[x.key,Number(inputs[x.key])]));
      answer=calculateExpanded(slug,parsed);
    } catch(e){error=e instanceof Error?e.message:'Error al validar entradas';}
  }
  return <section className="bg-slate-900 border border-slate-700 rounded-2xl p-5 sm:p-7 space-y-5" aria-label={educational ? "Ejercicio educativo interactivo" : "Calculadora con ecuación explícita"}>
    <div className="space-y-2">
      <h2 className="text-lg font-bold text-white">{educational ? "Ejercicio educativo de tres preguntas" : "Calculadora interactiva"}</h2>
      <p className="text-sm text-slate-300">{educational ? "Material didáctico no certificado para aprendizaje de conceptos; NO es una simulación de paciente ni protocolo clínico." : "Introduzca valores medidos. Ningún resultado se presenta antes de completar todas las entradas."}</p>
      <p className="text-sm font-mono text-teal-200 bg-slate-950 border border-slate-800 p-3 rounded-xl">{cfg.formula}</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{cfg.inputs.map(field=><label key={field.key} className="space-y-1 text-sm text-slate-200 block">
      <span className="block font-medium">{field.label}{field.unit?` (${field.unit})`:''}</span>
      {field.options?<select value={inputs[field.key]??''} onChange={e=>setInputs({...inputs,[field.key]:e.target.value})} className="block w-full px-3 py-2.5 bg-slate-950 border border-slate-600 rounded-xl text-white" aria-label={field.label}>
        <option value="">Seleccione una opción</option>
        {field.options.map(item=><option key={item.value} value={item.value}>{item.label}</option>)}
      </select>:<input type="number" inputMode="decimal" value={inputs[field.key]??''} onChange={e=>setInputs({...inputs,[field.key]:e.target.value})} min={field.min} max={field.max} step={field.step??'any'} placeholder="Ingrese valor" className="block w-full px-3 py-2.5 bg-slate-950 border border-slate-600 rounded-xl text-white" aria-label={field.label}/>}
    </label>)}</div>
    {missing?<p className="text-xs text-slate-400" role="status">Complete todos los campos para mostrar el resultado.</p>:error?<p className="text-sm text-amber-200 border border-amber-700/50 bg-amber-950/30 p-3 rounded-lg" role="alert">{error}</p>:answer?<div className="rounded-xl border border-teal-700/70 bg-teal-950/20 p-4 space-y-2" role="status" aria-live="polite">
      <div className="text-xs uppercase text-teal-300 font-semibold">{educational ? "Resultado del cuestionario educativo" : "Resultado de la ecuación"}</div>
      <div className="font-bold text-2xl text-white">{Number(answer.value.toFixed(4)).toLocaleString('es-ES')} <span className="text-sm text-slate-300 font-normal">{answer.unit}</span></div>
      {answer.secondary?<p className="text-sm text-slate-200">{answer.secondary}</p>:null}
    </div>:null}
    {cfg.note?<p className="text-sm text-amber-200">Limitación: {cfg.note}</p>:null}
    <div className="space-y-1 text-xs text-slate-400 border-t border-slate-700 pt-3">
      <p>Las ecuaciones implementadas deben someterse a revisión clínica independiente antes de utilizarse en decisiones médicas.</p>
      <p>Referencia para revisión: <a className="text-teal-300 underline break-all" href={cfg.source} target="_blank" rel="noreferrer noopener">{cfg.source}</a></p>
    </div>
    <button className="px-4 py-2 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200" type="button" onClick={()=>setInputs({})}>Limpiar valores</button>
  </section>;
};
