import React, { useState } from 'react';
import {
  calculateMmrcDyspnea,
  calculateCatScore,
  calculateGoldClassification,
  calculatePefPercent,
  evaluateLightsCriteria,
  calculatePleuralAlbuminGradient,
  calculateHorowitzIndex,
  calculateRiceIndex,
  calculateOxygenationIndex,
  calculateOsiIndex,
  evaluateBerlinArds,
  calculateDrivingPressure,
  calculateStaticCompliance
} from '../../calculators/batch5Tools';
import { ResultCard } from './Batch4NephroCalculators';

// 473: Escala de Disnea mMRC
export function MmrcDyspneaCalculator() {
  const [grade, setGrade] = useState(2);
  const res = calculateMmrcDyspnea(grade);

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Escala de Disnea mMRC (Modified Medical Research Council)</h3>
      <p className="text-xs text-slate-500 mb-6">Gradúa el grado de disnea percibida por el paciente durante las actividades cotidianas.</p>

      <div className="space-y-3">
        {[0, 1, 2, 3, 4].map(g => (
          <label key={g} className={`block p-3.5 rounded-xl border cursor-pointer transition-colors ${grade === g ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/40' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}>
            <div className="flex items-center space-x-3">
              <input type="radio" name="mmrc" checked={grade === g} onChange={() => setGrade(g)} className="text-blue-600" />
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white">Grado {g}</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {g === 0 && 'Disnea solo ante ejercicio físico muy intenso.'}
                  {g === 1 && 'Disnea al andar deprisa en llano o al subir una cuesta ligera.'}
                  {g === 2 && 'Incapacidad de mantener el paso de personas de su misma edad en llano o tener que parar a descansar al andar a su paso.'}
                  {g === 3 && 'Parar a descansar tras caminar unos 100 metros o a los pocos minutos en llano.'}
                  {g === 4 && 'Disnea que impide salir de casa o al vestirse/desvestirse.'}
                </p>
              </div>
            </div>
          </label>
        ))}
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 474: CAT
export function CatScoreCalculator() {
  const [scores, setScores] = useState([2, 2, 2, 2, 2, 2, 2, 2]);

  const questions = [
    { label: 'Tos', left: 'Nunca toso', right: 'Toso continuamente' },
    { label: 'Flema / Mucosidad', left: 'Completamente limpio de flemas', right: 'Pecho lleno de flemas' },
    { label: 'Opresión en el pecho', left: 'Sin opresión torácica', right: 'Siento mucha opresión en el pecho' },
    { label: 'Disnea al subir cuestas/escaleras', left: 'Sin falta de aire al subir', right: 'Mucha falta de aire al subir' },
    { label: 'Limitación de actividades en casa', left: 'Sin limitación en tareas domésticas', right: 'Muy limitado en tareas domésticas' },
    { label: 'Seguridad al salir de casa', left: 'Totalmente seguro al salir de casa', right: 'Inseguro al salir de casa por la enfermedad' },
    { label: 'Sueño', left: 'Duermo profundamente', right: 'No duermo bien por los problemas pulmonares' },
    { label: 'Energía', left: 'Tengo mucha energía', right: 'No tengo nada de energía' }
  ];

  const updateScore = (index: number, val: number) => {
    const updated = [...scores];
    updated[index] = val;
    setScores(updated);
  };

  const res = calculateCatScore(scores);

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">CAT (COPD Assessment Test)</h3>
      <p className="text-xs text-slate-500 mb-6">Cuestionario validado de 8 ítems para evaluar el impacto global de la EPOC en el bienestar del paciente.</p>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{q.label}</span>
              <span className="text-blue-600 font-bold">{scores[idx]} pts</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>0: {q.left}</span>
              <span>5: {q.right}</span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              value={scores[idx]}
              onChange={e => updateScore(idx, Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        ))}
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 475: Clasificación GOLD 2024
export function GoldClassificationCalculator() {
  const [fev1, setFev1] = useState(55);
  const [symptomLevel, setSymptomLevel] = useState<'low' | 'high'>('high');
  const [modExac, setModExac] = useState(0);
  const [hospExac, setHospExac] = useState(1);

  const res = calculateGoldClassification({
    fev1Percent: fev1,
    mmrcOrCat: symptomLevel,
    moderateExacerbations: modExac,
    hospitalExacerbations: hospExac
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Clasificación GOLD 2024 (Herramienta ABE)</h3>
      <p className="text-xs text-slate-500 mb-6">Integra la espirometría (GOLD 1-4) con los síntomas y el riesgo de agudizaciones para guiar el tratamiento farmacológico inicial.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FEV1 post-broncodilatador (% del valor de referencia)</label>
          <input type="number" value={fev1} onChange={e => setFev1(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Nivel de Síntomas</label>
          <select value={symptomLevel} onChange={e => setSymptomLevel(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value="low">Pocos síntomas: mMRC 0-1 y CAT &lt; 10</option>
            <option value="high">Muchos síntomas: mMRC ≥ 2 o CAT ≥ 10</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Agudizaciones moderadas (sin ingreso, último año)</label>
            <input type="number" value={modExac} onChange={e => setModExac(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Agudizaciones graves con ingreso hospitalario</label>
            <input type="number" value={hospExac} onChange={e => setHospExac(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 476: PEF
export function PefPercentCalculator() {
  const [pef, setPef] = useState(420);
  const [age, setAge] = useState(45);
  const [height, setHeight] = useState(172);
  const [sex, setSex] = useState<'male' | 'female'>('male');

  const res = calculatePefPercent({ measuredPef: pef, ageYears: age, heightCm: height, sex });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Pico de Flujo Espiratorio (PEF) % del Teórico</h3>
      <p className="text-xs text-slate-500 mb-6">Calcula el porcentaje respecto al valor teórico estándar (Nunn &amp; Gregg) y clasifica en semáforo GINA (Verde/Amarillo/Rojo).</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PEF Medido (L/min)</label>
          <input type="number" value={pef} onChange={e => setPef(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sexo</label>
          <select value={sex} onChange={e => setSex(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Edad (años)</label>
          <input type="number" value={age} onChange={e => setAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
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

// 477: Criterios de Light
export function LightsCriteriaCalculator() {
  const [plProt, setPlProt] = useState(3.6);
  const [seProt, setSeProt] = useState(6.2);
  const [plLdh, setPlLdh] = useState(210);
  const [seLdh, setSeLdh] = useState(220);
  const [ulnLdh, setUlnLdh] = useState(250);

  const res = evaluateLightsCriteria({
    pleuralProtein: plProt,
    serumProtein: seProt,
    pleuralLdh: plLdh,
    serumLdh: seLdh,
    serumLdhUln: ulnLdh
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Criterios de Light para Derrame Pleural</h3>
      <p className="text-xs text-slate-500 mb-6">Regla de oro para distinguir derrames pleurales exudativos de trasudativos.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Proteínas en Líquido Pleural (g/dL)</label>
          <input type="number" step="0.1" value={plProt} onChange={e => setPlProt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Proteínas Séricas (g/dL)</label>
          <input type="number" step="0.1" value={seProt} onChange={e => setSeProt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">LDH en Líquido Pleural (U/L)</label>
          <input type="number" value={plLdh} onChange={e => setPlLdh(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">LDH Sérica (U/L)</label>
          <input type="number" value={seLdh} onChange={e => setSeLdh(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Límite Superior Normal de LDH Sérica del Laboratorio (U/L)</label>
          <input type="number" value={ulnLdh} onChange={e => setUlnLdh(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 478: Gradiente Albúmina Suero-Pleura
export function PleuralAlbuminGradientCalculator() {
  const [serumAlb, setSerumAlb] = useState(3.6);
  const [pleuralAlb, setPleuralAlb] = useState(1.8);
  const res = calculatePleuralAlbuminGradient({ serumAlbumin: serumAlb, pleuralAlbumin: pleuralAlb });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Gradiente Albúmina Suero-Líquido Pleural</h3>
      <p className="text-xs text-slate-500 mb-6">Reclasifica falsos exudados por criterios de Light en pacientes que reciben tratamiento con diuréticos (umbral &gt; 1.2 g/dL = trasudado).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Albúmina Sérica (g/dL)</label>
          <input type="number" step="0.1" value={serumAlb} onChange={e => setSerumAlb(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Albúmina en Líquido Pleural (g/dL)</label>
          <input type="number" step="0.1" value={pleuralAlb} onChange={e => setPleuralAlb(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 479: Índice de Horowitz
export function HorowitzIndexCalculator() {
  const [pao2, setPao2] = useState(140);
  const [fio2, setFio2] = useState(60);
  const res = calculateHorowitzIndex({ paO2: pao2, fiO2DecimalOrPercent: fio2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice de Horowitz (PaO2/FiO2 o Kirby Index)</h3>
      <p className="text-xs text-slate-500 mb-6">Métrica universal de intercambio gaseoso y gravedad de SDRA según la definición de Berlín.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Arterial de Oxígeno (PaO2, mmHg)</label>
          <input type="number" value={pao2} onChange={e => setPao2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Fracción Inspirada de Oxígeno (FiO2, % o decimal)</label>
          <input type="number" value={fio2} onChange={e => setFio2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 480: Índice SaO2/FiO2
export function RiceIndexCalculator() {
  const [spo2, setSpo2] = useState(93);
  const [fio2, setFio2] = useState(50);
  const res = calculateRiceIndex({ spO2Percent: spo2, fiO2DecimalOrPercent: fio2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice SaO2/FiO2 (Índice de Rice)</h3>
      <p className="text-xs text-slate-500 mb-6">Subrogado no invasivo del PaO2/FiO2 (S/F ≤ 315 predice P/F ≤ 300; S/F ≤ 235 predice P/F ≤ 200).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Saturación de Oxígeno por Pulsioximetría (SpO2, %)</label>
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

// 481: Índice de Oxigenación (OI)
export function OxygenationIndexCalculator() {
  const [mapVal, setMapVal] = useState(16);
  const [fio2, setFio2] = useState(70);
  const [pao2, setPao2] = useState(65);
  const res = calculateOxygenationIndex({ meanAirwayPressure: mapVal, fiO2Percent: fio2, paO2: pao2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice de Oxigenación (OI) Pediátrico / Neonatal</h3>
      <p className="text-xs text-slate-500 mb-6">Pondera la presión media en la vía aérea (MAP) junto a la FiO2 para graduar el PARDS según criterios PALICC.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Media en Vía Aérea (MAP, cmH2O)</label>
          <input type="number" value={mapVal} onChange={e => setMapVal(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FiO2 (%)</label>
          <input type="number" value={fio2} onChange={e => setFio2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaO2 (mmHg)</label>
          <input type="number" value={pao2} onChange={e => setPao2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 482: Índice OSI
export function OsiIndexCalculator() {
  const [mapVal, setMapVal] = useState(14);
  const [fio2, setFio2] = useState(60);
  const [spo2, setSpo2] = useState(91);
  const res = calculateOsiIndex({ meanAirwayPressure: mapVal, fiO2Percent: fio2, spO2: spo2 });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice de Saturación de Oxígeno (OSI - No Invasivo)</h3>
      <p className="text-xs text-slate-500 mb-6">Alternativa no invasiva al OI recomendada por PALICC cuando la SpO2 no supera el 97%.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Media en Vía Aérea (MAP, cmH2O)</label>
          <input type="number" value={mapVal} onChange={e => setMapVal(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FiO2 (%)</label>
          <input type="number" value={fio2} onChange={e => setFio2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">SpO2 (%)</label>
          <input type="number" value={spo2} onChange={e => setSpo2(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 483: Definición de Berlín
export function BerlinArdsCalculator() {
  const [timing, setTiming] = useState(true);
  const [opacities, setOpacities] = useState(true);
  const [notHeart, setNotHeart] = useState(true);
  const [peep, setPeep] = useState(8);
  const [pf, setPf] = useState(130);

  const res = evaluateBerlinArds({
    timingWithin7Days: timing,
    bilateralOpacitiesXrayOrCt: opacities,
    notFullyExplainedByHeartFailure: notHeart,
    peepCmH2O: peep,
    paO2FiO2Ratio: pf
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Definición de Berlín de SDRA</h3>
      <p className="text-xs text-slate-500 mb-6">Consenso formal internacional para el diagnóstico y estratificación del Síndrome de Dificultad Respiratoria Aguda.</p>
      <div className="space-y-3">
        <label className="flex items-center space-x-2 p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={timing} onChange={e => setTiming(e.target.checked)} />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Inicio dentro de 1 semana desde agresión clínica o empeoramiento</span>
        </label>
        <label className="flex items-center space-x-2 p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={opacities} onChange={e => setOpacities(e.target.checked)} />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Opacidades bilaterales en Rx o TAC de tórax</span>
        </label>
        <label className="flex items-center space-x-2 p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={notHeart} onChange={e => setNotHeart(e.target.checked)} />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Edema no atribuible enteramente a insuficiencia cardíaca o sobrecarga</span>
        </label>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PEEP (cmH2O, mínimo ≥ 5)</label>
            <input type="number" value={peep} onChange={e => setPeep(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PaO2 / FiO2 (mmHg)</label>
            <input type="number" value={pf} onChange={e => setPf(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 484: Driving Pressure
export function DrivingPressureCalculator() {
  const [pplat, setPplat] = useState(25);
  const [peep, setPeep] = useState(12);
  const res = calculateDrivingPressure({ plateauPressureCmH2O: pplat, totalPeepCmH2O: peep });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Driving Pressure (Presión de Conducción Alveolar)</h3>
      <p className="text-xs text-slate-500 mb-6">ΔP = Presión Meseta (Pplat) - PEEP total. Marcador primario de estrés mecánico alveolar (meta segura ≤ 14 cmH2O).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Meseta / Plateau (cmH2O)</label>
          <input type="number" value={pplat} onChange={e => setPplat(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PEEP Total (extrínseco + intrínseco, cmH2O)</label>
          <input type="number" value={peep} onChange={e => setPeep(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 485: Compliance Estática
export function StaticComplianceCalculator() {
  const [vt, setVt] = useState(420);
  const [pplat, setPplat] = useState(24);
  const [peep, setPeep] = useState(10);
  const res = calculateStaticCompliance({ tidalVolumeMl: vt, plateauPressureCmH2O: pplat, totalPeepCmH2O: peep });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Compliance Pulmonar Estática (C_stat)</h3>
      <p className="text-xs text-slate-500 mb-6">C_stat = Vt / (Pplat - PEEP). Distensibilidad elástica del parénquima pulmonar y pared torácica en condiciones de cero flujo.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Volumen Corriente / Tidal (Vt, mL)</label>
          <input type="number" value={vt} onChange={e => setVt(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Presión Meseta (Pplat, cmH2O)</label>
          <input type="number" value={pplat} onChange={e => setPplat(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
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
