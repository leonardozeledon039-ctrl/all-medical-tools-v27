# V27 — Correcciones del sistema de compilación (no clínica)

## Diagnóstico comprobado

- El archivo de entrada era la V27 de **412 motores específicos / 265 componentes antiguos / 123 pendientes**.
- Node v22.16.0 y TypeScript global estaban disponibles. **No se pudieron instalar las dependencias**: `npm install --offline` devolvió `ENOTCACHED` para `@google/genai` antes de las correcciones; y `registry.npmjs.org` no resolvió DNS desde este entorno.
- Antes de corregir el manifiesto faltaban dependencias locales para React, Vite y tsx. Los comandos `npm run lint`, `npm test` y `npm run build` fallaban por dependencias ausentes. La compilación de producción **NO fue certificada aquí**.

## Modificaciones del código

1. `vite.config.ts`: se reemplazó `__dirname` (inadecuado para ESM) por `fileURLToPath(new URL('.', import.meta.url))`.
2. `package.json` y `bun.lock`: se eliminaron dependencias no importadas en la aplicación (`@google/genai`, `dotenv`, `express` y tipos Express). No se eliminaron herramientas médicas.
3. Se agregaron `@types/react@19.2.8`, `@types/react-dom@19.2.3` y el requisito transitivo `csstype@3.2.3` al archivo Bun. Las integridades se obtuvieron de registros públicos. **No se pudo verificar `bun install --frozen-lockfile` contra el registro por falta de red**, por lo que un entorno conectado debe ejecutar ese comando.
4. `scripts/doctor-build.mjs`: verifica Node, presencia de dependencias y concordancia entre manifiesto y lockfile.
5. `scripts/clean-build.mjs`: sustituye `rm -rf` para permitir limpieza multiplataforma (Windows y Linux).
6. `tests/prerender-pipeline-v27.test.mjs`: prueba aislada de generación de 800 HTML con canonical y `noindex` usando el HTML base. **No simula ni verifica el bundle Vite ni la hidratación de React**.
7. CI: verificación de manifiesto, dependencias y prerender previo al build.

## Comandos para completar la validación en Windows PowerShell (requieren Internet)

Instalar Node.js 22+ y Bun 1.3.2; en la carpeta del ZIP extraído ejecutar:

```powershell
bun install --frozen-lockfile
npm run doctor:build
npm run audit:imports
npm run audit:engines
npm run audit:syntax
npm run lint
npm test
node --import tsx --test tests/*.test.mjs
npm run test:prerender
npm run build
npm run preflight:beta
```

Si `bun install --frozen-lockfile` informa que el lockfile requiere una actualización, ejecutar **una vez** `bun install` con conexión, revisar y conservar el `bun.lock` regenerado y volver a intentar `bun install --frozen-lockfile`. No se debe declarar exitoso el build si algún comando falla. No usar `npm ci` sin `package-lock.json`; el proyecto utiliza `bun.lock`.

En alternativa, GitHub Actions del repositorio **privado** ejecuta las mismas comprobaciones en un runner conectado (solo después de que el propietario cargue el ZIP). No se realizaron cambios en repositorios remotos.

## Criterio de salida

La Fase 1 técnica no quedará cerrada hasta confirmar en una máquina con dependencias: lint = 0 errores, tests = 0 fallos, Vite build = exit 0, `dist/` con páginas estáticas y preflight beta = exit 0. Incluso entonces la validación clínica y la habilitación de SEO permanecen bloqueadas.
