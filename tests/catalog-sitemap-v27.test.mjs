import test from 'node:test';import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';import {readFileSync,mkdtempSync,rmSync,writeFileSync,cpSync,mkdirSync} from 'node:fs';
import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
import {catalogRecords} from '../scripts/catalog-routes.mjs';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
test('catálogo: exactamente 800 entradas y slugs únicos',()=>{
 const c=catalogRecords(root);assert.equal(c.length,800);assert.equal(new Set(c.map(x=>x.slug)).size,800);
 assert.equal(c.filter(x=>x.file==='batch30_entries.ts').length,9);
});
test('sitemap no modifica archivo cuando la lista de aprobación está vacía',()=>{
 const tmp=mkdtempSync('/tmp/amt-sitemap-v27-');
 try{
  mkdirSync(join(tmp,'scripts'));mkdirSync(join(tmp,'src/data'),{recursive:true});mkdirSync(join(tmp,'public'));
  cpSync(join(root,'scripts/generate-sitemap.mjs'),join(tmp,'scripts/generate-sitemap.mjs'));
  cpSync(join(root,'scripts/catalog-routes.mjs'),join(tmp,'scripts/catalog-routes.mjs'));
  writeFileSync(join(tmp,'package.json'),'{"type":"module"}');
  writeFileSync(join(tmp,'scripts/seo-approved-routes.json'),'[]');
  writeFileSync(join(tmp,'public/sitemap.xml'),'MANTENER');
  assert.throws(()=>execFileSync('node',['scripts/generate-sitemap.mjs'],{cwd:tmp,env:{...process.env,PUBLIC_SITE_URL:'https://allmedicaltools.com'},stdio:'pipe'}));
  assert.equal(readFileSync(join(tmp,'public/sitemap.xml'),'utf8'),'MANTENER');
 }finally{rmSync(tmp,{recursive:true,force:true});}
});
test('sitemap acepta una ruta válida de lote 30 y NO incluye páginas no aprobadas',()=>{
 const tmp=mkdtempSync('/tmp/amt-sitemap-allow-');
 try{
  mkdirSync(join(tmp,'scripts'));mkdirSync(join(tmp,'public'));
  cpSync(join(root,'src/data'),join(tmp,'src/data'),{recursive:true});
  cpSync(join(root,'scripts/generate-sitemap.mjs'),join(tmp,'scripts/generate-sitemap.mjs'));
  cpSync(join(root,'scripts/catalog-routes.mjs'),join(tmp,'scripts/catalog-routes.mjs'));
  writeFileSync(join(tmp,'package.json'),'{"type":"module"}');
  const available=JSON.parse(readFileSync(join(root,'src/data/implementationCoverage.json'),'utf8'));
  const last=catalogRecords(root).find(x=>x.file==='batch30_entries.ts' && available[x.slug]!=='GENERIC_FALLBACK');
  assert.ok(last);
  writeFileSync(join(tmp,'scripts/seo-approved-routes.json'),JSON.stringify([last.route]));
  cpSync(join(root,'src/data/implementationCoverage.json'),join(tmp,'src/data/implementationCoverage.json'));
  writeFileSync(join(tmp,'scripts/clinical-approvals.json'),JSON.stringify([{route:last.route,reviewer:'Professional test fixture',date:'2026-10-10',clinicalChecked:true,licenseChecked:true,editorialChecked:true}]));
  execFileSync('node',['scripts/generate-sitemap.mjs'],{cwd:tmp,env:{...process.env,PUBLIC_SITE_URL:'https://allmedicaltools.com'},stdio:'pipe'});
  const xml=readFileSync(join(tmp,'public/sitemap.xml'),'utf8');
  assert.match(xml,new RegExp(last.slug));
  assert.equal((xml.match(/<url>/g)||[]).length,1);
 }finally{rmSync(tmp,{recursive:true,force:true});}
});
