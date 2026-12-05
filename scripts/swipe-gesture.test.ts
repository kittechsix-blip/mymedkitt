import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SWIPE, startAllowed, classifyMove, commitDistance, decideRelease, dragOffset, cardKeyAction } from '../src/services/swipe-gesture.ts';

test('classifyMove', () => {
  assert.equal(classifyMove(8, 0), 'pending');
  assert.equal(classifyMove(12, 7), 'horizontal');
  assert.equal(classifyMove(12, 9), 'pending');
  assert.equal(classifyMove(5, 12), 'vertical');
  assert.equal(classifyMove(-14, 2), 'horizontal');
});

test('commitDistance follows min(max(72, 25% width), 120)', () => {
  assert.equal(commitDistance(320), 80);
  assert.equal(commitDistance(400), 100);
  assert.equal(commitDistance(600), 120);
  assert.equal(commitDistance(200), 72);
});

test('decideRelease', () => {
  const can = { back: true, forward: false };
  assert.deepEqual(decideRelease(80, 0, 320, can), { type: 'go', dir: 'back' });
  assert.deepEqual(decideRelease(-80, 0, 320, can), { type: 'blocked', dir: 'forward' });
  assert.deepEqual(decideRelease(-45, -0.6, 320, { back: true, forward: true }), { type: 'go', dir: 'forward' });
  assert.deepEqual(decideRelease(-45, -0.2, 320, { back: true, forward: true }), { type: 'none' });
  assert.deepEqual(decideRelease(-45, 0.6, 320, { back: true, forward: true }), { type: 'none' }, 'flick must go the same way');
  assert.deepEqual(decideRelease(30, 0.9, 320, can), { type: 'none' });
});

test('startAllowed keeps the screen edges for the OS gesture', () => {
  assert.equal(startAllowed(10, 390), false);
  assert.equal(startAllowed(390 - 10, 390), false);
  assert.equal(startAllowed(195, 390), true);
});

test('dragOffset caps and respects reduced motion', () => {
  assert.equal(dragOffset(1000, true, false), SWIPE.DRAG_MAX);
  assert.equal(dragOffset(-1000, true, false), -SWIPE.DRAG_MAX);
  assert.equal(dragOffset(1000, false, false), SWIPE.BAND_MAX);
  assert.equal(dragOffset(-1000, false, false), -SWIPE.BAND_MAX);
  assert.equal(dragOffset(60, true, false), 30);
  assert.equal(dragOffset(500, true, true), 0);
});

test('cardKeyAction', () => {
  const ev = { key: 'ArrowLeft', altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, repeat: false, defaultPrevented: false };
  const ctx = { editableTarget: false, overlayOpen: false, onConsultCard: true };
  assert.equal(cardKeyAction(ev, ctx), 'back');
  assert.equal(cardKeyAction({ ...ev, key: 'ArrowRight' }, ctx), 'forward');
  assert.equal(cardKeyAction({ ...ev, key: 'ArrowUp' }, ctx), null);
  for (const m of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey', 'repeat', 'defaultPrevented']) {
    assert.equal(cardKeyAction({ ...ev, [m]: true }, ctx), null, m);
  }
  assert.equal(cardKeyAction(ev, { ...ctx, editableTarget: true }), null);
  assert.equal(cardKeyAction(ev, { ...ctx, overlayOpen: true }), null);
  assert.equal(cardKeyAction(ev, { ...ctx, onConsultCard: false }), null);
});
