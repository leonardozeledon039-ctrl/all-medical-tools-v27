# Informe V25 — Estabilización verificable

## Completado
- Se incorporó `npm run test:medical`, que ejecuta los cuatro archivos de pruebas con soporte de TypeScript para Node 22.
- Se sustituyó el sitemap que incluía automáticamente herramientas `published` por un sistema de aprobación explícita en `scripts/seo-approved-routes.json`.
- El generador requiere `PUBLIC_SITE_URL` (dominio HTTPS real) y rechaza rutas desconocidas. La lista inicial está vacía por seguridad: **ninguna herramienta ha recibido aprobación clínica de publicación**.
- Se conservaron todos los componentes y calculadoras existentes.

## Pendiente / límites
- La instalación de dependencias mediante npm no terminó dentro del tiempo disponible. **No se verificaron** `vite build`, `tsc --noEmit` ni el navegador.
- Las pruebas son numéricas y de validación de entrada, no validación clínica independiente.
- Antes de publicar: confirmar dominio, revisar licencias y fuentes médicas, probar interfaz y aprobar individualmente rutas para sitemap.

## Uso
`npm install` y luego `npm run lint`, `npm run build`, `npm run test:medical`.
Para sitemap, añadir únicamente rutas aprobadas al JSON y ejecutar `PUBLIC_SITE_URL=https://tu-dominio-real npm run seo:sitemap`.
