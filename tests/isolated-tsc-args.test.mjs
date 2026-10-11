import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {adaptIsolatedTscArgs} from '../scripts/isolated-tsc-args.mjs';
const original = ['--target','ES2022','--module','commonjs','--moduleResolution','node','--skipLibCheck','--outDir','/tmp/output','src/calculators/recoveredV27AQ.ts'];
test('TS5 preserves isolated CommonJS compilation options', () => {
  assert.deepEqual(adaptIsolatedTscArgs(original, 5), original);
});
test('TS6 uses Node16 module and resolution with ignoreConfig', () => {
  const result = adaptIsolatedTscArgs(original, 6);
  assert.deepEqual(result.slice(0, 7), ['--ignoreConfig','--target','ES2022','--module','Node16','--moduleResolution','Node16']);
  assert.equal(result.at(-1), original.at(-1));
  assert.equal(original[3], 'commonjs');
});
test('TS6 leaves already-compatible Node16 flags unchanged', () => {
  const result = adaptIsolatedTscArgs(['--ignoreConfig','--module','Node16','--moduleResolution','Node16'], 6);
  assert.equal(result.filter(x => x === '--ignoreConfig').length, 1);
});

test('isolated compiler never silently uses global tsc', () => {
  const helper = readFileSync(new URL('../scripts/isolated-tsc-args.mjs', import.meta.url), 'utf8');
  assert.match(helper, /node_modules\/typescript\/bin\/tsc/);
  assert.match(helper, /existsSync\(localTsc\)/);
});
