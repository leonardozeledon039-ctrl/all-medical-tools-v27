# V27 — Revisión de seguridad y estado verificable

Esta versión NO representa 800 algoritmos médicos validados. La interfaz genérica permanece bloqueada para evitar resultados inventados.

## Cambios de esta revisión
- Se añadió `noindex, follow` al HTML inicial, para que la seguridad SEO no dependa de que un robot ejecute JavaScript.
- Se sustituyó el sitemap antiguo de 827 rutas no aprobadas por un sitemap XML vacío y válido. No se anuncian como indexables herramientas sin aprobación clínica.
- Se mantiene el generador de sitemap protegido por una lista de rutas aprobadas y se incorpora un informe de cobertura de registro y código.

## Trabajo que todavía falta
1. Implementar individualmente las herramientas que llegan al fallback genérico; no inventar resultados.
2. Revisar fórmulas, unidades, límites, referencias, licencias y casos de prueba de cada herramienta.
3. Ejecutar `npm ci`, `npm run lint`, `npm test` y `npm run build` en un entorno con dependencias.
4. Auditar rutas en navegador y preparar prerenderizado o SSR para SEO real.
5. Solo después de aprobación individual, incorporar rutas a `scripts/seo-approved-routes.json` y generar sitemap con `PUBLIC_SITE_URL=https://allmedicaltools.com npm run seo:sitemap`.

**No desplegar para decisiones clínicas.**
