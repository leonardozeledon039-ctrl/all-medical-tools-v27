import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd();
const json=p=>JSON.parse(readFileSync(join(root,p),'utf8'));
const rows=json('reports/AUDITORIA_INDIVIDUAL_265_HEREDADAS.json');
const all=json('reports/v27-routing-all.json');
const holds=json('src/data/legacyClinicalHolds.json');
const renderer=readFileSync(join(root,'src/components/CalculatorRenderer.tsx'),'utf8');
test('auditoría cubre 265 rutas distintas y resuelve sus componentes',()=>{
 assert.equal(rows.length,265);
 assert.equal(new Set(rows.map(x=>x.slug)).size,265);
 assert.ok(rows.every(x=>x.component&&x.componentSource&&x.componentLines>0));
 assert.equal(rows.filter(x=>x.staticStatus==='ROUTING_BLOCKER').length,0);
});
test('63 herramientas sin motor quedan fuera del alcance',()=>{
 assert.equal(all.filter(x=>x.routeType==='GENERIC_FALLBACK').length,63);
 assert.equal(all.filter(x=>x.routeType==='v27-explicit').length,472);
 assert.ok(rows.every(x=>x.staticStatus!=='GENERIC_FALLBACK'));
});
test('modelos de aproximación problemática quedan sin resultados clínicos',()=>{
 const slugs=['score2-riesgo-cardiovascular','score2-op-adultos-mayores','precise-dapt-score-sangrado','score-apache-iv-mortalidad-uci'];
 assert.deepEqual(Object.keys(holds).sort(),slugs.sort());
 for(const slug of slugs){
  const entry=rows.find(x=>x.slug===slug);
  assert.ok(entry,`${slug} no forma parte de los 265`);
  assert.equal(entry.calculationAvailability,'SUSPENDIDA_POR_HALLAZGO');
  assert.ok(entry.flags.includes('CLINICAL_MODEL_MISMATCH_SUSPENDED'));
  assert.match(holds[slug].reference,/^https:\/\//);
 }
 // The hold check must happen BEFORE the first normal component dispatch.
 assert.ok(renderer.indexOf('if (hold) return') < renderer.indexOf("if (cid === 'imc-calculator'"));
});
test('ningún resultado está marcado como clínicamente aprobado',()=>{
 assert.ok(rows.every(x=>x.clinicalStatus==='PENDIENTE_VALIDACION_INDEPENDIENTE'));
});
