# All Medical Tools V27 — Estado de la versión candidata de 733

**Trabajo realizado:** rama/copia de fuente derivada del ZIP `All_Medical_Tools_V27_AUDITORIA_265_COMPONENTES.zip`.

## Conteos comprobados

| Categoría | Cantidad |
|---|---:|
| Catálogo total | 800 |
| V27 con motor explícito | 472 |
| Componentes React heredados conectados | 265 |
| Suspendidos dentro de los heredados | 4 |
| Candidatos beta para listado público | **733** |
| Sin motor, fuera del despliegue | 63 |
| Rutas clínicamente aprobadas | **0** |
| Rutas indexables aprobadas | **0** |

## Modificaciones efectivas de código

1. `src/data/availability.ts`: nueva distinción entre componente conectado y candidata beta, con exclusión expresa de las cuatro suspensiones.
2. `HomeDashboard`, `CategoryView`, `GlobalSearchModal`, `Navbar`, `Footer`: catálogo, búsqueda y contadores reflejan las 733 candidatas sin anunciar 67 como disponibles.
3. `CalculatorRenderer`: enlaces a herramientas relacionadas limitados a candidatas; bloqueos originales siguen activos.
4. `SEOHead`, `generate-sitemap.mjs`, `prerender-static-tools.mjs`, `build-release-review-matrix.mjs`: bloqueo de SEO e indexación para suspendidas incluso si alguien añadiera una aprobación errónea.
5. `package.json`: build preparado para prerenderizar solo las 733 páginas; las 67 excluidas no tienen página HTML individual de producción.
6. `vercel.json`: configuración sugerida para despliegue en hosting externo una vez pase la compilación.
7. `scripts/prepare-release-733.mjs`: inventario individual (`reports/INVENTARIO_PUBLICACION_733.csv`) y resumen (`reports/ESTADO_PUBLICACION_733.json`).
8. `tests/release-733-*.test.mjs`: verificación de conteos, exclusiones, HTML de las 733 páginas y seis pruebas aritméticas limitadas.
9. CI de GitHub Actions: incluye la nueva puerta de auditoría `npm run audit:release-733`.

## Pruebas ejecutadas realmente

- Auditoría de sintaxis TS/TSX: **177 archivos**, **0 errores de sintaxis**.
- Auditoría de importaciones locales: **327 importaciones**, **0 errores**.
- Batería recuperada: **535/535 aprobadas**.
- `npm run verify:staging`: **EXIT 0**.
- `npm run audit:release-733`: **EXIT 0**, incluyendo generación estática aislada de exactamente **733 páginas HTML**, con 67 excluidas.
- `npm run test:release`: **4/4 aprobadas**.
- Doctor de manifiesto/lockfile: **sin inconsistencias**.

## Comprobaciones NO superadas / NO ejecutadas

- **Instalación Bun**: no disponible en esta máquina; `npm ping` a `registry.npmjs.org` dio `EAI_AGAIN` (DNS), sin dependencias descargables.
- **`npm run lint` completo, `vite build`, `preflight:beta` del sitio compilado y pruebas navegador**: no verificables localmente.
- **Validación clínica individual, evaluación de derechos de autor/licencias, revisión independiente profesional**: no realizadas; no hay certificación clínica.
- **Hosting en línea / DNS / dominio**: no se ha conectado ni publicado.

## Veredicto

**Lista como fuente de una beta técnica a compilar en CI. No apta todavía para lanzamiento clínico ni SEO abierto.**

Continuar con GitHub Actions + alojamiento conectado; si compila, hacer pruebas E2E y validaciones clínicas individuales antes de abrir indexación.
