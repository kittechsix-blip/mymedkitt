// The rail marks the tool whose jump target is the open card (src/components/rail-active.ts, compiled to docs/).
// Run: node --test scripts/rail-active.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isToolForCard } from '../docs/components/rail-active.js';
import { TOOLBAR_CONFIGS, getToolbarConfig } from '../docs/data/toolbar-configs.js';

test('a jump tool is marked only for its own target', () => {
  assert.equal(isToolForCard({ action: 'jump', target: 'n1' }, 'n1'), true);
  assert.equal(isToolForCard({ action: 'jump', target: 'n1' }, 'n2'), false);
  assert.equal(isToolForCard({ action: 'jump', target: 'n1' }, null), false);
  assert.equal(isToolForCard({ action: 'jump', target: 'n1' }, undefined), false);
  assert.equal(isToolForCard({ action: 'jump', target: 'n1' }, ''), false);
  assert.equal(isToolForCard({ action: 'jump' }, 'n1'), false);
});

test('overlay, calculator and infographic tools are never marked, even with the same target', () => {
  for (const action of ['overlay', 'calculator', 'infographic', 'route'] as const) {
    assert.equal(isToolForCard({ action, target: 'n1' }, 'n1'), false, action);
  }
});

for (const id of ['brugada-syndrome', 'dka']) {
  test(`${id}: for each jump target exactly its tool(s) are marked; overlay tools (Stop) never`, () => {
    assert.ok(id in TOOLBAR_CONFIGS, `${id} missing from TOOLBAR_CONFIGS`);
    const tools = getToolbarConfig(id).tools;
    const jumps = tools.filter((t) => t.action === 'jump');
    for (const j of jumps) {
      const marked = tools.filter((t) => isToolForCard(t, j.target));
      const expected = jumps.filter((t) => t.target === j.target);
      assert.deepEqual(marked.map((t) => t.id), expected.map((t) => t.id));
      assert.ok(marked.every((t) => t.action === 'jump'));
    }
    for (const t of tools.filter((t) => t.action === 'overlay')) {
      for (const j of jumps) assert.equal(isToolForCard(t, j.target), false);
    }
  });
}

test('no consult has a "Visual" infographic button (removed 2026-12-23)', () => {
  const ids = Object.keys(TOOLBAR_CONFIGS);
  assert.ok(ids.length > 100, `only ${ids.length} toolbars loaded`);
  const bad = [...ids, 'a-consult-with-no-toolbar'].filter((id) =>
    getToolbarConfig(id).tools.some((t) => t.id === 'infographic' || t.label === 'Visual'));
  assert.deepEqual(bad, []);
});
