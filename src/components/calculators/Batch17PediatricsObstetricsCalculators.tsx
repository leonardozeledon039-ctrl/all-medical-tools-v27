import React, { useState } from 'react';
import {
  calculatePediatricHypernatremicWaterDeficit,
  calculatePews,
  calculatePops,
  calculateCairdHipScore,
  calculateYaleScale,
  evaluateRochesterCriteria,
  evaluatePhiladelphiaCriteria,
  calculatePediatricAntipyretics,
  calculateGestationalAgeFromCrl,
  calculateHadlockEfw,
  calculateShepherdEfw,
  calculateUmbilicalSdRatio,
  calculateCpr,
  calculateManningBpp,
  evaluateModifiedBpp,
  evaluateAmnioticFluid,
  calculateFullPiers,
  calculateMiniPiers,
  evaluateAcogPreeclampsia,
  getMagnesiumSulfateProtocols,
  evaluateIadpsgGdm,
  evaluateCarpenterCoustan,
  calculateEpds,
  calculateFlammGeiger,
  calculateGrobmanVbacProbability
} from '../../calculators/batch17Tools.ts';

// 773: Pediatric Hypernatremic Water Deficit
export const PediatricHypernatremicWaterDeficitCalculator: React.FC = () => {
  const [weightKg, setWeightKg] = useState<number>(10);
  const [serumNa, setSerumNa] = useState<number>(158);

  const res = calculatePediatricHypernatremicWaterDeficit(weightKg, serumNa);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Déficit de Agua en Deshidratación Hipernatrémica Pediátrica</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Peso del Paciente (kg)</label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-teal-500"
            min="1"
            max="120"
            step="0.5"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Sodio Sérico Actual (mEq/L)</label>
          <input
            type="number"
            value={serumNa}
            onChange={(e) => setSerumNa(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-teal-500"
            min="120"
            max="200"
          />
        </div>
      </div>

      {'error' in res ? (
        <div className="p-4 bg-rose-950/40 border border-rose-800 rounded-xl text-rose-300 text-sm">{res.error}</div>
      ) : (
        <div className="p-5 bg-slate-950 border border-teal-500/30 rounded-xl space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="text-sm text-slate-400 font-medium">Déficit Estimado de Agua Libre:</span>
            <span className="text-2xl font-bold text-teal-400 font-mono">{res.deficitMl} mL</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Tiempo de corrección seguro mínimo:</span>
            <span className="text-amber-400 font-semibold">{res.minHoursSafe} horas (máx 0.5 mEq/L/h)</span>
          </div>
          <p className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
            {res.interpretation}
          </p>
        </div>
      )}
    </div>
  );
};

// 774: PEWS
export const PewsCalculator: React.FC = () => {
  const [behavior, setBehavior] = useState<0 | 1 | 2 | 3>(0);
  const [cv, setCv] = useState<0 | 1 | 2 | 3>(1);
  const [resp, setResp] = useState<0 | 1 | 2 | 3>(1);

  const res = calculatePews({ behavior, cardiovascular: cv, respiratory: resp });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Score PEWS (Pediatric Early Warning Score)</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Comportamiento / Estado Neurológico</label>
          <select
            value={behavior}
            onChange={(e) => setBehavior(Number(e.target.value) as any)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
          >
            <option value={0}>0: Juega / Adecuado a su edad</option>
            <option value={1}>1: Duerme / Letargia leve</option>
            <option value={2}>2: Irritable / Llanto inconsolable</option>
            <option value={3}>3: Letárgico / Confuso / Escasa respuesta</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Cardiovascular / Perfusión</label>
          <select
            value={cv}
            onChange={(e) => setCv(Number(e.target.value) as any)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
          >
            <option value={0}>0: Rosado / Llenado capilar 1-2 s</option>
            <option value={1}>1: Pálido / Llenado capilar 3 s</option>
            <option value={2}>2: Gris / Llenado 4 s / Taquicardia +20 lpm</option>
            <option value={3}>3: Moteado / Llenado ≥ 5 s / Bradicardia</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Respiratorio</label>
          <select
            value={resp}
            onChange={(e) => setResp(Number(e.target.value) as any)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
          >
            <option value={0}>0: Parámetros normales / Sin tiraje</option>
            <option value={1}>1: FR +10 / Tiraje subcostal leve</option>
            <option value={2}>2: FR +20 / Tiraje moderado / FiO2 ≥ 30%</option>
            <option value={3}>3: FR +30 / Tiraje esternal grave / FiO2 ≥ 40%</option>
          </select>
        </div>
      </div>

      <div className={`p-5 rounded-xl border ${res.score >= 5 ? 'bg-rose-950/40 border-rose-800 text-rose-300' : res.score >= 3 ? 'bg-amber-950/40 border-amber-800 text-amber-300' : 'bg-emerald-950/40 border-emerald-800 text-emerald-300'}`}>
        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">Puntuación Total PEWS:</span>
          <span className="text-3xl font-black">{res.score} / 9</span>
        </div>
        <p className="font-semibold mt-2">{res.risk}</p>
        <p className="text-xs text-slate-300 mt-1">{res.action}</p>
      </div>
    </div>
  );
};

// 780: Pediatric Antipyretics
export const PediatricAntipyreticsCalculator: React.FC = () => {
  const [weightKg, setWeightKg] = useState<number>(12);
  const res = calculatePediatricAntipyretics(weightKg);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Dosificación Pediátrica de Paracetamol e Ibuprofeno por Peso</h3>
      <div className="max-w-xs">
        <label className="block text-xs font-semibold text-slate-400 mb-1">Peso del Paciente (kg)</label>
        <input
          type="number"
          value={weightKg}
          onChange={(e) => setWeightKg(Number(e.target.value))}
          className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-teal-500"
          min="1"
          max="80"
          step="0.5"
        />
      </div>

      {res && 'paracetamol' in res && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-base font-bold text-teal-400">Paracetamol (Acetaminofén)</h4>
            <p className="text-xs text-slate-400">Dosis: 10 - 15 mg/kg por toma</p>
            <div className="text-xl font-bold text-white">{res.paracetamol.singleDoseMg}</div>
            <p className="text-xs text-slate-300">Pauta: {res.paracetamol.frequency}</p>
            <p className="text-xs text-slate-400">Jarabe (160 mg / 5 mL): <strong className="text-teal-300">{res.paracetamol.volSyrup160mgPer5ml}</strong></p>
            <p className="text-xs text-slate-400">Gotas (100 mg / mL): <strong className="text-teal-300">{res.paracetamol.volDrops100mgPerMl}</strong></p>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-base font-bold text-amber-400">Ibuprofeno</h4>
            <p className="text-xs text-slate-400">Dosis: 5 - 10 mg/kg por toma (≥ 6 meses)</p>
            <div className="text-xl font-bold text-white">{res.ibuprofen.singleDoseMg}</div>
            <p className="text-xs text-slate-300">Pauta: {res.ibuprofen.frequency}</p>
            <p className="text-xs text-slate-400">Jarabe (100 mg / 5 mL): <strong className="text-amber-300">{res.ibuprofen.volSyrup100mgPer5ml}</strong></p>
            <p className="text-xs text-rose-400/80 mt-1">{res.ibuprofen.contraindication}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// 782: Hadlock EFW
export const HadlockEfwCalculator: React.FC = () => {
  const [bpd, setBpd] = useState<number>(8.5);
  const [hc, setHc] = useState<number>(30.5);
  const [ac, setAc] = useState<number>(29.0);
  const [fl, setFl] = useState<number>(6.8);

  const res = calculateHadlockEfw(bpd, hc, ac, fl);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Peso Fetal Estimado (PFE - Fórmula Hadlock 4 Parámetros)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">BPD (cm)</label>
          <input type="number" value={bpd} onChange={(e) => setBpd(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" step="0.1" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">HC (cm)</label>
          <input type="number" value={hc} onChange={(e) => setHc(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" step="0.1" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">AC (cm)</label>
          <input type="number" value={ac} onChange={(e) => setAc(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" step="0.1" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">FL (cm)</label>
          <input type="number" value={fl} onChange={(e) => setFl(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" step="0.1" />
        </div>
      </div>

      {res && 'efwGrams' in res && (
        <div className="p-5 bg-slate-950 border border-teal-500/30 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>
            <span className="text-xs text-slate-400 uppercase tracking-wider block">Peso Fetal Estimado</span>
            <div className="text-3xl font-black text-teal-400 font-mono">{res.efwGrams} gramos ({res.efwKg} kg)</div>
          </div>
          <div className="text-xs text-slate-400 bg-slate-900 p-3 rounded-lg border border-slate-800">
            Intervalo de Confianza (±15%): <span className="text-white font-mono">{res.confidenceInterval95Grams}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// 791: ACOG Preeclampsia
export const AcogPreeclampsiaCalculator: React.FC = () => {
  const [sbp, setSbp] = useState<number>(155);
  const [dbp, setDbp] = useState<number>(95);
  const [proteinuria, setProteinuria] = useState<boolean>(true);
  const [severeBp, setSevereBp] = useState<boolean>(false);
  const [platelets, setPlatelets] = useState<boolean>(false);
  const [liver, setLiver] = useState<boolean>(false);
  const [renal, setRenal] = useState<boolean>(false);
  const [edema, setEdema] = useState<boolean>(false);
  const [neuro, setNeuro] = useState<boolean>(false);

  const res = evaluateAcogPreeclampsia({
    bpSystolic: sbp,
    bpDiastolic: dbp,
    gestationalAgeWeeks: 34,
    significantProteinuria: proteinuria,
    severeBpPersisting: severeBp,
    thrombocytopenia: platelets,
    impairedLiverFunction: liver,
    renalInsufficiency: renal,
    pulmonaryEdema: edema,
    newOnsetNeurologicOrVisualSymptoms: neuro
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Criterios ACOG de Hipertensión Gestacional y Preeclampsia</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Presión Arterial Sistólica (mmHg)</label>
          <input type="number" value={sbp} onChange={(e) => setSbp(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Presión Arterial Diastólica (mmHg)</label>
          <input type="number" value={dbp} onChange={(e) => setDbp(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={proteinuria} onChange={(e) => setProteinuria(e.target.checked)} className="rounded text-teal-500" />
          Proteinuria significativa (≥ 300 mg/24h o cociente P/C ≥ 0.3)
        </label>
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={severeBp} onChange={(e) => setSevereBp(e.target.checked)} className="rounded text-teal-500" />
          PA ≥ 160/110 confirmada en 15 min
        </label>
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={platelets} onChange={(e) => setPlatelets(e.target.checked)} className="rounded text-teal-500" />
          Trombocitopenia (&lt; 100,000 /uL)
        </label>
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={liver} onChange={(e) => setLiver(e.target.checked)} className="rounded text-teal-500" />
          Transaminasas ≥ 2x límite superior / dolor HCD
        </label>
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={renal} onChange={(e) => setRenal(e.target.checked)} className="rounded text-teal-500" />
          Insuficiencia renal (Cr &gt; 1.1 mg/dL)
        </label>
        <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
          <input type="checkbox" checked={neuro} onChange={(e) => setNeuro(e.target.checked)} className="rounded text-teal-500" />
          Síntomas cerebrales o visuales nuevos
        </label>
      </div>

      <div className={`p-5 rounded-xl border ${res.hasSevereFeature ? 'bg-rose-950/40 border-rose-800 text-rose-300' : 'bg-amber-950/40 border-amber-800 text-amber-300'}`}>
        <p className="text-lg font-bold">{res.classification}</p>
        <p className="text-xs text-slate-300 mt-2">{res.management}</p>
      </div>
    </div>
  );
};
