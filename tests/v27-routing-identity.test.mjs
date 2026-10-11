import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/components/CalculatorRenderer.tsx',import.meta.url),'utf8');
const audit=JSON.parse(readFileSync(new URL('../reports/v27-routing-all.json',import.meta.url),'utf8'));
const recoveredIds=[424,427,428,430,431,432,433,434,435,436,441,443,444,445,446,447].map(n=>'tool-amt-'+n);
test('ninguna condición compara cid con el ID del catálogo',()=>assert.doesNotMatch(source,/\bcid\s*===\s*['"]tool-amt-\d+/));
test('las rutas por ID usan tool.id y no componentId',()=>{
  const cases=[...source.matchAll(/\btool\.id\s*===\s*['"]tool-amt-\d+['"]/g)];
  assert.ok(cases.length>=200);
});
for(const id of recoveredIds){
 test(`${id} recupera su componente React específico`,()=>{
  const route=audit.find(x=>x.id===id);
  assert.ok(route,`falta en catálogo: ${id}`);
  assert.equal(route.routeType,'specific-react-component');
  assert.ok(source.includes(`tool.id === '${id}'`));
 });
}
test('catálogo auditado contiene 800 registros',()=>{
 assert.equal(audit.length,800);
 assert.equal(new Set(audit.map(x=>x.id)).size,800);
 assert.equal(new Set(audit.map(x=>x.slug)).size,800);
});
