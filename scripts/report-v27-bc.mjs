/** Produce a reproducible machine-readable inventory of generic fallbacks. */
import {readFileSync,writeFileSync} from 'node:fs';
const routes=JSON.parse(readFileSync('reports/v27-routing-all.json','utf8'));
const blockers=JSON.parse(readFileSync('src/data/pendingEngineReasons.json','utf8'));
const summary=JSON.parse(readFileSync('reports/v27-routing-audit.json','utf8'));
if(routes.length!==800||summary.explicitV27!==461||summary.genericFallback!==74)throw Error('Inventario no corresponde a V27-BC');
const missing=routes.filter(x=>x.routeType==='GENERIC_FALLBACK');
if(missing.some(x=>!blockers[x.slug]))throw Error('Existe ficha sin motivo de bloqueo');
const out=missing.map(x=>({slug:x.slug,id:x.id,categoria:blockers[x.slug].category,estado:'sin motor específico; noindex',motivo:blockers[x.slug].reason,fuente:blockers[x.slug].reference??''}));
const esc=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const fields=['id','slug','categoria','estado','motivo','fuente'];
writeFileSync('INVENTARIO_V27_74_MOTORES_PENDIENTES_VERIFICADO.csv','\ufeff'+fields.join(',')+'\n'+out.map(x=>fields.map(f=>esc(x[f])).join(',')).join('\n')+'\n');
console.log(JSON.stringify({registered:routes.length,v27:summary.explicitV27,legacy:summary.viaReact,pending:out.length},null,2));
