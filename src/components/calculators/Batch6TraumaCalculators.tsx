import React, { useState } from 'react';
import {
  calculateApacheII,
  calculateApacheIV,
  calculateSapsII,
  calculateSaps3,
  calculateIss,
  calculateRts,
  calculateTriss,
  calculateGapScore,
  calculateBigScore,
  calculateSipa,
  evaluateNexusCSpine,
  evaluateCanadianCSpine,
  evaluateCanadianCtHead
} from '../../calculators/batch6Tools.ts';

// --------------------------------------------------------------------------
// 510. Score APACHE II
// --------------------------------------------------------------------------
export const ApacheIICalculator: React.FC = () => {
  const [temperature, setTemperature] = useState(38.2);
  const [map, setMap] = useState(85);
  const [heartRate, setHeartRate] = useState(110);
  const [respiratoryRate, setRespiratoryRate] = useState(24);
  const [fio2, setFio2] = useState(0.4);
  const [pao2, setPao2] = useState(75);
  const [arterialPh, setArterialPh] = useState(7.35);
  const [sodium, setSodium] = useState(138);
  const [potassium, setPotassium] = useState(4.2);
  const [creatinine, setCreatinine] = useState(1.4);
  const [acuteRenalFailure, setAcuteRenalFailure] = useState(false);
  const [hematocrit, setHematocrit] = useState(35);
  const [wbc, setWbc] = useState(14);
  const [gcs, setGcs] = useState(14);
  const [age, setAge] = useState(62);
  const [chronicHealth, setChronicHealth] = useState<'none' | 'electivePostop' | 'nonOperativeOrEmergency'>('none');

  const res = calculateApacheII({
    temperature, map, heartRate, respiratoryRate, fio2, pao2, arterialPh,
    sodium, potassium, creatinine, acuteRenalFailure, hematocrit, wbc, gcs, age, chronicHealth
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Temperatura</label>
          <input type="number" step="0.1" value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">°C</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PAM (Media)</label>
          <input type="number" value={map} onChange={(e) => setMap(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Cardíaca</label>
          <input type="number" value={heartRate} onChange={(e) => setHeartRate(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">lpm</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Respiratoria</label>
          <input type="number" value={respiratoryRate} onChange={(e) => setRespiratoryRate(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">rpm</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaO2</label>
          <input type="number" value={pao2} onChange={(e) => setPao2(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">FiO2</label>
          <input type="number" step="0.05" value={fio2} onChange={(e) => setFio2(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">fracción (ej 0.40)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">pH Arterial</label>
          <input type="number" step="0.01" value={arterialPh} onChange={(e) => setArterialPh(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Sodio (Na)</label>
          <input type="number" value={sodium} onChange={(e) => setSodium(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mEq/L</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Potasio (K)</label>
          <input type="number" step="0.1" value={potassium} onChange={(e) => setPotassium(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mEq/L</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Creatinina</label>
          <input type="number" step="0.1" value={creatinine} onChange={(e) => setCreatinine(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mg/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Hematocrito</label>
          <input type="number" value={hematocrit} onChange={(e) => setHematocrit(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">%</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Leucocitos</label>
          <input type="number" step="0.1" value={wbc} onChange={(e) => setWbc(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">x10³/µL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Escala de Glasgow</label>
          <input type="number" min="3" max="15" value={gcs} onChange={(e) => setGcs(parseInt(e.target.value) || 15)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">3 - 15</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">años</span>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1">Estado de Salud Previo</label>
          <select value={chronicHealth} onChange={(e) => setChronicHealth(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg text-sm">
            <option value="none">Sin falla orgánica crónica previa (0 pts)</option>
            <option value="electivePostop">Postoperatorio electivo con comorbilidad severa (+2 pts)</option>
            <option value="nonOperativeOrEmergency">No quirúrgico o postop de urgencia con comorbilidad severa (+5 pts)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" id="arf" checked={acuteRenalFailure} onChange={(e) => setAcuteRenalFailure(e.target.checked)} className="rounded" />
        <label htmlFor="arf" className="text-sm font-medium text-slate-700">Falla Renal Aguda (duplica puntos de creatinina)</label>
      </div>

      <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider">Puntaje APACHE II</h4>
        <div className="text-3xl font-extrabold text-rose-900 mt-1">{res.score} puntos</div>
        <p className="text-sm font-medium text-rose-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <div className="mt-2 text-sm font-bold text-rose-900">Mortalidad Hospitalaria Estimada: {res.mortalityRisk}</div>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 511. Score APACHE IV
// --------------------------------------------------------------------------
export const ApacheIVCalculator: React.FC = () => {
  const [apsScore, setApsScore] = useState(55);
  const [age, setAge] = useState(65);
  const [emergencySurgery, setEmergencySurgery] = useState(false);
  const [chronicConditionsCount, setChronicConditionsCount] = useState(0);

  const res = calculateApacheIV({
    apsScore, age, lengthOfStayPreIcuDays: 1, admissionSource: 'ed',
    admissionDiagnosisCategory: 'respiratory', emergencySurgery, chronicConditionsCount
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Score Fisiológico Agudo (APS IV)</label>
          <input type="number" value={apsScore} onChange={(e) => setApsScore(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">0 - 286</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">años</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Condiciones Crónicas Severas</label>
          <input type="number" min="0" max="5" value={chronicConditionsCount} onChange={(e) => setChronicConditionsCount(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">cirrosis, neoplasia, inmunosupresión</span>
        </div>
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" checked={emergencySurgery} onChange={(e) => setEmergencySurgery(e.target.checked)} className="rounded" />
        <span className="text-sm font-medium text-slate-700">Cirugía de Urgencia al Ingreso</span>
      </label>

      <div className="bg-red-50 border border-red-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-red-800 uppercase tracking-wider">Mortalidad Estimada APACHE IV</h4>
        <div className="text-3xl font-extrabold text-red-900 mt-1">{res.mortalityRisk}</div>
        <p className="text-sm font-medium text-red-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 512. SAPS II
// --------------------------------------------------------------------------
export const SapsIICalculator: React.FC = () => {
  const [age, setAge] = useState(65);
  const [heartRate, setHeartRate] = useState(115);
  const [systolicBp, setSystolicBp] = useState(105);
  const [temperature, setTemperature] = useState(38.0);
  const [pao2Fio2OnVent, setPao2Fio2OnVent] = useState(180);
  const [urineOutput24h, setUrineOutput24h] = useState(1100);
  const [bun, setBun] = useState(30);
  const [wbc, setWbc] = useState(14);
  const [potassium, setPotassium] = useState(4.3);
  const [sodium, setSodium] = useState(138);
  const [bicarbonate, setBicarbonate] = useState(21);
  const [bilirubin, setBilirubin] = useState(1.2);
  const [gcs, setGcs] = useState(14);
  const [admissionType, setAdmissionType] = useState<'scheduledSurgical' | 'unscheduledSurgical' | 'medical'>('medical');
  const [chronicDisease, setChronicDisease] = useState<'none' | 'metastaticCancer' | 'hematologicMalignancy' | 'aids'>('none');

  const res = calculateSapsII({
    age, heartRate, systolicBp, temperature, pao2Fio2OnVent, urineOutput24h,
    bun, wbc, potassium, sodium, bicarbonate, bilirubin, gcs, admissionType, chronicDisease
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Cardíaca</label>
          <input type="number" value={heartRate} onChange={(e) => setHeartRate(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Sistólica</label>
          <input type="number" value={systolicBp} onChange={(e) => setSystolicBp(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">PaO2/FiO2 (Ventilado)</label>
          <input type="number" value={pao2Fio2OnVent} onChange={(e) => setPao2Fio2OnVent(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Diuresis 24h</label>
          <input type="number" value={urineOutput24h} onChange={(e) => setUrineOutput24h(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mL/24h</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">BUN / Urea</label>
          <input type="number" value={bun} onChange={(e) => setBun(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mg/dL</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Bicarbonato</label>
          <input type="number" value={bicarbonate} onChange={(e) => setBicarbonate(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mEq/L</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Escala Glasgow</label>
          <input type="number" min="3" max="15" value={gcs} onChange={(e) => setGcs(parseInt(e.target.value) || 15)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1">Tipo de Ingreso</label>
          <select value={admissionType} onChange={(e) => setAdmissionType(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg">
            <option value="medical">Médico</option>
            <option value="unscheduledSurgical">Quirúrgico No Programado</option>
            <option value="scheduledSurgical">Quirúrgico Programado</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1">Enfermedad Crónica</label>
          <select value={chronicDisease} onChange={(e) => setChronicDisease(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg">
            <option value="none">Ninguna</option>
            <option value="metastaticCancer">Cáncer Metastásico</option>
            <option value="hematologicMalignancy">Neoplasia Hematológica</option>
            <option value="aids">SIDA</option>
          </select>
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-orange-800 uppercase tracking-wider">Puntaje SAPS II</h4>
        <div className="text-3xl font-extrabold text-orange-900 mt-1">{res.score} puntos</div>
        <p className="text-sm font-medium text-orange-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <div className="mt-2 text-sm font-bold text-orange-900">Mortalidad Hospitalaria: {res.mortalityRisk}</div>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 513. SAPS 3
// --------------------------------------------------------------------------
export const Saps3Calculator: React.FC = () => {
  const [box1, setBox1] = useState(14);
  const [box2, setBox2] = useState(8);
  const [box3, setBox3] = useState(22);

  const res = calculateSaps3({ box1PatientScore: box1, box2CircumstancesScore: box2, box3PhysiologyScore: box3 });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Box 1: Paciente y Comorbilidades</label>
          <input type="number" value={box1} onChange={(e) => setBox1(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">0 - 30</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Box 2: Circunstancias de Ingreso</label>
          <input type="number" value={box2} onChange={(e) => setBox2(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">0 - 25</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Box 3: Fisiología Aguda (1ra hora)</label>
          <input type="number" value={box3} onChange={(e) => setBox3(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">0 - 65</span>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Score SAPS 3 Total</h4>
        <div className="text-3xl font-extrabold text-amber-900 mt-1">{res.score} puntos</div>
        <p className="text-sm font-medium text-amber-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <div className="mt-2 text-sm font-bold text-amber-900">Mortalidad Estimada: {res.mortalityRisk}</div>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 514. Injury Severity Score (ISS)
// --------------------------------------------------------------------------
export const IssCalculator: React.FC = () => {
  const [headNeck, setHeadNeck] = useState(3);
  const [face, setFace] = useState(0);
  const [chest, setChest] = useState(3);
  const [abdomen, setAbdomen] = useState(2);
  const [extremitiesPelvis, setExtremitiesPelvis] = useState(1);
  const [external, setExternal] = useState(0);

  const res = calculateIss({ headNeck, face, chest, abdomen, extremitiesPelvis, external });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Cabeza / Cuello', val: headNeck, set: setHeadNeck },
          { label: 'Cara', val: face, set: setFace },
          { label: 'Tórax', val: chest, set: setChest },
          { label: 'Abdomen', val: abdomen, set: setAbdomen },
          { label: 'Extremidades / Pelvis', val: extremitiesPelvis, set: setExtremitiesPelvis },
          { label: 'Externo / Quemaduras', val: external, set: setExternal }
        ].map((item) => (
          <div key={item.label}>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{item.label} (AIS 0-6)</label>
            <select value={item.val} onChange={(e) => item.set(parseInt(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm">
              <option value={0}>0 - Sin lesión</option>
              <option value={1}>1 - Menor</option>
              <option value={2}>2 - Moderada</option>
              <option value={3}>3 - Severa, no potencialmente mortal</option>
              <option value={4}>4 - Severa, potencialmente mortal</option>
              <option value={5}>5 - Crítica, supervivencia incierta</option>
              <option value={6}>6 - Máxima / No recuperable</option>
            </select>
          </div>
        ))}
      </div>

      <div className="bg-red-50 border border-red-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-red-800 uppercase tracking-wider">Score ISS (Politrauma)</h4>
        <div className="text-3xl font-extrabold text-red-900 mt-1">{res.score} puntos</div>
        <p className="text-sm font-medium text-red-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 515. Revised Trauma Score (RTS)
// --------------------------------------------------------------------------
export const RtsCalculator: React.FC = () => {
  const [gcs, setGcs] = useState(15);
  const [sbp, setSbp] = useState(120);
  const [rr, setRr] = useState(18);

  const res = calculateRts({ gcs, sbp, rr });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Escala Glasgow (GCS)</label>
          <input type="number" min="3" max="15" value={gcs} onChange={(e) => setGcs(parseInt(e.target.value) || 15)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Sistólica (PAS)</label>
          <input type="number" value={sbp} onChange={(e) => setSbp(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Respiratoria</label>
          <input type="number" value={rr} onChange={(e) => setRr(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">rpm</span>
        </div>
      </div>

      <div className="bg-sky-50 border border-sky-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">Revised Trauma Score Fisiológico</h4>
        <div className="text-3xl font-extrabold text-sky-900 mt-1">{res.score} / 7.84</div>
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
// 516. TRISS (Probabilidad de Supervivencia en Trauma)
// --------------------------------------------------------------------------
export const TrissCalculator: React.FC = () => {
  const [rtsPhysiological, setRtsPhysiological] = useState(7.84);
  const [iss, setIss] = useState(16);
  const [age, setAge] = useState(48);
  const [injuryType, setInjuryType] = useState<'blunt' | 'penetrating'>('blunt');

  const res = calculateTriss({ rtsPhysiological, iss, age, injuryType });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">RTS Fisiológico</label>
          <input type="number" step="0.01" value={rtsPhysiological} onChange={(e) => setRtsPhysiological(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">0 - 7.84</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Puntaje ISS</label>
          <input type="number" value={iss} onChange={(e) => setIss(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">1 - 75</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">años</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Mecanismo de Trauma</label>
          <select value={injuryType} onChange={(e) => setInjuryType(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg">
            <option value="blunt">Contuso / Cerrado</option>
            <option value="penetrating">Penetrante</option>
          </select>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Probabilidad de Supervivencia TRISS (Ps)</h4>
        <div className="text-3xl font-extrabold text-emerald-900 mt-1">{res.score}%</div>
        <p className="text-sm font-medium text-emerald-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <div className="mt-2 text-sm font-bold text-slate-800">{res.mortalityRisk}</div>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 517. GAP Score (Glasgow, Age, Pressure)
// --------------------------------------------------------------------------
export const GapScoreCalculator: React.FC = () => {
  const [gcs, setGcs] = useState(14);
  const [age, setAge] = useState(42);
  const [systolicBp, setSystolicBp] = useState(125);

  const res = calculateGapScore({ gcs, age, systolicBp });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Escala Glasgow (GCS)</label>
          <input type="number" min="3" max="15" value={gcs} onChange={(e) => setGcs(parseInt(e.target.value) || 15)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad</label>
          <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Sistólica (PAS)</label>
          <input type="number" value={systolicBp} onChange={(e) => setSystolicBp(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Score GAP de Trauma</h4>
        <div className="text-3xl font-extrabold text-blue-900 mt-1">{res.score} / 24</div>
        <p className="text-sm font-medium text-blue-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 518. BIG Score para Trauma Pediátrico Severo
// --------------------------------------------------------------------------
export const BigScoreCalculator: React.FC = () => {
  const [baseDeficit, setBaseDeficit] = useState(4);
  const [inr, setInr] = useState(1.1);
  const [gcs, setGcs] = useState(14);

  const res = calculateBigScore({ baseDeficit, inr, gcs });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Déficit de Base</label>
          <input type="number" step="0.5" value={baseDeficit} onChange={(e) => setBaseDeficit(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mEq/L (positivo)</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">INR</label>
          <input type="number" step="0.1" value={inr} onChange={(e) => setInr(parseFloat(e.target.value) || 1)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Glasgow (GCS)</label>
          <input type="number" min="3" max="15" value={gcs} onChange={(e) => setGcs(parseInt(e.target.value) || 15)} className="w-full px-3 py-2 border rounded-lg" />
        </div>
      </div>

      <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-teal-800 uppercase tracking-wider">BIG Score Pediátrico</h4>
        <div className="text-3xl font-extrabold text-teal-900 mt-1">{res.score} puntos</div>
        <p className="text-sm font-medium text-teal-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 519. Shock Index Pediátrico Ajustado por Edad (SIPA)
// --------------------------------------------------------------------------
export const SipaCalculator: React.FC = () => {
  const [heartRate, setHeartRate] = useState(115);
  const [systolicBp, setSystolicBp] = useState(100);
  const [ageYears, setAgeYears] = useState(8);

  const res = calculateSipa({ heartRate, systolicBp, ageYears });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia Cardíaca</label>
          <input type="number" value={heartRate} onChange={(e) => setHeartRate(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">lpm</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Presión Sistólica</label>
          <input type="number" value={systolicBp} onChange={(e) => setSystolicBp(parseInt(e.target.value) || 0)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">mmHg</span>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Edad del Paciente</label>
          <input type="number" min="4" max="16" value={ageYears} onChange={(e) => setAgeYears(parseInt(e.target.value) || 4)} className="w-full px-3 py-2 border rounded-lg" />
          <span className="text-xs text-slate-500">años (4 - 16)</span>
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Shock Index Pediátrico (SIPA)</h4>
        <div className="text-3xl font-extrabold text-indigo-900 mt-1">{res.score}</div>
        <p className="text-sm font-medium text-indigo-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">{res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 520. Criterios de NEXUS para Columna Cervical
// --------------------------------------------------------------------------
export const NexusCSpineCalculator: React.FC = () => {
  const [midline, setMidline] = useState(false);
  const [focalDeficit, setFocalDeficit] = useState(false);
  const [alteredAlert, setAlteredAlert] = useState(false);
  const [intoxication, setIntoxication] = useState(false);
  const [distracting, setDistracting] = useState(false);

  const res = evaluateNexusCSpine({
    posteriorMidlineTenderness: midline,
    focalNeurologicDeficit: focalDeficit,
    alteredAlertness: alteredAlert,
    evidenceOfIntoxication: intoxication,
    distractingInjury: distracting
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="space-y-3">
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={midline} onChange={(e) => setMidline(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium">Dolor a la palpación en la línea media cervical posterior</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={focalDeficit} onChange={(e) => setFocalDeficit(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium">Déficit neurológico focal (motor o sensitivo)</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={alteredAlert} onChange={(e) => setAlteredAlert(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium">Alteración del nivel de alerta (GCS &lt; 15, respuesta lenta, desorientación)</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={intoxication} onChange={(e) => setIntoxication(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium">Evidencia o sospecha de intoxicación (alcohol o sustancias)</span>
        </label>
        <label className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input type="checkbox" checked={distracting} onChange={(e) => setDistracting(e.target.checked)} className="rounded" />
          <span className="text-sm font-medium">Lesión dolorosa distractora severa (fractura de hueso largo, quemadura extensa)</span>
        </label>
      </div>

      <div className="bg-sky-50 border border-sky-200 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">Criterios de NEXUS</h4>
        <div className="text-2xl font-extrabold text-sky-900 mt-1">{res.score}</div>
        <p className="text-sm font-medium text-sky-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 521. Canadian C-Spine Rule
// --------------------------------------------------------------------------
export const CanadianCSpineCalculator: React.FC = () => {
  const [ageGte65, setAgeGte65] = useState(false);
  const [dangerousMech, setDangerousMech] = useState(false);
  const [paresthesias, setParesthesias] = useState(false);

  const [rearEndMva, setRearEndMva] = useState(true);
  const [sittingInEd, setSittingInEd] = useState(true);
  const [ambulatory, setAmbulatory] = useState(true);
  const [delayedPain, setDelayedPain] = useState(false);
  const [noMidline, setNoMidline] = useState(true);

  const [rotate45, setRotate45] = useState(true);

  const res = evaluateCanadianCSpine({
    ageGte65, dangerousMechanism: dangerousMech, paresthesiasInExtremities: paresthesias,
    simpleRearEndMva: rearEndMva, sittingPositionInEd: sittingInEd, ambulatoryAtAnyTime: ambulatory,
    delayedOnsetOfNeckPain: delayedPain, absenceOfMidlineTenderness: noMidline, canRotateNeck45Deg: rotate45
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="space-y-4">
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg space-y-2">
          <h4 className="text-xs font-bold text-red-800 uppercase">1. Factores de Alto Riesgo (Cualquiera = Radiografía obligatoria)</h4>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={ageGte65} onChange={(e) => setAgeGte65(e.target.checked)} /> Edad ≥ 65 años</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={dangerousMech} onChange={(e) => setDangerousMech(e.target.checked)} /> Mecanismo peligroso (caída ≥ 1m/5 escalones, carga axial, choque alta velocidad)</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={paresthesias} onChange={(e) => setParesthesias(e.target.checked)} /> Parestesias en extremidades</label>
        </div>

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg space-y-2">
          <h4 className="text-xs font-bold text-blue-800 uppercase">2. Factores de Bajo Riesgo (Permite evaluar rango seguro)</h4>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={rearEndMva} onChange={(e) => setRearEndMva(e.target.checked)} /> Colisión trasera simple</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={sittingInEd} onChange={(e) => setSittingInEd(e.target.checked)} /> Posición sentada en urgencias</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={ambulatory} onChange={(e) => setAmbulatory(e.target.checked)} /> Deambulación en algún momento tras el trauma</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={delayedPain} onChange={(e) => setDelayedPain(e.target.checked)} /> Dolor cervical de inicio tardío</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={noMidline} onChange={(e) => setNoMidline(e.target.checked)} /> Ausencia de dolor en línea media cervical</label>
        </div>

        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
          <h4 className="text-xs font-bold text-emerald-800 uppercase mb-2">3. Examen Físico Activo</h4>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-800"><input type="checkbox" checked={rotate45} onChange={(e) => setRotate45(e.target.checked)} /> Capaz de rotar el cuello activamente 45° a la izquierda y a la derecha</label>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-300 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Regla Canadiense de Columna Cervical</h4>
        <div className="text-2xl font-extrabold text-slate-900 mt-1">{res.score}</div>
        <p className="text-sm font-medium text-slate-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Recomendación: {res.recommendation}</p>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 522. Canadian CT Head Rule
// --------------------------------------------------------------------------
export const CanadianCtHeadCalculator: React.FC = () => {
  const [gcsLessThan15At2h, setGcsLessThan15At2h] = useState(false);
  const [suspectedFracture, setSuspectedFracture] = useState(false);
  const [basalSkull, setBasalSkull] = useState(false);
  const [vomiting, setVomiting] = useState(false);
  const [ageGte65, setAgeGte65] = useState(false);
  const [amnesia, setAmnesia] = useState(false);
  const [dangerousMech, setDangerousMech] = useState(false);

  const res = evaluateCanadianCtHead({
    gcsLessThan15At2h, suspectedOpenOrDepressedSkullFracture: suspectedFracture,
    signsOfBasalSkullFracture: basalSkull, vomitingGte2Episodes: vomiting, ageGte65,
    retrogradeAmnesiaGte30m: amnesia, dangerousMechanism: dangerousMech
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="space-y-4">
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg space-y-2">
          <h4 className="text-xs font-bold text-red-800 uppercase">Criterios de Alto Riesgo (Cirugía Neuroquirúrgica)</h4>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={gcsLessThan15At2h} onChange={(e) => setGcsLessThan15At2h(e.target.checked)} /> GCS &lt; 15 a las 2 horas del evento</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={suspectedFracture} onChange={(e) => setSuspectedFracture(e.target.checked)} /> Sospecha de fractura deprimida o abierta de cráneo</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={basalSkull} onChange={(e) => setBasalSkull(e.target.checked)} /> Signos de fractura de base de cráneo (ojos de mapache, Battle, otorraquia)</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={vomiting} onChange={(e) => setVomiting(e.target.checked)} /> ≥ 2 episodios de vómitos</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={ageGte65} onChange={(e) => setAgeGte65(e.target.checked)} /> Edad ≥ 65 años</label>
        </div>

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg space-y-2">
          <h4 className="text-xs font-bold text-amber-800 uppercase">Criterios de Riesgo Medio (Lesión Cerebral en TAC)</h4>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={amnesia} onChange={(e) => setAmnesia(e.target.checked)} /> Amnesia retrógrada ≥ 30 minutos antes del impacto</label>
          <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={dangerousMech} onChange={(e) => setDangerousMech(e.target.checked)} /> Mecanismo peligroso (peatón atropellado, eyección, caída &gt; 1 m o 5 escalones)</label>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-300 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Regla Canadiense de TAC Craneal (TCE Leve)</h4>
        <div className="text-2xl font-extrabold text-slate-900 mt-1">{res.score}</div>
        <p className="text-sm font-medium text-slate-800 mt-1">{res.category}</p>
        <p className="text-sm text-slate-700 mt-2">{res.interpretation}</p>
        <p className="text-xs text-slate-600 mt-2 font-medium">Conducta: {res.recommendation}</p>
      </div>
    </div>
  );
};
