// Med-Calc drawer grouping logic.   node --test scripts/calc-drawer.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawerLetter, groupForDrawer, drawerCountText } from '../src/components/calc-drawer.ts';

test('drawerLetter: A-Z, lowercase, non-letters go to #', () => {
  assert.equal(drawerLetter('Wells PE'), 'W');
  assert.equal(drawerLetter('anion gap'), 'A');
  assert.equal(drawerLetter('(ALT) Something'), '#');
  assert.equal(drawerLetter('4AT Delirium'), '#');
  assert.equal(drawerLetter(''), '#');
});

const c = (title) => ({ title });

test('grouping preserves item order and first-appearance group order', () => {
  const calcs = [c('Wells'), c('APGAR'), c('(ALT)'), c('Well-2'), c('Anion'), c('4AT')];
  const g = groupForDrawer(calcs, '');
  assert.deepEqual(g.map((x) => x.name), ['W', 'A', '#']);
  assert.deepEqual(g[0].items.map((x) => x.title), ['Wells', 'Well-2']);
  assert.deepEqual(g[1].items.map((x) => x.title), ['APGAR', 'Anion']);
  assert.deepEqual(g[2].items.map((x) => x.title), ['(ALT)', '4AT']);
});

test('query gives a single Matches group in given order', () => {
  const calcs = [c('Zed'), c('Alpha')];
  const g = groupForDrawer(calcs, ' al ');
  assert.equal(g.length, 1);
  assert.equal(g[0].name, 'Matches');
  assert.deepEqual(g[0].items, calcs);
});

test('empty input gives no groups', () => {
  assert.deepEqual(groupForDrawer([], ''), []);
  assert.deepEqual(groupForDrawer([], 'x'), []);
});

test('count text, including singular', () => {
  assert.equal(drawerCountText(12, false), '12 calculators');
  assert.equal(drawerCountText(1, false), '1 calculator');
  assert.equal(drawerCountText(12, true), '12 matches');
  assert.equal(drawerCountText(1, true), '1 match');
  assert.equal(drawerCountText(0, true), '0 matches');
});
