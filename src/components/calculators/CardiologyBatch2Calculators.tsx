import React, { useState } from 'react';
import {
  calculatePreciseDapt,
  evaluateArcHbr,
  calculateCrusadeScore,
  calculateAtriaStrokeScore,
  calculateAtriaBleedingScore,
  calculateOrbitScore,
  calculateMehranScore,
  evaluateDukeCriteria,
  evaluateJonesCriteria,
  calculateEuroScore2,
  calculateBogossianQtc,
  calculateSvri,
  calculateFickCardiacOutput
} from '../../calculators/cardiologyBatch2';
import { ShieldAlert, Activity, Heart, AlertTriangle, CheckCircle, Info } from 'lucide-react';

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
// Tool 398: PRECISE-DAPT
// ----------------------------------------------------
export const PreciseDaptCalculator: React.FC = () => {
  const [age, setAge] = useState(65);
  const [crcl, setCrcl] = useState(70);
  const [hb, setHb] = useState(13.5);
  const [wbc, setWbc] = useState(7.5);
  const [priorBleed, setPriorBleed] = useState(false);

  const res = calculatePreciseDapt({
    age,
    crcl,
    hemoglobin: hb,
    wbc,
    priorBleeding: priorBleed
  });

  return (
    <CardWrapper title="Score PRECISE-DAPT" subtitle="Riesgo de sangrado extrahospitalario post-ICP para duración de DAPT">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-300">Edad (años)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300">Aclaramiento Creatinina (mL/min)</label>
          <input
            type="number"
            value={crcl}
            onChange={(e) => setCrcl(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300">Hemoglobina (g/dL)</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300">Leucocitos (10⁹/L)</label>
          <input
            type="number"
            step="0.1"
            value={wbc}
            onChange={(e) => setWbc(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer pt-2">
        <input
          type="checkbox"
          checked={priorBleed}
          onChange={(e) => setPriorBleed(e.target.checked)}
          className="rounded bg-slate-800 border-slate-700 text-teal-500 focus:ring-teal-400"
        />
        <span className="text-sm text-slate-200">Antecedente de sangrado espontáneo previo</span>
      </label>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium">PUNTUACIÓN TOTAL</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} pts</span>
        </div>
        <div className="text-sm font-semibold text-amber-300">{res.riskLevel}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <div className="mt-2 text-xs text-slate-400">
          <ul className="list-disc pl-4 space-y-1">
            {res.recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </div>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 399: ARC-HBR
// ----------------------------------------------------
export const ArcHbrCalculator: React.FC = () => {
  const [majorCount, setMajorCount] = useState(0);
  const [minorCount, setMinorCount] = useState(1);

  const res = evaluateArcHbr({ majorCriteriaCount: majorCount, minorCriteriaCount: minorCount });

  return (
    <CardWrapper title="Criterios ARC-HBR" subtitle="Alto Riesgo de Sangrado tras Intervencionismo Coronario">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-300">Criterios Mayores presentes (0 a 10)</label>
          <input
            type="number"
            min="0"
            max="10"
            value={majorCount}
            onChange={(e) => setMajorCount(Math.max(0, Number(e.target.value)))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
          <p className="text-[11px] text-slate-400 mt-1">OAC crónica, eGFR &lt;30, Hb &lt;11, sangrado &lt;6m, plaquetas &lt;50k, cirrosis.</p>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-300">Criterios Menores presentes (0 a 10)</label>
          <input
            type="number"
            min="0"
            max="10"
            value={minorCount}
            onChange={(e) => setMinorCount(Math.max(0, Number(e.target.value)))}
            className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
          />
          <p className="text-[11px] text-slate-400 mt-1">Edad ≥75, eGFR 30-59, Hb 11-12.9 (H) / 11-11.9 (M), sangrado &lt;12m, AINEs.</p>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-sm font-semibold text-teal-300">{res.riskLevel}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 400: CRUSADE Bleeding
// ----------------------------------------------------
export const CrusadeBleedingCalculator: React.FC = () => {
  const [hct, setHct] = useState(38);
  const [crcl, setCrcl] = useState(65);
  const [hr, setHr] = useState(82);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [sbp, setSbp] = useState(125);
  const [hf, setHf] = useState(false);
  const [vasc, setVasc] = useState(false);
  const [dm, setDm] = useState(false);

  const res = calculateCrusadeScore({
    hematocrit: hct,
    crcl,
    heartRate: hr,
    sex,
    systolicBp: sbp,
    signsOfHeartFailure: hf,
    priorVascularDisease: vasc,
    diabetes: dm
  });

  return (
    <CardWrapper title="Score CRUSADE para Sangrado en NSTEMI" subtitle="Hemorragia intrahospitalaria mayor">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Hematocrito (%)</label>
          <input
            type="number"
            value={hct}
            onChange={(e) => setHct(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">CrCl (mL/min)</label>
          <input
            type="number"
            value={crcl}
            onChange={(e) => setCrcl(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Frecuencia Cardíaca</label>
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
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={sex === 'female'}
            onChange={(e) => setSex(e.target.checked ? 'female' : 'male')}
            className="rounded bg-slate-800"
          />
          Sexo Femenino
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={hf}
            onChange={(e) => setHf(e.target.checked)}
            className="rounded bg-slate-800"
          />
          Signos de Falla Cardíaca
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={vasc}
            onChange={(e) => setVasc(e.target.checked)}
            className="rounded bg-slate-800"
          />
          Enf. Vascular Previa
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={dm}
            onChange={(e) => setDm(e.target.checked)}
            className="rounded bg-slate-800"
          />
          Diabetes Mellitus
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Puntaje CRUSADE</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} pts</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 401: ATRIA Stroke
// ----------------------------------------------------
export const AtriaStrokeCalculator: React.FC = () => {
  const [priorStroke, setPriorStroke] = useState(false);
  const [age, setAge] = useState(70);
  const [female, setFemale] = useState(false);
  const [dm, setDm] = useState(false);
  const [chf, setChf] = useState(false);
  const [htn, setHtn] = useState(true);
  const [proteinuria, setProteinuria] = useState(false);
  const [renal, setRenal] = useState(false);

  const res = calculateAtriaStrokeScore({
    priorStroke,
    age,
    female,
    diabetes: dm,
    chf,
    hypertension: htn,
    proteinuria,
    severeRenalDisease: renal
  });

  return (
    <CardWrapper title="Score ATRIA para ACV en Fibrilación Auricular" subtitle="Estratificación de riesgo tromboembólico alternativo">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-300">Edad del paciente</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div className="space-y-2 pt-2">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={priorStroke}
              onChange={(e) => setPriorStroke(e.target.checked)}
              className="rounded bg-slate-800"
            />
            ACV / AIT previo (+8 pts)
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={female}
              onChange={(e) => setFemale(e.target.checked)}
              className="rounded bg-slate-800"
            />
            Sexo Femenino (+1)
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-1">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={dm} onChange={(e) => setDm(e.target.checked)} className="rounded" /> Diabetes
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={chf} onChange={(e) => setChf(e.target.checked)} className="rounded" /> Insuf. Cardíaca
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={htn} onChange={(e) => setHtn(e.target.checked)} className="rounded" /> Hipertensión
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={proteinuria} onChange={(e) => setProteinuria(e.target.checked)} className="rounded" /> Proteinuria
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Score ATRIA</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} / 15</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 402: ATRIA Bleeding
// ----------------------------------------------------
export const AtriaBleedingCalculator: React.FC = () => {
  const [anemia, setAnemia] = useState(false);
  const [renal, setRenal] = useState(false);
  const [age75, setAge75] = useState(false);
  const [priorBleed, setPriorBleed] = useState(false);
  const [htn, setHtn] = useState(true);

  const res = calculateAtriaBleedingScore({
    anemia,
    severeRenalDisease: renal,
    age75OrMore: age75,
    priorHemorrhage: priorBleed,
    hypertension: htn
  });

  return (
    <CardWrapper title="Score ATRIA para Sangrado" subtitle="Riesgo de hemorragia en pacientes con fibrilación auricular">
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={anemia} onChange={(e) => setAnemia(e.target.checked)} className="rounded" />
          Anemia (Hb &lt;13 H / &lt;12 M) (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={renal} onChange={(e) => setRenal(e.target.checked)} className="rounded" />
          Enfermedad renal severa (eGFR &lt;30 o diálisis) (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={age75} onChange={(e) => setAge75(e.target.checked)} className="rounded" />
          Edad ≥ 75 años (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={priorBleed} onChange={(e) => setPriorBleed(e.target.checked)} className="rounded" />
          Hemorragia previa documentada (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={htn} onChange={(e) => setHtn(e.target.checked)} className="rounded" />
          Hipertensión arterial (+1 pt)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Puntos ATRIA Bleed</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} / 10</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 403: ORBIT Bleeding
// ----------------------------------------------------
export const OrbitBleedingCalculator: React.FC = () => {
  const [age74, setAge74] = useState(false);
  const [anemia, setAnemia] = useState(false);
  const [bleedHist, setBleedHist] = useState(false);
  const [renal, setRenal] = useState(false);
  const [antiplat, setAntiplat] = useState(false);

  const res = calculateOrbitScore({
    age74OrMore: age74,
    anemiaOrLowHct: anemia,
    bleedingHistory: bleedHist,
    insufficientRenalFunction: renal,
    treatmentWithAntiplatelet: antiplat
  });

  return (
    <CardWrapper title="Score ORBIT de Sangrado en FA" subtitle="Escala de 5 factores para riesgo hemorrágico">
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={age74} onChange={(e) => setAge74(e.target.checked)} className="rounded" />
          Older age: Edad ≥ 74 años (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={anemia} onChange={(e) => setAnemia(e.target.checked)} className="rounded" />
          Reduced Hb/Hct: Anemia (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={bleedHist} onChange={(e) => setBleedHist(e.target.checked)} className="rounded" />
          Bleeding history: Sangrado previo (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={renal} onChange={(e) => setRenal(e.target.checked)} className="rounded" />
          Insufficient renal function: eGFR &lt;60 mL/min (+1 pt)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input type="checkbox" checked={antiplat} onChange={(e) => setAntiplat(e.target.checked)} className="rounded" />
          Treatment with antiplatelet (+1 pt)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Puntaje ORBIT</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} / 7</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 404: Mehran Score
// ----------------------------------------------------
export const MehranScoreCalculator: React.FC = () => {
  const [hypo, setHypo] = useState(false);
  const [iabp, setIabp] = useState(false);
  const [chf, setChf] = useState(false);
  const [age75, setAge75] = useState(false);
  const [anemia, setAnemia] = useState(false);
  const [dm, setDm] = useState(false);
  const [volume, setVolume] = useState(200);
  const [scr, setScr] = useState(1.2);

  const res = calculateMehranScore({
    hypotension: hypo,
    iabp,
    chf,
    ageOver75: age75,
    anemia,
    diabetes: dm,
    contrastVolumeMl: volume,
    serumCreatinine: scr
  });

  return (
    <CardWrapper title="Score de Mehran para Nefropatía por Contraste" subtitle="Riesgo de NIC y diálisis post-ICP">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-300">Volumen de contraste (mL)</label>
          <input
            type="number"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Creatinina basal (mg/dL)</label>
          <input
            type="number"
            step="0.1"
            value={scr}
            onChange={(e) => setScr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pt-2">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={hypo} onChange={(e) => setHypo(e.target.checked)} className="rounded" /> Hipotensión (+5)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={iabp} onChange={(e) => setIabp(e.target.checked)} className="rounded" /> BCIAo (+5)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={chf} onChange={(e) => setChf(e.target.checked)} className="rounded" /> Falla cardíaca (+5)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={age75} onChange={(e) => setAge75(e.target.checked)} className="rounded" /> Edad &gt; 75 (+4)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={anemia} onChange={(e) => setAnemia(e.target.checked)} className="rounded" /> Anemia (+3)
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={dm} onChange={(e) => setDm(e.target.checked)} className="rounded" /> Diabetes (+3)
        </label>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Score de Mehran</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score} pts</span>
        </div>
        <p className="text-sm font-semibold text-amber-300">{res.riskLevel}</p>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 405: Modified Duke Criteria
// ----------------------------------------------------
export const ModifiedDukeCalculator: React.FC = () => {
  const [majors, setMajors] = useState(1);
  const [minors, setMinors] = useState(2);

  const res = evaluateDukeCriteria({ majorCriteriaCount: majors, minorCriteriaCount: minors });

  return (
    <CardWrapper title="Criterios de Duke Modificados para Endocarditis" subtitle="Diagnóstico definitivo vs posible vs rechazado">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Criterios Mayores (0 a 2)</label>
          <input
            type="number"
            min="0"
            max="2"
            value={majors}
            onChange={(e) => setMajors(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Hemocultivos típicamente positivos o imagen (ETE / PET) con lesión endocárdica.</p>
        </div>
        <div>
          <label className="text-xs text-slate-300">Criterios Menores (0 a 5)</label>
          <input
            type="number"
            min="0"
            max="5"
            value={minors}
            onChange={(e) => setMinors(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Predisposición, fiebre ≥38°C, fenómenos vasculares, fenómenos inmunológicos, micro.</p>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.riskLevel}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{res.interpretation}</p>
        <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1">
          {res.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 406: Jones Criteria
// ----------------------------------------------------
export const JonesCriteriaCalculator: React.FC = () => {
  const [gas, setGas] = useState(true);
  const [majors, setMajors] = useState(2);
  const [minors, setMinors] = useState(1);

  const res = evaluateJonesCriteria({ gasEvidence: gas, majorCriteria: majors, minorCriteria: minors });

  return (
    <CardWrapper title="Criterios de Jones para Fiebre Reumática Aguda (AHA 2015)" subtitle="Diagnóstico de episodio inicial">
      <label className="flex items-center gap-2 cursor-pointer bg-slate-800/60 p-3 rounded-lg border border-slate-700">
        <input
          type="checkbox"
          checked={gas}
          onChange={(e) => setGas(e.target.checked)}
          className="rounded bg-slate-800 text-teal-500"
        />
        <span className="text-xs text-slate-200 font-medium">Evidencia de infección estreptocócica previa (ASTO elevado o cultivo faríngeo positivo)</span>
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300">Criterios Mayores (0 a 5)</label>
          <input
            type="number"
            min="0"
            max="5"
            value={majors}
            onChange={(e) => setMajors(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Carditis, poliartritis, Corea de Sydenham, eritema marginado, nódulos subcutáneos.</p>
        </div>
        <div>
          <label className="text-xs text-slate-300">Criterios Menores (0 a 4)</label>
          <input
            type="number"
            min="0"
            max="4"
            value={minors}
            onChange={(e) => setMinors(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
          <p className="text-[11px] text-slate-400 mt-1">Artralgia, fiebre, VSG/PCR elevadas, PR prolongado en ECG.</p>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-2">
        <div className="text-base font-bold text-teal-300">{res.riskLevel}</div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 407: EuroSCORE II
// ----------------------------------------------------
export const EuroScore2Calculator: React.FC = () => {
  const [age, setAge] = useState(68);
  const [female, setFemale] = useState(false);
  const [nyha, setNyha] = useState<1 | 2 | 3 | 4>(2);
  const [lvef, setLvef] = useState<'good' | 'moderate' | 'poor' | 'very_poor'>('good');
  const [urgency, setUrgency] = useState<'elective' | 'urgent' | 'emergency' | 'salvage'>('elective');

  const res = calculateEuroScore2({
    age,
    female,
    renalDysfunction: 'normal',
    extracardiacArteriopathy: false,
    poorMobility: false,
    previousCardiacSurgery: false,
    chronicLungDisease: false,
    activeEndocarditis: false,
    criticalPreoperativeState: false,
    nyhaClass: nyha,
    ccsClass4Angina: false,
    lvef,
    recentMI: false,
    pulmonaryHypertension: 'none',
    urgency,
    weightOfIntervention: 'isolated_cabg',
    thoracicAortaSurgery: false
  });

  return (
    <CardWrapper title="EuroSCORE II de Mortalidad Quirúrgica" subtitle="Riesgo de mortalidad intrahospitalaria tras cirugía cardíaca">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
          <label className="text-xs text-slate-300">Clase Funcional NYHA</label>
          <select
            value={nyha}
            onChange={(e) => setNyha(Number(e.target.value) as any)}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          >
            <option value={1}>Clase I (Sin limitación)</option>
            <option value={2}>Clase II (Limitación ligera)</option>
            <option value={3}>Clase III (Limitación marcada)</option>
            <option value={4}>Clase IV (Síntomas en reposo)</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-300">Función Ventricular (FEVI)</label>
          <select
            value={lvef}
            onChange={(e) => setLvef(e.target.value as any)}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          >
            <option value="good">Buena (&gt; 50%)</option>
            <option value="moderate">Moderada (31 - 50%)</option>
            <option value="poor">Mala (21 - 30%)</option>
            <option value="very_poor">Muy mala (≤ 20%)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        <div>
          <label className="text-xs text-slate-300">Urgencia del procedimiento</label>
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value as any)}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          >
            <option value="elective">Electiva programada</option>
            <option value="urgent">Urgente (mismo ingreso)</option>
            <option value="emergency">Emergencia (&lt;24h por inestabilidad)</option>
            <option value="salvage">Salvataje (reanimación en curso)</option>
          </select>
        </div>
        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={female}
              onChange={(e) => setFemale(e.target.checked)}
              className="rounded"
            />
            Sexo Femenino
          </label>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">MORTALIDAD ESTIMADA</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 408: Bogossian Formula QTc
// ----------------------------------------------------
export const BogossianQtcCalculator: React.FC = () => {
  const [qt, setQt] = useState(500);
  const [qrs, setQrs] = useState(150);
  const [hr, setHr] = useState(68);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculateBogossianQtc({
    measuredQtMs: qt,
    qrsDurationMs: qrs,
    heartRateBpm: hr,
    sex
  });

  return (
    <CardWrapper title="QTc Corregido por BRI (Fórmula de Bogossian)" subtitle="Ajuste del intervalo QT en presencia de Bloqueo de Rama Izquierda">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">QT medido en ECG (ms)</label>
          <input
            type="number"
            value={qt}
            onChange={(e) => setQt(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Duración del QRS (ms)</label>
          <input
            type="number"
            value={qrs}
            onChange={(e) => setQrs(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Frecuencia Cardíaca (lpm)</label>
          <input
            type="number"
            value={hr}
            onChange={(e) => setHr(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">QTc Bogossian Ajustado</span>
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
// Tool 409: SVRI
// ----------------------------------------------------
export const SvriCalculator: React.FC = () => {
  const [mapVal, setMapVal] = useState(85);
  const [cvpVal, setCvpVal] = useState(8);
  const [ciVal, setCiVal] = useState(2.8);

  const res = calculateSvri({ map: mapVal, cvp: cvpVal, cardiacIndex: ciVal });

  return (
    <CardWrapper title="Índice de Resistencia Vascular Sistémica (SVRI)" subtitle="Tono vascular indexado por área de superficie corporal">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-300">PAM (mmHg)</label>
          <input
            type="number"
            value={mapVal}
            onChange={(e) => setMapVal(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">PVC (mmHg)</label>
          <input
            type="number"
            value={cvpVal}
            onChange={(e) => setCvpVal(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Índice Cardíaco (L/min/m²)</label>
          <input
            type="number"
            step="0.1"
            value={ciVal}
            onChange={(e) => setCiVal(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">SVRI</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};

// ----------------------------------------------------
// Tool 410: Fick Cardiac Output
// ----------------------------------------------------
export const FickCardiacOutputCalculator: React.FC = () => {
  const [bsa, setBsa] = useState(1.85);
  const [hb, setHb] = useState(13.0);
  const [sao2, setSao2] = useState(97);
  const [svo2, setSvo2] = useState(70);

  const res = calculateFickCardiacOutput({
    bsaM2: bsa,
    hbGdl: hb,
    sao2Percent: sao2,
    svo2Percent: svo2
  });

  return (
    <CardWrapper title="Gasto e Índice Cardíaco por Principio de Fick" subtitle="Cálculo estándar a partir de saturación venosa y arterial">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="text-xs text-slate-300">Área SC (m²)</label>
          <input
            type="number"
            step="0.05"
            value={bsa}
            onChange={(e) => setBsa(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">Hemoglobina (g/dL)</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">SaO₂ Arterial (%)</label>
          <input
            type="number"
            value={sao2}
            onChange={(e) => setSao2(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300">SvO₂ Venosa Mixta (%)</label>
          <input
            type="number"
            value={svo2}
            onChange={(e) => setSvo2(Number(e.target.value))}
            className="w-full mt-1 p-2 bg-slate-800 border border-slate-700 rounded text-sm text-white"
          />
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-lg p-4 border border-slate-700/80 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Gasto Cardíaco</span>
          <span className="text-2xl font-bold text-teal-400 font-mono">{res.score}</span>
        </div>
        <p className="text-xs text-slate-300">{res.interpretation}</p>
      </div>
    </CardWrapper>
  );
};
