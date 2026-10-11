import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AR-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{"type":"commonjs"}');
const require=createRequire(join(dir,'entry.cjs'));
const {EXPANDED_V27,calculateExpanded:calc}=require(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const dehydration={hasDiarrhea:1,mental:0,sunkenEyes:0,drinking:0,skin:0};
const lithium={lithium:2,impairedKidney:0,decreasedConsciousness:0,seizures:0,lifeThreateningArrhythmia:0,significantConfusion:0,hoursToBelowOne:12};
const hrs={cirrhosisAndAscites:1,sCrRise48h:1,sCrRise7d:0,oliguria6h:0,volumeAssessment:1,alternativeExplanation:0};
const rochester={ageDays:25,temperature:38.5,wellAppearing:1,previouslyHealthy:1,noFocalInfection:1,wbc:10000,bands:600,urineWbc:2,diarrhea:0,stoolWbc:0,urineExamConfirmed:1,stoolExamConfirmed:0};
const figo={stagingComplete:1,distant:0,bladderRectumMucosa:0,paraAortic:0,pelvicNodes:0,nodeMethod:0,pelvicWallHydro:0,lowerVagina:0,parametrium:0,upperVagina:0,microscopicOnly:1,invasion:2.9,diameter:0.4};
test('AR: 5 configured engines, proper sources and no generic fallback',()=>{
 for(const slug of ['deshidratacion-oms-pediatrica','criterios-hemodialisis-litio','criterios-hrs-aki-sindrome-hepatorrenal','criterios-rochester-fiebre-lactante','clasificacion-figo-cancer-cervix']){
  assert.ok(EXPANDED_V27[slug]); assert.match(EXPANDED_V27[slug].source,/^https:\/\//);assert.ok(EXPANDED_V27[slug].inputs.length>=4);
 }
});
test('WHO diarrhea dehydration: no/some/severe; severe precedence and no diarrhea rejected',()=>{
 const s='deshidratacion-oms-pediatrica';
 assert.equal(calc(s,dehydration).value,0);
 assert.equal(calc(s,{...dehydration,mental:1,sunkenEyes:1}).value,1);
 assert.equal(calc(s,{...dehydration,mental:2,sunkenEyes:1}).value,2);
 assert.equal(calc(s,{...dehydration,skin:2,drinking:2,mental:1}).value,2);
 assert.equal(calc(s,{...dehydration,mental:2,drinking:1}).value,1);
 assert.throws(()=>calc(s,{...dehydration,hasDiarrhea:0}));
});
test('EXTRIP: >4 with renal dysfunction, severe clinical features, >5 suggested; strict > thresholds',()=>{
 const s='criterios-hemodialisis-litio';
 assert.equal(calc(s,lithium).value,0);
 assert.equal(calc(s,{...lithium,lithium:4,impairedKidney:1}).value,0);
 assert.equal(calc(s,{...lithium,lithium:4.1,impairedKidney:1}).value,2);
 assert.equal(calc(s,{...lithium,lithium:5}).value,0);
 assert.equal(calc(s,{...lithium,lithium:5.1}).value,1);
 assert.equal(calc(s,{...lithium,significantConfusion:1}).value,1);
 assert.equal(calc(s,{...lithium,seizures:1}).value,2);
 assert.equal(calc(s,{...lithium,hoursToBelowOne:36}).value,0);
 assert.equal(calc(s,{...lithium,hoursToBelowOne:37}).value,1);
});
test('HRS-AKI 2024: criteria and missing workup, without forced 48h albumin',()=>{
 const s='criterios-hrs-aki-sindrome-hepatorrenal';
 assert.equal(calc(s,hrs).value,1);
 assert.equal(calc(s,{...hrs,sCrRise48h:0,sCrRise7d:0,oliguria6h:1}).value,1);
 assert.equal(calc(s,{...hrs,sCrRise48h:0,sCrRise7d:0}).value,0);
 assert.equal(calc(s,{...hrs,volumeAssessment:0}).value,2);
 assert.equal(calc(s,{...hrs,alternativeExplanation:2}).value,2);
 assert.equal(calc(s,{...hrs,alternativeExplanation:1}).value,0);
 assert.equal(calc(s,{...hrs,volumeAssessment:3}).value,0);
});
test('Rochester: original low-risk inclusion and numerical boundaries',()=>{
 const s='criterios-rochester-fiebre-lactante';
 assert.equal(calc(s,rochester).value,1);
 assert.equal(calc(s,{...rochester,wbc:5000,bands:1500,urineWbc:9}).value,1);
 assert.equal(calc(s,{...rochester,wbc:15000,diarrhea:1,stoolWbc:5,stoolExamConfirmed:1}).value,1);
 for(const changes of [{wbc:4999},{wbc:15001},{bands:1501},{urineWbc:10},{urineWbc:11},{diarrhea:1,stoolWbc:6,stoolExamConfirmed:1},{wellAppearing:0}])assert.equal(calc(s,{...rochester,...changes}).value,0);
 assert.throws(()=>calc(s,{...rochester,diarrhea:1,stoolExamConfirmed:0}));
 assert.throws(()=>calc(s,{...rochester,urineExamConfirmed:0}));
 assert.throws(()=>calc(s,{...rochester,temperature:37.9}));
 assert.throws(()=>calc(s,{...rochester,bands:12000,wbc:8000}));
 assert.throws(()=>calc(s,{...rochester,ageDays:10.5}));
});
test('FIGO 2018: explicit IA/IB/IIA/IIB/III/IV hierarchy, nodal annotation',()=>{
 const s='clasificacion-figo-cancer-cervix';
 const stage=(changes)=>calc(s,{...figo,...changes}).unit;
 assert.match(stage({}),/IA1/);assert.match(stage({invasion:3}),/IA2/);
 assert.match(stage({microscopicOnly:0,invasion:5,diameter:1.9}),/IB1/);
 assert.match(stage({microscopicOnly:0,invasion:5,diameter:2}),/IB2/);
 assert.match(stage({microscopicOnly:0,invasion:5,diameter:4}),/IB3/);
 assert.match(stage({upperVagina:1,diameter:3.9}),/IIA1/);
 assert.match(stage({upperVagina:1,diameter:4}),/IIA2/);
 assert.match(stage({parametrium:1}),/IIB/);
 assert.match(stage({lowerVagina:1}),/IIIA/);
 assert.match(stage({pelvicWallHydro:1}),/IIIB/);
 assert.match(stage({pelvicNodes:1,nodeMethod:1}),/IIIC1r/);
 assert.match(stage({paraAortic:1,nodeMethod:2}),/IIIC2p/);
 assert.match(stage({bladderRectumMucosa:1}),/IVA/);
 assert.match(stage({distant:1}),/IVB/);
 assert.throws(()=>stage({stagingComplete:0}));
 assert.throws(()=>stage({paraAortic:1,nodeMethod:0}));
 assert.throws(()=>stage({microscopicOnly:1,invasion:5}));
 assert.throws(()=>stage({microscopicOnly:0,invasion:3}));
});
test('AR all required fields reject missing/NaN/Infinity/invalid options',()=>{
 for(const [slug,base] of [['deshidratacion-oms-pediatrica',dehydration],['criterios-hemodialisis-litio',lithium],['criterios-hrs-aki-sindrome-hepatorrenal',hrs],['criterios-rochester-fiebre-lactante',rochester],['clasificacion-figo-cancer-cervix',figo]]){
  for(const field of EXPANDED_V27[slug].inputs){
   assert.throws(()=>calc(slug,{...base,[field.key]:NaN}),slug+': '+field.key+' NaN');
   assert.throws(()=>calc(slug,{...base,[field.key]:Infinity}),slug+': '+field.key+' Infinity');
   const other={...base};delete other[field.key];assert.throws(()=>calc(slug,other),slug+': '+field.key+' missing');
   if(field.options)assert.throws(()=>calc(slug,{...base,[field.key]:-100}),slug+': '+field.key+' option');
  }
 }
});
