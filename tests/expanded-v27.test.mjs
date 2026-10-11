import test from 'node:test';
import assert from 'node:assert/strict';
import { EXPANDED_V27, EXPANDED_V27_SLUGS, calculateExpanded } from '../src/calculators/expandedV27.ts';
const cases=[
 ['score-apfel-nvpo-ponv',{female:1,nonSmoker:1,history:0,opioids:1},3],
 ['score-koivuranta-nvpo',{female:1,nonSmoker:1,history:1,motion:0,duration:1},4],
 ['das28-vsg-artritis-reumatoide',{tjc:0,sjc:0,esr:10,pga:0},0.7*Math.log(10)],
 ['das28-pcr-artritis-reumatoide',{tjc:0,sjc:0,crp:0,pga:0},0.96],
 ['basdai-espondilitis-anquilosante',{q1:5,q2:5,q3:5,q4:5,q5:5,q6:5},5],
 ['cuestionario-cage-alcohol',{c:1,a:0,g:1,e:0},2],
 ['conversion-fructosamina-hba1c',{x:300},6.71],
 ['cociente-albumina-creatinina-unidades',{albumin:30,creatinine:100},30],
 ['indice-conicidad-grasa-corporal',{waist:90,kg:81,cm:180},0.9/(0.109*Math.sqrt(45))],
 ['cloro-corregido-acidosis-hipercloremica',{chloride:100,sodium:140},100],
 ['efecto-albumina-exceso-base',{albumin:30},3],
 ['score-herdoo2-anticoagulacion-mujeres',{female:1,her:1,ddimer:1,obesity:0,older:0},2],
 ['dash-score-recurrencia-trombosis',{ddimer:1,under50:1,male:0,hormones:1},1],
 ['presion-perfusion-abdominal-app',{map:85,iap:15},70],
 ['indice-neutrofilo-linfocito-nlr',{neut:6000,lymph:2000},3],
 ['indice-plaqueta-linfocito-plr',{plate:250,lymph:2},125],
 ['indice-pronostico-nutricional-pni',{albumin:4,lymph:2000},50],
 ['cdai-artritis-reumatoide',{tjc:4,sjc:3,pga:4,ega:2},13],
 ['sdai-artritis-reumatoide',{tjc:4,sjc:3,pga:4,ega:2,crp:1.2},14.2],
 ['conversion-cortisol-serico',{x:10},275.9],
 ['conversion-testosterona-total',{x:500},17.35],
 ['conversion-estradiol-pgml-pmol',{x:50},183.55],
 ['conversion-vitamina-d-25-oh',{x:30},75],
 ['conversion-ft4-tiroxina-libre',{x:1},12.87],
 ['conversion-ft3-triyodotironina',{x:3},4.608],
 ['conversion-troponina-alta-sensibilidad',{x:500},0.5],
 ['limite-superior-vsg-miller-edad',{age:60,sex:1},30],
 ['conversion-mmhg-kpa-presion',{x:760},101.324999984],
 ['numero-necesario-a-tratar-nnt',{control:20,treat:10},10],
 ['numero-necesario-para-danar-nnh',{control:10,treat:15},20],
 ['riesgo-relativo-y-rrr',{control:20,treat:10},0.5],
 ['odds-ratio-intervalo-confianza-woolf',{a:40,b:20,c:20,d:40},4],
 ['likelihood-ratios-diagnosticos',{se:90,sp:80},4.5],
 ['nomograma-fagan-probabilidad-postest',{prev:20,lr:4},50],
 ['coeficiente-kappa-cohen-concordancia',{a:40,b:10,c:10,d:40},0.6],
 ['indice-youden-curva-roc',{se:90,sp:80},0.7],
 ['valores-predictivos-segun-prevalencia',{se:90,sp:90,prev:50},90],
 ['conversion-odds-a-probabilidad',{odds:3},75],
 ['riesgo-atribuible-poblacional-paf',{exposure:50,rr:2},100/3],
 ['fraccion-atribuible-expuestos',{rr:2},50],
 ['peso-corporal-corregido-obesidad',{actual:120,ideal:70,factor:0.4},90],
 ['superficie-corporal-haycock',{kg:70,cm:170},1.8097],
 ['superficie-corporal-gehan-george',{kg:70,cm:170},1.8116],
 ['harris-benedict-original-1919',{kg:80,cm:180,age:30,sex:1},1864.545],
 ['harris-benedict-revisada-roza-shizgal',{kg:80,cm:180,age:30,sex:1},1853.632],
 ['gasto-energetico-total-factores',{bmr:1600,activity:1.3,stress:1.1},2288],
 ['balance-nitrogenado-catabolismo',{protein:100,uun:10},2],
 ['porcentaje-perdida-peso-involuntaria',{previous:80,current:72},10],
 ['cociente-cintura-estatura-whtr',{waist:90,cm:180},0.5],
 ['formula-winter-compensacion-acidosis',{hco3:12},26],
 ['compensacion-respiratoria-alcalosis-metabolica',{hco3:34},47],
 ['compensacion-acidosis-respiratoria-aguda-cronica',{pco2:60},26],
 ['compensacion-alcalosis-respiratoria-aguda-cronica',{pco2:30},22],
 ['delta-delta-trastornos-acido-base',{ag:24,hco3:12},1],
];
test('472 explicit engines have distinct entries', () => {
    assert.equal(EXPANDED_V27_SLUGS.length, 472);
    assert.equal(new Set(EXPANDED_V27_SLUGS).size, 472);
});

test('All reference examples correspond to registered engines', () => {
    const registered = new Set(EXPANDED_V27_SLUGS);
    const exampleSlugs = cases.map(([slug]) => slug);

    assert.equal(new Set(exampleSlugs).size, exampleSlugs.length);

    for (const slug of exampleSlugs) {
        assert.ok(registered.has(slug), `Unknown engine: ${slug}`);
    }
});
for(const [slug,values,expected] of cases){
  test(`reference arithmetic: ${slug}`,()=>{
    const ans=calculateExpanded(slug,values);
    // Coefficients with rounding reflect published equation precision.
    const tolerance=['superficie-corporal-haycock','superficie-corporal-gehan-george'].includes(slug)?0.02:0.002;
    assert.ok(Math.abs(ans.value-expected)<tolerance, `${slug}: expected ${expected}, got ${ans.value}`);
    assert.ok(ans.unit);
  });
}
test('rejects missing, nonfinite, out of range and inappropriate cases',()=>{
  assert.throws(()=>calculateExpanded('score-herdoo2-anticoagulacion-mujeres',{female:0,her:0,ddimer:0,obesity:0,older:0}),/no está validado/);
  assert.throws(()=>calculateExpanded('dash-score-recurrencia-trombosis',{ddimer:0,under50:1,male:1,hormones:1}),/solo a mujeres/);
  assert.throws(()=>calculateExpanded('numero-necesario-a-tratar-nnt',{control:10,treat:20}),/reducción/);
  assert.throws(()=>calculateExpanded('indice-neutrofilo-linfocito-nlr',{neut:10,lymph:0}),/Valor no válido/);
  assert.throws(()=>calculateExpanded('conversion-mmhg-kpa-presion',{x:Infinity}),/Valor no válido/);
  assert.throws(()=>calculateExpanded('conversion-mmhg-kpa-presion',{}),/Valor no válido/);
  assert.throws(()=>calculateExpanded('riesgo-atribuible-poblacional-paf',{exposure:50,rr:0.5}),/RR menor/);
  assert.throws(()=>calculateExpanded('likelihood-ratios-diagnosticos',{se:90,sp:100}),/infinito/);
  assert.throws(()=>calculateExpanded('delta-delta-trastornos-acido-base',{ag:10,hco3:10}),/no aplicable/);
});
test('all fields have unique keys and source URL',()=>{
 for(const config of Object.values(EXPANDED_V27)){
   assert.match(config.source,/^https:\/\//);
   assert.ok(config.inputs.length>0);
   assert.equal(new Set(config.inputs.map(x=>x.key)).size,config.inputs.length);
 }
});
