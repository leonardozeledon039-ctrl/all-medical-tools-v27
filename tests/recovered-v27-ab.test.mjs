import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_AB,calculateRecoveredV27AB as run} from '../src/calculators/recoveredV27AB.ts';
const vals=(slug,extra={})=>Object.fromEntries(RECOVERED_V27_AB[slug].inputs.map(f=>[f.key,extra[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(slug,extra={})=>run(slug,vals(slug,extra));
test('Eight AB calculators registered with references, safe rejection of missing inputs',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AB).length,8);
 for(const [slug,spec] of Object.entries(RECOVERED_V27_AB)){assert.equal(slug,spec.slug);assert.ok(spec.source.startsWith('https://'));assert.throws(()=>run(slug,{}));}
});
test('FIGO PALM-COEIN supports coexisting contributing causes',()=>{
 assert.throws(()=>calc('figo-palm-coein-sangrado-uterino'));
 assert.equal(calc('figo-palm-coein-sangrado-uterino',{eligible:1,p:1,l:1}).value,2);
 assert.equal(calc('figo-palm-coein-sangrado-uterino',{eligible:1}).value,0);
});
test('Rosner ICA mixing index formula and precondition',()=>{
 assert.equal(calc('test-mezcla-ttpa-anticoagulante-lupico',{patient:80,normal:30,mix:42}).value,15);
 assert.equal(calc('test-mezcla-ttpa-anticoagulante-lupico',{patient:60,normal:30,mix:36}).value,10);
 assert.throws(()=>calc('test-mezcla-ttpa-anticoagulante-lupico',{patient:28,normal:30,mix:31}));
});
test('IMWG SLiM-CRAB plasma-cell prerequisite and FLC ratio both required',()=>{
 const s='criterios-slim-crab-mieloma-multiple';
 assert.equal(calc(s,{plasma:1,bm:10,flcr:100,involved:99}).value,0);
 assert.equal(calc(s,{plasma:1,bm:10,flcr:100,involved:100}).value,1);
 assert.equal(calc(s,{plasma:1,bm:60}).value,1);
 assert.equal(calc(s,{plasma:1,bm:10,lesions:2}).value,1);
 assert.equal(calc(s,{plasma:1,bm:10,renal:1}).value,1);
 assert.equal(calc(s,{plasma:0,bm:0,renal:1}).value,0);
 assert.throws(()=>calc(s,{plasma:0,bm:30}));
});
test('Truelove-Witts ≥6 bloody stool days AND systemic toxicity',()=>{
 const s='indice-truelove-witts-colitis-ulcerosa';
 assert.equal(calc(s,{stools:6,temp:37.8,hr:80,hb:12,esr:10,crp:10}).value,1);
 assert.equal(calc(s,{stools:5,temp:39,hr:110,hb:9,esr:60,crp:100}).value,0);
 assert.equal(calc(s,{stools:6,temp:36.5,hr:80,hb:12,esr:10,crp:10}).value,0);
 assert.equal(calc(s,{stools:6,temp:36.5,hr:95,hb:12,esr:10,crp:10}).value,1);
});
test('Eron hierarchical classification',()=>{
 const s='clasificacion-eron-celulitis';
 assert.throws(()=>calc(s));
 assert.equal(calc(s,{infection:1}).value,1);
 assert.equal(calc(s,{infection:1,complication:1}).value,2);
 assert.equal(calc(s,{infection:1,marked:1,complication:1}).value,3);
 assert.equal(calc(s,{infection:1,life:1}).value,4);
});
test('MGFA numerical notation and bulbar letter',()=>{
 const s='clasificacion-mgfa-miastenia-gravis';
 assert.equal(calc(s,{diagnosed:1,severity:0}).value,1);
 assert.equal(calc(s,{diagnosed:1,severity:1,bulbar:0}).secondary,'MGFA IIa');
 assert.equal(calc(s,{diagnosed:1,severity:2,bulbar:1}).secondary,'MGFA IIIb');
 assert.equal(calc(s,{diagnosed:1,severity:3,bulbar:1}).secondary,'MGFA IVb');
 assert.equal(calc(s,{diagnosed:1,intubation:1}).value,5);
 assert.throws(()=>calc(s,{diagnosed:1,severity:0,bulbar:1}));
});
test('Fisher 1980 fourth group is NOT modified Fisher risk scale',()=>{
 const s='escala-fisher-tac-hsa';
 assert.equal(calc(s,{ich:0,blood:0}).value,1);
 assert.equal(calc(s,{ich:0,blood:1}).value,2);
 assert.equal(calc(s,{ich:0,blood:2}).value,3);
 assert.equal(calc(s,{ich:1,blood:1}).value,4);
});
test('Stanford sleepiness 1–7, dropdown rejects 0',()=>{
 const s='escala-somnolencia-stanford';
 assert.equal(calc(s,{state:1}).value,1);
 assert.equal(calc(s,{state:7}).value,7);
 assert.throws(()=>calc(s,{state:0}));
});
