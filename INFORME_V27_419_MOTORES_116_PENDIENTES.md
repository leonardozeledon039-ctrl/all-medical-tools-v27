# All Medical Tools Ultimate V27 — continuación: 419 motores específicos

**Fecha:** 10 de octubre de 2026. **Estado:** desarrollo / vista previa **NO APTA para uso clínico**. No hay aprobaciones clínicas firmadas; `noindex` continúa intencionalmente activo.

## Resultado comprobado contra el código

| Indicador | Verificado |
|---|---:|
| Fichas/rutas registradas | 800 |
| Motores explícitos ejecutables V27 | **419** (antes 412) |
| React antiguos conectados, aún sin auditoría clínica individual | 265 |
| Fichas sin motor específico | **116** (antes 123) |
| Rutas con aprobación clínica documentada | 0 |
| Rutas aprobadas para indexación | 0 |

La auditoría usa el objeto **ejecutable** `EXPANDED_V27`, no solo nombres encontrados con expresiones regulares. Los **419** motores tienen lógica TypeScript conectada a la interfaz genérica V27; **no implica precisión médica ni revisión editorial**. La clasificación estática de 265 componentes antiguos sigue siendo cobertura técnica, no validación clínica.

## Siete motores nuevos — ronda AX

| Ruta (`/calculadoras/<slug>`) | Trabajo implementado y límites |
|---|---|
| `criterios-miositis-inflamatoria-eular` | Puntuación ponderada EULAR/ACR 2017, con y sin biopsia; incluye 10 signos no histológicos, 4 hallazgos de biopsia y edad de inicio. Umbrales de clasificación; NO muestra probabilidades porcentuales ni diagnostica. [Fuente primaria](https://pmc.ncbi.nlm.nih.gov/articles/PMC5687535/). |
| `requerimientos-fistula-alto-gasto` | Cuantifica pérdida proteica **medida** en efluente de fístula = mL/24h × g/dL ÷ 100. Distingue >500 mL/24h; NO calcula necesidades nutricionales totales ni líquidos a reponer. [Fuente de cuantificación](https://pmc.ncbi.nlm.nih.gov/articles/PMC11713215/), [clasificación ESPEN 2023](https://www.sciencedirect.com/science/article/abs/pii/S0261561423002455). |
| `calcio-ionico-corregido-ph` | Estandarización **analítica in vitro** a pH 7,40, solo si el laboratorio confirma coeficiente −0,23; NO es una corrección de la acidosis del paciente. [Fundamento técnico](https://pmc.ncbi.nlm.nih.gov/articles/PMC6639484/). |
| `toxicidad-teofilina-cinetica` | Semivida **observada aparente** entre dos niveles en descenso; rechaza absorción en curso/nuevas dosis y enfatiza toxicocinética no lineal. No predice evolución ni recomienda tratamiento. [Toxicología](https://www.ncbi.nlm.nih.gov/books/NBK532962/). |
| `aclaramiento-nivel-digoxina` | Aclaramiento oral aparente CL/F calculado con **concentración promedio de AUC real** a estado estable, no con un valle aislado. No estima dosis, CL renal ni concentración objetivo. [Farmacocinética](https://www.ncbi.nlm.nih.gov/books/NBK553132/). |
| `interaccion-cyp-aclaramiento` | Relación descriptiva entre CL/F basada en AUC y dosis medidas bajo dos condiciones; exige muestras comparables y no identifica isoenzima CYP. No permite modificar dosis. [AUC y CL](https://pmc.ncbi.nlm.nih.gov/articles/PMC7241423/). |
| `umbral-tubular-renal-glucosa-tmg` | Carga renal de glucosa filtrada menos excretada; solo se etiqueta como TmG aparente con **meseta demostrada mediante titulación**. NO calcula umbral glucémico a partir de una glucemia aislada. [Fisiología renal](https://pmc.ncbi.nlm.nih.gov/articles/PMC9832976/). |

Cada motor tiene fuente, notas, variables con unidades, validación de rangos y entradas completas, resultado numérico, interpretación cautelosa y prueba propia. **Estos son motores de investigación/medición, no recomendaciones de tratamiento.** Solo una revisión clínica experta puede aprobarlos para uso médico e indexación.

## Pruebas realmente ejecutadas

| Ejecución | Resultado |
|---|---|
| `node --experimental-strip-types --test tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs` | **478/478 OK**, incluye 9 tests AX. |
| `node scripts/test-recovered-v27.mjs` | **244/244 comprobaciones OK** sobre motores antiguos recuperados; pertenecen a una batería distinta. |
| `node --test tests/legacy-anthropometry-v27.test.mjs tests/v27-router-safety.test.mjs tests/v27-routing-identity.test.mjs tests/v27-safety.test.mjs` | **33/33 OK** (batería complementaria; algunas coberturas se solapan). |
| `node scripts/audit-explicit-engines.mjs` | **419 motores, 2.136 rechazos de entrada inválida, 0 errores**. |
| `node scripts/audit-syntax-v27.mjs` | 170 archivos TS/TSX inspeccionados; 0 errores de sintaxis. |
| `node scripts/audit-local-imports.mjs` | 310 importaciones locales resueltas; 0 incidencias. |
| `npm run audit:release` | OK; 800 fichas, 419 motores, 265 antiguos, 116 pendientes, **0 indexables**. |
| Prueba estática/prerender en memoria `tests/static-seo-prerender.test.mjs` | OK, verifica 800 rutas con `noindex`. |
| `npm run lint` | **No aprobado**: faltan paquetes y declaraciones locales de tipo por no instalar `node_modules`. |
| `npm run test` | **No aprobado**: no está instalado `tsx`. |
| `npm run build` | **No aprobado**: `vite: not found`. |
| `preflight:beta` | **No aprobado**: falta `dist` porque no fue posible compilar con Vite. |

No se realizaron pruebas en navegador móvil, despliegue real ni revisión clínica. No atribuir éxito a pruebas no ejecutadas. La imposibilidad de instalar dependencias se confirmó también en la ronda precedente por falta de acceso al registro npm.

## 116 pendientes restantes

Inventario exhaustivo: `INVENTARIO_V27_116_MOTORES_PENDIENTES.csv`.

| Categoría del inventario original | Quedan |
|---|---:|
| Dosificación y medicamentos de alto riesgo | 38 |
| Instrumentos, cuestionarios y escalas con versión/derechos por revisar | 31 |
| Modelos externos, coeficientes, curvas y nomogramas no integrados | 26 |
| Criterios clínicos complejos aún sin reglas íntegramente auditadas | 12 |
| Investigación primaria pendiente | 9 |

**Bloqueos específicos:** escalas de autor/licencia (p. ej., MoCA, MMSE, BDI-II); coeficientes o curvas externas no reproducidas con pruebas de referencia (FRAX, Fenton, AAP, etc.); formulación farmacológica de alto riesgo (insulina, antídotos, fármacos renales); guías complejas que requieren íntegro árbol decisional. Algunos cocientes históricos, como insulina/glucosa para insulinoma, no deben promocionarse como diagnósticos: la guía Endocrine Society afirma que estos cocientes carecen de utilidad diagnóstica ([fuente](https://academic.oup.com/jcem/article/94/3/709/2596247)). Tampoco debe ofrecerse riesgo suicida predictivo basado en SAD PERSONS: NICE NG225 desaconseja usar escalas para predecir suicidio o decidir alta ([fuente](https://www.nice.org.uk/guidance/ng225/chapter/Recommendations)).

## Archivos modificados

- `src/calculators/recoveredV27AX.ts` **nuevo**, siete motores.
- `src/calculators/expandedV27.ts` importación, conexión y despacho.
- `scripts/audit-render-routing.mjs` reconocimiento del nuevo módulo AX.
- `tests/recovered-v27-ax.test.mjs` **nuevo**, nueve pruebas con casos y límites independientes.
- `src/data/implementationCoverage.json`, `src/data/availability.ts` y `reports/` sincronizados por scripts existentes.
- `INVENTARIO_V27_116_MOTORES_PENDIENTES.csv`, este informe.

## Próximas condiciones de publicación

1. Ejecutar `bun install --frozen-lockfile` con Bun 1.3.2 (o `npm install --no-audit --no-fund` con Node 22) en equipo con Internet.
2. Ejecutar y **corregir** cualquier fallo de `npm run lint`, `npm test`, `npm run build`, `npm run preflight:beta` (sin dar por superados los pasos hoy bloqueados).
3. Obtener revisión clínica nominativa e independiente y revisar licencias **por ruta**; `clinical-approvals.json` y lista SEO aprobada requieren autorización real.
4. Desplegar solo tras verificar prerender, HTTP directo por cada ruta, canonical, navegación móvil y privacidad. Mantener `noindex` de herramientas no aprobadas.

**No se publicaron cambios en GitHub o en el dominio.**
