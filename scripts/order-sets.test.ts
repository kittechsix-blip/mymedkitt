// Order sets drawn as an order list (r02): the pure rule. Run: node --test scripts/order-sets.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { splitOrders } from '../src/components/order-sets.ts';

const src = readFileSync(new URL('../src/data/trees/sepsis.ts', import.meta.url), 'utf8');
const SEPSIS = /id: 'sepsis-labs'[\s\S]*?summary: '([^']*)'/.exec(src)?.[1] ?? '';

test('sepsis-labs summary fires and the pieces tile the text', () => {
  assert.ok(SEPSIS.startsWith('Labs within 45min:'));
  const r = splitOrders(SEPSIS);
  assert.ok(r.ok);
  if (!r.ok) return;
  assert.equal(r.lead, 'Labs within 45min');
  assert.deepEqual(r.items.slice(-3), ['coags', 'CXR', 'POCUS']);
  assert.equal(r.items.length, 8);
  assert.equal(r.lead + ': ' + r.items.join(', '), SEPSIS);
});

const DECLINES: [string, string, string][] = [
  ['digit-comma', 'Labs: CBC, BMP, K 5, 6 mEq, lactate, CXR', 'digit-comma'],
  ['brackets', 'Labs: CBC, BMP, lactate (repeat), CXR, POCUS', 'brackets'],
  ['or', 'Labs: CBC, BMP, lactate or VBG, CXR, POCUS', 'or'],
  ['prohibition avoid', 'Orders: CBC, BMP, avoid fluids, CXR, POCUS', 'prohibition-item'],
  ['prohibition hold', 'Orders: CBC, BMP, hold metformin, CXR, POCUS', 'prohibition-item'],
  ['non-order lead Red flags', 'Red flags: fever, rash, neck stiffness, headache, vomiting', 'not-an-order-lead-in'],
  ['non-order lead Admit', 'Admit: sepsis, hypoxia, new AKI, poor follow-up, frailty', 'not-an-order-lead-in'],
  ['under 4 items', 'Labs: CBC, BMP, lactate', 'under-4-items'],
  ['finding lead-in', 'Evaluate BEFORE Foley: blood at meatus, high-riding prostate, scrotal hematoma, pelvic fracture', 'not-an-order-lead-in'],
  ['prohibition withhold', 'Orders: CBC, BMP, withhold fluids, CXR, POCUS', 'prohibition-item'],
  ['prohibition discontinue', 'Orders: CBC, BMP, discontinue statin, CXR, POCUS', 'prohibition-item'],
  ['prohibition d/c', 'Orders: CBC, BMP, d/c heparin, CXR, POCUS', 'prohibition-item'],
  ['prohibition without', 'Orders: CBC, BMP, intubate without paralytic, CXR, POCUS', 'prohibition-item'],
  ['prohibition contraindicated', 'Orders: CBC, BMP, contraindicated drug, CXR, POCUS', 'prohibition-item'],
  ['logic when', 'Orders: CBC, BMP, repeat when unstable, CXR, POCUS', 'logic-word'],
  ['logic until', 'Orders: CBC, BMP, monitor until stable, CXR, POCUS', 'logic-word'],
  ['logic after', 'Orders: CBC, BMP, repeat after bolus, CXR, POCUS', 'logic-word'],
  ['irrigation lead-in', 'Post-irrigation exam: clear cornea, pH 7, no residue, symptoms improved', 'not-an-order-lead-in'],
];
for (const [name, text, reason] of DECLINES) {
  test(`declines: ${name}`, () => {
    const r = splitOrders(text);
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.reason, reason);
  });
}

// corpus: every node summary in every compiled tree. The passing set is exactly these 17 (the 12 that fire on a card + 5 result cards).
const EXPECTED = [
  'atls/atls-secondary', 'autonomic-dysreflexia/ad-start', 'bradycardic-arrest/brady-rosc', 'brain-herniation/hern-emergency', 'chd-peds/chd-resus', 'delayed-sequence-intubation/dsi-setup',
  'drug-packer-stuffer/dps-heat', 'drug-packer-stuffer/dps-mixed', 'drug-packer-stuffer/dps-stimulant', 'drug-packer-stuffer/dps-workup', 'drug-packer-stuffer/drug-packer-stuffer-tox',
  'ecmo/ecmo-dispo-initiate', 'hop-killers/hop-icp-post', 'hypotension-workup/shock-septic', 'hypothermia/hypo-transport-details',
  'laryngeal-trauma/larynx-observation', 'medical-clearance-psych/mcp-full-workup', 'misfits-peds/misfits-resus', 'nat-screening/nat-comprehensive',
  'ocular-trauma/oct-discharge-instructions', 'parkinson-ed/pd-dispo-icu', 'rv-assessment/rv-rsi-technique', 'sepsis/sepsis-labs', 'suicidal-patient/sui-discharge',
];
test('corpus: the passing set over all tree summaries is exactly the 24 known ids', async () => {
  const dir = new URL('../docs/data/trees/', import.meta.url);
  const pass: string[] = []; let seen = 0;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const m = await import(new URL(f, dir).href);
    for (const v of Object.values(m)) if (Array.isArray(v)) for (const n of v as { id?: string; summary?: unknown }[]) {
      if (n && n.id && typeof n.summary === 'string') { seen++; if (splitOrders(n.summary).ok) pass.push(f.replace(/\.js$/, '') + '/' + n.id); }
    }
  }
  assert.ok(seen > 7000, 'scanned the corpus: ' + seen);
  assert.deepEqual(pass.sort(), [...EXPECTED].sort());
});
