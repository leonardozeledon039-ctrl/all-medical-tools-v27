import test from 'node:test';
import assert from 'node:assert/strict';
import { RECOVERED_V27_AM, calculateRecoveredV27AM as run } from '../src/calculators/recoveredV27AM.ts';
const data=(slug,changes={})=>Object.fromEntries(RECOVERED_V27_AM[slug].inputs.map(f=>[f.key,changes[f.key]??f.options?.[0]?.value??f.min??0]));
const score=(slug,changes={})=>run(slug,data(slug,changes)).value;
const lill='modelo-lille-respuesta-corticoides',kc='criterios-kings-college-falla-hepatica-aguda',hat='hat-score-sangrado-trombolisis',dragon='dragon-score-ictus-trombolisis',crohn='cdai-indice-actividad-crohn';
test('AM: exact five medical engines, bibliographic source, strict input verification',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AM).length,5);
 for(const [slug,spec] of Object.entries(RECOVERED_V27_AM)){
  assert.ok(spec.source.startsWith('https://'));
  assert.match(spec.note,/NO ha recibido validación clínica independiente/);
  assert.throws(()=>run(slug,{}));
  assert.throws(()=>run(slug,{...data(slug),[spec.inputs[0].key]:NaN}));
  assert.throws(()=>run(slug,{...data(slug),[spec.inputs[0].key]:2}));
 }
});
test('Lille published worked example, threshold and paired-episode prerequisite',()=>{
 const values={diagnosis:1,day7:1,age:50,albumin:35,bili0:200,bili7:150,pt:18,renal:0};
 // Louvet R=2.6372; 1/(1+exp(2.6372))=0.0668
 assert.ok(Math.abs(score(lill,values)-0.0668)<0.0002);
 assert.throws(()=>score(lill,{...values,day7:0}));
 assert.ok(score(lill,{...values,renal:1})>score(lill,values));
});
test('King College classic paracetamol acidotic OR full non-acidotic triad',()=>{
 const base={alf:1,resuscitated:1,etiology:1,ph:7.32,inr:1,creat:1,enceph:1,age:40,bili:1,jaundice:0,etiolHigh:0};
 assert.equal(score(kc,base),0);
 assert.equal(score(kc,{...base,ph:7.29}),1);
 assert.equal(score(kc,{...base,ph:7.30}),0);
 assert.equal(score(kc,{...base,inr:6.6,creat:3.5,enceph:3}),1);
 assert.equal(score(kc,{...base,inr:6.6,creat:3.4,enceph:3}),0);
 assert.throws(()=>score(kc,{...base,alf:0}));
});
test('King College non-acetaminophen pathway INR>6.5 OR three of five factors',()=>{
 const x={alf:1,resuscitated:1,etiology:2,ph:7.40,inr:1.2,creat:0.9,enceph:1,age:30,bili:2,jaundice:0,etiolHigh:0};
 assert.equal(score(kc,x),0);
 assert.equal(score(kc,{...x,inr:6.6}),1);
 assert.equal(score(kc,{...x,age:41,jaundice:8,etiolHigh:1}),1);
 assert.equal(score(kc,{...x,age:41,jaundice:7,etiolHigh:1}),0);
});
test('HAT boundaries NIHSS 15 20 21; glucose 200 vs 201 and no diabetes double-count',()=>{
 const x={stroke:1,nihss:14,glucose:200,diabetes:0,hypo:0};
 assert.equal(score(hat,x),0);
 assert.equal(score(hat,{...x,nihss:15}),1);
 assert.equal(score(hat,{...x,nihss:20}),1);
 assert.equal(score(hat,{...x,nihss:21}),2);
 assert.equal(score(hat,{...x,glucose:201,diabetes:1,nihss:21,hypo:2}),5);
 assert.throws(()=>score(hat,{...x,stroke:0}));
});
test('DRAGON published 0-10 bounds; 65 80 ages and NIHSS 5 10 16',()=>{
 const x={stroke:1,ct:0,mrs:0,age:64,glucose:144,onset:90,nihss:4};
 assert.equal(score(dragon,x),0);
 assert.equal(score(dragon,{...x,age:65,nihss:5}),2);
 assert.equal(score(dragon,{...x,age:79,nihss:10}),3);
 assert.equal(score(dragon,{...x,ct:2,mrs:2,age:80,glucose:145,onset:91,nihss:16}),10);
 assert.throws(()=>score(dragon,{...x,onset:271}));
});
test('Crohn CDAI 8 weighted components; no negative hematocrit and weight floor -10',()=>{
 const x={confirmed:1,stools:14,pain:7,well:14,extra:0,antidiarrheal:0,mass:0,sex:1,hct:42,weight:70,referenceWeight:75};
 assert.ok(Math.abs(score(crohn,x)-197.66666666666666)<1e-8);
 assert.equal(score(crohn,{...x,stools:0,pain:0,well:0,hct:50,weight:120,referenceWeight:60}),-10);
 assert.throws(()=>score(crohn,{...x,pain:22}));
 assert.throws(()=>score(crohn,{...x,mass:3}));
 assert.throws(()=>score(crohn,{...x,confirmed:0}));
});
