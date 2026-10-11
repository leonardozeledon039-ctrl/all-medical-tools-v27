# Auditoría técnica individual de las 265 herramientas heredadas — V27

**Alcance**: solo 265 rutas `specific-react-component`. Las 472 rutas V27 y las 63 rutas `GENERIC_FALLBACK` se conservan; las 63 no se implementan ni alteran.

**Naturaleza**: inspección estática de código y trazabilidad del motor de cálculo. No constituye revisión clínica independiente, certificado sanitario, auditoría de licencia ni prueba de interfaz en navegador.

## Resultado verificado

- 265/265 rutas con componente React mapeado y archivo fuente identificado. Cero rutas sin componente en este análisis.
- 37 archivos fuente de interfaz implicados; 254 llamadas de cálculo trazadas a funciones backend.
- 261 interfaces siguen conectadas, sin aprobación clínica individual; 4 interfaces se suspenden por aproximaciones de modelos originales.
- 29 rutas priorizadas por potencial impacto clínico para revisión manual; 236 de revisión ordinaria (regla de búsqueda de términos en slug, no estratificación clínica validada).
- 0/265 herramientas clínicamente aprobadas; 0 autorizaciones nuevas de indexación.

## Alertas de inspección (pueden coexistir; NO equivalen a errores clínicos confirmados)

| Señal | Rutas | Qué significa |
|---|---:|---|
| Sin comprobación visible de límites/finitud en la interfaz según patrón | 210 | Revisar validaciones reales en backend y condiciones; una ausencia en JSX no implica ausencia de protección. |
| Conversión de entrada vacía a cero con `parseFloat`/`parseInt` y `|| 0` | 60 | Distinguir entrada ausente de cero válido; comprobar impacto en cada cálculo. |
| Lógica de cálculo en el componente o sin función `calculate/evaluate` rastreada | 10 | Requiere revisión manual de fórmulas integradas. |
| Componente sin campos `<input>`, `<select>` o `<textarea>` detectados | 8 | Puede ser una escala seleccionada por botones; no se considera fallo automático. |
| Función backend declara aproximación explícita | 3 | Compare con algoritmo original antes de utilizar resultados. |
| Modelo clínico suspendido tras encontrar discrepancia material | 4 | Se muestra aviso y no se produce resultado numérico. |

## Problemas de modelo confirmados y mitigados

| Ruta | Evidencia en el código | Acción |
|---|---|---|
| `score2-riesgo-cardiovascular` | `src/calculators/cardiologyBatch1.ts`: fórmula lineal/multiplicadores; el SCORE2 original emplea un modelo recalibrado. | Cálculo suspendido |
| `score2-op-adultos-mayores` | Mismo backend: fórmula simplificada y sin la estructura del modelo SCORE2-OP original. | Cálculo suspendido |
| `precise-dapt-score-sangrado` | `src/calculators/cardiologyBatch2.ts`: comentario *nomogram mathematical approximation*; puntos calculados con coeficientes aproximados. | Cálculo suspendido |
| `score-apache-iv-mortalidad-uci` | `src/calculators/batch6Tools.ts`: comenta *regression model proxy*, con pocos predictores. | Cálculo suspendido |

La barrera reside en `src/components/CalculatorRenderer.tsx` antes de devolver estos componentes, y los motivos están documentados en `src/data/legacyClinicalHolds.json`. Esto **no corrige** las ecuaciones originales; impide la exposición de resultados no sustentados.

## Referencias externas contrastadas para estos cuatro hallazgos

- SCORE2: https://pmc.ncbi.nlm.nih.gov/articles/PMC8248998/
- SCORE2-OP: https://pmc.ncbi.nlm.nih.gov/articles/PMC8248997/
- PRECISE-DAPT: https://pubmed.ncbi.nlm.nih.gov/28290994/
- APACHE IV: https://pubmed.ncbi.nlm.nih.gov/16540951/

## Prioridad alta para revisión clínica individual

| Identificador | Ruta | Archivo de implementación |
|---|---|---|
| `tool-schwartz-pediatric` | `schwartz-pediatrica` | `src/components/calculators/RenalCalculators.tsx` |
| `tool-pediatric-dosing` | `dosis-pediatrica-peso` | `src/components/calculators/SpecialtyCalculatorsExtended.tsx` |
| `tool-dose-by-weight` | `dosis-por-peso` | `src/components/calculators/SpecialtyCalculatorsExtended.tsx` |
| `tool-iv-infusion-rate` | `velocidad-infusion-iv` | `src/components/calculators/SpecialtyCalculatorsExtended.tsx` |
| `tool-amt-672` | `surviving-sepsis-bundle-1-hora` | `src/components/calculators/Batch12SepsisInfectiousCalculators.tsx` |
| `tool-amt-710` | `homa-ir-resistencia-insulina` | `src/components/calculators/Batch14EndocrineMyelomaCalculators.tsx` |
| `tool-amt-745` | `holliday-segar-liquidos-pediatricos` | `src/components/calculators/Batch15EndocrineMetabolismCalculators.tsx` |
| `tool-amt-752` | `score-pram-asma-pediatrico` | `src/components/calculators/Batch16PediatricsEmergencyCalculators.tsx` |
| `tool-amt-756` | `diametro-tubo-endotraqueal-pediatrico` | `src/components/calculators/Batch16PediatricsEmergencyCalculators.tsx` |
| `tool-amt-757` | `energia-desfibrilacion-pediatrica-pals` | `src/components/calculators/Batch16PediatricsEmergencyCalculators.tsx` |
| `tool-amt-773` | `deficit-agua-hipernatremia-pediatrica` | `src/components/calculators/Batch17PediatricsObstetricsCalculators.tsx` |
| `tool-amt-774` | `score-pews-alerta-temprana-pediatrica` | `src/components/calculators/Batch17PediatricsObstetricsCalculators.tsx` |
| `tool-amt-780` | `dosificacion-antitermicos-pediatricos` | `src/components/calculators/Batch17PediatricsObstetricsCalculators.tsx` |
| `tool-amt-806` | `cinetica-beta-hcg-embarazo-ectopico` | `src/components/calculators/Batch18GynecologySurgeryCalculators.tsx` |
| `tool-amt-375` | `score-grace-2-coronario` | `src/components/calculators/CardiologyBatch1Calculators.tsx` |
| `tool-amt-376` | `riesgo-ascvd-10-anos` | `src/components/calculators/CardiologyBatch1Calculators.tsx` |
| `tool-amt-377` | `score2-riesgo-cardiovascular` | `src/components/calculators/CardiologyBatch1CalculatorsExtended.tsx` |
| `tool-amt-378` | `score2-op-adultos-mayores` | `src/components/calculators/CardiologyBatch1CalculatorsExtended.tsx` |
| `tool-amt-385` | `score-maggic-insuficiencia-cardiaca` | `src/components/calculators/CardiologyBatch1CalculatorsExtended.tsx` |
| `tool-amt-407` | `euroscore-ii-cirugia-cardiaca` | `src/components/calculators/CardiologyBatch2Calculators.tsx` |
| `tool-amt-446` | `infusion-salina-hipertonica-3-porciento` | `src/components/calculators/NephroBatch3CalculatorsExtended.tsx` |
| `tool-amt-481` | `indice-oxigenacion-oi-pediatrico` | `src/components/calculators/Batch5PneumoCalculators.tsx` |
| `tool-amt-510` | `score-apache-ii-criticos` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-511` | `score-apache-iv-mortalidad-uci` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-512` | `saps-ii-score-gravedad-uci` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-513` | `saps-3-score-mortalidad-uci` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-518` | `big-score-trauma-pediatrico` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-519` | `sipa-shock-index-pediatrico` | `src/components/calculators/Batch6TraumaCalculators.tsx` |
| `tool-amt-524` | `pecarn-trauma-craneal-pediatrico` | `src/components/calculators/Batch7EmergencyCalculators.tsx` |

## Validaciones técnicas ejecutadas

- Auditor de rutas: 800/800, distribución 472 / 265 / 63 inalterada.
- Importaciones: 326 analizadas, 0 errores.
- Sintaxis: 177 archivos TS/TSX, 0 errores detectados por el auditor.
- Motores V27: 472 registrados; 2.644 comprobaciones de entradas inválidas aprobadas.
- Suite V27: **535/535** pruebas aprobadas.
- Suite seleccionada de rutas y seguridad: **21/21** aprobadas.
- Suite específica de los 265: **4/4** aprobadas.
- Build Vite, navegador, licencias y validación clínica 1:1 **no comprobados** en esta auditoría.

## Entregables y reproducción

- Inventario completo: `reports/AUDITORIA_INDIVIDUAL_265_HEREDADAS.csv` (265 registros) y `.json` (incluye fuentes y alertas).
- Resumen automático: `reports/AUDITORIA_265_RESUMEN.json`.
- Ejecutar: `npm run audit:routing && npm run audit:legacy && npm run test:legacy-265`.
- Workflow CI ampliado para repetir ambas comprobaciones.

## Condición de finalización clínica

Para certificar cualquiera de las 265 rutas aún se requiere: fuente original y versión, ecuación y unidades verificadas, casos independientes normales y límite, fallos de entrada, aplicabilidad de población, licencia de uso, revisión médica y registro de fecha/revisor. Ninguna ficha se ha marcado arbitrariamente como aprobada.
