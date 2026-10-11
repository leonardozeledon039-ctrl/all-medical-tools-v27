# All Medical Tools Ultimate — paquete para Google AI Studio

## Importación
1. Guarda este ZIP como respaldo. Extrae la carpeta `app`.
2. En Google AI Studio (Build), abre el proyecto existente y sustituye/actualiza **los archivos del proyecto** por los de `app`, preservando una copia de la versión anterior. Si la interfaz no permite importar un ZIP o carpeta directamente, sube los archivos mediante el editor del proyecto o el repositorio Git vinculado; no pegues el ZIP en el prompt esperando que lo ejecute.
3. Conserva la estructura `src/`, `public/`, `scripts/`, `package.json`, `vite.config.ts`, `index.html` y `firebase.json`.
4. Instala las dependencias con `npm install`, luego `npm run lint`, `npm run test:medical`, `npm run build` y `npm run dev`.
5. Verifica la portada, búsqueda, rutas `/calculadoras/...`, y cada calculadora en el navegador. No publiques sin revisión clínica.

## SEO y rutas
- Se usa `BrowserRouter` para URLs reales sin `#`; el alojamiento debe redirigir todas las rutas a `index.html`. `firebase.json` ya contiene esa regla. Si el hosting no admite fallback SPA, configura una reescritura equivalente.
- Las rutas antiguas `/#/calculadoras/...` pueden seguir abriendo la portada; actualiza los enlaces públicos antiguos con redirecciones apropiadas antes de publicar.
- `scripts/seo-approved-routes.json` comienza vacío: ninguna calculadora se considera clínicamente aprobada para indexación.
- Para generar `sitemap.xml`, configura `PUBLIC_SITE_URL=https://tu-dominio-real` y aprueba individualmente rutas verificadas antes de ejecutar `npm run seo:sitemap`.
- Un SPA sin prerenderizado/SSR no garantiza indexación individual en Google. Para SEO competitivo, añadir prerenderizado o SSR de páginas revisadas, contenido propio y Search Console.

## Seguridad
- No introduzcas claves API en `src/`, ni variables `VITE_*` que contengan secretos. Las claves de Gemini deben gestionarse del lado del servidor mediante secretos de AI Studio.
- Las calculadoras son herramientas de apoyo, no sustituyen juicio clínico. Requieren revisión de fórmulas, unidades, población aplicable, licencias y pruebas de interfaz.

## Verificaciones de esta entrega
Se han ejecutado pruebas locales con Node y auditorías de estructura. No se certifica compilación Vite ni revisión clínica independiente hasta que las dependencias estén instaladas y se ejecuten en el entorno de destino.
