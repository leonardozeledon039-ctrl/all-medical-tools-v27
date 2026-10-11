# All Medical Tools Ultimate V27 — Informe verificable de auditoría

**Corte: 10 de octubre de 2026. Estado: NO APROBADO PARA LANZAMIENTO CLÍNICO PÚBLICO.**

Este informe se obtiene de las pruebas y archivos de la V27 recibida como base, corregida durante esta sesión. No constituye una certificación médica ni una aprobación legal de uso comercial de escalas.

## 1. Recuento real de cobertura

| Medida | Resultado | Interpretación |
|---|---:|---|
| Inventario y slugs | 800 | Registros únicos del catálogo |
| Motores explícitos ejecutables de V27 | **380** | Motores registrados en el módulo compilado, no solo encontrados mediante búsqueda textual |
| Herramientas que resuelven a componentes React anteriores | **265** | Hay que verificar las fórmulas una por una |
| Páginas con interfaz genérica, cálculo bloqueado | **155** | No tienen motor específico enlazado |
| Herramientas con revisión clínica/licencia/editorial documentada | **0** | No activar indexación como calculadoras verificadas |
| Páginas autorizadas para indexación | **0** | Sitemap sin páginas aprobadas y `noindex` como medida preventiva |

**Importante:** las 60 implementaciones pendientes de los lotes 19–30 ya están **incluidas** entre las 155; no sumarlas otra vez.

## 2. Correcciones directas al código

1. **Registro recuperado:** `recoveredV27AL.ts` existía pero no formaba parte del objeto de especificaciones ejecutables. Ahora SEDAN y ABCD³-I quedan registrados y funcionan con sus validaciones existentes.
2. **Dos calculadoras implementadas:** `recoveredV27AO.ts` incorpora RIPASA con 14 parámetros sin la variable original de nacionalidad (por lo que NO deben utilizarse umbrales de la versión original sin adaptación) y ROMA con las ecuaciones premenopáusica/posmenopáusica (sin puntos de corte universales de laboratorio). Se documentan sus poblaciones y limitaciones; son implementación aritmética, no aprobación clínica.
3. **Conversor de analitos:** corrige la unidad visible del resultado, que antes quedaba vacía para los 20 analitos del conversor universal.
4. **Cobertura verificable:** `audit-render-routing.mjs` compila el módulo real antes de atribuirle una calculadora a una ruta; así se detectan motores declarados pero omitidos del registro.
5. **Auditorías nuevas:** `audit-local-imports.mjs`, `audit-explicit-engines.mjs` y `audit-syntax-v27.mjs` revisan integridad de importaciones, esquema, entradas inválidas y sintaxis.
6. **Pruebas:** `test:medical` ya puede usar TypeScript global cuando falta el paquete local. La fase `pretest` sincroniza cobertura antes de ejecutar pruebas; se añadió `verify:staging`.
7. **Seguridad de la interfaz:** todas las herramientas sin aprobación documentada muestran una advertencia clara, aunque las fichas antiguas tuvieran estado `published`. Las fórmulas no verificadas de esas fichas no se presentan como evidencia aprobada.
8. **GitHub Actions:** el flujo está preparado para instalar dependencias con `bun.lock` y ejecutar auditorías, `tsc`, suites de pruebas, compilación Vite y verificación del prerenderizado.

## 3. Pruebas realizadas aquí

| Ensayo | Resultado |
|---|---|
| `npm run test:v27-current` | **416 pruebas aprobadas, 0 fallos** |
| `npm run test:recovered` | **244 verificaciones aprobadas, 0 fallos** |
| `npm run test:medical` | **11/11** |
| Pruebas de seguridad e identidad de rutas | **28/28** |
| Pruebas de indexabilidad/prerenderizado sin dependencias | **4/4** |
| Esquemas de 380 motores explícitos | **0 problemas de esquema** |
| Casos de entrada NaN rechazados | **1.871** |
| Importaciones internas | **291 comprobadas, 0 rotas** |
| Sintaxis TS/TSX | **161 archivos, 0 errores de análisis sintáctico** |
| `npm run audit:release` | **800 inventariadas, 645 conectadas, 155 bloqueadas** |

**Limitación esencial:** estas pruebas comprueban rutas, aritmética en casos concretos, integridad y validación de entradas; **no prueban la exactitud clínica independiente de las 800 herramientas**.

## 4. Lo que impide dar la web por terminada

- **155 calculadoras aún sin motor específico**, identificadas en `reports/v27-fallback-tools.csv`.
- **265 componentes antiguos** conectados, pero no auditados clínicamente de manera independiente, especialmente dosis, pediatría, anticoagulación, urgencias y riesgo cardiovascular.
- **Licencias y permisos de escalas** no documentados.
- **No se pudo ejecutar satisfactoriamente** `npm run lint` ni `npm run build` en este entorno: faltan paquetes locales React/Vite/TypeScript del proyecto, y la instalación de dependencias agotó su tiempo. El análisis sintáctico independiente sí pasó.
- **Cero páginas autorizadas para Google**. La interfaz conserva `noindex`; `sitemap.xml` está vacío de herramientas mientras no exista aprobación individual.
- **No se ha comprobado el funcionamiento en navegadores/dispositivos reales, ni una despliegue en dominio público**.

El script `npm run preflight:publish` **rechaza deliberadamente** la publicación clínica y detalla ocho bloqueos. No se debe cambiarlo a éxito manualmente.

## 5. Qué puede hacerse ahora y qué no

**Sí:** subir este código a un **repositorio privado** y dejar que GitHub Actions instale dependencias, pase las pruebas, compile la V27 y genere un artefacto de **vista previa privada, no clínica**. Si la compilación falla, se deben corregir los errores reportados antes de considerar un despliegue.

**No:** presentar la web como 800 calculadoras funcionales/validadas, utilizarla para decisiones clínicas, retirar advertencias o activar las 800 URLs en Google Search Console.

## 6. Referencias utilizadas en los motores añadidos

- RIPASA, tabla clínica y advertencias sobre variaciones poblacionales: https://www.aafp.org/afp/2026/0600/pocg-acute-appendicitis-clinical-scoring-systems
- ROMA, ecuaciones de índice pre-/posmenopáusico y limitación por tipo de ensayo: https://pmc.ncbi.nlm.nih.gov/articles/PMC3594110/
- Otras pruebas/documentación anteriores permanecen dentro del ZIP; el hecho de incluir una URL **no certifica** la revisión de su contenido.

## 7. Comandos de la siguiente verificación con dependencias

Con Bun disponible, desde el directorio raíz:

```bash
bun install --frozen-lockfile
npm run verify:staging
npm test
npm run lint
npm run build
npm run preflight:beta
```

`preflight:beta` solo determina si la compilación sirve para una **vista previa técnica**. No sustituye la aprobación para el lanzamiento clínico. El archivo `reports/REVISION_RUTA_POR_RUTA_V27.csv` recoge la situación individual de las 800 entradas.
