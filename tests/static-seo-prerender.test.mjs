import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
const root=new URL('..',import.meta.url).pathname;
test('static SEO generator writes 800 distinct routes with noindex before client JS',()=>{
 const path=mkdtempSync(join(root,'tmp','seo-'));
 try{
  writeFileSync(join(path,'index.html'),`<!DOCTYPE html><html><head><title>Home</title><meta name="robots" content="noindex, follow" /><meta name="description" content="Home" /></head><body><div id="root"></div><script type="module" src="/assets/index-test.js"></script></body></html>`);
  execFileSync(process.execPath,['scripts/prerender-static-tools.mjs'],{cwd:root,env:{...process.env,AMT_DIST:relative(root,path)}});
  const tool=readFileSync(join(path,'calculadoras','imc','index.html'),'utf8');
  assert.match(tool,/<title>Índice de Masa Corporal/);
  assert.match(tool,/<h1>Índice de Masa Corporal/);
  assert.match(tool,/Ficha del catálogo en revisión/);
  assert.match(tool,/href="\/">Volver al catálogo médico/);
  assert.match(tool,/noindex, follow/);
  assert.match(tool,/rel="canonical" href="https:\/\/allmedicaltools.com\/calculadoras\/imc"/);
  assert.match(tool,/src="\/assets\/index-test.js"/);
  assert.equal(readdirSync(join(path,'calculadoras')).length,800);
 }finally{rmSync(path,{recursive:true,force:true});}
});
