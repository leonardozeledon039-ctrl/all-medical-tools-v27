# All Medical Tools Ultimate V27 — Recuperación y controles de publicación

**Fecha:** 10 de octubre de 2026. **Estado:** NO APTO PARA PUBLICACIÓN CLÍNICA NI INDEXACIÓN MASIVA.

## Resultado real de esta intervención

- Catálogo: **800 registros** con **800 IDs** y **800 slugs únicos** (auditoría estructural).
- Lotes 19–30: **284 herramientas catalogadas**, **209 motores específicos presentes** y **75 sin motor específico**.
- **37 motores incorporados en esta intervención** (módulos `recoveredV27J.ts`, `K.ts`, `L.ts`, `M.ts`, `N.ts`): 21 + 6 + 4 + 5 + 1. El punto de partida eran 172 de 284 y 112 pendientes.
- La mera presencia de un motor en código **NO** acredita exactitud, seguridad clínica, licencia ni eficacia médica. Cuatro de las incorporaciones son recursos educativos interactivos, no calculadoras numéricas.
- 75 pendientes: inventario individualizado en `reports/v27-remaining-batches19-30.csv`.
- Algunas fichas médicas erróneas del catálogo fueron corregidas, incluidas la clasificación de Csendes (Mirizzi, no una escala general de fístulas digestivas) y la imposibilidad de convertir BNP a NT-proBNP mediante un factor universal.
- Los controles existentes impiden que herramientas sin motor específico calculen resultados ficticios.

## Familias añadidas

`J` — lupus (SLICC, EULAR/ACR 2019), ACG/PMR, criterios de EULAR, melanoma, clasificación de Csendes, IPMN, índice biespectral, superficie corporal, Calvert, conversiones de 20 analitos, factores ácido–base y reacciones adversas.

`K` — puntuaciones FFS, YMRS, HAM-A, Y-BOCS, MDQ y MADRS; **licencias y corrección editorial de ítems pendientes antes de uso comercial**.

`L` — cuatro recursos interactivos educativos (niveles ganglionares, localización de fracturas mandibulares, escenarios OSCE y banco de preguntas de farmacología); no son escalas clínicas validadas.

`M` — G10 de colecistectomía, PaP, Cairo-Bishop con limitaciones explícitas, CARG y HAQ-DI. Las reglas no deben usarse para decidir tratamientos sin revisión clínica.

`N` — índice de exposición a vasopresores según Goradia para investigación **exclusivamente**, no un conversor de dosificación ni protocolo terapéutico.

## Ejecución de pruebas

Comandos ejecutados en el entorno de esta revisión:

| Comando | Resultado |
|---|---|
| `npm run test:recovered:latest` | **72/72 pruebas** aprobadas (nuevos módulos J, K, L, M, N) |
| `node scripts/test-recovered-v27.mjs` | **244 comprobaciones** aprobadas (114 motores cubiertos por fixtures preexistentes) |
| `node --experimental-strip-types --test tests/recovered-v27-i.test.mjs` | **8/8** |
| `node --test tests/v27-safety.test.mjs` | **4/4** |
| `tsc --noEmit --skipLibCheck --target ES2022 --module ESNext --moduleResolution bundler src/calculators/expandedV27.ts` | **0 errores** en este subárbol |
| `python scripts/audit-v27-coverage.py` | **0 duplicados**, 75 motores pendientes |
| `node scripts/preflight-publish.mjs` | **NO APROBADO (previsto)**: documenta bloqueos de seguridad y publicación |

**No se certificó `npm run build` ni `npm run lint` de todo el proyecto**: la copia no tenía `node_modules`, y en este entorno la instalación de dependencias no llegó a completarse. Pruebas aritméticas no son equivalentes a revisión clínica.

## Bloqueos antes de publicar

1. Implementar o clasificar correctamente las **75 herramientas pendientes** sin reproducir algoritmos inventados ni guías de urgencias equivocadas. Muchas son dosificaciones de antídotos, algoritmos de reanimación, cuestionarios con copyright o fórmulas de lentes intraoculares de alta complejidad.
2. Auditar también los motores **anteriores** a los lotes 19–30. El contador 209/284 solo se refiere a ese subconjunto.
3. Verificar valores de referencia, rangos, variables de entrada, versiones originales, derechos sobre escalas, contenidos y textos interpretativos con un profesional responsable de cada especialidad.
4. Ejecutar en un equipo con dependencias instaladas: `npm install`, `npm run lint`, `npm run build`, `npm test`, `npm run test:recovered:latest`, `npm run audit:v27`.
5. Obtener auditoría de indexación página a página. El `<meta name="robots" content="noindex, follow">` y la lista de aprobación SEO vacía **son deliberados**, y no deben desactivarse automáticamente.
6. Verificar acceso directo y recargas de las rutas individuales, accesibilidad móvil, seguridad de datos y configuración del servidor de producción.

`npm run preflight:publish` genera `reports/v27-preflight-publish.json` y **falla deliberadamente** mientras detecta bloqueos. Tampoco constituye una certificación automática de calidad clínica cuando no haya bloqueos.

## Rutas y archivos relevantes

- `src/calculators/recoveredV27J.ts` … `recoveredV27N.ts`: motores añadidos.
- `src/calculators/expandedV27.ts`: registro y despachador de motores V27.
- `tests/recovered-v27-{j,k,lm,n}.test.mjs`: pruebas correspondientes.
- `reports/v27-coverage.json`: informe de cobertura estructural.
- `reports/v27-remaining-batches19-30.csv`: los 75 pendientes.
- `scripts/preflight-publish.mjs`: comprobación de bloqueos de salida.
- `reports/v27-preflight-publish.json`: estado de prepublicación (NO APROBADO).

## Conclusión

Esta entrega recupera **37 de los 112 motores que se encontraban pendientes**; quedan **75**. El proyecto **NO** está “perfecto” ni listo para publicarse como calculadora clínica. La publicación prematura podría generar resultados peligrosos y páginas de poco valor para buscadores. Debe completarse la validación y los motores faltantes antes del lanzamiento.
