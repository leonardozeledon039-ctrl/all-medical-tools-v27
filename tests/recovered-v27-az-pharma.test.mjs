import {isolatedTscCommand,isolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=mkdtempSync(join(tmpdir(),'amt-pharma-'));
execFileSync(...isolatedTscCommand(isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir',dir,'src/calculators/expandedV27.ts'])),{timeout:60000});
writeFileSync(join(dir,'package.json'),'{'+'"type":"commonjs"'+'}');
const {EXPANDED_V27,calculateExpanded:run}=createRequire(join(dir,'entry.cjs'))(join(dir,'expandedV27.js'));
process.on('exit',()=>rmSync(dir,{recursive:true,force:true}));
const names=[
 'dosificacion-daptomicina-renal','aciclovir-dosificacion-encefalitis','volumen-transfusion-hematies-pediatrico',
 'dosis-total-diaria-insulina-basal-bolo','ratio-insulina-carbohidratos-icr','factor-sensibilidad-insulina-isf',
 'bolo-corrector-insulina','acido-folico-preconcepcional-dosis','bolo-liquidos-urgencias-pediatrico',
 'naloxona-sobredosis-opiaceos','hidroxocobalamina-intoxicacion-cianuro','reversion-dabigatran-idarucizumab',
 'fomepizol-intoxicacion-alcoholes','levotiroxina-embarazo-ajuste',
 'dosis-n-acetilcisteina-paracetamol','reversion-warfarina-4f-pcc'
];
const data={
 [names[0]]:{adult:1,confirmed:1,weight:70,crcl:30,indication:4,noDialysis:1},
 [names[1]]:{adult:1,confirmed:1,weight:70,crcl:50,nonObese:1,noDialysis:1},
 [names[2]]:{confirmed:1,weight:10,hbCurrent:60,hbTarget:80,nonNeonate:1},
 [names[3]]:{confirmed:1,tdd:60,basalPct:50},
 [names[4]]:{confirmed:1,tdd:50,rapid:1},
 [names[5]]:{confirmed:1,tdd:60,rapid:1},
 [names[6]]:{confirmed:1,current:220,target:120,isf:40,noActive:1},
 [names[7]]:{confirmed:1,lowRisk:1,unit:0},
 [names[8]]:{confirmed:1,weight:12,ordered:10,assessed:1},
 [names[9]]:{suspicion:1,device:1,emergency:1,sprays:2},
 [names[10]]:{adult:1,confirmed:1,kit:1,vials:1},
 [names[11]]:{adult:1,confirmed:1,dabigatran:1,urgency:1,vials:2},
 [names[12]]:{adult:1,confirmed:1,weight:70,noDialysis:1,phase:1},
 [names[13]]:{confirmed:1,already:1,pregnancy:1,daily:100,increase:20},
 [names[14]]:{adult:1,confirmed:1,weight:70,threeBag:1,bag:1},
 [names[15]]:{adult:1,confirmed:1,vka:1,emergency:1,vitk:1,noHit:1,noRecentThrombosis:1,weight:80,inr:5}
};
const calc=(s,override={})=>run(s,{...data[s],...override});
test('16 motores farmacológicos registrados y documentados',()=>{
 for(const slug of names){const f=EXPANDED_V27[slug];assert.ok(f,slug);assert.match(f.source,/^https:\/\//);assert.ok(f.note.length>180,slug);assert.ok(Number.isFinite(calc(slug).value));}
});
test('Daptomicina: punto de corte CLcr 30 y dos indicaciones específicas',()=>{
 assert.equal(calc(names[0]).value,280);assert.match(calc(names[0]).secondary,/24 horas/);
 assert.match(calc(names[0],{crcl:29.99}).secondary,/48 horas/);
 assert.equal(calc(names[0],{indication:6}).value,420);
 assert.throws(()=>calc(names[0],{noDialysis:0}));
});
test('Aciclovir: fronteras renales explícitas, 10 y 25 y 50',()=>{
 assert.deepEqual([9,11,25,26,51].map(crcl=>calc(names[1],{crcl}).value),[350,700,700,700,700]);
 assert.match(calc(names[1],{crcl:10}).secondary,/24 horas/);
 assert.match(calc(names[1],{crcl:26}).secondary,/12 horas/);
 assert.match(calc(names[1],{crcl:51}).secondary,/8 horas/);
 assert.throws(()=>calc(names[1],{nonObese:0}));
});
test('RCH hematíes pediátricos: ejemplo publicado 10 kg con incremento 20 g/L',()=>{
 assert.equal(calc(names[2]).value,100);
 assert.throws(()=>calc(names[2],{hbTarget:81}));
 assert.throws(()=>calc(names[2],{hbTarget:59}));
 assert.throws(()=>calc(names[2],{weight:20}));
});
test('Insulina: distribución preexistente, regla 500, regla 1800 y corrección condicionada',()=>{
 assert.equal(calc(names[3]).value,30);
 assert.match(calc(names[3]).secondary,/30.00 U\/día/);
 assert.equal(calc(names[4]).value,10);
 assert.equal(calc(names[5]).value,30);
 assert.equal(calc(names[6]).value,2.5);
 assert.equal(calc(names[6],{current:100}).value,0);
 assert.throws(()=>calc(names[6],{noActive:0}));
});
test('Fólico: conversión unidades coherente y negativa de alta dosis',()=>{
 assert.equal(calc(names[7]).value,400);assert.equal(calc(names[7]).unit,'µg/día');
 assert.equal(calc(names[7],{unit:1}).value,0.4);assert.equal(calc(names[7],{unit:1}).unit,'mg/día');
 assert.throws(()=>calc(names[7],{lowRisk:0}));
});
test('Fluidos: volumen prescrito, no orden automática',()=>{
 assert.equal(calc(names[8]).value,120);assert.throws(()=>calc(names[8],{assessed:0}));
});
test('Antídotos: inventario de naloxona, hidroxocobalamina e idarucizumab',()=>{
 assert.equal(calc(names[9]).value,8);assert.match(calc(names[9]).secondary,/UN dispositivo/);
 assert.equal(calc(names[10]).value,5);
 assert.equal(calc(names[11]).value,5);
 assert.match(calc(names[11],{vials:1}).secondary,/INCOMPLETO/);
 assert.throws(()=>calc(names[11],{dabigatran:0}));
});
test('Fomepizol: fases de la ficha, y diálisis excluida',()=>{
 assert.equal(calc(names[12],{phase:0}).value,1050);
 assert.equal(calc(names[12],{phase:1}).value,700);
 assert.equal(calc(names[12],{phase:2}).value,1050);
 assert.throws(()=>calc(names[12],{noDialysis:0}));
});
test('Seguridad: NaN/Infinity, campo ausente, selector no válido y límites de cada motor',()=>{
 for(const slug of names){const f=EXPANDED_V27[slug],good=data[slug];
  for(const x of f.inputs){const copy={...good};delete copy[x.key];assert.throws(()=>run(slug,copy),slug+':missing '+x.key);
   for(const bad of [NaN,Infinity,-Infinity])assert.throws(()=>calc(slug,{[x.key]:bad}),slug+':nonfinite '+x.key);
   if(x.options){assert.throws(()=>calc(slug,{[x.key]:-888}),slug+':selector '+x.key);}
   else {assert.throws(()=>calc(slug,{[x.key]:x.min-1}),slug+':min '+x.key);assert.throws(()=>calc(slug,{[x.key]:x.max+1}),slug+':max '+x.key);}
  }
 }
});
test('Levotiroxina gestación: estrategia del 20–30% o 9/7, no iniciar ni prescribir',()=>{
 const s='levotiroxina-embarazo-ajuste',b={confirmed:1,already:1,pregnancy:1,daily:100,increase:20};
 assert.equal(run(s,b).value,120);
 assert.equal(run(s,{...b,increase:30}).value,130);
 assert.ok(Math.abs(run(s,{...b,increase:29}).value-900/7)<1e-10);
 assert.throws(()=>run(s,{...b,pregnancy:0}));
});
test('NAC: 3 bolsas según etiqueta, regla de peso máximo 100kg',()=>{
 const s='dosis-n-acetilcisteina-paracetamol',b={adult:1,confirmed:1,weight:70,threeBag:1,bag:1};
 assert.equal(run(s,b).value,10500);
 assert.equal(run(s,{...b,bag:2}).value,3500);
 assert.equal(run(s,{...b,bag:3}).value,7000);
 assert.equal(run(s,{...b,weight:130}).value,15000);
 assert.throws(()=>run(s,{...b,threeBag:0}));
 assert.throws(()=>run(s,{...b,bag:4}));
});
test('KCENTRA: INR exactos, peso tope 100kg, contraindicaciones',()=>{
 const s='reversion-warfarina-4f-pcc',b={adult:1,confirmed:1,vka:1,emergency:1,vitk:1,noHit:1,noRecentThrombosis:1,weight:80,inr:5};
 assert.equal(run(s,b).value,2800);
 assert.equal(run(s,{...b,inr:2}).value,2000);
 assert.equal(run(s,{...b,inr:3.99}).value,2000);
 assert.equal(run(s,{...b,inr:4}).value,2800);
 assert.equal(run(s,{...b,inr:6}).value,2800);
 assert.equal(run(s,{...b,inr:6.01}).value,4000);
 assert.equal(run(s,{...b,inr:7,weight:150}).value,5000);
 assert.throws(()=>run(s,{...b,inr:1.99}));
 assert.throws(()=>run(s,{...b,noHit:0}));
});
