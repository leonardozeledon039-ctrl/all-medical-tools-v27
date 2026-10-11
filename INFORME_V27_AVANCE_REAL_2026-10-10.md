# All Medical Tools Ultimate V27 — auditoría y avance verificable (10 de octubre de 2026)

## Alcance de esta entrega

**No está terminada ni clínicamente validada la plataforma de 800 herramientas.** Esta entrega recupera 54 calculadoras de los lotes 19–30 con ecuaciones explícitas, entradas validadas, una interfaz React reutilizable y ejemplos aritméticos de regresión. **No convierte los demás registros del catálogo en calculadoras funcionales.**

### Datos comprobados directamente

| Indicador | Resultado |
|---|---:|
| Fichas de catálogo | 800 |
| IDs y slugs distintos | 800 y 800 |
| Herramientas de lotes 19–30 | 284 |
| Nuevos motores con implementación explícita y test | 54 |
| Lotes 19–30 todavía sin algoritmo específico | 230 |
| Pruebas nuevas de motor | 57/57 aprobadas |
| Pruebas V27 de seguridad | 4/4 aprobadas |
| Revisión de sintaxis TS/TSX | 141 archivos, 0 errores sintácticos |
| Chequeo estricto del motor `expandedV27.ts` | Aprobado |
| Compilación integral Vite + pruebas previas TS | No certificada: dependencias no instaladas en este entorno |
| Aprobación para indexación SEO | 0 rutas; `noindex` preventivo |

El recuento de pruebas anterior describe solo las pruebas ejecutadas en esta revisión. La suite Node `.mjs` anterior que intenta importar módulos de React/TypeScript no se puede ejecutar en este entorno sin `tsx` instalado: la falla de resolución de módulos no es una prueba de que esas calculadoras fallen clínicamente. CI usa `node --import tsx` después de instalar dependencias.

## Cambios realizados

1. `src/calculators/expandedV27.ts`: 54 motores deterministas con fórmulas explícitas por slug, validaciones de rango/unidad y mensajes en casos no aplicables. No hay motores inferidos automáticamente de descripciones.
2. `src/components/calculators/ExpandedV27Calculator.tsx`: formulario responsivo con etiquetas, unidades, validación y estado inicial vacío.
3. `src/components/CalculatorRenderer.tsx`: integración de 54 motores antes del fallback seguro. Etiqueta «en revisión» para herramientas no aprobadas y evita fórmula genérica presentada como verificada.
4. `tests/expanded-v27.test.mjs`: 54 casos numéricos, invariantes de esquema y comprobaciones de entradas erróneas (57 pruebas).
5. `scripts/audit-v27-coverage.py`: auditoría reproducible de IDs, slugs y cobertura de los lotes 19–30; produce `reports/v27-coverage.json` y `reports/v27-remaining-batches19-30.csv`.
6. `src/data/batch1_entries.ts` ... `batch30_entries.ts`: estado `needs-review` para las 734 fichas de lotes generados que no constan con validación clínica independiente. Las herramientas históricas de `toolsRegistry.ts` no se consideraron validadas por esta auditoría.
7. Limpieza de citas bibliográficas sintéticas como «Validación clínica y algoritmo», «Consenso Internacional...», «Clinical Medical Guidelines» y eliminación de años inventados en lotes 17–30; se retuvieron títulos específicos útiles como candidatos para comprobación posterior.
8. `src/App.tsx`: URL canónica de herramientas fijada al dominio previsto, en lugar de utilizar el host temporal de la vista previa.
9. `src/components/HomeDashboard.tsx`, `src/components/Navbar.tsx`: evita afirmar que 800 fichas son calculadoras estandarizadas listas para usar.
10. `.github/workflows/verify.yml` y `package.json`: pruebas y auditoría añadidas a CI; uso de `tsx` para pruebas de código previo tras instalar dependencias.

## Herramientas explícitas agregadas

- Cirugía: presión de perfusión abdominal (APP), Apfel y Koivuranta.
- Oncología/laboratorio: NLR, PLR, PNI; conversiones de cortisol, testosterona, estradiol, vitamina D, FT4, FT3 y troponina.
- Reumatología: CDAI, SDAI, DAS28-VSG, DAS28-PCR, BASDAI.
- Epidemiología: NNT, NNH, RR y RRR, OR con IC aproximado de Woolf, LR positivo y negativo, Fagan, kappa, Youden, VPP/VPN por prevalencia, odds→probabilidad y fracciones atribuibles.
- Antropometría/nutrición: límite orientativo de VSG, peso ajustado, BSA Haycock y Gehan–George, Harris–Benedict original y revisada, factores energéticos, balance de nitrógeno, pérdida de peso, cintura-estatura, índice de conicidad y fructosamina→HbA1c estimada.
- Ácido-base: Winter, compensación de alcalosis metabólica, compensaciones respiratorias aguda/crónica, delta–delta, cloruro ajustado y efecto de albúmina sobre exceso de base.
- Otros: CAGE, relación albúmina/creatinina urinaria, conversión de presión, HERDOO2 y DASH (puntuación únicamente; sin indicaciones terapéuticas).

## Evidencia consultada en esta revisión (ejemplos)

- Apfel (1999): https://pubmed.ncbi.nlm.nih.gov/10485781/
- Reglas DAS28: https://pmc.ncbi.nlm.nih.gov/articles/PMC2748769/
- Superficie corporal Haycock / Gehan–George: https://pmc.ncbi.nlm.nih.gov/articles/PMC9489993/
- Harris–Benedict revisada (Roza y Shizgal, 1984): https://pubmed.ncbi.nlm.nih.gov/6741850/
- Índice nutricional de Onodera: https://pmc.ncbi.nlm.nih.gov/articles/PMC3492670/
- DASH/HERDOO2: https://pmc.ncbi.nlm.nih.gov/articles/PMC12458777/
- Fencl–Stewart simplificado: https://pmc.ncbi.nlm.nih.gov/articles/PMC12884863/

**Importante:** revisar una ecuación en publicaciones no equivale a validar clínicamente la interfaz, la población de aplicación ni cada recomendación. No se han verificado individualmente las 800 referencias de inventario ni los componentes preexistentes.

## Trabajo restante real

1. Implementar y probar, de manera individual, las **230 fichas pendientes** en lotes 19–30. Cada entrada está listada en `reports/v27-remaining-batches19-30.csv`.
2. Auditar clínicamente las implementaciones de los lotes 0–18, incluidas pruebas independientes de los resultados, límites, contraindicaciones y posibles licencias de scores.
3. Ejecutar `npm install`, `npm run lint`, `npm test`, `node --import tsx --test tests/*.test.mjs` y `npm run build` con dependencias instaladas, solucionar eventuales fallos y probar UI/rutas en navegador.
4. Aplicar revisión profesional a las 54 nuevas ecuaciones y a sus fuentes; las pruebas incluidas son aritméticas, no auditoría profesional médica.
5. Resolver prerenderizado/SSR o generación estática, verificar que Google indexe contenido único y útil, y activar `scripts/seo-approved-routes.json` solo por ruta aprobada. Mantener el dominio sin publicar hasta entonces.

## Comandos de reproducción

```bash
npm install
npm run lint
npm test
npm run test:expanded
npm run test:safety
node --import tsx --test tests/*.test.mjs
npm run audit:v27
npm run build
```

El catálogo conserva 800 rutas y sus referencias de identificación. La decisión de no indexar todavía el contenido es deliberada por seguridad clínica y calidad SEO. No publicar para uso médico hasta terminar y revisar las herramientas.
