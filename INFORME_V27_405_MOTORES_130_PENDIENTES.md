# ALL MEDICAL TOOLS ULTIMATE V27 — RONDA DE IMPLEMENTACIÓN (405/130)

**Fecha:** 10 octubre 2026 (la ejecución del entorno puede mostrar 11 octubre UTC).  
**Base:** `All_Medical_Tools_Ultimate_V27_399_motores_136_pendientes.zip`.  
**Dictamen: NO apta para uso clínico, indexación ni lanzamiento público.**

## Resumen verificable

| Control | Antes | Después |
|---|---:|---:|
| Herramientas registradas y rutas únicas | 800 | 800 |
| Motores V27 explícitos en despachador ejecutable | 399 | **405** |
| Componentes React heredados identificados | 265 | **265** (NO revisados clínicamente aquí) |
| Entradas aún sin motor | 136 | **130** |
| Nuevos motores implementados esta ronda | — | **6** |
| Entradas numéricas inválidas rechazadas en auditoría de motores | — | **2049** |
| Casos V27 recuperados aprobados | — | **460/460** |
| Rutas aprobadas clínicamente/indexables | 0 | **0** |

La auditoría distingue presencia de motor de exactitud clínica, y ejecución de pruebas automáticas de validación independiente. El código NO ha sido subido a GitHub ni desplegado.

## Seis motores realmente incorporados y conectados

1. `score-risc-neumonia-pediatrica` — RISC original (2012) para población hospitalizada menor de 24 meses, con dos ramas según estado VIH, edad, tiraje, SpO₂, alimentación, sibilancias y peso Z cuando corresponde. No entrega riesgo individual de muerte. Fuente: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0027793
2. `score-ballard-edad-gestacional` — New Ballard: 12 dominios puntuados según hoja original, suma y edad estimada en semanas, con límites de tabla. Fuente: https://www.ballardscore.com/ScoreSheet/ScoreSheet
3. `criterios-sap-sindrome-antifosfolipido` — clasificación ACR/EULAR 2023: entrada aPL–manifestación ≤3 años, seis dominios clínicos y dos de laboratorio, puntuación independiente ≥3/≥3. No es diagnóstico. Fuente: https://rheumatology.org/api/asset/blt0be481ccff13699a
4. `clasificacion-aast-trauma-hepatico-esplenico` — Organ Injury Scale 2018 para hígado/bazo, grados I–V por lesión registrada, con restricción anatómica y regla de lesiones múltiples. No prescribe tratamiento. Fuentes: https://www.aast.org/resources/trauma-tools/organ-injury-scale.html ; https://sites.uw.edu/eradsite/trauma-radiology-reference-resource/6-abdomen/aast-spleen-injury-scale/ ; https://sites.uw.edu/eradsite/trauma-radiology-reference-resource/6-abdomen/aast-liver-injury-scale/
5. `cied-infection-risk-score` — PADIT 2019 (Birnie), 5 factores y riesgo estratificado histórico, sin atribuir probabilidades individuales. Se utiliza la ponderación descrita en publicación primaria; se detectan diferencias entre reproducciones secundarias. Fuente: https://pubmed.ncbi.nlm.nih.gov/31806127/
6. `score-malinas-parto-inminente` — puntuación de cinco criterios (0–10) y señal de urgencia si >7 o deseo de pujar, tal como documenta SFMU; fuente advierte que NO se ha validado científicamente y no permite demorar traslado. Fuente: https://www.sfmu.org/calculateurs/MALINAS.html

**Archivos de código:** `src/calculators/recoveredV27AV.ts`, integración en `src/calculators/expandedV27.ts`, auditor de rutas actualizado en `scripts/audit-render-routing.mjs`.  
**Regresiones y extremos:** `tests/recovered-v27-av.test.mjs` (10/10 pruebas específicas; incluidos límites, combinaciones erróneas y NaN/Infinity).

## Ejecución técnica REAL

| Comando | Resultado |
|---|---|
| `node scripts/audit-render-routing.mjs` | PASA: 800, 405, 265, 130, sin duplicación |
| `npm run audit:v27` | PASA: 800 IDs y 800 slugs únicos, ninguna ruta V27 fuera de catálogo |
| `npm run audit:imports` / `npm run audit:syntax` | PASAN |
| `npm run audit:engines` | PASA: 405 esquemas; 2049 entradas NaN rechazadas; 0 errores |
| `node --experimental-strip-types --test tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs` | PASA: **460/460** |
| `npm run verify:staging` | PASA las comprobaciones del entorno sin instalación |
| `npm run audit:release` | PASA el inventario; detecta **800 sin aprobación clínica** |
| `npm run test:medical`, `test:legacy-audited`, `test:safety`, `test:routing-identity`, `test:release` | PASAN |
| `npm install --offline --ignore-scripts` | FALLA: `ENOTCACHED` para `@google/genai` |
| `npm run lint` | NO APRUEBA: faltan dependencias y tipos (`vite`, `@types/node`, etc.) |
| `npm test` | NO APRUEBA: falta `tsx`; fallan 21 arranques de pruebas (no 21 afirmaciones clínicas) |
| `npm run build` | NO EJECUTADO COMPLETO: `vite: not found` (salida 127) |
| `npm run preflight:beta` | FALLA: no existe `dist` con las páginas estáticas |
| `npm run preflight:publish` | BLOQUEA CORRECTAMENTE: 8 barreras, incluidas 130 fichas sin motor y 0 aprobaciones |

No se puede certificar compilación, funcionalidad de navegador o alojamiento. `node_modules`, `dist`, claves ni secretos no se incluyen en el ZIP.

## Pendientes: 130 fichas

**No se han implementado los 136 solicitados en su totalidad.** Se implementaron seis casos con reglas públicas y pruebas ejecutadas; 130 continúan sin motor. No se inventaron ecuaciones, dosis, coeficientes de modelos propietarios ni permisos sobre cuestionarios.

El detalle individual está en `reports/V27_130_PENDIENTES_Y_BLOQUEOS.csv`. La categorización de obstáculos es **orientación preliminar** por el nombre de la herramienta; no implica un dictamen legal o médico individual, y no se deben usar esos grupos como sustituto de estudio clínico.

Para convertir los pendientes en motores aprobables se necesita, según el caso: (1) algoritmo o tabla original completa con versión y alcance, (2) permiso de reproducción si el contenido tiene derechos restringidos, (3) dosis/indicaciones según guía y país cuando sean medicamentos, (4) pruebas clínicas independientes de escenarios límite y (5) revisión del producto compilado con dependencias instaladas.

## Protección SEO y publicación

- `noindex` debe continuar para fichas sin evaluación/aprobación. No se añadió ninguna ruta a `scripts/seo-approved-routes.json`.
- Cero revisiones clínicas firmadas, cero páginas declaradas aptas para indexación.
- El dominio `allmedicaltools.com` no fue modificado ni se subió contenido a GitHub.
- `scripts/clinical-approvals.json` debe mantenerse vacío hasta recibir aprobaciones independientes documentadas.
- Los 265 componentes React heredados necesitan revisión de fórmulas, licencias, rangos y referencias; la conexión por React no significa calidad clínica.

**Conclusión:** versión de continuación conservadora, íntegra y descargable para seguir desarrollando; NO una web pública clínicamente validada.
