/**
 * SearchService — Fuzzy search powered by Fuse.js
 * Phase 1: Replace substring search with intelligent fuzzy matching
 */

import { getAllCategories } from './category-service.js';
import { isTreeHidden } from '../data/feature-flags.js';
import { getAllDrugs } from './drug-service.js';
import { calculatorDefinition, getAllCalculators } from '../components/calculator.js';
import { sanitizeSearchInput } from './sanitize.js';
import { pediSearchAnswer } from '../components/pedi-resus-engine.js';
import { pedsCardPin } from './peds-card-pin.js';
import { reexpansionPin } from './reexpansion-search-pin.js';
import { withSearchVocabulary, CLINICAL_SYNONYMS, CONSULT_TITLE_ALIASES, CALCULATOR_TITLE_ALIASES, DRUG_SYNONYMS } from './search-synonyms.js';
import { oncPin, oncPrefix, setOncEntries, type OncIndexEntry } from './onc-search-pin.js';
import { buildQuestionDocs, createQuestionIndex, drugInput, previewFor, routeFor, stem, words, type BuildInput, type QDoc, type QResult, type QuestionIndex } from './question-search.js';
import { createSearchReadiness, type SearchState } from './search-ready.js';
// Types imported from data services directly

// ===================================================================
// Types
// ===================================================================

export interface SearchDoc {
  id: string;
  type: 'category' | 'consult' | 'drug' | 'calculator' | 'node' | 'trick';
  title: string;
  subtitle: string;
  keywords: string[];
  categoryId?: string;
  drugId?: string;
  // For 'node' docs only — points back to the parent tree so we can route to
  // /tree/{treeId}?nodeId={id} when a node body is the match.
  treeId?: string;
  nodeId?: string;
  // For 'trick' docs only — route to /tricks/{specialtyId}/trick/{anchorId}
  // so the specialty directory opens with the full trick modal scrolled in.
  specialtyId?: string;
  anchorId?: string;
}

export interface SearchResult {
  type: 'category' | 'consult' | 'drug' | 'calculator' | 'node' | 'trick' | 'info';
  label: string;
  sublabel: string;
  route: string;
  drugId?: string;
  score?: number;
  /** drug results: the dosing indication the pharmacy modal scrolls to */
  indication?: string;
  /** question results: the app's own words that answer the question (verbatim, never generated) */
  preview?: string;
  /** pediatric-numbers answer card: color zone background and text colors */
  zone?: { bgHex: string; textHex: string };
}

// Fuse.js types (loaded from CDN)
interface FuseResult<T> {
  item: T;
  score?: number;
  refIndex: number;
}

interface FuseInstance<T> {
  search(query: string): FuseResult<T>[];
}

interface FuseConstructor {
  new <T>(list: T[], options?: FuseOptions): FuseInstance<T>;
}

interface FuseOptions {
  keys: Array<string | { name: string; weight: number }>;
  threshold?: number;
  includeScore?: boolean;
  ignoreLocation?: boolean;
  minMatchCharLength?: number;
  findAllMatches?: boolean;
}

// Global Fuse reference (loaded from CDN)
declare const Fuse: FuseConstructor;

// ===================================================================
// Search Index
// ===================================================================

let searchIndex: FuseInstance<SearchDoc> | null = null;
let indexedDocs: SearchDoc[] = [];

// Node-body docs are pre-baked at build time (scripts/build-search-node-index.mjs)
// and fetched lazily. The flag prevents double-fetching across rapid keystrokes.
let nodeDocs: SearchDoc[] = [];
let trickDocs: SearchDoc[] = [];
let nodeIndexLoading = false;
let nodeIndexLoaded = false;

// Question search (question-search.ts) reads the same node index plus the answer index
// (info-page sections, whole pages, nodes of consults the node scrape cannot read).
let rawNodes: NodeIndexEntry[] = [];
let rawTricks: NodeTrickEntry[] = [];
let answerIndex: AnswerIndexFile | null = null;
let answerIndexLoading = false;
let questionIndex: QuestionIndex | null = null;
let questionIndexStale = true;

/**
 * loading / ready / limited (search-ready.ts). Results always show from whatever index exists; Home
 * (dashboard.ts) only auto-opens an Enter on a READY (final) ranking.
 */
const readiness = createSearchReadiness();
export const getSearchState = (): SearchState => readiness.state();
export const onSearchStateChange = (cb: (s: SearchState) => void): (() => void) => readiness.onChange(cb);

/**
 * A stalled lazy-index request settles as failed after this long. Measured: the two files are 11 MB
 * raw (3.8 + 7.2 MB) and finished 1 s after the page on a fast link and by ~41 s on a modelled
 * 1.6 Mbps cold start, so 90 s lets a genuinely slow link finish while a dead request still ends.
 * Results show meanwhile, so the wait costs nothing.
 */
const INDEX_FETCH_TIMEOUT_MS = 90_000;

async function fetchIndexJson<T>(url: string): Promise<T> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), INDEX_FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T; // the abort also covers reading the body
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Try the failed lazy files again (browser `online`, Home rendered, Enter pressed while limited).
 * Never loops: it only acts in the limited state and never while a request is in flight.
 */
export function retrySearchIndexes(): void {
  if (readiness.state() !== 'limited' || nodeIndexLoading || answerIndexLoading) return;
  if (!nodeIndexLoaded) void loadNodeIndex();
  if (!answerIndex) void loadAnswerIndex();
}
if (typeof window !== 'undefined') window.addEventListener('online', retrySearchIndexes);

interface NodeIndexEntry {
  id: string;
  treeId: string;
  title: string;
  summary: string;
  body: string;
  recommendation: string;
  /** the consult's own name for the section this node sits in */
  ml?: string;
}

interface NodeTrickEntry {
  id: string;
  infoPageId: string;
  specialtyId: string;
  specialtyLabel: string;
  anchorId: string;
  title: string;
  blurb: string;
}

interface AnswerIndexFile {
  info: { p: string; a: string; h: string; pt: string; t: string }[];
  pages: { p: string; t: string; s: string; x: string }[];
  extraNodes: NodeIndexEntry[];
  /** oncology drug cards: exact-name pin and prefix names (scripts/build-search-answer-index.mjs) */
  onc?: OncIndexEntry[];
  /** transplant drug cards, same shape; installed after `onc` so an oncology pin wins a shared name */
  tdse?: OncIndexEntry[];
  /** reviewed synonym pairs (scripts/synonyms.review.tsv rows marked y) */
  synonyms?: { a: string; b: string; oneWay?: true }[];
}

interface NodeIndexFile {
  generated: string;
  count: number;
  nodes: NodeIndexEntry[];
  tricks?: NodeTrickEntry[];
}

/** Focused search entries for high-yield subtools that clinicians expect by name. */
const ADDITIONAL_SEARCH_DOCS: SearchDoc[] = [
  {
    id: 'burns',
    type: 'consult',
    title: 'Escharotomy',
    subtitle: 'Burns consult — circumferential burn decompression',
    keywords: ['eschar', 'burn eschar', 'eschar release', 'circumferential burn decompression', 'burn compartment syndrome', 'fasciotomy'],
    categoryId: 'trauma-surg',
  },
  {
    // A single word never reaches the question search, so the abbreviation is listed here.
    id: 'adult-uti-uti-epn',
    type: 'node',
    treeId: 'adult-uti',
    nodeId: 'uti-epn',
    title: 'Emphysematous Pyelonephritis',
    subtitle: 'In: UTI-Adult',
    keywords: ['EPN'],
  },
];

/**
 * Lazy-load the pre-baked node body index (docs/data/search-node-index.json).
 * Called by buildSearchIndex() — fire-and-forget. When the JSON lands we
 * re-run buildSearchIndex() to merge nodeDocs into the Fuse instance so the
 * next keystroke sees node hits. Cached by SW after first hit.
 */
async function loadNodeIndex(): Promise<void> {
  if (nodeIndexLoaded || nodeIndexLoading) return;
  nodeIndexLoading = true;
  readiness.start('node');
  try {
    // Relative path resolves correctly under GitHub Pages base path. The
    // service worker precaches this asset (regenerated via deploy-cache-sync).
    const data = await fetchIndexJson<NodeIndexFile>('data/search-node-index.json');
    // Consults held offline by FLAGS.hiddenTreeIds must not surface through node hits either.
    const visibleNodes = data.nodes.filter(n => !isTreeHidden(n.treeId));
    nodeDocs = visibleNodes.map(n => ({
      id: `node-${n.treeId}-${n.id}`,
      type: 'node' as const,
      title: n.title,
      // Subtitle shows which consult the snippet lives in.
      subtitle: `In: ${n.treeId.replace(/-/g, ' ')}`,
      // Pour body/summary/recommendation into keywords so they're searchable
      // without dominating the title-weighted ranking.
      keywords: [n.summary, n.body, n.recommendation].filter(Boolean),
      treeId: n.treeId,
      nodeId: n.id,
    }));
    // Tricks of the Trade — each section becomes a globally searchable doc that
    // deep-links to /tricks/{specialtyId}/trick/{anchorId}.
    trickDocs = (data.tricks ?? []).map(t => ({
      id: `trick-${t.specialtyId}-${t.anchorId}`,
      type: 'trick' as const,
      title: t.title,
      subtitle: `Trick \u2014 ${t.specialtyLabel}`,
      keywords: [t.blurb, t.specialtyLabel].filter(Boolean),
      specialtyId: t.specialtyId,
      anchorId: t.anchorId,
    }));
    rawNodes = visibleNodes;
    rawTricks = data.tricks ?? [];
    questionIndexStale = true;
    readiness.invalidate();
    nodeIndexLoaded = true;
    readiness.settle('node', true);
    console.log(`[SearchService] Loaded ${nodeDocs.length} node docs + ${trickDocs.length} trick docs from search-node-index.json`);
    // Rebuild index so subsequent searches include node hits.
    buildSearchIndex();
    scheduleQuestionIndex();
  } catch (e) {
    // Non-fatal — search still works against titles/synonyms. Log once.
    console.warn('[SearchService] Could not load search-node-index.json:', e);
    readiness.settle('node', false); // limited: search runs on what the app has
    scheduleQuestionIndex();
  } finally {
    nodeIndexLoading = false;
  }
}

/** Lazy-load the answer index (docs/data/search-answer-index.json). Non-fatal: question search just has less to read. */
async function loadAnswerIndex(): Promise<void> {
  if (answerIndex || answerIndexLoading) return;
  answerIndexLoading = true;
  readiness.start('answer');
  try {
    answerIndex = await fetchIndexJson<AnswerIndexFile>('data/search-answer-index.json');
    setOncEntries([...(answerIndex.onc ?? []), ...(answerIndex.tdse ?? [])]);
    questionIndexStale = true;
    readiness.invalidate();
    readiness.settle('answer', true);
    scheduleQuestionIndex();
    // card names join the typo-tolerant index
    if ((answerIndex.onc?.length || answerIndex.tdse?.length) && indexedDocs.length > 0) buildSearchIndex();
  } catch (e) {
    console.warn('[SearchService] Could not load search-answer-index.json:', e);
    readiness.settle('answer', false);
    scheduleQuestionIndex();
  } finally {
    answerIndexLoading = false;
  }
}

/** Build the question index off the typing path once both indexes are in. */
function scheduleQuestionIndex(): void {
  if (!readiness.filesSettled()) return; // wait for both files to be final (loaded or failed)
  const idle = (globalThis as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const run = () => {
    try { if (questionIndexStale) ensureQuestionIndex(); }
    finally { readiness.built(); }
  };
  if (idle) idle(run, { timeout: 1500 });
  else setTimeout(run, 50);
}

/** Every in-consult card the app knows (the node index plus the answer index's extra nodes), for the Home tie rule. */
let cardsMemo: { nodes: NodeIndexEntry[]; extra: NodeIndexEntry[] | undefined; out: readonly NodeIndexEntry[] } | null = null;
export function getNodeCards(): readonly NodeIndexEntry[] {
  const extra = answerIndex?.extraNodes;
  if (!cardsMemo || cardsMemo.nodes !== rawNodes || cardsMemo.extra !== extra) cardsMemo = { nodes: rawNodes, extra, out: [...rawNodes, ...(extra ?? [])] };
  return cardsMemo.out; // the same array until an index file changes, so the rule can cache by identity
}

/** The question index over everything the app can answer from. Rebuilt when an index file lands. */
function ensureQuestionIndex(): QuestionIndex {
  if (questionIndex && !questionIndexStale) return questionIndex;
  const seen = new Set<string>();
  const consults: BuildInput['consults'] = [];
  for (const cat of getAllCategories()) {
    for (const tree of cat.decisionTrees) {
      if (seen.has(tree.id)) continue;
      seen.add(tree.id);
      consults.push({ id: tree.id, title: tree.title, subtitle: tree.subtitle, synonyms: CLINICAL_SYNONYMS[tree.id] ?? [] });
    }
  }
  const docs = buildQuestionDocs(withSearchVocabulary({
    consults,
    nodes: [...rawNodes, ...(answerIndex?.extraNodes ?? [])],
    tricks: rawTricks,
    info: answerIndex?.info ?? [],
    pages: answerIndex?.pages ?? [],
    drugs: getAllDrugs().map(d => drugInput(d, DRUG_SYNONYMS[d.name.toLowerCase()] ?? [])),
    calcs: getAllCalculators().map(c => ({ id: c.id, title: c.title, subtitle: c.subtitle })),
  }));
  // Reviewed pairs baked into the answer index (engine >= 1.7); separate from CLINICAL_SYNONYMS above.
  questionIndex = createQuestionIndex(docs, { synonyms: answerIndex?.synonyms ?? [] });
  questionIndexStale = false;
  return questionIndex;
}

/** Build search index from all content */
export function buildSearchIndex(): void {
  indexedDocs = [];
  const categories = getAllCategories();
  const seenTreeIds = new Set<string>();

  // Index categories
  for (const cat of categories) {
    indexedDocs.push({
      id: `cat-${cat.id}`,
      type: 'category',
      title: cat.name,
      subtitle: `${cat.decisionTrees.length} consults`,
      keywords: [cat.id],
    });

    // Index consults
    for (const tree of cat.decisionTrees) {
      if (seenTreeIds.has(tree.id)) continue;
      seenTreeIds.add(tree.id);

      const synonyms = CLINICAL_SYNONYMS[tree.id] || [];
      indexedDocs.push({
        id: tree.id,
        type: 'consult',
        title: tree.title,
        subtitle: tree.subtitle,
        keywords: [tree.id, ...synonyms],
        categoryId: cat.id,
      });
    }
  }

  indexedDocs.push(...ADDITIONAL_SEARCH_DOCS);

  // Index drugs
  for (const drug of getAllDrugs()) {
    const synonyms = DRUG_SYNONYMS[drug.name.toLowerCase()] || [];
    indexedDocs.push({
      id: drug.id,
      type: 'drug',
      title: drug.name,
      subtitle: drug.drugClass,
      keywords: [drug.genericName, drug.drugClass, ...synonyms],
      drugId: drug.id,
    });
  }

  // Index calculators
  for (const calc of getAllCalculators()) {
    indexedDocs.push({
      id: calc.id,
      type: 'calculator',
      title: calc.title,
      subtitle: calc.subtitle,
      keywords: [calc.id],
    });
  }

  // Merge in pre-baked node-body docs once loaded. First-paint paths use the
  // title-only index; node hits appear after the JSON fetches in.
  if (nodeIndexLoaded && nodeDocs.length > 0) {
    indexedDocs.push(...nodeDocs);
  }
  // Tricks of the Trade docs ship in the same lazy index file.
  if (nodeIndexLoaded && trickDocs.length > 0) {
    indexedDocs.push(...trickDocs);
  }

  // Oncology drug cards (identity only): typo-tolerant names land on the card.
  for (const e of [...(answerIndex?.onc ?? []), ...(answerIndex?.tdse ?? [])]) {
    const nodeId = e.route.slice(e.route.lastIndexOf('/') + 1);
    const treeId = e.route.split('/')[2]; // /tree/<treeId>/node/<nodeId>
    indexedDocs.push({
      id: `onc-${nodeId}`,
      type: 'node',
      title: e.title,
      subtitle: e.sub,
      keywords: e.all,
      treeId,
      nodeId,
    });
  }

  // Create Fuse index. Threshold bumped 0.35 -> 0.4 so common transposition
  // typos (e.g. "hydroflouric" vs "hydrofluoric") still hit. Higher than 0.4
  // starts producing noisy false positives in QA.
  if (typeof Fuse !== 'undefined') {
    searchIndex = new Fuse(indexedDocs, {
      keys: [
        { name: 'title', weight: 0.4 },
        { name: 'subtitle', weight: 0.15 },
        { name: 'keywords', weight: 0.45 },
      ],
      threshold: 0.4,
      includeScore: true,
      ignoreLocation: true,
      minMatchCharLength: 2,
      findAllMatches: true,
    });
    console.log(`[SearchService] Indexed ${indexedDocs.length} items with Fuse.js (nodeIndex=${nodeIndexLoaded})`);
  } else {
    console.warn('[SearchService] Fuse.js not loaded, falling back to substring search');
  }

  // Kick off lazy node-index load on the first build call. It will re-invoke
  // buildSearchIndex() once the JSON lands.
  if (!nodeIndexLoaded && !nodeIndexLoading) {
    void loadNodeIndex();
  }
  void loadAnswerIndex();
}

/**
 * Two-stage search:
 *   1. Alphabetical prefix first — keeps "afib", "stem" instantly responsive.
 *   2. If the prefix path yields few/no hits, expand via Fuse against the
 *      pre-built index (which carries clinical/drug synonyms in `keywords`).
 * Without stage 2, "heart attack" found nothing because STEMI has no title
 * prefix match — its synonym "heart attack" was indexed but never queried.
 */
export function search(query: string): SearchResult[] {
  let rest = reexpansionPin(query, searchUnpinned(query));
  // Keep the host treatment and disposition steps visible ahead of repeated case answers.
  if (/\b(?:maoi|tyramine)\b/i.test(query) && /\bcrisis\b/i.test(query)
      && rest[0]?.route.startsWith('/tree/maoi-tyramine')) {
    const related = ['hypertensive-emergency-adult-exc-pheo', 'hypertensive-emergency-adult-dispo']
      .map(id => nodeDocs.find(n => n.nodeId === id))
      .filter((d): d is SearchDoc => !!d)
      .map(docToResult).filter((r): r is SearchResult => !!r);
    const consult = indexedDocs.find(d => d.type === 'consult' && d.id === 'maoi-tyramine');
    const overview = consult && docToResult(consult);
    rest = dedupe([rest[0], ...(overview ? [overview] : []), ...related, ...rest]);
  }
  // '10kg RSI': the pediatric weight card for that weight and condition, pinned first. The existing pediatric-numbers
  // card (below) stays as the next row. Null for every other query, so their ranking is untouched.
  const def = calculatorDefinition('peds-dose');
  const pin = query && def ? pedsCardPin(query, def) : null;
  return pin ? [pin, ...rest.filter(r => r.route.split('?')[0] !== '/calculator/peds-dose')] : rest;
}

function searchUnpinned(query: string): SearchResult[] {
  const core = searchCore(query);
  // Pediatric numbers ("age 2 yo ET tube", "20 kg defib"): a zone-colored answer card pinned first.
  // Pure and synchronous; returns null for every other query, so their ranking is untouched.
  const ped = query ? pediSearchAnswer(query) : null;
  if (!ped) return pinOnc(query, core);
  const card: SearchResult = {
    type: ped.route.startsWith('/tree/') ? 'consult' : 'calculator',
    label: ped.title, sublabel: ped.subtitle, route: ped.route, preview: ped.preview,
    zone: { bgHex: ped.bgHex, textHex: ped.textHex }, score: 0,
  };
  return [card, ...core.filter(r => r.route.split('?')[0] !== ped.route.split('?')[0])];
}

/** An exact drug / brand / regimen name opens its card first (src/services/onc-search-pin.ts). */
function pinOnc(query: string, core: SearchResult[]): SearchResult[] {
  const hit = query ? oncPin(query) : null;
  if (!hit) return core;
  const card: SearchResult = { type: 'node', label: hit.title, sublabel: hit.sub, route: hit.route, score: 0 };
  return [card, ...core.filter(r => r.route !== hit.route)];
}

function searchCore(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];

  // Security: sanitize user input before searching
  const sanitized = sanitizeSearchInput(query);
  if (sanitized.length === 0) return [];

  // Safety: rebuild index if it's empty (race condition guard)
  if (indexedDocs.length === 0) {
    buildSearchIndex();
  }

  const q = sanitized.toLowerCase();
  const prefixResults = alphabeticalPrefixSearch(q);

  // Questions ("what are risks for ectopic pregnancy") and multi-word topics ("dka fluids")
  // are answered by the question index; single words and title-style queries fall through unchanged.
  const asked = searchQuestion(q, prefixResults);
  if (asked) return asked;

  // Single-character queries: prefix-only to avoid fuzzing whole index.
  // Plenty of prefix hits: skip Fuse cost.
  if (q.length < 2 || prefixResults.length >= 3) return prefixResults;

  const fuzzyResults: SearchResult[] = [];
  if (searchIndex) {
    for (const r of searchIndex.search(q)) {
      const mapped = docToResult(r.item);
      if (mapped) {
        mapped.score = r.score;
        fuzzyResults.push(mapped);
      }
    }
  }

  // Merge prefix-first, de-dupe by route+drugId (covers drug rows that share
  // the /drugs route but identify by drugId, and any tree matched twice).
  const seen = new Set<string>();
  const merged: SearchResult[] = [];
  for (const r of [...prefixResults, ...fuzzyResults]) {
    const key = (r.drugId ?? '') + '|' + r.route;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(r);
  }
  return merged;
}

const compactKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');

/** Merge two result lists, first occurrence wins (a drug row is identified by drugId + route). */
function dedupe(list: SearchResult[]): SearchResult[] {
  const seen = new Set<string>();
  return list.filter(r => {
    const key = (r.drugId ?? '') + '|' + r.route;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Question path. Returns null when the query is a plain title / single word
 * (the caller then runs the unchanged prefix + Fuse search) or the question index finds nothing.
 */
function searchQuestion(q: string, prefixResults: SearchResult[]): SearchResult[] | null {
  if (q.length < 3) return null;
  const { parsed, results } = ensureQuestionIndex().rank(q, 40);
  if (!parsed.active && !parsed.wide) return null;
  if (results.length === 0) return null;
  const mapped = consultCardForDose(results, parsed).map((r, i) => questionToResult(r, i < PREVIEW_COUNT ? parsed : null));
  if (parsed.active) {
    // a query that IS a title ("Dose Adjustment") still opens that title first
    const exact = prefixResults.filter(p => compactKey(p.label) === compactKey(q)
      || (p.type === 'calculator' && isCalculatorAlias(p.route.slice('/calculator/'.length), q)));
    return dedupe([...exact, ...mapped, ...prefixResults]);
  }
  // a topic typed as a title ("pelvic inflammatory disease") keeps the title-first order
  return dedupe([...prefixResults, ...mapped]);
}

const PREVIEW_COUNT = 3;

/** A dose question with this many content words outside a drug's name is describing a patient, not looking up that drug. */
const DESCRIBING_WORDS = 3;

/**
 * A dose asked for by describing the patient, without naming the drug: the consult card that names the drug and covers
 * at least as much of the question goes ahead of the drug cards. Only drugs with a name of two or more words count, so
 * a drug typed by its abbreviation or brand is never mistaken for one that was left unnamed.
 */
function consultCardForDose(results: QResult[], parsed: ReturnType<QuestionIndex['rank']>['parsed']): QResult[] {
  if (!parsed.intents.includes('dose')) return results;
  const typed = parsed.tokens.filter(t => !t.soft).map(t => stem(t.word));
  const unnamed = (d: QDoc): boolean => {
    const name = words(d.title).map(stem);
    // any word of the name, whole or shortened ("bicarb"), names the drug
    return name.length > 1 && !name.some(w => typed.some(t => t === w || (t.length >= 4 && w.startsWith(t))))
      && typed.filter(w => !name.includes(w)).length >= DESCRIBING_WORDS;
  };
  const top = results.slice(0, 5);
  for (let at = 1; at < top.length; at++) {
    const card = top[at];
    if (card.doc.kind !== 'node') continue;
    const text = (card.doc.text ?? '').toLowerCase();
    const above = top.slice(0, at);
    if (!above.some(r => r.doc.kind === 'drug' && unnamed(r.doc) && text.includes(r.doc.title.toLowerCase())
      && (card.cov ?? 0) >= (r.cov ?? 0))) continue;
    const out = [...results];
    out.splice(at, 1);
    out.splice(above.findIndex(r => r.doc.kind === 'drug'), 0, card);
    return out;
  }
  return results;
}

function questionToResult(r: QResult, previewFor_: Parameters<typeof previewFor>[1] | null): SearchResult {
  const d: QDoc = r.doc;
  const out: SearchResult = { type: 'consult', label: d.title, sublabel: d.subtitle, route: routeFor(d), score: r.score };
  switch (d.kind) {
    case 'consult': out.type = 'consult'; break;
    case 'node': out.type = 'node'; break;
    case 'info': out.type = 'info'; break;
    case 'trick': out.type = 'trick'; break;
    case 'calc': out.type = 'calculator'; break;
    case 'drug':
      out.type = 'drug';
      out.drugId = d.drugId;
      if (r.indication) {
        out.indication = r.indication;
        out.sublabel = `${d.subtitle} \u00B7 ${r.indication}`;
      }
      break;
  }
  if (previewFor_ && d.kind !== 'consult') {
    // the dosing line for the indication asked about, else the best sentence of the card's own text
    const text = d.kind === 'drug' && r.indication ? d.text?.split(' \u2022 ').find(t => t.startsWith(r.indication + ':')) : d.text;
    // a whole page opens at its top: only show a sentence that really mentions the question, else its own subtitle
    const wholePage = d.kind === 'info' && !d.anchor;
    // Keep the dose alternatives and exclusions together on reversal protocols.
    const protocol = previewFor_.intents.includes('dose') && /\breversal\b/i.test(d.title) && d.kind === 'node';
    const p = previewFor(text, previewFor_, protocol ? 630 : previewFor_.intents.includes('timing') ? 320 : 170, wholePage) || (wholePage && d.subtitle && d.subtitle !== d.title ? d.subtitle : '');
    if (p) out.preview = p;
  }
  return out;
}

/** Map an indexed SearchDoc to a routable SearchResult. */
function docToResult(doc: SearchDoc): SearchResult | null {
  switch (doc.type) {
    case 'category': {
      const catId = doc.id.replace(/^cat-/, '');
      return { type: 'category', label: doc.title, sublabel: doc.subtitle, route: `/category/${catId}` };
    }
    case 'consult':
      return { type: 'consult', label: doc.title, sublabel: doc.subtitle, route: `/tree/${doc.id}` };
    case 'drug':
      return { type: 'drug', label: doc.title, sublabel: doc.subtitle, route: '/drugs', drugId: doc.drugId || doc.id };
    case 'calculator':
      return { type: 'calculator', label: doc.title, sublabel: doc.subtitle, route: `/calculator/${doc.id}` };
    case 'node':
      // Route via /tree/:id/node/:nodeId — registered in app.ts router so the
      // consult opens directly on the matching node.
      return {
        type: 'node',
        label: doc.title || `Node ${doc.nodeId}`,
        sublabel: doc.subtitle,
        route: `/tree/${doc.treeId}/node/${doc.nodeId}`,
      };
    case 'trick':
      // Route via /tricks/:specialtyId/trick/:anchorId — opens the specialty
      // directory then surfaces the full trick modal scrolled to the anchor.
      return {
        type: 'trick',
        label: doc.title,
        sublabel: doc.subtitle,
        route: `/tricks/${doc.specialtyId}/trick/${doc.anchorId}`,
      };
    default:
      return null;
  }
}

// ===================================================================
// Feature 4: Faceted Search with Type Filters
// ===================================================================

export type SearchFilterType = 'category' | 'consult' | 'drug' | 'calculator' | 'node' | 'trick' | 'info';

/** Search with optional type filters */
export function searchWithFilters(query: string, filters?: SearchFilterType[]): SearchResult[] {
  let results = search(query);

  // Apply type filters if provided
  if (filters && filters.length > 0) {
    results = results.filter(r => filters.includes(r.type));
  }

  return results;
}

/** Get available filter types (for UI) */
export function getAvailableFilterTypes(): { type: SearchFilterType; label: string }[] {
  return [
    { type: 'consult', label: 'Consults' },
    { type: 'drug', label: 'Drugs' },
    { type: 'calculator', label: 'Calculators' },
    { type: 'trick', label: 'Tricks' },
  ];
}

/** Normalize string for prefix matching (remove hyphens, spaces, special chars) */
function normalizeForSearch(str: string): string {
  return str.toLowerCase().replace(/[-\s\/\\().,:']/g, '');
}

/** Check if title matches query prefix (handles "A-Fib" matching "af", "afib", etc.) */
function matchesPrefix(title: string, query: string): boolean {
  const normalizedTitle = normalizeForSearch(title);
  const normalizedQuery = normalizeForSearch(query);

  // Primary: normalized prefix match ("afib" matches "A-Fib RVR")
  if (normalizedTitle.startsWith(normalizedQuery)) return true;

  // Secondary: word-boundary prefix match (each word in title)
  const words = title.toLowerCase().split(/[-\s\/\\]+/);
  for (const word of words) {
    if (word.startsWith(query)) return true;
  }

  return false;
}

/** Strict alphabetical prefix search - matches items starting with query */
function alphabeticalPrefixSearch(query: string): SearchResult[] {
  const results: SearchResult[] = [];
  const categories = getAllCategories();
  const seenTreeIds = new Set<string>();

  // Categories - prefix match on name
  for (const cat of categories) {
    if (matchesPrefix(cat.name, query)) {
      results.push({
        type: 'category',
        label: cat.name,
        sublabel: `${cat.decisionTrees.length} consults`,
        route: `/category/${cat.id}`,
      });
    }
    // Consults - prefix match on title OR id
    for (const tree of cat.decisionTrees) {
      if (seenTreeIds.has(tree.id)) continue;
      if (matchesPrefix(tree.title, query) || tree.id.startsWith(query) || CONSULT_TITLE_ALIASES[tree.id]?.includes(query)) {
        seenTreeIds.add(tree.id);
        results.push({
          type: 'consult',
          label: tree.title,
          sublabel: tree.subtitle,
          route: `/tree/${tree.id}`,
        });
      }
    }
  }

  // Drugs - prefix match on name
  for (const drug of getAllDrugs()) {
    if (matchesPrefix(drug.name, query)) {
      results.push({
        type: 'drug',
        label: drug.name,
        sublabel: drug.drugClass,
        route: '/drugs',
        drugId: drug.id,
      });
    }
  }

  // Oncology drug cards - prefix match on generic, brand and alias names (4+ characters)
  for (const e of oncPrefix(query)) {
    results.push({ type: 'node', label: e.title, sublabel: e.sub, route: e.route });
  }

  // Calculators - prefix match on title
  for (const calc of getAllCalculators()) {
    if (matchesPrefix(calc.title, query) || isCalculatorAlias(calc.id, query)) {
      results.push({
        type: 'calculator',
        label: calc.title,
        sublabel: calc.subtitle,
        route: `/calculator/${calc.id}`,
      });
    }
  }

  // Named subtools/info cards - prefix match on title or high-yield keywords.
  for (const doc of ADDITIONAL_SEARCH_DOCS) {
    if (matchesPrefix(doc.title, query) || doc.keywords.some(keyword => matchesPrefix(keyword, query))) {
      const mapped = docToResult(doc);
      if (mapped) results.push(mapped);
    }
  }

  // Sort all results alphabetically by label
  results.sort((a, b) => a.label.localeCompare(b.label));

  return results;
}

/** The whole query is one of this calculator's other names. */
function isCalculatorAlias(id: string, query: string): boolean {
  return CALCULATOR_TITLE_ALIASES[id]?.includes(query.trim().replace(/\s+/g, ' ')) ?? false;
}

/** Check if Fuse.js is available */
export function isFuzzySearchAvailable(): boolean {
  return typeof Fuse !== 'undefined' && searchIndex !== null;
}
