/**
 * Consult header title block: on phones the title gets its own full-width row, with a quiet facts line
 * (section and tool counts) and the compact Cards/Outline switch under it. Source-contract test.
 * Run: node --test scripts/consult-title-block.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const flow = readFileSync(new URL('../src/components/consult-flow.ts', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
const hs = flow.indexOf('function renderFlowHeader(');
const header = flow.slice(hs, flow.indexOf('function offerResetUndo(', hs));
const ps = css.indexOf('@media (min-width: 360px) and (max-width: 600px) {\n  .consult-flow-header:has(> .consult-flow-header__exit) {');
const phone = css.slice(ps, css.indexOf('/* ---------- card navigation', ps));

test('sources found', () => assert.ok(hs > 0 && header.length > 1000 && ps > 0 && phone.length > 1000));

test('facts line counts rail segments and toolbar tools, singular and plural', () => {
  assert.ok(flow.includes("import { getToolbarConfig } from '../data/toolbar-configs.js'"));
  assert.ok(header.includes("className = 'consult-flow-header__facts'"));
  assert.ok(header.includes("progress.querySelectorAll('.section-rail__seg').length"));
  assert.ok(header.includes('getToolbarConfig(currentTreeId).tools.length'));
  assert.ok(header.includes("n === 1 ? '' : 's'"));
  assert.ok(header.includes("'section'") && header.includes("'tool'"));
});

test('facts element follows the title in DOM order and is skipped when empty', () => {
  const t = header.indexOf('header.appendChild(title);');
  const f = header.indexOf('header.appendChild(facts)');
  assert.ok(t > 0 && f > t && f < header.indexOf('header.appendChild(progress);'));
  assert.ok(/if \(facts\.childNodes\.length\) header\.appendChild\(facts\)/.test(header));
});

test('facts line is hidden outside the phone block', () => {
  assert.ok(css.includes('.consult-flow-header__facts { display: none; }'));
});

test('phone grid: title full width, then facts and switch row (with and without Critical)', () => {
  assert.ok(phone.includes('"title title title title title title title"'));
  assert.ok(phone.includes('"title title title title title title"'));
  assert.ok(phone.includes('"facts facts facts facts switch switch switch"'));
  assert.ok(phone.includes('"facts facts facts switch switch switch"'));
  assert.ok(!phone.includes('long-title'));
  assert.ok(phone.includes('.consult-flow-header:has(> .consult-flow-header__exit):not(:has(> .critical-actions-btn)) {'));
  // every selector in the phone block is a real consult-header selector (no mangled rules)
  for (const sel of phone.replace(/\/\*[\s\S]*?\*\//g, '').match(/^\s*[^\s{}@][^{}]*\{/gm) ?? []) {
    assert.ok(/^\s*\.consult-flow-header/.test(sel), `unexpected selector in phone block: ${sel.trim()}`);
  }
});

test('phone title is Playfair 26px; layout-switch keys keep a 44px hit area', () => {
  assert.ok(/font-family: 'Playfair Display'/.test(phone) && /font-size: 26px/.test(phone) && phone.includes('text-wrap: balance'));
  assert.ok(/\.layout-switch__key \{[^}]*min-height: 44px/.test(phone));
  assert.ok(/\.layout-switch__key::before/.test(phone));
});
