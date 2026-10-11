import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,existsSync,readdirSync,rmSync,mkdirSync} from 'node:fs';
import {join,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
const root=new URL('..',import.meta.url).pathname;
const coverage=JSON.parse(readFileSync(join(root,'src/data/implementationCoverage.json'),'utf8'));
const holds=JSON.parse(readFileSync(join(root,'src/data/legacyClinicalHolds.json'),'utf8'));
test('release prerenders 733 noindex candidate pages, never the 63 deferred and four suspended',()=>{
 mkdirSync(join(root,'tmp'),{recursive:true});
 const temp=mkdtempSync(join(root,'tmp','release-733-'));
 try{
  writeFileSync(join(temp,'index.html'),`<!doctype html><html lang="es"><head><title>Inicio</title><meta name="robots" content="noindex, follow" /><meta name="description" content="Inicio" /></head><body><div id="root"></div><script type="module" src="/assets/index-test.js"></script></body></html>`);
  execFileSync(process.execPath,['scripts/prerender-static-tools.mjs','--release-733'],{cwd:root,env:{...process.env,AMT_DIST:relative(root,temp)}});
  const pages=readdirSync(join(temp,'calculadoras'));
  const excluded=Object.keys(coverage).filter(slug=>coverage[slug]==='GENERIC_FALLBACK'||holds[slug]);
  assert.equal(pages.length,733);
  assert.equal(excluded.length,67);
  assert.ok(excluded.every(slug=>!existsSync(join(temp,'calculadoras',slug))));
  assert.match(readFileSync(join(temp,'calculadoras','imc','index.html'),'utf8'),/noindex, follow/);
  assert.equal(JSON.parse(readFileSync(join(temp,'release-manifest.json'),'utf8')).blockedExcluded,67);
  assert.ok(existsSync(join(temp,'404.html')));
 }finally{rmSync(temp,{recursive:true,force:true});}
});
