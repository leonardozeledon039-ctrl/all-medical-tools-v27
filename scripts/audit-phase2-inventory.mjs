import fs from 'node:fs';
const coverage=JSON.parse(fs.readFileSync('src/data/implementationCoverage.json','utf8'));
const pending=JSON.parse(fs.readFileSync('src/data/pendingEngineReasons.json','utf8'));
const escape=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const rows=[['slug','implementation','pending_reason','clinical_validation','publication_decision']];
for(const [slug,kind] of Object.entries(coverage).sort(([a],[b])=>a.localeCompare(b))){
 const blocked=kind==='GENERIC_FALLBACK';
 rows.push([slug,kind,blocked?JSON.stringify(pending[slug]??'Revisar motivo'): '', 'PENDIENTE_REVISION_CLINICA_INDEPENDIENTE', 'NO_APROBADA_POR_ESTA_AUDITORIA']);
}
if(rows.length!==801) throw new Error(`Se esperaban 800 rutas; hay ${rows.length-1}`);
const counts={};for(const r of rows.slice(1))counts[r[1]]=(counts[r[1]]??0)+1;
if(counts['GENERIC_FALLBACK']!==63)throw new Error('Pendientes inesperadas');
fs.writeFileSync('docs/FASE2_MATRIZ_REVISION_CLINICA.csv',rows.map(r=>r.map(escape).join(',')).join('\n')+'\n');
console.log(JSON.stringify({routes:800,counts,clinicalApprovedByThisAudit:0},null,2));
