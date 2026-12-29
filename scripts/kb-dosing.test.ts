// Kleihauer-Betke vial calculation: fetal blood (mL) / 30, nearest whole (0.5 goes up), plus 1.
// Run after `tsc`: node --test scripts/kb-dosing.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KB_DOSING_CALCULATOR } from '../docs/components/calculators/ob-gyn.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { PREGNANCY_TRAUMA_NODES } from '../docs/data/trees/pregnancy-trauma.js';
import { RHOGAM_EARLY_PREGNANCY_NODES } from '../docs/data/trees/rhogam-early-pregnancy.js';

const run = (kb: number, vol?: number) =>
  KB_DOSING_CALCULATOR.computeResult!({ 'kb-percent': kb, ...(vol === undefined ? {} : { 'maternal-blood-vol': vol }) })!;
const vials = (n: number) => `${n} ${n === 1 ? 'vial' : 'vials'}`;

// [KB %, maternal volume mL, vials]   mL = KB/100 x volume; q = mL/30
const CASES: [number, number, number][] = [
  [0, 5000, 1],    // not done or negative
  [0.1, 5000, 1],  // 5 mL, q 0.17 -> 0, +1
  [0.29, 5000, 1], // 14.5 mL, q 0.48 -> 0, +1
  [0.3, 5000, 2],  // 15 mL, q 0.50 -> 1, +1
  [0.5, 5000, 2],  // 25 mL, q 0.83 -> 1, +1
  [0.6, 5000, 2],  // 30 mL, q 1.00 -> 1, +1
  [0.9, 5000, 3],  // 45 mL, q 1.50 -> 2, +1
  [1.0, 5000, 3],  // 50 mL, q 1.67 -> 2, +1
  [1.2, 5000, 3],  // 60 mL, q 2.00 -> 2, +1
  [1.5, 5000, 4],  // 75 mL, q 2.50 -> 3, +1
  [2.0, 5000, 4],  // 100 mL, q 3.33 -> 3, +1
  [2.5, 5000, 5],  // 125 mL, q 4.17 -> 4, +1
  [2.7, 5000, 6],  // 135 mL, q 4.50 -> 5, +1
  [2.9, 5000, 6],  // 145 mL, q 4.83 -> 5, +1
  [3.0, 5000, 6],  // 150 mL, q 5.00 -> 5, +1
  [5.0, 5000, 9],  // 250 mL, q 8.33 -> 8, +1
  [9.4, 5000, 17], // 470 mL, q 15.67 -> 16, +1
  [0.3, 4000, 1],  // 12 mL, q 0.40 -> 0, +1
  [1.2, 4000, 3],  // 48 mL, q 1.60 -> 2, +1
  [2.7, 4000, 5],  // 108 mL, q 3.60 -> 4, +1
  [3.0, 4000, 5],  // 120 mL, q 4.00 -> 4, +1
  [0.25, 6000, 2], // 15 mL, q 0.50 -> 1, +1
  [0.7, 6000, 2],  // 42 mL, q 1.40 -> 1, +1
  [1.25, 6000, 4], // 75 mL, q 2.50 -> 3, +1
  [2.0, 6000, 5],  // 120 mL, q 4.00 -> 4, +1
  [5.0, 6000, 11], // 300 mL, q 10.00 -> 10, +1
];

test('KB calculator: vial counts', () => {
  for (const [kb, vol, n] of CASES) assert.equal(run(kb, vol).value, vials(n), `${kb}% at ${vol} mL`);
});

test('KB calculator: every true half rounds up', () => {
  // q = k + 0.5 exactly when KB % = 30 x (k + 0.5) x 100 / volume
  for (const vol of [3000, 4000, 5000, 6000]) {
    for (let k = 0; k < 40; k++) {
      const kb = Number(((3000 * (k + 0.5)) / vol).toFixed(6));
      assert.equal(run(kb, vol).value, vials(k + 2), `${kb}% at ${vol} mL`);
    }
  }
});

test('KB calculator: blank, small results and shown steps', () => {
  assert.equal(KB_DOSING_CALCULATOR.computeResult!({})!.value, '1 vial');
  assert.equal(run(0.001, 5000).value, '1 vial');
  assert.equal(run(0.1, 5000).label, 'Standard dose covers it');
  assert.match(run(0.1, 5000).description, /5 ÷ 30 = 0\.17, nearest whole 0, plus 1 = 1 vial\n/);
  assert.match(run(2.5, 5000).description, /125 ÷ 30 = 4\.17, nearest whole 4, plus 1 = 5 vials\n/);
  assert.match(run(0.29, 5000).description, /14\.5 ÷ 30 = 0\.48, nearest whole 0, plus 1/);
  assert.equal(run(2.5).value, '5 vials'); // blank volume = 5000 mL
  // 134.9 mL / 30 = 4.4967: must not read as 4.50 beside "nearest whole 4"
  assert.match(run(2.698, 5000).description, /= 4\.497, nearest whole 4/);
});

test('KB pages: every table row and example agrees with the calculator', () => {
  const page = INFO_PAGES['preg-trauma-tools'].sections.find((s: any) => s.heading === 'RhIg Dosing Calculator').body as string;
  const rows = [...page.matchAll(/\| ([\d.]+)% \| (\d+) mL \| (\d+) vials? \|/g)];
  assert.equal(rows.length, 5);
  for (const [, kb, ml, n] of rows) {
    assert.equal(Number(kb) * 50, Number(ml));
    assert.equal(run(Number(kb), 5000).value, vials(Number(n)), `table ${kb}%`);
  }
  const body = (nodes: any[], id: string) => nodes.find(n => n.id === id).body as string;
  const trauma = PREGNANCY_TRAUMA_NODES.map((n: any) => n.body).join('\n').match(/KB = ([\d.]+)% fetal cells\n.*add 1 = \*\*(\d+) vials\*\*/)!;
  const massive = body(RHOGAM_EARLY_PREGNANCY_NODES, 'rhogam-massive-fmh').match(/\*\*Example:\*\* ([\d.]+)% KB.*plus 1 = (\d+) vials/)!;
  const calc = body(RHOGAM_EARLY_PREGNANCY_NODES, 'rhogam-kb-calc').match(/KB = ([\d.]+)% fetal cells[\s\S]*\*\*(\d+) vials/)!;
  const plac = (INFO_PAGES['plac-rh'].sections[1].body as string).match(/([\d.]+) ÷ 100[\s\S]*\+ 1 = (\d+) vials/)!;
  for (const [, kb, n] of [trauma, massive, calc, plac]) assert.equal(run(Number(kb), 5000).value, vials(Number(n)), `example ${kb}%`);
});

test('KB calculator: label and color at 15, 30 and 31 mL', () => {
  const safety = '30 mL or less: standard dose plus the AABB safety vial';
  for (const [kb, label, color] of [
    [0.3, safety, '--color-primary'],              // 15 mL
    [0.6, safety, '--color-primary'],              // 30 mL
    [0.62, 'Large FMH: over 30 mL', '--color-danger'], // 31 mL
  ] as const) {
    assert.equal(run(kb, 5000).value, '2 vials');
    assert.equal(run(kb, 5000).label, label);
    assert.equal(run(kb, 5000).colorVar, color);
  }
});

// The two standalone infographic pages carry their own copy of the formula
const ev = (n: any, s: Record<string, number>): number => {
  if (n.k === 'num') return n.v;
  if (n.k === 'id') return s[n.name];
  if (n.k === 'call') {
    const a = n.args.map((x: any) => ev(x, s));
    if (n.fn === 'floor') return Math.floor(a[0]);
    if (n.fn === 'round') { const m = 10 ** (a[1] ?? 0); return Math.round(a[0] * m) / m; }
    throw new Error(`unexpected function ${n.fn}`);
  }
  const x = ev(n.a, s), y = ev(n.b, s);
  return n.op === '+' ? x + y : n.op === '*' ? x * y : n.op === '/' ? x / y : NaN;
};

for (const [page, id, input, perVial] of [
  ['pregnancy-trauma', 'rhigvials', 'kb', 1],
  ['rhogam-early-pregnancy', 'vialsneeded', 'kbpercent', 1],
  ['rhogam-early-pregnancy', 'mcgdose', 'kbpercent', 300],
] as const) {
  test(`KB infographic ${page} ${id}: same vials as the calculator`, () => {
    const html = readFileSync(new URL(`../docs/infographics/${page}.html`, import.meta.url), 'utf8');
    const spec = JSON.parse(html.match(/<script type="application\/json" id="ig-spec">([\s\S]*?)<\/script>/)![1]);
    const calc = spec.calcs.find((c: any) => c.id === id);
    const written = new Function(input, 'maternalvolume', 'floor', `return ${calc.expr}`);
    const both = (kb: number) => {
      const parsed = ev(calc.exprAst, { [input]: kb, maternalvolume: 5000 });
      assert.equal(written(kb, 5000, Math.floor), parsed, `expression and parsed form at ${kb}%`);
      return parsed;
    };
    for (const [kb, n] of [[0.5, 2], [0.9, 3], [1, 3], [2.5, 5], [5, 9]]) assert.equal(both(kb), n * perVial, `${kb}%`);
    for (const v of calc.testVectors) assert.equal(both(v.in[input]), v.expect, `test value ${v.in[input]}%`);
    for (let kb = 0; kb <= 200; kb++) assert.equal(both(kb / 10), Number(run(kb / 10, 5000).value.split(' ')[0]) * perVial, `${kb / 10}%`);
  });
}
