import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_AO,calculateRecoveredV27AO as calc} from '../src/calculators/recoveredV27AO.ts';
const slug='score-ripasa-apendicitis';
const defaults=()=>Object.fromEntries(RECOVERED_V27_AO[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min]));
test('RIPASA 14 component input form, published 2026 references and safety caveats',()=>{
 const s=RECOVERED_V27_AO[slug];assert.equal(s.inputs.length,14);assert.match(s.source,/aafp/);assert.match(s.note,/NO comparar/);
 assert.throws(()=>calc(slug,{}));assert.throws(()=>calc(slug,{...defaults(),hours:0}));
});
test('RIPASA age and sex demographic baseline',()=>{
 const d={...defaults(),age:40,hours:48};
 assert.equal(calc(slug,d).value,2.5);
});
test('RIPASA individual sign weights and 48h boundary',()=>{
 const d={...defaults(),age:41,male:1,hours:49};
 const baseline=calc(slug,d).value;
 assert.equal(baseline,2);
 assert.equal(calc(slug,{...d,guard:1,rovsing:1}).value,baseline+4);
 assert.equal(calc(slug,{...d,age:40,hours:48}).value,baseline+1);
 assert.throws(()=>calc(slug,{...d,guard:2}));
});
const roma='algoritmo-roma-cancer-ovario';
test('ROMA reproduces two published predictive index equations, without automatic cancer diagnosis',()=>{
 const x={age:45,he4:70,ca125:35,post:0,context:1};
 const pre=-12+2.38*Math.log(70)+0.0626*Math.log(35);
 const post=-8.09+1.04*Math.log(70)+0.732*Math.log(35);
 assert.ok(Math.abs(calc(roma,x).value-100/(1+Math.exp(-pre)))<1e-10);
 assert.ok(Math.abs(calc(roma,{...x,post:1}).value-100/(1+Math.exp(-post)))<1e-10);
 assert.throws(()=>calc(roma,{...x,he4:0}));
 assert.throws(()=>calc(roma,{...x,post:3}));
 assert.throws(()=>calc(roma,{...x,age:17}));
 assert.throws(()=>calc(roma,{...x,context:0}));
 assert.match(RECOVERED_V27_AO[roma].note,/NO representa/);
});
