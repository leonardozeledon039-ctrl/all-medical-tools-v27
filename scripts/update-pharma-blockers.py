#!/usr/bin/env python3
"""Pharmacology blockers verified editorially; conservative without numeric recommendations."""
import csv,json
from pathlib import Path
p=Path(__file__).resolve().parent.parent
reasons={
'nomograma-hartford-aminoglucosidos':'Nomograma Hartford solo aplica a aminoglucósido concreto, dosis extendida y condiciones de farmacocinética definidas; hace falta protocolo local, hora exacta de extracción y exclusiones (embarazo, ascitis, función renal inestable, etc.). No usar en cualquier régimen.',
'profilaxis-antibiotica-quirurgica':'La profilaxis varía por procedimiento, colonización, alergias, peso, resistencia local, momento de incisión, duración y redosis; no existe una pauta universal de medicamento y mg/kg.',
'dosis-factor-viii-ix-hemofilia':'La recuperación plasmática, actividad requerida, producto de factor VIII/IX (incluidos semivida extendida) e inhibidores varían. Requiere ficha específica y protocolos del centro de hemofilia.',
'sobrecarga-hierro-quelacion':'Quelación requiere elegir fármaco, ferritina seriada, hierro hepático/cardiaco, función renal/hepática y comorbilidades. No hay una dosis universal derivada de una sola variable.',
'potasio-corregido-cetoacidosis':'No se identifica una corrección universal y clínicamente segura del potasio sérico en cetoacidosis. El manejo depende de medición seriada, ECG, función renal, diuresis, insulina y protocolo.',
'dosis-levotiroxina-peso-etiologia':'La dosis inicial de levotiroxina depende de etiología, edad, peso adecuado, cardiopatía, TSH, embarazos, absorción y otros fármacos. Falta motor que distinga poblaciones sin extrapolar 1,6 µg/kg a todos.',
'titulacion-insulina-basal-treat-to-target':'La titulación necesita esquema concreto, registros de glucosa, hipoglucemias, tipo de insulina, objetivos individuales y protocolo validado. Un algoritmo genérico no es seguro.',
'relacion-insulina-glucosa-insulinoma':'La relación aislada insulina/glucosa no diagnostica insulinoma; requiere evaluación bioquímica durante hipoglucemia documentada (insulina, péptido C, proinsulina, cetonas y fármacos).',
'protocolo-sulfato-magnesio-zuspan':'Sulfato de magnesio en eclampsia requiere vía de infusión, producto, función renal, reflejos, respiración, magnesemia y monitorización institucional; riesgo de toxicidad y paro respiratorio.',
'dosis-gammaglobulina-anti-d':'El producto anti-D, su indicación (obstétrica vs ITP), momento gestacional, cuantificación de hemorragia fetomaterna y guía regional difieren; no intercambiar dosis ni unidades.',
'criterios-metotrexato-ectopico':'Elegibilidad de metotrexato para embarazo ectópico requiere estabilidad clínica, β-hCG, ecografía, contraindicaciones, laboratorio y seguimiento; no es una sola fórmula de dosis.',
'dosis-maxima-anestesicos-locales':'No hay una dosis máxima única para todos los anestésicos locales: cambian sal, formulación, mezcla, sitio de infiltración, epinefrina, peso y absorción; riesgo de toxicidad sistémica LAST.',
'rescate-lipidico-last-anestesicos-locales':'Emulsión lipídica para LAST pertenece a protocolo de reanimación especializado con escalamiento, dosis máximas y equipo disponible; debe cotejarse con la lista ASRA vigente y entrenamiento.',
'rescate-opioides-dolor-irruptivo':'La dosis de rescate depende de tolerancia, opioide, vía, formulación, función orgánica y exposición basal. No es seguro inferir rescate a partir de una equivalencia universal de opioides.',
'aclaramiento-dosis-litio':'El litio exige mediciones seriadas a tiempo correcto, función renal, interacciones y valoración toxicológica; una dosis basada solo en aclaramiento puede causar toxicidad grave.',
'alcalinizacion-urinaria-bicarbonato':'Alcalinización urinaria con bicarbonato requiere protocolo de intoxicaciones, potasio, estado de volumen, pH arterial/urinario y seguimiento estrecho; no ofrecer un bolo o goteo automático.',
'protocolo-snap-n-acetilcisteina':'El protocolo SNAP (dos bolsas) depende de elegibilidad, diluyente, normas regionales y controles temporales. No se debe transformar la pauta de 3 bolsas de NAC en SNAP sin validar su documento original.',
'terapia-hiet-sobredosis-betabloqueantes':'Insulina a altas dosis en intoxicación por betabloqueantes es terapia intensiva con glucosa/potasio seriados, accesos e infusiones personalizadas; peligro de hipoglucemia e hipopotasemia.',
'atropina-pralidoxima-organofosforados':'Atropinización y pralidoxima se titulan a respuesta clínica y tipo de organofosforado, con soporte de vía aérea. Esquemas cambian por protocolo y edad; no fórmula genérica única.',
'flumazenil-sobredosis-benzodiacepinas':'Flumazenil puede precipitar convulsiones o abstinencia en dependencia a benzodiacepinas y coingesta proconvulsivante. Requiere evaluación toxicológica y criterios de exclusión.',
'bicarbonato-reanimacion-paro-cardiaco':'Bicarbonato no es uso rutinario en paro cardíaco; depende de causas específicas y algoritmos de reanimación actualizados. No es seguro dar una dosis universal.',
'reversion-andexanet-alfa-apixaban-rivaroxaban':'Alerta FDA 22/12/2025: aumento de tromboembolias graves/fatales y finalización de ventas en EE. UU. de Andexxa. No ofrecer calculadora automática; revisar disponibilidad y alternativas en la jurisdicción con hematología.'
}
ref={'reversion-andexanet-alfa-apixaban-rivaroxaban':'https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication',
'relacion-insulina-glucosa-insulinoma':'https://www.endocrine.org/clinical-practice-guidelines/adult-hypoglycemic-disorders'}
blockpath=p/'src/data/pendingEngineReasons.json';blocks=json.loads(blockpath.read_text());assert len(blocks)==96
for slug,reason in reasons.items():
 assert slug in blocks
 blocks[slug]['reason']=reason
 if slug in ref:blocks[slug]['reference']=ref[slug]
blockpath.write_text(json.dumps(blocks,ensure_ascii=False,indent=2)+'\n')
invpath=p/'INVENTARIO_V27_96_MOTORES_PENDIENTES.csv';rows=list(csv.DictReader(invpath.open(encoding='utf-8-sig')))
for row in rows:
 if row['slug'] in reasons:
  row['detalle']=reasons[row['slug']];row['referencia']=ref.get(row['slug'],row['referencia'])
with invpath.open('w',newline='',encoding='utf-8-sig') as f:
 writer=csv.DictWriter(f,fieldnames=rows[0].keys());writer.writeheader();writer.writerows(rows)
print('Blocker descriptions updated',len(reasons))
