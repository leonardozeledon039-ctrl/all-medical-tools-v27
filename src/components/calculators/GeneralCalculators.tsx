import React, { useState } from 'react';
import { calculateBMI, calculateIdealBodyWeight, calculateBSA, calculateBMRandTDEE, calculateEnergyExpenditure, calculateWaistToHipRatio } from '../../calculators/anthropometry';
import { Activity, CheckCircle2, AlertCircle, Info, RefreshCw } from 'lucide-react';

export const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(175);
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateBMI(weight, height, age, gender);

  const getBadgeColor = (risk?: string) => {
    switch (risk) {
      case 'low': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'normal': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'moderate': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'high':
      case 'critical': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default: return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
    }
  };

  return (
    <div id="bmi-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-400" />
            Índice de Masa Corporal (IMC / BMI)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Clasificación del estado nutricional según los criterios estándar de la OMS.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Peso Corporal (kg)
            </label>
            <input
              type="number"
              id="input-bmi-weight"
              value={weight || ''}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="Ej. 70"
              step="0.1"
              min="1"
              max="400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Talla / Altura (cm)
            </label>
            <input
              type="number"
              id="input-bmi-height"
              value={height || ''}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="Ej. 175"
              step="0.5"
              min="30"
              max="260"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Edad (Años)
              </label>
              <input
                type="number"
                id="input-bmi-age"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="30"
                min="1"
                max="120"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Sexo Biológico
              </label>
              <select
                id="input-bmi-gender"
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

        {/* Live Calculation Output Card */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Resultado Clínico
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-teal-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>

            <div className={`mt-3 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-block ${getBadgeColor(result.riskLevel)}`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && result.secondaryValues.length > 0 && (
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <span className="text-xs font-semibold text-slate-400">Rangos de Referencia OMS:</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="flex justify-between bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}:</span>
                    <span className="font-mono font-medium text-slate-200">{sec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const IdealWeightCalculator: React.FC = () => {
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(85);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = calculateIdealBodyWeight(height, gender, weight);

  return (
    <div id="ideal-weight-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Peso Corporal Ideal (IBW) y Peso Ajustado (ABW)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ecuaciones de Devine, Robinson, Hamwi y Miller para ajuste de fármacos y ventilación mecánica.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Talla / Altura (cm)
            </label>
            <input
              type="number"
              id="input-ibw-height"
              value={height || ''}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="170"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Peso Real Actual (kg) — Opcional para Peso Ajustado
            </label>
            <input
              type="number"
              id="input-ibw-actual-weight"
              value={weight || ''}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="85"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sexo Biológico
            </label>
            <select
              id="input-ibw-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as 'male' | 'female')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Peso Ideal (Fórmula Devine Estándar)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-cyan-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400">Comparativa de Fórmulas:</span>
              <div className="space-y-1.5 text-xs">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}</span>
                    <span className="font-mono font-semibold text-cyan-300">{sec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BSACalculator: React.FC = () => {
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);

  const result = calculateBSA(height, weight);

  return (
    <div id="bsa-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Superficie Corporal (BSA - Body Surface Area)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo mediante Mosteller (estándar), DuBois & DuBois y Haycock para quimioterapia y hemodinámica.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Talla / Altura (cm)
            </label>
            <input
              type="number"
              id="input-bsa-height"
              value={height || ''}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="170"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Peso (kg)
            </label>
            <input
              type="number"
              id="input-bsa-weight"
              value={weight || ''}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="70"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Superficie Corporal Total (Mosteller)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400">Fórmulas comparativas:</span>
              <div className="space-y-1.5 text-xs">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}</span>
                    <span className="font-mono font-semibold text-emerald-300">{sec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const IBWCalculator = IdealWeightCalculator;

export const BMRandTDEECalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(75);
  const [height, setHeight] = useState<number>(175);
  const [age, setAge] = useState<number>(35);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [activityFactor, setActivityFactor] = useState<number>(1.375);

  const result = calculateEnergyExpenditure(weight, height, age, sex, activityFactor);

  return (
    <div id="bmr-tdee-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-400" />
            Gasto Energético Basal y Total (TMB / TDEE)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ecuaciones de Mifflin-St Jeor y Harris-Benedict revisada con factor de actividad física diaria.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Peso (kg)
              </label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="75"
                step="0.5"
                min="10"
                max="300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Altura (cm)
              </label>
              <input
                type="number"
                value={height || ''}
                onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="175"
                step="0.5"
                min="50"
                max="250"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Edad (años)
              </label>
              <input
                type="number"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="35"
                min="1"
                max="120"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Sexo Biológico
              </label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value as 'male' | 'female')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
              >
                <option value="male">Masculino</option>
                <option value="female">Femenino</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Nivel de Actividad Física
            </label>
            <select
              value={activityFactor}
              onChange={(e) => setActivityFactor(parseFloat(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none text-xs sm:text-sm"
            >
              <option value="1.2">Sedentario (poco o nada de ejercicio) - x1.2</option>
              <option value="1.375">Ligero (ejercicio 1-3 días/semana) - x1.375</option>
              <option value="1.55">Moderado (ejercicio 3-5 días/semana) - x1.55</option>
              <option value="1.725">Intenso (ejercicio 6-7 días/semana) - x1.725</option>
              <option value="1.9">Muy Intenso / Atleta profesional - x1.9</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Tasa Metabólica Basal (Mifflin-St Jeor)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400">Requerimientos Energéticos Estimados:</span>
              <div className="space-y-1.5 text-xs">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}</span>
                    <span className="font-mono font-semibold text-amber-300">{sec.value} {sec.unit || ''}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const WaistToHipCalculator: React.FC = () => {
  const [waist, setWaist] = useState<number>(88);
  const [hip, setHip] = useState<number>(100);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const result = calculateWaistToHipRatio(waist, hip, sex);

  return (
    <div id="waist-hip-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Índice Cintura-Cadera (ICC / Waist-to-Hip Ratio)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Marcador antropométrico de distribución de grasa visceral y riesgo cardiovascular según la OMS.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Circunferencia de Cintura (cm)
            </label>
            <input
              type="number"
              value={waist || ''}
              onChange={(e) => setWaist(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="88"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Circunferencia de Cadera (cm)
            </label>
            <input
              type="number"
              value={hip || ''}
              onChange={(e) => setHip(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="100"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sexo Biológico
            </label>
            <select
              value={sex}
              onChange={(e) => setSex(e.target.value as 'male' | 'female')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="male">Masculino (Corte OMS: &lt; 0.90)</option>
              <option value="female">Femenino (Corte OMS: &lt; 0.85)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Índice Cintura-Cadera
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400">
                {result.formattedValue}
              </span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-400">Pautas diagnósticas:</span>
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-medium text-emerald-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


