import React, { useState } from 'react';
import {
  calculateGorlinAorticArea,
  calculateContinuityAorticArea,
  classifyForrester,
  calculatePaps,
  calculateHcmRiskScd,
  calculateCha2ds2Va,
  evaluateLvhEcg,
  calculateTeiIndex,
  calculateFractionalShortening,
  calculateTeichholzLvef,
  calculateCardiacKCorrection,
  evaluateBrugadaAlgorithm
} from '../../calculators/cardiologyBatch2';
import { Activity, Heart, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

const CardWrapper: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children
}) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
    <div>
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <Heart className="w-5 h-5 text-teal-400" />
        {title}
      </h3>
      {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// ----------------------------------------------------
// Tool 411: Gorlin Aortic Area
// ----------------------------------------------------
export const GorlinAorticAreaCalculator: React.FC = () => {
  const [co, setCo] = useState(4.8);
  const [hr, setHr] = useState(72);
  const [sep, setSep] = useState(0.32);
  const [gradient, setGradient] = useState(42);

  const res = calculateGorlinAorticArea({
    cardiacOutputLMin: co,
    heartRateBpm: hr,
    systolicEjectionPeriodSec: sep,
    meanGradientMmHg: gradient
  });

  return (
    <CardWrapper title="Ecuación de Gorlin para Área Valvular Aórtica" subtitle="Cálculo hemodinámico invasivo en cateterismo cardíaco">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Gasto Cardíaco (L/min)</label>
          <input
            type="number"
            step="0.1"
            value={co}
            onChange={(e) => setCo(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">FC (lpm)</label>
          <input
            type="number"
            value={hr}
            onChange={(e) => setHr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Periodo Eyección (s)</label>
          <input
            type="number"
            step="0.01"
            value={sep}
            onChange={(e) => setSep(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Gradiente Medio (mmHg)</label>
          <input
            type="number"
            value={gradient}
            onChange={(e) => setGradient(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Área Valvular Aórtica</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 412: Continuity Equation for Aortic Valve Area
// ----------------------------------------------------
export const ContinuityEquationCalculator: React.FC = () => {
  const [lvotD, setLvotD] = useState(2.0);
  const [vtiLvot, setVtiLvot] = useState(18);
  const [vtiAorta, setVtiAorta] = useState(65);

  const res = calculateContinuityAorticArea({
    lvotDiameterCm: lvotD,
    vtiLvotCm: vtiLvot,
    vtiAortaCm: vtiAorta
  });

  return (
    <CardWrapper title="Ecuación de Continuidad para Área Aórtica" subtitle="Cuantificación ecocardiográfica de estenosis aórtica">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Diámetro TSVI (cm)</label>
          <input
            type="number"
            step="0.1"
            value={lvotD}
            onChange={(e) => setLvotD(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">VTI en TSVI (cm)</label>
          <input
            type="number"
            value={vtiLvot}
            onChange={(e) => setVtiLvot(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">VTI Valvular Aórtica (cm)</label>
          <input
            type="number"
            value={vtiAorta}
            onChange={(e) => setVtiAorta(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Área Valvular Aórtica</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 413: Forrester Classification
// ----------------------------------------------------
export const ForresterCalculator: React.FC = () => {
  const [ci, setCi] = useState(2.4);
  const [pcwp, setPcwp] = useState(16);

  const res = classifyForrester({ cardiacIndex: ci, pcwp });

  return (
    <CardWrapper title="Clasificación Hemodinámica de Forrester en IAM" subtitle="Subgrupos clínicos basados en Índice Cardíaco y Presión Capilar Pulmonar">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Índice Cardíaco (L/min/m²)</label>
          <input
            type="number"
            step="0.1"
            value={ci}
            onChange={(e) => setCi(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Punto de corte: 2.2 L/min/m²</p>
        </div>
        <div>
          <label className="text-xs text-slate-300">Presión Capilar Pulmonar / PCP (mmHg)</label>
          <input
            type="number"
            value={pcwp}
            onChange={(e) => setPcwp(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Punto de corte: 18 mmHg</p>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
        <div className="text-sm font-semibold text-amber-300">{res.riskLevel}</div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 414: PAPS by Bernoulli
// ----------------------------------------------------
export const PapsBernoulliCalculator: React.FC = () => {
  const [trV, setTrV] = useState(3.0);
  const [rap, setRap] = useState(8);

  const res = calculatePaps({ trPeakVelocityMS: trV, estimatedRapMmHg: rap });

  return (
    <CardWrapper title="PAPS por Ecocardiografía (Ecuación de Bernoulli)" subtitle="Presión arterial pulmonar sistólica estimada">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Velocidad Pico Insuficiencia Tricuspídea (m/s)</label>
          <input
            type="number"
            step="0.1"
            value={trV}
            onChange={(e) => setTrV(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Presión Auricular Derecha estimada (mmHg)</label>
          <select
            value={rap}
            onChange={(e) => setRap(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          >
            <option value={3}>3 mmHg (VCI &le;2.1 cm, colapso &gt;50%)</option>
            <option value={8}>8 mmHg (Intermedia)</option>
            <option value={15}>15 mmHg (VCI &gt;2.1 cm, colapso &lt;50%)</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">PAPS Estimada</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 415: HCM Risk-SCD
// ----------------------------------------------------
export const HcmRiskScdCalculator: React.FC = () => {
  const [age, setAge] = useState(42);
  const [wall, setWall] = useState(20);
  const [la, setLa] = useState(42);
  const [gradient, setGradient] = useState(20);
  const [famHist, setFamHist] = useState(false);
  const [nsvt, setNsvt] = useState(false);
  const [syncope, setSyncope] = useState(false);

  const res = calculateHcmRiskScd({
    ageYears: age,
    maxWallThicknessMm: wall,
    laDiameterMm: la,
    maxLvotGradientMmHg: gradient,
    familyHistoryScd: famHist,
    nsvt,
    unexplainedSyncope: syncope
  });

  return (
    <CardWrapper title="HCM Risk-SCD (Miocardiopatía Hipertrófica ESC)" subtitle="Riesgo de muerte súbita cardíaca a 5 años e indicación de DAI">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Grosor máx. pared (mm)</label>
          <input
            type="number"
            value={wall}
            onChange={(e) => setWall(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Diámetro AI (mm)</label>
          <input
            type="number"
            value={la}
            onChange={(e) => setLa(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Gradiente TSVI (mmHg)</label>
          <input
            type="number"
            value={gradient}
            onChange={(e) => setGradient(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={famHist} onChange={(e) => setFamHist(e.target.checked)} className="rounded" />
          Historia familiar de MSC
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={nsvt} onChange={(e) => setNsvt(e.target.checked)} className="rounded" />
          TV no sostenida (Holter)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={syncope} onChange={(e) => setSyncope(e.target.checked)} className="rounded" />
          Síncope inexplicable
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Riesgo MSC a 5 años</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 416: CHA2DS2-VA (ESC 2024 without sex factor)
// ----------------------------------------------------
export const Cha2ds2VaCalculator: React.FC = () => {
  const [chf, setChf] = useState(false);
  const [htn, setHtn] = useState(true);
  const [ageCategory, setAgeCategory] = useState<'under65' | '65_74' | '75plus'>('under65');
  const [dm, setDm] = useState(false);
  const [stroke, setStroke] = useState(false);
  const [vasc, setVasc] = useState(false);

  const res = calculateCha2ds2Va({
    chf,
    hypertension: htn,
    age75OrMore: ageCategory === '75plus',
    age65To74: ageCategory === '65_74',
    diabetes: dm,
    strokeOrTia: stroke,
    vascularDisease: vasc
  });

  return (
    <CardWrapper title="Score CHA₂DS₂-VA (Guías ESC 2024)" subtitle="Estratificación tromboembólica en Fibrilación Auricular sin factor sexo">
      <div className="space-y-2">
        <div className="mb-2">
          <label className="text-xs text-slate-300 block mb-1">Edad del Paciente</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setAgeCategory('under65')}
              className={`p-2 rounded text-xs border ${ageCategory === 'under65' ? 'bg-teal-500/20 border-teal-500 text-teal-300' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
            >
              &lt; 65 años (0)
            </button>
            <button
              type="button"
              onClick={() => setAgeCategory('65_74')}
              className={`p-2 rounded text-xs border ${ageCategory === '65_74' ? 'bg-teal-500/20 border-teal-500 text-teal-300' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
            >
              65-74 años (+1)
            </button>
            <button
              type="button"
              onClick={() => setAgeCategory('75plus')}
              className={`p-2 rounded text-xs border ${ageCategory === '75plus' ? 'bg-teal-500/20 border-teal-500 text-teal-300' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
            >
              ≥ 75 años (+2)
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input type="checkbox" checked={chf} onChange={(e) => setChf(e.target.checked)} className="rounded" />
          C - Falla Cardíaca o FEVI &le; 40% (+1)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input type="checkbox" checked={htn} onChange={(e) => setHtn(e.target.checked)} className="rounded" />
          H - Hipertensión arterial (+1)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input type="checkbox" checked={dm} onChange={(e) => setDm(e.target.checked)} className="rounded" />
          D - Diabetes mellitus (+1)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input type="checkbox" checked={stroke} onChange={(e) => setStroke(e.target.checked)} className="rounded" />
          S₂ - ACV previo, AIT o tromboembolismo (+2)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input type="checkbox" checked={vasc} onChange={(e) => setVasc(e.target.checked)} className="rounded" />
          V - Enfermedad Vascular (IAM, EAP, placa aórtica) (+1)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Puntaje CHA₂DS₂-VA</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} / 8</span>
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

// ----------------------------------------------------
// Tool 417: ECG LVH Voltage Criteria
// ----------------------------------------------------
export const LvhEcgCalculator: React.FC = () => {
  const [sv1, setSv1] = useState(15);
  const [rv5, setRv5] = useState(22);
  const [ravl, setRavl] = useState(10);
  const [sv3, setSv3] = useState(12);
  const [ri, setRi] = useState(11);
  const [siii, setSiii] = useState(8);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = evaluateLvhEcg({
    sV1Mm: sv1,
    rV5OrV6Mm: rv5,
    rAvlMm: ravl,
    sV3Mm: sv3,
    rIMm: ri,
    sIIIMm: siii,
    sex
  });

  return (
    <CardWrapper title="Criterios ECG de Hipertrofia Ventricular Izquierda" subtitle="Sokolow-Lyon, Cornell Voltage y Gubner-Ungerleider">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">S en V1 (mm)</label>
          <input
            type="number"
            value={sv1}
            onChange={(e) => setSv1(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">R en V5/V6 (mm)</label>
          <input
            type="number"
            value={rv5}
            onChange={(e) => setRv5(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">R en aVL (mm)</label>
          <input
            type="number"
            value={ravl}
            onChange={(e) => setRavl(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">S en V3 (mm)</label>
          <input
            type="number"
            value={sv3}
            onChange={(e) => setSv3(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input
            type="radio"
            name="sex-lvh"
            checked={sex === 'male'}
            onChange={() => setSex('male')}
          />
          Hombre (Corte Cornell &gt; 28 mm)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input
            type="radio"
            name="sex-lvh"
            checked={sex === 'female'}
            onChange={() => setSex('female')}
          />
          Mujer (Corte Cornell &gt; 20 mm)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Resultado Electrocardiográfico</span>
          <span className="text-lg font-bold text-teal-400">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 418: Tei Index
// ----------------------------------------------------
export const TeiIndexCalculator: React.FC = () => {
  const [ivct, setIvct] = useState(38);
  const [ivrt, setIvrt] = useState(48);
  const [et, setEt] = useState(260);
  const [ventricle, setVentricle] = useState<'left' | 'right'>('left');

  const res = calculateTeiIndex({ ivctMs: ivct, ivrtMs: ivrt, etMs: et, ventricle });

  return (
    <CardWrapper title="Índice de Rendimiento Miocárdico (Índice de Tei)" subtitle="Evaluación combinada de función sistólica y diastólica">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">IVCT (ms) - Contracción Isovolumétrica</label>
          <input
            type="number"
            value={ivct}
            onChange={(e) => setIvct(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">IVRT (ms) - Relajación Isovolumétrica</label>
          <input
            type="number"
            value={ivrt}
            onChange={(e) => setIvrt(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">ET (ms) - Tiempo de Eyección</label>
          <input
            type="number"
            value={et}
            onChange={(e) => setEt(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={ventricle === 'left'} onChange={() => setVentricle('left')} />
          Ventrículo Izquierdo (Normal &le; 0.40)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={ventricle === 'right'} onChange={() => setVentricle('right')} />
          Ventrículo Derecho (Normal &le; 0.28)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Índice de Tei</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 419: Fractional Shortening
// ----------------------------------------------------
export const FractionalShorteningCalculator: React.FC = () => {
  const [lvedd, setLvedd] = useState(52);
  const [lvesd, setLvesd] = useState(36);

  const res = calculateFractionalShortening({ lveddMm: lvedd, lvesdMm: lvesd });

  return (
    <CardWrapper title="Fracción de Acortamiento Ventricular Izquierdo (FS)" subtitle="Contractilidad radial ecocardiográfica del VI en modo M">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Diámetro Telediastólico VI / DTDVI (mm)</label>
          <input
            type="number"
            value={lvedd}
            onChange={(e) => setLvedd(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Diámetro Telesistólico VI / DTSVI (mm)</label>
          <input
            type="number"
            value={lvesd}
            onChange={(e) => setLvesd(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Fracción de Acortamiento</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 420: Teichholz LVEF
// ----------------------------------------------------
export const TeichholzCalculator: React.FC = () => {
  const [eddCm, setEddCm] = useState(5.0);
  const [esdCm, setEsdCm] = useState(3.4);

  const res = calculateTeichholzLvef({ lveddCm: eddCm, lvesdCm: esdCm });

  return (
    <CardWrapper title="FEVI por Método Ecocardiográfico de Teichholz" subtitle="Estimación de volúmenes ventriculares a partir de diámetros en modo M">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Diámetro Diastólico (cm)</label>
          <input
            type="number"
            step="0.1"
            value={eddCm}
            onChange={(e) => setEddCm(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Diámetro Sistólico (cm)</label>
          <input
            type="number"
            step="0.1"
            value={esdCm}
            onChange={(e) => setEsdCm(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">FEVI Teichholz</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 421: Cardiac K+ Deficit
// ----------------------------------------------------
export const CardiacKDeficitCalculator: React.FC = () => {
  const [currentK, setCurrentK] = useState(3.2);
  const [targetK, setTargetK] = useState(4.5);
  const [weight, setWeight] = useState(70);

  const res = calculateCardiacKCorrection({ currentK, targetK, weightKg: weight });

  return (
    <CardWrapper title="Déficit de Potasio en Arritmias Ventriculares" subtitle="Cálculo de reposición segura con objetivo K+ 4.0 - 4.5 mEq/L">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Potasio Actual (mEq/L)</label>
          <input
            type="number"
            step="0.1"
            value={currentK}
            onChange={(e) => setCurrentK(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Potasio Meta (mEq/L)</label>
          <input
            type="number"
            step="0.1"
            value={targetK}
            onChange={(e) => setTargetK(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Peso (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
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

// ----------------------------------------------------
// Tool 422: Brugada Algorithm
// ----------------------------------------------------
export const BrugadaAlgorithmCalculator: React.FC = () => {
  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);
  const [s4, setS4] = useState(false);

  const res = evaluateBrugadaAlgorithm({
    step1AbsenceOfRS: s1,
    step2RsIntervalOver100Ms: s2,
    step3AvDissociation: s3,
    step4MorphologyCriteria: s4
  });

  return (
    <CardWrapper title="Algoritmo de Brugada para Taquicardia de Complejo Ancho" subtitle="Diferenciación de TV vs TSV con aberrancia de conducción">
      <div className="space-y-3">
        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s1} onChange={(e) => setS1(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">Paso 1: ¿Ausencia de complejo RS en TODAS las derivaciones precordiales V1-V6?</div>
            <div className="text-[11px] text-slate-400">Concordancia positiva o negativa completa en V1-V6. Si SÍ → TV.</div>
          </div>
        </label>

        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s2} onChange={(e) => setS2(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">Paso 2: ¿Intervalo RS &gt; 100 ms en alguna derivación precordial?</div>
            <div className="text-[11px] text-slate-400">Desde el inicio de la onda R hasta el nadir de la onda S. Si SÍ → TV.</div>
          </div>
        </label>

        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s3} onChange={(e) => setS3(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">Paso 3: ¿Disociación auriculoventricular presente?</div>
            <div className="text-[11px] text-slate-400">Ondas P disociadas independientes, latidos de fusión o latidos de captura. Si SÍ → TV.</div>
          </div>
        </label>

        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s4} onChange={(e) => setS4(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">Paso 4: ¿Criterios morfológicos clásicos de TV en V1/V2 Y V6?</div>
            <div className="text-[11px] text-slate-400">Morfología de BRD o BRI compatible con origen ventricular en ambas derivaciones. Si SÍ → TV.</div>
          </div>
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};
