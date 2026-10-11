import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
const require=createRequire(import.meta.url);
let ts;try{ts=require('typescript')}catch{ts=require(join(execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'))}
const files=[];
function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const name=join(dir,entry.name);if(entry.isDirectory())walk(name);else if(/\.(ts|tsx)$/.test(name))files.push(name)}}
walk('src');const errors=[];
for(const file of files){const content=readFileSync(file,'utf8');const ast=ts.createSourceFile(file,content,ts.ScriptTarget.Latest,true,file.endsWith('tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);for(const d of ast.parseDiagnostics)errors.push({file,at:d.start,message:ts.flattenDiagnosticMessageText(d.messageText,' ')})}
const report={checked:files.length,syntaxErrors:errors.length,errors,limitation:'Syntax parsing only: full TypeScript checking and Vite production build require installing dependencies'};
writeFileSync('reports/v27-syntax-final.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({checked:files.length,syntaxErrors:errors.length}));if(errors.length)process.exitCode=1;
