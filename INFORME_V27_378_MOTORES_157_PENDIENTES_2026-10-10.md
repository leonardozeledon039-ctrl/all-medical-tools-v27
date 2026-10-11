# All Medical Tools Ultimate V27 — informe de corrección y publicación (10-10-2026)

## Estado comprobado

- Catálogo: **800** rutas con identificadores y slugs únicos, de acuerdo con la auditoría estática.
- **378** herramientas dirigidas a un motor explícito V27, **265** dirigidas a componentes React anteriores y **157** sin motor específico (bloqueadas en la interfaz). La presencia de un motor o componente no acredita corrección clínica.
- Revisión con firma y fecha de un profesional competente: **0/800**. Rutas aprobadas para indexación: **0/800**. Este valor refleja el registro de aprobaciones disponible, no una opinión sobre todas las fórmulas.
- Archivo de auditoría individual: `reports/REVISION_RUTA_POR_RUTA_V27.csv` (800 filas de herramientas).
- Resumen de publicación: `reports/RELEASE_STATUS_V27.json`.

## Nueve motores añadidos a V27

1. Lille (respuesta en hepatitis alcohólica, modelo histórico, sujeto a los criterios clínicos originales).
2. Criterios King's College de insuficiencia hepática aguda (clasificación histórica, no indicación automática de trasplante).
3. HAT (riesgo histórico de hemorragia sintomática tras trombólisis).
4. DRAGON (pronóstico histórico de ictus tras trombólisis).
5. CDAI para enfermedad de Crohn (diario de siete días y variables clínicas).
6. ARISCAT (riesgo de complicaciones pulmonares postoperatorias).
7. POSSUM (morbimortalidad quirúrgica a partir de sus componentes).
8. P-POSSUM (riesgo de mortalidad quirúrgica, ecuación independiente).
9. Flamm–Geiger (estimación histórica de éxito de parto vaginal tras cesárea).

Código: `src/calculators/recoveredV27AM.ts` y `src/calculators/recoveredV27AN.ts`. Enlaces: `src/calculators/expandedV27.ts`. Casos de prueba: `tests/recovered-v27-am.test.mjs` y `tests/recovered-v27-an.test.mjs`.

Estos motores incluyen controles de entrada y advertencias. **No son instrumentos clínicos certificados ni justifican por sí solos decisiones de tratamiento.** Los modelos antiguos pueden requerir reconsiderar su vigencia antes de uso público.

## Pruebas realmente ejecutadas aquí

- `node --experimental-strip-types --test tests/recovered-v27-*.test.mjs tests/catalog-sitemap-v27.test.mjs`: **412 aprobadas, 0 fallidas**.
- `node --test tests/v27-safety.test.mjs tests/v27-router-safety.test.mjs tests/v27-routing-identity.test.mjs tests/release-visibility.test.mjs tests/static-seo-prerender.test.mjs`: **32 aprobadas, 0 fallidas**.
- `node scripts/test-recovered-v27.mjs`: **244 comprobaciones de casos de referencia, 0 fallos**; incluye compilación de los módulos recuperados con el TypeScript global disponible.
- `node scripts/audit-render-routing.mjs`, `node scripts/sync-availability.mjs` y `node scripts/build-release-review-matrix.mjs`: completados para generar inventario, cobertura y CSV.

**Pruebas pendientes:** no se logró instalar todas las dependencias npm en este entorno; por ello **no se certifican `npm run lint`, `npm test` completo ni `npm run build`/prerender**. Las pruebas ejecutadas no son una auditoría clínica externa de las 800 herramientas. Los componentes React heredados requieren verificación individual.

## Plan de publicación seguro

1. Subir este proyecto solamente a un **repositorio privado o entorno de pruebas**, sin presentar la versión como apta para cálculos de pacientes.
2. En un entorno con Internet y Node 22, ejecutar `npm install`, `npm run audit:release`, `npm run lint`, `npm test`, `node --import tsx --test tests/*.test.mjs`, `npm run build` y `npm run preflight:beta`. Resolver cualquier error antes de seguir. El GitHub Action incluido propone estos controles.
3. Resolver las **157 herramientas pendientes** con algoritmos verificados, y revisar los **265 componentes heredados** y los motores V27 uno por uno; comprobar validez, actualidad, referencias, unidades, casos límites, contraindicaciones y licencias de escalas.
4. Obtener revisión médica y editorial documentada por ruta, antes de marcarla en `scripts/clinical-approvals.json` y en `scripts/seo-approved-routes.json`.
5. Solo entonces indexar las rutas aprobadas, regenerar sitemap, probar las páginas prerenderizadas, revisar política de privacidad, derechos, accesibilidad y vincular el dominio `allmedicaltools.com`.

La indexación `noindex` permanece intencionalmente activada para las páginas no aprobadas. **No publicar hoy como plataforma clínica ni anunciar 800 calculadoras validadas.**
