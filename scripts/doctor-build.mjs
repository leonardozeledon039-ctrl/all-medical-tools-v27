/**
 * Reproducible-build preflight. It never installs dependencies, modifies clinical
 * engines or claims that a production bundle has been compiled.
 *
 * Run: npm run doctor:build               (requires dependencies installed)
 *      node scripts/doctor-build.mjs --manifest  (safe without network)
 */
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const require=createRequire(import.meta.url);
const pkg=JSON.parse(readFileSync(join(root,'package.json'),'utf8'));
const lockPath=join(root,'bun.lock');
const issues=[];
if(!existsSync(lockPath))issues.push('Falta bun.lock para bun install --frozen-lockfile.');
else {
  try {
    // bun.lock is JSONC (trailing commas); the root dependency map is plain JSON data.
    const lock=JSON.parse(readFileSync(lockPath,'utf8').replace(/,\s*([}\]])/g,'$1'));
    for(const group of ['dependencies','devDependencies']){
      const declared=pkg[group]??{};
      const pinned=lock.workspaces?.['']?.[group]??{};
      for(const name of new Set([...Object.keys(declared),...Object.keys(pinned)])) {
        if(declared[name]!==pinned[name])issues.push(`Desfase ${group}: ${name} package.json=${declared[name]??'ausente'}, bun.lock=${pinned[name]??'ausente'}`);
      }
    }
  }catch(e){issues.push('El bun.lock no se puede interpretar: '+e.message)}
}
const major=Number(process.versions.node.split('.')[0]);
if(major<22) issues.push('Se necesita Node.js 22 o posterior. Actual: '+process.version);
const required=['react','react-dom','react-router-dom','lucide-react','vite','@vitejs/plugin-react','@tailwindcss/vite','typescript','tsx'];
const missing=[];
if(!process.argv.includes('--manifest')){
  for(const dep of required){try {require.resolve(dep)}catch{missing.push(dep)}}
  if(missing.length)issues.push('Dependencias locales ausentes: '+missing.join(', '));
}
const result={manifestConsistent:!issues.some(x=>x.includes('Desfase')||x.includes('lock')),node:process.version,bunLock:true,dependenciesInstalled:process.argv.includes('--manifest')?null:missing.length===0,issues};
console.log(JSON.stringify(result,null,2));
if(issues.length){
 console.error('\nPara instalar: con Internet, bun install --frozen-lockfile (Bun 1.3.2), o npm install --no-audit --no-fund.');
 console.error('No se puede certificar vite build sin los paquetes locales.');
 process.exitCode=1;
}
