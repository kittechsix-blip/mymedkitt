// A card landed on from Home search or a link has no history: Back follows the consult's own order, pills open sections.
// Compiled engine: docs/services/*.js (run `bunx tsc --skipLibCheck --noUnusedLocals false` first).
// Run: node --test scripts/natural-nav.test.ts
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { ConsultFlowController } from '../docs/services/consult-flow-controller.js';
import { naturalPreviousId, sectionFirstId, stepsFromEntry } from '../docs/services/natural-nav.js';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};
beforeEach(() => store.clear());

const q = (id: string, module: number, ...next: string[]): any => ({
  id, module, type: 'question', title: id, body: id, options: next.map((n, i) => ({ label: `opt${i}`, next: n })),
});
const info = (id: string, module: number, next?: string): any => ({ id, module, type: 'info', title: id, body: id, next });
const end = (id: string, module: number): any => ({ id, module, type: 'result', title: id, body: id });

// Section 1: a -> b -> (c | d). Section 2: c -> e (door), d -> e. Section 3: f is reached from e. g is an orphan in section 3.
const NODES: any[] = [
  q('a', 1, 'b'), info('b', 1, 'x'), q('x', 1, 'c', 'd'),
  info('c', 2, 'e'), info('d', 2, 'e'), q('e', 2, 'f'),
  end('f', 3), info('g', 3, 'f'),
];

test('shortest-path parent is the card before (config order breaks ties)', () => {
  assert.equal(naturalPreviousId(NODES, 'e', 'a'), 'c');
  assert.equal(naturalPreviousId(NODES, 'c', 'a'), 'x');
  assert.equal(naturalPreviousId(NODES, 'f', 'a'), 'e');
});

test('the first card has nothing before it, nor the card this run started at', () => {
  assert.equal(naturalPreviousId(NODES, 'a', 'a'), null);
  assert.equal(naturalPreviousId(NODES, 'x', 'a', ['x']), null);
});

test('an orphan card falls back to a card that leads to it, else the nearest earlier section\'s first card', () => {
  // nothing leads to g: section 2's first card
  assert.equal(naturalPreviousId(NODES, 'g', 'a'), 'c');
  // z is only reached from an unreachable card: that card is still the one that leads to it
  assert.equal(naturalPreviousId([...NODES, info('y', 3, 'z'), end('z', 3)], 'z', 'a'), 'y');
});

test('section first card: a door nearest the first card; none for an unknown section', () => {
  assert.equal(sectionFirstId(NODES, 1, 'a'), 'a');
  assert.equal(sectionFirstId(NODES, 2, 'a'), 'c');
  assert.equal(sectionFirstId(NODES, 9, 'a'), null);
  assert.equal(stepsFromEntry(NODES, 'a').get('f'), 5);
});

function landed(id: string) {
  const ctl = new ConsultFlowController(NODES, 'T');
  ctl.startConsult('t', 'a');
  ctl.landOnNode(id);
  return ctl;
}
const cur = (c: ConsultFlowController) => c.getCurrentNode()?.id;

test('deep-link start: no history, yet Back steps to the card before and Next returns', () => {
  const ctl = landed('e');
  assert.equal(ctl.canGoBack(), false);
  assert.equal(ctl.naturalBackId('a', 'a'), 'c');
  assert.equal(ctl.goBackNatural('a', 'a')?.id, 'c');
  assert.equal(cur(ctl), 'c');
  assert.equal(ctl.forwardState().kind, 'continue');
  ctl.redo();
  assert.equal(cur(ctl), 'e');
  assert.equal(ctl.canGoBack(), true, 'the walk forward is now ordinary history');
});

test('Back on Back walks to the first card and then stops', () => {
  const ctl = landed('f');
  const seen: string[] = [];
  while (ctl.naturalBackId('a', 'a')) { ctl.goBackNatural('a', 'a'); seen.push(cur(ctl)!); }
  assert.deepEqual(seen, ['e', 'c', 'x', 'b', 'a']);
  assert.equal(ctl.goBackNatural('a', 'a'), null);
});

test('Back from an answered question card re-applies the answer on Next (option steps)', () => {
  const ctl = landed('c');
  ctl.goBackNatural('a', 'a'); // x
  const st = ctl.forwardState();
  assert.equal(st.kind, 'redo');
  ctl.redo();
  assert.equal(cur(ctl), 'c');
});

test('after a walk from the start, history Back is untouched and natural Back is not offered', () => {
  const ctl = new ConsultFlowController(NODES, 'T');
  ctl.startConsult('t', 'a');
  ctl.selectOption(0); // a -> b
  assert.equal(ctl.naturalBackId('a', 'a'), null);
  assert.equal(ctl.goBack()?.id, 'a');
  assert.equal(ctl.goBackNatural('a', 'a'), null);
});

test('section pill: landing on a later or earlier section\'s first card keeps Back working', () => {
  const ctl = landed('c');
  ctl.landOnNode(ctl.sectionFirstId(3, 'a')!);
  assert.equal(cur(ctl), 'f');
  assert.equal(ctl.naturalBackId('a', 'a'), 'e');
  ctl.landOnNode(ctl.sectionFirstId(1, 'a')!);
  assert.equal(cur(ctl), 'a');
  assert.equal(ctl.naturalBackId('a', 'a'), null);
});

test('Start over (reset) clears everything and goes to the first card', () => {
  const ctl = landed('e');
  ctl.goBackNatural('a', 'a');
  assert.equal(ctl.reset('a')?.id, 'a');
  assert.equal(ctl.getCardStack().length, 0);
  assert.equal(ctl.naturalBackId('a', 'a'), null);
});
