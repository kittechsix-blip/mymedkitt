// Dialysis Complications: urea drop arithmetic, info page citations, and every internal link.
// Run after tsc: node --test scripts/dialysis-complications.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const { DIAL_UREA_DROP_CALCULATOR } = await import('../docs/components/calculators/nephro-rheum-endo.js') as any;
const tree = await import('../docs/data/trees/dialysis-complications.js') as any;
const { DIALYSIS_COMPLICATIONS_INFO_PAGES: pages } = await import('../docs/data/new-content/dialysis-complications-info.js') as any;
const { CONSULT_TITLE_ALIASES } = await import('../docs/services/search-synonyms.js') as any;

const run = (before: number, after: number, hours = 4) => DIAL_UREA_DROP_CALCULATOR.computeResult({ 'bun-before': before, 'bun-after': after, hours });

test('BUN 192 to 64 is a 66.7% fall and 45.7 mOsm/kg', () => {
  const r = run(192, 64);
  assert.equal(r.value, '66.7%');
  assert.match(r.description, /45\.7 mOsm\/kg/);
});

test('blanks and a BUN that did not fall give no number', () => {
  for (const [a, b, h] of [[0, 64, 4], [192, 0, 4], [192, 64, 0], [64, 64, 4], [64, 192, 4]]) {
    assert.equal(run(a, b, h).value, '', `${a} ${b} ${h}`);
  }
});

test('info pages carry the consult citations unchanged', () => {
  const byNum = new Map(tree.DIALYSIS_COMPLICATIONS_CITATIONS.map((c: any) => [c.num, c.text]));
  for (const p of Object.values(pages) as any[]) for (const c of p.citations) assert.equal(c.text, byNum.get(c.num), `${p.id} [${c.num}]`);
});

test('every node link, picture and citation number resolves; every node is reachable', () => {
  const nodes = tree.DIALYSIS_COMPLICATIONS_NODES;
  const ids = new Set(nodes.map((n: any) => n.id));
  const nums = new Set(tree.DIALYSIS_COMPLICATIONS_CITATIONS.map((c: any) => c.num));
  const all = JSON.stringify([nodes, pages]);
  for (const m of all.matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(ids.has(m[1]), m[1]);
  const reached = new Set(['dial-start']);
  for (const n of nodes) {
    for (const o of n.options ?? []) { assert.ok(ids.has(o.next), o.next); reached.add(o.next); }
    for (const m of JSON.stringify(n).matchAll(/#\/node\/([a-z0-9-]+)/g)) reached.add(m[1]);
    for (const c of n.citation ?? []) assert.ok(nums.has(c), `${n.id} [${c}]`);
    for (const i of n.images ?? []) assert.ok(existsSync(new URL(`../docs/${i.src}`, import.meta.url)), i.src);
    assert.ok((n.summary?.length ?? 0) < 140, `${n.id} summary`);
    assert.ok(n.module >= 1 && n.module <= tree.DIALYSIS_COMPLICATIONS_MODULE_LABELS.length);
  }
  assert.deepEqual([...ids].filter((i) => !reached.has(i as string)), []);
});

test('the search names are registered', () => {
  assert.ok(CONSULT_TITLE_ALIASES['dialysis-complications'].includes('DDS'));
});
