// Drug window Monitoring as a what / when sheet (r07): the pure rule. Run: node --test scripts/drug-monitoring.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { splitRows, parseRow, planMonitoring } from '../src/components/drug-monitoring.ts';
import { ALL_DRUGS } from '../docs/data/drug-store.js';

const monitoring = (id: string): string => (ALL_DRUGS as any[]).find((d) => d.id === id).monitoring;
const flat = (t: string): string => planMonitoring(t).map((r) => r.what + (r.val ?? '') + r.endp + r.ws).join('');

test('every drug with a monitoring string: rows join back to the exact source', () => {
  let n = 0;
  for (const d of ALL_DRUGS as any[]) {
    if (typeof d.monitoring !== 'string' || !d.monitoring) continue;
    n++;
    assert.equal(splitRows(d.monitoring).join(''), d.monitoring, d.id + ' (split)');
    assert.equal(flat(d.monitoring), d.monitoring, d.id + ' (parsed)');
    for (const r of planMonitoring(d.monitoring)) {
      for (const [a, b] of r.marks) assert.ok(a >= 0 && b > a && b <= r.what.length, d.id + ' mark in range');
    }
  }
  assert.ok(n > 100, 'checked ' + n);
});

test('Bedaquiline style: "monthly ECG" stays in the left cell, never split at + or and', () => {
  const rows = planMonitoring('Baseline ECG + monthly ECG. QTc monitoring — hold if >500 ms. LFTs monthly. Serum electrolytes (K, Mg, Ca) monthly — correct before starting.');
  assert.equal(rows[0].val, null);
  assert.ok(rows[0].what.includes('monthly ECG'));
  assert.equal(rows[2].what.trim(), 'LFTs');
  assert.equal(rows[2].val, 'monthly');
});

test('a target inside parentheses is one mark', () => {
  const t = 'Strict intake and urine output (target >2 mL/kg/hr).';
  const r = parseRow(t);
  assert.equal(r.val, null);
  assert.equal(r.marks.length, 1);
  assert.equal(r.what.slice(r.marks[0][0], r.marks[0][1]), '>2 mL/kg/hr');
});

test('MAP target and a q-interval become right-hand values', () => {
  const rows = planMonitoring('MAP target ≥65 mmHg. Lactate q2-4h. Urine output.');
  assert.deepEqual(rows.map((r) => r.val), ['≥65 mmHg', 'q2-4h', null]);
  assert.equal(rows[0].what, 'MAP target ');
});

test('Sodium Bicarbonate real string gives right-hand intervals', () => {
  const rows = planMonitoring(monitoring('sodium-bicarbonate'));
  const vals = rows.map((r) => r.val);
  assert.ok(vals.some((v) => v && /^q1-2h/.test(v)), JSON.stringify(vals));
  assert.ok(vals.some((v) => v === 'hourly' || (v && /^hourly/.test(v))), JSON.stringify(vals));
  assert.ok(vals.some((v) => v && /^q15-30 min/.test(v)), JSON.stringify(vals));
});

test('a single sentence with no value stays as it is', () => {
  const rows = planMonitoring('Watch for rash.');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].val, null);
});

test('abbreviations and decimals do not split a row', () => {
  assert.equal(splitRows('Check K 4.5 e.g. daily. Next.').length, 2);
});

test('a seconds unit and a leading multiplier stay with their mark (review minors)', () => {
  const [a] = planMonitoring('ACT during PCI (target 225-300s)');
  assert.deepEqual(a.marks.map(([x, y]) => a.what.slice(x, y)), ['225-300s']);
  const [b] = planMonitoring('CBC twice weekly (myelosuppression)');
  assert.deepEqual(b.marks.map(([x, y]) => b.what.slice(x, y)), ['twice weekly']);
});
