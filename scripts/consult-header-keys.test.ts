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
  assert.ok(/\.consult-flow-header > \.critical-actions-btn \{ margin: 0 auto; \}/.test(css));
  assert.ok(/> :is\([^)]*\.critical-actions-btn[^)]*\) \{[^}]*min-width: 44px; height: 52px;/.test(css), 'every tool key is 52px tall, 44px wide at least');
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

const header = flow.slice(flow.indexOf('function renderFlowHeader('), flow.indexOf('function offerResetUndo('));

test('every tool key carries a visible aria-hidden label and keeps its aria-label', () => {
  const helper = flow.slice(flow.indexOf('function keyLabel('), flow.indexOf('function renderFlowHeader('));
  assert.ok(helper.includes("'consult-flow-header__key-label'") && helper.includes("setAttribute('aria-hidden', 'true')"));
  for (const word of ['Pin', 'Share', 'Home', 'Start over']) assert.ok(header.includes(`keyLabel('${word}')`), word);
  assert.ok(body.includes("keyLabel('Search')"));
  for (const aria of ["'Start over from the first card'", "'Share consult link'", "'Home'"]) assert.ok(header.includes(aria), aria);
  assert.ok(header.includes("'Unpin consult' : 'Pin consult'"));
  assert.ok(body.includes("'Search this consult'"));
  assert.ok(header.includes("exitLabel.className = 'consult-flow-header__btn-label'"));
});

test('Start over is an undo-arrow icon over its label, not bare text', () => {
  assert.ok(header.includes("resetBtn.append(createPlateIcon('reset'), keyLabel('Start over'))"));
  assert.ok(!header.includes("resetBtn.textContent"));
  const icons = readFileSync(new URL('../src/components/button-3d.ts', import.meta.url), 'utf8');
  assert.ok(icons.includes("'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5'"));
  assert.ok(icons.includes("'M12 4.2L2.8 19.8h18.4L12 4.2zM12 10v4.4M12 17v.1'"));
});

test('paintPin sets the Pin / Unpin label with the aria state', () => {
  const paint = header.slice(header.indexOf('const paintPin'), header.indexOf('paintPin();'));
  assert.ok(paint.includes("pinLabel.textContent = on ? 'Unpin' : 'Pin'"));
  assert.ok(header.includes("const pinLabel = keyLabel('Pin')"));
});

test('the share copy-fallback flash swaps only the icon, the label stays', () => {
  const flash = header.slice(header.indexOf('navigator.clipboard.writeText'), header.indexOf('// Home button'));
  assert.ok(flash.includes("shareBtn.querySelector('svg')") && flash.includes('shareIcon?.replaceWith(tick)'));
  assert.ok(flash.includes("tick.replaceWith(createPlateIcon('share'))"));
  assert.ok(!flash.includes('shareBtn.textContent') && !flash.includes('shareBtn.replaceChildren'));
});

test('Critical in the consult header gets the drawn warning triangle; critical-actions.ts is unchanged for other callers', () => {
  assert.ok(body.includes("criticalBtn.querySelector('.critical-actions-btn__icon')?.replaceChildren(createPlateIcon('warning'))"));
  const ca = readFileSync(new URL('../src/components/critical-actions.ts', import.meta.url), 'utf8');
  assert.ok(ca.includes("icon.textContent = '\\u26A0'"));
});

test('CSS: key rules are scoped to the Exit header, with the ring, flat disabled Start over and fixed narrow/wide widths', () => {
  assert.ok(css.includes('.consult-flow-header:has(> .consult-flow-header__exit) > .consult-flow-header__pin[aria-pressed="true"]'));
  assert.ok(/inset 0 0 0 2px var\(--color-primary\)/.test(css));
  assert.ok(/__reset:disabled \{\s*opacity: \.5; box-shadow: none;/.test(css));
  assert.ok(/\.critical-actions-btn \{ width: 72px; \}/.test(css) && /\.critical-actions-btn \{ width: 84px; \}/.test(css));
  assert.ok(css.includes('gap: 5px 3px;\n    padding: 10px 6px 8px;'));
});
