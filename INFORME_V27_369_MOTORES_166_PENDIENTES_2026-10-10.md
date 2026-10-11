# Informe de continuación — All Medical Tools Ultimate V27

Fecha: 10 de octubre de 2026.

## Resultado de esta entrega

- Catálogo: **800 entradas, 800 IDs y 800 slugs únicos** (auditoría estructural).
- Motores V27 explícitos conectados: **369** (eran 340).
- Componentes React antiguos enlazados: **265**; **NO** se consideran validados clínicamente por estar conectados.
- Páginas que aún usan interfaz genérica **bloqueada**: **166** (eran 195).
- Herramientas de lotes 19–30 sin motor específico: **60** (incluidas en las 166).
- Nuevas implementaciones en esta sesión: **29 motores**.

## Motores incorporados

Cada motor nuevo expone entradas con rango/unidades, referencias bibliográficas, advertencias de uso y una función matemática o una puntuación explícita. Estas referencias y pruebas NO suponen autorización de uso de una escala ni validación clínica independiente.

### Módulo V27-AE (9)

- `edad-gestacional-crl-ecografia`
- `gasto-energetico-schofield-pediatrico`
- `ganancia-peso-gestacional-iom`
- `score-pitt-bacteriemia`
- `score-improve-vte-riesgo`
- `score-improve-sangrado-medico`
- `reglas-iota-tumores-ovaricos`
- `timed-barium-esophagogram-acalasia`
- `peso-fetal-estimado-shepherd`

### Módulo V27-AF (4)

- `gravedad-pneumocystis-jirovecii`
- `criterios-gravedad-cetoacidosis-diabetica`
- `sospecha-tuberculosis-pulmonar`
- `test-supresion-dexametasona-1mg`

### Módulo V27-AG (1)

- `sofa-componentes-individuales`

### Módulo V27-AH (3)

- `score-egris-insuficiencia-respiratoria-gbs`
- `score-meds-sepsis-urgencias`
- `score-ipss-r-mielodisplasia`

### Módulo V27-AI (3)

- `score-wood-downes-ferres-bronquiolitis`
- `score-wang-bronquiolitis`
- `criterios-caird-artritis-septica`

### Módulo V27-AJ (4)

- `canadian-syncope-risk-score`
- `megos-score-pronostico-guillain-barre`
- `stess-score-estado-epileptico`
- `score-oakland-hemorragia-digestiva-baja`

### Módulo V27-AK (3)

- `score-clif-c-aclf-insuficiencia-hepatica`
- `score-clif-c-ad-cirrosis-descompensada`
- `mipi-score-linfoma-celulas-manto`

### Módulo V27-AL (2)

- `score-sedan-hemorragia-trombolisis`
- `score-abcd3-i-ait`

## Pruebas ejecutadas en el entorno actual

- **400/400** pruebas de las suites `tests/recovered-v27-*.test.mjs` y `tests/catalog-sitemap-v27.test.mjs` aprobadas.
- **244/244** comprobaciones heredadas `node scripts/test-recovered-v27.mjs` aprobadas.
- **28/28** pruebas de seguridad, navegación y asociación de identificadores aprobadas.
- **157** archivos fuente `.ts` y `.tsx` procesados por TypeScript `transpileModule`, sin errores sintácticos. Esta verificación **no** reemplaza `tsc --noEmit` ni la compilación con Vite.
- La auditoría de rutas reconoce **800** entradas sin slugs ni IDs duplicados.

## Bloqueos y riesgos antes de publicar

La barrera `node scripts/preflight-publish.mjs` rechaza el lanzamiento deliberadamente por ocho motivos:

1. **166 herramientas todavía no tienen motor explícito**; el listado individual está en `reports/v27-fallback-tools.csv`.
2. **60 de esas herramientas corresponden a los lotes 19–30** (listado en `reports/v27-remaining-batches19-30.csv`).
3. El HTML conserva `noindex` preventivo.
4. Las rutas aprobadas para SEO siguen vacías (`scripts/seo-approved-routes.json`).
5. No hay dependencias instaladas (`node_modules`) y **no se verificó `vite build`**.
6. No se ha comprobado un paquete `dist/index.html` de producción.
7. Falta revisión clínica independiente de **cada una** de las 800 páginas, incluidas las 265 interfaces React antiguas.
8. Falta revisión de derechos/licencias de cuestionarios y escalas.

Se intentó instalar dependencias npm, pero el entorno agotó el tiempo y no pudo descargarlas todas. No se atribuye un resultado de compilación que no se realizó.

La PELD vigente para priorización de trasplantes usa datos modificados desde julio de 2023; no se ha implementado la fórmula clásica de 2002 como si representara la política vigente. Referencia: https://www.hrsa.gov/optn/data-calculators/allocation-calculators/peld-calculator

## Ejecución local cuando npm esté disponible

```bash
npm install
npm run test:v27-current
npm run test:recovered
npm run test:safety
npm run audit:routing
npm run audit:v27
npm run lint
npm run build
npm run preflight:publish
```

**Advertencia:** `npm run preflight:publish` debe seguir fallando mientras estas condiciones no estén resueltas. No habilitar masivamente el SEO ni retirar bloqueos solo para que la comprobación pase.

**Estado de entrega: código mejorado y pruebas parciales satisfactorias; no listo para despliegue clínico público.**
