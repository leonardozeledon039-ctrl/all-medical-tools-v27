import React, { useState } from 'react';
import {
  calculateRenalFailureIndex,
  calculateUrineOsmolalGap,
  calculateUpCreatinineRatio,
  calculateUpUreaRatio,
  calculateCccr,
  calculateIpss,
  calculateStoneScore,
  calculateArr,
  calculateElectrolyteFreeWaterClearance,
  calculateUrr,
  calculateDaugirdasKtv,
  calculate24hCreatinineClearance,
  calculateFeLi
} from '../../calculators/batch4Tools';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

// Common visual result card component
export function ResultCard({ res }: { res: ReturnType<typeof calculateRenalFailureIndex> }) {
  const isDanger = /NTA|Intrínseco|Severa|Alta|Positivo|Muy Alto|Subdosis|Inadecuada|Déficit|Clase de Riesgo V/i.test(res.riskLevel);
  const isWarning = /Intermedia|Moderada|Alto|Zona Gris|Disminuida|Clase de Riesgo IV/i.test(res.riskLevel);

  const badgeColor = isDanger
    ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
    : isWarning
    ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
    : 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';

  return (
    <div className="mt-6 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Resultado Clínico</span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-0.5">{res.score}</div>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${badgeColor}`}>
          {isDanger ? <AlertCircle className="w-3.5 h-3.5 mr-1" /> : <CheckCircle2 className="w-3.5 h-3.5 mr-1" />}
          {res.riskLevel}
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80">
        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-1">Interpretación</h4>
        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{res.clinicalMeaning}</p>
      </div>

      <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40">
        <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wide mb-1 flex items-center">
          <Info className="w-3.5 h-3.5 mr-1 text-blue-600 dark:text-blue-400" />
          Conducta & Recomendación
        </h4>
        <p className="text-sm text-blue-950 dark:text-blue-200 leading-relaxed">{res.recommendation}</p>
      </div>

      <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-1">
        <span className="font-semibold">Referencia:</span> {res.reference}
      </p>
    </div>
  );
}

// 448: RFI
export function RenalFailureIndexCalculator() {
  const [uNa, setUNa] = useState(15);
  const [sCr, setSCr] = useState(1.4);
  const [uCr, setUCr] = useState(45);

  const res = calculateRenalFailureIndex({ uNa, sCr, uCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice de Falla Renal (RFI)</h3>
      <p className="text-xs text-slate-500 mb-6">Diferencia la azoemia prerrenal de la necrosis tubular aguda intrínseca: RFI = (UNa × SCr) / UCr.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sodio en Orina (UNa, mEq/L)</label>
          <input type="number" value={uNa} onChange={e => setUNa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Sérica (SCr, mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina en Orina (UCr, mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 449: Urine Osmolal Gap
export function UrineOsmolalGapCalculator() {
  const [measuredOsm, setMeasuredOsm] = useState(480);
  const [uNa, setUNa] = useState(35);
  const [uK, setUK] = useState(25);
  const [uUreaMgDl, setUUreaMgDl] = useState(140);

  const res = calculateUrineOsmolalGap({ measuredOsm, uNa, uK, uUreaMgDl });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Brecha Osmolal Urinaria (Urine Osmolal Gap)</h3>
      <p className="text-xs text-slate-500 mb-6">Subrogado de excreción urinaria de amonio (NH4+) en la investigación de acidosis metabólica con anión gap normal (ATR vs extrarrenal).</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Osmolalidad Urinaria Medida (mOsm/kg)</label>
          <input type="number" value={measuredOsm} onChange={e => setMeasuredOsm(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sodio Urinario (mEq/L)</label>
            <input type="number" value={uNa} onChange={e => setUNa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Potasio Urinario (mEq/L)</label>
            <input type="number" value={uK} onChange={e => setUK(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea en Orina (mg/dL)</label>
          <input type="number" value={uUreaMgDl} onChange={e => setUUreaMgDl(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 450: U/P Cr
export function UpCreatinineCalculator() {
  const [uCr, setUCr] = useState(80);
  const [sCr, setSCr] = useState(1.5);
  const res = calculateUpCreatinineRatio({ uCr, sCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Cociente Creatinina Urinaria / Plasmática (U/P Cr)</h3>
      <p className="text-xs text-slate-500 mb-6">Evalúa la capacidad de concentración tubular en lesión renal aguda. Valores &gt; 40 orientan a prerrenal; &lt; 20 a NTA.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina en Orina (mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Plasmática (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 451: U/P Urea
export function UpUreaCalculator() {
  const [uUrea, setUUrea] = useState(250);
  const [sUrea, setSUrea] = useState(30);
  const res = calculateUpUreaRatio({ uUrea, sUrea });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Cociente Urea Urinaria / Plasmática (U/P Urea)</h3>
      <p className="text-xs text-slate-500 mb-6">Valora la reabsorción pasiva de urea medular. Valores &gt; 8 sugieren prerrenal; &lt; 3 daño tubular intrínseco.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea o BUN en Orina (mg/dL)</label>
          <input type="number" value={uUrea} onChange={e => setUUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea o BUN en Suero (mg/dL)</label>
          <input type="number" value={sUrea} onChange={e => setSUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 452: CCCR
export function CccrCalculator() {
  const [uCa, setUCa] = useState(6);
  const [sCa, setSCa] = useState(10.8);
  const [uCr, setUCr] = useState(90);
  const [sCr, setSCr] = useState(0.9);
  const res = calculateCccr({ uCa, sCa, uCr, sCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Aclaramiento de Calcio / Creatinina (CCCR / FE Ca)</h3>
      <p className="text-xs text-slate-500 mb-6">Distingue Hipercalcemia Hipocalciúrica Familiar (FHH, CCCR &lt; 0.01) de Hiperparatiroidismo Primario (HPTP, &gt; 0.02).</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Calcio Urinario (mg/dL)</label>
          <input type="number" step="0.5" value={uCa} onChange={e => setUCa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Calcio Sérico (mg/dL)</label>
          <input type="number" step="0.1" value={sCa} onChange={e => setSCa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Urinaria (mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 453: IPSS
export function IpssCalculator() {
  const [answers, setAnswers] = useState({
    incompleteEmptying: 2,
    frequency: 3,
    intermittency: 2,
    urgency: 2,
    weakStream: 3,
    straining: 1,
    nocturia: 2,
    qol: 3
  });

  const res = calculateIpss(answers);

  const questions = [
    { key: 'incompleteEmptying', label: 'Sensación de vaciado incompleto de la vejiga' },
    { key: 'frequency', label: 'Frecuencia miccional (orinar antes de 2 horas)' },
    { key: 'intermittency', label: 'Intermitencia (orinar a chorro cortado o interrumpido)' },
    { key: 'urgency', label: 'Urgencia miccional (dificultad para aguantar las ganas)' },
    { key: 'weakStream', label: 'Chorro débil o de poca fuerza' },
    { key: 'straining', label: 'Tenesmo o esfuerzo/pujo para iniciar la micción' },
    { key: 'nocturia', label: 'Nocturia (número de veces que se levanta por noche)' }
  ] as const;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">IPSS (International Prostate Symptom Score)</h3>
      <p className="text-xs text-slate-500 mb-6">Escala oficial de la AUA/OMS para graduar los síntomas del tracto urinario inferior (STUI) por hiperplasia prostática benigna.</p>

      <div className="space-y-4">
        {questions.map(q => (
          <div key={q.key} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">{q.label}</div>
            <select
              value={answers[q.key]}
              onChange={e => setAnswers(prev => ({ ...prev, [q.key]: Number(e.target.value) }))}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <option value={0}>0 - Ninguna vez (0%)</option>
              <option value={1}>1 - Menos de 1 de cada 5 veces (&lt; 20%)</option>
              <option value={2}>2 - Menos de la mitad de las veces (&lt; 50%)</option>
              <option value={3}>3 - Aproximadamente la mitad de las veces (~50%)</option>
              <option value={4}>4 - Más de la mitad de las veces (&gt; 50%)</option>
              <option value={5}>5 - Casi siempre</option>
            </select>
          </div>
        ))}
        <div className="p-3 bg-blue-50/50 dark:bg-blue-950/30 rounded-xl">
          <div className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-2">Calidad de Vida si pasara el resto de su vida con estos síntomas:</div>
          <select
            value={answers.qol}
            onChange={e => setAnswers(prev => ({ ...prev, qol: Number(e.target.value) }))}
            className="w-full text-xs p-2 rounded-lg border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-800"
          >
            <option value={0}>0 - Encantado</option>
            <option value={1}>1 - Muy satisfecho</option>
            <option value={2}>2 - Mayormente satisfecho</option>
            <option value={3}>3 - Sentimientos mixtos / neutral</option>
            <option value={4}>4 - Mayormente insatisfecho</option>
            <option value={5}>5 - Desgraciado</option>
            <option value={6}>6 - Terrible</option>
          </select>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 454: STONE Score
export function StoneScoreCalculator() {
  const [maleSex, setMaleSex] = useState(true);
  const [timingHours, setTimingHours] = useState<'under6' | 'between6and24' | 'over24'>('under6');
  const [nonBlackRace, setNonBlackRace] = useState(true);
  const [nauseaVomiting, setNauseaVomiting] = useState<'none' | 'nauseaOnly' | 'vomiting'>('vomiting');
  const [erythrocytesUrinalysis, setErythrocytesUrinalysis] = useState(true);

  const res = calculateStoneScore({
    maleSex,
    timingHours,
    nonBlackRace,
    nauseaVomiting,
    erythrocytesUrinalysis
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">STONE Score para Cólico Renal en Urgencias</h3>
      <p className="text-xs text-slate-500 mb-6">Predice la presencia de litiasis ureteral en pacientes con dolor en fosa renal en urgencias y orienta la necesidad de TAC.</p>

      <div className="space-y-3">
        <label className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={maleSex} onChange={e => setMaleSex(e.target.checked)} className="rounded text-blue-600" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Sexo Masculino (+2 pts)</span>
        </label>
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Tiempo de evolución del dolor:</span>
          <select value={timingHours} onChange={e => setTimingHours(e.target.value as any)} className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value="under6">&lt; 6 horas (+3 pts)</option>
            <option value="between6and24">6 - 24 horas (+1 pt)</option>
            <option value="over24">&gt; 24 horas (0 pts)</option>
          </select>
        </div>
        <label className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={nonBlackRace} onChange={e => setNonBlackRace(e.target.checked)} className="rounded text-blue-600" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Raza no negra (+3 pts)</span>
        </label>
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Náuseas / Vómitos:</span>
          <select value={nauseaVomiting} onChange={e => setNauseaVomiting(e.target.value as any)} className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value="vomiting">Vómitos francos (+2 pts)</option>
            <option value="nauseaOnly">Náuseas solas (+1 pt)</option>
            <option value="none">Sin náuseas ni vómitos (0 pts)</option>
          </select>
        </div>
        <label className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={erythrocytesUrinalysis} onChange={e => setErythrocytesUrinalysis(e.target.checked)} className="rounded text-blue-600" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Eritrocitos / Hematuria microscópica en orina (+3 pts)</span>
        </label>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 455: ARR
export function ArrCalculator() {
  const [aldosterone, setAldosterone] = useState(25);
  const [pra, setPra] = useState(0.8);
  const res = calculateArr({ aldosteroneNgDl: aldosterone, praNgMlH: pra });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Cociente Aldosterona / Renina Plasmática (ARR)</h3>
      <p className="text-xs text-slate-500 mb-6">Prueba de cribado estándar de hiperaldosteronismo primario (síndrome de Conn) en hipertensión arterial resistente.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Aldosterona Plasmática (PAC, ng/dL)</label>
          <input type="number" step="0.5" value={aldosterone} onChange={e => setAldosterone(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Actividad de Renina Plasmática (ARP, ng/mL/h)</label>
          <input type="number" step="0.1" value={pra} onChange={e => setPra(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 456: Electrolyte Free Water Clearance
export function ElectrolyteFreeWaterClearanceCalculator() {
  const [vol, setVol] = useState(2000);
  const [sNa, setSNa] = useState(140);
  const [uNa, setUNa] = useState(30);
  const [uK, setUK] = useState(20);

  const res = calculateElectrolyteFreeWaterClearance({ urineVolumeMlDay: vol, sNa, uNa, uK });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Aclaramiento de Agua Libre de Electrólitos (E_C_H2O)</h3>
      <p className="text-xs text-slate-500 mb-6">Cuantifica la pérdida o retención neta de agua libre de cationes (Na + K) para prevenir o monitorizar disnatremias.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen Urinario (mL/24h)</label>
          <input type="number" value={vol} onChange={e => setVol(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sodio Sérico (mEq/L)</label>
          <input type="number" value={sNa} onChange={e => setSNa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sodio Urinario (mEq/L)</label>
          <input type="number" value={uNa} onChange={e => setUNa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Potasio Urinario (mEq/L)</label>
          <input type="number" value={uK} onChange={e => setUK(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 457: URR
export function UrrCalculator() {
  const [preUrea, setPreUrea] = useState(110);
  const [postUrea, setPostUrea] = useState(33);
  const res = calculateUrr({ preDialysisUrea: preUrea, postDialysisUrea: postUrea });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Tasa de Reducción de Urea en Hemodiálisis (URR %)</h3>
      <p className="text-xs text-slate-500 mb-6">Métrica estándar de adecuación dialítica KDOQI: URR = [(Pre - Post) / Pre] × 100%. Meta ≥ 65%.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea Prediálisis (mg/dL)</label>
          <input type="number" value={preUrea} onChange={e => setPreUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea Postdiálisis (mg/dL)</label>
          <input type="number" value={postUrea} onChange={e => setPostUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 458: Kt/V Daugirdas
export function DaugirdasKtvCalculator() {
  const [preUrea, setPreUrea] = useState(95);
  const [postUrea, setPostUrea] = useState(28);
  const [hours, setHours] = useState(4.0);
  const [uf, setUf] = useState(2.2);
  const [postWeight, setPostWeight] = useState(68);

  const res = calculateDaugirdasKtv({
    preUrea,
    postUrea,
    treatmentHours: hours,
    ultrafiltrationLiters: uf,
    postWeightKg: postWeight
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Kt/V Monocompartimental de Daugirdas (2ª Generación)</h3>
      <p className="text-xs text-slate-500 mb-6">Fórmula estándar de oro KDOQI para adecuación de hemodialisis periódica (meta mínima 1.2, diana recomendada 1.4).</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea Prediálisis (mg/dL)</label>
          <input type="number" value={preUrea} onChange={e => setPreUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea Postdiálisis (mg/dL)</label>
          <input type="number" value={postUrea} onChange={e => setPostUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Duración Sesión (horas)</label>
          <input type="number" step="0.25" value={hours} onChange={e => setHours(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Ultrafiltración Neta (Litros)</label>
          <input type="number" step="0.1" value={uf} onChange={e => setUf(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Peso Postdiálisis (kg)</label>
          <input type="number" step="0.5" value={postWeight} onChange={e => setPostWeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 459: 24h Creatinine Clearance
export function Clearance24hCalculator() {
  const [uCr, setUCr] = useState(90);
  const [vol, setVol] = useState(1900);
  const [sCr, setSCr] = useState(1.1);
  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(172);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculate24hCreatinineClearance({
    uCrMgDl: uCr,
    urineVolumeMl: vol,
    sCrMgDl: sCr,
    weightKg: weight,
    heightCm: height,
    sex
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Aclaramiento de Creatinina Medido en Orina de 24 Horas</h3>
      <p className="text-xs text-slate-500 mb-6">Aclaramiento medido directo con normalización por superficie corporal (1.73 m²) y validación de completitud.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina en Orina (mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen 24h (mL)</label>
          <input type="number" value={vol} onChange={e => setVol(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sexo</label>
          <select value={sex} onChange={e => setSex(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Peso (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Altura (cm)</label>
          <input type="number" value={height} onChange={e => setHeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 460: FELi
export function FeLiCalculator() {
  const [uLi, setULi] = useState(2.0);
  const [sLi, setSLi] = useState(0.8);
  const [uCr, setUCr] = useState(100);
  const [sCr, setSCr] = useState(1.0);

  const res = calculateFeLi({ uLiMeqL: uLi, sLiMeqL: sLi, uCrMgDl: uCr, sCrMgDl: sCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Excreción Fraccional de Litio (FELi)</h3>
      <p className="text-xs text-slate-500 mb-6">Biomarcador fisiológico del manejo tubular proximal de sodio y agua; predice el riesgo de intoxicación por sales de litio.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Litio Urinario (mEq/L)</label>
          <input type="number" step="0.1" value={uLi} onChange={e => setULi(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Litemia Sérica (mEq/L)</label>
          <input type="number" step="0.1" value={sLi} onChange={e => setSLi(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina en Orina (mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}
