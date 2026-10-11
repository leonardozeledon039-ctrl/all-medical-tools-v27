# Correcciones CI V27 — 11 octubre 2026

## Cambios
- 27 archivos de pruebas de motores recuperados y el ejecutor de regresiones usan `isolatedTscArgs`, compatible con TypeScript 5 y 6. TypeScript 6 requiere `--ignoreConfig` al compilar archivos aislados cuando existe `tsconfig.json` (TS5112). No se modificaron fórmulas médicas.
- `tests/release-visibility.test.mjs` verifica que HomeDashboard, CategoryView y GlobalSearchModal utilicen `isReleaseCandidate`, que excluye rutas genéricas y suspensiones clínicas, en vez de exigir el nombre antiguo `hasSpecificInterface`.
- Se conserva el cambio previo de `tests/expanded-v27.test.mjs` que separa unicidad de 472 motores de los 54 ejemplos de referencia.

## Verificación en este entorno
- `node --test tests/release-visibility.test.mjs`: 3/3 aprobadas.
- `node --test tests/recovered-v27-ap.test.mjs`: 7/7 aprobadas con TypeScript local.
- `node --test tests/*.test.mjs`: 395/420 aprobadas, 25 fallos locales restantes, varios por dependencias no instaladas o configuración del ejecutor. No equivale a la CI con dependencias completas.
- La compilación Vite de producción y la CI remota aún NO están confirmadas. Subir el ZIP y verificar GitHub Actions.

## Advertencias
- No cambiar motores ni declarar validación clínica por el hecho de que la CI pase.
- La instalación CI usa temporalmente `bun install --no-save`; restaurar un lockfile reproducible antes de lanzamiento estable.
- Mantener la beta noindex hasta auditoría y aprobación clínica.
