# Estado comprobado de las fases 1 y 2

## Fase 1
- Auditoría de 800 rutas: aprobada (472 motores V27, 265 componentes antiguos, 63 fallback).
- 177 archivos TS/TSX: sin errores de sintaxis en el auditor.
- 325 importaciones relativas: sin errores.
- 535 pruebas recuperadas: 535 aprobadas, 0 fallidas.
- npm ci: no aplicable: no existe package-lock.json. El repositorio incluye bun.lock y CI que usa bun install --frozen-lockfile.
- Instalación Bun, lint de TypeScript, build Vite, prerender y pruebas en navegador: NO VERIFICADOS en este entorno sin dependencias.

## Fase 2
- 472 motores V27: auditoría de registro y 2644 casos de entradas inválidas aprobados.
- Matriz de 800 herramientas regenerada.
- 0 herramientas con aprobación clínica individual documentada.
- 0 rutas aprobadas para indexación.
- No se ha realizado comparación clínica independiente caso por caso de los 737 módulos conectados.
- La auditoría estática NO es certificación clínica.

## Requisitos para cierre
1. Ejecutar CI en GitHub Actions con Bun 1.3.2 y Node 22 y resolver cualquier fallo de lint, test y build.
2. Probar manualmente la web compilada en navegador móvil y escritorio.
3. Revisar cada calculadora contra fuentes originales, con casos clínicos de referencia y revisión profesional firmada.
4. Mantener noindex para páginas sin aprobación; no publicar como herramientas clínicas validadas.
