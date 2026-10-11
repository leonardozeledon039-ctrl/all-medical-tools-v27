# ALL MEDICAL TOOLS ULTIMATE V27 — Continuación de 74 herramientas pendientes

**Fecha de corte:** 10 de octubre de 2026.  
**Versión de partida:** ZIP V27 de 461 motores específicos, 265 componentes React heredados y 74 fichas sin motor.  
**Nueva entrega:** 470 motores específicos, 265 componentes heredados, **65 fichas sin motor**. El catálogo continúa con **800 rutas**.

## Resumen ejecutivo

Se han desarrollado **9 motores reales y conectados**, no 50. Esta es una entrega **parcial** respecto de la meta solicitada. No se convirtió ninguna calculadora licenciada, nomograma no verificable o protocolo peligroso en un motor aparente. Los 65 pendientes siguen con `GENERIC_FALLBACK`, sin aprobación clínica para SEO y con causa de bloqueo específica.

**La presencia de un motor técnico NO equivale a validación clínica.** El nuevo código está pendiente de revisión individual por profesionales competentes y no debe utilizarse para tomar decisiones terapéuticas ni publicarse como sistema médico certificado.

## 9 motores implementados

| Ruta | Alcance real | Fuente primaria / guía |
|---|---|---|
| `criterios-metotrexato-ectopico` | Estratificación por criterios NICE NG126, sin cálculo de dosis | https://www.nice.org.uk/guidance/NG126/chapter/management-of-tubal-ectopic-pregnancy |
| `sobrecarga-hierro-quelacion` | Estimación de hierro aportado por unidades de concentrado eritrocitario; **no dosis de quelación** | https://pmc.ncbi.nlm.nih.gov/articles/PMC6142532/ |
| `dosis-gammaglobulina-anti-d` | Fórmula de RHOPHYLAC para **mL de eritrocitos fetales**, no sangre fetal total; sin redondeo a jeringas | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c1b5d801-336f-4541-a7d9-a8d4a110a4cc |
| `conversion-morfina-oral-sc-iv` | Equivalencia aproximada oral↔SC 2:1 según guía paliativa escocesa; oral↔IV 3:1 según NCI, sin prescripción | https://www.cancer.gov/about-cancer/treatment/side-effects/pain/pain-hp-pdq y https://www.rightdecisions.scot.nhs.uk/scottish-palliative-care-guidelines/medicine-information/morphine/ |
| `rescate-opioides-dolor-irruptivo` | Intervalo descriptivo oral de morfina de 1/10 a 1/6 de la pauta diaria previamente prescrita; no genera orden | https://www.rightdecisions.scot.nhs.uk/scottish-palliative-care-guidelines/pain/pain-management/ |
| `profilaxis-antibiotica-quirurgica` | Comprueba solo momento de **inicio** de la profilaxis previamente indicada: 60/120 min; no elige antibiótico/dosis | https://www.ashp.org/surgical-guidelines |
| `algoritmo-acls-paro-cardiaco` | Clasifica rama desfibrilable/no desfibrilable según AHA 2025; no ordena tratamiento | https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms |
| `algoritmo-acls-bradicardias` | Señala indicadores de compromiso en bradicardia con pulso, AHA 2025 | misma fuente AHA |
| `algoritmo-acls-taquicardias` | Rama de compromiso hemodinámico y QRS del algoritmo AHA 2025, sin medicación automática | misma fuente AHA |

**Limitaciones clínicas expresas:** se exige confirmar elegibilidad, contexto y entradas. Estas interfaces son referencias de investigación/desarrollo, no dosis prescritas ni decisiones automáticas. No se han aprobado clínicamente ni autorizado para indexación.

## Pruebas que sí se ejecutaron

| Verificación | Resultado |
|---|---|
| Auditoría de sintaxis `node scripts/audit-syntax-v27.mjs` | 176 archivos TS/TSX examinados; **0 errores de sintaxis** |
| Auditoría de rutas `node scripts/audit-render-routing.mjs` | **800** rutas, **470** motores, **265** componentes heredados, **65** genéricos, 0 motores anunciados sin registro |
| Auditoría de esquema `node scripts/audit-explicit-engines.mjs` | 470 motores; **2.631** entradas no finitas rechazadas, 0 errores de esquema |
| Pruebas dedicadas `node --test tests/recovered-v27-bd.test.mjs` | **9/9** aprobadas; límites hCG, masa, anti-D, conversión, ventanas temporales y datos inválidos |
| Batería V27 `node --experimental-strip-types --test tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs` | **530/530** aprobadas |
| Seguridad y regresiones adicionales (7 archivos `tests`) | **49/49** aprobadas |
| Auditoría de importaciones locales | Aprobada |

Estos recuentos identifican **casos de prueba**, no pacientes evaluados ni revisión clínica independiente.

## Verificaciones NO completadas

- `npm run build`: **falló (código 127)** con `vite: not found` porque no hay `node_modules` instalados.
- `npm run lint`: **falló** por falta de dependencias y declaraciones de tipos importadas. No es un lint aprobado.
- `node scripts/preflight-beta.mjs`: **falló** porque no hay artefactos de páginas estáticas en `dist`. No demuestra que las rutas no puedan prerenderizarse; no se ha realizado la compilación.
- No existe constancia de auditoría clínica independiente de los 470 motores ni de los 265 componentes antiguos. **Ninguna ruta fue aprobada para indexación.**

## Los 65 pendientes

| Clasificación | Cantidad |
|---|---:|
| Modelos que requieren coeficientes/datos externos | 23 |
| Formularios y escalas con fuente/derechos por verificar | 19 |
| Farmacología y dosificación de mayor riesgo | 15 |
| Criterios y algoritmos complejos | 5 |
| Investigación metodológica adicional | 3 |
| **Total** | **65** |

El CSV adjunto `INVENTARIO_V27_65_PENDIENTES.csv` mantiene, por herramienta, su slug, categoría, bloqueo y referencia si existe. `REGISTRO_V27_RONDA_74.csv` contiene las 74 revisadas (9 implementadas, 65 bloqueadas). No asumir que la mera publicación de una fuente autoriza reproducir cuestionarios protegidos.

## Bloqueos exactos del lanzamiento

1. Instalar dependencias en Node compatible y certificar `npm run lint`, `npm test`, `npm run build` y navegación directa en un hosting de prueba.
2. Auditoría clínica independiente de cada motor y los 265 componentes heredados: unidades, casos límite, poblaciones, equivalencia de versiones y bibliografía.
3. Licencias de cuestionarios/nomogramas/modelos y control especial de farmacoterapia y emergencias.
4. Revisiones legales, privacidad, política editorial y autorizaciones para SEO por ruta. No habilitar indexación global.
5. Revisar interfaces en móvil, contenido, rendimiento y seguridad antes de `allmedicaltools.com`.

**Se conservó la web original, no se subió nada a GitHub y no se modificó ningún dominio.**
