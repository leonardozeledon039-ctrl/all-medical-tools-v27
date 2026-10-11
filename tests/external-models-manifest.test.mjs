import assert from 'node:assert/strict';
import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../docs/AUDITORIA_23_MODELOS_EXTERNOS_V27.json',import.meta.url)));
assert.equal(data.length,23);
assert.equal(new Set(data.map(x=>x.slug)).size,23);
assert.ok(data.every(x=>x.status==='blocked'&&x.indexable===false&&x.clinical_approval===false&&x.required_evidence));
console.log('PASS: 23 external models individually classified; none falsely approved.');
