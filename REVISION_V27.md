# V27 — Corrección de seguridad inicial

## Corregido
- `GenericClinicalToolView` ya no genera clasificaciones de riesgo mediante tres casillas genéricas, edad, peso o estado subjetivo.
- Las rutas que recaen en el fallback ahora presentan un estado explícito de **cálculo no disponible** sin resultado médico.
- Se conserva el catálogo y sus slugs, sin afirmar que todas las entradas estén validadas.

## Pendiente antes de publicación
- Implementar y verificar algoritmos individuales para todas las rutas que todavía usan el fallback.
- Validar independientemente fórmulas y valores de referencia de los componentes específicos, especialmente medicamentos, pediatría, obstetricia y cuidados críticos.
- Auditar las 800 rutas en tiempo de ejecución, las pruebas y el sitemap. La allowlist SEO está vacía y requiere revisión editorial.
- Ejecutar TypeScript, pruebas y build en un entorno con dependencias instaladas.

**No publicar esta versión para uso clínico.**
