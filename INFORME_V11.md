# Auditoría técnica V11 — nefrología

## Pruebas ejecutadas
- Node.js 22 con eliminación experimental de tipos TypeScript: 10 aserciones numéricas y de entradas inválidas, aprobadas.
- Incluye Cockcroft-Gault (ambos sexos), CKD-EPI 2021 (resultado positivo), Bedside Schwartz, FENa, FEUrea y déficit de agua libre.
- Estas son pruebas unitarias básicas, NO validación clínica integral ni pruebas de interfaz.

## Limitación de compilación
- No fue posible instalar dependencias en modo offline (ENOTCACHED @google/genai). No se verificaron `npm run lint` ni `npm run build`.

## Hallazgos por corregir antes de publicación
1. `calculateCKDEPI2021`: no verifica finitud de NaN/Infinity; puede devolver NaN.
2. `calculateSchwartzPediatric` y `calculateBedsideSchwartz`: funciones parcialmente redundantes con interpretaciones diferentes; revisar población y evitar diagnóstico por eGFR aislada.
3. `calculateFENa` y `calculateFEUrea`: validación insuficiente de negativos, NaN e infinitos; interpretación categórica requiere contexto (diuréticos, enfermedad renal crónica, sepsis, etc.).
4. `calculateFreeWaterDeficit`: no valida todos los parámetros ni los límites del sodio objetivo; advertencia de velocidad de corrección debe revisarse por contexto clínico y cronicidad.
5. `calculateCockcroftGault`: verificar selección de peso y consideraciones de masa muscular/obesidad antes de usos farmacológicos.
6. No hay pruebas end-to-end ni revisión independiente de las fuentes científicas.

## Cambios en V11
- Se cambió el import de `CalculationResult` a `import type` (sin modificar la lógica clínica).
- Se añadió `tests/renal-node-v11.mjs` ejecutable sin dependencias con `node --experimental-strip-types tests/renal-node-v11.mjs` en Node 22.
- Se conservaron todos los archivos del V10.
