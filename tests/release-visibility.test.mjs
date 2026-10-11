import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogRecords} from '../scripts/catalog-routes.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const coverage=JSON.parse(read('src/data/implementationCoverage.json'));
const registry=catalogRecords(new URL('..',import.meta.url).pathname);
test('800 catalog slugs have a static availability state',()=>{
 assert.equal(registry.length,800);
 assert.equal(Object.keys(coverage).length,800);
 assert.deepEqual(registry.filter(x=>!coverage[x.slug]),[]);
});
test('fallback is never advertised as available or validated',()=>{
 const fallback=Object.values(coverage).filter(x=>x==='GENERIC_FALLBACK').length;
 const routeAudit=JSON.parse(read('reports/v27-routing-audit.json'));
 assert.equal(fallback,routeAudit.genericFallback);
 for(const file of ['src/components/HomeDashboard.tsx','src/components/CategoryView.tsx','src/components/GlobalSearchModal.tsx']){
  assert.match(read(file),/isReleaseCandidate/, `${file} must filter out suspended and fallback tools`);
 }
 assert.match(read('src/data/availability.ts'),/hasSpecificInterface\(slug\) && !heldClinicalSlugs\.has\(slug\)/);
 assert.doesNotMatch(read('src/components/Footer.tsx'),/calculadoras validadas|Herramientas activas/);
});
test('no approved SEO URLs without documented individual audit',()=>{
 const approved=JSON.parse(read('scripts/seo-approved-routes.json'));
 const review=JSON.parse(read('scripts/clinical-approvals.json'));
 for(const route of approved){
  const slug=route.split('/').at(-1);
  assert.notEqual(coverage[slug],'GENERIC_FALLBACK');
  const evidence=review.find(x=>x.route===route);
  assert.ok(evidence?.reviewer && evidence.clinicalChecked && evidence.licenseChecked && evidence.editorialChecked);
 }
});
