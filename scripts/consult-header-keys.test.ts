/**
 * Consult header: Search and Critical sit on the header plate (before Share), the bar under the plate hides when
 * lifted, and the phone grid gives every tool its own track. Source-contract test, same style as consult-search-plates.test.ts.
 * Run: node --test scripts/consult-header-keys.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const flow = readFileSync(new URL('../src/components/consult-flow.ts', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
const start = flow.indexOf('function renderConsultSearch(');
const body = flow.slice(start, flow.indexOf('function rapidOpts(', start));

test('renderConsultSearch found', () => assert.ok(start > 0 && body.length > 500));

test('Search and Critical are inserted into the header before the share key, Search first', () => {
  assert.ok(body.includes("container.querySelector('.consult-flow-header')"));
  assert.ok(body.includes('header.insertBefore(toggleBtn, share)'));
  assert.ok(body.includes('header.insertBefore(criticalBtn, share)'));
  assert.ok(body.indexOf('header.insertBefore(toggleBtn, share)') < body.indexOf('header.insertBefore(criticalBtn, share)'));
});

test('without a header or share key the old bar keeps both keys (Critical never dropped)', () => {
  assert.ok(body.includes('wrapper.appendChild(toggleBtn)'));
  assert.ok(body.includes('wrapper.appendChild(criticalBtn)'));
});

test('Critical is still built from the consult criticalActions and never removed', () => {
  assert.ok(body.includes('createCriticalActionsButton({'));
  assert.ok(body.includes('currentConfig?.criticalActions'));
  assert.ok(!/criticalBtn\.remove\(|criticalBtn = null;\s*\n\s*\}/.test(body.replace(/let criticalBtn: HTMLElement \| null = null;/, '')));
});

test('RAPID key stays in the bar; the bar is lifted only when no RAPID key stays', () => {
  assert.ok(body.includes('wrapper.appendChild(rapidKey)'));
  assert.ok(!body.includes('header.insertBefore(rapidKey'));
  assert.ok(/if \(!rapidKey\) wrapper\.classList\.add\('consult-search--lifted'\)/.test(body));
});

test('search key keeps its label and aria-pressed follows searchOpen at open, close and Escape', () => {
  assert.ok(body.includes("'Search this consult'"));
  assert.equal((body.match(/toggleBtn\.setAttribute\('aria-pressed'/g) ?? []).length, 3);
});

test('CSS: lifted bar hides unless open; Critical keeps its red; keys keep a 44px hit area', () => {
  assert.ok(/\.consult-search--lifted:not\(\.consult-search--open\)\s*\{\s*display:\s*none;/.test(css));
  assert.ok(/\.consult-flow-header > \.critical-actions-btn \{ height: 44px;/.test(css));
  const rule = css.match(/\n\.critical-actions-btn \{([^}]*)\}/);
  assert.ok(rule, 'the .critical-actions-btn rule exists');
  assert.ok(/linear-gradient\(\s*to bottom,\s*#ff6b6b 0%,\s*#B22222 38%,\s*#B22222 62%,\s*#8B1A1A 100%\s*\)/.test(rule[1]), 'Critical keeps its red ramp inside its own rule');
  assert.ok(/\.consult-search__toggle::after \{[^}]*width: 44px;[^}]*height: 44px;/.test(css));
});

test('opening search scrolls #main-content to the top before the field takes focus', () => {
  const click = body.slice(body.indexOf("toggleBtn.addEventListener('click'"));
  const scroll = click.indexOf("document.getElementById('main-content')?.scrollTo({ top: 0 })");
  const focus = click.indexOf('input.focus()');
  assert.ok(scroll > 0 && focus > 0, 'both calls present in the click handler');
  assert.ok(scroll < focus, 'scroll-to-top comes before focus');
});

test('CSS: phone grid has a track for Search and Critical, and a six-track fallback with no Critical', () => {
  assert.ok(css.includes('"exit reset pin search critical share home"'));
  assert.ok(css.includes('"exit reset pin search share home"'));
  assert.ok(css.includes(':not(:has(> .critical-actions-btn))'));
});

test('disclaimer text is untouched; only its frame changed', () => {
  assert.ok(flow.includes('disclaimer.textContent = CONSULT_DISCLAIMER'));
  assert.ok(/\.wizard-disclaimer \{[^}]*border-left: 3px solid[^}]*font-size: 12px;/.test(css));
});
