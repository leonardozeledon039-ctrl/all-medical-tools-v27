# V27 — Ronda I, motores específicos adicionales

Fecha: 10 de octubre de 2026.

## Trabajo ejecutado
- Continuación de la versión V27 que ya contenía 168 motores explícitos para las 284 entradas de los lotes 19–30.
- Se incorporaron **4 motores adicionales** en `src/calculators/recoveredV27I.ts` y se conectaron a `expandedV27.ts`:
  1. Índice de riesgo cardíaco Goldman (1977): nueve factores ponderados, 0–53 puntos; versión histórica.
  2. rTOSS (síntomas oculares): tres síntomas puntuados 0–3, total 0–9; se distingue expresamente del TOSS 0–13 de provocación conjuntival.
  3. Estimación del cociente de riesgos a partir de medianas: solo **aproximación teórica con supuestos fuertes**; no es un hazard ratio estimado por Cox.
  4. Comprehensive Complication Index CCI®: pesos Clavien-Dindo, hasta 100, con aviso expreso de **marca/licencias a comprobar** antes de publicación comercial.
- Se añadieron ocho pruebas de regresión en `tests/recovered-v27-i.test.mjs` (8/8 aprobadas).
- Se ajustó la auditoría `scripts/audit-v27-coverage.py` para incluir el nuevo módulo y se regeneraron `reports/v27-coverage.json` y `reports/v27-remaining-batches19-30.csv`.

## Comprobaciones efectuadas
- Catálogo: 800 IDs y 800 slugs únicos.
- Motores explícitos V27 dentro del grupo 19–30: **172/284**.
- Pendientes de motor específico dentro del grupo: **112**.
- `node scripts/test-recovered-v27.mjs`: 244 comprobaciones aprobadas para 114 motores de la ronda previa.
- `node --experimental-strip-types --test tests/recovered-v27-i.test.mjs`: 8/8 aprobadas.
- TypeScript `tsc --noEmit ...` limitado a los motores V27: sin errores.

## Limitaciones materiales
- **No están implementados los 112 motores restantes**: la mayoría requiere protocolos con condicionantes clínicos, criterios de clasificación extensos o material bajo licencia. No se fabricaron respuestas ficticias.
- Los lotes 0–18 siguen sin una auditoría clínica independiente completa.
- No se pudo confirmar `npm run build` completo: esta copia no contiene `node_modules`.
- Las pruebas aritméticas no equivalen a validación clínica independiente. Mantener las herramientas sin revisión fuera de uso clínico e indexación.
- CCI® es marca registrada; verificar derechos de uso comercial con los titulares.

**No publicar esta versión como calculadora médica clínicamente validada.**
