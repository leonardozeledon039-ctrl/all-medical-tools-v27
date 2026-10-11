import { CalculationResult } from '../types';

export interface ABGInputs {
  ph: number;
  paco2: number;
  hco3: number;
  pao2?: number;
  fio2Fraction?: number; // default 0.21
  fio2?: number;
  sodium?: number;
  na?: number;
  chloride?: number;
  cl?: number;
  albuminGdl?: number;
  albumin?: number;
}

export interface GasometryAnalysis {
  primaryDisorder: string;
  compensationStatus: string;
  mixedDisorderAnalysis: string[];
  anionGapAnalysis?: string;
  oxygenationAnalysis?: string;
  warnings: string[];
  recommendations: string[];
}

export function analyzeArterialBloodGas(inputs: ABGInputs): CalculationResult {
  const { ph, paco2, hco3 } = inputs;
  const sodiumVal = inputs.sodium ?? inputs.na;
  const chlorideVal = inputs.chloride ?? inputs.cl;
  const albuminVal = inputs.albuminGdl ?? inputs.albumin;
  const fio2Val = inputs.fio2Fraction ?? inputs.fio2 ?? 0.21;
  if (!ph || !paco2 || !hco3 || ph <= 0 || paco2 <= 0 || hco3 <= 0) {
    return { value: 0, formattedValue: '--', interpretation: 'Ingrese pH, PaCO₂ y HCO₃⁻ para iniciar el análisis gasométrico' };
  }

  const notes: string[] = [];
  const secondary: { label: string; value: string | number; unit?: string }[] = [];
  let riskLevel: CalculationResult['riskLevel'] = 'normal';

  // 1. Primary Acid-Base Status
  const isAcidemia = ph < 7.35;
  const isAlkalemia = ph > 7.45;
  const isNormalPH = !isAcidemia && !isAlkalemia;

  let primary = 'Estado ácido-base normal';

  if (isAcidemia) {
    riskLevel = ph < 7.20 ? 'critical' : 'high';
    if (paco2 > 45 && hco3 < 22) {
      primary = 'Acidosis Mixta (Acidosis Metabólica + Acidosis Respiratoria combinadas)';
    } else if (hco3 < 22) {
      primary = 'Acidosis Metabólica Primaria';
    } else if (paco2 > 45) {
      primary = 'Acidosis Respiratoria Primaria';
    } else {
      primary = 'Acidosis (Compensación o trastorno atípico)';
    }
  } else if (isAlkalemia) {
    riskLevel = ph > 7.55 ? 'critical' : 'high';
    if (paco2 < 35 && hco3 > 26) {
      primary = 'Alcalosis Mixta (Alcalosis Metabólica + Alcalosis Respiratoria combinadas)';
    } else if (hco3 > 26) {
      primary = 'Alcalosis Metabólica Primaria';
    } else if (paco2 < 35) {
      primary = 'Alcalosis Respiratoria Primaria';
    } else {
      primary = 'Alcalosis (Compensación o trastorno atípico)';
    }
  } else {
    // Normal pH (7.35 - 7.45) but check if both paco2 and hco3 are abnormal -> mixed compensation
    if (paco2 > 45 && hco3 > 26) {
      primary = 'Trastorno Mixto Compensado (Acidosis respiratoria crónica vs Alcalosis metabólica)';
      riskLevel = 'moderate';
    } else if (paco2 < 35 && hco3 < 22) {
      primary = 'Trastorno Mixto Compensado (Acidosis metabólica vs Alcalosis respiratoria)';
      riskLevel = 'moderate';
    }
  }

  // 2. Expected Compensation formulas
  if (primary.includes('Acidosis Metabólica')) {
    // Winter's Formula: Expected PaCO2 = 1.5 * HCO3 + 8 ± 2
    const winterExpected = 1.5 * hco3 + 8;
    const minWinter = winterExpected - 2;
    const maxWinter = winterExpected + 2;

    secondary.push({ label: 'PaCO₂ esperada (Fórmula de Winter)', value: `${minWinter.toFixed(1)} - ${maxWinter.toFixed(1)} mmHg` });

    if (paco2 > maxWinter) {
      notes.push(`PaCO₂ medida (${paco2} mmHg) es MAYOR a la esperada por Winter (${maxWinter.toFixed(1)}): Existe una ACIDOSIS RESPIRATORIA CONCOMITANTE (Falla ventilatoria / Fatiga muscular).`);
      riskLevel = 'critical';
    } else if (paco2 < minWinter) {
      notes.push(`PaCO₂ medida (${paco2} mmHg) es MENOR a la esperada por Winter (${minWinter.toFixed(1)}): Existe una ALCALOSIS RESPIRATORIA CONCOMITANTE (Hiperventilación central o reactiva).`);
    } else {
      notes.push('Compensación respiratoria adecuada: La PaCO₂ se encuentra en el rango predicho por la fórmula de Winter.');
    }
  } else if (primary.includes('Alcalosis Metabólica')) {
    // Expected PaCO2 = 0.7 * HCO3 + 20 ± 5  (or 0.7 * deltaHCO3 + 40)
    const expPaCO2 = 0.7 * hco3 + 20;
    secondary.push({ label: 'PaCO₂ esperada en Alcalosis Metabólica', value: `${(expPaCO2 - 2).toFixed(1)} - ${(expPaCO2 + 2).toFixed(1)} mmHg` });
    if (paco2 > expPaCO2 + 3) {
      notes.push('PaCO₂ superior a la esperada: Acidosis respiratoria sobreañadida.');
    } else if (paco2 < expPaCO2 - 3) {
      notes.push('PaCO₂ inferior a la esperada: Alcalosis respiratoria sobreañadida.');
    } else {
      notes.push('Compensación respiratoria esperada para alcalosis metabólica.');
    }
  } else if (primary.includes('Acidosis Respiratoria')) {
    // Acute: Delta HCO3 = 1 mEq/L per 10 mmHg delta PaCO2
    // Chronic: Delta HCO3 = 3.5 mEq/L per 10 mmHg delta PaCO2
    const deltaPaCO2 = paco2 - 40;
    const expAcuteHCO3 = 24 + (deltaPaCO2 / 10) * 1;
    const expChronicHCO3 = 24 + (deltaPaCO2 / 10) * 3.5;
    secondary.push({ label: 'HCO₃⁻ esperado Agudo', value: `${expAcuteHCO3.toFixed(1)} mEq/L` });
    secondary.push({ label: 'HCO₃⁻ esperado Crónico', value: `${expChronicHCO3.toFixed(1)} mEq/L` });
  } else if (primary.includes('Alcalosis Respiratoria')) {
    // Acute: Delta HCO3 = 2 mEq/L per 10 mmHg drop in PaCO2
    // Chronic: Delta HCO3 = 4-5 mEq/L per 10 mmHg drop in PaCO2
    const dropPaCO2 = 40 - paco2;
    const expAcuteHCO3 = 24 - (dropPaCO2 / 10) * 2;
    const expChronicHCO3 = 24 - (dropPaCO2 / 10) * 4.5;
    secondary.push({ label: 'HCO₃⁻ esperado Agudo', value: `${expAcuteHCO3.toFixed(1)} mEq/L` });
    secondary.push({ label: 'HCO₃⁻ esperado Crónico', value: `${expChronicHCO3.toFixed(1)} mEq/L` });
  }

  // 3. Anion Gap & Delta Ratio (if electrolytes provided)
  if (sodiumVal && chlorideVal) {
    const rawAG = sodiumVal - (chlorideVal + hco3);
    let finalAG = rawAG;
    if (albuminVal && albuminVal > 0) {
      finalAG = rawAG + 2.5 * (4.0 - albuminVal);
      secondary.push({ label: 'Anion Gap Corregido por Albúmina', value: `${finalAG.toFixed(1)} mEq/L` });
    } else {
      secondary.push({ label: 'Anion Gap Calculado', value: `${rawAG.toFixed(1)} mEq/L` });
    }

    if (finalAG > 12) {
      notes.push(`Anion Gap ELEVADO (${finalAG.toFixed(1)} mEq/L): Indica presencia de ácidos no medidos (Cetoacidosis, Acidosis Láctica, Uremia, Tóxicos: Metanol/Etilenglicol/Salicilatos).`);
      
      // Delta Ratio = (AG_calc - 12) / (24 - HCO3)
      const deltaAG = finalAG - 12;
      const deltaHCO3 = 24 - hco3;
      if (deltaHCO3 > 0) {
        const deltaRatio = deltaAG / deltaHCO3;
        secondary.push({ label: 'Delta Ratio (ΔAG / ΔHCO₃⁻)', value: deltaRatio.toFixed(2) });

        if (deltaRatio < 0.8) {
          notes.push(`Delta Ratio < 0.8 (${deltaRatio.toFixed(2)}): Indica ACIDOSIS METABÓLICA MIXTA (HAGMA + Acidosis metabólica hiperclorémica / de Anion Gap normal concomitante como diarrea o ATR).`);
        } else if (deltaRatio >= 0.8 && deltaRatio <= 2.0) {
          notes.push(`Delta Ratio 0.8 - 2.0 (${deltaRatio.toFixed(2)}): Típico de HAGMA pura no complicada.`);
        } else if (deltaRatio > 2.0) {
          notes.push(`Delta Ratio > 2.0 (${deltaRatio.toFixed(2)}): Indica ALCALOSIS METABÓLICA CONCOMITANTE o retención de bicarbonato previa (EPOC, vómitos, uso de diuréticos).`);
        }
      }
    }
  }

  // 4. Oxygenation / PaO2/FiO2 ratio
  if (inputs.pao2 && inputs.pao2 > 0) {
    const pfRatio = inputs.pao2 / fio2Val;
    secondary.push({ label: 'Relación PaO₂ / FiO₂ (Índice de Kirby)', value: `${Math.round(pfRatio)} mmHg` });

    if (pfRatio <= 100) {
      notes.push(`Relación P/F ≤ 100 (${Math.round(pfRatio)}): SDRA Severo (Criterios de Berlín).`);
      riskLevel = 'critical';
    } else if (pfRatio <= 200) {
      notes.push(`Relación P/F 101 - 200 (${Math.round(pfRatio)}): SDRA Moderado.`);
      riskLevel = 'high';
    } else if (pfRatio <= 300) {
      notes.push(`Relación P/F 201 - 300 (${Math.round(pfRatio)}): SDRA Leve / Hipoxemia significativa.`);
      riskLevel = 'moderate';
    }
  }

  return {
    value: ph,
    formattedValue: `pH ${ph.toFixed(2)} | PaCO₂ ${paco2} | HCO₃⁻ ${hco3}`,
    interpretation: primary,
    riskLevel,
    secondaryValues: secondary,
    clinicalNotes: notes.length > 0 ? notes : undefined
  };
}

export const analyzeGasometry = analyzeArterialBloodGas;

