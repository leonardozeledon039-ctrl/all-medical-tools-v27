import React, { useState } from 'react';
import {
  calculateDynamicCompliance,
  calculateAirwayResistance,
  calculateRsbi,
  calculateVentilationVolumes,
  calculateDeadSpaceFraction,
  calculateAlveolarGasEquation,
  calculateEpworthSleepiness,
  calculateCpisScore,
  calculateMurrayScore,
  calculateHacorScore,
  convertSpo2Fio2ToPao2Fio2,
  calculateCao2AndDo2
} from '../../calculators/batch5Tools';
import { ResultCard } from './Batch4NephroCalculators';

// 486: Compliance Dinámica
export function DynamicComplianceCalculator() {
  const [vt, setVt] = useState(450);
  const [ppeak, setPpeak] = useState(32);
  const [peep, setPeep] = useState(10);
  const res = calculateDynamicCompliance({ tidalVolumeMl: vt, peakPressureCmH2O: ppeak, totalPeepCmH2O: peep });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Compliance Pulmonar Dinámica (C_dyn)</h3>
      <p className="text-xs text-slate-500 mb-6">C_dyn = Vt / (Ppeak - PEEP). Integra las fuerzas elásticas del pulmón más las fuerzas resistivas al flujo inspiratorio.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen Corriente (Vt, mL)</label>
          <input type="number" value={vt} onChange={e => setVt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Pico (Ppeak, cmH2O)</label>
          <input type="number" value={ppeak} onChange={e => setPpeak(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PEEP Total (cmH2O)</label>
          <input type="number" value={peep} onChange={e => setPeep(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 487: Resistencia de la Vía Aérea
export function AirwayResistanceCalculator() {
  const [ppeak, setPpeak] = useState(34);
  const [pplat, setPplat] = useState(22);
  const [flow, setFlow] = useState(60);
  const res = calculateAirwayResistance({ peakPressureCmH2O: ppeak, plateauPressureCmH2O: pplat, inspiratoryFlowLitersMin: flow });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Resistencia de la Vía Aérea (R_aw)</h3>
      <p className="text-xs text-slate-500 mb-6">R_aw = (Ppeak - Pplat) / Flujo inspiratorio (L/s). Cuantifica la oposición friccional del árbol traqueobronquial y tubo endotraqueal.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Pico (Ppeak, cmH2O)</label>
          <input type="number" value={ppeak} onChange={e => setPpeak(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Meseta (Pplat, cmH2O)</label>
          <input type="number" value={pplat} onChange={e => setPplat(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Flujo Inspiratorio Pico (L/min, habitual 60 L/min = 1.0 L/s)</label>
          <input type="number" value={flow} onChange={e => setFlow(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 488: RSBI (Tobin Index)
export function RsbiCalculator() {
  const [rr, setRr] = useState(22);
  const [vtLiters, setVtLiters] = useState(0.42);
  const res = calculateRsbi({ respiratoryRate: rr, tidalVolumeLiters: vtLiters });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice RSBI / Tobin (Destete Ventilatorio)</h3>
      <p className="text-xs text-slate-500 mb-6">RSBI = Frecuencia respiratoria / Volumen tidal (L) durante 1 minuto de respiración espontánea. Umbral de éxito &lt; 105.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Frecuencia Respiratoria Espontánea (rpm)</label>
          <input type="number" value={rr} onChange={e => setRr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen Corriente Espontáneo (Litros, ej. 0.40 L = 400 mL)</label>
          <input type="number" step="0.05" value={vtLiters} onChange={e => setVtLiters(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 489: Ventilación Minuto y Alveolar
export function VentilationVolumesCalculator() {
  const [rr, setRr] = useState(16);
  const [vt, setVt] = useState(480);
  const [weight, setWeight] = useState(70);
  const res = calculateVentilationVolumes({ respiratoryRate: rr, tidalVolumeMl: vt, patientWeightKg: weight });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ventilación Minuto y Ventilación Alveolar Efectiva</h3>
      <p className="text-xs text-slate-500 mb-6">Deduce el espacio muerto anatómico estimado (~2.2 mL/kg) para obtener la ventilación alveolar real que participa en el intercambio gaseoso.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Frecuencia Respiratoria (rpm)</label>
          <input type="number" value={rr} onChange={e => setRr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen Corriente (Vt, mL)</label>
          <input type="number" value={vt} onChange={e => setVt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Peso Ideal del Paciente (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 490: Fracción de Espacio Muerto (Enghoff-Bohr)
export function DeadSpaceFractionCalculator() {
  const [paco2, setPaco2] = useState(46);
  const [peco2, setPeco2] = useState(24);
  const res = calculateDeadSpaceFraction({ paCO2: paco2, peCO2MixedExpired: peco2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Fracción de Espacio Muerto Fisiológico (Vd/Vt)</h3>
      <p className="text-xs text-slate-500 mb-6">Ecuación de Enghoff-Bohr: Vd/Vt = (PaCO2 - PeCO2) / PaCO2. En SDRA, valores &ge; 0.60 predicen alta mortalidad independiente.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaCO2 Arterial (mmHg)</label>
          <input type="number" value={paco2} onChange={e => setPaco2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PeCO2 Espirado Mixto (mmHg)</label>
          <input type="number" value={peco2} onChange={e => setPeco2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 491: Ecuación del Aire Alveolar
export function AlveolarGasCalculator() {
  const [fio2, setFio2] = useState(21);
  const [paco2, setPaco2] = useState(40);
  const [pao2, setPao2] = useState(88);
  const res = calculateAlveolarGasEquation({ fiO2Percent: fio2, paCO2: paco2, paO2: pao2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ecuación del Aire Alveolar (PAO2 y Gradiente A-a)</h3>
      <p className="text-xs text-slate-500 mb-6">PAO2 = (Patm - 47) × FiO2 - (PaCO2 / 0.8). Discrimina hipoxemia por hipoventilación pura (A-a normal) de falla de intercambio pulmonar intrínseca (A-a elevado).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FiO2 (%)</label>
          <input type="number" value={fio2} onChange={e => setFio2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaCO2 Arterial (mmHg)</label>
          <input type="number" value={paco2} onChange={e => setPaco2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaO2 Arterial Medida (mmHg)</label>
          <input type="number" value={pao2} onChange={e => setPao2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 492: Escala de Epworth
export function EpworthCalculator() {
  const [scores, setScores] = useState([1, 2, 1, 3, 2, 0, 2, 1]);

  const situations = [
    'Sentado y leyendo',
    'Viendo la televisión',
    'Sentado, inactivo, en un lugar público (teatro, cine, reunión)',
    'Como pasajero en un coche durante una hora seguida sin paradas',
    'Tumbado para descansar por la tarde cuando las circunstancias lo permiten',
    'Sentado y hablando con alguien',
    'Sentado tranquilamente después de comer (sin haber tomado alcohol)',
    'En un coche, mientras está parado unos minutos debido al tráfico'
  ];

  const update = (idx: number, val: number) => {
    const updated = [...scores];
    updated[idx] = val;
    setScores(updated);
  };

  const res = calculateEpworthSleepiness(scores);

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Escala de Somnolencia de Epworth (ESS)</h3>
      <p className="text-xs text-slate-500 mb-6">Evalúa la probabilidad de dormirse en 8 situaciones cotidianas (0 = nunca, 1 = escasa, 2 = moderada, 3 = alta probabilidad).</p>

      <div className="space-y-3">
        {situations.map((sit, idx) => (
          <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">{sit}</div>
            <select
              value={scores[idx]}
              onChange={e => update(idx, Number(e.target.value))}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <option value={0}>0 - Jamás se adormilaría</option>
              <option value={1}>1 - Escasa probabilidad de dormirse</option>
              <option value={2}>2 - Moderada probabilidad de dormirse</option>
              <option value={3}>3 - Alta probabilidad de dormirse</option>
            </select>
          </div>
        ))}
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 493: Score CPIS
export function CpisCalculator() {
  const [temp, setTemp] = useState(1);
  const [wbc, setWbc] = useState(1);
  const [sec, setSec] = useState(2);
  const [pf, setPf] = useState(2);
  const [xray, setXray] = useState(1);
  const [micro, setMicro] = useState(1);

  const res = calculateCpisScore({
    temperatureScore: temp,
    wbcScore: wbc,
    secretionsScore: sec,
    pao2Fio2Score: pf,
    radiographScore: xray,
    microbiologyScore: micro
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Score CPIS (Neumonía Asociada a VM)</h3>
      <p className="text-xs text-slate-500 mb-6">Clinical Pulmonary Infection Score: puntuación &gt; 6 sugiere fuertemente NAVM y apoya tratamiento antimicrobiano.</p>

      <div className="space-y-3 text-xs">
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Temperatura corporal:</span>
          <select value={temp} onChange={e => setTemp(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>36.5 - 38.4 °C (0 pts)</option>
            <option value={1}>38.5 - 38.9 °C (1 pt)</option>
            <option value={2}>≥ 39.0 °C o ≤ 36.0 °C (2 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Leucocitos en sangre:</span>
          <select value={wbc} onChange={e => setWbc(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>4,000 - 11,000 /mm³ (0 pts)</option>
            <option value={1}>&lt; 4,000 o &gt; 11,000 (1 pt)</option>
            <option value={2}>Cualquiera anterior + cayados ≥ 50% (2 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Secreciones traqueales:</span>
          <select value={sec} onChange={e => setSec(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>Poco o nulas (0 pts)</option>
            <option value={1}>Moderadas / no purulentas (1 pt)</option>
            <option value={2}>Abundantes purulentas (2 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Oxigenación PaO2 / FiO2:</span>
          <select value={pf} onChange={e => setPf(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>&gt; 240 o SDRA preexistente (0 pts)</option>
            <option value={2}>≤ 240 sin evidencia de SDRA previo (2 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Radiografía de tórax:</span>
          <select value={xray} onChange={e => setXray(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>Sin infiltrados (0 pts)</option>
            <option value={1}>Infiltrados difusos o parcheados (1 pt)</option>
            <option value={2}>Infiltrado localizado definido (2 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Microbiología aspirado traqueal:</span>
          <select value={micro} onChange={e => setMicro(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>Negativo o escaso crecimiento (0 pts)</option>
            <option value={1}>Crecimiento moderado/abundante sin patógeno idéntico en frotis (1 pt)</option>
            <option value={2}>Crecimiento abundante + patógeno idéntico en tinción de Gram (2 pts)</option>
          </select>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 494: Score de Murray (LIS)
export function MurrayScoreCalculator() {
  const [xray, setXray] = useState(3);
  const [pf, setPf] = useState(3);
  const [peep, setPeep] = useState(2);
  const [comp, setComp] = useState(2);

  const res = calculateMurrayScore({
    xrayQuadrantsScore: xray,
    pao2Fio2Score: pf,
    peepScore: peep,
    complianceScore: comp
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Murray Lung Injury Score (Score de Daño Pulmonar)</h3>
      <p className="text-xs text-slate-500 mb-6">Puntuación promedio de 4 componentes (0 - 4 pts cada uno). LIS &gt; 2.5 define SDRA severo y apoya evaluación para ECMO.</p>

      <div className="space-y-3 text-xs">
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Cuadrantes radiológicos con consolidación (Rx tórax):</span>
          <select value={xray} onChange={e => setXray(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>0 cuadrantes (0 pts)</option>
            <option value={1}>1 cuadrante (1 pt)</option>
            <option value={2}>2 cuadrantes (2 pts)</option>
            <option value={3}>3 cuadrantes (3 pts)</option>
            <option value={4}>4 cuadrantes (4 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">PaO2 / FiO2 (mmHg):</span>
          <select value={pf} onChange={e => setPf(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>≥ 300 (0 pts)</option>
            <option value={1}>225 - 299 (1 pt)</option>
            <option value={2}>175 - 224 (2 pts)</option>
            <option value={3}>100 - 174 (3 pts)</option>
            <option value={4}>&lt; 100 (4 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Nivel de PEEP (cmH2O):</span>
          <select value={peep} onChange={e => setPeep(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>≤ 5 (0 pts)</option>
            <option value={1}>6 - 8 (1 pt)</option>
            <option value={2}>9 - 11 (2 pts)</option>
            <option value={3}>12 - 14 (3 pts)</option>
            <option value={4}>≥ 15 (4 pts)</option>
          </select>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="font-semibold block mb-1">Compliancia respiratoria estática (mL/cmH2O):</span>
          <select value={comp} onChange={e => setComp(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
            <option value={0}>≥ 80 (0 pts)</option>
            <option value={1}>60 - 79 (1 pt)</option>
            <option value={2}>40 - 59 (2 pts)</option>
            <option value={3}>20 - 39 (3 pts)</option>
            <option value={4}>≤ 19 (4 pts)</option>
          </select>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 495: HACOR Score
export function HacorScoreCalculator() {
  const [hr, setHr] = useState(115);
  const [ph, setPh] = useState(7.31);
  const [gcs, setGcs] = useState(14);
  const [pf, setPf] = useState(160);
  const [rr, setRr] = useState(32);

  const res = calculateHacorScore({ heartRate: hr, ph, gcs, pao2Fio2: pf, respiratoryRate: rr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">HACOR Score (Fracaso de VMNI en Hipoxemia)</h3>
      <p className="text-xs text-slate-500 mb-6">Valora a las 1-2h de VMNI la necesidad de intubación orotraqueal precoz (puntuación &gt; 5 se asocia a &gt; 80% de fracaso).</p>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <label className="block font-semibold mb-1">Frecuencia Cardíaca (lpm)</label>
          <input type="number" value={hr} onChange={e => setHr(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
        </div>
        <div>
          <label className="block font-semibold mb-1">pH Arterial</label>
          <input type="number" step="0.01" value={ph} onChange={e => setPh(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
        </div>
        <div>
          <label className="block font-semibold mb-1">Escala de Coma de Glasgow (GCS)</label>
          <input type="number" value={gcs} onChange={e => setGcs(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
        </div>
        <div>
          <label className="block font-semibold mb-1">PaO2 / FiO2 (mmHg)</label>
          <input type="number" value={pf} onChange={e => setPf(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
        </div>
        <div className="col-span-2">
          <label className="block font-semibold mb-1">Frecuencia Respiratoria (rpm)</label>
          <input type="number" value={rr} onChange={e => setRr(Number(e.target.value))} className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 496: Conversión SpO2/FiO2 a PaO2/FiO2
export function Spo2ToPao2ConverterCalculator() {
  const [spo2, setSpo2] = useState(92);
  const [fio2, setFio2] = useState(50);
  const res = convertSpo2Fio2ToPao2Fio2({ spO2Percent: spo2, fiO2DecimalOrPercent: fio2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Conversión No Invasiva SpO2/FiO2 a PaO2/FiO2</h3>
      <p className="text-xs text-slate-500 mb-6">Modelo log-lineal de Severinghaus-Ellis para inferir el PaO2/FiO2 arterial a partir de la pulsioximetría no invasiva (válido con SpO2 ≤ 97%).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">SpO2 Medida (%, rango óptimo 75 - 97%)</label>
          <input type="number" value={spo2} onChange={e => setSpo2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FiO2 (% o decimal)</label>
          <input type="number" value={fio2} onChange={e => setFio2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 497: Contenido Arterial de O2 (CaO2) y Transporte (DO2)
export function Cao2Do2Calculator() {
  const [hb, setHb] = useState(13.5);
  const [sao2, setSao2] = useState(97);
  const [pao2, setPao2] = useState(85);
  const [co, setCo] = useState(5.0);

  const res = calculateCao2AndDo2({ hemoglobinGDl: hb, saO2Percent: sao2, paO2MmHg: pao2, cardiacOutputLMin: co });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Contenido Arterial de O2 (CaO2) y Transporte Global (DO2)</h3>
      <p className="text-xs text-slate-500 mb-6">CaO2 = (1.34 × Hb × SaO2) + (0.0031 × PaO2). DO2 = GC × CaO2 × 10. Evalúa la entrega global de oxígeno a los tejidos.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Hemoglobina (Hb, g/dL)</label>
          <input type="number" step="0.1" value={hb} onChange={e => setHb(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Saturación Arterial (SaO2, %)</label>
          <input type="number" value={sao2} onChange={e => setSao2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaO2 Arterial (mmHg)</label>
          <input type="number" value={pao2} onChange={e => setPao2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Gasto Cardíaco (GC, L/min)</label>
          <input type="number" step="0.1" value={co} onChange={e => setCo(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}
