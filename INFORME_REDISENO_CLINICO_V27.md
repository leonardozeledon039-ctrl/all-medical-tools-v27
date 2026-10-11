# All Medical Tools Ultimate V27 — Rediseño clínico luminoso

**Edición:** 11 de octubre de 2026. **Base:** beta técnica de 733 herramientas conectadas.

## Diseño aprobado e implementado
- Portada visual azul/blanco inspirada en la imagen 1 aprobada por el usuario; imagen del profesional sanitario optimizada en `public/assets/clinical-hero-doctor.webp` (~27 KB).
- Encabezado blanco con identidad All Medical Tools, buscador global y menú móvil accesible.
- Portada con titular, buscador, indicadores de 733 candidatas, 4 suspendidas y 63 aplazadas, y aviso de revisión clínica.
- Cuadrícula de 6 especialidades destacadas, acceso a todas las categorías, y calculadoras destacadas.
- Catálogo filtrable por especialidad o texto, tarjetas luminosas, y paginación incremental.
- Página por especialidad con cabecera propia, buscador y tarjetas.
- Vistas individuales con cabecera, superficie de cálculo y referencias adaptadas al tema claro, preservando el comportamiento de sus componentes médicos.
- Pie de página y advertencias adaptados al nuevo estilo.
- Nuevo favicon y metadatos de tema claros. Quitada la clase `dark` de la raíz HTML.
- Estilos responsive para teléfono, tableta y computadora, y opción `prefers-reduced-motion`.
- Corregida navegación por anclas para evitar que ScrollToTop impida llegar a la sección del catálogo.

## Seguridad y alcance
- **No se han modificado las fórmulas ni los motores clínicos:** mismos 472 motores V27, 265 componentes heredados registrados; 4 heredados suspendidos y 63 aplazados.
- Solo 733 son candidatas para el catálogo. Esto **NO implica aprobación clínica individual**.
- Se mantienen `noindex`, avisos de seguridad clínica, bloqueos y los mecanismos de revisión existentes.
- La captura `vista_previa_diseno.png` es una **representación visual estática** hecha con los estilos del rediseño; no es prueba de compilación o funcionamiento de React.

## Verificaciones ejecutadas
- Auditoría sintáctica de 177 TS/TSX: 0 errores detectados.
- Auditoría de 326 importaciones relativas: 0 errores detectados.
- Registro: 472 motores V27 y 63 rutas fallback, inalterados.
- Validación estructural y de entradas inválidas de 472 motores: 2.644 rechazos, 0 errores.
- Regresión de V27: **535/535 pruebas aprobadas**.
- Pruebas focalizadas de publicación 733 y rediseño UI: aprobadas.
- Sintaxis de las reglas CSS modernas inspeccionada con Chromium: CSS cargado correctamente.
- **Compilación Vite y navegador del proyecto React real pendientes:** no se pudieron instalar paquetes porque el entorno no resuelve `registry.npmjs.org`.
- No se declara ninguna herramienta como clínicamente certificada.

## Ejecutar en su ordenador o GitHub

1. Abrir la carpeta extraída en GitHub Desktop y publicar en repositorio privado.
2. Instalar dependencias usando **Bun 1.3.2**, respetando `bun.lock`: `bun install --frozen-lockfile`.
3. `npm run lint`, `npm run test:ui`, `npm run test:v27-current`, `npm run build`.
4. `npm run preflight:beta` y confirmar las 733 páginas estáticas en `dist/`.
5. Revisar visualmente en Chrome escritorio y móvil; publicar primero solo como **beta privada de evaluación**. No activar indexación o uso clínico sin revisión independiente.

El CI incluye `npm run test:ui` y mantiene las barreras existentes.
