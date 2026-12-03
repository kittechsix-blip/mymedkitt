/**
 * Gate for "You asked, and the other matches": the memory behind the strip (services/search-asked.ts) and its wiring.
 * The look and the taps are proved in a browser; this pins the rules that must never drift:
 *  - other matches keep the engine's order and never include the landed card
 *  - only an in-consult card gets a strip (drug windows, calculators, info pages, whole consults get nothing)
 *  - the note is consumed once, expires, and must match the card that opened
 *  - the typed question is never written anywhere (source scan of the files that hold it)
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ASKED_TTL_MS, clearSearchAsked, noteSearchLanding, otherMatches, takeSearchLanding,
} from '../src/services/search-asked.ts';

const r = (type: string, label: string, route: string, extra: Record<string, unknown> = {}) => ({ type, label, sublabel: 'In X', route, ...extra });
const RESULTS = [
  r('node', 'Dabigatran Reversal', '/tree/ich/node/ich-dabi-rev', { score: 0.1, preview: 'Give idarucizumab 5 g IV.' }),
  r('node', 'Dabigatran Critical', '/tree/anticoag-reversal/node/acr-dabigatran-critical'),
  r('drug', 'Idarucizumab', '/drug/idarucizumab', { drugId: 'idarucizumab', indication: 'dabigatran reversal' }),
  r('calculator', 'CHA2DS2-VASc', '/calculator/chads-vasc'),
  r('consult', 'Anticoagulant Reversal', '/tree/anticoag-reversal'),
];
const T0 = 1_000_000;

test('other matches: engine order, landed card excluded, nothing added', () => {
  const o = otherMatches({ results: RESULTS, route: '/tree/ich/node/ich-dabi-rev' });
  assert.deepEqual(o.map((x) => x.label), ['Dabigatran Critical', 'Idarucizumab', 'CHA2DS2-VASc', 'Anticoagulant Reversal']);
  // landing on the second result: the first stays, in its place
  const o2 = otherMatches({ results: RESULTS, route: '/tree/anticoag-reversal/node/acr-dabigatran-critical' });
  assert.deepEqual(o2.map((x) => x.label), ['Dabigatran Reversal', 'Idarucizumab', 'CHA2DS2-VASc', 'Anticoagulant Reversal']);
  // verbatim preview survives
  assert.equal(o2[0].preview, 'Give idarucizumab 5 g IV.');
});

test('other matches: the same card twice is listed once; a single result leaves none', () => {
  const dup = [...RESULTS, RESULTS[1]];
  assert.equal(otherMatches({ results: dup, route: '/tree/ich/node/ich-dabi-rev' }).length, 4);
  assert.deepEqual(otherMatches({ results: [RESULTS[0]], route: '/tree/ich/node/ich-dabi-rev' }), []);
});

test('only an in-consult card gets a strip', () => {
  for (const picked of [RESULTS[2], RESULTS[3], RESULTS[4]]) {
    clearSearchAsked();
    noteSearchLanding('how do I reverse dabigatran', RESULTS, picked, T0);
    assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 10), null, picked.type);
  }
  clearSearchAsked();
  noteSearchLanding('how do I reverse dabigatran', RESULTS, RESULTS[0], T0);
  const got = takeSearchLanding('ich', 'ich-dabi-rev', T0 + 10);
  assert.equal(got?.asked, 'how do I reverse dabigatran');
  assert.equal(got?.results.length, 5);
});

test('a blank question or no results gives no strip', () => {
  clearSearchAsked();
  noteSearchLanding('   ', RESULTS, RESULTS[0], T0);
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 1), null);
  noteSearchLanding('dabigatran', [], RESULTS[0], T0);
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 1), null);
});

test('the note is consumed once, must match the card, and expires', () => {
  clearSearchAsked();
  noteSearchLanding('q', RESULTS, RESULTS[0], T0);
  assert.equal(takeSearchLanding('ich', 'some-other-card', T0 + 1), null, 'wrong card');
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 2), null, 'a wrong-card attempt still consumed it');
  noteSearchLanding('q', RESULTS, RESULTS[0], T0);
  assert.ok(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 1));
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 2), null, 'consumed');
  noteSearchLanding('q', RESULTS, RESULTS[0], T0);
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + ASKED_TTL_MS + 1), null, 'expired');
  noteSearchLanding('q', RESULTS, RESULTS[0], T0);
  clearSearchAsked();
  assert.equal(takeSearchLanding('ich', 'ich-dabi-rev', T0 + 1), null, 'cleared');
});

test('kept fields only: nothing beyond the result words is carried', () => {
  clearSearchAsked();
  noteSearchLanding('q', [{ ...RESULTS[0], score: 0.5, secret: 'x' } as never, RESULTS[1]], RESULTS[0], T0);
  const got = takeSearchLanding('ich', 'ich-dabi-rev', T0 + 1)!;
  assert.deepEqual(Object.keys(got.results[0]).sort(), ['label', 'preview', 'route', 'sublabel', 'type']);
});

test('PRIVACY: the files that hold or draw the question never reach a store, the address, the console or the network', () => {
  const FORBIDDEN = /localStorage|sessionStorage|indexedDB|storageSet|storageGet|history\.(push|replace)State|location\.(hash|href|search)\s*=|console\.|sinkTrack|track\(|fetch\(|XMLHttpRequest|sendBeacon|supabase/i;
  for (const f of ['src/services/search-asked.ts', 'src/components/search-landing-ui.ts']) {
    const src = readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(src, FORBIDDEN, f);
  }
});

test('wiring: Home hands the strip the results it already produced; the sheet is a registered overlay', () => {
  const dash = readFileSync(new URL('../src/components/dashboard.ts', import.meta.url), 'utf8');
  assert.match(dash, /noteSearchLanding\(searchInput\.value, lastResults, r,/);
  assert.equal((dash.match(/noteSearchLanding\(/g) ?? []).length, 1);
  const hist = readFileSync(new URL('../src/services/consult-history.ts', import.meta.url), 'utf8');
  assert.match(hist, /'\.asked-sheet-overlay'/);
  const flow = readFileSync(new URL('../src/components/consult-flow.ts', import.meta.url), 'utf8');
  // the strip is only built beside the active card, and only while it is the landed card
  assert.match(flow, /landing\.nodeId === currentNode\.id\) stackContainer\.appendChild\(buildAskedStrip/);
});

test('PRIVACY: leaving the consult screen clears the landed question', () => {
  const flow = readFileSync(new URL('../src/components/consult-flow.ts', import.meta.url), 'utf8');
  const body = flow.slice(flow.indexOf('export function leaveConsultScreen'));
  const fn = body.slice(0, body.indexOf('\n}\n'));
  assert.match(fn, /\blanding = null\b/);
});
