# All Medical Tools Ultimate V27 — Auditoría de continuación, 10 de octubre de 2026

## Alcance y límite

Se ha trabajado sobre el ZIP V27 anterior y se entrega el código actualizado. Esta auditoría es **estructural y de pruebas numéricas**, no una certificación clínica. No se ha publicado ni sincronizado con GitHub.

## Resultado comprobado

| Indicador | Resultado |
|---|---:|
| Registros de herramientas del inventario | **800** |
| Identificadores únicos | **800** |
| Slugs únicos | **800** |
| Motores V27 explícitos conectados | **340** |
| Rutas con componentes React anteriores, pendientes de auditoría independiente | **265** |
| Páginas con interfaz genérica bloqueada | **195** |
| Nuevos motores en esta sesión | **45** |
| Pendientes específicos lotes 19–30 (incluidos en 195) | **60** |

Los módulos **Z / AA / AB / AC / AD** implementan respectivamente **22 / 4 / 8 / 6 / 5** herramientas, con entradas validadas, fuentes citadas en cada especificación y pruebas de límites. Algunos son **clasificadores o ejercicios**, no calculadoras numéricas. El listado detallado está en `reports/v27-45-nuevos-motores.csv`.

### Ejemplos de nuevas herramientas

- Neurología/urgencias: FOUR, Glasgow pediátrico, Ottawa (tobillo, rodilla y HSA), Fisher original y modificada, Hunt–Hess, Rankin, Glasgow para Guillain–Barré.
- Gastroenterología: Roma IV, Los Ángeles, recuento de PMN ascítico, Truelove–Witts, AIR para apendicitis, Ranson para pancreatitis.
- Hematología: índice Rosner para mezcla de TTPa; R-ISS y SLiM-CRAB con requisitos de elegibilidad.
- Medicina interna: clasificación Eron, clasificación dengue OMS, ISTH de CID (versión histórica; no aplica nueva definición 2025 automáticamente).
- Ginecología: FIGO PALM–COEIN, criterios histopatológicos Spiegelberg.
- Rehabilitación: Barthel 0–100 y MGFA para miastenia.
- Medidas: GIR de infusión ya prescrita, Lund–Browder por edad, índice de disposición, PVI de infusión YA realizada, desviación de línea media en TC, calprotectina con límites aportados por laboratorio.

## Pruebas realizadas

| Grupo | Resultado |
|---|---:|
| Pruebas nuevas Z–AD | **43/43** |
| Suite reciente completa (incluye las nuevas) | **353/353** |
| Comprobaciones heredadas (datos de referencia y rechazo) | **244/244** |
| Seguridad de resultados ficticios | **4/4** |
| Seguridad de rutas | **5/5** |
| Identidad de rutas | **19/19** |
| Sintaxis TS/TSX | **149 archivos, 0 errores de sintaxis** |

`npm run audit:v27` y `npm run audit:routing` terminaron satisfactoriamente. Se conservaron archivos y funcionalidad del proyecto anterior.

La prueba de **compilación de producción con Vite no está certificada**: no existen `node_modules` ni `dist/` en esta copia; instalación de dependencias no terminó en el entorno aislado. Pruebas de parseo o transpilación de motores no sustituyen `npm run lint`, `npm run build` ni navegación real en navegador.

## Barreras de publicación que siguen activas (8)

- 60 herramientas de lotes 19–30 carecen de algoritmo específico.
- 195 herramientas siguen cayendo en interfaz genérica sin cálculo específico.
- El HTML inicial tiene noindex: Google no debe indexarlo.
- La lista de rutas clínicamente aprobadas para indexar está vacía.
- No existe node_modules en esta copia para comprobar npm run build.
- No se ha verificado el paquete de producción dist/index.html.
- Falta auditoría clínica independiente documentada de cada motor (fórmulas, dosis, rangos, citas).
- Falta confirmación de licencia/permiso de publicación de cuestionarios y escalas restringidas.

**No desactivar `noindex` ni el bloqueo de resultados ficticios para conseguir artificialmente 800 herramientas publicadas.** El catálogo de 800 entradas no acredita 800 calculadoras clínicamente seguras.

## Próximas correcciones reales

1. Implementar y verificar los **195** registros que aún muestran interfaz bloqueada; comenzar por las 60 entradas de lotes 19–30 sin motor.
2. Evaluar de forma independiente la implementación y precisión de los **265 componentes React anteriores** y la de los motores V27.
3. Revisar vigencia/licencia de cada cuestionario y escala, especialmente Beck, MoCA, FRAX y otros instrumentos restringidos.
4. Para toxicología, antídotos, insulina y reanimación, exigir revisión humana de expertos, unidades, protocolos actualizados, contraindicaciones y población de aplicación.
5. Con acceso a dependencias npm, ejecutar `npm ci` (o `npm install` cuando no haya lockfile compatible), `npm run lint`, `npm run build`, todos los tests y pruebas manuales de navegación/rutas.
6. Solo autorizar páginas para indexar una por una, con contenido original y revisión clínica, reactivar sitemap y comprobar SSR/SSG/prerender según el alojamiento.

## Comandos reproducibles

```bash
npm run audit:v27
npm run audit:routing
npm run test:v27-new
npm run test:recovered:latest
npm run test:recovered
npm run test:safety
npm run test:router-safety
npm run test:routing-identity
npm run preflight:publish
```

`npm run preflight:publish` **debe fallar** hasta levantar todas las restricciones. Un fallo es señal correcta de seguridad en esta fase.

## Archivos útiles

- `reports/v27-routing-all.json`: destino estructural de cada una de las 800 entradas.
- `reports/v27-fallback-tools.csv`: listado exacto de las 195 páginas sin motor.
- `reports/v27-remaining-batches19-30.csv`: listado exacto de las 60 entradas de esos lotes sin motor.
- `reports/v27-45-nuevos-motores.csv`: 45 entradas rescatadas y conectadas en esta ronda.
- `reports/v27-final-test-results.json`: resultados y estados de pruebas.
- `reports/v27-preflight-publish.json`: ocho bloqueos de publicación.
