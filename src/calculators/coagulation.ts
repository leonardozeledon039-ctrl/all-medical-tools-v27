import { CalculationResult } from '../types';

export interface WellsPEInputs {
  clinicalSignsDVT?: boolean; // 3.0
  peMostLikelyDiagnosis?: boolean; // 3.0
  peMostLikely?: boolean;
  heartRateOver100?: boolean; // 1.5
  immobilizationOrSurgery4Weeks?: boolean; // 1.5
  immobilizationOrSurgery?: boolean;
  priorDVTorPE?: boolean; // 1.5
  previousDVTPE?: boolean;
  hemoptysis?: boolean; // 1.0
  activeMalignancy?: boolean; // 1.0
  malignancy?: boolean;
}

export function calculateWellsPE(inputs: WellsPEInputs): CalculationResult {
  let score = 0;
  if (inputs.clinicalSignsDVT) score += 3.0;
  if (inputs.peMostLikelyDiagnosis || inputs.peMostLikely) score += 3.0;
  if (inputs.heartRateOver100) score += 1.5;
  if (inputs.immobilizationOrSurgery4Weeks || inputs.immobilizationOrSurgery) score += 1.5;
  if (inputs.priorDVTorPE || inputs.previousDVTPE) score += 1.5;
  if (inputs.hemoptysis) score += 1.0;
  if (inputs.activeMalignancy || inputs.malignancy) score += 1.0;





  // Two-tier model: <=4 PE Unlikely, >4 PE Likely
  const isLikely = score > 4.0;

  // Three-tier model: 0-1 Low (3.4%), 2-6 Moderate (27.8%), >6 High (78.4%)
  let threeTierTier = 'Baja probabilidad clínica (0 - 1 pts)';
  let riskLevel: CalculationResult['riskLevel'] = 'low';

  if (score > 6.0) {
    threeTierTier = 'Alta probabilidad clínica (> 6 pts) — Angio-TC pulmonar urgente';
    riskLevel = 'critical';
  } else if (score >= 2.0) {
    threeTierTier = 'Probabilidad clínica intermedia (2 - 6 pts)';
    riskLevel = 'moderate';
  }

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: isLikely
      ? 'TEP PROBABLE (Modelo dicotómico > 4 puntos): Indicado Angio-TC de tórax directamente o Dímero D según protocolo local.'
      : 'TEP IMPROBABLE (Modelo dicotómico ≤ 4 puntos): Se recomienda prueba de Dímero D de alta sensibilidad para descartar TEP.',
    riskLevel: isLikely ? 'high' : 'low',
    secondaryValues: [
      { label: 'Modelo de 3 niveles', value: threeTierTier },
      { label: 'Criterios PERC', value: 'Si el score es 0 y se cumplen todos los criterios PERC, se puede descartar TEP sin solicitar Dímero D' },
      { label: 'Referencia', value: 'Wells PS et al., Thromb Haemost 2000' }
    ]
  };
}

export interface WellsDVTInputs {
  activeCancer: boolean; // 1
  paralysisOrPlasterImmobilization: boolean; // 1
  bedriddenOver3DaysOrMajorSurgery12Weeks: boolean; // 1
  localizedTendernessDeepVenous: boolean; // 1
  entireLegSwollen: boolean; // 1
  calfSwellingOver3cm: boolean; // 1 (measured 10cm below tibial tuberosity)
  pittingEdemaGreaterInSymptomaticLeg: boolean; // 1
  collateralSuperficialVeins: boolean; // 1
  previousDVT: boolean; // 1
  alternativeDiagnosisAtLeastAsLikely: boolean; // -2
}

export function calculateWellsDVT(inputs: WellsDVTInputs): CalculationResult {
  let score = 0;
  if (inputs.activeCancer) score += 1;
  if (inputs.paralysisOrPlasterImmobilization) score += 1;
  if (inputs.bedriddenOver3DaysOrMajorSurgery12Weeks) score += 1;
  if (inputs.localizedTendernessDeepVenous) score += 1;
  if (inputs.entireLegSwollen) score += 1;
  if (inputs.calfSwellingOver3cm) score += 1;
  if (inputs.pittingEdemaGreaterInSymptomaticLeg) score += 1;
  if (inputs.collateralSuperficialVeins) score += 1;
  if (inputs.previousDVT) score += 1;
  if (inputs.alternativeDiagnosisAtLeastAsLikely) score -= 2;

  const isLikely = score >= 2;
  const riskLevel: CalculationResult['riskLevel'] = isLikely ? 'high' : 'low';

  return {
    value: score,
    formattedValue: `${score} puntos`,
    interpretation: isLikely
      ? 'TVP PROBABLE (Score ≥ 2 puntos, prevalencia ~28%): Solicitar Ecografía Doppler venosa de miembros inferiores.'
      : 'TVP IMPROBABLE (Score < 2 puntos, prevalencia ~6%): Solicitar Dímero D de alta sensibilidad para descartar TVP de forma segura.',
    riskLevel,
    secondaryValues: [
      { label: 'Estratificación', value: isLikely ? 'TVP Probable (≥ 2)' : 'TVP Improbable (< 2)' },
      { label: 'Referencia', value: 'Wells PS et al., NEJM 2003' }
    ]
  };
}
