import React, { useState } from 'react';
import {
  calculateBalthazarCtsi,
  calculateForrest,
  calculateRomeIvIbs,
  calculateBristolStool,
  calculateFecalOsmoticGap,
  calculateFecalCalprotectin,
  calculateEckardt,
  calculateLosAngelesGerd,
  calculatePragueBarrett,
  calculatePas,
  calculateRipasa,
  calculateMeld3,
  calculatePeld,
  calculateAlbi,
  calculateApri,
  calculateNafldFibrosis
} from '../../calculators/batch10Tools.ts';

// 601: Forrest Peptic Ulcer
export const ForrestCalculator: React.FC = () => {
  const [stage, setStage] = useState<'Ia' | 'Ib' | 'IIa' | 'IIb' | 'IIc' | 'III'>('IIa');
  const res = calculateForrest({ stage });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-red-400">Clasificación de Forrest para Úlcera Péptica Sangrante</h3>
      <div>
        <label className="block text-xs text-slate-400 mb-2">Hallazgo Endoscópico</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(['Ia', 'Ib', 'IIa', 'IIb', 'IIc', 'III'] as const).map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={`p-3 rounded-lg text-left text-sm font-medium border ${stage === s ? 'bg-red-950/60 border-red-500 text-red-200' : 'bg-slate-800/80 border-slate-700 text-slate-300'}`}
            >
              Forrest {s}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-slate-800/80 rounded-lg text-sm space-y-2">
        <div className="text-slate-200 font-semibold">{res.description}</div>
        <div className="text-xs text-amber-300">Riesgo de resangrado: {res.rebleedingRisk}</div>
      </div>

      <div className={`p-4 rounded-lg border ${res.endoscopyTreatmentRequired ? 'bg-rose-950/40 border-rose-800 text-rose-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.endoscopyTreatmentRequired ? 'TRATAMIENTO ENDOSCÓPICO OBLIGATORIO' : 'MANEJO MÉDICO CONSERVADOR'}</div>
        <div className="text-sm mt-1">{res.recommendation}</div>
      </div>
    </div>
  );
};

// 603: Bristol Stool Form Scale
export const BristolStoolCalculator: React.FC = () => {
  const [type, setType] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(4);
  const res = calculateBristolStool({ type });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-amber-400">Escala de Bristol de Consistencia de Heces</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {([1, 2, 3, 4, 5, 6, 7] as const).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`p-2.5 rounded-lg text-xs font-semibold border ${type === t ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
          >
            Tipo {t}
          </button>
        ))}
      </div>

      <div className="p-4 bg-slate-800/80 rounded-lg space-y-1">
        <div className="font-bold text-amber-300">Tipo {res.type}: {res.classification}</div>
        <div className="text-sm text-slate-300">{res.appearance}</div>
        <div className="text-xs text-slate-400 mt-2">{res.transitTime}</div>
      </div>
    </div>
  );
};

// 617: MELD 3.0 Score
export const Meld3Calculator: React.FC = () => {
  const [female, setFemale] = useState(false);
  const [bili, setBili] = useState(2.0);
  const [inr, setInr] = useState(1.5);
  const [cr, setCr] = useState(1.4);
  const [na, setNa] = useState(134);
  const [alb, setAlb] = useState(3.0);

  const res = calculateMeld3({
    female,
    bilirubinMgDl: bili,
    inr,
    creatinineMgDl: cr,
    sodiumMeqL: na,
    albuminG_dL: alb
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-indigo-400">MELD 3.0 (Score Actualizado 2021)</h3>
        <div className="text-3xl font-black text-indigo-400">{res.meldScore}</div>
      </div>

      <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer text-sm">
        <input type="checkbox" checked={female} onChange={e => setFemale(e.target.checked)} className="rounded text-indigo-500" />
        <span>Sexo Femenino (+1.33 ajuste por disparidad de creatinina en MELD 3.0)</span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Bilirrubina Total (mg/dL)</label>
          <input type="number" step="0.1" value={bili} onChange={e => setBili(parseFloat(e.target.value) || 1)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">INR</label>
          <input type="number" step="0.1" value={inr} onChange={e => setInr(parseFloat(e.target.value) || 1)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={cr} onChange={e => setCr(parseFloat(e.target.value) || 1)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Sodio Sérico (mEq/L)</label>
          <input type="number" value={na} onChange={e => setNa(parseFloat(e.target.value) || 135)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Albúmina Sérica (g/dL)</label>
          <input type="number" step="0.1" value={alb} onChange={e => setAlb(parseFloat(e.target.value) || 3)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
      </div>

      <div className="p-4 bg-indigo-950/40 border border-indigo-800 rounded-lg">
        <div className="text-xs text-indigo-300 font-semibold">Mortalidad Estimada a 90 Días en Lista de Espera</div>
        <div className="text-2xl font-bold text-indigo-200 mt-1">{res.mortality90Days}</div>
      </div>
    </div>
  );
};
