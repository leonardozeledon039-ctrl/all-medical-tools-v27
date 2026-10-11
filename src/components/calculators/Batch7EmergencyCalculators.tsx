import React, { useState } from 'react';
import {
  calculateNewOrleansRule,
  calculatePecarn,
  calculateSfsr,
  calculateCsrs,
  calculateOesil,
  calculateRumackMatthew,
  calculateOsmolarGap,
  calculateBrookeBurn,
  calculateGalveston,
  calculateBauxScore,
  calculateCoKinetics,
  calculatePediatricGcs,
  calculateAclsArrest,
  calculateAclsTachycardia,
  calculateAclsBradycardia,
  calculateAlvarado,
  calculateAirScore,
  calculateMcIsaac,
  calculateFeverPain,
  calculateOttawaAnkle,
  calculateOttawaKnee,
  calculatePittsburghKnee,
  calculateFourScore,
  calculateLithiumToxicity,
  calculateIsthDic
} from '../../calculators/batch7Tools.ts';

// 523: New Orleans Rule
export const NewOrleansRuleCalculator: React.FC = () => {
  const [gcs15, setGcs15] = useState(true);
  const [headache, setHeadache] = useState(false);
  const [vomiting, setVomiting] = useState(false);
  const [ageOver60, setAgeOver60] = useState(false);
  const [intox, setIntox] = useState(false);
  const [amnesia, setAmnesia] = useState(false);
  const [clavicleTrauma, setClavicleTrauma] = useState(false);
  const [seizure, setSeizure] = useState(false);

  const res = calculateNewOrleansRule({
    gcs15,
    headache,
    vomiting,
    ageOver60,
    drugOrAlcoholIntoxication: intox,
    persistentAnterogradeAmnesia: amnesia,
    visibleTraumaAboveClavicles: clavicleTrauma,
    seizure
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-teal-400">Criterios de New Orleans para TAC en TCE Leve</h3>
      <p className="text-sm text-slate-400">Estratificación de riesgo para requerimiento de neuroimagen en traumatismo craneal leve cerrado.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={gcs15} onChange={e => setGcs15(e.target.checked)} className="rounded text-teal-500" />
          <span>GCS exacto de 15</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={headache} onChange={e => setHeadache(e.target.checked)} className="rounded text-teal-500" />
          <span>Cefalea</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={vomiting} onChange={e => setVomiting(e.target.checked)} className="rounded text-teal-500" />
          <span>Vómitos (al menos 1 episodio)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={ageOver60} onChange={e => setAgeOver60(e.target.checked)} className="rounded text-teal-500" />
          <span>Edad &gt; 60 años</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={intox} onChange={e => setIntox(e.target.checked)} className="rounded text-teal-500" />
          <span>Intoxicación por alcohol o drogas</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={amnesia} onChange={e => setAmnesia(e.target.checked)} className="rounded text-teal-500" />
          <span>Amnesia persistente retrógrada o anterógrada</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={clavicleTrauma} onChange={e => setClavicleTrauma(e.target.checked)} className="rounded text-teal-500" />
          <span>Traumatismo visible por encima de las clavículas</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg cursor-pointer">
          <input type="checkbox" checked={seizure} onChange={e => setSeizure(e.target.checked)} className="rounded text-teal-500" />
          <span>Crisis convulsiva postraumática</span>
        </label>
      </div>

      <div className={`p-4 rounded-lg border ${res.requiresCT ? 'bg-rose-950/40 border-rose-800/80 text-rose-200' : 'bg-emerald-950/40 border-emerald-800/80 text-emerald-200'}`}>
        <div className="font-semibold text-base">{res.risk}</div>
        <p className="mt-1 text-sm">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 524: PECARN Pediatric Head Injury
export const PecarnCalculator: React.FC = () => {
  const [ageGroup, setAgeGroup] = useState<'<2' | '>=2'>('<2');
  const [gcsLow, setGcsLow] = useState(false);
  const [skullFracture, setSkullFracture] = useState(false);
  const [loc, setLoc] = useState(false);
  const [severeMech, setSevereMech] = useState(false);
  const [abnormalActing, setAbnormalActing] = useState(false);
  const [hematoma, setHematoma] = useState(false);

  const res = calculatePecarn({
    ageGroup,
    gcsLess15OrAlteredMental: gcsLow,
    palpableSkullFractureOrBasilarSign: skullFracture,
    lossOfConsciousnessOver5s: loc,
    severeMechanism: severeMech,
    actingAbnormalOrSevereHeadache: abnormalActing,
    hematomaNonFrontal: hematoma
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-cyan-400">Regla PECARN de Trauma Craneal Pediátrico</h3>
      <div className="flex gap-4">
        <button type="button" onClick={() => setAgeGroup('<2')} className={`px-4 py-2 rounded-lg font-medium text-sm ${ageGroup === '<2' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'}`}>Menores de 2 años</button>
        <button type="button" onClick={() => setAgeGroup('>=2')} className={`px-4 py-2 rounded-lg font-medium text-sm ${ageGroup === '>=2' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'}`}>2 a 18 años</button>
      </div>

      <div className="space-y-2 text-sm">
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={gcsLow} onChange={e => setGcsLow(e.target.checked)} className="rounded text-cyan-500" />
          <span>GCS &lt; 15, somnolencia, agitación o preguntas repetitivas</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={skullFracture} onChange={e => setSkullFracture(e.target.checked)} className="rounded text-cyan-500" />
          <span>{ageGroup === '<2' ? 'Fractura craneal palpable' : 'Signos de fractura de base de cráneo (ojos de mapache, Battle)'}</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={loc} onChange={e => setLoc(e.target.checked)} className="rounded text-cyan-500" />
          <span>{ageGroup === '<2' ? 'Pérdida de conciencia > 5 segundos' : 'Cualquier pérdida de conciencia'}</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={severeMech} onChange={e => setSevereMech(e.target.checked)} className="rounded text-cyan-500" />
          <span>Mecanismo grave (accidente motor con eyección, caída &gt; 0.9m o 1.5m, impacto de alta energía)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={abnormalActing} onChange={e => setAbnormalActing(e.target.checked)} className="rounded text-cyan-500" />
          <span>{ageGroup === '<2' ? 'Padres refieren conducta no habitual' : 'Cefalea intensa o empeorando'}</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={hematoma} onChange={e => setHematoma(e.target.checked)} className="rounded text-cyan-500" />
          <span>{ageGroup === '<2' ? 'Hematoma no frontal del cuero cabelludo' : 'Vómitos repetidos'}</span>
        </label>
      </div>

      <div className={`p-4 rounded-lg border ${res.ctRecommended ? 'bg-rose-950/40 border-rose-800 text-rose-200' : res.observationAlternative ? 'bg-amber-950/40 border-amber-800 text-amber-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.riskTier}</div>
        <div className="text-sm mt-1">{res.recommendation}</div>
        <div className="text-xs text-slate-400 mt-2">{res.ciTbiRisk}</div>
      </div>
    </div>
  );
};

// 528: Rumack-Matthew Nomogram
export const RumackMatthewCalculator: React.FC = () => {
  const [hours, setHours] = useState<number>(4);
  const [conc, setConc] = useState<number>(150);

  const res = calculateRumackMatthew({
    hoursPostIngestion: hours,
    acetaminophenConcentrationUgMl: conc
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-purple-400">Nomograma de Rumack-Matthew (Paracetamol)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Horas transcurridas pos-ingesta (4 a 24h)</label>
          <input type="number" step="0.5" min="1" max="36" value={hours} onChange={e => setHours(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Concentración de Paracetamol (µg/mL o mg/L)</label>
          <input type="number" step="1" min="0" value={conc} onChange={e => setConc(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm" />
        </div>
      </div>

      <div className={`p-4 rounded-lg border ${res.aboveTreatmentLine ? 'bg-rose-950/40 border-rose-800 text-rose-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.aboveTreatmentLine ? 'Indicación Formal de Tratamiento con N-Acetilcisteína (NAC)' : 'Por Debajo de Línea de Tratamiento'}</div>
        <p className="text-sm mt-1">{res.recommendation}</p>
        {res.treatmentLine150 !== null && (
          <div className="text-xs text-slate-400 mt-2">Umbral de la línea 150 µg/mL a las {hours}h: {res.treatmentLine150} µg/mL</div>
        )}
      </div>
    </div>
  );
};

// 530: Modified Brooke Formula
export const BrookeBurnCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(70);
  const [tbsa, setTbsa] = useState<number>(20);

  const res = calculateBrookeBurn({ weightKg: weight, tbsaPercent: tbsa });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <h3 className="text-xl font-bold text-amber-400">Fórmula de Brooke Modificada para Quemados</h3>
      <p className="text-sm text-slate-400">Reanimación hídrica (2 mL/kg/% SCTQ) para prevención de sobre-reanimación ("fluid creep").</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Peso del Paciente (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">% Superficie Corporal Total Quemada (2º y 3º grado)</label>
          <input type="number" min="0" max="100" value={tbsa} onChange={e => setTbsa(parseFloat(e.target.value) || 0)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-slate-800/80 rounded-lg text-center">
          <div className="text-xs text-slate-400">Total en 24 Horas</div>
          <div className="text-2xl font-bold text-teal-400">{res.totalVolume24h} mL</div>
        </div>
        <div className="p-4 bg-slate-800/80 rounded-lg text-center">
          <div className="text-xs text-slate-400">Primeras 8 Horas</div>
          <div className="text-xl font-semibold text-amber-300">{res.first8hVolume} mL ({res.rateFirst8hMlH} mL/h)</div>
        </div>
        <div className="p-4 bg-slate-800/80 rounded-lg text-center">
          <div className="text-xs text-slate-400">Siguientes 16 Horas</div>
          <div className="text-xl font-semibold text-blue-300">{res.next16hVolume} mL ({res.rateNext16hMlH} mL/h)</div>
        </div>
      </div>
      <div className="text-xs text-slate-400">{res.targetDiuresis}</div>
    </div>
  );
};

// 538: Alvarado Score
export const AlvaradoCalculator: React.FC = () => {
  const [migration, setMigration] = useState(false);
  const [anorexia, setAnorexia] = useState(false);
  const [nausea, setNausea] = useState(false);
  const [tenderness, setTenderness] = useState(false);
  const [rebound, setRebound] = useState(false);
  const [fever, setFever] = useState(false);
  const [leuko, setLeuko] = useState(false);
  const [shift, setShift] = useState(false);

  const res = calculateAlvarado({
    migrationOfPain: migration,
    anorexia,
    nauseaVomiting: nausea,
    tendernessRif: tenderness,
    reboundTenderness: rebound,
    elevatedTemperature: fever,
    leukocytosis: leuko,
    neutrophiliaShift: shift
  });

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-5 text-slate-100">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-orange-400">Score de Alvarado Modificado (MANTRELS)</h3>
        <div className="text-2xl font-black text-orange-400">{res.score}/10</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={migration} onChange={e => setMigration(e.target.checked)} className="rounded text-orange-500" />
          <span>Migración del dolor a FID (+1)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={anorexia} onChange={e => setAnorexia(e.target.checked)} className="rounded text-orange-500" />
          <span>Anorexia / Hiporexia (+1)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={nausea} onChange={e => setNausea(e.target.checked)} className="rounded text-orange-500" />
          <span>Náuseas o Vómitos (+1)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={tenderness} onChange={e => setTenderness(e.target.checked)} className="rounded text-orange-500" />
          <span>Dolor en Fosa Ilíaca Derecha (+2)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={rebound} onChange={e => setRebound(e.target.checked)} className="rounded text-orange-500" />
          <span>Signo de Blumberg / Rebote positivo (+1)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={fever} onChange={e => setFever(e.target.checked)} className="rounded text-orange-500" />
          <span>Fiebre &gt;= 37.3 °C (+1)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={leuko} onChange={e => setLeuko(e.target.checked)} className="rounded text-orange-500" />
          <span>Leucocitosis &gt; 10.000 /µL (+2)</span>
        </label>
        <label className="flex items-center gap-2 p-3 bg-slate-800 rounded-lg">
          <input type="checkbox" checked={shift} onChange={e => setShift(e.target.checked)} className="rounded text-orange-500" />
          <span>Desviación izquierda neutrófilos &gt; 75% (+1)</span>
        </label>
      </div>

      <div className={`p-4 rounded-lg border ${res.score >= 7 ? 'bg-rose-950/40 border-rose-800 text-rose-200' : res.score >= 5 ? 'bg-amber-950/40 border-amber-800 text-amber-200' : 'bg-emerald-950/40 border-emerald-800 text-emerald-200'}`}>
        <div className="font-bold">{res.risk}</div>
        <div className="text-sm mt-1">{res.recommendation}</div>
      </div>
    </div>
  );
};
