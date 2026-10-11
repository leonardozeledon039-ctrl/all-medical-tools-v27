# All Medical Tools V27: guía para subir una VISTA PREVIA

**Estado: no apta para uso clínico ni lanzamiento SEO público.** Contiene 800 fichas, pero la auditoría estática de esta entrega clasifica 388 motores específicos V27, 265 componentes antiguos conectados (sin validación clínica independiente) y **147 fichas que todavía no tienen motor**. Estos números describen solamente estructura de código, no precisión médica.

> Actualizado a la auditoría de la continuación 388/147. Los informes anteriores incluidos en el ZIP son históricos, no cifras actuales.

## A. Subir el código a GitHub (sin activar todavía un dominio público)
1. Mantenga privado el repositorio. Guarde una copia del ZIP anterior.
2. Descomprima el ZIP de esta entrega y suba **todos los archivos del proyecto** conservando las carpetas. No suba `node_modules`, `dist`, `.env` ni claves privadas.
3. En **GitHub → Actions**, ejecute `Verificar All Medical Tools V27 (vista previa, no uso clínico)`.
4. **No continúe** si falla algún paso. Descargue el registro y corrija el error. Cuando pase, descargue el artefacto `all-medical-tools-v27-preview-no-clinico` si quiere inspeccionar la web compilada.

## B. Comprobar en un hosting de prueba
Con Node 22 instalado localmente:

```bash
npm install --no-audit --no-fund
npm run audit:release
npm run verify:staging
npm run lint
npm test
node --import tsx --test tests/*.test.mjs
npm run build
npm run preflight:beta
```

La carpeta `dist` puede subirse a un hosting de prueba que permita rutas SPA. En Firebase Hosting, `firebase.json` ya contiene una reescritura para rutas no existentes; los directorios `dist/calculadoras/<slug>/index.html` permiten abrir directamente las fichas. Compruebe a mano en móvil y escritorio tanto la página inicial como varias URL directas y recargas.

El `noindex` es INTENCIONAL. Si la web de prueba se abre al público, mostrarla como **vista previa no clínica**. No debe aceptar ni conservar datos de pacientes identificables. El sitio no dispone de certificación clínica.

## C. Publicar calculadoras indexables (NO automatizar esta etapa)
1. Una persona clínica competente revisa **cada** motor a publicar: fuente original, vigencia, algoritmo, límites, entradas, unidades, interpretación y al menos un caso correcto y uno límite.
2. Comprobar derechos/licencia si se usa un cuestionario o escala restringida.
3. Documentar por ruta en `scripts/clinical-approvals.json`, por ejemplo:

```json
[{"route":"/calculadoras/slug-revisado","reviewer":"Nombre y credenciales del revisor","date":"2026-10-10","clinicalChecked":true,"licenseChecked":true,"editorialChecked":true}]
```

4. Solo entonces incluir la misma ruta en `scripts/seo-approved-routes.json` y ejecutar `PUBLIC_SITE_URL=https://allmedicaltools.com npm run seo:sitemap`, `npm run build` y `npm run preflight:beta`.
5. Revisar privacidad, responsabilidad profesional, autoría/editor y enlaces legales del sitio; comprobar la indexación real con Google Search Console tras desplegar. La indexación no se garantiza.

## Bloqueos pendientes antes del lanzamiento clínico
- 147 herramientas sin motor, más la revisión integral de 653 interfaces conectadas.
- Derechos de uso de escalas y cuestionarios.
- Pruebas independientes de seguridad para farmacología, pediatría y emergencias.
- Verificación de compilación Vite y navegación mediante un entorno con las dependencias instaladas (no completada en la entrega local).
- Verificación del dominio, políticas y rastreabilidad del contenido.

**Nunca cambie `noindex` globalmente a `index` solo para acelerar el posicionamiento.** La indexación debe ser página por página y con aprobación documentada.
