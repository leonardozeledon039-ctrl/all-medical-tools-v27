import React, { useState } from 'react';
import { calculateCHA2DS2VASc, calculateHASBLED, calculateQTc, calculateMAP, calculateShockIndex } from '../../calculators/cardiology';
import { HeartPulse, ShieldAlert, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const CHA2DS2VAScCalculator: React.FC = () => {
  const [congestiveHeartFailure, setCongestiveHeartFailure] = useState(false);
  const [hypertension, setHypertension] = useState(false);
  const [age, setAge] = useState<number>(68);
  const [diabetes, setDiabetes] = useState(false);
  const [priorStrokeTIA, setPriorStrokeTIA] = useState(false);
  const [vascularDisease, setVascularDisease] = useState(false);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateCHA2DS2VASc({
    congestiveHeartFailure,
    hypertension,
    age,
    diabetes,
    priorStrokeTIA,
    vascularDisease,
    gender
  });

  const getRiskColor = (risk?: string) => {
    switch (risk) {
      case 'low': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'moderate': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'high':
      case 'critical': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default: return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
    }
  };

  return (
    <div id="cha2ds2-vasc-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-rose-400" />
            Score CHA₂DS₂-VASc (Fibrilación Auricular)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Estratificación de riesgo tromboembólico e indicación de anticoagulación según guías ESC/AHA.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Checkbox Inputs */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Edad del Paciente
              </label>
              <input
                type="number"
                id="cha-age"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono focus:border-rose-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Sexo Biológico
              </label>
              <select
                id="cha-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:border-rose-500 focus:outline-none"
              >
                <option value="male">Varón (0 pts)</option>
                <option value="female">Mujer (+1 pt)</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <input
              type="checkbox"
              id="cha-chf"
              checked={congestiveHeartFailure}
              onChange={(e) => setCongestiveHeartFailure(e.target.checked)}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500"
            />
            <span className="text-sm text-slate-200">
              <strong>C:</strong> Insuficiencia cardíaca congestiva o FEVI ≤ 40% (+1)
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <input
              type="checkbox"
              id="cha-htn"
              checked={hypertension}
              onChange={(e) => setHypertension(e.target.checked)}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500"
            />
            <span className="text-sm text-slate-200">
              <strong>H:</strong> Hipertensión arterial en tratamiento o PAS ≥140 (+1)
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <input
              type="checkbox"
              id="cha-dm"
              checked={diabetes}
              onChange={(e) => setDiabetes(e.target.checked)}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500"
            />
            <span className="text-sm text-slate-200">
              <strong>D:</strong> Diabetes mellitus (tipo 1 o tipo 2) (+1)
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <input
              type="checkbox"
              id="cha-stroke"
              checked={priorStrokeTIA}
              onChange={(e) => setPriorStrokeTIA(e.target.checked)}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500"
            />
            <span className="text-sm text-slate-200">
              <strong>S₂:</strong> Antecedente de ACV, AIT o tromboembolismo previo (+2)
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <input
              type="checkbox"
              id="cha-vasc"
              checked={vascularDisease}
              onChange={(e) => setVascularDisease(e.target.checked)}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500"
            />
            <span className="text-sm text-slate-200">
              <strong>V:</strong> Enfermedad vascular previa (IAM, EAP, placa aórtica) (+1)
            </span>
          </label>
        </div>

        {/* Live Result card */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Puntuación CHA₂DS₂-VASc
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">
                {result.value}
              </span>
              <span className="text-sm font-mono text-slate-400">puntos</span>
            </div>

            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-sm font-semibold ${getRiskColor(result.riskLevel)}`}>
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && result.recommendations.length > 0 && (
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Recomendación Guías ESC 2020:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.secondaryValues && (
            <div className="pt-2 border-t border-slate-800 space-y-1 text-xs">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between text-slate-400">
                  <span>{sec.label}:</span>
                  <span className="font-mono font-medium text-slate-200">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const HASBLEDCalculator: React.FC = () => {
  const [uncontrolledHypertension, setUncontrolledHypertension] = useState(false);
  const [renalDisease, setRenalDisease] = useState(false);
  const [liverDisease, setLiverDisease] = useState(false);
  const [strokeHistory, setStrokeHistory] = useState(false);
  const [priorBleeding, setPriorBleeding] = useState(false);
  const [labileINR, setLabileINR] = useState(false);
  const [ageOver65, setAgeOver65] = useState(true);
  const [medicationPredisposing, setMedicationPredisposing] = useState(false);
  const [alcoholExcess, setAlcoholExcess] = useState(false);

  const result = calculateHASBLED({
    uncontrolledHypertension,
    renalDisease,
    liverDisease,
    strokeHistory,
    priorBleeding,
    labileINR,
    ageOver65,
    medicationPredisposing,
    alcoholExcess
  });

  return (
    <div id="has-bled-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            Score HAS-BLED (Riesgo de Sangrado)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Evaluación del riesgo de hemorragia mayor en pacientes bajo tratamiento anticoagulante.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={uncontrolledHypertension} onChange={(e) => setUncontrolledHypertension(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>H:</strong> Hipertensión no controlada (PAS &gt; 160 mmHg) (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={renalDisease} onChange={(e) => setRenalDisease(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>A (Renal):</strong> Diálisis, trasplante o Creatinina ≥ 2.26 mg/dL (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={liverDisease} onChange={(e) => setLiverDisease(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>A (Hepático):</strong> Cirrosis o Bilirrubina &gt;2x / Transaminasas &gt;3x (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={strokeHistory} onChange={(e) => setStrokeHistory(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>S:</strong> Antecedente de accidente cerebrovascular (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={priorBleeding} onChange={(e) => setPriorBleeding(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>B:</strong> Sangrado mayor previo o diátesis hemorrágica (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={labileINR} onChange={(e) => setLabileINR(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>L:</strong> INR lábil o tiempo en rango terapéutico &lt; 60% (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={ageOver65} onChange={(e) => setAgeOver65(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>E:</strong> Edad &gt; 65 años (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={medicationPredisposing} onChange={(e) => setMedicationPredisposing(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>D (Fármacos):</strong> Uso concomitante de AINEs o antiagregantes (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={alcoholExcess} onChange={(e) => setAlcoholExcess(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>D (Alcohol):</strong> Consumo excesivo (≥ 8 bebidas semanales) (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Puntuación HAS-BLED
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos (máx 9)</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Conducta Clínica:</span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const QTcCalculator: React.FC = () => {
  const [qtMs, setQtMs] = useState<number>(420);
  const [heartRateBpm, setHeartRateBpm] = useState<number>(75);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateQTc(qtMs, heartRateBpm, gender);

  return (
    <div id="qtc-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-400" />
            Intervalo QT Corregido (QTc)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo multiecuación: Bazett, Fridericia, Framingham y Hodges para detección de QT prolongado.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Intervalo QT Medido en ECG (milisegundos)
            </label>
            <input
              type="number"
              value={qtMs || ''}
              onChange={(e) => setQtMs(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="Ej. 420"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Frecuencia Cardíaca (lpm)
            </label>
            <input
              type="number"
              value={heartRateBpm || ''}
              onChange={(e) => setHeartRateBpm(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="Ej. 75"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sexo del Paciente
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as 'male' | 'female')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-teal-500 focus:outline-none"
            >
              <option value="male">Masculino (Límite normal ≤ 450 ms)</option>
              <option value="female">Femenino (Límite normal ≤ 460 ms)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              QTc por Bazett (Estándar Clínico)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
              <span className="font-semibold text-slate-400">Comparativa con otras fórmulas:</span>
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-semibold text-teal-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const MAPCalculator: React.FC = () => {
  const [systolic, setSystolic] = useState<number>(120);
  const [diastolic, setDiastolic] = useState<number>(80);

  const result = calculateMAP(systolic, diastolic);

  return (
    <div id="map-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Presión Arterial Media (PAM / MAP)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Monitorización de la presión de perfusión tisular y presión de pulso en UCI y urgencias.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Presión Arterial Sistólica (PAS en mmHg)
            </label>
            <input
              type="number"
              value={systolic || ''}
              onChange={(e) => setSystolic(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="120"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Presión Arterial Diastólica (PAD en mmHg)
            </label>
            <input
              type="number"
              value={diastolic || ''}
              onChange={(e) => setDiastolic(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="80"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Presión Arterial Media (PAM)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-semibold text-cyan-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ShockIndexCalculator: React.FC = () => {
  const [heartRate, setHeartRate] = useState<number>(105);
  const [systolicBp, setSystolicBp] = useState<number>(95);

  const result = calculateShockIndex(heartRate, systolicBp);

  return (
    <div id="shock-index-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-rose-400" />
            Índice de Shock (Shock Index - SI)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cociente Frecuencia Cardíaca / Presión Arterial Sistólica para detección precoz de shock hipovolémico y sepsis oculta.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Frecuencia Cardíaca (lpm)
            </label>
            <input
              type="number"
              value={heartRate || ''}
              onChange={(e) => setHeartRate(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-rose-500 focus:outline-none"
              placeholder="105"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Presión Arterial Sistólica - PAS (mmHg)
            </label>
            <input
              type="number"
              value={systolicBp || ''}
              onChange={(e) => setSystolicBp(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-rose-500 focus:outline-none"
              placeholder="95"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Índice de Shock (FC / PAS)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.formattedValue}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-1 text-xs text-slate-400">
            <p>• <strong>0.5 - 0.7:</strong> Rango normal fisiológico.</p>
            <p>• <strong>0.7 - 0.9:</strong> Límite alto / Sospecha de compensación simpática.</p>
            <p>• <strong>≥ 0.9:</strong> Sugestivo de inestabilidad hemodinámica e hipoperfusión tisular.</p>
            <p>• <strong>≥ 1.0:</strong> Alto riesgo de shock franco, transfusión masiva y mortalidad.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

