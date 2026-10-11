# All Medical Tools Ultimate V27 — entrega de motores recuperados

**Fecha:** 10 de octubre de 2026  
**Tipo:** corrección de código con pruebas aritméticas y auditoría estructural.  
**NO:** validación clínica independiente, aprobación como producto sanitario o garantía de cumplimiento regulatorio.

## Resultados reproducibles

| Indicador | Resultado |
|---|---:|
| Registros conservados | 800 |
| IDs únicos | 800 |
| Slugs únicos | 800 |
| Entradas de los lotes 19–30 | 284 |
| Motores explícitos incorporados en rondas anteriores V27 | 54 |
| Motores específicos nuevos **en esta entrega** | **114** |
| Motores específicos acumulados V27, lotes 19–30 | **168** |
| Herramientas pendientes de motor específico, lotes 19–30 | **116** |
| Pruebas ejecutadas en esta entrega para motores nuevos | **244 aprobadas, 0 fallidas** |
| Casos de referencia independientes por motor nuevo | **114** |
| Validaciones adicionales de ausencia y errores de entradas | **130** |
| Comprobaciones de seguridad V27 existentes | **4 aprobadas** |
| Archivos TS/TSX analizados sin errores de sintaxis | **127** |

Las cifras se obtienen con los scripts `scripts/audit-v27-coverage.py` y `scripts/test-recovered-v27.mjs`. El auditor solo detecta motores por identificador y **no constituye validación clínica**. La existencia de un motor especializado **no implica que estén correctas todas sus reglas, textos, traducciones, poblaciones objetivo o licencias**.

## Archivos implementados o modificados

- `src/calculators/recoveredV27B.ts` — 38 motores.
- `src/calculators/recoveredV27C.ts` — 19 motores.
- `src/calculators/recoveredV27D.ts` — 21 motores.
- `src/calculators/recoveredV27E.ts` — 10 motores.
- `src/calculators/recoveredV27F.ts` — 17 motores.
- `src/calculators/recoveredV27G.ts` — 5 motores.
- `src/calculators/recoveredV27H.ts` — 4 motores.
- `src/calculators/expandedV27.ts` — enrutamiento explícito de algoritmos con validación de valores.
- `src/components/CalculatorRenderer.tsx` — oculta afirmaciones editoriales no verificadas y da prioridad a fórmulas realmente implementadas; cuando no existe motor, no muestra un resultado ficticio.
- `scripts/test-recovered-v27.mjs` — pruebas independientes del navegador que ejecutan casos numéricos y prueban rechazo de entradas incompletas y varias inválidas.
- `scripts/audit-v27-coverage.py` — auditoría automatizada de registros, slugs, duplicaciones y pendientes.
- `package.json` — nuevo comando `npm run test:recovered`.
- `.github/workflows/medical-tools-ci.yml` — incluye la prueba de motores recuperados.
- `reports/v27-remaining-batches19-30.csv` — **listado preciso** de los 116 algoritmos pendientes.
- `reports/v27-coverage.json` — resultado detallado de la auditoría estructural.

## Ejemplos de motores recuperados

Escalas perioperatorias (Aldrete, PADSS); oncología (IMDC, Motzer, G8); psiquiatría y abstinencia (COWS, CIWA-Ar, SOWS); geriatría (CAM, CAM-ICU, 4AT, Charlson por edad, Abbey, PRISMA-7); reumatología (criterios ACR/EULAR AR, Sjögren, esclerosis sistémica, CASPAR, ASAS); traumatología (Harris Hip, Constant-Murley, ASES, DASH, QuickDASH, Lysholm, clasificaciones de fracturas); dermatología (PASI, SCORAD, EASI, DLQI); infecciones biliares (criterios Tokio); RECIST parcial para lesiones diana; indicadores estadísticos y farmacocinéticos con límites explícitos.

Las escalas cuyos cuestionarios están sujetos a licencia **no reproducen los textos de las preguntas**; se requiere utilizar una versión autorizada para codificar las respuestas. Algunas pantallas agregan puntuaciones externas o registran una clasificación, por lo que no reemplazan la observación profesional.

## Bloqueos reales y razones para mantener noindex

1. **116 registros sin algoritmo específico** en los lotes 19–30. Incluyen protocolos de reanimación, reversión de anticoagulantes, tratamiento de intoxicaciones y dosis: no es seguro fabricar una fórmula general para reemplazar protocolos institucionales y prescripción individual.
2. **Herramientas anteriores a lote 19:** están fuera del alcance de esta cifra de 116; necesitan pruebas clínicas adicionales y comprobación de que sus componentes realmente usan motores correctos.
3. **Exactitud clínica:** 244 comprobaciones cubren aritmética, selecciones y manejo de datos, no validación clínica externa de las 800 herramientas. Algunas referencias están sujetas a revisión de vigencia y trazabilidad.
4. **Build de producción:** `npm run lint` no puede completarse en esta copia porque faltan paquetes como React y react-router-dom. La instalación no terminó en este entorno. Tampoco está verificado `npm run build` con todas las dependencias.
5. **SEO:** no se habilita indexación de herramientas no aprobadas. La política preventiva `noindex` está activa hasta revisar contenido y prerenderizado/sitemap para su publicación.
6. **Licencias:** verificar términos del uso comercial y traducciones de cuestionarios y scores propietarios antes de publicarlos.

## Cómo repetir la auditoría

Con Node 22+, Python 3 y TypeScript global o disponible en `node_modules`:

```sh
npm run test:recovered
python scripts/audit-v27-coverage.py
tsc --noEmit --target es2022 --module esnext --moduleResolution bundler --strict --skipLibCheck src/calculators/expandedV27.ts src/calculators/recoveredV27*.ts
```

Con dependencias instaladas en un entorno con red, ejecutar adicionalmente:

```sh
npm install --no-audit --no-fund
npm run lint
npm test
npm run build
```

**No publicar para uso clínico ni generar un sitemap indexable con las 800 entradas hasta superar las verificaciones.**
