import type { CalculationResult } from '../types';

const positiveFinite = (value:number):boolean => Number.isFinite(value) && value>0;
const isSex = (sex:string):boolean => sex==='male'||sex==='female';
const invalid = (message:string):CalculationResult => ({value:0,formattedValue:'--',interpretation:message});

export function calculateBMI(
  weightKg: number,
  heightCm: number,
  _ageYears?: number,
  _sex?: 'male' | 'female' | string
): CalculationResult {
  if (!positiveFinite(weightKg) || !positiveFinite(heightCm) || weightKg>1000 || heightCm>300) {
    return invalid('Ingrese peso y talla finitos, mayores a cero y dentro de límites plausibles.');
  }
  if (_ageYears!==undefined && (!Number.isFinite(_ageYears)||_ageYears<=0||_ageYears>120)) return invalid('Edad fuera de rango');
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;

  let interpretation = 'Normopeso';
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  if (_ageYears !== undefined && _ageYears < 18) {
    return {value:rounded,formattedValue:rounded.toFixed(1),unit:'kg/m²',interpretation:'IMC calculado. En menores de 18 años se requieren percentiles o Z-score por edad y sexo; NO aplicar los puntos de corte de adultos.',riskLevel:undefined};
  }

  if (bmi < 18.5) {
    interpretation = 'Bajo peso';
    riskLevel = 'moderate';
  } else if (bmi >= 18.5 && bmi < 25) {
    interpretation = 'Peso normal (Eutrófico)';
    riskLevel = 'normal';
  } else if (bmi >= 25 && bmi < 30) {
    interpretation = 'Sobrepeso (Preobesidad)';
    riskLevel = 'moderate';
  } else if (bmi >= 30 && bmi < 35) {
    interpretation = 'Obesidad Clase I (Leve)';
    riskLevel = 'high';
  } else if (bmi >= 35 && bmi < 40) {
    interpretation = 'Obesidad Clase II (Moderada)';
    riskLevel = 'high';
  } else {
    interpretation = 'Obesidad Clase III (Mórbida / Severa)';
    riskLevel = 'critical';
  }

  return {
    value: rounded,
    formattedValue: rounded.toFixed(1),
    unit: 'kg/m²',
    interpretation,
    riskLevel,
    secondaryValues: [
      { label: 'Rango de peso normal para esta talla', value: `${(18.5 * heightM * heightM).toFixed(1)} - ${(24.9 * heightM * heightM).toFixed(1)}`, unit: 'kg' }
    ]
  };
}

export function calculateIdealBodyWeight(heightCm: number, sex: 'male' | 'female', actualWeightKg?: number): CalculationResult {
  if (!Number.isFinite(heightCm) || heightCm < 152.4 || heightCm > 250 || !isSex(sex) || (actualWeightKg !== undefined && (!positiveFinite(actualWeightKg)||actualWeightKg>1000))) {
    return invalid('Devine, Robinson, Hamwi y Miller: aplicar solo con talla de al menos 152.4 cm y sexo de ecuación válido.');
  }
  const heightInches = heightCm / 2.54;
  const inchesOver5Ft = Math.max(0, heightInches - 60);

  // Devine formula (1974)
  const devine = sex === 'male' ? 50 + 2.3 * inchesOver5Ft : 45.5 + 2.3 * inchesOver5Ft;
  // Robinson formula (1983)
  const robinson = sex === 'male' ? 52 + 1.9 * inchesOver5Ft : 49 + 1.7 * inchesOver5Ft;
  // Hamwi formula (1964)
  const hamwi = sex === 'male' ? 48 + 2.7 * inchesOver5Ft : 45.5 + 2.2 * inchesOver5Ft;
  // Miller formula (1983)
  const miller = sex === 'male' ? 56.2 + 1.41 * inchesOver5Ft : 53.1 + 1.36 * inchesOver5Ft;

  const secondary: { label: string; value: string | number; unit?: string }[] = [
    { label: 'Fórmula de Robinson', value: robinson.toFixed(1), unit: 'kg' },
    { label: 'Fórmula de Hamwi', value: hamwi.toFixed(1), unit: 'kg' },
    { label: 'Fórmula de Miller', value: miller.toFixed(1), unit: 'kg' },
  ];

  if (actualWeightKg && actualWeightKg > 0) {
    // Adjusted Body Weight for obesity: IBW + 0.4 * (Actual - IBW)
    const adjWeight = devine + 0.4 * Math.max(0, actualWeightKg - devine);
    secondary.unshift({ label: 'Peso Corporal Ajustado (ABW)', value: adjWeight.toFixed(1), unit: 'kg' });
  }

  return {
    value: Math.round(devine * 10) / 10,
    formattedValue: devine.toFixed(1),
    unit: 'kg',
    interpretation: `Peso Ideal según Devine (${sex === 'male' ? 'Hombre' : 'Mujer'})`,
    riskLevel: 'normal',
    secondaryValues: secondary
  };
}

export function calculateBSA(weightKg: number, heightCm: number): CalculationResult {
  if (!positiveFinite(weightKg) || !positiveFinite(heightCm) || weightKg>1000 || heightCm>300) {
    return invalid('Peso/talla no finitos o fuera de rango para superficie corporal');
  }
  // Mosteller formula: sqrt((height * weight)/3600)
  const mosteller = Math.sqrt((heightCm * weightKg) / 3600);
  // DuBois & DuBois: 0.007184 * weight^0.425 * height^0.725
  const dubois = 0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
  // Haycock: 0.024265 * weight^0.5378 * height^0.3964
  const haycock = 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);

  return {
    value: Math.round(mosteller * 100) / 100,
    formattedValue: mosteller.toFixed(2),
    unit: 'm²',
    interpretation: 'Superficie Corporal (Fórmula de Mosteller estándar)',
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'DuBois & DuBois', value: dubois.toFixed(2), unit: 'm²' },
      { label: 'Haycock (pediátrico/adulto)', value: haycock.toFixed(2), unit: 'm²' }
    ]
  };
}

export function calculateEnergyExpenditure(
  weightKg: number,
  heightCm: number,
  ageYears: number,
  sex: 'male' | 'female',
  activityFactor: number = 1.2
): CalculationResult {
  if (!positiveFinite(weightKg) || !positiveFinite(heightCm) || !Number.isFinite(ageYears) || ageYears<18 || ageYears>120 || weightKg>500 || heightCm<100 || heightCm>250 || !isSex(sex) || !Number.isFinite(activityFactor) || activityFactor<1 || activityFactor>3) {
    return invalid('Mifflin–St Jeor: introduzca parámetros plausibles de una persona adulta y factor de actividad 1 a 3.');
  }
  // Mifflin-St Jeor:
  // Male: 10*W + 6.25*H - 5*Age + 5
  // Female: 10*W + 6.25*H - 5*Age - 161
  const mifflin = sex === 'male'
    ? 10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161;

  // Harris-Benedict revised (Roza & Shizgal 1984):
  // Male: 88.362 + (13.397 x W) + (4.799 x H) - (5.677 x A)
  // Female: 447.593 + (9.247 x W) + (3.098 x H) - (4.330 x A)
  const harris = sex === 'male'
    ? 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * ageYears
    : 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.330 * ageYears;

  const tdee = mifflin * activityFactor;

  return {
    value: Math.round(mifflin),
    formattedValue: Math.round(mifflin).toLocaleString(),
    unit: 'kcal/día',
    interpretation: 'Gasto Energético Basal (TMB - Mifflin-St Jeor)',
    riskLevel: 'normal',
    secondaryValues: [
      { label: 'Gasto Energético Total (TDEE estimado)', value: Math.round(tdee).toLocaleString(), unit: 'kcal/día' },
      { label: 'Fórmula Harris-Benedict', value: Math.round(harris).toLocaleString(), unit: 'kcal/día' },
      { label: 'Limitación', value: 'Estimación poblacional, no recomendación dietética individual; no sustituye valoración nutricional.' }
    ]
  };
}

export function calculateWaistToHipRatio(waistCm: number, hipCm: number, sex: 'male' | 'female'): CalculationResult {
  if (!positiveFinite(waistCm) || !positiveFinite(hipCm) || waistCm>300 || hipCm>300 || !isSex(sex)) {
    return invalid('Cintura, cadera o sexo fuera de rango o no finitos.');
  }
  const ratio = waistCm / hipCm;
  const rounded = Math.round(ratio * 100) / 100;

  const isHigh = sex === 'male' ? ratio >= 0.90 : ratio >= 0.85;

  return {
    value: rounded,
    formattedValue: rounded.toFixed(2),
    interpretation: isHigh ? 'Riesgo cardiometabólico elevado (Distribución androide)' : 'Riesgo cardiometabólico bajo/normal',
    riskLevel: isHigh ? 'high' : 'normal'
  };
}

export const calculateBMRandTDEE = calculateEnergyExpenditure;

