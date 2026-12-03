/**
 * Gate for the Home "which consult?" chooser (src/services/search-tie.ts, pure; wiring in dashboard.ts).
 *   - the rule: exactly two consults, real titles, differing content, score gap pinned by literal numbers
 *   - every gold question: no chooser (Enter stays one action); the demonstration questions still offer it
 *   - the chooser state: default = engine top hit, Enter picks the highlighted one, arrows move, Escape closes
 *   - wiring (SOURCE-LEVEL: proves the calls and their order are present, not DOM behaviour; the DOM is proved
 *     in a browser): closes on edit and on any state change, a pick only opens a card on a ready index,
 *     a choice button opens its own card, the covered rows are inert, the status line carries the sentence
 * The scripts/search-heldout.ts set is never read here.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { routeFor } from '../src/services/question-search.ts';
import type { SearchResult } from '../src/services/search-service.ts';
import { chooserKey, findTie, keyTerms, MAX_SCORE_GAP, MAX_TERM_CONSULTS, moveChooser, openChooser, type NodeCard, type TieCatalog } from '../src/services/search-tie.ts';
import { loadCorpus, loadInput } from './search-corpus.ts';
import { GOLD } from './search-gold.ts';

const TITLES: Record<string, string> = { ich: 'Intracerebral Hemorrhage', ar: 'Anticoagulant Reversal', third: 'Third Consult', same1: 'Same Name', same2: 'same name' };
const card = (tree: string, id: string, title: string, body = tree + ' body'): NodeCard => ({ treeId: tree, id, title, summary: tree + ' summary', body, recommendation: '' });
const cat = (cards: NodeCard[], titles = TITLES): TieCatalog => ({ cards, titleOf: (t) => titles[t] });
const res = (tree: string, id: string, label: string, score?: number): SearchResult =>
  ({ type: 'node', label, sublabel: 'In: ' + tree.replace(/-/g, ' '), route: `/tree/${tree}/node/${id}`, score });

const CARDS = [card('ich', 'a', 'Dabigatran Reversal'), card('ar', 'b', 'Dabigatran (Pradaxa) Reversal')];
const A = res('ich', 'a', 'Dabigatran Reversal', -0.5);
const B = res('ar', 'b', 'Dabigatran (Pradaxa) Reversal', -0.45);

test('keyTerms drops bracketed text, case, stop words and order', () => {
  assert.equal(keyTerms('Dabigatran (Pradaxa) Reversal'), 'dabigatran reversal');
  assert.equal(keyTerms('Reversal of the Dabigatran'), 'dabigatran reversal');
  assert.equal(keyTerms(undefined), '');
});

test('the score gap is pinned at 0.1 by literal numbers (0.09 apart ties, 0.11 apart does not)', () => {
  assert.equal(MAX_SCORE_GAP, 0.1);
  const at = (score: number) => findTie([A, { ...B, score }], cat(CARDS));
  assert.ok(at(-0.5 + 0.09), '0.09 apart');
  assert.equal(at(-0.5 + 0.11), null, '0.11 apart');
  assert.equal(at(-0.5 - 0.11), null, '0.11 apart, other direction');
  assert.equal(at(-0.5 + 1.0), null, '1.0 apart');
});

test('same title in exactly two consults, real titles, differing content: tie, engine order kept', () => {
  const t = findTie([A, B, res('x', 'z', 'Other')], cat(CARDS));
  assert.ok(t);
  assert.deepEqual(t.map((c) => c.consult), ['Intracerebral Hemorrhage', 'Anticoagulant Reversal']);
  assert.equal(t[0].result, A);
  assert.equal(t[1].result, B);
});

test('edges: zero, one, same consult, drug, consult card, other titles, missing score', () => {
  const c = cat(CARDS);
  assert.equal(findTie([], c), null);
  assert.equal(findTie([A], c), null);
  assert.equal(findTie([A, res('ich', 'a2', 'Dabigatran Reversal', -0.5)], cat([...CARDS, card('ich', 'a2', 'Dabigatran Reversal')])), null, 'same consult');
  const drug: SearchResult = { type: 'drug', label: 'Dabigatran Reversal', sublabel: 'In: Anticoagulants', route: '/drugs', drugId: 'd' };
  const consult: SearchResult = { type: 'consult', label: 'Dabigatran Reversal', sublabel: 'Heme', route: '/tree/ar' };
  assert.equal(findTie([A, drug], c), null);
  assert.equal(findTie([drug, A], c), null);
  assert.equal(findTie([A, consult], c), null);
  assert.equal(findTie([A, res('ar', 'b', 'Idarucizumab Dose', -0.45)], c), null, 'different title');
  const noScore = findTie([{ ...A, score: undefined }, { ...B, score: undefined }], c);
  assert.ok(noScore, 'missing scores: the other rules decide');
});

test('rule 5: labels come from real consult titles only; unknown or equal titles give no chooser', () => {
  assert.equal(findTie([A, B], cat(CARDS, { ich: 'Intracerebral Hemorrhage' })), null, 'one title unknown');
  assert.equal(findTie([A, B], cat(CARDS, {})), null, 'both unknown');
  assert.equal(findTie([A, B], cat(CARDS, { ich: 'Same Name', ar: 'same name' })), null, 'equal titles');
  assert.equal(findTie([A, B], cat(CARDS, { ich: '   ', ar: 'Anticoagulant Reversal' })), null, 'blank title');
  // the sublabel text ("In: ich") is never used as a label
  const t = findTie([A, B], cat(CARDS));
  assert.ok(t && t.every((c) => !/^ich$|^ar$/.test(c.consult)));
});

test('a consult whose title is just its id (or the id with spaces) gives no raw-id label', () => {
  for (const bad of ['a-r', 'A-R', 'a r']) {
    const cards = [card('ich', 'a', 'Dabigatran Reversal'), card('a-r', 'b', 'Dabigatran (Pradaxa) Reversal')];
    const b = res('a-r', 'b', 'Dabigatran (Pradaxa) Reversal', -0.45);
    assert.equal(findTie([A, b], cat(cards, { ich: 'Intracerebral Hemorrhage', 'a-r': bad })), null, bad);
    assert.equal(findTie([b, A], cat(cards, { ich: 'Intracerebral Hemorrhage', 'a-r': bad })), null, bad + ' first');
  }
  const cards = [card('ich', 'a', 'Dabigatran Reversal'), card('a-r', 'b', 'Dabigatran (Pradaxa) Reversal')];
  assert.ok(findTie([A, res('a-r', 'b', 'Dabigatran (Pradaxa) Reversal', -0.45)], cat(cards, { ich: 'Intracerebral Hemorrhage', 'a-r': 'A-R Reversal' })), 'a real title that merely contains the id is fine');
});

test('rule 6: exactly two consults carry the card anywhere in the index; three or more give no chooser', () => {
  assert.ok(findTie([A, B], cat(CARDS)));
  assert.equal(findTie([A, B], cat([...CARDS, card('third', 'c', 'Dabigatran Reversal')])), null, 'a third consult has it, outside the top two');
  assert.equal(findTie([A, B], cat([...CARDS, card('third', 'c', 'Reversal of Dabigatran')])), null, 'a third with the same key terms');
  assert.ok(findTie([A, B], cat([...CARDS, card('ich', 'a9', 'Dabigatran Reversal')])), 'a second card in an already-counted consult is not a third consult');
  assert.equal(findTie([A, B], cat([CARDS[0]])), null, 'the second consult is not in the index');
});

test('rule 8: a title made only of terms that many consults use is a section heading, not a topic', () => {
  assert.equal(MAX_TERM_CONSULTS, 2);
  const heading = (n: number): NodeCard[] => {
    const out = [card('ich', 'a', 'Reversal Criteria'), card('ar', 'b', 'Criteria Reversal')];
    for (let i = 0; i < n; i++) out.push(card('t' + i, 'x', 'Reversal criteria summary ' + i)); // other consults whose card titles use both words
    return out;
  };
  const a = res('ich', 'a', 'Reversal Criteria', -0.5), b = res('ar', 'b', 'Criteria Reversal', -0.5);
  assert.equal(findTie([a, b], cat(heading(1))), null, 'terms used by 3 consults: a third consult uses both words');
  assert.ok(findTie([a, b], cat(heading(0))), 'terms used by just the two: specific');
  // one specific word is enough
  const mixed = [...heading(5), card('ich', 'c', 'Reversal Zzyzx Criteria'), card('ar', 'd', 'Criteria Zzyzx Reversal')];
  assert.ok(findTie([res('ich', 'c', 'Reversal Zzyzx Criteria', -0.5), res('ar', 'd', 'Criteria Zzyzx Reversal', -0.5)], cat(mixed)));
});

test('rule 7: the same content gives no chooser; any one differing field gives one; a missing card gives none', () => {
  const same = (over: Partial<NodeCard>): NodeCard[] => [{ ...CARDS[0], summary: 'S', body: 'B  b', recommendation: 'R' }, { ...CARDS[1], summary: 'S', body: ' B b ', recommendation: 'R', ...over }];
  assert.equal(findTie([A, B], cat(same({}))), null, 'equal after whitespace normalising');
  assert.ok(findTie([A, B], cat(same({ summary: 'S2' }))), 'summary differs');
  assert.ok(findTie([A, B], cat(same({ body: 'other' }))), 'body differs');
  assert.ok(findTie([A, B], cat(same({ recommendation: 'R2' }))), 'recommendation differs');
  assert.equal(findTie([res('ich', 'zz', 'Dabigatran Reversal', -0.5), B], cat(CARDS)), null, 'card not in the index');
});

test('chooser state: the engine top hit is highlighted; Enter picks the highlighted; arrows wrap; Escape closes; other keys are not handled', () => {
  const [c0, c1] = findTie([A, B], cat(CARDS))!;
  let s = openChooser([c0, c1]);
  assert.equal(s.sel, 0, 'default is the engine top hit');
  assert.equal(chooserKey(s, 'Enter').action.kind === 'pick' && (chooserKey(s, 'Enter').action as { choice: unknown }).choice, c0, 'Enter picks the top hit by default');
  s = chooserKey(s, 'ArrowDown').state;
  assert.equal(s.sel, 1);
  const pick = chooserKey(s, 'Enter').action;
  assert.ok(pick.kind === 'pick' && pick.choice === c1 && pick.choice.result.route === '/tree/ar/node/b', 'Enter picks the second after ArrowDown');
  assert.equal(chooserKey(s, 'ArrowDown').state.sel, 0, 'wraps');
  assert.equal(chooserKey(openChooser([c0, c1]), 'ArrowUp').state.sel, 1, 'wraps up');
  assert.equal(moveChooser(s, 2).sel, 1);
  assert.equal(chooserKey(s, 'Escape').action.kind, 'close');
  for (const k of ['a', 'Tab', 'Backspace', ' ']) assert.equal(chooserKey(s, k).handled, false, k);
});

// ---- real data ----

const input = await loadInput();
const titleMap = new Map(input.consults.map((c) => [c.id, c.title]));
const real: TieCatalog = { cards: input.nodes as NodeCard[], titleOf: (t) => titleMap.get(t) };
const { index } = await loadCorpus();
const asResults = (q: string): SearchResult[] =>
  index.search(q, 12).results.map((r) => ({
    type: (r.doc.kind === 'calc' ? 'calculator' : r.doc.kind) as SearchResult['type'],
    label: r.doc.title, sublabel: r.doc.subtitle, route: routeFor(r.doc), score: r.score,
  }));

test('every gold question: no chooser, Enter stays one action', () => {
  assert.ok(GOLD.length >= 60);
  assert.deepEqual(GOLD.filter((g) => findTie(asResults(g.q), real)).map((g) => g.q), []);
});

test('demonstration questions still offer the two consults by their real titles', () => {
  const t = findTie(asResults('how do I reverse dabigatran'), real);
  assert.ok(t);
  assert.deepEqual(t.map((c) => [c.consult, c.result.label]), [
    ['Intracerebral Hemorrhage', 'Dabigatran Reversal'],
    ['Anticoagulant Reversal', 'Dabigatran (Pradaxa) Reversal'],
  ]);
  assert.equal(t[0].result.route, '/tree/ich/node/ich-dabi-rev');
});

test('a second demonstration: transcutaneous pacing is offered between its two consults', () => {
  const t = findTie(asResults('transcutaneous pacing settings'), real);
  assert.ok(t);
  assert.deepEqual(t.map((c) => c.consult), ['Bradycardic Arrest', 'Pacemaker & ICD Emergencies']);
});

test('consults whose category title is their id (hand-infections) never produce a raw-id label', () => {
  for (const q of ['felon pulp space abscess', 'chronic paronychia']) assert.equal(findTie(asResults(q), real), null, q);
});

test('generic headings shared by many consults never offer a chooser', () => {
  for (const q of ['discharge criteria', 'imaging', 'observation', 'positioning', 'steroids', 'diagnostic criteria', 'contraindications', 'equipment']) assert.equal(findTie(asResults(q), real), null, q);
});

// ---- wiring (source-level) ----

for (const file of ['src/components/dashboard.ts', 'docs/components/dashboard.js']) {
  const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const between = (from: string, to: string): string => {
    const a = src.indexOf(from);
    assert.ok(a >= 0, `marker: ${from}`);
    const b = src.indexOf(to, a + from.length);
    assert.ok(b > a, `end marker: ${to}`);
    return src.slice(a, b);
  };

  test(`${file}: the chooser is only offered where Enter would open, never on hold or limited`, () => {
    assert.equal(src.match(/\bfindTie\(/g)?.length, 1, 'findTie is called in exactly one place');
    const enter = between("ev.key === 'Enter'", "ev.key === 'Escape'");
    assert.match(enter.slice(enter.indexOf("'open-now'"), enter.indexOf("'hold'")), /offerChoice\(/);
    assert.doesNotMatch(enter.slice(enter.indexOf("'hold'")), /offerChoice\(/);
    const ready = between("if (state === 'ready')", "else if (state === 'limited')");
    assert.match(ready, /offerChoice\(/, 'a held Enter that becomes ready may offer it');
    const limited = between("else if (state === 'limited')", 'disposeDashboardSearch = () =>');
    assert.doesNotMatch(limited, /offerChoice\(/);
  });

  test(`${file}: a tap on a result row asks only on a ready index and only for one of the two tied cards`, () => {
    const row = between("li.addEventListener('click'", "li.addEventListener('keydown'");
    assert.match(row, /getSearchState\(\) === 'ready' && offerChoice\(r\)\)\s*return/, 'ready check first, then the tie check; a tie stops the open');
    assert.ok(row.indexOf('offerChoice(r)') < row.indexOf('navigateToResult(r)'), 'the chooser is tried before the row opens');
    const offer = between('function offerChoice', 'const unsubscribeState');
    assert.match(offer, /tie\.findIndex\(\(c\) => c\.result === tapped\)/, 'the tapped row must be one of the two tied results');
    assert.match(offer, /if \(tappedAt < 0\)\s*return false/, 'a tap on any other row opens it as before');
    assert.match(offer, /sel: tappedAt/, 'the tapped card starts selected (Enter: the top hit)');
    assert.match(src, /Two consults have a card with this title\. Choose one\.'/, 'tap wording does not mention Enter');
  });

  test(`${file}: the chooser closes on editing and on every search-state change`, () => {
    assert.match(between("searchInput.addEventListener('input'", "searchInput.addEventListener('keydown'"), /closeChooser\(\)/, 'editing closes it');
    const first = between('onSearchStateChange((state) => {', "const text = searchInput.value;");
    assert.match(first, /closeChooser\(\)/, 'a state change closes it before anything else');
  });

  test(`${file}: a pick opens a card only on a ready index, through the one navigate path, and each button opens its own card`, () => {
    const pick = between('function pickChoice(', 'function onChooserKey');
    assert.match(pick, /getSearchState\(\) !== 'ready'\)\s*return/, 'not ready: closes and opens nothing');
    assert.ok(pick.indexOf("!== 'ready'") < pick.indexOf('navigateToResult('), 'the ready check comes before the navigation');
    assert.equal(src.match(/navigateToResult\(c\.result\)/g)?.length, 1);
    assert.match(src, /b\.addEventListener\('click', \(\) => pickChoice\(c\)\)/, 'the button built for c opens c');
    const keys = between('function onChooserKey', 'function offerChoice');
    assert.match(keys, /pickChoice\(r\.action\.choice\)/, 'Enter opens the chooser state\'s highlighted choice');
    assert.doesNotMatch(keys, /navigateToResult|\.click\(\)|router\./, 'the key path has no other way to navigate');
  });

  test(`${file}: Close behaves like Escape (SOURCE-LEVEL: proves the click is stopped before the outside-click handler could hide the list)`, () => {
    const close = between("setAttribute('aria-label', 'Close')", 'el.addEventListener');
    assert.match(close, /ev\.stopPropagation\(\)/, 'the click does not reach the document outside-click handler');
    assert.ok(close.indexOf('stopPropagation') < close.indexOf('closeChooser()'), 'stopped before the chooser is removed');
    assert.doesNotMatch(close, /hidden|innerHTML|value = ''/, 'it touches neither the list nor the text');
    assert.match(src, /dashboardOutsideClick = \(ev[\s\S]{0,400}resultsList\.hidden = true/, 'the outside-click handler that Close must not reach still hides the list');
  });

  test(`${file}: the tie lookup is warmed in idle time only when ready, and the status sentence is the two-consults wording`, () => {
    const warm = between('function warmTieSoon', '// ---- "Which consult?"');
    assert.match(warm, /getSearchState\(\) === 'ready'\)\s*warmTie\(getNodeCards\(\)\)/);
    assert.match(warm, /requestIdleCallback/);
    assert.match(between("if (state === 'ready')", "else if (state === 'limited')"), /warmTieSoon\(\)/);
    assert.match(src, /Two consults have a card with this title\. Choose one, or press Enter for the first\./);
    assert.doesNotMatch(src, /This answer is in two consults/);
  });

  test(`${file}: covered rows are inert, the status line carries the sentence, the close control is labelled`, () => {
    const offer = between('function offerChoice', 'const unsubscribeState');
    assert.match(offer, /resultsList\.inert = true/);
    assert.match(between('function closeChooser', 'function showSelection'), /resultsList\.inert = false/);
    assert.match(between('function updateStatus', 'function stopHold'), /if \(chooser\)\s*t = chooser\.byTap \? CHOOSER_LEAD_TAP : CHOOSER_LEAD;/);
    assert.match(offer, /setAttribute\('aria-label', 'Close'\)/);
    assert.match(offer, /titleOf: getConsultTitle/, 'labels come from the consult header\'s own title lookup');
    assert.match(offer, /cards: getNodeCards\(\)/, 'the exactly-two count reads the whole node index');
    assert.match(src, /openChooser\(choices\)/, 'the highlighted choice starts at the engine top hit');
  });
}
