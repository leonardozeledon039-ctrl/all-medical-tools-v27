> **Rediseño V27 — Tema clínico luminoso (octubre 2026):** la portada, navegación, catálogo, especialidades y páginas de calculadora usan la línea visual de la imagen 1. Consulta [INFORME_REDISENO_CLINICO_V27.md](INFORME_REDISENO_CLINICO_V27.md). Las 733 herramientas continúan en revisión clínica; `noindex` permanece activo.

> **Actualización V27 (ronda de 96 pendientes):** 454 motores específicos ejecutables, 265 componentes heredados por auditar, 81 fichas pendientes. Ver `INFORME_V27_454_MOTORES_81_PENDIENTES.md`. No se ha verificado build Vite ni aprobado contenido para indexación o uso clínico.

# All Medical Tools Ultimate V27

Catálogo web React + TypeScript + Vite con **800 fichas**. Esta copia está preparada para **revisión técnica y despliegue de vista previa**, no para uso clínico o indexación generalizada.

## Estado comprobado (10 de octubre de 2026)

- 800 identificadores y 800 slugs únicos en el catálogo.
- 412 motores específicos V27 **conectados**, 265 rutas hacia componentes React anteriores **sin revisión clínica individual** y 123 rutas sin motor específico.
- Las fichas sin motor están identificadas en el catálogo, el buscador y las vistas de especialidad; no deben producir resultados clínicos.
- SEO bloqueado por defecto; `scripts/seo-approved-routes.json` y `scripts/clinical-approvals.json` empiezan vacíos.
- La generación estática crea 800 páginas con canonical individual y `noindex` para aquellas sin aprobación.
- Falta una compilación completa confirmada en un entorno con todas las dependencias instaladas y una validación clínica independiente.

## Ejecutar localmente

Requiere Node.js 22 y npm con acceso a sus dependencias:

```bash
bun install --frozen-lockfile
npm run doctor:build
npm run dev
```

No se necesita una clave de Gemini para los cálculos locales actuales.

## Verificar antes de subir

```bash
npm run coverage:sync
npm run test:prerender
npm run lint
npm test
node --import tsx --test tests/*.test.mjs
npm run build
npm run preflight:beta
```

La compilación produce `dist` con 800 HTML estáticos de metadatos; la interfaz continúa siendo React. La versión de prueba mantiene un `noindex` preventivo. La comprobación **`npm run preflight:publish` falla deliberadamente** hasta que se complete la auditoría clínica, las licencias y los demás requisitos.

Para subir a GitHub, desplegar una vista previa y habilitar SEO solo tras las revisiones correspondientes, siga `GUIA_PUBLICACION_SEGURA_V27.md`.


## Diagnóstico de compilación (continuación)

Se corrigieron referencias ESM en `vite.config.ts`, se retiraron dependencias no utilizadas y se declararon tipos React/React DOM. El verificador `node scripts/doctor-build.mjs --manifest` valida consistencia de `package.json` y `bun.lock` sin red. **La compilación de producción sigue pendiente de ejecutarse en un entorno con acceso a npm o Bun**; la prueba sintética de prerender no sustituye Vite. Vea `docs/COMPILACION_V27.md`.

### Continuación de motores V27 (419 específicos, 116 pendientes)

La versión actual contiene siete motores de investigación/medición adicionales en `src/calculators/recoveredV27AX.ts`, conectados al despacho `expandedV27.ts`. Consulte `INFORME_V27_419_MOTORES_116_PENDIENTES.md` para el alcance, las fuentes y las pruebas ejecutadas. **No existe certificación clínica ni compilación Vite aprobada**; todas las rutas continúan sin aprobación de indexación.


## Continuación V27 — 423 motores y 112 fichas pendientes (10-oct-2026)

- Se añadieron 4 motores explícitos en `src/calculators/recoveredV27AY.ts`: clasificación de dengue OMS/CDC (sin prescribir fluidos), Grobman VBAC 2021, SNAPPE-II y Gupta MICA 2011.
- Los 112 pendientes mantienen un bloqueo explícito sin resultado numérico y cuentan con motivo específico en `src/data/pendingEngineReasons.json`.
- **El mero registro de un motor no demuestra precisión ni aprobación clínica.** Toda ruta continúa no indexable hasta revisión documentada.
- El registro de qué se resolvió está en `REGISTRO_CORRECCIONES_116_V27.csv`, y las 112 fichas pendientes en `INVENTARIO_V27_112_MOTORES_PENDIENTES.csv`.
- Pruebas de esta ronda sin dependencias de npm: `node --experimental-strip-types --test --test-concurrency=3 tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs tests/v27-pending-blockers.test.mjs`.
- La compilación `npm run build` necesita dependencias instaladas (`vite`); no fue verificada en este entorno.

## Actualización farmacológica V27 (10-10-2026)

16 motores AZ añadidos (439 V27, 265 antiguos y 96 sin motor); ver `INFORME_FARMACOLOGIA_V27_439_MOTORES_96_PENDIENTES.md`. Noindex sigue activo; no equivale a autorización clínica ni compilación certificada.


## Continuación V27-BC (2026-10-10)

461 motores V27, 265 componentes heredados y 74 fichas bloqueadas. Ver `INFORME_V27_461_MOTORES_74_PENDIENTES.md`. Ejecutar `npm run test:v27-bc` para verificar la ronda. No indexar sin aprobación clínica individual.

## Actualización V27: 470 motores específicos, 65 pendientes (2026-10-10)

La ronda BD añade nueve motores delimitados y pruebas en `tests/recovered-v27-bd.test.mjs`.
Ejecute `npm run test:v27-bd`; se incluye en `verify:staging`.
`INFORME_V27_470_MOTORES_65_PENDIENTES.md`, `REGISTRO_V27_RONDA_74.csv` e
`INVENTARIO_V27_65_PENDIENTES.csv` documentan el alcance, restricciones y
bloqueos. La ausencia de compilación Vite certificada y de aprobación clínica
independiente impide publicar estas páginas como herramientas clínicas.
No convertir automáticamente el estado `v27-explicit` en autorización `index`.
