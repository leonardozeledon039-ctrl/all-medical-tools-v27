# All Medical Tools V27 — continuación real (módulos O/P/Q)

**Fecha:** 10-10-2026. **Estado: NO APTO PARA PUBLICACIÓN CLÍNICA NI INDEXACIÓN MASIVA.**

## Cambios verificables

- Ocho implementaciones nuevas con formularios conectados al mismo despachador `calculateExpanded` (archivos `src/calculators/recoveredV27O.ts`, `P.ts`, `Q.ts`).
- A partir del ZIP **V27 209 motores específicos**, el subcatálogo de lotes 19–30 pasa a **217/284**, con **67 sin motor específico**. Son cifras estructurales, no una validación médica.
- 800 entradas del catálogo, 800 IDs y 800 slugs únicos; auditoría realizada con `python scripts/audit-v27-coverage.py`.
- Se conservan los 800 registros y las rutas anteriores; `SEOHead` calcula un único enlace canonical `/calculadoras/:slug` por herramienta.
- El generador de sitemap anterior solo examinaba `toolsRegistry.ts`, perdiendo muchas rutas declaradas en `batch*_entries.ts`. Se corrigió para inspeccionar todas las entradas con `scripts/catalog-routes.mjs`. Solo incluye páginas **aprobadas expresamente** en `scripts/seo-approved-routes.json`. Si la lista está vacía, **no sobrescribe** el sitemap existente.
- Se eliminaron afirmaciones editoriales engañosas en el catálogo sobre SNOT-22 (no ordena cirugía), PIO corregida (no existe conversión universal con paquimetría), GIOP (no prescribe fármacos), SLEDAI (10 días, sin recomendaciones automáticas de inmunosupresión), Detsky (suma histórica, no probabilidad calibrada), potencia observada post-hoc (desaconsejada), Sartorius (se implementa original, no versión modificada), Kernahan (no plan quirúrgico), MGD (registro descriptivo) y APACHE II (UCI, no mortalidad individual).
- Los registros de lote marcados `needs-review` siguen mostrando una advertencia en la interfaz y sin indexación. El SEO no publica sus afirmaciones clínicas sin verificar.

## Ocho herramientas implementadas

1. **Detsky modificado (1986):** suma de diez familias de factores según tabla publicada; diferenciado de probabilidades Bayesianas y de guías perioperatorias contemporáneas.
2. **SLEDAI-2K:** 24 descriptores binarios con pesos 8/4/2/1, máximo 105; únicamente si son atribuibles a lupus y dentro de 10 días. No se prescribe terapia.
3. **Sartorius ORIGINAL 2003:** lesiones y distancias por región, rechazo de inconsistencias; no confundir con variante modificada 2009. El formulario cubre ocho regiones definidas; otras localizaciones requieren adaptación.
4. **Ajuste de FRAX por corticoides:** ajusta resultados FRAX preexistentes (que YA deben haber registrado exposición a corticoides); nunca calcula FRAX de cero.
5. **Potencia estadística bajo efecto HIPOTÉTICO:** aproximación normal de dos muestras iguales, explícitamente **NO** potencia post-hoc calculada a partir del efecto observado.
6. **MGD:** registro descriptivo de signos de margen palpebral, expresibilidad, calidad del meibum y pérdida glandular; suma informativa, sin umbral diagnóstico validado.
7. **Kernahan Y:** mapa descriptivo de nueve zonas anatómicas; el número de zonas marcadas **no** es escala de gravedad.
8. **APACHE II original:** puntuación aritmética para adultos en UCI, peores valores de primeras 24 h, bifurcación FiO₂/PaO₂/A-a, edad y cronicidad; jamás se transforma automáticamente en mortalidad o conducta terapéutica.

## Pruebas ejecutadas

| Comprobación | Resultado |
|---|---|
| `npm run test:recovered:latest` | **113/113 pruebas aprobadas** (J–Q y sitemap) |
| `node scripts/test-recovered-v27.mjs` | **244 comprobaciones aprobadas**, 114 fixtures del motor anterior |
| `node --experimental-strip-types --test tests/recovered-v27-i.test.mjs` | Pendiente de repetición en esta ronda; la versión previa informó 8 aprobadas |
| `node --test tests/v27-safety.test.mjs` | **4/4 aprobadas** |
| `tsc ... src/calculators/expandedV27.ts` | **0 errores** para los motores autónomos |
| Análisis sintáctico TypeScript/TSX con TypeScript global | **136 archivos, 0 errores de análisis** |
| `python scripts/audit-v27-coverage.py` | **800/800 únicos, 67 pendientes en lotes 19–30** |
| `node scripts/preflight-publish.mjs` | **Rechazado expresamente**, publicación NO autorizada |
| `npm install --offline` | Sin dependencias disponibles en caché (p. ej. @google/genai) |
| `npm run lint` / `npm run build` | **No certificables** sin instalar dependencias; no asumir éxito |

## Referencias identificables para la auditoría médica

- Detsky 1986 y tabla resumida: https://www.aafp.org/pubs/afp/issues/2002/1115/p1889.html
- SLEDAI-2K: https://pmc.ncbi.nlm.nih.gov/articles/PMC11267658/
- Sartorius y revisiones: https://pmc.ncbi.nlm.nih.gov/articles/PMC10149852/
- Ajuste de FRAX y GC: https://pmc.ncbi.nlm.nih.gov/articles/PMC5997116/
- Crítica de potencia observada: https://pmc.ncbi.nlm.nih.gov/articles/PMC11193916/
- Meibomio: https://pmc.ncbi.nlm.nih.gov/articles/PMC10276722/
- Kernahan: https://pmc.ncbi.nlm.nih.gov/articles/PMC3891101/
- APACHE II tabla original: https://www.msdmanuals.com/professional/multimedia/table/acute-physiologic-assessment-and-chronic-health-evaluation-apache-ii-scoring-system

**Advertencia:** Contrasté definiciones y aritmética con estas fuentes para implementar y probar módulos, pero esto no significa que autores/entidades los hayan certificado, ni que la aplicación esté médicamente validada. Algunas escalas/instrumentos requieren autorización de reproducción y traducción. Los campos de observación deben ser valorados por profesionales.

## Bloqueos restantes

1. **67 herramientas de lotes 19–30** aún sin lógica específica; listado en `reports/v27-remaining-batches19-30.csv`. Entre ellas hay algoritmos de antídotos, reanimación, reversión de anticoagulantes, escalas con licencias y modelos de predicción que dependen de coeficientes/versiones particulares.
2. Revisión clínica de **todo el catálogo de 800**, no solo los motores implementados en esta tanda: fisiología, referencias, contraejemplos, unidades, rangos, edad, versiones y derechos de reproducción.
3. Instalar dependencias en entorno con acceso a registro de npm, ejecutar `npm run lint`, `npm run build`, `npm test`, pruebas end-to-end, pruebas móviles y acceso directo/recargas de rutas.
4. Resolver el problema de prerenderizado/SSG para indexación de todas las páginas SPA; activar únicamente aquellas con contenido y algoritmos aprobados por revisor clínico.
5. Revisar políticas de privacidad, no registrar datos personales ni asociar resultados a decisiones clínicas automatizadas sin garantías.

**No hay autorización para subir públicamente la web como herramienta clínica validada.** Esta entrega es un incremento de código auditable para posteriores revisiones.
