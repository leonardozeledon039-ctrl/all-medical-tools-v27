import React, { useState } from 'react';
import {
  calculateMrs,
  calculateIomWeightGain,
  calculateEddWahlParikh,
  calculateAntiDDose,
  calculateKleihauerBetke,
  evaluateUterineArteryPi,
  calculateMalinas,
  evaluateSpiegelbergCriteria,
  calculateHcgKinetics,
  evaluateMtxEligibility,
  getFigo2018CervicalStage,
  classifyPalmCoein,
  evaluateIotaSimpleRules,
  calculateRmi1,
  calculateRoma,
  calculateFolicAcidDose,
  calculateFerrimanGallwey,
  getAsaClassification,
  calculatePossumAndPPossum,
  calculateAriscat,
  calculateGuptaMica,
  calculateSurgicalApgar,
  getModifiedMallampati,
  getCormackLehane
} from '../../calculators/batch18Tools.ts';

// 798: MRS
export const MrsCalculator: React.FC = () => {
  const [hotFlashes, setHotFlashes] = useState<0 | 1 | 2 | 3 | 4>(2);
  const [sleep, setSleep] = useState<0 | 1 | 2 | 3 | 4>(2);
  const [mood, setMood] = useState<0 | 1 | 2 | 3 | 4>(1);
  const [vaginalDryness, setVaginalDryness] = useState<0 | 1 | 2 | 3 | 4>(2);

  const res = calculateMrs({
    hotFlashes,
    heartDiscomfort: 1,
    sleepProblems: sleep,
    depressiveMood: mood,
    irritability: 1,
    anxiety: 1,
    physicalMentalExhaustion: 1,
    sexualProblems: 1,
    bladderProblems: 0,
    vaginalDryness,
    jointMuscleDiscomfort: 1
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Menopause Rating Scale (MRS - Calidad de Vida Climatérica)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Sofocos / Sudoración nocturna</label>
          <select value={hotFlashes} onChange={(e) => setHotFlashes(Number(e.target.value) as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white">
            <option value={0}>0: Ausente</option>
            <option value={1}>1: Leve</option>
            <option value={2}>2: Moderado</option>
            <option value={3}>3: Severo</option>
            <option value={4}>4: Muy severo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Trastornos del sueño</label>
          <select value={sleep} onChange={(e) => setSleep(Number(e.target.value) as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white">
            <option value={0}>0: Ausente</option>
            <option value={1}>1: Leve</option>
            <option value={2}>2: Moderado</option>
            <option value={3}>3: Severo</option>
            <option value={4}>4: Muy severo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Estado de ánimo depresivo / Melancolía</label>
          <select value={mood} onChange={(e) => setMood(Number(e.target.value) as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white">
            <option value={0}>0: Ausente</option>
            <option value={1}>1: Leve</option>
            <option value={2}>2: Moderado</option>
            <option value={3}>3: Severo</option>
            <option value={4}>4: Muy severo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Sequedad vaginal / Dispareunia</label>
          <select value={vaginalDryness} onChange={(e) => setVaginalDryness(Number(e.target.value) as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white">
            <option value={0}>0: Ausente</option>
            <option value={1}>1: Leve</option>
            <option value={2}>2: Moderado</option>
            <option value={3}>3: Severo</option>
            <option value={4}>4: Muy severo</option>
          </select>
        </div>
      </div>

      <div className="p-5 bg-slate-950 border border-teal-500/30 rounded-xl space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-slate-400 font-medium">Puntuación Total MRS:</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.totalScore} / 44</span>
        </div>
        <p className="text-sm font-semibold text-white">{res.severity}</p>
        <p className="text-xs text-slate-400">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 806: hCG Kinetics
export const HcgKineticsCalculator: React.FC = () => {
  const [hcg1, setHcg1] = useState<number>(1200);
  const [hcg2, setHcg2] = useState<number>(1950);

  const res = calculateHcgKinetics(hcg1, hcg2);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Cinética de Beta-hCG en Embarazo de Localización Indeterminada (PUL)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">hCG Inicial a Tiempo 0h (mUI/mL)</label>
          <input type="number" value={hcg1} onChange={(e) => setHcg1(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">hCG Control a las 48h (mUI/mL)</label>
          <input type="number" value={hcg2} onChange={(e) => setHcg2(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white" />
        </div>
      </div>

      {'ratio48h' in res && (
        <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-sm text-slate-400">Variación Porcentual a 48h:</span>
            <span className={`text-xl font-bold font-mono ${res.percentChange >= 53 ? 'text-emerald-400' : res.percentChange < -13 ? 'text-amber-400' : 'text-rose-400'}`}>
              {res.percentChange > 0 ? `+${res.percentChange}%` : `${res.percentChange}%`} (Ratio: {res.ratio48h})
            </span>
          </div>
          <p className="font-semibold text-white text-sm">{res.classification}</p>
          <p className="text-xs text-slate-400">{res.interpretation}</p>
        </div>
      )}
    </div>
  );
};

// 815: ASA Classification
export const AsaClassificationTool: React.FC = () => {
  const [grade, setGrade] = useState<1 | 2 | 3 | 4 | 5 | 6>(2);
  const [emergency, setEmergency] = useState<boolean>(false);

  const res = getAsaClassification(grade, emergency);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Clasificación del Estado Físico ASA (Sociedad Americana de Anestesiología)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Grado de Estado Físico ASA</label>
          <select value={grade} onChange={(e) => setGrade(Number(e.target.value) as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white">
            <option value={1}>ASA I: Paciente sano normal</option>
            <option value={2}>ASA II: Enfermedad sistémica leve sin limitación</option>
            <option value={3}>ASA III: Enfermedad sistémica grave con limitación funcional</option>
            <option value={4}>ASA IV: Enfermedad sistémica grave con amenaza constante a la vida</option>
            <option value={5}>ASA V: Paciente moribundo que no sobrevivirá sin la cirugía</option>
            <option value={6}>ASA VI: Muerte cerebral (donante de órganos)</option>
          </select>
        </div>
        <div className="flex items-center">
          <label className="flex items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 w-full cursor-pointer">
            <input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} className="rounded text-teal-500 w-5 h-5" />
            <span className="text-sm font-semibold text-white">Procedimiento Quirúrgico de Emergencia (E)</span>
          </label>
        </div>
      </div>

      <div className="p-5 bg-slate-950 border border-teal-500/30 rounded-xl space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-black text-teal-400 font-mono">{res.grade}</span>
          <span className="text-xs text-slate-400">Mortalidad Perioperatoria Estimada: <strong className="text-white">{res.perioperativeMortalityApprox}</strong></span>
        </div>
        <p className="text-sm text-slate-200">{res.description}</p>
      </div>
    </div>
  );
};

// 820: Surgical Apgar Score
export const SurgicalApgarCalculator: React.FC = () => {
  const [ebl, setEbl] = useState<number>(150);
  const [map, setMap] = useState<number>(65);
  const [hr, setHr] = useState<number>(72);

  const res = calculateSurgicalApgar(ebl, map, hr);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white">Surgical Apgar Score (SAS de Desenlace Quirúrgico Inmediato)</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Pérdida Sanguínea Estimada (EBL, mL)</label>
          <input type="number" value={ebl} onChange={(e) => setEbl(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Presión Arterial Media más Baja (PAM, mmHg)</label>
          <input type="number" value={map} onChange={(e) => setMap(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Frecuencia Cardíaca más Baja (lpm)</label>
          <input type="number" value={hr} onChange={(e) => setHr(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white" />
        </div>
      </div>

      <div className={`p-5 rounded-xl border ${res.score <= 4 ? 'bg-rose-950/40 border-rose-800 text-rose-300' : 'bg-emerald-950/40 border-emerald-800 text-emerald-300'}`}>
        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">Puntuación Total SAS:</span>
          <span className="text-3xl font-black">{res.score} / 10</span>
        </div>
        <p className="font-semibold text-sm mt-1">{res.riskCategory}</p>
        <p className="text-xs text-slate-300 mt-2">{res.managementAdvice}</p>
      </div>
    </div>
  );
};
