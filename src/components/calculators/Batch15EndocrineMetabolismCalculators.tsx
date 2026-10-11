import React, { useState } from 'react';
import {
  calculatePayneCalcium,
  calculateFraxModel,
  calculateFindrisc,
  calculateLevothyroxineDose,
  calculateMifflin,
  calculateHollidaySegar,
  evaluateWhoDehydration
} from '../../calculators/batch15Tools.ts';

// 723: Payne Calcium
export const PayneCalciumCalculator: React.FC = () => {
  const [ca, setCa] = useState<number>(7.6);
  const [alb, setAlb] = useState<number>(2.4);
  const res = calculatePayneCalcium({ measuredTotalCalciumMgDl: ca, serumAlbuminGDl: alb });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Fórmula de Payne para Calcio Corregido por Albúmina</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Calcio Total Medido (mg/dL)</label>
          <input type="number" value={ca} onChange={(e) => setCa(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Albúmina Sérica (g/dL)</label>
          <input type="number" value={alb} onChange={(e) => setAlb(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-3xl font-black text-slate-800">Calcio Corregido: {res.correctedCalciumMgDl} mg/dL</p>
        <p className="font-bold text-sm text-blue-700 mt-1">{res.status}</p>
        <p className="text-xs text-slate-500 mt-1">Fórmula: Calcio Total + 0.8 × (4.0 - Albúmina)</p>
      </div>
    </div>
  );
};

// 730: FINDRISC
export const FindriscCalculator: React.FC = () => {
  const [age, setAge] = useState<'under_45' | '45_to_54' | '55_to_64' | 'over_64'>('45_to_54');
  const [bmi, setBmi] = useState<'under_25' | '25_to_30' | 'over_30'>('25_to_30');
  const [waist, setWaist] = useState<boolean>(true);
  const [activity, setActivity] = useState<boolean>(false);
  const [veggies, setVeggies] = useState<boolean>(true);
  const [bpMeds, setBpMeds] = useState<boolean>(false);
  const [highSugar, setHighSugar] = useState<boolean>(false);
  const [family, setFamily] = useState<'none' | 'second_degree' | 'first_degree'>('second_degree');

  const res = calculateFindrisc({
    ageGroup: age,
    bmiGroup: bmi,
    waistCircumferenceHigh: waist,
    dailyPhysicalActivity30Min: activity,
    dailyVegetablesAndFruits: veggies,
    antihypertensiveMedication: bpMeds,
    historyOfHighBloodGlucose: highSugar,
    familyHistoryOfDiabetes: family
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score FINDRISC (Riesgo de Diabetes Mellitus Tipo 2 a 10 Años)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Grupo de Edad</label>
          <select value={age} onChange={(e) => setAge(e.target.value as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value="under_45">&lt; 45 años (0 pts)</option>
            <option value="45_to_54">45 - 54 años (2 pts)</option>
            <option value="55_to_64">55 - 64 años (3 pts)</option>
            <option value="over_64">&gt; 64 años (4 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Índice de Masa Corporal (IMC)</label>
          <select value={bmi} onChange={(e) => setBmi(e.target.value as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value="under_25">&lt; 25 kg/m2 (0 pts)</option>
            <option value="25_to_30">25 - 30 kg/m2 (1 pt)</option>
            <option value="over_30">&gt; 30 kg/m2 (3 pts)</option>
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={waist} onChange={(e) => setWaist(e.target.checked)} /> Perímetro de cintura elevado (&gt;102 cm en hombres o &gt;88 cm en mujeres) (+4 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={!activity} onChange={(e) => setActivity(!e.target.checked)} /> Menos de 30 min de actividad física diaria (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={bpMeds} onChange={(e) => setBpMeds(e.target.checked)} /> Toma medicamentos para la presión arterial (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={highSugar} onChange={(e) => setHighSugar(e.target.checked)} /> Antecedente personal de glucosa alta o diabetes gestacional (+5 pts)
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 15 ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score FINDRISC = {res.score} puntos</p>
        <p className="font-bold text-slate-700 mt-1">Nivel de riesgo: {res.tenYearDiabetesRiskCategory}</p>
        <p className="text-sm text-slate-600 mt-1">Riesgo a 10 años: {res.estimatedRiskPercent}</p>
      </div>
    </div>
  );
};

// 745: Holliday-Segar
export const HollidaySegarCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(18);
  const res = calculateHollidaySegar({ weightKg: weight });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Regla 4-2-1 de Holliday-Segar para Mantenimiento de Líquidos en Pediatría</h3>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Peso del Paciente (kg)</label>
        <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" min="1" max="100" />
      </div>
      <div className="p-4 rounded-xl border bg-blue-50 border-blue-300 space-y-2">
        <p className="text-3xl font-black text-blue-900">{res.hourlyRateMlHr} mL/hora</p>
        <p className="text-lg font-bold text-slate-800">Volumen total en 24 horas: {res.dailyRateMlDay} mL/día</p>
        <p className="text-xs text-slate-600">{res.breakdown}</p>
      </div>
    </div>
  );
};
