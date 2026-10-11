import React, { useState } from 'react';
import {
  evaluateVereckeiAlgorithm,
  evaluatePegueroLoPresti,
  calculateModifiedShockIndex,
  calculateMdrd4Egfr,
  calculateCkdEpi2012CystatinC,
  calculateCkdEpi2021Combined,
  calculateFasEgfr,
  calculateMayoQuadraticGfr,
  calculateKineticEgfr,
  evaluateKdigoAki,
  evaluateRifleCriteria,
  evaluateAkinCriteria,
  calculateKfre4
} from '../../calculators/nephroBatch3';
import { Activity, ShieldCheck, AlertCircle, Heart, Zap } from 'lucide-react';

const CardWrapper: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children
}) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
    <div>
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <Activity className="w-5 h-5 text-teal-400" />
        {title}
      </h3>
      {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// ----------------------------------------------------
// Tool 423: Vereckei aVR Algorithm
// ----------------------------------------------------
export const VereckeiCalculator: React.FC = () => {
  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);
  const [s4, setS4] = useState(false);

  const res = evaluateVereckeiAlgorithm({
    initialRWave: s1,
    initialRorQWidthOver40Ms: s2,
    notchOnDescendingLimb: s3,
    viVtRatioLessOrEqual1: s4
  });

  return (
    <CardWrapper title="Algoritmo de Vereckei en aVR para Taquicardia Ventricular" subtitle="Diferenciación de TV vs TSV utilizando exclusivamente la derivación aVR">
      <div className="space-y-2">
        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s1} onChange={(e) => setS1(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">1. ¿Onda R inicial en aVR?</div>
            <div className="text-[11px] text-slate-400">Si SÍ → TV (no requiere evaluar pasos posteriores).</div>
          </div>
        </label>
        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s2} onChange={(e) => setS2(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">2. ¿Anchura de onda r o q inicial &gt; 40 ms en aVR?</div>
            <div className="text-[11px] text-slate-400">Onda inicial ancha sugestiva de origen ventricular. Si SÍ → TV.</div>
          </div>
        </label>
        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s3} onChange={(e) => setS3(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">3. ¿Muesca en la rama descendente de un complejo predominantemente negativo en aVR?</div>
            <div className="text-[11px] text-slate-400">Si SÍ → TV.</div>
          </div>
        </label>
        <label className="flex items-start gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700 cursor-pointer">
          <input type="checkbox" checked={s4} onChange={(e) => setS4(e.target.checked)} className="mt-0.5 rounded" />
          <div>
            <div className="text-xs font-semibold text-white">4. ¿Cociente vi/vt &le; 1.0 en aVR?</div>
            <div className="text-[11px] text-slate-400">Velocidad de activación inicial más lenta o igual que la terminal. Si SÍ → TV.</div>
          </div>
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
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
// Tool 424: Peguero-Lo Presti
// ----------------------------------------------------
export const PegueroLoPrestiCalculator: React.FC = () => {
  const [deepestS, setDeepestS] = useState(18);
  const [sv4, setSv4] = useState(12);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = evaluatePegueroLoPresti({ deepestSWaveMm: deepestS, sWaveV4Mm: sv4, sex });

  return (
    <CardWrapper title="Criterios de Peguero-Lo Presti para HVI" subtitle="Criterio electrocardiográfico moderno de mayor sensibilidad para hipertrofia ventricular">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Onda S más profunda en cualquier derivación (SD en mm)</label>
          <input
            type="number"
            value={deepestS}
            onChange={(e) => setDeepestS(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Onda S en derivación V4 (SV4 en mm)</label>
          <input
            type="number"
            value={sv4}
            onChange={(e) => setSv4(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} />
          Hombre (Corte &ge; 28 mm)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} />
          Mujer (Corte &ge; 23 mm)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Suma Voltaje SD + SV4</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 425: Modified Shock Index (MSI)
// ----------------------------------------------------
export const ModifiedShockIndexCalculator: React.FC = () => {
  const [hr, setHr] = useState(88);
  const [sbp, setSbp] = useState(115);
  const [dbp, setDbp] = useState(75);

  const res = calculateModifiedShockIndex({ heartRate: hr, sbp, dbp });

  return (
    <CardWrapper title="Índice de Choque Modificado (MSI = FC / PAM)" subtitle="Detección precoz de hipoperfusión tisular y shock oculto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Frecuencia Cardíaca (lpm)</label>
          <input
            type="number"
            value={hr}
            onChange={(e) => setHr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">PAS (mmHg)</label>
          <input
            type="number"
            value={sbp}
            onChange={(e) => setSbp(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">PAD (mmHg)</label>
          <input
            type="number"
            value={dbp}
            onChange={(e) => setDbp(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">MSI (FC / PAM)</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 426: MDRD-4 IDMS
// ----------------------------------------------------
export const Mdrd4Calculator: React.FC = () => {
  const [scr, setScr] = useState(1.1);
  const [age, setAge] = useState(58);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [isBlack, setIsBlack] = useState(false);

  const res = calculateMdrd4Egfr({ serumCreatinine: scr, age, sex, isBlack });

  return (
    <CardWrapper title="TFG por Ecuación MDRD-4 IDMS" subtitle="Tasa de filtración glomerular estandarizada">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Creatinina Sérica (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={scr}
            onChange={(e) => setScr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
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
          <input type="checkbox" checked={isBlack} onChange={(e) => setIsBlack(e.target.checked)} className="rounded" />
          Raza Negra
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG Estimada</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 427: CKD-EPI 2012 Cystatin C
// ----------------------------------------------------
export const CkdEpi2012CystatinCCalculator: React.FC = () => {
  const [cys, setCys] = useState(0.85);
  const [age, setAge] = useState(55);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculateCkdEpi2012CystatinC({ cystatinC: cys, age, sex });

  return (
    <CardWrapper title="TFG por CKD-EPI 2012 con Cistatina C" subtitle="Estimación de función renal independiente de masa muscular y creatinina">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Cistatina C sérica (mg/L)</label>
          <input
            type="number"
            step="0.05"
            value={cys}
            onChange={(e) => setCys(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG Cistatina C</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 428: CKD-EPI 2021 Creatinine-Cystatin C Combined
// ----------------------------------------------------
export const CkdEpi2021CombinedCalculator: React.FC = () => {
  const [scr, setScr] = useState(1.0);
  const [cys, setCys] = useState(0.9);
  const [age, setAge] = useState(60);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculateCkdEpi2021Combined({ serumCreatinine: scr, cystatinC: cys, age, sex });

  return (
    <CardWrapper title="TFG CKD-EPI 2021 Combinada (Creatinina + Cistatina C)" subtitle="Ecuación de mayor exactitud validada recomendada por KDIGO">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Creatinina (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={scr}
            onChange={(e) => setScr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Cistatina C (mg/L)</label>
          <input
            type="number"
            step="0.05"
            value={cys}
            onChange={(e) => setCys(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG Combinada Cr-Cys</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 429: FAS (Full Age Spectrum)
// ----------------------------------------------------
export const FasEgfrCalculator: React.FC = () => {
  const [scr, setScr] = useState(0.85);
  const [age, setAge] = useState(38);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculateFasEgfr({ serumCreatinine: scr, age, sex });

  return (
    <CardWrapper title="TFG por Ecuación FAS (Full Age Spectrum)" subtitle="Fórmula continua desde la infancia hasta la senescencia">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Creatinina (mg/dL)</label>
          <input
            type="number"
            step="0.05"
            value={scr}
            onChange={(e) => setScr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG FAS</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 430: Mayo Quadratic GFR
// ----------------------------------------------------
export const MayoQuadraticCalculator: React.FC = () => {
  const [scr, setScr] = useState(0.9);
  const [age, setAge] = useState(45);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculateMayoQuadraticGfr({ serumCreatinine: scr, age, sex });

  return (
    <CardWrapper title="TFG Fórmula Cuadrática de Clínica Mayo" subtitle="Precisión en donantes y pacientes con función renal conservada">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Creatinina (mg/dL)</label>
          <input
            type="number"
            step="0.05"
            value={scr}
            onChange={(e) => setScr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'male'} onChange={() => setSex('male')} /> Hombre
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="radio" checked={sex === 'female'} onChange={() => setSex('female')} /> Mujer
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG Cuadrática Mayo</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 431: Kinetic eGFR
// ----------------------------------------------------
export const KineticEgfrCalculator: React.FC = () => {
  const [bCr, setBCr] = useState(1.0);
  const [bEgfr, setBEgfr] = useState(85);
  const [cr1, setCr1] = useState(1.3);
  const [cr2, setCr2] = useState(2.2);
  const [hours, setHours] = useState(24);
  const [weight, setWeight] = useState(70);

  const res = calculateKineticEgfr({
    baselineCr: bCr,
    baselineEgfr: bEgfr,
    initialCr: cr1,
    currentCr: cr2,
    hoursBetween: hours,
    weightKg: weight
  });

  return (
    <CardWrapper title="TFG Cinética (Kinetic eGFR) en IRA Inestable" subtitle="Estimación de función renal en tiempo real fuera del estado estacionario">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Creatinina Basal (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={bCr}
            onChange={(e) => setBCr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">TFG Basal (mL/min)</label>
          <input
            type="number"
            value={bEgfr}
            onChange={(e) => setBEgfr(Number(e.target.value))}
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
        <div>
          <label className="text-xs text-slate-300">Cr Tiempo 1 (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={cr1}
            onChange={(e) => setCr1(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Cr Tiempo 2 (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={cr2}
            onChange={(e) => setCr2(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Horas entre mediciones</label>
          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">TFG Cinética Instantánea</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 432: KDIGO AKI
// ----------------------------------------------------
export const KdigoAkiCalculator: React.FC = () => {
  const [bCr, setBCr] = useState(1.0);
  const [cCr, setCCr] = useState(2.2);
  const [inc48, setInc48] = useState(0.5);
  const [uo, setUo] = useState(0.4);
  const [oligoH, setOligoH] = useState(14);
  const [rrt, setRrt] = useState(false);

  const res = evaluateKdigoAki({
    baselineCr: bCr,
    currentCr: cCr,
    crIncrease48h: inc48,
    urineOutputMlKgH: uo,
    oliguriaHours: oligoH,
    receivedRrt: rrt
  });

  return (
    <CardWrapper title="Criterios KDIGO para Injuria Renal Aguda (IRA)" subtitle="Estadificación clínica por creatinina sérica y ritmo diurético">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Cr Basal (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={bCr}
            onChange={(e) => setBCr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Cr Actual (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={cCr}
            onChange={(e) => setCCr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Aumento Cr en 48h (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={inc48}
            onChange={(e) => setInc48(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Diuresis (mL/kg/h)</label>
          <input
            type="number"
            step="0.1"
            value={uo}
            onChange={(e) => setUo(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Horas de oliguria (&lt;0.5)</label>
          <input
            type="number"
            value={oligoH}
            onChange={(e) => setOligoH(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input type="checkbox" checked={rrt} onChange={(e) => setRrt(e.target.checked)} className="rounded" />
            Terapia de Reemplazo Renal
          </label>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
        <div className="text-sm font-semibold text-amber-300">{res.riskLevel}</div>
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

// ----------------------------------------------------
// Tool 433: RIFLE Criteria
// ----------------------------------------------------
export const RifleCalculator: React.FC = () => {
  const [crFold, setCrFold] = useState(2.0);
  const [gfrDrop, setGfrDrop] = useState(50);
  const [uoHours, setUoHours] = useState(12);

  const res = evaluateRifleCriteria({ crFoldIncrease: crFold, gfrDecreasePercent: gfrDrop, urineOutputHoursUnder05: uoHours });

  return (
    <CardWrapper title="Criterios RIFLE para Lesión Renal Aguda" subtitle="Estratificación: Risk, Injury, Failure, Loss, End-stage">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Aumento de Cr respecto a basal (veces)</label>
          <input
            type="number"
            step="0.5"
            value={crFold}
            onChange={(e) => setCrFold(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Caída de TFG (%)</label>
          <input
            type="number"
            value={gfrDrop}
            onChange={(e) => setGfrDrop(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Horas de oliguria (&lt;0.5 mL/kg/h)</label>
          <input
            type="number"
            value={uoHours}
            onChange={(e) => setUoHours(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 434: AKIN Criteria
// ----------------------------------------------------
export const AkinCalculator: React.FC = () => {
  const [absInc, setAbsInc] = useState(0.4);
  const [foldInc, setFoldInc] = useState(1.6);
  const [uoHours, setUoHours] = useState(8);

  const res = evaluateAkinCriteria({ crAbsoluteIncrease48h: absInc, crFoldIncrease: foldInc, urineOutputHoursUnder05: uoHours });

  return (
    <CardWrapper title="Criterios AKIN para Injuria Renal Aguda" subtitle="Estadificación aguda estricta en ventana temporal de 48 horas">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">Aumento absoluto Cr en 48h (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={absInc}
            onChange={(e) => setAbsInc(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Aumento relativo (veces sobre basal)</label>
          <input
            type="number"
            step="0.1"
            value={foldInc}
            onChange={(e) => setFoldInc(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Horas de oliguria (&lt;0.5 mL/kg/h)</label>
          <input
            type="number"
            value={uoHours}
            onChange={(e) => setUoHours(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="text-base font-bold text-teal-300">{res.score}</div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 435: KFRE 4-Variable Equation
// ----------------------------------------------------
export const Kfre4Calculator: React.FC = () => {
  const [age, setAge] = useState(62);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [egfr, setEgfr] = useState(30);
  const [acr, setAcr] = useState(350);

  const res = calculateKfre4({ age, sex, egfr, acrMgG: acr });

  return (
    <CardWrapper title="Ecuación KFRE de Riesgo de Falla Renal (4 Variables)" subtitle="Probabilidad de necesidad de diálisis o trasplante renal a 2 y 5 años">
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
          <label className="text-xs text-slate-300">TFG (mL/min/1.73m²)</label>
          <input
            type="number"
            value={egfr}
            onChange={(e) => setEgfr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">ACR urinario (mg/g)</label>
          <input
            type="number"
            value={acr}
            onChange={(e) => setAcr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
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

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Riesgo KFRE</span>
          <span className="text-lg font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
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
