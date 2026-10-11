import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {catalogRecords} from '../scripts/catalog-routes.mjs';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');
const coverage=JSON.parse(read('src/data/implementationCoverage.json'));
const holds=JSON.parse(read('src/data/legacyClinicalHolds.json'));
const all=catalogRecords(root);
const candidates=all.filter(t=>coverage[t.slug]!=='GENERIC_FALLBACK' && !(t.slug in holds));
test('public beta lists exactly 733 connected, non-suspended tools and never labels them clinically certified',()=>{
 assert.equal(all.length,800);
 assert.equal(candidates.length,733);
 assert.equal(all.filter(t=>coverage[t.slug]==='v27-explicit').length,472);
 assert.equal(all.filter(t=>coverage[t.slug]==='specific-react-component' && !(t.slug in holds)).length,261);
 assert.equal(all.filter(t=>coverage[t.slug]==='GENERIC_FALLBACK').length,63);
 assert.equal(Object.keys(holds).length,4);
 assert.ok(candidates.every(t=>!(t.slug in holds)));
 assert.ok(candidates.every(t=>coverage[t.slug]!=='GENERIC_FALLBACK'));
});
test('home, category, search, sidebar, and related tools filter candidates',()=>{
 for(const file of ['src/components/HomeDashboard.tsx','src/components/CategoryView.tsx','src/components/GlobalSearchModal.tsx','src/components/CalculatorRenderer.tsx']){
  assert.match(read(file),/isReleaseCandidate\(/,file);
 }
 assert.match(read('src/data/availability.ts'),/hasSpecificInterface\(slug\) && !heldClinicalSlugs\.has\(slug\)/);
});
test('medical holds and deferred pages retain fail-closed computation and SEO',()=>{
 const renderer=read('src/components/CalculatorRenderer.tsx');
 assert.ok(renderer.indexOf('if (hold) return')<renderer.indexOf("if (cid === 'imc-calculator'"));
 assert.match(renderer,/Cálculo no disponible — pendiente de validación/);
 assert.deepEqual(JSON.parse(read('scripts/seo-approved-routes.json')),[]);
 const seo=read('src/components/SEOHead.tsx');
 assert.match(seo,/noindex, follow/);
 assert.match(read('index.html'),/name="robots" content="noindex, follow"/);
});
