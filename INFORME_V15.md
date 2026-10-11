# Informe de integración V15–V17

- Base: ZIP V14 original, sin borrar herramientas.
- ID 801 de diuresis conciliado con plaza AMT-041; ID 802 de balance hídrico con AMT-044. Se conservan slugs y rutas V14 para no romper enlaces.
- Corregida propiedad `activeTool` a `tool` en SEOHead; la propiedad anterior no existe en su interfaz TypeScript.
- Herramientas en `draft`: meta robots `noindex, nofollow`; aún no publicables.
- Aritmética hídrica: rechaza resultados no finitos por desbordamiento.
- Se agregaron pruebas de desbordamiento a las pruebas V14.
- Las 800 filas son plazas de catálogo, no 800 herramientas implementadas o clínicamente validadas.
- Pendiente: compilación Vite, revisión de interfaz, evaluación clínica independiente, auditoría SEO prerender/SSR, reconciliación del resto del catálogo.
- La ruta del dominio en canonical debe ajustarse al dominio real antes del despliegue.
