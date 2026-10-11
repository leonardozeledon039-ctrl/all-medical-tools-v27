# Continuación V27 — controles verificables

## Implementado en esta revisión
- Cuatro pruebas de regresión de seguridad (`tests/v27-safety.test.mjs`), ejecutadas: 4/4 correctas.
- CI actualizada para ejecutar también las pruebas TypeScript y las pruebas Node `.mjs`, además de TypeScript y build.
- Comando `npm run test:safety`.

## No realizado / no validado
- No se implementaron los algoritmos clínicos faltantes; las herramientas con fallback siguen bloqueadas.
- No se ejecutaron `npm test`, `npm run lint` ni `npm run build` por falta de `node_modules` en el paquete.
- No se aprobó ninguna ruta para indexación.
- Las pruebas añadidas son verificaciones estáticas de seguridad, no validación clínica de las 800 herramientas.

## Siguiente trabajo
Identificar cada herramienta que usa fallback, asociarla a un algoritmo específico respaldado por bibliografía primaria, probar casos límite y aprobar SEO por herramienta solo tras revisión.
