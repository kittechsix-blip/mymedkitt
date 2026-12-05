// Open-consult strip: slotInk picks the legible ink for a slot colour (src/services/open-consults.ts, compiled to docs/).
// Run: node --test scripts/consult-slot-strip.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SLOT_COLOURS, slotInk } from '../docs/services/open-consults.js';

const WHITE = '#FFFFFF';
const DARK = '#1E0803';
const EXPECTED: Record<string, string> = { Blue: WHITE, Purple: WHITE, Gold: DARK, Cyan: DARK, Slate: WHITE, Magenta: WHITE };

test('slotInk: every slot colour gets the expected ink', () => {
  assert.equal(SLOT_COLOURS.length, 6);
  for (const c of SLOT_COLOURS) assert.equal(slotInk(c.hex), EXPECTED[c.name], c.name);
});

test('slotInk: bad hex falls back to white', () => {
  for (const bad of ['', 'nope', '#12', '#GGGGGG', undefined as unknown as string]) assert.equal(slotInk(bad), WHITE);
});

test('slotInk: accepts a hex without the hash, any case', () => {
  assert.equal(slotInk('ca8a04'), DARK);
  assert.equal(slotInk('#2563eb'), WHITE);
});
