import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_AA,calculateRecoveredV27AA as run} from '../src/calculators/recoveredV27AA.ts';
const vals=(slug,overrides={})=>Object.fromEntries(RECOVERED_V27_AA[slug].inputs.map(f=>[f.key,overrides[f.key]??f.options?.[0]?.value??f.min??0]));
const calc=(slug,overrides={})=>run(slug,vals(slug,overrides));
test('AA 5 tools with identifiable sources and missing-input rejection',()=>{
 assert.equal(Object.keys(RECOVERED_V27_AA).length,4);
 for(const [slug,spec] of Object.entries(RECOVERED_V27_AA)){assert.equal(slug,spec.slug);assert.ok(spec.source.startsWith('https://'));assert.throws(()=>run(slug,{}));}
});
test('Ranson classification etiologies, time requirements and threshold',()=>{
 const slug='criterios-ranson-pancreatitis';
 assert.equal(calc(slug,{age:56,wbc:16001,glucose:201,ldh:351,ast:251,calcium:10,pao2:100}).value,5);
 assert.equal(calc(slug,{type:1,age:71,wbc:18001,glucose:221,ldh:401,ast:251,calcium:10,pao2:100}).value,5);
 assert.equal(calc(slug,{type:1,age:70,wbc:18000,glucose:220,ldh:400,ast:250,calcium:10,pao2:100}).value,0);
});
test('R-ISS myeloma classifications and high-risk FISH',()=>{
 const s='r-iss-mieloma-multiple';
 assert.equal(calc(s,{b2m:3,albumin:4,highRisk:0,ldhHigh:0}).value,1);
 assert.equal(calc(s,{b2m:6,albumin:3,highRisk:1,ldhHigh:0}).value,3);
 assert.equal(calc(s,{b2m:6,albumin:3,highRisk:0,ldhHigh:0}).value,2);
 assert.equal(calc(s,{b2m:3,albumin:4,highRisk:0,ldhHigh:1}).value,2);
});
test('Dengue classification, population eligibility, alarm hierarchy',()=>{
 const s='clasificacion-dengue-oms';
 assert.throws(()=>calc(s,{pain:1}));
 assert.equal(calc(s,{confirmed:1}).value,1);
 assert.equal(calc(s,{confirmed:1,pain:1}).value,2);
 assert.equal(calc(s,{confirmed:1,shock:1}).value,3);
 assert.equal(calc(s,{confirmed:1,shock:1,pain:1}).value,3);
});
test('GIR mg/kg/min unit formula and bounds',()=>{
 const s='flujo-metabolico-glucosa-neonatal';
 assert.equal(calc(s,{glucose:10,mlhr:6,kg:2}).value,5);
 assert.equal(calc(s,{glucose:5,mlhr:3,kg:2}).value,1.25);
 assert.throws(()=>calc(s,{glucose:10,mlhr:6,kg:0}));
});
