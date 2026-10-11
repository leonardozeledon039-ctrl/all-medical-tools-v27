# V12 — Endurecimiento de validaciones renales

## Cambios
- Se conservó la estructura de V11.
- Se verifican números finitos y positivos en CKD-EPI, Schwartz, FENa, FEUrea y déficit de agua libre; Cockcroft-Gault también verifica sexo.
- Se valida sodio objetivo inferior al sodio actual y mayor que cero en déficit de agua libre.
- Se matizan textos interpretativos que podían inducir a diagnósticos o recomendaciones automáticas de tratamiento.
- Se añaden 24 pruebas automatizadas, incluyendo 16 casos de entrada inválida.

## Resultados y límites
- `node --experimental-strip-types tests/renal-node-v12.mjs`: 24/24 aprobadas.
- No se ha verificado compilación Vite, funcionamiento del formulario React, fuentes clínicas independientes ni seguridad para uso asistencial.
- Mantener el sistema como apoyo educativo hasta revisión clínica y técnica integral.
- No se han incorporado diuresis ni balance hídrico en esta versión.
