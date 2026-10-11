# Corrección CI TypeScript V27

Causa: las pruebas de compilación aislada invocaban `tsc` por PATH y GitHub Actions podía resolver un TypeScript global v6 en lugar de la dependencia fijada en `bun.lock` (TypeScript 5.8.3). El adaptador TS6 Node16 causaba TS2835 en importaciones sin extensión bajo el paquete ESM.

Cambios:
- Los 27 tests de motores recuperados invocan el ejecutable TypeScript **local** con `process.execPath`, evitando el PATH global.
- El helper falla explícitamente si faltan las dependencias locales, sin recurrir a compilador global.
- CI usa `bun install --frozen-lockfile` para reproducir versiones.
- Se añadió una prueba de regresión para detectar uso accidental de `tsc` global.

Para validar en GitHub: hacer commit/push de estos archivos, abrir Actions y comprobar que finalicen todos los pasos. Esta entrega no acredita aún éxito del CI ni validación clínica de las calculadoras.
