import React, { useState } from 'react';
import { 
  convertCreatinine, 
  convertGlucose, 
  convertBUNUrea, 
  convertCholesterol, 
  convertTriglycerides, 
  convertBilirubin, 
  convertCalcium, 
  convertMagnesium,
  convertUricAcid
} from '../../calculators/converters';
import { Layers, ArrowRightLeft, Check, Sparkles } from 'lucide-react';

export const LabConvertersView: React.FC = () => {
  // Creatinine
  const [crVal, setCrVal] = useState<number>(1.2);
  const [crUnit, setCrUnit] = useState<'mg/dL' | 'umol/L'>('mg/dL');

  // Glucose
  const [gluVal, setGluVal] = useState<number>(126);
  const [gluUnit, setGluUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');

  // BUN
  const [bunVal, setBunVal] = useState<number>(20);
  const [bunUnit, setBunUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');

  // Cholesterol
  const [cholVal, setCholVal] = useState<number>(200);
  const [cholUnit, setCholUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');

  // Bilirubin
  const [biliVal, setBiliVal] = useState<number>(1.5);
  const [biliUnit, setBiliUnit] = useState<'mg/dL' | 'umol/L'>('mg/dL');

  // Calcium
  const [caVal, setCaVal] = useState<number>(9.5);
  const [caUnit, setCaUnit] = useState<'mg/dL' | 'mmol/L' | 'mEq/L'>('mg/dL');

  const crResult = convertCreatinine(crVal, crUnit);
  const gluResult = convertGlucose(gluVal, gluUnit);
  const bunResult = convertBUNUrea(bunVal, bunUnit);
  const cholResult = convertCholesterol(cholVal, cholUnit);
  const biliResult = convertBilirubin(biliVal, biliUnit);
  const caResult = convertCalcium(caVal, caUnit);

  return (
    <div id="lab-converters-full-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
          SISTEMA INTERNACIONAL (SI) ↔ CONVENCIONAL
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 mt-1.5">
          <Layers className="w-6 h-6 text-amber-400" />
          Conversor Universal de Unidades de Laboratorio Clínico
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Factores de conversión estandarizados por peso molecular exacto (g/mol) según recomendaciones de la IFCC y IUPAC.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* 1. Creatinina */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Creatinina Sérica</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 113.12 g/mol</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={crVal || ''}
              onChange={(e) => setCrVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="1.2"
              step="0.1"
            />
            <select
              value={crUnit}
              onChange={(e) => setCrUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="umol/L">µmol/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{crResult.formattedValue}</span>
          </div>
        </div>

        {/* 2. Glucosa */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Glucemia</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 180.16 g/mol</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={gluVal || ''}
              onChange={(e) => setGluVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="126"
            />
            <select
              value={gluUnit}
              onChange={(e) => setGluUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="mmol/L">mmol/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{gluResult.formattedValue}</span>
          </div>
        </div>

        {/* 3. BUN / Urea */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Urea / BUN</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 28.01 (N)</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={bunVal || ''}
              onChange={(e) => setBunVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="20"
            />
            <select
              value={bunUnit}
              onChange={(e) => setBunUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="mmol/L">mmol/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{bunResult.formattedValue}</span>
          </div>
        </div>

        {/* 4. Colesterol */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Colesterol Total / HDL / LDL</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 386.65 g/mol</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={cholVal || ''}
              onChange={(e) => setCholVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="200"
            />
            <select
              value={cholUnit}
              onChange={(e) => setCholUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="mmol/L">mmol/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{cholResult.formattedValue}</span>
          </div>
        </div>

        {/* 5. Bilirrubina */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Bilirrubina</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 584.66 g/mol</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={biliVal || ''}
              onChange={(e) => setBiliVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="1.5"
              step="0.1"
            />
            <select
              value={biliUnit}
              onChange={(e) => setBiliUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="umol/L">µmol/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{biliResult.formattedValue}</span>
          </div>
        </div>

        {/* 6. Calcio */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-200 text-sm">Calcio Sérico</h4>
            <span className="text-[11px] font-mono text-slate-400">PM: 40.08 g/mol</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={caVal || ''}
              onChange={(e) => setCaVal(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono text-sm focus:border-amber-500 focus:outline-none"
              placeholder="9.5"
              step="0.1"
            />
            <select
              value={caUnit}
              onChange={(e) => setCaUnit(e.target.value as any)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-xs text-white focus:outline-none"
            >
              <option value="mg/dL">mg/dL</option>
              <option value="mmol/L">mmol/L</option>
              <option value="mEq/L">mEq/L</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center">
            <span className="text-slate-400">Resultado convertido:</span>
            <span className="font-mono font-bold text-amber-400">{caResult.formattedValue}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
