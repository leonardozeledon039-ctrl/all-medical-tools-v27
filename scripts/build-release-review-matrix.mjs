/** Export a traceable, conservative clinical/SEO review queue. Never infer clinical approval from code presence. */
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd();
const get=p=>JSON.parse(readFileSync(join(root,p),'utf8'));
const routes=get('reports/v27-routing-all.json');
const coverage=get('src/data/implementationCoverage.json');
const holds=get('src/data/legacyClinicalHolds.json');
const approvals=get('scripts/clinical-approvals.json');
const seo=get('scripts/seo-approved-routes.json');
if(routes.length!==800||new Set(routes.map(r=>r.id)).size!==800||new Set(routes.map(r=>r.slug)).size!==800)throw Error('El catálogo no tiene 800 herramientas únicas');
if(!Array.isArray(approvals)||!Array.isArray(seo))throw Error('Aprobaciones no válidas');
const approval=new Map(approvals.map(a=>[a.route,a]));
const seoApproved=new Set(seo);
const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const csv=[['id','slug','route','code_coverage','clinical_review','license_review','editorial_review','approved_for_indexing','reason'].join(',')];
let structurallyConnected=0,clinicallyApproved=0,indexable=0;
for(const tool of routes){
 const route='/calculadoras/'+tool.slug;
 const status=coverage[tool.slug];
 if(status!==tool.routeType)throw Error('Manifest de disponibilidad desactualizado: '+tool.slug);
 if(status!=='GENERIC_FALLBACK')structurallyConnected++;
 const sign=approval.get(route);
 const reviewed=Boolean(sign?.reviewer?.trim() && /^\d{4}-\d{2}-\d{2}$/.test(sign.date) && sign.clinicalChecked===true && sign.licenseChecked===true && sign.editorialChecked===true);
 if(reviewed)clinicallyApproved++;
 const indexed=reviewed&&seoApproved.has(route)&&status!=='GENERIC_FALLBACK'&&!holds[tool.slug];
 if(indexed)indexable++;
 const reason=status==='GENERIC_FALLBACK'?'Falta motor específico':!reviewed?'Falta revisión clínica/licencia/editorial documentada':'Pendiente de publicar/validar indexación';
 csv.push([tool.id,tool.slug,route,status,Boolean(sign?.clinicalChecked),Boolean(sign?.licenseChecked),Boolean(sign?.editorialChecked),indexed,reason].map(quote).join(','));
}
mkdirSync(join(root,'reports'),{recursive:true});
writeFileSync(join(root,'reports/REVISION_RUTA_POR_RUTA_V27.csv'),csv.join('\n')+'\n');
const summary={notice:'Cobertura de código NO equivale a seguridad o certificación clínica.',registered:routes.length,structurallyConnected,explicitEngines:routes.filter(r=>r.routeType==='v27-explicit').length,olderComponents:routes.filter(r=>r.routeType==='specific-react-component').length,pendingEngine:routes.filter(r=>r.routeType==='GENERIC_FALLBACK').length,clinicallyApproved,indexable,unreviewed:routes.length-clinicallyApproved};
writeFileSync(join(root,'reports/RELEASE_STATUS_V27.json'),JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
