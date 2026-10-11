# Auditoría de las 65 herramientas pendientes — ALL MEDICAL TOOLS V27

Fecha: 2026-10-10. Rama de trabajo: a partir del ZIP V27 de 470 motores.

## Resultado verificado

- 800 herramientas conservadas, con identificadores y rutas intactos.
- 472 motores V27 en el registro ejecutable (470 previos + 2 módulos de puntuación).
- 265 componentes React heredados, **no certificados clínicamente**.
- 63 fichas sin motor propio, deshabilitadas y noindex.
- 65 de 65 fichas iniciales revisadas y documentadas individualmente en `reports/V27_REVISION_INDIVIDUAL_65.csv`.
- **No se han completado todas las 65**. Se rechaza simular motores complejos o con licencia incompleta.

## Nuevos motores de puntuación (NO sustituyen el cuestionario original)

1. `asrs-v1-tdah-adultos`: cribado ASRS v1.1 de 6 ítems, con umbral original para ítems 1–3 (a veces+) e ítems 4–6 (con frecuencia+), 4/6 positivo; adultos. No se reproducen las preguntas. La licencia de NYU permite uso comercial con atribución sin modificar el instrumento. Fuente: https://license.tov.med.nyu.edu/product/asrs6Qscreener
2. `ikdc-subjetivo-rodilla`: puntúa formulario IKDC 2000 **revisado**, con suma de puntuaciones y máximos de los ítems realmente respondidos. Exige al menos 16 de 18, máximo 87 con formulario completo y excluye función previa a lesión. No administra ni reproduce el cuestionario. Fuente: https://msa.maryland.gov/megafile/msa/speccol/sc5300/sc5339/000113/021000/021772/unrestricted/20160016e.pdf

Ambos requieren revisión clínica humana y de derechos de uso antes de indexación. Cinco pruebas nuevas específicas superadas.

## Bloqueos restantes por categoría

- criterio_complejo: 5
- datos_externos_modelo: 23
- dosificacion_y_medicacion: 15
- formularios_y_escalas: 17
- investigacion_pendiente: 3

## Seguridad y derechos

- `score-pops-triage-pediatrico`: la versión oficial publicada figura bajo CC BY-NC-SA 4.0. No incorporarla a un sitio comercial sin permiso compatible. https://njl-admin.nihr.ac.uk/document/download/2033373
- `score-crib-ii-prematuros`: la hoja recuperada identifica CC BY-NC 3.0 y no proporciona la matriz completa en el material accesible; permanece bloqueada. https://www.medical-data-models.org/28638?lang=es
- Escalas SAD PERSONS: NICE NG225 desaconseja usar escalas para predecir suicidio o decidir ingresos, altas o tratamiento. https://www.nice.org.uk/guidance/ng225/chapter/recommendations
- `imc-pediatrico-z-score`: se halló la referencia OMS 2007, pero no se pudo incorporar la tabla completa de coeficientes oficiales ni verificar la reutilización de la distribución en el entorno. Mantener bloqueada. https://www.who.int/toolkits/growth-reference-data-for-5to19-years/indicators/bmi-for-age
- FRAX, Viena y otros modelos: requieren coeficientes, autorizaciones regionales o interfaz original; no se sustituirán con promedios o fórmulas arbitrarias.
- Medicaciones de alto riesgo: no se convierte una ficha terapéutica en prescripción automática sin validación de población, contraindicaciones, vía y seguimiento.

## Resultados técnicos (efectivamente ejecutados)

- `node scripts/audit-render-routing.mjs`: 472 motores ejecutables, 265 interfaces React y 63 genéricos; 800 rutas.
- `node scripts/audit-local-imports.mjs`: 325 importaciones relativas sin problemas.
- `node scripts/audit-syntax-v27.mjs`: 177 archivos comprobados, sin errores de sintaxis.
- `node scripts/audit-explicit-engines.mjs`: 472 motores; 2644 comprobaciones de entradas inválidas, sin errores reportados.
- `npm run test:v27-current`: 535/535 pruebas aprobadas, incluida la nueva batería.
- `npm run test:pending`: 4/4 aprobadas tras actualizar los recuentos.
- `npm run test:release` y `npm run test:safety`: 4/4 cada una, aprobadas.
- `npm run lint`: falló porque no están instalados React y sus tipos; **no aprobado**.
- `npm run build`: falló porque no está disponible el ejecutable de Vite; **no aprobado**.
- No se ha completado revisión clínica individual independiente ni habilitado ninguna nueva página para indexación.

## Bloqueos antes de publicación

Instalar dependencias y ejecutar lint/build reales; revisar licencias, bibliografía y casos de referencia con especialistas; realizar pruebas UI en navegadores y móviles; documentar aprobación clínica/editorial individual; y solo entonces permitir indexación de rutas aprobadas.
