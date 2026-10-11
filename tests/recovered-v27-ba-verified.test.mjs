import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-ba-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:60000});
writeFileSync(join(dir,'package.json'),'{'+'"type":"commonjs"'+'}');
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const slugs=[
'modelo-minipiers-preeclampsia','modelo-fullpiers-preeclampsia','adrenalina-rcp-pediatrica','azul-metileno-metahemoglobinemia','dosis-factor-viii-ix-hemofilia','requerimientos-electrolitos-pediatricos','score-finnegan-abstinencia-neonatal','glasgow-benefit-score-audifonos','equivalencia-benzodiacepinas-diazepam','score-clarke-hipoglucemia-no-percibida','escala-panss-esquizofrenia-resumen','escala-ansiedad-social-liebowitz-lsas','escala-dts-estres-postraumatico','escala-impulsividad-barratt-bis11','mmse-folstein-cognitivo'];
const good=slug=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??1]));
const calc=(slug,patch={})=>run(slug,{...good(slug),verified:1,...patch});
const eq=(value,expected,tol=1e-8)=>assert.ok(Math.abs(value-expected)<tol,`${value} != ${expected}`);
test('15 rutas nuevas, con entradas, fuentes y resultados finitos o restricciones deliberadas',()=>{
  for(const s of slugs){const spec=EXPANDED_V27[s];assert.ok(spec,s);assert.ok(spec.note.length>=110,s);assert.ok(spec.source.startsWith('https://'),s);
    if(s==='azul-metileno-metahemoglobinemia'){assert.ok(Number.isFinite(calc(s,{acquired:1}).value));} else if(s==='requerimientos-electrolitos-pediatricos'){assert.ok(Number.isFinite(calc(s,{stable:1}).value));} else if(s==='equivalencia-benzodiacepinas-diazepam'){assert.ok(Number.isFinite(calc(s).value));} else assert.ok(Number.isFinite(calc(s).value),s);
  }
});
test('miniPIERS y fullPIERS: ecuaciones logísticas y límites físicos',()=>{
 const m='modelo-minipiers-preeclampsia';const input={gest:34,sbp:160,multip:1,protein:3,bleed:0,head:1,chest:0};const x=-5.77-.298-1.07*Math.log(34)+1.34*Math.log(160)+.424+.422;
 eq(calc(m,input).value,100/(1+Math.exp(-x)));
 assert.throws(()=>calc(m,{gest:19}));assert.throws(()=>calc(m,{protein:5}));
 const f='modelo-fullpiers-preeclampsia'; const p={gest:32,chest:1,cr:120,plate:100,ast:150,spo2:95};
 const lp=2.68-.0541*32+1.23-.0271*120+.207*100+.00004*10000+.0101*150-.00000305*22500+.00025*120*100-.0000699*100*150-.00256*100*95;
 eq(calc(f,p).value,100/(1+Math.exp(-lp)));
 assert.throws(()=>calc(f,{spo2:49}));
});
test('RCP pediátrica PALS: tope 1 mg y concentración fija',()=>{
 const s='adrenalina-rcp-pediatrica';eq(calc(s,{weight:15}).value,1.5);eq(calc(s,{weight:110}).value,10);
 assert.throws(()=>calc(s,{verified:0}));assert.throws(()=>calc(s,{strength:2}));
});
test('Azul de metileno: 1 mg/kg, 5 mg/mL y bloqueos G6PD/serotonina',()=>{
 const s='azul-metileno-metahemoglobinemia';eq(calc(s,{acquired:1,weight:70}).value,14);
 for(const patch of [{acquired:0},{g6pd:1},{serotonin:1},{hypersensitivity:1}])assert.throws(()=>calc(s,{acquired:1,...patch}));
});
test('Factor VIII (no factor IX): subida objetivo y exclusión inhibidores',()=>{
 const s='dosis-factor-viii-ix-hemofilia';eq(calc(s,{weight:70,baseline:10,target:50}).value,1400);
 assert.throws(()=>calc(s,{baseline:60,target:50}));assert.throws(()=>calc(s,{inhibitor:1}));eq(calc(s,{product:2,age:35,weight:70,baseline:10,target:50}).value,3640);eq(calc(s,{product:2,age:5,weight:20,baseline:10,target:50}).value,1120);
});
test('Pediatría: volumen de mantenimiento, aporte en líquido identificado; sin automatizar receta',()=>{
 const s='requerimientos-electrolitos-pediatricos';eq(calc(s,{weight:10,stable:1,sodium:154,potassium:20}).value,154);
 eq(calc(s,{weight:20,stable:1,sodium:154,potassium:20}).value,231);
 assert.match(calc(s,{weight:20,stable:1,sodium:154,potassium:20}).secondary,/30.00 mmol/);
 assert.throws(()=>calc(s,{stable:0}));
});
test('Finnegan: categorías ordinales del instrumento, rango y ausencias',()=>{
 const s='score-finnegan-abstinencia-neonatal';eq(calc(s).value,0);
 eq(calc(s,{cry:3,sleep:2,seizure:5,rr:2}).value,12);
 assert.throws(()=>calc(s,{cry:1}));
});
test('GBI y Clarke: cálculo exclusivo de respuestas previamente puntuadas',()=>{
 const g='glasgow-benefit-score-audifonos';eq(calc(g,Object.fromEntries(Array.from({length:18},(_,i)=>['i'+(i+1),3]))).value,0);
 eq(calc(g,Object.fromEntries(Array.from({length:18},(_,i)=>['i'+(i+1),5]))).value,100);
 eq(calc(g,Object.fromEntries(Array.from({length:18},(_,i)=>['i'+(i+1),1]))).value,-100);
 const c='score-clarke-hipoglucemia-no-percibida';eq(calc(c,{r1:1,r2:1,r3:1,r4:1}).value,4);
 assert.throws(()=>calc(c,{r1:.5}));
});
test('NHS SPS: equivalencia sólo orientativa y bloquea cambio automático',()=>{
 const s='equivalencia-benzodiacepinas-diazepam';eq(calc(s,{drug:1,dose:1}).value,10);
 eq(calc(s,{drug:2,dose:0.5}).value,10);eq(calc(s,{drug:4,dose:10}).value,5);
 assert.throws(()=>calc(s,{switch:1}));
});
test('PANSS, LSAS, DTS, BIS11 y MMSE: rangos, recodificación y máximos',()=>{
 eq(calc('escala-panss-esquizofrenia-resumen').value,30);
 eq(calc('escala-panss-esquizofrenia-resumen',Object.fromEntries(['p','n','g'].flatMap((k)=>Array.from({length:k==='g'?16:7},(_,i)=>[k+(i+1),7])))).value,210);
 eq(calc('escala-ansiedad-social-liebowitz-lsas').value,0);
 eq(calc('escala-ansiedad-social-liebowitz-lsas',Object.fromEntries(['f','a'].flatMap(k=>Array.from({length:24},(_,i)=>[k+(i+1),3])))).value,144);
 eq(calc('escala-dts-estres-postraumatico').value,0);
 eq(calc('escala-dts-estres-postraumatico',Object.fromEntries(['f','s'].flatMap(k=>Array.from({length:17},(_,i)=>[k+(i+1),4])))).value,136);
 eq(calc('escala-impulsividad-barratt-bis11').value,66); // 12 elementos invertidos
 eq(calc('escala-impulsividad-barratt-bis11',Object.fromEntries(Array.from({length:30},(_,i)=>['i'+(i+1),4]))).value,84);
 eq(calc('mmse-folstein-cognitivo').value,0);
 eq(calc('mmse-folstein-cognitivo',{time:5,place:5,register:3,attention:5,recall:3,language:9}).value,30);
});
test('Seguridad de todos los 15: exige confirmación, rechaza missing/NaN/infinito/códigos inválidos',()=>{
 for(const slug of slugs){const spec=EXPANDED_V27[slug],base={...good(slug),verified:1};
  assert.throws(()=>run(slug,{...base,verified:0}),slug+' professional confirmation');
  for(const f of spec.inputs){const missing={...base};delete missing[f.key];assert.throws(()=>run(slug,missing),slug+' missing '+f.key);
   for(const val of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...base,[f.key]:val}),slug+' '+f.key+' '+val);
   if(f.options)assert.throws(()=>run(slug,{...base,[f.key]:-999}),slug+' invalid code');
   else {assert.throws(()=>run(slug,{...base,[f.key]:f.min-1}),slug+' low '+f.key);assert.throws(()=>run(slug,{...base,[f.key]:f.max+1}),slug+' high '+f.key);}
  }
 }
});
