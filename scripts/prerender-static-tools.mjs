/**
 * Create indexable HTML only for individually approved tool routes.
 * Other tools remain discoverable by URL, but noindex both before and after hydration.
 * This produces STATIC SEO shell HTML, NOT server rendering of the React calculator.
 */
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {catalogRecords} from './catalog-routes.mjs';
const require=createRequire(import.meta.url);
let ts;
try{ts=require('typescript');}catch{
 const {execFileSync}=require('node:child_process');
 ts=require(join(execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'));
}
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const dist=process.env.AMT_DIST ? join(root,process.env.AMT_DIST) : join(root,'dist');
if(!existsSync(join(dist,'index.html')))throw Error('Ejecute vite build antes del prerenderizado.');
const original=readFileSync(join(dist,'index.html'),'utf8');
if(!/<div\s+id="root"\s*><\/div>/.test(original))throw Error('El HTML base carece del contenedor React esperado');
const catalog=catalogRecords(root);
const approved=JSON.parse(readFileSync(join(root,'scripts/seo-approved-routes.json'),'utf8'));
if(!Array.isArray(approved))throw Error('Lista SEO inválida');
const approvedSet=new Set(approved);
if(approvedSet.size!==approved.length)throw Error('Rutas SEO aprobadas duplicadas');
const known=new Set(catalog.map(x=>x.route));
const coverage=JSON.parse(readFileSync(join(root,'src/data/implementationCoverage.json'),'utf8'));
const holds=JSON.parse(readFileSync(join(root,'src/data/legacyClinicalHolds.json'),'utf8'));
const releaseOnly=process.argv.includes('--release-733');
const approvals=JSON.parse(readFileSync(join(root,'scripts/clinical-approvals.json'),'utf8'));
const explicitApproval=new Map(approvals.map(x=>[x.route,x]));
for(const route of approvedSet){
 if(!known.has(route))throw Error('Ruta SEO no existe: '+route);
 const slug=route.split('/').at(-1);
 if(coverage[slug]==='GENERIC_FALLBACK'||holds[slug])throw Error('No se puede aprobar ruta pendiente o suspendida: '+route);
 const sign=explicitApproval.get(route);
 if(!sign || !sign.reviewer?.trim() || !/^\d{4}-\d\d-\d\d$/.test(sign.date) || sign.clinicalChecked!==true || sign.licenseChecked!==true || sign.editorialChecked!==true) throw Error('Falta revisión individual firmada: '+route);
}
function escapeHtml(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
// Read human-readable names from the registry's TypeScript AST rather than guessing titles from slugs.
const names=new Map();
const files=['toolsRegistry.ts',...Array.from({length:30},(_,i)=>`batch${i+1}_entries.ts`)];
for(const file of files){
 const source=ts.createSourceFile(file,readFileSync(join(root,'src/data',file),'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
 const value=(node,key)=>{
  const p=node.properties.find(p=>ts.isPropertyAssignment(p)&&p.name?.text===key);
  return p && ts.isStringLiteral(p.initializer)?p.initializer.text:null;
 };
 const visit=node=>{
  if(ts.isObjectLiteralExpression(node)){
   const id=value(node,'id'),slug=value(node,'slug'),name=value(node,'name');
   if(id?.startsWith('tool-')&&slug&&name)names.set(slug,name);
  }
  ts.forEachChild(node,visit);
 };
 visit(source);
}
if(names.size!==catalog.length) throw Error(`Faltan nombres SEO: ${names.size}/${catalog.length}`);
// Keep root noindex until a documented review of the landing page, categories and clinical content.
const origin='https://allmedicaltools.com';
let generated=0;
for(const tool of catalog){
 if(releaseOnly && (coverage[tool.slug]==='GENERIC_FALLBACK' || holds[tool.slug]))continue;
 const isApproved=approvedSet.has(tool.route);
 const title=escapeHtml(names.get(tool.slug))+' — All Medical Tools';
 const description=isApproved?'Recurso médico revisado. Consulte las limitaciones y referencias de la herramienta.':'Ficha médica en revisión. Esta herramienta no está validada para decisiones clínicas.';
 let html=original;
 // The page meta is authoritative for non-JS crawlers and matches the client-side SEOHead.
 html=html.replace(/<title>[^<]*<\/title>/,`<title>${title}</title>`);
 html=html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/,`<meta name="description" content="${escapeHtml(description)}" />`);
 html=html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,`<meta name="robots" content="${isApproved?'index, follow':'noindex, follow'}" />`);
 // Create one canonical tag without duplicates from the source template.
 html=html.replace(/<link\s+rel="canonical"[^>]*\/?\s*>/g,'');
 html=html.replace('</head>',`<link rel="canonical" href="${origin+tool.route}" />\n  </head>`);
 // Search-friendly, accessible H1 even when client JavaScript is unavailable. React replaces
 // this safe shell on mount. This is NOT evidence of clinical approval or an index permit.
 const heading=escapeHtml(names.get(tool.slug));
 const fallback=isApproved
   ? 'Ficha clínica con revisión individual documentada. Abra la herramienta para consultar fórmula, limitaciones y referencias.'
   : 'Ficha del catálogo en revisión. No usar para decisiones clínicas: esta página no cuenta con aprobación independiente.';
 html=html.replace('<div id="root"></div>',`<div id="root"><main lang="es"><h1>${heading}</h1><p>${escapeHtml(fallback)}</p><nav aria-label="Navegación del catálogo"><a href="/">Volver al catálogo médico</a></nav></main></div>`);
 const target=join(dist,'calculadoras',tool.slug,'index.html');
 mkdirSync(dirname(target),{recursive:true});
 writeFileSync(target,html,'utf8');
 generated++;
}
writeFileSync(join(dist,'404.html'),original.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,'<meta name="robots" content="noindex, follow" />'),'utf8');
if(releaseOnly&&generated!==733)throw Error('La versión de publicación debe contener exactamente 733 páginas candidatas: '+generated);
writeFileSync(join(dist,'release-manifest.json'),JSON.stringify({mode:releaseOnly?'733-candidates-beta':'800-catalog-preview',htmlPages:generated,blockedExcluded:releaseOnly?67:0,clinicallyCertified:false,approvedForIndexing:approvedSet.size},null,2));
console.log(`Generadas ${generated} páginas HTML SEO (${approvedSet.size} aprobadas, ${generated-approvedSet.size} en noindex).`);
