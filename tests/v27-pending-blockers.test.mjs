import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
const coverage=read('src/data/implementationCoverage.json');
const blockers=read('src/data/pendingEngineReasons.json');
const approved=read('scripts/seo-approved-routes.json');
const pending=Object.entries(coverage).filter(([,status])=>status==='GENERIC_FALLBACK').map(([slug])=>slug);
const recentBE=['asrs-v1-tdah-adultos','ikdc-subjetivo-rodilla'];
const recentBD=['criterios-metotrexato-ectopico','sobrecarga-hierro-quelacion','dosis-gammaglobulina-anti-d','conversion-morfina-oral-sc-iv','rescate-opioides-dolor-irruptivo','profilaxis-antibiotica-quirurgica','algoritmo-acls-paro-cardiaco','algoritmo-acls-bradicardias','algoritmo-acls-taquicardias'];
const recentBC=['score-cas-asma-pediatrico','sindrome-neuroleptico-maligno-gravedad','dosis-levotiroxina-peso-etiologia','toxicidad-anfotericina-b'];
const recent=['score-crash-toxicidad-quimioterapia','clasificacion-chicago-motilidad-esofagica','score-caprini-tromboprofilaxis-quirurgica','rehidratacion-dengue-signos-alarma','modelo-grobman-vbac-tolac','score-snappe-ii-uci-neonatal','score-gupta-mica-riesgo-cardiaco','dosificacion-daptomicina-renal','aciclovir-dosificacion-encefalitis','volumen-transfusion-hematies-pediatrico','dosis-total-diaria-insulina-basal-bolo','ratio-insulina-carbohidratos-icr','factor-sensibilidad-insulina-isf','bolo-corrector-insulina','acido-folico-preconcepcional-dosis','bolo-liquidos-urgencias-pediatrico','naloxona-sobredosis-opiaceos','hidroxocobalamina-intoxicacion-cianuro','reversion-dabigatran-idarucizumab','levotiroxina-embarazo-ajuste','dosis-n-acetilcisteina-paracetamol','reversion-warfarina-4f-pcc','fomepizol-intoxicacion-alcoholes','modelo-minipiers-preeclampsia','modelo-fullpiers-preeclampsia','adrenalina-rcp-pediatrica','azul-metileno-metahemoglobinemia','dosis-factor-viii-ix-hemofilia','requerimientos-electrolitos-pediatricos','score-finnegan-abstinencia-neonatal','glasgow-benefit-score-audifonos','equivalencia-benzodiacepinas-diazepam','score-clarke-hipoglucemia-no-percibida','escala-panss-esquizofrenia-resumen','escala-ansiedad-social-liebowitz-lsas','escala-dts-estres-postraumatico','escala-impulsividad-barratt-bis11','mmse-folstein-cognitivo'];
test('800 páginas, cobertura y lista de bloqueos sin huecos',()=>{
 assert.equal(Object.keys(coverage).length,800);
 assert.equal(pending.length,63);
 assert.equal(Object.keys(blockers).length,pending.length);
 assert.deepEqual(pending.sort(),Object.keys(blockers).sort());
});
test('Ninguna ficha sin motor puede aprobarse en SEO',()=>{
 const routes=Array.isArray(approved)?approved:approved.routes??[];
 assert.ok(routes.every(r=>!pending.some(slug=>String(r).includes('/calculadoras/'+slug))));
});
test('Rutas nuevas conectadas y fuera de la lista de bloqueos',()=>{
 for(const slug of [...recent,...recentBC,...recentBD,...recentBE]){assert.equal(coverage[slug],'v27-explicit');assert.equal(blockers[slug],undefined);}
});
test('Cada ficha pendiente explica el bloqueo',()=>{
 for(const slug of pending){
  const entry=blockers[slug];
  assert.ok(entry.reason?.length>40,slug);
  assert.ok(entry.category?.length>3,slug);
  if(entry.reference)assert.ok(entry.reference.startsWith('https://'),slug);
 }
});
