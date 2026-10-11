import React, { useState } from 'react';
import {
  calculateRsi,
  calculateLemon,
  calculate332Rule,
  calculatePlr,
  calculateNihss,
  calculateMrs,
  calculateBarthel,
  calculateAspects,
  calculateHuntHess,
  calculateFisher,
  calculateIchScore,
  calculateAbc2Volume,
  calculateFuncScore,
  calculateEdss,
  calculateMoca,
  calculateMmse,
  calculateCdr,
  calculateReisbergGds,
  calculateHoehnYahr,
  calculateOttawaSah,
  calculateMgfa,
  calculateHughes
} from '../../calculators/batch8Tools.ts';

// 548: RSI Sequence
export const RsiCalculator: React.FC = () => {
  const [weight, setWeight] = useState(70);
  const [induction, setInduction] = useState<'etomidate' | 'ketamine' | 'propofol' | 'midazolam'>('etomidate');
  const [paralytic, setParalytic] = useState<'succinylcholine' | 'rocuronium'>('rocuronium');
  const [unstable, setUnstable] = useState(false);
  const [hyperK, setHyperK] = useState(false);
  const [asthma, setAsthma] = useState(false);

  const res = calculateRsi({
    patientWeightKg: weight,
    inductionAgent: induction,
    paralyticAgent: paralytic,
    hemodynamicallyUnstable: unstable,
    hyperkalemiaOrBurnOrCrushRisk: hyperK,
    statusAsthmaticus: asthma
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-teal-400">Algoritmo de Secuencia de Intubación Rápida (RSI)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Peso (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Inductor</label>
          <select value={induction} onChange={e => setInduction(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm">
            <option value="etomidate">Etomidato (0.3 mg/kg)</option>
            <option value="ketamine">Ketamina (1.5-2.0 mg/kg)</option>
            <option value="propofol">Propofol (1.5 mg/kg)</option>
            <option value="midazolam">Midazolam (0.2 mg/kg)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Bloqueante Neuromuscular</label>
          <select value={paralytic} onChange={e => setParalytic(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm">
            <option value="rocuronium">Rocuronio (1.2 mg/kg)</option>
            <option value="succinylcholine">Succinilcolina (1.5 mg/kg)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
        <label className="flex items-center gap-2 p-2.5 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={unstable} onChange={e => setUnstable(e.target.checked)} className="rounded text-teal-500" />
          <span>Inestabilidad Hemodinámica / Shock</span>
        </label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={hyperK} onChange={e => setHyperK(e.target.checked)} className="rounded text-teal-500" />
          <span>Riesgo Hiperpotasemia / Quemado / Denervado</span>
        </label>
        <label className="flex items-center gap-2 p-2.5 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={asthma} onChange={e => setAsthma(e.target.checked)} className="rounded text-teal-500" />
          <span>Estatus Asmático / Broncoespasmo</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-teal-950/40 border border-teal-800 rounded-lg">
          <div className="text-xs text-teal-400 font-semibold">Dosis Inductor</div>
          <div className="text-2xl font-bold text-teal-300">{res.inductionDoseMg} mg IV</div>
          <p className="text-xs text-slate-300 mt-1">{res.inductionNote}</p>
        </div>
        <div className="p-4 bg-blue-950/40 border border-blue-800 rounded-lg">
          <div className="text-xs text-blue-400 font-semibold">Dosis Relajante</div>
          <div className="text-2xl font-bold text-blue-300">{res.paralyticDoseMg} mg IV</div>
          <p className="text-xs text-slate-300 mt-1">{res.paralyticNote}</p>
        </div>
      </div>

      {res.warnings.length > 0 && (
        <div className="p-3 bg-rose-950/50 border border-rose-800 rounded-lg text-rose-200 text-sm">
          {res.warnings.map((w, idx) => <p key={idx}>{w}</p>)}
        </div>
      )}
    </div>
  );
};

// 552: NIHSS Stroke Scale
export const NihssCalculator: React.FC = () => {
  const [loc, setLoc] = useState(0);
  const [questions, setQuestions] = useState(0);
  const [commands, setCommands] = useState(0);
  const [gaze, setGaze] = useState(0);
  const [vf, setVf] = useState(0);
  const [facial, setFacial] = useState(0);
  const [armL, setArmL] = useState(0);
  const [armR, setArmR] = useState(0);
  const [legL, setLegL] = useState(0);
  const [legR, setLegR] = useState(0);
  const [ataxia, setAtaxia] = useState(0);
  const [sensory, setSensory] = useState(0);
  const [lang, setLang] = useState(0);
  const [dysarthria, setDysarthria] = useState(0);
  const [inattention, setInattention] = useState(0);

  const res = calculateNihss({
    locLevel: loc,
    locQuestions: questions,
    locCommands: commands,
    bestGaze: gaze,
    visualFields: vf,
    facialPalsy: facial,
    motorArmLeft: armL,
    motorArmRight: armR,
    motorLegLeft: legL,
    motorLegRight: legR,
    limbAtaxia: ataxia,
    sensory,
    bestLanguage: lang,
    dysarthria,
    extinctionInattention: inattention
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-sky-400">NIHSS (National Institutes of Health Stroke Scale)</h3>
        <div className="text-3xl font-black text-sky-400">{res.totalScore} / 42</div>
      </div>
      <div className="text-sm font-medium text-sky-300">{res.severity}</div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div>
          <label className="block text-xs text-slate-400 mb-1">1a. Nivel Conciencia (0-3)</label>
          <input type="number" min="0" max="3" value={loc} onChange={e => setLoc(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">1b. Preguntas (0-2)</label>
          <input type="number" min="0" max="2" value={questions} onChange={e => setQuestions(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">1c. Órdenes (0-2)</label>
          <input type="number" min="0" max="2" value={commands} onChange={e => setCommands(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">2. Mirada Conjugada (0-2)</label>
          <input type="number" min="0" max="2" value={gaze} onChange={e => setGaze(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">3. Campos Visuales (0-3)</label>
          <input type="number" min="0" max="3" value={vf} onChange={e => setVf(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">4. Parálisis Facial (0-3)</label>
          <input type="number" min="0" max="3" value={facial} onChange={e => setFacial(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">5a. Brazo Izq (0-4)</label>
          <input type="number" min="0" max="4" value={armL} onChange={e => setArmL(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">5b. Brazo Der (0-4)</label>
          <input type="number" min="0" max="4" value={armR} onChange={e => setArmR(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">6a. Pierna Izq (0-4)</label>
          <input type="number" min="0" max="4" value={legL} onChange={e => setLegL(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">6b. Pierna Der (0-4)</label>
          <input type="number" min="0" max="4" value={legR} onChange={e => setLegR(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">9. Lenguaje (0-3)</label>
          <input type="number" min="0" max="3" value={lang} onChange={e => setLang(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">11. Extinción (0-2)</label>
          <input type="number" min="0" max="2" value={inattention} onChange={e => setInattention(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded p-2 text-sm" />
        </div>
      </div>

      <div className="p-4 bg-slate-800/80 rounded-lg text-sm text-slate-300">
        {res.thrombolysisNote}
      </div>
    </div>
  );
};

// 560: ICH Score
export const IchScoreCalculator: React.FC = () => {
  const [gcs, setGcs] = useState(14);
  const [volume, setVolume] = useState(25);
  const [ivh, setIvh] = useState(false);
  const [infratentorial, setInfratentorial] = useState(false);
  const [age, setAge] = useState(72);

  const res = calculateIchScore({
    gcsScore: gcs,
    ichVolumeCm3: volume,
    ivhPresent: ivh,
    infratentorialOrigin: infratentorial,
    ageYears: age
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-red-400">ICH Score (Hemorragia Intracerebral)</h3>
        <div className="text-3xl font-black text-red-400">{res.score}/6</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Escala de Coma de Glasgow (GCS 3-15)</label>
          <input type="number" min="3" max="15" value={gcs} onChange={e => setGcs(parseInt(e.target.value) || 3)} className="w-full bg-slate-800 rounded-lg p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Volumen del Hematoma (cm³)</label>
          <input type="number" value={volume} onChange={e => setVolume(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 rounded-lg p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Edad del Paciente (años)</label>
          <input type="number" value={age} onChange={e => setAge(parseInt(e.target.value) || 0)} className="w-full bg-slate-800 rounded-lg p-2.5 text-sm" />
        </div>
        <div className="flex flex-col justify-end gap-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={ivh} onChange={e => setIvh(e.target.checked)} className="rounded text-red-500" />
            <span>Hemorragia Intraventricular (IVH)</span>
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={infratentorial} onChange={e => setInfratentorial(e.target.checked)} className="rounded text-red-500" />
            <span>Origen Infratentorial (cerebelo / tronco)</span>
          </label>
        </div>
      </div>

      <div className="p-4 bg-red-950/40 border border-red-800 rounded-lg">
        <div className="text-xs text-red-300 font-semibold">Mortalidad Estimada a 30 Días</div>
        <div className="text-3xl font-bold text-red-200 mt-1">{res.mortality30Day}</div>
        <div className="text-xs text-slate-400 mt-1">{res.riskInterpretation}</div>
      </div>
    </div>
  );
};
