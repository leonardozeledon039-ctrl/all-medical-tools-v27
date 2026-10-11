import React, { useState } from 'react';
import {
  calculateEgris,
  calculateAbcd3I,
  calculateSedan,
  calculateDragonScore,
  calculateStess,
  calculateCpp,
  calculateMidlineShift,
  calculateRockall,
  calculateAims65,
  calculateOakland,
  calculateTrueloveWitts,
  calculateMayoComplete,
  calculateCdai,
  calculateBisap,
  calculateRanson,
  calculateAtlantaClassification
} from '../../calculators/batch9Tools.ts';

// 581: Cerebral Perfusion Pressure (CPP)
export const CppCalculator: React.FC = () => {
  const [sbp, setSbp] = useState(130);
  const [dbp, setDbp] = useState(75);
  const [icp, setIcp] = useState(16);

  const res = calculateCpp({
    systolicBp: sbp,
    diastolicBp: dbp,
    intracranialPressureIcp: icp
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-emerald-400">Presión de Perfusión Cerebral (PPC = PAM - PIC)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Presión Sistólica (mmHg)</label>
          <input type="number" value={sbp} onChange={e => setSbp(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Presión Diastólica (mmHg)</label>
          <input type="number" value={dbp} onChange={e => setDbp(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Presión Intracraneal PIC (mmHg)</label>
          <input type="number" value={icp} onChange={e => setIcp(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2.5 text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-800/80 rounded-lg text-center">
          <div className="text-xs text-slate-400">Presión Arterial Media (PAM)</div>
          <div className="text-2xl font-bold text-slate-200">{res.meanArterialPressureMap} mmHg</div>
        </div>
        <div className="p-4 bg-emerald-950/40 border border-emerald-800 rounded-lg text-center">
          <div className="text-xs text-emerald-400 font-semibold">Presión de Perfusión Cerebral (PPC)</div>
          <div className="text-3xl font-black text-emerald-300">{res.cerebralPerfusionPressureCpp} mmHg</div>
        </div>
      </div>

      <div className="p-3 bg-slate-800/60 rounded-lg text-sm text-slate-300">
        <div>{res.cppStatus}</div>
        <div className="text-xs text-slate-400 mt-1">{res.recommendation}</div>
      </div>
    </div>
  );
};

// 588: AIMS65 Upper GI Bleeding
export const Aims65Calculator: React.FC = () => {
  const [alb, setAlb] = useState(false);
  const [inr, setInr] = useState(false);
  const [mental, setMental] = useState(false);
  const [bp, setBp] = useState(false);
  const [age, setAge] = useState(false);

  const res = calculateAims65({
    albuminLess30G_L: alb,
    inrGreaterThan1_5: inr,
    mentalStatusAlteredGcsLess15: mental,
    systolicBpLess90: bp,
    ageOver65: age
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-rose-400">Score AIMS65 para Hemorragia Digestiva Alta</h3>
        <div className="text-3xl font-black text-rose-400">{res.score}/5</div>
      </div>

      <div className="space-y-2 text-sm">
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={alb} onChange={e => setAlb(e.target.checked)} className="rounded text-rose-500" />
          <span>A: Albúmina &lt; 3.0 g/dL (&lt; 30 g/L)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={inr} onChange={e => setInr(e.target.checked)} className="rounded text-rose-500" />
          <span>I: INR &gt; 1.5</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={mental} onChange={e => setMental(e.target.checked)} className="rounded text-rose-500" />
          <span>M: Estado mental alterado (GCS &lt; 15, letargia o desorientación)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={bp} onChange={e => setBp(e.target.checked)} className="rounded text-rose-500" />
          <span>S: Presión sistólica &lt; 90 mmHg (Shock)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={age} onChange={e => setAge(e.target.checked)} className="rounded text-rose-500" />
          <span>65: Edad &gt;= 65 años</span>
        </label>
      </div>

      <div className={`p-4 rounded-lg border ${res.score >= 2 ? 'bg-rose-950/40 border-rose-800 text-rose-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.riskLevel} (Mortalidad hospitalaria estimada: {res.mortalityRate})</div>
      </div>
    </div>
  );
};

// 595: BISAP Acute Pancreatitis
export const BisapCalculator: React.FC = () => {
  const [bun, setBun] = useState(false);
  const [mental, setMental] = useState(false);
  const [sirs, setSirs] = useState(false);
  const [age, setAge] = useState(false);
  const [effusion, setEffusion] = useState(false);

  const res = calculateBisap({
    bunOver25MgDl: bun,
    impairedMentalStatusGcsLess15: mental,
    sirsCriteriaPositive: sirs,
    ageOver60: age,
    pleuralEffusionPresent: effusion
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-amber-400">Score BISAP (Pancreatitis Aguda Temprana)</h3>
        <div className="text-3xl font-black text-amber-400">{res.score}/5</div>
      </div>

      <div className="space-y-2 text-sm">
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={bun} onChange={e => setBun(e.target.checked)} className="rounded text-amber-500" />
          <span>B: BUN &gt; 25 mg/dL (&gt; 8.9 mmol/L)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={mental} onChange={e => setMental(e.target.checked)} className="rounded text-amber-500" />
          <span>I: Deterioro del estado mental (GCS &lt; 15)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={sirs} onChange={e => setSirs(e.target.checked)} className="rounded text-amber-500" />
          <span>S: Síndrome de Respuesta Inflamatoria Sistémica (SIRS &gt;= 2 criterios)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={age} onChange={e => setAge(e.target.checked)} className="rounded text-amber-500" />
          <span>A: Edad &gt; 60 años</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={effusion} onChange={e => setEffusion(e.target.checked)} className="rounded text-amber-500" />
          <span>P: Derrame Pleural en Rx de tórax / TAC</span>
        </label>
      </div>

      <div className={`p-4 rounded-lg border ${res.score >= 3 ? 'bg-rose-950/40 border-rose-800 text-rose-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.riskGroup}</div>
        <div className="text-sm mt-1">Mortalidad estimada: {res.mortalityRate}</div>
      </div>
    </div>
  );
};
