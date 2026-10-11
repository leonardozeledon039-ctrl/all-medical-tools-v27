# All Medical Tools V27 — Ronda BC (78 pendientes iniciales)

## Alcance y recuento reproducible

- Base: archivo `All_Medical_Tools_Ultimate_V27_457_motores_78_pendientes.zip`, extraído sin reconstruir el sitio.
- Registro: **800 herramientas**, **461 motores V27 conectados**, **265 componentes React heredados conectados pero no auditados clínicamente** y **74 rutas sin motor específico**.
- En esta ronda se han incorporado **4** calculadoras/motores contextualizados; 74 no se declaran operativas.
- **No** se han aprobado rutas para indexación clínica. Las 74 fichas sin motor permanecen identificadas como bloqueadas. Los cuatro motores nuevos, aunque conectados, tampoco tienen aprobación clínica independiente.

## Cuatro rutas conectadas y alcance EXACTO

| Ruta | Algoritmo | Límite clave | Referencia |
|---|---|---|---|
| `score-cas-asma-pediatrico` | **Clinical Asthma Score de Parkin (1996)**, cinco signos de 0–2; total de 0 a 10; frecuencia respiratoria <40 / 40–60 / >60 | Solo 1–5 años, reposo sin llanto; no prescribe tratamiento | https://pmc.ncbi.nlm.nih.gov/articles/PMC5425314/ |
| `sindrome-neuroleptico-maligno-gravedad` | **Criterios de Levenson (1985)**: 3 mayores o 2 mayores y 4 menores | Es patrón diagnóstico histórico **NO puntaje de gravedad**, no descarta SNM si negativo | https://pmc.ncbi.nlm.nih.gov/articles/PMC3526146/ |
| `dosis-levotiroxina-peso-etiologia` | **1,6 µg/kg/día**, cálculo teórico de reemplazo completo en población adulta estrechamente acotada | Se rechazan cardiopatía/riesgo de FA, gestación, hipotiroidismo prolongado, edades fuera 18–59; no prescribe dosis | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e1b322a6-9161-45b9-bf77-3c44502d5efd |
| `toxicidad-anfotericina-b` | **Vigilancia de creatinina usando KDIGO 2012**, ratio basal y aumento ≥0,3 en 48 h | No es escala de toxicidad específica ni prueba de causalidad; faltan diuresis y otras toxicidades | https://pmc.ncbi.nlm.nih.gov/articles/PMC4089595/ |

Se muestran advertencias de exclusión dentro de cada interfaz. La presencia de pruebas numéricas **no** acredita validación profesional ni permite uso como instrumento para decisiones clínicas.

## Pruebas EJECUTADAS

| Prueba | Resultado observado |
|---|---|
| Auditoría de AST + motor ejecutable | 800 rutas; 461 V27; 265 React; 74 bloqueadas, sin duplicados reportados |
| Batería `npm run test:v27-current` | **521/521** aprobadas |
| Nuevas regresiones `npm run test:v27-bc` | **6/6** aprobadas |
| Pruebas de seguridad/visibilidad seleccionadas | **37/37** aprobadas |
| Auditoría de esquema y rechazo NaN | **461 motores; 2.581 rechazos; 0 errores** |
| `npm run audit:imports` | **321 importaciones relativas** resueltas, cero errores |
| `npm run audit:syntax` | **175 archivos** sintácticamente correctos |
| `npm run lint` | **No aprobada**: dependencias y tipos ausentes (`node_modules`) |
| `npm test` | **No aprobada**: falta `tsx` instalado |
| `npm run build` | **No aprobada**: `vite: not found` |
| `node scripts/preflight-beta.mjs` | **No aprobada**: faltan los HTML generados en `dist` porque Vite no pudo compilar |

## Pendientes por grupo

- datos_externos_modelo: **23**
- dosificacion_y_medicacion: **20**
- formularios_y_escalas: **19**
- criterio_complejo: **8**
- investigacion_pendiente: **4**

## Riesgos y bloqueos explícitos

- Modelos con cálculos externos protegidos o coeficientes incompletos: FRAX, Vienna VPM recalibrado, curvas/nomogramas pediátricos, cálculo de lente intraocular, entre otros. No se inventaron coeficientes.
- Cuestionarios clínicos con licencia/edición restringida: MoCA, CDR, BDI-II, IKDC, KSS y otros. No se copian sus ítems sin permisos.
- Protocolos terapéuticos de alto riesgo: trombólisis/reanimación, organofosforados, insulina, anestésicos y antídotos requieren normas oficiales vigentes y revisión farmacológica específica; no se generaron reglas universales.
- Las reglas de paro cardiaco ACLS 2025 remiten a los algoritmos originales de la American Heart Association y no se suplantan con árboles incompletos.
- El nomograma Done para salicilatos, corrección de PIO por paquimetría y razón aislada insulina/glucosa no deben ofrecer predicciones clínicas basadas en fórmulas universales.
- La imposibilidad de acceder al registro de npm en este entorno impide certificar compilación y lint. No deben publicarse fichas clínicas para uso profesional hasta obtener revisiones independientes y certificar build.

## Archivos de esta ronda

- `src/calculators/recoveredV27BC.ts` — motor concreto y validaciones.
- `src/calculators/expandedV27.ts` — registro y dispatcher.
- `tests/recovered-v27-bc.test.mjs` — regresión con resultados conocidos y límites.
- `scripts/audit-render-routing.mjs` — reconocimiento estático BC.
- `src/data/pendingEngineReasons.json` — 74 bloqueos y referencias más específicas.
- `src/data/implementationCoverage.json` — disponibilidad sincronizada.
- `tests/v27-pending-blockers.test.mjs` — cobertura y estados actualizados.
- `package.json` — prueba `test:v27-bc` incorporada a `verify:staging`.
- `INVENTARIO_V27_74_MOTORES_PENDIENTES_VERIFICADO.csv` — detalle individual de 74 fichas restantes.

**Estado de publicación:** No apta todavía para publicación clínica. No se ha modificado GitHub, Google Search Console ni el dominio del usuario.
