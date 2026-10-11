import React, { useState } from 'react';
import {
  calculateCdiffSeverity,
  calculateCrb65,
  calculateKocher,
  calculateDosingWeight,
  calculateCsfGlucoseRatio,
  classifyDengue,
  calculateCandidaScore,
  evaluateHour1Bundle
} from '../../calculators/batch12Tools.ts';

// 648: C. diff Severity
export const CdiffSeverityCalculator: React.FC = () => {
  const [wbc, setWbc] = useState<number>(16500);
  const [cr, setCr] = useState<number>(1.6);
  const [shock, setShock] = useState<boolean>(false);
  const [megacolon, setMegacolon] = useState<boolean>(false);
  const res = calculateCdiffSeverity({ wbcCount: wbc, serumCreatinineMgDl: cr, hypotensionOrShock: shock, ileusOrToxicMegacolon: megacolon });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score de Severidad de Infección por Clostridioides difficile (IDSA/SHEA)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Leucocitos (/uL)</label>
          <input type="number" value={wbc} onChange={(e) => setWbc(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Creatinina Sérica (mg/dL)</label>
          <input type="number" value={cr} onChange={(e) => setCr(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
      </div>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={shock} onChange={(e) => setShock(e.target.checked)} /> Hipotensión / Shock
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={megacolon} onChange={(e) => setMegacolon(e.target.checked)} /> Íleo / Megacolon Tóxico
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.severity === 'Fulminante' ? 'bg-rose-50 border-rose-300' : res.severity === 'Severa' ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-xl font-bold text-slate-800">Clasificación: {res.severity}</p>
        <p className="text-sm text-slate-700 mt-2 bg-white p-3 rounded-lg border border-slate-200"><strong>Pauta recomendada:</strong> {res.recommendedTreatment}</p>
      </div>
    </div>
  );
};

// 650: CRB-65
export const Crb65Calculator: React.FC = () => {
  const [confusion, setConfusion] = useState<boolean>(false);
  const [rr, setRr] = useState<boolean>(true);
  const [bp, setBp] = useState<boolean>(false);
  const [age, setAge] = useState<boolean>(true);
  const res = calculateCrb65({ confusion, respiratoryRateOver30: rr, bloodPressureLow: bp, age65OrOlder: age });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score CRB-65 (Neumonía sin Parámetros de Laboratorio en Atención Primaria)</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={confusion} onChange={(e) => setConfusion(e.target.checked)} /> <strong>C</strong> - Confusión de nuevo inicio (AMTS ≤ 8)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={rr} onChange={(e) => setRr(e.target.checked)} /> <strong>R</strong> - Frecuencia Respiratoria ≥ 30 rpm
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={bp} onChange={(e) => setBp(e.target.checked)} /> <strong>B</strong> - Presión Arterial (PAS &lt; 90 o PAD ≤ 60 mmHg)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} /> <strong>65</strong> - Edad ≥ 65 años
        </label>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-2xl font-black text-slate-800">Score CRB-65 = {res.score} puntos</p>
        <p className="font-bold text-sm text-blue-700 mt-1">{res.riskCategory} ({res.mortalityRate})</p>
        <p className="text-sm text-slate-700 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendedSiteOfCare}</p>
      </div>
    </div>
  );
};

// 651: Kocher Criteria
export const KocherCalculator: React.FC = () => {
  const [weightBearing, setWeightBearing] = useState<boolean>(true);
  const [fever, setFever] = useState<boolean>(true);
  const [esr, setEsr] = useState<boolean>(true);
  const [wbc, setWbc] = useState<boolean>(false);
  const res = calculateKocher({ nonWeightBearing: weightBearing, temperatureOver385C: fever, esrOver40MmHr: esr, wbcOver12000: wbc });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Regla de Predicción de Artritis Séptica de Kocher en Pediatría</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={weightBearing} onChange={(e) => setWeightBearing(e.target.checked)} /> Imposibilidad para apoyar el miembro afectado (Cojera / No apoyo)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={fever} onChange={(e) => setFever(e.target.checked)} /> Fiebre &gt; 38.5 °C
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={esr} onChange={(e) => setEsr(e.target.checked)} /> VSG ≥ 40 mm/h
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={wbc} onChange={(e) => setWbc(e.target.checked)} /> Leucocitosis &gt; 12,000 /uL
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.criteriaMet >= 3 ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">{res.criteriaMet} de 4 criterios cumplidos</p>
        <p className="font-bold text-slate-700 mt-1">Probabilidad de Artritis Séptica: {res.probabilitySepticArthritis}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 654: Aminoglycoside Dosing Weight in Obesity
export const DosingWeightCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(115);
  const res = calculateDosingWeight({ gender, heightCm: height, actualWeightKg: weight });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Cálculo de Dosis de Aminoglucósidos por Peso Corporal Ajustado en Obesidad</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Género</label>
          <select value={gender} onChange={(e) => setGender(e.target.value as 'male' | 'female')} className="w-full border border-slate-300 rounded-lg p-2.5">
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Altura (cm)</label>
          <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Peso Real (kg)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300 space-y-2">
        <p className="text-sm text-slate-700">Peso Corporal Ideal (IBW): <strong>{res.idealBodyWeightKg} kg</strong></p>
        <p className="text-sm text-slate-700">Peso Ajustado en Obesidad (ABW): <strong>{res.adjustedDosingWeightKg} kg</strong></p>
        <p className="text-lg font-bold text-blue-800 bg-blue-100 p-3 rounded-lg">
          Peso recomendado para dosificación: {res.recommendedWeightForDosingKg} kg {res.isObese ? '(Paciente con sobrepeso >20% IBW; usar Peso Ajustado)' : '(Peso Real)'}
        </p>
      </div>
    </div>
  );
};

// 658: CSF Glucose Ratio
export const CsfGlucoseCalculator: React.FC = () => {
  const [csf, setCsf] = useState<number>(32);
  const [serum, setSerum] = useState<number>(110);
  const res = calculateCsfGlucoseRatio({ csfGlucoseMgDl: csf, serumGlucoseMgDl: serum });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Índice de Glucosa LCR / Sangre (Cociente Glucorraquia / Glucemia)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Glucosa en LCR (mg/dL)</label>
          <input type="number" value={csf} onChange={(e) => setCsf(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Glucemia Sérica Simultánea (mg/dL)</label>
          <input type="number" value={serum} onChange={(e) => setSerum(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.indicatesBacterialOrTb ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">Cociente LCR / Sangre = {res.ratio}</p>
        <p className="font-bold text-slate-700 mt-1">{res.category}</p>
        <p className="text-sm text-slate-600 mt-1">{res.interpretation}</p>
      </div>
    </div>
  );
};

// 672: Hour-1 Bundle
export const Hour1BundleCalculator: React.FC = () => {
  const [lac, setLac] = useState<boolean>(true);
  const [bc, setBc] = useState<boolean>(true);
  const [abx, setAbx] = useState<boolean>(true);
  const [fluids, setFluids] = useState<boolean>(true);
  const [vaso, setVaso] = useState<boolean>(true);
  const res = evaluateHour1Bundle({
    lactateMeasured: lac,
    bloodCulturesDrawnPriorToAntibiotics: bc,
    broadSpectrumAntibioticsAdministered: abx,
    fluidsAdministered30MlKgIfHypotensiveOrLactate4: fluids,
    vasopressorsAppliedIfMapUnder65: vaso
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score de Reanimación 'Hour-1 Bundle' de la Surviving Sepsis Campaign</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={lac} onChange={(e) => setLac(e.target.checked)} /> 1. Medir nivel de lactato sérico (repetir si &gt; 2 mmol/L)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={bc} onChange={(e) => setBc(e.target.checked)} /> 2. Extraer hemocultivos previos a la administración de antimicrobianos
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={abx} onChange={(e) => setAbx(e.target.checked)} /> 3. Administrar antibióticos de amplio espectro dentro de la primera hora
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={fluids} onChange={(e) => setFluids(e.target.checked)} /> 4. Infundir cristaloides a 30 mL/kg si PAM &lt; 65 mmHg o lactato ≥ 4 mmol/L
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={vaso} onChange={(e) => setVaso(e.target.checked)} /> 5. Iniciar vasopresores (Noradrenalina) si PAM &lt; 65 mmHg tras fluidoterapia
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.isBundleComplete ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`}>
        <p className="text-xl font-bold text-slate-800">Cumplimiento del Bundle: {res.completedElementsCount} / 5 elementos</p>
        <p className="text-sm text-slate-700 mt-1">{res.clinicalSignificance}</p>
      </div>
    </div>
  );
};
