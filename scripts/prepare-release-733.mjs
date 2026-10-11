/** Produce the public CANDIDATE inventory; no claim of clinical certification. */
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {catalogRecords} from './catalog-routes.mjs';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const load=p=>JSON.parse(readFileSync(join(root,p),'utf8'));
const coverage=load('src/data/implementationCoverage.json');
const holds=load('src/data/legacyClinicalHolds.json');
const approvals=load('scripts/clinical-approvals.json');
const approvedSeo=load('scripts/seo-approved-routes.json');
const all=catalogRecords(root);
const errors=[];
if(all.length!==800 || new Set(all.map(t=>t.slug)).size!==800)errors.push('Catálogo incompleto o con slugs repetidos');
if(Object.keys(coverage).length!==800)errors.push('Manifiesto de cobertura no contiene exactamente 800 rutas');
if(Object.keys(holds).length!==4)errors.push('Han cambiado las 4 suspensiones clínicas: revisar manualmente');
const known=new Set(all.map(t=>t.slug));
if(Object.keys(coverage).some(s=>!known.has(s))) errors.push('Manifest de cobertura contiene slugs desconocidos');
if(Object.keys(holds).some(s=>coverage[s]!=='specific-react-component')) errors.push('Suspensión clínica aplicada a una ruta no heredada');
const items=all.map(t=>{
  const coverageType=coverage[t.slug];
  const status=coverageType==='GENERIC_FALLBACK' ? 'POSTERGADA_SIN_MOTOR' : holds[t.slug] ? 'SUSPENDIDA' : 'CANDIDATA_BETA_NO_VALIDADA';
  return {slug:t.slug,route:t.route,implementation:coverageType,status,indexable:approvedSeo.includes(t.route)};
});
const counts={registered:items.length,explicit:items.filter(x=>x.implementation==='v27-explicit').length,legacy:items.filter(x=>x.implementation==='specific-react-component').length,candidates:items.filter(x=>x.status==='CANDIDATA_BETA_NO_VALIDADA').length,held:items.filter(x=>x.status==='SUSPENDIDA').length,deferred:items.filter(x=>x.status==='POSTERGADA_SIN_MOTOR').length,clinicalSignoffs:approvals.filter(x=>x.clinicalChecked===true&&x.licenseChecked===true&&x.editorialChecked===true&&x.reviewer?.trim()).length,seoApproved:approvedSeo.length};
if(counts.registered!==800||counts.explicit!==472||counts.legacy!==265||counts.candidates!==733||counts.held!==4||counts.deferred!==63) errors.push('La segmentación esperada 472+261+4+63 se ha modificado: '+JSON.stringify(counts));
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
mkdirSync(join(root,'reports'),{recursive:true});
const csv=['slug,ruta,implementacion,estado,indexable',...items.map(t=>[t.slug,t.route,t.implementation,t.status,t.indexable].join(','))].join('\n')+'\n';
writeFileSync(join(root,'reports/INVENTARIO_PUBLICACION_733.csv'),csv);
writeFileSync(join(root,'reports/ESTADO_PUBLICACION_733.json'),JSON.stringify({note:'Candidata beta NO implica fórmula validada ni derecho de reproducción de cuestionarios.',...counts},null,2)+'\n');
console.log(JSON.stringify(counts,null,2));
