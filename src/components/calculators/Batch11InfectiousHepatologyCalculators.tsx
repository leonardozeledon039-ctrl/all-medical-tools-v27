import React, { useState } from 'react';
import {
  calculateBavenoVII,
  calculateMaddrey,
  calculateGahs,
  calculateAbic,
  calculateLille,
  calculateGasa,
  calculateSbp,
  getWestHavenCriteria,
  evaluateHrsAki,
  calculateAgeAdjustedFib4,
  calculateClifAclf,
  calculateClifAd,
  evaluateKingsCollege,
  calculateBclc,
  evaluateMilanCriteria,
  evaluateUcsfCriteria,
  calculatePhoenixScore,
  calculatePittBacteremia,
  calculateMascc,
  calculateCisne,
  calculateVancomycinAuc,
  evaluateHartfordNomogram,
  calculateDaptomycinDose,
  convertColistin,
  calculateLrinec,
  type WestHavenGrade
} from '../../calculators/batch11Tools.ts';

// 623: Baveno VII
export const BavenoVIICalculator: React.FC = () => {
  const [lsm, setLsm] = useState<number>(14);
  const [platelets, setPlatelets] = useState<number>(160000);
  const res = calculateBavenoVII({ lsmKPa: lsm, platelets, etiology: 'viral' });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Criterios de Baveno VII (Hipertensión Portal Clínicamente Significativa)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Rigidez Hepática (LSM por FibroScan, kPa)</label>
          <input
            type="number"
            value={lsm}
            onChange={(e) => setLsm(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            min="2"
            max="75"
            step="0.5"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Recuento de Plaquetas (/uL)</label>
          <input
            type="number"
            value={platelets}
            onChange={(e) => setPlatelets(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            min="10000"
            max="600000"
            step="5000"
          />
        </div>
      </div>

      <div className={`p-4 rounded-xl border ${res.canAvoidEndoscopy ? 'bg-emerald-50 border-emerald-300' : res.csphPresent ? 'bg-rose-50 border-rose-300' : 'bg-amber-50 border-amber-300'}`}>
        <p className="font-bold text-lg text-slate-800 mb-1">
          {res.canAvoidEndoscopy ? 'Bajo Riesgo: Endoscopia de cribado evitable' : res.csphPresent ? 'Alto Riesgo: CSPH Presente (Indicación de Betabloqueantes)' : 'Zona Intermedia / Indeterminada'}
        </p>
        <p className="text-sm text-slate-700">{res.recommendation}</p>
        <p className="text-xs text-slate-500 mt-2">{res.evidence}</p>
      </div>
    </div>
  );
};

// 624: Maddrey
export const MaddreyCalculator: React.FC = () => {
  const [pt, setPt] = useState<number>(22);
  const [controlPt, setControlPt] = useState<number>(12);
  const [bili, setBili] = useState<number>(14);
  const res = calculateMaddrey({ patientPT: pt, controlPT: controlPt, totalBilirubinMgDl: bili });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Función Discriminante de Maddrey (MDF - Hepatitis Alcohólica)</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Tiempo de Protrombina Paciente (s)</label>
          <input type="number" value={pt} onChange={(e) => setPt(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Tiempo de Protrombina Control (s)</label>
          <input type="number" value={controlPt} onChange={(e) => setControlPt(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Bilirrubina Total (mg/dL)</label>
          <input type="number" value={bili} onChange={(e) => setBili(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.5" />
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.severe ? 'bg-rose-50 border-rose-300' : 'bg-emerald-50 border-emerald-300'}`}>
        <p className="text-2xl font-black text-slate-800">MDF = {res.mdf}</p>
        <p className="font-semibold text-slate-700 mt-1">{res.interpretation}</p>
        <p className="text-xs text-slate-500 mt-1">Mortalidad estimada a 30 días: {res.thirtyDayMortalityEstimate}</p>
      </div>
    </div>
  );
};

// 628: GASA (SAAG)
export const GasaCalculator: React.FC = () => {
  const [serumAlb, setSerumAlb] = useState<number>(3.6);
  const [asciticAlb, setAsciticAlb] = useState<number>(1.4);
  const res = calculateGasa({ serumAlbuminGDl: serumAlb, asciticAlbuminGDl: asciticAlb });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">GASA (Gradiente de Albúmina Suero - Ascitis)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Albúmina Sérica (g/dL)</label>
          <input type="number" value={serumAlb} onChange={(e) => setSerumAlb(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Albúmina en Líquido Ascítico (g/dL)</label>
          <input type="number" value={asciticAlb} onChange={(e) => setAsciticAlb(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-blue-50 border-blue-300">
        <p className="text-2xl font-black text-slate-800">GASA = {res.gradient} g/dL</p>
        <p className="font-bold text-slate-700 mt-1">{res.portalHypertension ? 'GASA ≥ 1.1 g/dL: Hipertensión Portal Presente' : 'GASA < 1.1 g/dL: Sin Hipertensión Portal'}</p>
        <div className="mt-2 text-xs text-slate-600">
          <p className="font-semibold">Diagnósticos diferenciales principales:</p>
          <ul className="list-disc list-inside mt-1">
            {res.differentialDiagnoses.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

// 630: West Haven
export const WestHavenCalculator: React.FC = () => {
  const [grade, setGrade] = useState<WestHavenGrade>(2);
  const res = getWestHavenCriteria(grade);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Criterios de West-Haven para Encefalopatía Hepática</h3>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Seleccione el Grado Clínico:</label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {([0, 1, 2, 3, 4] as WestHavenGrade[]).map((g) => (
            <button
              key={g}
              onClick={() => setGrade(g)}
              className={`p-3 rounded-lg border font-bold text-sm ${grade === g ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
            >
              Grado {g}
            </button>
          ))}
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300 space-y-2">
        <p className="font-bold text-slate-900 text-lg">{res.title}</p>
        <p className="text-sm text-slate-700"><strong>Características clínicas:</strong> {res.clinicalFeatures}</p>
        <p className="text-sm text-blue-900 bg-blue-100/60 p-2.5 rounded-lg"><strong>Conducta terapéutica:</strong> {res.management}</p>
      </div>
    </div>
  );
};

// 632: Age-Adjusted FIB-4
export const Fib4Calculator: React.FC = () => {
  const [age, setAge] = useState<number>(68);
  const [ast, setAst] = useState<number>(65);
  const [alt, setAlt] = useState<number>(55);
  const [platelets, setPlatelets] = useState<number>(140);
  const res = calculateAgeAdjustedFib4({ age, ast, alt, platelets });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">FIB-4 Index con Rangos de Interpretación Ajustados por Edad</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Edad (años)</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">AST / GOT (U/L)</label>
          <input type="number" value={ast} onChange={(e) => setAst(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">ALT / GPT (U/L)</label>
          <input type="number" value={alt} onChange={(e) => setAlt(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Plaquetas (x10^9 / L)</label>
          <input type="number" value={platelets} onChange={(e) => setPlatelets(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-2xl font-black text-slate-900">FIB-4 = {res.score}</p>
        <p className="font-bold text-sm text-blue-700 mt-1">{res.riskCategory}</p>
        <p className="text-xs text-slate-600 mt-1">{res.cutoffUsed}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 637: Milan Criteria
export const MilanCalculator: React.FC = () => {
  const [tumors, setTumors] = useState<number>(1);
  const [maxDiam, setMaxDiam] = useState<number>(3.8);
  const [vasc, setVasc] = useState<boolean>(false);
  const [spread, setSpread] = useState<boolean>(false);
  const res = evaluateMilanCriteria({ numberOfTumors: tumors, maxDiameterCm: maxDiam, macrovascularInvasion: vasc, extrahepaticSpread: spread });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Criterios de Milán para Trasplante Hepático en Hepatocarcinoma</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Número de Nódulos Tumorales</label>
          <input type="number" value={tumors} onChange={(e) => setTumors(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" min="1" max="10" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Diámetro Máximo del Mayor Nódulo (cm)</label>
          <input type="number" value={maxDiam} onChange={(e) => setMaxDiam(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
      </div>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={vasc} onChange={(e) => setVasc(e.target.checked)} /> Invasión Macrovascular
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={spread} onChange={(e) => setSpread(e.target.checked)} /> Metástasis Extrahepáticas
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.withinMilan ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'}`}>
        <p className="font-bold text-lg text-slate-800">{res.withinMilan ? 'DENTRO de Criterios de Milán' : 'FUERA de Criterios de Milán'}</p>
        <p className="text-sm text-slate-700 mt-1">{res.recommendation}</p>
        <p className="text-xs text-slate-500 mt-1">Supervivencia libre de recurrencia a 5 años: {res.survivalPostTransplant5y}</p>
      </div>
    </div>
  );
};

// 643: Vancomycin AUC24 / MIC
export const VancomycinAucCalculator: React.FC = () => {
  const [dailyDose, setDailyDose] = useState<number>(2000);
  const [clearance, setClearance] = useState<number>(4.2);
  const [mic, setMic] = useState<number>(1.0);
  const res = calculateVancomycinAuc({ dailyDoseMg: dailyDose, clearanceLPerHr: clearance, micMgL: mic });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Cálculo de AUC24 / CIM de Vancomicina</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Dosis Diaria Total (mg/24h)</label>
          <input type="number" value={dailyDose} onChange={(e) => setDailyDose(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="250" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Aclaramiento Estimado (L/h)</label>
          <input type="number" value={clearance} onChange={(e) => setClearance(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">CIM del Patógeno (mg/L)</label>
          <input type="number" value={mic} onChange={(e) => setMic(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.5" />
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.therapeuticTargetMet ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`}>
        <p className="text-2xl font-black text-slate-800">AUC24 / CIM = {res.aucToMicRatio}</p>
        <p className="text-sm font-semibold text-slate-700 mt-1">{res.interpretation}</p>
        <p className="text-xs text-slate-500 mt-1">Objetivo según guías IDSA 2020: 400 a 600 mg·h/L para S. aureus resistente a meticilina (SARM).</p>
      </div>
    </div>
  );
};

// 647: LRINEC Score
export const LrinecCalculator: React.FC = () => {
  const [crp, setCrp] = useState<number>(160);
  const [wbc, setWbc] = useState<number>(18000);
  const [hb, setHb] = useState<number>(11.5);
  const [na, setNa] = useState<number>(132);
  const [cr, setCr] = useState<number>(1.8);
  const [glu, setGlu] = useState<number>(190);
  const res = calculateLrinec({ crpMgL: crp, wbcCount: wbc, hemoglobinGDl: hb, sodiumMeqL: na, creatinineMgDl: cr, glucoseMgDl: glu });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis)</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Proteína C Reactiva (mg/L)</label>
          <input type="number" value={crp} onChange={(e) => setCrp(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Leucocitos (/uL)</label>
          <input type="number" value={wbc} onChange={(e) => setWbc(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Hemoglobina (g/dL)</label>
          <input type="number" value={hb} onChange={(e) => setHb(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" step="0.1" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Sodio Sérico (mEq/L)</label>
          <input type="number" value={na} onChange={(e) => setNa(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Creatinina (mg/dL)</label>
          <input type="number" value={cr} onChange={(e) => setCr(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" step="0.1" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Glucemia (mg/dL)</label>
          <input type="number" value={glu} onChange={(e) => setGlu(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2" />
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 8 ? 'bg-rose-50 border-rose-300' : res.score >= 6 ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score LRINEC = {res.score} puntos</p>
        <p className="font-bold text-sm text-slate-700 mt-1">{res.riskCategory}</p>
        <p className="text-xs text-slate-600 mt-1">{res.probabilityEstimate}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};
