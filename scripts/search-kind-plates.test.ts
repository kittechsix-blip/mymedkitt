/**
 * Home search suggestion rows: kind plates (src/components/search-kind.ts, pure; wiring in dashboard.ts renderResults).
 * Run: node --test scripts/search-kind-plates.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { kindPlate } from '../src/components/search-kind.ts';

const KINDS: Record<string, string> = {
  consult: 'Consult', node: 'Step', info: 'Reference', drug: 'Drug', calculator: 'Calculator', trick: 'Trick', category: 'Category',
};

const dash = readFileSync(new URL('../src/components/dashboard.ts', import.meta.url), 'utf8');
const icons = readFileSync(new URL('../src/components/tool-icons.ts', import.meta.url), 'utf8');
const start = dash.indexOf('function renderResults(');
const body = dash.slice(start, dash.indexOf('// Debounce keystrokes', start));

test('the seven kinds have their exact plain word', () => {
  for (const [k, word] of Object.entries(KINDS)) assert.equal(kindPlate(k).word, word, k);
});

test('unknown kinds (including prototype names) get no icon and no word', () => {
  for (const k of ['', 'zzz', 'constructor', '__proto__', 'toString']) assert.deepEqual(kindPlate(k), { icon: '', word: '' }, k);
});

test('every plate icon is a drawn icon in tool-icons', () => {
  for (const k of Object.keys(KINDS)) {
    const { icon } = kindPlate(k);
    assert.ok(new RegExp(`^  '${icon}':`, 'm').test(icons), `${k} -> ${icon}`);
  }
});

test('renderResults: badge is an icon plate, first row is the lead, text stays verbatim', () => {
  assert.ok(start > 0 && body.length > 100);
  assert.ok(!/badge\.textContent\s*=\s*r\.type/.test(body));
  assert.ok(body.includes('kindPlate(r.type)'));
  assert.ok(body.includes('dashboard-hero-search__result--lead'));
  assert.ok(body.includes('returnKeySvg()')); // the lead row's Return key comes from the shared helper
  assert.ok(dash.includes("'dashboard-hero-search__return'"));
  assert.ok(body.includes('label.textContent = r.label'));
  assert.ok(body.includes('sub.textContent = r.sublabel'));
  assert.ok(body.includes('preview.textContent = r.preview'));
  assert.ok(!/badge\.style\.color/.test(body));
});

test('renderResults: no new listeners (still one click, one keydown)', () => {
  const adds = body.match(/addEventListener\(\s*'[a-z]+'/g) ?? [];
  assert.deepEqual(adds.map((a) => a.replace(/.*'([a-z]+)'/, '$1')).sort(), ['click', 'keydown']);
});
