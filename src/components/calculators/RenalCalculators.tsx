import React, { useState } from 'react';
import { calculateCockcroftGault, calculateCKDEPI2021, calculateBedsideSchwartz, calculateFENa, calculateFEUrea, calculateFreeWaterDeficit } from '../../calculators/renal';
import { Activity, AlertCircle, CheckCircle2, Droplets, Info } from 'lucide-react';

export const CKDEPICalculator: React.FC = () => {
  const [serumCreatinine, setSerumCreatinine] = useState<number>(1.1);
  const [age, setAge] = useState<number>(55);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateCKDEPI2021(serumCreatinine, age, gender);

  const getKDIGOColor = (risk?: string) => {
    switch (risk) {
      case 'normal': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'low': return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
      case 'moderate': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'high':
      case 'critical': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default: return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <div id="ckd-epi-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-400" />
            Tasa de Filtrado Glomerular CKD-EPI 2021 (Sin Raza)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ecuación recomendada por las guías internacionales KDIGO 2021 para el diagnóstico y estadificación de la ERC.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Creatinina Sérica (mg/dL)
            </label>
            <input
              type="number"
              value={serumCreatinine || ''}
              onChange={(e) => setSerumCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="1.1"
              step="0.05"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Edad (Años)
              </label>
              <input
                type="number"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="55"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Sexo Biológico
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-teal-500 focus:outline-none"
              >
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Filtrado Glomerular Estimado (eGFR)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-sm font-semibold ${getKDIGOColor(result.riskLevel)}`}>
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Manejo KDIGO sugerido:</span>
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

export const CockcroftGaultCalculator: React.FC = () => {
  const [serumCreatinine, setSerumCreatinine] = useState<number>(1.2);
  const [age, setAge] = useState<number>(65);
  const [weight, setWeight] = useState<number>(75);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateCockcroftGault(age, weight, serumCreatinine, gender);

  return (
    <div id="cockcroft-gault-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Aclaramiento de Creatinina (Cockcroft-Gault)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ecuación estándar para dosificación y ajuste posológico de fármacos de excreción renal (FDA/EMA).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Creatinina Sérica (mg/dL)
            </label>
            <input
              type="number"
              value={serumCreatinine || ''}
              onChange={(e) => setSerumCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="1.2"
              step="0.05"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Edad (Años)
              </label>
              <input
                type="number"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
                placeholder="65"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Peso (kg)
              </label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
                placeholder="75"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sexo Biológico
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as 'male' | 'female')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="male">Masculino</option>
              <option value="female">Femenino (factor 0.85)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Aclaramiento de Creatinina Calculado (CrCl)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-400">Guía de ajuste posológico:</span>
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                  {rec}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const FENaCalculator: React.FC = () => {
  const [urineSodium, setUrineSodium] = useState<number>(15);
  const [serumSodium, setSerumSodium] = useState<number>(140);
  const [urineCreatinine, setUrineCreatinine] = useState<number>(90);
  const [serumCreatinine, setSerumCreatinine] = useState<number>(2.5);

  const result = calculateFENa(urineSodium, serumSodium, urineCreatinine, serumCreatinine);

  return (
    <div id="fena-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Fracción Excretada de Sodio (FENa)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Diferenciación diagnóstica entre lesión renal aguda prerrenal y necrosis tubular aguda (NTA).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sodio Urinario (mEq/L)
            </label>
            <input
              type="number"
              value={urineSodium || ''}
              onChange={(e) => setUrineSodium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="15"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sodio Sérico (mEq/L)
            </label>
            <input
              type="number"
              value={serumSodium || ''}
              onChange={(e) => setSerumSodium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="140"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Creatinina Urinaria (mg/dL)
            </label>
            <input
              type="number"
              value={urineCreatinine || ''}
              onChange={(e) => setUrineCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="90"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Creatinina Sérica (mg/dL)
            </label>
            <input
              type="number"
              value={serumCreatinine || ''}
              onChange={(e) => setSerumCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="2.5"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              FENa Calculada
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-emerald-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>FENa &lt; 1%:</strong> Sugestivo de etiología prerrenal (túbulos ávidos de sodio y agua).</p>
            <p>• <strong>FENa &gt; 2%:</strong> Sugestivo de necrosis tubular aguda intrínseca (daño tubular).</p>
            <p>• <em>Nota: Si el paciente recibe diuréticos, calcule preferentemente la FEUrea.</em></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SchwartzPediatricCalculator: React.FC = () => {
  const [height, setHeight] = useState<number>(110);
  const [serumCreatinine, setSerumCreatinine] = useState<number>(0.6);

  const result = calculateBedsideSchwartz(height, serumCreatinine);

  return (
    <div id="schwartz-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            TFG Pediátrica Bedside Schwartz (2009)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ecuación actualizada Bedside Schwartz (k = 0.413) para estimar el filtrado glomerular en niños (1 a 18 años).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Talla / Altura (cm)</label>
            <input
              type="number"
              value={height || ''}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="110"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Creatinina Sérica (mg/dL)</label>
            <input
              type="number"
              value={serumCreatinine || ''}
              onChange={(e) => setSerumCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="0.6"
              step="0.05"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              TFG Pediátrica Estimada
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">
                {result.formattedValue}
              </span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono text-cyan-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const FEUreaCalculator: React.FC = () => {
  const [urineUrea, setUrineUrea] = useState<number>(450);
  const [serumUrea, setSerumUrea] = useState<number>(85);
  const [urineCreatinine, setUrineCreatinine] = useState<number>(90);
  const [serumCreatinine, setSerumCreatinine] = useState<number>(2.5);

  const result = calculateFEUrea(urineUrea, serumUrea, urineCreatinine, serumCreatinine);

  return (
    <div id="feurea-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-400" />
            Fracción Excretada de Urea (FEUrea)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Diferenciación de fracaso renal agudo prerrenal vs intrínseco, especialmente útil en pacientes tratados con diuréticos.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Urea Urinaria (mg/dL)</label>
            <input
              type="number"
              value={urineUrea || ''}
              onChange={(e) => setUrineUrea(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Urea Sérica (mg/dL)</label>
            <input
              type="number"
              value={serumUrea || ''}
              onChange={(e) => setSerumUrea(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Creatinina Urinaria (mg/dL)</label>
            <input
              type="number"
              value={urineCreatinine || ''}
              onChange={(e) => setUrineCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Creatinina Sérica (mg/dL)</label>
            <input
              type="number"
              value={serumCreatinine || ''}
              onChange={(e) => setSerumCreatinine(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              FEUrea Calculada
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.formattedValue}</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>FEUrea &lt; 35%:</strong> Sugestivo de etiología prerrenal (conserva validez bajo efecto de diuréticos de asa).</p>
            <p>• <strong>FEUrea ≥ 35%:</strong> Compatible con necrosis tubular aguda o patología intrínseca.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const FreeWaterDeficitCalculator: React.FC = () => {
  const [sodium, setSodium] = useState<number>(158);
  const [weight, setWeight] = useState<number>(70);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [ageCat, setAgeCat] = useState<'adult' | 'elderly'>('adult');
  const [targetSodium, setTargetSodium] = useState<number>(140);

  const result = calculateFreeWaterDeficit(sodium, weight, sex, ageCat, targetSodium);

  return (
    <div id="free-water-deficit-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Droplets className="w-5 h-5 text-rose-400" />
            Déficit de Agua Libre en Hipernatremia
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo de volumen de agua libre requerido para corregir hipernatremia: ACT × ((Na / Na_objetivo) - 1).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Na⁺ Sérico Actual (mEq/L)</label>
              <input
                type="number"
                value={sodium || ''}
                onChange={(e) => setSodium(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-rose-500 focus:outline-none"
                placeholder="158"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Peso Corporal (kg)</label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-rose-500 focus:outline-none"
                placeholder="70"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Sexo Biológico</label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value as 'male' | 'female')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-rose-500 focus:outline-none"
              >
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Grupo Etario</label>
              <select
                value={ageCat}
                onChange={(e) => setAgeCat(e.target.value as 'adult' | 'elderly')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-rose-500 focus:outline-none"
              >
                <option value="adult">Adulto</option>
                <option value="elderly">Adulto Mayor (&gt; 65 años)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Na⁺ Objetivo Deseado (mEq/L)</label>
            <input
              type="number"
              value={targetSodium || ''}
              onChange={(e) => setTargetSodium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-rose-500 focus:outline-none"
              placeholder="140"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Déficit Total de Agua Libre
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.formattedValue}</span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 font-semibold">{sec.label}: </span>
                  <span className="text-slate-200">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

