# Informe técnico — ALL MEDICAL TOOLS ULTIMATE V27 — Ronda de 116 pendientes

Fecha de revisión: 2026-10-10. Proyecto derivado de la entrega V27 con 419 motores.

## Estado estructural contrastado

| Indicador | Antes | Después |
|---|---:|---:|
| Catálogo, slugs y rutas | 800 | 800 |
| Motores V27 ejecutables | 419 | **423** |
| Componentes React previos conectados (sin validación clínica independiente) | 265 | **265** |
| Fichas sin motor | 116 | **112** |
| Rutas con aprobación clínica documentada | 0 | **0** |
| Rutas aprobadas para indexación | 0 | **0** |

La suma 423+265+112=800 es clasificación estructural, NO la cantidad de calculadoras clínicamente comprobadas. Los informes de versiones anteriores son históricos.

## Motores incorporados en esta ronda

1. `rehidratacion-dengue-signos-alarma`: clasificación OMS/CDC según signos de alarma y manifestaciones graves; **no calcula líquidos ni prescripción**. Referencias: https://www.cdc.gov/dengue/hcp/clinical-signs/guidelines.html ; https://www.cdc.gov/dengue/hcp/clinical-care/index.html
2. `modelo-grobman-vbac-tolac`: predicción logística publicada sin raza/etnia (Grobman 2021). Restringido a población de derivación; no autoriza TOLAC ni predice rotura uterina. Referencia: https://pmc.ncbi.nlm.nih.gov/articles/PMC8611105/ ; postura ACOG: https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2021/12/counseling-regarding-approach-to-delivery-after-cesarean-and-the-use-of-a-vaginal-birth-after-cesarean-calculator
3. `score-snappe-ii-uci-neonatal`: puntuación categórica neonatal SNAPPE-II, sin prometer mortalidad individual. Fuente original Richardson et al., 2001: https://pubmed.ncbi.nlm.nih.gov/11148519/ ; tabla de reproducción: https://pmc.ncbi.nlm.nih.gov/articles/PMC4625304/. **Precisa revisión neonatológica de categorías y umbrales antes de uso clínico.**
4. `score-gupta-mica-riesgo-cardiaco`: regresión histórica Gupta 2011 con coeficientes publicados redondeados, 21 categorías quirúrgicas y condiciones explícitas. No decide elegibilidad quirúrgica ni reemplaza valoración actual. Referencia original: https://pubmed.ncbi.nlm.nih.gov/21730309/ ; tabla técnica cotejada: https://magentlab.com/docs/gupta-mica.

### En los 112 restantes

Cada ruta se conserva y **no presenta un número fabricado ni una escala simplificada**. En la interfaz se informa el motivo concreto del bloqueo, con referencia externa cuando se verificó. Por ejemplo, el nomograma de Done para salicilatos no debe presentarse como herramienta fiable; ver https://pmc.ncbi.nlm.nih.gov/articles/PMC4371029/. Otros bloqueos incluyen ausencia de licencia, conjuntos de coeficientes, tablas de referencia, requisitos de seguridad farmacológica y protocolos institucionales.

| Tipo de bloqueo provisional | Pendientes |
|---|---:|
| Dosificación y medicación de riesgo | 38 |
| Formularios y escalas | 30 |
| Tablas, modelos o datos externos | 24 |
| Criterios clínicos complejos | 11 |
| Investigación pendiente | 9 |
| **Total** | **112** |

## Pruebas ejecutadas

- 488/488 pruebas del grupo de regresión `recovered-v27-*`, catálogo y bloqueos con Node 22 y `--experimental-strip-types`.
- 37/37 pruebas de seguridad de rutas, SEO, revisión y antropometría seleccionadas.
- 11/11 pruebas médicas de la batería `npm run test:medical`.
- 244/244 comprobaciones heredadas reportadas por `npm run test:recovered` (éstas son comprobaciones, no 244 motores completos).
- `npm run audit:release`: aprobado estructuralmente (800 rutas, 423 motores, 265 componentes anteriores, 112 pendientes, 0 aprobaciones clínicas).
- `node scripts/audit-explicit-engines.mjs`: 423 motores inspeccionados; 2.172 rechazos de entrada NaN; 0 errores de esquema detectados.
- Importaciones relativas: 313 verificadas; auditor de sintaxis TypeScript: 171 archivos, 0 errores de sintaxis detectados en esa pasada.
- La versión estricta de TypeScript identificó un acceso potencialmente indefinido en el nuevo motor Gupta; **corregido** antes de reejecutar la regresión.

## Comprobaciones NO completadas

- `npm run lint`: falla por dependencias de tipos ausentes (`@types/node`, React, Vite y otras), no es una pasada completa de lint.
- `npm run build`: falla con `vite: not found`. NO existe certificación de compilación ni de navegación de navegador.
- `npm run preflight:beta`: bloquea correctamente porque no se ha construido `dist` y siguen existiendo herramientas sin aprobación.
- Las 423 implementaciones requieren validación clínica individual y derechos de uso antes de publicarse. Los 265 componentes antiguos requieren auditoría individual.

## Archivos alterados

- `src/calculators/recoveredV27AY.ts` (nuevo), `src/calculators/expandedV27.ts`
- `src/components/CalculatorRenderer.tsx`
- `src/data/pendingEngineReasons.json` (112 motivos), `src/data/implementationCoverage.json`
- `scripts/audit-render-routing.mjs`, `package.json`
- `tests/recovered-v27-ay.test.mjs` (nuevo), `tests/v27-pending-blockers.test.mjs` (nuevo)
- `INVENTARIO_V27_112_MOTORES_PENDIENTES.csv`, `REGISTRO_CORRECCIONES_116_V27.csv`
- Informes y registros regenerados de auditoría en `reports/`

## Conclusión de seguridad

**No se completaron los 116 motores:** se conectaron cuatro motores nuevos con pruebas unitarias y se reforzó el bloqueo explicativo para los 112 restantes. No se habilitó `index` ni se publicó a GitHub o dominio público. No hay autorización para utilizar este paquete en decisiones clínicas.
