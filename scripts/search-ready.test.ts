/**
 * Gate for the Home search readiness rule: results always show from whatever index exists, but
 * nothing AUTO-NAVIGATES on a ranking that is not final.
 *
 *   - state machine (src/services/search-ready.ts): loading / ready / limited, listeners, retry
 *   - decideEnter: the one decision of what Enter may do
 *   - remembered Enter: carried out once, dropped by text change / leaving Home / expiry
 *   - source-level wiring check: dashboard.ts must route Enter through decideEnter(getSearchState())
 *     and may only click the first row on 'open-now'
 *
 * The wiring check reads source text. It proves the Enter handler still consults readiness and that
 * the click sits behind the 'open-now' branch (deleting the gate turns it red). It does NOT prove the
 * DOM behaviour (drop on tap/overlay/blur, status line); that is covered by the browser matrix run
 * with the fix, because the dashboard needs a DOM.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSearchReadiness, createPendingEnter, decideEnter, PENDING_ENTER_LIMIT_MS, type SearchState } from '../src/services/search-ready.ts';

function loaded() {
  const r = createSearchReadiness();
  r.start('node'); r.start('answer');
  r.settle('node', true); r.settle('answer', true);
  return r;
}

test('loading until both files are final AND the question index is built', () => {
  const r = createSearchReadiness();
  assert.equal(r.state(), 'loading');
  r.settle('node', true);
  assert.equal(r.state(), 'loading');
  r.settle('answer', true);
  assert.equal(r.state(), 'loading', 'files alone are not enough');
  r.built();
  assert.equal(r.state(), 'ready');
});

test('a build with only one file settled is still loading', () => {
  const r = createSearchReadiness();
  r.settle('node', true);
  r.built();
  assert.equal(r.state(), 'loading');
});

test('filesSettled needs BOTH files, not either', () => {
  const r = createSearchReadiness();
  assert.equal(r.filesSettled(), false);
  r.settle('node', true);
  assert.equal(r.filesSettled(), false);
  r.settle('answer', false);
  assert.equal(r.filesSettled(), true);
});

test('a failed file means limited, never ready', () => {
  const r = createSearchReadiness();
  r.settle('node', false); r.settle('answer', true); r.built();
  assert.equal(r.state(), 'limited');
});

test('listeners hear only real state changes, in order, and never "ready" early', () => {
  const r = createSearchReadiness();
  const seen: SearchState[] = [];
  r.onChange((s) => seen.push(s));
  r.settle('node', true);
  r.settle('answer', true);
  assert.deepEqual(seen, [], 'still loading: no change to report');
  r.built();
  assert.deepEqual(seen, ['ready']);
  r.built();
  assert.deepEqual(seen, ['ready'], 'no repeat');
  r.invalidate();
  r.built();
  assert.deepEqual(seen, ['ready', 'loading', 'ready']);
});

test('an unregistered listener is really gone', () => {
  const r = createSearchReadiness();
  let n = 0;
  const off = r.onChange(() => n++);
  off();
  r.settle('node', true); r.settle('answer', true); r.built();
  assert.equal(n, 0);
});

test('retry: limited -> loading -> ready once the failed file loads', () => {
  const r = createSearchReadiness();
  r.settle('node', false); r.settle('answer', true); r.built();
  const seen: SearchState[] = [];
  r.onChange((s) => seen.push(s));
  r.start('node');
  assert.equal(r.state(), 'loading');
  r.settle('node', true); r.built();
  assert.deepEqual(seen, ['loading', 'ready']);
});

test('decideEnter: only a final ranking opens at once; loading holds; limited retries; empty does nothing', () => {
  assert.equal(decideEnter('ready', 'dka'), 'open-now');
  assert.equal(decideEnter('loading', 'dka'), 'hold');
  assert.equal(decideEnter('limited', 'dka'), 'retry');
  for (const s of ['ready', 'loading', 'limited'] as const) assert.equal(decideEnter(s, '   '), 'ignore');
});

test('remembered Enter is carried out once, for the same text, on Home', () => {
  const e = createPendingEnter(PENDING_ENTER_LIMIT_MS, () => 0, () => {});
  e.remember('k 6.8 what do i give', () => {});
  assert.equal(e.isPending(), true);
  assert.equal(e.take('k 6.8 what do i give', true), true);
  assert.equal(e.take('k 6.8 what do i give', true), false, 'never twice');
});

test('remembered Enter is dropped when the text changed, Home was left, or it was dropped', () => {
  const mk = () => createPendingEnter(PENDING_ENTER_LIMIT_MS, () => 0, () => {});
  const a = mk(); a.remember('dka', () => {});
  assert.equal(a.take('dka fluids', true), false);
  assert.equal(a.isPending(), false);
  const b = mk(); b.remember('dka', () => {});
  assert.equal(b.take('dka', false), false);
  const c = mk(); c.remember('dka', () => {}); c.drop();
  assert.equal(c.take('dka', true), false);
});

test('remembered Enter expires after the limit and says so; a take before that cancels the timer', () => {
  const timers: { fn: () => void; ms: number; live: boolean }[] = [];
  const schedule = (fn: () => void, ms: number) => { const t = { fn, ms, live: true }; timers.push(t); return t; };
  const cancel = (h: unknown) => { (h as { live: boolean }).live = false; };
  const e = createPendingEnter(PENDING_ENTER_LIMIT_MS, schedule, cancel);
  let expired = 0;
  e.remember('dka', () => expired++);
  assert.equal(timers[0].ms, 6000);
  timers[0].fn();
  assert.equal(expired, 1);
  assert.equal(e.isPending(), false);
  assert.equal(e.take('dka', true), false, 'expired Enter is never carried out');
  e.remember('dka', () => expired++);
  assert.equal(e.take('dka', true), true);
  assert.equal(timers[1].live, false, 'take cancels the timer');
  // Enter twice: the second replaces the first, one timer left alive
  e.remember('a', () => {}); e.remember('a', () => {});
  assert.equal(timers.slice(2).filter((t) => t.live).length, 1);
});

test('state machine is shared by a loaded index', () => {
  const r = loaded();
  r.built();
  assert.equal(r.state(), 'ready');
});

// ---- wiring (source-level) -------------------------------------------------------------------

for (const file of ['src/components/dashboard.ts', 'docs/components/dashboard.js']) {
  test(`${file}: Enter consults readiness and clicks the first row only on 'open-now'`, () => {
    const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    const start = src.indexOf("ev.key === 'Enter'");
    const end = src.indexOf("ev.key === 'Escape'");
    assert.ok(start > 0 && end > start, 'Enter handler found');
    const block = src.slice(start, end);
    assert.match(block, /decideEnter\(\s*getSearchState\(\)/, 'Enter asks decideEnter(getSearchState(), ...)');
    const gate = block.indexOf("'open-now'");
    const click = block.indexOf('.click()');
    assert.ok(gate > 0 && click > gate, "the row click sits behind the 'open-now' branch");
    assert.equal(block.match(/\.click\(\)/g)?.length, 1, 'exactly one click in the Enter handler');
    assert.match(block, /'hold'/, 'loading holds the Enter');
    assert.match(block, /retrySearchIndexes\(\)/, 'limited retries');
  });
}

test('search-service: lazy fetches are abortable and retried on online', () => {
  const src = readFileSync(new URL('../src/services/search-service.ts', import.meta.url), 'utf8');
  assert.match(src, /new AbortController\(\)/);
  assert.match(src, /addEventListener\('online', retrySearchIndexes\)/);
  assert.equal((src.match(/fetchIndexJson</g) ?? []).length >= 2, true, 'both index loads use the timeout fetch');
});
