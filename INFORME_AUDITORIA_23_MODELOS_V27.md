# All Medical Tools Ultimate V27 — Auditoría de 23 modelos externos

Fecha: 2026-10-10

## Alcance y resultado

Se recuperó el ZIP de 472 motores y se cotejó el inventario CSV de 63 pendientes. Se identificaron 23 filas `datos_externos_modelo`. Se creó `docs/AUDITORIA_23_MODELOS_EXTERNOS_V27.json` con ID, slug, bloqueo individual, evidencia necesaria, fuente preexistente y flags de aprobación. Se añadió `tests/external-models-manifest.test.mjs`.

**Motores clínicos nuevos: 0.** No se ha obtenido ni verificado en esta ejecución un conjunto completo de coeficientes, tablas y permisos para estos 23. Los 23 siguen bloqueados y con `noindex`. No se ha modificado ninguna fórmula clínica ni la interfaz; se mantienen 472 motores V27, 265 componentes heredados y 63 fichas pendientes, según el inventario de origen.

## Comprobaciones ejecutadas

- `node tests/external-models-manifest.test.mjs`: PASS (23 elementos, unicidad, bloqueos).
- `node scripts/audit-registry.mjs`: sin duplicados detectados por el auditor estático (65 entradas extraídas por su heurística; **no** equivale a un recuento de los 800 registros ni a validación clínica).
- `npm run build`, `npm run lint`, `npm test`: no ejecutados en esta ronda; no se declaran aprobados.

## Riesgos destacados

- FRAX y modelo de Viena: comprobar permiso, versión y parametrización regional.
- AAP 2022 y crecimiento infantil: incorporar tablas completas y control de versiones; sin interpolaciones arbitrarias.
- POPS: permiso comercial antes de reproducir tabla con licencia no comercial.
- Nomograma de Done: no utilizar como predictor operativo de intoxicación.
- Corrección de presión intraocular por paquimetría: no presentar una ecuación universal como fiable.
- Hoffer Q / SRK-T: validar fórmula completa, biometría y constantes específicas.

## Siguiente condición para implementación

Por cada modelo: fuente primaria verificable, datos originales completos, licencia compatible con uso comercial, pruebas contra ejemplos publicados, revisión clínica independiente y build Vite comprobado. El detalle por slug está en `docs/AUDITORIA_23_MODELOS_EXTERNOS_V27.md` y `.json`.
