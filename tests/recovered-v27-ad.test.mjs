import test from 'node:test';import assert from 'node:assert/strict';
import {RECOVERED_V27_AD,calculateRecoveredV27AD as run} from '../src/calculators/recoveredV27AD.ts';
const vals=(slug,overrides={})=>Object.fromEntries(RECOVERED_V27_AD[slug].inputs.map(f=>[f.key,overrides[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(slug,o={})=>run(slug,vals(slug,o));
test('Five AD measured quantities with traceable sources and input validation',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AD).length,5);
 for(const [slug,spec] of Object.entries(RECOVERED_V27_AD)){assert.ok(spec.source.startsWith('https://'));assert.throws(()=>run(slug,{}));}
});
test('Faecal calprotectin uses caller-specific thresholds, not invented 50/250 defaults',()=>{
 const s='calprotectina-fecal-interpretacion';
 assert.equal(calc(s,{result:45,low:50,high:250}).value,0);
 assert.equal(calc(s,{result:50,low:50,high:250}).value,1);
 assert.equal(calc(s,{result:250,low:50,high:250}).value,1);
 assert.equal(calc(s,{result:251,low:50,high:250}).value,2);
 assert.throws(()=>calc(s,{result:99,low:250,high:50}));
});
test('CT midline shift geometry measured, no predictive consequence',()=>{
 const s='desviacion-linea-media-tac-cerebral';
 assert.equal(calc(s,{width:140,distance:70}).value,0);
 assert.equal(calc(s,{width:140,distance:65}).value,5);
 assert.equal(calc(s,{width:140,distance:75}).value,5);
 assert.throws(()=>calc(s,{width:100,distance:110}));
});
test('Disposition index is product from same IVGTT units',()=>{
 assert.equal(calc('indice-disposicional-celulas-beta',{si:2.5,air:40}).value,100);
});
test('Spiegelberg 4 criteria all needed, includes histology',()=>{
 const s='criterios-spiegelberg-ectopico-ovarico';
 assert.equal(calc(s,{tube:1,sac:1,ligament:1,histology:1}).value,1);
 assert.equal(calc(s,{tube:1,sac:1,ligament:1,histology:0}).value,0);
});
test('PVI research formula and pressure denominator constraints',()=>{
 const s='distensibilidad-craneal-pvi';
 assert.ok(Math.abs(calc(s,{vol:4,pre:10,post:20,offset:0}).value - 4/Math.log10(2))<1e-10);
 assert.throws(()=>calc(s,{vol:4,pre:20,post:10,offset:0}));
 assert.throws(()=>calc(s,{vol:4,pre:20,post:30,offset:20}));
});
