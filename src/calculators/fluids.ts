/** Cálculos aritméticos de registro hídrico. No establecen diagnóstico. */
export function calculateUrineOutput(volumeMl: number, hours: number, weightKg?: number) {
  if (![volumeMl,hours].every(Number.isFinite) || volumeMl < 0 || hours <= 0 || (weightKg !== undefined && (!Number.isFinite(weightKg) || weightKg <= 0))) return null;
  const mlPerHour = volumeMl / hours;
  const mlKgHour = weightKg === undefined ? null : mlPerHour / weightKg;
  if (!Number.isFinite(mlPerHour) || (mlKgHour !== null && !Number.isFinite(mlKgHour))) return null;
  return { mlPerHour, mlKgHour };
}
export function calculateFluidBalance(intakesMl: number[], outputsMl: number[]) {
  if (![...intakesMl,...outputsMl].every(v => Number.isFinite(v) && v >= 0)) return null;
  const intake = intakesMl.reduce((a,b)=>a+b,0), output = outputsMl.reduce((a,b)=>a+b,0);
  const net = intake - output;
  if (![intake,output,net].every(Number.isFinite)) return null;
  return { intake, output, net };
}
