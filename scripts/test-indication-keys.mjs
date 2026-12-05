// Indication keys (drug window dose finder): src/components/indication-keys.ts, compiled to docs/.
// Run: node scripts/test-indication-keys.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchIndicationKeys, wideFlags, indicationTokens } from '../docs/components/indication-keys.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';

test('ketamine: RSI induction maps to the card RSI induction', () => {
  const ket = ALL_DRUGS.find((d) => d.id === 'ketamine');
  const heads = ket.dosing.map((x) => x.indication);
  const inds = ['Burns analgesia', 'Burns procedural sedation', 'RSI induction', 'Refractory SE', 'Acute agitation (refractory)', 'SCD adjunct analgesia'];
  const map = matchIndicationKeys(inds, heads);
  assert.equal(map.length, inds.length);
  assert.ok(map[2] >= 0, 'RSI induction is a key');
  assert.equal(heads[map[2]].toLowerCase(), 'rsi induction');
});

test('age <5 never matches age >5', () => {
  assert.deepEqual(matchIndicationKeys(['age <5'], ['age >5']), [-1]);
  assert.deepEqual(matchIndicationKeys(['age <5'], ['age >5', 'Age <5']), [1]);
  assert.ok(indicationTokens('age >= 5').includes('>'));
});

test('a tie gives -1, a duplicate gives -1', () => {
  assert.deepEqual(matchIndicationKeys(['seizure'], ['seizure adult', 'seizure child']), [-1]);
  assert.deepEqual(matchIndicationKeys(['sepsis', 'sepsis'], ['sepsis']), [-1, -1]);
  assert.deepEqual(matchIndicationKeys(['sepsis', 'asthma'], ['Asthma', 'Sepsis']), [1, 0]);
  assert.deepEqual(matchIndicationKeys(['nothing'], ['else']), [-1]);
});

test('wideFlags: long takes the row; a lone short item before a long one or at the end takes it too', () => {
  const long = 'x'.repeat(41);
  assert.deepEqual(wideFlags(['a', 'b', 'c', 'd']), [false, false, false, false]);
  assert.deepEqual(wideFlags(['a', long]), [true, true]);
  assert.deepEqual(wideFlags(['a', 'b', long]), [false, false, true]);
  assert.deepEqual(wideFlags(['a', 'b', 'c']), [false, false, true]);
  assert.deepEqual(wideFlags([long, 'a']), [true, true]);
});

test('all drugs: every key index in range, no two indications share a card', () => {
  let keys = 0, total = 0;
  for (const d of ALL_DRUGS) {
    const map = matchIndicationKeys(d.indications, d.dosing.map((x) => x.indication));
    const seen = new Set();
    map.forEach((c, i) => {
      total++;
      if (c < 0) return;
      assert.ok(c < d.dosing.length, `${d.id}: ${d.indications[i]}`);
      assert.ok(!seen.has(c), `${d.id}: two indications on card ${c}`);
      seen.add(c);
      keys++;
    });
  }
  console.log(`keys ${keys} of ${total}`);
  assert.ok(keys > 0);
});
