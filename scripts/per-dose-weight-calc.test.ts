import { test } from 'node:test';
import assert from 'node:assert/strict';
const { getAllDrugs, getDrug } = await import('../docs/data/drug-store.js') as any;
const { calcDose } = await import('../docs/components/drug-store.js') as any;

// A regimen written per dose ("15 mg/kg IV q6h") must not also be divided by the number of doses a day.
const PER_DOSE = /^(?:\*\*[^*]+\*\*\s*)?[\d.]+ ?(?:mg|mcg|g|units)\/kg(?!\s*\/)[^.;\n]{0,50}?(?:q\d|every \d)/i;

test('no per-dose regimen is divided a second time', () => {
  let seen = 0;
  const bad: string[] = [];
  for (const d of getAllDrugs()) for (const x of d.dosing) {
    if (!PER_DOSE.test(x.regimen)) continue;
    seen++;
    for (const w of [x.weightCalc ?? []].flat()) if (w.dailyDivided) bad.push(`${d.id}: ${x.indication}`);
  }
  assert.ok(seen > 20, `only ${seen} per-dose regimens seen`);
  assert.deepEqual(bad, []);
});

test('the affected cards give the written dose', () => {
  const dose = (id: string, ind: string, kg: number) => {
    const w = [getDrug(id).dosing.find((x: any) => x.indication === ind).weightCalc].flat()[0];
    return Math.round(calcDose(w, kg).dose * 1000) / 1000;
  };
  const cases: [string, string, number, number][] = [
    ['vancomycin', 'Meningitic (Pediatric)', 20, 300], ['vancomycin', 'Non-meningitic', 20, 300],
    ['acyclovir', 'Neonatal HSV (0-3 months)', 4, 80],
    ['ampicillin', 'Non-meningitic (0-7 days)', 4, 200], ['ampicillin', 'Non-meningitic (8-28 days)', 4, 200],
    ['ampicillin', 'Meningitic (0-7 days)', 4, 400], ['ampicillin', 'Meningitic (8-28 days)', 4, 300],
    ['ampicillin', 'Meningitic (>28 days, added to Ceftriaxone)', 10, 750], ['ampicillin', 'Meningitic (>28 days, added to Ceftriaxone)', 70, 3000],
    ['cefepime', 'Sepsis/meningitis (0-28 days)', 4, 200], ['cefepime', 'Meningitis (>28 days)', 20, 1000], ['cefepime', 'Meningitis (>28 days)', 70, 2000],
    ['dexamethasone', 'Bacterial Meningitis (adjunctive)', 20, 3], ['flucytosine', 'Cryptococcal Meningitis (induction)', 60, 1500],
    ['piperacillin-tazobactam', 'Pediatric sepsis', 20, 2000], ['clindamycin', 'Anaerobic coverage (DKA infection, aspiration)', 30, 300],
    ['erythromycin', 'Gastroparesis — prokinetic', 70, 210], ['ascorbic-acid', 'Methemoglobinemia (pediatric)', 20, 2000],
  ];
  for (const [id, ind, kg, want] of cases) assert.equal(dose(id, ind, kg), want, `${id} ${ind} ${kg} kg`);
});

test('atropine for a child is never under 0.1 mg', async () => {
  const { drugRow } = await import('../docs/components/pedi-resus-engine.js') as any;
  const w = getDrug('atropine').dosing.find((x: any) => x.indication === 'Pediatric bradycardia').weightCalc;
  for (const [kg, want] of [[3, 0.1], [5, 0.1], [10, 0.2], [40, 0.5]]) {
    assert.equal(Math.round(calcDose(w, kg).dose * 1000) / 1000, want, `drug card ${kg} kg`);
    assert.equal(drugRow({ weightKg: kg, vitalsMonths: 12 }, 'atropine').lines[0].dose, `${want} mg`, `pedi resus ${kg} kg`);
  }
});

test('the 0.1 mg atropine minimum reaches the calculators and the tappable dose in consult text', async () => {
  const shared = await import('../docs/components/calculators/shared.js') as any;
  const { atropineChildMin } = await import('../docs/components/text-renderer.js') as any;
  assert.equal(shared.PEDS_DOSE_CALCULATOR.computeResult({ weight: 3, drug: 3 }).value, '0.1 mg');
  const broselow = Object.values(shared).find((c: any) => c?.id === 'broselow-weight') as any;
  assert.match(broselow.computeResult({ length: 50 }).description, /Atropine: 0\.10 mg/);
  const min = (line: string) => atropineChildMin(0.02, 'mg', undefined, line, line.indexOf('0.02'));
  const { PEDIATRIC_BRADYCARDIA_NODES } = await import('../docs/data/trees/pediatric-bradycardia.js') as any;
  const line = PEDIATRIC_BRADYCARDIA_NODES.find((n: any) => n.id === 'pbr-cpr').body.split('\n').find((l: string) => l.includes('0.02 mg/kg'));
  assert.equal(min(line), 0.1);
  assert.equal(Math.round(calcDose({ dosePerKg: 0.02, unit: 'mg', maxDose: 0.5, minDose: min(line) }, 3).dose * 100) / 100, 0.1);
  assert.equal(min('0.02 mg/kg, minimum 0.1 mg, maximum single 0.5 mg.'), 0.1);
  assert.equal(min('\u2022 0.02 mg/kg IV first, then double the dose until the chest is dry'), undefined, 'organophosphate');
  assert.equal(min('**Children:** 0.02 mg/kg IV slowly (max 0.5 mg per dose).'), undefined, 'physostigmine');
});
