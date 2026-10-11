# All Medical Tools Ultimate V27 — Ronda BB — 2026-10-10

## Alcance y recuento obtenido del registro ejecutable

- Origen: `All_Medical_Tools_Ultimate_V27_454_motores_81_pendientes.zip`.
- Catálogo: **800 rutas** conservadas.
- **457 motores V27** conectados (454 → 457, +3).
- **265 componentes React heredados** conectados; aún sin revisión clínica completa.
- **78 herramientas sin motor**, documentadas y en modo seguro (81 → 78).
- **Ninguna página aprobada individualmente para indexar**; `noindex` intencional.

## Algoritmos agregados

1. `clasificacion-chicago-motilidad-esofagica` — Reglas de **Chicago 4.0**: umbrales manométricos por fabricante y posición; patrones de acalasia I–III, EGJOO, contractilidad ausente, espasmo distal, hipercontractilidad e IEM. Detecta resultados inconclusos; EGJOO no se convierte en diagnóstico clínico sin síntomas y estudios de soporte. Referencia: https://pmc.ncbi.nlm.nih.gov/articles/PMC8034247/ .
2. `score-caprini-tromboprofilaxis-quirurgica` — **Caprini 2013**: sumas ponderadas de factores clínicos, edad, IMC, cirugía e historia trombótica. Previene combinaciones de cirugía inconsistentes. **No emite una prescripción de tromboprofilaxis**. Comprobar derechos de reutilización y aplicabilidad antes del lanzamiento. Referencia: https://pmc.ncbi.nlm.nih.gov/articles/PMC6714938/ .
3. `score-crash-toxicidad-quimioterapia` — **CRASH original**: componentes hematológico y no hematológico, con MAX2 contabilizado una sola vez. Requiere índice MAX2 calculado externamente para el régimen original y MMSE, MNA e IADL puntuados mediante sus instrumentos oficiales. No prescribe quimioterapia ni sustituye consentimiento o evaluación oncológica. Referencia: https://acsjournals.onlinelibrary.wiley.com/doi/full/10.1002/cncr.26646 .

## Validaciones, automatización y límites

- 7/7 pruebas nuevas de la ronda BB aprobadas después de ajustar casos frontera y valores esperados.
- 515/515 pruebas de la batería `npm run test:v27-current` aprobadas **antes del ajuste final de frontera LDH**; tras dicho ajuste volvieron a pasar 7/7 pruebas específicas BB.
- 5/5 regresiones de antropometría y 4/4 pruebas de seguridad de pendientes aprobadas.
- Auditoría `npm run audit:engines`: **457 motores, 2.551 rechazos NaN verificados, cero errores de esquema**.
- Auditoría de código: **174 archivos de sintaxis**, **319 importaciones relativas**, cero errores detectados.
- Auditoría de rutas ejecutables: 800 total, 457 explícitos, 265 heredados, 78 genéricos, cero motores estáticos falsamente anunciados.
- Prueba estática de SEO: 4/4 aprobadas; rutas no revisadas permanecen con `noindex`.
- `npm run lint`: **NO APROBADO** — no existen `node_modules` ni declaraciones importables de las dependencias instaladas.
- `npm run build`: **NO APROBADO** — `vite: not found` (salida 127). La prueba `preflight:beta` no pasa, entre otros motivos porque falta `dist/` compilado; esto no equivale a un error clínico de motor.
- No hay validación clínica independiente documentada, inspección visual de la app compilada ni revisión jurídica para publicación comercial de escalas.

## Archivos modificados de interés

- `src/calculators/recoveredV27BB.ts` (tres motores).
- `src/calculators/expandedV27.ts` (registro y despachador).
- `scripts/audit-render-routing.mjs` (reconocimiento estático BB).
- `src/data/implementationCoverage.json` y `src/data/pendingEngineReasons.json` (sincronización).
- `tests/recovered-v27-bb.test.mjs`, `tests/v27-pending-blockers.test.mjs` (regresión y coberturas).
- `package.json` (comando `test:v27-bb` e inclusión en verificación).

## Bloqueos concretos

Las **78 herramientas del inventario adjunto** siguen excluidas de cómputo hasta obtener versiones completas, datos originales, licencias y/o revisión especializada. No deben sustituirse por fórmulas aproximadas. Se debe priorizar una instalación reproducible npm y `vite build`, y auditar clínicamente también las 457 V27 + 265 interfaces históricas antes de aprobar páginas individualmente.

**Esta entrega no es apta para decisiones médicas reales ni para lanzamiento clínico/SEO público.**
