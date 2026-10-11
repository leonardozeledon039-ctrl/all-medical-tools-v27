# ALL MEDICAL TOOLS ULTIMATE V27 — INFORME TÉCNICO DE CONTINUACIÓN
**Fecha local de auditoría:** 10 de octubre de 2026 (algunos registros UTC: 11 de octubre).  
**Origen:** continuación DIRECTA del ZIP anterior `All_Medical_Tools_Ultimate_V27_385_motores_150_pendientes.zip`.  
**Dictamen:** **NO PUBLICAR para uso clínico ni activar SEO público.** Se conserva la restricción `noindex`.

## 1. Inventario y estado comprobado

| Indicador | Resultado | Alcance real |
|---|---:|---|
| Herramientas en el registro | **800** | 800 IDs y 800 slugs únicos, comprobados mediante script |
| Motores específicos V27 ejecutables identificados | **388** | Despacho e interfaz genérica V27; no es certificación clínica |
| Componentes React antiguos enlazados | **265** | Enlaces detectados; **no revisados clínicamente todos** |
| Total de fichas con interfaz específica | **653** | 388 V27 + 265 antiguas |
| Fichas sin motor específico | **147** | No mostrar resultados clínicos ficticios; lista exacta abajo |
| Rutas aprobadas clínicamente | **0** | Sin revisiones individuales firmadas |
| Rutas autorizadas para indexación | **0** | Se conserva `noindex` |

**Regla de interpretación:** 388 motores *conectados* no significa 388 motores clínicamente *correctos*. Una pantalla React no demuestra cálculo correcto. El auditor `scripts/audit-v27-coverage.py` se corrigió para contar registros ejecutables reales; un extractor histórico mediante regex reconoce solo 369 y queda señalado como `staticRegexEstimate`, NO se utiliza como cifra oficial.

La lista nominal de las **147 fichas pendientes** está en `reports/v27-fallback-tools.csv`. De ellas, **60** corresponden a los lotes 19–30 (ya incluidas en las 147, no adicionales). La matriz de las 800 rutas: `reports/REVISION_RUTA_POR_RUTA_V27.csv`, `reports/v27-routing-all.json`.

## 2. Motores implementados en esta continuación: **3**

Los tres están en `src/calculators/recoveredV27AQ.ts`, con configuración propia, selector y campos con límites, despacho real por `src/calculators/expandedV27.ts`, fuente primaria, nota clínica y pruebas de resultados/umbrales y rechazo de entradas en `tests/recovered-v27-aq.test.mjs`.

1. **`score-phoenix-sepsis-pediatrica`**: criterios Phoenix 2024 (JAMA, DOI 10.1001/jama.2024.0196), cuatro dominios (respiratorio, cardiovascular, coagulación, neurológico), puntos 0–13, límites de PAM por edad, diferenciación PaO₂/FiO₂ y SpO₂/FiO₂, advertencia de que ≥2 puntos con infección sospechada es criterio de clasificación y no indicación automática de tratamiento. Acepta solamente datos explícitos, incluye limitaciones de SpO₂, Glasgow/sedación y prematuridad. Fuente: https://pmc.ncbi.nlm.nih.gov/articles/PMC10900964/ . Requiere comparación final por revisor pediátrico contra casos clínicos y publicación.
2. **`score-peld-trasplante-pediatrico`**: fórmula **PELD-Cr OPTN actualizada en julio 2023** (no PELD antigua); fragmentos logarítmicos por edad fraccionaria, albúmina, bilirrubina, INR, creatinina y Z-score CDC mínimo declarado. Obliga confirmar Z-score externo y advierte que no genera puntuación oficial de lista de espera. Fuente OPTN/HRSA: https://www.hrsa.gov/sites/default/files/hrsa/optn/meld-peld-calculator-user-guide.pdf y https://www.hrsa.gov/optn/data-calculators/allocation-calculators/peld-calculator . Es indispensable contraste con calculadora oficial y validación de origen CDC antes de aprobar.
3. **`colistina-conversion-ui-mg-cba`**: conversión **NOMINAL APROXIMADA** millones UI de colistimetato sódico a mg de actividad de colistina base (CBA) y viceversa, 4,5 MUI ≈150 mg CBA; **NO calcula dosis**, intervalos, reconstitución ni pautas. Fuente EMA: https://www.ema.europa.eu/en/news/european-medicines-agency-completes-review-polymyxin-based-medicines . Las equivalencias nominales de la tabla EMA tienen redondeos distintos (1 MUI ≈34 mg, 4,5 MUI ≈150 mg); confirmar presentación y protocolo farmacéutico obligatorio. No autorizar prescripción desde esta herramienta.

**Estado de los tres:** integrados y sometidos a pruebas técnicas automatizadas, **sin revisión clínica independiente** y **no indexables**. En especial PELD/CMS son sensibles a errores de unidades/uso y nunca deben habilitarse automáticamente.

## 3. Revisión y corrección de componentes antiguos

**265 componentes antiguos enlazados**. De ellos se corrigieron y probaron **5 funciones heredadas de antropometría**, no 265:

- `calculateBMI`: rechazo de entradas no finitas/improbables; el IMC pediátrico no se clasifica con umbrales adultos.
- `calculateBSA`: control de entradas imposibles antes de Mosteller/DuBois/Haycock.
- `calculateIdealBodyWeight`: límite de aplicabilidad de fórmulas adultas por talla de al menos 152,4 cm, sexo válido y valores finitos.
- `calculateEnergyExpenditure`: límites de edad para Mifflin adulto; factores de actividad y entradas finitas, sin imponer déficit calórico automático.
- `calculateWaistToHipRatio`: prevención de cocientes inválidos por datos cero/NaN/infinito.

Pruebas de regresión: `tests/legacy-anthropometry-v27.test.mjs` (**5/5**). La revisión completa individual de los **otros 260 componentes antiguos** continúa pendiente, así como la validación clínica independiente de los cinco corregidos. No se han auditado todas las referencias de los 265.

## 4. Pruebas técnicas realmente ejecutadas

| Comando / control | Resultado verificado | Alcance |
|---|---|---|
| `npm run audit:v27` | **PASA** | 800 IDs/slug únicos; contador de motores verificado con router ejecutable |
| `npm run audit:release` | **PASA** | Regenera mapa de enrutamiento y estado de publicación |
| `npm run audit:engines` | **PASA** | **388** motores, **1911** rechazos NaN en campos, **0** incidencias del esquema; no prueba exactitud de fórmula |
| `npm run audit:imports` | **PASA** | 163 fuentes, 296 imports relativos, 0 importaciones locales perdidas |
| `npm run audit:syntax` | **PASA** | Chequeo de sintaxis local (no sustituye a TypeScript completo) |
| `npm run test:v27-current` | **433/433 PASA** | Casos V27 existentes + 10 de motores AQ |
| `npm run test:recovered` | **244 verificaciones PASAN** | Pruebas heredadas de motores recuperados; no validar clínicamente |
| `npm run test:medical` | **11/11 PASA** | Pruebas médicas existentes sin instalación |
| `npm run test:legacy-audited` | **5/5 PASA** | Antropometría corregida |
| `npm run test:safety` | **4/4 PASA** | Protecciones existentes |
| `npm run test:routing-identity` | **19/19 PASA** | Identidad/rutas |
| `npm run test:release` | **4/4 PASA** | Reglas de visibilidad y generador HTML de prueba |
| `npm run verify:staging` | **PASA** | Combinación de comprobaciones disponibles, incluyendo regresiones nuevas |
| `npm install --offline --no-audit --no-fund` | **NO PUEDE COMPLETARSE** | npm `ENOTCACHED` para `@google/genai`; instalación online tampoco completada en el entorno |
| `npm run lint` | **FALLA POR DEPENDENCIAS AUSENTES** | `tsc --noEmit` reporta módulos `react`, `react/jsx-runtime`, etc. no instalados; no se certifica TypeScript completo |
| `npm test` | **FALLA POR DEPENDENCIAS AUSENTES** | Falta `tsx`, no se pueden correr las pruebas TS |
| `npm run build` | **FALLA** | Falta el ejecutable `vite`; no se ha generado `dist` real |
| `npm run preflight:beta` | **FALLA** | Falta `dist/index.html` y las 800 rutas de la compilación real |
| `npm run preflight:publish` | **BLOQUEADO DELIBERADAMENTE** | 8 condiciones de lanzamiento no satisfechas |

No afirmar que `npm run lint`, `npm test`, `npm run build` o la UI en navegador aprobaron. No se pudo ejecutar Lighthouse, pruebas manuales móviles, auditoría de bundle o accesibilidad integral sin compilación. La prueba SEO crea 800 páginas **simuladas con plantilla de prueba**, NO el directorio `dist` del proyecto compilado.

## 5. SEO, URLs y despliegue

- 800 IDs y slugs de catálogo únicos; rutas canónicas previstas `/calculadoras/<slug>` en `allmedicaltools.com`.
- `scripts/prerender-static-tools.mjs`: 800 HTML por ruta tras compilación; cada ficha incluye `title`, metadescripción provisional, canonical y **H1 legible sin JavaScript**, con retorno al catálogo; 800 plantillas comprobadas en test aislado.
- `src/components/SEOHead.tsx`: `index` requiere simultáneamente interfaz concreta, ruta incluida en `scripts/seo-approved-routes.json` **y firma clínica completa** en `scripts/clinical-approvals.json`. Evita que una inclusión accidental en la lista SEO active la indexación del cliente.
- `robots.txt`/sitemap: el sitio permanece sin rutas clínicas aprobadas para indexación. **Nunca forzar 800 URLs al sitemap público antes de auditoría.**
- Contenido SEO original y profundo, enlaces internos temáticos, políticas legales, rendimiento real, SSR/SPA móvil, Search Console y rastreo tras desplegar **siguen sin aprobación integral**.
- La compilación con Vite, rutas directas, refresco y navegación móvil deben probarse con dependencias instaladas.

## 6. Licencias, problemas clínicos y bloqueo de uso

Escalas/cuestionarios como Beck BDI-II, MNA, otros instrumentos protegidos y algoritmos institucionales requieren confirmación documental de derechos antes de reproducirse. No se implementaron fórmulas ambiguas de dosis de urgencias, reversiones de anticoagulantes, anestésicos, fármacos oncológicos ni tablas dependientes de protocolos variables por falta de validación suficiente. Revisar caso a caso vigencia de fuente, población, variantes del método, unidades, variables faltantes y excepciones. No captar datos identificables de pacientes.

**Bloqueos para lanzamiento:** (1) 147 sin motor, (2) revisión clínica de 388 motores V27, (3) revisión clínica de 265 React heredados, (4) permisos/licencias de escalas, (5) batería de pruebas TypeScript y `npm run lint` sin ejecutar satisfactoriamente, (6) `npm run build` y `preflight:beta` pendientes, (7) privacidad y responsabilidad editorial/legales sin verificación, (8) 0 aprobaciones firmadas y 0 rutas SEO autorizadas.

## 7. Archivos donde continuar

- **Registro:** `src/data/toolsRegistry.ts` y `src/data/batch*_entries.ts`.
- **Enrutamiento:** `src/components/CalculatorRenderer.tsx`, `src/calculators/expandedV27.ts`, `src/data/implementationCoverage.json`.
- **Motores nuevos:** `src/calculators/recoveredV27AQ.ts` y `tests/recovered-v27-aq.test.mjs`.
- **Funciones heredadas revisadas:** `src/calculators/anthropometry.ts` y `tests/legacy-anthropometry-v27.test.mjs`.
- **Lista de 147 pendientes:** `reports/v27-fallback-tools.csv`.
- **Matriz de 800 rutas:** `reports/REVISION_RUTA_POR_RUTA_V27.csv`.
- **Auditoría de motores:** `reports/v27-engine-schema-audit.json`.
- **Seguridad de visibilidad:** `scripts/prerender-static-tools.mjs`, `src/components/SEOHead.tsx`, `scripts/clinical-approvals.json`.
- **Controles ejecutables:** `npm run verify:staging`, `npm run test:v27-current`, `npm run test:legacy-audited`, `npm run audit:release`.

## 8. Dictamen final

**Entregable ZIP completo creado sobre V27 sin eliminar calculadoras existentes; no apto aún para lanzamiento clínico ni SEO público**. Para reanudar en entorno de desarrollo con red, ejecutar `bun install --frozen-lockfile`, luego `npm run lint`, `npm test`, `node --import tsx --test tests/*.test.mjs`, `npm run build` y `npm run preflight:beta`. Mantener `noindex` hasta firma clínica individual por ruta.
