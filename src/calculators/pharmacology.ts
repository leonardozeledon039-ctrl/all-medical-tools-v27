import { CalculationResult } from '../types';

export function calculateIVInfusionRate(
  totalVolumeMl: number,
  infusionTimeHours: number,
  dropFactorGttMl: number = 20
): CalculationResult {
  if (!totalVolumeMl || !infusionTimeHours || totalVolumeMl <= 0 || infusionTimeHours <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese volumen total (mL) y tiempo de infusión (horas)' };
  }
  // Rate in mL/hr
  const mlPerHour = totalVolumeMl / infusionTimeHours;
  // Drip rate in drops/min = (Total Volume * Drop Factor) / (Hours * 60)
  const dropsPerMinute = (totalVolumeMl * dropFactorGttMl) / (infusionTimeHours * 60);

  return {
    value: Math.round(mlPerHour * 10) / 10,
    formattedValue: `${(Math.round(mlPerHour * 10) / 10).toFixed(1)} mL/h`,
    unit: 'mL/h',
    interpretation: `Velocidad de infusión volumétrica: ${(mlPerHour).toFixed(1)} mL/hora`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: `Ritmo de goteo (Factor ${dropFactorGttMl} gtt/mL)`, value: `${Math.round(dropsPerMinute)} gotas/min` },
      { label: 'Microgoteo (60 microgtt/mL)', value: `${Math.round(mlPerHour)} microgotas/min` }
    ]
  };
}

export function calculateVasoactiveDose(
  drugAmountMg: number,
  bagVolumeMl: number,
  patientWeightKg: number,
  doseMcgKgMin: number
): CalculationResult {
  if (!drugAmountMg || !bagVolumeMl || !patientWeightKg || !doseMcgKgMin) {
    return { value: 0, formattedValue: '--', interpretation: 'Complete los parámetros de concentración, peso y dosis requerida' };
  }
  const concentrationMcgMl = (drugAmountMg * 1000) / bagVolumeMl;
  const mcgPerMinute = doseMcgKgMin * patientWeightKg;
  const mcgPerHour = mcgPerMinute * 60;
  const mlPerHour = mcgPerHour / concentrationMcgMl;

  return {
    value: Math.round(mlPerHour * 10) / 10,
    formattedValue: `${(Math.round(mlPerHour * 10) / 10).toFixed(1)} mL/h`,
    unit: 'mL/h en bomba de infusión',
    interpretation: `Programación en bomba: ${(mlPerHour).toFixed(1)} mL/h para infundir ${doseMcgKgMin} mcg/kg/min`,
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Concentración de la solución', value: `${concentrationMcgMl.toFixed(1)} mcg/mL` },
      { label: 'Dosis en mcg/minuto', value: `${mcgPerMinute.toFixed(1)} mcg/min` }
    ]
  };
}

export function calculatePediatricDoseByWeight(
  weightKg: number,
  doseMgPerKg: number,
  frequencyPerDay: number = 3,
  suspensionMgPerMl?: number
): CalculationResult {
  if (!weightKg || !doseMgPerKg || weightKg <= 0 || doseMgPerKg <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese peso del paciente (kg) y dosis (mg/kg/día o mg/kg/dosis)' };
  }

  const totalDoseMg = weightKg * doseMgPerKg;
  const dosePerIntakeMg = frequencyPerDay > 0 ? totalDoseMg / frequencyPerDay : totalDoseMg;

  const secondary: { label: string; value: string | number }[] = [
    { label: 'Dosis total calculada', value: `${totalDoseMg.toFixed(1)} mg` },
    { label: `Dosis por toma (${frequencyPerDay} tomas/día)`, value: `${dosePerIntakeMg.toFixed(1)} mg/toma` }
  ];

  if (suspensionMgPerMl && suspensionMgPerMl > 0) {
    const mlPerIntake = dosePerIntakeMg / suspensionMgPerMl;
    secondary.push({
      label: `Volumen en suspensión (${suspensionMgPerMl} mg/mL)`,
      value: `${mlPerIntake.toFixed(1)} mL por toma`
    });
  }

  return {
    value: Math.round(totalDoseMg * 10) / 10,
    formattedValue: `${totalDoseMg.toFixed(1)} mg/día`,
    unit: 'mg',
    interpretation: `Dosis diaria total: ${totalDoseMg.toFixed(1)} mg dividida en ${frequencyPerDay} tomas (${dosePerIntakeMg.toFixed(1)} mg cada ${24 / frequencyPerDay} horas).`,
    riskLevel: 'normal',
    secondaryValues: secondary
  };
}

export function calculateCorticosteroidEquivalence(
  steroidOrDose: any,
  doseOrSteroid?: any
): CalculationResult {
  let steroid = 'prednisone';
  let doseMg = 20;

  if (typeof steroidOrDose === 'number') {
    doseMg = steroidOrDose;
    steroid = typeof doseOrSteroid === 'string' ? doseOrSteroid : 'prednisone';
  } else if (typeof steroidOrDose === 'string') {
    steroid = steroidOrDose;
    doseMg = typeof doseOrSteroid === 'number' ? doseOrSteroid : 20;
  }

  if (!doseMg || doseMg <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese una dosis válida en mg' };
  }

  // Equivalent anti-inflammatory doses in mg relative to Hydrocortisone (20mg)
  const equivTable: Record<string, number> = {
    hydrocortisone: 20,
    prednisone: 5,
    prednisolone: 5,
    methylprednisolone: 4,
    dexamethasone: 0.75,
    betamethasone: 0.6,
    deflazacort: 6
  };

  const stdKey = steroid.toLowerCase();
  const denom = equivTable[stdKey] || 5;
  const baseFactor = doseMg / denom;

  const equivalents = [
    { label: 'Hidrocortisona (Glucocorticoide de corta acción)', value: `${(baseFactor * 20).toFixed(1)} mg`, unit: 'mg' },
    { label: 'Prednisona / Prednisolona (Acción intermedia)', value: `${(baseFactor * 5).toFixed(1)} mg`, unit: 'mg' },
    { label: 'Metilprednisolona (Acción intermedia)', value: `${(baseFactor * 4).toFixed(1)} mg`, unit: 'mg' },
    { label: 'Dexametasona (Acción prolongada)', value: `${(baseFactor * 0.75).toFixed(2)} mg`, unit: 'mg' },
    { label: 'Betametasona (Acción prolongada)', value: `${(baseFactor * 0.6).toFixed(2)} mg`, unit: 'mg' },
    { label: 'Deflazacort', value: `${(baseFactor * 6).toFixed(1)} mg`, unit: 'mg' }
  ];

  return {
    value: doseMg,
    formattedValue: `${doseMg} mg de ${steroid.toUpperCase()}`,
    interpretation: 'Equivalencias antiinflamatorias estandarizadas de corticosteroides sistémicos',
    riskLevel: 'normal',
    secondaryValues: equivalents
  };
}

export const convertCorticosteroids = calculateCorticosteroidEquivalence;
