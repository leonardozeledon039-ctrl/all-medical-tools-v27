# ALL MEDICAL TOOLS ULTIMATE V27 — RONDA AW (412 motores, 123 pendientes)

**Fecha de la revisión:** 10 de octubre de 2026, zona America/Managua.  
**Código base recuperado:** `All_Medical_Tools_Ultimate_V27_405_motores_130_pendientes.zip`.  
**Estado de publicación:** **NO APROBADO PARA USO CLÍNICO, SEO PÚBLICO NI DESPLIEGUE**.

## 1. Auditoría de cobertura comprobada contra código ejecutable

| Categoría | Versión anterior | Versión nueva |
|---|---:|---:|
| Herramientas/slug/ID registradas | 800 | **800** |
| Motores V27 conectados y cargados por despachador | 405 | **412** |
| React heredado conectado (sin validación clínica individual) | 265 | **265** |
| Herramientas que dependen de fallback genérico | 130 | **123** |
| Motores incorporados en esta ronda | — | **7** |
| Tests V27 ejecutados y aprobados | 460 | **469/469** |
| Rechazos automáticos NaN al auditar esquema de motores | 2049 | **2091** |
| Rutas clínicamente aprobadas para indexación | 0 | **0** |

> Presencia en el despachador no es validación médica: se requiere revisión de especialista de versiones, reglas y contraejemplos de cada ruta, además de revisión de licencias.

## 2. Motores nuevos incorporados: fórmula, fuente, restricciones

1. `bclc-carcinoma-hepatocelular`: BCLC 2022, estadio 0/A/B/C/D (internamente 0–4) según nódulos, diámetro, macroinvasión, extensión, ECOG atribuible a cáncer y función hepática/trasplante. Rechaza hepatopatía terminal con opción de trasplante pendiente de evaluación, y casos sin CHC confirmado. **Fuente:** Reig et al., *J Hepatol* 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC8866082/. No recomienda tratamientos.
2. `formula-galveston-quemaduras-pediatricas`: SC Mosteller = √(peso kg × talla cm / 3600) m²; 24 h = 5000×SC quemada m² + 2000×SC total m². Requiere SCQ evaluada profesionalmente, excluye quemaduras superficiales; el resultado es teórico y NO es una tasa de infusión. **Fuente:** https://pmc.ncbi.nlm.nih.gov/articles/PMC11166384/.
3. `criterios-philadelphia-fiebre-lactante`: protocolo **histórico** 29–60 días, buen aspecto, leucocitos <15000/µL, banda/neutrófilos <0.2, LCR <8/µL con Gram negativo, orina <10/campo con Gram negativo, tórax y heces según indicación. Se diferencia expresamente de la guía AAP 2021 y de protocolos actuales CHOP. **Fuentes:** https://pmc.ncbi.nlm.nih.gov/articles/PMC7173579/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5360075/. Nunca excluye infección invasiva ni recomienda alta.
4. `criterios-hsa-perimesencefalica`: patrón por TC inicial ≤72 h; centro anterior al tronco, sin ocupación franca lateral de cisuras, hemorragia intraventricular franca o hematoma parenquimatoso. **La etiqueta “no aneurismática” no se entrega con TC solamente**: informa estado de estudio angiográfico por separado. **Fuentes:** Rinkel 1991 https://pmc.ncbi.nlm.nih.gov/articles/PMC8333493/ ; revisión https://pmc.ncbi.nlm.nih.gov/articles/PMC9475169/.
5. `exanguinotransfusion-neonatal-doble-volumen`: 2×peso kg×volemia estimada mL/kg, seleccionada explícitamente entre 80, 85, 90 y 100 mL/kg de acuerdo con protocolo institucional. Excluye combinaciones discordantes término/pretérmino, no aconseja realizar procedimiento. **Fuentes:** https://pmc.ncbi.nlm.nih.gov/articles/PMC4607607/ ; https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/neonatology/neonatal-transfusion-guideline/.
6. `conversor-opioides-mme-morfina`: MME/día de fármacos **orales** (codeína, hidrocodona, hidromorfona, morfina, oxicodona, oximorfona, tapentadol y tramadol). Usa factores CDC **2022** incluyendo hidromorfona 5, NO factor 4 de tablas antiguas. No transforma MME en dosis de otro opioide; excluye metadona y fentanilo. **Fuente:** https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm.
7. `parkland-pediatrico-con-mantenimiento`: 4×peso×%SCQ (Parkland original) o 3×peso×%SCQ (variante distinta, documentada), más mantenimiento horario 4-2-1×24 h (población limitada a ≤30 kg). Requiere selección de protocolo y SCQ confirmados. No prescribe tasas. **Fuentes:** https://pmc.ncbi.nlm.nih.gov/articles/PMC6246875/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11166384/.

**Código de esta ronda:** `src/calculators/recoveredV27AW.ts` y conexiones en `src/calculators/expandedV27.ts`.  
**Pruebas nuevas:** `tests/recovered-v27-aw.test.mjs` (9/9), con cortes numéricos y validaciones de NaN, infinito, valores inválidos y campos omitidos.

## 3. Pruebas ejecutadas realmente

| Ejecución | Resultado |
|---|---|
| `node scripts/audit-render-routing.mjs` | **PASA:** 800, 412, 265, 123, sin rutas V27 fuera de registro |
| `npm run audit:v27` | **PASA:** 800 IDs y 800 slugs únicos |
| `npm run audit:imports` | **PASA** |
| `npm run audit:syntax` | **PASA** |
| `npm run audit:engines` | **PASA:** 412 motores y 2091 entradas NaN rechazadas |
| `node --experimental-strip-types --test tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs` | **PASA: 469/469** |
| `npm run test:recovered` | **PASA:** 244 afirmaciones de auditoría heredada |
| `npm run test:legacy-audited` | **PASA** |
| `npm run test:safety` y `test:routing-identity` | **PASAN** |
| `npm run coverage:sync` | **PASA:** manifiesto de interfaz sincronizado |
| `npm run test:release` (tras sincronizar manifiesto) | **PASA: 4/4** |
| `npm run verify:staging` | **PASA** la verificación disponible sin dependencias |
| `npm install --offline --ignore-scripts --no-audit --no-fund` | **FALLA ENOTCACHED:** no está `@google/genai` en caché de npm |
| `npm run lint` | **NO PASA:** módulos y tipos React/Vite ausentes (no certifica TS de aplicación) |
| `npm test` | **NO PASA:** no se puede cargar `tsx`; 21 fallos de arranque, no 21 cálculos incorrectos |
| `npm run build` | **NO PASA:** `vite: not found` |
| `npm run preflight:beta` | **NO PASA:** falta `dist` compilado y las páginas prerenderizadas |
| `npm run preflight:publish` | **BLOQUEA CORRECTAMENTE** con 8 impedimentos de lanzamiento |

## 4. SEO y seguridad

- Se mantiene **noindex** y `scripts/seo-approved-routes.json` vacío.
- Ninguna herramienta se marca revisada o clínicamente aprobada por pasar estos tests de código.
- El manifiesto `src/data/implementationCoverage.json` se actualizó a 412+265+123; esto evita presentar los 7 motores nuevos como fallback genérico.
- Se conserva el frontend anterior, sus 800 slugs y todos los archivos necesarios; sin GitHub ni despliegue.
- **Los 123 pendientes exactos** se encuentran en `reports/V27_123_PENDIENTES_Y_BLOQUEOS.csv` y el CSV adjunto. Siguen requiriendo fuentes completas, licencia, condiciones clínicas o protocolos antes de implementarse.
- **Los 265 componentes antiguos todavía requieren auditoría clínica completa**; no se han declarado clínicamente aprobados.

## 5. Riesgos antes de una publicación

**Bloqueos:** 123 sin motor; derechos de escalas/cuestionarios; evaluación independiente de algoritmos antiguos y nuevos; controles particulares de pediatría, farmacología, urgencias y transfusión; dependencias y compilación Vite no verificadas; revisión del navegador y adaptación móvil; trazabilidad editorial y aprobación clínica página por página. El auditor de cobertura general todavía reporta 56 fichas de lotes 19–30 sin algoritmo específico, recuento **no adicional ni sumable automáticamente** a las 123 rutas genéricas porque usa una auditoría histórica distinta.

**Dictamen:** entrega de desarrollo parcial verificada a nivel de pruebas automatizadas ejecutables, **NO apta para uso clínico o posicionamiento público todavía**.
