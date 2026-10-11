# All Medical Tools Ultimate — Entrega V18–V23

## Base y preservación
Se partió del ZIP V17. No se eliminó código del registro ni de calculadoras originales. Las seis nuevas interfaces se agregaron como `draft` y se asociaron con IDs existentes del catálogo (43, 45, 50, 63, 64 y 65), sin crear herramientas 803+.

## V18 — Estabilización
Inspección de React Router, registro y SEOHead. La instalación npm no se completó en el entorno dentro del tiempo disponible: **NO se verificó build Vite, lint TypeScript ni interfaz visual**. Se conservó la configuración original.

## V19–V21 — Nefrología
Se agregaron seis calculadoras aritméticas: diuresis extrapolada a 24 h, balance acumulado, cambio porcentual de creatinina, brecha aniónica urinaria, relación albúmina/creatinina urinaria (albúmina mg/L, creatinina mg/dL), relación proteína/creatinina urinaria (ambas mg/dL). Los componentes ofrecen controles de entrada, unidades y advertencias de alcance.

## V22 — SEO
Se conserva ruta única `/calculadoras/<slug>` y SEOHead existente. Se añadió un generador conservador de sitemap que excluye herramientas `draft`. **React SPA con metadatos inyectados por JavaScript no equivale a SSR/prerender**, por lo que la indexación real debe verificarse tras despliegue. Dominio en código: allmedicaltools.com; confirmar titularidad antes de publicar.

## V23 — Pruebas y seguridad
`node --experimental-strip-types --test tests/renal-additional-v23.test.mjs` ejecutó 10 pruebas: 10 aprobadas. El test existente `tests/fluids-v14.test.mjs` añadió 1 prueba aprobada en ejecución conjunta. Son pruebas de cálculo, no validación clínica independiente. Las nuevas herramientas están `draft`; faltan revisión clínica de fórmulas, indicaciones, unidades, casos límite, bibliografía y licencias de otras escalas.

## Pendientes críticos antes de producción
1. `npm install`, `npm run lint`, `npm run build` en equipo con conectividad.
2. Probar navegación y UI en navegador, incluida pantalla móvil.
3. Verificar referencias científicas y unidades contra fuentes primarias y protocolos clínicos.
4. Revisar SEO técnico, prerender/SSR, sitemap, robots y Google Search Console.
5. Auditar el resto del catálogo de 800: no confundir entradas planeadas con herramientas funcionales.
6. Revisar las herramientas originales marcadas `published`: ese estado heredado no prueba que funcionen.
