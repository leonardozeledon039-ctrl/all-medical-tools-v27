/** Arithmetic interface/schema audit for every V27 engine, independently of the React client.
 * Numeric reference correctness, licenses and medical applicability are NOT established.
 */
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const scratch=mkdtempSync(join(tmpdir(),'amt-engines-audit-'));
try {
 execFileSync('tsc',['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',scratch,'src/calculators/expandedV27.ts'],{cwd:root,stdio:'pipe',timeout:45000});
 writeFileSync(join(scratch,'package.json'),'{"type":"commonjs"}');
 const require=createRequire(pathToFileURL(join(scratch,'entry.cjs')));
 const {EXPANDED_V27,calculateExpanded}=require(join(scratch,'expandedV27.js'));
 const errors=[],warnings=[];let invalidInputsRejected=0;
 for(const [slug,cfg] of Object.entries(EXPANDED_V27)){
  if(cfg.slug!==slug)errors.push({slug,issue:'config.slug no coincide con ID del registro'});
  if(!Array.isArray(cfg.inputs)||cfg.inputs.length===0)errors.push({slug,issue:'Sin entradas'});
  if(!cfg.source?.startsWith('https://'))warnings.push({slug,issue:'Referencia no HTTPS'});
  if(!cfg.unit||!cfg.formula)errors.push({slug,issue:'Falta fórmula o unidad'});
  const keys=new Set();
  for(const f of cfg.inputs){
   if(!f.key||keys.has(f.key))errors.push({slug,issue:'Campo duplicado o vacío: '+f.key});
   keys.add(f.key);
   if(f.min!==undefined && f.max!==undefined && f.min>f.max)errors.push({slug,issue:'Rango invertido '+f.key});
   if(f.options){const opts=f.options.map(o=>o.value);if(new Set(opts).size!==opts.length)errors.push({slug,issue:'Opciones repetidas '+f.key});}
  }
  const data=Object.fromEntries(cfg.inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??1]));
  // A correct engine must reject non-finite patient input for every defined field.
  for(const f of cfg.inputs){
   let rejected=false;try{calculateExpanded(slug,{...data,[f.key]:Number.NaN});}catch{rejected=true}
   if(!rejected)errors.push({slug,issue:'Acepta NaN en campo '+f.key});
   else invalidInputsRejected++;
  }
 }
 const report={audit:'Static schemas and NaN rejection; NOT clinical validation',checkedAt:new Date().toISOString(),engines:Object.keys(EXPANDED_V27).length,invalidInputsRejected,errors,warnings};
 mkdirSync(join(root,'reports'),{recursive:true});writeFileSync(join(root,'reports','v27-engine-schema-audit.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({engines:report.engines,invalidInputsRejected,errors:errors.length,warnings:warnings.length,sampleErrors:errors.slice(0,10)},null,2));
 if(errors.length)process.exitCode=1;
}finally{rmSync(scratch,{recursive:true,force:true})}
