import fs from 'node:fs';
const src=fs.readFileSync('src/data/toolsRegistry.ts','utf8');
const blocks=src.split(/\n\s*\{\s*\n?\s*id:\s*'/).slice(1);
const entries=blocks.map(b=>({id:b.match(/^([^']+)'/)?.[1],slug:b.match(/\bslug:\s*'([^']+)'/)?.[1],status:b.match(/\bstatus:\s*'(published|draft)'/)?.[1],componentId:b.match(/\bcomponentId:\s*'([^']+)'/)?.[1]})).filter(e=>e.id&&e.slug);
const duplicates=(key)=>Object.entries(Object.groupBy(entries,e=>e[key])).filter(([k,v])=>k!=='undefined'&&v.length>1).map(([value,items])=>({value,ids:items.map(i=>i.id)}));
const report={extractedEntries:entries.length,statuses:Object.fromEntries(['published','draft','undefined'].map(k=>[k,entries.filter(e=>(e.status||'undefined')===k).length])),duplicateIds:duplicates('id'),duplicateSlugs:duplicates('slug'),entriesMissingComponentId:entries.filter(e=>!e.componentId).map(e=>e.id),note:'Static heuristic: source parsing does not prove component rendering or clinical accuracy.'};
fs.writeFileSync('AUDITORIA_V24_REGISTRO.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(report.duplicateIds.length||report.duplicateSlugs.length)process.exitCode=1;
