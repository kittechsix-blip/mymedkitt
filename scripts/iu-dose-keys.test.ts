// IU/kg doses on consult cards: the reviewed table matches the drug entries, and every mention is a key or a listed exception.
// Run: node --test scripts/iu-dose-keys.test.ts   (against compiled docs/)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const D = new URL('../docs/', import.meta.url);
const { IU_DOSE_KEYS, IU_DOSE_SOURCE, iuDoseCalcs } = await import(new URL('data/iu-dose-keys.js', D).href);

// Left as text on purpose: a conversion factor, and two vWF summaries whose range differs from the card's own body.
const PLAIN = new Set(['hemo-fviii-dosing', 'hemo-fix-dosing', 'hemo-vwd-concentrate-minor', 'hemo-vwd-major']);

type Hit = { id: string; field: string; dose: string; line: string; keyed: boolean };
const hits: Hit[] = [];
for (const f of readdirSync(new URL('data/trees/', D)).filter((x) => x.endsWith('.js'))) {
  if (!readFileSync(new URL('data/trees/' + f, D), 'utf8').includes('IU/kg')) continue;
  const mod = await import(new URL('data/trees/' + f, D).href);
  const seen = new Set<string>();
  for (const v of Object.values(mod)) if (Array.isArray(v)) for (const n of v) {
    if (!n?.id || seen.has(n.id)) continue; seen.add(n.id);
    for (const field of ['body', 'summary', 'recommendation']) for (const line of String(n[field] ?? '').split('\n'))
      for (const m of line.matchAll(new RegExp(IU_DOSE_SOURCE, 'g'))) hits.push({ id: n.id, field, dose: m[1], line, keyed: !!iuDoseCalcs(n.id, m[1], line) });
  }
}

test('every IU/kg mention opens a calculator or is a known exception', () => {
  assert.ok(hits.length >= 30, 'mentions found: ' + hits.length);
  const bad = hits.filter((h) => !h.keyed && !PLAIN.has(h.id) && !/^\s*\*\*Basis for|exceed/i.test(h.line));
  assert.deepEqual(bad, []);
  assert.deepEqual(hits.filter((h) => h.keyed && PLAIN.has(h.id)), []);
});

test('every listed key is used by a card', () => {
  for (const [id, keys] of Object.entries(IU_DOSE_KEYS) as [string, any[]][]) for (const k of keys)
    assert.ok(hits.some((h) => h.id === id && iuDoseCalcs(id, h.dose, h.line) === k.calcs), `${id} ${k.dose} ${k.line ?? ''}`);
});

test('the rows are the doses written, and PCC never goes without its maximum', () => {
  for (const [id, keys] of Object.entries(IU_DOSE_KEYS) as [string, any[]][]) for (const k of keys) {
    const ends = k.dose.split('-').map(Number), per = k.calcs.map((c: any) => c.dosePerKg);
    assert.equal(Math.min(...per), ends[0], id); assert.equal(Math.max(...per), ends[ends.length - 1], id);
    for (const c of k.calcs) {
      assert.equal(c.unit, 'IU');
      if (/^(ich|bt|teg)-/.test(id) && !/FEIBA/.test(c.label)) assert.equal(c.maxDose, c.label === 'Low end' ? 5000 : c.dosePerKg * 100, `${id} ${c.label}`);
    }
  }
});

test('PCC tiers and the RIG dose equal the drug entries', async () => {
  const { getDrug } = await import(new URL('data/drug-store.js', D).href);
  const tiers = getDrug('pcc-4factor').dosing.map((d: any) => d.weightCalc).find(Array.isArray);
  assert.deepEqual(IU_DOSE_KEYS['ich-warfarin-rev'][0].calcs, tiers);
  const rig = getDrug('rabies-rig').dosing[0].weightCalc;
  assert.equal(IU_DOSE_KEYS['rabies-full-pep'][0].calcs[0].dosePerKg, rig.dosePerKg);
});

test('unlisted cards, edited doses, ratios and limits stay text', () => {
  assert.equal(iuDoseCalcs(undefined, '50', 'PCC 50 IU/kg'), null);
  assert.equal(iuDoseCalcs('ich-xa-rev', '40', 'PCC 40 IU/kg'), null);
  assert.equal(iuDoseCalcs('hemo-fviii-dosing', '1', '1 IU/kg raises level ~2%'), null);
  assert.equal(iuDoseCalcs('rabies-full-pep', '20', 'Do NOT exceed 20 IU/kg'), null);
});
