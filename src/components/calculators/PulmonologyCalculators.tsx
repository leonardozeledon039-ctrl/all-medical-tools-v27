import React, { useState } from 'react';
import { calculateAaGradient, calculateROXIndex, calculateTidalVolumePBW } from '../../calculators/pulmonology';
import { Wind, Activity, HeartPulse, ShieldAlert, CheckCircle2 } from 'lucide-react';

// ==========================================
// 1. GRADIENTE ALVÉOLO-ARTERIAL DE OXÍGENO
// ==========================================
export const AaGradientCalculator: React.FC = () => {
  const [pao2, setPao2] = useState<number>(75);
  const [paco2, setPaco2] = useState<number>(40);
  const [fio2, setFio2] = useState<number>(0.21);
  const [patm, setPatm] = useState<number>(760);
  const [age, setAge] = useState<number>(50);

  const result = calculateAaGradient(pao2, paco2, fio2, patm, 47, 0.8, age);

  return (
    <div id="aa-gradient-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Wind className="w-5 h-5 text-teal-400" />
            Gradiente Alvéolo-Arterial de Oxígeno (Gradiente A-a)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Diferenciación entre causas intrínsecas pulmonares (V/Q mismatch, shunt, difusión) e hipoventilación pura.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">PaO₂ Arterial (mmHg)</label>
              <input
                type="number"
                value={pao2 || ''}
                onChange={(e) => setPao2(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="75"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">PaCO₂ Arterial (mmHg)</label>
              <input
                type="number"
                value={paco2 || ''}
                onChange={(e) => setPaco2(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="40"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">FiO₂ (Fracción 0.21 - 1.0)</label>
              <input
                type="number"
                value={fio2 || ''}
                onChange={(e) => setFio2(parseFloat(e.target.value) || 0.21)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="0.21"
                step="0.05"
                min="0.21"
                max="1.0"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Edad del Paciente (Años)</label>
              <input
                type="number"
                value={age || ''}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Presión Barométrica (mmHg)</label>
            <input
              type="number"
              value={patm || ''}
              onChange={(e) => setPatm(parseFloat(e.target.value) || 760)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="760 (Nivel del mar)"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Gradiente Alvéolo-Arterial (A-a)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.formattedValue}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}:</span>
                  <span className="font-mono font-bold text-teal-300">{sec.value} {sec.unit || ''}</span>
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
// 2. ÍNDICE ROX (ÉXITO O FRACASO DE CNAF)
// ==========================================
export const ROXIndexCalculator: React.FC = () => {
  const [spo2, setSpo2] = useState<number>(94);
  const [fio2, setFio2] = useState<number>(0.50);
  const [rr, setRr] = useState<number>(24);

  const result = calculateROXIndex(spo2, fio2, rr);

  return (
    <div id="rox-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Índice ROX (Cánula Nasal de Alto Flujo - CNAF)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Predicción validada de respuesta o fracaso de la oxigenoterapia de alto flujo: (SpO₂ / FiO₂) / FR.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Saturación de Oxígeno - SpO₂ (80 - 100%)
            </label>
            <input
              type="number"
              value={spo2 || ''}
              onChange={(e) => setSpo2(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="94"
              min="50"
              max="100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Fracción Inspirada de O₂ - FiO₂ (0.21 - 1.0)
            </label>
            <input
              type="number"
              value={fio2 || ''}
              onChange={(e) => setFio2(parseFloat(e.target.value) || 0.21)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="0.50"
              step="0.05"
              min="0.21"
              max="1.0"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Frecuencia Respiratoria - FR (rpm)
            </label>
            <input
              type="number"
              value={rr || ''}
              onChange={(e) => setRr(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="24"
              min="5"
              max="60"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Índice ROX Calculado
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">{result.formattedValue}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}:</span>
                  <span className="font-mono font-bold text-cyan-300">{sec.value}</span>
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
// 3. VOLUMEN CORRIENTE POR PESO PREDICHO (ARDSNet)
// ==========================================
export const TidalVolumePBWCalculator: React.FC = () => {
  const [height, setHeight] = useState<number>(170);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [targetMlKg, setTargetMlKg] = useState<number>(6);

  const result = calculateTidalVolumePBW(height, sex, targetMlKg);

  return (
    <div id="tidal-volume-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Wind className="w-5 h-5 text-emerald-400" />
            Volumen Corriente por Peso Predicho (Ventilación Protectora ARDSNet)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo de volumen corriente (Vt) basado en la talla y sexo biológico para prevenir el barotrauma y volutrauma.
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
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="170"
              min="120"
              max="230"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Sexo Biológico</label>
            <select
              value={sex}
              onChange={(e) => setSex(e.target.value as 'male' | 'female')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="male">Masculino (PBW = 50 + 0.91 × [Talla - 152.4])</option>
              <option value="female">Femenino (PBW = 45.5 + 0.91 × [Talla - 152.4])</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Objetivo de Ventilación (mL/kg de PBW)
            </label>
            <select
              value={targetMlKg}
              onChange={(e) => setTargetMlKg(parseFloat(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="4">4 mL/kg - Ventilación ultra-protectora / SDRA severo</option>
              <option value="6">6 mL/kg - Estándar protector de referencia (ARDSNet)</option>
              <option value="7">7 mL/kg - Transición protectora</option>
              <option value="8">8 mL/kg - Máximo fisiológico en pulmón sano</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Volumen Corriente Programable en Respirador
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-emerald-400">{result.formattedValue}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-400">Escala de volúmenes por PBW:</span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 flex justify-between">
                    <span className="text-slate-400">{sec.label}:</span>
                    <span className="font-mono font-bold text-emerald-300">{sec.value}</span>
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
