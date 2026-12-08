// Shared by build-drug-usage.mjs and drug-usage-index.test.mjs: tree loading, order-sheet name resolution, and the gate.
// The gate is deliberately separate code from the generator's alias matcher (it scans drugs directly).
import { existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { TREE_REGISTRY } from './tree-registry.mjs';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const docsDir = resolve(root, 'docs');
export const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const baseOf = (s) => { let o = s; for (;;) { const n = o.replace(/\s*\([^)]*\)\s*$/, ''); if (n === o) return o.trim(); o = n; } };
export const hasParen = (s) => /\([^)]*\)\s*$/.test(s);
const QUALIFIERS = new Set(['oral', 'iv', 'im', 'po', 'sq', 'sc', 'human', 'asthma', 'hypertension', 'pediatric', 'adult', 'topical', 'ophthalmic', 'otic', 'nasal', 'inhaled', 'rectal', 'intranasal', 'infusion', 'bolus', 'injection', 'tablet', 'capsule', 'liquid', 'solution', 'cream', 'ointment', 'recombinant', 'ed bridge', 'vii', 'viia', 'viii', 'xiii', 'ix', 'x', 'bridge', 'prophylaxis', 'treatment', 'extended release', 'immediate release']);

export async function loadDrugs() {
  const { ALL_DRUGS } = await import(pathToFileURL(resolve(docsDir, 'data/drug-store.js')).href);
  return ALL_DRUGS;
}

/** Order-sheet string -> drug ids it names. Prefer exact full-name match, else plain (no trailing parenthetical) parent drugs, else all. */
export function resolveSheetName(str, drugs) {
  const s = norm(str);
  const sb = norm(baseOf(str));
  const forms = (d) => {
    const o = [];
    for (const f of [d.name, d.genericName]) {
      if (typeof f !== 'string') continue;
      o.push(norm(f), norm(baseOf(f)));
      const p = /\(([^)]*)\)\s*$/.exec(f);
      if (p) for (const br of p[1].split(/[\/,;]/)) o.push(norm(br));
    }
    return o;
  };
  const cands = drugs.filter((d) => forms(d).some((f) => f && (f === s || f === sb)));
  const exact = cands.filter((d) => norm(d.name) === s);
  if (exact.length) return exact.map((d) => d.id);
  const plain = cands.filter((d) => typeof d.name === 'string' && !hasParen(d.name));
  if (plain.length) return plain.map((d) => d.id);
  return cands.map((d) => d.id);
}

/** Every `drug` string under node.treatment (any key; objects or arrays of objects). */
export function treatmentDrugs(node) {
  const out = [];
  const t = node?.treatment;
  if (!t || typeof t !== 'object') return out;
  const visit = (v, depth) => {
    if (!v || typeof v !== 'object' || depth > 3) return;
    if (Array.isArray(v)) { for (const x of v) visit(x, depth + 1); return; }
    if (typeof v.drug === 'string') out.push(v.drug);
    else for (const x of Object.values(v)) visit(x, depth + 1);
  };
  for (const v of Object.values(t)) visit(v, 0);
  return out;
}

export async function loadTrees() {
  const trees = new Map(); // treeId -> Map(nodeId -> node)
  for (const treeId of Object.keys(TREE_REGISTRY).sort()) {
    const path = resolve(docsDir, 'data', 'trees', `${treeId}.js`);
    if (!existsSync(path)) continue;
    const m = await import(pathToFileURL(path).href);
    const nodes = m[`${TREE_REGISTRY[treeId].prefix}_NODES`];
    if (!Array.isArray(nodes)) continue;
    trees.set(treeId, new Map(nodes.map((n) => [n.id, n])));
  }
  return trees;
}

const wordRe = (terms) => new RegExp(`(?<![A-Za-z0-9])(?:${terms.map(esc).join('|')})(?![A-Za-z0-9])`, 'i');

/** Returns gate(drug, node) -> null if it passes, else a reason string. */
export function makeGate(drugs) {
  return (d, node) => {
    const text = JSON.stringify(node);
    const low = text.toLowerCase();
    if (low.includes(`#/drug/${d.id.toLowerCase()}`)) return null;
    const terms = new Set();
    for (const f of [d.name, d.genericName]) {
      if (typeof f !== 'string') continue;
      const b = baseOf(f);
      if (b) terms.add(b);
      const p = /\(([^)]*)\)\s*$/.exec(f);
      if (p) for (const br of p[1].split(/[\/,;]/)) {
        const x = br.trim();
        if (QUALIFIERS.has(x.toLowerCase())) continue;
        if (x.length >= 4 || (x.length === 3 && x === x.toUpperCase() && /^[A-Z]+$/.test(x))) terms.add(x); // brand / acronym (FFP, PCC)
      }
    }
    if (!terms.size || !wordRe([...terms]).test(text)) return 'card does not name the drug';
    const sheet = treatmentDrugs(node).some((s) => resolveSheetName(s, drugs).includes(d.id));
    return sheet ? null : 'no explicit link and no order-sheet name resolving to this drug';
  };
}
