# All Medical Tools Ultimate V27 — Ronda de las 96 herramientas pendientes

**Fecha:** 10 octubre 2026 (continuación). **Base:** ZIP V27 de 439 motores.

## Resumen comprobado

- Herramientas registradas: **800** (rutas auditadas).
- Motores V27 ejecutables: **454** (antes 439): **15 rutas nuevas**.
- Componentes antiguos React conectados: **265**; NO validados clínicamente por esta ronda.
- Fichas sin motor específico: **81** (antes 96).
- Motores nuevos autónomos o de puntuación con criterios publicados: **8**, que incluyen Finnegan, y módulos de suma de instrumentos ya administrados: **7** (ver tabla).
- Aprobaciones clínicas individuales: **0**; páginas indexables aprobadas: **0**.

**No se ha logrado la meta de 50 motores nuevos.** Las 81 fichas restantes requieren fuentes técnicas, tablas, controles farmacológicos, validación de versiones o permisos; no se transformaron en cálculos artificiales ni se declararon terminadas.

## Motores integrados y alcance

| Motor | Tipo | Alcance y fuente |
|---|---|---|
| `modelo-minipiers-preeclampsia` | Modelo predictivo específico | Logit original miniPIERS 2014; población y unidades restringidas. https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1001589 |
| `modelo-fullpiers-preeclampsia` | Modelo predictivo específico | Ecuación original fullPIERS, interacciones y SpO2 medida; no imputa faltantes. https://pmc.ncbi.nlm.nih.gov/articles/PMC7643272/ |
| `adrenalina-rcp-pediatrica` | Cálculo de referencia de urgencia | PALS 2025 IV/IO 0,01 mg/kg, tope 1 mg y presentación 0,1 mg/mL; NO neonatal. https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-CA-250123.pdf?sc_lang=es |
| `azul-metileno-metahemoglobinemia` | Cálculo farmacológico restringido | Ficha 1 mg/kg y presentación 5 mg/mL, con bloqueos G6PD e interacciones. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eb87d31c-3a8e-4089-9693-20bc17279650 |
| `dosis-factor-viii-ix-hemofilia` | Cálculo farmacológico restringido | Solo Novoeight FVIII o BeneFIX FIX (coeficientes distintos por edad); otras marcas NO. https://www.fda.gov/media/119099/download y https://www.pfizermedical.com/benefix/dosage-admin |
| `requerimientos-electrolitos-pediatricos` | Cálculo descriptivo | Holliday-Segar: volumen teórico y aporte Na/K de solución YA definida. No prescribe requerimientos individualizados. https://www.nice.org.uk/guidance/ng29/chapter/recommendations |
| `score-finnegan-abstinencia-neonatal` | Puntuación clínica con tabla pública | 21 signos con su ponderación original; no recomienda tratamiento. https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2764196 |
| `equivalencia-benzodiacepinas-diazepam` | Comparación orientativa | NHS SPS oral, aproximaciones explícitas; bloquea cambio terapéutico automático. https://sps.nhs.uk/articles/oral-benzodiazepines-and-choosing-equivalent-doses/ |
| `glasgow-benefit-score-audifonos` | Solo puntuación externa | Media de 18 respuestas PRECODIFICADAS; debe disponer del formulario auténtico, no reproducido. https://pmc.ncbi.nlm.nih.gov/articles/PMC10092363/ |
| `score-clarke-hipoglucemia-no-percibida` | Solo puntuación externa | 7 componentes A/R obtenidos del instrumento oficial de 8 preguntas. https://pmc.ncbi.nlm.nih.gov/articles/PMC7336879/ |
| `escala-panss-esquizofrenia-resumen` | Solo puntuación externa | Suma 7+7+16 dominios evaluados. No reproduce los ítems originales. https://www.accessdata.fda.gov/drugsatfda_docs/nda/2013/202971Orig1s000Lbl.pdf |
| `escala-ansiedad-social-liebowitz-lsas` | Solo puntuación externa | 24 pares miedo/evitación previamente codificados. https://pmc.ncbi.nlm.nih.gov/articles/PMC6733666/ |
| `escala-dts-estres-postraumatico` | Solo puntuación externa | 17 puntuaciones dobles de la escala original DSM-IV. https://pmc.ncbi.nlm.nih.gov/articles/PMC5399537/ |
| `escala-impulsividad-barratt-bis11` | Solo puntuación externa | 30 respuestas BIS-11, inversión selectiva documentada; NO BIS-11A. https://www.impulsivity.org/bis-11/bis-11-administration-and-scoring/ |
| `mmse-folstein-cognitivo` | Solo puntuación externa | Suma de seis dominios preevaluados mediante MMSE legítimo. No distribuye material sujeto a licencia. |

## Verificación técnica realmente ejecutada

| Comando | Resultado |
|---|---|
| `npm run verify:staging` | **EXIT 0**, incluidas pruebas BA nuevas y regresiones disponibles. |
| `npm run test:v27-current` | **508/508** pruebas aprobadas, antes de la corrección final de BeneFIX; las 11 pruebas específicas se repitieron tras el cambio. |
| `npm run test:verified96` | **11/11** pruebas específicas aprobadas, más comprobaciones por cada campo y todos los motores nuevos. |
| `npm run audit:routing` | **800 rutas, 454 V27, 265 heredadas, 81 genéricas**. |
| `npm run audit:engines` | **454 motores**, 0 errores de esquema, 2492 controles de entrada inválida rechazados antes del ajuste final de BeneFIX; auditoría ulterior puede aumentar esta cifra. |
| `npm run audit:imports` | 317 importaciones relativas, 0 errores. |
| `npm run audit:syntax` | 173 archivos TS/TSX, 0 errores sintácticos. |
| `npm run audit:release` | **EXIT 0**; 0 aprobaciones clínicas/indexables. |
| `npm run build` | **FALLÓ (código 127): vite: not found**; no hay Vite compilado certificado. |
| `npm run lint` | **Interrumpido por tiempo del entorno**, no declarar aprobado. |

**Interpretación:** La suma de pruebas no demuestra fiabilidad clínica, y el lint completo y render final no están certificados.

## 81 pendientes por categoría (clasificación del inventario)

- criterio_complejo: **11**
- datos_externos_modelo: **24**
- dosificacion_y_medicacion: **21**
- formularios_y_escalas: **20**
- investigacion_pendiente: **5**

Las causas específicas de cada ruta están en `INVENTARIO_V27_81_MOTORES_PENDIENTES.csv` y `src/data/pendingEngineReasons.json`. Los módulos nuevos permanecen sin certificación médica independiente, sin aprobación editorial y sin indexación. No se ha publicado ni desplegado la web.

## Cambios preservados

- `src/calculators/recoveredV27BA.ts`: 15 motores con controles, fuentes y limitaciones.
- `src/calculators/expandedV27.ts`: importación, registro y dispatcher.
- `scripts/audit-render-routing.mjs`: auditoría reconoce BA.
- `tests/recovered-v27-ba-verified.test.mjs`: pruebas de referencia y entradas inválidas.
- `tests/v27-pending-blockers.test.mjs`: inventario actualizado 81.
- `src/data/implementationCoverage.json`: manifiesto generado y sincronizado.
- `src/data/pendingEngineReasons.json`: 81 bloqueos restantes.
- `package.json`: script `test:verified96` integrado a verificación staging.
- `REGISTRO_V27_RONDA_96.csv` e `INVENTARIO_V27_81_MOTORES_PENDIENTES.csv`.

## Bloqueos antes de publicación

1. Falta instalación de dependencias npm, build Vite, lint completo y revisión visual móvil/escritorio.
2. Falta revisión médica independiente, farmacológica, editorial y de seguridad de cada motor.
3. Verificar permisos de cuestionarios: los siete módulos de puntuación externa no proporcionan ni autorizan los cuestionarios originales.
4. Comprobar validez externa, variables, calibración y vigencia de miniPIERS/fullPIERS; nunca usar para decisiones automáticas de ingreso/parto.
5. Mantener `noindex` y controles de publicación clínica por ruta; no habilitar 800 indexables por inventario solamente.
