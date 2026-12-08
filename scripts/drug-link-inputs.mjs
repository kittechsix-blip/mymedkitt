// Every drug-row name the app can pass to findDrugIdByName (the Treatment order sheet), read from compiled docs/data.
// Used by scripts/drug-link.test.mjs and by the before/after evidence script.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const DATA = fileURLToPath(new URL('../docs/data/', import.meta.url));
/** Snapshot / report key for one order row: its name and its route field. */
export const pairKey = (name, route) => `${name} [route: ${route ?? ''}]`;
const SLOTS = ['firstLine', 'alternative', 'pcnAllergy', 'otherOption'];

function* files(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (f.endsWith('.js')) yield p;
  }
}

/** Returns { rows: Map<drugRowText, where[]>, pairs: Map<"name [route: R]", {name, route, where[]}> }. */
export async function collectOrderRows() {
  const rows = new Map();
  const pairs = new Map();
  const seen = new WeakSet();
  let nodesWithTreatment = 0;
  const walk = (v, where) => {
    if (!v || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    if (!Array.isArray(v) && v.treatment && typeof v.treatment === 'object') {
      let hit = false;
      for (const s of SLOTS) {
        const d = v.treatment[s];
        if (d && typeof d.drug === 'string') {
          hit = true;
          const key = d.drug;
          if (!rows.has(key)) rows.set(key, []);
          const w = `${where}:${v.id ?? '?'}:${s}`;
          rows.get(key).push(w);
          const route = typeof d.route === 'string' ? d.route : '';
          const pk = pairKey(key, route);
          if (!pairs.has(pk)) pairs.set(pk, { name: key, route, where: [] });
          pairs.get(pk).where.push(w);
        }
      }
      if (hit) nodesWithTreatment++;
    }
    for (const k of Object.keys(v)) walk(v[k], where);
  };
  let modules = 0;
  for (const f of files(DATA)) {
    let m;
    try { m = await import(pathToFileURL(f).href); } catch { continue; }
    modules++;
    const rel = f.slice(DATA.length).replace(/\.js$/, '');
    for (const k of Object.keys(m)) walk(m[k], rel);
  }
  return { rows, pairs, modules, nodesWithTreatment };
}

// ---- independent check: does the row itself contain the resolved drug's name, generic or brand as a whole word? ----
import { readFileSync } from 'node:fs';
const SRC = readFileSync(fileURLToPath(new URL('../src/data/drug-store.ts', import.meta.url)), 'utf8');
const TABLE = [...SRC.matchAll(/^\s*\[\/(.+)\/i, '([a-z0-9-]+)'\],$/gm)].map((m) => ({ src: m[1], id: m[2] }));

function splitTop(src) {
  const out = []; let depth = 0, cur = '';
  for (const ch of src) {
    if (ch === '(') depth++; if (ch === ')') depth--;
    if (ch === '|' && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur); return out;
}
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');

/** Terms (regex sources) that name this drug: its name, generic name (with and without "(...)"), and every brand/alias in the table. */
export function termsFor(drug) {
  const t = new Set();
  for (const x of [drug.name, drug.genericName]) {
    t.add(esc(x.trim())); t.add(esc(x.replace(/\s*\([^)]*\)/g, '').trim()));
  }
  for (const e of TABLE) if (e.id === drug.id) for (const part of splitTop(e.src)) t.add(part);
  return [...t].filter(Boolean);
}

/** true when `row` contains a term for `drug` as a whole word (an alias of 3 letters or fewer must be the entire name). */
export function rowNamesDrug(row, drug) {
  // the first-named agent of a combination row is the "name" a short alias must equal
  const head = row.replace(/\([^()]*\)/g, '').split(/\s*[+,;]\s*|\s+(?:or|and|with|then)\s+|\s*(?:->|\u2192)\s*/i)[0];
  const bare = head.replace(/^(?:iv|po|im|sc)\s+/i, '').trim();
  for (const term of termsFor(drug)) {
    const src = term.replace(/^\^/, '').replace(/\$$/, ''); // table anchors (^UFH$) are handled by the whole-name rule below
    let re;
    try { re = new RegExp(`(?<![a-z0-9])(?:${src})s?(?![a-z0-9]|-[a-z0-9])`, 'gi'); } catch { continue; }
    for (const m of row.matchAll(re)) {
      const letters = m[0].replace(/[^a-z0-9]/gi, '').length;
      if (letters > 3) return true;
      if (m[0].toLowerCase() === row.trim().toLowerCase() || m[0].toLowerCase() === bare.toLowerCase() || m[0].toLowerCase() === head.trim().toLowerCase()) return true;
    }
  }
  return false;
}
