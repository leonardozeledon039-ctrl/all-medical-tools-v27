import csv,json,hashlib
from collections import Counter
from pathlib import Path
p=Path(__file__).resolve().parent.parent
old=list(csv.DictReader((p/'INVENTARIO_V27_112_MOTORES_PENDIENTES.csv').open(encoding='utf-8-sig')))
now=list(csv.DictReader((p/'INVENTARIO_V27_96_MOTORES_PENDIENTES.csv').open(encoding='utf-8-sig')))
prev={r['slug']:r for r in old if r['grupo']=='dosificacion_y_medicacion'}
pending={r['slug']:r for r in now if r['grupo']=='dosificacion_y_medicacion'}
assert len(prev)==38 and len(pending)==22
blocks=json.loads((p/'src/data/pendingEngineReasons.json').read_text())
import re
src=(p/'src/calculators/recoveredV27AZ.ts').read_text()
implemented=re.findall(r"^  '([^']+)':spec",src,re.M)
assert len(implemented)==16 and (set(prev)-set(pending))==set(implemented)
# Source URLs are anchored in code, all 16 use per-engine ref properties.
rows=[]
for slug,item in prev.items():
 if slug in implemented:
  reason='Motor V27 AZ conectado; sin validación clínica independiente. Ver fuente y límites en especificación y pruebas.'
  status='MOTOR_V27_AZ_PRUEBAS_OK_NO_CLINIC_APPROVAL'
  source='src/calculators/recoveredV27AZ.ts'
 else:
  reason=blocks[slug]['reason']
  status='BLOQUEADO_SIN_MOTOR_NOINDEX'
  source=blocks[slug].get('reference','')
 rows.append(dict(id=item['id'],slug=slug,estado=status,razon=reason,fuente=source))
out=p/'INVENTARIO_FARMACOLOGIA_V27_38.csv'
with out.open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
text='''# ALL MEDICAL TOOLS ULTIMATE V27 — Informe farmacológico

**Fecha:** 10 de octubre de 2026. **Entrega:** continuación sobre ZIP V27 con 423 motores. No reconstrucción.

## Resumen verificable

- Catálogo total: **800** herramientas, **800 ID y slugs únicos** en auditoría de rutas.
- Motores específicos V27 previos: **423**. Nuevos en `recoveredV27AZ.ts`: **16**. Total: **439**.
- Componentes React heredados conectados: **265** (todavía SIN revisión clínica individual).
- Fichas sin motor: antes **112**, ahora **96**. Farmacología: **38 examinadas, 16 conectadas y 22 bloqueadas**.
- Publicación clínica: **0** rutas aprobadas; `noindex` se conserva.

## Motores farmacológicos incorporados (16)

'''
for i,s in enumerate(implemented,1):text+=f'{i}. `{s}`.\n'
text+='''
Estos motores ofrecen cálculos delimitados (algunos son conversiones de **órdenes clínicas ya emitidas**, inventarios o referencias de ficha técnica, no una nueva prescripción). Todos rechazan NaN, infinitos, campos ausentes y condiciones de seguridad no verificadas. **Pasan pruebas automatizadas de software, NO revisión farmacoterapéutica independiente.**

## Fuentes primarias o guías usadas

- CUBICIN RF/daptomicina, etiquetado: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b1a8885-2198-4a0e-8105-0c76c1cba6c2
- Aciclovir IV para encefalitis HSV y ajuste renal: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=babdbce2-5cbd-4943-bc38-9ebdd696a77a
- Insulina y educación nutricional (NHS): https://www.sfh-tr.nhs.uk/media/rcclnwtt/karen-diabetic-workbook.pdf ; https://www.worcsacute.nhs.uk/leaflets/carbohydrate-counting-and-insulin-dose-adjustment/
- CDC ácido fólico: https://www.cdc.gov/folic-acid/hcp/clinical-overview/index.html
- RCH volumen de transfusión eritrocitaria infantil: https://www.rch.org.au/clinicalguide/guideline_index/Blood_product_prescription/
- RCH líquidos IV pediátricos: https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_fluids/
- Narcan 4 mg: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=724df050-5332-4d0a-9a5f-17bf08a547e1
- CYANOKIT: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56fcc8d-bd64-46ab-b0c0-2124bd745a6b
- PRAXBIND: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34
- Fomepizol: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=911312e2-3a7c-4c97-88a8-b8d92cd12923
- Levotiroxina embarazo (ATA): https://www.thyroid.org/hipotiroidismo-durante-el-embarazo/
- N-acetilcisteína IV tres bolsas según presentación y ficha: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c206c659-16ea-444a-8c60-8a3343400ada
- KCENTRA: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42

### Hallazgo de seguridad crítico: Andexxa

La FDA comunicó el fin de la venta comercial de Andexxa en EE. UU. desde el **22-12-2025** por un balance beneficio-riesgo desfavorable y eventos tromboembólicos graves. **No** se habilita calculadora automática; revisar restricciones y alternativas en cada jurisdicción. Fuente: https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication

## Pruebas ejecutadas en este entorno

| Comprobación | Resultado real |
|---|---|
| `npm run test:v27-current` | **497/497** pasan |
| `npm run test:pharma` | **13/13** pasan, con casos numéricos para los 16 motores y validaciones |
| `npm run test:recovered` | **244/244** pasan |
| `npm run test:medical` | **11/11** pasan |
| `npm run test:safety` | **4/4** pasan |
| `npm run test:routing-identity` | **19/19** pasan |
| `npm run test:release` | **4/4** pasan |
| `npm run test:pending` | **4/4** pasan |
| `npm run test:legacy-audited` | **5/5** pasan |
| `npm run test:prerender` | **1/1** pasa (prueba de prerender, NO build Vite) |
| `npm run verify:staging` | **EXIT 0** |
| `npm run audit:imports` | **315 importaciones relativas**, 0 incidencias |
| `npm run audit:syntax` | **172 archivos** TS/TSX, 0 errores sintácticos |
| `npm run audit:engines` | **439 motores**, 0 errores, **2247** rechazos NaN |
| `npm run audit:release` | **EXIT 0**, 439 V27, 265 heredados, 96 pendientes; 0 rutas aprobadas |
| `npm run lint` | **No aprobado**: dependencias/types ausentes (`vite`, `@types/node` etc.) |
| `npm run build` | **No ejecutable exitosamente**: `vite: not found` |
| `npm run preflight:beta` | **NO APROBADO**: faltan páginas estáticas y aprobaciones clínicas; no se generó `dist` con Vite |

Las cifras de test son casos automatizados, **no** validaciones médicas por expertos. No publicar para uso clínico hasta revisar contra productos, indicaciones y protocolos regionales, completar instalación/build, comprobar software en navegador y firmar cada aprobación de manera independiente.

## Farmacología que sigue bloqueada (22)

'''
for s,v in pending.items():text+=f'- **`{s}`**: {blocks[s]["reason"]}\n'
text+='''
## Archivos de la entrega

- Código: `src/calculators/recoveredV27AZ.ts`, dispatcher `expandedV27.ts`, `scripts/audit-render-routing.mjs` y test `tests/recovered-v27-az-pharma.test.mjs`.
- Manifest UI regenerado: `src/data/implementationCoverage.json`.
- Restricciones por ficha: `src/data/pendingEngineReasons.json`.
- Inventarios: `INVENTARIO_FARMACOLOGIA_V27_38.csv` y `INVENTARIO_V27_96_MOTORES_PENDIENTES.csv`.
- El ZIP conserva la estructura original, fuentes, pruebas y control `noindex`.

**No se han subido cambios a GitHub ni al dominio público.**
'''
(p/'INFORME_FARMACOLOGIA_V27_439_MOTORES_96_PENDIENTES.md').write_text(text,encoding='utf-8')
(p/'README.md').write_text((p/'README.md').read_text()+'\n## Actualización farmacológica V27 (10-10-2026)\n\n16 motores AZ añadidos (439 V27, 265 antiguos y 96 sin motor); ver `INFORME_FARMACOLOGIA_V27_439_MOTORES_96_PENDIENTES.md`. Noindex sigue activo; no equivale a autorización clínica ni compilación certificada.\n',encoding='utf-8')
print('report created',len(text),'bytes; pharma CSV',len(rows))
