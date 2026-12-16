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
