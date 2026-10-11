# V24 — estabilización y auditoría reproducible

## Cambios
- Se corrigió la importación de TypeScript en `tests/renal-regression.test.ts` para permitir la ejecución con Node 22 y `--experimental-strip-types`.
- Se incorporó `scripts/audit-registry.mjs` para revisar entradas, identificadores y slugs duplicados.
- Se retiró la afirmación no verificada de «372 herramientas» de la descripción principal y de un botón de navegación.
- Se ajustó la precedencia del canonical de SEOHead para usar la URL real suministrada por la ruta.

## Verificaciones ejecutadas
- `node scripts/audit-registry.mjs`: 66 entradas detectadas por heurística (58 `published`, 8 `draft`), sin IDs ni slugs repetidos en las entradas extraídas. No confirma funcionalidad.
- `node --experimental-strip-types --test tests/renal-additional-v23.test.mjs tests/renal-regression.test.ts tests/fluids-v14.test.mjs`: 12 subpruebas de Node aprobadas (incluye 14 casos registrados por el script de fluidos y 7 aserciones en regresión renal).
- `npm ci`: no puede ejecutarse porque el ZIP no incluye package-lock.json.
- `npm install`: agotó el tiempo disponible sin completar; no se pudo ejecutar `vite build`, `tsc` ni comprobar visualmente el navegador.

## Limitaciones y seguridad
- Los 58 registros `published` son etiquetas heredadas, no 58 validaciones clínicas.
- Las 8 herramientas `draft` deben seguir excluidas de indexación hasta revisión clínica y de UI.
- El SEO dinámico por JavaScript no garantiza indexación; hace falta comprobar renderizado para buscadores o prerender/SSR.
- No se ha confirmado el dominio de despliegue ni la titularidad de `allmedicaltools.com`; ajustar canonical y sitemap al dominio real antes de publicar.
- No se ha realizado revisión clínica independiente ni revisión de licencias.
- No se han incorporado calculadoras nuevas en V24: se priorizó estabilización y pruebas reproducibles.
