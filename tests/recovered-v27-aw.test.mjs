import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AW-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const {EXPANDED_V27,calculateExpanded:calc}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const slugs=['bclc-carcinoma-hepatocelular','formula-galveston-quemaduras-pediatricas','criterios-philadelphia-fiebre-lactante','criterios-hsa-perimesencefalica','exanguinotransfusion-neonatal-doble-volumen','conversor-opioides-mme-morfina','parkland-pediatrico-con-mantenimiento'];
const b={hcc:1,function:0,ps:0,nodules:1,largest:2,vascular:0,spread:0};
const g={age:2,weight:12.3,height:90,burn:37,assessed:1};
const p={days:40,fever:1,well:1,wbc:14999,bands:.19,csf:7,csfNeg:1,urine:9,urineNeg:1,cxr:0,stool:0};
const h={sah:1,hours:12,center:1,fissure:0,ivh:0,iph:0,angio:0};
const x={weight:3,gest:0,blood:85,verified:1};
const m={drug:4,mg:20,oral:1};
const k={age:8,weight:23,burn:20,method:4,confirm:1};
test('AW: los siete motores existen con fuente, explicación y advertencias',()=>{
 for(const slug of slugs){assert.ok(EXPANDED_V27[slug],slug);assert.match(EXPANDED_V27[slug].source,/^https:\/\//);assert.ok(EXPANDED_V27[slug].note.length>90)}
});
test('BCLC 2022: separa 0/A/B/C/D y limita casos elegibles para trasplante',()=>{
 assert.equal(calc(slugs[0],b).value,0);
 assert.equal(calc(slugs[0],{...b,largest:2.01}).value,1);
 assert.equal(calc(slugs[0],{...b,nodules:3,largest:3}).value,1);
 assert.equal(calc(slugs[0],{...b,nodules:3,largest:3.01}).value,2);
 assert.equal(calc(slugs[0],{...b,nodules:1,largest:20}).value,1);
 assert.equal(calc(slugs[0],{...b,vascular:1}).value,3);
 assert.equal(calc(slugs[0],{...b,spread:1}).value,3);
 assert.equal(calc(slugs[0],{...b,ps:1}).value,3);
 assert.equal(calc(slugs[0],{...b,ps:3}).value,4);
 assert.equal(calc(slugs[0],{...b,function:1}).value,4);
 assert.throws(()=>calc(slugs[0],{...b,function:2}));
 assert.throws(()=>calc(slugs[0],{...b,hcc:0}));
 assert.throws(()=>calc(slugs[0],{...b,nodules:1.5}));
});
test('Galveston: Mosteller 5000×área quemada +2000×BSA / 24h',()=>{
 const area=Math.sqrt(12.3*90/3600);
 assert.ok(Math.abs(calc(slugs[1],g).value-(area*5000*.37+area*2000))<1e-8);
 assert.ok(Math.abs(calc(slugs[1],{...g,burn:50}).value-area*4500)<1e-8);
 assert.throws(()=>calc(slugs[1],{...g,assessed:0}));
});
test('Philadelphia histórico: cortes estrictos y pruebas condicionales',()=>{
 assert.equal(calc(slugs[2],p).value,1);
 for(const [k,v] of [['wbc',15000],['bands',.2],['csf',8],['urine',10],['cxr',2],['stool',2],['well',0],['csfNeg',0],['urineNeg',0]])assert.equal(calc(slugs[2],{...p,[k]:v}).value,0,k);
 assert.throws(()=>calc(slugs[2],{...p,days:61}));
 assert.throws(()=>calc(slugs[2],{...p,fever:0}));
});
test('Perimesencefálico: CT pattern y estudios vasculares diferenciados',()=>{
 assert.equal(calc(slugs[3],h).value,1);
 assert.match(calc(slugs[3],h).secondary,/falta descartar aneurisma/i);
 assert.match(calc(slugs[3],{...h,angio:2}).secondary,/NO clasificar como HSA no aneurismática/);
 for(const k of ['fissure','ivh','iph'])assert.equal(calc(slugs[3],{...h,[k]:1}).value,0);
 assert.equal(calc(slugs[3],{...h,center:0}).value,0);
 assert.throws(()=>calc(slugs[3],{...h,sah:0}));
 assert.throws(()=>calc(slugs[3],{...h,hours:73}));
});
test('Intercambio neonatal: fórmula doble y protocolo local explícito',()=>{
 assert.equal(calc(slugs[4],x).value,510);
 assert.equal(calc(slugs[4],{...x,gest:1,blood:100,weight:2}).value,400);
 assert.throws(()=>calc(slugs[4],{...x,verified:0}));
 assert.throws(()=>calc(slugs[4],{...x,gest:0,blood:100}));
 assert.throws(()=>calc(slugs[4],{...x,gest:1,blood:80}));
});
test('CDC MME versión 2022: factores y exclusiones orales',()=>{
 assert.equal(calc(slugs[5],m).value,30);
 assert.equal(calc(slugs[5],{...m,drug:2}).value,100);
 assert.equal(calc(slugs[5],{...m,drug:0}).value,3);
 assert.equal(calc(slugs[5],{...m,drug:7}).value,4);
 assert.throws(()=>calc(slugs[5],{...m,drug:9}));
 assert.throws(()=>calc(slugs[5],{...m,oral:0}));
});
test('Parkland+mant 4-2-1: ambas modalidades y límites de población',()=>{
 assert.equal(calc(slugs[6],k).value,4*23*20+24*63);
 assert.equal(calc(slugs[6],{...k,method:3}).value,3*23*20+24*63);
 assert.equal(calc(slugs[6],{...k,weight:10}).value,4*10*20+24*40);
 assert.equal(calc(slugs[6],{...k,weight:20}).value,4*20*20+24*60);
 assert.throws(()=>calc(slugs[6],{...k,weight:31}));
 assert.throws(()=>calc(slugs[6],{...k,confirm:0}));
});
test('Siete motores rechazan NaN, infinitos, valores fuera de rango y entradas ausentes',()=>{
 for(const [slug,good] of [[slugs[0],b],[slugs[1],g],[slugs[2],p],[slugs[3],h],[slugs[4],x],[slugs[5],m],[slugs[6],k]]){
  for(const key of Object.keys(good)){
   for(const bad of [NaN,Infinity,-Infinity,-999999])assert.throws(()=>calc(slug,{...good,[key]:bad}),`${slug}:${key}:${bad}`);
   const missing={...good};delete missing[key];assert.throws(()=>calc(slug,missing),`${slug}:${key}`);
  }
 }
});
