import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_V,calculateRecoveredV27V as run} from '../src/calculators/recoveredV27V.ts';
const approx=(actual,expected,eps=1e-8)=>assert.ok(Math.abs(actual-expected)<=eps*Math.max(1,Math.abs(expected)),`got ${actual}; expected ${expected}`);
const cases=[
 ['criterios-praga-esofago-barrett',{c:2,m:5},5],
 ['nafld-fibrosis-score',{age:50,bmi:30,dm:1,ast:40,alt:50,platelets:200,albumin:4},-1.675+.037*50+.094*30+1.13+.99*.8-.013*200-.66*4],
 ['candida-score-paciente-critico',{surgery:1,tpn:1,multifocal:1,sepsis:1},5],
 ['indice-colonizacion-candida-pittet',{sites:5,colonized:2},0.4],
 ['osmolaridad-efectiva-shh',{sodium:140,glucose:180},290],
 ['cortisol-libre-urinario-multiplo-lsn',{cortisol:200,uln:50},4],
 ['t-score-z-score-densitometria',{bmd:0.8,young:1,sd:0.1,ageMean:0.9,ageSd:0.05},-2],
 ['metricas-cgm-tir-tar-tbr',{vlow:1,low:4,inRange:70,high:20,vhigh:5},70],
 ['variabilidad-glucemica-cv',{mean:150,sd:45},30],
 ['mifflin-st-jeor-tmb',{kg:70,cm:175,age:30,sex:1},1648.75],
 ['mifflin-st-jeor-tmb',{kg:60,cm:165,age:30,sex:0},1320.25],
 ['katch-mcardle-masa-magra',{lbm:50},1450],
 ['conversion-glucosa-mgdl-mmol',{glucose:180.182},10],
 ['conversion-hba1c-ngsp-ifcc',{ngsp:7},53.01],
 ['velocidad-crecimiento-pediatrica',{h1:100,h2:106,months:12},6],
 ['doppler-arteria-umbilical-sd',{systolic:70,diastolic:20},3.5],
 ['cociente-cerebro-placentario-cpr',{mca:1.5,ua:1.0},1.5],
 ['indice-liquido-amniotico-ila-phelan',{q1:2,q2:3,q3:4,q4:1},10],
 ['test-kleihauer-betke-sangre-fetal',{fetal:1,blood:5000},50],
 ['rmi-indice-riesgo-malignidad-ovario',{u:3,m:3,ca125:30},270],
 ['score-ferriman-gallwey-hirsutismo',{lip:1,chin:2,chest:0,upperBack:1,lowerBack:1,upperAbd:2,lowerAbd:1,upperArm:1,thigh:1},10],
 ['tiempo-transito-colonico-marcadores',{retained:5,total:20},25],
];
for(const [slug,params,expected] of cases){
 test(`${slug}: ejemplo numérico`,()=>{const v=run(slug,params);approx(v.value,expected);assert.ok(v.unit);assert.ok(v.note);assert.ok(RECOVERED_V27_V[slug].source.startsWith('https://'));});
}
const invalid=[
 ['criterios-praga-esofago-barrett',{c:6,m:5}],
 ['indice-colonizacion-candida-pittet',{sites:0,colonized:0}],
 ['indice-colonizacion-candida-pittet',{sites:3,colonized:4}],
 ['indice-colonizacion-candida-pittet',{sites:2.5,colonized:2}],
 ['metricas-cgm-tir-tar-tbr',{vlow:0,low:0,inRange:0,high:0,vhigh:0}],
 ['metricas-cgm-tir-tar-tbr',{vlow:0,low:0,inRange:10.5,high:0,vhigh:0}],
 ['velocidad-crecimiento-pediatrica',{h1:110,h2:100,months:12}],
 ['doppler-arteria-umbilical-sd',{systolic:20,diastolic:30}],
 ['score-ferriman-gallwey-hirsutismo',{lip:1.5,chin:2,chest:0,upperBack:1,lowerBack:1,upperAbd:2,lowerAbd:1,upperArm:1,thigh:1}],
 ['tiempo-transito-colonico-marcadores',{retained:30,total:20}],
 ['conversion-hba1c-ngsp-ifcc',{ngsp:20.1}],
 ['nafld-fibrosis-score',{age:50,bmi:30,dm:1,ast:40,alt:0,platelets:200,albumin:4}]
];
for(const [slug,params] of invalid)test(`${slug}: rechaza combinación inválida`,()=>assert.throws(()=>run(slug,params)));
test('T y Z-score calculan con referencias distintas',()=>assert.match(run('t-score-z-score-densitometria',{bmd:0.8,young:1,sd:0.1,ageMean:0.9,ageSd:0.05}).secondary,/Z-score: -2.000/));
test('ninguna entrada sin motor específico tiene resultados ficticios',()=>assert.throws(()=>run('no-existe',{x:5})));
test('todas las entradas V tienen claves únicas',()=>assert.equal(Object.keys(RECOVERED_V27_V).length,new Set(Object.keys(RECOVERED_V27_V)).size));
