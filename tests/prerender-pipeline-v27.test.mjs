import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,existsSync,rmSync,readdirSync} from 'node:fs';
import {join,relative,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=dirname(dirname(fileURLToPath(import.meta.url)));

test('prerender SEO: 800 HTML individuales permanecen noindex sin aprobación clínica',()=>{
 const tmpRoot=join(root,'tmp');mkdirSync(tmpRoot,{recursive:true});
 const dist=mkdtempSync(join(tmpRoot,'prerender-safety-fixture-'));
 try {
  // Simulate Vite's unmodified root container while keeping production build status explicitly unverified.
  writeFileSync(join(dist,'index.html'),readFileSync(join(root,'index.html'),'utf8'));
  execFileSync(process.execPath,['scripts/prerender-static-tools.mjs'],{
   cwd:root,env:{...process.env,AMT_DIST:relative(root,dist)},stdio:'pipe'
  });
  const toolDirs=[];
  for(const f of readdirSync(join(dist,'calculadoras'),{withFileTypes:true}))if(f.isDirectory())toolDirs.push(f.name);
  assert.equal(toolDirs.length,800);
  assert.ok(existsSync(join(dist,'404.html')));
  for(const slug of toolDirs){
   const html=readFileSync(join(dist,'calculadoras',slug,'index.html'),'utf8');
   assert.match(html,/<meta\s+name="robots"\s+content="noindex, follow"\s*\/>/);
   assert.ok(html.includes(`rel="canonical" href="https://allmedicaltools.com/calculadoras/${slug}"`));
   assert.match(html,/<h1>[^<]+<\/h1>/);
  }
 }finally{rmSync(dist,{recursive:true,force:true});}
});
