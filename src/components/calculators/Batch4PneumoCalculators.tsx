import React, { useState } from 'react';
import {
  calculateRenalFunctionalReserve,
  evaluateKdigoRiskHeatMap,
  calculateTsatinCkd,
  calculateCockcroftGaultAdjusted,
  calculateUrineOsmolalityBreakdown,
  calculateRtaType2Bicarbonate,
  calculateSpotUrineCalciumCreatinineRatio,
  calculatePsiPortScore,
  calculateSmartCopScore,
  evaluateAtsIdsaSeverePneumonia,
  calculateBodeIndex,
  calculateBodexIndex
} from '../../calculators/batch4Tools';
import { ResultCard } from './Batch4NephroCalculators';

// 461: Reserva Funcional Renal
export function RenalFunctionalReserveCalculator() {
  const [baselineEgfr, setBaselineEgfr] = useState(85);
  const [peakEgfr, setPeakEgfr] = useState(110);
  const res = calculateRenalFunctionalReserve({ baselineEgfr, peakEgfrAfterProteinLoad: peakEgfr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Reserva Funcional Renal (RFR)</h3>
      <p className="text-xs text-slate-500 mb-6">Mide la capacidad de hiperfiltración glomerular fisiológica en respuesta a sobrecarga proteica oral (normal ΔTFG ≥ 15-30 mL/min/1.73m²).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">TFG Basal (mL/min/1.73m²)</label>
          <input type="number" value={baselineEgfr} onChange={e => setBaselineEgfr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">TFG Pico tras Carga Proteica (mL/min/1.73m²)</label>
          <input type="number" value={peakEgfr} onChange={e => setPeakEgfr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 462: KDIGO Heat Map
export function KdigoHeatMapCalculator() {
  const [egfr, setEgfr] = useState(48);
  const [uacr, setUacr] = useState(120);
  const res = evaluateKdigoRiskHeatMap({ egfr, uacrMgG: uacr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Mapa de Calor KDIGO (Riesgo Combinado ERC)</h3>
      <p className="text-xs text-slate-500 mb-6">Estratificación pronóstica de progresión de ERC, eventos cardiovasculares y mortalidad según TFG (G1-G5) y albuminuria (A1-A3).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Tasa de Filtrado Glomerular (mL/min/1.73m²)</label>
          <input type="number" value={egfr} onChange={e => setEgfr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Cociente Albúmina/Creatinina Urinaria (ACR, mg/g)</label>
          <input type="number" value={uacr} onChange={e => setUacr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 463: ISAT en ERC
export function TsatinCkdCalculator() {
  const [iron, setIron] = useState(55);
  const [tibc, setTibc] = useState(280);
  const [dialysis, setDialysis] = useState(false);
  const res = calculateTsatinCkd({ serumIronMcgDl: iron, tibcMcgDl: tibc, onDialysis: dialysis });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice de Saturación de Transferrina (ISAT) en ERC</h3>
      <p className="text-xs text-slate-500 mb-6">Guía el tratamiento con hierro y agentes estimulantes de la eritropoyesis (AEE) según guías KDIGO de anemia en ERC.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Hierro Sérico (mcg/dL)</label>
          <input type="number" value={iron} onChange={e => setIron(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Capacidad Total de Fijación del Hierro (TIBC, mcg/dL)</label>
          <input type="number" value={tibc} onChange={e => setTibc(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <label className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl cursor-pointer">
          <input type="checkbox" checked={dialysis} onChange={e => setDialysis(e.target.checked)} className="rounded text-blue-600" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Paciente en Hemodiálisis Crónica</span>
        </label>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 464: Cockcroft-Gault Peso Ajustado
export function CockcroftGaultAdjustedCalculator() {
  const [age, setAge] = useState(58);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [weight, setWeight] = useState(110);
  const [height, setHeight] = useState(175);
  const [sCr, setSCr] = useState(1.3);

  const res = calculateCockcroftGaultAdjusted({ ageYears: age, sex, weightKg: weight, heightCm: height, sCrMgDl: sCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Cockcroft-Gault con Peso Ideal y Ajustado (ABW)</h3>
      <p className="text-xs text-slate-500 mb-6">Aplica peso ajustado en sobrepeso/obesidad (&gt; 120% del peso ideal de Devine) para dosificación farmacocinética segura.</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Edad (años)</label>
          <input type="number" value={age} onChange={e => setAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sexo</label>
          <select value={sex} onChange={e => setSex(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Peso Real (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Talla (cm)</label>
          <input type="number" value={height} onChange={e => setHeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" step="0.1" value={sCr} onChange={e => setSCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 465: Osmolalidad Urinaria Calculada
export function UrineOsmolalityBreakdownCalculator() {
  const [measured, setMeasured] = useState(550);
  const [uNa, setUNa] = useState(45);
  const [uK, setUK] = useState(35);
  const [urea, setUrea] = useState(150);

  const res = calculateUrineOsmolalityBreakdown({ measuredOsm: measured, uNa, uK, uUreaMgDl: urea });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Osmolalidad Urinaria Calculada y Brecha Osmolar</h3>
      <p className="text-xs text-slate-500 mb-6">Compara la osmolalidad medida con los solutos osmóticamente activos mayores (2×[Na+K] + Urea/2.8 + Glucosa/18).</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Osmolalidad Medida (mOsm/kg)</label>
          <input type="number" value={measured} onChange={e => setMeasured(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Urea Urinaria (mg/dL)</label>
          <input type="number" value={urea} onChange={e => setUrea(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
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

// 466: Reposición de Bicarbonato en ATR Tipo 2
export function RtaType2BicarbonateCalculator() {
  const [weight, setWeight] = useState(25);
  const [dose, setDose] = useState(12);
  const res = calculateRtaType2Bicarbonate({ weightKg: weight, severityDoseMeqKgDay: dose });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Bicarbonato Requerido en ATR Tipo 2 (Proximal)</h3>
      <p className="text-xs text-slate-500 mb-6">Calcula la elevada dosis sustitutiva de álcali (10-15 mEq/kg/día) requerida para compensar la masiva pérdida urinaria.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Peso Corporal (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Dosis Prescrita (mEq/kg/día, habitual 10 - 15)</label>
          <input type="number" value={dose} onChange={e => setDose(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 467: Relación Calcio / Creatinina en Orina Aislada
export function SpotCalciumCreatinineCalculator() {
  const [uCa, setUCa] = useState(12);
  const [uCr, setUCr] = useState(90);
  const res = calculateSpotUrineCalciumCreatinineRatio({ uCaMgDl: uCa, uCrMgDl: uCr });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Relación Calcio / Creatinina en Orina Aislada</h3>
      <p className="text-xs text-slate-500 mb-6">Cribado rápido de hipercalciuria en adultos y pediatría (umbral estándar adulto &lt; 0.20 mg/mg).</p>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Calcio en Orina Aislada (mg/dL)</label>
          <input type="number" step="0.5" value={uCa} onChange={e => setUCa(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Creatinina en Orina Aislada (mg/dL)</label>
          <input type="number" value={uCr} onChange={e => setUCr(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 468: PSI / PORT
export function PsiPortScoreCalculator() {
  const [age, setAge] = useState(68);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [nursingHome, setNursingHome] = useState(false);
  const [neoplastic, setNeoplastic] = useState(false);
  const [liver, setLiver] = useState(false);
  const [chf, setChf] = useState(false);
  const [stroke, setStroke] = useState(false);
  const [renal, setRenal] = useState(false);
  const [ams, setAms] = useState(false);
  const [rrOver30, setRrOver30] = useState(false);
  const [sbpUnder90, setSbpUnder90] = useState(false);
  const [tempAbnormal, setTempAbnormal] = useState(false);
  const [pulseOver125, setPulseOver125] = useState(false);
  const [phUnder735, setPhUnder735] = useState(false);
  const [bunOver30, setBunOver30] = useState(false);
  const [naUnder130, setNaUnder130] = useState(false);
  const [glucoseOver250, setGlucoseOver250] = useState(false);
  const [hctUnder30, setHctUnder30] = useState(false);
  const [hypoxemia, setHypoxemia] = useState(false);
  const [effusion, setEffusion] = useState(false);

  const res = calculatePsiPortScore({
    ageYears: age,
    sex,
    nursingHome,
    neoplasticDisease: neoplastic,
    liverDisease: liver,
    congestiveHeartFailure: chf,
    cerebrovascularDisease: stroke,
    renalDisease: renal,
    alteredMentalStatus: ams,
    rrOver30,
    sbpUnder90,
    tempAbnormal,
    pulseOver125,
    phUnder735,
    bunOver30,
    naUnder130,
    glucoseOver250,
    hematocritUnder30: hctUnder30,
    pao2Under60OrSpo2Under90: hypoxemia,
    pleuralEffusion: effusion
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">PSI / PORT Score (Pneumonia Severity Index)</h3>
      <p className="text-xs text-slate-500 mb-6">Estratifica el riesgo de mortalidad a 30 días en Neumonía Adquirida en la Comunidad (NAC) y define el lugar óptimo de atención.</p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Edad (años)</label>
          <input type="number" value={age} onChange={e => setAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sexo</label>
          <select value={sex} onChange={e => setSex(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value="male">Masculino (+Edad)</option>
            <option value="female">Femenino (+Edad - 10)</option>
          </select>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={nursingHome} onChange={e => setNursingHome(e.target.checked)} />
          <span>Residente de asilo o centro de cuidados crónicos (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={neoplastic} onChange={e => setNeoplastic(e.target.checked)} />
          <span>Enfermedad neoplásica activa (+30)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={liver} onChange={e => setLiver(e.target.checked)} />
          <span>Enfermedad hepática crónica (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={chf} onChange={e => setChf(e.target.checked)} />
          <span>Insuficiencia cardíaca congestiva (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={stroke} onChange={e => setStroke(e.target.checked)} />
          <span>Enfermedad cerebrovascular (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={renal} onChange={e => setRenal(e.target.checked)} />
          <span>Enfermedad renal crónica (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={ams} onChange={e => setAms(e.target.checked)} />
          <span>Alteración del estado mental (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={rrOver30} onChange={e => setRrOver30(e.target.checked)} />
          <span>Frecuencia respiratoria ≥ 30 rpm (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={sbpUnder90} onChange={e => setSbpUnder90(e.target.checked)} />
          <span>Presión arterial sistólica &lt; 90 mmHg (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={tempAbnormal} onChange={e => setTempAbnormal(e.target.checked)} />
          <span>Temperatura &lt; 35 °C o ≥ 40 °C (+15)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={pulseOver125} onChange={e => setPulseOver125(e.target.checked)} />
          <span>Frecuencia cardíaca ≥ 125 lpm (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={phUnder735} onChange={e => setPhUnder735(e.target.checked)} />
          <span>pH arterial &lt; 7.35 (+30)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={bunOver30} onChange={e => setBunOver30(e.target.checked)} />
          <span>BUN ≥ 30 mg/dL (Urea &gt; 65 mg/dL) (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={naUnder130} onChange={e => setNaUnder130(e.target.checked)} />
          <span>Sodio sérico &lt; 130 mEq/L (+20)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={glucoseOver250} onChange={e => setGlucoseOver250(e.target.checked)} />
          <span>Glucemia ≥ 250 mg/dL (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={hctUnder30} onChange={e => setHctUnder30(e.target.checked)} />
          <span>Hematocrito &lt; 30% (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={hypoxemia} onChange={e => setHypoxemia(e.target.checked)} />
          <span>PaO2 &lt; 60 mmHg o SpO2 &lt; 90% (+10)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={effusion} onChange={e => setEffusion(e.target.checked)} />
          <span>Derrame pleural en radiografía (+10)</span>
        </label>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 469: SMART-COP
export function SmartCopCalculator() {
  const [sbpUnder90, setSbpUnder90] = useState(false);
  const [multilobar, setMultilobar] = useState(true);
  const [albuminUnder35, setAlbuminUnder35] = useState(false);
  const [rrHigh, setRrHigh] = useState(true);
  const [pulseOver125, setPulseOver125] = useState(false);
  const [confusion, setConfusion] = useState(false);
  const [oxygenLow, setOxygenLow] = useState(true);
  const [phUnder735, setPhUnder735] = useState(false);

  const res = calculateSmartCopScore({
    sbpUnder90,
    multilobarInvolvement: multilobar,
    albuminUnder35,
    respiratoryRateHigh: rrHigh,
    pulseOver125,
    confusion,
    oxygenLow,
    phUnder735
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Score SMART-COP (Neumonía Severa)</h3>
      <p className="text-xs text-slate-500 mb-6">Predice específicamente el requerimiento de soporte ventilatorio mecánico intensivo o fármacos vasopresores.</p>

      <div className="space-y-2 text-xs">
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={sbpUnder90} onChange={e => setSbpUnder90(e.target.checked)} />
          <span>S: PA Sistólica &lt; 90 mmHg (2 pts)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={multilobar} onChange={e => setMultilobar(e.target.checked)} />
          <span>M: Afectación radiológica multilobar (1 pt)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={albuminUnder35} onChange={e => setAlbuminUnder35(e.target.checked)} />
          <span>A: Albúmina sérica &lt; 3.5 g/dL (1 pt)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={rrHigh} onChange={e => setRrHigh(e.target.checked)} />
          <span>R: FR elevada (≥ 25 si ≤ 50 años; ≥ 30 si &gt; 50 años) (1 pt)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={pulseOver125} onChange={e => setPulseOver125(e.target.checked)} />
          <span>T: Taquicardia ≥ 125 lpm (1 pt)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={confusion} onChange={e => setConfusion(e.target.checked)} />
          <span>C: Confusión o desorientación aguda (1 pt)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={oxygenLow} onChange={e => setOxygenLow(e.target.checked)} />
          <span>O: Hipoxemia (PaO2 &lt; 70 o SpO2 ≤ 93% en ≤ 50 años; PaO2 &lt; 60 o SpO2 ≤ 90% en &gt; 50 años) (2 pts)</span>
        </label>
        <label className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg cursor-pointer">
          <input type="checkbox" checked={phUnder735} onChange={e => setPhUnder735(e.target.checked)} />
          <span>P: pH arterial &lt; 7.35 (2 pts)</span>
        </label>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 470: ATS/IDSA Severe Pneumonia
export function AtsIdsaPneumoniaCalculator() {
  const [imv, setImv] = useState(false);
  const [shock, setShock] = useState(false);
  const [rrOver30, setRrOver30] = useState(true);
  const [pao2Fio2Under250, setPao2Fio2Under250] = useState(true);
  const [multilobar, setMultilobar] = useState(true);
  const [confusion, setConfusion] = useState(false);
  const [uremia, setUremia] = useState(false);
  const [leukopenia, setLeukopenia] = useState(false);
  const [thrombocytopenia, setThrombocytopenia] = useState(false);
  const [hypothermia, setHypothermia] = useState(false);
  const [hypotension, setHypotension] = useState(false);

  const res = evaluateAtsIdsaSeverePneumonia({
    invasiveMechanicalVentilation: imv,
    septicShockVasopressors: shock,
    rrOver30,
    pao2Fio2Under250,
    multilobarInfiltrates: multilobar,
    confusion,
    uremiaBunOver20: uremia,
    leukopeniaWbcUnder4000: leukopenia,
    thrombocytopeniaPltUnder100k: thrombocytopenia,
    hypothermiaUnder36: hypothermia,
    hypotensionAggressiveFluids: hypotension
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Criterios ATS/IDSA de Neumonía Severa para Ingreso a UCI</h3>
      <p className="text-xs text-slate-500 mb-6">Guía oficial: se requiere 1 criterio mayor O al menos 3 criterios menores para ingreso mandatorio en UCI.</p>

      <div className="space-y-4">
        <div className="p-3 bg-rose-50/50 dark:bg-rose-950/20 rounded-xl space-y-2">
          <div className="text-xs font-bold text-rose-900 dark:text-rose-300 uppercase">Criterios Mayores (1 basta)</div>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={imv} onChange={e => setImv(e.target.checked)} />
            <span>Ventilación mecánica invasiva</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={shock} onChange={e => setShock(e.target.checked)} />
            <span>Choque séptico con requerimiento de vasopresores</span>
          </label>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-2">
          <div className="text-xs font-bold text-slate-900 dark:text-slate-300 uppercase">Criterios Menores (≥ 3 necesarios)</div>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={rrOver30} onChange={e => setRrOver30(e.target.checked)} />
            <span>Frecuencia respiratoria ≥ 30 rpm</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={pao2Fio2Under250} onChange={e => setPao2Fio2Under250(e.target.checked)} />
            <span>PaO2 / FiO2 ≤ 250</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={multilobar} onChange={e => setMultilobar(e.target.checked)} />
            <span>Infiltrados multilobares</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={confusion} onChange={e => setConfusion(e.target.checked)} />
            <span>Confusión / desorientación</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={uremia} onChange={e => setUremia(e.target.checked)} />
            <span>BUN ≥ 20 mg/dL</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={leukopenia} onChange={e => setLeukopenia(e.target.checked)} />
            <span>Leucopenia (Leucocitos &lt; 4,000 /mm³)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={thrombocytopenia} onChange={e => setThrombocytopenia(e.target.checked)} />
            <span>Trombocitopenia (Plaquetas &lt; 100,000 /mm³)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={hypothermia} onChange={e => setHypothermia(e.target.checked)} />
            <span>Hipotermia (&lt; 36.0 °C central)</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer text-xs">
            <input type="checkbox" checked={hypotension} onChange={e => setHypotension(e.target.checked)} />
            <span>Hipotensión refractaria que requiere reanimación intensiva con fluidos</span>
          </label>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 471: BODE Index
export function BodeIndexCalculator() {
  const [bmi, setBmi] = useState(23);
  const [fev1, setFev1] = useState(45);
  const [mmrc, setMmrc] = useState(2);
  const [walk, setWalk] = useState(280);

  const res = calculateBodeIndex({
    bmi,
    fev1PercentPredicted: fev1,
    mmrcGrade: mmrc,
    sixMinuteWalkMeters: walk
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice BODE para Mortalidad en EPOC</h3>
      <p className="text-xs text-slate-500 mb-6">Puntuación multidimensional (IMC, FEV1, Disnea mMRC, Marcha 6 minutos) para estimar la supervivencia a 4 años en EPOC.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Índice de Masa Corporal (IMC, kg/m²)</label>
          <input type="number" step="0.5" value={bmi} onChange={e => setBmi(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FEV1 (% del valor teórico predicho)</label>
          <input type="number" value={fev1} onChange={e => setFev1(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Escala de Disnea mMRC</label>
          <select value={mmrc} onChange={e => setMmrc(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value={0}>Grado 0 - Solo ejercicio intenso (0 pts)</option>
            <option value={1}>Grado 1 - Al andar deprisa o en cuesta ligera (0 pts)</option>
            <option value={2}>Grado 2 - Más despacio que personas de su edad o parar al andar en llano (+1 pt)</option>
            <option value={3}>Grado 3 - Parar a descansar tras 100 metros o pocos minutos (+2 pts)</option>
            <option value={4}>Grado 4 - Demasiada disnea para salir de casa o al vestirse (+3 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Distancia en Prueba de Marcha de 6 Minutos (metros)</label>
          <input type="number" value={walk} onChange={e => setWalk(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}

// 472: BODEx Index
export function BodexIndexCalculator() {
  const [bmi, setBmi] = useState(24);
  const [fev1, setFev1] = useState(55);
  const [mmrc, setMmrc] = useState(2);
  const [exac, setExac] = useState(1);

  const res = calculateBodexIndex({
    bmi,
    fev1PercentPredicted: fev1,
    mmrcGrade: mmrc,
    hospitalExacerbationsCount: exac
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Índice BODEx (Alternativa sin Prueba de Marcha)</h3>
      <p className="text-xs text-slate-500 mb-6">Sustituye la prueba de marcha por el historial de agudizaciones graves con ingreso hospitalario en el último año.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Índice de Masa Corporal (IMC, kg/m²)</label>
          <input type="number" step="0.5" value={bmi} onChange={e => setBmi(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">FEV1 (% del valor teórico predicho)</label>
          <input type="number" value={fev1} onChange={e => setFev1(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Escala de Disnea mMRC (0 - 4)</label>
          <select value={mmrc} onChange={e => setMmrc(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value={0}>Grado 0 (0 pts)</option>
            <option value={1}>Grado 1 (0 pts)</option>
            <option value={2}>Grado 2 (+1 pt)</option>
            <option value={3}>Grado 3 (+2 pts)</option>
            <option value={4}>Grado 4 (+3 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Agudizaciones Graves con Ingreso en el Último Año</label>
          <select value={exac} onChange={e => setExac(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
            <option value={0}>0 agudizaciones graves (0 pts)</option>
            <option value={1}>1 - 2 agudizaciones graves (+1 pt)</option>
            <option value={3}>≥ 3 agudizaciones graves (+2 pts)</option>
          </select>
        </div>
      </div>
      <ResultCard res={res} />
    </div>
  );
}
