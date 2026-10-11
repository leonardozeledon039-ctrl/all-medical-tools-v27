/** Separate, explicitly NON-CLINICAL technical preview gate. */
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {catalogRecords} from './catalog-routes.mjs';
const root=process.cwd();
const dist=join(root,'dist');
const read=p=>readFileSync(p,'utf8');
const coverage=JSON.parse(read(join(root,'src/data/implementationCoverage.json')));
const approved=JSON.parse(read(join(root,'scripts/seo-approved-routes.json')));
const catalog=catalogRecords(root);
const holds=JSON.parse(read(join(root,'src/data/legacyClinicalHolds.json')));
const releaseManifest=existsSync(join(dist,'release-manifest.json'))?JSON.parse(read(join(dist,'release-manifest.json'))):null;
const releaseOnly=releaseManifest?.mode==='733-candidates-beta';
const issues=[];
if(!existsSync(join(dist,'index.html')))issues.push('Falta dist/index.html; ejecute npm run build');
if(!existsSync(join(dist,'404.html')))issues.push('Falta dist/404.html para rutas inexistentes');
if(existsSync(join(dist,'index.html')) && !/name="robots"[^>]*noindex/.test(read(join(dist,'index.html'))))issues.push('El HTML de inicio debe permanecer noindex en beta');
if(Object.keys(coverage).length!==800)issues.push('Cobertura de rutas incompleta');
let htmlCount=0;
for(const t of catalog){
 const excluded=coverage[t.slug]==='GENERIC_FALLBACK'||Boolean(holds[t.slug]);
 const path=join(dist,'calculadoras',t.slug,'index.html');
 if(releaseOnly && excluded){if(existsSync(path))issues.push('Herramienta excluida expuesta con HTML propio: '+t.slug);continue;}
 if(!existsSync(path)){issues.push('Falta página estática '+t.slug);continue;}
 htmlCount++;
 const html=read(path);
 if(!html.includes('rel="canonical" href="https://allmedicaltools.com'+t.route+'"'))issues.push('Canonical incorrecto: '+t.slug);
 if(!approved.includes(t.route) && !/name="robots"\s+content="noindex, follow"/.test(html))issues.push('Sin noindex: '+t.slug);
}
if(releaseOnly&&htmlCount!==733)issues.push('Se esperaban 733 páginas de la beta, encontradas '+htmlCount);
const report={technicalPreviewReady:issues.length===0,clinicalPublicationApproved:false,catalog:catalog.length,staticPages:htmlCount,releaseOnly,pending: Object.values(coverage).filter(v=>v==='GENERIC_FALLBACK').length,approvedSEO:approved.length,issues};
console.log(JSON.stringify(report,null,2));
if(issues.length)process.exitCode=1;
