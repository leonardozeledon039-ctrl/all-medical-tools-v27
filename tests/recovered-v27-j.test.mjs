import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const work=mkdtempSync('/tmp/amt-v27-j-');
let engine,specs;
try {
 execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--strict','--skipLibCheck','--outDir',work,'src/calculators/expandedV27.ts'])),{cwd:root,timeout:30000});
 writeFileSync(join(work,'package.json'),'{'+'"type":"commonjs"'+'}');
 const require=createRequire(import.meta.url);
 const module=require(join(work,'expandedV27.js'));
 engine=module.calculateExpanded;specs=module.EXPANDED_V27;
} finally {
 // Remove only after tests; register process exit cleanup.
 process.on('exit',()=>rmSync(work,{recursive:true,force:true}));
}
const args=(slug,override={})=>Object.fromEntries(specs[slug].inputs.map(f=>[f.key,override[f.key]??(f.options?.[0].value??f.min??0)]));
function fixture(slug,override,want,tol=1e-7,fragment){
 test(slug+' — '+JSON.stringify(override),()=>{
  assert.ok(specs[slug],'Registration exists');
  const answer=engine(slug,args(slug,override));
  assert.ok(Math.abs(answer.value-want)<=tol,`${answer.value} vs ${want}`);
  assert.ok(!fragment||answer.secondary.includes(fragment),`${answer.secondary} missing ${fragment}`);
 });
}
function invalid(slug,override){test('Rechazar '+slug+' '+JSON.stringify(override),()=>assert.throws(()=>engine(slug,args(slug,override))));}
fixture('tiempo-ayuno-preoperatorio-asa',{food:0,elapsed:1},1);
fixture('tiempo-ayuno-preoperatorio-asa',{food:3,elapsed:10},0);
fixture('clasificacion-csendes-fistulas-digestivas',{fistula:0,erosion:0},1);
fixture('clasificacion-csendes-fistulas-digestivas',{fistula:1,erosion:25},2);
fixture('clasificacion-csendes-fistulas-digestivas',{fistula:1,erosion:55},3);
fixture('clasificacion-csendes-fistulas-digestivas',{fistula:1,erosion:100},4);
invalid('clasificacion-csendes-fistulas-digestivas',{fistula:1,erosion:90});
fixture('criterios-fukuoka-ipmn-pancreas',{cyst:35},1);
fixture('criterios-fukuoka-ipmn-pancreas',{duct:10},2);
fixture('criterios-fukuoka-ipmn-pancreas',{duct:4,cyst:20},0);
fixture('indice-biespectral-bis-anestesia',{bis:50},50);
fixture('formula-calvert-carboplatino-auc',{auc:5,gfr:70},475);
fixture('superficie-corporal-quimioterapia-tope',{kg:72,cm:180,cap:0},Math.sqrt(72*180/3600));
fixture('superficie-corporal-quimioterapia-tope',{kg:100,cm:190,cap:1.8},1.8);
fixture('criterios-polimialgia-reumatica',{age:70,shoulders:1,inflammation:1,stiff:1,rfneg:1},4);
fixture('criterios-polimialgia-reumatica',{age:25,shoulders:1,inflammation:1,stiff:1,rfneg:1},4,0,'NO cumple');
fixture('criterios-arteritis-celulas-gigantes',{age:70,biopsy:1,inflamm:1},8,0,'umbral');
fixture('criterios-arteritis-celulas-gigantes',{age:40,biopsy:1,inflamm:1},8,0,'NO cumple');
fixture('criterios-slicc-2012-lupus',{acute:1,alopecia:1,joint:1,ana:1},4,0,'cumple');
fixture('criterios-slicc-2012-lupus',{biopsy:1,ana:1},1,0,'cumple');
invalid('criterios-slicc-2012-lupus',{hemolysis:1,coombs:1});
fixture('criterios-eular-acr-2019-lupus',{ana:1,skin:6,joint:6},12,0,'umbral');
fixture('criterios-eular-acr-2019-lupus',{ana:0,skin:6,joint:6},12,0,'SIN prerrequisito');
fixture('regla-abcde-melanoma-cutaneo',{asym:1,evolve:1},2);
fixture('breslow-clark-melanoma-estadiaje',{thickness:0.7,ulcer:0},1,0,'T1a');
fixture('breslow-clark-melanoma-estadiaje',{thickness:0.8,ulcer:0},1,0,'T1b');
fixture('breslow-clark-melanoma-estadiaje',{thickness:1.5,ulcer:1},2,0,'T2b');
fixture('breslow-clark-melanoma-estadiaje',{thickness:4.1,ulcer:0},4,0,'T4a');
fixture('anisometropia-magnificacion-retiniana',{sphR:-4,cylR:-2,sphL:-2,cylL:0},3);
fixture('conversor-universal-20-analitos-laboratorio',{analyte:0,amount:100,direction:0},5.55);
fixture('conversor-universal-20-analitos-laboratorio',{analyte:0,amount:5.55,direction:1},100);
fixture('conversor-universal-20-analitos-laboratorio',{analyte:3,amount:1,direction:0},88.4);
fixture('conversion-bnp-nt-probnp-edad',{analyte:1,age:76,value:2000},2000,0,'1800');
fixture('diferencia-iones-fuertes-side-efectiva',{hco3:24,ph:7.4,alb:40,phos:1},24+40*(.123*7.4-.631)+(.309*7.4-.469));
fixture('strong-ion-gap-sig-stewart',{sida:42,side:36},6);
fixture('metodo-simplificado-fencl-stewart',{na:140,cl:106,alb:32,sbe:-3},-3-(102-106)-2.5);
fixture('efecto-cloro-exceso-base',{na:140,cl:110},-8);
fixture('criterios-ctcae-neuropatia-quimioterapia',{symptoms:1,instrumental:1,selfcare:1},3);
fixture('escala-aims-discinesia-tardia',{face:4,lips:2,jaw:1,tongue:2,upper:3,lower:2,trunk:1},15);
invalid('formula-calvert-carboplatino-auc',{auc:999});
invalid('criterios-polimialgia-reumatica',{age:999});
invalid('regla-abcde-melanoma-cutaneo',{asym:2});
