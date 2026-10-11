import fs from 'node:fs';
import path from 'node:path';
const registry = fs.readFileSync('src/data/toolsRegistry.ts','utf8');
const renderer = fs.readFileSync('src/components/CalculatorRenderer.tsx','utf8');
const approved = JSON.parse(fs.readFileSync('scripts/seo-approved-routes.json','utf8'));
const batches = fs.readdirSync('src/data').filter(n=>/^batch\d+_entries\.ts$/.test(n));
const records=[];
for(const file of batches){
  const text=fs.readFileSync(path.join('src/data',file),'utf8');
  const matches=[...text.matchAll(/\bid\s*:\s*['"](tool-[^'"]+)['"]/g)];
  records.push({file, entries:matches.length, identifiers:matches.map(m=>m[1])});
}
const routeMatches=[...registry.matchAll(/\broute\s*:\s*['"](\/calculadoras\/[^'"]+)['"]/g)].map(m=>m[1]);
const sourceFiles=fs.readdirSync('src/components/calculators').filter(x=>/\.(tsx|ts)$/.test(x));
const textSources=sourceFiles.map(x=>fs.readFileSync(`src/components/calculators/${x}`,'utf8')).join('\n');
const fallback=renderer.includes('return <GenericClinicalToolView tool={tool} />');
const duplicateRoutes=routeMatches.filter((r,i)=>routeMatches.indexOf(r)!==i);
const suspicious=[];
for(const batch of records){
  const missing=batch.identifiers.filter(c=>!renderer.includes(c) && !textSources.includes(c));
  if(missing.length) suspicious.push({file:batch.file, missingComponents:[...new Set(missing)]});
}
const report={generatedAt:new Date().toISOString(),status:'STATIC_AUDIT_ONLY_NOT_CLINICAL_VALIDATION',batchEntries:records.map(({file,entries})=>({file,entries})),staticInlineRoutes:routeMatches.length,duplicateInlineRoutes:[...new Set(duplicateRoutes)],fallbackEnabled:fallback,approvedSEOCount:approved.length,calculatorFiles:sourceFiles.length,identifiersNotMentionedInRendererOrComponents:suspicious,limitations:['Static analysis cannot establish that all 800 tools calculate correctly.','An ID missing from source text does not prove absence of an algorithm; and an ID present does not prove correctness.','Run independent reference-case tests for every calculator before publication.','No approved routes means calculator pages are noindex in SEOHead.']};
fs.mkdirSync('reports',{recursive:true});
fs.writeFileSync('reports/clinical-readiness.json',JSON.stringify(report,null,2)+'\n');
console.log(`Static audit written: reports/clinical-readiness.json; SEO approved: ${approved.length}; fallback: ${fallback}`);
