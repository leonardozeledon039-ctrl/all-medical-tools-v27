import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AX-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:45000,stdio:'pipe'});
writeFileSync(join(dir,'package.json'),'{'+'"type":"commonjs"'+'}');
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const slugs=[
 'criterios-miositis-inflamatoria-eular',
 'requerimientos-fistula-alto-gasto',
 'calcio-ionico-corregido-ph',
 'toxicidad-teofilina-cinetica',
 'aclaramiento-nivel-digoxina',
 'interaccion-cyp-aclaramiento',
 'umbral-tubular-renal-glucosa-tmg'
];
const defaults=(slug)=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(i=>[i.key,i.options?.[0]?.value??i.min??0]));
const d=(slug,override={})=>({...defaults(slug),...override});
const calculate=(slug,overrides)=>run(slug,d(slug,overrides));
const [m,f,c,t,g,y,u]=slugs;
test('AX: siete rutas reales documentadas y con advertencias',()=>{
 assert.equal(slugs.length,7);
 for(const slug of slugs){assert.ok(EXPANDED_V27[slug],slug);assert.match(EXPANDED_V27[slug].source,/^https:\/\//);assert.ok(EXPANDED_V27[slug].note.length>140);assert.throws(()=>run(slug,{}));}
});
test('Miopatías inflamatorias EULAR/ACR 2017: ponderación y umbrales con/sin biopsia',()=>{
 const base={alternativeExcluded:1,age:0,biopsy:0};
 assert.equal(calculate(m,base).value,0);
 assert.equal(calculate(m,{...base,age:1,heliotrope:1,papules:1}).value,6.5);
 assert.match(calculate(m,{...base,age:1,heliotrope:1,papules:1}).secondary,/PROBABLE/);
 assert.equal(calculate(m,{...base,age:2,heliotrope:1,papules:1,sign:1}).value,10.6);
 assert.match(calculate(m,{...base,age:2,heliotrope:1,papules:1,sign:1}).secondary,/DEFINIDA/);
 assert.equal(calculate(m,{...base,biopsy:1,age:1,upper:1,lower:1,endomysial:1,jo1:1}).value,1.5+.7+.5+1.7+3.8);
 assert.throws(()=>calculate(m,{...base,biopsy:0,endomysial:1}));
 assert.throws(()=>calculate(m,{...base,alternativeExcluded:0}));
});
test('Fístula: pérdida medible g/día, límite de 500 mL y no requerimientos arbitrarios',()=>{
 assert.equal(calculate(f,{output:600,protein:3,lab:1,adult:1}).value,18);
 assert.match(calculate(f,{output:600,protein:3,lab:1,adult:1}).secondary,/Alto gasto/);
 assert.match(calculate(f,{output:500,protein:2,lab:1,adult:1}).secondary,/No supera/);
 assert.throws(()=>calculate(f,{output:600,protein:3,lab:0,adult:1}));
});
test('Calcio iónico: corrección a pH 7,4 con signo fisiológico coherente',()=>{
 assert.equal(calculate(c,{ca:1.2,ph:7.4,validated:1}).value,1.2);
 const c7_2=calculate(c,{ca:1.2,ph:7.2,validated:1}).value;
 assert.ok(Math.abs(c7_2-1.2*10**(-.046))<1e-12);
 assert.ok(c7_2<1.2);
 assert.ok(calculate(c,{ca:1.2,ph:7.6,validated:1}).value>1.2);
 assert.throws(()=>calculate(c,{ca:1.2,ph:7.2,validated:0}));
});
test('Teofilina: semivida aparente de dos concentraciones decrecientes',()=>{
 assert.ok(Math.abs(calculate(t,{first:40,second:20,hours:6,post:1,noIntervention:1}).value-6)<1e-10);
 assert.throws(()=>calculate(t,{first:40,second:40,hours:6,post:1,noIntervention:1}));
 assert.throws(()=>calculate(t,{first:20,second:30,hours:6,post:1,noIntervention:1}));
 assert.throws(()=>calculate(t,{first:40,second:20,hours:6,post:0,noIntervention:1}));
});
test('Digoxina: CL/F desde concentración PROMEDIO, no un valle aislado',()=>{
 assert.equal(calculate(g,{daily:0.25,avg:1,auc:1,steady:1}).value,250);
 assert.throws(()=>calculate(g,{daily:0.25,avg:1,auc:0,steady:1}));
 assert.throws(()=>calculate(g,{daily:0.25,avg:1,auc:1,steady:0}));
});
test('Interacción CYP: razón de aclaramiento aparente ajustada por diferencia de dosis',()=>{
 assert.equal(calculate(y,{doseBase:10,aucBase:50,doseNew:20,aucNew:200,comparable:1,bioavailability:1}).value,.5);
 assert.equal(calculate(y,{doseBase:10,aucBase:50,doseNew:10,aucNew:50,comparable:1,bioavailability:1}).value,1);
 assert.throws(()=>calculate(y,{doseBase:10,aucBase:50,doseNew:10,aucNew:50,comparable:1,bioavailability:0}));
});
test('TmG: carga filtrada menos excretada, exige meseta documentada',()=>{
 assert.equal(calculate(u,{plasma:400,gfr:120,urine:2500,flow:4,saturation:1,paired:1}).value,380);
 assert.throws(()=>calculate(u,{plasma:400,gfr:120,urine:2500,flow:4,saturation:0,paired:1}));
 assert.throws(()=>calculate(u,{plasma:100,gfr:50,urine:25000,flow:20,saturation:1,paired:1}));
});
test('AX: todas las entradas descartan NaN, infinito, no presente y fuera de rango',()=>{
 const valid={
 [m]:{alternativeExcluded:1,age:1,biopsy:0},[f]:{output:600,protein:3,lab:1,adult:1},[c]:{ca:1.2,ph:7.4,validated:1},
 [t]:{first:40,second:20,hours:6,post:1,noIntervention:1},[g]:{daily:.25,avg:1,auc:1,steady:1},
 [y]:{doseBase:10,aucBase:50,doseNew:20,aucNew:200,comparable:1,bioavailability:1},
 [u]:{plasma:400,gfr:120,urine:2500,flow:4,saturation:1,paired:1}
 };
 for(const slug of slugs){const good=d(slug,valid[slug]);assert.ok(Number.isFinite(run(slug,good).value));
  for(const field of EXPANDED_V27[slug].inputs){const key=field.key;
    for(const invalid of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...good,[key]:invalid}),`${slug}:${key}:${invalid}`);
    const missing={...good};delete missing[key];assert.throws(()=>run(slug,missing),`${slug}:${key}:missing`);
    if(field.options)assert.throws(()=>run(slug,{...good,[key]:123456}));
    else assert.throws(()=>run(slug,{...good,[key]:(field.min??0)-10}));
  }
 }
});
