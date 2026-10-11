# ALL MEDICAL TOOLS ULTIMATE V27 — Informe farmacológico

**Fecha:** 10 de octubre de 2026. **Entrega:** continuación sobre ZIP V27 con 423 motores. No reconstrucción.

## Resumen verificable

- Catálogo total: **800** herramientas, **800 ID y slugs únicos** en auditoría de rutas.
- Motores específicos V27 previos: **423**. Nuevos en `recoveredV27AZ.ts`: **16**. Total: **439**.
- Componentes React heredados conectados: **265** (todavía SIN revisión clínica individual).
- Fichas sin motor: antes **112**, ahora **96**. Farmacología: **38 examinadas, 16 conectadas y 22 bloqueadas**.
- Publicación clínica: **0** rutas aprobadas; `noindex` se conserva.

## Motores farmacológicos incorporados (16)

1. `dosificacion-daptomicina-renal`.
2. `aciclovir-dosificacion-encefalitis`.
3. `volumen-transfusion-hematies-pediatrico`.
4. `dosis-total-diaria-insulina-basal-bolo`.
5. `ratio-insulina-carbohidratos-icr`.
6. `factor-sensibilidad-insulina-isf`.
7. `bolo-corrector-insulina`.
8. `acido-folico-preconcepcional-dosis`.
9. `bolo-liquidos-urgencias-pediatrico`.
10. `naloxona-sobredosis-opiaceos`.
11. `hidroxocobalamina-intoxicacion-cianuro`.
12. `reversion-dabigatran-idarucizumab`.
13. `levotiroxina-embarazo-ajuste`.
14. `dosis-n-acetilcisteina-paracetamol`.
15. `reversion-warfarina-4f-pcc`.
16. `fomepizol-intoxicacion-alcoholes`.

Estos motores ofrecen cálculos delimitados (algunos son conversiones de **órdenes clínicas ya emitidas**, inventarios o referencias de ficha técnica, no una nueva prescripción). Todos rechazan NaN, infinitos, campos ausentes y condiciones de seguridad no verificadas. **Pasan pruebas automatizadas de software, NO revisión farmacoterapéutica independiente.**

## Fuentes primarias o guías usadas

- CUBICIN RF/daptomicina, etiquetado: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b1a8885-2198-4a0e-8105-0c76c1cba6c2
- Aciclovir IV para encefalitis HSV y ajuste renal: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=babdbce2-5cbd-4943-bc38-9ebdd696a77a
- Insulina y educación nutricional (NHS): https://www.sfh-tr.nhs.uk/media/rcclnwtt/karen-diabetic-workbook.pdf ; https://www.worcsacute.nhs.uk/leaflets/carbohydrate-counting-and-insulin-dose-adjustment/
- CDC ácido fólico: https://www.cdc.gov/folic-acid/hcp/clinical-overview/index.html
- RCH volumen de transfusión eritrocitaria infantil: https://www.rch.org.au/clinicalguide/guideline_index/Blood_product_prescription/
- RCH líquidos IV pediátricos: https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_fluids/
- Narcan 4 mg: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=724df050-5332-4d0a-9a5f-17bf08a547e1
- CYANOKIT: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56fcc8d-bd64-46ab-b0c0-2124bd745a6b
- PRAXBIND: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34
- Fomepizol: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=911312e2-3a7c-4c97-88a8-b8d92cd12923
- Levotiroxina embarazo (ATA): https://www.thyroid.org/hipotiroidismo-durante-el-embarazo/
- N-acetilcisteína IV tres bolsas según presentación y ficha: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c206c659-16ea-444a-8c60-8a3343400ada
- KCENTRA: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42

### Hallazgo de seguridad crítico: Andexxa

La FDA comunicó el fin de la venta comercial de Andexxa en EE. UU. desde el **22-12-2025** por un balance beneficio-riesgo desfavorable y eventos tromboembólicos graves. **No** se habilita calculadora automática; revisar restricciones y alternativas en cada jurisdicción. Fuente: https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication

## Pruebas ejecutadas en este entorno

| Comprobación | Resultado real |
|---|---|
| `npm run test:v27-current` | **497/497** pasan |
| `npm run test:pharma` | **13/13** pasan, con casos numéricos para los 16 motores y validaciones |
| `npm run test:recovered` | **244/244** pasan |
| `npm run test:medical` | **11/11** pasan |
| `npm run test:safety` | **4/4** pasan |
| `npm run test:routing-identity` | **19/19** pasan |
| `npm run test:release` | **4/4** pasan |
| `npm run test:pending` | **4/4** pasan |
| `npm run test:legacy-audited` | **5/5** pasan |
| `npm run test:prerender` | **1/1** pasa (prueba de prerender, NO build Vite) |
| `npm run verify:staging` | **EXIT 0** |
| `npm run audit:imports` | **315 importaciones relativas**, 0 incidencias |
| `npm run audit:syntax` | **172 archivos** TS/TSX, 0 errores sintácticos |
| `npm run audit:engines` | **439 motores**, 0 errores, **2247** rechazos NaN |
| `npm run audit:release` | **EXIT 0**, 439 V27, 265 heredados, 96 pendientes; 0 rutas aprobadas |
| `npm run lint` | **No aprobado**: dependencias/types ausentes (`vite`, `@types/node` etc.) |
| `npm run build` | **No ejecutable exitosamente**: `vite: not found` |
| `npm run preflight:beta` | **NO APROBADO**: faltan páginas estáticas y aprobaciones clínicas; no se generó `dist` con Vite |

Las cifras de test son casos automatizados, **no** validaciones médicas por expertos. No publicar para uso clínico hasta revisar contra productos, indicaciones y protocolos regionales, completar instalación/build, comprobar software en navegador y firmar cada aprobación de manera independiente.

## Farmacología que sigue bloqueada (22)

- **`nomograma-hartford-aminoglucosidos`**: Nomograma Hartford solo aplica a aminoglucósido concreto, dosis extendida y condiciones de farmacocinética definidas; hace falta protocolo local, hora exacta de extracción y exclusiones (embarazo, ascitis, función renal inestable, etc.). No usar en cualquier régimen.
- **`profilaxis-antibiotica-quirurgica`**: La profilaxis varía por procedimiento, colonización, alergias, peso, resistencia local, momento de incisión, duración y redosis; no existe una pauta universal de medicamento y mg/kg.
- **`dosis-factor-viii-ix-hemofilia`**: La recuperación plasmática, actividad requerida, producto de factor VIII/IX (incluidos semivida extendida) e inhibidores varían. Requiere ficha específica y protocolos del centro de hemofilia.
- **`sobrecarga-hierro-quelacion`**: Quelación requiere elegir fármaco, ferritina seriada, hierro hepático/cardiaco, función renal/hepática y comorbilidades. No hay una dosis universal derivada de una sola variable.
- **`potasio-corregido-cetoacidosis`**: No se identifica una corrección universal y clínicamente segura del potasio sérico en cetoacidosis. El manejo depende de medición seriada, ECG, función renal, diuresis, insulina y protocolo.
- **`dosis-levotiroxina-peso-etiologia`**: La dosis inicial de levotiroxina depende de etiología, edad, peso adecuado, cardiopatía, TSH, embarazos, absorción y otros fármacos. Falta motor que distinga poblaciones sin extrapolar 1,6 µg/kg a todos.
- **`titulacion-insulina-basal-treat-to-target`**: La titulación necesita esquema concreto, registros de glucosa, hipoglucemias, tipo de insulina, objetivos individuales y protocolo validado. Un algoritmo genérico no es seguro.
- **`relacion-insulina-glucosa-insulinoma`**: La relación aislada insulina/glucosa no diagnostica insulinoma; requiere evaluación bioquímica durante hipoglucemia documentada (insulina, péptido C, proinsulina, cetonas y fármacos).
- **`protocolo-sulfato-magnesio-zuspan`**: Sulfato de magnesio en eclampsia requiere vía de infusión, producto, función renal, reflejos, respiración, magnesemia y monitorización institucional; riesgo de toxicidad y paro respiratorio.
- **`dosis-gammaglobulina-anti-d`**: El producto anti-D, su indicación (obstétrica vs ITP), momento gestacional, cuantificación de hemorragia fetomaterna y guía regional difieren; no intercambiar dosis ni unidades.
- **`criterios-metotrexato-ectopico`**: Elegibilidad de metotrexato para embarazo ectópico requiere estabilidad clínica, β-hCG, ecografía, contraindicaciones, laboratorio y seguimiento; no es una sola fórmula de dosis.
- **`dosis-maxima-anestesicos-locales`**: No hay una dosis máxima única para todos los anestésicos locales: cambian sal, formulación, mezcla, sitio de infiltración, epinefrina, peso y absorción; riesgo de toxicidad sistémica LAST.
- **`rescate-lipidico-last-anestesicos-locales`**: Emulsión lipídica para LAST pertenece a protocolo de reanimación especializado con escalamiento, dosis máximas y equipo disponible; debe cotejarse con la lista ASRA vigente y entrenamiento.
- **`rescate-opioides-dolor-irruptivo`**: La dosis de rescate depende de tolerancia, opioide, vía, formulación, función orgánica y exposición basal. No es seguro inferir rescate a partir de una equivalencia universal de opioides.
- **`aclaramiento-dosis-litio`**: El litio exige mediciones seriadas a tiempo correcto, función renal, interacciones y valoración toxicológica; una dosis basada solo en aclaramiento puede causar toxicidad grave.
- **`alcalinizacion-urinaria-bicarbonato`**: Alcalinización urinaria con bicarbonato requiere protocolo de intoxicaciones, potasio, estado de volumen, pH arterial/urinario y seguimiento estrecho; no ofrecer un bolo o goteo automático.
- **`protocolo-snap-n-acetilcisteina`**: El protocolo SNAP (dos bolsas) depende de elegibilidad, diluyente, normas regionales y controles temporales. No se debe transformar la pauta de 3 bolsas de NAC en SNAP sin validar su documento original.
- **`terapia-hiet-sobredosis-betabloqueantes`**: Insulina a altas dosis en intoxicación por betabloqueantes es terapia intensiva con glucosa/potasio seriados, accesos e infusiones personalizadas; peligro de hipoglucemia e hipopotasemia.
- **`atropina-pralidoxima-organofosforados`**: Atropinización y pralidoxima se titulan a respuesta clínica y tipo de organofosforado, con soporte de vía aérea. Esquemas cambian por protocolo y edad; no fórmula genérica única.
- **`flumazenil-sobredosis-benzodiacepinas`**: Flumazenil puede precipitar convulsiones o abstinencia en dependencia a benzodiacepinas y coingesta proconvulsivante. Requiere evaluación toxicológica y criterios de exclusión.
- **`bicarbonato-reanimacion-paro-cardiaco`**: Bicarbonato no es uso rutinario en paro cardíaco; depende de causas específicas y algoritmos de reanimación actualizados. No es seguro dar una dosis universal.
- **`reversion-andexanet-alfa-apixaban-rivaroxaban`**: Alerta FDA 22/12/2025: aumento de tromboembolias graves/fatales y finalización de ventas en EE. UU. de Andexxa. No ofrecer calculadora automática; revisar disponibilidad y alternativas en la jurisdicción con hematología.

## Archivos de la entrega

- Código: `src/calculators/recoveredV27AZ.ts`, dispatcher `expandedV27.ts`, `scripts/audit-render-routing.mjs` y test `tests/recovered-v27-az-pharma.test.mjs`.
- Manifest UI regenerado: `src/data/implementationCoverage.json`.
- Restricciones por ficha: `src/data/pendingEngineReasons.json`.
- Inventarios: `INVENTARIO_FARMACOLOGIA_V27_38.csv` y `INVENTARIO_V27_96_MOTORES_PENDIENTES.csv`.
- El ZIP conserva la estructura original, fuentes, pruebas y control `noindex`.

**No se han subido cambios a GitHub ni al dominio público.**
