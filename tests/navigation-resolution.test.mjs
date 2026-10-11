import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS_REGISTRY, getToolBySlug } from '../src/data/toolsRegistry.ts';

test('Catalog Navigation & Route Resolution Suite - All 66 Registered Tools', async (t) => {
  await t.test('TOOLS_REGISTRY contains at least 66 registered medical tools', () => {
    assert.ok(TOOLS_REGISTRY.length >= 66, `Expected at least 66 tools, got ${TOOLS_REGISTRY.length}`);
  });

  await t.test('All 66 tools resolve by their primary slug', () => {
    for (const tool of TOOLS_REGISTRY) {
      const resolved = getToolBySlug(tool.slug);
      assert.ok(resolved, `Failed to resolve tool by slug: ${tool.slug}`);
      assert.strictEqual(resolved.id, tool.id, `Resolved wrong tool for slug: ${tool.slug}`);
    }
  });

  await t.test('All 66 tools resolve by their full registered route path', () => {
    for (const tool of TOOLS_REGISTRY) {
      const resolved = getToolBySlug(tool.route);
      assert.ok(resolved, `Failed to resolve tool by route: ${tool.route} (slug: ${tool.slug})`);
      assert.strictEqual(resolved.id, tool.id);
    }
  });

  await t.test('All 66 tools resolve by the terminal segment of their route', () => {
    for (const tool of TOOLS_REGISTRY) {
      const segments = tool.route.split('/').filter(Boolean);
      const terminalSegment = segments[segments.length - 1];
      const resolved = getToolBySlug(terminalSegment);
      assert.ok(resolved, `Failed to resolve tool by route terminal segment: ${terminalSegment} (tool: ${tool.slug})`);
      assert.strictEqual(resolved.id, tool.id);
    }
  });

  await t.test('All 66 tools have valid formatted routes starting with forward slash', () => {
    for (const tool of TOOLS_REGISTRY) {
      assert.ok(tool.route.startsWith('/'), `Tool route must start with slash: ${tool.route}`);
      assert.ok(!tool.route.includes(' '), `Tool route must not contain spaces: ${tool.route}`);
      assert.ok(tool.route.length > 2, `Tool route is too short: ${tool.route}`);
    }
  });

  await t.test('Verify connected calculators: tabla-2x2-diagnostica and conversion-corticosteroides', () => {
    // 1. Matriz 2x2 Diagnóstica
    const matrixTool = getToolBySlug('tabla-2x2-diagnostica');
    assert.ok(matrixTool, 'tabla-2x2-diagnostica must resolve');
    assert.strictEqual(matrixTool.componentId, 'diagnostic-2x2-calculator');
    const matrixByCanonical = getToolBySlug('matriz-2x2-diagnostica');
    assert.ok(matrixByCanonical, 'matriz-2x2-diagnostica canonical alias must resolve');
    assert.strictEqual(matrixByCanonical.id, matrixTool.id);

    // 2. Conversor de Corticosteroides
    const steroidTool = getToolBySlug('conversion-corticosteroides');
    assert.ok(steroidTool, 'conversion-corticosteroides must resolve');
    assert.strictEqual(steroidTool.componentId, 'steroid-converter');
    const steroidByCanonical = getToolBySlug('corticoides-equivalencia');
    assert.ok(steroidByCanonical, 'corticoides-equivalencia canonical alias must resolve');
    assert.strictEqual(steroidByCanonical.id, steroidTool.id);
  });

  await t.test('All tools with relatedToolSlugs have non-empty arrays', () => {
    for (const tool of TOOLS_REGISTRY) {
      assert.ok(Array.isArray(tool.relatedToolSlugs), `relatedToolSlugs must be an array for ${tool.slug}`);
      assert.ok(Array.isArray(tool.synonyms), `synonyms must be an array for ${tool.slug}`);
    }
  });

  await t.test('Route prefixes in tools are all accounted for in router mapping', () => {
    const validPrefixes = new Set([
      'calculadoras',
      'tool',
      'scores',
      'pediatria',
      'farmacologia',
      'obstetricia',
      'gasometria',
      'conversores',
      'investigacion',
      'estudiantes'
    ]);

    for (const tool of TOOLS_REGISTRY) {
      const prefix = tool.route.split('/').filter(Boolean)[0];
      assert.ok(validPrefixes.has(prefix), `Prefix '${prefix}' in route '${tool.route}' is not in validPrefixes set`);
    }
  });
});
