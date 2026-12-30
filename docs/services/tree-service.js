// MedKitt — Tree Data Service
// Three-tier fallback: Supabase → IndexedDB → hardcoded static data.
// Loads tree data on demand (per tree) instead of all 22 trees upfront.
import { supabaseFetch } from './supabase.js';
import { cacheGetFiltered, cachePutMany, setLastSync, getLastSync } from './cache-db.js';
import { isTreeHidden } from '../data/feature-flags.js';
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
    'cough-hub',
    'diarrhea-hub',
    'double-vision-hub',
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
    const TREE_IMPORTS = {
        'renal-colic': async () => {
            const m = await import('../data/trees/renal-colic.js');
            return { nodes: m.RENAL_COLIC_NODES, entryNodeId: 'renal-colic-start', categoryId: 'urology', moduleLabels: m.RENAL_COLIC_MODULE_LABELS, citations: m.RENAL_COLIC_CITATIONS, criticalActions: m.RENAL_COLIC_CRITICAL_ACTIONS };
        },
        'bell-palsy': async () => {
            const m = await import('../data/trees/bell-palsy.js');
            return { nodes: m.BELL_PALSY_NODES, entryNodeId: 'bell-palsy-start', categoryId: 'neurology', moduleLabels: m.BELL_PALSY_MODULE_LABELS, citations: m.BELL_PALSY_CITATIONS, criticalActions: m.BELL_PALSY_CRITICAL_ACTIONS };
        },
        'delayed-sequence-intubation': async () => {
            const m = await import('../data/trees/delayed-sequence-intubation.js');
            return { nodes: m.DELAYED_SEQUENCE_INTUBATION_NODES, entryNodeId: 'dsi-start', categoryId: 'anesthesia-airway', moduleLabels: m.DELAYED_SEQUENCE_INTUBATION_MODULE_LABELS, citations: m.DELAYED_SEQUENCE_INTUBATION_CITATIONS, criticalActions: m.DELAYED_SEQUENCE_INTUBATION_CRITICAL_ACTIONS };
        },
        'difficult-airway-bougie': async () => {
            const m = await import('../data/trees/difficult-airway-bougie.js');
            return { nodes: m.DIFFICULT_AIRWAY_BOUGIE_NODES, entryNodeId: 'dab-start', categoryId: 'anesthesia-airway', moduleLabels: m.DIFFICULT_AIRWAY_BOUGIE_MODULE_LABELS, citations: m.DIFFICULT_AIRWAY_BOUGIE_CITATIONS, criticalActions: m.DIFFICULT_AIRWAY_BOUGIE_CRITICAL_ACTIONS };
        },
        'supraglottic-airway': async () => {
            const m = await import('../data/trees/supraglottic-airway.js');
            return { nodes: m.SUPRAGLOTTIC_AIRWAY_NODES, entryNodeId: 'sga-start', categoryId: 'anesthesia-airway', moduleLabels: m.SUPRAGLOTTIC_AIRWAY_MODULE_LABELS, citations: m.SUPRAGLOTTIC_AIRWAY_CITATIONS, criticalActions: m.SUPRAGLOTTIC_AIRWAY_CRITICAL_ACTIONS };
        },
        'ed-extubation': async () => {
            const m = await import('../data/trees/ed-extubation.js');
            return { nodes: m.ED_EXTUBATION_NODES, entryNodeId: 'extub-start', categoryId: 'anesthesia-airway', moduleLabels: m.ED_EXTUBATION_MODULE_LABELS, citations: m.ED_EXTUBATION_CITATIONS, criticalActions: m.ED_EXTUBATION_CRITICAL_ACTIONS };
        },
        'pneumothorax': async () => {
            const m = await import('../data/trees/pneumothorax.js');
            return { nodes: m.PNEUMOTHORAX_NODES, entryNodeId: 'pneumothorax-start', categoryId: 'us-rads', moduleLabels: m.PNEUMOTHORAX_MODULE_LABELS, citations: m.PNEUMOTHORAX_CITATIONS, criticalActions: m.PNEUMOTHORAX_CRITICAL_ACTIONS };
        },
        'pe-treatment': async () => {
            const m = await import('../data/trees/pe-treatment.js');
            return { nodes: m.PE_TREATMENT_NODES, entryNodeId: 'pe-start', categoryId: 'critical-care', moduleLabels: m.PE_TREATMENT_MODULE_LABELS, citations: m.PE_TREATMENT_CITATIONS, criticalActions: m.PE_TREATMENT_CRITICAL_ACTIONS };
        },
        'priapism': async () => {
            const m = await import('../data/trees/priapism.js');
            return { nodes: m.PRIAPISM_NODES, entryNodeId: 'priapism-start', categoryId: 'procedures', moduleLabels: m.PRIAPISM_MODULE_LABELS, citations: m.PRIAPISM_CITATIONS, criticalActions: m.PRIAPISM_CRITICAL_ACTIONS };
        },
        'afib-rvr': async () => {
            const m = await import('../data/trees/afib-rvr.js');
            return { nodes: m.AFIB_RVR_NODES, entryNodeId: 'afib-start', categoryId: 'cardiology', moduleLabels: m.AFIB_RVR_MODULE_LABELS, citations: m.AFIB_RVR_CITATIONS, criticalActions: m.AFIB_RVR_CRITICAL_ACTIONS };
        },
        'chest-tube': async () => {
            const m = await import('../data/trees/chest-tube.js');
            return { nodes: m.CHEST_TUBE_NODES, entryNodeId: 'ctube-start', categoryId: 'trauma-surg', moduleLabels: m.CHEST_TUBE_MODULE_LABELS, citations: m.CHEST_TUBE_CITATIONS, criticalActions: m.CHEST_TUBE_CRITICAL_ACTIONS };
        },
        'traumatic-arrest': async () => {
            const m = await import('../data/trees/traumatic-arrest.js');
            return { nodes: m.TRAUMATIC_ARREST_NODES, entryNodeId: 'ta-start', categoryId: 'trauma-surg', moduleLabels: m.TRAUMATIC_ARREST_MODULE_LABELS, citations: m.TRAUMATIC_ARREST_CITATIONS, criticalActions: m.TRAUMATIC_ARREST_CRITICAL_ACTIONS };
        },
        'arterial-line': async () => {
            const m = await import('../data/trees/arterial-line.js');
            return { nodes: m.ARTERIAL_LINE_NODES, entryNodeId: 'aline-start', categoryId: 'procedures', moduleLabels: m.ARTERIAL_LINE_MODULE_LABELS, citations: m.ARTERIAL_LINE_CITATIONS };
        },
        'thoracotomy-procedure': async () => {
            const m = await import('../data/trees/thoracotomy-procedure.js');
            return { nodes: m.THORACOTOMY_PROCEDURE_NODES, entryNodeId: 'thorac-start', categoryId: 'procedures', moduleLabels: m.THORACOTOMY_PROCEDURE_MODULE_LABELS, citations: m.THORACOTOMY_PROCEDURE_CITATIONS, criticalActions: m.THORACOTOMY_PROCEDURE_CRITICAL_ACTIONS };
        },
        'procedural-sedation': async () => {
            const m = await import('../data/trees/procedural-sedation.js');
            return { nodes: m.PROCEDURAL_SEDATION_NODES, entryNodeId: 'ps-start', categoryId: 'procedures', moduleLabels: m.PROCEDURAL_SEDATION_MODULE_LABELS, citations: m.PROCEDURAL_SEDATION_CITATIONS, criticalActions: m.PROCEDURAL_SEDATION_CRITICAL_ACTIONS };
        },
        'joint-arthrocentesis': async () => {
            const m = await import('../data/trees/joint-arthrocentesis.js');
            return { nodes: m.JOINT_ARTHROCENTESIS_NODES, entryNodeId: 'arth-start', categoryId: 'procedures', moduleLabels: m.JOINT_ARTHROCENTESIS_MODULE_LABELS, citations: m.JOINT_ARTHROCENTESIS_CITATIONS, criticalActions: m.JOINT_ARTHROCENTESIS_CRITICAL_ACTIONS };
        },
        'difficult-vascular-access': async () => {
            const m = await import('../data/trees/difficult-vascular-access.js');
            return { nodes: m.DIFFICULT_VASCULAR_ACCESS_NODES, entryNodeId: 'dva-start', categoryId: 'procedures', moduleLabels: m.DIFFICULT_VASCULAR_ACCESS_MODULE_LABELS, citations: m.DIFFICULT_VASCULAR_ACCESS_CITATIONS, criticalActions: m.DIFFICULT_VASCULAR_ACCESS_CRITICAL_ACTIONS };
        },
        'blood-draw': async () => {
            const m = await import('../data/trees/blood-draw.js');
            return { nodes: m.BLOOD_DRAW_NODES, entryNodeId: 'bd-start', categoryId: 'procedures', moduleLabels: m.BLOOD_DRAW_MODULE_LABELS, citations: m.BLOOD_DRAW_CITATIONS, criticalActions: m.BLOOD_DRAW_CRITICAL_ACTIONS, type: 'procedure' };
        },
        'paracentesis': async () => {
            const m = await import('../data/trees/paracentesis.js');
            return { nodes: m.PARACENTESIS_NODES, entryNodeId: 'para-start', categoryId: 'procedures', moduleLabels: m.PARACENTESIS_MODULE_LABELS, citations: m.PARACENTESIS_CITATIONS, criticalActions: m.PARACENTESIS_CRITICAL_ACTIONS };
        },
        'occipital-nerve-block': async () => {
            const m = await import('../data/trees/occipital-nerve-block.js');
            return { nodes: m.OCCIPITAL_NERVE_BLOCK_NODES, entryNodeId: 'onb-start', categoryId: 'procedures', moduleLabels: m.OCCIPITAL_NERVE_BLOCK_MODULE_LABELS, citations: m.OCCIPITAL_NERVE_BLOCK_CITATIONS, criticalActions: m.OCCIPITAL_NERVE_BLOCK_CRITICAL_ACTIONS };
        },
        'auricular-hematoma-drainage': async () => {
            const m = await import('../data/trees/auricular-hematoma-drainage.js');
            return { nodes: m.AURICULAR_HEMATOMA_DRAINAGE_NODES, entryNodeId: 'ahd-start', categoryId: 'procedures', moduleLabels: m.AURICULAR_HEMATOMA_DRAINAGE_MODULE_LABELS, citations: m.AURICULAR_HEMATOMA_DRAINAGE_CITATIONS, criticalActions: m.AURICULAR_HEMATOMA_DRAINAGE_CRITICAL_ACTIONS };
        },
        'laceration-repair': async () => {
            const m = await import('../data/trees/laceration-repair.js');
            return { nodes: m.LACERATION_REPAIR_NODES, entryNodeId: 'lac-start', categoryId: 'procedures', moduleLabels: m.LACERATION_REPAIR_MODULE_LABELS, citations: m.LACERATION_REPAIR_CITATIONS, criticalActions: m.LACERATION_REPAIR_CRITICAL_ACTIONS };
        },
        'ring-removal': async () => {
            const m = await import('../data/trees/ring-removal.js');
            return { nodes: m.RING_REMOVAL_NODES, entryNodeId: 'ring-start', categoryId: 'procedures', moduleLabels: m.RING_REMOVAL_MODULE_LABELS, citations: m.RING_REMOVAL_CITATIONS, criticalActions: m.RING_REMOVAL_CRITICAL_ACTIONS };
        },
        'facial-nerve-block': async () => {
            const m = await import('../data/trees/facial-nerve-block.js');
            return { nodes: m.FACIAL_NERVE_BLOCK_NODES, entryNodeId: 'fnb-start', categoryId: 'procedures', moduleLabels: m.FACIAL_NERVE_BLOCK_MODULE_LABELS, citations: m.FACIAL_NERVE_BLOCK_CITATIONS, criticalActions: m.FACIAL_NERVE_BLOCK_CRITICAL_ACTIONS };
        },
        'dental-nerve-blocks': async () => {
            const m = await import('../data/trees/dental-nerve-blocks.js');
            return { nodes: m.DENTAL_NERVE_BLOCKS_NODES, entryNodeId: 'dnb-start', categoryId: 'procedures', moduleLabels: m.DENTAL_NERVE_BLOCKS_MODULE_LABELS, citations: m.DENTAL_NERVE_BLOCKS_CITATIONS, criticalActions: m.DENTAL_NERVE_BLOCKS_CRITICAL_ACTIONS };
        },
        'ingrown-toenail-avulsion': async () => {
            const m = await import('../data/trees/ingrown-toenail-avulsion.js');
            return { nodes: m.INGROWN_TOENAIL_AVULSION_NODES, entryNodeId: 'itn-start', categoryId: 'procedures', moduleLabels: m.INGROWN_TOENAIL_AVULSION_MODULE_LABELS, citations: m.INGROWN_TOENAIL_AVULSION_CITATIONS, criticalActions: m.INGROWN_TOENAIL_AVULSION_CRITICAL_ACTIONS };
        },
        'tar-burn-removal': async () => {
            const m = await import('../data/trees/tar-burn-removal.js');
            return { nodes: m.TAR_BURN_REMOVAL_NODES, entryNodeId: 'tar-start', categoryId: 'procedures', moduleLabels: m.TAR_BURN_REMOVAL_MODULE_LABELS, citations: m.TAR_BURN_REMOVAL_CITATIONS, criticalActions: m.TAR_BURN_REMOVAL_CRITICAL_ACTIONS };
        },
        'continuous-bladder-irrigation': async () => {
            const m = await import('../data/trees/continuous-bladder-irrigation.js');
            return { nodes: m.CONTINUOUS_BLADDER_IRRIGATION_NODES, entryNodeId: 'cbi-start', categoryId: 'procedures', moduleLabels: m.CONTINUOUS_BLADDER_IRRIGATION_MODULE_LABELS, citations: m.CONTINUOUS_BLADDER_IRRIGATION_CITATIONS, criticalActions: m.CONTINUOUS_BLADDER_IRRIGATION_CRITICAL_ACTIONS };
        },
        'tendon-sheath-injection': async () => {
            const m = await import('../data/trees/tendon-sheath-injection.js');
            return { nodes: m.TENDON_SHEATH_INJECTION_NODES, entryNodeId: 'tsi-start', categoryId: 'procedures', moduleLabels: m.TENDON_SHEATH_INJECTION_MODULE_LABELS, citations: m.TENDON_SHEATH_INJECTION_CITATIONS, criticalActions: m.TENDON_SHEATH_INJECTION_CRITICAL_ACTIONS };
        },
        'cyanoacrylate-removal': async () => {
            const m = await import('../data/trees/cyanoacrylate-removal.js');
            return { nodes: m.CYANOACRYLATE_REMOVAL_NODES, entryNodeId: 'cya-start', categoryId: 'procedures', moduleLabels: m.CYANOACRYLATE_REMOVAL_MODULE_LABELS, citations: m.CYANOACRYLATE_REMOVAL_CITATIONS, criticalActions: m.CYANOACRYLATE_REMOVAL_CRITICAL_ACTIONS };
        },
        'lateral-canthotomy': async () => {
            const m = await import('../data/trees/lateral-canthotomy.js');
            return { nodes: m.LATERAL_CANTHOTOMY_NODES, entryNodeId: 'lcc-start', categoryId: 'procedures', moduleLabels: m.LATERAL_CANTHOTOMY_MODULE_LABELS, citations: m.LATERAL_CANTHOTOMY_CITATIONS, criticalActions: m.LATERAL_CANTHOTOMY_CRITICAL_ACTIONS };
        },
        'cluster-headache': async () => {
            const m = await import('../data/trees/cluster-headache.js');
            return { nodes: m.CLUSTER_HEADACHE_NODES, entryNodeId: 'cluster-start', categoryId: 'neurology', moduleLabels: m.CLUSTER_HEADACHE_MODULE_LABELS, citations: m.CLUSTER_HEADACHE_CITATIONS, criticalActions: m.CLUSTER_HEADACHE_CRITICAL_ACTIONS };
        },
        'trigeminal-neuralgia': async () => {
            const m = await import('../data/trees/trigeminal-neuralgia.js');
            return { nodes: m.TRIGEMINAL_NEURALGIA_NODES, entryNodeId: 'tn-start', categoryId: 'neurology', moduleLabels: m.TRIGEMINAL_NEURALGIA_MODULE_LABELS, citations: m.TRIGEMINAL_NEURALGIA_CITATIONS, criticalActions: m.TRIGEMINAL_NEURALGIA_CRITICAL_ACTIONS };
        },
        'headache-hub': async () => {
            const m = await import('../data/trees/headache-hub.js');
            return { nodes: m.HEADACHE_HUB_NODES, entryNodeId: 'hh-start', categoryId: 'emergency-medicine', moduleLabels: m.HEADACHE_HUB_MODULE_LABELS, citations: m.HEADACHE_HUB_CITATIONS, criticalActions: m.HEADACHE_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'unilateral-facial-pain-hub': async () => {
            const m = await import('../data/trees/unilateral-facial-pain-hub.js');
            return { nodes: m.UNILATERAL_FACIAL_PAIN_HUB_NODES, entryNodeId: 'ufp-start', categoryId: 'emergency-medicine', moduleLabels: m.UNILATERAL_FACIAL_PAIN_HUB_MODULE_LABELS, citations: m.UNILATERAL_FACIAL_PAIN_HUB_CITATIONS, criticalActions: m.UNILATERAL_FACIAL_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'abdominal-pain-hub': async () => {
            const m = await import('../data/trees/abdominal-pain-hub.js');
            return { nodes: m.ABDOMINAL_PAIN_HUB_NODES, entryNodeId: 'ap-start', categoryId: 'emergency-medicine', moduleLabels: m.ABDOMINAL_PAIN_HUB_MODULE_LABELS, citations: m.ABDOMINAL_PAIN_HUB_CITATIONS, criticalActions: m.ABDOMINAL_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'acute-dyspepsia-epigastric-hub': async () => {
            const m = await import('../data/trees/acute-dyspepsia-epigastric-hub.js');
            return { nodes: m.ACUTE_DYSPEPSIA_EPIGASTRIC_HUB_NODES, entryNodeId: 'epig-start', categoryId: 'emergency-medicine', moduleLabels: m.ACUTE_DYSPEPSIA_EPIGASTRIC_HUB_MODULE_LABELS, citations: m.ACUTE_DYSPEPSIA_EPIGASTRIC_HUB_CITATIONS, criticalActions: m.ACUTE_DYSPEPSIA_EPIGASTRIC_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'lymphadenopathy-hub': async () => {
            const m = await import('../data/trees/lymphadenopathy-hub.js');
            return { nodes: m.LYMPHADENOPATHY_HUB_NODES, entryNodeId: 'lad-start', categoryId: 'emergency-medicine', moduleLabels: m.LYMPHADENOPATHY_HUB_MODULE_LABELS, citations: m.LYMPHADENOPATHY_HUB_CITATIONS, criticalActions: m.LYMPHADENOPATHY_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'nonspecific-unwell-elderly-hub': async () => {
            const m = await import('../data/trees/nonspecific-unwell-elderly-hub.js');
            return { nodes: m.NONSPECIFIC_UNWELL_ELDERLY_HUB_NODES, entryNodeId: 'unwell-start', categoryId: 'emergency-medicine', moduleLabels: m.NONSPECIFIC_UNWELL_ELDERLY_HUB_MODULE_LABELS, citations: m.NONSPECIFIC_UNWELL_ELDERLY_HUB_CITATIONS, criticalActions: m.NONSPECIFIC_UNWELL_ELDERLY_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'anorectal-bleeding-hub': async () => {
            const m = await import('../data/trees/anorectal-bleeding-hub.js');
            return { nodes: m.ANORECTAL_BLEEDING_HUB_NODES, entryNodeId: 'arb-start', categoryId: 'emergency-medicine', moduleLabels: m.ANORECTAL_BLEEDING_HUB_MODULE_LABELS, citations: m.ANORECTAL_BLEEDING_HUB_CITATIONS, criticalActions: m.ANORECTAL_BLEEDING_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'hip-pain-hub': async () => {
            const m = await import('../data/trees/hip-pain-hub.js');
            return { nodes: m.HIP_PAIN_HUB_NODES, entryNodeId: 'hip-start', categoryId: 'emergency-medicine', moduleLabels: m.HIP_PAIN_HUB_MODULE_LABELS, citations: m.HIP_PAIN_HUB_CITATIONS, criticalActions: m.HIP_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'dysuria-hub': async () => {
            const m = await import('../data/trees/dysuria-hub.js');
            return { nodes: m.DYSURIA_HUB_NODES, entryNodeId: 'dys-start', categoryId: 'emergency-medicine', moduleLabels: m.DYSURIA_HUB_MODULE_LABELS, citations: m.DYSURIA_HUB_CITATIONS, criticalActions: m.DYSURIA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'painless-scrotal-swelling-hub': async () => {
            const m = await import('../data/trees/painless-scrotal-swelling-hub.js');
            return { nodes: m.PAINLESS_SCROTAL_MASS_HUB_NODES, entryNodeId: 'psm-sick-check', categoryId: 'emergency-medicine', moduleLabels: m.PAINLESS_SCROTAL_MASS_HUB_MODULE_LABELS, citations: m.PAINLESS_SCROTAL_MASS_HUB_CITATIONS, criticalActions: m.PAINLESS_SCROTAL_MASS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'unilateral-leg-swelling-hub': async () => {
            const m = await import('../data/trees/unilateral-leg-swelling-hub.js');
            return { nodes: m.UNILATERAL_LEG_SWELLING_HUB_NODES, entryNodeId: 'uls-sick-check', categoryId: 'emergency-medicine', moduleLabels: m.UNILATERAL_LEG_SWELLING_HUB_MODULE_LABELS, citations: m.UNILATERAL_LEG_SWELLING_HUB_CITATIONS, criticalActions: m.UNILATERAL_LEG_SWELLING_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'seizure-hub': async () => {
            const m = await import('../data/trees/seizure-hub.js');
            return { nodes: m.SEIZURE_HUB_NODES, entryNodeId: 'sz-start', categoryId: 'emergency-medicine', moduleLabels: m.SEIZURE_HUB_MODULE_LABELS, citations: m.SEIZURE_HUB_CITATIONS, criticalActions: m.SEIZURE_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'generalized-pruritus-hub': async () => {
            const m = await import('../data/trees/generalized-pruritus-hub.js');
            return { nodes: m.GENERALIZED_PRURITUS_HUB_NODES, entryNodeId: 'prur-start', categoryId: 'emergency-medicine', moduleLabels: m.GENERALIZED_PRURITUS_HUB_MODULE_LABELS, citations: m.GENERALIZED_PRURITUS_HUB_CITATIONS, criticalActions: m.GENERALIZED_PRURITUS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'proximal-weakness-hub': async () => {
            const m = await import('../data/trees/proximal-weakness-hub.js');
            return { nodes: m.PROXIMAL_WEAKNESS_HUB_NODES, entryNodeId: 'pmw-sick-check', categoryId: 'emergency-medicine', moduleLabels: m.PROXIMAL_WEAKNESS_HUB_MODULE_LABELS, citations: m.PROXIMAL_WEAKNESS_HUB_CITATIONS, criticalActions: m.PROXIMAL_WEAKNESS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'behavior-change-hub': async () => {
            const m = await import('../data/trees/behavior-change-hub.js');
            return { nodes: m.BEHAVIOR_CHANGE_HUB_NODES, entryNodeId: 'beh-start', categoryId: 'emergency-medicine', moduleLabels: m.BEHAVIOR_CHANGE_HUB_MODULE_LABELS, citations: m.BEHAVIOR_CHANGE_HUB_CITATIONS, criticalActions: m.BEHAVIOR_CHANGE_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'otalgia-hub': async () => {
            const m = await import('../data/trees/otalgia-hub.js');
            return { nodes: m.OTALGIA_HUB_NODES, entryNodeId: 'otalgia-sick-check', categoryId: 'emergency-medicine', moduleLabels: m.OTALGIA_HUB_MODULE_LABELS, citations: m.OTALGIA_HUB_CITATIONS, criticalActions: m.OTALGIA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'hemoptysis-hub': async () => {
            const m = await import('../data/trees/hemoptysis-hub.js');
            return { nodes: m.HEMOPTYSIS_HUB_NODES, entryNodeId: 'hmp-start', categoryId: 'emergency-medicine', moduleLabels: m.HEMOPTYSIS_HUB_MODULE_LABELS, citations: m.HEMOPTYSIS_HUB_CITATIONS, criticalActions: m.HEMOPTYSIS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'acute-monoarthritis-hub': async () => {
            const m = await import('../data/trees/acute-monoarthritis-hub.js');
            return { nodes: m.ACUTE_MONOARTHRITIS_HUB_NODES, entryNodeId: 'mono-start', categoryId: 'emergency-medicine', moduleLabels: m.ACUTE_MONOARTHRITIS_HUB_MODULE_LABELS, citations: m.ACUTE_MONOARTHRITIS_HUB_CITATIONS, criticalActions: m.ACUTE_MONOARTHRITIS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'sore-throat-hub': async () => {
            const m = await import('../data/trees/sore-throat-hub.js');
            return { nodes: m.SORE_THROAT_HUB_NODES, entryNodeId: 'st-start', categoryId: 'emergency-medicine', moduleLabels: m.SORE_THROAT_HUB_MODULE_LABELS, citations: m.SORE_THROAT_HUB_CITATIONS, criticalActions: m.SORE_THROAT_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'palpitations-hub': async () => {
            const m = await import('../data/trees/palpitations-hub.js');
            return { nodes: m.PALPITATIONS_HUB_NODES, entryNodeId: 'palp-start', categoryId: 'emergency-medicine', moduleLabels: m.PALPITATIONS_HUB_MODULE_LABELS, citations: m.PALPITATIONS_HUB_CITATIONS, criticalActions: m.PALPITATIONS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'acute-jaundice-hub': async () => {
            const m = await import('../data/trees/acute-jaundice-hub.js');
            return { nodes: m.ACUTE_JAUNDICE_HUB_NODES, entryNodeId: 'aj-start', categoryId: 'emergency-medicine', moduleLabels: m.ACUTE_JAUNDICE_HUB_MODULE_LABELS, citations: m.ACUTE_JAUNDICE_HUB_CITATIONS, criticalActions: m.ACUTE_JAUNDICE_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'adult-appendicitis': async () => {
            const m = await import('../data/trees/adult-appendicitis.js');
            return { nodes: m.ADULT_APPENDICITIS_NODES, entryNodeId: 'aa-start', categoryId: 'gastroenterology', moduleLabels: m.ADULT_APPENDICITIS_MODULE_LABELS, citations: m.ADULT_APPENDICITIS_CITATIONS, criticalActions: m.ADULT_APPENDICITIS_CRITICAL_ACTIONS };
        },
        'gi-bleed-hub': async () => {
            const m = await import('../data/trees/gi-bleed-hub.js');
            return { nodes: m.GI_BLEED_HUB_NODES, entryNodeId: 'gib-start', categoryId: 'emergency-medicine', moduleLabels: m.GI_BLEED_HUB_MODULE_LABELS, citations: m.GI_BLEED_HUB_CITATIONS, criticalActions: m.GI_BLEED_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'unknown-ingestion-hub': async () => {
            const m = await import('../data/trees/unknown-ingestion-hub.js');
            return { nodes: m.UNKNOWN_INGESTION_HUB_NODES, entryNodeId: 'ui-start', categoryId: 'toxicology', moduleLabels: m.UNKNOWN_INGESTION_HUB_MODULE_LABELS, citations: m.UNKNOWN_INGESTION_HUB_CITATIONS, criticalActions: m.UNKNOWN_INGESTION_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'chest-pain-hub': async () => {
            const m = await import('../data/trees/chest-pain-hub.js');
            return { nodes: m.CHEST_PAIN_HUB_NODES, entryNodeId: 'cp-start', categoryId: 'emergency-medicine', moduleLabels: m.CHEST_PAIN_HUB_MODULE_LABELS, citations: m.CHEST_PAIN_HUB_CITATIONS, criticalActions: m.CHEST_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'dyspnea-hub': async () => {
            const m = await import('../data/trees/dyspnea-hub.js');
            return { nodes: m.DYSPNEA_HUB_NODES, entryNodeId: 'dysp-start', categoryId: 'emergency-medicine', moduleLabels: m.DYSPNEA_HUB_MODULE_LABELS, citations: m.DYSPNEA_HUB_CITATIONS, criticalActions: m.DYSPNEA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'acute-cyanosis-hypoxemia-hub': async () => {
            const m = await import('../data/trees/acute-cyanosis-hypoxemia-hub.js');
            return { nodes: m.ACUTE_CYANOSIS_HYPOXEMIA_HUB_NODES, entryNodeId: 'cyanosis-start', categoryId: 'emergency-medicine', moduleLabels: m.ACUTE_CYANOSIS_HYPOXEMIA_HUB_MODULE_LABELS, citations: m.ACUTE_CYANOSIS_HYPOXEMIA_HUB_CITATIONS, criticalActions: m.ACUTE_CYANOSIS_HYPOXEMIA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'altered-mental-status-hub': async () => {
            const m = await import('../data/trees/altered-mental-status-hub.js');
            return { nodes: m.AMS_HUB_NODES, entryNodeId: 'ams-start', categoryId: 'emergency-medicine', moduleLabels: m.AMS_HUB_MODULE_LABELS, citations: m.AMS_HUB_CITATIONS, criticalActions: m.AMS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'generalized-weakness-hub': async () => {
            const m = await import('../data/trees/generalized-weakness-hub.js');
            return { nodes: m.GENERALIZED_WEAKNESS_HUB_NODES, entryNodeId: 'gw-start', categoryId: 'emergency-medicine', moduleLabels: m.GENERALIZED_WEAKNESS_HUB_MODULE_LABELS, citations: m.GENERALIZED_WEAKNESS_HUB_CITATIONS, criticalActions: m.GENERALIZED_WEAKNESS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'dizziness-hub': async () => {
            const m = await import('../data/trees/dizziness-hub.js');
            return { nodes: m.DIZZINESS_HUB_NODES, entryNodeId: 'diz-start', categoryId: 'emergency-medicine', moduleLabels: m.DIZZINESS_HUB_MODULE_LABELS, citations: m.DIZZINESS_HUB_CITATIONS, criticalActions: m.DIZZINESS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'hyperthermia-hub': async () => {
            const m = await import('../data/trees/hyperthermia-hub.js');
            return { nodes: m.HYPERTHERMIA_HUB_NODES, entryNodeId: 'hyper-start', categoryId: 'emergency-medicine', moduleLabels: m.HYPERTHERMIA_HUB_MODULE_LABELS, citations: m.HYPERTHERMIA_HUB_CITATIONS, criticalActions: m.HYPERTHERMIA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'ischemic-limb': async () => {
            const m = await import('../data/trees/ischemic-limb.js');
            return { nodes: m.ISCHEMIC_LIMB_NODES, entryNodeId: 'il-start', categoryId: 'emergency-medicine', moduleLabels: m.ISCHEMIC_LIMB_MODULE_LABELS, citations: m.ISCHEMIC_LIMB_CITATIONS, criticalActions: m.ISCHEMIC_LIMB_CRITICAL_ACTIONS };
        },
        'neck-pain-hub': async () => {
            const m = await import('../data/trees/neck-pain-hub.js');
            return { nodes: m.NECK_PAIN_HUB_NODES, entryNodeId: 'np-start', categoryId: 'emergency-medicine', moduleLabels: m.NECK_PAIN_HUB_MODULE_LABELS, citations: m.NECK_PAIN_HUB_CITATIONS, criticalActions: m.NECK_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'back-pain-hub': async () => {
            const m = await import('../data/trees/back-pain-hub.js');
            return { nodes: m.BACK_PAIN_HUB_NODES, entryNodeId: 'bp-start', categoryId: 'emergency-medicine', moduleLabels: m.BACK_PAIN_HUB_MODULE_LABELS, citations: m.BACK_PAIN_HUB_CITATIONS, criticalActions: m.BACK_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'monocular-vision-loss-hub': async () => {
            const m = await import('../data/trees/monocular-vision-loss-hub.js');
            return { nodes: m.MONOCULAR_VISION_LOSS_HUB_NODES, entryNodeId: 'mvl-start', categoryId: 'emergency-medicine', moduleLabels: m.MONOCULAR_VISION_LOSS_HUB_MODULE_LABELS, citations: m.MONOCULAR_VISION_LOSS_HUB_CITATIONS, criticalActions: m.MONOCULAR_VISION_LOSS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'optic-neuropathy-hub': async () => {
            const m = await import('../data/trees/optic-neuropathy-hub.js');
            return { nodes: m.OPTIC_NEUROPATHY_HUB_NODES, entryNodeId: 'on-hub-start', categoryId: 'ophthalmology', moduleLabels: m.OPTIC_NEUROPATHY_HUB_MODULE_LABELS, citations: m.OPTIC_NEUROPATHY_HUB_CITATIONS, criticalActions: m.OPTIC_NEUROPATHY_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'optic-neuritis': async () => {
            const m = await import('../data/trees/optic-neuritis.js');
            return { nodes: m.OPTIC_NEURITIS_NODES, entryNodeId: 'on-confirm', categoryId: 'ophthalmology', moduleLabels: m.OPTIC_NEURITIS_MODULE_LABELS, citations: m.OPTIC_NEURITIS_CITATIONS, criticalActions: m.OPTIC_NEURITIS_CRITICAL_ACTIONS };
        },
        'dental-pain-hub': async () => {
            const m = await import('../data/trees/dental-pain-hub.js');
            return { nodes: m.DENTAL_PAIN_HUB_NODES, entryNodeId: 'dp-start', categoryId: 'emergency-medicine', moduleLabels: m.DENTAL_PAIN_HUB_MODULE_LABELS, citations: m.DENTAL_PAIN_HUB_CITATIONS, criticalActions: m.DENTAL_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'dental-extraction-complications': async () => {
            const m = await import('../data/trees/dental-extraction-complications.js');
            return { nodes: m.DENTAL_EXTRACTION_COMPLICATIONS_NODES, entryNodeId: 'dec-start', categoryId: 'emergency-medicine', moduleLabels: m.DENTAL_EXTRACTION_COMPLICATIONS_MODULE_LABELS, citations: m.DENTAL_EXTRACTION_COMPLICATIONS_CITATIONS, criticalActions: m.DENTAL_EXTRACTION_COMPLICATIONS_CRITICAL_ACTIONS };
        },
        'new-onset-psychosis-hub': async () => {
            const m = await import('../data/trees/new-onset-psychosis-hub.js');
            return { nodes: m.NEW_ONSET_PSYCHOSIS_HUB_NODES, entryNodeId: 'nop-start', categoryId: 'emergency-medicine', moduleLabels: m.NEW_ONSET_PSYCHOSIS_HUB_MODULE_LABELS, citations: m.NEW_ONSET_PSYCHOSIS_HUB_CITATIONS, criticalActions: m.NEW_ONSET_PSYCHOSIS_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'pelvic-pain-female-hub': async () => {
            const m = await import('../data/trees/pelvic-pain-female-hub.js');
            return { nodes: m.PELVIC_PAIN_FEMALE_HUB_NODES, entryNodeId: 'ppf-start', categoryId: 'emergency-medicine', moduleLabels: m.PELVIC_PAIN_FEMALE_HUB_MODULE_LABELS, citations: m.PELVIC_PAIN_FEMALE_HUB_CITATIONS, criticalActions: m.PELVIC_PAIN_FEMALE_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'vaginal-bleeding-hub': async () => {
            const m = await import('../data/trees/vaginal-bleeding-hub.js');
            return { nodes: m.VAGINAL_BLEEDING_HUB_NODES, entryNodeId: 'vb-start', categoryId: 'emergency-medicine', moduleLabels: m.VAGINAL_BLEEDING_HUB_MODULE_LABELS, citations: m.VAGINAL_BLEEDING_HUB_CITATIONS, criticalActions: m.VAGINAL_BLEEDING_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'crying-infant-hub': async () => {
            const m = await import('../data/trees/crying-infant-hub.js');
            return { nodes: m.CRYING_INFANT_HUB_NODES, entryNodeId: 'ci-start', categoryId: 'emergency-medicine', moduleLabels: m.CRYING_INFANT_HUB_MODULE_LABELS, citations: m.CRYING_INFANT_HUB_CITATIONS, criticalActions: m.CRYING_INFANT_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'vasopressor-extravasation': async () => {
            const m = await import('../data/trees/vasopressor-extravasation.js');
            return { nodes: m.VASOPRESSOR_EXTRAVASATION_NODES, entryNodeId: 'vex-start', categoryId: 'pharmacist', moduleLabels: m.VASOPRESSOR_EXTRAVASATION_MODULE_LABELS, citations: m.VASOPRESSOR_EXTRAVASATION_CITATIONS, criticalActions: m.VASOPRESSOR_EXTRAVASATION_CRITICAL_ACTIONS };
        },
        'high-dose-insulin': async () => {
            const m = await import('../data/trees/high-dose-insulin.js');
            return { nodes: m.HIGH_DOSE_INSULIN_NODES, entryNodeId: 'hdi-start', categoryId: 'pharmacist', moduleLabels: m.HIGH_DOSE_INSULIN_MODULE_LABELS, citations: m.HIGH_DOSE_INSULIN_CITATIONS, criticalActions: m.HIGH_DOSE_INSULIN_CRITICAL_ACTIONS };
        },
        'potassium-infusion': async () => {
            const m = await import('../data/trees/potassium-infusion.js');
            return { nodes: m.POTASSIUM_INFUSION_NODES, entryNodeId: 'kclinf-start', categoryId: 'pharmacist', moduleLabels: m.POTASSIUM_INFUSION_MODULE_LABELS, citations: m.POTASSIUM_INFUSION_CITATIONS, criticalActions: m.POTASSIUM_INFUSION_CRITICAL_ACTIONS };
        },
        'heparin-infusion': async () => {
            const m = await import('../data/trees/heparin-infusion.js');
            return { nodes: m.HEPARIN_INFUSION_NODES, entryNodeId: 'ufhinf-start', categoryId: 'pharmacist', moduleLabels: m.HEPARIN_INFUSION_MODULE_LABELS, citations: m.HEPARIN_INFUSION_CITATIONS, criticalActions: m.HEPARIN_INFUSION_CRITICAL_ACTIONS };
        },
        'hypertonic-saline-protocol': async () => {
            const m = await import('../data/trees/hypertonic-saline-protocol.js');
            return { nodes: m.HYPERTONIC_SALINE_PROTOCOL_NODES, entryNodeId: 'hts-start', categoryId: 'pharmacist', moduleLabels: m.HYPERTONIC_SALINE_PROTOCOL_MODULE_LABELS, citations: m.HYPERTONIC_SALINE_PROTOCOL_CITATIONS, criticalActions: m.HYPERTONIC_SALINE_PROTOCOL_CRITICAL_ACTIONS };
        },
        'scape-nitroglycerin': async () => {
            const m = await import('../data/trees/scape-nitroglycerin.js');
            return { nodes: m.SCAPE_NITROGLYCERIN_NODES, entryNodeId: 'scape-start', categoryId: 'pharmacist', moduleLabels: m.SCAPE_NITROGLYCERIN_MODULE_LABELS, citations: m.SCAPE_NITROGLYCERIN_CITATIONS, criticalActions: m.SCAPE_NITROGLYCERIN_CRITICAL_ACTIONS };
        },
        'thrombolytic-protocols': async () => {
            const m = await import('../data/trees/thrombolytic-protocols.js');
            return { nodes: m.THROMBOLYTIC_PROTOCOLS_NODES, entryNodeId: 'lytics-start', categoryId: 'pharmacist', moduleLabels: m.THROMBOLYTIC_PROTOCOLS_MODULE_LABELS, citations: m.THROMBOLYTIC_PROTOCOLS_CITATIONS, criticalActions: m.THROMBOLYTIC_PROTOCOLS_CRITICAL_ACTIONS };
        },
        'sodium-bicarbonate-drip': async () => {
            const m = await import('../data/trees/sodium-bicarbonate-drip.js');
            return { nodes: m.SODIUM_BICARBONATE_DRIP_NODES, entryNodeId: 'bicarbdrip-start', categoryId: 'pharmacist', moduleLabels: m.SODIUM_BICARBONATE_DRIP_MODULE_LABELS, citations: m.SODIUM_BICARBONATE_DRIP_CITATIONS, criticalActions: m.SODIUM_BICARBONATE_DRIP_CRITICAL_ACTIONS };
        },
        'bleeding-av-fistula': async () => {
            const m = await import('../data/trees/bleeding-av-fistula.js');
            return { nodes: m.BLEEDING_AV_FISTULA_NODES, entryNodeId: 'avfb-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.BLEEDING_AV_FISTULA_MODULE_LABELS, citations: m.BLEEDING_AV_FISTULA_CITATIONS, criticalActions: m.BLEEDING_AV_FISTULA_CRITICAL_ACTIONS };
        },
        'infectious-endocarditis': async () => {
            const m = await import('../data/trees/infectious-endocarditis.js');
            return { nodes: m.INFECTIOUS_ENDOCARDITIS_NODES, entryNodeId: 'ie-start', categoryId: 'infectious-disease', moduleLabels: m.INFECTIOUS_ENDOCARDITIS_MODULE_LABELS, citations: m.INFECTIOUS_ENDOCARDITIS_CITATIONS, criticalActions: m.INFECTIOUS_ENDOCARDITIS_CRITICAL_ACTIONS };
        },
        'dementia': async () => {
            const m = await import('../data/trees/dementia.js');
            return { nodes: m.DEMENTIA_NODES, entryNodeId: 'dementia-start', categoryId: 'neurology', moduleLabels: m.DEMENTIA_MODULE_LABELS, citations: m.DEMENTIA_CITATIONS, criticalActions: m.DEMENTIA_CRITICAL_ACTIONS };
        },
        'dementia-agitation': async () => {
            const m = await import('../data/trees/dementia-agitation.js');
            return { nodes: m.DEMENTIA_AGITATION_NODES, entryNodeId: 'demagit-start', categoryId: 'neurology', moduleLabels: m.DEMENTIA_AGITATION_MODULE_LABELS, citations: m.DEMENTIA_AGITATION_CITATIONS, criticalActions: m.DEMENTIA_AGITATION_CRITICAL_ACTIONS };
        },
        'chs': async () => {
            const m = await import('../data/trees/chs.js');
            return { nodes: m.CHS_NODES, entryNodeId: 'chs-start', categoryId: 'gastroenterology', moduleLabels: m.CHS_MODULE_LABELS, citations: m.CHS_CITATIONS, criticalActions: m.CHS_CRITICAL_ACTIONS };
        },
        'hyperemesis': async () => {
            const m = await import('../data/trees/hyperemesis.js');
            return { nodes: m.HYPEREMESIS_NODES, entryNodeId: 'hyperemesis-start', categoryId: 'gastroenterology', moduleLabels: m.HYPEREMESIS_MODULE_LABELS, citations: m.HYPEREMESIS_CITATIONS, criticalActions: m.HYPEREMESIS_CRITICAL_ACTIONS };
        },
        'pep': async () => {
            const m = await import('../data/trees/pep.js');
            return { nodes: m.PEP_NODES, entryNodeId: 'pep-start', categoryId: 'infectious-disease', moduleLabels: m.PEP_MODULE_LABELS, citations: m.PEP_CITATIONS, criticalActions: m.PEP_CRITICAL_ACTIONS };
        },
        'stroke': async () => {
            const m = await import('../data/trees/stroke.js');
            return { nodes: m.STROKE_NODES, entryNodeId: 'stroke-start', categoryId: 'neurology', moduleLabels: m.STROKE_MODULE_LABELS, citations: m.STROKE_CITATIONS, criticalActions: m.STROKE_CRITICAL_ACTIONS };
        },
        'nstemi': async () => {
            const m = await import('../data/trees/nstemi.js');
            return { nodes: m.NSTEMI_NODES, entryNodeId: 'nstemi-start', categoryId: 'cardiology', moduleLabels: m.NSTEMI_MODULE_LABELS, citations: m.NSTEMI_CITATIONS, criticalActions: m.NSTEMI_CRITICAL_ACTIONS };
        },
        'wellens-syndrome': async () => {
            const m = await import('../data/trees/wellens-syndrome.js');
            return { nodes: m.WELLENS_SYNDROME_NODES, entryNodeId: 'wellens-start', categoryId: 'cardiology', moduleLabels: m.WELLENS_SYNDROME_MODULE_LABELS, citations: m.WELLENS_SYNDROME_CITATIONS, criticalActions: m.WELLENS_SYNDROME_CRITICAL_ACTIONS };
        },
        'stemi': async () => {
            const m = await import('../data/trees/stemi.js');
            return { nodes: m.STEMI_NODES, entryNodeId: 'stemi-start', categoryId: 'cardiology', moduleLabels: m.STEMI_MODULE_LABELS, citations: m.STEMI_CITATIONS, criticalActions: m.STEMI_CRITICAL_ACTIONS };
        },
        'syncope': async () => {
            const m = await import('../data/trees/syncope.js');
            return { nodes: m.SYNCOPE_NODES, entryNodeId: 'sync-start', categoryId: 'cardiology', moduleLabels: m.SYNCOPE_MODULE_LABELS, citations: m.SYNCOPE_CITATIONS, criticalActions: m.SYNCOPE_CRITICAL_ACTIONS };
        },
        'potassium': async () => {
            const m = await import('../data/trees/potassium.js');
            return { nodes: m.POTASSIUM_NODES, entryNodeId: 'k-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.POTASSIUM_MODULE_LABELS, citations: m.POTASSIUM_CITATIONS, criticalActions: m.POTASSIUM_CRITICAL_ACTIONS };
        },
        'sodium': async () => {
            const m = await import('../data/trees/sodium.js');
            return { nodes: m.SODIUM_NODES, entryNodeId: 'na-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.SODIUM_MODULE_LABELS, citations: m.SODIUM_CITATIONS, criticalActions: m.SODIUM_CRITICAL_ACTIONS };
        },
        'calcium-disorders': async () => {
            const m = await import('../data/trees/calcium-disorders.js');
            return { nodes: m.CALCIUM_DISORDERS_NODES, entryNodeId: 'ca-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.CALCIUM_DISORDERS_MODULE_LABELS, citations: m.CALCIUM_DISORDERS_CITATIONS, criticalActions: m.CALCIUM_DISORDERS_CRITICAL_ACTIONS };
        },
        'boxers-fracture': async () => {
            const m = await import('../data/trees/boxers-fracture.js');
            return { nodes: m.BOXER_NODES, entryNodeId: 'boxer-exam', categoryId: 'orthopedics', moduleLabels: m.BOXER_MODULE_LABELS, citations: m.BOXER_CITATIONS, criticalActions: m.BOXER_CRITICAL_ACTIONS };
        },
        'extrapyramidal-symptoms': async () => {
            const m = await import('../data/trees/extrapyramidal-symptoms.js');
            return { nodes: m.EPS_NODES, entryNodeId: 'eps-start', categoryId: 'psychiatry', moduleLabels: m.EPS_MODULE_LABELS, citations: m.EPS_CITATIONS, criticalActions: m.EPS_CRITICAL_ACTIONS };
        },
        'peg-g-tube': async () => {
            const m = await import('../data/trees/peg-g-tube.js');
            return { nodes: m.PEG_G_TUBE_NODES, entryNodeId: 'peg-start', categoryId: 'gastroenterology', moduleLabels: m.PEG_G_TUBE_MODULE_LABELS, citations: m.PEG_G_TUBE_CITATIONS, criticalActions: m.PEG_G_TUBE_CRITICAL_ACTIONS };
        },
        'calciphylaxis': async () => {
            const m = await import('../data/trees/calciphylaxis.js');
            return { nodes: m.CALCIPHYLAXIS_NODES, entryNodeId: 'calciphylaxis-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.CALCIPHYLAXIS_MODULE_LABELS, citations: m.CALCIPHYLAXIS_CITATIONS, criticalActions: m.CALCIPHYLAXIS_CRITICAL_ACTIONS };
        },
        'phosphorus-disorders': async () => {
            const m = await import('../data/trees/phosphorus-disorders.js');
            return { nodes: m.PHOSPHORUS_DISORDERS_NODES, entryNodeId: 'phos-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.PHOSPHORUS_DISORDERS_MODULE_LABELS, citations: m.PHOSPHORUS_DISORDERS_CITATIONS, criticalActions: m.PHOSPHORUS_DISORDERS_CRITICAL_ACTIONS };
        },
        'magnesium-disorders': async () => {
            const m = await import('../data/trees/magnesium-disorders.js');
            return { nodes: m.MAGNESIUM_DISORDERS_NODES, entryNodeId: 'mg-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.MAGNESIUM_DISORDERS_MODULE_LABELS, citations: m.MAGNESIUM_DISORDERS_CITATIONS, criticalActions: m.MAGNESIUM_DISORDERS_CRITICAL_ACTIONS };
        },
        'acid-base': async () => {
            const m = await import('../data/trees/acid-base.js');
            return { nodes: m.ACID_BASE_NODES, entryNodeId: 'ab-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.ACID_BASE_MODULE_LABELS, citations: m.ACID_BASE_CITATIONS, criticalActions: m.ACID_BASE_CRITICAL_ACTIONS };
        },
        'adrenal-insufficiency': async () => {
            const m = await import('../data/trees/adrenal-insufficiency.js');
            return { nodes: m.ADRENAL_INSUFFICIENCY_NODES, entryNodeId: 'ai-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.ADRENAL_INSUFFICIENCY_MODULE_LABELS, citations: m.ADRENAL_INSUFFICIENCY_CITATIONS, criticalActions: m.ADRENAL_INSUFFICIENCY_CRITICAL_ACTIONS };
        },
        'hepatitis': async () => {
            const m = await import('../data/trees/hepatitis.js');
            return { nodes: m.HEPATITIS_NODES, entryNodeId: 'hepatitis-start', categoryId: 'gastroenterology', moduleLabels: m.HEPATITIS_MODULE_LABELS, citations: m.HEPATITIS_CITATIONS, criticalActions: m.HEPATITIS_CRITICAL_ACTIONS };
        },
        'thyroid': async () => {
            const m = await import('../data/trees/thyroid.js');
            return { nodes: m.THYROID_NODES, entryNodeId: 'thyroid-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.THYROID_MODULE_LABELS, citations: m.THYROID_CITATIONS, criticalActions: m.THYROID_CRITICAL_ACTIONS };
        },
        'croup': async () => {
            const m = await import('../data/trees/croup.js');
            return { nodes: m.CROUP_NODES, entryNodeId: 'croup-start', categoryId: 'pediatrics', moduleLabels: m.CROUP_MODULE_LABELS, citations: m.CROUP_CITATIONS, criticalActions: m.CROUP_CRITICAL_ACTIONS };
        },
        'uti-peds': async () => {
            const m = await import('../data/trees/uti-peds.js');
            return { nodes: m.UTI_PEDS_NODES, entryNodeId: 'uti-start', categoryId: 'pediatrics', moduleLabels: m.UTI_PEDS_MODULE_LABELS, citations: m.UTI_PEDS_CITATIONS, criticalActions: m.UTI_PEDS_CRITICAL_ACTIONS };
        },
        'peds-fever': async () => {
            const m = await import('../data/trees/peds-fever.js');
            return { nodes: m.PEDS_FEVER_NODES, entryNodeId: 'pf-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_FEVER_MODULE_LABELS, citations: m.PEDS_FEVER_CITATIONS, criticalActions: m.PEDS_FEVER_CRITICAL_ACTIONS };
        },
        'bronchiolitis': async () => {
            const m = await import('../data/trees/bronchiolitis.js');
            return { nodes: m.BRONCHIOLITIS_NODES, entryNodeId: 'bronch-start', categoryId: 'pediatrics', moduleLabels: m.BRONCHIOLITIS_MODULE_LABELS, citations: m.BRONCHIOLITIS_CITATIONS, criticalActions: m.BRONCHIOLITIS_CRITICAL_ACTIONS };
        },
        'peds-asthma-exacerbation': async () => {
            const m = await import('../data/trees/peds-asthma-exacerbation.js');
            return { nodes: m.PEDS_ASTHMA_EXACERBATION_NODES, entryNodeId: 'paa-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_ASTHMA_EXACERBATION_MODULE_LABELS, citations: m.PEDS_ASTHMA_EXACERBATION_CITATIONS, criticalActions: m.PEDS_ASTHMA_EXACERBATION_CRITICAL_ACTIONS };
        },
        'peds-dka': async () => {
            const m = await import('../data/trees/peds-dka.js');
            return { nodes: m.PEDS_DKA_NODES, entryNodeId: 'peds-dka-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_DKA_MODULE_LABELS, citations: m.PEDS_DKA_CITATIONS, criticalActions: m.PEDS_DKA_CRITICAL_ACTIONS };
        },
        'peds-constipation': async () => {
            const m = await import('../data/trees/peds-constipation.js');
            return { nodes: m.PEDS_CONSTIPATION_NODES, entryNodeId: 'peds-const-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_CONSTIPATION_MODULE_LABELS, citations: m.PEDS_CONSTIPATION_CITATIONS, criticalActions: m.PEDS_CONSTIPATION_CRITICAL_ACTIONS };
        },
        'echo-epss': async () => {
            const m = await import('../data/trees/echo-epss.js');
            return { nodes: m.ECHO_EPSS_NODES, entryNodeId: 'epss-start', categoryId: 'us-rads', moduleLabels: m.ECHO_EPSS_MODULE_LABELS, citations: m.ECHO_EPSS_CITATIONS, criticalActions: m.ECHO_EPSS_CRITICAL_ACTIONS };
        },
        'echo-views': async () => {
            const m = await import('../data/trees/echo-views.js');
            return { nodes: m.ECHO_VIEWS_NODES, entryNodeId: 'echo-views-start', categoryId: 'us-rads', moduleLabels: m.ECHO_VIEWS_MODULE_LABELS, citations: m.ECHO_VIEWS_CITATIONS, criticalActions: m.ECHO_VIEWS_CRITICAL_ACTIONS };
        },
        'shoulder-dystocia': async () => {
            const m = await import('../data/trees/shoulder-dystocia.js');
            return { nodes: m.SHOULDER_DYSTOCIA_NODES, entryNodeId: 'sd-start', categoryId: 'ob-gyn', moduleLabels: m.SHOULDER_DYSTOCIA_MODULE_LABELS, citations: m.SHOULDER_DYSTOCIA_CITATIONS, criticalActions: m.SHOULDER_DYSTOCIA_CRITICAL_ACTIONS };
        },
        'precip-delivery': async () => {
            const m = await import('../data/trees/precip-delivery.js');
            return { nodes: m.PRECIP_DELIVERY_NODES, entryNodeId: 'precip-start', categoryId: 'ob-gyn', moduleLabels: m.PRECIP_DELIVERY_MODULE_LABELS, citations: m.PRECIP_DELIVERY_CITATIONS, criticalActions: m.PRECIP_DELIVERY_CRITICAL_ACTIONS };
        },
        'pprom': async () => {
            const m = await import('../data/trees/pprom.js');
            return { nodes: m.PPROM_NODES, entryNodeId: 'pprom-start', categoryId: 'ob-gyn', moduleLabels: m.PPROM_MODULE_LABELS, citations: m.PPROM_CITATIONS, criticalActions: m.PPROM_CRITICAL_ACTIONS };
        },
        'afe': async () => {
            const m = await import('../data/trees/afe.js');
            return { nodes: m.AFE_NODES, entryNodeId: 'afe-start', categoryId: 'ob-gyn', moduleLabels: m.AFE_MODULE_LABELS, citations: m.AFE_CITATIONS, criticalActions: m.AFE_CRITICAL_ACTIONS };
        },
        'pph': async () => {
            const m = await import('../data/trees/pph.js');
            return { nodes: m.PPH_NODES, entryNodeId: 'pph-start', categoryId: 'ob-gyn', moduleLabels: m.PPH_MODULE_LABELS, citations: m.PPH_CITATIONS, criticalActions: m.PPH_CRITICAL_ACTIONS };
        },
        'breech-delivery': async () => {
            const m = await import('../data/trees/breech-delivery.js');
            return { nodes: m.BREECH_DELIVERY_NODES, entryNodeId: 'breech-start', categoryId: 'ob-gyn', moduleLabels: m.BREECH_DELIVERY_MODULE_LABELS, citations: m.BREECH_DELIVERY_CITATIONS, criticalActions: m.BREECH_DELIVERY_CRITICAL_ACTIONS };
        },
        'cord-emergencies': async () => {
            const m = await import('../data/trees/cord-emergencies.js');
            return { nodes: m.CORD_EMERGENCIES_NODES, entryNodeId: 'cord-start', categoryId: 'ob-gyn', moduleLabels: m.CORD_EMERGENCIES_MODULE_LABELS, citations: m.CORD_EMERGENCIES_CITATIONS, criticalActions: m.CORD_EMERGENCIES_CRITICAL_ACTIONS };
        },
        'resuscitative-hysterotomy': async () => {
            const m = await import('../data/trees/resuscitative-hysterotomy.js');
            return { nodes: m.RESUSCITATIVE_HYSTEROTOMY_NODES, entryNodeId: 'rh-start', categoryId: 'ob-gyn', moduleLabels: m.RESUSCITATIVE_HYSTEROTOMY_MODULE_LABELS, citations: m.RESUSCITATIVE_HYSTEROTOMY_CITATIONS, criticalActions: m.RESUSCITATIVE_HYSTEROTOMY_CRITICAL_ACTIONS };
        },
        'neonatal-resus': async () => {
            const m = await import('../data/trees/neonatal-resus.js');
            return { nodes: m.NEONATAL_RESUS_NODES, entryNodeId: 'nrp-start', categoryId: 'pediatrics', moduleLabels: m.NEONATAL_RESUS_MODULE_LABELS, citations: m.NEONATAL_RESUS_CITATIONS, criticalActions: m.NEONATAL_RESUS_CRITICAL_ACTIONS };
        },
        'distal-radius': async () => {
            const m = await import('../data/trees/distal-radius.js');
            return { nodes: m.DISTAL_RADIUS_NODES, entryNodeId: 'dr-start', categoryId: 'orthopedics', moduleLabels: m.DISTAL_RADIUS_MODULE_LABELS, citations: m.DISTAL_RADIUS_CITATIONS, criticalActions: m.DISTAL_RADIUS_CRITICAL_ACTIONS };
        },
        'splinting': async () => {
            const m = await import('../data/trees/splinting.js');
            return { nodes: m.SPLINTING_NODES, entryNodeId: 'splint-start', categoryId: 'orthopedics', moduleLabels: m.SPLINTING_MODULE_LABELS, citations: m.SPLINTING_CITATIONS, criticalActions: m.SPLINTING_CRITICAL_ACTIONS };
        },
        'neurosyphilis': async () => {
            const m = await import('../data/trees/neurosyphilis.js');
            return { nodes: m.NEUROSYPHILIS_NODES, entryNodeId: 'ns-start', categoryId: 'infectious-disease', moduleLabels: m.NEUROSYPHILIS_MODULE_LABELS, citations: m.NEUROSYPHILIS_CITATIONS, criticalActions: m.NEUROSYPHILIS_CRITICAL_ACTIONS };
        },
        'syphilis': async () => {
            const m = await import('../data/trees/syphilis.js');
            return { nodes: m.SYPHILIS_NODES, entryNodeId: 'syph-start', categoryId: 'infectious-disease', moduleLabels: m.SYPHILIS_MODULE_LABELS, citations: m.SYPHILIS_CITATIONS, criticalActions: m.SYPHILIS_CRITICAL_ACTIONS };
        },
        'rabies': async () => {
            const m = await import('../data/trees/rabies.js');
            return { nodes: m.RABIES_NODES, entryNodeId: 'rabies-start', categoryId: 'infectious-disease', moduleLabels: m.RABIES_MODULE_LABELS, citations: m.RABIES_CITATIONS, criticalActions: m.RABIES_CRITICAL_ACTIONS };
        },
        'burns': async () => {
            const m = await import('../data/trees/burns.js');
            return { nodes: m.BURNS_NODES, entryNodeId: 'burn-start', categoryId: 'trauma-surg', moduleLabels: m.BURNS_MODULE_LABELS, citations: m.BURNS_CITATIONS, criticalActions: m.BURNS_CRITICAL_ACTIONS };
        },
        'electrocution': async () => {
            const m = await import('../data/trees/electrocution.js');
            return { nodes: m.ELECTROCUTION_NODES, entryNodeId: 'electrocution-start', categoryId: 'emergency-medicine', moduleLabels: m.ELECTROCUTION_MODULE_LABELS, citations: m.ELECTROCUTION_CITATIONS, criticalActions: m.ELECTROCUTION_CRITICAL_ACTIONS };
        },
        'hidradenitis-suppurativa': async () => {
            const m = await import('../data/trees/hidradenitis-suppurativa.js');
            return { nodes: m.HIDRADENITIS_SUPPURATIVA_NODES, entryNodeId: 'hs-start', categoryId: 'dermatology', moduleLabels: m.HIDRADENITIS_SUPPURATIVA_MODULE_LABELS, citations: m.HIDRADENITIS_SUPPURATIVA_CITATIONS, criticalActions: m.HIDRADENITIS_SUPPURATIVA_CRITICAL_ACTIONS };
        },
        'sjs-ten': async () => {
            const m = await import('../data/trees/sjs-ten.js');
            return { nodes: m.SJS_TEN_NODES, entryNodeId: 'sjs-ten-start', categoryId: 'emergency-medicine', moduleLabels: m.SJS_TEN_MODULE_LABELS, citations: m.SJS_TEN_CITATIONS };
        },
        'psych-assessment': async () => {
            const m = await import('../data/trees/psych-assessment.js');
            return { nodes: m.PSYCH_ASSESSMENT_NODES, entryNodeId: 'psych-start', categoryId: 'psychiatry', moduleLabels: m.PSYCH_ASSESSMENT_MODULE_LABELS, citations: m.PSYCH_ASSESSMENT_CITATIONS, criticalActions: m.PSYCH_ASSESSMENT_CRITICAL_ACTIONS };
        },
        'post-lytic-bleed': async () => {
            const m = await import('../data/trees/post-lytic-bleed.js');
            return { nodes: m.POST_LYTIC_BLEED_NODES, entryNodeId: 'plb-start', categoryId: 'neurology', moduleLabels: m.POST_LYTIC_BLEED_MODULE_LABELS, citations: m.POST_LYTIC_BLEED_CITATIONS, criticalActions: m.POST_LYTIC_BLEED_CRITICAL_ACTIONS };
        },
        'ich': async () => {
            const m = await import('../data/trees/ich.js');
            return { nodes: m.ICH_NODES, entryNodeId: 'ich-start', categoryId: 'neurology', moduleLabels: m.ICH_MODULE_LABELS, citations: m.ICH_CITATIONS, criticalActions: m.ICH_CRITICAL_ACTIONS };
        },
        'sah': async () => {
            const m = await import('../data/trees/sah.js');
            return { nodes: m.SAH_NODES, entryNodeId: 'sah-start', categoryId: 'neurology', moduleLabels: m.SAH_MODULE_LABELS, citations: m.SAH_CITATIONS, criticalActions: m.SAH_CRITICAL_ACTIONS };
        },
        'aub': async () => {
            const m = await import('../data/trees/aub.js');
            return { nodes: m.AUB_NODES, entryNodeId: 'aub-start', categoryId: 'ob-gyn', moduleLabels: m.AUB_MODULE_LABELS, citations: m.AUB_CITATIONS, criticalActions: m.AUB_CRITICAL_ACTIONS };
        },
        'status-epilepticus': async () => {
            const m = await import('../data/trees/status-epilepticus.js');
            return { nodes: m.STATUS_EPILEPTICUS_NODES, entryNodeId: 'se-start', categoryId: 'neurology', moduleLabels: m.STATUS_EPILEPTICUS_MODULE_LABELS, citations: m.STATUS_EPILEPTICUS_CITATIONS, criticalActions: m.STATUS_EPILEPTICUS_CRITICAL_ACTIONS };
        },
        'opioid-withdrawal': async () => {
            const m = await import('../data/trees/opioid-withdrawal.js');
            return { nodes: m.OPIOID_WITHDRAWAL_NODES, entryNodeId: 'ow-start', categoryId: 'emergency-medicine', moduleLabels: m.OPIOID_WITHDRAWAL_MODULE_LABELS, citations: m.OPIOID_WITHDRAWAL_CITATIONS, criticalActions: m.OPIOID_WITHDRAWAL_CRITICAL_ACTIONS };
        },
        'kratom-withdrawal': async () => {
            const m = await import('../data/trees/kratom-withdrawal.js');
            return { nodes: m.KRATOM_WITHDRAWAL_NODES, entryNodeId: 'kw-start', categoryId: 'toxicology', moduleLabels: m.KRATOM_WITHDRAWAL_MODULE_LABELS, citations: m.KRATOM_WITHDRAWAL_CITATIONS, criticalActions: m.KRATOM_WITHDRAWAL_CRITICAL_ACTIONS };
        },
        'pneumonia': async () => {
            const m = await import('../data/trees/pneumonia.js');
            return { nodes: m.PNEUMONIA_NODES, entryNodeId: 'pna-start', categoryId: 'infectious-disease', moduleLabels: m.PNEUMONIA_MODULE_LABELS, citations: m.PNEUMONIA_CITATIONS, criticalActions: m.PNEUMONIA_CRITICAL_ACTIONS };
        },
        'svt': async () => {
            const m = await import('../data/trees/svt.js');
            return { nodes: m.SVT_NODES, entryNodeId: 'svt-start', categoryId: 'cardiology', moduleLabels: m.SVT_MODULE_LABELS, citations: m.SVT_CITATIONS, criticalActions: m.SVT_CRITICAL_ACTIONS };
        },
        'surgical-complications': async () => {
            const m = await import('../data/trees/surgical-complications.js');
            return { nodes: m.SURGICAL_COMPLICATIONS_NODES, entryNodeId: 'sc-start', categoryId: 'trauma-surg', moduleLabels: m.SURGICAL_COMPLICATIONS_MODULE_LABELS, citations: m.SURGICAL_COMPLICATIONS_CITATIONS, criticalActions: m.SURGICAL_COMPLICATIONS_CRITICAL_ACTIONS };
        },
        'gallbladder': async () => {
            const m = await import('../data/trees/gallbladder.js');
            return { nodes: m.GALLBLADDER_NODES, entryNodeId: 'gb-start', categoryId: 'gastroenterology', moduleLabels: m.GALLBLADDER_MODULE_LABELS, citations: m.GALLBLADDER_CITATIONS, criticalActions: m.GALLBLADDER_CRITICAL_ACTIONS };
        },
        'post-tonsillectomy-bleed': async () => {
            const m = await import('../data/trees/post-tonsillectomy-bleed.js');
            return { nodes: m.PTH_NODES, entryNodeId: 'pth-start', categoryId: 'ent', moduleLabels: m.PTH_MODULE_LABELS, citations: m.PTH_CITATIONS, criticalActions: m.PTH_CRITICAL_ACTIONS };
        },
        'critical-care-drips': async () => {
            const m = await import('../data/trees/critical-care-drips.js');
            return { nodes: m.CRITICAL_CARE_DRIPS_NODES, entryNodeId: 'ccd-start', categoryId: 'pharmacist', moduleLabels: m.CRITICAL_CARE_DRIPS_MODULE_LABELS, citations: m.CRITICAL_CARE_DRIPS_CITATIONS, criticalActions: m.CRITICAL_CARE_DRIPS_CRITICAL_ACTIONS };
        },
        'blood-transfusions': async () => {
            const m = await import('../data/trees/blood-transfusions.js');
            return { nodes: m.BLOOD_TRANSFUSIONS_NODES, entryNodeId: 'bt-start', categoryId: 'pharmacist', moduleLabels: m.BLOOD_TRANSFUSIONS_MODULE_LABELS, citations: m.BLOOD_TRANSFUSIONS_CITATIONS, criticalActions: m.BLOOD_TRANSFUSIONS_CRITICAL_ACTIONS };
        },
        'alcohol-withdrawal': async () => {
            const m = await import('../data/trees/alcohol-withdrawal.js');
            return { nodes: m.ALCOHOL_WITHDRAWAL_NODES, entryNodeId: 'aw-start', categoryId: 'psychiatry', moduleLabels: m.ALCOHOL_WITHDRAWAL_MODULE_LABELS, citations: m.ALCOHOL_WITHDRAWAL_CITATIONS, criticalActions: m.ALCOHOL_WITHDRAWAL_CRITICAL_ACTIONS };
        },
        'psych-triage': async () => {
            const m = await import('../data/trees/psych-triage.js');
            return { nodes: m.PSYCH_TRIAGE_NODES, entryNodeId: 'pst-start', categoryId: 'psychiatry', moduleLabels: m.PSYCH_TRIAGE_MODULE_LABELS, citations: m.PSYCH_TRIAGE_CITATIONS, criticalActions: m.PSYCH_TRIAGE_CRITICAL_ACTIONS };
        },
        'acute-agitation': async () => {
            const m = await import('../data/trees/acute-agitation.js');
            return { nodes: m.ACUTE_AGITATION_NODES, entryNodeId: 'agit-start', categoryId: 'psychiatry', moduleLabels: m.ACUTE_AGITATION_MODULE_LABELS, citations: m.ACUTE_AGITATION_CITATIONS, criticalActions: m.ACUTE_AGITATION_CRITICAL_ACTIONS };
        },
        'dystonic-reaction': async () => {
            const m = await import('../data/trees/dystonic-reaction.js');
            return { nodes: m.DYSTONIC_REACTION_NODES, entryNodeId: 'adr-start', categoryId: 'psychiatry', moduleLabels: m.DYSTONIC_REACTION_MODULE_LABELS, citations: m.DYSTONIC_REACTION_CITATIONS, criticalActions: m.DYSTONIC_REACTION_CRITICAL_ACTIONS };
        },
        'excited-delirium': async () => {
            const m = await import('../data/trees/excited-delirium.js');
            return { nodes: m.EXCITED_DELIRIUM_NODES, entryNodeId: 'exdel-start', categoryId: 'emergency-medicine', moduleLabels: m.EXCITED_DELIRIUM_MODULE_LABELS, citations: m.EXCITED_DELIRIUM_CITATIONS, criticalActions: m.EXCITED_DELIRIUM_CRITICAL_ACTIONS };
        },
        'suicidal-patient': async () => {
            const m = await import('../data/trees/suicidal-patient.js');
            return { nodes: m.SUICIDAL_PATIENT_NODES, entryNodeId: 'sui-start', categoryId: 'psychiatry', moduleLabels: m.SUICIDAL_PATIENT_MODULE_LABELS, citations: m.SUICIDAL_PATIENT_CITATIONS, criticalActions: m.SUICIDAL_PATIENT_CRITICAL_ACTIONS };
        },
        'medical-clearance-psych': async () => {
            const m = await import('../data/trees/medical-clearance-psych.js');
            return { nodes: m.MEDICAL_CLEARANCE_PSYCH_NODES, entryNodeId: 'mcp-start', categoryId: 'psychiatry', moduleLabels: m.MEDICAL_CLEARANCE_PSYCH_MODULE_LABELS, citations: m.MEDICAL_CLEARANCE_PSYCH_CITATIONS, criticalActions: m.MEDICAL_CLEARANCE_PSYCH_CRITICAL_ACTIONS };
        },
        'nms': async () => {
            const m = await import('../data/trees/nms.js');
            return { nodes: m.NMS_NODES, entryNodeId: 'nms-start', categoryId: 'psychiatry', moduleLabels: m.NMS_MODULE_LABELS, citations: m.NMS_CITATIONS, criticalActions: m.NMS_CRITICAL_ACTIONS };
        },
        'catatonia': async () => {
            const m = await import('../data/trees/catatonia.js');
            return { nodes: m.CATATONIA_NODES, entryNodeId: 'cat-start', categoryId: 'psychiatry', moduleLabels: m.CATATONIA_MODULE_LABELS, citations: m.CATATONIA_CITATIONS, criticalActions: m.CATATONIA_CRITICAL_ACTIONS };
        },
        'acute-psychosis': async () => {
            const m = await import('../data/trees/acute-psychosis.js');
            return { nodes: m.ACUTE_PSYCHOSIS_NODES, entryNodeId: 'ap-start', categoryId: 'psychiatry', moduleLabels: m.ACUTE_PSYCHOSIS_MODULE_LABELS, citations: m.ACUTE_PSYCHOSIS_CITATIONS, criticalActions: m.ACUTE_PSYCHOSIS_CRITICAL_ACTIONS };
        },
        'capacity-assessment': async () => {
            const m = await import('../data/trees/capacity-assessment.js');
            return { nodes: m.CAPACITY_ASSESSMENT_NODES, entryNodeId: 'cap-start', categoryId: 'psychiatry', moduleLabels: m.CAPACITY_ASSESSMENT_MODULE_LABELS, citations: m.CAPACITY_ASSESSMENT_CITATIONS, criticalActions: m.CAPACITY_ASSESSMENT_CRITICAL_ACTIONS };
        },
        'first-trimester': async () => {
            const m = await import('../data/trees/first-trimester.js');
            return { nodes: m.FIRST_TRIMESTER_NODES, entryNodeId: 'ft-start', categoryId: 'ob-gyn', moduleLabels: m.FIRST_TRIMESTER_MODULE_LABELS, citations: m.FIRST_TRIMESTER_CITATIONS, criticalActions: m.FIRST_TRIMESTER_CRITICAL_ACTIONS };
        },
        'acute-pancreatitis': async () => {
            const m = await import('../data/trees/acute-pancreatitis.js');
            return { nodes: m.ACUTE_PANCREATITIS_NODES, entryNodeId: 'ap-start', categoryId: 'gastroenterology', moduleLabels: m.ACUTE_PANCREATITIS_MODULE_LABELS, citations: m.ACUTE_PANCREATITIS_CITATIONS, criticalActions: m.ACUTE_PANCREATITIS_CRITICAL_ACTIONS };
        },
        'upper-gi-bleed': async () => {
            const m = await import('../data/trees/upper-gi-bleed.js');
            return { nodes: m.UPPER_GI_BLEED_NODES, entryNodeId: 'ugib-start', categoryId: 'gastroenterology', moduleLabels: m.UPPER_GI_BLEED_MODULE_LABELS, citations: m.UPPER_GI_BLEED_CITATIONS, criticalActions: m.UPPER_GI_BLEED_CRITICAL_ACTIONS };
        },
        'h-pylori': async () => {
            const m = await import('../data/trees/h-pylori.js');
            return { nodes: m.H_PYLORI_NODES, entryNodeId: 'hp-start', categoryId: 'gastroenterology', moduleLabels: m.H_PYLORI_MODULE_LABELS, citations: m.H_PYLORI_CITATIONS, criticalActions: m.H_PYLORI_CRITICAL_ACTIONS };
        },
        'diarrhea': async () => {
            const m = await import('../data/trees/diarrhea.js');
            return { nodes: m.DIARRHEA_NODES, entryNodeId: 'diarrhea-start', categoryId: 'gastroenterology', moduleLabels: m.DIARRHEA_MODULE_LABELS, citations: m.DIARRHEA_CITATIONS, criticalActions: m.DIARRHEA_CRITICAL_ACTIONS };
        },
        'constipation': async () => {
            const m = await import('../data/trees/constipation.js');
            return { nodes: m.CONSTIPATION_NODES, entryNodeId: 'const-start', categoryId: 'gastroenterology', moduleLabels: m.CONSTIPATION_MODULE_LABELS, citations: m.CONSTIPATION_CITATIONS, criticalActions: m.CONSTIPATION_CRITICAL_ACTIONS };
        },
        'hiv': async () => {
            const m = await import('../data/trees/hiv.js');
            return { nodes: m.HIV_NODES, entryNodeId: 'hiv-start', categoryId: 'infectious-disease', moduleLabels: m.HIV_MODULE_LABELS, citations: m.HIV_CITATIONS, criticalActions: m.HIV_CRITICAL_ACTIONS };
        },
        'meningitis': async () => {
            const m = await import('../data/trees/meningitis.js');
            return { nodes: m.MENINGITIS_NODES, entryNodeId: 'mening-start', categoryId: 'infectious-disease', moduleLabels: m.MENINGITIS_MODULE_LABELS, citations: m.MENINGITIS_CITATIONS, criticalActions: m.MENINGITIS_CRITICAL_ACTIONS };
        },
        'delirium': async () => {
            const m = await import('../data/trees/delirium.js');
            return { nodes: m.DELIRIUM_NODES, entryNodeId: 'delirium-start', categoryId: 'neurology', moduleLabels: m.DELIRIUM_MODULE_LABELS, citations: m.DELIRIUM_CITATIONS, criticalActions: m.DELIRIUM_CRITICAL_ACTIONS };
        },
        'organic-vs-psych': async () => {
            const m = await import('../data/trees/organic-vs-psych.js');
            return { nodes: m.ORGANIC_PSYCH_NODES, entryNodeId: 'ovp-start', categoryId: 'neurology', moduleLabels: m.ORGANIC_PSYCH_MODULE_LABELS, citations: m.ORGANIC_PSYCH_CITATIONS, criticalActions: m.ORGANIC_PSYCH_CRITICAL_ACTIONS };
        },
        'anaphylaxis': async () => {
            const m = await import('../data/trees/anaphylaxis.js');
            return { nodes: m.ANAPHYLAXIS_NODES, entryNodeId: 'anaph-start', categoryId: 'emergency-medicine', moduleLabels: m.ANAPHYLAXIS_MODULE_LABELS, citations: m.ANAPHYLAXIS_CITATIONS, criticalActions: m.ANAPHYLAXIS_CRITICAL_ACTIONS };
        },
        'angioedema': async () => {
            const m = await import('../data/trees/angioedema.js');
            return { nodes: m.ANGIOEDEMA_NODES, entryNodeId: 'angio-start', categoryId: 'emergency-medicine', moduleLabels: m.ANGIOEDEMA_MODULE_LABELS, citations: m.ANGIOEDEMA_CITATIONS, criticalActions: m.ANGIOEDEMA_CRITICAL_ACTIONS };
        },
        'pnes': async () => {
            const m = await import('../data/trees/pnes.js');
            return { nodes: m.PNES_NODES, entryNodeId: 'pnes-start', categoryId: 'emergency-medicine', moduleLabels: m.PNES_MODULE_LABELS, citations: m.PNES_CITATIONS, criticalActions: m.PNES_CRITICAL_ACTIONS };
        },
        'amaurosis-fugax': async () => {
            const m = await import('../data/trees/amaurosis-fugax.js');
            return { nodes: m.AMAUROSIS_FUGAX_NODES, entryNodeId: 'af-start', categoryId: 'ophthalmology', moduleLabels: m.AMAUROSIS_FUGAX_MODULE_LABELS, citations: m.AMAUROSIS_FUGAX_CITATIONS, criticalActions: m.AMAUROSIS_FUGAX_CRITICAL_ACTIONS };
        },
        'brue': async () => {
            const m = await import('../data/trees/brue.js');
            return { nodes: m.BRUE_NODES, entryNodeId: 'brue-start', categoryId: 'pediatrics', moduleLabels: m.BRUE_MODULE_LABELS, citations: m.BRUE_CITATIONS, criticalActions: m.BRUE_CRITICAL_ACTIONS };
        },
        'iih': async () => {
            const m = await import('../data/trees/iih.js');
            return { nodes: m.IIH_NODES, entryNodeId: 'iih-start', categoryId: 'neurology', moduleLabels: m.IIH_MODULE_LABELS, citations: m.IIH_CITATIONS, criticalActions: m.IIH_CRITICAL_ACTIONS };
        },
        'fuo': async () => {
            const m = await import('../data/trees/fuo.js');
            return { nodes: m.FUO_NODES, entryNodeId: 'fuo-start', categoryId: 'infectious-disease', moduleLabels: m.FUO_MODULE_LABELS, citations: m.FUO_CITATIONS, criticalActions: m.FUO_CRITICAL_ACTIONS };
        },
        'sickle-cell': async () => {
            const m = await import('../data/trees/sickle-cell.js');
            return { nodes: m.SICKLE_CELL_NODES, entryNodeId: 'scd-start', categoryId: 'heme-onc', moduleLabels: m.SICKLE_CELL_MODULE_LABELS, citations: m.SICKLE_CELL_CITATIONS, criticalActions: m.SICKLE_CELL_CRITICAL_ACTIONS };
        },
        'hemophilia': async () => {
            const m = await import('../data/trees/hemophilia.js');
            return { nodes: m.HEMOPHILIA_NODES, entryNodeId: 'hemo-start', categoryId: 'heme-onc', moduleLabels: m.HEMOPHILIA_MODULE_LABELS, citations: m.HEMOPHILIA_CITATIONS, criticalActions: m.HEMOPHILIA_CRITICAL_ACTIONS };
        },
        'anticoag-reversal': async () => {
            const m = await import('../data/trees/anticoag-reversal.js');
            return { nodes: m.ANTICOAG_REVERSAL_NODES, entryNodeId: 'acr-start', categoryId: 'heme-onc', moduleLabels: m.ANTICOAG_REVERSAL_MODULE_LABELS, citations: m.ANTICOAG_REVERSAL_CITATIONS, criticalActions: m.ANTICOAG_REVERSAL_CRITICAL_ACTIONS };
        },
        'tca-toxidrome': async () => {
            const m = await import('../data/trees/tca-toxidrome.js');
            return { nodes: m.TCA_TOXIDROME_NODES, entryNodeId: 'tca-start', categoryId: 'toxicology', moduleLabels: m.TCA_TOXIDROME_MODULE_LABELS, citations: m.TCA_TOXIDROME_CITATIONS, criticalActions: m.TCA_TOXIDROME_CRITICAL_ACTIONS };
        },
        'salicylate': async () => {
            const m = await import('../data/trees/salicylate.js');
            return { nodes: m.SALICYLATE_NODES, entryNodeId: 'sal-start', categoryId: 'toxicology', moduleLabels: m.SALICYLATE_MODULE_LABELS, citations: m.SALICYLATE_CITATIONS, criticalActions: m.SALICYLATE_CRITICAL_ACTIONS };
        },
        'lithium-toxicity': async () => {
            const m = await import('../data/trees/lithium-toxicity.js');
            return { nodes: m.LITHIUM_TOXICITY_NODES, entryNodeId: 'lith-start', categoryId: 'toxicology', moduleLabels: m.LITHIUM_TOXICITY_MODULE_LABELS, citations: m.LITHIUM_TOXICITY_CITATIONS, criticalActions: m.LITHIUM_TOXICITY_CRITICAL_ACTIONS };
        },
        'acetaminophen': async () => {
            const m = await import('../data/trees/acetaminophen.js');
            return { nodes: m.ACETAMINOPHEN_OD_NODES, entryNodeId: 'apap-start', categoryId: 'toxicology', moduleLabels: m.ACETAMINOPHEN_OD_MODULE_LABELS, citations: m.ACETAMINOPHEN_OD_CITATIONS, criticalActions: m.ACETAMINOPHEN_OD_CRITICAL_ACTIONS };
        },
        'dka': async () => {
            const m = await import('../data/trees/dka.js');
            return { nodes: m.DKA_NODES, entryNodeId: 'dka-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.DKA_MODULE_LABELS, citations: m.DKA_CITATIONS, criticalActions: m.DKA_CRITICAL_ACTIONS };
        },
        'diabetes-management': async () => {
            const m = await import('../data/trees/diabetes-management.js');
            return { nodes: m.DIABETES_MANAGEMENT_NODES, entryNodeId: 'dm-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.DIABETES_MANAGEMENT_MODULE_LABELS, citations: m.DIABETES_MANAGEMENT_CITATIONS, criticalActions: m.DIABETES_MANAGEMENT_CRITICAL_ACTIONS };
        },
        'hypertensive-emergency-adult': async () => {
            const m = await import('../data/trees/hypertensive-emergency-adult.js');
            return { nodes: m.HTNE_NODES, entryNodeId: 'hypertensive-emergency-adult-start', categoryId: 'cardiology', moduleLabels: m.HTNE_MODULE_LABELS, citations: m.HTNE_CITATIONS, criticalActions: m.HTNE_CRITICAL_ACTIONS };
        },
        'ards': async () => {
            const m = await import('../data/trees/ards.js');
            return { nodes: m.ARDS_NODES, entryNodeId: 'ards-start', categoryId: 'critical-care', moduleLabels: m.ARDS_MODULE_LABELS, citations: m.ARDS_CITATIONS, criticalActions: m.ARDS_CRITICAL_ACTIONS };
        },
        'blunt-chest-trauma': async () => {
            const m = await import('../data/trees/blunt-chest-trauma.js');
            return { nodes: m.BCT_NODES, entryNodeId: 'blunt-chest-trauma-start', categoryId: 'trauma-surg', moduleLabels: m.BCT_MODULE_LABELS, citations: m.BCT_CITATIONS, criticalActions: m.BCT_CRITICAL_ACTIONS };
        },
        'bowel-obstruction-volvulus': async () => {
            const m = await import('../data/trees/bowel-obstruction-volvulus.js');
            return { nodes: m.SBOV_NODES, entryNodeId: 'bowel-obstruction-volvulus-start', categoryId: 'gastroenterology', moduleLabels: m.SBOV_MODULE_LABELS, citations: m.SBOV_CITATIONS, criticalActions: m.SBOV_CRITICAL_ACTIONS };
        },
        'scad-vasospasm': async () => {
            const m = await import('../data/trees/scad-vasospasm.js');
            return { nodes: m.SCADV_NODES, entryNodeId: 'scad-vasospasm-start', categoryId: 'cardiology', moduleLabels: m.SCADV_MODULE_LABELS, citations: m.SCADV_CITATIONS, criticalActions: m.SCADV_CRITICAL_ACTIONS };
        },
        'hyperglycemia-ed': async () => {
            const m = await import('../data/trees/hyperglycemia-ed.js');
            return { nodes: m.HYPERGLYCEMIA_ED_NODES, entryNodeId: 'hg-start', categoryId: 'emergency-medicine', moduleLabels: m.HYPERGLYCEMIA_ED_MODULE_LABELS, citations: m.HYPERGLYCEMIA_ED_CITATIONS, criticalActions: m.HYPERGLYCEMIA_ED_CRITICAL_ACTIONS };
        },
        'hypertension': async () => {
            const m = await import('../data/trees/hypertension.js');
            return { nodes: m.HYPERTENSION_NODES, entryNodeId: 'htn-start', categoryId: 'emergency-medicine', moduleLabels: m.HYPERTENSION_MODULE_LABELS, citations: m.HYPERTENSION_CITATIONS, criticalActions: m.HYPERTENSION_CRITICAL_ACTIONS };
        },
        'hypoglycemia': async () => {
            const m = await import('../data/trees/hypoglycemia.js');
            return { nodes: m.HYPOGLYCEMIA_NODES, entryNodeId: 'hypoglycemia-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.HYPOGLYCEMIA_MODULE_LABELS, citations: m.HYPOGLYCEMIA_CITATIONS, criticalActions: m.HYPOGLYCEMIA_CRITICAL_ACTIONS };
        },
        'sepsis': async () => {
            const m = await import('../data/trees/sepsis.js');
            return { nodes: m.SEPSIS_NODES, entryNodeId: 'sepsis-start', categoryId: 'infectious-disease', moduleLabels: m.SEPSIS_MODULE_LABELS, citations: m.SEPSIS_CITATIONS, criticalActions: m.SEPSIS_CRITICAL_ACTIONS };
        },
        'necrotizing-fasciitis': async () => {
            const m = await import('../data/trees/necrotizing-fasciitis.js');
            return { nodes: m.NECROTIZING_FASCIITIS_NODES, entryNodeId: 'nf-start', categoryId: 'infectious-disease', moduleLabels: m.NECROTIZING_FASCIITIS_MODULE_LABELS, citations: m.NECROTIZING_FASCIITIS_CITATIONS, criticalActions: m.NECROTIZING_FASCIITIS_CRITICAL_ACTIONS };
        },
        'staph-tss': async () => {
            const m = await import('../data/trees/staph-tss.js');
            return { nodes: m.STAPH_TSS_NODES, entryNodeId: 'staph-tss-start', categoryId: 'infectious-disease', moduleLabels: m.STAPH_TSS_MODULE_LABELS, citations: m.STAPH_TSS_CITATIONS, criticalActions: m.STAPH_TSS_CRITICAL_ACTIONS };
        },
        'tuberculosis': async () => {
            const m = await import('../data/trees/tuberculosis.js');
            return { nodes: m.TUBERCULOSIS_NODES, entryNodeId: 'tb-start', categoryId: 'infectious-disease', moduleLabels: m.TUBERCULOSIS_MODULE_LABELS, citations: m.TUBERCULOSIS_CITATIONS, criticalActions: m.TUBERCULOSIS_CRITICAL_ACTIONS };
        },
        'combative-patient': async () => {
            const m = await import('../data/trees/combative-patient.js');
            return { nodes: m.COMBATIVE_PATIENT_NODES, entryNodeId: 'comb-start', categoryId: 'emergency-medicine', moduleLabels: m.COMBATIVE_PATIENT_MODULE_LABELS, citations: m.COMBATIVE_PATIENT_CITATIONS, criticalActions: m.COMBATIVE_PATIENT_CRITICAL_ACTIONS };
        },
        'chf-exacerbation': async () => {
            const m = await import('../data/trees/chf-exacerbation.js');
            return { nodes: m.CHF_EXACERBATION_NODES, entryNodeId: 'chf-start', categoryId: 'cardiology', moduleLabels: m.CHF_EXACERBATION_MODULE_LABELS, citations: m.CHF_EXACERBATION_CITATIONS, criticalActions: m.CHF_EXACERBATION_CRITICAL_ACTIONS };
        },
        'migraine': async () => {
            const m = await import('../data/trees/migraine.js');
            return { nodes: m.MIGRAINE_NODES, entryNodeId: 'migraine-start', categoryId: 'neurology', moduleLabels: m.MIGRAINE_MODULE_LABELS, citations: m.MIGRAINE_CITATIONS, criticalActions: m.MIGRAINE_CRITICAL_ACTIONS };
        },
        'vertigo': async () => {
            const m = await import('../data/trees/vertigo.js');
            return { nodes: m.VERTIGO_NODES, entryNodeId: 'vert-start', categoryId: 'neurology', moduleLabels: m.VERTIGO_MODULE_LABELS, citations: m.VERTIGO_CITATIONS, criticalActions: m.VERTIGO_CRITICAL_ACTIONS };
        },
        'snake-envenomation': async () => {
            const m = await import('../data/trees/snake-envenomation.js');
            return { nodes: m.SNAKE_ENVENOMATION_NODES, entryNodeId: 'snake-start', categoryId: 'emergency-medicine', moduleLabels: m.SNAKE_ENVENOMATION_MODULE_LABELS, citations: m.SNAKE_ENVENOMATION_CITATIONS, criticalActions: m.SNAKE_ENVENOMATION_CRITICAL_ACTIONS };
        },
        'aacg': async () => {
            const m = await import('../data/trees/aacg.js');
            return { nodes: m.AACG_NODES, entryNodeId: 'aacg-start', categoryId: 'ophthalmology', moduleLabels: m.AACG_MODULE_LABELS, citations: m.AACG_CITATIONS, criticalActions: m.AACG_CRITICAL_ACTIONS };
        },
        'anisocoria': async () => {
            const m = await import('../data/trees/anisocoria.js');
            return { nodes: m.ANISOCORIA_NODES, entryNodeId: 'anisocoria-start', categoryId: 'ophthalmology', moduleLabels: m.ANISOCORIA_MODULE_LABELS, citations: m.ANISOCORIA_CITATIONS, criticalActions: m.ANISOCORIA_CRITICAL_ACTIONS };
        },
        'chemical-burn': async () => {
            const m = await import('../data/trees/chemical-burn.js');
            return { nodes: m.CHEMICAL_BURN_NODES, entryNodeId: 'chemburn-start', categoryId: 'ophthalmology', moduleLabels: m.CHEMICAL_BURN_MODULE_LABELS, citations: m.CHEMICAL_BURN_CITATIONS, criticalActions: m.CHEMICAL_BURN_CRITICAL_ACTIONS };
        },
        'orbital-cellulitis': async () => {
            const m = await import('../data/trees/orbital-cellulitis.js');
            return { nodes: m.ORBITAL_CELLULITIS_NODES, entryNodeId: 'orbital-start', categoryId: 'ophthalmology', moduleLabels: m.ORBITAL_CELLULITIS_MODULE_LABELS, citations: m.ORBITAL_CELLULITIS_CITATIONS, criticalActions: m.ORBITAL_CELLULITIS_CRITICAL_ACTIONS };
        },
        'crao': async () => {
            const m = await import('../data/trees/crao.js');
            return { nodes: m.CRAO_NODES, entryNodeId: 'crao-start', categoryId: 'ophthalmology', moduleLabels: m.CRAO_MODULE_LABELS, citations: m.CRAO_CITATIONS, criticalActions: m.CRAO_CRITICAL_ACTIONS };
        },
        'globe-rupture': async () => {
            const m = await import('../data/trees/globe-rupture.js');
            return { nodes: m.GLOBE_RUPTURE_NODES, entryNodeId: 'globe-start', categoryId: 'ophthalmology', moduleLabels: m.GLOBE_RUPTURE_MODULE_LABELS, citations: m.GLOBE_RUPTURE_CITATIONS, criticalActions: m.GLOBE_RUPTURE_CRITICAL_ACTIONS };
        },
        'ocular-pocus': async () => {
            const m = await import('../data/trees/ocular-pocus.js');
            return { nodes: m.OCULAR_POCUS_NODES, entryNodeId: 'opocus-start', categoryId: 'ophthalmology', moduleLabels: m.OCULAR_POCUS_MODULE_LABELS, citations: m.OCULAR_POCUS_CITATIONS, criticalActions: m.OCULAR_POCUS_CRITICAL_ACTIONS };
        },
        'diplopia': async () => {
            const m = await import('../data/trees/diplopia.js');
            return { nodes: m.DIPLOPIA_NODES, entryNodeId: 'diplopia-start', categoryId: 'ophthalmology', moduleLabels: m.DIPLOPIA_MODULE_LABELS, citations: m.DIPLOPIA_CITATIONS, criticalActions: m.DIPLOPIA_CRITICAL_ACTIONS };
        },
        'corneal-fb-removal': async () => {
            const m = await import('../data/trees/corneal-fb-removal.js');
            return { nodes: m.CORNEAL_FB_REMOVAL_NODES, entryNodeId: 'cfb-start', categoryId: 'ophthalmology', moduleLabels: m.CORNEAL_FB_REMOVAL_MODULE_LABELS, citations: m.CORNEAL_FB_REMOVAL_CITATIONS, criticalActions: m.CORNEAL_FB_REMOVAL_CRITICAL_ACTIONS };
        },
        'pacemaker': async () => {
            const m = await import('../data/trees/pacemaker.js');
            return { nodes: m.PACEMAKER_NODES, entryNodeId: 'pm-start', categoryId: 'cardiology', moduleLabels: m.PACEMAKER_MODULE_LABELS, citations: m.PACEMAKER_CITATIONS, criticalActions: m.PACEMAKER_CRITICAL_ACTIONS };
        },
        'urinary-retention': async () => {
            const m = await import('../data/trees/urinary-retention.js');
            return { nodes: m.URINARY_RETENTION_NODES, entryNodeId: 'aur-start', categoryId: 'urology', moduleLabels: m.URINARY_RETENTION_MODULE_LABELS, citations: m.URINARY_RETENTION_CITATIONS, criticalActions: m.URINARY_RETENTION_CRITICAL_ACTIONS };
        },
        'caustic-ingestion': async () => {
            const m = await import('../data/trees/caustic-ingestion.js');
            return { nodes: m.CAUSTIC_INGESTION_NODES, entryNodeId: 'caustic-start', categoryId: 'toxicology', moduleLabels: m.CAUSTIC_INGESTION_MODULE_LABELS, citations: m.CAUSTIC_INGESTION_CITATIONS, criticalActions: m.CAUSTIC_INGESTION_CRITICAL_ACTIONS };
        },
        'epistaxis': async () => {
            const m = await import('../data/trees/epistaxis.js');
            return { nodes: m.EPISTAXIS_NODES, entryNodeId: 'epi-start', categoryId: 'ent', moduleLabels: m.EPISTAXIS_MODULE_LABELS, citations: m.EPISTAXIS_CITATIONS, criticalActions: m.EPISTAXIS_CRITICAL_ACTIONS };
        },
        'psychiatry-assessment': async () => {
            const m = await import('../data/trees/psychiatry-assessment.js');
            return { nodes: m.PSYCHIATRY_ASSESSMENT_NODES, entryNodeId: 'mse-start', categoryId: 'psychiatry', moduleLabels: m.PSYCHIATRY_ASSESSMENT_MODULE_LABELS, citations: m.PSYCHIATRY_ASSESSMENT_CITATIONS, criticalActions: m.PSYCHIATRY_ASSESSMENT_CRITICAL_ACTIONS };
        },
        'massive-transfusion': async () => {
            const m = await import('../data/trees/massive-transfusion.js');
            return { nodes: m.MASSIVE_TRANSFUSION_NODES, entryNodeId: 'mtp-start', categoryId: 'trauma-surg', moduleLabels: m.MASSIVE_TRANSFUSION_MODULE_LABELS, citations: m.MASSIVE_TRANSFUSION_CITATIONS, criticalActions: m.MASSIVE_TRANSFUSION_CRITICAL_ACTIONS };
        },
        'pelvic-fracture': async () => {
            const m = await import('../data/trees/pelvic-fracture.js');
            return { nodes: m.PELVIC_FRACTURE_NODES, entryNodeId: 'pelvic-start', categoryId: 'trauma-surg', moduleLabels: m.PELVIC_FRACTURE_MODULE_LABELS, citations: m.PELVIC_FRACTURE_CITATIONS, criticalActions: m.PELVIC_FRACTURE_CRITICAL_ACTIONS };
        },
        'serotonin-syndrome': async () => {
            const m = await import('../data/trees/serotonin-syndrome.js');
            return { nodes: m.SEROTONIN_SYNDROME_NODES, entryNodeId: 'ss-start', categoryId: 'toxicology', moduleLabels: m.SEROTONIN_SYNDROME_MODULE_LABELS, citations: m.SEROTONIN_SYNDROME_CITATIONS, criticalActions: m.SEROTONIN_SYNDROME_CRITICAL_ACTIONS };
        },
        'digoxin-toxicity': async () => {
            const m = await import('../data/trees/digoxin-toxicity.js');
            return { nodes: m.DIGOXIN_TOXICITY_NODES, entryNodeId: 'dig-start', categoryId: 'toxicology', moduleLabels: m.DIGOXIN_TOXICITY_MODULE_LABELS, citations: m.DIGOXIN_TOXICITY_CITATIONS, criticalActions: m.DIGOXIN_TOXICITY_CRITICAL_ACTIONS };
        },
        'beta-blocker-od': async () => {
            const m = await import('../data/trees/beta-blocker-od.js');
            return { nodes: m.BETA_BLOCKER_OD_NODES, entryNodeId: 'bb-start', categoryId: 'toxicology', moduleLabels: m.BETA_BLOCKER_OD_MODULE_LABELS, citations: m.BETA_BLOCKER_OD_CITATIONS, criticalActions: m.BETA_BLOCKER_OD_CRITICAL_ACTIONS };
        },
        'ccb-od': async () => {
            const m = await import('../data/trees/ccb-od.js');
            return { nodes: m.CCB_OD_NODES, entryNodeId: 'ccb-start', categoryId: 'toxicology', moduleLabels: m.CCB_OD_MODULE_LABELS, citations: m.CCB_OD_CITATIONS, criticalActions: m.CCB_OD_CRITICAL_ACTIONS };
        },
        'valproate-toxicity': async () => {
            const m = await import('../data/trees/valproate-toxicity.js');
            return { nodes: m.VALPROATE_TOXICITY_NODES, entryNodeId: 'vpa-start', categoryId: 'toxicology', moduleLabels: m.VALPROATE_TOXICITY_MODULE_LABELS, citations: m.VALPROATE_TOXICITY_CITATIONS, criticalActions: m.VALPROATE_TOXICITY_CRITICAL_ACTIONS };
        },
        'pulmonary-hypertension': async () => {
            const m = await import('../data/trees/pulmonary-hypertension.js');
            return { nodes: m.PULMONARY_HYPERTENSION_NODES, entryNodeId: 'ph-start', categoryId: 'critical-care', moduleLabels: m.PULMONARY_HYPERTENSION_MODULE_LABELS, citations: m.PULMONARY_HYPERTENSION_CITATIONS, criticalActions: m.PULMONARY_HYPERTENSION_CRITICAL_ACTIONS };
        },
        'autonomic-dysreflexia': async () => {
            const m = await import('../data/trees/autonomic-dysreflexia.js');
            return { nodes: m.AUTONOMIC_DYSREFLEXIA_NODES, entryNodeId: 'ad-start', categoryId: 'neurology', moduleLabels: m.AUTONOMIC_DYSREFLEXIA_MODULE_LABELS, citations: m.AUTONOMIC_DYSREFLEXIA_CITATIONS, criticalActions: m.AUTONOMIC_DYSREFLEXIA_CRITICAL_ACTIONS };
        },
        'fpies': async () => {
            const m = await import('../data/trees/fpies.js');
            return { nodes: m.FPIES_NODES, entryNodeId: 'fpies-start', categoryId: 'pediatrics', moduleLabels: m.FPIES_MODULE_LABELS, citations: m.FPIES_CITATIONS, criticalActions: m.FPIES_CRITICAL_ACTIONS };
        },
        'pyloric-stenosis': async () => {
            const m = await import('../data/trees/pyloric-stenosis.js');
            return { nodes: m.PYLORIC_STENOSIS_NODES, entryNodeId: 'ps-start', categoryId: 'pediatrics', moduleLabels: m.PYLORIC_STENOSIS_MODULE_LABELS, citations: m.PYLORIC_STENOSIS_CITATIONS, criticalActions: m.PYLORIC_STENOSIS_CRITICAL_ACTIONS };
        },
        'pituitary-emergencies': async () => {
            const m = await import('../data/trees/pituitary-emergencies.js');
            return { nodes: m.PITUITARY_EMERGENCIES_NODES, entryNodeId: 'pit-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.PITUITARY_EMERGENCIES_MODULE_LABELS, citations: m.PITUITARY_EMERGENCIES_CITATIONS, criticalActions: m.PITUITARY_EMERGENCIES_CRITICAL_ACTIONS };
        },
        'penile-emergencies': async () => {
            const m = await import('../data/trees/penile-emergencies.js');
            return { nodes: m.PENILE_EMERGENCIES_NODES, entryNodeId: 'pen-start', categoryId: 'urology', moduleLabels: m.PENILE_EMERGENCIES_MODULE_LABELS, citations: m.PENILE_EMERGENCIES_CITATIONS, criticalActions: m.PENILE_EMERGENCIES_CRITICAL_ACTIONS };
        },
        'facial-swelling-hub': async () => {
            const m = await import('../data/trees/facial-swelling-hub.js');
            return { nodes: m.FACIAL_SWELLING_HUB_NODES, entryNodeId: 'fs-start', categoryId: 'emergency-medicine', moduleLabels: m.FACIAL_SWELLING_HUB_MODULE_LABELS, citations: m.FACIAL_SWELLING_HUB_CITATIONS, criticalActions: m.FACIAL_SWELLING_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'mucormycosis': async () => {
            const m = await import('../data/trees/mucormycosis.js');
            return { nodes: m.MUCORMYCOSIS_NODES, entryNodeId: 'mucor-start', categoryId: 'infectious-disease', moduleLabels: m.MUCORMYCOSIS_MODULE_LABELS, citations: m.MUCORMYCOSIS_CITATIONS, criticalActions: m.MUCORMYCOSIS_CRITICAL_ACTIONS };
        },
        'sinusitis-complications': async () => {
            const m = await import('../data/trees/sinusitis-complications.js');
            return { nodes: m.SINUSITIS_COMPLICATIONS_NODES, entryNodeId: 'sinus-start', categoryId: 'ent', moduleLabels: m.SINUSITIS_COMPLICATIONS_MODULE_LABELS, citations: m.SINUSITIS_COMPLICATIONS_CITATIONS, criticalActions: m.SINUSITIS_COMPLICATIONS_CRITICAL_ACTIONS };
        },
        'facial-fractures': async () => {
            const m = await import('../data/trees/facial-fractures.js');
            return { nodes: m.FACIAL_FRACTURES_NODES, entryNodeId: 'ffx-start', categoryId: 'trauma-surg', moduleLabels: m.FACIAL_FRACTURES_MODULE_LABELS, citations: m.FACIAL_FRACTURES_CITATIONS, criticalActions: m.FACIAL_FRACTURES_CRITICAL_ACTIONS };
        },
        'odontogenic-infection': async () => {
            const m = await import('../data/trees/odontogenic-infection.js');
            return { nodes: m.ODONTOGENIC_INFECTION_NODES, entryNodeId: 'odi-start', categoryId: 'ent', moduleLabels: m.ODONTOGENIC_INFECTION_MODULE_LABELS, citations: m.ODONTOGENIC_INFECTION_CITATIONS, criticalActions: m.ODONTOGENIC_INFECTION_CRITICAL_ACTIONS };
        },
        'parotitis-mumps': async () => {
            const m = await import('../data/trees/parotitis-mumps.js');
            return { nodes: m.PAROTITIS_MUMPS_NODES, entryNodeId: 'paro-start', categoryId: 'ent', moduleLabels: m.PAROTITIS_MUMPS_MODULE_LABELS, citations: m.PAROTITIS_MUMPS_CITATIONS, criticalActions: m.PAROTITIS_MUMPS_CRITICAL_ACTIONS };
        },
        'compartment-syndrome': async () => {
            const m = await import('../data/trees/compartment-syndrome.js');
            return { nodes: m.COMPARTMENT_SYNDROME_NODES, entryNodeId: 'cs-start', categoryId: 'orthopedics', moduleLabels: m.COMPARTMENT_SYNDROME_MODULE_LABELS, citations: m.COMPARTMENT_SYNDROME_CITATIONS, criticalActions: m.COMPARTMENT_SYNDROME_CRITICAL_ACTIONS };
        },
        'bursitis': async () => {
            const m = await import('../data/trees/bursitis.js');
            return { nodes: m.BURSITIS_NODES, entryNodeId: 'bur-start', categoryId: 'orthopedics', moduleLabels: m.BURSITIS_MODULE_LABELS, citations: m.BURSITIS_CITATIONS, criticalActions: m.BURSITIS_CRITICAL_ACTIONS };
        },
        'head-trauma': async () => {
            const m = await import('../data/trees/head-trauma.js');
            return { nodes: m.HEAD_TRAUMA_NODES, entryNodeId: 'ht-start', categoryId: 'trauma-surg', moduleLabels: m.HEAD_TRAUMA_MODULE_LABELS, citations: m.HEAD_TRAUMA_CITATIONS, criticalActions: m.HEAD_TRAUMA_CRITICAL_ACTIONS };
        },
        'isoniazid-toxicity': async () => {
            const m = await import('../data/trees/isoniazid-toxicity.js');
            return { nodes: m.ISONIAZID_TOXICITY_NODES, entryNodeId: 'inh-start', categoryId: 'toxicology', moduleLabels: m.ISONIAZID_TOXICITY_MODULE_LABELS, citations: m.ISONIAZID_TOXICITY_CITATIONS, criticalActions: m.ISONIAZID_TOXICITY_CRITICAL_ACTIONS };
        },
        'iron-od': async () => {
            const m = await import('../data/trees/iron-od.js');
            return { nodes: m.IRON_OD_NODES, entryNodeId: 'iron-start', categoryId: 'toxicology', moduleLabels: m.IRON_OD_MODULE_LABELS, citations: m.IRON_OD_CITATIONS, criticalActions: m.IRON_OD_CRITICAL_ACTIONS };
        },
        'co-toxicity': async () => {
            const m = await import('../data/trees/co-toxicity.js');
            return { nodes: m.CO_TOXICITY_NODES, entryNodeId: 'co-start', categoryId: 'toxicology', moduleLabels: m.CO_TOXICITY_MODULE_LABELS, citations: m.CO_TOXICITY_CITATIONS, criticalActions: m.CO_TOXICITY_CRITICAL_ACTIONS };
        },
        'toxic-alcohols': async () => {
            const m = await import('../data/trees/toxic-alcohols.js');
            return { nodes: m.TOXIC_ALCOHOLS_NODES, entryNodeId: 'tox-alc-start', categoryId: 'toxicology', moduleLabels: m.TOXIC_ALCOHOLS_MODULE_LABELS, citations: m.TOXIC_ALCOHOLS_CITATIONS, criticalActions: m.TOXIC_ALCOHOLS_CRITICAL_ACTIONS };
        },
        'guillain-barre': async () => {
            const m = await import('../data/trees/guillain-barre.js');
            return { nodes: m.GUILLAIN_BARRE_NODES, entryNodeId: 'gbs-start', categoryId: 'neurology', moduleLabels: m.GUILLAIN_BARRE_MODULE_LABELS, citations: m.GUILLAIN_BARRE_CITATIONS, criticalActions: m.GUILLAIN_BARRE_CRITICAL_ACTIONS };
        },
        'myasthenia-gravis': async () => {
            const m = await import('../data/trees/myasthenia-gravis.js');
            return { nodes: m.MYASTHENIA_GRAVIS_NODES, entryNodeId: 'mg-start', categoryId: 'neurology', moduleLabels: m.MYASTHENIA_GRAVIS_MODULE_LABELS, citations: m.MYASTHENIA_GRAVIS_CITATIONS, criticalActions: m.MYASTHENIA_GRAVIS_CRITICAL_ACTIONS };
        },
        'transverse-myelitis': async () => {
            const m = await import('../data/trees/transverse-myelitis.js');
            return { nodes: m.TRANSVERSE_MYELITIS_NODES, entryNodeId: 'tm-start', categoryId: 'neurology', moduleLabels: m.TRANSVERSE_MYELITIS_MODULE_LABELS, citations: m.TRANSVERSE_MYELITIS_CITATIONS, criticalActions: m.TRANSVERSE_MYELITIS_CRITICAL_ACTIONS };
        },
        'tick-paralysis': async () => {
            const m = await import('../data/trees/tick-paralysis.js');
            return { nodes: m.TICK_PARALYSIS_NODES, entryNodeId: 'tp-start', categoryId: 'neurology', moduleLabels: m.TICK_PARALYSIS_MODULE_LABELS, citations: m.TICK_PARALYSIS_CITATIONS, criticalActions: m.TICK_PARALYSIS_CRITICAL_ACTIONS };
        },
        'lambert-eaton': async () => {
            const m = await import('../data/trees/lambert-eaton.js');
            return { nodes: m.LAMBERT_EATON_NODES, entryNodeId: 'lems-start', categoryId: 'heme-onc', moduleLabels: m.LAMBERT_EATON_MODULE_LABELS, citations: m.LAMBERT_EATON_CITATIONS, criticalActions: m.LAMBERT_EATON_CRITICAL_ACTIONS };
        },
        'b12-deficiency': async () => {
            const m = await import('../data/trees/b12-deficiency.js');
            return { nodes: m.B12_DEFICIENCY_NODES, entryNodeId: 'b12-start', categoryId: 'neurology', moduleLabels: m.B12_DEFICIENCY_MODULE_LABELS, citations: m.B12_DEFICIENCY_CITATIONS, criticalActions: m.B12_DEFICIENCY_CRITICAL_ACTIONS };
        },
        'parkinson-ed': async () => {
            const m = await import('../data/trees/parkinson-ed.js');
            return { nodes: m.PARKINSON_ED_NODES, entryNodeId: 'pd-start', categoryId: 'neurology', moduleLabels: m.PARKINSON_ED_MODULE_LABELS, citations: m.PARKINSON_ED_CITATIONS, criticalActions: m.PARKINSON_ED_CRITICAL_ACTIONS };
        },
        'botulism': async () => {
            const m = await import('../data/trees/botulism.js');
            return { nodes: m.BOTULISM_NODES, entryNodeId: 'bot-start', categoryId: 'neurology', moduleLabels: m.BOTULISM_MODULE_LABELS, citations: m.BOTULISM_CITATIONS, criticalActions: m.BOTULISM_CRITICAL_ACTIONS };
        },
        'ecmo': async () => {
            const m = await import('../data/trees/ecmo.js');
            return { nodes: m.ECMO_NODES, entryNodeId: 'ecmo-start', categoryId: 'critical-care', moduleLabels: m.ECMO_MODULE_LABELS, citations: m.ECMO_CITATIONS, criticalActions: m.ECMO_CRITICAL_ACTIONS };
        },
        'push-dose-pressors': async () => {
            const m = await import('../data/trees/push-dose-pressors.js');
            return { nodes: m.PUSH_DOSE_PRESSORS_NODES, entryNodeId: 'pdp-start', categoryId: 'pharmacist', moduleLabels: m.PUSH_DOSE_PRESSORS_MODULE_LABELS, citations: m.PUSH_DOSE_PRESSORS_CITATIONS, criticalActions: m.PUSH_DOSE_PRESSORS_CRITICAL_ACTIONS };
        },
        'dexmedetomidine': async () => {
            const m = await import('../data/trees/dexmedetomidine.js');
            return { nodes: m.DEXMEDETOMIDINE_NODES, entryNodeId: 'dex-start', categoryId: 'pharmacist', moduleLabels: m.DEXMEDETOMIDINE_MODULE_LABELS, citations: m.DEXMEDETOMIDINE_CITATIONS, criticalActions: m.DEXMEDETOMIDINE_CRITICAL_ACTIONS };
        },
        'sedation-options': async () => {
            const m = await import('../data/trees/sedation-options.js');
            return { nodes: m.SEDATION_OPTIONS_NODES, entryNodeId: 'sedopt-start', categoryId: 'pharmacist', moduleLabels: m.SEDATION_OPTIONS_MODULE_LABELS, citations: m.SEDATION_OPTIONS_CITATIONS, criticalActions: m.SEDATION_OPTIONS_CRITICAL_ACTIONS };
        },
        'aortic-aneurysm': async () => {
            const m = await import('../data/trees/aortic-aneurysm.js');
            return { nodes: m.AORTIC_ANEURYSM_NODES, entryNodeId: 'aortic-start', categoryId: 'cardiology', moduleLabels: m.AORTIC_ANEURYSM_MODULE_LABELS, citations: m.AORTIC_ANEURYSM_CITATIONS, criticalActions: m.AORTIC_ANEURYSM_CRITICAL_ACTIONS };
        },
        'measles': async () => {
            const m = await import('../data/trees/measles.js');
            return { nodes: m.MEASLES_NODES, entryNodeId: 'measles-start', categoryId: 'infectious-disease', moduleLabels: m.MEASLES_MODULE_LABELS, citations: m.MEASLES_CITATIONS, criticalActions: m.MEASLES_CRITICAL_ACTIONS };
        },
        'trach-emergency': async () => {
            const m = await import('../data/trees/trach-emergency.js');
            return { nodes: m.TRACH_EMERGENCY_NODES, entryNodeId: 'trach-start', categoryId: 'ent', moduleLabels: m.TRACH_EMERGENCY_MODULE_LABELS, citations: m.TRACH_EMERGENCY_CITATIONS, criticalActions: m.TRACH_EMERGENCY_CRITICAL_ACTIONS };
        },
        'methemoglobinemia': async () => {
            const m = await import('../data/trees/methemoglobinemia.js');
            return { nodes: m.METHEMOGLOBINEMIA_NODES, entryNodeId: 'methb-start', categoryId: 'toxicology', moduleLabels: m.METHEMOGLOBINEMIA_MODULE_LABELS, citations: m.METHEMOGLOBINEMIA_CITATIONS, criticalActions: m.METHEMOGLOBINEMIA_CRITICAL_ACTIONS };
        },
        'extensor-tendon': async () => {
            const m = await import('../data/trees/extensor-tendon.js');
            return { nodes: m.EXTENSOR_TENDON_NODES, entryNodeId: 'ext-start', categoryId: 'procedures', moduleLabels: m.EXTENSOR_TENDON_MODULE_LABELS, citations: m.EXTENSOR_TENDON_CITATIONS, criticalActions: m.EXTENSOR_TENDON_CRITICAL_ACTIONS };
        },
        'deep-neck-infection': async () => {
            const m = await import('../data/trees/deep-neck-infection.js');
            return { nodes: m.DEEP_NECK_INFECTION_NODES, entryNodeId: 'dni-start', categoryId: 'ent', moduleLabels: m.DEEP_NECK_INFECTION_MODULE_LABELS, citations: m.DEEP_NECK_INFECTION_CITATIONS, criticalActions: m.DEEP_NECK_INFECTION_CRITICAL_ACTIONS };
        },
        'vp-shunt': async () => {
            const m = await import('../data/trees/vp-shunt.js');
            return { nodes: m.VP_SHUNT_NODES, entryNodeId: 'vps-start', categoryId: 'neurology', moduleLabels: m.VP_SHUNT_MODULE_LABELS, citations: m.VP_SHUNT_CITATIONS, criticalActions: m.VP_SHUNT_CRITICAL_ACTIONS };
        },
        'peds-osteomyelitis': async () => {
            const m = await import('../data/trees/peds-osteomyelitis.js');
            return { nodes: m.PEDS_OSTEOMYELITIS_NODES, entryNodeId: 'osteo-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_OSTEOMYELITIS_MODULE_LABELS, citations: m.PEDS_OSTEOMYELITIS_CITATIONS, criticalActions: m.PEDS_OSTEOMYELITIS_CRITICAL_ACTIONS };
        },
        'peds-ssti': async () => {
            const m = await import('../data/trees/peds-ssti.js');
            return { nodes: m.PEDS_SSTI_NODES, entryNodeId: 'pssti-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_SSTI_MODULE_LABELS, citations: m.PEDS_SSTI_CITATIONS, criticalActions: m.PEDS_SSTI_CRITICAL_ACTIONS };
        },
        'copd-exacerbation': async () => {
            const m = await import('../data/trees/copd-exacerbation.js');
            return { nodes: m.COPD_EXACERBATION_NODES, entryNodeId: 'copd-start', categoryId: 'emergency-medicine', moduleLabels: m.COPD_EXACERBATION_MODULE_LABELS, citations: m.COPD_EXACERBATION_CITATIONS, criticalActions: m.COPD_EXACERBATION_CRITICAL_ACTIONS };
        },
        'septic-arthritis': async () => {
            const m = await import('../data/trees/septic-arthritis.js');
            return { nodes: m.SEPTIC_ARTHRITIS_NODES, entryNodeId: 'sa-start', categoryId: 'orthopedics', moduleLabels: m.SEPTIC_ARTHRITIS_MODULE_LABELS, citations: m.SEPTIC_ARTHRITIS_CITATIONS, criticalActions: m.SEPTIC_ARTHRITIS_CRITICAL_ACTIONS };
        },
        'hfnc': async () => {
            const m = await import('../data/trees/hfnc.js');
            return { nodes: m.HFNC_NODES, entryNodeId: 'hfnc-start', categoryId: 'critical-care', moduleLabels: m.HFNC_MODULE_LABELS, citations: m.HFNC_CITATIONS, criticalActions: m.HFNC_CRITICAL_ACTIONS };
        },
        'oxygen-delivery': async () => {
            const m = await import('../data/trees/oxygen-delivery.js');
            return { nodes: m.OXYGEN_DELIVERY_NODES, entryNodeId: 'o2-start', categoryId: 'critical-care', moduleLabels: m.OXYGEN_DELIVERY_MODULE_LABELS, citations: m.OXYGEN_DELIVERY_CITATIONS, criticalActions: m.OXYGEN_DELIVERY_CRITICAL_ACTIONS };
        },
        'peds-stec-hus': async () => {
            const m = await import('../data/trees/peds-stec-hus.js');
            return { nodes: m.PEDS_STEC_HUS_NODES, entryNodeId: 'stec-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_STEC_HUS_MODULE_LABELS, citations: m.PEDS_STEC_HUS_CITATIONS, criticalActions: m.PEDS_STEC_HUS_CRITICAL_ACTIONS };
        },
        'peds-hypertensive-emergency': async () => {
            const m = await import('../data/trees/peds-hypertensive-emergency.js');
            return { nodes: m.PEDS_HTN_EMERG_NODES, entryNodeId: 'phe-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_HTN_EMERG_MODULE_LABELS, citations: m.PEDS_HTN_EMERG_CITATIONS, criticalActions: m.PEDS_HTN_EMERG_CRITICAL_ACTIONS };
        },
        'peds-appendicitis': async () => {
            const m = await import('../data/trees/peds-appendicitis.js');
            return { nodes: m.PEDS_APPENDICITIS_NODES, entryNodeId: 'pa-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_APPENDICITIS_MODULE_LABELS, citations: m.PEDS_APPENDICITIS_CITATIONS, criticalActions: m.PEDS_APPENDICITIS_CRITICAL_ACTIONS };
        },
        'peds-electrolyte-emergencies': async () => {
            const m = await import('../data/trees/peds-electrolyte-emergencies.js');
            return { nodes: m.PEDS_ELECTROLYTE_NODES, entryNodeId: 'pee-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_ELECTROLYTE_MODULE_LABELS, citations: m.PEDS_ELECTROLYTE_CITATIONS, criticalActions: m.PEDS_ELECTROLYTE_CRITICAL_ACTIONS };
        },
        'nail-bed-injuries': async () => {
            const m = await import('../data/trees/nail-bed-injuries.js');
            return { nodes: m.NAIL_BED_INJURIES_NODES, entryNodeId: 'nail-start', categoryId: 'procedures', moduleLabels: m.NAIL_BED_INJURIES_MODULE_LABELS, citations: m.NAIL_BED_INJURIES_CITATIONS, criticalActions: m.NAIL_BED_INJURIES_CRITICAL_ACTIONS };
        },
        'dress-syndrome': async () => {
            const m = await import('../data/trees/dress-syndrome.js');
            return { nodes: m.DRESS_SYNDROME_NODES, entryNodeId: 'dress-start', categoryId: 'dermatology', moduleLabels: m.DRESS_SYNDROME_MODULE_LABELS, citations: m.DRESS_SYNDROME_CITATIONS, criticalActions: m.DRESS_SYNDROME_CRITICAL_ACTIONS };
        },
        'lyme-disease': async () => {
            const m = await import('../data/trees/lyme-disease.js');
            return { nodes: m.LYME_DISEASE_NODES, entryNodeId: 'lyme-start', categoryId: 'infectious-disease', moduleLabels: m.LYME_DISEASE_MODULE_LABELS, citations: m.LYME_DISEASE_CITATIONS, criticalActions: m.LYME_DISEASE_CRITICAL_ACTIONS };
        },
        'sudden-hearing-loss': async () => {
            const m = await import('../data/trees/sudden-hearing-loss.js');
            return { nodes: m.HEARING_LOSS_NODES, entryNodeId: 'sudden-hearing-loss-start', categoryId: 'ent', moduleLabels: m.HEARING_LOSS_MODULE_LABELS, citations: m.HEARING_LOSS_CITATIONS, criticalActions: m.HEARING_LOSS_CRITICAL_ACTIONS };
        },
        'etco2': async () => {
            const m = await import('../data/trees/etco2.js');
            return { nodes: m.ETCO2_NODES, entryNodeId: 'etco2-start', categoryId: 'critical-care', moduleLabels: m.ETCO2_MODULE_LABELS, citations: m.ETCO2_CITATIONS, criticalActions: m.ETCO2_CRITICAL_ACTIONS };
        },
        'atls': async () => {
            const m = await import('../data/trees/atls.js');
            return { nodes: m.ATLS_NODES, entryNodeId: 'atls-start', categoryId: 'trauma-surg', moduleLabels: m.ATLS_MODULE_LABELS, citations: m.ATLS_CITATIONS, criticalActions: m.ATLS_CRITICAL_ACTIONS };
        },
        'placental-disorders': async () => {
            const m = await import('../data/trees/placental-disorders.js');
            return { nodes: m.PLACENTAL_DISORDERS_NODES, entryNodeId: 'plac-start', categoryId: 'ob-gyn', moduleLabels: m.PLACENTAL_DISORDERS_MODULE_LABELS, citations: m.PLACENTAL_DISORDERS_CITATIONS, criticalActions: m.PLACENTAL_DISORDERS_CRITICAL_ACTIONS };
        },
        'molar-pregnancy': async () => {
            const m = await import('../data/trees/molar-pregnancy.js');
            return { nodes: m.MOLAR_PREGNANCY_NODES, entryNodeId: 'molar-start', categoryId: 'ob-gyn', moduleLabels: m.MOLAR_PREGNANCY_MODULE_LABELS, citations: m.MOLAR_PREGNANCY_CITATIONS, criticalActions: m.MOLAR_PREGNANCY_CRITICAL_ACTIONS };
        },
        'ivf': async () => {
            const m = await import('../data/trees/ivf.js');
            return { nodes: m.IVF_NODES, entryNodeId: 'ivf-start', categoryId: 'ob-gyn', moduleLabels: m.IVF_MODULE_LABELS, citations: m.IVF_CITATIONS, criticalActions: m.IVF_CRITICAL_ACTIONS };
        },
        'hypertrophic-cardiomyopathy': async () => {
            const m = await import('../data/trees/hypertrophic-cardiomyopathy.js');
            return { nodes: m.HCM_NODES, entryNodeId: 'hcm-start', categoryId: 'cardiology', moduleLabels: m.HCM_MODULE_LABELS, citations: m.HCM_CITATIONS, criticalActions: m.HCM_CRITICAL_ACTIONS };
        },
        'drug-packer-stuffer': async () => {
            const m = await import('../data/trees/drug-packer-stuffer.js');
            return { nodes: m.DRUG_PACKER_STUFFER_NODES, entryNodeId: 'drug-packer-stuffer-start', categoryId: 'emergency-medicine', moduleLabels: m.DRUG_PACKER_STUFFER_MODULE_LABELS, citations: m.DRUG_PACKER_STUFFER_CITATIONS, criticalActions: m.DRUG_PACKER_STUFFER_CRITICAL_ACTIONS };
        },
        'maoi-tyramine': async () => {
            const m = await import('../data/trees/maoi-tyramine.js');
            return { nodes: m.MAOI_TYRAMINE_NODES, entryNodeId: 'maoi-tyramine-start', categoryId: 'toxicology', moduleLabels: m.MAOI_TYRAMINE_MODULE_LABELS, citations: m.MAOI_TYRAMINE_CITATIONS, criticalActions: m.MAOI_TYRAMINE_CRITICAL_ACTIONS };
        },
        'high-pressure-injection': async () => {
            const m = await import('../data/trees/high-pressure-injection.js');
            return { nodes: m.HIGH_PRESSURE_INJECTION_NODES, entryNodeId: 'high-pressure-injection-start', categoryId: 'orthopedics', moduleLabels: m.HIGH_PRESSURE_INJECTION_MODULE_LABELS, citations: m.HIGH_PRESSURE_INJECTION_CITATIONS, criticalActions: m.HIGH_PRESSURE_INJECTION_CRITICAL_ACTIONS };
        },
        'alpha-gal-syndrome': async () => {
            const m = await import('../data/trees/alpha-gal-syndrome.js');
            return { nodes: m.ALPHA_GAL_SYNDROME_NODES, entryNodeId: 'alpha-gal-syndrome-start', categoryId: 'emergency-medicine', moduleLabels: m.ALPHA_GAL_SYNDROME_MODULE_LABELS, citations: m.ALPHA_GAL_SYNDROME_CITATIONS, criticalActions: m.ALPHA_GAL_SYNDROME_CRITICAL_ACTIONS };
        },
        'psychogenic-polydipsia': async () => {
            const m = await import('../data/trees/psychogenic-polydipsia.js');
            return { nodes: m.PSYCHOGENIC_POLYDIPSIA_NODES, entryNodeId: 'psychogenic-polydipsia-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.PSYCHOGENIC_POLYDIPSIA_MODULE_LABELS, citations: m.PSYCHOGENIC_POLYDIPSIA_CITATIONS, criticalActions: m.PSYCHOGENIC_POLYDIPSIA_CRITICAL_ACTIONS };
        },
        'hemorrhoids': async () => {
            const m = await import('../data/trees/hemorrhoids.js');
            return { nodes: m.HEMORRHOIDS_NODES, entryNodeId: 'hemorrhoids-start', categoryId: 'trauma-surg', moduleLabels: m.HEMORRHOIDS_MODULE_LABELS, citations: m.HEMORRHOIDS_CITATIONS, criticalActions: m.HEMORRHOIDS_CRITICAL_ACTIONS };
        },
        'acute-keratitis': async () => {
            const m = await import('../data/trees/acute-keratitis.js');
            return { nodes: m.ACUTE_KERATITIS_NODES, entryNodeId: 'acute-keratitis-start', categoryId: 'ophthalmology', moduleLabels: m.ACUTE_KERATITIS_MODULE_LABELS, citations: m.ACUTE_KERATITIS_CITATIONS, criticalActions: m.ACUTE_KERATITIS_CRITICAL_ACTIONS };
        },
        'primary-care-screening': async () => {
            const m = await import('../data/trees/primary-care-screening.js');
            return { nodes: m.PRIMARY_CARE_SCREENING_NODES, entryNodeId: 'pcs-start', categoryId: 'emergency-medicine', moduleLabels: m.PRIMARY_CARE_SCREENING_MODULE_LABELS, citations: m.PRIMARY_CARE_SCREENING_CITATIONS, criticalActions: m.PRIMARY_CARE_SCREENING_CRITICAL_ACTIONS };
        },
        'decompression-sickness': async () => {
            const m = await import('../data/trees/decompression-sickness.js');
            return { nodes: m.DECOMPRESSION_SICKNESS_NODES, entryNodeId: 'dcs-start', categoryId: 'emergency-medicine', moduleLabels: m.DECOMPRESSION_SICKNESS_MODULE_LABELS, citations: m.DECOMPRESSION_SICKNESS_CITATIONS, criticalActions: m.DECOMPRESSION_SICKNESS_CRITICAL_ACTIONS };
        },
        'eclampsia': async () => {
            const m = await import('../data/trees/eclampsia.js');
            return { nodes: m.ECLAMPSIA_NODES, entryNodeId: 'eclampsia-start', categoryId: 'ob-gyn', moduleLabels: m.ECLAMPSIA_MODULE_LABELS, citations: m.ECLAMPSIA_CITATIONS, criticalActions: m.ECLAMPSIA_CRITICAL_ACTIONS };
        },
        'htn-pregnancy': async () => {
            const m = await import('../data/trees/htn-pregnancy.js');
            return { nodes: m.HTN_PREGNANCY_NODES, entryNodeId: 'htnp-start', categoryId: 'ob-gyn', moduleLabels: m.HTN_PREGNANCY_MODULE_LABELS, citations: m.HTN_PREGNANCY_CITATIONS, criticalActions: m.HTN_PREGNANCY_CRITICAL_ACTIONS };
        },
        'aortic-dissection': async () => {
            const m = await import('../data/trees/aortic-dissection.js');
            return { nodes: m.AORTIC_DISSECTION_NODES, entryNodeId: 'dissect-start', categoryId: 'cardiology', moduleLabels: m.AORTIC_DISSECTION_MODULE_LABELS, citations: m.AORTIC_DISSECTION_CITATIONS, criticalActions: m.AORTIC_DISSECTION_CRITICAL_ACTIONS };
        },
        'intralipid': async () => {
            const m = await import('../data/trees/intralipid.js');
            return { nodes: m.INTRALIPID_NODES, entryNodeId: 'ile-start', categoryId: 'pharmacist', moduleLabels: m.INTRALIPID_MODULE_LABELS, citations: m.INTRALIPID_CITATIONS, criticalActions: m.INTRALIPID_CRITICAL_ACTIONS };
        },
        'rhabdomyolysis': async () => {
            const m = await import('../data/trees/rhabdomyolysis.js');
            return { nodes: m.RHABDOMYOLYSIS_NODES, entryNodeId: 'rhabdo-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.RHABDOMYOLYSIS_MODULE_LABELS, citations: m.RHABDOMYOLYSIS_CITATIONS, criticalActions: m.RHABDOMYOLYSIS_CRITICAL_ACTIONS };
        },
        'viral-myositis': async () => {
            const m = await import('../data/trees/viral-myositis.js');
            return { nodes: m.VIRAL_MYOSITIS_NODES, entryNodeId: 'vm-start', categoryId: 'pediatrics', moduleLabels: m.VIRAL_MYOSITIS_MODULE_LABELS, citations: m.VIRAL_MYOSITIS_CITATIONS, criticalActions: m.VIRAL_MYOSITIS_CRITICAL_ACTIONS };
        },
        'ed-methadone': async () => {
            const m = await import('../data/trees/ed-methadone.js');
            return { nodes: m.ED_METHADONE_NODES, entryNodeId: 'meth-start', categoryId: 'emergency-medicine', moduleLabels: m.ED_METHADONE_MODULE_LABELS, citations: m.ED_METHADONE_CITATIONS, criticalActions: m.ED_METHADONE_CRITICAL_ACTIONS };
        },
        'cvst': async () => {
            const m = await import('../data/trees/cvst.js');
            return { nodes: m.CVST_NODES, entryNodeId: 'cvst-start', categoryId: 'emergency-medicine', moduleLabels: m.CVST_MODULE_LABELS, citations: m.CVST_CITATIONS, criticalActions: m.CVST_CRITICAL_ACTIONS };
        },
        'shoulder-dislocation': async () => {
            const m = await import('../data/trees/shoulder-dislocation.js');
            return { nodes: m.SHOULDER_DISLOCATION_NODES, entryNodeId: 'shoulder-start', categoryId: 'orthopedics', moduleLabels: m.SHOULDER_DISLOCATION_MODULE_LABELS, citations: m.SHOULDER_DISLOCATION_CITATIONS, criticalActions: m.SHOULDER_DISLOCATION_CRITICAL_ACTIONS };
        },
        'wrist-injuries': async () => {
            const m = await import('../data/trees/wrist-injuries.js');
            return { nodes: m.WRIST_INJURIES_NODES, entryNodeId: 'wrist-start', categoryId: 'orthopedics', moduleLabels: m.WRIST_INJURIES_MODULE_LABELS, citations: m.WRIST_INJURIES_CITATIONS };
        },
        'fingertip-infections': async () => {
            const m = await import('../data/trees/fingertip-infections.js');
            return { nodes: m.FTI_NODES, entryNodeId: 'fti-start', categoryId: 'orthopedics', moduleLabels: m.FTI_MODULE_LABELS, citations: m.FTI_CITATIONS, criticalActions: m.FTI_CRITICAL_ACTIONS };
        },
        'peds-submersion': async () => {
            const m = await import('../data/trees/peds-submersion.js');
            return { nodes: m.PEDS_SUBMERSION_NODES, entryNodeId: 'submersion-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_SUBMERSION_MODULE_LABELS, citations: m.PEDS_SUBMERSION_CITATIONS, criticalActions: m.PEDS_SUBMERSION_CRITICAL_ACTIONS };
        },
        'brugada-syndrome': async () => {
            const m = await import('../data/trees/brugada-syndrome.js');
            return { nodes: m.BRUGADA_SYNDROME_NODES, entryNodeId: 'brugada-start', categoryId: 'cardiology', moduleLabels: m.BRUGADA_SYNDROME_MODULE_LABELS, citations: m.BRUGADA_SYNDROME_CITATIONS, criticalActions: m.BRUGADA_SYNDROME_CRITICAL_ACTIONS };
        },
        'pericarditis': async () => {
            const m = await import('../data/trees/pericarditis.js');
            return { nodes: m.PERICARDITIS_NODES, entryNodeId: 'pericarditis-start', categoryId: 'cardiology', moduleLabels: m.PERICARDITIS_MODULE_LABELS, citations: m.PERICARDITIS_CITATIONS, criticalActions: m.PERICARDITIS_CRITICAL_ACTIONS };
        },
        'myocarditis': async () => {
            const m = await import('../data/trees/myocarditis.js');
            return { nodes: m.MYOCARDITIS_NODES, entryNodeId: 'myocarditis-start', categoryId: 'cardiology', moduleLabels: m.MYOCARDITIS_MODULE_LABELS, citations: m.MYOCARDITIS_CITATIONS, criticalActions: m.MYOCARDITIS_CRITICAL_ACTIONS };
        },
        'typhoid-fever': async () => {
            const m = await import('../data/trees/typhoid-fever.js');
            return { nodes: m.TYPHOID_FEVER_NODES, entryNodeId: 'typhoid-start', categoryId: 'infectious-disease', moduleLabels: m.TYPHOID_FEVER_MODULE_LABELS, citations: m.TYPHOID_FEVER_CITATIONS, criticalActions: m.TYPHOID_FEVER_CRITICAL_ACTIONS };
        },
        'hd-emergencies': async () => {
            const m = await import('../data/trees/hd-emergencies.js');
            return { nodes: m.HD_EMERGENCIES_NODES, entryNodeId: 'hd-start', categoryId: 'critical-care', moduleLabels: m.HD_EMERGENCIES_MODULE_LABELS, citations: m.HD_EMERGENCIES_CITATIONS, criticalActions: m.HD_EMERGENCIES_CRITICAL_ACTIONS };
        },
        'marine-envenomation': async () => {
            const m = await import('../data/trees/marine-envenomation.js');
            return { nodes: m.MARINE_ENVENOMATION_NODES, entryNodeId: 'marine-start', categoryId: 'toxicology', moduleLabels: m.MARINE_ENVENOMATION_MODULE_LABELS, citations: m.MARINE_ENVENOMATION_CITATIONS, criticalActions: m.MARINE_ENVENOMATION_CRITICAL_ACTIONS };
        },
        'terrestrial-envenomation': async () => {
            const m = await import('../data/trees/terrestrial-envenomation.js');
            return { nodes: m.TERRESTRIAL_ENVENOMATION_NODES, entryNodeId: 'te-start', categoryId: 'toxicology', moduleLabels: m.TERRESTRIAL_ENVENOMATION_MODULE_LABELS, citations: m.TERRESTRIAL_ENVENOMATION_CITATIONS, criticalActions: m.TERRESTRIAL_ENVENOMATION_CRITICAL_ACTIONS };
        },
        'button-battery': async () => {
            const m = await import('../data/trees/button-battery.js');
            return { nodes: m.BUTTON_BATTERY_NODES, entryNodeId: 'battery-start', categoryId: 'pediatrics', moduleLabels: m.BUTTON_BATTERY_MODULE_LABELS, citations: m.BUTTON_BATTERY_CITATIONS, criticalActions: m.BUTTON_BATTERY_CRITICAL_ACTIONS };
        },
        'peds-foreign-body': async () => {
            const m = await import('../data/trees/peds-foreign-body.js');
            return { nodes: m.PEDS_FB_NODES, entryNodeId: 'peds-fb-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_FB_MODULE_LABELS, citations: m.PEDS_FB_CITATIONS, criticalActions: m.PEDS_FB_CRITICAL_ACTIONS };
        },
        'nat-screening': async () => {
            const m = await import('../data/trees/nat-screening.js');
            return { nodes: m.NAT_SCREENING_NODES, entryNodeId: 'nat-start', categoryId: 'pediatrics', moduleLabels: m.NAT_SCREENING_MODULE_LABELS, citations: m.NAT_SCREENING_CITATIONS, criticalActions: m.NAT_SCREENING_CRITICAL_ACTIONS };
        },
        'massive-hemoptysis': async () => {
            const m = await import('../data/trees/massive-hemoptysis.js');
            return { nodes: m.MASSIVE_HEMOPTYSIS_NODES, entryNodeId: 'hemo-start', categoryId: 'critical-care', moduleLabels: m.MASSIVE_HEMOPTYSIS_MODULE_LABELS, citations: m.MASSIVE_HEMOPTYSIS_CITATIONS, criticalActions: m.MASSIVE_HEMOPTYSIS_CRITICAL_ACTIONS };
        },
        'xylazine-toxicity': async () => {
            const m = await import('../data/trees/xylazine-toxicity.js');
            return { nodes: m.XYLAZINE_TOXICITY_NODES, entryNodeId: 'xyl-start', categoryId: 'toxicology', moduleLabels: m.XYLAZINE_TOXICITY_MODULE_LABELS, citations: m.XYLAZINE_TOXICITY_CITATIONS, criticalActions: m.XYLAZINE_TOXICITY_CRITICAL_ACTIONS };
        },
        'laryngeal-trauma': async () => {
            const m = await import('../data/trees/laryngeal-trauma.js');
            return { nodes: m.LARYNGEAL_TRAUMA_NODES, entryNodeId: 'larynx-start', categoryId: 'ent', moduleLabels: m.LARYNGEAL_TRAUMA_MODULE_LABELS, citations: m.LARYNGEAL_TRAUMA_CITATIONS, criticalActions: m.LARYNGEAL_TRAUMA_CRITICAL_ACTIONS };
        },
        'refractory-vfvt': async () => {
            const m = await import('../data/trees/refractory-vfvt.js');
            return { nodes: m.REFRACTORY_VFVT_NODES, entryNodeId: 'rvf-start', categoryId: 'cardiology', moduleLabels: m.REFRACTORY_VFVT_MODULE_LABELS, citations: m.REFRACTORY_VFVT_CITATIONS, criticalActions: m.REFRACTORY_VFVT_CRITICAL_ACTIONS };
        },
        'vad': async () => {
            const m = await import('../data/trees/vad.js');
            return { nodes: m.VAD_NODES, entryNodeId: 'vad-start', categoryId: 'cardiology', moduleLabels: m.VAD_MODULE_LABELS, citations: m.VAD_CITATIONS, criticalActions: m.VAD_CRITICAL_ACTIONS };
        },
        'torsades-de-pointes': async () => {
            const m = await import('../data/trees/torsades-de-pointes.js');
            return { nodes: m.TORSADES_DE_POINTES_NODES, entryNodeId: 'tdp-start', categoryId: 'cardiology', moduleLabels: m.TORSADES_DE_POINTES_MODULE_LABELS, citations: m.TORSADES_DE_POINTES_CITATIONS, criticalActions: m.TORSADES_DE_POINTES_CRITICAL_ACTIONS };
        },
        'asystole': async () => {
            const m = await import('../data/trees/asystole.js');
            return { nodes: m.ASYSTOLE_NODES, entryNodeId: 'asystole-start', categoryId: 'emergency-medicine', moduleLabels: m.ASYSTOLE_MODULE_LABELS, citations: m.ASYSTOLE_CITATIONS, criticalActions: m.ASYSTOLE_CRITICAL_ACTIONS };
        },
        'cardiac-arrest': async () => {
            const m = await import('../data/trees/cardiac-arrest.js');
            return { nodes: m.CARDIAC_ARREST_NODES, entryNodeId: 'ca-start', categoryId: 'emergency-medicine', moduleLabels: m.CARDIAC_ARREST_MODULE_LABELS, citations: m.CARDIAC_ARREST_CITATIONS, criticalActions: m.CARDIAC_ARREST_CRITICAL_ACTIONS };
        },
        'pea-arrest': async () => {
            const m = await import('../data/trees/pea-arrest.js');
            return { nodes: m.PEA_ARREST_NODES, entryNodeId: 'pea-start', categoryId: 'emergency-medicine', moduleLabels: m.PEA_ARREST_MODULE_LABELS, citations: m.PEA_ARREST_CITATIONS, criticalActions: m.PEA_ARREST_CRITICAL_ACTIONS };
        },
        'bradycardic-arrest': async () => {
            const m = await import('../data/trees/bradycardic-arrest.js');
            return { nodes: m.BRADYCARDIC_ARREST_NODES, entryNodeId: 'brady-start', categoryId: 'emergency-medicine', moduleLabels: m.BRADYCARDIC_ARREST_MODULE_LABELS, citations: m.BRADYCARDIC_ARREST_CITATIONS, criticalActions: m.BRADYCARDIC_ARREST_CRITICAL_ACTIONS };
        },
        'ventricular-tachycardia': async () => {
            const m = await import('../data/trees/ventricular-tachycardia.js');
            return { nodes: m.VENTRICULAR_TACHYCARDIA_NODES, entryNodeId: 'vt-start', categoryId: 'emergency-medicine', moduleLabels: m.VENTRICULAR_TACHYCARDIA_MODULE_LABELS, citations: m.VENTRICULAR_TACHYCARDIA_CITATIONS, criticalActions: m.VENTRICULAR_TACHYCARDIA_CRITICAL_ACTIONS };
        },
        'wide-complex-tachycardia': async () => {
            const m = await import('../data/trees/wide-complex-tachycardia.js');
            return { nodes: m.WIDE_COMPLEX_TACHYCARDIA_NODES, entryNodeId: 'wct-start', categoryId: 'cardiology', moduleLabels: m.WIDE_COMPLEX_TACHYCARDIA_MODULE_LABELS, citations: m.WIDE_COMPLEX_TACHYCARDIA_CITATIONS, criticalActions: m.WIDE_COMPLEX_TACHYCARDIA_CRITICAL_ACTIONS };
        },
        'mesenteric-ischemia': async () => {
            const m = await import('../data/trees/mesenteric-ischemia.js');
            return { nodes: m.MESENTERIC_ISCHEMIA_NODES, entryNodeId: 'ami-start', categoryId: 'trauma-surg', moduleLabels: m.MESENTERIC_ISCHEMIA_MODULE_LABELS, citations: m.MESENTERIC_ISCHEMIA_CITATIONS, criticalActions: m.MESENTERIC_ISCHEMIA_CRITICAL_ACTIONS };
        },
        'post-rosc': async () => {
            const m = await import('../data/trees/post-rosc.js');
            return { nodes: m.POST_ROSC_NODES, entryNodeId: 'rosc-start', categoryId: 'emergency-medicine', moduleLabels: m.POST_ROSC_MODULE_LABELS, citations: m.POST_ROSC_CITATIONS, criticalActions: m.POST_ROSC_CRITICAL_ACTIONS };
        },
        'cardiogenic-shock': async () => {
            const m = await import('../data/trees/cardiogenic-shock.js');
            return { nodes: m.CARDIOGENIC_SHOCK_NODES, entryNodeId: 'cs-start', categoryId: 'critical-care', moduleLabels: m.CARDIOGENIC_SHOCK_MODULE_LABELS, citations: m.CARDIOGENIC_SHOCK_CITATIONS, criticalActions: m.CARDIOGENIC_SHOCK_CRITICAL_ACTIONS };
        },
        'pe-pregnancy': async () => {
            const m = await import('../data/trees/pe-pregnancy.js');
            return { nodes: m.PE_PREGNANCY_NODES, entryNodeId: 'pep-start', categoryId: 'ob-gyn', moduleLabels: m.PE_PREGNANCY_MODULE_LABELS, citations: m.PE_PREGNANCY_CITATIONS, criticalActions: m.PE_PREGNANCY_CRITICAL_ACTIONS };
        },
        'cervical-artery-dissection': async () => {
            const m = await import('../data/trees/cervical-artery-dissection.js');
            return { nodes: m.CERVICAL_ARTERY_DISSECTION_NODES, entryNodeId: 'cad-start', categoryId: 'neurology', moduleLabels: m.CERVICAL_ARTERY_DISSECTION_MODULE_LABELS, citations: m.CERVICAL_ARTERY_DISSECTION_CITATIONS, criticalActions: m.CERVICAL_ARTERY_DISSECTION_CRITICAL_ACTIONS };
        },
        'code-status': async () => {
            const m = await import('../data/trees/code-status.js');
            return { nodes: m.CODE_STATUS_NODES, entryNodeId: 'code-start', categoryId: 'emergency-medicine', moduleLabels: m.CODE_STATUS_MODULE_LABELS, citations: m.CODE_STATUS_CITATIONS, criticalActions: m.CODE_STATUS_CRITICAL_ACTIONS };
        },
        'human-trafficking': async () => {
            const m = await import('../data/trees/human-trafficking.js');
            return { nodes: m.HUMAN_TRAFFICKING_NODES, entryNodeId: 'ht-start', categoryId: 'emergency-medicine', moduleLabels: m.HUMAN_TRAFFICKING_MODULE_LABELS, citations: m.HUMAN_TRAFFICKING_CITATIONS, criticalActions: m.HUMAN_TRAFFICKING_CRITICAL_ACTIONS };
        },
        'dental-avulsion': async () => {
            const m = await import('../data/trees/dental-avulsion.js');
            return { nodes: m.DENTAL_AVULSION_NODES, entryNodeId: 'avulsion-start', categoryId: 'emergency-medicine', moduleLabels: m.DENTAL_AVULSION_MODULE_LABELS, citations: m.DENTAL_AVULSION_CITATIONS, criticalActions: m.DENTAL_AVULSION_CRITICAL_ACTIONS };
        },
        'dental-trauma': async () => {
            const m = await import('../data/trees/dental-trauma.js');
            return { nodes: m.DENTAL_TRAUMA_NODES, entryNodeId: 'dental-trauma-start', categoryId: 'emergency-medicine', moduleLabels: m.DENTAL_TRAUMA_MODULE_LABELS, citations: m.DENTAL_TRAUMA_CITATIONS, criticalActions: m.DENTAL_TRAUMA_CRITICAL_ACTIONS };
        },
        'pta-drainage': async () => {
            const m = await import('../data/trees/pta-drainage.js');
            return { nodes: m.PTA_DRAINAGE_NODES, entryNodeId: 'pta-start', categoryId: 'ent', moduleLabels: m.PTA_DRAINAGE_MODULE_LABELS, citations: m.PTA_DRAINAGE_CITATIONS, criticalActions: m.PTA_DRAINAGE_CRITICAL_ACTIONS };
        },
        'heat-stroke': async () => {
            const m = await import('../data/trees/heat-stroke.js');
            return { nodes: m.HEAT_STROKE_NODES, entryNodeId: 'hs-start', categoryId: 'emergency-medicine', moduleLabels: m.HEAT_STROKE_MODULE_LABELS, citations: m.HEAT_STROKE_CITATIONS, criticalActions: m.HEAT_STROKE_CRITICAL_ACTIONS };
        },
        'hypothermia': async () => {
            const m = await import('../data/trees/hypothermia.js');
            return { nodes: m.HYPOTHERMIA_NODES, entryNodeId: 'hypo-start', categoryId: 'emergency-medicine', moduleLabels: m.HYPOTHERMIA_MODULE_LABELS, citations: m.HYPOTHERMIA_CITATIONS, criticalActions: m.HYPOTHERMIA_CRITICAL_ACTIONS };
        },
        'kawasaki': async () => {
            const m = await import('../data/trees/kawasaki.js');
            return { nodes: m.KAWASAKI_NODES, entryNodeId: 'kd-start', categoryId: 'pediatrics', moduleLabels: m.KAWASAKI_MODULE_LABELS, citations: m.KAWASAKI_CITATIONS, criticalActions: m.KAWASAKI_CRITICAL_ACTIONS };
        },
        'pedi-resus-numbers': async () => {
            const m = await import('../data/trees/pedi-resus-numbers.js');
            return { nodes: m.PEDI_RESUS_NUMBERS_NODES, entryNodeId: 'prn-start', categoryId: 'pediatrics', moduleLabels: m.PEDI_RESUS_NUMBERS_MODULE_LABELS, citations: m.PEDI_RESUS_NUMBERS_CITATIONS, criticalActions: m.PEDI_RESUS_NUMBERS_CRITICAL_ACTIONS };
        },
        'vkdb': async () => {
            const m = await import('../data/trees/vkdb.js');
            return { nodes: m.VKDB_NODES, entryNodeId: 'vkdb-start', categoryId: 'pediatrics', moduleLabels: m.VKDB_MODULE_LABELS, citations: m.VKDB_CITATIONS, criticalActions: m.VKDB_CRITICAL_ACTIONS };
        },
        'hemolytic-anemia': async () => {
            const m = await import('../data/trees/hemolytic-anemia.js');
            return { nodes: m.HEMOLYTIC_ANEMIA_NODES, entryNodeId: 'hemolytic-anemia-start', categoryId: 'heme-onc', moduleLabels: m.HEMOLYTIC_ANEMIA_MODULE_LABELS, citations: m.HEMOLYTIC_ANEMIA_CITATIONS, criticalActions: m.HEMOLYTIC_ANEMIA_CRITICAL_ACTIONS };
        },
        'frostbite': async () => {
            const m = await import('../data/trees/frostbite.js');
            return { nodes: m.FROSTBITE_NODES, entryNodeId: 'frostbite-start', categoryId: 'emergency-medicine', moduleLabels: m.FROSTBITE_MODULE_LABELS, citations: m.FROSTBITE_CITATIONS, criticalActions: m.FROSTBITE_CRITICAL_ACTIONS };
        },
        'awake-intubation': async () => {
            const m = await import('../data/trees/awake-intubation.js');
            return { nodes: m.AWAKE_INTUBATION_NODES, entryNodeId: 'awake-start', categoryId: 'anesthesia-airway', moduleLabels: m.AWAKE_INTUBATION_MODULE_LABELS, citations: m.AWAKE_INTUBATION_CITATIONS, criticalActions: m.AWAKE_INTUBATION_CRITICAL_ACTIONS };
        },
        'ear-fb': async () => {
            const m = await import('../data/trees/ear-fb.js');
            return { nodes: m.EAR_FB_NODES, entryNodeId: 'earfb-start', categoryId: 'ent', moduleLabels: m.EAR_FB_MODULE_LABELS, citations: m.EAR_FB_CITATIONS, criticalActions: m.EAR_FB_CRITICAL_ACTIONS };
        },
        'suicide-risk-assessment': async () => {
            const m = await import('../data/trees/suicide-risk-assessment.js');
            return { nodes: m.SUICIDE_RISK_NODES, entryNodeId: 'sui-start', categoryId: 'emergency-medicine', moduleLabels: m.SUICIDE_RISK_MODULE_LABELS, citations: m.SUICIDE_RISK_CITATIONS, criticalActions: m.SUICIDE_RISK_CRITICAL_ACTIONS };
        },
        'ptsd-screening': async () => {
            const m = await import('../data/trees/ptsd-screening.js');
            return { nodes: m.PTSD_SCREENING_NODES, entryNodeId: 'ptsd-start', categoryId: 'psychiatry', moduleLabels: m.PTSD_SCREENING_MODULE_LABELS, citations: m.PTSD_SCREENING_CITATIONS, criticalActions: m.PTSD_SCREENING_CRITICAL_ACTIONS };
        },
        'right-heart-failure': async () => {
            const m = await import('../data/trees/right-heart-failure.js');
            return { nodes: m.RHF_NODES, entryNodeId: 'rhf-start', categoryId: 'cardiology', moduleLabels: m.RHF_MODULE_LABELS, citations: m.RHF_CITATIONS, criticalActions: m.RHF_CRITICAL_ACTIONS };
        },
        'ocular-trauma': async () => {
            const m = await import('../data/trees/ocular-trauma.js');
            return { nodes: m.OCULAR_TRAUMA_NODES, entryNodeId: 'oct-start', categoryId: 'ophthalmology', moduleLabels: m.OCULAR_TRAUMA_MODULE_LABELS, citations: m.OCULAR_TRAUMA_CITATIONS, criticalActions: m.OCULAR_TRAUMA_CRITICAL_ACTIONS };
        },
        'ct-decision-support': async () => {
            const m = await import('../data/trees/ct-decision-support.js');
            return { nodes: m.CT_DECISION_SUPPORT_NODES, entryNodeId: 'ct-start', categoryId: 'us-rads', moduleLabels: m.CT_DECISION_SUPPORT_MODULE_LABELS, citations: m.CT_DECISION_SUPPORT_CITATIONS, criticalActions: m.CT_DECISION_SUPPORT_CRITICAL_ACTIONS };
        },
        'mri-for-dummies': async () => {
            const m = await import('../data/trees/mri-for-dummies.js');
            return { nodes: m.MRI_NODES, entryNodeId: 'mri-start', categoryId: 'us-rads', moduleLabels: m.MRI_MODULE_LABELS, citations: m.MRI_CITATIONS, criticalActions: m.MRI_CRITICAL_ACTIONS };
        },
        'dfsa-workup': async () => {
            const m = await import('../data/trees/dfsa-workup.js');
            return { nodes: m.DFSA_WORKUP_NODES, entryNodeId: 'dfsa-start', categoryId: 'emergency-medicine', moduleLabels: m.DFSA_WORKUP_MODULE_LABELS, citations: m.DFSA_WORKUP_CITATIONS, criticalActions: m.DFSA_WORKUP_CRITICAL_ACTIONS };
        },
        'urinary-sphincter': async () => {
            const m = await import('../data/trees/urinary-sphincter.js');
            return { nodes: m.URINARY_SPHINCTER_NODES, entryNodeId: 'sphincter-start', categoryId: 'urology', moduleLabels: m.URINARY_SPHINCTER_MODULE_LABELS, citations: m.URINARY_SPHINCTER_CITATIONS, criticalActions: m.URINARY_SPHINCTER_CRITICAL_ACTIONS };
        },
        'eating-disorders': async () => {
            const m = await import('../data/trees/eating-disorders.js');
            return { nodes: m.EATING_DISORDERS_NODES, entryNodeId: 'ed-start', categoryId: 'emergency-medicine', moduleLabels: m.EATING_DISORDERS_MODULE_LABELS, citations: m.EATING_DISORDERS_CITATIONS, criticalActions: m.EATING_DISORDERS_CRITICAL_ACTIONS };
        },
        'peds-trauma': async () => {
            const m = await import('../data/trees/peds-trauma.js');
            return { nodes: m.PEDS_TRAUMA_NODES, entryNodeId: 'peds-trauma-start', categoryId: 'trauma-surg', moduleLabels: m.PEDS_TRAUMA_MODULE_LABELS, citations: m.PEDS_TRAUMA_CITATIONS, criticalActions: m.PEDS_TRAUMA_CRITICAL_ACTIONS };
        },
        'pregnancy-trauma': async () => {
            const m = await import('../data/trees/pregnancy-trauma.js');
            return { nodes: m.PREGNANCY_TRAUMA_NODES, entryNodeId: 'preg-trauma-start', categoryId: 'trauma-surg', moduleLabels: m.PREGNANCY_TRAUMA_MODULE_LABELS, citations: m.PREGNANCY_TRAUMA_CITATIONS, criticalActions: m.PREGNANCY_TRAUMA_CRITICAL_ACTIONS };
        },
        'emergency-contraception': async () => {
            const m = await import('../data/trees/emergency-contraception.js');
            return { nodes: m.EMERGENCY_CONTRACEPTION_NODES, entryNodeId: 'ec-start', categoryId: 'ob-gyn', moduleLabels: m.EMERGENCY_CONTRACEPTION_MODULE_LABELS, citations: m.EMERGENCY_CONTRACEPTION_CITATIONS, criticalActions: m.EMERGENCY_CONTRACEPTION_CRITICAL_ACTIONS };
        },
        'ohss': async () => {
            const m = await import('../data/trees/ohss.js');
            return { nodes: m.OHSS_NODES, entryNodeId: 'ohss-start', categoryId: 'ob-gyn', moduleLabels: m.OHSS_MODULE_LABELS, citations: m.OHSS_CITATIONS, criticalActions: m.OHSS_CRITICAL_ACTIONS };
        },
        'rhogam-early-pregnancy': async () => {
            const m = await import('../data/trees/rhogam-early-pregnancy.js');
            return { nodes: m.RHOGAM_EARLY_PREGNANCY_NODES, entryNodeId: 'rhogam-start', categoryId: 'ob-gyn', moduleLabels: m.RHOGAM_EARLY_PREGNANCY_MODULE_LABELS, citations: m.RHOGAM_EARLY_PREGNANCY_CITATIONS, criticalActions: m.RHOGAM_EARLY_PREGNANCY_CRITICAL_ACTIONS };
        },
        'sti-comprehensive': async () => {
            const m = await import('../data/trees/sti-comprehensive.js');
            return { nodes: m.STI_COMPREHENSIVE_NODES, entryNodeId: 'sti-start', categoryId: 'infectious-disease', moduleLabels: m.STI_COMPREHENSIVE_MODULE_LABELS, citations: m.STI_COMPREHENSIVE_CITATIONS, criticalActions: m.STI_COMPREHENSIVE_CRITICAL_ACTIONS };
        },
        'approach-to-arthritis': async () => {
            const m = await import('../data/trees/approach-to-arthritis.js');
            return { nodes: m.APPROACH_TO_ARTHRITIS_NODES, entryNodeId: 'arth-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.APPROACH_TO_ARTHRITIS_MODULE_LABELS, citations: m.APPROACH_TO_ARTHRITIS_CITATIONS, criticalActions: m.APPROACH_TO_ARTHRITIS_CRITICAL_ACTIONS };
        },
        'diabetic-foot-wounds': async () => {
            const m = await import('../data/trees/diabetic-foot-wounds.js');
            return { nodes: m.DIABETIC_FOOT_WOUNDS_NODES, entryNodeId: 'dfw-start', categoryId: 'trauma-surg', moduleLabels: m.DIABETIC_FOOT_WOUNDS_MODULE_LABELS, citations: m.DIABETIC_FOOT_WOUNDS_CITATIONS, criticalActions: m.DIABETIC_FOOT_WOUNDS_CRITICAL_ACTIONS };
        },
        'onc-drug-side-effects': async () => {
            const m = await import('../data/trees/onc-drug-side-effects.js');
            return { nodes: m.ONC_DRUG_SIDE_EFFECTS_NODES, entryNodeId: 'odse-start', categoryId: 'heme-onc', moduleLabels: m.ONC_DRUG_SIDE_EFFECTS_MODULE_LABELS, citations: m.ONC_DRUG_SIDE_EFFECTS_CITATIONS, criticalActions: m.ONC_DRUG_SIDE_EFFECTS_CRITICAL_ACTIONS };
        },
        'oncological-emergencies': async () => {
            const m = await import('../data/trees/oncological-emergencies.js');
            return { nodes: m.ONCOLOGICAL_EMERGENCIES_NODES, entryNodeId: 'onc-start', categoryId: 'heme-onc', moduleLabels: m.ONCOLOGICAL_EMERGENCIES_MODULE_LABELS, citations: m.ONCOLOGICAL_EMERGENCIES_CITATIONS, criticalActions: m.ONCOLOGICAL_EMERGENCIES_CRITICAL_ACTIONS };
        },
        'transplant-drug-side-effects': async () => {
            const m = await import('../data/trees/transplant-drug-side-effects.js');
            return { nodes: m.TRANSPLANT_DRUG_SIDE_EFFECTS_NODES, entryNodeId: 'tdse-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.TRANSPLANT_DRUG_SIDE_EFFECTS_MODULE_LABELS, citations: m.TRANSPLANT_DRUG_SIDE_EFFECTS_CITATIONS, criticalActions: m.TRANSPLANT_DRUG_SIDE_EFFECTS_CRITICAL_ACTIONS };
        },
        'transplant-patient-ed': async () => {
            const m = await import('../data/trees/transplant-patient-ed.js');
            return { nodes: m.TRANSPLANT_PATIENT_ED_NODES, entryNodeId: 'tpe-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.TRANSPLANT_PATIENT_ED_MODULE_LABELS, citations: m.TRANSPLANT_PATIENT_ED_CITATIONS, criticalActions: m.TRANSPLANT_PATIENT_ED_CRITICAL_ACTIONS };
        },
        'pediatric-arthritis': async () => {
            const m = await import('../data/trees/pediatric-arthritis.js');
            return { nodes: m.PEDIATRIC_ARTHRITIS_NODES, entryNodeId: 'peds-arth-start', categoryId: 'pediatrics', moduleLabels: m.MODULE_LABELS, citations: m.CITATIONS, criticalActions: m.PEDIATRIC_ARTHRITIS_CRITICAL_ACTIONS };
        },
        'gout': async () => {
            const m = await import('../data/trees/gout.js');
            return { nodes: m.GOUT_NODES, entryNodeId: 'gout-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.GOUT_MODULE_LABELS, citations: m.GOUT_CITATIONS, criticalActions: m.GOUT_CRITICAL_ACTIONS };
        },
        'hop-killers': async () => {
            const m = await import('../data/trees/hop-killers.js');
            return { nodes: m.HOP_KILLERS_NODES, entryNodeId: 'hop-start', categoryId: 'anesthesia-airway', moduleLabels: m.HOP_KILLERS_MODULE_LABELS, citations: m.HOP_KILLERS_CITATIONS, criticalActions: m.HOP_KILLERS_CRITICAL_ACTIONS };
        },
        'tia-workup': async () => {
            const m = await import('../data/trees/tia-workup.js');
            return { nodes: m.TIA_WORKUP_NODES, entryNodeId: 'tia-start', categoryId: 'neurology', moduleLabels: m.TIA_WORKUP_MODULE_LABELS, citations: m.TIA_WORKUP_CITATIONS, criticalActions: m.TIA_WORKUP_CRITICAL_ACTIONS };
        },
        'peripartum-cardiomyopathy': async () => {
            const m = await import('../data/trees/peripartum-cardiomyopathy.js');
            return { nodes: m.PERIPARTUM_CARDIOMYOPATHY_NODES, entryNodeId: 'ppcm-start', categoryId: 'ob-gyn', moduleLabels: m.PERIPARTUM_CARDIOMYOPATHY_MODULE_LABELS, citations: m.PERIPARTUM_CARDIOMYOPATHY_CITATIONS, criticalActions: m.PERIPARTUM_CARDIOMYOPATHY_CRITICAL_ACTIONS };
        },
        'ciguatera': async () => {
            const m = await import('../data/trees/ciguatera.js');
            return { nodes: m.CIGUATERA_NODES, entryNodeId: 'cig-start', categoryId: 'toxicology', moduleLabels: m.CIGUATERA_MODULE_LABELS, citations: m.CIGUATERA_CITATIONS, criticalActions: m.CIGUATERA_CRITICAL_ACTIONS };
        },
        'traveler-infections': async () => {
            const m = await import('../data/trees/traveler-infections.js');
            return { nodes: m.TRAVELER_INFECTIONS_NODES, entryNodeId: 'ti-start', categoryId: 'infectious-disease', moduleLabels: m.TRAVELER_INFECTIONS_MODULE_LABELS, citations: m.TRAVELER_INFECTIONS_CITATIONS, criticalActions: m.TRAVELER_INFECTIONS_CRITICAL_ACTIONS };
        },
        'malaria': async () => {
            const m = await import('../data/trees/malaria.js');
            return { nodes: m.MALARIA_NODES, entryNodeId: 'mal-start', categoryId: 'infectious-disease', moduleLabels: m.MALARIA_MODULE_LABELS, citations: m.MALARIA_CITATIONS, criticalActions: m.MALARIA_CRITICAL_ACTIONS };
        },
        'tetanus': async () => {
            const m = await import('../data/trees/tetanus.js');
            return { nodes: m.TETANUS_NODES, entryNodeId: 'tet-start', categoryId: 'infectious-disease', moduleLabels: m.TETANUS_MODULE_LABELS, citations: m.TETANUS_CITATIONS, criticalActions: m.TETANUS_CRITICAL_ACTIONS };
        },
        'asthma-exacerbation': async () => {
            const m = await import('../data/trees/asthma-exacerbation.js');
            return { nodes: m.ASTHMA_EXACERBATION_NODES, entryNodeId: 'asthma-start', categoryId: 'critical-care', moduleLabels: m.ASTHMA_EXACERBATION_MODULE_LABELS, citations: m.ASTHMA_EXACERBATION_CITATIONS, criticalActions: m.ASTHMA_EXACERBATION_CRITICAL_ACTIONS };
        },
        'adult-uti': async () => {
            const m = await import('../data/trees/adult-uti.js');
            return { nodes: m.ADULT_UTI_NODES, entryNodeId: 'uti-start', categoryId: 'urology', moduleLabels: m.ADULT_UTI_MODULE_LABELS, citations: m.ADULT_UTI_CITATIONS, criticalActions: m.ADULT_UTI_CRITICAL_ACTIONS };
        },
        'thrombocytopenia': async () => {
            const m = await import('../data/trees/thrombocytopenia.js');
            return { nodes: m.THROMBOCYTOPENIA_NODES, entryNodeId: 'thrombocytopenia-start', categoryId: 'heme-onc', moduleLabels: m.THROMBOCYTOPENIA_MODULE_LABELS, citations: m.THROMBOCYTOPENIA_CITATIONS, criticalActions: m.THROMBOCYTOPENIA_CRITICAL_ACTIONS };
        },
        'ttp': async () => {
            const m = await import('../data/trees/ttp.js');
            return { nodes: m.TTP_NODES, entryNodeId: 'ttp-start', categoryId: 'heme-onc', moduleLabels: m.TTP_MODULE_LABELS, citations: m.TTP_CITATIONS, criticalActions: m.TTP_CRITICAL_ACTIONS };
        },
        'dic': async () => {
            const m = await import('../data/trees/dic.js');
            return { nodes: m.DIC_NODES, entryNodeId: 'dic-start', categoryId: 'heme-onc', moduleLabels: m.DIC_MODULE_LABELS, citations: m.DIC_CITATIONS, criticalActions: m.DIC_CRITICAL_ACTIONS };
        },
        'coagulation-cascade': async () => {
            const m = await import('../data/trees/coagulation-cascade.js');
            return { nodes: m.COAG_CASCADE_NODES, entryNodeId: 'coag-start', categoryId: 'heme-onc', moduleLabels: m.COAG_CASCADE_MODULE_LABELS, citations: m.COAG_CASCADE_CITATIONS, criticalActions: m.COAG_CASCADE_CRITICAL_ACTIONS };
        },
        'teg': async () => {
            const m = await import('../data/trees/teg.js');
            return { nodes: m.TEG_NODES, entryNodeId: 'teg-start', categoryId: 'heme-onc', moduleLabels: m.TEG_MODULE_LABELS, citations: m.TEG_CITATIONS, criticalActions: m.TEG_CRITICAL_ACTIONS };
        },
        'testicular-torsion': async () => {
            const m = await import('../data/trees/testicular-torsion.js');
            return { nodes: m.TESTICULAR_TORSION_NODES, entryNodeId: 'tt-start', categoryId: 'urology', moduleLabels: m.TESTICULAR_TORSION_MODULE_LABELS, citations: m.TESTICULAR_TORSION_CITATIONS, criticalActions: m.TESTICULAR_TORSION_CRITICAL_ACTIONS };
        },
        'sports-injuries': async () => {
            const m = await import('../data/trees/sports-injuries.js');
            return { nodes: m.SPORTS_INJURIES_NODES, entryNodeId: 'sports-start', categoryId: 'orthopedics', moduleLabels: m.SPORTS_INJURIES_MODULE_LABELS, citations: m.SPORTS_INJURIES_CITATIONS, criticalActions: m.SPORTS_INJURIES_CRITICAL_ACTIONS };
        },
        'tracheo-innominate-fistula': async () => {
            const m = await import('../data/trees/tracheo-innominate-fistula.js');
            return { nodes: m.TRACHEO_INNOMINATE_FISTULA_NODES, entryNodeId: 'tif-start', categoryId: 'ent', moduleLabels: m.TRACHEO_INNOMINATE_FISTULA_MODULE_LABELS, citations: m.TRACHEO_INNOMINATE_FISTULA_CITATIONS, criticalActions: m.TRACHEO_INNOMINATE_FISTULA_CRITICAL_ACTIONS };
        },
        'le-fort-fracture': async () => {
            const m = await import('../data/trees/le-fort-fracture.js');
            return { nodes: m.LE_FORT_FRACTURE_NODES, entryNodeId: 'lefort-start', categoryId: 'trauma-surg', moduleLabels: m.LE_FORT_FRACTURE_MODULE_LABELS, citations: m.LE_FORT_FRACTURE_CITATIONS, criticalActions: m.LE_FORT_FRACTURE_CRITICAL_ACTIONS };
        },
        'lumbar-puncture': async () => {
            const m = await import('../data/trees/lumbar-puncture.js');
            return { nodes: m.LUMBAR_PUNCTURE_NODES, entryNodeId: 'lp-start', categoryId: 'procedures', moduleLabels: m.LUMBAR_PUNCTURE_MODULE_LABELS, citations: m.LUMBAR_PUNCTURE_CITATIONS, criticalActions: m.LUMBAR_PUNCTURE_CRITICAL_ACTIONS };
        },
        'multiple-sclerosis': async () => {
            const m = await import('../data/trees/multiple-sclerosis.js');
            return { nodes: m.MULTIPLE_SCLEROSIS_NODES, entryNodeId: 'ms-start', categoryId: 'neurology', moduleLabels: m.MULTIPLE_SCLEROSIS_MODULE_LABELS, citations: m.MULTIPLE_SCLEROSIS_CITATIONS, criticalActions: m.MULTIPLE_SCLEROSIS_CRITICAL_ACTIONS };
        },
        'burr-hole': async () => {
            const m = await import('../data/trees/burr-hole.js');
            return { nodes: m.BURR_HOLE_NODES, entryNodeId: 'bh-start', categoryId: 'procedures', moduleLabels: m.BURR_HOLE_MODULE_LABELS, citations: m.BURR_HOLE_CITATIONS, criticalActions: m.BURR_HOLE_CRITICAL_ACTIONS };
        },
        'rv-assessment': async () => {
            const m = await import('../data/trees/rv-assessment.js');
            return { nodes: m.RV_ASSESSMENT_NODES, entryNodeId: 'rv-start', categoryId: 'anesthesia-airway', moduleLabels: m.RV_ASSESSMENT_MODULE_LABELS, citations: m.RV_ASSESSMENT_CITATIONS, criticalActions: m.RV_ASSESSMENT_CRITICAL_ACTIONS };
        },
        'cervical-spine': async () => {
            const m = await import('../data/trees/cervical-spine.js');
            return { nodes: m.CERVICAL_SPINE_NODES, entryNodeId: 'cspine-start', categoryId: 'trauma-surg', moduleLabels: m.CERVICAL_SPINE_MODULE_LABELS, citations: m.CERVICAL_SPINE_CITATIONS, criticalActions: m.CERVICAL_SPINE_CRITICAL_ACTIONS };
        },
        'neurogenic-shock': async () => {
            const m = await import('../data/trees/neurogenic-shock.js');
            return { nodes: m.NEUROGENIC_SHOCK_NODES, entryNodeId: 'neuro-shock-start', categoryId: 'trauma-surg', moduleLabels: m.NEUROGENIC_SHOCK_MODULE_LABELS, citations: m.NEUROGENIC_SHOCK_CITATIONS, criticalActions: m.NEUROGENIC_SHOCK_CRITICAL_ACTIONS };
        },
        'cauda-equina': async () => {
            const m = await import('../data/trees/cauda-equina.js');
            return { nodes: m.CAUDA_EQUINA_NODES, entryNodeId: 'ces-start', categoryId: 'trauma-surg', moduleLabels: m.CAUDA_EQUINA_MODULE_LABELS, citations: m.CAUDA_EQUINA_CITATIONS, criticalActions: m.CAUDA_EQUINA_CRITICAL_ACTIONS };
        },
        'giant-cell-arteritis-pmr': async () => {
            const m = await import('../data/trees/giant-cell-arteritis-pmr.js');
            return { nodes: m.GIANT_CELL_ARTERITIS_PMR_NODES, entryNodeId: 'gca-start', categoryId: 'rheumatology', moduleLabels: m.GIANT_CELL_ARTERITIS_PMR_MODULE_LABELS, citations: m.GIANT_CELL_ARTERITIS_PMR_CITATIONS };
        },
        'systemic-lupus-erythematosus': async () => {
            const m = await import('../data/trees/systemic-lupus-erythematosus.js');
            return { nodes: m.SYSTEMIC_LUPUS_ERYTHEMATOSUS_NODES, entryNodeId: 'sle-start', categoryId: 'rheumatology', moduleLabels: m.SYSTEMIC_LUPUS_ERYTHEMATOSUS_MODULE_LABELS, citations: m.SYSTEMIC_LUPUS_ERYTHEMATOSUS_CITATIONS };
        },
        'systemic-vasculitis': async () => {
            const m = await import('../data/trees/systemic-vasculitis.js');
            return { nodes: m.SYSTEMIC_VASCULITIS_NODES, entryNodeId: 'vasc-start', categoryId: 'rheumatology', moduleLabels: m.SYSTEMIC_VASCULITIS_MODULE_LABELS, citations: m.SYSTEMIC_VASCULITIS_CITATIONS };
        },
        'systemic-sclerosis': async () => {
            const m = await import('../data/trees/systemic-sclerosis.js');
            return { nodes: m.SYSTEMIC_SCLEROSIS_NODES, entryNodeId: 'ssc-start', categoryId: 'rheumatology', moduleLabels: m.SYSTEMIC_SCLEROSIS_MODULE_LABELS, citations: m.SYSTEMIC_SCLEROSIS_CITATIONS };
        },
        'antiphospholipid-syndrome': async () => {
            const m = await import('../data/trees/antiphospholipid-syndrome.js');
            return { nodes: m.ANTIPHOSPHOLIPID_SYNDROME_NODES, entryNodeId: 'aps-start', categoryId: 'rheumatology', moduleLabels: m.ANTIPHOSPHOLIPID_SYNDROME_MODULE_LABELS, citations: m.ANTIPHOSPHOLIPID_SYNDROME_CITATIONS };
        },
        'inflammatory-myopathies': async () => {
            const m = await import('../data/trees/inflammatory-myopathies.js');
            return { nodes: m.INFLAMMATORY_MYOPATHIES_NODES, entryNodeId: 'iim-start', categoryId: 'rheumatology', moduleLabels: m.INFLAMMATORY_MYOPATHIES_MODULE_LABELS, citations: m.INFLAMMATORY_MYOPATHIES_CITATIONS };
        },
        'rheumatoid-arthritis': async () => {
            const m = await import('../data/trees/rheumatoid-arthritis.js');
            return { nodes: m.RHEUMATOID_ARTHRITIS_NODES, entryNodeId: 'ra-start', categoryId: 'rheumatology', moduleLabels: m.RHEUMATOID_ARTHRITIS_MODULE_LABELS, citations: m.RHEUMATOID_ARTHRITIS_CITATIONS };
        },
        'radiculopathies': async () => {
            const m = await import('../data/trees/radiculopathies.js');
            return { nodes: m.RADICULOPATHIES_NODES, entryNodeId: 'rad-start', categoryId: 'neurology', moduleLabels: m.RADICULOPATHIES_MODULE_LABELS, citations: m.RADICULOPATHIES_CITATIONS };
        },
        'cervical-spine-nontraumatic': async () => {
            const m = await import('../data/trees/cervical-spine-nontraumatic.js');
            return { nodes: m.CERVICAL_SPINE_NONTRAUMATIC_NODES, entryNodeId: 'csnt-start', categoryId: 'emergency-medicine', moduleLabels: m.CERVICAL_SPINE_NONTRAUMATIC_MODULE_LABELS, citations: m.CERVICAL_SPINE_NONTRAUMATIC_CITATIONS, criticalActions: m.CERVICAL_SPINE_NONTRAUMATIC_CRITICAL_ACTIONS };
        },
        'brain-herniation': async () => {
            const m = await import('../data/trees/brain-herniation.js');
            return { nodes: m.BRAIN_HERNIATION_NODES, entryNodeId: 'hern-start', categoryId: 'trauma-surg', moduleLabels: m.BRAIN_HERNIATION_MODULE_LABELS, citations: m.BRAIN_HERNIATION_CITATIONS, criticalActions: m.BRAIN_HERNIATION_CRITICAL_ACTIONS };
        },
        'dvt': async () => {
            const m = await import('../data/trees/dvt.js');
            return { nodes: m.DVT_NODES, entryNodeId: 'dvt-start', categoryId: 'heme-onc', moduleLabels: m.DVT_MODULE_LABELS, citations: m.DVT_CITATIONS, criticalActions: m.DVT_CRITICAL_ACTIONS };
        },
        'intussusception': async () => {
            const m = await import('../data/trees/intussusception.js');
            return { nodes: m.INTUSSUSCEPTION_NODES, entryNodeId: 'intuss-start', categoryId: 'pediatrics', moduleLabels: m.INTUSSUSCEPTION_MODULE_LABELS, citations: m.INTUSSUSCEPTION_CITATIONS, criticalActions: m.INTUSSUSCEPTION_CRITICAL_ACTIONS };
        },
        'chd-peds': async () => {
            const m = await import('../data/trees/chd-peds.js');
            return { nodes: m.CHD_PEDS_NODES, entryNodeId: 'chd-start', categoryId: 'pediatrics', moduleLabels: m.CHD_PEDS_MODULE_LABELS, citations: m.CHD_PEDS_CITATIONS, criticalActions: m.CHD_PEDS_CRITICAL_ACTIONS };
        },
        'misfits-peds': async () => {
            const m = await import('../data/trees/misfits-peds.js');
            return { nodes: m.MISFITS_PEDS_NODES, entryNodeId: 'misfits-start', categoryId: 'pediatrics', moduleLabels: m.MISFITS_PEDS_MODULE_LABELS, citations: m.MISFITS_PEDS_CITATIONS, criticalActions: m.MISFITS_PEDS_CRITICAL_ACTIONS };
        },
        'fishhook-removal': async () => {
            const m = await import('../data/trees/fishhook-removal.js');
            return { nodes: m.FISHHOOK_REMOVAL_NODES, entryNodeId: 'fh-start', categoryId: 'procedures', moduleLabels: m.FISHHOOK_REMOVAL_MODULE_LABELS, citations: m.FISHHOOK_REMOVAL_CITATIONS, criticalActions: m.FISHHOOK_REMOVAL_CRITICAL_ACTIONS };
        },
        'vafei': async () => {
            const m = await import('../data/trees/vafei.js');
            return { nodes: m.VAFEI_NODES, entryNodeId: 'vafei-start', categoryId: 'anesthesia-airway', moduleLabels: m.VAFEI_MODULE_LABELS, citations: m.VAFEI_CITATIONS, criticalActions: m.VAFEI_CRITICAL_ACTIONS };
        },
        'blood-culture-stewardship': async () => {
            const m = await import('../data/trees/blood-culture-stewardship.js');
            return { nodes: m.BLOOD_CULTURE_STEWARDSHIP_NODES, entryNodeId: 'bcs-start', categoryId: 'infectious-disease', moduleLabels: m.BLOOD_CULTURE_STEWARDSHIP_MODULE_LABELS, citations: m.BLOOD_CULTURE_STEWARDSHIP_CITATIONS, criticalActions: m.BLOOD_CULTURE_STEWARDSHIP_CRITICAL_ACTIONS };
        },
        'culture-positive-results-ed': async () => {
            const m = await import('../data/trees/culture-positive-results-ed.js');
            return { nodes: m.CULTURE_POSITIVE_RESULTS_ED_NODES, entryNodeId: 'cpr-start', categoryId: 'infectious-disease', moduleLabels: m.CULTURE_POSITIVE_RESULTS_ED_MODULE_LABELS, citations: m.CULTURE_POSITIVE_RESULTS_ED_CITATIONS, criticalActions: m.CULTURE_POSITIVE_RESULTS_ED_CRITICAL_ACTIONS };
        },
        'low-back-pain': async () => {
            const m = await import('../data/trees/low-back-pain.js');
            return { nodes: m.LOW_BACK_PAIN_NODES, entryNodeId: 'lbp-start', categoryId: 'emergency-medicine', moduleLabels: m.LOW_BACK_PAIN_MODULE_LABELS, citations: m.LOW_BACK_PAIN_CITATIONS, criticalActions: m.LOW_BACK_PAIN_CRITICAL_ACTIONS };
        },
        'cricothyrotomy': async () => {
            const m = await import('../data/trees/cricothyrotomy.js');
            return { nodes: m.CRICOTHYROTOMY_NODES, entryNodeId: 'cric-start', categoryId: 'anesthesia-airway', moduleLabels: m.CRICOTHYROTOMY_MODULE_LABELS, citations: m.CRICOTHYROTOMY_CITATIONS, criticalActions: m.CRICOTHYROTOMY_CRITICAL_ACTIONS };
        },
        'peritonsillar-abscess': async () => {
            const m = await import('../data/trees/peritonsillar-abscess.js');
            return { nodes: m.PERITONSILLAR_ABSCESS_NODES, entryNodeId: 'quinsy-start', categoryId: 'ent', moduleLabels: m.PERITONSILLAR_ABSCESS_MODULE_LABELS, citations: m.PERITONSILLAR_ABSCESS_CITATIONS, criticalActions: m.PERITONSILLAR_ABSCESS_CRITICAL_ACTIONS };
        },
        'sialolithiasis': async () => {
            const m = await import('../data/trees/sialolithiasis.js');
            return { nodes: m.SIALOLITHIASIS_NODES, entryNodeId: 'sialo-start', categoryId: 'ent', moduleLabels: m.SIALOLITHIASIS_MODULE_LABELS, citations: m.SIALOLITHIASIS_CITATIONS, criticalActions: m.SIALOLITHIASIS_CRITICAL_ACTIONS };
        },
        'ear-infection': async () => {
            const m = await import('../data/trees/ear-infection.js');
            return { nodes: m.EAR_INFECTION_NODES, entryNodeId: 'ear-start', categoryId: 'ent', moduleLabels: m.EAR_INFECTION_MODULE_LABELS, citations: m.EAR_INFECTION_CITATIONS, criticalActions: m.EAR_INFECTION_CRITICAL_ACTIONS };
        },
        'lower-gi-bleed': async () => {
            const m = await import('../data/trees/lower-gi-bleed.js');
            return { nodes: m.LOWER_GI_BLEED_NODES, entryNodeId: 'lgib-start', categoryId: 'gastroenterology', moduleLabels: m.LOWER_GI_BLEED_MODULE_LABELS, citations: m.LOWER_GI_BLEED_CITATIONS, criticalActions: m.LOWER_GI_BLEED_CRITICAL_ACTIONS };
        },
        'gi-foreign-body': async () => {
            const m = await import('../data/trees/gi-foreign-body.js');
            return { nodes: m.GI_FOREIGN_BODY_NODES, entryNodeId: 'gifb-start', categoryId: 'gastroenterology', moduleLabels: m.GI_FOREIGN_BODY_MODULE_LABELS, citations: m.GI_FOREIGN_BODY_CITATIONS, criticalActions: m.GI_FOREIGN_BODY_CRITICAL_ACTIONS };
        },
        'rectal-prolapse-reduction': async () => {
            const m = await import('../data/trees/rectal-prolapse-reduction.js');
            return { nodes: m.RECTAL_PROLAPSE_REDUCTION_NODES, entryNodeId: 'rpr-start', categoryId: 'gastroenterology', moduleLabels: m.RECTAL_PROLAPSE_REDUCTION_MODULE_LABELS, citations: m.RECTAL_PROLAPSE_REDUCTION_CITATIONS, criticalActions: m.RECTAL_PROLAPSE_REDUCTION_CRITICAL_ACTIONS };
        },
        'esophageal-food-bolus': async () => {
            const m = await import('../data/trees/esophageal-food-bolus.js');
            return { nodes: m.ESOPHAGEAL_FOOD_BOLUS_NODES, entryNodeId: 'efb-start', categoryId: 'gastroenterology', moduleLabels: m.ESOPHAGEAL_FOOD_BOLUS_MODULE_LABELS, citations: m.ESOPHAGEAL_FOOD_BOLUS_CITATIONS, criticalActions: m.ESOPHAGEAL_FOOD_BOLUS_CRITICAL_ACTIONS };
        },
        'pid': async () => {
            const m = await import('../data/trees/pid.js');
            return { nodes: m.PID_NODES, entryNodeId: 'pid-start', categoryId: 'infectious-disease', moduleLabels: m.PID_MODULE_LABELS, citations: m.PID_CITATIONS, criticalActions: m.PID_CRITICAL_ACTIONS };
        },
        'hypotension-workup': async () => {
            const m = await import('../data/trees/hypotension-workup.js');
            return { nodes: m.HYPOTENSION_WORKUP_NODES, entryNodeId: 'hypotension-start', categoryId: 'critical-care', moduleLabels: m.HYPOTENSION_WORKUP_MODULE_LABELS, citations: m.HYPOTENSION_WORKUP_CITATIONS, criticalActions: m.HYPOTENSION_WORKUP_CRITICAL_ACTIONS };
        },
        'peripheral-neuropathy': async () => {
            const m = await import('../data/trees/peripheral-neuropathy.js');
            return { nodes: m.PERIPHERAL_NEUROPATHY_NODES, entryNodeId: 'pn-start', categoryId: 'neurology', moduleLabels: m.PERIPHERAL_NEUROPATHY_MODULE_LABELS, citations: m.PERIPHERAL_NEUROPATHY_CITATIONS };
        },
        'ankle-fractures': async () => {
            const m = await import('../data/trees/ankle-fractures.js');
            return { nodes: m.ANKLE_FRACTURES_NODES, entryNodeId: 'af-start', categoryId: 'orthopedics', moduleLabels: m.ANKLE_FRACTURES_MODULE_LABELS, citations: m.ANKLE_FRACTURES_CITATIONS };
        },
        'hand-infections': async () => {
            const m = await import('../data/trees/hand-infections.js');
            return { nodes: m.HAND_INFECTIONS_NODES, entryNodeId: 'hi-start', categoryId: 'orthopedics', moduleLabels: m.HAND_INFECTIONS_MODULE_LABELS, citations: m.HAND_INFECTIONS_CITATIONS };
        },
        'neck-trauma': async () => {
            const m = await import('../data/trees/neck-trauma.js');
            return { nodes: m.NECK_TRAUMA_NODES, entryNodeId: 'nt-start', categoryId: 'trauma-surg', moduleLabels: m.NECK_TRAUMA_MODULE_LABELS, citations: m.NECK_TRAUMA_CITATIONS };
        },
        'major-joint-dislocation': async () => {
            const m = await import('../data/trees/major-joint-dislocation.js');
            return { nodes: m.MAJOR_JOINT_DISLOCATION_NODES, entryNodeId: 'mjd-start', categoryId: 'orthopedics', moduleLabels: m.MAJOR_JOINT_DISLOCATION_MODULE_LABELS, citations: m.MAJOR_JOINT_DISLOCATION_CITATIONS, criticalActions: m.MAJOR_JOINT_DISLOCATION_CRITICAL_ACTIONS };
        },
        'altitude-sickness': async () => {
            const m = await import('../data/trees/altitude-sickness.js');
            return { nodes: m.ALTITUDE_SICKNESS_NODES, entryNodeId: 'alt-start', categoryId: 'emergency-medicine', moduleLabels: m.ALTITUDE_SICKNESS_MODULE_LABELS, citations: m.ALTITUDE_SICKNESS_CITATIONS };
        },
        'ibd-flare': async () => {
            const m = await import('../data/trees/ibd-flare.js');
            return { nodes: m.IBD_FLARE_NODES, entryNodeId: 'ibd-start', categoryId: 'gastroenterology', moduleLabels: m.IBD_FLARE_MODULE_LABELS, citations: m.IBD_FLARE_CITATIONS };
        },
        'transient-global-amnesia': async () => {
            const m = await import('../data/trees/transient-global-amnesia.js');
            return { nodes: m.TRANSIENT_GLOBAL_AMNESIA_NODES, entryNodeId: 'tga-start', categoryId: 'neurology', moduleLabels: m.TRANSIENT_GLOBAL_AMNESIA_MODULE_LABELS, citations: m.TRANSIENT_GLOBAL_AMNESIA_CITATIONS, criticalActions: m.TRANSIENT_GLOBAL_AMNESIA_CRITICAL_ACTIONS };
        },
        'mammalian-bite': async () => {
            const m = await import('../data/trees/mammalian-bite.js');
            return { nodes: m.MAMMALIAN_BITE_NODES, entryNodeId: 'mb-start', categoryId: 'emergency-medicine', moduleLabels: m.MAMMALIAN_BITE_MODULE_LABELS, citations: m.MAMMALIAN_BITE_CITATIONS };
        },
        'febrile-seizure': async () => {
            const m = await import('../data/trees/febrile-seizure.js');
            return { nodes: m.FEBSZ_NODES, entryNodeId: 'febsz-start', categoryId: 'pediatrics', moduleLabels: m.FEBSZ_MODULE_LABELS, citations: m.FEBSZ_CITATIONS, criticalActions: m.FEBSZ_CRITICAL_ACTIONS };
        },
        'peritoneal-dialysis': async () => {
            const m = await import('../data/trees/peritoneal-dialysis.js');
            return { nodes: m.PERITONEAL_DIALYSIS_NODES, entryNodeId: 'pd-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.PERITONEAL_DIALYSIS_MODULE_LABELS, citations: m.PERITONEAL_DIALYSIS_CITATIONS, criticalActions: m.PERITONEAL_DIALYSIS_CRITICAL_ACTIONS };
        },
        'adult-pharyngitis': async () => {
            const m = await import('../data/trees/adult-pharyngitis.js');
            return { nodes: m.ADULT_PHARYNGITIS_NODES, entryNodeId: 'ap-start', categoryId: 'ent', moduleLabels: m.ADULT_PHARYNGITIS_MODULE_LABELS, citations: m.ADULT_PHARYNGITIS_CITATIONS, criticalActions: m.ADULT_PHARYNGITIS_CRITICAL_ACTIONS };
        },
        'penile-zipper-release': async () => {
            const m = await import('../data/trees/penile-zipper-release.js');
            return { nodes: m.PENILE_ZIPPER_RELEASE_NODES, entryNodeId: 'pzr-start', categoryId: 'procedures', moduleLabels: m.PENILE_ZIPPER_RELEASE_MODULE_LABELS, citations: m.PENILE_ZIPPER_RELEASE_CITATIONS, criticalActions: m.PENILE_ZIPPER_RELEASE_CRITICAL_ACTIONS };
        },
        'opioid-toxicity': async () => {
            const m = await import('../data/trees/opioid-toxicity.js');
            return { nodes: m.OPIOID_TOXICITY_NODES, entryNodeId: 'opioid-toxicity-start', categoryId: 'toxicology', moduleLabels: m.OPIOID_TOXICITY_MODULE_LABELS, citations: m.OPIOID_TOXICITY_CITATIONS, criticalActions: m.OPIOID_TOXICITY_CRITICAL_ACTIONS };
        },
        'sedative-hypnotic-toxicity': async () => {
            const m = await import('../data/trees/sedative-hypnotic-toxicity.js');
            return { nodes: m.SEDATIVE_HYPNOTIC_TOXICITY_NODES, entryNodeId: 'sedative-hypnotic-toxicity-start', categoryId: 'toxicology', moduleLabels: m.SEDATIVE_HYPNOTIC_TOXICITY_MODULE_LABELS, citations: m.SEDATIVE_HYPNOTIC_TOXICITY_CITATIONS, criticalActions: m.SEDATIVE_HYPNOTIC_TOXICITY_CRITICAL_ACTIONS };
        },
        'anticholinergic-toxicity': async () => {
            const m = await import('../data/trees/anticholinergic-toxicity.js');
            return { nodes: m.ANTICHOLINERGIC_TOXICITY_NODES, entryNodeId: 'anticholinergic-toxicity-start', categoryId: 'toxicology', moduleLabels: m.ANTICHOLINERGIC_TOXICITY_MODULE_LABELS, citations: m.ANTICHOLINERGIC_TOXICITY_CITATIONS, criticalActions: m.ANTICHOLINERGIC_TOXICITY_CRITICAL_ACTIONS };
        },
        'hepatic-encephalopathy': async () => {
            const m = await import('../data/trees/hepatic-encephalopathy.js');
            return { nodes: m.HEPATIC_ENCEPHALOPATHY_NODES, entryNodeId: 'hepatic-encephalopathy-start', categoryId: 'gastroenterology', moduleLabels: m.HEPATIC_ENCEPHALOPATHY_MODULE_LABELS, citations: m.HEPATIC_ENCEPHALOPATHY_CITATIONS, criticalActions: m.HEPATIC_ENCEPHALOPATHY_CRITICAL_ACTIONS };
        },
        'wernicke-encephalopathy': async () => {
            const m = await import('../data/trees/wernicke-encephalopathy.js');
            return { nodes: m.WERNICKE_ENCEPHALOPATHY_NODES, entryNodeId: 'wernicke-encephalopathy-start', categoryId: 'neurology', moduleLabels: m.WERNICKE_ENCEPHALOPATHY_MODULE_LABELS, citations: m.WERNICKE_ENCEPHALOPATHY_CITATIONS, criticalActions: m.WERNICKE_ENCEPHALOPATHY_CRITICAL_ACTIONS };
        },
        'hypercapnic-respiratory-failure': async () => {
            const m = await import('../data/trees/hypercapnic-respiratory-failure.js');
            return { nodes: m.HYPERCAPNIC_RESPIRATORY_FAILURE_NODES, entryNodeId: 'hypercapnic-respiratory-failure-start', categoryId: 'critical-care', moduleLabels: m.HYPERCAPNIC_RESPIRATORY_FAILURE_MODULE_LABELS, citations: m.HYPERCAPNIC_RESPIRATORY_FAILURE_CITATIONS, criticalActions: m.HYPERCAPNIC_RESPIRATORY_FAILURE_CRITICAL_ACTIONS };
        },
        'brain-abscess': async () => {
            const m = await import('../data/trees/brain-abscess.js');
            return { nodes: m.BRAIN_ABSCESS_NODES, entryNodeId: 'brain-abscess-start', categoryId: 'infectious-disease', moduleLabels: m.BRAIN_ABSCESS_MODULE_LABELS, citations: m.BRAIN_ABSCESS_CITATIONS, criticalActions: m.BRAIN_ABSCESS_CRITICAL_ACTIONS };
        },
        'autoimmune-encephalitis': async () => {
            const m = await import('../data/trees/autoimmune-encephalitis.js');
            return { nodes: m.AUTOIMMUNE_ENCEPHALITIS_NODES, entryNodeId: 'autoimmune-encephalitis-start', categoryId: 'neurology', moduleLabels: m.AUTOIMMUNE_ENCEPHALITIS_MODULE_LABELS, citations: m.AUTOIMMUNE_ENCEPHALITIS_CITATIONS, criticalActions: m.AUTOIMMUNE_ENCEPHALITIS_CRITICAL_ACTIONS };
        },
        'alcohol-intoxication': async () => {
            const m = await import('../data/trees/alcohol-intoxication.js');
            return { nodes: m.ALCOHOL_INTOXICATION_NODES, entryNodeId: 'alcohol-intoxication-start', categoryId: 'toxicology', moduleLabels: m.ALCOHOL_INTOXICATION_MODULE_LABELS, citations: m.ALCOHOL_INTOXICATION_CITATIONS, criticalActions: m.ALCOHOL_INTOXICATION_CRITICAL_ACTIONS };
        },
        'abnormal-bleeding-bruising-hub': async () => {
            const m = await import('../data/trees/abnormal-bleeding-bruising-hub.js');
            return { nodes: m.ABNORMAL_BLEEDING_BRUISING_HUB_NODES, entryNodeId: 'abb-start', categoryId: 'emergency-medicine', moduleLabels: m.ABNORMAL_BLEEDING_BRUISING_HUB_MODULE_LABELS, citations: m.ABNORMAL_BLEEDING_BRUISING_HUB_CITATIONS, criticalActions: m.ABNORMAL_BLEEDING_BRUISING_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'endophthalmitis': async () => {
            const m = await import('../data/trees/endophthalmitis.js');
            return { nodes: m.ENDOPHTHALMITIS_NODES, entryNodeId: 'endo-start', categoryId: 'ophthalmology', moduleLabels: m.ENDOPHTHALMITIS_MODULE_LABELS, citations: m.ENDOPHTHALMITIS_CITATIONS, criticalActions: m.ENDOPHTHALMITIS_CRITICAL_ACTIONS };
        },
        'retinal-detachment': async () => {
            const m = await import('../data/trees/retinal-detachment.js');
            return { nodes: m.RETINAL_DETACHMENT_NODES, entryNodeId: 'rd-start', categoryId: 'ophthalmology', moduleLabels: m.RETINAL_DETACHMENT_MODULE_LABELS, citations: m.RETINAL_DETACHMENT_CITATIONS, criticalActions: m.RETINAL_DETACHMENT_CRITICAL_ACTIONS };
        },
        'anterior-uveitis': async () => {
            const m = await import('../data/trees/anterior-uveitis.js');
            return { nodes: m.ANTERIOR_UVEITIS_NODES, entryNodeId: 'uv-start', categoryId: 'ophthalmology', moduleLabels: m.ANTERIOR_UVEITIS_MODULE_LABELS, citations: m.ANTERIOR_UVEITIS_CITATIONS, criticalActions: m.ANTERIOR_UVEITIS_CRITICAL_ACTIONS };
        },
        'hyphema': async () => {
            const m = await import('../data/trees/hyphema.js');
            return { nodes: m.HYPHEMA_NODES, entryNodeId: 'hy-start', categoryId: 'ophthalmology', moduleLabels: m.HYPHEMA_MODULE_LABELS, citations: m.HYPHEMA_CITATIONS, criticalActions: m.HYPHEMA_CRITICAL_ACTIONS };
        },
        'febrile-neutropenia': async () => {
            const m = await import('../data/trees/febrile-neutropenia.js');
            return { nodes: m.FEBRILE_NEUTROPENIA_NODES, entryNodeId: 'fnp-start', categoryId: 'infectious-disease', moduleLabels: m.FEBRILE_NEUTROPENIA_MODULE_LABELS, citations: m.FEBRILE_NEUTROPENIA_CITATIONS, criticalActions: m.FEBRILE_NEUTROPENIA_CRITICAL_ACTIONS };
        },
        'spinal-epidural-abscess': async () => {
            const m = await import('../data/trees/spinal-epidural-abscess.js');
            return { nodes: m.SPINAL_EPIDURAL_ABSCESS_NODES, entryNodeId: 'sea-start', categoryId: 'infectious-disease', moduleLabels: m.SPINAL_EPIDURAL_ABSCESS_MODULE_LABELS, citations: m.SPINAL_EPIDURAL_ABSCESS_CITATIONS, criticalActions: m.SPINAL_EPIDURAL_ABSCESS_CRITICAL_ACTIONS };
        },
        'cellulitis': async () => {
            const m = await import('../data/trees/cellulitis.js');
            return { nodes: m.CELLULITIS_NODES, entryNodeId: 'cel-start', categoryId: 'infectious-disease', moduleLabels: m.CELLULITIS_MODULE_LABELS, citations: m.CELLULITIS_CITATIONS, criticalActions: m.CELLULITIS_CRITICAL_ACTIONS };
        },
        'influenza-covid': async () => {
            const m = await import('../data/trees/influenza-covid.js');
            return { nodes: m.INFLUENZA_COVID_NODES, entryNodeId: 'flu-start', categoryId: 'infectious-disease', moduleLabels: m.INFLUENZA_COVID_MODULE_LABELS, citations: m.INFLUENZA_COVID_CITATIONS, criticalActions: m.INFLUENZA_COVID_CRITICAL_ACTIONS };
        },
        'tickborne-rickettsial': async () => {
            const m = await import('../data/trees/tickborne-rickettsial.js');
            return { nodes: m.TICKBORNE_RICKETTSIAL_NODES, entryNodeId: 'tbr-start', categoryId: 'infectious-disease', moduleLabels: m.TICKBORNE_RICKETTSIAL_MODULE_LABELS, citations: m.TICKBORNE_RICKETTSIAL_CITATIONS, criticalActions: m.TICKBORNE_RICKETTSIAL_CRITICAL_ACTIONS };
        },
        'diverticulitis': async () => {
            const m = await import('../data/trees/diverticulitis.js');
            return { nodes: m.DIVERTICULITIS_NODES, entryNodeId: 'divert-start', categoryId: 'gastroenterology', moduleLabels: m.DIVERTICULITIS_MODULE_LABELS, citations: m.DIVERTICULITIS_CITATIONS, criticalActions: m.DIVERTICULITIS_CRITICAL_ACTIONS };
        },
        'epiglottitis': async () => {
            const m = await import('../data/trees/epiglottitis.js');
            return { nodes: m.EPIGLOTTITIS_NODES, entryNodeId: 'epg-start', categoryId: 'ent', moduleLabels: m.EPIGLOTTITIS_MODULE_LABELS, citations: m.EPIGLOTTITIS_CITATIONS, criticalActions: m.EPIGLOTTITIS_CRITICAL_ACTIONS };
        },
        'ovarian-torsion': async () => {
            const m = await import('../data/trees/ovarian-torsion.js');
            return { nodes: m.OVARIAN_TORSION_NODES, entryNodeId: 'ovt-start', categoryId: 'ob-gyn', moduleLabels: m.OVARIAN_TORSION_MODULE_LABELS, citations: m.OVARIAN_TORSION_CITATIONS, criticalActions: m.OVARIAN_TORSION_CRITICAL_ACTIONS };
        },
        'peripartum-infection': async () => {
            const m = await import('../data/trees/peripartum-infection.js');
            return { nodes: m.PERIPARTUM_INFECTION_NODES, entryNodeId: 'ppi-start', categoryId: 'ob-gyn', moduleLabels: m.PERIPARTUM_INFECTION_MODULE_LABELS, citations: m.PERIPARTUM_INFECTION_CITATIONS, criticalActions: m.PERIPARTUM_INFECTION_CRITICAL_ACTIONS };
        },
        'fever-hub': async () => {
            const m = await import('../data/trees/fever-hub.js');
            return { nodes: m.FEVER_HUB_NODES, entryNodeId: 'fev-start', categoryId: 'emergency-medicine', moduleLabels: m.FEVER_HUB_MODULE_LABELS, citations: m.FEVER_HUB_CITATIONS, criticalActions: m.FEVER_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'acute-kidney-injury': async () => {
            const m = await import('../data/trees/acute-kidney-injury.js');
            return { nodes: m.ACUTE_KIDNEY_INJURY_NODES, entryNodeId: 'aki-start', categoryId: 'nephro-rheum-endo', moduleLabels: m.ACUTE_KIDNEY_INJURY_MODULE_LABELS, citations: m.ACUTE_KIDNEY_INJURY_CITATIONS, criticalActions: m.ACUTE_KIDNEY_INJURY_CRITICAL_ACTIONS };
        },
        'decompensated-cirrhosis': async () => {
            const m = await import('../data/trees/decompensated-cirrhosis.js');
            return { nodes: m.DECOMPENSATED_CIRRHOSIS_NODES, entryNodeId: 'cirr-start', categoryId: 'gastroenterology', moduleLabels: m.DECOMPENSATED_CIRRHOSIS_MODULE_LABELS, citations: m.DECOMPENSATED_CIRRHOSIS_CITATIONS, criticalActions: m.DECOMPENSATED_CIRRHOSIS_CRITICAL_ACTIONS };
        },
        'eczema-contact-dermatitis': async () => {
            const m = await import('../data/trees/eczema-contact-dermatitis.js');
            return { nodes: m.ECZEMA_CONTACT_DERMATITIS_NODES, entryNodeId: 'ecz-start', categoryId: 'dermatology', moduleLabels: m.ECZEMA_CONTACT_DERMATITIS_MODULE_LABELS, citations: m.ECZEMA_CONTACT_DERMATITIS_CITATIONS, criticalActions: m.ECZEMA_CONTACT_DERMATITIS_CRITICAL_ACTIONS };
        },
        'elder-mistreatment': async () => {
            const m = await import('../data/trees/elder-mistreatment.js');
            return { nodes: m.ELDER_MISTREATMENT_NODES, entryNodeId: 'elm-start', categoryId: 'emergency-medicine', moduleLabels: m.ELDER_MISTREATMENT_MODULE_LABELS, citations: m.ELDER_MISTREATMENT_CITATIONS, criticalActions: m.ELDER_MISTREATMENT_CRITICAL_ACTIONS };
        },
        'esophageal-rupture': async () => {
            const m = await import('../data/trees/esophageal-rupture.js');
            return { nodes: m.ESOPHAGEAL_RUPTURE_NODES, entryNodeId: 'esr-start', categoryId: 'gastroenterology', moduleLabels: m.ESOPHAGEAL_RUPTURE_MODULE_LABELS, citations: m.ESOPHAGEAL_RUPTURE_CITATIONS, criticalActions: m.ESOPHAGEAL_RUPTURE_CRITICAL_ACTIONS };
        },
        'herpes-zoster': async () => {
            const m = await import('../data/trees/herpes-zoster.js');
            return { nodes: m.HERPES_ZOSTER_NODES, entryNodeId: 'zos-start', categoryId: 'infectious-disease', moduleLabels: m.HERPES_ZOSTER_MODULE_LABELS, citations: m.HERPES_ZOSTER_CITATIONS, criticalActions: m.HERPES_ZOSTER_CRITICAL_ACTIONS };
        },
        'hip-fracture': async () => {
            const m = await import('../data/trees/hip-fracture.js');
            return { nodes: m.HIP_FRACTURE_NODES, entryNodeId: 'hfx-start', categoryId: 'orthopedics', moduleLabels: m.HIP_FRACTURE_MODULE_LABELS, citations: m.HIP_FRACTURE_CITATIONS, criticalActions: m.HIP_FRACTURE_CRITICAL_ACTIONS };
        },
        'neonatal-jaundice': async () => {
            const m = await import('../data/trees/neonatal-jaundice.js');
            return { nodes: m.NEONATAL_JAUNDICE_NODES, entryNodeId: 'nnj-start', categoryId: 'pediatrics', moduleLabels: m.NEONATAL_JAUNDICE_MODULE_LABELS, citations: m.NEONATAL_JAUNDICE_CITATIONS, criticalActions: m.NEONATAL_JAUNDICE_CRITICAL_ACTIONS };
        },
        'peptic-ulcer-disease': async () => {
            const m = await import('../data/trees/peptic-ulcer-disease.js');
            return { nodes: m.PEPTIC_ULCER_DISEASE_NODES, entryNodeId: 'pud-start', categoryId: 'gastroenterology', moduleLabels: m.PEPTIC_ULCER_DISEASE_MODULE_LABELS, citations: m.PEPTIC_ULCER_DISEASE_CITATIONS, criticalActions: m.PEPTIC_ULCER_DISEASE_CRITICAL_ACTIONS };
        },
        'perforated-viscus': async () => {
            const m = await import('../data/trees/perforated-viscus.js');
            return { nodes: m.PERFORATED_VISCUS_NODES, entryNodeId: 'perf-start', categoryId: 'gastroenterology', moduleLabels: m.PERFORATED_VISCUS_MODULE_LABELS, citations: m.PERFORATED_VISCUS_CITATIONS, criticalActions: m.PERFORATED_VISCUS_CRITICAL_ACTIONS };
        },
        'pregnancy-liver-disease': async () => {
            const m = await import('../data/trees/pregnancy-liver-disease.js');
            return { nodes: m.PREGNANCY_LIVER_DISEASE_NODES, entryNodeId: 'pld-start', categoryId: 'ob-gyn', moduleLabels: m.PREGNANCY_LIVER_DISEASE_MODULE_LABELS, citations: m.PREGNANCY_LIVER_DISEASE_CITATIONS, criticalActions: m.PREGNANCY_LIVER_DISEASE_CRITICAL_ACTIONS };
        },
        'scabies-lice': async () => {
            const m = await import('../data/trees/scabies-lice.js');
            return { nodes: m.SCABIES_LICE_NODES, entryNodeId: 'scab-start', categoryId: 'dermatology', moduleLabels: m.SCABIES_LICE_MODULE_LABELS, citations: m.SCABIES_LICE_CITATIONS, criticalActions: m.SCABIES_LICE_CRITICAL_ACTIONS };
        },
        'stimulant-toxicity': async () => {
            const m = await import('../data/trees/stimulant-toxicity.js');
            return { nodes: m.STIMULANT_TOXICITY_NODES, entryNodeId: 'stm-start', categoryId: 'toxicology', moduleLabels: m.STIMULANT_TOXICITY_MODULE_LABELS, citations: m.STIMULANT_TOXICITY_CITATIONS, criticalActions: m.STIMULANT_TOXICITY_CRITICAL_ACTIONS };
        },
        'tmj-disorder': async () => {
            const m = await import('../data/trees/tmj-disorder.js');
            return { nodes: m.TMJ_DISORDER_NODES, entryNodeId: 'tmj-start', categoryId: 'ent', moduleLabels: m.TMJ_DISORDER_MODULE_LABELS, citations: m.TMJ_DISORDER_CITATIONS, criticalActions: m.TMJ_DISORDER_CRITICAL_ACTIONS };
        },
        'urticaria': async () => {
            const m = await import('../data/trees/urticaria.js');
            return { nodes: m.URTICARIA_NODES, entryNodeId: 'urt-start', categoryId: 'dermatology', moduleLabels: m.URTICARIA_MODULE_LABELS, citations: m.URTICARIA_CITATIONS, criticalActions: m.URTICARIA_CRITICAL_ACTIONS };
        },
        'vaginitis': async () => {
            const m = await import('../data/trees/vaginitis.js');
            return { nodes: m.VAGINITIS_NODES, entryNodeId: 'vgn-start', categoryId: 'ob-gyn', moduleLabels: m.VAGINITIS_MODULE_LABELS, citations: m.VAGINITIS_CITATIONS, criticalActions: m.VAGINITIS_CRITICAL_ACTIONS };
        },
        'heart-block': async () => {
            const m = await import('../data/trees/heart-block.js');
            return { nodes: m.HEART_BLOCK_NODES, entryNodeId: 'hb-start', categoryId: 'cardiology', moduleLabels: m.HEART_BLOCK_MODULE_LABELS, citations: m.HEART_BLOCK_CITATIONS, criticalActions: m.HEART_BLOCK_CRITICAL_ACTIONS };
        },
        'brash-syndrome': async () => {
            const m = await import('../data/trees/brash-syndrome.js');
            return { nodes: m.BRASH_SYNDROME_NODES, entryNodeId: 'brash-start', categoryId: 'cardiology', moduleLabels: m.BRASH_SYNDROME_MODULE_LABELS, citations: m.BRASH_SYNDROME_CITATIONS, criticalActions: m.BRASH_SYNDROME_CRITICAL_ACTIONS };
        },
        'cholinergic-toxicity': async () => {
            const m = await import('../data/trees/cholinergic-toxicity.js');
            return { nodes: m.CHOLINERGIC_TOXICITY_NODES, entryNodeId: 'chol-start', categoryId: 'toxicology', moduleLabels: m.CHOLINERGIC_TOXICITY_MODULE_LABELS, citations: m.CHOLINERGIC_TOXICITY_CITATIONS, criticalActions: m.CHOLINERGIC_TOXICITY_CRITICAL_ACTIONS };
        },
        'malignant-hyperthermia': async () => {
            const m = await import('../data/trees/malignant-hyperthermia.js');
            return { nodes: m.MALIGNANT_HYPERTHERMIA_NODES, entryNodeId: 'mh-start', categoryId: 'anesthesia-airway', moduleLabels: m.MALIGNANT_HYPERTHERMIA_MODULE_LABELS, citations: m.MALIGNANT_HYPERTHERMIA_CITATIONS, criticalActions: m.MALIGNANT_HYPERTHERMIA_CRITICAL_ACTIONS };
        },
        'pertussis': async () => {
            const m = await import('../data/trees/pertussis.js');
            return { nodes: m.PERTUSSIS_NODES, entryNodeId: 'pert-start', categoryId: 'infectious-disease', moduleLabels: m.PERTUSSIS_MODULE_LABELS, citations: m.PERTUSSIS_CITATIONS, criticalActions: m.PERTUSSIS_CRITICAL_ACTIONS };
        },
        'acute-bronchitis': async () => {
            const m = await import('../data/trees/acute-bronchitis.js');
            return { nodes: m.ACUTE_BRONCHITIS_NODES, entryNodeId: 'bron-start', categoryId: 'critical-care', moduleLabels: m.ACUTE_BRONCHITIS_MODULE_LABELS, citations: m.ACUTE_BRONCHITIS_CITATIONS, criticalActions: m.ACUTE_BRONCHITIS_CRITICAL_ACTIONS };
        },
        'peds-gastroenteritis': async () => {
            const m = await import('../data/trees/peds-gastroenteritis.js');
            return { nodes: m.PEDS_GASTROENTERITIS_NODES, entryNodeId: 'pge-start', categoryId: 'pediatrics', moduleLabels: m.PEDS_GASTROENTERITIS_MODULE_LABELS, citations: m.PEDS_GASTROENTERITIS_CITATIONS, criticalActions: m.PEDS_GASTROENTERITIS_CRITICAL_ACTIONS };
        },
        'ischemic-colitis': async () => {
            const m = await import('../data/trees/ischemic-colitis.js');
            return { nodes: m.ISCHEMIC_COLITIS_NODES, entryNodeId: 'isc-start', categoryId: 'gastroenterology', moduleLabels: m.ISCHEMIC_COLITIS_MODULE_LABELS, citations: m.ISCHEMIC_COLITIS_CITATIONS, criticalActions: m.ISCHEMIC_COLITIS_CRITICAL_ACTIONS };
        },
        'pres': async () => {
            const m = await import('../data/trees/pres.js');
            return { nodes: m.PRES_NODES, entryNodeId: 'pres-start', categoryId: 'neurology', moduleLabels: m.PRES_MODULE_LABELS, citations: m.PRES_CITATIONS, criticalActions: m.PRES_CRITICAL_ACTIONS };
        },
        'basilar-occlusion': async () => {
            const m = await import('../data/trees/basilar-occlusion.js');
            return { nodes: m.BASILAR_OCCLUSION_NODES, entryNodeId: 'bao-start', categoryId: 'neurology', moduleLabels: m.BASILAR_OCCLUSION_MODULE_LABELS, citations: m.BASILAR_OCCLUSION_CITATIONS, criticalActions: m.BASILAR_OCCLUSION_CRITICAL_ACTIONS };
        },
        'superficial-vein-thrombosis': async () => {
            const m = await import('../data/trees/superficial-vein-thrombosis.js');
            return { nodes: m.SUPERFICIAL_VEIN_THROMBOSIS_NODES, entryNodeId: 'supv-start', categoryId: 'cardiology', moduleLabels: m.SUPERFICIAL_VEIN_THROMBOSIS_MODULE_LABELS, citations: m.SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS, criticalActions: m.SUPERFICIAL_VEIN_THROMBOSIS_CRITICAL_ACTIONS };
        },
        'psoas-abscess': async () => {
            const m = await import('../data/trees/psoas-abscess.js');
            return { nodes: m.PSOAS_ABSCESS_NODES, entryNodeId: 'psoas-start', categoryId: 'infectious-disease', moduleLabels: m.PSOAS_ABSCESS_MODULE_LABELS, citations: m.PSOAS_ABSCESS_CITATIONS, criticalActions: m.PSOAS_ABSCESS_CRITICAL_ACTIONS };
        },
        'scfe': async () => {
            const m = await import('../data/trees/scfe.js');
            return { nodes: m.SCFE_NODES, entryNodeId: 'scfe-start', categoryId: 'orthopedics', moduleLabels: m.SCFE_MODULE_LABELS, citations: m.SCFE_CITATIONS, criticalActions: m.SCFE_CRITICAL_ACTIONS };
        },
        'bone-metastasis': async () => {
            const m = await import('../data/trees/bone-metastasis.js');
            return { nodes: m.BONE_METASTASIS_NODES, entryNodeId: 'bmet-start', categoryId: 'heme-onc', moduleLabels: m.BONE_METASTASIS_MODULE_LABELS, citations: m.BONE_METASTASIS_CITATIONS, criticalActions: m.BONE_METASTASIS_CRITICAL_ACTIONS };
        },
        'acute-lymphadenitis': async () => {
            const m = await import('../data/trees/acute-lymphadenitis.js');
            return { nodes: m.ACUTE_LYMPHADENITIS_NODES, entryNodeId: 'lnad-start', categoryId: 'infectious-disease', moduleLabels: m.ACUTE_LYMPHADENITIS_MODULE_LABELS, citations: m.ACUTE_LYMPHADENITIS_CITATIONS, criticalActions: m.ACUTE_LYMPHADENITIS_CRITICAL_ACTIONS };
        },
        'new-leukemia-lymphoma': async () => {
            const m = await import('../data/trees/new-leukemia-lymphoma.js');
            return { nodes: m.NEW_LEUKEMIA_LYMPHOMA_NODES, entryNodeId: 'leuk-start', categoryId: 'heme-onc', moduleLabels: m.NEW_LEUKEMIA_LYMPHOMA_MODULE_LABELS, citations: m.NEW_LEUKEMIA_LYMPHOMA_CITATIONS, criticalActions: m.NEW_LEUKEMIA_LYMPHOMA_CRITICAL_ACTIONS };
        },
        'postpartum-psychosis': async () => {
            const m = await import('../data/trees/postpartum-psychosis.js');
            return { nodes: m.POSTPARTUM_PSYCHOSIS_NODES, entryNodeId: 'ppp-start', categoryId: 'psychiatry', moduleLabels: m.POSTPARTUM_PSYCHOSIS_MODULE_LABELS, citations: m.POSTPARTUM_PSYCHOSIS_CITATIONS, criticalActions: m.POSTPARTUM_PSYCHOSIS_CRITICAL_ACTIONS };
        },
        'lung-mass': async () => {
            const m = await import('../data/trees/lung-mass.js');
            return { nodes: m.LUNG_MASS_NODES, entryNodeId: 'lmass-start', categoryId: 'critical-care', moduleLabels: m.LUNG_MASS_MODULE_LABELS, citations: m.LUNG_MASS_CITATIONS, criticalActions: m.LUNG_MASS_CRITICAL_ACTIONS };
        },
        'bradycardia-hub': async () => {
            const m = await import('../data/trees/bradycardia-hub.js');
            return { nodes: m.BRADYCARDIA_HUB_NODES, entryNodeId: 'brdy-start', categoryId: 'emergency-medicine', moduleLabels: m.BRADYCARDIA_HUB_MODULE_LABELS, citations: m.BRADYCARDIA_HUB_CITATIONS, criticalActions: m.BRADYCARDIA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'cough-hub': async () => {
            const m = await import('../data/trees/cough-hub.js');
            return { nodes: m.COUGH_HUB_NODES, entryNodeId: 'cough-start', categoryId: 'emergency-medicine', moduleLabels: m.COUGH_HUB_MODULE_LABELS, citations: m.COUGH_HUB_CITATIONS, criticalActions: m.COUGH_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'diarrhea-hub': async () => {
            const m = await import('../data/trees/diarrhea-hub.js');
            return { nodes: m.DIARRHEA_HUB_NODES, entryNodeId: 'dhub-start', categoryId: 'emergency-medicine', moduleLabels: m.DIARRHEA_HUB_MODULE_LABELS, citations: m.DIARRHEA_HUB_CITATIONS, criticalActions: m.DIARRHEA_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'double-vision-hub': async () => {
            const m = await import('../data/trees/double-vision-hub.js');
            return { nodes: m.DOUBLE_VISION_HUB_NODES, entryNodeId: 'dblv-start', categoryId: 'emergency-medicine', moduleLabels: m.DOUBLE_VISION_HUB_MODULE_LABELS, citations: m.DOUBLE_VISION_HUB_CITATIONS, criticalActions: m.DOUBLE_VISION_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
        'extremity-pain-hub': async () => {
            const m = await import('../data/trees/extremity-pain-hub.js');
            return { nodes: m.EXTREMITY_PAIN_HUB_NODES, entryNodeId: 'limb-start', categoryId: 'emergency-medicine', moduleLabels: m.EXTREMITY_PAIN_HUB_MODULE_LABELS, citations: m.EXTREMITY_PAIN_HUB_CITATIONS, criticalActions: m.EXTREMITY_PAIN_HUB_CRITICAL_ACTIONS, type: 'hub' };
        },
    };
    const loader = TREE_IMPORTS[treeId];
    if (!loader)
        return null;
    return loader();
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
