# ALL MEDICAL TOOLS ULTIMATE V27 — CONTINUACIÓN DE MOTORES

**Fecha de trabajo:** 10 de octubre de 2026 (ejecución en UTC puede aparecer como 11 de octubre).  
**Código de origen:** `All_Medical_Tools_Ultimate_V27_388_motores_147_pendientes.zip`.  
**Dictamen:** **NO APTO para uso clínico, publicación SEO o activación masiva de `index`.** Este informe registra pruebas de código, no certificación clínica.

## 1. Estado real comprobado en esta entrega

| Indicador | Inicio | Final | Alcance |
|---|---:|---:|---|
| Herramientas del registro | 800 | **800** | Identificadores y slugs únicos |
| Motores específicos V27 despachados | 388 | **399** | Motor accesible desde `CalculatorRenderer` mediante `EXPANDED_V27`; no validación clínica |
| Componentes React heredados | 265 | **265** | No reauditorizados individualmente en esta continuación |
| Herramientas sin motor específico | 147 | **136** | Permanecen bajo interfaz de revisión, sin resultados inventados |
| Motores nuevos en esta continuación | — | **11** | Registros, algoritmos, entradas, notas, referencias y casos de prueba |
| Rutas con aprobación clínica firmada | 0 | **0** | `scripts/clinical-approvals.json` vacío |
| Rutas indexables aprobadas | 0 | **0** | `scripts/seo-approved-routes.json` vacío; `noindex` conservado |

**Importante:** ninguna de las 399 calculadoras V27 está certificada por revisión clínica independiente. La presencia de un motor, una referencia o una prueba automatizada no demuestra seguridad clínica. La lista EXACTA de las **136 rutas faltantes** está en `reports/v27-fallback-tools.csv`. El informe histórico 388/147 se conserva para trazabilidad, no representa el estado actual.

## 2. Los 11 motores implementados en esta continuación

Cada entrada se agregó a `src/calculators/expandedV27.ts` y a un archivo dedicado, con campos clínicos de selección o valores numéricos acotados, fuente bibliográfica, interpretación y limitaciones explícitas. Todas rechazan entradas ausentes, NaN o infinitos.

| Herramienta (slug) | Versión, cálculo y limitación | Fuente comprobable |
|---|---|---|
| `deshidratacion-oms-pediatrica` | Evaluación de signos OMS para niños con diarrea; 0/sin, 1/alguna, 2/grave; no genera terapia | https://www.ncbi.nlm.nih.gov/sites/books/NBK154434/ |
| `criterios-hemodialisis-litio` | Reglas de extracción extracorpórea EXTRIP (2015); niveles y manifestaciones, recomendada/sugerida/no señalada; NO decide diálisis | https://www.extrip-workgroup.org/lithium |
| `criterios-hrs-aki-sindrome-hepatorrenal` | Consenso ADQI–ICA 2024 para HRS-AKI; evaluación de ascitis, AKI, respuesta a volumen y explicaciones alternativas; no prescribir | https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/ |
| `criterios-rochester-fiebre-lactante` | Regla original 1994, lactante febril ≤60 días, hemograma/orina/heces y contexto; corregido en auditoría: sedimento **<10** leucocitos/campo, no ≤10 | https://pubmed.ncbi.nlm.nih.gov/8065869/ |
| `clasificacion-figo-cancer-cervix` | Estadificación descriptiva FIGO **2018** IA–IV con anotaciones IIIC1/2 r/p; controles de incompatibilidades e invasión estromal; revisión oncológica obligatoria | https://pmc.ncbi.nlm.nih.gov/articles/PMC6393641/ |
| `criterios-acr-eular-gota-2015` | Criterios clasificatorios ACR/EULAR 2015 con puntaje y criterio suficiente de cristales MSU; NO diagnóstico individual | https://pmc.ncbi.nlm.nih.gov/articles/PMC4566153/ |
| `criterios-akamizu-tormenta-tiroidea` | Reglas japonesas originales Akamizu (2012) TS1/TS2; cero no excluye emergencia | https://pmc.ncbi.nlm.nih.gov/articles/PMC3387770/ |
| `score-gpa-metastasis-cerebrales` | GPA **clásico histórico (2008)** de 0–4; no sustituye GPA actualizado/específico por histología | https://pmc.ncbi.nlm.nih.gov/articles/PMC3058011/ |
| `func-score-independencia-hematoma` | FUNC para hemorragia intracerebral espontánea, 0–11; nunca usar para limitar tratamientos | https://pubmed.ncbi.nlm.nih.gov/18556582/ |
| `escala-yale-observacion-lactante` | Yale Observation Scale original (1982), suma de 6 dominios de 1/3/5 (6–30); NO descarta infección bacteriana grave | https://pmc.ncbi.nlm.nih.gov/articles/PMC5495524/ |
| `criterios-newman-artritis-septica` | Definición histórica Newman (1976), operacionalización conservadora de cuatro vías A–D; resultados positivos/no documentado/incompleto. Un negativo **nunca descarta** artritis séptica | https://pmc.ncbi.nlm.nih.gov/articles/PMC12619981/ |

**Código:** `src/calculators/recoveredV27AR.ts`, `recoveredV27AS.ts`, `recoveredV27AT.ts` y `recoveredV27AU.ts`.

**Pruebas nuevas:** `tests/recovered-v27-ar.test.mjs`, `recovered-v27-as.test.mjs`, `recovered-v27-at.test.mjs`, `recovered-v27-au.test.mjs`. Se comprueban resultados documentados, límites relevantes, validación de valores imposibles y conectividad de motor. Cambios de última revisión: umbral urinario Rochester `<10` conforme al estudio original; verificación de requisito ≥5 mm en subclase FIGO IB confinada al cuello.

## 3. Auditorías y pruebas ejecutadas AHORA

| Comando | Resultado | Interpretación |
|---|---|---|
| `npm run audit:release` | **PASA** | Regenera matriz de rutas; `399 / 265 / 136` |
| `npm run audit:engines` | **PASA** | **399** motores inspeccionados; **1.997** rechazos de entradas inválidas; 0 errores de esquema |
| `npm run audit:imports` | **PASA** | Auditoría local de importaciones |
| `npm run audit:syntax` | **PASA** | 167 fuentes sintácticamente inspeccionadas; 0 errores reportados |
| `npm run test:v27-current` | **450/450 PASA** | Regresión V27 y casos nuevos, con soporte `--experimental-strip-types` |
| `npm run test:recovered` | **244 comprobaciones, 0 fallos** | Fixtures heredados; alcance limitado |
| `npm run test:medical` | **11/11 PASA** | Pruebas médicas de motor legacy disponibles |
| `npm run test:safety` | **4/4 PASA** | Reglas de seguridad existentes |
| `npm run test:release` | **4/4 PASA** | Protecciones SEO / generador HTML de prueba |
| `tests/v27-router-safety.test.mjs` y `tests/v27-routing-identity.test.mjs` | **24/24 PASA** | Enrutamiento y claves |
| `tests/legacy-anthropometry-v27.test.mjs` | **5/5 PASA** | Correcciones de fase anterior |
| `npm run lint` | **FALLA** | Paquetes/types locales ausentes (`react`, `vite`, `@types/node` y otros); la compilación TypeScript de todo el proyecto NO está certificada |
| `npm test` | **FALLA: 21 pruebas sin ejecutar correctamente** | Falta importador `tsx` y otras dependencias; NO equivale a 21 fallos de fórmulas |
| `npm run build` | **FALLA** | `vite: not found`; no se creó `dist` |
| `npm run preflight:beta` | **FALLA** | Sin `dist/index.html` ni páginas estáticas producidas por Vite |

La instalación offline ya había fallado por dependencia no disponible en caché (`ENOTCACHED @google/genai`); no se certificó instalación online completa en este entorno. **No se afirma** haber compilado Vite, revisado visualmente 800 calculadoras ni haber obtenido resultados Lighthouse o móviles.

La auditoría de rutas compila **el objeto real `EXPANDED_V27`** con `tsc` disponible a nivel global para verificar conectividad, y cruza ese objeto con el registro y componentes React. No depende exclusivamente de expresiones regulares ni verifica exactitud clínica. Resultado: 800 únicos, 399 explícitos, 265 React antiguos y 136 sin motor.

## 4. Bloqueos clínicos y jurídicos de las 136 restantes

La lista exhaustiva se entrega en `reports/v27-fallback-tools.csv`; ejemplos de grupos que NO deben resolverse mediante fórmulas aproximadas:

- **Farmacología y urgencias:** dosificación individual de insulina, litio, antibióticos, anestésicos locales, antidotarios, anticoagulación, transfusiones pediátricas y terapias extracorpóreas. Requieren guías vigentes, condiciones clínicas, variaciones de producto y revisión farmacéutica/médica.
- **Instrumentos potencialmente protegidos:** BDI-II, MoCA, MMSE, MNA, C-SSRS y otros formularios o reglas de propiedad de terceros; revisar licencias de reproducción y versiones antes de implementarlos.
- **Modelos de predicción dependientes de tablas, poblaciones o servicios externos:** FRAX, GPA específico por tumor, Fenton, percentiles pediátricos, fototerapia AAP 2022, SRK/T, Hoffer Q, modelos obstétricos, nomogramas locales; los coeficientes y licencias NO se inventan.
- **Criterios complejos dependientes de interpretación profesional:** Chicago v4.0, STOPP/START v3, perfiles oncológicos y neonatales, reanimación avanzada. No colocar un componente meramente decorativo para contarlo como motor clínico.

La existencia de 136 pendientes NO significa que las 664 fichas restantes estén clínicamente aprobadas. Se requiere revisar independientemente **399 motores V27 y 265 componentes React antiguos** antes de cualquier ruta pública.

## 5. SEO y despliegue

- Se conservaron 800 slugs y 800 URLs individualizables, canonical y HTML estático planificado, y **`noindex` para todas las rutas sin firma**.
- `scripts/clinical-approvals.json` y `scripts/seo-approved-routes.json` siguen vacíos; no se autorizó indexación ni se modificó dominio/GitHub.
- No existe certificación del bundle Vite, navegación móvil, prerender final real ni accesibilidad y rendimiento. `preflight:publish` debe permanecer bloqueado.
- Un motor técnico requiere contraste profesional de entrada, algoritmo, unidades, valores límite, escenarios clínicos y licencia antes de indexarlo en `allmedicaltools.com`.

## 6. Entregables y continuación

- **ZIP completo** sobre el proyecto anterior, con `.github`, fuentes, pruebas, scripts, configuración, documentos e informes históricos conservados.
- **Este informe** y `reports/v27-fallback-tools.csv` incorporados al ZIP.
- Archivos centrales: `src/calculators/expandedV27.ts`, `src/calculators/recoveredV27A{R,S,T,U}.ts`, `src/components/CalculatorRenderer.tsx`, `scripts/audit-render-routing.mjs`.
- Por la imposibilidad de instalar dependencias, realizar instalación completa y ejecutar `npm run lint`, `npm test`, `npm run build`, `npm run preflight:beta` antes de cualquier puesta en producción. Mantener `noindex` hasta aprobaciones clínicas reales.

**Conclusión:** se implementaron y probaron **11 motores adicionales** sin retirar los existentes. Quedan **136 sin motor**; terminar esa cifra con resultados clínicamente fiables excede la cantidad de criterios y licencias que han podido verificarse en esta continuación. **La web no debe presentarse como terminada ni apta para decisiones clínicas.**
