# Estado de las fases 1 y 2 — auditoría reproducible

## Fase 1: compilación
- Se intentó `npm install --ignore-scripts --no-audit --no-fund --prefer-offline`; excedió el tiempo disponible y no instaló las dependencias.
- `npm run lint` sigue fallando por paquetes/tipos ausentes (React, Vite, Node, etc.). No se certifica el build.
- `node scripts/audit-local-imports.mjs`: 325 imports relativos en 177 archivos, sin incidencias.
- `node scripts/audit-explicit-engines.mjs`: 472 motores registrados, 2644 rechazos de entradas inválidas, 0 errores y 0 advertencias de esta auditoría.
- Las 9 pruebas seleccionadas de motores recientes y bloqueo de pendientes pasaron.

## Fase 2: revisión clínica
- Se generó `docs/FASE2_MATRIZ_REVISION_CLINICA.csv` con las 800 rutas y su clase de implementación.
- **Ninguna** herramienta se declara clínicamente aprobada por esta auditoría. La presencia de un motor y las pruebas sintéticas no sustituyen la comprobación con fuentes originales y revisión independiente.
- Los 63 fallback deben mantenerse bloqueados y sin indexar.
- Priorizar validación por riesgo: medicación, reanimación, neonatología, pediatría y pronóstico; comparar cada algoritmo con la fuente primaria, casos extremos, unidades, límites y contraindicaciones.

## Para completar las fases
1. En un entorno con acceso a npm, ejecutar `npm ci` (o `npm install` si no hay lockfile), `npm run lint`, `npm run build`, `npm test` y `npm run verify:staging`.
2. Corregir los errores reales que aparezcan tras instalar dependencias; verificar el HTML prerenderizado y la navegación.
3. Realizar revisión clínica por herramienta, registrar referencia/versionado, casos de referencia, revisor y decisión de publicación.
4. Mantener `noindex` en las páginas no aprobadas.
