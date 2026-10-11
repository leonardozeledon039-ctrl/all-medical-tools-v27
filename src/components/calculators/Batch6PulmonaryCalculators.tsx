import React, { useState } from 'react';
import {
  calculateEro2,
  calculateQsQt,
  calculateRrAdjustment,
  calculateMechanicalPower,
  calculateStopBang,
  calculateAlveolarPermeability,
  calculateTimeConstant,
  calculateAutoPeep,
  calculateDlcoCorrection,
  calculateTranspulmonaryPressure,
  calculateP01,
  calculateMahlerBdi
} from '../../calculators/batch6Tools.ts';

// --------------------------------------------------------------------------
// 498. Contenido Venoso Mixto (CvO2) y Extracción Tisular (ERO2 %)
// --------------------------------------------------------------------------
export const Ero2Calculator: React.FC = () => {
  const [hb, setHb] = useState(13);
  const [sao2, setSao2] = useState(98);
  const [pao2, setPao2] = useState(90);
  const [svo2, setSvo2] = useState(72);
  const [pvo2, setPvo2] = useState(40);

  const res = calculateEro2({ hb, sao2, pao2, svo2, pvo2 });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hemoglobina (Hb)</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">g/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Sat. Arterial O2 (SaO2)</label>
          <input
            type="number"
            value={sao2}
            onChange={(e) => setSao2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">%</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Sat. Venosa O2 (SvO2 / ScvO2)</label>
          <input
            type="number"
            value={svo2}
            onChange={(e) => setSvo2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">%</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaO2 (opcional)</label>
          <input
            type="number"
            value={pao2}
            onChange={(e) => setPao2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PvO2 (opcional)</label>
          <input
            type="number"
            value={pvo2}
            onChange={(e) => setPvo2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
      </div>

      <div className="bg-sky-50 border border-sky-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">Tasa de Extracción Tisular (ERO2)</h4>
        <div className="text-3xl font-extrabold text-sky-900 mt-1">{res.score}%</div>
        <p className="text-sm font-medium text-sky-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-sky-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 499. Shunt Intrapulmonar Fisiológico Estimado (Qs/Qt)
// --------------------------------------------------------------------------
export const QsQtCalculator: React.FC = () => {
  const [hb, setHb] = useState(13.5);
  const [fio2, setFio2] = useState(50);
  const [pao2, setPao2] = useState(110);
  const [paco2, setPaco2] = useState(40);
  const [svo2, setSvo2] = useState(70);

  const res = calculateQsQt({ hb, fio2, pao2, paco2, svo2 });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hemoglobina</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">g/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">FiO2</label>
          <input
            type="number"
            value={fio2}
            onChange={(e) => setFio2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">% (ej. 50 para 0.50)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaO2 Arterial</label>
          <input
            type="number"
            value={pao2}
            onChange={(e) => setPao2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaCO2 Arterial</label>
          <input
            type="number"
            value={paco2}
            onChange={(e) => setPaco2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">SvO2 Venosa Mixta</label>
          <input
            type="number"
            value={svo2}
            onChange={(e) => setSvo2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">%</span>
        </div>
      </div>

      <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-teal-800 uppercase tracking-wider">Fracción de Cortocircuito (Qs/Qt)</h4>
        <div className="text-3xl font-extrabold text-teal-900 mt-1">{res.score}%</div>
        <p className="text-sm font-medium text-teal-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-teal-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 500. Ajuste de FR en VM según PaCO2 Objetivo
// --------------------------------------------------------------------------
export const RrAdjustmentCalculator: React.FC = () => {
  const [currentRr, setCurrentRr] = useState(16);
  const [currentPaco2, setCurrentPaco2] = useState(50);
  const [targetPaco2, setTargetPaco2] = useState(40);
  const [currentVt, setCurrentVt] = useState(450);

  const res = calculateRrAdjustment({ currentRr, currentPaco2, targetPaco2, currentVt });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">FR Actual en Ventilador</label>
          <input
            type="number"
            value={currentRr}
            onChange={(e) => setCurrentRr(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">respiraciones por minuto (rpm)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaCO2 Actual</label>
          <input
            type="number"
            value={currentPaco2}
            onChange={(e) => setCurrentPaco2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg en gasometría</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaCO2 Objetivo Deseada</label>
          <input
            type="number"
            value={targetPaco2}
            onChange={(e) => setTargetPaco2(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mmHg (ej. 35 - 45)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Volumen Corriente (Vt)</label>
          <input
            type="number"
            value={currentVt}
            onChange={(e) => setCurrentVt(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL</span>
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Nueva Frecuencia Respiratoria Sugerida</h4>
        <div className="text-3xl font-extrabold text-indigo-900 mt-1">{res.score} rpm</div>
        <p className="text-sm font-medium text-indigo-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">{res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-indigo-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 501. Potencia Mecánica en VM (Mechanical Power)
// --------------------------------------------------------------------------
export const MechanicalPowerCalculator: React.FC = () => {
  const [rr, setRr] = useState(20);
  const [vt, setVt] = useState(450);
  const [pPeak, setPPeak] = useState(28);
  const [pPlat, setPPlat] = useState(23);
  const [peep, setPeep] = useState(10);

  const res = calculateMechanicalPower({ rr, vt, pPeak, pPlat, peep });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Respiratoria (FR)</label>
          <input
            type="number"
            value={rr}
            onChange={(e) => setRr(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">rpm</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Volumen Corriente (Vt)</label>
          <input
            type="number"
            value={vt}
            onChange={(e) => setVt(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Pico (Ppeak)</label>
          <input
            type="number"
            value={pPeak}
            onChange={(e) => setPPeak(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Meseta (Pplat)</label>
          <input
            type="number"
            value={pPlat}
            onChange={(e) => setPPlat(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PEEP Programada</label>
          <input
            type="number"
            value={peep}
            onChange={(e) => setPeep(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Mechanical Power (Ecuación de Gattinoni)</h4>
        <div className="text-3xl font-extrabold text-amber-900 mt-1">{res.score} J/min</div>
        <p className="text-sm font-medium text-amber-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-amber-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 502. Score STOP-Bang Ponderado para Apnea del Sueño
// --------------------------------------------------------------------------
export const StopBangCalculator: React.FC = () => {
  const [snoring, setSnoring] = useState(false);
  const [tired, setTired] = useState(false);
  const [observed, setObserved] = useState(false);
  const [pressure, setPressure] = useState(false);
  const [bmiOver35, setBmiOver35] = useState(false);
  const [ageOver50, setAgeOver50] = useState(false);
  const [neckLarge, setNeckLarge] = useState(false);
  const [male, setMale] = useState(true);

  const res = calculateStopBang({
    snoring, tired, observed, pressure, bmiOver35, ageOver50, neckLarge, male
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="space-y-3">
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={snoring} onChange={(e) => setSnoring(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>S</strong> - Snoring: ¿Ronca fuerte (se oye a través de puertas cerradas)?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={tired} onChange={(e) => setTired(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>T</strong> - Tired: ¿Siente fatiga o somnolencia diurna frecuente?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={observed} onChange={(e) => setObserved(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>O</strong> - Observed: ¿Alguien le ha visto dejar de respirar mientras duerme?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={pressure} onChange={(e) => setPressure(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>P</strong> - Blood Pressure: ¿Tiene o recibe tratamiento para hipertensión arterial?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={bmiOver35} onChange={(e) => setBmiOver35(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>B</strong> - BMI: ¿Índice de masa corporal superior a 35 kg/m²?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={ageOver50} onChange={(e) => setAgeOver50(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>A</strong> - Age: ¿Edad mayor de 50 años?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={neckLarge} onChange={(e) => setNeckLarge(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>N</strong> - Neck circumference: ¿Circunferencia de cuello &gt; 40 cm (16 in)?</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={male} onChange={(e) => setMale(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium"><strong>G</strong> - Gender: ¿Sexo masculino?</span>
        </label>
      </div>

      <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Score STOP-Bang Total</h4>
        <div className="text-3xl font-extrabold text-blue-900 mt-1">{res.score} / 8</div>
        <p className="text-sm font-medium text-blue-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">{res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 503. Índice de Permeabilidad Alvéolo-Capilar
// --------------------------------------------------------------------------
export const AlveolarPermeabilityCalculator: React.FC = () => {
  const [edemaProtein, setEdemaProtein] = useState(2.2);
  const [plasmaProtein, setPlasmaProtein] = useState(6.2);

  const res = calculateAlveolarPermeability({ edemaProtein, plasmaProtein });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Proteínas en Aspirado de Edema Pulmonar</label>
          <input
            type="number"
            step="0.1"
            value={edemaProtein}
            onChange={(e) => setEdemaProtein(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">g/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Proteínas Totales en Plasma</label>
          <input
            type="number"
            step="0.1"
            value={plasmaProtein}
            onChange={(e) => setPlasmaProtein(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">g/dL</span>
        </div>
      </div>

      <div className="bg-cyan-50 border border-cyan-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-cyan-800 uppercase tracking-wider">Relación Proteica Edema / Plasma</h4>
        <div className="text-3xl font-extrabold text-cyan-900 mt-1">{res.score}</div>
        <p className="text-sm font-medium text-cyan-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 504. Constante de Tiempo Pulmonar (Tau = R x C)
// --------------------------------------------------------------------------
export const TimeConstantCalculator: React.FC = () => {
  const [resistance, setResistance] = useState(14);
  const [compliance, setCompliance] = useState(45);
  const [setTe, setSetTe] = useState(2.2);

  const res = calculateTimeConstant({ resistance, compliance, setTe });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Resistencia de Vía Aérea (Raw)</label>
          <input
            type="number"
            step="0.5"
            value={resistance}
            onChange={(e) => setResistance(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O / (L/s)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Compliancia Estática (Cstat)</label>
          <input
            type="number"
            step="1"
            value={compliance}
            onChange={(e) => setCompliance(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL/cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Tiempo Espiratorio (Te)</label>
          <input
            type="number"
            step="0.1"
            value={setTe}
            onChange={(e) => setSetTe(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">segundos programados</span>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Constante de Tiempo (Tau)</h4>
        <div className="text-3xl font-extrabold text-emerald-900 mt-1">{res.score} s</div>
        <p className="text-sm font-medium text-emerald-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">{res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-emerald-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 505. Auto-PEEP o PEEP Intrínseca
// --------------------------------------------------------------------------
export const AutoPeepCalculator: React.FC = () => {
  const [totalPeep, setTotalPeep] = useState(12);
  const [setPeep, setSetPeep] = useState(6);
  const [compliance, setCompliance] = useState(50);

  const res = calculateAutoPeep({ totalPeep, setPeep, compliance });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PEEP Total (Pausa Espiratoria)</label>
          <input
            type="number"
            step="0.5"
            value={totalPeep}
            onChange={(e) => setTotalPeep(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PEEP Extrínseca (Programada)</label>
          <input
            type="number"
            step="0.5"
            value={setPeep}
            onChange={(e) => setSetPeep(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Compliancia Estática (opcional)</label>
          <input
            type="number"
            step="1"
            value={compliance}
            onChange={(e) => setCompliance(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL/cmH2O</span>
        </div>
      </div>

      <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider">Auto-PEEP (PEEP Intrínseca)</h4>
        <div className="text-3xl font-extrabold text-rose-900 mt-1">{res.score} cmH2O</div>
        <p className="text-sm font-medium text-rose-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-rose-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 506. DLCO Corregida por Hemoglobina
// --------------------------------------------------------------------------
export const DlcoCorrectionCalculator: React.FC = () => {
  const [measuredDlco, setMeasuredDlco] = useState(20);
  const [hb, setHb] = useState(10.5);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [predictedDlco, setPredictedDlco] = useState(28);

  const res = calculateDlcoCorrection({ measuredDlco, hb, gender, predictedDlco });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">DLCO Medida</label>
          <input
            type="number"
            step="0.5"
            value={measuredDlco}
            onChange={(e) => setMeasuredDlco(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL/min/mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hemoglobina</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">g/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Género</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as 'male' | 'female')}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">DLCO Predicha Normal</label>
          <input
            type="number"
            step="0.5"
            value={predictedDlco}
            onChange={(e) => setPredictedDlco(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">mL/min/mmHg</span>
        </div>
      </div>

      <div className="bg-violet-50 border border-violet-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-violet-800 uppercase tracking-wider">DLCO Corregida por Hb (ATS/ERS)</h4>
        <div className="text-3xl font-extrabold text-violet-900 mt-1">{res.score} mL/min/mmHg</div>
        <p className="text-sm font-medium text-violet-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-violet-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 507. Presión Transpulmonar Inspiratoria y Espiratoria (Balón Esofágico)
// --------------------------------------------------------------------------
export const TranspulmonaryCalculator: React.FC = () => {
  const [pPlat, setPPlat] = useState(25);
  const [peep, setPeep] = useState(12);
  const [pesInsp, setPesInsp] = useState(9);
  const [pesExp, setPesExp] = useState(8);

  const res = calculateTranspulmonaryPressure({ pPlat, peep, pesInsp, pesExp });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Meseta (Pplat)</label>
          <input
            type="number"
            value={pPlat}
            onChange={(e) => setPPlat(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PEEP Vía Aérea</label>
          <input
            type="number"
            value={peep}
            onChange={(e) => setPeep(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Pes Inspiratoria (Balón)</label>
          <input
            type="number"
            value={pesInsp}
            onChange={(e) => setPesInsp(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Pes Espiratoria (Balón)</label>
          <input
            type="number"
            value={pesExp}
            onChange={(e) => setPesExp(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <span className="text-xs text-slate-500">cmH2O</span>
        </div>
      </div>

      <div className="bg-sky-50 border border-sky-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">Presión Transpulmonar Inspiratoria (PL_insp)</h4>
        <div className="text-3xl font-extrabold text-sky-900 mt-1">{res.score} cmH2O</div>
        <p className="text-sm font-medium text-sky-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">{res.recommendation}</p>

        {res.details && (
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs bg-white p-3 rounded-lg border border-sky-100">
            {Object.entries(res.details).map(([k, v]) => (
              <div key={k}><span className="text-slate-500">{k}:</span> <strong className="text-slate-800">{v}</strong></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 508. Presión de Oclusión de la Vía Aérea a los 100 ms (P0.1)
// --------------------------------------------------------------------------
export const P01Calculator: React.FC = () => {
  const [p01, setP01] = useState(2.2);

  const res = calculateP01({ p01 });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">P0.1 Medida en el Ventilador</label>
        <input
          type="number"
          step="0.1"
          value={p01}
          onChange={(e) => setP01(parseFloat(e.target.value) || 0)}
          className="w-full max-w-xs px-3 py-2 border rounded-lg"
        />
        <span className="text-xs text-slate-500 ml-2">cmH2O / mbar</span>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Drive Respiratorio Central (P0.1)</h4>
        <div className="text-3xl font-extrabold text-amber-900 mt-1">{res.score} cmH2O</div>
        <p className="text-sm font-medium text-amber-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 509. Índice de Disnea Basal (BDI) de Mahler
// --------------------------------------------------------------------------
export const MahlerBdiCalculator: React.FC = () => {
  const [functionalImpairment, setFunctionalImpairment] = useState(3);
  const [magnitudeOfTask, setMagnitudeOfTask] = useState(2);
  const [magnitudeOfEffort, setMagnitudeOfEffort] = useState(2);

  const res = calculateMahlerBdi({ functionalImpairment, magnitudeOfTask, magnitudeOfEffort });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">1. Deterioro Funcional</label>
          <select
            value={functionalImpairment}
            onChange={(e) => setFunctionalImpairment(parseInt(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value={4}>4 - Sin deterioro: capaz de trabajar y realizar actividades habituales sin dificultad</option>
            <option value={3}>3 - Leve: realiza actividades habituales pero con ligera dificultad o pausas</option>
            <option value={2}>2 - Moderado: ha tenido que cambiar de trabajo o abandonar actividades exigentes</option>
            <option value={1}>1 - Grave: incapaz de trabajar o realizar actividades moderadas</option>
            <option value={0}>0 - Muy grave: confinado a la cama o sillón, incapaz de vestirse sin disnea</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">2. Magnitud de la Tarea</label>
          <select
            value={magnitudeOfTask}
            onChange={(e) => setMagnitudeOfTask(parseInt(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value={4}>4 - Tarea intensa: disnea solo con esfuerzos extremos (subir cuestas empinadas, deportes)</option>
            <option value={3}>3 - Tarea moderada: disnea al subir escaleras normales o caminar rápido en llano</option>
            <option value={2}>2 - Tarea ligera: disnea al caminar en llano al paso de personas de su edad</option>
            <option value={1}>1 - Tarea mínima: disnea al asearse, vestirse o hablar</option>
            <option value={0}>0 - En reposo: disnea en reposo completo</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">3. Magnitud del Esfuerzo</label>
          <select
            value={magnitudeOfEffort}
            onChange={(e) => setMagnitudeOfEffort(parseInt(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value={4}>4 - Esfuerzo extremo: disnea requiere esfuerzo extraordinario y prolongado</option>
            <option value={3}>3 - Esfuerzo intenso: esfuerzo importante necesario para causar falta de aire</option>
            <option value={2}>2 - Esfuerzo moderado: disnea con esfuerzo normal para actividades diarias</option>
            <option value={1}>1 - Esfuerzo leve: disnea con mínimo esfuerzo físico</option>
            <option value={0}>0 - Sin esfuerzo: disnea sin realizar ningún esfuerzo perceptible</option>
          </select>
        </div>
      </div>

      <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-teal-800 uppercase tracking-wider">Índice BDI Total</h4>
        <div className="text-3xl font-extrabold text-teal-900 mt-1">{res.score} / 12</div>
        <p className="text-sm font-medium text-teal-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>
      </div>
    </div>
  );
};
