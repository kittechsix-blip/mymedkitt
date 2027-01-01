// MedKitt — Tree Data Service
// Three-tier fallback: Supabase → IndexedDB → hardcoded static data.
// Loads tree data on demand (per tree) instead of all 22 trees upfront.
import { supabaseFetch } from './supabase.js';
import { cacheGetFiltered, cachePutMany, setLastSync, getLastSync } from './cache-db.js';
import { isTreeHidden } from '../data/feature-flags.js';
import { loadConsult } from '../data/consult-list.js';
// In-memory cache keyed by tree ID
const treeCache = new Map();
const STALE_MS = 60 * 60 * 1000;
// Longest a consult waits on the database before it opens from what the app already has.
const OPEN_WAIT_MS = 4000;
const LOCAL_TREE_OVERRIDES = new Set([
    'ccb-od',
    'surgical-complications',
    'acute-agitation',
    'acute-psychosis',
    'capacity-assessment',
    'catatonia',
    'excited-delirium',
    'medical-clearance-psych',
    'psych-assessment',
    'psych-triage',
    'psychiatry-assessment',
    'abdominal-pain-hub',
    'altered-mental-status-hub',
    'opioid-toxicity',
    'sedative-hypnotic-toxicity',
    'anticholinergic-toxicity',
    'hepatic-encephalopathy',
    'wernicke-encephalopathy',
    'hypercapnic-respiratory-failure',
    'brain-abscess',
    'autoimmune-encephalitis',
    'alcohol-intoxication',
    'abnormal-bleeding-bruising-hub',
    'dyspnea-hub',
    'seizure-hub',
    'chest-pain-hub',
    'back-pain-hub',
    'generalized-weakness-hub',
    'vaginal-bleeding-hub',
    'dizziness-hub',
    'palpitations-hub',
    'headache-hub',
    'gi-bleed-hub',
    'endophthalmitis',
    'retinal-detachment',
    'anterior-uveitis',
    'hyphema',
    'febrile-neutropenia',
    'spinal-epidural-abscess',
    'cellulitis',
    'influenza-covid',
    'tickborne-rickettsial',
    'diverticulitis',
    'epiglottitis',
    'ovarian-torsion',
    'fpies',
    'autonomic-dysreflexia',
    'peripartum-infection',
    'fever-hub',
    'monocular-vision-loss-hub',
    'sore-throat-hub',
    'pelvic-pain-female-hub',
    'neck-pain-hub',
    'crying-infant-hub',
    'acute-kidney-injury',
    'decompensated-cirrhosis',
    'eczema-contact-dermatitis',
    'elder-mistreatment',
    'esophageal-rupture',
    'herpes-zoster',
    'hip-fracture',
    'neonatal-jaundice',
    'peptic-ulcer-disease',
    'perforated-viscus',
    'pregnancy-liver-disease',
    'scabies-lice',
    'stimulant-toxicity',
    'tmj-disorder',
    'urticaria',
    'vaginitis',
    'acute-cyanosis-hypoxemia-hub',
    'acute-dyspepsia-epigastric-hub',
    'acute-jaundice-hub',
    'acute-monoarthritis-hub',
    'behavior-change-hub',
    'dental-pain-hub',
    'dysuria-hub',
    'generalized-pruritus-hub',
    'nonspecific-unwell-elderly-hub',
    'unilateral-facial-pain-hub',
    'otalgia-hub',
    'hip-pain-hub',
    'heart-block',
    'brash-syndrome',
    'cholinergic-toxicity',
    'malignant-hyperthermia',
    'pertussis',
    'acute-bronchitis',
    'peds-gastroenteritis',
    'ischemic-colitis',
    'pres',
    'basilar-occlusion',
    'superficial-vein-thrombosis',
    'psoas-abscess',
    'scfe',
    'bone-metastasis',
    'acute-lymphadenitis',
    'new-leukemia-lymphoma',
    'postpartum-psychosis',
    'lung-mass',
    'diarrhea',
    'optic-neuropathy-hub',
    'pediatric-arthritis',
    'bradycardia-hub',
    'clonidine-toxicity',
    'pediatric-bradycardia',
    'emergency-pacing',
    'cough-hub',
    'diarrhea-hub',
    'double-vision-hub',
    'binocular-vision-loss-hub',
    'extremity-pain-hub',
    'hemoptysis-hub',
    'hyperthermia-hub',
    'lymphadenopathy-hub',
    'new-onset-psychosis-hub',
    'acetaminophen',
    'anorectal-bleeding-hub',
    'bronchiolitis',
    'brue',
    'diplopia',
    'etco2',
    'fuo',
    'mammalian-bite',
    'nms',
    'serotonin-syndrome',
    'status-epilepticus',
    'stroke',
    'syncope',
    'thrombocytopenia',
    'unilateral-leg-swelling-hub',
    'unknown-ingestion-hub',
]);
// Re-attach summaryHook flags that aren't stored in Supabase. Keyed by node ID
// so it survives DB round-trips. Add new entries here when a node needs to
// trigger a custom summary modal (currently only the MSE Dictation builder).
const SUMMARY_HOOK_NODES = {
    'mse-build-summary': 'mse-dictation',
};
function mapNodeRow(row) {
    const node = {
        id: row.id,
        type: row.type,
        module: row.module,
        title: row.title,
        body: row.body,
    };
    if (row.citation && row.citation.length > 0)
        node.citation = row.citation;
    if (row.options && row.options.length > 0)
        node.options = row.options;
    if (row.inputs && row.inputs.length > 0)
        node.inputs = row.inputs;
    if (row.next)
        node.next = row.next;
    if (row.recommendation)
        node.recommendation = row.recommendation;
    if (row.treatment)
        node.treatment = row.treatment;
    if (row.confidence)
        node.confidence = row.confidence;
    if (row.images && row.images.length > 0)
        node.images = row.images;
    if (row.calculator_links && row.calculator_links.length > 0)
        node.calculatorLinks = row.calculator_links;
    if (row.summary)
        node.summary = row.summary;
    if (row.skippable)
        node.skippable = row.skippable;
    if (row.safety_level)
        node.safetyLevel = row.safety_level;
    if (row.when_to_use)
        node.whenToUse = row.when_to_use;
    if (row.pearls)
        node.pearls = row.pearls;
    if (row.evidence)
        node.evidence = row.evidence;
    const hook = SUMMARY_HOOK_NODES[row.id];
    if (hook)
        node.summaryHook = hook;
    return node;
}
/** Try loading a tree from IndexedDB cache */
async function loadFromCache(treeId, signal) {
    try {
        const nodes = await cacheGetFiltered('decision_nodes', r => r.tree_id === treeId);
        if (nodes.length === 0)
            return null;
        const citations = await cacheGetFiltered('tree_citations', r => r.tree_id === treeId);
        // We need tree metadata (module_labels, entry_node_id) — stored in category service's cache
        // For simplicity, extract from the cached category_trees or fall back
        const meta = await getTreeMeta(treeId, signal);
        if (!meta)
            return null;
        // Load critical actions from hardcoded tree files (not stored in DB)
        const criticalActions = await loadCriticalActionsOnly(treeId);
        return {
            nodes: nodes.sort((a, b) => a.sort_order - b.sort_order).map(mapNodeRow),
            entryNodeId: meta.entry_node_id,
            categoryId: '', // Not critical — only used for reference panel routing
            moduleLabels: meta.module_labels,
            citations: citations.sort((a, b) => a.num - b.num).map(c => ({ num: c.num, text: c.text })),
            criticalActions,
        };
    }
    catch {
        return null;
    }
}
/** Get tree metadata from Supabase cache or fetch */
async function getTreeMeta(treeId, signal) {
    try {
        const result = await supabaseFetch('decision_trees', `select=*&id=eq.${treeId}`, { signal });
        if (result.data && result.data.length > 0)
            return result.data[0];
    }
    catch {
        // offline
    }
    return null;
}
/** Fetch a tree from Supabase and cache it */
async function fetchFromSupabase(treeId, signal) {
    const [nodesResult, citationsResult, metaResult] = await Promise.all([
        supabaseFetch('decision_nodes', `select=*&tree_id=eq.${treeId}&order=sort_order`, { signal }),
        supabaseFetch('tree_citations', `select=*&tree_id=eq.${treeId}&order=num`, { signal }),
        supabaseFetch('decision_trees', `select=*&id=eq.${treeId}`, { signal }),
    ]);
    if (!nodesResult.data || nodesResult.data.length === 0 || !metaResult.data || metaResult.data.length === 0) {
        return null;
    }
    // Out of time with the references still missing: drop the whole reply rather than show a consult without them.
    if (signal?.aborted && citationsResult.error)
        return null;
    const meta = metaResult.data[0];
    // Load critical actions from hardcoded tree files (not stored in DB)
    const criticalActions = await loadCriticalActionsOnly(treeId);
    const config = {
        nodes: nodesResult.data.map(mapNodeRow),
        entryNodeId: meta.entry_node_id,
        categoryId: '',
        moduleLabels: meta.module_labels,
        citations: (citationsResult.data ?? []).map(c => ({ num: c.num, text: c.text })),
        criticalActions,
    };
    // Cache for offline
    await cachePutMany('decision_nodes', nodesResult.data);
    await cachePutMany('tree_citations', citationsResult.data ?? []);
    await setLastSync(`tree:${treeId}`);
    return config;
}
/** Load only critical actions from hardcoded tree files.
 *  Delegates to the full hardcoded fallback — dynamic import pulls the whole
 *  module either way, so a parallel map of per-tree imports was pure duplication. */
async function loadCriticalActionsOnly(treeId) {
    const config = await loadHardcodedFallback(treeId);
    return config?.criticalActions;
}
/** Nodes from the bundled (deployed) tree module only: the canonical source for "changed since you last opened". */
export async function getBundledNodes(treeId) {
    if (isTreeHidden(treeId))
        return null;
    try {
        return (await loadHardcodedFallback(treeId))?.nodes ?? null;
    }
    catch {
        return null;
    }
}
/** Hardcoded fallback — dynamically import the tree file */
async function loadHardcodedFallback(treeId) {
    return loadConsult(treeId);
}
/**
 * Get a tree config by ID. Tries: memory → IndexedDB → Supabase → hardcoded.
 * Returns null if tree doesn't exist.
 */
export async function getTreeConfig(treeId) {
    // 0. Kill-switch gate (R16 — both paths). Honor `FLAGS.hiddenTreeIds` / `hiddenHubs`
    // even if the tree is in cache. Returning null lets the router fall through to its
    // standard "tree not found" path; the consult vanishes without a code rollback.
    if (isTreeHidden(treeId))
        return null;
    // 1. In-memory
    const cached = treeCache.get(treeId);
    if (cached)
        return cached;
    // Local overrides are intentionally loaded from bundled modules first so
    // deployed content fixes are not masked by older Supabase/IndexedDB rows.
    if (LOCAL_TREE_OVERRIDES.has(treeId)) {
        const local = await loadHardcodedFallback(treeId);
        if (local)
            treeCache.set(treeId, local);
        return local;
    }
    // One time limit for steps 2 and 3 together. A request cut off by it counts as a failed request.
    const wait = new AbortController();
    const timer = setTimeout(() => wait.abort(), OPEN_WAIT_MS);
    try {
        // 2. IndexedDB
        const fromCache = await loadFromCache(treeId, wait.signal);
        if (fromCache) {
            treeCache.set(treeId, fromCache);
            // Background refresh if stale
            refreshIfStale(treeId);
            return fromCache;
        }
        // 3. Supabase
        const fromSupabase = await fetchFromSupabase(treeId, wait.signal).catch(() => null);
        if (fromSupabase) {
            treeCache.set(treeId, fromSupabase);
            return fromSupabase;
        }
    }
    finally {
        clearTimeout(timer);
    }
    // 4. Hardcoded fallback
    const fallback = await loadHardcodedFallback(treeId);
    if (fallback) {
        treeCache.set(treeId, fallback);
    }
    return fallback;
}
/** Background refresh for a specific tree */
function refreshIfStale(treeId) {
    getLastSync(`tree:${treeId}`).then(lastSync => {
        const isStale = !lastSync || (Date.now() - lastSync) > STALE_MS;
        if (isStale) {
            fetchFromSupabase(treeId).then(config => {
                if (config)
                    treeCache.set(treeId, config);
            }).catch(() => { });
        }
    }).catch(() => { });
}
