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

// ---- tighter wiring checks (source-level; each one pins a rule a reviewer showed could be removed) ----

const read = (f: string): string => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
/** Text from the first `from` to the next `to` after it; fails loudly if either marker is gone. */
function between(src: string, from: string, to: string): string {
  const a = src.indexOf(from);
  assert.ok(a >= 0, `marker not found: ${from}`);
  const b = src.indexOf(to, a + from.length);
  assert.ok(b > a, `end marker not found after: ${from} -> ${to}`);
  return src.slice(a, b);
}

for (const file of ['src/components/dashboard.ts', 'docs/components/dashboard.js']) {
  const src = read(file);

  test(`${file}: the Enter row click is gated by exactly action === 'open-now' (hold and retry never click)`, () => {
    const block = between(src, "ev.key === 'Enter'", "ev.key === 'Escape'");
    // the chain is `if (action === 'open-now') {..} else if (action === 'hold') {..} else if (action === 'retry') {..}`
    const i1 = block.search(/if \(action === 'open-now'\)/);
    const i2 = block.search(/else if \(action === 'hold'\)/);
    const i3 = block.search(/else if \(action === 'retry'\)/);
    assert.ok(i1 >= 0 && i2 > i1 && i3 > i2, "Enter handler is the open-now / hold / retry chain, with no widened condition");
    const openNow = block.slice(i1, i2), hold = block.slice(i2, i3), retry = block.slice(i3);
    assert.match(openNow, /\.click\(\)/, 'open-now clicks the first row');
    assert.doesNotMatch(hold, /\.click\(\)/, 'hold never clicks');
    assert.doesNotMatch(retry, /\.click\(\)/, 'retry never clicks');
    assert.match(hold, /startHold\(/, 'hold remembers the Enter');
  });

  test(`${file}: a remembered Enter is carried out only when the state turns ready, and dropped on limited`, () => {
    const handler = between(src, 'onSearchStateChange(', 'disposeDashboardSearch = ');
    assert.equal(handler.match(/\.take\(/g)?.length, 1, 'one take() in the state handler');
    const ready = between(handler, "state === 'ready'", "state === 'limited'");
    assert.match(ready, /\.take\(/, 'take() sits in the ready branch');
    assert.match(ready, /\.click\(\)/, 'the carried-out click sits in the ready branch');
    const limited = handler.slice(handler.indexOf("state === 'limited'"));
    assert.match(limited, /dropHold\(\)/, 'limited drops the held Enter');
    assert.doesNotMatch(limited, /\.take\(|\.click\(\)/, 'limited never carries an Enter out');
    assert.equal(src.match(/\.take\(/g)?.length, 1, 'no other take() anywhere in the dashboard');
  });

  test(`${file}: tap, overlay, blur, leaving Home and typing each drop the held Enter`, () => {
    const hold = between(src, 'function startHold', 'const unsubscribeState');
    assert.match(hold, /addEventListener\('pointerdown', onPointer, true\)/, 'pointerdown listener (capture) is armed');
    assert.match(hold, /onPointer[\s\S]*?dropHold\(\)/, 'a tap outside the field drops it');
    assert.match(hold, /OVERLAY_SELECTOR[\s\S]*?dropHold\(\)/, 'an overlay opening drops it');
    assert.match(hold, /info-modal-overlay\.active, #legal-modal\.active/, 'info and legal modals count as overlays');
    assert.match(hold, /observe\(document\.body/, 'the overlay observer is armed');
    assert.match(hold, /addEventListener\('blur', onAway\)/, 'blur drops it');
    assert.match(hold, /addEventListener\('hashchange', onAway\)/, 'leaving Home drops it');
    assert.match(hold, /onAway = \(\)(: void)? => dropHold\(\)/, 'onAway drops it');
    const input = between(src, "searchInput.addEventListener('input'", "searchInput.addEventListener('keydown'");
    assert.match(input, /dropHold\(\)/, 'typing drops it');
    assert.match(between(src, "ev.key === 'Escape'", 'Click-outside'), /dropHold\(\)/, 'Escape drops it');
  });
}

for (const file of ['src/services/search-service.ts', 'docs/services/search-service.js']) {
  const src = read(file);

  test(`${file}: a failed or timed-out fetch settles as failed, never ok`, () => {
    for (const [fn, part] of [['loadNodeIndex', 'node'], ['loadAnswerIndex', 'answer']] as const) {
      const body = src.slice(src.indexOf(`function ${fn}`));
      const upto = body.indexOf('finally');
      const fnText = body.slice(0, upto);
      const c = fnText.indexOf('catch');
      assert.ok(c > 0, `${fn} has a catch`);
      const tryPart = fnText.slice(0, c);
      const catchPart = fnText.slice(c);
      assert.match(tryPart, new RegExp(`settle\\('${part}', true\\)`), `${fn}: success settles ok`);
      assert.doesNotMatch(tryPart, new RegExp(`settle\\('${part}', false\\)`), `${fn}: success path never settles failed`);
      assert.match(catchPart, new RegExp(`settle\\('${part}', false\\)`), `${fn}: the catch settles failed`);
      assert.doesNotMatch(catchPart, /settle\('(node|answer)', true\)/, `${fn}: the catch never settles ok`);
    }
    assert.match(src, /if \(!res\.ok\)\s*throw/, 'a non-2xx response throws into the catch');
  });

  test(`${file}: the abort timer is armed with the timeout, wired to the request, and cleared`, () => {
    const fn = between(src, 'function fetchIndexJson', 'retrySearchIndexes');
    assert.match(src, /INDEX_FETCH_TIMEOUT_MS\s*=\s*90[_]?000/, 'timeout is 90 s');
    assert.match(fn, /setTimeout\(\s*\(\)\s*=>\s*ctl\.abort\(\)\s*,\s*INDEX_FETCH_TIMEOUT_MS\s*\)/, 'abort timer armed');
    assert.match(fn, /signal:\s*ctl\.signal/, 'the signal is passed to fetch');
    assert.match(fn, /finally\s*\{\s*clearTimeout\(timer\)/, 'the timer is cleared');
  });
}

// ---- the status line never moves the results (CSS) ----

test('style.css: while results show, the status line keeps a fixed two-line box; empty Home keeps the collapse', () => {
  for (const f of ['src/views/style.css', 'docs/style.css']) {
    const css = read(f);
    assert.match(css, /\.dashboard-hero-search__status:empty\s*\{\s*margin:\s*0;\s*\}/, `${f}: empty Home still collapses`);
    const m = /\.dashboard-hero-search:has\(\.dashboard-hero-search__results:not\(\[hidden\]\)\)\s+\.dashboard-hero-search__status\s*\{([^}]*)\}/.exec(css);
    assert.ok(m, `${f}: reserve rule found`);
    // 13px x line-height 1.5 = 19.5px a line; the longest message wraps to two lines at 375 px
    assert.match(m[1], /min-height:\s*39px/, `${f}: two lines reserved`);
    assert.match(m[1], /margin:\s*6px 4px 0/, `${f}: same margin as a showing status`);
    const base = /\.dashboard-hero-search__status\s*\{([^}]*)\}/.exec(css);
    assert.ok(base && /font-size:\s*13px/.test(base[1]), `${f}: reserve is sized for 13px type`);
  }
});
