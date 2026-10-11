import {isolatedTscArgs} from './isolated-tsc-args.mjs';
/** Test 57 V27 recovered engines without needing React/Vite/npm install.
 * tsc transpiles only our three dependency-free modules to a temporary CJS folder.
 */
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {dirname} from 'node:path';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const work=mkdtempSync(join(tmpdir(),'amt-v27-engine-'));
const rel=['src/calculators/expandedV27.ts','src/calculators/recoveredV27B.ts','src/calculators/recoveredV27C.ts','src/calculators/recoveredV27D.ts','src/calculators/recoveredV27E.ts','src/calculators/recoveredV27F.ts','src/calculators/recoveredV27G.ts','src/calculators/recoveredV27H.ts'];
try {
 execFileSync('tsc',isolatedTscArgs(['--target','ES2022','--module','commonjs','--moduleResolution','node','--strict','--skipLibCheck','--outDir',work,...rel]),{cwd:root,stdio:'pipe'});
 writeFileSync(join(work,'package.json'),'{"type":"commonjs"}');
 const require=createRequire(pathToFileURL(join(work,'entry.cjs')));
 const main=require(join(work,'expandedV27.js'));
 const b=require(join(work,'recoveredV27B.js'));
 const c=require(join(work,'recoveredV27C.js'));
 const dmod=require(join(work,'recoveredV27D.js'));
 const emod=require(join(work,'recoveredV27E.js'));
 const fmod=require(join(work,'recoveredV27F.js'));
 const gmod=require(join(work,'recoveredV27G.js'));
 const hmod=require(join(work,'recoveredV27H.js'));
 const specs={...b.RECOVERED_V27_B,...c.RECOVERED_V27_C,...dmod.RECOVERED_V27_D,...emod.RECOVERED_V27_E,...fmod.RECOVERED_V27_F,...gmod.RECOVERED_V27_G,...hmod.RECOVERED_V27_H};
 const fx=(slug,overrides={})=>{
  const def=Object.fromEntries(specs[slug].inputs.map(f=>[f.key, f.options?f.options[0].value:(f.min??0)]));
  return {...def,...overrides};
 };
 let failures=0,passes=0;
 function run(slug,overrides,expected,tolerance=1e-6){
   try {
     assert.ok(specs[slug],`No spec ${slug}`);
     const computed=main.calculateExpanded(slug,fx(slug,overrides));
     assert.ok(Number.isFinite(computed.value));
     assert.ok(Math.abs(computed.value-expected)<=tolerance,`${slug}: expected ${expected}, got ${computed.value}`);
     passes++;
   } catch(e){failures++;console.error('FAIL:',slug,e.message);}
 }
 // Concrete regression fixtures, chosen independently of values returned by engines.
 run('score-aldrete-modificado-pacu',{activity:2,resp:2,circulation:2,conscious:2,oxygen:2},10);
 run('score-padss-cirugia-ambulatoria',{p1:2,p2:2,p3:2,p4:2,p5:2},10);
 run('grados-hipertension-intraabdominal-wsacs',{iap:25},3);
 run('perdida-sanguinea-permisible-abl',{ebv:5000,hbstart:14,hbmin:10},1666.6666667,1e-5);
 run('escala-ecog-performance-status',{ecog:3},3);
 run('escala-karnofsky-kps',{kps:80},80);
 run('score-khorana-trombosis-cancer',{site:2,platelets:350,hb:11,esa:0,wbc:12,bmi:35},5);
 run('score-mgps-inflamacion-cancer',{crp:20,albumin:30},2);
 run('escala-painad-dolor-demencia',{q1:2,q2:2,q3:2,q4:2,q5:2},10);
 run('basfi-funcional-espondilitis',Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),5])),5);
 run('rapid3-artritis-reumatoide',{function:3,pain:4,global:5},12);
 run('audit-c-consumo-alcohol',{frequency:4,quantity:4,binge:4},12);
 run('audit-completo-alcohol-oms',{...Object.fromEntries(Array.from({length:8},(_,i)=>['q'+(i+1),4])),q9:4,q10:4},40);
 run('dosis-carga-mantenimiento-farmacocinetica',{target:10,vd:20,clearance:3,interval:8,bioavail:0.5},400);
 run('semivida-eliminacion-steady-state',{half:2},6.64385618978);
 run('fenitoina-corregida-sheiner-tozer',{measured:10,albumin:2},20);
 run('fenitoina-corregida-uremia-winter-tozer',{measured:10,albumin:2},33.3333333333);
 run('vasoactive-inotrope-score-vis',{dopamine:2,dobutamine:3,epi:0.1,norepi:0.2,milrinone:0.2,vasopressin:0.001},47);
 run('inotrope-score-is',{dopamine:2,dobutamine:3,epi:0.1},15);
 run('cmax-infusion-intravenosa',{rate:10,clearance:2,half:1,tinf:1,interval:2},3.3333333333333);
 run('indice-severidad-insomnio-isi',Object.fromEntries(Array.from({length:7},(_,i)=>['q'+(i+1),4])),28);
 run('escala-frail-cribado-fragilidad',{fatigue:1,resistance:1,ambulation:1,illnesses:5,loss:1},5);
 run('escala-braden-ulceras-presion',{sensation:4,moisture:4,activity:4,mobility:4,nutrition:4,friction:3},23);
 run('escala-norton-ulceras-presion',{q1:4,q2:4,q3:4,q4:4,q5:4},20);
 run('test-tug-riesgo-caidas-geriatria',{seconds:12.5},12.5);
 run('score-scorten-net-sjs',{age:40,malignancy:1,pulse:120,bsa:10,bun:29,glucose:251,hco3:19},7);
 run('regla-nueves-wallace-quemados',{head:9,anterior:18,posterior:18,armleft:9,armright:9,legleft:18,legright:18,perineum:1},100);
 run('regla-palma-mano-quemaduras',{palms:5},5);
 run('score-nose-obstruccion-nasal',{q1:4,q2:4,q3:4,q4:4,q5:4},100);
 run('conversor-agudeza-visual-snellen-logmar',{num:20,den:200},1);
 run('conversion-dimero-d-feu-ddu',{feu:500},250);
 run('intervalos-confianza-wilson-pruebas-diagnosticas',{events:50,total:100},50);
 run('tamano-muestra-dos-medias-independientes',{sigma:10,delta:5,alpha:1.96,power:0.841621},63);
 run('tamano-muestra-dos-proporciones',{p1:40,p2:20,alpha:1.96,power:0.841621},82);
 run('superficie-corporal-boyd',{kg:70,cm:170},1.89,0.06);
 run('exceso-base-estandar-sbe',{ph:7.4,hco3:24.4},0);
 run('circunferencia-pantorrilla-sarcopenia',{calf:33},33);
 run('auc-trapezoidal-farmacocinetica',{t0:0,t1:2,c0:5,c1:3},8);
 run('metodo-cam-delirium',{onset:1,inattention:1,disorganized:0,consciousness:1},1);
 run('test-4at-delirium-geriatria',{alert:4,orientation:2,attention:2,acute:4},12);
 run('fenotipo-fragilidad-fried',{loss:1,weak:1,slow:1,exhaust:1,lowactivity:1},5);
 run('indice-katz-actividades-basicas',{bath:1,dress:1,toilet:1,transfer:1,continence:1,feeding:1},6);
 run('escala-lawton-brody-aivd',{phone:1,shopping:1,food:1,house:1,laundry:1,travel:1,meds:1,money:1},8);
 run('bateria-sppb-rendimiento-fisico',{balance:4,walk:4,chair:4},12);
 run('palliative-performance-scale-pps',{pps:70},70);
 run('brief-pain-inventory-bpi',{...Object.fromEntries(Array.from({length:4},(_,i)=>['p'+(i+1),8])),...Object.fromEntries(Array.from({length:7},(_,i)=>['i'+(i+1),5]))},8);
 run('scorad-dermatitis-atopica',{extent:100,itch:10,sleep:10,...Object.fromEntries(Array.from({length:6},(_,i)=>['s'+(i+1),3]))},103);
 run('score-pasi-psoriasis',{...Object.fromEntries(['h','u','t','l'].flatMap(k=>[[k+'a',6],[k+'e',4],[k+'i',4],[k+'s',4]]))},72);
 run('easi-score-eczema-atopico',{group:1,...Object.fromEntries(['h','u','t','l'].flatMap(k=>[[k+'a',6],[k+'e',3],[k+'d',3],[k+'x',3],[k+'l',3]]))},72);
 run('score-wells-tvp-dimero-d-ajustado',{age:60,cancer:1,paralysis:1,bedrest:1,tender:1,wholeleg:1,calf:1,pitting:1,collateral:1,history:1,alternative:1},7);
 run('area-bajo-curva-roc-c-statistic',{x1:0.25,y1:0.5,x2:0.5,y2:0.75,x3:0.75,y3:0.9},0.6625);
 run('metodo-rosendaal-ttr-anticoagulacion',{t0:0,t1:10,t2:20,t3:30,v0:2,v1:2,v2:3,v3:3,low:2,high:3},100);
 run('upper-lip-bite-test-ulbt',{class:3},3);
 run('clasificacion-heridas-quirurgicas-cdc',{class:4},4);
 run('margenes-quirurgicos-r0-r1-r2',{class:2},2);
 run('clasificacion-clavien-dindo-complicaciones',{grade:7},7);
 run('score-hinchey-diverticulitis',{grade:4},4);
 // Criteria of classification and ordinal grades added in V27-D.
 run('criterios-sjogren-primario-2016',{entry:1,excluded:0,biopsy:1,ssa:1,ocular:1,schirmer:1,saliva:1},9);
 run('criterios-esclerodermia-esclerosis-sistemica',{proximal:0,fingers:4,tips:3,tel:1,nailfold:1,lung:1,raynaud:1,antibody:1},19);
 run('asdas-pcr-espondiloartritis',{back:0,global:0,peripheral:0,stiffness:0,crp:0},0);
 run('criterios-caspar-artritis-psoriasica',{entry:1,psoriasis:2,nails:1,rfn:1,dactylitis:1,bone:1},6);
 run('criterios-icbd-enfermedad-behcet',{ocular:1,oral:1,genital:1,skin:1,neuro:1,vascular:1,pathergy:1},10);
 run('palliative-prognostic-index-ppi',{pps:4,oral:2.5,edema:1,dyspnea:1,delirium:1},15);
 run('esas-r-sintomas-paliativos',Object.fromEntries(Array.from({length:9},(_,i)=>['q'+(i+1),10])),90);
 run('escala-mucositis-oral-oms',{grade:4},4);
 run('clinical-frailty-scale-rockwood-cfs',{grade:9},9);
 run('clasificacion-hurley-hidradenitis-supurativa',{grade:3},3);
 run('fototipos-fitzpatrick-piel',{grade:6},6);
 run('clasificacion-wagner-pie-diabetico',{grade:5},5);
 run('clasificacion-texas-pie-diabetico',{grade:3,infection:1,ischemia:1},3);
 run('clasificacion-hipertrofia-amigdalina-brodsky',{grade:4},4);
 run('escala-house-brackmann-paralisis-facial',{grade:6},6);
 run('clasificacion-gustilo-anderson-fracturas',{grade:5},5);
 run('clasificacion-garden-fractura-cadera',{grade:4},4);
 run('clasificacion-danis-weber-tobillo',{grade:3},3);
 run('clasificacion-salter-harris-fisis',{grade:5},5);
 run('escala-actividad-tegner',{level:10},10);
 run('diferencia-iones-fuertes-sida-stewart',{na:140,k:4,ca:1.2,mg:0.8,cl:105,lac:1},40);
 // V27-E: numeric published scores and bedside decision rules.
 run('score-imdc-heng-cancer-renal',{kps:70,months:6,hb:1,calcium:1,neut:1,platelets:1},6);
 run('score-motzer-mskcc-cancer-renal',{kps:70,months:6,hb:1,ldh:1,calcium:1},5);
 run('escala-cows-abstinencia-opiaceos',{pulse:4,sweat:4,restless:5,pupils:5,aches:4,runny:4,gi:5,tremor:4,yawn:4,anxiety:4,goose:5},48);
 run('escala-ciwa-ar-abstinencia-alcohol',Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),i===9?4:7])),67);
 run('mna-sf-cribado-nutricional',{intake:2,weightloss:3,mobility:2,stress:2,neuro:2,bmi:24},14);
 run('criterios-hunter-sindrome-serotoninergico',{exposure:1,spontaneous:1,inducible:0,ocular:0,agitated:0,sweat:0,tremor:0,hyperreflexia:0,hypertonia:0,temp:37},1);
 run('score-push-cicatrizacion-ulceras',{area:25,exudate:3,tissue:4},17);
 run('mess-score-salvamento-extremidad',{energy:4,ischemia:3,prolonged:1,shock:2,age:60},14);
 run('cam-icu-delirium-uci',{rass:1,acute:1,inattention:1,altered:1,disorganized:0},1);
 run('escala-yesavage-depresion-geriatrica',Object.fromEntries(Array.from({length:15},(_,i)=>['q'+(i+1),1])),15);
 // V27-F: source-defined arithmetic of item/domain scores; external questionnaire wording is not copied.
 run('criterios-acr-eular-artritis-reumatoide',{synovitis:1,other:0,joints:5,serology:3,phase:1,duration:1},10);
 run('escala-tinetti-marcha-equilibrio',{balance:16,gait:12},28);
 run('harris-hip-score-cadera',{pain:44,function:47,rom:5,deformity:4},100);
 run('score-constant-murley-hombro',{pain:15,adl:20,rom:40,strength:25},100);
 run('ases-score-hombro',{pain:0,...Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),3]))},100);
 run('score-rowe-inestabilidad-hombro',{stability:50,motion:20,function:30},100);
 run('score-merle-daubigne-cadera',{pain:6,mobility:6,gait:6},18);
 run('snot-22-rinosinusitis-cronica',Object.fromEntries(Array.from({length:22},(_,i)=>['q'+(i+1),5])),110);
 run('quickdash-miembro-superior',Object.fromEntries(Array.from({length:11},(_,i)=>['q'+(i+1),5])),100);
 run('score-dash-miembro-superior',Object.fromEntries(Array.from({length:30},(_,i)=>['q'+(i+1),5])),100);
 run('dlqi-calidad-vida-dermatologia',Object.fromEntries(Array.from({length:10},(_,i)=>['q'+(i+1),3])),30);
 run('oxford-knee-score-rodilla',Object.fromEntries(Array.from({length:12},(_,i)=>['q'+(i+1),4])),48);
 run('escala-lysholm-rodilla',{limp:5,support:5,locking:15,instability:25,pain:25,swelling:10,stairs:10,squat:5},100);
 run('cuestionario-prisma-7-fragilidad',Object.fromEntries(Array.from({length:7},(_,i)=>['q'+(i+1),1])),7);
 run('clasificacion-schatzker-meseta-tibial',{grade:6},6);
 run('clasificacion-hawkins-astragalo',{grade:4},4);
 run('clasificacion-neer-humero-proximal',{parts:4},4);
 // V27-G: guideline criteria; grades 0=no criteria, 1=suspicion/positive, 2=definite for Tokyo.
 run('criterios-tokio-colecistitis-aguda',{murphy:1,systemic:1,imaging:1},2);
 run('criterios-tokio-colangitis-aguda',{inflammation:1,cholestasis:1,imaging:0},1);
 run('criterios-asas-espondiloartritis-axial',{onset:35,duration:6,imaging:1,hla:0,features:1},1);
 run('criterios-acr-2010-fibromialgia',{wpi:8,ss:6,regions:4,months:4},1);
 run('criterios-recist-1-1-tumores-solidos',{baseline:100,nadir:60,current:75,newlesion:0},2);
 // V27-H: cognitive/oncologic questionnaires, classic CCI with hierarchy.
 run('escala-abbey-dolor-demencia',{vocal:3,face:3,body:3,behavior:3,physio:3,physical:3},18);
 run('escala-sows-subjetiva-opiaceos',Object.fromEntries(Array.from({length:16},(_,i)=>['q'+(i+1),4])),64);
 run('cuestionario-g8-oncologia-geriatrica',{intake:2,weight:3,mobility:2,neuro:2,bmi:25,meds:1,health:2,age:72},17);
 run('indice-comorbilidad-charlson-edad',{age:72,mi:1,chf:1,pvd:0,cvd:0,dementia:0,lung:0,rheum:0,ulcer:0,liverMild:1,dm:1,hemi:0,kidney:0,dmComp:1,tumor:1,leukemia:0,lymphoma:0,liverSevere:1,metastases:1,aids:0},16);
 // Invalid values: missing inputs, unsupported selection, physically impossible time and clinical ranges.
 for(const [slug,data] of [
  ['intervalos-confianza-wilson-pruebas-diagnosticas',{events:101,total:100}],
  ['cmax-infusion-intravenosa',{tinf:5,interval:2}],
  ['tamano-muestra-dos-proporciones',{p1:40,p2:40}],
  ['metodo-rosendaal-ttr-anticoagulacion',{t0:0,t1:10,t2:9,t3:30}],
  ['perdida-sanguinea-permisible-abl',{hbstart:10,hbmin:11}],
  ['area-bajo-curva-roc-c-statistic',{x1:0.7,x2:0.4}],
  ['criterios-sjogren-primario-2016',{entry:0,excluded:0}],
  ['criterios-caspar-artritis-psoriasica',{entry:0}],
  ['cam-icu-delirium-uci',{rass:0}],
  ['escala-cows-abstinencia-opiaceos',{pulse:3}],
  ['criterios-acr-eular-artritis-reumatoide',{synovitis:0,other:0}],
  ['quickdash-miembro-superior',{q1:6}],
  ['clasificacion-schatzker-meseta-tibial',{grade:7}],
  ['criterios-asas-espondiloartritis-axial',{onset:45}],
  ['criterios-recist-1-1-tumores-solidos',{baseline:20,nadir:30}],
  ['escala-abbey-dolor-demencia',{vocal:4}]
 ]){
   try{assert.throws(()=>main.calculateExpanded(slug,fx(slug,data)));passes++;}
   catch(e){failures++;console.error('FAIL invalid',slug,e.message)}
 }
 // All 57 engines require every defined input; no hidden default that fabricates patient data.
 for(const slug of Object.keys(specs)){
  const data=fx(slug),field=specs[slug].inputs[0];delete data[field.key];
  try{assert.throws(()=>main.calculateExpanded(slug,data));passes++;}
  catch(e){failures++;console.error('FAIL no input',slug,e.message)}
 }
 assert.equal(Object.keys(specs).length,114,'New recovered engines need reference fixture coverage');
 console.log(JSON.stringify({engines:114,fixtureTests:114,passes,failures}));
 if(failures)process.exitCode=1;
}finally{rmSync(work,{force:true,recursive:true});}
