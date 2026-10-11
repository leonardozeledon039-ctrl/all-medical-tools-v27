/** Sync UI availability from static route audit, fail closed on malformed data. */
import {readFileSync,writeFileSync} from 'node:fs';
const all=JSON.parse(readFileSync('reports/v27-routing-all.json','utf8'));
const valid=new Set(['v27-explicit','specific-react-component','GENERIC_FALLBACK']);
if(!Array.isArray(all)||all.length!==800||new Set(all.map(x=>x.slug)).size!==800||all.some(x=>!valid.has(x.routeType)))throw Error('No se puede sincronizar cobertura: auditoría inconsistente.');
const manifest=Object.fromEntries([...all].sort((a,b)=>a.slug.localeCompare(b.slug,'es')).map(x=>[x.slug,x.routeType]));
writeFileSync('src/data/implementationCoverage.json',JSON.stringify(manifest,null,2)+'\n');
console.log('Manifest de interfaz actualizado:',all.length,'herramientas; pendientes',all.filter(x=>x.routeType==='GENERIC_FALLBACK').length);
