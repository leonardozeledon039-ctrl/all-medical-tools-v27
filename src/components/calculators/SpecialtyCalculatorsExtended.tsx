import React, { useState } from 'react';
import { calculateChildPugh, calculateMELDNa, calculateFIB4, calculateAlvarado, calculateGlasgowBlatchford } from '../../calculators/hepatology';
import { calculateWellsDVT } from '../../calculators/coagulation';
import { calculateRCRI, calculateSTOPBANG } from '../../calculators/perioperative';
import { calculatePHQ9, calculateGAD7 } from '../../calculators/psychiatry';
import { calculateApgar, calculateSilvermanAndersen, calculatePediatricWeightBasedDose } from '../../calculators/pediatrics';
import { calculateGestationalAgeByLMP, calculateBishopScore } from '../../calculators/obstetrics';
import { calculatePediatricDoseByWeight, calculateIVInfusionRate, convertCorticosteroids } from '../../calculators/pharmacology';
import { Activity, ShieldAlert, CheckCircle2, HeartPulse, Brain, Baby, Stethoscope, Pill, Syringe, Sparkles, Scale } from 'lucide-react';

// ==========================================
// CHILD-PUGH
// ==========================================
export const ChildPughCalculator: React.FC = () => {
  const [totalBilirubin, setTotalBilirubin] = useState<number>(2.2);
  const [serumAlbumin, setSerumAlbumin] = useState<number>(3.1);
  const [inr, setInr] = useState<number>(1.8);
  const [ascites, setAscites] = useState<'none' | 'slight_controlled' | 'moderate_refractory'>('slight_controlled');
  const [encephalopathy, setEncephalopathy] = useState<'none' | 'grade_1_2' | 'grade_3_4'>('none');

  const result = calculateChildPugh({
    totalBilirubin,
    serumAlbumin,
    inr,
    ascites,
    encephalopathy
  });

  return (
    <div id="child-pugh-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          Clasificación de Child-Pugh para Cirrosis Hepática
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estadificación de severidad y supervivencia a 1 y 2 años (Clases A, B y C).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Bilirrubina Total (mg/dL)</label>
            <input type="number" value={totalBilirubin} onChange={(e) => setTotalBilirubin(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Albúmina Sérica (g/dL)</label>
            <input type="number" value={serumAlbumin} onChange={(e) => setSerumAlbumin(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">INR (Tiempo de Protrombina)</label>
            <input type="number" value={inr} onChange={(e) => setInr(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Ascitis</label>
            <select value={ascites} onChange={(e) => setAscites(e.target.value as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white">
              <option value="none">Ausente (1 punto)</option>
              <option value="slight_controlled">Leve / Controlada con diuréticos (2 puntos)</option>
              <option value="moderate_refractory">Moderada / Refractaria (3 puntos)</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Encefalopatía Hepática</label>
            <select value={encephalopathy} onChange={(e) => setEncephalopathy(e.target.value as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white">
              <option value="none">Ausente (1 punto)</option>
              <option value="grade_1_2">Grado I - II (2 puntos)</option>
              <option value="grade_3_4">Grado III - IV (3 puntos)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación y Clase</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos (Clase {result.formattedValue})</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-bold text-slate-300">Mortalidad estimada:</span>
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-amber-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MELD-NA
// ==========================================
export const MELDNaCalculator: React.FC = () => {
  const [bilirubin, setBilirubin] = useState<number>(2.5);
  const [inr, setInr] = useState<number>(1.6);
  const [creatinine, setCreatinine] = useState<number>(1.4);
  const [sodium, setSodium] = useState<number>(132);
  const [dialysis, setDialysis] = useState(false);

  const result = calculateMELDNa(bilirubin, inr, creatinine, sodium, dialysis);

  return (
    <div id="meld-na-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          Score MELD-Na (UNOS / OPTN Trasplante Hepático)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Predicción oficial de mortalidad a 90 días y priorización en lista de espera de trasplante hepático.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Bilirrubina (mg/dL)</label>
            <input type="number" value={bilirubin} onChange={(e) => setBilirubin(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">INR</label>
            <input type="number" value={inr} onChange={(e) => setInr(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Creatinina (mg/dL)</label>
            <input type="number" value={creatinine} onChange={(e) => setCreatinine(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" step="0.1" />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Sodio Sérico (mEq/L)</label>
            <input type="number" value={sodium} onChange={(e) => setSodium(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono" />
          </div>
          <div className="col-span-2 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={dialysis} onChange={(e) => setDialysis(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
              <span className="text-slate-200 text-xs">Diálisis al menos 2 veces en la última semana (Cr = 4.0)</span>
            </label>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score MELD-Na</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos (máx 40)</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-amber-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// PHQ-9 (DEPRESSION)
// ==========================================
export const PHQ9Calculator: React.FC = () => {
  const [answers, setAnswers] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0, 0]);

  const questions = [
    '1. Poco interés o placer en hacer las cosas',
    '2. Sentirse desanimado/a, deprimido/a o sin esperanza',
    '3. Problemas para dormir, permanecer dormido/a o dormir demasiado',
    '4. Sentirse cansado/a o con poca energía',
    '5. Poco apetito o comer en exceso',
    '6. Sentirse mal consigo mismo/a o que ha defraudado a su familia',
    '7. Dificultad para concentrarse en la lectura o televisión',
    '8. Moverse o hablar tan despacio que los demás lo notan, o inquietud motora',
    '9. Pensamientos de que estaría mejor muerto/a o de lastimarse'
  ];

  const handleAnswerChange = (index: number, val: number) => {
    const updated = [...answers];
    updated[index] = val;
    setAnswers(updated);
  };

  const result = calculatePHQ9(answers);

  return (
    <div id="phq9-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-teal-400" />
          Cuestionario PHQ-9 (Depresión Mayor)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Durante las últimas 2 semanas, ¿con qué frecuencia ha experimentado los siguientes problemas?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          {questions.map((q, idx) => (
            <div key={idx} className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1.5">
              <p className="text-xs sm:text-sm text-slate-200 font-medium">{q}</p>
              <div className="grid grid-cols-4 gap-1 text-[11px]">
                {['Nunca (0)', 'Varios días (1)', '> Mitad de días (2)', 'Casi diario (3)'].map((label, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => handleAnswerChange(idx, optIdx)}
                    className={`py-1 px-1.5 rounded-lg border text-center transition-colors ${
                      answers[idx] === optIdx 
                        ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 font-bold' 
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntaje Total PHQ-9</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold font-mono text-teal-400">{result.value}</span>
                <span className="text-sm font-mono text-slate-400">/ 27 puntos</span>
              </div>
              <div className="mt-3 px-3.5 py-2 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-200 text-sm font-semibold">
                {result.interpretation}
              </div>
            </div>

            {result.recommendations && (
              <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
                <span className="font-bold text-slate-300">Plan de tratamiento sugerido:</span>
                {result.recommendations.map((rec, idx) => (
                  <p key={idx} className="bg-slate-900/90 p-2 rounded-lg border border-slate-800">{rec}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// GESTATIONAL AGE BY LMP (OBSTETRICS)
// ==========================================
export const GestationalAgeCalculator: React.FC = () => {
  const [lmpDate, setLmpDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 140); // 20 weeks ago
    return d.toISOString().split('T')[0];
  });
  const [cycleDays, setCycleDays] = useState<number>(28);

  const result = calculateGestationalAgeByLMP(lmpDate, cycleDays);

  return (
    <div id="gestational-age-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Baby className="w-5 h-5 text-pink-400" />
          Edad Gestacional por FUM y Regla de Naegele
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Cálculo exacto de semanas de amenorrea y Fecha Probable de Parto (FPP).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Fecha de Última Menstruación (FUM)
            </label>
            <input
              type="date"
              value={lmpDate}
              onChange={(e) => setLmpDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-pink-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Duración Promedio del Ciclo (días)
            </label>
            <input
              type="number"
              value={cycleDays}
              onChange={(e) => setCycleDays(parseInt(e.target.value) || 28)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-pink-500 focus:outline-none"
              placeholder="28"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Edad Gestacional Actual
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-pink-400">
                {result.formattedValue}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}:</span>
                  <span className="font-mono font-bold text-pink-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// CORTICOSTEROID EQUIVALENCE CONVERTER
// ==========================================
export const CorticosteroidConverterView: React.FC = () => {
  const [dose, setDose] = useState<number>(20);
  const [source, setSource] = useState<'hydrocortisone' | 'prednisone' | 'methylprednisolone' | 'dexamethasone' | 'betamethasone' | 'deflazacort'>('prednisone');

  const result = convertCorticosteroids(dose, source);

  return (
    <div id="corticosteroid-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Pill className="w-5 h-5 text-emerald-400" />
          Conversor de Equivalencia de Corticosteroides
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Conversión de potencia antiinflamatoria relativa y dosis equivalentes entre corticoides sistémicos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Dosis a Convertir (mg)
            </label>
            <input
              type="number"
              value={dose || ''}
              onChange={(e) => setDose(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="20"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Corticosteroide de Origen
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="prednisone">Prednisona / Prednisolona</option>
              <option value="hydrocortisone">Hidrocortisona</option>
              <option value="methylprednisolone">Metilprednisolona</option>
              <option value="dexamethasone">Dexametasona</option>
              <option value="betamethasone">Betametasona</option>
              <option value="deflazacort">Deflazacort</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Dosis Equivalentes Antiinflamatorias
          </span>

          {result.secondaryValues && (
            <div className="space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-emerald-400 text-sm">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// FIB-4 (FIBROSIS HEPÁTICA NO INVASIVA)
// ==========================================
export const FIB4Calculator: React.FC = () => {
  const [age, setAge] = useState<number>(52);
  const [ast, setAst] = useState<number>(65);
  const [alt, setAlt] = useState<number>(55);
  const [platelets, setPlatelets] = useState<number>(180);

  const result = calculateFIB4(age, ast, alt, platelets);

  return (
    <div id="fib4-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          Índice FIB-4 (Fibrosis Hepática No Invasiva)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación de riesgo de fibrosis avanzada y cirrosis en esteatosis hepática metabólica (MASLD/NAFLD) y hepatitis víricas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Edad (Años)</label>
              <input
                type="number"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="52"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Plaquetas (10³/µL)</label>
              <input
                type="number"
                value={platelets || ''}
                onChange={(e) => setPlatelets(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="180"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">AST / GOT (U/L)</label>
              <input
                type="number"
                value={ast || ''}
                onChange={(e) => setAst(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="65"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">ALT / GPT (U/L)</label>
              <input
                type="number"
                value={alt || ''}
                onChange={(e) => setAlt(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="55"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación FIB-4</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.formattedValue}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-amber-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// GLASGOW-BLATCHFORD (GBS PARA HEMORRAGIA DIGESTIVA)
// ==========================================
export const GlasgowBlatchfordCalculator: React.FC = () => {
  const [bun, setBun] = useState<number>(25);
  const [hb, setHb] = useState<number>(11.5);
  const [sbp, setSbp] = useState<number>(105);
  const [pulse, setPulse] = useState<number>(95);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [melena, setMelena] = useState(true);
  const [syncope, setSyncope] = useState(false);
  const [liverDisease, setLiverDisease] = useState(false);
  const [heartFailure, setHeartFailure] = useState(false);

  const result = calculateGlasgowBlatchford(bun, hb, sbp, pulse, sex, melena, syncope, liverDisease, heartFailure);

  return (
    <div id="glasgow-blatchford-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-400" />
          Score de Glasgow-Blatchford (GBS para Hemorragia Digestiva Alta)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación previa a endoscopia para identificar pacientes con HDA de muy bajo riesgo aptos para manejo ambulatorio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">BUN (mg/dL)</label>
              <input type="number" value={bun || ''} onChange={(e) => setBun(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-white font-mono" placeholder="25" />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Hemoglobina (g/dL)</label>
              <input type="number" value={hb || ''} onChange={(e) => setHb(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-white font-mono" placeholder="11.5" step="0.1" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">PAS (mmHg)</label>
              <input type="number" value={sbp || ''} onChange={(e) => setSbp(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-white font-mono" placeholder="105" />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Pulso (lpm)</label>
              <input type="number" value={pulse || ''} onChange={(e) => setPulse(parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-white font-mono" placeholder="95" />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Sexo</label>
              <select value={sex} onChange={(e) => setSex(e.target.value as any)} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-white">
                <option value="male">Hombre</option>
                <option value="female">Mujer</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800 cursor-pointer">
              <input type="checkbox" checked={melena} onChange={(e) => setMelena(e.target.checked)} className="rounded text-rose-500" />
              <span className="text-slate-200">Melena al ingreso (+1)</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800 cursor-pointer">
              <input type="checkbox" checked={syncope} onChange={(e) => setSyncope(e.target.checked)} className="rounded text-rose-500" />
              <span className="text-slate-200">Síncope (+2)</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800 cursor-pointer">
              <input type="checkbox" checked={liverDisease} onChange={(e) => setLiverDisease(e.target.checked)} className="rounded text-rose-500" />
              <span className="text-slate-200">Enfermedad hepática previa (+2)</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-950/70 border border-slate-800 cursor-pointer">
              <input type="checkbox" checked={heartFailure} onChange={(e) => setHeartFailure(e.target.checked)} className="rounded text-rose-500" />
              <span className="text-slate-200">Insuficiencia cardíaca (+2)</span>
            </label>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score Glasgow-Blatchford</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 23 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>Score = 0:</strong> Muy bajo riesgo (&lt; 0.5% necesidad de intervención). Candidato a alta ambulatoria precoz.</p>
            <p>• <strong>Score ≥ 1:</strong> Riesgo moderado/alto. Ingreso y endoscopia digestiva recomendada.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCORE DE ALVARADO (APENDICITIS AGUDA)
// ==========================================
export const AlvaradoCalculator: React.FC = () => {
  const [migratoryPain, setMigratoryPain] = useState(true);
  const [anorexia, setAnorexia] = useState(true);
  const [nausea, setNausea] = useState(true);
  const [tendernessRLQ, setTendernessRLQ] = useState(true);
  const [rebound, setRebound] = useState(false);
  const [fever, setFever] = useState(false);
  const [leukocytosis, setLeukocytosis] = useState(true);
  const [neutrophilia, setNeutrophilia] = useState(true);

  const result = calculateAlvarado(migratoryPain, anorexia, nausea, tendernessRLQ, rebound, fever, leukocytosis, neutrophilia);

  return (
    <div id="alvarado-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          Score de Alvarado (MANTRELS para Apendicitis Aguda)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación diagnóstica en dolor en fosa ilíaca derecha y sospecha de apendicitis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={migratoryPain} onChange={(e) => setMigratoryPain(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>M:</strong> Dolor migratorio a Fosa Ilíaca Derecha (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={anorexia} onChange={(e) => setAnorexia(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>A:</strong> Anorexia / Pérdida del apetito (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={nausea} onChange={(e) => setNausea(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>N:</strong> Náuseas o vómitos (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={tendernessRLQ} onChange={(e) => setTendernessRLQ(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>T:</strong> Dolor a la palpación en FID / Punto de McBurney (+2)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={rebound} onChange={(e) => setRebound(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>R:</strong> Signo de rebote / Blumberg positivo (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={fever} onChange={(e) => setFever(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>E:</strong> Elevación térmica / Fiebre ≥ 37.3 °C (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={leukocytosis} onChange={(e) => setLeukocytosis(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>L:</strong> Leucocitosis &gt; 10.000 /µL (+2)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={neutrophilia} onChange={(e) => setNeutrophilia(e.target.checked)} className="rounded text-amber-500" />
            <span className="text-slate-200"><strong>S:</strong> Desviación a la izquierda / Neutrofilia ≥ 75% (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score de Alvarado Total</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 10 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>0 - 4:</strong> Apendicitis muy improbable. Considerar alta.</p>
            <p>• <strong>5 - 6:</strong> Compatible / Dudoso. Observación y ecografía/TAC abdominal.</p>
            <p>• <strong>7 - 10:</strong> Alta probabilidad. Consulta quirúrgica inmediata.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// ÍNDICE DE RIESGO CARDÍACO REVISADO (RCRI / LEE)
// ==========================================
export const RCRICalculator: React.FC = () => {
  const [highRiskSurgery, setHighRiskSurgery] = useState(false);
  const [ischemicHeart, setIschemicHeart] = useState(false);
  const [heartFailure, setHeartFailure] = useState(false);
  const [cerebrovascular, setCerebrovascular] = useState(false);
  const [insulin, setInsulin] = useState(false);
  const [creatinine, setCreatinine] = useState(false);

  const result = calculateRCRI({
    highRiskSurgery,
    historyIschemicHeartDisease: ischemicHeart,
    historyHeartFailure: heartFailure,
    historyCerebrovascularDisease: cerebrovascular,
    preoperativeInsulinTreatment: insulin,
    preoperativeCreatinineOver2: creatinine
  });

  return (
    <div id="rcri-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-rose-400" />
          Índice de Riesgo Cardíaco Revisado (RCRI / Índice de Lee)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación del riesgo de complicaciones cardíacas mayores perioperatorias (MACE) en cirugía no cardíaca.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs sm:text-sm">
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={highRiskSurgery} onChange={(e) => setHighRiskSurgery(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Cirugía de alto riesgo (intratorácica, intraperitoneal o vascular suprainguinal) (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={ischemicHeart} onChange={(e) => setIschemicHeart(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Cardiopatía isquémica previa (IAM, angina, nitratos, ondas Q en ECG) (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={heartFailure} onChange={(e) => setHeartFailure(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Antecedente de Insuficiencia Cardíaca o edema pulmonar (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={cerebrovascular} onChange={(e) => setCerebrovascular(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Enfermedad cerebrovascular previa (ACV o AIT previo) (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={insulin} onChange={(e) => setInsulin(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Diabetes mellitus en tratamiento con insulina (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={creatinine} onChange={(e) => setCreatinine(e.target.checked)} className="rounded text-rose-500" />
            <span className="text-slate-200">Creatinina preoperatoria &gt; 2.0 mg/dL (177 µmol/L) (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación RCRI</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 6 predictores</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}: </span>
                  <span className="text-slate-200 font-medium">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// CUESTIONARIO STOP-BANG (APNEA OBSTRUCTIVA)
// ==========================================
export const STOPBANGCalculator: React.FC = () => {
  const [snoring, setSnoring] = useState(true);
  const [tired, setTired] = useState(true);
  const [observed, setObserved] = useState(false);
  const [pressure, setPressure] = useState(true);
  const [bmi, setBmi] = useState(false);
  const [age, setAge] = useState(true);
  const [neck, setNeck] = useState(false);
  const [male, setMale] = useState(true);

  const result = calculateSTOPBANG({
    snoringLoudly: snoring,
    tiredFatiguedDaytime: tired,
    observedApnea: observed,
    pressureHypertension: pressure,
    bmiOver35: bmi,
    ageOver50: age,
    neckCircumferenceLarge: neck,
    genderMale: male
  });

  return (
    <div id="stop-bang-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-400" />
          Cuestionario STOP-BANG (Apnea Obstructiva del Sueño)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Herramienta de cribado de SAHOS moderado a severo y riesgo de vía aérea difícil en preanestesia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={snoring} onChange={(e) => setSnoring(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>S:</strong> ¿Ronca fuerte (incluso a través de puertas cerradas)? (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={tired} onChange={(e) => setTired(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>T:</strong> ¿Se siente cansado, fatigado o somnoliento durante el día? (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={observed} onChange={(e) => setObserved(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>O:</strong> ¿Alguien ha observado que deja de respirar o se atraganta al dormir? (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={pressure} onChange={(e) => setPressure(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>P:</strong> ¿Tiene o recibe tratamiento para Hipertensión Arterial? (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={bmi} onChange={(e) => setBmi(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>B:</strong> IMC &gt; 35 kg/m² (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>A:</strong> Edad &gt; 50 años (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={neck} onChange={(e) => setNeck(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>N:</strong> Perímetro de cuello grande (&gt; 40 cm hombre, &gt; 35 cm mujer) (+1)</span>
          </label>
          <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
            <input type="checkbox" checked={male} onChange={(e) => setMale(e.target.checked)} className="rounded text-indigo-500" />
            <span className="text-slate-200"><strong>G:</strong> Sexo masculino (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score STOP-BANG</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-indigo-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 8 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>0 - 2:</strong> Bajo riesgo de SAHOS.</p>
            <p>• <strong>3 - 4:</strong> Riesgo intermedio.</p>
            <p>• <strong>5 - 8:</strong> Alto riesgo de SAHOS moderado o severo.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// ESCALA GAD-7 (ANSIEDAD GENERALIZADA)
// ==========================================
export const GAD7Calculator: React.FC = () => {
  const [answers, setAnswers] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);

  const questions = [
    '1. Sentirse nervioso/a, intranquilo/a o con los nervios de punta',
    '2. No poder parar o controlar las preocupaciones',
    '3. Preocuparse demasiado por diferentes cosas',
    '4. Dificultad para relajarse',
    '5. Estar tan inquieto/a que es difícil quedarse quieto/a',
    '6. Sentirse fácilmente disgustado/a o irritable',
    '7. Sentir miedo como si algo terrible fuera a pasar'
  ];

  const handleAnswerChange = (idx: number, val: number) => {
    const updated = [...answers];
    updated[idx] = val;
    setAnswers(updated);
  };

  const result = calculateGAD7(answers);

  return (
    <div id="gad7-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-teal-400" />
          Escala de Ansiedad Generalizada GAD-7
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Durante las últimas 2 semanas, ¿con qué frecuencia le han molestado los siguientes problemas?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          {questions.map((q, idx) => (
            <div key={idx} className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1.5">
              <p className="text-xs sm:text-sm text-slate-200 font-medium">{q}</p>
              <div className="grid grid-cols-4 gap-1 text-[11px]">
                {['Nunca (0)', 'Varios días (1)', '> Mitad días (2)', 'Casi diario (3)'].map((label, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => handleAnswerChange(idx, optIdx)}
                    className={`py-1 px-1 rounded-lg border text-center transition-colors ${
                      answers[idx] === optIdx 
                        ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 font-bold' 
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntaje Total GAD-7</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold font-mono text-teal-400">{result.value}</span>
                <span className="text-sm font-mono text-slate-400">/ 21 puntos</span>
              </div>
              <div className="mt-3 px-3.5 py-2 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-200 text-sm font-semibold">
                {result.interpretation}
              </div>
            </div>

            {result.secondaryValues && (
              <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}: </span>
                    <span className="text-slate-200">{sec.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TEST DE APGAR NEONATAL
// ==========================================
export const ApgarCalculator: React.FC = () => {
  const [heartRate, setHeartRate] = useState<number>(2);
  const [respiration, setRespiration] = useState<number>(2);
  const [muscleTone, setMuscleTone] = useState<number>(2);
  const [reflex, setReflex] = useState<number>(2);
  const [color, setColor] = useState<number>(1);

  const result = calculateApgar({
    heartRate,
    respiration,
    muscleTone,
    reflexIrritability: reflex,
    color
  });

  return (
    <div id="apgar-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Baby className="w-5 h-5 text-pink-400" />
          Test de Apgar Neonatal (1 min y 5 min)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Evaluación clínica estandarizada de vitalidad neonatal y adaptación a la vida extrauterina.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-300 mb-1">1. Frecuencia Cardíaca</label>
            <select value={heartRate} onChange={(e) => setHeartRate(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="2">≥ 100 lpm (+2)</option>
              <option value="1">&lt; 100 lpm (+1)</option>
              <option value="0">Ausente (0)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">2. Esfuerzo Respiratorio</label>
            <select value={respiration} onChange={(e) => setRespiration(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="2">Llanto vigoroso / Respiración regular (+2)</option>
              <option value="1">Respiración lenta, irregular o llanto débil (+1)</option>
              <option value="0">Ausente / Apnea (0)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">3. Tono Muscular</label>
            <select value={muscleTone} onChange={(e) => setMuscleTone(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="2">Movimiento activo / Flexión completa (+2)</option>
              <option value="1">Cierta flexión de extremidades (+1)</option>
              <option value="0">Flácido / Hipotonía completa (0)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">4. Irritabilidad Refleja (al estímulo)</label>
            <select value={reflex} onChange={(e) => setReflex(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="2">Tos, estornudo o llanto vigoroso (+2)</option>
              <option value="1">Mueca (+1)</option>
              <option value="0">Sin respuesta (0)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">5. Color de la Piel</label>
            <select value={color} onChange={(e) => setColor(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="2">Completamente rosado (+2)</option>
              <option value="1">Cuerpo rosado, extremidades azuladas (Acrocianosis) (+1)</option>
              <option value="0">Pálido o cianosis central (0)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación Apgar</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-pink-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 10 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>7 - 10:</strong> Recién nacido vigoroso / Adaptación normal.</p>
            <p>• <strong>4 - 6:</strong> Depresión moderada. Asistencia ventilatoria y monitorización.</p>
            <p>• <strong>0 - 3:</strong> Depresión severa. Maniobras de reanimación neonatal inmediata (RCP neonatal).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TEST DE SILVERMAN-ANDERSEN
// ==========================================
export const SilvermanAndersenCalculator: React.FC = () => {
  const [chest, setChest] = useState<number>(0);
  const [intercostal, setIntercostal] = useState<number>(0);
  const [xiphoid, setXiphoid] = useState<number>(0);
  const [nasal, setNasal] = useState<number>(0);
  const [grunt, setGrunt] = useState<number>(0);

  const result = calculateSilvermanAndersen({
    chestThoraxRetraction: chest,
    intercostalRetraction: intercostal,
    xiphoidRetraction: xiphoid,
    nasalFlaring: nasal,
    expiratoryGrunt: grunt
  });

  return (
    <div id="silverman-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Baby className="w-5 h-5 text-cyan-400" />
          Test de Silverman-Andersen (Dificultad Respiratoria Neonatal)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Evaluación objetiva del distress respiratorio en el recién nacido. Menor puntuación indica mejor estado (0 = sin dificultad).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-300 mb-1">1. Movimiento Toracoabdominal</label>
            <select value={chest} onChange={(e) => setChest(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Rítmico y regular (Sincrónico) (0 pts)</option>
              <option value="1">Tórax inmóvil, abdomen en movimiento (+1 pt)</option>
              <option value="2">Disociación toracoabdominal (Bamboleo) (+2 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">2. Tiraje Intercostal</label>
            <select value={intercostal} onChange={(e) => setIntercostal(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Ausente (0 pts)</option>
              <option value="1">Apenas visible / Leve (+1 pt)</option>
              <option value="2">Marcado / Visible fácilmente (+2 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">3. Retracción Xifoidea</label>
            <select value={xiphoid} onChange={(e) => setXiphoid(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Ausente (0 pts)</option>
              <option value="1">Apenas visible / Leve (+1 pt)</option>
              <option value="2">Marcada (+2 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">4. Aleteo Nasal</label>
            <select value={nasal} onChange={(e) => setNasal(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Ausente (0 pts)</option>
              <option value="1">Mínimo / Leve (+1 pt)</option>
              <option value="2">Marcado (+2 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">5. Quejido Espiratorio</label>
            <select value={grunt} onChange={(e) => setGrunt(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Ausente (0 pts)</option>
              <option value="1">Audible con estetoscopio (+1 pt)</option>
              <option value="2">Audible a distancia sin estetoscopio (+2 pts)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score Silverman-Andersen</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 10 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>0 puntos:</strong> Sin dificultad respiratoria.</p>
            <p>• <strong>1 - 3 puntos:</strong> Dificultad respiratoria leve.</p>
            <p>• <strong>4 - 6 puntos:</strong> Dificultad respiratoria moderada.</p>
            <p>• <strong>≥ 7 puntos:</strong> Dificultad respiratoria severa / Fallo inminente.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// DOSIFICACIÓN PEDIÁTRICA POR PESO (mg/kg)
// ==========================================
export const PediatricDosingCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(14);
  const [dosePerKg, setDosePerKg] = useState<number>(50); // ej. Amoxicilina 50 mg/kg/día
  const [freq, setFreq] = useState<number>(3); // tomas al día
  const [maxDose, setMaxDose] = useState<number>(1500);

  const result = calculatePediatricWeightBasedDose(weight, dosePerKg, freq, maxDose);

  return (
    <div id="pediatric-dosing-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Baby className="w-5 h-5 text-emerald-400" />
          Dosificación Pediátrica por Peso (mg/kg)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Cálculo exacto de dosis por toma y dosis diaria total con control de dosis techo de seguridad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Peso del Niño (kg)</label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                placeholder="14"
                step="0.5"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Dosis (mg/kg/toma)</label>
              <input
                type="number"
                value={dosePerKg || ''}
                onChange={(e) => setDosePerKg(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                placeholder="15"
                step="1"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Tomas por Día</label>
              <select value={freq} onChange={(e) => setFreq(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-emerald-500 focus:outline-none">
                <option value="1">1 toma al día (cada 24h)</option>
                <option value="2">2 tomas al día (cada 12h)</option>
                <option value="3">3 tomas al día (cada 8h)</option>
                <option value="4">4 tomas al día (cada 6h)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Dosis Máxima Diaria (mg)</label>
              <input
                type="number"
                value={maxDose || ''}
                onChange={(e) => setMaxDose(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                placeholder="1500"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dosis Calculada por Toma</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-emerald-400">{result.formattedValue}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.warnings && (
            <div className="p-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-300 text-xs">
              {result.warnings[0]}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCORE DE BISHOP (MADURACIÓN CERVICAL)
// ==========================================
export const BishopScoreCalculator: React.FC = () => {
  const [dilation, setDilation] = useState<number>(1);
  const [effacement, setEffacement] = useState<number>(1);
  const [station, setStation] = useState<number>(1);
  const [consistency, setConsistency] = useState<number>(1);
  const [position, setPosition] = useState<number>(1);

  const result = calculateBishopScore({
    dilationCm: dilation,
    effacementPercent: effacement,
    stationStation: station,
    cervicalConsistency: consistency,
    cervicalPosition: position
  });

  return (
    <div id="bishop-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Baby className="w-5 h-5 text-pink-400" />
          Score de Bishop (Maduración Cervical e Inducción del Parto)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Evaluación de la favorabilidad del cérvix para predecir el éxito de la inducción del trabajo de parto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-300 mb-1">1. Dilatación Cervical (cm)</label>
            <select value={dilation} onChange={(e) => setDilation(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Cerrado (0 pts)</option>
              <option value="1">1 - 2 cm (+1 pt)</option>
              <option value="2">3 - 4 cm (+2 pts)</option>
              <option value="3">≥ 5 cm (+3 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">2. Borramiento Cervical (%)</label>
            <select value={effacement} onChange={(e) => setEffacement(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">0 - 30% (0 pts)</option>
              <option value="1">40 - 50% (+1 pt)</option>
              <option value="2">60 - 70% (+2 pts)</option>
              <option value="3">≥ 80% (+3 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">3. Altura de la Presentación (Planos De Lee)</label>
            <select value={station} onChange={(e) => setStation(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">-3 (Libre) (0 pts)</option>
              <option value="1">-2 (+1 pt)</option>
              <option value="2">-1 o 0 (Encajada) (+2 pts)</option>
              <option value="3">+1 o +2 (+3 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">4. Consistencia del Cuello</label>
            <select value={consistency} onChange={(e) => setConsistency(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Firme (0 pts)</option>
              <option value="1">Media (+1 pt)</option>
              <option value="2">Blanda (+2 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">5. Posición del Cuello</label>
            <select value={position} onChange={(e) => setPosition(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Posterior (0 pts)</option>
              <option value="1">Intermedia (+1 pt)</option>
              <option value="2">Anterior (+2 pts)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación Bishop</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-pink-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 13 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>Score ≥ 8:</strong> Cuello maduro/favorable. Alta probabilidad de éxito con oxitocina.</p>
            <p>• <strong>Score ≤ 5:</strong> Cuello desfavorable. Indicada maduración previa (prostaglandinas o balón mecánico).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// DOSIS POR PESO Y POSOLOGÍA
// ==========================================
export const DoseByWeightCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(60);
  const [doseMgKg, setDoseMgKg] = useState<number>(10);
  const [frequency, setFrequency] = useState<number>(3);
  const [concentration, setConcentration] = useState<number>(50);

  const result = calculatePediatricDoseByWeight(weight, doseMgKg, frequency, concentration);

  return (
    <div id="dose-by-weight-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Pill className="w-5 h-5 text-teal-400" />
          Calculadora de Dosis por Peso y Posología
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Cálculo posológico individualizado según peso corporal (mg/kg) y conversión a volumen en solución o suspensión oral.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Peso del Paciente (kg)</label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="60"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Dosis (mg/kg/día)</label>
              <input
                type="number"
                value={doseMgKg || ''}
                onChange={(e) => setDoseMgKg(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="10"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Frecuencia Diaria</label>
              <select value={frequency} onChange={(e) => setFrequency(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white">
                <option value="1">1 toma cada 24 horas</option>
                <option value="2">2 tomas cada 12 horas</option>
                <option value="3">3 tomas cada 8 horas</option>
                <option value="4">4 tomas cada 6 horas</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Concentración Jarabe (mg/mL)</label>
              <input
                type="number"
                value={concentration || ''}
                onChange={(e) => setConcentration(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="50"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dosis Diaria Total Calculada</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.formattedValue}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}:</span>
                  <span className="font-mono font-bold text-teal-300">{sec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// VELOCIDAD DE INFUSIÓN IV Y GOTEO
// ==========================================
export const IVInfusionRateCalculator: React.FC = () => {
  const [volume, setVolume] = useState<number>(1000);
  const [hours, setHours] = useState<number>(8);
  const [dropFactor, setDropFactor] = useState<number>(20);

  const result = calculateIVInfusionRate(volume, hours, dropFactor);

  return (
    <div id="iv-infusion-rate-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Syringe className="w-5 h-5 text-cyan-400" />
          Calculadora de Infusión Intravenosa y Ritmo de Goteo
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Programación de bombas de infusión volumétricas (mL/h) y ritmo de goteo por gravedad (gotas/min y microgotas/min).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Volumen Total a Infundir (mL)</label>
            <input
              type="number"
              value={volume || ''}
              onChange={(e) => setVolume(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="1000"
              step="50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Tiempo de Infusión (Horas)</label>
            <input
              type="number"
              value={hours || ''}
              onChange={(e) => setHours(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="8"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Factor de Goteo del Equipo (Normogotero / Macrogotero)</label>
            <select
              value={dropFactor}
              onChange={(e) => setDropFactor(parseInt(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="20">20 gotas/mL (Macrogotero estándar comercial)</option>
              <option value="15">15 gotas/mL (Macrogotero hospitalario estándar)</option>
              <option value="10">10 gotas/mL (Equipo de transfusión sanguínea)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Velocidad en Bomba de Infusión</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">{result.formattedValue}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-400">Ritmo de goteo gravitacional:</span>
              <div className="space-y-1 mt-1">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                    <span className="text-slate-400">{sec.label}</span>
                    <span className="font-mono font-bold text-cyan-300">{sec.value}</span>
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

