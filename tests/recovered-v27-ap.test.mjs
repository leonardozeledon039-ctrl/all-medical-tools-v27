import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const dir=mkdtempSync(join(tmpdir(),'amt-v27-ap-'));
let mod;
try {
 execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--skipLibCheck','--outDir',dir,'src/calculators/recoveredV27AP.ts'])),{timeout:40000,stdio:'pipe'});
 writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
 const require=createRequire(pathToFileURL(join(dir,'entry.cjs')));
 mod=require(join(dir,'recoveredV27AP.js'));
} finally { /* directory removed upon process exit; keep while tests run */ }
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const {RECOVERED_V27_AP:cfg,calculateRecoveredV27AP:calc}=mod;
const base=(slug)=>Object.fromEntries(cfg[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??1]));
test('cinco motores AP declarados y sin colisión de slugs',()=>assert.equal(Object.keys(cfg).length,5));
test('lactato LCR mmol/L convertido a mg/dL; antibiótico previo no altera conversión',()=>{
 const slug='lactato-lcr-meningitis-bacteriana';
 assert.equal(calc(slug,{lactate:4,priorAntibiotics:0}).value,36.032);
 assert.equal(calc(slug,{lactate:4,priorAntibiotics:1}).value,36.032);
 assert.throws(()=>calc(slug,{lactate:-1,priorAntibiotics:0}));
});
test('mHLA-DR serie 8000→12000 = aumento 50%, requiere mismo método',()=>{
 const slug='marcador-mhladr-inmunoparalisis';
 assert.equal(calc(slug,{initial:8000,followup:12000,sameMethod:1}).value,50);
 assert.equal(calc(slug,{initial:10000,followup:5000,sameMethod:1}).value,-50);
 assert.throws(()=>calc(slug,{initial:8000,followup:12000,sameMethod:0}));
});
test('intervalo antibióticos sepsis adulto: 60 minutos; no tiempo invertido ni pediatría',()=>{
 const slug='tiempo-antibiotico-shock-septico';
 assert.equal(calc(slug,{recognition:120,administration:180,adult:1}).value,60);
 assert.equal(calc(slug,{recognition:100,administration:100,adult:1}).value,0);
 assert.throws(()=>calc(slug,{recognition:120,administration:100,adult:1}));
 assert.throws(()=>calc(slug,{recognition:120,administration:180,adult:0}));
});
test('Doppler uterino PI izquierdo 1.5 / derecho 2.5 = media 2',()=>{
 const slug='doppler-arterias-uterinas-primer-trimestre';
 assert.equal(calc(slug,{week:12,left:1.5,right:2.5,qualified:1}).value,2);
 assert.throws(()=>calc(slug,{week:16,left:1.5,right:2.5,qualified:1}));
 assert.throws(()=>calc(slug,{week:12,left:1.5,right:2.5,qualified:0}));
});
test('PLR gasto 4.0 a 4.8 L/min = +20%, sin medir no procede',()=>{
 const slug='score-respuesta-volumen-plr';
 assert.ok(Math.abs(calc(slug,{baseline:4,plr:4.8,directMeasure:1}).value-20)<1e-10);
 assert.throws(()=>calc(slug,{baseline:4,plr:4.8,directMeasure:0}));
});
test('AP rechaza NaN en cualquier parámetro y sin código para motor inexistente',()=>{
 for(const [slug,spec] of Object.entries(cfg)){
  const ok=base(slug);
  for(const f of spec.inputs) assert.throws(()=>calc(slug,{...ok,[f.key]:NaN}),`accepted NaN ${slug}/${f.key}`);
 }
 assert.throws(()=>calc('inventado',{}));
});
