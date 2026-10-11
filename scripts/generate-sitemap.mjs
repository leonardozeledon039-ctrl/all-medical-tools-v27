/** Generate ONLY editorially approved routes; NEVER infer approval from registry status. */
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {catalogRecords} from './catalog-routes.mjs';
const origin=process.env.PUBLIC_SITE_URL;
if(!origin || !/^https:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i.test(origin)){
  console.error('PUBLIC_SITE_URL debe ser el origen HTTPS de producción verificado.');
  process.exit(1);
}
const approved=JSON.parse(readFileSync('scripts/seo-approved-routes.json','utf8'));
if(!Array.isArray(approved) || approved.some(x=>typeof x!=='string' || !/^\/calculadoras\/[a-z0-9-]+$/.test(x))) throw new Error('Lista de rutas aprobadas inválida');
if(approved.length===0){
  console.error('No hay rutas con aprobación clínica/editorial. Se conserva el sitemap actual sin modificarlo.');
  process.exit(1);
}
const known=new Set(catalogRecords().map(x=>x.route));
const coverage=JSON.parse(readFileSync('src/data/implementationCoverage.json','utf8'));
const holds=JSON.parse(readFileSync('src/data/legacyClinicalHolds.json','utf8'));
const approvals=JSON.parse(readFileSync('scripts/clinical-approvals.json','utf8'));
const signatures=new Map(approvals.map(a=>[a.route,a]));
for(const route of approved){
  if(!known.has(route))throw new Error('Ruta no reconocida en catálogo: '+route);
  const slug=route.split('/').at(-1);
  if(coverage[slug]==='GENERIC_FALLBACK'||holds[slug])throw new Error('Ruta sin motor o suspendida: '+route);
  const sign=signatures.get(route);
  if(!sign?.reviewer?.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(sign.date) || sign.clinicalChecked!==true || sign.licenseChecked!==true || sign.editorialChecked!==true) throw new Error('Ruta sin aprobación clínica, legal y editorial firmada: '+route);
}
const unique=[...new Set(approved)];
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 unique.map(route=>'  <url><loc>'+origin.replace(/\/$/,'')+route+'</loc></url>').join('\n')+'\n</urlset>\n';
mkdirSync('public',{recursive:true});
writeFileSync('public/sitemap.xml',xml,'utf8');
console.log('Sitemap generado con '+unique.length+' páginas revisadas.');
