import React, { useState } from 'react';
import { analyzeGasometry } from '../../calculators/gasometry';
import { Activity, Wind, AlertTriangle, CheckCircle2, Droplets, Info, Sparkles } from 'lucide-react';

export const GasometryAnalyzerView: React.FC = () => {
  const [ph, setPh] = useState<number>(7.28);
  const [paco2, setPaco2] = useState<number>(28);
  const [hco3, setHco3] = useState<number>(13);
  const [na, setNa] = useState<number>(138);
  const [cl, setCl] = useState<number>(100);
  const [albumin, setAlbumin] = useState<number>(4.0);
  const [pao2, setPao2] = useState<number>(85);
  const [fio2, setFio2] = useState<number>(0.21);

  const result = analyzeGasometry({
    ph,
    paco2,
    hco3,
    na,
    cl,
    albumin,
    pao2,
    fio2
  });

  const getStatusColor = (risk?: string) => {
    switch (risk) {
      case 'normal': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'moderate': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'high':
      case 'critical': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default: return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
    }
  };

  return (
    <div id="gasometry-analyzer-full-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-teal-500/10 text-teal-400 border border-teal-500/30">
              MÓDULO CLÍNICO AVANZADO
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 mt-1">
            <Wind className="w-6 h-6 text-teal-400" />
            Analizador Integral de Gasometría Arterial y Ácido-Base
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Interpretación diagnóstica secuencial: Trastorno primario, Compensaciones (Winter), Anion Gap corregido, Delta Ratio y PaO₂/FiO₂.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4" />
              1. Parámetros Gasométricos Básicos
            </h4>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  pH Arterial
                </label>
                <input
                  type="number"
                  id="gas-ph"
                  value={ph || ''}
                  onChange={(e) => setPh(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                  placeholder="7.40"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  PaCO₂ (mmHg)
                </label>
                <input
                  type="number"
                  id="gas-paco2"
                  value={paco2 || ''}
                  onChange={(e) => setPaco2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                  placeholder="40"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  HCO₃⁻ (mEq/L)
                </label>
                <input
                  type="number"
                  id="gas-hco3"
                  value={hco3 || ''}
                  onChange={(e) => setHco3(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-teal-500 focus:outline-none"
                  placeholder="24"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Droplets className="w-4 h-4" />
              2. Electrolitos y Albúmina (Anion Gap & Delta)
            </h4>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Sodio Na⁺ (mEq/L)
                </label>
                <input
                  type="number"
                  id="gas-na"
                  value={na || ''}
                  onChange={(e) => setNa(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                  placeholder="140"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Cloro Cl⁻ (mEq/L)
                </label>
                <input
                  type="number"
                  id="gas-cl"
                  value={cl || ''}
                  onChange={(e) => setCl(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                  placeholder="102"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Albúmina (g/dL)
                </label>
                <input
                  type="number"
                  id="gas-alb"
                  value={albumin || ''}
                  onChange={(e) => setAlbumin(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                  placeholder="4.0"
                  step="0.1"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Wind className="w-4 h-4" />
              3. Oxigenación e Intercambio Gaseoso
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  PaO₂ Arterial (mmHg)
                </label>
                <input
                  type="number"
                  id="gas-pao2"
                  value={pao2 || ''}
                  onChange={(e) => setPao2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                  placeholder="85"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  FiO₂ Inspirada (Fracción 0.21 a 1.0)
                </label>
                <input
                  type="number"
                  id="gas-fio2"
                  value={fio2 || ''}
                  onChange={(e) => setFio2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                  placeholder="0.21"
                  step="0.05"
                  min="0.21"
                  max="1.0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Output: Real-time Clinical Synthesis */}
        <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Diagnóstico Ácido-Base Principal
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-400 mt-1">
                {result.formattedValue}
              </h2>
              <div className={`mt-3 px-3.5 py-2 rounded-xl border text-sm font-semibold ${getStatusColor(result.riskLevel)}`}>
                {result.interpretation}
              </div>
            </div>

            {/* Structured Secondary Indicators */}
            {result.secondaryValues && (
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Desglose de Compensaciones y Fórmulas:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {result.secondaryValues.map((sec, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
                      <span className="text-slate-400 font-medium">{sec.label}</span>
                      <span className="text-slate-100 font-mono font-bold mt-1 text-sm">{sec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Diagnostic Pearls */}
          <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/20 text-xs text-teal-200 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-teal-300">
              <Sparkles className="w-4 h-4" />
              Perla Clínica de Gasometría
            </div>
            <p className="leading-relaxed">
              En acidosis metabólica, la fórmula de Winter (PaCO₂ esperada = 1.5×HCO₃⁻ + 8 ± 2) indica si la compensación ventilatoria es la adecuada o si coexiste un trastorno respiratorio primario independiente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
