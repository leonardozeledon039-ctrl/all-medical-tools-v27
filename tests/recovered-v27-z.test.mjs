import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_Z, calculateRecoveredV27Z as run} from '../src/calculators/recoveredV27Z.ts';
const vals=(slug,defaults={})=>Object.fromEntries(RECOVERED_V27_Z[slug].inputs.map(i=>[i.key,defaults[i.key]??i.options?.[0]?.value??i.min??0]));
const calc=(slug,defaults={})=>run(slug,vals(slug,defaults));
test('Z exposes 22 distinct traceable tools with input constraints',()=>{
 assert.equal(Object.keys(RECOVERED_V27_Z).length,22);
 for(const [s,c] of Object.entries(RECOVERED_V27_Z)){
  assert.equal(s,c.slug);assert.ok(c.source.startsWith('https://'));assert.ok(c.formula);assert.ok(c.note);
  assert.throws(()=>run(s,{}));
 }
});
test('Rome IV timing and 2-of-3 rule',()=>{
 const s='criterios-roma-iv-intestino-irritable';
 assert.equal(calc(s,{pain:1,months:6,defecation:1,frequency:1}).value,1);
 assert.equal(calc(s,{pain:0.99,months:6,defecation:1,frequency:1}).value,0);
 assert.equal(calc(s,{pain:1,months:5.99,defecation:1,frequency:1}).value,0);
 assert.equal(calc(s,{pain:1,months:6,defecation:1}).value,0);
});
test('Los Angeles grades 0–4',()=>{
 for(let i=0;i<=4;i++)assert.equal(calc('clasificacion-los-angeles-esofagitis',{grade:i}).value,i);
 assert.throws(()=>calc('clasificacion-los-angeles-esofagitis',{grade:5}));
});
test('Ascitic PMN boundary',()=>{
 assert.equal(calc('criterios-pbe-peritonitis-bacteriana',{pmn:249}).value,0);
 assert.equal(calc('criterios-pbe-peritonitis-bacteriana',{pmn:250}).value,1);
});
test('FOUR proper range 0–16 and subscores',()=>{
 assert.equal(calc('score-four-coma-uci').value,0);
 assert.equal(calc('score-four-coma-uci',{eyes:4,motor:4,brainstem:4,breathing:4}).value,16);
 assert.equal(calc('score-four-coma-uci',{eyes:4,motor:3,brainstem:2,breathing:1}).value,10);
});
test('Pediatric Glasgow min 3 max 15',()=>{
 assert.equal(calc('glasgow-pediatrico-tce').value,3);
 assert.equal(calc('glasgow-pediatrico-tce',{eye:4,verbal:5,motor:6}).value,15);
 assert.equal(calc('glasgow-pediatrico-tce',{eye:3,verbal:2,motor:5}).value,10);
});
test('Ottawa ankle and midfoot require pain in matching zone',()=>{
 const s='reglas-ottawa-tobillo-pie';
 assert.equal(calc(s,{lat:1}).value,0);
 assert.equal(calc(s,{anklePain:1,lat:1}).value,1);
 assert.equal(calc(s,{midfootPain:1,nav:1}).value,1);
 assert.equal(calc(s,{anklePain:1,nav:1}).value,0);
 assert.equal(calc(s,{anklePain:1,walk:1}).value,1);
});
test('Ottawa knee at age threshold',()=>{
 assert.equal(calc('regla-ottawa-rodilla',{age:54}).value,0);
 assert.equal(calc('regla-ottawa-rodilla',{age:55}).value,1);
 assert.equal(calc('regla-ottawa-rodilla',{age:20,walk:1}).value,1);
});
test('Pittsburgh mechanism gate and age boundaries',()=>{
 const s='criterios-pittsburgh-rodilla';
 assert.throws(()=>calc(s,{age:10}));
 assert.equal(calc(s,{mechanism:1,age:12}).value,0);
 assert.equal(calc(s,{mechanism:1,age:50}).value,0);
 assert.equal(calc(s,{mechanism:1,age:11}).value,1);
 assert.equal(calc(s,{mechanism:1,age:51}).value,1);
});
test('Ottawa SAH eligibility gate and 6 criteria',()=>{
 const s='regla-ottawa-cefalea-hsa';
 assert.throws(()=>calc(s,{age:40}));
 assert.equal(calc(s,{eligible:1,age:39}).value,0);
 assert.equal(calc(s,{eligible:1,age:40}).value,1);
 assert.equal(calc(s,{eligible:1,age:20,thunder:1}).value,1);
});
test('Modified Fisher grading and IVH-only fails closed',()=>{
 const s='escala-fisher-modificada-claassen';
 assert.equal(calc(s,{blood:0,ivh:0}).value,0);
 assert.equal(calc(s,{blood:1,ivh:0}).value,1);
 assert.equal(calc(s,{blood:1,ivh:1}).value,2);
 assert.equal(calc(s,{blood:2,ivh:0}).value,3);
 assert.equal(calc(s,{blood:2,ivh:1}).value,4);
 assert.throws(()=>calc(s,{blood:0,ivh:1}));
});
test('Ordinal scores preserve category without invented prognosis',()=>{
 for(const [slug,key,max] of [['escala-rankin-modificada-mrs','grade',6],['escala-hughes-guillain-barre','grade',6],['escala-hoehn-yahr-parkinson','stage',5],['escala-gds-reisberg-alzheimer','stage',7]])assert.equal(calc(slug,{[key]:max}).value,max);
 assert.throws(()=>calc('escala-hunt-hess-hsa',{grade:0}));
 assert.throws(()=>calc('clasificacion-mallampati-modificada',{grade:0}));
 assert.throws(()=>calc('clasificacion-cormack-lehane',{grade:0}));
});
test('Atlanta revised severity',()=>{
 const s='clasificacion-atlanta-pancreatitis';
 assert.equal(calc(s,{organ:0,complications:0}).value,1);
 assert.equal(calc(s,{organ:1,complications:0}).value,2);
 assert.equal(calc(s,{organ:0,complications:1}).value,2);
 assert.equal(calc(s,{organ:2,complications:0}).value,3);
});
test('Srivastava and free thyroxine index independent numeric examples',()=>{
 assert.equal(calc('indice-srivastava-microcitosis',{mch:20,rbc:5}).value,4);
 assert.equal(calc('indice-tiroxina-libre-fti',{t4:15,uptake:20,normalUptake:30}).value,10);
});
test('Pediatric blood volume selected clinical factor',()=>{
 assert.equal(calc('volumen-sanguineo-pediatrico',{kg:3,factor:85}).value,255);
 assert.throws(()=>calc('volumen-sanguineo-pediatrico',{kg:3,factor:95}));
});
test('Lund Browder body fraction weighted sum across ages',()=>{
 const s='grafico-lund-browder-quemados';
 for(const ageBand of [0,1,2,3,4]){
  const all=Object.fromEntries(RECOVERED_V27_Z[s].inputs.map(i=>[i.key,i.key==='ageBand'?ageBand:100]));
  assert.ok(Math.abs(run(s,all).value-100)<1e-9);
  const empty=Object.fromEntries(RECOVERED_V27_Z[s].inputs.map(i=>[i.key,i.key==='ageBand'?ageBand:0]));
  assert.equal(run(s,empty).value,0);
 }
 assert.equal(calc(s,{ageBand:0,head:100}).value,19);
 assert.equal(calc(s,{ageBand:4,head:100}).value,9);
 assert.equal(calc(s,{ageBand:0,head:50}).value,9.5);
});
