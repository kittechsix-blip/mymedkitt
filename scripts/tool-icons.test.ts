// One icon language: the emoji -> drawn icon mapping for the tool rail (src/components/tool-icons.ts, compiled to docs/).
// Run: node --test scripts/tool-icons.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveToolIcon, ICON_NAMES, GENERIC_ICON, TOOL_EMOJI_ICON } from '../docs/components/tool-icons.js';
import { TOOLBAR_CONFIGS, getToolbarConfig } from '../docs/data/toolbar-configs.js';

const allTools = Object.keys(TOOLBAR_CONFIGS).flatMap((id) => getToolbarConfig(id).tools);

test('the tool data was really walked', () => {
  assert.ok(allTools.length > 2000, `tools=${allTools.length}`);
});

test('every tool icon value in the data resolves to a drawn icon or the generic fallback, never undefined', () => {
  for (const t of allTools) {
    const r = resolveToolIcon(t);
    assert.ok(ICON_NAMES.has(r.name), `${t.id} (${t.icon}) -> ${r.name}`);
  }
});

test('every mapping target exists in the icon set', () => {
  for (const [emoji, name] of Object.entries(TOOL_EMOJI_ICON)) assert.ok(ICON_NAMES.has(name), `${emoji} -> ${name}`);
  assert.ok(ICON_NAMES.has(GENERIC_ICON));
});

test('mapped emoji keep their meaning; variation selectors do not matter', () => {
  const t = (icon: string, label = 'x', id = 'x') => resolveToolIcon({ icon, label, id }).name;
  assert.equal(t('\u{1F48A}'), 'pill');
  assert.equal(t('⚠️'), 'warning');
  assert.equal(t('⚠'), 'warning');
  assert.equal(t('\u{1F9EE}'), 'calculator');
  assert.equal(t('\u{1FAC1}'), 'lungs');
});

test('an emoji with no fitting drawing falls back to the generic icon, not a guess', () => {
  for (const e of ['\u{1F34B}', '\u{1F577}', '\u{1F534}', '\u{1F7E2}', 'Δ', '\u{1F198}', '\u{1F52A}', '\u{1F9A8}']) {
    assert.deepEqual(resolveToolIcon({ icon: e, label: 'x', id: 'x' }), { name: GENERIC_ICON, danger: false }, e);
  }
});

test('danger red only on real do-not tools; other tools that borrowed a stop emoji are neutral', () => {
  const r = (icon: string, label: string, id: string) => resolveToolIcon({ icon, label, id });
  assert.deepEqual(r('\u{1F6D1}', 'Stop', 'ich-stop'), { name: 'stop', danger: true });
  assert.deepEqual(r('\u{1F6D1}', 'Do NOT', 'x-stop'), { name: 'stop', danger: true });
  assert.deepEqual(r('\u{1F6D1}', 'Stop: chemo', 'onc-stop-chemo'), { name: 'stop', danger: true });
  assert.deepEqual(r('⛔', 'Contra', 'contra'), { name: 'noentry', danger: true });
  assert.deepEqual(r('\u{1F6AB}', 'Enema CI', 'contraindications'), { name: 'noentry', danger: true });
  assert.deepEqual(r('\u{1F6D1}', 'Guide', 'guide'), { name: GENERIC_ICON, danger: false });
  assert.deepEqual(r('\u{1F6D1}', 'Procainamide', 'proc-gate'), { name: GENERIC_ICON, danger: false });
  assert.deepEqual(r('⛔', 'HyperNa', 'hyperna'), { name: GENERIC_ICON, danger: false });
  // nothing but a prohibition emoji is ever red
  for (const t of allTools) {
    const res = resolveToolIcon(t);
    if (res.danger) assert.ok(['stop', 'noentry'].includes(res.name), t.id);
  }
});

test('every consult keeps its Stop tool red (the Stop page is a real danger signal today)', () => {
  const stop = getToolbarConfig('ich').tools.find((t) => t.id === 'stop' || t.id.includes('-stop'))!;
  assert.deepEqual(resolveToolIcon(stop), { name: 'stop', danger: true });
});
