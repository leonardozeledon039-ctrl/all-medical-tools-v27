import React, { useState } from 'react';
import {
  calculateTimiStemi,
  calculateTimiNstemi,
  calculateGraceScore,
  calculateAscvdRisk,
  calculateScore2,
  calculateScore2OP,
  calculateFraminghamScore,
  calculateHeartScore,
  evaluateHeartPathway,
  calculateEdacs,
  getNyhaDetails,
  getAccAhaStageDetails,
  calculateMaggic,
  calculateH2fpef,
  calculateHfaPeff,
  calculateDukeTreadmillScore,
  calculateDiamondForrester,
  calculateDasi,
  calculateSgarbossa,
  calculateSmithSgarbossa,
  calculatePesi,
  calculateSpesi,
  calculateGenevaScore,
  evaluatePercRule,
  calculateDaptScore,
  NyhaClass,
  AccAhaStage,
} from '../../calculators/cardiologyBatch1';
import { HeartPulse, Activity, ShieldAlert, CheckCircle2, AlertTriangle, Flame, Stethoscope, Gauge } from 'lucide-react';

export const TimiStemiCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(66);
  const [systolicBP, setSystolicBP] = useState<number>(95);
  const [heartRate, setHeartRate] = useState<number>(105);
  const [killipClass, setKillipClass] = useState<number>(2);
  const [anteriorElevationOrLBBB, setAnteriorElevationOrLBBB] = useState(true);
  const [diabetesOrHypertensionOrAngina, setDiabetesOrHypertensionOrAngina] = useState(true);
  const [weightKg, setWeightKg] = useState<number>(65);
  const [timeToTreatmentOver4h, setTimeToTreatmentOver4h] = useState(false);

  const res = calculateTimiStemi({
    age,
    systolicBP,
    heartRate,
    killipClass,
    anteriorElevationOrLBBB,
    diabetesOrHypertensionOrAngina,
    weightKg,
    timeToTreatmentOver4h,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-rose-500" /> Score TIMI para STEMI (Infarto con Elevación ST)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación pronóstica de mortalidad a 30 días post-IAMCEST.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="text-xs text-slate-400 font-medium">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 font-medium">Presión Sistólica (mmHg)</label>
          <input
            type="number"
            value={systolicBP}
            onChange={(e) => setSystolicBP(Number(e.target.value))}
            className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 font-medium">Frecuencia Cardíaca (lpm)</label>
          <input
            type="number"
            value={heartRate}
            onChange={(e) => setHeartRate(Number(e.target.value))}
            className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 font-medium">Peso (kg)</label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-400 font-medium">Clasificación Killip al Ingreso</label>
        <select
          value={killipClass}
          onChange={(e) => setKillipClass(Number(e.target.value))}
          className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm"
        >
          <option value={1}>Killip I: Sin signos de congestión ni insuficiencia cardíaca (0 pts)</option>
          <option value={2}>Killip II: R3 o crepitantes basales en tercio inferior (2 pts)</option>
          <option value={3}>Killip III: Edema agudo de pulmón francamente manifiesto (2 pts)</option>
          <option value={4}>Killip IV: Shock cardiogénico (2 pts)</option>
        </select>
      </div>

      <div className="space-y-2 pt-2">
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer hover:bg-slate-850">
          <input
            type="checkbox"
            checked={anteriorElevationOrLBBB}
            onChange={(e) => setAnteriorElevationOrLBBB(e.target.checked)}
            className="rounded border-slate-700 text-rose-500 focus:ring-rose-500 w-4 h-4"
          />
          <span className="text-xs text-slate-200">Elevación ST en cara anterior o nuevo BCRIHH (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer hover:bg-slate-850">
          <input
            type="checkbox"
            checked={diabetesOrHypertensionOrAngina}
            onChange={(e) => setDiabetesOrHypertensionOrAngina(e.target.checked)}
            className="rounded border-slate-700 text-rose-500 focus:ring-rose-500 w-4 h-4"
          />
          <span className="text-xs text-slate-200">Antecedente de Diabetes, Hipertensión o Angina previa (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer hover:bg-slate-850">
          <input
            type="checkbox"
            checked={timeToTreatmentOver4h}
            onChange={(e) => setTimeToTreatmentOver4h(e.target.checked)}
            className="rounded border-slate-700 text-rose-500 focus:ring-rose-500 w-4 h-4"
          />
          <span className="text-xs text-slate-200">Tiempo síntoma-tratamiento de reperfusión &gt; 4 horas (+1 pt)</span>
        </label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400 uppercase font-semibold">Puntaje TIMI STEMI</span>
          <div className="text-3xl font-extrabold text-white font-mono">{res.score} / 14</div>
          <p className="text-xs text-teal-400 mt-1">{res.mortalityOrRisk}</p>
        </div>
        <div className="text-right">
          <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
            Riesgo {res.riskLevel}
          </span>
        </div>
      </div>
    </div>
  );
};

export const TimiNstemiCalculator: React.FC = () => {
  const [ageGte65, setAgeGte65] = useState(true);
  const [cadRiskFactorsGte3, setCadRiskFactorsGte3] = useState(true);
  const [knownCadStenosisGte50, setKnownCadStenosisGte50] = useState(false);
  const [aspirinUsePast7d, setAspirinUsePast7d] = useState(true);
  const [severeAnginaPast24h, setSevereAnginaPast24h] = useState(true);
  const [stSegmentDeviationGte05mm, setStSegmentDeviationGte05mm] = useState(true);
  const [elevatedCardiacMarkers, setElevatedCardiacMarkers] = useState(true);

  const res = calculateTimiNstemi({
    ageGte65,
    cadRiskFactorsGte3,
    knownCadStenosisGte50,
    aspirinUsePast7d,
    severeAnginaPast24h,
    stSegmentDeviationGte05mm,
    elevatedCardiacMarkers,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-500" /> Score TIMI para SCASEST / Angina Inestable
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estimación de riesgo de muerte, nuevo IAM o isquemia refractaria a 14 días.</p>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={ageGte65} onChange={(e) => setAgeGte65(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Edad ≥ 65 años (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={cadRiskFactorsGte3} onChange={(e) => setCadRiskFactorsGte3(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">≥ 3 Factores de Riesgo Coronario (HTA, DM, dislipidemia, tabaquismo, historia familiar) (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={knownCadStenosisGte50} onChange={(e) => setKnownCadStenosisGte50(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Estenosis coronaria conocida previa ≥ 50% (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={aspirinUsePast7d} onChange={(e) => setAspirinUsePast7d(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Uso de Ácido Acetilsalicílico en los últimos 7 días (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={severeAnginaPast24h} onChange={(e) => setSevereAnginaPast24h(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">≥ 2 episodios de angina en las últimas 24 horas (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={stSegmentDeviationGte05mm} onChange={(e) => setStSegmentDeviationGte05mm(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Desviación del segmento ST ≥ 0.5 mm en ECG (+1 pt)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl cursor-pointer">
          <input type="checkbox" checked={elevatedCardiacMarkers} onChange={(e) => setElevatedCardiacMarkers(e.target.checked)} className="rounded text-amber-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Biomarcadores cardíacos séricos elevados (Troponina o CK-MB) (+1 pt)</span>
        </label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje TIMI NSTEMI</span>
          <div className="text-3xl font-extrabold text-white font-mono">{res.score} / 7</div>
          <p className="text-xs text-amber-400 mt-1">{res.mortalityOrRisk}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          Riesgo {res.riskLevel}
        </span>
      </div>
    </div>
  );
};

export const GraceScoreCalculator: React.FC = () => {
  const [age, setAge] = useState(62);
  const [heartRate, setHeartRate] = useState(85);
  const [systolicBP, setSystolicBP] = useState(130);
  const [creatinineMgDl, setCreatinineMgDl] = useState(1.1);
  const [killipClass, setKillipClass] = useState<1 | 2 | 3 | 4>(1);
  const [cardiacArrestAtAdmission, setCardiacArrestAtAdmission] = useState(false);
  const [stSegmentDeviation, setStSegmentDeviation] = useState(true);
  const [elevatedEnzymes, setElevatedEnzymes] = useState(true);

  const res = calculateGraceScore({
    age,
    heartRate,
    systolicBP,
    creatinineMgDl,
    killipClass,
    cardiacArrestAtAdmission,
    stSegmentDeviation,
    elevatedEnzymes,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Flame className="w-5 h-5 text-rose-500" /> Score GRACE 2.0 (Síndrome Coronario Agudo)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación pronóstica de mortalidad intrahospitalaria y a 6 meses.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="text-xs text-slate-400">Edad (años)</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">FC (lpm)</label>
          <input type="number" value={heartRate} onChange={(e) => setHeartRate(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">PAS (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Creatinina (mg/dL)</label>
          <input type="number" step="0.1" value={creatinineMgDl} onChange={(e) => setCreatinineMgDl(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-400">Clase Killip</label>
        <select value={killipClass} onChange={(e) => setKillipClass(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm">
          <option value={1}>Killip I: Sin signos de fallo cardíaco</option>
          <option value={2}>Killip II: Crepitantes o R3</option>
          <option value={3}>Killip III: Edema pulmonar florido</option>
          <option value={4}>Killip IV: Shock cardiogénico</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={cardiacArrestAtAdmission} onChange={(e) => setCardiacArrestAtAdmission(e.target.checked)} className="rounded text-rose-500" />
          Paro cardíaco al ingreso (+39)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={stSegmentDeviation} onChange={(e) => setStSegmentDeviation(e.target.checked)} className="rounded text-rose-500" />
          Desviación del segmento ST (+28)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={elevatedEnzymes} onChange={(e) => setElevatedEnzymes(e.target.checked)} className="rounded text-rose-500" />
          Enzimas cardíacas elevadas (+14)
        </label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje GRACE Total</span>
          <div className="text-3xl font-extrabold text-white font-mono">{res.score} pts</div>
          <p className="text-xs text-rose-400 mt-1">{res.mortalityOrRisk}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          {res.riskLevel} Riesgo
        </span>
      </div>
    </div>
  );
};

export const AscvdRiskCalculator: React.FC = () => {
  const [age, setAge] = useState(55);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [race, setRace] = useState<'white' | 'african_american' | 'other'>('white');
  const [totalCholesterol, setTotalCholesterol] = useState(210);
  const [hdlCholesterol, setHdlCholesterol] = useState(48);
  const [systolicBP, setSystolicBP] = useState(135);
  const [treatedForHypertension, setTreatedForHypertension] = useState(true);
  const [smoker, setSmoker] = useState(false);
  const [diabetic, setDiabetic] = useState(false);

  const res = calculateAscvdRisk({
    age,
    sex,
    race,
    totalCholesterol,
    hdlCholesterol,
    systolicBP,
    treatedForHypertension,
    smoker,
    diabetic,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Gauge className="w-5 h-5 text-teal-400" /> Estimador ASCVD a 10 Años (AHA / ACC)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Ecuaciones de cohortes agrupadas para prevención cardiovascular primaria.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs text-slate-400">Edad (40-79 años)</label>
          <input type="number" min={40} max={79} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Sexo Biológico</label>
          <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm">
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400">Grupo Poblacional / Raza</label>
          <select value={race} onChange={(e) => setRace(e.target.value as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm">
            <option value="white">Blanca / Caucásica / Hispana</option>
            <option value="african_american">Afroamericana</option>
            <option value="other">Otra población</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs text-slate-400">Colesterol Total (mg/dL)</label>
          <input type="number" value={totalCholesterol} onChange={(e) => setTotalCholesterol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">c-HDL (mg/dL)</label>
          <input type="number" value={hdlCholesterol} onChange={(e) => setHdlCholesterol(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Presión Sistólica (mmHg)</label>
          <input type="number" value={systolicBP} onChange={(e) => setSystolicBP(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={treatedForHypertension} onChange={(e) => setTreatedForHypertension(e.target.checked)} className="rounded text-teal-500" />
          En tratamiento para HTA
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="rounded text-teal-500" />
          Fumador activo
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200">
          <input type="checkbox" checked={diabetic} onChange={(e) => setDiabetic(e.target.checked)} className="rounded text-teal-500" />
          Diabetes Mellitus
        </label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">Riesgo Aterosclerótico a 10 Años</span>
            <div className="text-3xl font-extrabold text-teal-400 font-mono">{res.riskPercent}%</div>
          </div>
          <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300">
            Categoría: {res.riskCategory}
          </span>
        </div>
        <p className="text-xs text-slate-300 mt-3 pt-3 border-t border-slate-850">{res.statinBenefit}</p>
      </div>
    </div>
  );
};

export const HeartScoreCalculator: React.FC = () => {
  const [history, setHistory] = useState<0 | 1 | 2>(1);
  const [ecg, setEcg] = useState<0 | 1 | 2>(1);
  const [age, setAge] = useState(55);
  const [riskFactors, setRiskFactors] = useState<0 | 1 | 2>(1);
  const [troponin, setTroponin] = useState<0 | 1 | 2>(0);

  const res = calculateHeartScore({ history, ecg, age, riskFactors, troponin });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-rose-400" /> HEART Score para Dolor Torácico en Urgencias
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación rápida de riesgo para dolor torácico agudo.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-slate-400 font-semibold">Historia Clínica (Sospecha)</label>
          <select value={history} onChange={(e) => setHistory(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value={0}>Baja sospecha (0 pts)</option>
            <option value={1}>Moderada sospecha (1 pt)</option>
            <option value={2}>Alta sospecha (2 pts)</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Electrocardiograma (ECG)</label>
          <select value={ecg} onChange={(e) => setEcg(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value={0}>Normal (0 pts)</option>
            <option value={1}>Repolarización inespecífica / BCRI conocido / HVI (1 pt)</option>
            <option value={2}>Depresión o elevación significativa del ST no IAMCEST (2 pts)</option>
          </select>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono" />
          <p className="text-[11px] text-slate-500 mt-0.5">&lt; 45 (0 pts), 45-64 (1 pt), ≥ 65 (2 pts)</p>
        </div>
        <div>
          <label className="text-slate-400 font-semibold">Factores de Riesgo Coronario</label>
          <select value={riskFactors} onChange={(e) => setRiskFactors(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value={0}>Sin factores de riesgo conocidos (0 pts)</option>
            <option value={1}>1 o 2 factores de riesgo CV (1 pt)</option>
            <option value={2}>≥ 3 factores o enf vascular aterosclerótica previa (2 pts)</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-slate-400 font-semibold">Troponina Inicial</label>
          <select value={troponin} onChange={(e) => setTroponin(Number(e.target.value) as any)} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
            <option value={0}>Normal / Por debajo del límite percentil 99 (0 pts)</option>
            <option value={1}>1 a 3 veces el límite superior normal (1 pt)</option>
            <option value={2}>&gt; 3 veces el límite superior normal (2 pts)</option>
          </select>
        </div>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">HEART Score</span>
          <div className="text-3xl font-extrabold text-white font-mono">{res.score} / 10</div>
          <p className="text-xs text-teal-400 mt-1">{res.mortalityOrRisk}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.riskLevel === 'Alto' ? 'bg-rose-500/20 text-rose-300' : res.riskLevel === 'Moderado' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          Riesgo {res.riskLevel}
        </span>
      </div>
    </div>
  );
};

export const NyhaClassificationTool: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<NyhaClass>('II');
  const details = getNyhaDetails(selectedClass);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" /> Clasificación Funcional NYHA (Insuficiencia Cardíaca)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación de capacidad física y pronóstico de supervivencia.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['I', 'II', 'III', 'IV'] as NyhaClass[]).map((cls) => (
          <button
            key={cls}
            onClick={() => setSelectedClass(cls)}
            className={`p-3 rounded-xl border text-center transition-all ${selectedClass === cls ? 'bg-teal-500/20 border-teal-500 text-teal-300 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
          >
            Clase {cls}
          </button>
        ))}
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">{details.className}</span>
          <span className="text-xs font-mono text-teal-400">Mortalidad anual: {details.annualMortality}</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{details.description}</p>
        <div className="pt-2 border-t border-slate-850">
          <span className="text-xs font-semibold text-slate-400">Recomendaciones clínicas:</span>
          <ul className="mt-1 space-y-1">
            {details.recommendations.map((rec, i) => (
              <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" /> {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const AccAhaStagesTool: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<AccAhaStage>('C');
  const details = getAccAhaStageDetails(selectedStage);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-teal-400" /> Estadios de Insuficiencia Cardíaca ACC/AHA
        </h3>
        <p className="text-xs text-slate-400 mt-1">Espectro evolutivo desde el riesgo hasta la fase avanzada refractaria.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['A', 'B', 'C', 'D'] as AccAhaStage[]).map((st) => (
          <button
            key={st}
            onClick={() => setSelectedStage(st)}
            className={`p-3 rounded-xl border text-center transition-all ${selectedStage === st ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
          >
            Estadio {st}
          </button>
        ))}
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
        <h4 className="text-sm font-bold text-cyan-300">{details.stageName}</h4>
        <p className="text-xs text-slate-300 leading-relaxed">{details.definition}</p>
        <div className="pt-2 border-t border-slate-850">
          <span className="text-xs font-semibold text-slate-400">Manejo terapéutico recomendado:</span>
          <ul className="mt-1 space-y-1">
            {details.management.map((m, i) => (
              <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const SgarbossaCalculator: React.FC = () => {
  const [concordantStElevationGte1mm, setConcordantStElevationGte1mm] = useState(false);
  const [concordantStDepressionV1V3Gte1mm, setConcordantStDepressionV1V3Gte1mm] = useState(false);
  const [excessiveDiscordantStElevationGte5mm, setExcessiveDiscordantStElevationGte5mm] = useState(false);

  const res = calculateSgarbossa({
    concordantStElevationGte1mm,
    concordantStDepressionV1V3Gte1mm,
    excessiveDiscordantStElevationGte5mm,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-500" /> Criterios de Sgarbossa para IAM con Bloqueo de Rama Izquierda
        </h3>
        <p className="text-xs text-slate-400 mt-1">Diagnóstico de infarto agudo de miocardio en presencia de BCRIHH.</p>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={concordantStElevationGte1mm} onChange={(e) => setConcordantStElevationGte1mm(e.target.checked)} className="rounded text-rose-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Elevación del ST concordante ≥ 1 mm en derivación con QRS positivo (5 pts)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={concordantStDepressionV1V3Gte1mm} onChange={(e) => setConcordantStDepressionV1V3Gte1mm(e.target.checked)} className="rounded text-rose-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Depresión del ST concordante ≥ 1 mm en V1, V2 o V3 (3 pts)</span>
        </label>
        <label className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={excessiveDiscordantStElevationGte5mm} onChange={(e) => setExcessiveDiscordantStElevationGte5mm(e.target.checked)} className="rounded text-rose-500 w-4 h-4" />
          <span className="text-xs text-slate-200">Elevación del ST discordante excesiva ≥ 5 mm en derivación con QRS predominantemente negativo (2 pts)</span>
        </label>
      </div>

      <div className={`p-4 rounded-xl border ${res.positiveForOmi ? 'bg-rose-950/40 border-rose-500/50 text-rose-200' : 'bg-slate-950 border-slate-800 text-slate-300'}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase">Puntaje: {res.score} puntos</span>
          <span className="font-bold text-sm">{res.positiveForOmi ? 'CRITERIOS POSITIVOS (OMI)' : 'Criterios Negativos'}</span>
        </div>
        <p className="text-xs mt-2 leading-relaxed">{res.interpretation}</p>
      </div>
    </div>
  );
};

export const PesiCalculator: React.FC = () => {
  const [ageYears, setAgeYears] = useState(65);
  const [maleSex, setMaleSex] = useState(true);
  const [cancer, setCancer] = useState(false);
  const [heartFailure, setHeartFailure] = useState(false);
  const [chronicLungDisease, setChronicLungDisease] = useState(false);
  const [heartRateGte110, setHeartRateGte110] = useState(false);
  const [sbpLt100, setSbpLt100] = useState(false);
  const [respiratoryRateGte30, setRespiratoryRateGte30] = useState(false);
  const [temperatureLt36, setTemperatureLt36] = useState(false);
  const [alteredMentalStatus, setAlteredMentalStatus] = useState(false);
  const [o2SaturationLt90, setO2SaturationLt90] = useState(false);

  const res = calculatePesi({
    ageYears,
    maleSex,
    cancer,
    heartFailure,
    chronicLungDisease,
    heartRateGte110,
    sbpLt100,
    respiratoryRateGte30,
    temperatureLt36,
    alteredMentalStatus,
    o2SaturationLt90,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-cyan-400" /> PESI (Pulmonary Embolism Severity Index)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Estratificación de mortalidad a 30 días en tromboembolismo pulmonar agudo.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400">Edad del paciente (años)</label>
          <input type="number" value={ageYears} onChange={(e) => setAgeYears(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        </div>
        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-200">
            <input type="checkbox" checked={maleSex} onChange={(e) => setMaleSex(e.target.checked)} className="rounded text-cyan-500" />
            Sexo Masculino (+10 pts)
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={cancer} onChange={(e) => setCancer(e.target.checked)} className="rounded text-cyan-500" /> Cáncer activo (+30)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={heartFailure} onChange={(e) => setHeartFailure(e.target.checked)} className="rounded text-cyan-500" /> Insuficiencia cardíaca crónica (+10)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={chronicLungDisease} onChange={(e) => setChronicLungDisease(e.target.checked)} className="rounded text-cyan-500" /> Enfermedad pulmonar crónica (+10)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={heartRateGte110} onChange={(e) => setHeartRateGte110(e.target.checked)} className="rounded text-cyan-500" /> FC ≥ 110 lpm (+20)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={sbpLt100} onChange={(e) => setSbpLt100(e.target.checked)} className="rounded text-cyan-500" /> PAS &lt; 100 mmHg (+30)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={respiratoryRateGte30} onChange={(e) => setRespiratoryRateGte30(e.target.checked)} className="rounded text-cyan-500" /> FR ≥ 30 rpm (+20)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={temperatureLt36} onChange={(e) => setTemperatureLt36(e.target.checked)} className="rounded text-cyan-500" /> Temperatura &lt; 36.0 °C (+20)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={alteredMentalStatus} onChange={(e) => setAlteredMentalStatus(e.target.checked)} className="rounded text-cyan-500" /> Desorientación / estupor (+60)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl sm:col-span-2"><input type="checkbox" checked={o2SaturationLt90} onChange={(e) => setO2SaturationLt90(e.target.checked)} className="rounded text-cyan-500" /> Saturación O2 &lt; 90% (+20)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje PESI Total</span>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono">{res.score} pts</div>
          <p className="text-xs text-slate-300 mt-1">{res.classLevel} • Mortalidad a 30 días: {res.mortality30Days}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-cyan-500/20 text-cyan-300">
          {res.riskCategory} Riesgo
        </span>
      </div>
    </div>
  );
};

export const SpesiCalculator: React.FC = () => {
  const [ageGt80, setAgeGt80] = useState(false);
  const [cancer, setCancer] = useState(false);
  const [chronicCardiopulmonaryDisease, setChronicCardiopulmonaryDisease] = useState(false);
  const [heartRateGte110, setHeartRateGte110] = useState(false);
  const [sbpLt100, setSbpLt100] = useState(false);
  const [o2SatLt90, setO2SatLt90] = useState(false);

  const res = calculateSpesi({
    ageGt80,
    cancer,
    chronicCardiopulmonaryDisease,
    heartRateGte110,
    sbpLt100,
    o2SatLt90,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-cyan-400" /> sPESI (PESI Simplificado para TEP)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Versión simplificada de decisión rápida en urgencias.</p>
      </div>

      <div className="space-y-2 text-xs">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={ageGt80} onChange={(e) => setAgeGt80(e.target.checked)} className="rounded text-cyan-500" />
          Edad &gt; 80 años (+1)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={cancer} onChange={(e) => setCancer(e.target.checked)} className="rounded text-cyan-500" />
          Cáncer activo (+1)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={chronicCardiopulmonaryDisease} onChange={(e) => setChronicCardiopulmonaryDisease(e.target.checked)} className="rounded text-cyan-500" />
          Enfermedad cardiopulmonar crónica (+1)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={heartRateGte110} onChange={(e) => setHeartRateGte110(e.target.checked)} className="rounded text-cyan-500" />
          Frecuencia cardíaca ≥ 110 lpm (+1)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={sbpLt100} onChange={(e) => setSbpLt100(e.target.checked)} className="rounded text-cyan-500" />
          Presión arterial sistólica &lt; 100 mmHg (+1)
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
          <input type="checkbox" checked={o2SatLt90} onChange={(e) => setO2SatLt90(e.target.checked)} className="rounded text-cyan-500" />
          Saturación arterial de O2 &lt; 90% (+1)
        </label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje sPESI</span>
          <div className="text-3xl font-extrabold text-white font-mono">{res.score} pts</div>
          <p className="text-xs text-cyan-400 mt-1">{res.interpretation}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-bold rounded-lg ${res.score === 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
          {res.riskCategory}
        </span>
      </div>
    </div>
  );
};

export const PercRuleTool: React.FC = () => {
  const [ageGte50, setAgeGte50] = useState(false);
  const [heartRateGte100, setHeartRateGte100] = useState(false);
  const [pulseOximetryLt95, setPulseOximetryLt95] = useState(false);
  const [unilateralLegSwelling, setUnilateralLegSwelling] = useState(false);
  const [hemoptysis, setHemoptysis] = useState(false);
  const [recentTraumaOrSurgeryPast4Weeks, setRecentTraumaOrSurgeryPast4Weeks] = useState(false);
  const [priorDvtOrPe, setPriorDvtOrPe] = useState(false);
  const [hormoneUse, setHormoneUse] = useState(false);

  const res = evaluatePercRule({
    ageGte50,
    heartRateGte100,
    pulseOximetryLt95,
    unilateralLegSwelling,
    hemoptysis,
    recentTraumaOrSurgeryPast4Weeks,
    priorDvtOrPe,
    hormoneUse,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-emerald-400" /> Regla PERC (Exclusión de Tromboembolismo Pulmonar)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Exclusión segura de TEP sin requerir dímero D ni imagen en pacientes con baja sospecha.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={ageGte50} onChange={(e) => setAgeGte50(e.target.checked)} className="rounded text-emerald-500" /> Edad ≥ 50 años</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={heartRateGte100} onChange={(e) => setHeartRateGte100(e.target.checked)} className="rounded text-emerald-500" /> FC ≥ 100 lpm</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={pulseOximetryLt95} onChange={(e) => setPulseOximetryLt95(e.target.checked)} className="rounded text-emerald-500" /> SatO2 &lt; 95% al aire ambiente</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={unilateralLegSwelling} onChange={(e) => setUnilateralLegSwelling(e.target.checked)} className="rounded text-emerald-500" /> Edema unilateral de extremidad</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={hemoptysis} onChange={(e) => setHemoptysis(e.target.checked)} className="rounded text-emerald-500" /> Hemoptisis</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={recentTraumaOrSurgeryPast4Weeks} onChange={(e) => setRecentTraumaOrSurgeryPast4Weeks(e.target.checked)} className="rounded text-emerald-500" /> Cirugía o traumatismo en &lt; 4 semanas</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={priorDvtOrPe} onChange={(e) => setPriorDvtOrPe(e.target.checked)} className="rounded text-emerald-500" /> Antecedente de TVP o TEP previo</label>
        <label className="flex items-center gap-2 p-3 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={hormoneUse} onChange={(e) => setHormoneUse(e.target.checked)} className="rounded text-emerald-500" /> Uso de estrógenos exógenos / anticonceptivos</label>
      </div>

      <div className={`p-4 rounded-xl border ${res.canRuleOutPeWithoutTesting ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200' : 'bg-slate-950 border-slate-800 text-slate-300'}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase">Criterios positivos: {res.criteriaCount}</span>
          <span className="font-bold text-sm">{res.canRuleOutPeWithoutTesting ? 'TEP EXCLUIDO (PERC (-))' : 'PERC NO EXCLUYENTE'}</span>
        </div>
        <p className="text-xs mt-2 leading-relaxed">{res.interpretation}</p>
      </div>
    </div>
  );
};

export const DaptScoreCalculator: React.FC = () => {
  const [ageYears, setAgeYears] = useState(62);
  const [cigaretteSmoker, setCigaretteSmoker] = useState(true);
  const [diabetesMellitus, setDiabetesMellitus] = useState(false);
  const [miAtPresentation, setMiAtPresentation] = useState(true);
  const [priorPciOrPriorMi, setPriorPciOrPriorMi] = useState(false);
  const [stentDiameterLt3mm, setStentDiameterLt3mm] = useState(false);
  const [paclitaxelElutingStent, setPaclitaxelElutingStent] = useState(false);
  const [chfOrLvefLt30, setChfOrLvefLt30] = useState(false);
  const [saphenousVeinGraftPci, setSaphenousVeinGraftPci] = useState(false);

  const res = calculateDaptScore({
    ageYears,
    cigaretteSmoker,
    diabetesMellitus,
    miAtPresentation,
    priorPciOrPriorMi,
    stentDiameterLt3mm,
    paclitaxelElutingStent,
    chfOrLvefLt30,
    saphenousVeinGraftPci,
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" /> DAPT Score (Duración de Terapia Antiplaquetaria Dual)
        </h3>
        <p className="text-xs text-slate-400 mt-1">Decisión de extensión de DAPT más allá de 12 meses tras intervencionismo coronario.</p>
      </div>

      <div>
        <label className="text-xs text-slate-400">Edad del paciente (años)</label>
        <input type="number" value={ageYears} onChange={(e) => setAgeYears(Number(e.target.value))} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm" />
        <p className="text-[11px] text-slate-500 mt-0.5">&lt; 65 (0 pts), 65-74 (-1 pt), ≥ 75 (-2 pts)</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={cigaretteSmoker} onChange={(e) => setCigaretteSmoker(e.target.checked)} className="rounded text-amber-500" /> Tabaquismo activo (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={diabetesMellitus} onChange={(e) => setDiabetesMellitus(e.target.checked)} className="rounded text-amber-500" /> Diabetes Mellitus (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={miAtPresentation} onChange={(e) => setMiAtPresentation(e.target.checked)} className="rounded text-amber-500" /> IAM en la presentación clínica (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={priorPciOrPriorMi} onChange={(e) => setPriorPciOrPriorMi(e.target.checked)} className="rounded text-amber-500" /> Angioplastia previa o IAM previo (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={stentDiameterLt3mm} onChange={(e) => setStentDiameterLt3mm(e.target.checked)} className="rounded text-amber-500" /> Diámetro del stent &lt; 3 mm (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={paclitaxelElutingStent} onChange={(e) => setPaclitaxelElutingStent(e.target.checked)} className="rounded text-amber-500" /> Stent liberador de paclitaxel (+1)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={chfOrLvefLt30} onChange={(e) => setChfOrLvefLt30(e.target.checked)} className="rounded text-amber-500" /> Insuficiencia cardíaca o FEVI &lt; 30% (+2)</label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-950 border border-slate-800 rounded-xl"><input type="checkbox" checked={saphenousVeinGraftPci} onChange={(e) => setSaphenousVeinGraftPci(e.target.checked)} className="rounded text-amber-500" /> ICP sobre injerto de vena safena (+2)</label>
      </div>

      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Puntaje DAPT</span>
          <div className="text-3xl font-extrabold text-amber-400 font-mono">{res.score} pts</div>
          <p className="text-xs text-slate-300 mt-1">{res.interpretation}</p>
        </div>
        <span className="px-3 py-1 text-xs font-bold rounded-lg bg-amber-500/20 text-amber-300">
          {res.recommendation}
        </span>
      </div>
    </div>
  );
};
