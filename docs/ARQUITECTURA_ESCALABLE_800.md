# Arquitectura Escalable V25 para 800 Herramientas Médicas
## All Medical Tools Ultimate V25 — Blueprint de Ingeniería de Software

---

## 1. Resumen Ejecutivo y Diagnóstico del Estado Actual

All Medical Tools Ultimate V25 cuenta actualmente con **66 herramientas registradas** en su catálogo de producción (`src/data/toolsRegistry.ts`). De estas:
- **34 herramientas (51.5%)** disponen de componentes interactivos dedicados con motor de cálculo funcional en pantalla (inputs numéricos/selectores, reactividad, validación e interpretación).
- **32 herramientas (48.5%)** poseen formulación matemática o lógica en TypeScript dentro de `src/calculators/`, pero en la capa de interfaz gráfica renderizan `GenericClinicalToolView` (vista pasiva informativa de fórmula sin entradas interactivas).
- **0 herramientas** presentan fallos de navegación o rutas rotas tras la estabilización V25, habiéndose superado el 100% de las 14 pruebas de resolución por ruta, slug canónico y búsqueda global.
- El desfase histórico que mostraba "372 herramientas indexadas" en la interfaz respondía a **literales fijos (hardcoded strings)** distribuidos en `Footer.tsx`, `HomeDashboard.tsx`, `Navbar.tsx` y `GlobalSearchModal.tsx`, derivados del número de catálogo máximo (`catalogNumber: 372`), no del tamaño real de la base de datos.

Para escalar la plataforma desde las 66 herramientas actuales hasta exactamente **800 herramientas médicas interactivas y validadas**, se requiere una transformación arquitectónica que evite la degradación del rendimiento, los cuellos de botella en la compilación de Vite y el riesgo de errores clínicos.

---

## 2. Principios de Preservación Obligatoria (Inviolables)

1. **Inmutabilidad de Catálogo Previo:** No se modifica ningún `id`, `slug`, `route`, ni `catalogNumber` de las 66 herramientas existentes.
2. **Preservación de Fórmulas y Ensayos Clínicos Existentes:** Las 28 funciones de cálculo clínico en producción y sus suites de pruebas numéricas permanecen intactas.
3. **Cero Regresiones de Enrutamiento V25:** Se mantiene la resolución dual canónica (`/tool/:slug` y `/calculadoras/:slug`) y las rutas especializadas.
4. **Integridad de Producción:** Durante la fase de diseño y planificación no se altera ningún archivo bajo `src/` ni se generan despliegues no autorizados.

---

## 3. Arquitectura Modular Propuesta para 800 Herramientas

### 3.1. Estructura de Directorios Desacoplada por Dominio Clínico

Actualmente, `src/data/toolsRegistry.ts` contiene 1,958 líneas con las 66 herramientas en un solo array monolítico. Al alcanzar 800 herramientas, ese archivo superaría las 25,000 líneas, volviéndose inmanejable y propenso a conflictos de merge.

La arquitectura propuesta descompone el registro y los motores por especialidad clínica:

```
src/
├── core/
│   ├── types/
│   │   ├── clinicalTool.ts           # Definición estricta de interfaces
│   │   └── calculationResult.ts      # Tipos de resultados e interpretaciones
│   ├── registry/
│   │   ├── index.ts                  # Registro maestro unificado y métodos de consulta
│   │   ├── validator.ts              # Validador automático de colisiones de slugs e IDs
│   │   └── specialties/              # Registros parciales por especialidad
│   │       ├── cardiology.ts         # 70 herramientas
│   │       ├── nephrology.ts         # 65 herramientas
│   │       ├── pulmonology.ts        # 55 herramientas
│   │       ├── emergency.ts          # 60 herramientas
│   │       ├── neurology.ts          # 45 herramientas
│   │       ├── gastroenterology.ts   # 40 herramientas
│   │       ├── hepatology.ts         # 30 herramientas
│   │       ├── infectious.ts         # 50 herramientas
│   │       ├── hematology.ts         # 48 herramientas
│   │       ├── endocrinology.ts      # 45 herramientas
│   │       ├── pediatrics.ts         # 50 herramientas
│   │       ├── obstetrics.ts         # 45 herramientas
│   │       ├── surgery.ts            # 45 herramientas
│   │       ├── oncology.ts           # 40 herramientas
│   │       ├── rheumatology.ts       # 35 herramientas
│   │       ├── psychiatry.ts         # 30 herramientas
│   │       ├── pharmacology.ts       # 35 herramientas
│   │       ├── geriatrics.ts         # 25 herramientas
│   │       ├── dermatology.ts        # 20 herramientas
│   │       ├── ophthalmologyEnt.ts   # 20 herramientas
│   │       ├── orthopedics.ts        # 25 herramientas
│   │       ├── laboratory.ts         # 25 herramientas
│   │       ├── statistics.ts         # 25 herramientas
│   │       └── education.ts          # 10 herramientas
├── engines/                          # Motores de cálculo puros (independientes de React)
│   ├── cardiology/
│   ├── nephrology/
│   └── ...
├── components/
│   ├── ui/                           # Componentes atómicos reutilizables (inputs médicos, sliders, alertas)
│   ├── calculators/                  # Vistas interactivas de calculadoras cargadas dinámicamente
│   └── shared/                       # Header clínico, disclaimer, referencias bibliográficas
└── tests/
    ├── engines/                      # Pruebas unitarias de fórmulas puras
    └── navigation/                   # Pruebas de integración de rutas y buscador
```

### 3.2. Carga Perezosa (Lazy Loading) y Code-Splitting

Tener 800 calculadoras cargadas estáticamente en un único bundle principal incrementaría el tamaño de descarga inicial a más de 8 MB de JavaScript.

**Solución Arquitectónica:**
1. Los metadatos de las herramientas (nombre, categoría, slug, descripción, palabras clave) permanecen ligeros en el registro unificado (~150 KB gzipped) para que el **buscador global y la navegación sean instantáneos**.
2. Los componentes visuales de cálculo se cargan bajo demanda mediante `React.lazy()` y dynamic imports (`import('./calculators/...')`):
```typescript
const CalculatorComponent = React.lazy(() => 
  import(`../components/calculators/${tool.specialty}/${tool.componentId}`)
);
```
3. Vite divide automáticamente cada calculadora o familia de calculadoras en chunks separados, reduciendo el Initial Page Load time a < 200 KB.

### 3.3. Motor de Validación de Unicidad y Métricas Dinámicas

En lugar de números estáticos en el código fuente, la plataforma expone funciones maestras calculadas en tiempo de compilación/ejecución:

```typescript
export const getToolsCount = (): number => TOOLS_REGISTRY.length;
export const getActiveFunctionalCount = (): number => 
  TOOLS_REGISTRY.filter(t => t.status === 'published' && t.isFunctional).length;
export const getPendingCount = (): number => 
  TOOLS_REGISTRY.filter(t => t.status === 'draft' || !t.isFunctional).length;
```

Todos los componentes de interfaz (`Navbar`, `Footer`, `HomeDashboard`, `GlobalSearchModal`) consumirán estas funciones, eliminando para siempre discrepancias entre la base de datos real y la interfaz de usuario.

---

## 4. Estrategia de Implementación por Lotes (Batches)

Para incorporar con rigor clínico las **734 herramientas pendientes** y completar las **32 herramientas existentes incompletas**, el trabajo se estructura en **26 lotes homogéneos de 25 a 30 herramientas cada uno**:

| Lote | Dominio Clínico | Herramientas | Alcance Clínico y Técnico |
| :---: | :--- | :---: | :--- |
| **Lote 0** | Transición y Estabilización V25 | 32 | Completar interfaz de cálculo y pruebas de las 32 herramientas existentes sin UI dedicada. |
| **Lote 1** | Urgencias Cardiovasculares y Coronarias | 25 | TIMI STEMI/NSTEMI, GRACE 2.0, HEART, EDACS, Killip, Forrester, DASI, Diamond-Forrester. |
| **Lote 2** | Insuficiencia Cardíaca y Arritmias | 28 | MAGGIC, H2FPEF, HFA-PEFF, EuroSCORE II, Brugada, Vereckei, HCM Risk-SCD, Sokolow-Lyon. |
| **Lote 3** | Tromboembolismo y Anticoagulación | 25 | PESI, sPESI, Ginebra, PERC, DAPT, PRECISE-DAPT, ARC-HBR, CRUSADE, ORBIT, ATRIA. |
| **Lote 4** | Función Renal y Filtrado Glomerular | 25 | MDRD-4, CKD-EPI Cistatina C, CKD-EPI Combinada 2021, FAS, Mayo cuadrática, KeGFR cinética. |
| **Lote 5** | Injuria Renal Aguda y Falla Renal Avanzada | 25 | KDIGO AKI, RIFLE, AKIN, KFRE 4 y 8 variables, RFI, URR, Kt/V Daugirdas, ClCr 24h. |
| **Lote 6** | Medio Interno, Electrólitos y Osmolaridad | 25 | Adrogué-Madias, Edelman, déficit de sodio/potasio, brecha osmolal urinaria, TTKG, FeUA, FeMg. |
| **Lote 7** | Neumología Comunitaria y EPOC | 25 | PSI/PORT, SMART-COP, ATS/IDSA, GOLD ABE 2024, BODE, BODEx, mMRC, CAT, PEF predicho. |
| **Lote 8** | Ventilación Mecánica y SDRA en Cuidados Críticos | 25 | Driving Pressure, Cstat, Cdyn, RSBI Tobin, Berlín SDRA, Espacio muerto Vd/Vt, Mechanical Power. |
| **Lote 9** | Trauma Severo y Soporte Vital Avanzado | 25 | APACHE II/IV, SAPS II/3, ISS, RTS, TRISS, GAP, SIPA, BIG, Nexo cervical, Canadian C-Spine. |
| **Lote 10** | Urgencias Toxicológicas y Quemaduras | 25 | Rumack-Matthew, brecha osmolar alcoholes, Brooke, Galveston, Baux revisado, COHb cinética. |
| **Lote 11** | Neurovascular y Accidente Cerebrovascular | 25 | NIHSS, mRS, Barthel, ASPECTS, ABCD3-I, SEDAN, HAT, DRAGON, transformación hemorrágica. |
| **Lote 12** | Neurocirugía, Coma y Deterioro Cognitivo | 25 | Hunt-Hess, Fisher, WFNS, ICH Score, ABC/2, FUNC, FOUR Score, MoCA, MMSE, CDR, PPC. |
| **Lote 13** | Hemorragia Digestiva y Páncreas | 25 | Rockall, AIMS65, Oakland HDB, BISAP, Ranson 0-48h, Atlanta 2012, Balthazar CTSI, MCTSI. |
| **Lote 14** | Enfermedad Inflamatoria Intestinal y Motilidad | 25 | Truelove-Witts, Mayo UC, CDAI Crohn, Harvey-Bradshaw, Criterios Roma IV, Bristol, Eckardt. |
| **Lote 15** | Hepatología Avanzada y Trasplante | 25 | MELD 3.0, PELD pediátrico, ALBI, PALBI, APRI, NAFLD Fibrosis, Baveno VII, Maddrey, Lille. |
| **Lote 16** | Sepsis, Bacteriemia y Paciente Crítico | 25 | Phoenix Sepsis 2024, Pitt, MASCC, CISNE, CRB-65, MEDS, Hour-1 Bundle, Candida Score. |
| **Lote 17** | Farmacocinética de Antimicrobianos | 25 | Vancomicina AUC24/CIM trapezoidal, Hartford gentamicina/tobramicina, Daptomicina, Colistina. |
| **Lote 18** | Hematología y Hemostasia | 28 | 4Ts HIT, Padua, Caprini, IMPROVE VTE/Bleeding, CCI plaquetas, Nadler, IPSS-R, DIPSS, MIPI. |
| **Lote 19** | Diabetes, Metabolismo y Sensibilidad Insulínica | 25 | eAG ADAG, HOMA-IR/Beta, QUICKI, TDD Basal-Bolo, ICR 500, ISF 1800, TIR/TAR/TBR CGM, CV%. |
| **Lote 20** | Endocrinología Especializada y Metabolismo Mineral | 25 | Burch-Wartofsky, Akamizu, Payne calcio corregido, FTI, Cortisol libre Cushing, FRAX OMS. |
| **Lote 21** | Neonatología y Crecimiento Pediátrico | 25 | New Ballard, Fenton prematuros, Bhutani BiliTool, AAP 2022 fototerapia, SNAPPE-II, CRIB II. |
| **Lote 22** | Emergencias Pediátricas y Reanimación | 25 | Holliday-Segar, PRAM asma, Wood-Downes Ferrés, Westley crup, Tubo endotraqueal, PALS shock. |
| **Lote 23** | Obstetricia de Alto Riesgo y Medicina Fetal | 25 | Hadlock PFE, Doppler AU/ACM, CPR, Manning BPP, fullPIERS, Zuspan magnesio, IADPSG diabetes. |
| **Lote 24** | Cirugía, Anestesia y Riesgo Quirúrgico | 25 | ASA I-VI, POSSUM, P-POSSUM, ARISCAT, Gupta MICA, SAS, Mallampati, Apfel NVPO, Clavien-Dindo. |
| **Lote 25** | Oncología Médica y Cuidados Paliativos | 25 | ECOG, Karnofsky, PPS, PaP, PPI, ESAS-r, MME opioides, Calvert carboplatino, Khorana VTE. |
| **Lote 26** | Reumatología, Psiquiatría, Geriatría y Ortopedia | 31 | DAS28, CDAI, SLEDAI, AUDIT, CIWA-Ar, COWS, Rockwood CFS, Braden, Gustilo, Garden, NNT, ROC. |

---

## 5. Protocolo de Aseguramiento de Calidad y Seguridad Clínica

Cada lote individual debe superar el siguiente ciclo cerrado de validación antes de integrarse a producción:

1. **Aislamiento Funcional:** La lógica matemática se programa en funciones puras sin dependencias del DOM ni de React (fácilmente auditables).
2. **Validación de Rangos y Unidades Clínicas:** Toda entrada debe rechazar valores físicamente imposibles (ej. edad negativa, creatinina = 0, saturación > 100%, infinitos o NaN).
3. **Casos de Prueba Clínicos Contrastados:** Cada calculadora dispondrá de un archivo de prueba automatizado (`.test.ts`) con al menos:
   - 1 caso clínico normal típico extraído de la literatura científica.
   - 1 caso clínico extremo o patológico severo.
   - 3 casos de entrada límite e inválida (boundary checks).
4. **Declaración Explícita de Limitaciones Clínicas:** Ningún resultado emitirá diagnósticos definitivos; se indicarán los intervalos de confianza, las guías de referencia y la advertencia deontológica de no sustituir el criterio médico profesional.
5. **Verificación de Compilación y Enrutamiento:** Ejecución de `tsc --noEmit` y suite de resolución de navegación previa a la aprobación.

---

## 6. Recomendación de la Primera Fase de Implementación

**Fase Recomendada:** **Lote 0 — Conversión y Activación de las 32 Herramientas Existentes Incompletas.**

### Justificación:
1. Las 32 herramientas ya están registradas en el catálogo oficial (`toolsRegistry.ts`), tienen slugs y rutas indexadas, y sus funciones matemáticas ya existen en `src/calculators/`.
2. Conectar estas 32 herramientas a interfaces React interactivas aumentará de inmediato las herramientas funcionales reales de **34 a 66 (100% del catálogo actual)** sin introducir nuevas rutas ni modificar la estructura de URLs existente.
3. Permite validar y refactorizar los componentes compartidos (`InputNumber`, `UnitToggle`, `ScoreResultBadge`) antes de comenzar la producción masiva de los 26 lotes restantes.

---

*Documento técnico generado automáticamente conforme a los requerimientos de auditoría y escalabilidad de All Medical Tools Ultimate V25.*
