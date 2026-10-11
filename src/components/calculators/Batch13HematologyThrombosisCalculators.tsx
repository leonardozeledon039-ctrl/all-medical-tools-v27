import React, { useState } from 'react';
import {
  calculateFourTs,
  calculatePadua,
  calculateCaprini,
  calculateCci,
  calculateNadler,
  calculateTsat,
  calculateRpi,
  calculateIpssR
} from '../../calculators/batch13Tools.ts';

// 677: 4Ts Score for HIT
export const FourTsCalculator: React.FC = () => {
  const [thromb, setThromb] = useState<0 | 1 | 2>(2);
  const [timing, setTiming] = useState<0 | 1 | 2>(2);
  const [thrombosis, setThrombosis] = useState<0 | 1 | 2>(1);
  const [other, setOther] = useState<0 | 1 | 2>(1);
  const res = calculateFourTs({ thrombocytopenia: thromb, timing, thrombosis, otherCauses: other });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score 4Ts para Trombocitopenia Inducida por Heparina (TIH / HIT)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Trombocitopenia</label>
          <select value={thromb} onChange={(e) => setThromb(Number(e.target.value) as 0 | 1 | 2)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={2}>Caída &gt;50% y nadir ≥20,000 (2 pts)</option>
            <option value={1}>Caída 30-50% o nadir 10-19,000 (1 pt)</option>
            <option value={0}>Caída &lt;30% o nadir &lt;10,000 (0 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tiempo de inicio (Timing)</label>
          <select value={timing} onChange={(e) => setTiming(Number(e.target.value) as 0 | 1 | 2)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={2}>Día 5-10 o ≤1 día con heparina en últimos 30d (2 pts)</option>
            <option value={1}>&gt;10 días o caída ≤1 día con heparina en 30-100d (1 pt)</option>
            <option value={0}>Caída precoz &lt;4 días sin exposición previa (0 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Trombosis o secuela</label>
          <select value={thrombosis} onChange={(e) => setThrombosis(Number(e.target.value) as 0 | 1 | 2)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={2}>Nueva trombosis confirmada o necrosis cutánea (2 pts)</option>
            <option value={1}>Trombosis progresiva o eritema cutáneo (1 pt)</option>
            <option value={0}>Ninguna (0 pts)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Otras causas posibles</label>
          <select value={other} onChange={(e) => setOther(Number(e.target.value) as 0 | 1 | 2)} className="w-full border border-slate-300 rounded-lg p-2 text-sm">
            <option value={2}>Ninguna otra causa aparente (2 pts)</option>
            <option value={1}>Posible otra causa (1 pt)</option>
            <option value={0}>Causa alternativa evidente (sepsis/fármacos) (0 pts)</option>
          </select>
        </div>
      </div>
      <div className={`p-4 rounded-xl border ${res.score >= 6 ? 'bg-rose-50 border-rose-300' : res.score >= 4 ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score 4Ts = {res.score} puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.probability} ({res.hitRiskPercent})</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 678: Padua Prediction Score
export const PaduaCalculator: React.FC = () => {
  const [cancer, setCancer] = useState<boolean>(true);
  const [vte, setVte] = useState<boolean>(false);
  const [mobility, setMobility] = useState<boolean>(true);
  const [thrombophilia, setThrombophilia] = useState<boolean>(false);
  const [trauma, setTrauma] = useState<boolean>(false);
  const [age, setAge] = useState<boolean>(true);
  const res = calculatePadua({
    activeCancer: cancer,
    previousVte: vte,
    reducedMobility: mobility,
    knownThrombophilia: thrombophilia,
    recentTraumaOrSurgery: trauma,
    age70OrOlder: age,
    heartOrRespiratoryFailure: false,
    acuteMyocardialInfarctionOrStroke: false,
    acuteInfectionOrRheumatologicDisorder: false,
    obesityBmi30OrMore: false,
    ongoingHormoneTreatment: false
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Score de Padua para Profilaxis de ETV en Pacientes Médicos Hospitalizados</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={cancer} onChange={(e) => setCancer(e.target.checked)} /> Cáncer activo (metástasis o quimioterapia en últimos 6 meses) (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={vte} onChange={(e) => setVte(e.target.checked)} /> Episodio previo de ETV (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={mobility} onChange={(e) => setMobility(e.target.checked)} /> Movilidad reducida (encamamiento con aseo en cama ≥ 3 días) (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={thrombophilia} onChange={(e) => setThrombophilia(e.target.checked)} /> Trombofilia congénita o adquirida conocida (+3 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={trauma} onChange={(e) => setTrauma(e.target.checked)} /> Trauma reciente o cirugía mayor en último mes (+2 pts)
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} /> Edad ≥ 70 años (+1 pt)
        </label>
      </div>
      <div className={`p-4 rounded-xl border ${res.highRisk ? 'bg-rose-50 border-rose-300' : 'bg-emerald-50 border-emerald-300'}`}>
        <p className="text-2xl font-black text-slate-800">Score de Padua = {res.score} puntos</p>
        <p className="font-bold text-slate-700 mt-1">{res.highRisk ? 'ALTO RIESGO de Tromboembolismo Venoso (Score ≥ 4)' : 'BAJO RIESGO de ETV (Score < 4)'}</p>
        <p className="text-sm text-slate-800 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.recommendation}</p>
      </div>
    </div>
  );
};

// 686: TSAT %
export const TsatCalculator: React.FC = () => {
  const [iron, setIron] = useState<number>(45);
  const [tibc, setTibc] = useState<number>(360);
  const res = calculateTsat({ serumIronUgDl: iron, tibcUgDl: tibc });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Índice de Saturación de Transferrina (IST / TSAT %)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hierro Sérico (ug/dL)</label>
          <input type="number" value={iron} onChange={(e) => setIron(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Capacidad Total de Fijación de Hierro (TIBC, ug/dL)</label>
          <input type="number" value={tibc} onChange={(e) => setTibc(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-2xl font-black text-slate-800">TSAT = {res.tsatPercent}%</p>
        <p className="font-bold text-blue-800 mt-1">{res.status}</p>
        <p className="text-sm text-slate-700 mt-2 bg-white p-3 rounded-lg border border-slate-200">{res.clinicalInterpretation}</p>
      </div>
    </div>
  );
};

// 690: RPI
export const RpiCalculator: React.FC = () => {
  const [retics, setRetics] = useState<number>(5.5);
  const [hct, setHct] = useState<number>(24);
  const res = calculateRpi({ reticulocytePercent: retics, actualHematocritPercent: hct });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-800">Índice de Producción Reticulocitaria (IPR / RPI)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Reticulocitos observados (%)</label>
          <input type="number" value={retics} onChange={(e) => setRetics(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" step="0.1" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hematocrito real (%)</label>
          <input type="number" value={hct} onChange={(e) => setHct(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg p-2.5" />
        </div>
      </div>
      <div className="p-4 rounded-xl border bg-slate-50 border-slate-300">
        <p className="text-2xl font-black text-slate-800">IPR = {res.rpi}</p>
        <p className="font-bold text-slate-700 mt-1">{res.boneMarrowResponse}</p>
        <p className="text-xs text-slate-500 mt-1">Reticulocitos corregidos: {res.correctedReticulocytesPercent}% (Factor de maduración: {res.maturationCorrectionFactor} días)</p>
        <div className="mt-2 text-xs text-slate-600">
          <p className="font-semibold">Causas concordantes frecuentes:</p>
          <ul className="list-disc list-inside mt-1">{res.clinicalExamples.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>
      </div>
    </div>
  );
};
