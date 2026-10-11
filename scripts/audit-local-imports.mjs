/** Static inspection of relative TS/TSX imports. Does NOT replace tsc or bundler. */
import {readFileSync,readdirSync,existsSync,statSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
let ts;try{ts=require('typescript')}catch{ts=require(join(execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'))}
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const sourceRoot=join(root,'src');
const files=[];
function walk(dir){for(const x of readdirSync(dir,{withFileTypes:true})){const p=join(dir,x.name);if(x.isDirectory())walk(p);else if(/\.tsx?$/.test(x.name))files.push(p)}}
walk(sourceRoot);
const cache=new Map();
function getSource(path){if(!cache.has(path))cache.set(path,ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true,path.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS));return cache.get(path)}
function resolveSource(importer,spec){const raw=resolve(dirname(importer),spec);return [raw,raw+'.ts',raw+'.tsx',raw+'.json',join(raw,'index.ts'),join(raw,'index.tsx')].find(x=>existsSync(x)&&statSync(x).isFile())}
function exported(path,stack=new Set()){
 if(stack.has(path))return new Set();stack.add(path);const names=new Set();
 if(path.endsWith('.json')){names.add('default');return names}
 const sf=getSource(path);
 for(const n of sf.statements){
  if(ts.isExportAssignment(n)){names.add('default');continue}
  if(ts.isExportDeclaration(n)){
   const target=n.moduleSpecifier&&ts.isStringLiteral(n.moduleSpecifier)&&n.moduleSpecifier.text.startsWith('.')?resolveSource(path,n.moduleSpecifier.text):null;
   if(n.exportClause&&ts.isNamedExports(n.exportClause)){for(const e of n.exportClause.elements)names.add(e.name.text)}
   else if(target)for(const name of exported(target,stack))names.add(name);
   continue;
  }
  if(!n.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword))continue;
  if(n.modifiers?.some(m=>m.kind===ts.SyntaxKind.DefaultKeyword)){names.add('default');continue}
  if(n.name?.text)names.add(n.name.text);
  if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations){if(ts.isIdentifier(d.name))names.add(d.name.text)}
 }
 return names;
}
const issues=[],inspected=[];
for(const file of files){
 for(const n of getSource(file).statements){if(!ts.isImportDeclaration(n)||!ts.isStringLiteral(n.moduleSpecifier))continue;
  const spec=n.moduleSpecifier.text;if(!spec.startsWith('.'))continue;
  const target=resolveSource(file,spec);
  if(!target){issues.push({file:file.replace(root+'/',''),spec,reason:'Relative import module does not exist'});continue}
  const available=exported(target);
  const ic=n.importClause;
  const imported=[];
  if(ic?.name)imported.push('default');
  if(ic?.namedBindings&&ts.isNamedImports(ic.namedBindings))for(const x of ic.namedBindings.elements)imported.push(x.propertyName?.text??x.name.text);
  for(const name of imported){if(!available.has(name))issues.push({file:file.replace(root+'/',''),spec,imported:name,target:target.replace(root+'/',''),reason:'Imported symbol has no syntactic export'})}
  inspected.push({from:file.replace(root+'/',''),to:target.replace(root+'/','')});
 }
}
const report={kind:'Static import consistency check; not full TypeScript compilation',sourceFiles:files.length,relativeImports:inspected.length,issues};
mkdirSync(join(root,'reports'),{recursive:true});writeFileSync(join(root,'reports','v27-local-import-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({sourceFiles:files.length,relativeImports:inspected.length,issueCount:issues.length,sample:issues.slice(0,12)},null,2));
if(issues.length)process.exitCode=1;
