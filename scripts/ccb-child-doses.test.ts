// The calcium channel blocker calculators are adult protocols: a child's weight must be told so.
import { test } from 'node:test';
import assert from 'node:assert/strict';
const { CCB_CALCIUM_CALCULATOR: calcium } = await import('../docs/components/calculators/toxicology.js') as any;
const { CCB_HIET_CALCULATOR: hiet } = await import('../docs/components/calculators/shared.js') as any;

const CHILD_CARD = /\[Child: pediatric doses\]\(#\/tree\/ccb-od\/node\/ccb-pediatric\)/;

for (const access of [1, 2]) {
  test(`calcium, access ${access}: under 40 kg is warned before any gram dose`, () => {
    for (const weight of [3, 20, 39.9]) {
      const r = calcium.computeResult({ access, weight });
      assert.match(r.description, /^\*\*Weight under 40 kg: these gram doses are ADULT doses\. Do not give them to a child\.\*\*/);
      assert.match(r.description, CHILD_CARD);
      assert.match(r.label, /Adult doses only/);
      assert.equal(r.colorVar, '--color-danger');
    }
  });
  test(`calcium, access ${access}: 40 kg, 70 kg and no weight say the doses are adult`, () => {
    for (const weight of [0, 40, 70]) {
      const r = calcium.computeResult({ access, weight });
      assert.match(r.description, /^\*\*Adult doses\.\*\*/);
      assert.match(r.description, CHILD_CARD);
      assert.doesNotMatch(r.description, /under 40 kg/);
    }
  });
}

test('HIET: under 40 kg is warned before the infusion settings', () => {
  const r = hiet.computeResult({ weight: 20 });
  assert.match(r.description, /^\*\*Weight under 40 kg: this is the ADULT protocol\./);
  assert.match(r.description, CHILD_CARD);
  assert.match(r.label, /Adult protocol only/);
});

test('HIET: no weight says 70 kg adult; adult numbers are unchanged', () => {
  assert.match(hiet.computeResult({}).description, /shown for 70 kg until a weight is entered/);
  const r = hiet.computeResult({ weight: 80 });
  assert.match(r.description, /^\*\*Adult protocol\.\*\*/);
  assert.equal(r.value, '80 units');
  assert.match(r.description, /D10 at ~40 g\/hr/);
});
