import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-AQ-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/recoveredV27AQ.ts'])),{stdio:'pipe',timeout:45000});
writeFileSync(join(dir,'package.json'),'{'+'"type":"commonjs"}');
const require=createRequire(join(dir,'entry.cjs'));
const {RECOVERED_V27_AQ,calculateRecoveredV27AQ:calc}=require(join(dir,'recoveredV27AQ.js'));
process.on('exit',()=>rmSync(dir,{force:true,recursive:true}));
const base={ageMonths:60,ratioType:0,ratio:440,support:0,validSpO2:0,vasoactives:0,lactate:1,map:85,platelets:250,inr:1.0,ddimer:1,fibrinogen:300,gcs:15,fixedPupils:0,suspectedInfection:1};
test('Phoenix normal all four domains = 0 and correct source',()=>{
 assert.equal(calc('score-phoenix-sepsis-pediatrica',base).value,0);
 assert.match(RECOVERED_V27_AQ['score-phoenix-sepsis-pediatrica'].source,/10900964/);
});
test('Phoenix: all four domain maxima, ceiling 13',()=>{
 const data={...base,ratio:90,support:2,vasoactives:2,lactate:11,map:10,platelets:50,inr:2,ddimer:10,fibrinogen:50,gcs:3,fixedPupils:1};
 const out=calc('score-phoenix-sepsis-pediatrica',data);
 assert.equal(out.value,13);assert.match(out.secondary,/criterio de choque séptico/);
});
test('Phoenix boundaries for oxygenation and support, avoids threshold off-by-one',()=>{
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratio:400,support:1}).value,0);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratio:399.9,support:1}).value,1);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratio:200,support:2}).value,2);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratio:100,support:2}).value,2);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratio:99.9,support:2}).value,3);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ratioType:1,ratio:147,support:2,validSpO2:1}).value,3);
 assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,ratioType:1,ratio:147,support:2,validSpO2:0}));
});
test('Phoenix MAP age strata and subdomains',()=>{
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:0,map:30}).value,1);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:0,map:16}).value,2);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:11,map:38}).value,1);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:12,map:43}).value,1);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:215,map:51}).value,1);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,vasoactives:1,lactate:5,map:35,ageMonths:60}).value,4);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,platelets:90,inr:2,ddimer:5,fibrinogen:80}).value,2);
 assert.equal(calc('score-phoenix-sepsis-pediatrica',{...base,gcs:10,fixedPupils:1}).value,2);
});
test('Phoenix no sepsis classification without suspected infection, or with score <2',()=>{
 assert.match(calc('score-phoenix-sepsis-pediatrica',{...base,gcs:3,suspectedInfection:0}).secondary,/NO se cumplen/);
 assert.match(calc('score-phoenix-sepsis-pediatrica',base).secondary,/por debajo de 2/);
});
test('Phoenix rejects missing, fractional categorical, NaN, out-of-range values',()=>{
 for(const field of RECOVERED_V27_AQ['score-phoenix-sepsis-pediatrica'].inputs) {
  assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,[field.key]:NaN}),field.key);
  assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',Object.fromEntries(Object.entries(base).filter(([k])=>k!==field.key))),field.key);
 }
 assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,gcs:10.5}));
 assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:12.5}));
 assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,ageMonths:216}));
 assert.throws(()=>calc('score-phoenix-sepsis-pediatrica',{...base,support:3}));
});
test('CMS ↔ CBA follows EMA labelling convention; reversible nominal conversion',()=>{
 const slug='colistina-conversion-ui-mg-cba';
 assert.equal(calc(slug,{direction:0,amount:4.5}).value,150);
 assert.equal(calc(slug,{direction:1,amount:150}).value,4.5);
 assert.equal(calc(slug,{direction:0,amount:9}).unit,'mg CBA');
 assert.throws(()=>calc(slug,{direction:7,amount:9}));
 assert.throws(()=>calc(slug,{direction:0,amount:-1}));
 assert.throws(()=>calc(slug,{direction:0,amount:Infinity}));
});
const peld={ageYears:2,albumin:2.5,bilirubin:4,inr:1.5,creatinine:0.4,cdcZ:0,cdcConfirmed:1,dialysis:0};
test('PELD-Cr 2023 OPTN: fixture 2 years/2.5/4/1.5/0.4/Z0 -> 22',()=>{
 assert.equal(calc('score-peld-trasplante-pediatrico',peld).value,22);
 assert.match(RECOVERED_V27_AQ['score-peld-trasplante-pediatrico'].source,/hrsa.gov/);
});
test('PELD-Cr limits: under-12, min score 6 and boundaries for albumin/INR/bili/creatinine',()=>{
 const slug='score-peld-trasplante-pediatrico';
 const check=next=>calc(slug,{...peld,...next}).value;
 assert.equal(check({ageYears:8}),check({ageYears:5.5}));
 assert.equal(check({albumin:4}),check({albumin:1.9}));
 assert.equal(check({bilirubin:90}),check({bilirubin:40}));
 assert.equal(check({inr:50}),check({inr:10}));
 assert.equal(check({creatinine:5}),check({creatinine:1.3}));
 assert.equal(check({creatinine:0.1}),check({creatinine:0.2}));
 assert.equal(check({creatinine:0.4,dialysis:1}),check({creatinine:1.3,dialysis:0}));
 assert.equal(check({cdcZ:-8}),check({cdcZ:-5}));
 assert.equal(check({cdcZ:5}),check({cdcZ:-2.1}));
 assert.equal(check({ageYears:10,albumin:4,bilirubin:1,inr:1,creatinine:.2,cdcZ:0}),6);
});
test('PELD-Cr rejects missing, unconfirmed CDC z-score, non-finite and out-of-range',()=>{
 const slug='score-peld-trasplante-pediatrico';
 assert.throws(()=>calc(slug,{...peld,cdcConfirmed:0}));
 assert.throws(()=>calc(slug,{...peld,ageYears:12}));
 for(const field of RECOVERED_V27_AQ[slug].inputs){
  assert.throws(()=>calc(slug,{...peld,[field.key]:NaN}),field.key);
  const missing={...peld};delete missing[field.key];assert.throws(()=>calc(slug,missing),field.key);
 }
});
