import React, { useState } from 'react';
import {
  calculateGoldmanCds,
  calculatePram,
  calculateWestleyScore,
  calculatePediatricEtt,
  calculatePalsEnergy,
  calculatePalsEpinephrine,
  calculatePediatricParkland,
  calculateTargetHeight,
  calculateGir
} from '../../calculators/batch16Tools.ts';

// 748: Goldman CDS
export const GoldmanCdsCalculator: React.FC = () => {
  const [app, setApp] = useState<0 | 1 | 2>(1);
  const [eyes, setEyes] = useState<0 | 1 | 2>(1);
  const [muc, setMuc] = useState<0 | 1 | 2>(1);
  const [tears, setTears] = useState<0 | 1 | 2>(0);
  const res = calculateGoldmanCds({ generalAppearance: app, eyes, mucousMembranes: muc, tears });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Clinical Dehydration Scale (CDS de Goldman para Gastroenteritis Infantil)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Apariencia general</label>
          <select value={app} onChange={(e) => setApp(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Normal (0 pts)</option>
            <option value={1}>Sediento, inquieto o irritable (1 pt)</option>
            <option value={2}>Somnoliento, letárgico o frío (2 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Ojos</label>
          <select value={eyes} onChange={(e) => setEyes(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Normales (0 pts)</option>
            <option value={1}>Ligeramente hundidos (1 pt)</option>
            <option value={2}>Muy hundidos (2 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Mucosas orales</label>
          <select value={muc} onChange={(e) => setMuc(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Húmedas (0 pts)</option>
            <option value={1}>Pegajosas (1 pt)</option>
            <option value={2}>Secas (2 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Lágrimas</label>
          <select value={tears} onChange={(e) => setTears(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Presentes normales (0 pts)</option>
            <option value={1}>Disminuidas (1 pt)</option>
            <option value={2}>Ausentes (2 pts)</option>
          </select>
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-2xl font-black text-slate-800">Score CDS = {res.score} puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.dehydrationLevel} ({res.estimatedDeficitPercent})</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 752: PRAM Score
export const PramCalculator: React.FC = () => {
  const [ret, setRet] = useState<0 | 1 | 2>(1);
  const [scalene, setScalene] = useState<0 | 1 | 2>(1);
  const [air, setAir] = useState<0 | 1 | 2>(1);
  const [wheeze, setWheeze] = useState<0 | 1 | 2 | 3>(2);
  const [sat, setSat] = useState<number>(93);

  const res = calculatePram({
    suprasternalRetractions: ret,
    scaleneMuscleContraction: scalene,
    airEntry: air,
    wheezing: wheeze,
    o2SaturationPercent: sat
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score PRAM para Crisis Asmática en Niños</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tiraje supraesternal</label>
          <select value={ret} onChange={(e) => setRet(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Ausente (0)</option>
            <option value={1}>Leve (1)</option>
            <option value={2}>Moderado-Severo (2)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Contracción escalenos</label>
          <select value={scalene} onChange={(e) => setScalene(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Ausente (0)</option>
            <option value={1}>Leve (1)</option>
            <option value={2}>Moderado-Severo (2)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Entrada de aire</label>
          <select value={air} onChange={(e) => setAir(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Normal (0)</option>
            <option value={1}>Disminuida en bases (1)</option>
            <option value={2}>Disminución generalizada (2)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Sibilancias</label>
          <select value={wheeze} onChange={(e) => setWheeze(Number(e.target.value) as any)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={0}>Ninguna (0)</option>
            <option value={1}>Espiratorias (1)</option>
            <option value={2}>Insp y Espiratorias (2)</option>
            <option value={3}>Audibles sin fonendo / Tórax silente (3)</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Saturación de O2 basal (%)</label>
        <input type="number" value={sat} onChange={(e) => setSat(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" min="70" max="100" />
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 8 ? 'bg-rose-50 border-rose-300' : res.score >= 4 ? 'bg-amber-50 border-amber-300' : 'bg-emerald-50 border-emerald-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score PRAM = {res.score} / 12 puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.severity}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendedIntervention}</p>
      </div>
    </div>
  );
};

// 756: Pediatric ETT
export const PediatricEttCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(6);
  const res = calculatePediatricEtt({ ageYears: age });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Cálculo de Diámetro de Tubo Endotraqueal Pediátrico</h3>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Edad del niño (años)</label>
        <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" min="1" max="16" />
      </div>
      <div className="p-4 rounded-xl border bg-blue-50 border-blue-300 space-y-2">
        <p className="text-sm text-slate-700">Tubo CON manguito (Cuffed): <strong className="text-blue-800 text-lg">{res.cuffedMm} mm DI</strong></p>
        <p className="text-sm text-slate-700">Tubo SIN manguito (Uncuffed): <strong className="text-blue-800 text-lg">{res.uncuffedMm} mm DI</strong></p>
        <p className="text-sm text-slate-700">Profundidad de fijación en comisura labial: <strong className="text-slate-900 text-lg">{res.depthAtLipsCm} cm</strong></p>
      </div>
    </div>
  );
};

// 757: PALS Defibrillation Energy
export const PalsEnergyCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(14);
  const res = calculatePalsEnergy({ weightKg: weight });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Dosis de Energía para Desfibrilación y Cardioversión Pediátrica (PALS)</h3>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Peso del Paciente (kg)</label>
        <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" min="2" max="80" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border bg-rose-50 border-rose-300 space-y-1">
          <p className="font-bold text-rose-900">Desfibrilación (FV / TV sin pulso):</p>
          <p className="text-sm text-slate-700">1ª Descarga (2 J/kg): <strong>{res.initialDefibrillationJoules} Joules</strong></p>
          <p className="text-sm text-slate-700">Siguientes (4 J/kg): <strong>{res.subsequentDefibrillationJoules} Joules</strong></p>
          <p className="text-xs text-slate-500">Máximo: {res.maxDefibrillationJoules} J</p>
        </div>
        <div className="p-4 rounded-xl border bg-amber-50 border-amber-300 space-y-1">
          <p className="font-bold text-amber-900">Cardioversión Sincronizada (TSV / TV con pulso):</p>
          <p className="text-sm text-slate-700">1ª Descarga (0.5 - 1.0 J/kg): <strong>{res.synchronizedCardioversionInitialJoules} Joules</strong></p>
          <p className="text-sm text-slate-700">Siguiente (2.0 J/kg): <strong>{res.synchronizedCardioversionSubsequentJoules} Joules</strong></p>
        </div>
      </div>
    </div>
  );
};

// 765: Mid-Parental Height
export const TargetHeightCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [dad, setDad] = useState<number>(178);
  const [mom, setMom] = useState<number>(164);
  const res = calculateTargetHeight({ childGender: gender, fatherHeightCm: dad, motherHeightCm: mom });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Talla Diana Genética (Talla Blanco Familiar Pediátrica)</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Sexo del niño</label>
          <select value={gender} onChange={(e) => setGender(e.target.value as any)} className="w-full border border-slate-300 rounded-lg p-2.5">
            <option value="male">Niño (Varón)</option>
            <option value="female">Niña (Mujer)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Talla del Padre (cm)</label>
          <input type="number" value={dad} onChange={(e) => setDad(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Talla de la Madre (cm)</label>
          <input type="number" value={mom} onChange={(e) => setMom(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-3xl font-black text-blue-700">{res.targetHeightCm} cm</p>
        <p className="font-semibold text-slate-700 mt-1">Rango genético diana esperado: {res.targetRangeCm}</p>
      </div>
    </div>
  );
};
