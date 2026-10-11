/** Dependency-free catalog route enumeration. Audits registry source, not clinical validity. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function catalogRecords(root=process.cwd()) {
  const files=['toolsRegistry.ts',...readdirSync(join(root,'src/data')).filter(x=>/^batch\d+_entries\.ts$/.test(x))];
  const pattern=/(?:(?:"id")|\bid)\s*:\s*['"](tool-[^'"]+)['"]\s*,\s*(?:(?:(?:"catalogNumber")|\bcatalogNumber)\s*:\s*\d+\s*,\s*)?(?:(?:"slug")|\bslug)\s*:\s*['"]([a-z0-9-]+)['"]/g;
  const records=[];
  for(const f of files){
    const code=readFileSync(join(root,'src/data',f),'utf8');
    for(const m of code.matchAll(pattern)) records.push({id:m[1],slug:m[2],route:'/calculadoras/'+m[2],file:f});
  }
  const duplicates=(arr)=>arr.filter((v,i)=>arr.indexOf(v)!==i);
  const badIds=duplicates(records.map(x=>x.id));
  const badSlugs=duplicates(records.map(x=>x.slug));
  if(records.length!==800 || badIds.length || badSlugs.length){
    throw new Error(`Inventario inconsistente: ${records.length} registros, ${badIds.length} IDs duplicados, ${badSlugs.length} slugs duplicados.`);
  }
  return records;
}
