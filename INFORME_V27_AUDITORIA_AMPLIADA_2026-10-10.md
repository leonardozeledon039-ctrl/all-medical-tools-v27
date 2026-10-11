# All Medical Tools Ultimate V27 — Auditoría ampliada y recuperación

**Fecha:** 10 de octubre de 2026  
**Estado:** versión de trabajo; **no autorizada para lanzamiento clínico ni indexación pública**.

## Resultado real

- **800** entradas únicas de catálogo (800 IDs y 800 slugs), sin duplicados detectados.
- **245** herramientas de catálogo conectadas a motores V27 explícitos (su existencia NO equivale a una certificación médica).
- **249** herramientas adicionales conectadas por rutas específicas a componentes React anteriores. **No tienen validación clínica individual demostrada por esta auditoría**.
- **306** páginas continúan cayendo en la interfaz genérica sin algoritmo clínico propio. El resultado está bloqueado de forma segura y todos esos registros llevan `needs-review`.
- De las **284** herramientas en lotes 19–30, quedan **61** sin un motor específico. Estas 61 ya están incluidas entre las 306 páginas genéricas; NO se suman.
- **28** módulos nuevos en esta ronda: **23** ecuaciones/clasificaciones explícitas y **5 ejercicios educativos** que no se presentan como simuladores clínicos certificados.

## Cambios realizados

### Lote R (6)

Cinco mini-evaluaciones didácticas sobre ACLS, ATLS 11, sepsis, reanimación neonatal y PALS, con preguntas cerradas y corrección explícita. **No son simuladores interactivos de pacientes**, no acreditan entrenamiento y no emiten órdenes terapéuticas. Consolidador de **Poisoning Severity Score (IPCS/OMS)**: exige que el profesional indique el grado documentado por sistema y obtiene el máximo; no calcula gravedad a partir de la sustancia ingerida.

### Lote S (7)

Balthazar CTSI, Mortele mCTSI, HAPS, brecha osmótica fecal, Eckardt, APRI, ALBI. Incluyen unidades, parámetros y limitaciones. Algunos dependen de una evaluación profesional inicial de imágenes o síntomas.

### Lote T (6)

FEUA, FEMg, reabsorción tubular de fosfato/TRP, FEK, Revised Baux y estimación del volumen de hematoma ABC/2. Incluyen controles de rango, de denominador y notas sobre los límites fisiológicos/geométricos.

### Lote U (9)

CCI pos-transfusión plaquetaria, volumen sanguíneo estimado Nadler, recuentos absolutos de linfocitos, eosinófilos y reticulocitos, Shine–Lal, Green–King, QUICKI y HOMA-β clásico. No permiten generar decisiones automáticas de tratamiento ni diagnósticos.

### Navegación y SEO

- Eliminadas las comparaciones parciales inseguras `tslug.includes(...)` en **25 coincidencias de rutas**, reemplazadas por igualdad exacta de slug/ID. Evita mostrar herramientas médicas distintas ante nombres parecidos.
- Sitemap: se preserva la protección de rutas solo clínicamente aprobadas; no se genera un sitemap engañoso de 800 páginas sin validación.
- Se mantiene `noindex, follow` y la lista `seo-approved-routes.json` vacía por seguridad hasta aprobación clínica.
- Se añadieron `scripts/audit-render-routing.mjs` y la lista exhaustiva `reports/v27-fallback-tools.csv`, que permite planificar con exactitud las **306 páginas genéricas**.
- `npm run preflight:publish` bloquea también páginas con interfaz genérica no implementada.

## Pruebas efectuadas en esta entrega

| Comprobación | Resultado |
|---|---:|
| `npm run test:recovered:latest` | **218/218** pruebas aprobadas |
| `npm run test:recovered` | **244** comprobaciones aprobadas |
| `npm run test:safety` | **4/4** aprobadas |
| `npm run test:router-safety` | **5/5** aprobadas |
| Revisión sintáctica de fuentes `.ts` y `.tsx` | **140** archivos, **0** errores de sintaxis |
| Compilación aislada de motores V27 (`tsc`) | Correcta |
| Catálogo | 800 IDs y slugs únicos |
| `npm run build` | **NO verificado**: falta `vite`/`node_modules` |
| `npm run lint` | **NO verificado**: faltan dependencias y declaraciones de tipos |
| `npm run preflight:publish` | **BLOQUEADO** (8 causas reales) |

**Importante:** las pruebas matemáticas verifican ejemplos numéricos y casos de error; no equivalen a validación clínica independiente, revisión de derechos de uso de escalas, certificación regulatoria o pruebas integrales de navegador.

## Bloqueos que no deben ocultarse

1. Implementar **306** páginas que aún muestran el fallback genérico (incluye las **61** pendientes de los lotes 19–30). Las anteriores ya estaban presentes aunque los informes de Gemini solo contaran los últimos lotes.
2. Auditar los **249** componentes React anteriores y los **245** motores V27 uno por uno: fórmulas, unidades, evidencias, dosis, licencias y límites poblacionales.
3. Instalar dependencias de npm y ejecutar `npm run lint`, `npm run build`, pruebas integrales y verificación de navegación en móvil y navegador.
4. Aprobar individualmente páginas para SEO. Solo entonces retirar el `noindex` y agregar rutas aprobadas al sitemap.
5. Documentar el responsable clínico de validación de cada herramienta, criterios de prueba y evidencia de licencia para cuestionarios restringidos.

## Dónde continuar exactamente

Archivos generados: `reports/v27-routing-audit.json` (resumen global); `reports/v27-routing-all.json` (800 registros con tipo de ruta); `reports/v27-fallback-tools.csv` (306 páginas pendientes), `reports/v27-remaining-batches19-30.csv` (61 del bloque reciente) y `reports/v27-preflight-publish.json` (8 bloqueos).

Para volver a ejecutar auditoría y tests en el proyecto:

```bash
npm install
npm run audit:v27
npm run audit:routing
npm run test:recovered:latest
npm run test:recovered
npm run test:safety
npm run test:router-safety
npm run lint
npm run build
npm run preflight:publish
```

**No conectar GitHub ni publicar el dominio para uso clínico hasta obtener una prepublicación aprobada y una auditoría médica independiente.**
