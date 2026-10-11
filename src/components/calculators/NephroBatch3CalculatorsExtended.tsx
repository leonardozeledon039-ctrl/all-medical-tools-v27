import React, { useState } from 'react';
import {
  calculateKfre8,
  calculateFeua,
  calculateFemg,
  calculateFepo4,
  calculateFek,
  calculateTtkg,
  calculateCaPProduct,
  calculateAdrogueMadias,
  calculateEdelmanSodium,
  calculateTotalSodiumDeficit,
  calculateHypertonicSalineRate,
  calculateTotalBodyKDeficit
} from '../../calculators/nephroBatch3';
import { Droplet, Activity, FlaskConical, AlertTriangle, ShieldCheck } from 'lucide-react';

const CardWrapper: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children
}) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
    <div>
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <FlaskConical className="w-5 h-5 text-teal-400" />
        {title}
      </h3>
      {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// ----------------------------------------------------
// Tool 436: KFRE 8-Variable Equation
// ----------------------------------------------------
export const Kfre8Calculator: React.FC = () => {
  const [age, setAge] = useState(60);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [egfr, setEgfr] = useState(25);
  const [acr, setAcr] = useState(300);
  const [ca, setCa] = useState(9.2);
  const [p, setP] = useState(4.2);
  const [hco3, setHco3] = useState(22);
  const [alb, setAlb] = useState(3.8);

  const res = calculateKfre8({
    age,
    sex,
    egfr,
    acrMgG: acr,
    calciumMgDl: ca,
    phosphateMgDl: p,
    bicarbonateMeqL: hco3,
    albuminGDl: alb
  });

  return (
    <CardWrapper title="Ecuación KFRE de Falla Renal (8 Variables)" subtitle="Modelo extendido con electrolitos y marcadores nutricionales">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">TFG (mL/min/1.73m²)</label>
          <input type="number" value={egfr} onChange={(e) => setEgfr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">ACR (mg/g)</label>
          <input type="number" value={acr} onChange={(e) => setAcr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Calcio (mg/dL)</label>
          <input type="number" step="0.1" value={ca} onChange={(e) => setCa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Fósforo (mg/dL)</label>
          <input type="number" step="0.1" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Bicarbonato (mEq/L)</label>
          <input type="number" value={hco3} onChange={(e) => setHco3(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Albúmina (g/dL)</label>
          <input type="number" step="0.1" value={alb} onChange={(e) => setAlb(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div className="pt-5">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 mt-1">
            <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
          </label>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Riesgo KFRE a 5 años</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 437: FEUA (Fractional Excretion of Uric Acid)
// ----------------------------------------------------
export const FeuaCalculator: React.FC = () => {
  const [uUa, setUUa] = useState(40);
  const [sCr, setSCr] = useState(1.0);
  const [sUa, setSUa] = useState(3.5);
  const [uCr, setUCr] = useState(80);

  const res = calculateFeua({ urineUricAcid: uUa, serumCreatinine: sCr, serumUricAcid: sUa, urineCreatinine: uCr });

  return (
    <CardWrapper title="Fracción Excretada de Ácido Úrico (FEUA)" subtitle="Diagnóstico diferencial de hiponatremia (SIADH vs Pérdida Cerebral de Sal)">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Ácido Úrico Urinario (mg/dL)</label>
          <input type="number" value={uUa} onChange={(e) => setUUa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={(e) => setSCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Ácido Úrico Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={sUa} onChange={(e) => setSUa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Urinaria (mg/dL)</label>
          <input type="number" value={uCr} onChange={(e) => setUCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">FEUA</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 438: FEMg (Fractional Excretion of Magnesium)
// ----------------------------------------------------
export const FemgCalculator: React.FC = () => {
  const [uMg, setUMg] = useState(5.0);
  const [sMg, setSMg] = useState(1.4);
  const [sCr, setSCr] = useState(1.0);
  const [uCr, setUCr] = useState(70);

  const res = calculateFemg({ urineMgMgDl: uMg, serumMgMgDl: sMg, serumCrMgDl: sCr, urineCrMgDl: uCr });

  return (
    <CardWrapper title="Fracción Excretada de Magnesio (FEMg)" subtitle="Diferenciación de pérdidas de magnesio renales vs extrarrenales">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Magnesio Urinario (mg/dL)</label>
          <input type="number" step="0.1" value={uMg} onChange={(e) => setUMg(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Magnesio Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={sMg} onChange={(e) => setSMg(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={(e) => setSCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Urinaria (mg/dL)</label>
          <input type="number" value={uCr} onChange={(e) => setUCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">FEMg</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 439: FEPO4 / TRP
// ----------------------------------------------------
export const Fepo4Calculator: React.FC = () => {
  const [uP, setUP] = useState(30);
  const [sP, setSP] = useState(2.2);
  const [sCr, setSCr] = useState(1.0);
  const [uCr, setUCr] = useState(60);

  const res = calculateFepo4({ urinePhosphateMgDl: uP, serumPhosphateMgDl: sP, serumCreatinineMgDl: sCr, urineCreatinineMgDl: uCr });

  return (
    <CardWrapper title="Fracción Excretada de Fósforo (FEPO₄ / TRP)" subtitle="Detección de fosfaturia y reabsorción tubular de fosfato">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Fósforo Urinario (mg/dL)</label>
          <input type="number" value={uP} onChange={(e) => setUP(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Fósforo Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={sP} onChange={(e) => setSP(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={(e) => setSCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Urinaria (mg/dL)</label>
          <input type="number" value={uCr} onChange={(e) => setUCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Resultados Tubulares</span>
          <span className="text-lg font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 440: FEK (Fractional Excretion of Potassium)
// ----------------------------------------------------
export const FekCalculator: React.FC = () => {
  const [uK, setUK] = useState(25);
  const [sK, setSK] = useState(3.2);
  const [sCr, setSCr] = useState(1.0);
  const [uCr, setUCr] = useState(50);

  const res = calculateFek({ urineKMeqL: uK, serumKMeqL: sK, serumCreatinineMgDl: sCr, urineCreatinineMgDl: uCr });

  return (
    <CardWrapper title="Fracción Excretada de Potasio (FEK)" subtitle="Manejo tubular de potasio en hipo e hiperpotasemia">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Potasio Urinario (mEq/L)</label>
          <input type="number" value={uK} onChange={(e) => setUK(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Potasio Sérico (mEq/L)</label>
          <input type="number" step="0.1" value={sK} onChange={(e) => setSK(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={(e) => setSCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina Urinaria (mg/dL)</label>
          <input type="number" value={uCr} onChange={(e) => setUCr(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">FEK</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 441: TTKG
// ----------------------------------------------------
export const TtkgCalculator: React.FC = () => {
  const [uK, setUK] = useState(40);
  const [sK, setSK] = useState(4.0);
  const [uOsm, setUOsm] = useState(550);
  const [sOsm, setSOsm] = useState(285);

  const res = calculateTtkg({ urineKMeqL: uK, serumKMeqL: sK, urineOsmMolecules: uOsm, serumOsmMolecules: sOsm });

  return (
    <CardWrapper title="Gradiente Transtubular de Potasio (GTTK / TTKG)" subtitle="Evaluación de la bioactividad de aldosterona en el túbulo colector">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">K Urinario (mEq/L)</label>
          <input type="number" value={uK} onChange={(e) => setUK(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">K Sérico (mEq/L)</label>
          <input type="number" step="0.1" value={sK} onChange={(e) => setSK(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Osmolaridad Urinaria (mOsm/kg)</label>
          <input type="number" value={uOsm} onChange={(e) => setUOsm(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Osmolaridad Plasmática (mOsm/kg)</label>
          <input type="number" value={sOsm} onChange={(e) => setSOsm(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TTKG</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 442: Ca x P Product
// ----------------------------------------------------
export const CaPProductCalculator: React.FC = () => {
  const [ca, setCa] = useState(9.4);
  const [p, setP] = useState(4.8);

  const res = calculateCaPProduct({ serumCalciumMgDl: ca, serumPhosphateMgDl: p });

  return (
    <CardWrapper title="Producto Calcio-Fósforo (Ca x P)" subtitle="Vigilancia de calcifilaxis y calcificación vascular en ERC">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Calcio Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={ca} onChange={(e) => setCa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Fósforo Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Producto Ca x P</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 443: Adrogué-Madias Formula
// ----------------------------------------------------
export const AdrogueMadiasCalculator: React.FC = () => {
  const [sNa, setSNa] = useState(118);
  const [solution, setSolution] = useState<number>(513); // 513 = 3% saline, 154 = 0.9%, 0 = D5W
  const [weight, setWeight] = useState(70);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [isElderly, setIsElderly] = useState(false);

  const res = calculateAdrogueMadias({
    serumNaMeqL: sNa,
    infusateNaMeqL: solution,
    infusateKMeqL: 0,
    weightKg: weight,
    sex,
    isElderly
  });

  return (
    <CardWrapper title="Fórmula de Adrogué-Madias para Disnatremias" subtitle="Predicción del cambio de sodio sérico por litro de solución infundida">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Sodio Sérico Actual (mEq/L)</label>
          <input type="number" value={sNa} onChange={(e) => setSNa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Solución a Infundir</label>
          <select value={solution} onChange={(e) => setSolution(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white">
            <option value={513}>Salino 3% (513 mEq/L Na)</option>
            <option value={154}>Salino 0.9% (154 mEq/L Na)</option>
            <option value={77}>Salino 0.45% (77 mEq/L Na)</option>
            <option value={130}>Ringer Lactato (130 mEq/L Na)</option>
            <option value={0}>Suero Glucosado 5% (0 mEq/L Na)</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-300">Peso (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 ml-4">
          <input type="checkbox" checked={isElderly} onChange={(e) => setIsElderly(e.target.checked)} className="rounded" /> Anciano / Anciana
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Variación Prevista Δ[Na⁺]</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 pt-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 444: Edelman Sodium Equation
// ----------------------------------------------------
export const EdelmanCalculator: React.FC = () => {
  const [naE, setNaE] = useState(2900);
  const [kE, setKE] = useState(2500);
  const [tbw, setTbw] = useState(42);

  const res = calculateEdelmanSodium({ exchangeableNaMeq: naE, exchangeableKMeq: kE, totalBodyWaterLiters: tbw });

  return (
    <CardWrapper title="Ecuación Fisiológica de Edelman para Sodio Sérico" subtitle="Fundamento biofísico de la natremia: [Na⁺] = 1.11 × (Naₑ + Kₑ) / ACT - 25.6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Sodio Intercambiable Naₑ (mEq)</label>
          <input type="number" value={naE} onChange={(e) => setNaE(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Potasio Intercambiable Kₑ (mEq)</label>
          <input type="number" value={kE} onChange={(e) => setKE(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Agua Corporal Total (Litros)</label>
          <input type="number" value={tbw} onChange={(e) => setTbw(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Sodio Séricol Fisiológico</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 445: Total Sodium Deficit
// ----------------------------------------------------
export const TotalSodiumDeficitCalculator: React.FC = () => {
  const [currentNa, setCurrentNa] = useState(118);
  const [targetNa, setTargetNa] = useState(126);
  const [weight, setWeight] = useState(65);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [isElderly, setIsElderly] = useState(false);

  const res = calculateTotalSodiumDeficit({ currentNaMeqL: currentNa, targetNaMeqL: targetNa, weightKg: weight, sex, isElderly });

  return (
    <CardWrapper title="Déficit Total de Sodio en Hiponatremia" subtitle="Cálculo del déficit neto: ACT × (Na⁺ Meta - Na⁺ Actual)">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Sodio Actual (mEq/L)</label>
          <input type="number" value={currentNa} onChange={(e) => setCurrentNa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Sodio Meta (mEq/L)</label>
          <input type="number" value={targetNa} onChange={(e) => setTargetNa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Peso (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 ml-4">
          <input type="checkbox" checked={isElderly} onChange={(e) => setIsElderly(e.target.checked)} className="rounded" /> Anciano
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Déficit Total de Sodio</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 pt-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 446: Hypertonic Saline Rate
// ----------------------------------------------------
export const HypertonicSalineCalculator: React.FC = () => {
  const [weight, setWeight] = useState(70);
  const [rise, setRise] = useState(0.8);
  const [currentNa, setCurrentNa] = useState(116);

  const res = calculateHypertonicSalineRate({ weightKg: weight, desiredHourlyRiseMeqL: rise, currentNaMeqL: currentNa });

  return (
    <CardWrapper title="Ritmo de Infusión de Salino al 3% en Urgencias" subtitle="Protocolo agudo para hiponatremia severa sintomática (convulsiones / estupor)">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Peso (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Ascenso horario deseado (mEq/L/h)</label>
          <input type="number" step="0.1" value={rise} onChange={(e) => setRise(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Sodio Actual (mEq/L)</label>
          <input type="number" value={currentNa} onChange={(e) => setCurrentNa(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="text-sm font-bold text-teal-400 font-mono">{res.score}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 pt-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 447: Total Body K+ Deficit
// ----------------------------------------------------
export const TotalBodyKDeficitCalculator: React.FC = () => {
  const [currentK, setCurrentK] = useState(2.8);
  const [weight, setWeight] = useState(70);

  const res = calculateTotalBodyKDeficit({ currentKMeqL: currentK, weightKg: weight });

  return (
    <CardWrapper title="Déficit de Potasio Corporal Estimado" subtitle="Estimación de reservas intracelulares y reposición global">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Potasio Sérico Actual (mEq/L)</label>
          <input type="number" step="0.1" value={currentK} onChange={(e) => setCurrentK(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-300">Peso Corporal (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white" />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Déficit Corporal Estimado</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 pt-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};
