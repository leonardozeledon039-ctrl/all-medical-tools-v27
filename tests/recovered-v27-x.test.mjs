import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateRecoveredV27X, RECOVERED_V27_X } from '../src/calculators/recoveredV27X.ts';

const calc=(slug, inputs)=>calculateRecoveredV27X(slug, inputs);
const check=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, `${a} != ${b}`);
test('V27-X: siete motores con referencia e interfaz de entradas',()=>{
 assert.equal(Object.keys(RECOVERED_V27_X).length,7);
 for(const [slug,s] of Object.entries(RECOVERED_V27_X)){
  assert.equal(slug,s.slug); assert.ok(s.source.startsWith('https://'));
  assert.ok(s.inputs.length>0); assert.ok(s.formula.length>15);
 }
});
test('ABIC fórmula y entradas erróneas',()=>{
 check(calc('score-abic-hepatitis-alcoholica',{age:50,bilirubin:5,creatinine:1,inr:1}).value,6.5);
 assert.throws(()=>calc('score-abic-hepatitis-alcoholica',{age:17,bilirubin:5,creatinine:1,inr:1}));
});
test('Glasgow Alcoholic Hepatitis Score rango mínimo y máximo',()=>{
 check(calc('gahs-score-hepatitis-alcoholica',{age:25,wbc:5,urea:3,ptRatio:1,bilirubin:20}).value,5);
 check(calc('gahs-score-hepatitis-alcoholica',{age:80,wbc:20,urea:12,ptRatio:4,bilirubin:500}).value,12);
 assert.throws(()=>calc('gahs-score-hepatitis-alcoholica',{age:80,wbc:20,urea:12,ptRatio:4,bilirubin:NaN}));
});
test('Brecha osmolal: ejemplo sin etanol',()=>{
 check(calc('brecha-osmolar-alcoholes-toxicos',{osm:300,na:140,glu:90,bun:14,ethanol:0}).value,10);
});
test('Brecha osmolal: el etanol altera el cálculo',()=>{
 check(calc('brecha-osmolar-alcoholes-toxicos',{osm:300,na:140,glu:90,bun:14,ethanol:46}).value,0);
});
test('Westley, todos ausentes y caso más grave',()=>{
 check(calc('score-westley-crup-laringitis',{stridor:0,retractions:0,cyanosis:0,conscious:0,air:0}).value,0);
 check(calc('score-westley-crup-laringitis',{stridor:2,retractions:3,cyanosis:5,conscious:5,air:2}).value,17);
 assert.throws(()=>calc('score-westley-crup-laringitis',{stridor:9,retractions:3,cyanosis:5,conscious:5,air:2}));
});
test('Taussig, mínimo, máximo y enteros',()=>{
 check(calc('score-taussig-crup',{color:0,air:0,retract:0,mental:0,stridor:0}).value,0);
 check(calc('score-taussig-crup',{color:3,air:3,retract:3,mental:2,stridor:3}).value,14);
 assert.throws(()=>calc('score-taussig-crup',{color:3,air:2.4,retract:3,mental:2,stridor:3}));
});
test('UCSF tumor único',()=>{
 check(calc('criterios-ucsf-hepatocarcinoma-trasplante',{count:1,largest:6.5,sum:6.5,vascular:0,spread:0}).value,1);
 check(calc('criterios-ucsf-hepatocarcinoma-trasplante',{count:1,largest:7,sum:7,vascular:0,spread:0}).value,0);
});
test('UCSF lesiones múltiples con y sin extensión',()=>{
 check(calc('criterios-ucsf-hepatocarcinoma-trasplante',{count:3,largest:4.5,sum:8,vascular:0,spread:0}).value,1);
 check(calc('criterios-ucsf-hepatocarcinoma-trasplante',{count:3,largest:4.5,sum:8,vascular:1,spread:0}).value,0);
 check(calc('criterios-ucsf-hepatocarcinoma-trasplante',{count:4,largest:3,sum:8,vascular:0,spread:0}).value,0);
});
test('UCSF no admite suma inconsistente',()=>{
 const k={count:1,largest:4,sum:5,vascular:0,spread:0};assert.throws(()=>calc('criterios-ucsf-hepatocarcinoma-trasplante',k));
 assert.throws(()=>calc('criterios-ucsf-hepatocarcinoma-trasplante',{...k,count:2,sum:9}));
});
test('COHb: semivida idealizada y cero tiempo',()=>{
 check(calc('carboxihemoglobina-cinetica-co',{initial:20,minutes:100,halfLife:100}).value,10);
 check(calc('carboxihemoglobina-cinetica-co',{initial:20,minutes:0,halfLife:100}).value,20);
 assert.throws(()=>calc('carboxihemoglobina-cinetica-co',{initial:20,minutes:100,halfLife:0}));
});
test('Cualquier motor debe rechazar datos ausentes',()=>{
 for(const slug of Object.keys(RECOVERED_V27_X)) assert.throws(()=>calc(slug,{}));
});
