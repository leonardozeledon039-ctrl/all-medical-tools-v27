import React, { useState } from 'react';
import {
  calculateScore2,
  calculateScore2OP,
  calculateFraminghamScore,
  evaluateHeartPathway,
  calculateEdacs,
  calculateMaggic,
  calculateH2fpef,
  calculateHfaPeff,
  calculateDukeTreadmillScore,
  calculateDiamondForrester,
  calculateDasi,
  calculateSmithSgarbossa,
  calculateGenevaScore,
} from '../../calculators/cardiologyBatch1';
import { Activity, ShieldCheck, HeartPulse, Stethoscope, Scale, Gauge } from 'lucide-react';

export const Score2Calculator: React.FC = () => {
  const [age, setAge] = useState(54);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [smoker, setSmoker] = useState(true);
  const [systolicBP, setSystolicBP] = useState(140);
  const [nonHdlCholesterolMmol, setNonHdlCholesterolMmol] = useState(4.2);
  const [regionRisk, setRegionRisk] = useState<'low' | 'moderate' | 'high' | 'very_high'>('moderate');

  const res = calculateScore2({ age, sex, smoker, systolicBP, nonHdlCholesterolMmol, regionRisk });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Gauge className="w-5 h-5 text-teal-400" /> Score SCORE2 (Población Europea 40-69 años)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Riesgo a 10 años de morbimortalidad cardiovascular según guías ESC 2021.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Edad (40-69 años)</label>
          <input type="number" min={40} max={69} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Sexo</label>
          <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Región Europea de Riesgo</label>
          <select value={regionRisk} onChange={(e) => setRegionRisk(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="low">Riesgo Bajo (España, Francia, Italia, etc.)</option>
            <option value="moderate">Riesgo Moderado (Alemania, Portugal, etc.)</option>
            <option value="high">Riesgo Alto (Polonia, Hungría, etc.)</option>
            <option value="very_high">Riesgo Muy Alto (Rusia, Ucrania, etc.)</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">PAS (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Colesterol No-HDL (mmol/L)</label>
          <input type="number" step="0.1" value={nonHdlCholesterolMmol} onChange={(e) => setNonHdlCholesterolMmol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div className="flex items-center pt-4">
          <label className="flex items-center gap-2 cursor-pointer text-slate-200">
            <input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="rounded text-teal-500" /> Fumador actual
          </label>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Riesgo SCORE2 a 10 Años</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.riskPercent}%</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          {res.riskCategory}
        </span>
      </div>
    </div>
  );
};

export const Score2OpCalculator: React.FC = () => {
  const [age, setAge] = useState(74);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [smoker, setSmoker] = useState(false);
  const [systolicBP, setSystolicBP] = useState(145);
  const [nonHdlCholesterolMmol, setNonHdlCholesterolMmol] = useState(4.0);
  const [regionRisk, setRegionRisk] = useState<'low' | 'moderate' | 'high' | 'very_high'>('moderate');

  const res = calculateScore2OP({ age, sex, smoker, systolicBP, nonHdlCholesterolMmol, regionRisk });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Gauge className="w-5 h-5 text-teal-400" /> Score SCORE2-OP (Adultos Mayores ≥ 70 años)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estimación de riesgo cardiovascular en adultos mayores de 70 a 89 años.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Edad (70-89 años)</label>
          <input type="number" min={70} max={89} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Sexo</label>
          <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Región de Riesgo</label>
          <select value={regionRisk} onChange={(e) => setRegionRisk(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="low">Riesgo Bajo</option>
            <option value="moderate">Riesgo Moderado</option>
            <option value="high">Riesgo Alto</option>
            <option value="very_high">Riesgo Muy Alto</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">PAS (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Colesterol No-HDL (mmol/L)</label>
          <input type="number" step="0.1" value={nonHdlCholesterolMmol} onChange={(e) => setNonHdlCholesterolMmol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div className="flex items-center pt-4">
          <label className="flex items-center gap-2 cursor-pointer text-slate-200">
            <input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="rounded text-teal-500" /> Fumador
          </label>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Riesgo SCORE2-OP</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.riskPercent}%</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          {res.riskCategory}
        </span>
      </div>
    </div>
  );
};

export const FraminghamCalculator: React.FC = () => {
  const [age, setAge] = useState(52);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [totalCholesterol, setTotalCholesterol] = useState(215);
  const [hdlCholesterol, setHdlCholesterol] = useState(42);
  const [systolicBP, setSystolicBP] = useState(138);
  const [bpTreated, setBpTreated] = useState(true);
  const [smoker, setSmoker] = useState(true);
  const [diabetes, setDiabetes] = useState(false);

  const res = calculateFraminghamScore({ age, sex, totalCholesterol, hdlCholesterol, systolicBP, bpTreated, smoker, diabetes });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" /> Framingham Risk Score (Riesgo Coronario a 10 Años)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Cálculo clásico de puntos Framingham y determinación de edad vascular.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Edad (años)</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Sexo</label>
          <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Colesterol Total (mg/dL)</label>
          <input type="number" value={totalCholesterol} onChange={(e) => setTotalCholesterol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">c-HDL (mg/dL)</label>
          <input type="number" value={hdlCholesterol} onChange={(e) => setHdlCholesterol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Presión Sistólica (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div className="space-y-1 pt-3">
          <label className="flex items-center gap-2 cursor-pointer text-slate-200"><input type="checkbox" checked={bpTreated} onChange={(e) => setBpTreated(e.target.checked)} className="rounded text-teal-500" /> En tto antihipertensivo</label>
          <label className="flex items-center gap-2 cursor-pointer text-slate-200"><input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="rounded text-teal-500" /> Fumador</label>
          <label className="flex items-center gap-2 cursor-pointer text-slate-200"><input type="checkbox" checked={diabetes} onChange={(e) => setDiabetes(e.target.checked)} className="rounded text-teal-500" /> Diabetes</label>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Riesgo Coronario Framingham</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.riskPercent}% a 10 años</div>
          <p className="text-xs text-slate-300 mt-1">Puntos: {res.points} • Edad Vascular Estimada: {res.vascularAge} años</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          Riesgo {res.riskCategory}
        </span>
      </div>
    </div>
  );
};

export const HeartPathwayTool: React.FC = () => {
  const [heartScore, setHeartScore] = useState(2);
  const [serialTroponinsNegative, setSerialTroponinsNegative] = useState(true);
  const [knownCadOrHighRiskEcg, setKnownCadOrHighRiskEcg] = useState(false);

  const res = evaluateHeartPathway({ heartScore, serialTroponinsNegative, knownCadOrHighRiskEcg });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" /> HEART Pathway para Alta Precoz de Dolor Torácico
        </h3>
        <p className="text-xs text-slate-400 mt-1">Algoritmo clínico para alta segura desde Urgencias en menos de 3 horas.</p>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">HEART Score calculado (0-10)</label>
          <input type="number" min={0} max={10} value={heartScore} onChange={(e) => setHeartScore(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
          <p className="text-[11px] text-slate-500 mt-0.5">El umbral de bajo riesgo requiere HEART Score ≤ 3.</p>
        </div>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={serialTroponinsNegative} onChange={(e) => setSerialTroponinsNegative(e.target.checked)} className="rounded text-emerald-500" />
          Troponinas de alta sensibilidad seriadas (0h y 1-3h) NEGATIVAS / normales
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={knownCadOrHighRiskEcg} onChange={(e) => setKnownCadOrHighRiskEcg(e.target.checked)} className="rounded text-emerald-500" />
          EAC conocida previa severa o cambios isquémicos de alto riesgo en ECG
        </label>
      </div>

      <div className={`p-4 rounded-xl border ${res.candidateForEarlyDischarge ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200' : 'bg-rose-950/40 border-rose-500/50 text-rose-200'}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase">Riesgo MACE a 30 días: {res.maceRisk30Days}</span>
          <span className="font-bold text-sm">{res.candidateForEarlyDischarge ? 'ALTA PRECOZ RECOMENDADA' : 'NO CANDIDATO A ALTA'}</span>
        </div>
        <p className="text-xs mt-2 leading-relaxed">{res.recommendation}</p>
      </div>
    </div>
  );
};

export const EdacsCalculator: React.FC = () => {
  const [age, setAge] = useState(48);
  const [maleSex, setMaleSex] = useState(true);
  const [knownCadOrGte3RiskFactors, setKnownCadOrGte3RiskFactors] = useState(false);
  const [sweatingDiaphoresis, setSweatingDiaphoresis] = useState(false);
  const [painRadiatesToArmOrJaw, setPainRadiatesToArmOrJaw] = useState(true);
  const [painOccurredWithExertion, setPainOccurredWithExertion] = useState(false);
  const [painReproducedByPalpation, setPainReproducedByPalpation] = useState(false);

  const res = calculateEdacs({
    age,
    maleSex,
    knownCadOrGte3RiskFactors,
    sweatingDiaphoresis,
    painRadiatesToArmOrJaw,
    painOccurredWithExertion,
    painReproducedByPalpation,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" /> EDACS Score (Emergency Department Assessment of Chest Pain)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Evaluación de bajo riesgo (&lt; 16 puntos) para descarte de SCA en urgencias.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div className="flex items-center pt-4">
          <label className="flex items-center gap-2 cursor-pointer text-slate-200">
            <input type="checkbox" checked={maleSex} onChange={(e) => setMaleSex(e.target.checked)} className="rounded text-teal-500" /> Sexo Masculino (+6)
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={knownCadOrGte3RiskFactors} onChange={(e) => setKnownCadOrGte3RiskFactors(e.target.checked)} className="rounded text-teal-500" /> EAC conocida o ≥ 3 FRCV (+4)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={sweatingDiaphoresis} onChange={(e) => setSweatingDiaphoresis(e.target.checked)} className="rounded text-teal-500" /> Diaforesis (+3)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={painRadiatesToArmOrJaw} onChange={(e) => setPainRadiatesToArmOrJaw(e.target.checked)} className="rounded text-teal-500" /> Dolor irradia a brazo o mandíbula (+5)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={painOccurredWithExertion} onChange={(e) => setPainOccurredWithExertion(e.target.checked)} className="rounded text-teal-500" /> Dolor desencadenado por esfuerzo (+3)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl sm:col-span-2 text-emerald-300"><input type="checkbox" checked={painReproducedByPalpation} onChange={(e) => setPainReproducedByPalpation(e.target.checked)} className="rounded text-emerald-500" /> Dolor reproducible a la palpación (-10 pts protectores)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje EDACS</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.score} pts</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.lowRiskThresholdMet ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
          {res.lowRiskThresholdMet ? 'Bajo Riesgo (<16)' : 'Riesgo No Bajo (≥16)'}
        </span>
      </div>
    </div>
  );
};

export const MaggicScoreCalculator: React.FC = () => {
  const [age, setAge] = useState(64);
  const [ejectionFraction, setEjectionFraction] = useState(35);
  const [systolicBP, setSystolicBP] = useState(125);
  const [bmi, setBmi] = useState(25);
  const [creatinineMgDl, setCreatinineMgDl] = useState(1.1);
  const [nyhaClass, setNyhaClass] = useState<1 | 2 | 3 | 4>(2);
  const [maleSex, setMaleSex] = useState(true);
  const [smoker, setSmoker] = useState(false);
  const [diabetic, setDiabetic] = useState(false);
  const [copd, setCopd] = useState(false);
  const [firstDiagnosedPast18Mo, setFirstDiagnosedPast18Mo] = useState(false);
  const [onBetaBlocker, setOnBetaBlocker] = useState(true);
  const [onAceOrArb, setOnAceOrArb] = useState(true);

  const res = calculateMaggic({
    age,
    ejectionFraction,
    systolicBP,
    bmi,
    creatinineMgDl,
    nyhaClass,
    maleSex,
    smoker,
    diabetic,
    copd,
    firstDiagnosedPast18Mo,
    onBetaBlocker,
    onAceOrArb,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-teal-400" /> Score MAGGIC de Mortalidad en Insuficiencia Cardíaca
        </h3>
        <p className="text-xs text-slate-400 mt-1">Predicción de sobrevida a 1 y 3 años aplicable tanto a FE reducida como preservada.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <label className="text-slate-400">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400">FEVI (%)</label>
          <input type="number" value={ejectionFraction} onChange={(e) => setEjectionFraction(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400">PAS (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400">IMC (kg/m²)</label>
          <input type="number" value={bmi} onChange={(e) => setBmi(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400">Creatinina</label>
          <input type="number" step="0.1" value={creatinineMgDl} onChange={(e) => setCreatinineMgDl(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400">Clase NYHA</label>
          <select value={nyhaClass} onChange={(e) => setNyhaClass(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-white">
            <option value={1}>NYHA I</option>
            <option value={2}>NYHA II</option>
            <option value={3}>NYHA III</option>
            <option value={4}>NYHA IV</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={maleSex} onChange={(e) => setMaleSex(e.target.checked)} className="rounded" /> Sexo masculino</label>
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="rounded" /> Fumador</label>
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={diabetic} onChange={(e) => setDiabetic(e.target.checked)} className="rounded" /> Diabetes</label>
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={copd} onChange={(e) => setCopd(e.target.checked)} className="rounded" /> EPOC</label>
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={onBetaBlocker} onChange={(e) => setOnBetaBlocker(e.target.checked)} className="rounded" /> Betabloqueante</label>
        <label className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-800 rounded-lg"><input type="checkbox" checked={onAceOrArb} onChange={(e) => setOnAceOrArb(e.target.checked)} className="rounded" /> IECA / ARA-II</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje MAGGIC</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.score} pts</div>
          <p className="text-xs text-slate-300 mt-1">Mortalidad estimada a 1 año: {res.mortality1Year} • a 3 años: {res.mortality3Years}</p>
        </div>
      </div>
    </div>
  );
};

export const H2fpefCalculator: React.FC = () => {
  const [heavy, setHeavy] = useState(true);
  const [hypertensive, setHypertensive] = useState(true);
  const [atrialFibrillation, setAtrialFibrillation] = useState(false);
  const [pulmonaryHypertension, setPulmonaryHypertension] = useState(false);
  const [elderly, setElderly] = useState(true);
  const [fillingPressures, setFillingPressures] = useState(true);

  const res = calculateH2fpef({ heavy, hypertensive, atrialFibrillation, pulmonaryHypertension, elderly, fillingPressures });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-teal-400" /> H2FPEF Score para IC con FE Preservada
        </h3>
        <p className="text-xs text-slate-400 mt-1">Diferenciación de insuficiencia cardíaca con FE preservada frente a disnea no cardíaca.</p>
      </div>

      <div className="space-y-2 text-xs">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={heavy} onChange={(e) => setHeavy(e.target.checked)} className="rounded text-teal-500" /> <strong>H (Heavy):</strong> IMC &gt; 30 kg/m² (+2 pts)</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={hypertensive} onChange={(e) => setHypertensive(e.target.checked)} className="rounded text-teal-500" /> <strong>H (Hypertensive):</strong> Tratamiento con ≥ 2 fármacos antihipertensivos (+1 pt)</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={atrialFibrillation} onChange={(e) => setAtrialFibrillation(e.target.checked)} className="rounded text-teal-500" /> <strong>F (Fibrillation):</strong> Fibrilación auricular paroxística o permanente (+3 pts)</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={pulmonaryHypertension} onChange={(e) => setPulmonaryHypertension(e.target.checked)} className="rounded text-teal-500" /> <strong>P (Pulmonary HTN):</strong> PAPs ecocardiográfica &gt; 35 mmHg (+1 pt)</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={elderly} onChange={(e) => setElderly(e.target.checked)} className="rounded text-teal-500" /> <strong>E (Elderly):</strong> Edad &gt; 60 años (+1 pt)</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={fillingPressures} onChange={(e) => setFillingPressures(e.target.checked)} className="rounded text-teal-500" /> <strong>F (Filling pressures):</strong> Relación E/e' &gt; 9 en ecocardiograma Doppler tisular (+1 pt)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje H2FPEF</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.score} / 9</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          Probabilidad {res.riskLevel}
        </span>
      </div>
    </div>
  );
};

export const HfaPeffTool: React.FC = () => {
  const [functionalEchoMajor, setFunctionalEchoMajor] = useState(true);
  const [functionalEchoMinor, setFunctionalEchoMinor] = useState(false);
  const [morphologicalEchoMajor, setMorphologicalEchoMajor] = useState(false);
  const [morphologicalEchoMinor, setMorphologicalEchoMinor] = useState(true);
  const [biomarkerMajor, setBiomarkerMajor] = useState(true);
  const [biomarkerMinor, setBiomarkerMinor] = useState(false);

  const res = calculateHfaPeff({
    functionalEchoMajor,
    functionalEchoMinor,
    morphologicalEchoMajor,
    morphologicalEchoMinor,
    biomarkerMajor,
    biomarkerMinor,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-teal-400" /> HFA-PEFF Algoritmo Diagnóstico (Sociedad Europea)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Puntuación escalonada Paso 2 para confirmación de insuficiencia cardíaca con FE preservada.</p>
      </div>

      <div className="space-y-3 text-xs">
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <span className="font-semibold text-slate-300">1. Criterios Funcionales (Ecocardiografía)</span>
          <label className="flex items-center gap-2"><input type="checkbox" checked={functionalEchoMajor} onChange={(e) => { setFunctionalEchoMajor(e.target.checked); if (e.target.checked) setFunctionalEchoMinor(false); }} className="rounded" /> Criterio Mayor: E/e' septal ≥ 15 o e' septal &lt; 7 cm/s (+2)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={functionalEchoMinor} onChange={(e) => { setFunctionalEchoMinor(e.target.checked); if (e.target.checked) setFunctionalEchoMajor(false); }} className="rounded" /> Criterio Menor: E/e' 9-14 (+1)</label>
        </div>
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <span className="font-semibold text-slate-300">2. Criterios Morfológicos (Ecocardiografía)</span>
          <label className="flex items-center gap-2"><input type="checkbox" checked={morphologicalEchoMajor} onChange={(e) => { setMorphologicalEchoMajor(e.target.checked); if (e.target.checked) setMorphologicalEchoMinor(false); }} className="rounded" /> Criterio Mayor: LAVI &gt; 34 mL/m² o LVMI ≥ 149/122 g/m² (+2)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={morphologicalEchoMinor} onChange={(e) => { setMorphologicalEchoMinor(e.target.checked); if (e.target.checked) setMorphologicalEchoMajor(false); }} className="rounded" /> Criterio Menor: LAVI 29-34 mL/m² (+1)</label>
        </div>
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <span className="font-semibold text-slate-300">3. Biomarcadores (NT-proBNP / BNP)</span>
          <label className="flex items-center gap-2"><input type="checkbox" checked={biomarkerMajor} onChange={(e) => { setBiomarkerMajor(e.target.checked); if (e.target.checked) setBiomarkerMinor(false); }} className="rounded" /> Criterio Mayor: NT-proBNP &gt; 220 pg/mL en sinusal (&gt;660 en FA) (+2)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={biomarkerMinor} onChange={(e) => { setBiomarkerMinor(e.target.checked); if (e.target.checked) setBiomarkerMajor(false); }} className="rounded" /> Criterio Menor: NT-proBNP 125-220 pg/mL en sinusal (+1)</label>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje HFA-PEFF</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.score} / 6</div>
          <p className="text-xs text-slate-300 mt-1">{res.result}</p>
        </div>
      </div>
    </div>
  );
};

export const DukeTreadmillCalculator: React.FC = () => {
  const [exerciseMinutes, setExerciseMinutes] = useState(8.5);
  const [stDeviationMm, setStDeviationMm] = useState(1.0);
  const [anginaIndex, setAnginaIndex] = useState<0 | 1 | 2>(1);

  const res = calculateDukeTreadmillScore(exerciseMinutes, stDeviationMm, anginaIndex);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" /> Duke Treadmill Score (Prueba de Esfuerzo en Banda)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación pronóstica durante ergometría en protocolo Bruce convencional.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Tiempo de Ejercicio (minutos)</label>
          <input type="number" step="0.5" value={exerciseMinutes} onChange={(e) => setExerciseMinutes(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Desviación Máxima ST (mm)</label>
          <input type="number" step="0.5" value={stDeviationMm} onChange={(e) => setStDeviationMm(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Índice de Angina en Prueba</label>
          <select value={anginaIndex} onChange={(e) => setAnginaIndex(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value={0}>0: Ninguna angina durante esfuerzo</option>
            <option value={1}>1: Angina no limitante</option>
            <option value={2}>2: Angina limitante que obligó a suspender</option>
          </select>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Duke Treadmill Score (DTS)</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.score}</div>
          <p className="text-xs text-slate-300 mt-1">Supervivencia a 5 años estimada: {res.fiveYearSurvival} • Mortalidad anual: {res.averageAnnualMortality}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          {res.riskCategory}
        </span>
      </div>
    </div>
  );
};

export const DiamondForresterCalculator: React.FC = () => {
  const [age, setAge] = useState(55);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [chestPainType, setChestPainType] = useState<'non_anginal' | 'atypical' | 'typical'>('typical');

  const res = calculateDiamondForrester(age, sex, chestPainType);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-teal-400" /> Diamond-Forrester Probabilidad Pretest de EAC
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estimación previa a pruebas diagnósticas de enfermedad coronaria obstructiva.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Edad (años)</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Sexo Biológico</label>
          <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Características del Dolor Torácico</label>
          <select value={chestPainType} onChange={(e) => setChestPainType(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value="typical">Angina Típica (3 criterios)</option>
            <option value="atypical">Angina Atípica (2 criterios)</option>
            <option value="non_anginal">Dolor No Anginoso (≤ 1 criterio)</option>
          </select>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Probabilidad Pretest</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.pretestProbability}%</div>
          <p className="text-xs text-slate-300 mt-1">{res.diagnosticRecommendation}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          {res.probabilityCategory}
        </span>
      </div>
    </div>
  );
};

export const DasiCalculator: React.FC = () => {
  const [personalCare, setPersonalCare] = useState(true);
  const [walkIndoors, setWalkIndoors] = useState(true);
  const [walkBlock1or2, setWalkBlock1or2] = useState(true);
  const [climbStairsOrHill, setClimbStairsOrHill] = useState(true);
  const [runShortDistance, setRunShortDistance] = useState(false);
  const [lightHousework, setLightHousework] = useState(true);
  const [moderateHousework, setModerateHousework] = useState(true);
  const [heavyHousework, setHeavyHousework] = useState(false);
  const [yardwork, setYardwork] = useState(false);
  const [sexualRelations, setSexualRelations] = useState(true);
  const [moderateRecreation, setModerateRecreation] = useState(false);
  const [strenuousSports, setStrenuousSports] = useState(false);

  const res = calculateDasi({
    personalCare,
    walkIndoors,
    walkBlock1or2,
    climbStairsOrHill,
    runShortDistance,
    lightHousework,
    moderateHousework,
    heavyHousework,
    yardwork,
    sexualRelations,
    moderateRecreation,
    strenuousSports,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" /> DASI (Duke Activity Status Index - Capacidad Funcional y METs)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Cuestionario validado de 12 ítems para estimar consumo de oxígeno pico y capacidad aeróbica.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={personalCare} onChange={(e) => setPersonalCare(e.target.checked)} className="rounded" /> Cuidados personales (vestirse, asearse) (2.75)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={walkIndoors} onChange={(e) => setWalkIndoors(e.target.checked)} className="rounded" /> Caminar por la casa (1.75)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={walkBlock1or2} onChange={(e) => setWalkBlock1or2(e.target.checked)} className="rounded" /> Caminar 1 o 2 manzanas en llano (2.75)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={climbStairsOrHill} onChange={(e) => setClimbStairsOrHill(e.target.checked)} className="rounded" /> Subir un piso de escaleras o colina (5.50)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={runShortDistance} onChange={(e) => setRunShortDistance(e.target.checked)} className="rounded" /> Correr una distancia corta (8.00)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={lightHousework} onChange={(e) => setLightHousework(e.target.checked)} className="rounded" /> Tareas domésticas ligeras (polvo, platos) (2.70)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={moderateHousework} onChange={(e) => setModerateHousework(e.target.checked)} className="rounded" /> Tareas moderadas (barrer, fregar pisos) (3.50)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={heavyHousework} onChange={(e) => setHeavyHousework(e.target.checked)} className="rounded" /> Tareas pesadas (mover muebles pesados) (8.00)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={yardwork} onChange={(e) => setYardwork(e.target.checked)} className="rounded" /> Jardinería pesada o rastrillar (4.50)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={sexualRelations} onChange={(e) => setSexualRelations(e.target.checked)} className="rounded" /> Mantener relaciones sexuales completas (5.25)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={moderateRecreation} onChange={(e) => setModerateRecreation(e.target.checked)} className="rounded" /> Recreación moderada (bolos, golf caminando) (6.00)</label>
        <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={strenuousSports} onChange={(e) => setStrenuousSports(e.target.checked)} className="rounded" /> Deportes extenuantes (natación, tenis, fútbol) (7.50)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Capacidad Funcional Estimada</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.estimatedMets} METs</div>
          <p className="text-xs text-slate-300 mt-1">VO₂ pico estimado: {res.estimatedPeakVo2} mL/kg/min (DASI: {res.dasiScore} pts)</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
          {res.functionalCapacity}
        </span>
      </div>
    </div>
  );
};

export const SmithSgarbossaCalculator: React.FC = () => {
  const [concordantStElevationGte1mm, setConcordantStElevationGte1mm] = useState(false);
  const [concordantStDepressionV1V3Gte1mm, setConcordantStDepressionV1V3Gte1mm] = useState(false);
  const [stElevationMmDiscordant, setStElevationMmDiscordant] = useState(3.0);
  const [sWaveDepthMm, setSWaveDepthMm] = useState(10.0);

  const res = calculateSmithSgarbossa({
    concordantStElevationGte1mm,
    concordantStDepressionV1V3Gte1mm,
    stElevationMmDiscordant,
    sWaveDepthMm,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-500" /> Criterios de Smith-Sgarbossa Modificados (Relación ST/S)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Mayor sensibilidad que Sgarbossa original para oclusión coronaria aguda con BCRIHH.</p>
      </div>

      <div className="space-y-3 text-xs">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl">
          <input type="checkbox" checked={concordantStElevationGte1mm} onChange={(e) => setConcordantStElevationGte1mm(e.target.checked)} className="rounded text-rose-500" />
          Elevación del ST concordante ≥ 1 mm
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl">
          <input type="checkbox" checked={concordantStDepressionV1V3Gte1mm} onChange={(e) => setConcordantStDepressionV1V3Gte1mm(e.target.checked)} className="rounded text-rose-500" />
          Depresión del ST concordante ≥ 1 mm en V1-V3
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="text-slate-400">Elevación discordante del ST en el punto J (mm)</label>
            <input type="number" step="0.5" value={stElevationMmDiscordant} onChange={(e) => setStElevationMmDiscordant(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
          </div>
          <div>
            <label className="text-slate-400">Amplitud de onda S en la misma derivación (mm)</label>
            <input type="number" step="0.5" value={sWaveDepthMm} onChange={(e) => setSWaveDepthMm(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
          </div>
        </div>
      </div>

      <div className={`p-4 rounded-xl border ${res.positiveModifiedCriteria ? 'bg-rose-950/40 border-rose-500/50 text-rose-200' : 'bg-slate-950 border-slate-800 text-slate-300'}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase">Relación ST/S: {res.stSRatio}</span>
          <span className="font-bold text-sm">{res.positiveModifiedCriteria ? 'SMITH-SGARBOSSA POSITIVO (OMI)' : 'Smith-Sgarbossa Negativo'}</span>
        </div>
        <p className="text-xs mt-2 leading-relaxed">{res.interpretation}</p>
      </div>
    </div>
  );
};

export const GenevaScoreCalculator: React.FC = () => {
  const [ageGt65, setAgeGt65] = useState(false);
  const [previousDvtOrPe, setPreviousDvtOrPe] = useState(false);
  const [surgeryOrFracturePastMonth, setSurgeryOrFracturePastMonth] = useState(false);
  const [activeMalignancy, setActiveMalignancy] = useState(false);
  const [unilateralLowerLimbPain, setUnilateralLowerLimbPain] = useState(true);
  const [hemoptysis, setHemoptysis] = useState(false);
  const [heartRate, setHeartRate] = useState(82);
  const [painOnLowerLimbDeepVenousPalpation, setPainOnLowerLimbDeepVenousPalpation] = useState(false);

  const res = calculateGenevaScore({
    ageGt65,
    previousDvtOrPe,
    surgeryOrFracturePastMonth,
    activeMalignancy,
    unilateralLowerLimbPain,
    hemoptysis,
    heartRate,
    painOnLowerLimbDeepVenousPalpation,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" /> Escala de Ginebra Revisada para TEP
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación clínica pretest puramente objetiva para sospecha de embolismo pulmonar.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div>
          <label className="text-slate-400">Frecuencia Cardíaca (lpm)</label>
          <input type="number" value={heartRate} onChange={(e) => setHeartRate(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
          <p className="text-[11px] text-slate-500 mt-0.5">75-94 lpm (+3 pts), ≥ 95 lpm (+5 pts)</p>
        </div>
        <div className="space-y-1 pt-3 sm:col-span-1">
          <label className="flex items-center gap-2"><input type="checkbox" checked={ageGt65} onChange={(e) => setAgeGt65(e.target.checked)} className="rounded" /> Edad &gt; 65 años (+1)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={previousDvtOrPe} onChange={(e) => setPreviousDvtOrPe(e.target.checked)} className="rounded" /> TVP o TEP previo (+3)</label>
        </div>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={surgeryOrFracturePastMonth} onChange={(e) => setSurgeryOrFracturePastMonth(e.target.checked)} className="rounded" /> Cirugía o fractura en &lt; 1 mes (+2)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={activeMalignancy} onChange={(e) => setActiveMalignancy(e.target.checked)} className="rounded" /> Cáncer activo o en remisión &lt; 1 año (+2)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={unilateralLowerLimbPain} onChange={(e) => setUnilateralLowerLimbPain(e.target.checked)} className="rounded" /> Dolor unilateral en extremidad inferior (+3)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={hemoptysis} onChange={(e) => setHemoptysis(e.target.checked)} className="rounded" /> Hemoptisis (+2)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl sm:col-span-2"><input type="checkbox" checked={painOnLowerLimbDeepVenousPalpation} onChange={(e) => setPainOnLowerLimbDeepVenousPalpation(e.target.checked)} className="rounded" /> Dolor a la palpación venosa profunda y edema unilateral (+4)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje Ginebra Revisada</span>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono">{res.score} pts</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          Probabilidad {res.riskLevel}
        </span>
      </div>
    </div>
  );
};
