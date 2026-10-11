import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {join} from 'node:path';
const cwd=process.cwd();
const file=(p)=>readFileSync(join(cwd,p),'utf8');
test('interfaz V27 elimina el modo oscuro obligatorio y adopta tema luminoso',()=>{
  assert.match(file('src/App.tsx'),/clinical-light/);
  assert.doesNotMatch(file('index.html'),/<html[^>]*class="dark"/);
  assert.match(file('index.html'),/noindex, follow/);
  assert.match(file('src/index.css'),/\.clinical-hero/);
  assert.match(file('src/index.css'),/\.clinical-specialties-grid/);
  assert.match(file('src/index.css'),/@media\(max-width:640px\)/);
});
test('portada usa conteos reales y estados sin prometer validación clínica',()=>{
  const home=file('src/components/HomeDashboard.tsx');
  assert.match(home,/releaseCandidateCounts\.candidate/);
  assert.match(home,/releaseCandidateCounts\.suspended/);
  assert.match(home,/releaseCandidateCounts\.postponed/);
  assert.match(home,/TOOLS_REGISTRY\.filter\(t=>isReleaseCandidate\(t\.slug\)\)/);
  assert.match(home,/Las herramientas están en proceso de validación clínica independiente/);
  assert.doesNotMatch(home,/\b733 calculadoras médicas validadas\b/i);
});
test('el buscador, las categorías y la navegación siguen accesibles',()=>{
  const home=file('src/components/HomeDashboard.tsx');
  const nav=file('src/components/Navbar.tsx');
  const category=file('src/components/CategoryView.tsx');
  assert.match(home,/onClick=\{onOpenSearch\}/);
  assert.match(nav,/id="nav-mobile-menu-toggle"/);
  assert.match(nav,/aria-expanded=\{open\}/);
  assert.match(nav,/event\.ctrlKey\|\|event\.metaKey/);
  assert.match(category,/isReleaseCandidate\(t\.slug\)/);
});
test('imagen de la portada es local y liviana',()=>{
  const path=join(cwd,'public/assets/clinical-hero-doctor.webp');
  assert.equal(existsSync(path),true);
  assert.ok(statSync(path).size<200_000);
  assert.match(file('src/components/HomeDashboard.tsx'),/clinical-hero-doctor\.webp/);
});
test('los avisos médicos y las salvaguardas del catálogo permanecen visibles',()=>{
  const renderer=file('src/components/CalculatorRenderer.tsx');
  assert.match(renderer,/legacyClinicalHolds/);
  assert.match(renderer,/clinical-status-warning/);
  assert.match(renderer,/clinical-calculator-content/);
  assert.match(file('src/components/Footer.tsx'),/no cuentan con validación clínica individual/);
});
test('los enlaces con ancla del catálogo no quedan anulados por ScrollToTop',()=>{
  const scroll=file('src/components/ScrollToTop.tsx');
  assert.match(scroll,/if \(hash\)/);
  assert.match(scroll,/scrollIntoView/);
  assert.match(file('src/components/Navbar.tsx'),/\/#comienzo-herramientas/);
});
