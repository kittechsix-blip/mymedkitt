/**
 * Gate for "land with the details open": a card reached by Home search opens its More Details and
 * sits just under the header. The DOM part is proved in a browser; this pins the pure rule and the
 * wiring (only the search-landing branch of renderConsultFlow calls it).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LANDING_GAP_PX, LANDING_OPEN_SELECTOR, landingScrollTop } from '../src/services/search-landing.ts';

test('landingScrollTop puts the card top exactly the gap under the header', () => {
  // card 400 px down the viewport, header bottom at 120, already scrolled 50: move 272 further
  assert.equal(landingScrollTop(50, 400, 120), 50 + 400 - 120 - LANDING_GAP_PX);
  // a card already above the header scrolls back up
  assert.equal(landingScrollTop(900, 60, 120), 900 + 60 - 120 - 8);
  // never negative
  assert.equal(landingScrollTop(0, 100, 120), 0);
  assert.equal(landingScrollTop(10, 0, 500), 0);
  assert.equal(landingScrollTop(0, 300, 120, 0), 180);
});

test('the opening rule names only the More Details accordion, not tabs, drug expandables or References', () => {
  assert.equal(LANDING_OPEN_SELECTOR, 'details.card-accordion');
  const card = readFileSync(new URL('../src/components/decision-card.ts', import.meta.url), 'utf8');
  assert.match(card, /details\.className = 'card-accordion'/, 'More Details is the card-accordion');
  assert.equal(card.match(/className = 'card-accordion'/g)?.length, 1, 'card-accordion is used for nothing else');
});

for (const file of ['src/components/consult-flow.ts', 'docs/components/consult-flow.js']) {
  test(`${file}: only the search-landing branch opens sections; walking the consult never does`, () => {
    const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.equal(src.match(/LANDING_OPEN_SELECTOR/g)?.length, 2, 'selector imported and used once');
    assert.equal(src.match(/\blandSearchResult\(/g)?.length, 2, 'defined once, called once');
    const call = src.indexOf('landSearchResult(activeCard)');
    const jump = src.lastIndexOf('if (jumpValid)', call);
    assert.ok(call > 0 && jump > 0 && call - jump < 400, 'the one call sits inside the jumpValid branch');
    assert.match(src.slice(jump, call), /requestAnimationFrame/, 'after the card has rendered');
    assert.doesNotMatch(src.replace(/function landSearchResult[\s\S]*?\n}\n/, ''), /\.open = true/, 'nothing else force-opens a details element');
  });
}
