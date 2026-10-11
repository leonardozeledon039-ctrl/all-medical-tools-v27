import React, { useState } from 'react';
import { calculateCURB65, calculateROXIndex } from '../../calculators/pulmonology';
import { calculateGCS, calculateABCD2 } from '../../calculators/neurology';
import { calculateqSOFA, calculateSIRS, calculateSOFAScore, calculateSOFA } from '../../calculators/sepsis';
import { calculateChildPugh, calculateMELDNa, calculateFIB4, calculateGlasgowBlatchford, calculateAlvarado } from '../../calculators/hepatology';
import { calculateWellsPE, calculateWellsDVT } from '../../calculators/coagulation';
import { calculateRCRI, calculateSTOPBANG } from '../../calculators/perioperative';
import { calculatePHQ9, calculateGAD7 } from '../../calculators/psychiatry';
import { calculateApgar, calculateSilvermanAndersen } from '../../calculators/pediatrics';
import { calculateGestationalAgeByLMP, calculateBishopScore } from '../../calculators/obstetrics';
import { calculatePediatricDoseByWeight, calculateIVInfusionRate, convertCorticosteroids } from '../../calculators/pharmacology';
import { Activity, AlertCircle, ShieldAlert, CheckCircle2, HeartPulse, Brain, Baby, Stethoscope, Pill, Syringe } from 'lucide-react';

// ==========================================
// CURB-65 CALCULATOR
// ==========================================
export const CURB65Calculator: React.FC = () => {
  const [confusion, setConfusion] = useState(false);
  const [bunOver19, setBunOver19] = useState(false);
  const [rrOver30, setRrOver30] = useState(false);
  const [lowBp, setLowBp] = useState(false);
  const [ageOver65, setAgeOver65] = useState(true);

  const result = calculateCURB65(confusion, bunOver19, rrOver30, lowBp, ageOver65);

  return (
    <div id="curb65-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" />
          Score CURB-65 (Neumonía Adquirida en la Comunidad)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación de mortalidad a 30 días y ámbito de manejo (ambulatorio, hospitalario o UCI).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={confusion} onChange={(e) => setConfusion(e.target.checked)} className="w-4 h-4 rounded text-teal-500" />
            <span className="text-slate-200"><strong>C:</strong> Confusión mental aguda (AMTS ≤ 8 o desorientación) (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={bunOver19} onChange={(e) => setBunOver19(e.target.checked)} className="w-4 h-4 rounded text-teal-500" />
            <span className="text-slate-200"><strong>U:</strong> Urea &gt; 7 mmol/L o BUN &gt; 19 mg/dL (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={rrOver30} onChange={(e) => setRrOver30(e.target.checked)} className="w-4 h-4 rounded text-teal-500" />
            <span className="text-slate-200"><strong>R:</strong> Frecuencia respiratoria ≥ 30 rpm (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={lowBp} onChange={(e) => setLowBp(e.target.checked)} className="w-4 h-4 rounded text-teal-500" />
            <span className="text-slate-200"><strong>B:</strong> Presión arterial baja (PAS &lt; 90 o PAD ≤ 60 mmHg) (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={ageOver65} onChange={(e) => setAgeOver65(e.target.checked)} className="w-4 h-4 rounded text-teal-500" />
            <span className="text-slate-200"><strong>65:</strong> Edad ≥ 65 años (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score CURB-65</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos (máx 5)</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-300">
              <span className="font-bold text-slate-300">Recomendación terapéutica:</span>
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                  {rec}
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
// GLASGOW COMA SCALE (GCS)
// ==========================================
export const GCSCalculator: React.FC = () => {
  const [eye, setEye] = useState<1 | 2 | 3 | 4>(4);
  const [verbal, setVerbal] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [motor, setMotor] = useState<1 | 2 | 3 | 4 | 5 | 6>(6);

  const result = calculateGCS(eye, verbal, motor);

  return (
    <div id="gcs-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-teal-400" />
          Escala de Coma de Glasgow (GCS)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Evaluación objetiva del estado de conciencia y gravedad del traumatismo craneoencefálico (TCE).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              1. Apertura Ocular (E)
            </label>
            <select
              value={eye}
              onChange={(e) => setEye(parseInt(e.target.value) as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:border-teal-500 focus:outline-none"
            >
              <option value="4">4 - Espontánea</option>
              <option value="3">3 - Al estímulo verbal</option>
              <option value="2">2 - Al estímulo doloroso</option>
              <option value="1">1 - Ninguna respuesta</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              2. Respuesta Verbal (V)
            </label>
            <select
              value={verbal}
              onChange={(e) => setVerbal(parseInt(e.target.value) as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:border-teal-500 focus:outline-none"
            >
              <option value="5">5 - Orientado y conversando</option>
              <option value="4">4 - Desorientado / Confuso</option>
              <option value="3">3 - Palabras inapropiadas</option>
              <option value="2">2 - Sonidos incomprensibles</option>
              <option value="1">1 - Ninguna respuesta</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              3. Respuesta Motora (M)
            </label>
            <select
              value={motor}
              onChange={(e) => setMotor(parseInt(e.target.value) as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:border-teal-500 focus:outline-none"
            >
              <option value="6">6 - Obedece órdenes</option>
              <option value="5">5 - Localiza el estímulo doloroso</option>
              <option value="4">4 - Retira en flexión normal al dolor</option>
              <option value="3">3 - Flexión anormal (Decorticación)</option>
              <option value="2">2 - Extensión anormal (Descerebración)</option>
              <option value="1">1 - Ninguna respuesta</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación GCS Total</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-teal-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 15 puntos</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-1 text-xs text-slate-300">
              <span className="font-bold text-slate-300">Conducta clínica:</span>
              {result.recommendations.map((rec, idx) => (
                <p key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">{rec}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// QSOFA CALCULATOR
// ==========================================
export const QSOFACalculator: React.FC = () => {
  const [alteredMentalStatus, setAlteredMentalStatus] = useState(false);
  const [respiratoryRateOver22, setRespiratoryRateOver22] = useState(false);
  const [systolicBPUnder100, setSystolicBPUnder100] = useState(false);

  const result = calculateqSOFA(alteredMentalStatus, respiratoryRateOver22, systolicBPUnder100);

  return (
    <div id="qsofa-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          Score qSOFA (Quick SOFA para Sepsis fuera de UCI)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Detección precoz a pie de cama de pacientes con sospecha de infección y alto riesgo de deterioro (Sepsis-3).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={alteredMentalStatus} onChange={(e) => setAlteredMentalStatus(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200"><strong>Alteración del estado mental:</strong> Glasgow &lt; 15 (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={respiratoryRateOver22} onChange={(e) => setRespiratoryRateOver22(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200"><strong>Taquipnea:</strong> Frecuencia respiratoria ≥ 22 rpm (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={systolicBPUnder100} onChange={(e) => setSystolicBPUnder100(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200"><strong>Hipotensión arterial:</strong> Presión sistólica ≤ 100 mmHg (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score qSOFA</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 3 criterios</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-sm font-semibold ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-1 text-xs text-slate-300">
              <span className="font-bold text-slate-300">Conducta sugerida:</span>
              {result.recommendations.map((rec, idx) => (
                <p key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">{rec}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// WELLS TEP (PULMONARY EMBOLISM)
// ==========================================
export const WellsPECalculator: React.FC = () => {
  const [clinicalSignsDVT, setClinicalSignsDVT] = useState(false);
  const [peMostLikely, setPeMostLikely] = useState(true);
  const [heartRateOver100, setHeartRateOver100] = useState(false);
  const [immobilizationOrSurgery, setImmobilizationOrSurgery] = useState(false);
  const [previousDVTPE, setPreviousDVTPE] = useState(false);
  const [hemoptysis, setHemoptysis] = useState(false);
  const [malignancy, setMalignancy] = useState(false);

  const result = calculateWellsPE({
    clinicalSignsDVT,
    peMostLikely,
    heartRateOver100,
    immobilizationOrSurgery,
    previousDVTPE,
    hemoptysis,
    malignancy
  });

  return (
    <div id="wells-pe-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-400" />
          Criterios de Wells para Tromboembolismo Pulmonar (TEP)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación de probabilidad clínica pretest para guiar la indicación de Dímero D vs Angio-TC pulmonar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={clinicalSignsDVT} onChange={(e) => setClinicalSignsDVT(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Signos y síntomas clínicos de TVP (+3.0)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={peMostLikely} onChange={(e) => setPeMostLikely(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">TEP es el diagnóstico más probable o tan probable como otro (+3.0)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={heartRateOver100} onChange={(e) => setHeartRateOver100(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Frecuencia cardíaca &gt; 100 lpm (+1.5)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={immobilizationOrSurgery} onChange={(e) => setImmobilizationOrSurgery(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Inmovilización ≥ 3 días o cirugía en las últimas 4 semanas (+1.5)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={previousDVTPE} onChange={(e) => setPreviousDVTPE(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Antecedente objetivo previo de TVP o TEP (+1.5)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={hemoptysis} onChange={(e) => setHemoptysis(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Hemoptisis (+1.0)</span>
          </label>
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={malignancy} onChange={(e) => setMalignancy(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Cáncer activo o en tratamiento en los últimos 6 meses (+1.0)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score Wells TEP</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos</span>
            </div>
            <div className="mt-3 px-3.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-200 text-sm font-semibold">
              {result.interpretation}
            </div>
          </div>

          {result.recommendations && (
            <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-300">
              <span className="font-bold text-slate-300">Algoritmo de actuación:</span>
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                  {rec}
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
// ABCD2 SCORE (AIT / TIA STROKE RISK)
// ==========================================
export const ABCD2Calculator: React.FC = () => {
  const [ageOver60, setAgeOver60] = useState(true);
  const [bpHigh, setBpHigh] = useState(false);
  const [clinicalPresentation, setClinicalPresentation] = useState<'none' | 'speech' | 'weakness'>('weakness');
  const [symptomDuration, setSymptomDuration] = useState<'under10' | '10to59' | 'over60'>('over60');
  const [diabetes, setDiabetes] = useState(false);

  const result = calculateABCD2({
    ageOver60,
    bpHigh,
    clinicalUnilateralWeakness: clinicalPresentation === 'weakness',
    clinicalSpeechWithoutWeakness: clinicalPresentation === 'speech',
    durationOver60Min: symptomDuration === 'over60',
    duration10to59Min: symptomDuration === '10to59',
    diabetes
  });

  return (
    <div id="abcd2-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-indigo-400" />
          Score ABCD² (Riesgo de ACV tras Accidente Isquémico Transitorio)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación del riesgo de ictus a 48 horas, 7 días y 90 días tras un AIT reciente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={ageOver60} onChange={(e) => setAgeOver60(e.target.checked)} className="w-4 h-4 rounded text-indigo-500" />
            <span className="text-slate-200"><strong>A:</strong> Edad ≥ 60 años (+1 punto)</span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={bpHigh} onChange={(e) => setBpHigh(e.target.checked)} className="w-4 h-4 rounded text-indigo-500" />
            <span className="text-slate-200"><strong>B:</strong> Presión arterial inicial ≥ 140/90 mmHg (+1 punto)</span>
          </label>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <label className="block font-bold text-slate-300"><strong>C:</strong> Características clínicas del AIT</label>
            <select
              value={clinicalPresentation}
              onChange={(e) => setClinicalPresentation(e.target.value as any)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="weakness">Debilidad motora unilateral (+2 puntos)</option>
              <option value="speech">Trastorno del habla sin debilidad motora (+1 punto)</option>
              <option value="none">Otros síntomas focales sin debilidad ni disfasia (0 puntos)</option>
            </select>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <label className="block font-bold text-slate-300"><strong>D:</strong> Duración de los síntomas</label>
            <select
              value={symptomDuration}
              onChange={(e) => setSymptomDuration(e.target.value as any)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="over60">≥ 60 minutos (+2 puntos)</option>
              <option value="10to59">10 a 59 minutos (+1 punto)</option>
              <option value="under10">&lt; 10 minutos (0 puntos)</option>
            </select>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={diabetes} onChange={(e) => setDiabetes(e.target.checked)} className="w-4 h-4 rounded text-indigo-500" />
            <span className="text-slate-200"><strong>D:</strong> Diabetes mellitus diagnosticada (+1 punto)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score ABCD²</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-indigo-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 7 puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : result.riskLevel === 'moderate' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              {result.secondaryValues.map((sec, idx) => (
                <div key={idx} className="flex justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{sec.label}</span>
                  <span className="font-mono font-bold text-indigo-300">{sec.value}</span>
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
// SIRS (SÍNDROME DE RESPUESTA INFLAMATORIA)
// ==========================================
export const SIRSCalculator: React.FC = () => {
  const [tempAbnormal, setTempAbnormal] = useState(true);
  const [heartRateOver90, setHeartRateOver90] = useState(true);
  const [respiratoryRateOver20, setRespiratoryRateOver20] = useState(false);
  const [wbcAbnormal, setWbcAbnormal] = useState(false);

  const result = calculateSIRS({
    tempAbnormal,
    heartRateOver90,
    respiratoryRateOver20,
    wbcAbnormal
  });

  return (
    <div id="sirs-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          Criterios de SIRS (Respuesta Inflamatoria Sistémica)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Criterios diagnósticos tradicionales (Sepsis-2). La presencia de ≥ 2 criterios define SIRS.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs sm:text-sm">
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={tempAbnormal} onChange={(e) => setTempAbnormal(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>Temperatura corporal:</strong> &gt; 38.0 °C o &lt; 36.0 °C (+1)</span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={heartRateOver90} onChange={(e) => setHeartRateOver90(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>Frecuencia Cardíaca:</strong> &gt; 90 lpm (+1)</span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={respiratoryRateOver20} onChange={(e) => setRespiratoryRateOver20(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>Frecuencia Respiratoria:</strong> &gt; 20 rpm o PaCO₂ &lt; 32 mmHg (+1)</span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={wbcAbnormal} onChange={(e) => setWbcAbnormal(e.target.checked)} className="w-4 h-4 rounded text-amber-500" />
            <span className="text-slate-200"><strong>Leucocitos:</strong> &gt; 12.000/µL, &lt; 4.000/µL o &gt; 10% formas inmaduras (bandas) (+1)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Criterios Positivos</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-amber-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 4 criterios</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'high' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
            SIRS + Sospecha o confirmación de foco infeccioso = <strong>Sepsis</strong> (Consenso Sepsis-2 ACCP/SCCM).
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SOFA COMPLETO (SEQUENTIAL ORGAN FAILURE)
// ==========================================
export const SOFACalculator: React.FC = () => {
  const [resp, setResp] = useState<number>(0);
  const [coag, setCoag] = useState<number>(0);
  const [liver, setLiver] = useState<number>(0);
  const [cardio, setCardio] = useState<number>(0);
  const [cns, setCns] = useState<number>(0);
  const [renal, setRenal] = useState<number>(0);

  const result = calculateSOFA({
    respirationPaO2FiO2: resp,
    coagulationPlatelets: coag,
    liverBilirubin: liver,
    cardiovascularMAP: cardio,
    cnsGlasgow: cns,
    renalCreatinineOrUrine: renal
  });

  return (
    <div id="sofa-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          Score SOFA Completo (Sequential Organ Failure Assessment)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Evaluación diaria de disfunción multiorgánica en UCI y definición oficial de Sepsis-3 (incremento agudo ≥ 2 pts).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-300 mb-1">1. Respiratorio (PaO₂ / FiO₂)</label>
            <select value={resp} onChange={(e) => setResp(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">≥ 400 mmHg (0 pts)</option>
              <option value="1">&lt; 400 mmHg (+1 pt)</option>
              <option value="2">&lt; 300 mmHg (+2 pts)</option>
              <option value="3">&lt; 200 mmHg con ventilación asistida (+3 pts)</option>
              <option value="4">&lt; 100 mmHg con ventilación asistida (+4 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">2. Coagulación (Plaquetas x10³/µL)</label>
            <select value={coag} onChange={(e) => setCoag(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">≥ 150 (0 pts)</option>
              <option value="1">&lt; 150 (+1 pt)</option>
              <option value="2">&lt; 100 (+2 pts)</option>
              <option value="3">&lt; 50 (+3 pts)</option>
              <option value="4">&lt; 20 (+4 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">3. Hepático (Bilirrubina mg/dL)</label>
            <select value={liver} onChange={(e) => setLiver(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">&lt; 1.2 (0 pts)</option>
              <option value="1">1.2 - 1.9 (+1 pt)</option>
              <option value="2">2.0 - 5.9 (+2 pts)</option>
              <option value="3">6.0 - 11.9 (+3 pts)</option>
              <option value="4">≥ 12.0 (+4 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">4. Cardiovascular (Hipotensión / Vasopresores)</label>
            <select value={cardio} onChange={(e) => setCardio(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">Sin hipotensión (PAM ≥ 70 mmHg) (0 pts)</option>
              <option value="1">PAM &lt; 70 mmHg (+1 pt)</option>
              <option value="2">Dopamina ≤ 5 o Dobutamina a cualquier dosis (+2 pts)</option>
              <option value="3">Dopamina &gt; 5 o Noradrenalina ≤ 0.1 mcg/kg/min (+3 pts)</option>
              <option value="4">Dopamina &gt; 15 o Noradrenalina &gt; 0.1 mcg/kg/min (+4 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">5. Neurológico (Escala de Glasgow)</label>
            <select value={cns} onChange={(e) => setCns(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">GCS 15 (0 pts)</option>
              <option value="1">GCS 13 - 14 (+1 pt)</option>
              <option value="2">GCS 10 - 12 (+2 pts)</option>
              <option value="3">GCS 6 - 9 (+3 pts)</option>
              <option value="4">GCS &lt; 6 (+4 pts)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">6. Renal (Creatinina mg/dL o Diuresis)</label>
            <select value={renal} onChange={(e) => setRenal(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white">
              <option value="0">&lt; 1.2 (0 pts)</option>
              <option value="1">1.2 - 1.9 (+1 pt)</option>
              <option value="2">2.0 - 3.4 (+2 pts)</option>
              <option value="3">3.5 - 4.9 o Diuresis &lt; 500 mL/día (+3 pts)</option>
              <option value="4">≥ 5.0 o Diuresis &lt; 200 mL/día (+4 pts)</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score SOFA Total</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">/ 24 puntos</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">{result.interpretation}</p>
          </div>

          {result.secondaryValues && (
            <div className="pt-3 border-t border-slate-800 space-y-1 text-xs text-slate-300">
              <span className="font-bold text-slate-400">Puntaje por aparatos y sistemas:</span>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {result.secondaryValues.map((sec, idx) => (
                  <div key={idx} className="bg-slate-900/90 p-1.5 rounded border border-slate-800 flex justify-between">
                    <span className="text-slate-400">{sec.label}:</span>
                    <span className="font-mono font-bold text-rose-300">{sec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// WELLS TVP (DEEP VEIN THROMBOSIS)
// ==========================================
export const WellsDVTCalculator: React.FC = () => {
  const [activeCancer, setActiveCancer] = useState(false);
  const [paralysisOrPlaster, setParalysisOrPlaster] = useState(false);
  const [bedriddenOrSurgery, setBedriddenOrSurgery] = useState(false);
  const [localizedTenderness, setLocalizedTenderness] = useState(false);
  const [entireLegSwollen, setEntireLegSwollen] = useState(true);
  const [calfSwelling, setCalfSwelling] = useState(true);
  const [pittingEdema, setPittingEdema] = useState(true);
  const [collateralVeins, setCollateralVeins] = useState(false);
  const [previousDVT, setPreviousDVT] = useState(false);
  const [alternativeDiagnosis, setAlternativeDiagnosis] = useState(false);

  const result = calculateWellsDVT({
    activeCancer,
    paralysisOrPlasterImmobilization: paralysisOrPlaster,
    bedriddenOver3DaysOrMajorSurgery12Weeks: bedriddenOrSurgery,
    localizedTendernessDeepVenous: localizedTenderness,
    entireLegSwollen,
    calfSwellingOver3cm: calfSwelling,
    pittingEdemaGreaterInSymptomaticLeg: pittingEdema,
    collateralSuperficialVeins: collateralVeins,
    previousDVT,
    alternativeDiagnosisAtLeastAsLikely: alternativeDiagnosis
  });

  return (
    <div id="wells-dvt-calculator-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-400" />
          Criterios de Wells para Trombosis Venosa Profunda (TVP)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Estratificación de probabilidad clínica pretest para guiar el uso de Dímero D vs Ecografía Doppler.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={activeCancer} onChange={(e) => setActiveCancer(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Cáncer activo o en tratamiento en los últimos 6 meses (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={paralysisOrPlaster} onChange={(e) => setParalysisOrPlaster(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Parálisis, paresia o inmovilización con yeso de extremidad inferior (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={bedriddenOrSurgery} onChange={(e) => setBedriddenOrSurgery(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Encamamiento reciente ≥ 3 días o cirugía mayor en últimas 12 semanas (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={localizedTenderness} onChange={(e) => setLocalizedTenderness(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Dolor localizado a lo largo del trayecto venoso profundo (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={entireLegSwollen} onChange={(e) => setEntireLegSwollen(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Edema de toda la extremidad inferior afectada (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={calfSwelling} onChange={(e) => setCalfSwelling(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Aumento del perímetro de pantorrilla &gt; 3 cm respecto a la asintomática (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={pittingEdema} onChange={(e) => setPittingEdema(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Edema con fóvea mayor en la extremidad sintomática (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={collateralVeins} onChange={(e) => setCollateralVeins(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Venas superficiales colaterales no varicosas (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 cursor-pointer">
            <input type="checkbox" checked={previousDVT} onChange={(e) => setPreviousDVT(e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
            <span className="text-slate-200">Antecedente documentado de TVP previa (+1)</span>
          </label>
          <label className="flex items-center gap-3 p-2 rounded-xl bg-slate-950/70 border border-emerald-800 hover:border-emerald-700 cursor-pointer">
            <input type="checkbox" checked={alternativeDiagnosis} onChange={(e) => setAlternativeDiagnosis(e.target.checked)} className="w-4 h-4 rounded text-emerald-500" />
            <span className="text-slate-200">Diagnóstico alternativo tan probable o más probable que TVP (-2)</span>
          </label>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Puntuación Wells TVP</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold font-mono text-rose-400">{result.value}</span>
              <span className="text-sm font-mono text-slate-400">puntos</span>
            </div>
            <div className={`mt-3 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
              result.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {result.interpretation}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>• <strong>Score &lt; 2:</strong> TVP improbable (~6% de prevalencia). Descartar con Dímero D negativo.</p>
            <p>• <strong>Score ≥ 2:</strong> TVP probable (~28% de prevalencia). Indicada Ecografía Doppler venosa.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

