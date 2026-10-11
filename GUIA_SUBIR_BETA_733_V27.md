# Publicar V27 en modalidad beta técnica: 733 herramientas conectadas

## Alcance (no es una aprobación clínica)
- 472 motores V27 + 261 calculadoras heredadas = 733 fichas candidatas con interfaz de cálculo.
- 4 modelos clínicos suspendidos y 63 herramientas sin motor: se mantienen en el código, pero se excluyen de los listados y la generación de páginas estáticas de **producción**.
- No hay revisiones clínicas independientes firmadas; 0 rutas aprobadas para indexación.
- El estado de cada ruta se guarda en `reports/INVENTARIO_PUBLICACION_733.csv`.

## Paso 1 — Repositorio y compilación
1. Cargue estos archivos en un repositorio GitHub. NO cargue claves ni datos de pacientes.
2. Abra Actions > "Verificar All Medical Tools V27 (vista previa, no uso clínico)" > Run workflow.
3. El CI instala Bun 1.3.2, ejecuta comprobaciones TS, regresiones, audita las 733, compila y revisa salida HTML.
4. NO continúe al despliegue si falla cualquiera de esos pasos.

## Paso 2 — Vista previa de Vercel
1. Importe el repositorio en Vercel con el framework Vite y Node 22 o posterior.
2. La raíz del proyecto es `/`, con `vercel.json` ya configurado para instalar con Bun, ejecutar `npm run build` y servir `dist`.
3. Compruebe que `dist/release-manifest.json` indique `mode=733-candidates-beta`, `htmlPages=733`, `blockedExcluded=67`.
4. En la URL desplegada, pruebe `/`, `/calculadoras/imc`, búsqueda, especialidades, navegación y acceso directo a una de las cuatro suspendidas; NO debe mostrar resultados en esta última.
5. Pruebe las 63 aplazadas por URL: deben mostrar un bloqueo informativo; no tener página HTML SEO específica.
6. Compruebe que las páginas no aprobadas llevan `noindex, follow` en HTML y que `public/sitemap.xml` está vacío.

## Advertencias antes de abrir al público
- La beta **NO** es clínicamente apta para diagnóstico, prescripción o decisiones terapéuticas.
- No promueva las 733 como "validadas". Las pruebas aritméticas actuales son solo controles limitados.
- No retire `noindex` en bloque: primero se requiere revisión clínica independiente, autorización/licencia, documentación editorial y pruebas en producción de CADA calculadora que quiera indexarse.
- Confirme derecho de uso del dominio `allmedicaltools.com`: está configurado como canonical predeterminado. Si el dominio real es otro, ajustar canonicals, origen del sitemap y el informe de pruebas antes de indexar.
- Prepare aviso de privacidad y términos reales con datos de responsable de la web antes de un lanzamiento abierto; revise la transmisión de datos y logs de hosting.

## Limitaciones de la copia
No se ha podido obtener `node_modules` ni ejecutar `vite build` en el entorno de auditoría porque `registry.npmjs.org` devuelve EAI_AGAIN. Sí se ejecutaron comprobaciones sin dependencias, el script de estadificación y la generación estática aislada de 733 rutas. La compilación definitiva deberá pasar en CI o Vercel.

## Comandos de verificación
```sh
bun install --frozen-lockfile
npm run doctor:build
npm run audit:release-733
npm run verify:staging
npm run lint
npm run build
npm run preflight:beta
```
