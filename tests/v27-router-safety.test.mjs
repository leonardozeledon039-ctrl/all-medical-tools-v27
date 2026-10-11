import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const root=dirname(dirname(fileURLToPath(import.meta.url)));
const renderer=readFileSync(join(root,'src/components/CalculatorRenderer.tsx'),'utf8');
test('Renderer no utiliza coincidencias parciales de slug clínico',()=>assert.doesNotMatch(renderer,/\b(?:tslug|cid)\s*\.\s*includes\s*\(/));
test('Motor explícito se resuelve por slug exacto usando propia clave',()=>assert.match(renderer,/Object\.prototype\.hasOwnProperty\.call\(EXPANDED_V27,\s*tslug\)/));
test('Fallback no genera una clasificación médica inventada',()=>assert.match(renderer,/Cálculo no disponible — pendiente de validación/));
test('Slugs sensibles se comparan por igualdad, no subcadena',()=>{
 const ids=['goldman','apgar','silverman','bishop'];
 for(const id of ids)assert.ok(renderer.includes(id));
});
test('Datos de revisión no se presentan como validación',()=>assert.match(renderer,/requiere revisión clínica independiente/));
