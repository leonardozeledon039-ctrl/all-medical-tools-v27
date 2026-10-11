import test from 'node:test';
import assert from 'node:assert/strict';
import {RECOVERED_V27_W,calculateRecoveredV27W as run} from '../src/calculators/recoveredV27W.ts';
const examples=[
 ['score-pas-apendicitis-pediatrica',{migration:1,anorexia:1,nv:1,fever:1,leuko:1,neutro:1,rlt:1,hopping:1},10],
 ['criterios-centor-mcisaac',{age:11,fever:1,absence:1,node:1,tonsil:1},5],
 ['criterios-centor-mcisaac',{age:55,fever:1,absence:1,node:0,tonsil:1},2],
 ['feverpain-score-faringitis',{fever:1,purulent:0,rapid:1,inflamed:1,nocough:1},4],
 ['score-oesil-sincope',{age:70,cvd:1,noProdrome:1,ecg:0},3],
 ['regla-san-francisco-sincope-sfsr',{chf:1,hct:1,ecg:0,sob:0,lowBP:1},3],
 ['mayo-score-colitis-ulcerosa',{stool:2,blood:2,physician:1,endoscopy:2},7],
 ['mayo-parcial-no-invasivo',{stool:2,blood:2,physician:1},5],
 ['indice-harvey-bradshaw-hbi-crohn',{wellbeing:1,pain:2,liquid:5,mass:1,comp:2},11],
 ['score-dipss-mielofibrosis',{age:68,hb:9.4,wbc:32,blasts:1.3,symptoms:1},6],
 ['score-dipss-mielofibrosis',{age:60,hb:14,wbc:8,blasts:0,symptoms:0},0],
 ['score-ips-hasenclever-hodgkin',{age:55,male:1,hb:9,albumin:3,wbc:16000,lymph:500,stage:1},7],
 ['flipi-score-linfoma-folicular',{age:65,advanced:1,hb:11,nodes:5,ldh:1},5],
 ['ipi-score-linfoma-dlbcl',{age:65,ldh:1,advanced:1,ecog:1,extra:1},5],
 ['r-ipi-linfoma-difuso-rituximab',{age:35,ldh:0,advanced:0,ecog:0,extra:0},0],
 ['score-aspects-tac-ictus',{caudate:0,lentiform:0,insular:1,capsule:0,m1:1,m2:0,m3:0,m4:0,m5:0,m6:0},8],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:15,motor:0},1],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:14,motor:1},3],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:11,motor:0},4],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:5,motor:1},5],
 ['perfil-biofisico-manning-bpp',{breathing:1,movement:1,tone:1,fluid:1,nst:1},10],
 ['perfil-biofisico-modificado',{nst:1,fluid:0},1],
 ['criterios-iadpsg-diabetes-gestacional',{fast:92,one:170,two:140},1],
 ['criterios-iadpsg-diabetes-gestacional',{fast:90,one:175,two:150},0],
 ['criterios-carpenter-coustan-diabetes',{fast:95,one:180,two:140,three:130},2],
];
for(const [slug,d,expected] of examples)test(`${slug}: regresión conocida`,()=>{
 assert.equal(run(slug,d).value,expected);assert.ok(RECOVERED_V27_W[slug].source.startsWith('https://'));
});
const invalid=[
 ['score-pas-apendicitis-pediatrica',{migration:1,anorexia:1,nv:1,fever:1,leuko:1,neutro:1,rlt:2,hopping:1}],
 ['score-ips-hasenclever-hodgkin',{age:55,male:1,hb:9,albumin:3,wbc:100,lymph:150,stage:1}],
 ['score-aspects-tac-ictus',{caudate:0,lentiform:0,insular:1,capsule:0,m1:1,m2:0,m3:0,m4:0,m5:0,m6:2}],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:15,motor:1}],
 ['escala-wfns-hemorragia-subaracnoidea',{gcs:14.5,motor:0}],
 ['criterios-iadpsg-diabetes-gestacional',{fast:0,one:160,two:140}],
];
for(const [slug,d] of invalid)test(`${slug}: entradas anómalas bloqueadas`,()=>assert.throws(()=>run(slug,d)));
test('motor desconocido no admite cálculo genérico',()=>assert.throws(()=>run('none',{value:1})));
test('19 módulos específicos, sin colisiones',()=>assert.equal(Object.keys(RECOVERED_V27_W).length,19));
