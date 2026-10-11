/** Static routing audit. Does not imply medical correctness. */
import {readFileSync,readdirSync,writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let ts;
try { ts=require('typescript'); } catch {
  // CI and this isolated audit runner may have a global compiler without project node_modules.
  const {execFileSync}=require('node:child_process');
  const globalModules=execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim();
  ts=require(join(globalModules,'typescript'));
}
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const scripts=join(root,'src/data');
const read=(path)=>readFileSync(path,'utf8');
const files=['toolsRegistry.ts',...readdirSync(scripts).filter(f=>/^batch\d+_entries\.ts$/.test(f))];
const entries=[];
const get=(obj,k)=>{
 const prop=obj.properties.find(p=>ts.isPropertyAssignment(p)&&((p.name.text??'')===k));
 if(!prop)return null;
 const v=prop.initializer;
 return ts.isStringLiteral(v)||ts.isNumericLiteral(v)?v.text:null;
};
for(const file of files){
 const source=ts.createSourceFile(file,read(join(scripts,file)),ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
 const visit=(node)=>{
  if(ts.isObjectLiteralExpression(node)){
    const id=get(node,'id'),slug=get(node,'slug');
    if(id?.startsWith('tool-')&&slug)entries.push({id,slug,componentId:get(node,'componentId'),status:get(node,'status'),file});
  }
  ts.forEachChild(node,visit);
 };visit(source);
}
const renderer=ts.createSourceFile('CalculatorRenderer.tsx',read(join(root,'src/components/CalculatorRenderer.tsx')),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const componentIds=new Set(),slugs=new Set(),toolIds=new Set();
const visit=(node)=>{
 if(ts.isBinaryExpression(node)&&node.operatorToken.kind===ts.SyntaxKind.EqualsEqualsEqualsToken){
   const a=node.left,b=node.right;
   if(ts.isIdentifier(a)&&ts.isStringLiteral(b)){
    if(a.text==='cid')componentIds.add(b.text);
    if(a.text==='tslug')slugs.add(b.text);
   }
   if(ts.isPropertyAccessExpression(a)&&ts.isIdentifier(a.expression)&&a.expression.text==='tool'&&a.name.text==='id'&&ts.isStringLiteral(b))toolIds.add(b.text);
 }
 ts.forEachChild(node,visit);
};visit(renderer);
// Explicit V27 engine slugs extracted from dedicated implementations (not clinical validation).
const expanded=read(join(root,'src/calculators/expandedV27.ts'));
const v27=new Set([...expanded.matchAll(/\bspec\('([^']+)'/g)].map(m=>m[1]));
const formats=[['B',/\bs\('([^']+)'/g],['C',/\bcfg\('([^']+)'/g],['D',/\bspec\('([^']+)'/g],['E',/\bspec\('([^']+)'/g],['F',/\bspec\('([^']+)'/g],['G',/\bsp\('([^']+)'/g],['H',/\bsp\('([^']+)'/g],['I',/\bspec\('([^']+)'/g],['J',/\bs\('([^']+)'/g],['K',/\bsp\('([^']+)'/g],['L',/\bs\('([^']+)'/g],['M',/\bs\('([^']+)'/g],['N',/'([^']+)'\s*:\s*\{\s*slug:/g],['O',/'([^']+)'\s*:\s*\{\s*slug:/g],['P',/'([^']+)'\s*:\s*\{\s*slug:/g],['Q',/'([^']+)'\s*:\s*\{\s*slug:/g],['R',/'([^']+)'\s*:\s*\{\s*slug:/g],['S',/'([^']+)'\s*:\s*\{\s*slug:/g],['T',/'([^']+)'\s*:\s*\{\s*slug:/g],['U',/'([^']+)'\s*:\s*\{\s*slug:/g],['V',/'([^']+)'\s*:\s*\{\s*slug:/g],['W',/\bc\('([^']+)'/g],['X',/'([^']+)'\s*:\s*\{\s*slug:/g],['Y',/'([^']+)'\s*:\s*\{\s*slug:/g],['Z',/\bmk\('([^']+)'/g],['AA',/\bmk\('([^']+)'/g],['AB',/\bmk\('([^']+)'/g],['AC',/\bmk\('([^']+)'/g],['AD',/\bmk\('([^']+)'/g],['AE',/\bmk\('([^']+)'/g],['AF',/\bmk\('([^']+)'/g],['AG',/'([^']+)':\s*\{/g],['AH',/\bmk\('([^']+)'/g],['AI',/\bmk\('([^']+)'/g],['AJ',/\bmk\('([^']+)'/g],['AK',/\bmk\('([^']+)'/g],['AL',/\bmk\('([^']+)'/g],['AM',/\bmk\('([^']+)'/g],['AN',/^[ ]*'([^']+)':[ ]*\{/gm],['AO',/'([^']+)'\s*:\s*\{/g],['AP',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AQ',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AR',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AS',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AT',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AU',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AV',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AW',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AX',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AY',/^[ ]*'([^']+)'\s*:\s*\{/gm],['AZ',/^[ ]*'([^']+)'\s*:\s*spec\(/gm],['BA',/^[ ]*'([^']+)'\s*:\s*spec\(/gm],['BB',/^[ ]*'([^']+)'\s*:\s*\{/gm],['BC',/^[ ]*'([^']+)'\s*:\s*\{/gm],['BD',/^[ ]*'([^']+)'\s*:\s*\{/gm],['BE',/^[ ]*'([^']+)'\s*:\s*\{/gm]];
for(const [letter,rgx] of formats){const code=read(join(root,`src/calculators/recoveredV27${letter}.ts`));for(const m of code.matchAll(rgx))v27.add(m[1]);if(letter==='AV')for(const m of code.matchAll(/RECOVERED_V27_AV\['([^']+)'\]\s*=/g))v27.add(m[1]);if(letter==='AO')v27.add('score-ripasa-apendicitis');if(letter==='R')for(const m of code.matchAll(/RECOVERED_V27_R\['([^']+)'\]\s*=/g))v27.add(m[1]);}
// CRITICAL: Regex candidates above are not sufficient to claim a functioning route.
// Compile the real dispatcher with the installed TypeScript CLI and inspect the exact
// runtime EXPANDED_V27 object. This catches forgotten Object.assign registrations.
const scratch=mkdtempSync(join(tmpdir(),'amt-routing-executable-'));
let executableEngines;
try {
  require('node:child_process').execFileSync('tsc',[
    '--target','ES2022','--module','commonjs','--moduleResolution','node',
    '--skipLibCheck','--outDir',scratch,'src/calculators/expandedV27.ts'
  ],{cwd:root,stdio:'pipe',timeout:45000});
  writeFileSync(join(scratch,'package.json'),'{"type":"commonjs"}');
  const localRequire=createRequire(join(scratch,'entry.cjs'));
  executableEngines=new Set(Object.keys(localRequire(join(scratch,'expandedV27.js')).EXPANDED_V27));
} finally {rmSync(scratch,{recursive:true,force:true});}
const unregistered=[...v27].filter(s=>!executableEngines.has(s));
const missed=[...executableEngines].filter(s=>!v27.has(s));
v27.clear();for(const slug of executableEngines)v27.add(slug);
const routed=entries.map(e=>({...e,
 routeType:v27.has(e.slug)?'v27-explicit':slugs.has(e.slug)||componentIds.has(e.componentId)||toolIds.has(e.id)?'specific-react-component':'GENERIC_FALLBACK'}));
const generic=routed.filter(e=>e.routeType==='GENERIC_FALLBACK');
const statuses=Object.fromEntries(['published','draft','needs-review',null].map(k=>[String(k),generic.filter(e=>e.status===k).length]));
const summary={audit:'AST React routing + executable V27 registry; does NOT validate clinical accuracy',total:routed.length,executableV27:executableEngines.size,staticallyClaimedButNotRegistered:unregistered,staticallyUnrecognized:missed,
 explicitV27:routed.filter(e=>e.routeType==='v27-explicit').length,
 viaReact:routed.filter(e=>e.routeType==='specific-react-component').length,
 genericFallback:generic.length,
 genericByStatus:statuses,
 limitations:['Some custom component routes may use dynamic conditions missed by this static analysis.','Presence of a React component does not establish a correct clinical formula.']};
mkdirSync(join(root,'reports'),{recursive:true});
writeFileSync(join(root,'reports/v27-routing-audit.json'),JSON.stringify(summary,null,2)+'\n');
writeFileSync(join(root,'reports/v27-routing-all.json'),JSON.stringify(routed,null,2)+'\n');
writeFileSync(join(root,'reports/v27-fallback-tools.csv'),['id,slug,status,file',...generic.map(x=>`${x.id},${x.slug},${x.status??''},${x.file}`)].join('\n')+'\n');
console.log(JSON.stringify(summary,null,2));
if(routed.length!==800)process.exitCode=1;
