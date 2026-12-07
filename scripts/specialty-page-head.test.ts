/**
 * Specialty page head: title plate with count, named Back/Home keys, filter inside the plate, A-Z letter rail on long
 * alphabetical lists. Source-contract test, same style as consult-header-keys.test.ts.
 * Run: node --test scripts/specialty-page-head.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { railLetters, letterOf } from '../src/components/specialty-rail-letters.ts';

const src = readFileSync(new URL('../src/components/specialty-view.ts', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');

test('Back keeps its aria-label, shows the word Back, and still goes Home', () => {
  assert.ok(src.includes("backBtn.setAttribute('aria-label', 'Back to dashboard')"));
  assert.ok(src.includes("backWord.textContent = 'Back'"));
  assert.ok(src.includes("backBtn.addEventListener('click', () => router.navigate('/'))"));
  assert.ok(src.includes('createElementNS'));
});

test('Home shows the word Home and keeps its icon and label', () => {
  assert.ok(src.includes("homeWord.textContent = 'Home'"));
  assert.ok(src.includes("createPlateIcon('home')"));
  assert.ok(src.includes("homeBtn.setAttribute('aria-label', 'Home')"));
});

test('count wording matches Home, from the rows drawn', () => {
  assert.ok(src.includes("`${sorted.length} consult${sorted.length !== 1 ? 's' : ''}`"));
  assert.ok(src.includes("'specialty-view__count'"));
});

test('the filter field is appended into the header; handler still queries .btn-3d and indexes sorted[i]', () => {
  assert.ok(src.includes('header.appendChild(searchWrap)'));
  assert.ok(!src.includes('wrapper.appendChild(searchWrap)'));
  assert.ok(src.includes("list.querySelectorAll('.btn-3d')"));
  assert.ok(src.includes('sorted[i].title'));
});

test('rail threshold, localeCompare check, and rail keys are not .btn-3d', () => {
  const helper = readFileSync(new URL('../src/components/specialty-rail-letters.ts', import.meta.url), 'utf8');
  assert.ok(helper.includes('titles.length < 20'));
  assert.ok(helper.includes('localeCompare'));
  assert.ok(!/specialty-rail[^'"]*btn-3d|btn-3d[^'"]*specialty-rail/.test(src));
  assert.ok(src.includes('specialty-rail__key'));
});

test('rail listeners go through one AbortController signal, and the previous one is aborted at render', () => {
  assert.ok(src.includes('let railAbort: AbortController | null'));
  const render = src.slice(src.indexOf('export function renderSpecialtyView('));
  assert.ok(render.indexOf('railAbort.abort()') > 0 && render.indexOf('railAbort.abort()') < render.indexOf('container.innerHTML'));
  const build = src.slice(src.indexOf('function buildRail('));
  assert.ok(build.includes('{ signal }'));
  assert.ok(/addEventListener\('scroll', onScroll, \{ passive: true, signal \}\)/.test(build));
  assert.ok(/addEventListener\('resize', onScroll, \{ signal \}\)/.test(build));
  assert.ok(build.includes("addEventListener('input', sync, { signal })"));
  assert.ok(build.includes('if (!wrap.isConnected) { abort.abort(); return; }'));
});

test('CSS: no prototype selectors, shared 44px consult-header rule no longer lists the specialty keys', () => {
  assert.ok(!css.includes('[data-rsi-n07]'));
  assert.ok(!css.includes('rsi-n07'));
  const i = css.indexOf('.consult-flow-header__share, .consult-flow-header__home {\n  width: 44px');
  assert.ok(i > 0);
  assert.ok(!css.slice(i - 200, i + 300).includes('.specialty-view__back'));
  assert.ok(css.includes('.specialty-view__list[data-rail]'));
  assert.ok(css.includes('.specialty-view__key'));
});

test('railLetters: pinned/unsorted list has no rail, 19 rows has no rail, 20 sorted rows do', () => {
  const pinned = ['Triage', 'Medical Clearance', 'Agitation', 'Psychosis', 'Capacity', 'Catatonia', 'Assessment', 'Zebra', 'Alpha', 'Beta',
    'Gamma', 'Delta', 'Eps', 'Eta', 'Theta', 'Iota', 'Kappa', 'Lambda', 'Mu', 'Nu'];
  assert.equal(railLetters(pinned), null);
  const alpha = 'ABCDEFGHIJKLMNOPQRST'.split('').map(c => `${c}ase`);
  assert.equal(railLetters(alpha.slice(0, 19)), null);
  const m = railLetters(alpha);
  assert.ok(m && m.size === 20 && m.get('A') === 0 && m.get('T') === 19);
});

test('letterOf: accents fold, non-letters become #', () => {
  assert.equal(letterOf('Éclampsia'), 'E');
  assert.equal(letterOf('1-Something'), '#');
  const titles = ['1-Something', ...'ABCDEFGHIJKLMNOPQRS'.split('').map(c => `${c}ase`)];
  const m = railLetters(titles);
  assert.ok(m && m.get('#') === 0 && m.get('A') === 1);
});

test('title fit resets its wrap styles on every pass and re-runs on resize under the render controller', () => {
  const fit = src.slice(src.indexOf('function fitTitle('), src.indexOf('function scrollerOf('));
  assert.ok(fit.indexOf("title.style.whiteSpace = ''") > 0 && fit.indexOf("title.style.whiteSpace = ''") < fit.indexOf('while ('));
  assert.ok(fit.indexOf("title.style.overflowWrap = ''") > 0 && fit.indexOf("title.style.overflowWrap = ''") < fit.indexOf('while ('));
  const render = src.slice(src.indexOf('export function renderSpecialtyView('), src.indexOf('function fitTitle('));
  assert.ok(render.includes('railAbort = abort'));
  assert.ok(/addEventListener\('resize', \(\) => \{\s*if \(!title\.isConnected\) \{ abort\.abort\(\); return; \}\s*fitTitle\(title\);\s*\}, \{ signal: abort\.signal \}\)/.test(render));
  assert.ok(render.includes('buildRail(list, rows, heads, searchInputEl, abort)'));
});
