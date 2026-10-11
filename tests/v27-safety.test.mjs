import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
test('Generic fallback never computes fabricated clinical risk', () => {
  const source = read('../src/components/CalculatorRenderer.tsx');
  const fallback = source.slice(source.indexOf('const GenericClinicalToolView:'));
  assert.match(fallback, /Cálculo no disponible/);
  assert.match(fallback, /No se genera ninguna puntuación/);
  assert.doesNotMatch(fallback, /useState|Math\.random|score\s*=|riskLevel\s*=/);
});
test('Unapproved routes remain noindex', () => {
  const seo = read('../src/components/SEOHead.tsx');
  assert.match(seo, /approved \? 'index, follow' : 'noindex, follow'/);
  const approved = JSON.parse(read('../scripts/seo-approved-routes.json'));
  assert.ok(Array.isArray(approved));
  assert.equal(new Set(approved).size, approved.length);
});
test('Static HTML defaults to noindex before hydration', () => {
  assert.match(read('../index.html'), /name="robots"\s+content="noindex, follow"/);
});
test('Sitemap generator uses approved routes rather than the entire registry', () => {
  const generator = read('../scripts/generate-sitemap.mjs');
  assert.match(generator, /seo-approved-routes\.json/);
});
