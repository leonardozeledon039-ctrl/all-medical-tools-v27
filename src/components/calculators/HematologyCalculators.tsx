import React, { useState } from 'react';
import { 
  calculateCorrectedSodiumGlucose, 
  calculateAnionGap, 
  calculateSerumOsmolality, 
  calculateCorrectedCalcium, 
  calculateMentzerIndex, 
  calculateGanzoniIronDeficit, 
  calculateANC 
} from '../../calculators/hematology';
import { Droplet, Activity, FlaskConical, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

// ==========================================
// 1. SODIO CORREGIDO POR HIPERGLUCEMIA
// ==========================================
export const CorrectedSodiumGlucoseCalculator: React.FC = () => {
  const [sodium, setSodium] = useState<number>(130);
  const [glucose, setGlucose] = useState<number>(450);

  const result = calculateCorrectedSodiumGlucose(sodium, glucose);

  return (
    <div id="corrected-sodium-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Droplet className="w-5 h-5 text-teal-400" />
            Sodio Corregido por Hiperglucemia
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Corrección del desplazamiento osmótico de agua en cetoacidosis diabética o estado hiperosmolar (Katz y Hillier).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Sodio Medido en Laboratorio (mEq/L o mmol/L)
            </label>
            <input
              type="number"
              value={sodium || ''}
              onChange={(e) => setSodium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="130"
              step="1"
              min="100"
              max="200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Glucemia Actual (mg/dL)
            </label>
            <input
              type="number"
              value={glucose || ''}
              onChange={(e) => setGlucose(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="450"
              step="5"
              min="50"
              max="2500"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Sodio Corregido (Fórmula de Katz)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-teal-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className="mt-3 px-3.5 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-block bg-teal-500/10 text-teal-200 border-teal-500/30">
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="font-semibold text-slate-400">Parámetros complementarios:</span>
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-medium text-teal-300">{sec.value} {sec.unit || ''}</span>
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
// 2. ANION GAP Y ANION GAP CORREGIDO
// ==========================================
export const AnionGapCalculator: React.FC = () => {
  const [sodium, setSodium] = useState<number>(140);
  const [chloride, setChloride] = useState<number>(102);
  const [bicarbonate, setBicarbonate] = useState<number>(16);
  const [potassium, setPotassium] = useState<number>(4.2);
  const [albumin, setAlbumin] = useState<number>(2.5);

  const result = calculateAnionGap(sodium, chloride, bicarbonate, potassium, albumin);

  return (
    <div id="anion-gap-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-cyan-400" />
            Anion Gap Sérico y Corregido por Albúmina
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Diagnóstico diferencial de acidosis metabólica con corrección por hipoalbuminemia (Figge-Fencl).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Na⁺ (mEq/L)</label>
              <input
                type="number"
                value={sodium || ''}
                onChange={(e) => setSodium(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Cl⁻ (mEq/L)</label>
              <input
                type="number"
                value={chloride || ''}
                onChange={(e) => setChloride(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">HCO₃⁻ (mEq/L)</label>
              <input
                type="number"
                value={bicarbonate || ''}
                onChange={(e) => setBicarbonate(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">K⁺ (mEq/L) — Opcional</label>
              <input
                type="number"
                value={potassium || ''}
                onChange={(e) => setPotassium(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Albúmina (g/dL)</label>
              <input
                type="number"
                value={albumin || ''}
                onChange={(e) => setAlbumin(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                step="0.1"
                placeholder="4.0"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Anion Gap Estándar [Na - (Cl + HCO3)]
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-cyan-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-cyan-300">{sec.value} {sec.unit || ''}</span>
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
// 3. OSMOLARIDAD SÉRICA Y TONICIDAD
// ==========================================
export const SerumOsmolalityCalculator: React.FC = () => {
  const [sodium, setSodium] = useState<number>(140);
  const [glucose, setGlucose] = useState<number>(110);
  const [bun, setBun] = useState<number>(18);

  const result = calculateSerumOsmolality(sodium, glucose, bun);

  return (
    <div id="serum-osmolality-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-400" />
            Osmolaridad Sérica Calculada y Tonicidad Efectiva
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo de osmolaridad total y osmolaridad efectiva (tonicidad) según la fórmula estándar 2·Na + Glu/18 + BUN/2.8.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Sodio Sérico (mEq/L)</label>
            <input
              type="number"
              value={sodium || ''}
              onChange={(e) => setSodium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-indigo-500 focus:outline-none"
              placeholder="140"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Glucemia (mg/dL)</label>
            <input
              type="number"
              value={glucose || ''}
              onChange={(e) => setGlucose(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-indigo-500 focus:outline-none"
              placeholder="110"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">BUN - Nitrógeno Ureico (mg/dL)</label>
            <input
              type="number"
              value={bun || ''}
              onChange={(e) => setBun(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-indigo-500 focus:outline-none"
              placeholder="18"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Osmolaridad Sérica Total
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-indigo-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-indigo-300">{sec.value} {sec.unit || ''}</span>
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
// 4. CALCIO CORREGIDO POR ALBÚMINA
// ==========================================
export const CorrectedCalciumCalculator: React.FC = () => {
  const [calcium, setCalcium] = useState<number>(7.8);
  const [albumin, setAlbumin] = useState<number>(2.4);

  const result = calculateCorrectedCalcium(calcium, albumin);

  return (
    <div id="corrected-calcium-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-emerald-400" />
            Calcio Corregido por Albúmina Sérica
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Fórmula de Payne: Calcio medido + 0.8 · (4.0 - Albúmina). Permite descartar pseudohipocalcemia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Calcio Total Medido (mg/dL)</label>
            <input
              type="number"
              value={calcium || ''}
              onChange={(e) => setCalcium(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="7.8"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Albúmina Sérica (g/dL)</label>
            <input
              type="number"
              value={albumin || ''}
              onChange={(e) => setAlbumin(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
              placeholder="2.4"
              step="0.1"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Calcio Corregido (Payne)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
            Rango fisiológico de normalidad: <strong className="text-slate-200">8.5 - 10.5 mg/dL</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. ÍNDICE DE MENTZER (TALASEMIA VS FERROPENIA)
// ==========================================
export const MentzerIndexCalculator: React.FC = () => {
  const [mcv, setMcv] = useState<number>(68);
  const [rbc, setRbc] = useState<number>(5.8);

  const result = calculateMentzerIndex(mcv, rbc);

  return (
    <div id="mentzer-index-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Droplet className="w-5 h-5 text-rose-400" />
            Índice de Mentzer (Talasemia vs Anemia Ferropénica)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo rápido del cociente VCM / Glóbulos Rojos (10⁶/µL) para orientar el estudio de anemias microcíticas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Volumen Corpuscular Medio - VCM (fL)
            </label>
            <input
              type="number"
              value={mcv || ''}
              onChange={(e) => setMcv(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-rose-500 focus:outline-none"
              placeholder="68"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Recuento de Glóbulos Rojos (Millones / µL o x10¹²/L)
            </label>
            <input
              type="number"
              value={rbc || ''}
              onChange={(e) => setRbc(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-rose-500 focus:outline-none"
              placeholder="5.8"
              step="0.1"
            />
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Índice de Mentzer (VCM / RBC)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-rose-400">
                {result.formattedValue}
              </span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold bg-rose-500/10 text-rose-200 border-rose-500/30">
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>&lt; 13:</strong> Sugestivo de Rasgo Talasémico (Talasemia menor).</p>
            <p>• <strong>≥ 13:</strong> Sugestivo de Anemia por Déficit de Hierro (Ferropenia).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. DÉFICIT DE HIERRO (FÓRMULA DE GANZONI)
// ==========================================
export const GanzoniIronCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(65);
  const [actualHb, setActualHb] = useState<number>(8.5);
  const [targetHb, setTargetHb] = useState<number>(14.0);
  const [depot, setDepot] = useState<number>(500);

  const result = calculateGanzoniIronDeficit(weight, actualHb, targetHb, depot);

  return (
    <div id="ganzoni-iron-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Droplet className="w-5 h-5 text-amber-400" />
            Déficit Total de Hierro (Fórmula de Ganzoni)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo de hierro elemental endovenoso necesario: Peso × (Hb objetivo - Hb actual) × 2.4 + Depósito.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Peso (kg)</label>
              <input
                type="number"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="65"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Hb Actual (g/dL)</label>
              <input
                type="number"
                value={actualHb || ''}
                onChange={(e) => setActualHb(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="8.5"
                step="0.1"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Hb Objetivo (g/dL)</label>
              <input
                type="number"
                value={targetHb || ''}
                onChange={(e) => setTargetHb(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="14"
                step="0.5"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Depósito de Fe (mg)</label>
              <input
                type="number"
                value={depot || ''}
                onChange={(e) => setDepot(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-amber-500 focus:outline-none"
                placeholder="500"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Déficit Total de Hierro Elemental
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">mg</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
            Dosis estándar recomendada para reposición intravenosa fraccionada según ficha técnica del preparado de hierro (ej. carboximaltosa, sacarosa o isomaltósido).
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7. RECUENTO ABSOLUTO DE NEUTRÓFILOS (ANC / RAN)
// ==========================================
export const ANCCalculator: React.FC = () => {
  const [wbc, setWbc] = useState<number>(3200);
  const [neutroPercent, setNeutroPercent] = useState<number>(35);
  const [bandsPercent, setBandsPercent] = useState<number>(5);

  const result = calculateANC(wbc, neutroPercent, bandsPercent);

  return (
    <div id="anc-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-400" />
            Recuento Absoluto de Neutrófilos (ANC / RAN)
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cálculo de ANC = Leucocitos totales × (% Segmentados + % Bandas) / 100 para evaluar neutropenia e inmunosupresión.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              Leucocitos Totales (WBC / µL)
            </label>
            <input
              type="number"
              value={wbc || ''}
              onChange={(e) => setWbc(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
              placeholder="3200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                % Neutrófilos Segmentados
              </label>
              <input
                type="number"
                value={neutroPercent || ''}
                onChange={(e) => setNeutroPercent(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="35"
                step="1"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                % Bandas / Cayados (Opcional)
              </label>
              <input
                type="number"
                value={bandsPercent || ''}
                onChange={(e) => setBandsPercent(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-teal-500 focus:outline-none"
                placeholder="5"
                step="1"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Recuento Absoluto de Neutrófilos
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-teal-400">
                {result.formattedValue}
              </span>
              <span className="text-sm font-mono text-slate-400">{result.unit}</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-block ${
              result.riskLevel === 'critical' 
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                : result.riskLevel === 'high' 
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>&gt; 1,500 /µL:</strong> Normal</p>
            <p>• <strong>1,000 - 1,500 /µL:</strong> Neutropenia Leve</p>
            <p>• <strong>500 - 1,000 /µL:</strong> Neutropenia Moderada</p>
            <p>• <strong>&lt; 500 /µL:</strong> Neutropenia Severa / Riesgo crítico de sepsis</p>
          </div>
        </div>
      </div>
    </div>
  );
};
