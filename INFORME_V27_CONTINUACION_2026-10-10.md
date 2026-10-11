# All Medical Tools Ultimate V27 — Continuación técnica (10 de octubre de 2026)

## Resumen de resultados ejecutados

Se continuó sobre la última versión entregada, sin reconstruir ni cambiar los 800 identificadores originales. La auditoría **estática** distingue herramientas con motor explícito, rutas que llevan a componentes React preexistentes y páginas que muestran el fallback genérico sin fórmula.

| Indicador | Al inicio | Tras esta entrega |
|---|---:|---:|
| IDs de herramientas en catálogo | 800 | 800 |
| Slugs únicos | 800 | 800 |
| Motores V27 explícitos identificados | 245 | **295** |
| Enrutamientos a React específico preexistente | 249 | **265** |
| Páginas que caen en formulario genérico sin motor | 306 | **240** |
| Pendientes en lotes 19–30 (incluidos en fallback) | 61 | **61** |

**50 motores nuevos** implementados en `src/calculators/recoveredV27V.ts` (21), `recoveredV27W.ts` (19), `recoveredV27X.ts` (7) y `recoveredV27Y.ts` (3). Entre las nuevas herramientas: Mifflin–St Jeor, Katch–McArdle, NGSP/IFCC HbA1c, CGM, NFS, índice de líquido amniótico, relación cerebroplacentaria, Ferriman–Gallwey, PAS, McIsaac, FeverPAIN, OESIL, SFSR, Mayo, HBI, DIPSS, FLIPI, IPI/R-IPI, ASPECTS, WFNS, BPP, IADPSG, Carpenter–Coustan, ABIC, GAHS, Westley, Taussig, brecha osmolal, criterios descriptivos UCSF, cinética idealizada COHb, PALBI, MASCC y CISNE.

Se corrigieron **203 condiciones de enrutamiento** que comparaban el ID del registro contra `componentId` (`cid`) en vez de `tool.id`. Esto volvió accesibles, según la auditoría estática, **16 componentes React ya presentes**. El cambio se verifica en `tests/v27-routing-identity.test.mjs`. **Que una página llegue a un componente no confirma la validez de su fórmula clínica.**

## Resultados de pruebas realizados en esta ejecución

- `npm run test:recovered:latest`: **310/310 pruebas aprobadas** (incluye 50 motores nuevos, suites de versiones anteriores y controles de catálogo/sitemap).
- `npm run test:v27-vwxy`: **92/92 aprobadas** (subconjunto de las anteriores; no deben sumarse dos veces).
- `npm run test:recovered`: **244 comprobaciones aprobadas**, sin errores según su ejecutor histórico.
- `npm run test:safety`: **4/4 aprobadas**.
- `npm run test:router-safety`: **5/5 aprobadas**.
- `npm run test:routing-identity`: **19/19 aprobadas**.
- Análisis de sintaxis TypeScript/TSX con el compilador global: **144 archivos analizados, 0 errores sintácticos**. Esta comprobación **no equivale** a `tsc --noEmit` ni a compilar la aplicación.
- `scripts/audit-v27-coverage.py`: **800 IDs y 800 slugs únicos; 295 motores explícitos; cero slugs de motor fuera del catálogo**.
- `node scripts/audit-render-routing.mjs`: **295 explícitos, 265 rutas a componentes específicos, 240 fallbacks genéricos**.

## Bloqueos de publicación

`npm run preflight:publish` **NO PASÓ**: 8 bloqueos. Los más relevantes son 240 páginas sin algoritmo específico, 61 de ellas correspondientes a lotes 19–30; la falta de auditoría clínica independiente de fórmulas y protocolos; posibles restricciones de licencias para escalas; `noindex` activado preventivamente; ninguna ruta clínicamente aprobada para indexación; y compilación de producción no comprobada. La instalación de dependencias `npm install` no pudo completarse en el entorno sin los paquetes descargados; por ello `npm run lint` / `npm run build` no se certificaron.

**No publicar como plataforma para decisiones clínicas ni desbloquear automáticamente la indexación.** No se sustituyeron los resultados bloqueados por datos inventados.

## Archivos técnicos y cómo retomar

- `src/calculators/recoveredV27V.ts` a `recoveredV27Y.ts`: nuevos motores específicos y referencias.
- `src/calculators/expandedV27.ts`: integración de motores en el renderizador compartido.
- `src/components/CalculatorRenderer.tsx`: reparación de 203 rutas por ID.
- `tests/recovered-v27-{v,w,x,y}.test.mjs`, `tests/v27-routing-identity.test.mjs`: casos de regresión.
- `reports/v27-routing-audit.json`, `reports/v27-routing-all.json`, `reports/v27-fallback-tools.csv`: resultados de cobertura de todas las herramientas y listado **individual de las 240** pendientes de motor según auditoría estática.
- `reports/v27-remaining-batches19-30.csv`: **61** pendientes del subconjunto 19–30.
- `reports/v27-coverage.json`, `reports/v27-typescript-syntax.json`, `reports/v27-preflight-publish.json`: estado técnico reproducible.

### Ejecución recomendada en un equipo con npm y acceso a dependencias

```bash
npm install
npm run lint
npm run test:recovered:latest
npm run test:recovered
npm run test:safety
npm run test:router-safety
npm run test:routing-identity
npm run audit:v27
npm run audit:routing
npm run build
npm run preflight:publish
```

**La suite automatizada prueba resultados matemáticos concretos, no garantiza seguridad médica.** Cada escala/formulario requiere revisión de la publicación primaria, vigencia, población de aplicación, derechos de reproducción y validación por profesional antes de habilitar indexación pública.
