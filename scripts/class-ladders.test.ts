// Class ladders as labelled rows (r01): the pure rule. Run: node --test scripts/class-ladders.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { splitLadder } from '../src/components/class-ladders.ts';

// [card, text, plates (label through its colon or equals; a short qualifier rides in the plate), tail count, lead?]
const CASES: [string, string, string[], number, boolean][] = [
  ['pe-crashing', 'Category E = shock/arrest; Category D = pre-arrest (HR <40 = ominous); lactate >2 mM = 10% mortality increase', ['Category E =', 'Category D ='], 1, false],
  ['pe-low-risk', 'Category A = asymptomatic (may d/c); Category B = symptomatic low-risk (early d/c); sPESI 0, normal biomarkers', ['Category A =', 'Category B ='], 1, false],
  ['il-revasc', 'I = urgent revasc; IIa = urgent ± CDT; IIb = emergent surgical/mechanical; III = amputation.', ['I =', 'IIa =', 'IIb =', 'III ='], 0, false],
  ['pna-effusion-assess', 'ACCP staging: Stage 1-2 = no drainage; Stage 3 (pH <7.2, loculated, positive culture) = drain; Stage 4 (pus) = drain', ['Stage 1-2 =', 'Stage 3', 'Stage 4 (pus) ='], 0, true],
  ['gb-cholecystitis-grade', 'Tokyo grading: I = uncomplicated; II = local complications or WBC >18K or >72h; III = organ dysfunction', ['I =', 'II =', 'III ='], 0, true],
  ['gb-cholangitis-severity', 'Cholangitis: I = responds to abx; II = ≥2 criteria (WBC, fever, age, bili, albumin); III = organ dysfunction', ['I =', 'II =', 'III ='], 0, true],
  ['pth-severity', 'Grade 1: blood-tinged; Grade 2: oozing, stable; Grade 3: brisk, unstable; clot = 17.3% rebleed', ['Grade 1:', 'Grade 2:', 'Grade 3:'], 1, false],
  ['dm-npo-management', 'Type 1: Continue basal, hold bolus, monitor closely. Type 2: Continue basal at 75-100%, hold oral agents, correction scale PRN.', ['Type 1:', 'Type 2:'], 0, false],
  ['nf-type-classification', 'Type I: polymicrobial 70-90% (DM, post-surgical); Type II: monomicrobial 10-30% (GAS, MRSA — extremities); Type III: Vibrio (saltwater)', ['Type I:', 'Type II:', 'Type III:'], 0, false],
  ['chemburn-dispo', 'Grade III-IV: admit for hourly medications; Grade I: discharge with follow-up', ['Grade III-IV:', 'Grade I:'], 0, false],
  ['aortic-dissection-eval', 'Type A (ascending) = surgical emergency; Type B (descending) = usually medical; pulse deficit/BP differential LR 5.7', ['Type A (ascending) =', 'Type B (descending) ='], 1, false],
];

for (const [card, text, plates, tails, lead] of CASES) {
  test(`${card}: fires with the right plates and tiles the text`, () => {
    const r = splitLadder(text);
    assert.ok(r.ok, 'should fire');
    if (!r.ok) return;
    assert.deepEqual(r.rows.map((x) => text.slice(x.la, x.lb)), plates);
    assert.equal(r.tails.length, tails);
    assert.equal(!!r.lead, lead);
    // rows + tails + lead tile the text exactly: no gap, no overlap, nothing lost
    const spans = [...(r.lead ? [r.lead] : []), ...r.rows, ...r.tails].sort((x, y) => x.a - y.a);
    let at = 0;
    for (const s of spans) { assert.equal(s.a, at); at = s.b; }
    assert.equal(at, text.length);
    assert.equal(spans.map((s) => text.slice(s.a, s.b)).join(''), text);
  });
}

test('a short qualifier rides in the plate; a long one opens the words', () => {
  const r = splitLadder('Type A (ascending) = surgical emergency; Type B (descending) = usually medical');
  assert.ok(r.ok && r.rows[0].qa >= 0);
  const s = splitLadder('ACCP staging: Stage 1-2 = no drainage; Stage 3 (pH <7.2, loculated, positive culture) = drain');
  assert.ok(s.ok && s.rows[1].qa === -1);
});

test('declines', () => {
  const why = (t: string) => { const r = splitLadder(t); return r.ok ? 'fired' : r.reason; };
  assert.equal(why('Type I: a → b; Type II: c; Type III: d'), 'arrow');
  assert.equal(why('Type I: a; Grade II: b'), 'mixed-label-words');
  assert.equal(why('Type I: a; Type I: b'), 'repeated-id');
  assert.equal(why('Stage 1 = dilation, Stage 2 = delivery, Stage 3 = placenta — multips progress much faster than expected'), 'under-2-labels');
  assert.equal(why('I = urgent; II = later'), 'bare-under-3');
  assert.equal(why('Type I: a; note this; Type II: b'), 'label-after-tail');
  assert.equal(why('Type I: a; x; y; z'), 'under-2-labels');
  assert.equal(why('Type I: a;\nType II: b'), 'multi-line');
  assert.equal(why(''), 'multi-line');
});
