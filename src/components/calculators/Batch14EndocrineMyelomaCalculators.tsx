import React, { useState } from 'react';
import {
  calculatePlasmic,
  evaluateSlimCrab,
  calculateEag,
  calculateHomaIr,
  calculateInsulinTdd,
  calculateEffectiveOsmolality,
  classifyDkaSeverity,
  calculateBwps
} from '../../calculators/batch14Tools.ts';

// 706: PLASMIC
export const PlasmicCalculator: React.FC = () => {
  const [plt, setPlt] = useState<boolean>(true);
  const [hemo, setHemo] = useState<boolean>(true);
  const [cancer, setCancer] = useState<boolean>(true);
  const [transplant, setTransplant] = useState<boolean>(true);
  const [mcv, setMcv] = useState<boolean>(true);
  const [inr, setInr] = useState<boolean>(true);
  const [cr, setCr] = useState<boolean>(true);

  const res = calculatePlasmic({
    plateletsUnder30k: plt,
    hemolysisEvidence: hemo,
    noActiveCancer: cancer,
    noSolidOrganOrStemCellTransplant: transplant,
    mcvUnder90Fl: mcv,
    inrUnder15: inr,
    creatinineUnder20MgDl: cr
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score PLASMIC para Diagnóstico Rápido de PTT</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={plt} onChange={(e) => setPlt(e.target.checked)} /> Plaquetas &lt; 30,000 /uL (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={hemo} onChange={(e) => setHemo(e.target.checked)} /> Evidencia de hemólisis (reticulocitos &gt;2.5%, haptoglobina indetectable o bili ind &gt;2) (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={cancer} onChange={(e) => setCancer(e.target.checked)} /> Sin cáncer activo concomitante (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={transplant} onChange={(e) => setTransplant(e.target.checked)} /> Sin trasplante de órgano sólido ni progenitores hematopoyéticos (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={mcv} onChange={(e) => setMcv(e.target.checked)} /> VCM &lt; 90 fL (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={inr} onChange={(e) => setInr(e.target.checked)} /> INR &lt; 1.5 (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={cr} onChange={(e) => setCr(e.target.checked)} /> Creatinina sérica &lt; 2.0 mg/dL (+1 pt)
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 6 ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score PLASMIC = {res.score} / 7 puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.riskGroup} ({res.adamts13DeficiencyProbability})</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 709: eAG
export const EagCalculator: React.FC = () => {
  const [a1c, setA1c] = useState<number>(7.2);
  const res = calculateEag({ hba1cPercent: a1c });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Conversión de HbA1c a Glucosa Promedio Estimada (eAG)</h3>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Hemoglobina Glucosilada (HbA1c, %)</label>
        <input type="number" value={a1c} onChange={(e) => setA1c(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-3xl font-black text-blue-700">{res.eAgMgDl} mg/dL</p>
        <p className="text-sm font-semibold text-slate-700 mt-1">Equivalente SI: {res.eAgMmolL} mmol/L</p>
        <p className="text-xs text-slate-500 mt-2">Basado en la ecuación validada del estudio ADAG (A1c-Derived Average Glucose).</p>
      </div>
    </div>
  );
};

// 710: HOMA-IR
export const HomaIrCalculator: React.FC = () => {
  const [glucose, setGlucose] = useState<number>(108);
  const [insulin, setInsulin] = useState<number>(16);
  const res = calculateHomaIr({ fastingGlucoseMgDl: glucose, fastingInsulinUIuMl: insulin });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Índice HOMA-IR de Resistencia a la Insulina</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Glucemia basal en ayunas (mg/dL)</label>
          <input type="number" value={glucose} onChange={(e) => setGlucose(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Insulina basal en ayunas (uIU/mL)</label>
          <input type="number" value={insulin} onChange={(e) => setInsulin(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.insulinResistancePresent ? 'bg-amber-50 border-amber-300' : 'bg-emerald-50 border-emerald-300'}`}>
        <p className="text-3xl font-black text-slate-800">HOMA-IR = {res.homaIr}</p>
        <p className="font-bold text-slate-700 mt-1">{res.insulinResistancePresent ? 'Resistencia a la Insulina PRESENTE (HOMA-IR ≥ 2.5)' : 'Sensibilidad a la insulina NORMAL (HOMA-IR < 2.5)'}</p>
        <p className="text-xs text-slate-600 mt-1">{res.interpretation}</p>
      </div>
    </div>
  );
};

// 720: BWPS Thyroid Storm
export const BwpsCalculator: React.FC = () => {
  const [temp, setTemp] = useState<number>(39.4);
  const [hr, setHr] = useState<number>(135);
  const [cns, setCns] = useState<'none' | 'mild_agitation' | 'moderate_delirium_psychosis' | 'severe_seizure_coma'>('moderate_delirium_psychosis');
  const [gi, setGi] = useState<'none' | 'diarrhea_nausea_vomiting_pain' | 'severe_jaundice'>('diarrhea_nausea_vomiting_pain');
  const [af, setAf] = useState<boolean>(true);

  const res = calculateBwps({
    temperatureC: temp,
    cnsEffects: cns,
    giEffects: gi,
    heartRateBpm: hr,
    heartFailureGrade: 'none',
    atrialFibrillation: af,
    precipitantHistory: true
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Escala de Burch-Wartofsky para Tormenta Tiroidea (BWPS)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Temperatura corporal (°C)</label>
          <input type="number" value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia cardíaca (lpm)</label>
          <input type="number" value={hr} onChange={(e) => setHr(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Disfunción del SNC</label>
          <select value={cns} onChange={(e) => setCns(e.target.value as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value="none">Ninguna (0 pts)</option>
            <option value="mild_agitation">Agitación leve (10 pts)</option>
            <option value="moderate_delirium_psychosis">Delirio / Psicosis / Letargia (20 pts)</option>
            <option value="severe_seizure_coma">Convulsiones / Coma (30 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Disfunción Gastrointestinal/Hepática</label>
          <select value={gi} onChange={(e) => setGi(e.target.value as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value="none">Ninguna (0 pts)</option>
            <option value="diarrhea_nausea_vomiting_pain">Diarrea / Náuseas / Vómitos / Dolor (10 pts)</option>
            <option value="severe_jaundice">Ictericia inexplicada (20 pts)</option>
          </select>
        </div>
      </div>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={af} onChange={(e) => setAf(e.target.checked)} /> Fibrilación Auricular (+10 pts)
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 45 ? 'bg-rose-50 border-rose-300' : 'bg-amber-50 border-amber-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score BWPS = {res.score} puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.category}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};
