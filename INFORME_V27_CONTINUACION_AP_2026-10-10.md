# All Medical Tools Ultimate V27 — continuación verificada, 10 octubre 2026

**NO APROBADA PARA PUBLICACIÓN CLÍNICA NI INDEXACIÓN GOOGLE.** El catálogo sigue teniendo 800 entradas, pero contar rutas no equivale a verificar una herramienta médica.

## 1. Estado reproducible

- **800 herramientas registradas**, con slugs únicos; no se añadieron herramientas ficticias al inventario.
- **385 motores específicos V27** integrados en el despachador ejecutable (antes 380).
- **265 rutas** enlazadas a componentes React antiguos; siguen pendientes de auditoría clínica independiente.
- **150 páginas bloqueadas** por ausencia de motor específico (antes 155).
- **0 autorizaciones clínicas/editoriales/licencias documentadas; 0 páginas aprobadas para indexación**.
- Los **60 pendientes de los lotes 19–30 están incluidos en esos 150**, no deben sumarse.

El listado individual está en `reports/v27-fallback-tools.csv` y la matriz de las 800 rutas en `reports/REVISION_RUTA_POR_RUTA_V27.csv`.

## 2. Cinco nuevos motores, no prescriptivos

| Slug | Operación | Restricción fundamental | Referencia |
|---|---|---|---|
| `lactato-lcr-meningitis-bacteriana` | Conversión mmol/L a mg/dL del lactato de LCR | No diagnostica ni descarta meningitis; sensibilidad alterada por antibióticos previos | https://pubmed.ncbi.nlm.nih.gov/21382412/ |
| `marcador-mhladr-inmunoparalisis` | Porcentaje de cambio en mHLA-DR seriado | Requiere mismo método; no diagnostica inmunoparálisis ni prescribe inmunoterapia | https://pmc.ncbi.nlm.nih.gov/articles/PMC9942705/ |
| `tiempo-antibiotico-shock-septico` | Diferencia temporal primera administración y reconocimiento | Auditoría retrospectiva de adultos, no prescripción/valoración automatizada | https://doi.org/10.1097/CCM.0000000000007075 |
| `doppler-arterias-uterinas-primer-trimestre` | Media bilateral del índice PI | No calcula percentiles, riesgo de preeclampsia ni prevención | https://pmc.ncbi.nlm.nih.gov/articles/PMC6944283/ |
| `score-respuesta-volumen-plr` | Porcentaje de variación de gasto cardíaco tras PLR | Exige medición directa; no recomienda fluidoterapia | https://pubmed.ncbi.nlm.nih.gov/26825952/ |

Archivos nuevos: `src/calculators/recoveredV27AP.ts` y `tests/recovered-v27-ap.test.mjs`. Se registró el módulo en `expandedV27.ts`; el auditor de rutas reconoce ahora sus slugs sin falsos avisos de registro desconocido.

## 3. Pruebas y verificaciones ejecutadas

- `npm run test:v27-current`: **423/423** pruebas aprobadas (incluye 7 nuevas).
- `npm run test:recovered`: **244** verificaciones heredadas satisfactorias.
- `npm run test:medical`: **11/11**.
- `npm run test:safety`: **4/4**.
- `npm run test:routing-identity`: **19/19**.
- `npm run test:release`: **4/4**.
- `npm run verify:staging`: ejecución completada sin fallo.
- Auditoría de 385 motores: **1886 rechazos** de parámetros NaN esperados; sin incidencias de esquema.
- Auditoría de imports: **293 rutas relativas**, ninguna rota. Auditoría sintáctica: **162 archivos**, sin problemas.
- `preflight:publish`: **RECHAZADO correctamente por ocho bloqueos** (véase `reports/PREFLIGHT_V27_AP.txt`).

**Los tests automatizados verifican casos concretos, no certifican la exactitud clínica integral.**

## 4. Errores que impiden lanzamiento

1. 150 rutas todavía carecen de motor específico. Varias corresponden a dosis de alto riesgo, antídotos y protocolos de resucitación; no se agregaron fórmulas ficticias.
2. Falta revisar clínicamente las fórmulas, unidades, poblaciones, fuentes y versiones normativas de las 265 interfaces antiguas.
3. Falta comprobar licencia/permisos de cuestionarios y escalas comerciales.
4. No se pudo confirmar una compilación de producción: `npm run lint` falla con módulos React/tipos no instalados y `npm run build` termina con `vite: not found` en este entorno. Son problemas de dependencias del entorno; **no prueban que compilará correctamente en otro servidor**. Verificar con instalación completa y corregir cualquier otro error que aparezca.
5. Está vigente `noindex` preventivo para las páginas sin aprobación individual. El sitio no debe anunciar 800 calculadoras validadas.

## 5. Próximo paso reproducible para CI

Con acceso a dependencias y Bun conforme al `bun.lock` del proyecto:

```sh
bun install --frozen-lockfile
npm run verify:staging
npm run test:v27-current
npm run lint
npm run build
npm run preflight:beta
npm run preflight:publish
```

`preflight:publish` **debe permanecer bloqueado** hasta documentar validación clínica, legal y SEO por herramienta. Una vista previa técnica privada es distinta de la publicación pública para decisiones clínicas.
