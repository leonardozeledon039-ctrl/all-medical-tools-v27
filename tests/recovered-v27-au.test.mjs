import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AU-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const {EXPANDED_V27,calculateExpanded:calc}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const slug='criterios-newman-artritis-septica';
const base={painfulJoint:1,jointPathogen:0,otherPathogen:0,histOrImaging:0,turbidFluid:0,priorAntibiotics:0};
test('Newman: registered non-generic, cited publication and complete interface',()=>{assert.ok(EXPANDED_V27[slug]);assert.equal(EXPANDED_V27[slug].inputs.length,6);assert.match(EXPANDED_V27[slug].source,/^https:/);});
test('Newman: criteria A/B/C/D match independently; negative never excludes',()=>{
 assert.equal(calc(slug,base).value,0);
 for(const diff of [{jointPathogen:1},{otherPathogen:1},{histOrImaging:1},{turbidFluid:1,priorAntibiotics:1}])assert.equal(calc(slug,{...base,...diff}).value,1);
 assert.equal(calc(slug,{...base,painfulJoint:0,otherPathogen:1}).value,0);
 assert.equal(calc(slug,{...base,turbidFluid:1,priorAntibiotics:0}).value,0);
 assert.equal(calc(slug,{...base,histOrImaging:2}).value,2);
 assert.match(calc(slug,base).secondary,/NO.*descarta|NO se puede excluir/);
});
test('Newman: missing/invalid numeric inputs rejected',()=>{
 for(const f of EXPANDED_V27[slug].inputs){assert.throws(()=>calc(slug,{...base,[f.key]:NaN}));assert.throws(()=>calc(slug,{...base,[f.key]:Infinity}));assert.throws(()=>calc(slug,{...base,[f.key]:-1}));const d={...base};delete d[f.key];assert.throws(()=>calc(slug,d));}
});
