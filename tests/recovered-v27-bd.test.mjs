import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-bd-'));
try {execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:45000,stdio:'pipe'});writeFileSync(join(dir,'package.json'),'\u007b"type":"commonjs"\u007d');}
catch(e){rmSync(dir,{recursive:true,force:true});throw e;}
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const slugs=['criterios-metotrexato-ectopico','sobrecarga-hierro-quelacion','dosis-gammaglobulina-anti-d','conversion-morfina-oral-sc-iv','rescate-opioides-dolor-irruptivo','profilaxis-antibiotica-quirurgica','algoritmo-acls-paro-cardiaco','algoritmo-acls-bradicardias','algoritmo-acls-taquicardias'];
const base=slug=>Object.fromEntries(EXPANDED_V27[slug].inputs.map(f=>[f.key,f.options?.[0]?.value??f.min??0]));
test('Nine new engines reachable and have traceable original source and limitations',()=>{
 for(const slug of slugs){const c=EXPANDED_V27[slug];assert.equal(c.slug,slug);assert.ok(c.source.startsWith('https://'));assert.ok(c.note.length>=100);assert.ok(c.formula.length>20);}
});
test('NICE NG126: 1500 and 5000 are discrete branch boundaries, 35 mm exclusion',()=>{
 const b={...base(slugs[0]),verified:1,definitive:1,stable:1,followup:1,ruptured:0,pain:0,heartbeat:0,contra:0,mass:20,hcg:1499};
 assert.equal(run(slugs[0],b).value,1);assert.equal(run(slugs[0],{...b,hcg:1500}).value,2);assert.equal(run(slugs[0],{...b,hcg:4999}).value,2);
 assert.equal(run(slugs[0],{...b,hcg:5000}).value,0);assert.equal(run(slugs[0],{...b,mass:35}).value,0);
 assert.equal(run(slugs[0],{...b,heartbeat:1}).value,0);assert.equal(run(slugs[0],{...b,pain:1}).value,0);
 assert.throws(()=>run(slugs[0],{...b,definitive:0}));
});
test('Iron: 10 transfused units ~2–2.5 grams, only descriptive',()=>{
 const a=run(slugs[1],{verified:1,units:10});assert.equal(a.value,2250);assert.match(a.secondary,/2000.*2500/);
});
test('Rhophylac source correctly distinguishes fetal RBC volume from fetal whole blood',()=>{
 const b={verified:1,eligible:1,product:1,fetal:15};
 assert.equal(run(slugs[2],b).value,300);assert.equal(run(slugs[2],{...b,fetal:16}).value,320);
 assert.equal(run(slugs[2],{...b,fetal:30}).value,600);assert.throws(()=>run(slugs[2],{...b,eligible:0}));
});
test('Morphine routes use separate Scottish SC 2:1 and NCI IV 3:1 references',()=>{
 const b={verified:1,adult:1,organ:0,mg:60};
 assert.equal(run(slugs[3],{...b,route:1}).value,30);assert.equal(run(slugs[3],{...b,route:2}).value,120);
 assert.equal(run(slugs[3],{...b,route:3}).value,20);assert.equal(run(slugs[3],{...b,route:4}).value,180);
 assert.throws(()=>run(slugs[3],{...b,organ:1,route:1}));
});
test('Breakthrough morphine displays descriptive lower and upper reference only',()=>{
 const b={verified:1,adult:1,organ:0,daily:60};const a=run(slugs[4],b);
 assert.equal(a.value,6);assert.match(a.secondary,/10.00/);assert.throws(()=>run(slugs[4],{...b,organ:1}));
});
test('ASHP timing boundary 60 and 120 minutes with sign convention',()=>{
 const b={verified:1,prescribed:1,minutes:60};
 assert.equal(run(slugs[5],{...b,class:1}).value,1);assert.equal(run(slugs[5],{...b,class:1,minutes:61}).value,0);
 assert.equal(run(slugs[5],{...b,class:2,minutes:120}).value,1);assert.equal(run(slugs[5],{...b,class:2,minutes:121}).value,0);
 assert.equal(run(slugs[5],{...b,class:1,minutes:-1}).value,0);
});
test('ACLS branches require adult with/without pulse confirmed',()=>{
 assert.equal(run(slugs[6],{verified:1,adult:1,rhythm:1}).value,1);
 for(const rhythm of [2,3])assert.equal(run(slugs[6],{verified:1,adult:1,rhythm}).value,0);
 assert.throws(()=>run(slugs[6],{verified:1,adult:0,rhythm:1}));
 const b={verified:1,adult:1,hr:42,hypotension:0,mental:0,shock:0,ischemia:0,heartfail:0};
 assert.equal(run(slugs[7],b).value,0);assert.equal(run(slugs[7],{...b,shock:1}).value,1);
 const t={...b,hr:180,qrs:100,regular:1};assert.equal(run(slugs[8],t).value,0);
 assert.equal(run(slugs[8],{...t,qrs:120}).value,2);assert.equal(run(slugs[8],{...t,shock:1}).value,1);
});
test('Nine new engines reject missing, nonfinite, invalid, out-of-range values',()=>{
 for(const slug of slugs){const cfg=EXPANDED_V27[slug],b={...base(slug),verified:1};
  assert.throws(()=>run(slug,{...b,verified:0}));
  for(const f of cfg.inputs){const missing={...b};delete missing[f.key];assert.throws(()=>run(slug,missing),slug+'/'+f.key);
   for(const v of [NaN,Infinity,-Infinity])assert.throws(()=>run(slug,{...b,[f.key]:v}));
   if(f.options)assert.throws(()=>run(slug,{...b,[f.key]:999}));
   else {assert.throws(()=>run(slug,{...b,[f.key]:f.min-1}));assert.throws(()=>run(slug,{...b,[f.key]:f.max+1}));}
  }
 }
});
