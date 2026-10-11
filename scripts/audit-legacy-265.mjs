/** Traceable static audit of the 265 non-V27 routes. Not clinical verification. */
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let ts;try{ts=require('typescript');}catch{ts=require(join(require('node:child_process').execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'));}
const root=resolve(process.cwd());
const src=join(root,'src/components/CalculatorRenderer.tsx');
const source=readFileSync(src,'utf8');
const tree=ts.createSourceFile(src,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const all=JSON.parse(readFileSync(join(root,'reports/v27-routing-all.json'),'utf8'));
const legacy=all.filter(x=>x.routeType==='specific-react-component');
if(legacy.length!==265)throw Error(`Expected 265 legacy routes, got ${legacy.length}`);
const imports=new Map();
for(const st of tree.statements){
 if(!ts.isImportDeclaration(st) || !st.importClause?.namedBindings || !ts.isNamedImports(st.importClause.namedBindings))continue;
 const target=st.moduleSpecifier.text;
 for(const item of st.importClause.namedBindings.elements)imports.set(item.name.text,{module:target,exportName:item.propertyName?.text||item.name.text});
}
const compare=(lhs,rhs,tool)=>{
 if(!ts.isIdentifier(lhs) && !ts.isPropertyAccessExpression(lhs)) return null;
 const key=lhs.getText(tree);if(key!=='cid'&&key!=='tslug'&&key!=='tool.id')return null;
 if(!ts.isStringLiteral(rhs))return null;
 const actual=key==='cid'?tool.componentId||'':key==='tslug'?tool.slug:tool.id;
 return actual===rhs.text;
};
const evalExpr=(expr,tool)=>{
 if(ts.isParenthesizedExpression(expr))return evalExpr(expr.expression,tool);
 if(ts.isBinaryExpression(expr)){
 const op=expr.operatorToken.kind;
 if(op===ts.SyntaxKind.BarBarToken) return evalExpr(expr.left,tool)||evalExpr(expr.right,tool);
 if(op===ts.SyntaxKind.AmpersandAmpersandToken)return evalExpr(expr.left,tool)&&evalExpr(expr.right,tool);
 if(op===ts.SyntaxKind.EqualsEqualsEqualsToken||op===ts.SyntaxKind.EqualsEqualsToken)return compare(expr.left,expr.right,tool)??compare(expr.right,expr.left,tool)??false;
 }
 return false;
};
const returnsJSX=(node)=>{
 if(!node)return null;
 if(ts.isReturnStatement(node)) {
  let e=node.expression;if(e&&ts.isParenthesizedExpression(e))e=e.expression;
  if(e&&(ts.isJsxSelfClosingElement(e)||ts.isJsxElement(e)))return e.tagName?.getText(tree)||e.openingElement?.tagName.getText(tree);
 }
 if(ts.isBlock(node))for(const st of node.statements){const n=returnsJSX(st);if(n)return n;}
 return null;
};
let body=null;
const findBody=(n)=>{
 if(ts.isVariableDeclaration(n)&&n.name.getText(tree)==='renderInteractiveComponent'&&n.initializer&&ts.isArrowFunction(n.initializer)) body=n.initializer.body;
 ts.forEachChild(n,findBody);
};findBody(tree);
if(!body||!ts.isBlock(body))throw Error('Cannot find renderInteractiveComponent');
const conditions=[];
for(const st of body.statements)if(ts.isIfStatement(st)){
 const component=returnsJSX(st.thenStatement);
 conditions.push({expr:st.expression,component,line:tree.getLineAndCharacterOfPosition(st.pos).line+1});
}
const exportedCache=new Map();
function getExportInfo(imported){
 if(!imported)return null;
 const filename=join(root,'src/components',imported.module.replace(/^\.\//,''))+(/\.(tsx?|jsx?)$/.test(imported.module)?'':'.tsx');
 try{
 if(!exportedCache.has(filename)){
  const code=readFileSync(filename,'utf8'); const ast=ts.createSourceFile(filename,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const exports=new Map();const localImports=new Map();
  for(const s of ast.statements)if(ts.isImportDeclaration(s)){
   const mod=s.moduleSpecifier.text;
   if(s.importClause?.namedBindings&&ts.isNamedImports(s.importClause.namedBindings))for(const i of s.importClause.namedBindings.elements)localImports.set(i.name.text,{name:i.propertyName?.text||i.name.text,module:mod});
  }
  for(const s of ast.statements){
   if(ts.isVariableStatement(s))for(const d of s.declarationList.declarations)if(ts.isIdentifier(d.name)&&d.initializer)exports.set(d.name.text,d.initializer);
   if(ts.isFunctionDeclaration(s)&&s.name)exports.set(s.name.text,s);
  }
  exportedCache.set(filename,{ast,code,exports,localImports});
 }
 const c=exportedCache.get(filename),node=c.exports.get(imported.exportName);
 if(!node)return {filename:filename.replace(root+'/',''),found:false};
 const snippet=node.getText(c.ast),begin=c.ast.getLineAndCharacterOfPosition(node.pos).line+1;
 const calls=[...snippet.matchAll(/\b(calculate[A-Za-z0-9_]+|evaluate[A-Za-z0-9_]+|compute[A-Za-z0-9_]+|convert[A-Za-z0-9_]+)\s*\(/g)].map(m=>m[1]);
 const uniqueCalls=[...new Set(calls)];
 const deps=uniqueCalls.map(f=>({function:f,source:c.localImports.get(f)?.module||'local_or_unknown'}));
 return {filename:filename.replace(root+'/',''),found:true,line:begin,lines:snippet.split('\n').length,componentsInputs:(snippet.match(/<input\b/g)||[]).length,selectInputs:(snippet.match(/<select\b/g)||[]).length,textareaInputs:(snippet.match(/<textarea\b/g)||[]).length,calculationCalls:deps,usesFiniteGuard:/Number\.isFinite\s*\(/.test(snippet),usesDomainGuard:/\b(?:isNaN|isFinite|Number\.isFinite)\b|\b(?:error|invalid|errorMessage)\b|\b(?:min|max)\s*=/.test(snippet),directZeroFallback:/parse(?:Float|Int)\([^)]*\)\s*\|\|\s*0/.test(snippet),autoResult:/(\bconst\s+(?:res|result|score|risk|calc)\s*=|\{(?:res|result)\.)/.test(snippet),hasReset:/\b(?:reset|reiniciar|limpiar)\b/i.test(snippet),hardcodedResults:/\b(?:fake(?:data)?|mock(?:Data)?|resultado\s+simulado|resultado\s+ficticio)\b/i.test(snippet),snippet};
 }catch(e){return {filename:filename.replace(root+'/',''),found:false,error:String(e.message)};}
}

const backendCache=new Map();
function inspectBackend(entry){
 const imp=entry.source;
 if(!imp||imp==='local_or_unknown')return {...entry,backendResolved:false};
 const absolute=resolve(root,'src/components/calculators',imp)+(/\.tsx?$/.test(imp)?'':'.ts');
 const alt=absolute.endsWith('.ts.ts')?absolute.slice(0,-3):absolute;
 try {
  if(!backendCache.has(alt)){
   const code=readFileSync(alt,'utf8');const ast=ts.createSourceFile(alt,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
   const nodes=new Map();
   for(const s of ast.statements){
    if(ts.isFunctionDeclaration(s)&&s.name) nodes.set(s.name.text,s);
    if(ts.isVariableStatement(s))for(const d of s.declarationList.declarations)if(ts.isIdentifier(d.name))nodes.set(d.name.text,d);
   }
   backendCache.set(alt,{code,ast,nodes});
  }
  const {ast,nodes}=backendCache.get(alt);const node=nodes.get(entry.function);
  if(!node)return {...entry,backendResolved:false,backendSource:alt.replace(root+'/','')};
  const body=node.getText(ast);
  const guards=/(?:Number\.isFinite|Number\.isNaN|\bisNaN|\bisFinite|throw\s+new|\bif\s*\()/.test(body);
  const approx=/\b(?:proxy|approximation|aproximaci[oó]n|simplified calibrated|nomogram mathematical approximation)\b/i.test(body);
  return {...entry,backendResolved:true,backendSource:alt.replace(root+'/',''),backendLine:ast.getLineAndCharacterOfPosition(node.pos).line+1,backendGuardDetected:guards,backendApproximationLabel:approx,backendMathLog:/Math\.log\s*\(/.test(body),backendDivision:/\s\/\s/.test(body)};
 }catch(e){return {...entry,backendResolved:false,backendError:String(e.message)};}
}

const holds=JSON.parse(readFileSync(join(root,'src/data/legacyClinicalHolds.json'),'utf8'));
const holdSlugs=new Set(Object.keys(holds));
const rows=[];
for(const t of legacy){
 const chosen=conditions.find(c=>c.component&&evalExpr(c.expr,t));
 const comp=chosen?.component;
 const imported=comp?imports.get(comp):null;
 const info=getExportInfo(imported);
 const flags=[];
 if(!chosen) flags.push('ROUTE_UNMAPPED');
 if(chosen&&!comp) flags.push('BRANCH_WITHOUT_JSX');
 if(comp&&!imported) flags.push('COMPONENT_IMPORT_NOT_FOUND');
 if(info&&!info.found) flags.push('COMPONENT_SOURCE_NOT_FOUND');
 if(info?.directZeroFallback) flags.push('EMPTY_NUMBER_COERCED_TO_ZERO');
 if(info?.hardcodedResults)flags.push('TEXT_SUGGESTS_FAKE_OR_MOCK_DATA');
 if(info?.found&&!info.usesDomainGuard&&(info.componentsInputs+info.selectInputs+info.textareaInputs)>0)flags.push('NO_UI_RANGE_OR_FINITE_CHECK_DETECTED');
 if(info?.found&&info.calculationCalls.length===0 && info.autoResult)flags.push('CALCULATION_LOGIC_INLINE');
 if(info?.found && (info.componentsInputs+info.selectInputs+info.textareaInputs)===0 && !/View|Tool$/.test(comp))flags.push('NO_FORM_INPUTS_DETECTED');
 // Model-specific calibration and licensing need independent sign-off, no matter what static code says.
 const backends=(info?.calculationCalls||[]).map(inspectBackend);
 if(backends.some(b=>b.backendApproximationLabel))flags.push('BACKEND_ACKNOWLEDGES_APPROXIMATION');
 if(backends.some(b=>!b.backendResolved))flags.push('CALCULATION_FUNCTION_NOT_RESOLVED');
 if(holdSlugs.has(t.slug))flags.push('CLINICAL_MODEL_MISMATCH_SUSPENDED');
 const category=/(pediatr|neonat|dosis|farmac|infus|embaraz|obstetr|toxic|insulin|sepsis|apache|saps|grace|ascvd|score2|euroscore|maggic|hcm-risk|frax)/i.test(t.slug)?'prioridad_alta': 'revision_estandar';
 rows.push({id:t.id,slug:t.slug,componentId:t.componentId||'',catalogStatus:t.status,category,component:comp||'',componentSource:info?.filename||'',componentLine:info?.line||'',componentLines:info?.lines||0,routeLine:chosen?.line||'',inputs:(info?.componentsInputs||0)+(info?.selectInputs||0)+(info?.textareaInputs||0),calculationCalls:backends,flags,staticStatus:flags.some(f=>/NOT_FOUND|UNMAPPED|WITHOUT_JSX/.test(f))?'ROUTING_BLOCKER':flags.length?'REVIEW_FLAGS':'STATICALLY_MAPPED',calculationAvailability:holdSlugs.has(t.slug)?'SUSPENDIDA_POR_HALLAZGO':'INTERFAZ_PRESENTE_SIN_VALIDACION',clinicalStatus:'PENDIENTE_VALIDACION_INDEPENDIENTE',referenceStatus:'FUENTE_Y_VERSION_PENDIENTE_DE_VERIFICACION',licenseStatus:'PENDIENTE_DE_VERIFICACION'});
}
const out=join(root,'reports');mkdirSync(out,{recursive:true});
const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const headings=['id','slug','componentId','catalogStatus','category','component','componentSource','componentLine','componentLines','routeLine','inputs','calculationCalls','flags','staticStatus','calculationAvailability','clinicalStatus','referenceStatus','licenseStatus'];
writeFileSync(join(out,'AUDITORIA_INDIVIDUAL_265_HEREDADAS.csv'),[headings.join(','),...rows.map(r=>headings.map(k=>quote(Array.isArray(r[k])?r[k].map(v=>typeof v==='string'?v:JSON.stringify(v)).join(';'):r[k])).join(','))].join('\n')+'\n');
writeFileSync(join(out,'AUDITORIA_INDIVIDUAL_265_HEREDADAS.json'),JSON.stringify(rows,null,2)+'\n');
const flagCounts={};for(const r of rows)for(const flag of r.flags)flagCounts[flag]=(flagCounts[flag]||0)+1;
const result={checked:rows.length,uniqueSlugs:new Set(rows.map(r=>r.slug)).size,mapped:rows.filter(r=>r.component).length,sourceResolved:rows.filter(r=>r.componentSource&&r.componentLines>0).length,staticMapped:rows.filter(r=>r.staticStatus==='STATICALLY_MAPPED').length,reviewFlags:rows.filter(r=>r.staticStatus==='REVIEW_FLAGS').length,routeBlockers:rows.filter(r=>r.staticStatus==='ROUTING_BLOCKER').length,clinicalApproved:0,heldLegacyModels:rows.filter(r=>r.calculationAvailability==='SUSPENDIDA_POR_HALLAZGO').length,activeLegacyInterfaces:rows.filter(r=>r.calculationAvailability==='INTERFAZ_PRESENTE_SIN_VALIDACION').length,pending63Unchanged:all.filter(x=>x.routeType==='GENERIC_FALLBACK').length,flagCounts,limitations:['Un test estático puede localizar componentes y patrones de error; no valida modelos clínicos, puntuaciones, tablas, licencias ni resultados.','Un componente puede producir resultados incorrectos aunque no tenga alertas estáticas.','El código registrado como fuente debe validarse con casos de referencia independientes y fuentes originales.']};
writeFileSync(join(out,'AUDITORIA_265_RESUMEN.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
if(result.checked!==265||result.uniqueSlugs!==265||result.pending63Unchanged!==63||result.heldLegacyModels!==4)process.exitCode=1;
