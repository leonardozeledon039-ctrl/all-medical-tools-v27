import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
let ts;try{ts=require('typescript')}catch{ts=require(join(execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'))}
const code=readFileSync('src/calculators/anthropometry.ts','utf8');
const js=ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const api={};new Function('exports',js)(api);
const {calculateBMI:bmi,calculateBSA:bsa,calculateIdealBodyWeight:ibw,calculateEnergyExpenditure:energy,calculateWaistToHipRatio:whr}=api;
test('BMI 70 kg / 175 cm = 22.9 adults; pediatrics suppress adult categorization',()=>{
 assert.equal(bmi(70,175,30,'male').value,22.9);
 assert.match(bmi(70,175,15,'male').interpretation,/menores de 18/);
 assert.equal(bmi(70,175,15,'male').riskLevel,undefined);
});
test('BMI and BSA reject NaN/Infinity/negative/zero instead of returning nonsensical scores',()=>{
 for(const x of [NaN,Infinity,-Infinity,0,-1]){
  assert.equal(bmi(x,175,30).formattedValue,'--');
  assert.equal(bsa(x,175).formattedValue,'--');
 }
 assert.equal(bmi(70,Infinity,30).formattedValue,'--');
 assert.equal(bsa(70,NaN).formattedValue,'--');
 assert.equal(bsa(70,175).value,1.84);
});
test('Adult ideal body weight formulas do not claim validity below five feet',()=>{
 assert.equal(ibw(150,'male').formattedValue,'--');
 assert.equal(ibw(152.4,'male').value,50);
 assert.equal(ibw(152.4,'female').value,45.5);
 assert.equal(ibw(175,'invalid').formattedValue,'--');
});
test('Mifflin adults rejects pediatric, non-finite and erroneous activity; does not prescribe calorie deficit',()=>{
 const result=energy(70,175,30,'male',1.2);
 assert.equal(result.value,1649);
 assert.ok(result.secondaryValues.some(v=>v.label==='Limitación'));
 assert.ok(!result.secondaryValues.some(v=>/recomendado|déficit calórico/i.test(v.label)));
 assert.equal(energy(70,175,10,'male').formattedValue,'--');
 assert.equal(energy(Infinity,175,30,'male').formattedValue,'--');
 assert.equal(energy(70,175,30,'male',10).formattedValue,'--');
});
test('WHR rejects invalid values, keeps arithmetic result',()=>{
 assert.equal(whr(90,100,'male').value,0.9);
 assert.equal(whr(Infinity,100,'male').formattedValue,'--');
 assert.equal(whr(90,100,'unknown').formattedValue,'--');
});
