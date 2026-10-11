// Fail-closed public launch gate. This checks technical release blockers only;
// it does not certify the formulas or grant rights to proprietary scores.
import {readFileSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const read=(rel)=>readFileSync(join(root,rel),'utf8');
const json=(rel)=>JSON.parse(read(rel));
const issues=[];
const auditRel='reports/v27-coverage.json';
if(!existsSync(join(root,auditRel))) issues.push('No existe la auditoría de cobertura: ejecute npm run audit:v27.');
else {
 const audit=json(auditRel);
 if(audit.totalCatalog!==800 || audit.uniqueIds!==800 || audit.uniqueSlugs!==800) issues.push('El catálogo no tiene 800 entradas/IDs/slugs únicos.');
 if((audit.batch19to30PendingSpecificAlgorithm??800)>0) issues.push(`${audit.batch19to30PendingSpecificAlgorithm} herramientas de lotes 19–30 carecen de algoritmo específico.`);
 if(audit.overlappingSpecificEngines?.length) issues.push('Hay motores específicos duplicados.');
}
const routeAudit='reports/v27-routing-audit.json';
if(!existsSync(join(root,routeAudit))) issues.push('Falta auditoría completa de enrutamiento: ejecute npm run audit:routing.');
else {
 const routing=json(routeAudit);
 if(routing.total!==800)issues.push('La auditoría de rutas no encontró las 800 herramientas.');
 if((routing.genericFallback??800)>0)issues.push(`${routing.genericFallback} herramientas siguen cayendo en interfaz genérica sin cálculo específico.`);
}
const html=read('index.html');
if(/name\s*=\s*["']robots["'][^>]*noindex/i.test(html)) issues.push('El HTML inicial tiene noindex: Google no debe indexarlo.');
const approved=json('scripts/seo-approved-routes.json');
if(!Array.isArray(approved) || approved.length===0) issues.push('La lista de rutas clínicamente aprobadas para indexar está vacía.');
if(!existsSync(join(root,'node_modules'))) issues.push('No existe node_modules en esta copia para comprobar npm run build.');
if(!existsSync(join(root,'dist','index.html'))) issues.push('No se ha verificado el paquete de producción dist/index.html.');
issues.push('Falta auditoría clínica independiente documentada de cada motor (fórmulas, dosis, rangos, citas).');
issues.push('Falta confirmación de licencia/permiso de publicación de cuestionarios y escalas restringidas.');
const report={readyForClinicalPublicLaunch:false,checkedAt:new Date().toISOString(),checkedBy:'structural preflight, not a medical audit',blockers:issues};
mkdirSync(join(root,'reports'),{recursive:true});
writeFileSync(join(root,'reports','v27-preflight-publish.json'),JSON.stringify(report,null,2)+'\n');
console.log(`PREPUBLICACIÓN: NO APROBADA (${issues.length} bloqueos).`);
for(const i of issues) console.log(' - '+i);
process.exitCode=1;
