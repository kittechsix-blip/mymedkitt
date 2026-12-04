// The Visual page in the app's own colours: one <style> appended to each infographic document.
// Run: node --test scripts/infographic-brand.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { brandInfographicDoc, FRAME_CSS, FRAME_STYLE_ID } from '../docs/components/infographic-brand.js';

function fakeDoc(opts: { head?: boolean; root?: boolean; modebar?: boolean }) {
  const appended: any[] = [];
  const doc: any = {
    head: opts.head === false ? null : { appendChild: (el: any) => { appended.push(el); } },
    querySelector: (sel: string) => {
      if (sel === '.ig-root') return opts.root === false ? null : {};
      if (sel === '.ig-modebar') return opts.modebar === false ? null : {};
      return null;
    },
    getElementById: (id: string) => appended.find((e) => e.id === id) ?? null,
    createElement: (_tag: string) => ({ id: '', textContent: '' }),
  };
  return { doc, appended };
}

test('not ready (no head, no .ig-root, no document) returns false and adds nothing', () => {
  const a = fakeDoc({ head: false });
  assert.equal(brandInfographicDoc(a.doc), false);
  const b = fakeDoc({ root: false });
  assert.equal(brandInfographicDoc(b.doc), false);
  assert.equal(brandInfographicDoc(null), false);
  assert.equal(a.appended.length + b.appended.length, 0);
});

test('older layout without .ig-modebar returns true and is left untouched', () => {
  const { doc, appended } = fakeDoc({ modebar: false });
  assert.equal(brandInfographicDoc(doc), true);
  assert.equal(appended.length, 0);
});

test('normal layout gets exactly one style, and a second call does not add another', () => {
  const { doc, appended } = fakeDoc({});
  assert.equal(brandInfographicDoc(doc), true);
  assert.equal(appended.length, 1);
  assert.equal(appended[0].id, FRAME_STYLE_ID);
  assert.equal(appended[0].textContent, FRAME_CSS);
  assert.equal(brandInfographicDoc(doc), true);
  assert.equal(appended.length, 1);
});

test('the frame CSS recolours the chrome only: umber accent, no clinical classes, no blue, no --mech', () => {
  assert.ok(FRAME_CSS.includes('--accent: #8A3324'));
  assert.ok(!FRAME_CSS.includes('#1565C0'));
  assert.ok(!FRAME_CSS.includes('--mech'));
  for (const c of ['t-danger', 't-normal', 't-caution', 'ig-scope']) assert.ok(!FRAME_CSS.includes(c), c);
});
