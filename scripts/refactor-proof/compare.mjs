#!/usr/bin/env node
// Compare two snapshots. Exit 0 only when every file matches; otherwise name what differs.
//   node scripts/refactor-proof/compare.mjs <snapshotA> <snapshotB>
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const [a, b] = process.argv.slice(2);
if (!a || !b) { console.error('usage: compare.mjs <snapshotA> <snapshotB>'); process.exit(2); }
const list = (root) => {
  try { statSync(join(root, 'meta.json')); } catch { console.error(`${root} is not a finished snapshot`); process.exit(2); }
  return readdirSync(root, { recursive: true }).filter((f) => statSync(join(root, f)).isFile()).sort();
};
const read = (root, f) => (f.endsWith('.gz') ? gunzipSync(readFileSync(join(root, f))).toString() : readFileSync(join(root, f), 'utf8'));
const show = (s) => JSON.stringify(s)?.slice(0, 160) ?? '(absent)';
const around = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return [x.slice(Math.max(0, i - 40), i + 80), y.slice(Math.max(0, i - 40), i + 80)]; };

function differences(x, y, path, found) {
  if (found.length >= 4 || Object.is(x, y)) return found;
  if (x && y && typeof x === 'object' && typeof y === 'object') {
    const k1 = Object.keys(x), k2 = Object.keys(y), i = k1.findIndex((k, n) => k !== k2[n]);
    if (i >= 0 && k1.length === k2.length && k1.every((k) => k in y)) found.push(`    at ${path || '(top)'}: order changed, position ${i + 1} is ${show(k1[i])} in first and ${show(k2[i])} in second`);
    for (const k of new Set([...k1, ...k2])) differences(x[k], y[k], `${path}.${k}`, found);
  } else {
    const [p, q] = typeof x === 'string' && typeof y === 'string' ? around(x, y) : [x, y];
    found.push(`    at ${path || '(top)'}\n      first:  ${show(p)}\n      second: ${show(q)}`);
  }
  return found;
}

function describe(file, x, y) {
  if (file.endsWith('.sql')) {
    const p = x.split('\n'), q = y.split('\n');
    let i = 0; while (i < p.length && p[i] === q[i]) i++;
    const [m, n] = around(p[i] ?? '', q[i] ?? '');
    return [`    line ${i + 1}\n      first:  ${show(m)}\n      second: ${show(n)}`];
  }
  const p = JSON.parse(x), q = JSON.parse(y);
  if (file.startsWith('calc/out/')) {
    if (JSON.stringify([p.fields, p.cases.map((c) => c[0])]) !== JSON.stringify([q.fields, q.cases.map((c) => c[0])])) {
      return [`    the inputs tried differ (fields, choices or numbers in the code changed): ${p.cases.length} against ${q.cases.length} cases`];
    }
    const hits = p.cases.map((c, i) => [c, q.cases[i]]).filter(([c, d]) => p.outputs[c[1]] !== q.outputs[d[1]]);
    if (!hits.length) return ['    same results, different file'];
    const [c, d] = hits[0];
    const [m, n] = around(p.outputs[c[1]], q.outputs[d[1]]);
    return [`    ${hits.length} of ${p.cases.length} results differ, first with ${p.fields.map((f, i) => `${f}=${c[0][i]}`).join(' ')}\n      first:  ${show(m)}\n      second: ${show(n)}`];
  }
  if (file.startsWith('online/')) {
    for (const s of [p, q]) for (const way of Object.values(s)) way.text = JSON.parse(way.text);
  }
  return differences(p, q, '', []);
}

const A = list(a), B = list(b), inA = new Set(A), inB = new Set(B), problems = [];
for (const f of new Set([...A, ...B])) {
  if (!inB.has(f)) problems.push(`only in first:  ${f}`);
  else if (!inA.has(f)) problems.push(`only in second: ${f}`);
  else {
    const x = read(a, f), y = read(b, f);
    if (x !== y) problems.push(`differs: ${f}\n${describe(f, x, y).join('\n')}`);
  }
}
if (problems.length) {
  console.log(problems.slice(0, 40).join('\n'));
  if (problems.length > 40) console.log(`... and:\n${problems.slice(40).map((p) => '  ' + p.split('\n')[0]).join('\n')}`);
  console.log(`\n${problems.length} file(s) differ`);
  process.exit(1);
}
console.log(`identical: ${A.length} files`);
