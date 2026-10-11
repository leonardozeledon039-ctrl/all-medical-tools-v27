# V10 — Corrección renal controlada

- Corregido el orden de argumentos de Cockcroft-Gault en RenalCalculators.tsx.
- Agregada validación de edad/peso/creatinina no finitos o no positivos en Cockcroft-Gault.
- Aclarada interpretación del aclaramiento; no diagnostica ERC por sí solo.
- Agregadas pruebas de regresión en tests/renal-regression.test.ts.
- Ejecutar `npm install`, `npm run lint`, `npm run build` y `npx tsx tests/renal-regression.test.ts` en el proyecto.
- No se han auditado todas las calculadoras ni validado su uso clínico.
