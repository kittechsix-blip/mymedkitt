/**
 * Gate for the result-card closing plate: the pure marking rules, and the wiring in renderActiveResult
 * (source and compiled). The DOM part is proved in a browser.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { splitLeadingBullet, isChapterLabel } from '../src/services/result-plate.ts';

test('splitLeadingBullet splits a leading bullet and rebuilds the text exactly', () => {
  assert.deepEqual(splitLeadingBullet('• Give 1 g'), { lead: '', glyph: '• ', rest: 'Give 1 g' });
  assert.deepEqual(splitLeadingBullet('  • Give 1 g'), { lead: '  ', glyph: '• ', rest: 'Give 1 g' });
  for (const t of ['• a', '  • b c', '•\tx', '• ']) {
    const s = splitLeadingBullet(t);
    assert.ok(s, t);
    assert.equal(s.lead + s.glyph + s.rest, t);
  }
});

test('splitLeadingBullet returns null without a bullet followed by whitespace', () => {
  assert.equal(splitLeadingBullet('Give 1 g'), null);
  assert.equal(splitLeadingBullet('•x'), null);
  assert.equal(splitLeadingBullet('a • b'), null);
  assert.equal(splitLeadingBullet(''), null);
});

test('isChapterLabel is true only for a lone bold line ending in a colon', () => {
  assert.equal(isChapterLabel('Presentation:', ['STRONG'], 'Presentation:'), true);
  assert.equal(isChapterLabel(' Presentation: ', ['STRONG'], 'Presentation:'), true);
  assert.equal(isChapterLabel('CRITICAL: Discontinue the drug', ['STRONG'], 'CRITICAL:'), false);
  assert.equal(isChapterLabel('Presentation', ['STRONG'], 'Presentation'), false);
  assert.equal(isChapterLabel('A: B:', ['STRONG', 'STRONG'], 'A:'), false);
  assert.equal(isChapterLabel('Presentation:', ['EM'], 'Presentation:'), false);
  assert.equal(isChapterLabel('Presentation:', [], ''), false);
});

for (const path of ['../src/components/decision-card.ts', '../docs/components/decision-card.js']) {
  test(`renderActiveResult wires the plate in ${path}`, () => {
    const src = readFileSync(new URL(path, import.meta.url), 'utf8');
    const start = src.indexOf('function renderActiveResult');
    assert.ok(start > 0);
    const end = src.indexOf('Shared render helpers', start);
    const fn = src.slice(start, end);
    assert.match(fn, /renderSafetyBanner\(card, node\)/);
    assert.match(fn, /markResultBody\(body\)/);
    assert.ok(fn.includes('Pathway end'));
    assert.ok(fn.includes('Recommendation'));
  });
}
