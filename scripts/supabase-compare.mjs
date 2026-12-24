#!/usr/bin/env node
// What users see (Supabase rows + the app's own merge rules) against this checkout's compiled docs/.
// The app reads Supabase first, so a correction that is only in the repo never reaches a user.
//
//   node scripts/supabase-compare.mjs            exit 0: no difference except the ones listed in the allow file
//   node scripts/supabase-compare.mjs --json F   also write every difference to F
//
// Read only (GET). Uses the public browser key from docs/services/supabase.js and never prints it.
// A difference left on purpose goes in scripts/supabase-compare.allow.json with the reason. The entry is tied
// to the exact text on both sides, so it comes back as soon as either side changes.
// Exit 1: an unlisted difference. Exit 2: the comparison could not be made.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ALLOW_FILE = join(ROOT, 'scripts', 'supabase-compare.allow.json');
export const TABLES = {
  decision_trees: 'id', decision_nodes: 'tree_id,id', tree_citations: 'tree_id,num',
  drugs: 'id', info_pages: 'id', categories: 'id', category_trees: 'category_id,tree_id',
};

export async function fetchAll(base, key, table, fetchFn = fetch) {
  const out = [];
  for (;;) {
    const res = await fetchFn(`${base}/rest/v1/${table}?select=*&order=${TABLES[table]}&limit=1000&offset=${out.length}`,
      { headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: 'count=exact' } });
    if (!res.ok) throw new Error(`${table} HTTP ${res.status}`);
    const total = Number(res.headers.get('content-range')?.split('/')[1]);
    const page = await res.json();
    out.push(...page);
    if (out.length === total) return out;
    if (!page.length || !(out.length < total)) throw new Error(`${table}: got ${out.length} of ${total}`);
  }
}

/** The repo side, from the compiled files. */
export async function loadRepo(root = ROOT) {
  const D = join(root, 'docs');
  const load = p => import(pathToFileURL(join(D, p)).href);
  globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
  const ts = readFileSync(join(D, 'services', 'tree-service.js'), 'utf8');
  const overrides = new Set([...ts.match(/LOCAL_TREE_OVERRIDES = new Set\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
  const hidden = new Set((await load('data/feature-flags.js')).FLAGS.hiddenTreeIds);
  const trees = {};
  const re = /'?([a-z0-9-]+)'?: async \(\) => \{\s*const (\w+) = await import\('([^']+)'\);\s*return \{([\s\S]*?)\};\s*\}/g;
  for (const [, id, v, path, body] of ts.matchAll(re)) {
    const mod = await import(new URL(path, pathToFileURL(join(D, 'services') + '/')).href);
    const pick = k => { const m = body.match(new RegExp(`\\b${k}: (?:${v}\\.(\\w+)|'([^']*)')`)); return m ? (m[1] ? mod[m[1]] : m[2]) : undefined; };
    trees[id] = { nodes: pick('nodes'), entry: pick('entryNodeId'), modules: pick('moduleLabels'), cits: pick('citations') };
    if (!trees[id].nodes || !trees[id].entry || !trees[id].modules) throw new Error(`could not read the tree loader for ${id}`);
  }
  if (!Object.keys(trees).length) throw new Error('no tree loaders found in tree-service.js');
  const [ip, sp, lp] = [await load('data/info-pages.js'), await load('data/stop-pages.js'), await load('data/info-pages-learn.js')];
  return {
    trees, overrides, hidden,
    drugs: (await load('data/drug-store.js')).ALL_DRUGS,
    pages: [...ip.getAllInfoPagesFallback(), ...sp.getAllStopPages(), ...lp.getAllLearnInfoPages()],
    categories: (await load('data/categories.js')).DEFAULT_CATEGORIES,
  };
}

const norm = v => {
  if (typeof v === 'string') { const s = v.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trim(); return s === '' ? undefined : s; }
  if (Array.isArray(v)) { const a = v.map(x => norm(x) ?? null); return a.length ? a : undefined; }
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v).sort()) { if ((k === 'shareable' || k === 'skippable') && v[k] === false) continue; const n = norm(v[k]); if (n !== undefined) o[k] = n; }
    return Object.keys(o).length ? o : undefined;
  }
  return v === null || v === undefined ? undefined : v;
};
const same = (a, b) => JSON.stringify(norm(a === false ? undefined : a)) === JSON.stringify(norm(b === false ? undefined : b));

// same rules as mapNodeRow
function mapRow(r) {
  const n = { id: r.id, type: r.type, module: r.module, title: r.title, body: r.body };
  const set = (k, v) => { if (v && !(Array.isArray(v) && !v.length)) n[k] = v; };
  set('citation', r.citation); set('options', r.options); set('inputs', r.inputs); set('next', r.next);
  set('recommendation', r.recommendation); set('treatment', r.treatment); set('confidence', r.confidence); set('images', r.images);
  set('calculatorLinks', r.calculator_links); set('summary', r.summary); set('skippable', r.skippable); set('safetyLevel', r.safety_level);
  set('whenToUse', r.when_to_use); set('pearls', r.pearls); set('evidence', r.evidence);
  if (r.id === 'mse-build-summary') n.summaryHook = 'mse-dictation';
  return n;
}
/** Every difference between the two sides. `shown` is true when users see the Supabase version. */
export function compare(repoSide, tables) {
  const { decision_trees: dbTrees, decision_nodes: dbNodes, tree_citations: dbCits, drugs: dbDrugs, info_pages: dbInfo, categories: dbCats, category_trees: dbCT } = tables;
  const { trees: repo, overrides, hidden } = repoSide;
  const hard = repoSide.pages;
  const diffs = [];
  const add = d => diffs.push(d);
  const group = (rows, k) => rows.reduce((m, r) => ((m[r[k]] ??= []).push(r), m), {});
  const nodesBy = group(dbNodes, 'tree_id'), citsBy = group(dbCits, 'tree_id');
  const metaBy = Object.fromEntries(dbTrees.map(t => [t.id, t]));

  const treeIds = new Set([...Object.keys(repo), ...Object.keys(nodesBy), ...Object.keys(metaBy)]);
  for (const id of [...treeIds].sort()) {
    const r = repo[id], rows = (nodesBy[id] || []).slice().sort((a, b) => a.sort_order - b.sort_order), meta = metaBy[id];
    // shown=false: app uses the bundled file (override / not served from database / hidden)
    const served = !!(rows.length && meta);
    const shown = !!r && served && !overrides.has(id) && !hidden.has(id);
    const base = { kind: 'consult', tree: id, shown };
    if (!r) { add({ ...base, id, field: 'consult-only-in-supabase', live: `${rows.length} nodes`, repo: null }); continue; }
    if (!served) { add({ ...base, id, field: 'consult-not-in-supabase', live: `meta ${!!meta}, ${rows.length} nodes (app uses repo file)`, repo: `${r.nodes.length} nodes` }); continue; }
    const live = new Map(rows.map(x => [x.id, mapRow(x)])), rn = new Map(r.nodes.map(n => [n.id, n]));
    for (const nid of new Set([...rn.keys(), ...live.keys()])) {
      const a = live.get(nid), b = rn.get(nid);
      if (!a || !b) { add({ ...base, id: nid, field: a ? 'node-only-in-supabase' : 'node-missing-in-supabase', live: a ?? null, repo: b ?? null }); continue; }
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
        if (!same(a[k], b[k])) add({ ...base, id: nid, field: k, live: a[k] ?? null, repo: b[k] ?? null });
    }
    const oa = [...live.keys()].filter(x => rn.has(x)), ob = [...rn.keys()].filter(x => live.has(x));
    if (!same(oa, ob)) add({ ...base, id, field: 'node-order', live: oa, repo: ob });
    if (!same(meta.entry_node_id, r.entry)) add({ ...base, id, field: 'entry-node', live: meta.entry_node_id, repo: r.entry });
    if (!same(meta.module_labels, r.modules)) add({ ...base, id, field: 'module-labels', live: meta.module_labels, repo: r.modules });
    const ca = Object.fromEntries((citsBy[id] || []).map(c => [c.num, c.text])), cb = Object.fromEntries((r.cits || []).map(c => [c.num, c.text]));
    for (const n of new Set([...Object.keys(ca), ...Object.keys(cb)]))
      if (!same(ca[n], cb[n])) add({ ...base, id: `[${n}]`, field: 'citation', live: ca[n] ?? null, repo: cb[n] ?? null });
  }
  const mapDrug = r => ({ id: r.id, name: r.name, genericName: r.generic_name, drugClass: r.drug_class, route: r.route, indications: r.indications, dosing: r.dosing,
    contraindications: r.contraindications, cautions: r.cautions, monitoring: r.monitoring, notes: r.notes, image: r.image, citations: r.citations });
  const rd = new Map();
  for (const d of repoSide.drugs) if (!rd.has(d.id)) rd.set(d.id, d);
  const ld = new Map(dbDrugs.map(r => [r.id, mapDrug(r)]));
  for (const id of new Set([...rd.keys(), ...ld.keys()])) {
    const a = ld.get(id), b = rd.get(id);
    if (!a) { add({ kind: 'drug', id, field: 'drug-not-in-supabase', shown: false, live: null, repo: b.name }); continue; }
    if (!b) { add({ kind: 'drug', id, field: 'drug-only-in-supabase', shown: true, live: a, repo: null }); continue; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
      if (!same(a[k], b[k])) add({ kind: 'drug', id, field: k, shown: true, live: a[k] ?? null, repo: b[k] ?? null });
  }
  const rp = new Map(hard.map(p => [p.id, p]));
  const lpg = new Map(dbInfo.map(r => [r.id, { id: r.id, title: r.title, subtitle: r.subtitle, ...(r.image ? { image: r.image } : {}), sections: r.sections, citations: r.citations, ...(r.shareable ? { shareable: true } : {}) }]));
  for (const id of new Set([...rp.keys(), ...lpg.keys()])) {
    let a = lpg.get(id); const b = rp.get(id);
    if (!a) { add({ kind: 'info', id, field: 'page-not-in-supabase', shown: false, live: null, repo: b.title }); continue; }
    if (!b) { add({ kind: 'info', id, field: 'page-only-in-supabase', shown: true, live: a, repo: null }); continue; }
    if (!a.image && b.image) a = { ...a, image: b.image };
    a = { ...a, sections: (a.sections || []).map((s, i) => { const h = b.sections[i]; return !s.image && h?.image ? { ...s, image: h.image, body: h.body } : s; }) };
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (k === 'sections') {
        const n = Math.max(a.sections.length, b.sections?.length || 0);
        for (let i = 0; i < n; i++) if (!same(a.sections[i], b.sections[i])) add({ kind: 'info', id, field: `section ${i}`, shown: true, live: a.sections[i] ?? null, repo: b.sections[i] ?? null });
      } else if (!same(a[k], b[k])) add({ kind: 'info', id, field: k, shown: true, live: a[k] ?? null, repo: b[k] ?? null });
    }
  }
  const appCT = dbCT.slice().sort((a, b) => a.sort_order - b.sort_order).slice(0, 1000);
  const cache = dbCats.slice().sort((a, b) => a.sort_order - b.sort_order).map(c => ({ id: c.id, name: c.name, icon: c.icon,
    decisionTrees: appCT.filter(x => x.category_id === c.id && metaBy[x.tree_id]).map(x => { const t = metaBy[x.tree_id]; return { id: t.id, title: x.display_title ?? t.title, subtitle: x.display_subtitle ?? t.subtitle, categoryId: c.id, version: t.version, nodeCount: t.node_count, entryNodeId: x.entry_node_id ?? t.entry_node_id }; }) }));
  for (const h of repoSide.categories) {
    const c = cache.find(x => x.id === h.id);
    if (!c) { cache.push(structuredClone(h)); continue; }
    const have = new Set(c.decisionTrees.map(t => t.id));
    c.decisionTrees.push(...h.decisionTrees.filter(t => !have.has(t.id)));
    for (const t of h.decisionTrees) {
      const i = c.decisionTrees.findIndex(x => x.id === t.id), x = c.decisionTrees[i];
      const stale = ['chest-tube', 'thoracotomy-procedure', 'arterial-line'].includes(t.id) || x.title === x.id || !x.title || (!!t.subtitle && !x.subtitle) || (typeof t.nodeCount === 'number' && typeof x.nodeCount === 'number' && t.nodeCount !== x.nodeCount);
      if (stale) c.decisionTrees[i] = { ...x, ...t };
    }
  }
  for (const id of new Set([...cache.map(c => c.id), ...repoSide.categories.map(c => c.id)])) {
    const a = cache.find(c => c.id === id), b = repoSide.categories.find(c => c.id === id);
    if (!a || !b) { add({ kind: 'category', id, field: a ? 'category-only-in-supabase' : 'category-only-in-repo', shown: !!a, live: a?.name ?? null, repo: b?.name ?? null }); continue; }
    for (const k of ['name', 'icon']) if (!same(a[k], b[k])) add({ kind: 'category', id, field: k, shown: true, live: a[k], repo: b[k] });
    const am = new Map(a.decisionTrees.map(t => [t.id, t])), bm = new Map(b.decisionTrees.map(t => [t.id, t]));
    for (const t of new Set([...am.keys(), ...bm.keys()])) {
      const x = am.get(t), y = bm.get(t);
      if (hidden.has(t)) continue;
      if (!x || !y) { add({ kind: 'listing', tree: t, id: `${id}/${t}`, field: x ? 'listing-only-in-supabase' : 'listing-missing', shown: !!x, live: x?.title ?? null, repo: y?.title ?? null }); continue; }
      for (const k of ['title', 'subtitle', 'entryNodeId', 'nodeCount', 'version'])
        if (!same(x[k], y[k])) add({ kind: 'listing', tree: t, id: `${id}/${t}`, field: k, shown: true, live: x[k] ?? null, repo: y[k] ?? null });
    }
  }
  return diffs;
}

export const diffKey = d => [d.kind, d.tree ?? '', d.id, d.field].join('|');
export const diffHash = d => createHash('sha256').update(JSON.stringify([norm(d.live) ?? null, norm(d.repo) ?? null])).digest('hex').slice(0, 16);

/** What users see that nobody has accepted, the accepted ones, and allow entries that no longer match anything. */
export function judge(diffs, allow) {
  const listed = new Map(allow.map(a => [a.key, a.hash]));
  const shown = diffs.filter(d => d.shown);
  const left = shown.filter(d => listed.get(diffKey(d)) === diffHash(d));
  const unexpected = shown.filter(d => listed.get(diffKey(d)) !== diffHash(d));
  const used = new Set(left.map(diffKey));
  return { unexpected, left, stale: allow.filter(a => !used.has(a.key)) };
}

export async function main({ argv = [], fetchFn = fetch, log = console.log } = {}) {
  let key = '';
  try {
    const src = readFileSync(join(ROOT, 'docs', 'services', 'supabase.js'), 'utf8');
    const base = src.match(/SUPABASE_URL = '([^']+)'/)[1];
    key = src.match(/SUPABASE_ANON_KEY = '([^']+)'/)[1];
    const tables = {};
    for (const t of Object.keys(TABLES)) tables[t] = await fetchAll(base, key, t, fetchFn);
    const diffs = compare(await loadRepo(), tables);
    const json = argv[argv.indexOf('--json') + 1];
    if (argv.includes('--json') && json) writeFileSync(json, JSON.stringify(diffs, null, 1));
    const { unexpected, left, stale } = judge(diffs, JSON.parse(readFileSync(ALLOW_FILE, 'utf8')));
    for (const d of unexpected) log(`DIFFERENT  ${diffKey(d)}  ${diffHash(d)}`);
    for (const a of stale) log(`note: allow entry no longer matches, remove it: ${a.key}`);
    log(`Live against repo: ${unexpected.length} unexpected difference(s), ${left.length} left on purpose.`);
    return unexpected.length ? 1 : 0;
  } catch (err) {
    const msg = String(err?.message ?? err);
    log(`Could not compare live with repo: ${key ? msg.split(key).join('[key]') : msg}`);
    return 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main({ argv: process.argv.slice(2) });
