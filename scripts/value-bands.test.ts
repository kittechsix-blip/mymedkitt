// Value bands: the pure reader behind the "your patient" marks (src/services/value-bands.ts). Run: node --test scripts/value-bands.test.ts
// Reads the real option text from src/data; it fires on exactly three steps and one drawn scale in the whole app.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { DIGOXIN_TOXICITY_NODES } from '../src/data/trees/digoxin-toxicity.ts';
import { SODIUM_NODES } from '../src/data/trees/sodium.ts';
import { POTASSIUM_NODES } from '../src/data/trees/potassium.ts';
import { ACID_BASE_NODES } from '../src/data/trees/acid-base.ts';
import { HOP_KILLERS_NODES } from '../src/data/trees/hop-killers.ts';
import { readOptionSet, readScaleText, bandFor, unitEquals, MARK_STEPS, MARK_SCALES } from '../src/services/value-bands.ts';
import { usableForMark } from '../src/services/consult-facts.ts';

type Opt = { label?: string; description?: string };
type Node = { id: string; title?: string; body?: string; options?: Opt[] };
const find = (nodes: Node[], id: string): Node => { const n = nodes.find((x) => x.id === id); assert.ok(n, id); return n!; };
const read = (nodes: Node[], id: string) => { const n = find(nodes, id); return readOptionSet(n.options ?? [], n.title ?? ''); };
/** the option index a value lands on, or -1 (also -1 when the step declines or the unit differs) */
const landing = (nodes: Node[], id: string, v: number, unit: string): number => {
  const r = read(nodes, id);
  if (!r.ok || !unitEquals(r.key, r.unit, unit)) return -1;
  return bandFor(r.bands, v);
};

const dig = DIGOXIN_TOXICITY_NODES as Node[];
const na = SODIUM_NODES as Node[];
const k = POTASSIUM_NODES as Node[];
const ab = ACID_BASE_NODES as Node[];

// the one drawn scale: "pH Thresholds:" rungs in hop-acidosis-intro, as cut-scale.ts draws them (cut, then label)
function hopScale() {
  const n = find(HOP_KILLERS_NODES as Node[], 'hop-acidosis-intro');
  const lines = n.body!.split('**pH Thresholds:**')[1].split('\n').map((l) => l.replace(/^- /, '').trim()).filter(Boolean);
  const segs = lines.map((l) => { const m = /^(.+?):\s*(.+)$/.exec(l)!; return { cut: m[1], label: m[2] }; });
  return readScaleText({ lead: 'pH Thresholds:', segs, tail: '' });
}

test('the three fired steps read as one numeric band per option', () => {
  const d = read(dig, 'dig-risk-strat'); assert.ok(d.ok && d.key === 'k' && d.unit === 'mEq/L');
  const n = read(na, 'na-start'); assert.ok(n.ok && n.key === 'na' && n.unit === 'mEq/L');
  const p = read(ab, 'ab-trad-ph'); assert.ok(p.ok && p.key === 'ph' && p.unit === '');
});

test('potassium k-hyper-severity and k-start decline', () => {
  const s = read(k, 'k-hyper-severity'); assert.equal(s.ok, false);
  const st = read(k, 'k-start'); assert.equal(st.ok, false);
});

test('K lands on the right key; 5.0 and 5.5 are each in exactly one band (5.0-5.5)', () => {
  const idx = (v: number) => landing(dig, 'dig-risk-strat', v, 'mEq/L');
  assert.equal(idx(4.0), 0); assert.equal(idx(5.0), 1); assert.equal(idx(5.2), 1); assert.equal(idx(5.5), 1); assert.equal(idx(5.6), 2); assert.equal(idx(6.1), 2);
});

test('Na 128 is Hyponatremia, 150 Hypernatremia; 140 and 135/145 edges draw nothing', () => {
  const idx = (v: number) => landing(na, 'na-start', v, 'mEq/L');
  assert.equal(idx(128), 0); assert.equal(idx(134), 0); assert.equal(idx(150), 1);
  assert.equal(idx(140), -1); assert.equal(idx(135), -1); assert.equal(idx(145), -1);
});

test('pH on the acid-base step: 7.30 acidemia, 7.50 alkalemia, 7.40 normal', () => {
  assert.equal(landing(ab, 'ab-trad-ph', 7.30, ''), 0); assert.equal(landing(ab, 'ab-trad-ph', 7.50, ''), 1); assert.equal(landing(ab, 'ab-trad-ph', 7.40, ''), 2);
});

test('a unit different from the text (mmol/L for K) draws nothing', () => {
  assert.equal(landing(dig, 'dig-risk-strat', 5.2, 'mmol/L'), -1);
  assert.equal(landing(na, 'na-start', 128, 'mmol/L'), -1);
});

test('HOP pH scale fires; pH 7.1 lights 7.1-7.2, pH 7.25 lights 7.2-7.3, pH 7.05 lights < 7.1, pH 7.2 sits in two bands', () => {
  const r = hopScale(); assert.ok(r.ok && r.key === 'ph');
  if (!r.ok) return;
  assert.equal(bandFor(r.bands, 7.1), 1); assert.equal(bandFor(r.bands, 7.25), 0); assert.equal(bandFor(r.bands, 7.05), 2);
  assert.equal(bandFor(r.bands, 7.2), -1); assert.equal(bandFor(r.bands, 7.5), -1);
});

test('a fact older than 6 h is never usable for a mark', () => {
  const now = Date.now();
  const f = (ageMs: number) => ({ value: 5.2, unit: 'mEq/L', at: now - ageMs, source: 'typed' as const });
  assert.equal(usableForMark(f(2 * 3600e3), now), true);
  assert.equal(usableForMark(f(6 * 3600e3 + 1000), now), false);
});

test('a catch-all, qualified, two-lab or non-numeric option set declines', () => {
  assert.equal(readOptionSet([{ label: 'K+ > 5.5 mEq/L' }, { label: 'Borderline / Unexpected' }], 'Potassium Level').ok, false);
  assert.equal(readOptionSet([{ label: 'Urine Na < 20 mEq/L' }, { label: 'Urine Na > 20 mEq/L' }], 'Urine sodium').ok, false);
  assert.equal(readOptionSet([{ label: 'K+ < 5.0 mEq/L' }, { label: 'Na+ > 5.0 mEq/L' }], 'x').ok, false);
  assert.equal(readOptionSet([{ label: 'K+ ≥6.5 regardless of ECG' }, { label: 'K+ 5.5-6.5 mEq/L' }], 'x').ok, false);
});

test('scan of every compiled consult in docs/data/trees: exactly the 3 fired steps (same as the prototype scan)', async () => {
  const dir = new URL('../docs/data/trees/', import.meta.url);
  const fired: string[] = []; let steps = 0; let trees = 0; const seen = new Map<string, number>();
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    let mod: Record<string, unknown>;
    mod = await import(new URL(f, dir).href); // an import failure fails the test: no tree is skipped silently
    const lists = Object.entries(mod).filter(([n, v]) => /_NODES$/.test(n) && Array.isArray(v)) as Array<[string, Node[]]>;
    if (lists.length) trees++;
    for (const [, nodes] of lists) for (const n of nodes) {
      if (MARK_STEPS.has(n.id) || MARK_SCALES.has(n.id)) seen.set(n.id, (seen.get(n.id) ?? 0) + 1);
      if (!Array.isArray(n.options) || n.options.length < 2) continue;
      steps++;
      if (readOptionSet(n.options, n.title ?? '').ok) fired.push(f.replace(/\.js$/, '') + '/' + n.id);
    }
  }
  console.log(`scan: ${trees} trees, ${steps} option steps, fired ${fired.length}: ${fired.join(', ')}`);
  assert.deepEqual(fired.sort(), ['acid-base/ab-trad-ph', 'digoxin-toxicity/dig-risk-strat', 'sodium/na-start']);
  // the approved list names exactly those steps, and each approved id exists in exactly one consult
  assert.deepEqual([...MARK_STEPS], [['dig-risk-strat', 'k'], ['na-start', 'na'], ['ab-trad-ph', 'ph']]);
  assert.deepEqual([...MARK_SCALES], [['hop-acidosis-intro', 'ph']]);
  assert.deepEqual([...seen].sort(), [['ab-trad-ph', 1], ['dig-risk-strat', 1], ['hop-acidosis-intro', 1], ['na-start', 1]]);
});
