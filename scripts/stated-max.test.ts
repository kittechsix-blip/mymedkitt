// The maximum the per-kg pop-up applies is read from the dose's own line (src/services/stated-max.ts).
// A wrong maximum is worse than none, so every trap below must apply nothing.
//
// The last test pins every maximum applied in consult text. If a wording change adds, drops or changes one,
// it fails: read the difference, and only if it is right run
//   UPDATE_STATED_MAX=1 node --test scripts/stated-max.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { statedMax, dosePeriod, labelPeriod } from '../src/services/stated-max.ts';

const { calcDose } = await import('../docs/components/drug-store.js') as any;
const { getDrug } = await import('../docs/data/drug-store.js') as any;

const DOSE = /(\d+\.?\d*(?:\s*[-–]\s*\d+\.?\d*)?)\s*(mg|mcg|units?|U|mL|mEq|g)\/kg(?:\/(day|hr?|min|dose))?/g;
/** The maximum read for each per-kg dose on a line, in order (null: none). */
const read = (line: string): (number | null)[] => [...line.matchAll(DOSE)].map((m) => statedMax(line, m.index).max ?? null);

const APPLIED: [string, string, (number | null)[]][] = [
  ['succinylcholine IM', '- No IV access: succinylcholine IM 4 mg/kg (max 150 mg) [12]', [150]],
  ['one maximum, three doses: only the IM dose takes it', 'bag-mask → succinylcholine 0.1 mg/kg IV, escalate toward 2 mg/kg (IM 4 mg/kg, max 150 mg, if no IV) if persists >30s', [null, null, 150]],
  ['comma, not brackets', '- Alteplase 0.9 mg/kg IV, max 90 mg; give 10% as bolus over 1 min, remainder over 60 min', [90]],
  ['thousands separator', '• INR >6: 50 units/kg (max 5,000 units)', [5000]],
  ['maximum in g, dose in mg', 'Calcium chloride 10% 20 mg/kg IV (maximum 1 g) or calcium gluconate 10% 40 mg/kg IV (maximum 2 g).', [1000, 2000]],
  ['maximum in g, dose in g', 'Activated Charcoal 1 g/kg PO (max 50g)', [50]],
  ['two drugs, each its own maximum', '- Pain: weight-based ibuprofen 10 mg/kg PO q6h (max 600 mg) and/or acetaminophen 15 mg/kg PO q4-6h (max 1 g)', [600, 1000]],
  ['"+" after a dose that carries its own maximum', '- Ciprofloxacin 10 mg/kg IV q12h (max 400 mg/dose) + Metronidazole 10 mg/kg IV q8h (max 500 mg)', [400, 500]],
  ['a minimum written first', '0.15 mg/kg/dose (min 2.5 mg, max 5 mg) q20min x 3', [5]],
  ['midazolam intranasal', '• Midazolam 0.2 mg/kg intranasal (split between nares; max 10 mg) — useful in EMS', [10]],
  ['one dose split between nostrils', 'intranasal midazolam 0.4-0.5 mg/kg (max 10 mg total, split between nostrils) or PO midazolam 0.5 mg/kg (max 20 mg)', [10, 20]],
  ['bold and link between', '[Activated Charcoal](#/drug/activated-charcoal/x) **1 g/kg PO (max 50g)**', [50]],
  ['mcg', 'Fentanyl 2 mcg/kg IV (max 100 mcg)', [100]],
  ['"may repeat" after the maximum', 'lorazepam 0.1 mg/kg IV (max 4 mg per dose, may repeat once) OR midazolam IM', [4]],
  ['a rate limit in the same brackets', 'TXA 10 mg/kg IV every 8 h (max 600 mg/dose, rate ≤100 mg/min) per MSF dosing.', [600]],
  ['first dose, then another', '- 1-2 mg/kg IV (max 60 mg) then 0.5-1 mg/kg q6h', [60, null]],
  ['two sources give different maximums', 'Naloxone 0.01 mg/kg (max 0.4 mg) direct IV. The naloxone card lists 0.1 mg/kg (max 2 mg).', [0.4, 2]],
];

const DECLINED: [string, string][] = [
  ['daily maximum', '**Therapeutic dose:** 10-15 mg/kg per dose (max 4g/day; 2g/day in chronic alcoholics)'],
  ['daily maximum after the dose', '0.1-0.5 mg/kg/dose PO q8h (max 6 mg/kg/day)'],
  ['maximum per day in words', 'contacts as public health directs: 20 mg/kg once daily for 4 days, maximum 600 mg per day'],
  ['per-day dose', 'Children: doxycycline 4.4 mg/kg/day divided BID (max 100 mg/dose)'],
  ['divided dose', 'Ceftriaxone 100 mg/kg IV (max 4 g) divided q12h'],
  ['total maximum', 'Lidocaine: 1-1.5 mg/kg bolus, max 4.5 mg/kg total; infusion 1-4 mg/min'],
  ['maximum given per kg', 'Max lidocaine 9 mg/kg LBW (DAS), 7 mg/kg conservative target'],
  ['weight limit', '3-bag IV NAC: 150 mg/kg over 1h, 50 mg/kg over 4h, 100 mg/kg over 16h — cap at 100 kg'],
  ['rate maximum', 'Regular insulin IV infusion: 0.1 U/kg/hr. Max 15 U/hr.'],
  ['rate maximum, dose without a rate', '- Diltiazem 0.25 mg/kg IV over 2 min, then 5-15 mg/hr infusion (max 15 mg/hr)'],
  ['range of maximums', '• Midazolam 0.1-0.2 mg/kg IV (max 5-10 mg/dose)'],
  ['range of maximums, IM', '- 0.01 mg/kg IM (1:1000, max 0.3-0.5 mg) lateral thigh'],
  ['number of doses, no amount', 'DDAVP 0.3 mcg/kg IV or intranasal. Requires prior documented response. Max 2–3 doses.'],
  ['unit not written', '• INR 2-4: 25 units/kg (max 2500)'],
  ['mL against mg', 'L-epinephrine 0.5 mL/kg of 1:1000 (max 5 mL) nebulized'],
  ['maximum written before the dose', 'Max single dose 2000 mg: phenobarbital 20 mg/kg IV'],
  ['maximum in its own sentence', 'Phenobarbital 15-20 mg/kg IV at max rate 50-100 mg/min. Max single dose: 2000 mg.'],
  ['maximum in another table cell', '| 0.1 mg/kg | max 4 mg |'],
  ['adult and child maximums', 'Give 1 mg/kg (max 100 mg adult, 50 mg child)'],
  ['condition after the maximum', 'Give 0.1 mg/kg IV, max 4 mg, or 2 mg if elderly'],
  ['a sum of two drugs', 'bupivacaine 1 mg/kg + lidocaine 2 mg/kg (max 300 mg)'],
  ['loading and maintenance share a day limit', 'Loading dose 15 mg/kg IV, then 7.5 mg/kg every 6 hours. Maximum 4 g in 24 hours.'],
  ['no maximum', 'Ketamine 1 mg/kg IV.'],
  ['another figure after the bracket', 'Give 0.2 mg/kg IV (max 10 mg) or 5 mg if elderly'],
  ['patient group after the bracket', 'Give 0.2 mg/kg IV (max 10 mg) in adults'],
  ['exception after the bracket', 'Give 0.2 mg/kg IV (max 10 mg), unless frail'],
];

test('the maximum written directly after a dose is read', () => {
  for (const [name, line, want] of APPLIED) assert.deepEqual(read(line), want, name);
});

test('every doubtful case applies nothing', () => {
  for (const [name, line] of DECLINED) assert.ok(read(line).every((m) => m === null), `${name}: ${read(line)}`);
});

test('a daily, hourly or per-minute dose says so', () => {
  const at = (line: string) => dosePeriod(line, line.search(/\d[\d.]*(?:[-–][\d.]+)? ?[A-Za-z]+\/kg/));
  for (const [line, want] of [
    ['vancomycin 60 mg/kg/day IV divided q6h', 'day'], ['20 mg/kg once daily for 4 days', 'day'], ['7 mg/kg/d', 'day'],
    ['1 mg/kg/24 h', 'day'], ['1 mg/kg per day', 'day'], ['11 mg/kg PO daily', 'day'], ['**0.1 units/kg/hr**', 'hour'],
    ['4 mg/kg/h', 'hour'], ['2 mL/kg/hour', 'hour'], ['0.5 mcg/kg/min', 'minute'], ['15 mg/kg/dose daily', undefined],
    ['4 mg/kg IM', undefined], ['100 mg/kg every 24 hours', undefined],
  ] as const) assert.equal(at(line), want, line);
  assert.equal(labelPeriod('DKA drip (per hour)', 'units'), 'hour');
  assert.equal(labelPeriod('Pulse, 30 mg/kg/day (max 1 g)', 'mg'), 'day');
  assert.equal(labelPeriod('Per dose, q8h (max 6 g/day)', 'mg'), undefined);
  assert.equal(labelPeriod('Pediatric infusion (max 6 g/24 hr)', 'mg'), undefined);
  assert.equal(labelPeriod('Infusion (18 units/kg/hr)', 'units/hr'), undefined);
});

test('a maximum written on the line but not applied is reported, so the pop-up can quote the line', () => {
  const line = '• INR 2-4: 25 units/kg (max 2500)';
  assert.equal(statedMax(line, line.indexOf('25 units')).unread, true);
  assert.equal(statedMax('Ketamine 1 mg/kg IV.', 9).unread, false);
});

test('the arithmetic below, at and above the maximum', () => {
  const line = 'succinylcholine 4 mg/kg IM, max 150 mg';
  const maxDose = statedMax(line, line.indexOf('4 mg')).max;
  const at = (kg: number) => calcDose({ dosePerKg: 4, unit: 'mg', maxDose }, kg);
  assert.deepEqual([at(3).dose, at(3).capped], [12, false]);
  assert.deepEqual([at(37.5).dose, at(37.5).capped], [150, false]);
  assert.deepEqual([at(40).dose, at(40).capped], [150, true]);
  assert.deepEqual([at(100).dose, at(100).capped, at(100).rawDose], [150, true, 400]);
  assert.equal(at(300).dose, 150);
});

test('drug cards filled from their own text', () => {
  const max = (id: string, label: string) => getDrug(id).dosing.flatMap((x: any) => [x.weightCalc ?? []].flat())
    .find((w: any) => w.label === label)?.maxDose;
  assert.equal(max('n-acetylcysteine', 'Bag 1 — Loading (60 min)'), 15000);
  assert.equal(max('n-acetylcysteine', 'Bag 2 — (4 hours)'), 5000);
  assert.equal(max('n-acetylcysteine', 'Bag 3 — (16 hours)'), 10000);
  assert.equal(max('pralidoxime', 'Pediatric IM under 40 kg — dose per injection'), 600);
  assert.equal(max('pralidoxime', 'Pediatric IM under 40 kg — maximum per 3-injection course'), 1800);
  assert.equal(max('regular-insulin', 'DKA drip (per hour)'), 15);
});

const FIXTURE = new URL('./fixtures/stated-max.applied.json', import.meta.url);
const DRAWN = new Set(['body', 'summary', 'recommendation', 'monitoring', 'notes']);

async function appliedInConsultText(): Promise<string[]> {
  const root = new URL('../docs/data/', import.meta.url);
  const files = (readdirSync(root, { recursive: true }) as string[])
    .filter((f) => /^(trees|new-content)\/.*\.js$|^drug-consults\.js$/.test(f));
  const found = new Set<string>();
  const seen = new Set<object>();
  const walk = (v: unknown, key: string): void => {
    if (typeof v === 'string') {
      if (!DRAWN.has(key)) return;
      for (const line of v.split('\n').map((l) => l.trim())) {
        for (const m of line.matchAll(DOSE)) {
          const got = statedMax(line, m.index).max;
          if (got !== undefined) found.add(`${m[0]} => max ${got} | ${line}`);
        }
      }
    } else if (v && typeof v === 'object' && !seen.has(v)) {
      seen.add(v);
      for (const [k, x] of Object.entries(v)) walk(x, Array.isArray(v) ? key : k);
    }
  };
  for (const f of files) for (const x of Object.values(await import(new URL(f, root).href))) walk(x, '');
  return [...found].sort();
}

test('the maximums applied in consult text are the ones that were reviewed', async () => {
  const now = await appliedInConsultText();
  if (process.env.UPDATE_STATED_MAX) writeFileSync(FIXTURE, JSON.stringify(now, null, 1) + '\n');
  const pinned: string[] = JSON.parse(readFileSync(FIXTURE, 'utf8'));
  assert.deepEqual(
    { added: now.filter((x) => !pinned.includes(x)), gone: pinned.filter((x) => !now.includes(x)) },
    { added: [], gone: [] },
    'an applied maximum changed; read it, then UPDATE_STATED_MAX=1 node --test scripts/stated-max.test.ts',
  );
});
