import React, { useState } from 'react';
import { calculate2x2Matrix, calculateSampleSizeProportion } from '../../calculators/statistics';
import { Table, Calculator, CheckCircle2, Info, Sparkles, HelpCircle } from 'lucide-react';

export const Diagnostic2x2Calculator: React.FC = () => {
  const [tp, setTp] = useState<number>(85);
  const [fp, setFp] = useState<number>(15);
  const [fn, setFn] = useState<number>(10);
  const [tn, setTn] = useState<number>(90);

  const result = calculate2x2Matrix({
    truePositives: tp,
    falsePositives: fp,
    falseNegatives: fn,
    trueNegatives: tn
  });

  return (
    <div id="diagnostic-2x2-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-teal-500/10 text-teal-400 border border-teal-500/30">
          EPIDEMIOLOGÍA & METODOLOGÍA
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 mt-1.5">
          <Table className="w-6 h-6 text-teal-400" />
          Matriz 2x2 para Pruebas Diagnósticas y Epidemiología
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Cálculo integral de Sensibilidad, Especificidad, VPP, VPN, Cocientes de Probabilidad (LR+ / LR-), Odds Ratio y Riesgo Relativo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 2x2 Matrix Table Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 text-center">
              Tabla de Contingencia 2x2 (Gold Standard vs Test)
            </h4>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
              <div className="p-2 text-slate-500 font-sans font-semibold">Test / Patología</div>
              <div className="p-2 bg-slate-900 rounded font-semibold text-emerald-300 border border-slate-800">Enfermo (+)</div>
              <div className="p-2 bg-slate-900 rounded font-semibold text-slate-300 border border-slate-800">Sano (-)</div>

              <div className="p-2 bg-slate-900 rounded font-semibold text-teal-300 flex items-center justify-center border border-slate-800">
                Test (+)
              </div>
              <div className="p-2 bg-teal-500/10 border border-teal-500/30 rounded-lg">
                <label className="text-[10px] text-teal-400 block mb-0.5">Verdaderos (+)</label>
                <input
                  type="number"
                  value={tp || ''}
                  onChange={(e) => setTp(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 text-center font-bold text-teal-300 rounded py-1 border border-teal-500/40 focus:outline-none"
                />
              </div>
              <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-lg">
                <label className="text-[10px] text-rose-400 block mb-0.5">Falsos (+)</label>
                <input
                  type="number"
                  value={fp || ''}
                  onChange={(e) => setFp(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 text-center font-bold text-rose-300 rounded py-1 border border-rose-500/40 focus:outline-none"
                />
              </div>

              <div className="p-2 bg-slate-900 rounded font-semibold text-slate-400 flex items-center justify-center border border-slate-800">
                Test (-)
              </div>
              <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-lg">
                <label className="text-[10px] text-rose-400 block mb-0.5">Falsos (-)</label>
                <input
                  type="number"
                  value={fn || ''}
                  onChange={(e) => setFn(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 text-center font-bold text-rose-300 rounded py-1 border border-rose-500/40 focus:outline-none"
                />
              </div>
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <label className="text-[10px] text-emerald-400 block mb-0.5">Verdaderos (-)</label>
                <input
                  type="number"
                  value={tn || ''}
                  onChange={(e) => setTn(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 text-center font-bold text-emerald-300 rounded py-1 border border-emerald-500/40 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-400 text-center">
              Total de sujetos evaluados: <strong className="text-white font-mono">{tp + fp + fn + tn}</strong>
            </div>
          </div>
        </div>

        {/* Right: Output Diagnostic Validity Metrics */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Parámetros de Rendimiento Diagnóstico
            </span>

            {result.secondaryValues && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex justify-between items-center">
                    <span className="text-slate-300 font-medium">{sec.label}</span>
                    <span className="text-teal-300 font-mono font-bold text-sm">{sec.value}</span>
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

export const SampleSizeCalculator: React.FC = () => {
  const [confLevel, setConfLevel] = useState<90 | 95 | 99>(95);
  const [proportion, setProportion] = useState<number>(50);
  const [marginError, setMarginError] = useState<number>(5);
  const [finitePop, setFinitePop] = useState<number | undefined>(undefined);

  const result = calculateSampleSizeProportion(confLevel, proportion, marginError, finitePop);

  return (
    <div id="sample-size-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <Calculator className="w-6 h-6 text-cyan-400" />
          Calculadora de Tamaño de Muestra para Investigación Médica
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Cálculo del tamaño muestral para estimación de proporciones y prevalencia con corrección para poblaciones finitas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Nivel de Confianza (1 - α)
            </label>
            <select
              value={confLevel}
              onChange={(e) => setConfLevel(parseInt(e.target.value) as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="95">95% (Z = 1.96) — Estándar biomédico</option>
              <option value="90">90% (Z = 1.645)</option>
              <option value="99">99% (Z = 2.576)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Proporción / Prevalencia Esperada (p %)
            </label>
            <input
              type="number"
              value={proportion || ''}
              onChange={(e) => setProportion(parseFloat(e.target.value) || 50)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="50 (Máxima varianza)"
              min="1"
              max="99"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Margen de Error Aceptable (d %)
            </label>
            <input
              type="number"
              value={marginError || ''}
              onChange={(e) => setMarginError(parseFloat(e.target.value) || 5)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="5"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Tamaño de Población Total N (Opcional - Población Finita)
            </label>
            <input
              type="number"
              value={finitePop || ''}
              onChange={(e) => setFinitePop(parseInt(e.target.value) || undefined)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-cyan-500 focus:outline-none"
              placeholder="Dejar vacío si es infinita / desconocida"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Tamaño Muestral Requerido (n)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-cyan-400">
                {result.value}
              </span>
              <span className="text-sm font-mono text-slate-400">participantes</span>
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
