/** Herramientas aritméticas de nefrología. No emiten diagnósticos. */
const valid = (...values: number[]) => values.every(Number.isFinite);
export function urine24h(volumeMl: number, durationHours: number) {
  if (!valid(volumeMl,durationHours) || volumeMl < 0 || durationHours <= 0) return null;
  const estimate = volumeMl * 24 / durationHours;
  return Number.isFinite(estimate) ? estimate : null;
}
export function cumulativeFluidBalance(periods: { intake: number; output: number }[]) {
  if (!periods.length || periods.some(p => !valid(p.intake,p.output) || p.intake < 0 || p.output < 0)) return null;
  const result = periods.reduce((s,p)=>s+p.intake-p.output,0);
  return Number.isFinite(result) ? result : null;
}
export function urineAnionGap(urineNa: number, urineK: number, urineCl: number) {
  if (!valid(urineNa,urineK,urineCl) || Math.min(urineNa,urineK,urineCl)<0) return null;
  const value = urineNa + urineK - urineCl;
  return Number.isFinite(value) ? value : null;
}
export function urineProteinCreatinineRatio(proteinMgDl: number, creatinineMgDl: number) {
  if (!valid(proteinMgDl,creatinineMgDl) || proteinMgDl<0 || creatinineMgDl<=0) return null;
  const value = proteinMgDl / creatinineMgDl * 1000; // mg/g
  return Number.isFinite(value) ? value : null;
}
export function urineAlbuminCreatinineRatio(albuminMgL: number, creatinineMgDl: number) {
  if (!valid(albuminMgL,creatinineMgDl) || albuminMgL<0 || creatinineMgDl<=0) return null;
  const value = albuminMgL / (creatinineMgDl * 0.01); // mg/g: creat mg/dL -> g/L
  return Number.isFinite(value) ? value : null;
}
export function creatininePercentChange(baselineMgDl: number, currentMgDl: number) {
  if (!valid(baselineMgDl,currentMgDl) || baselineMgDl<=0 || currentMgDl<0) return null;
  const value = (currentMgDl-baselineMgDl)/baselineMgDl*100;
  return Number.isFinite(value) ? value : null;
}
