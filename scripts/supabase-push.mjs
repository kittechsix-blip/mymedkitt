#!/usr/bin/env node
// =====================================================================
// MedKitt — Supabase REST Push
// Reads compiled JS data and pushes directly to Supabase via REST API.
// No SQL editor, no copy-paste. Just run it.
//
// Usage:
//   node scripts/supabase-push.mjs <consult-id>              # New consult (full insert)
//   node scripts/supabase-push.mjs <consult-id> --update     # Update existing nodes
//   node scripts/supabase-push.mjs <consult-id> --drugs id1,id2
//   node scripts/supabase-push.mjs <consult-id> --info-pages id1,id2
//   node scripts/supabase-push.mjs <consult-id> --dry-run    # Preview without pushing
//
// Requires: SUPABASE_SERVICE_ROLE_KEY in .env
// =====================================================================

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { nodeRowFromDecisionNode } from './node-row.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, '..');
const docsDir = resolve(projectRoot, 'docs');
const envPath = resolve(projectRoot, '.env');

// ---------------------------------------------------------------------------
// Load .env
// ---------------------------------------------------------------------------
function loadEnv() {
  if (!existsSync(envPath)) {
    console.error('ERROR: No .env file found. Need SUPABASE_SERVICE_ROLE_KEY.');
    process.exit(1);
  }
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const match = line.match(/^([A-Z_]+)=(.+)$/);
    if (match) env[match[1]] = match[2].trim();
  }
  return env;
}

const env = loadEnv();
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!SERVICE_KEY) {
  console.error('ERROR: SUPABASE_SERVICE_ROLE_KEY not found in .env');
  process.exit(1);
}

const BASE = 'https://kzzqloklnxlqbccxbxgr.supabase.co/rest/v1';
const HEADERS = {
  'apikey': SERVICE_KEY,
  'Authorization': `Bearer ${SERVICE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=minimal',
};

// ---------------------------------------------------------------------------
// CLI args
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
const consultId = args.find(a => !a.startsWith('--'));
const isUpdate = args.includes('--update');
const isDryRun = args.includes('--dry-run');
// R7 / R15 / Phase 8.2 — staged-then-flip support. Skips the category_trees
// upsert so the consult is hidden from category lists until a separate
// visibility flip pushes those rows. Decision tree rows + citations + nodes
// still write so smoke checks pass.
const isNoVisibility = args.includes('--no-visibility');
// R12 / Phase 8a — capture a pre-push snapshot to .deploy-state/snapshots/
// before any write. Lets `supabase-rollback.mjs` restore exact prior state.
const isSnapshotFirst = args.includes('--snapshot-first');

if (!consultId) {
  console.error('Usage: node scripts/supabase-push.mjs <consult-id> [--update] [--dry-run] [--no-visibility] [--snapshot-first] [--drugs id1,id2] [--info-pages id1,id2]');
  process.exit(1);
}

function getArgList(flag) {
  const idx = args.indexOf(flag);
  if (idx === -1 || idx + 1 >= args.length) return [];
  return args[idx + 1].split(',').map(s => s.trim()).filter(Boolean);
}

const drugIds = getArgList('--drugs');
const updateDrugIds = getArgList('--update-drugs');
const infoPageIds = getArgList('--info-pages');


const CROSS_LISTINGS = {
  'clonidine-toxicity': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'clon-start' }],
  'pediatric-bradycardia': [{ categoryId: 'cardiology', displayTitle: null, displaySubtitle: null, entryNodeId: 'pbr-start' }],
  'emergency-pacing': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'epace-start' }, { categoryId: 'procedures', displayTitle: null, displaySubtitle: null, entryNodeId: 'epace-start' }],
  'extremity-pain-hub': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'limb-start' }],
  'binocular-vision-loss-hub': [{ categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'bvl-start' }, { categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'bvl-start' }],
  'double-vision-hub': [{ categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'dblv-start' }, { categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'dblv-start' }],
  'diarrhea-hub': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'dhub-start' }],
  'cough-hub': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'cough-start' }],
  'bradycardia-hub': [{ categoryId: 'cardiology', displayTitle: null, displaySubtitle: null, entryNodeId: 'brdy-start' }],
  'lung-mass': [{ categoryId: 'heme-onc', displayTitle: null, displaySubtitle: null, entryNodeId: 'lmass-start' }],
  'postpartum-psychosis': [{ categoryId: 'ob-gyn', displayTitle: null, displaySubtitle: null, entryNodeId: 'ppp-start' }],
  'new-leukemia-lymphoma': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'leuk-start' }],
  'acute-lymphadenitis': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'lnad-start' }, { categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'lnad-start' }],
  'bone-metastasis': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'bmet-start' }],
  'scfe': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'scfe-start' }],
  'psoas-abscess': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'psoas-start' }, { categoryId: 'trauma-surg', displayTitle: null, displaySubtitle: null, entryNodeId: 'psoas-start' }],
  'superficial-vein-thrombosis': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'supv-start' }, { categoryId: 'heme-onc', displayTitle: null, displaySubtitle: null, entryNodeId: 'supv-start' }],
  'basilar-occlusion': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'bao-start' }, { categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'bao-start' }],
  'pres': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'pres-start' }, { categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'pres-start' }],
  'ischemic-colitis': [{ categoryId: 'trauma-surg', displayTitle: null, displaySubtitle: null, entryNodeId: 'isc-start' }],
  'peds-gastroenteritis': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'pge-start' }, { categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'pge-start' }],
  'acute-bronchitis': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'bron-start' }],
  'pertussis': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'pert-start' }],
  'malignant-hyperthermia': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'mh-start' }],
  'cholinergic-toxicity': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'chol-start' }],
  'brash-syndrome': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'brash-start' }, { categoryId: 'nephro-rheum-endo', displayTitle: null, displaySubtitle: null, entryNodeId: 'brash-start' }],
  'heart-block': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'hb-start' }],
  'vaginitis': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'vgn-start' }],
  'urticaria': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'urt-start' }],
  'tmj-disorder': [{ categoryId: 'procedures', displayTitle: null, displaySubtitle: null, entryNodeId: 'tmj-start' }],
  'stimulant-toxicity': [{ categoryId: 'psychiatry', displayTitle: null, displaySubtitle: null, entryNodeId: 'stm-start' }],
  'scabies-lice': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'scab-start' }],
  'pregnancy-liver-disease': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'pld-start' }],
  'perforated-viscus': [{ categoryId: 'trauma-surg', displayTitle: null, displaySubtitle: null, entryNodeId: 'perf-start' }],
  'neonatal-jaundice': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'nnj-start' }],
  'hip-fracture': [{ categoryId: 'trauma-surg', displayTitle: null, displaySubtitle: null, entryNodeId: 'hfx-start' }],
  'herpes-zoster': [{ categoryId: 'dermatology', displayTitle: null, displaySubtitle: null, entryNodeId: 'zos-start' }],
  'esophageal-rupture': [{ categoryId: 'trauma-surg', displayTitle: null, displaySubtitle: null, entryNodeId: 'esr-start' }],
  'elder-mistreatment': [{ categoryId: 'psychiatry', displayTitle: null, displaySubtitle: null, entryNodeId: 'elm-start' }],
  'eczema-contact-dermatitis': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'ecz-start' }],
  'decompensated-cirrhosis': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'cirr-start' }],
  'acute-kidney-injury': [{ categoryId: 'critical-care', displayTitle: null, displaySubtitle: null, entryNodeId: 'aki-start' }],
  'fever-hub': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'fev-start' }],
  'endophthalmitis': [{ categoryId: 'infectious-disease' }],
  'hyphema': [{ categoryId: 'trauma-surg' }],
  'febrile-neutropenia': [{ categoryId: 'heme-onc' }],
  'spinal-epidural-abscess': [{ categoryId: 'neurology' }],
  'cellulitis': [{ categoryId: 'dermatology' }],
  'influenza-covid': [{ categoryId: 'critical-care' }],
  'tickborne-rickettsial': [{ categoryId: 'dermatology' }],
  'diverticulitis': [{ categoryId: 'trauma-surg' }],
  'epiglottitis': [{ categoryId: 'anesthesia-airway' }, { categoryId: 'pediatrics' }, { categoryId: 'infectious-disease' }],
  'ovarian-torsion': [{ categoryId: 'emergency-medicine' }],
  'peripartum-infection': [{ categoryId: 'infectious-disease' }],
  'facial-swelling-hub': [{ categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'fs-start' }],
  'mucormycosis': [{ categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'mucor-start' }],
  'facial-fractures': [{ categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'ffx-start' }],
  'odontogenic-infection': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'odi-start' }],
  'parotitis-mumps': [{ categoryId: 'infectious-disease', displayTitle: null, displaySubtitle: null, entryNodeId: 'paro-start' }],
  'hyperglycemia-ed': [{ categoryId: 'nephro-rheum-endo' }],
  'hypertension': [{ categoryId: 'cardiology' }],
  'paracentesis': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: 'Spontaneous bacterial peritonitis (SBP), cirrhosis, ascites, ceftriaxone and albumin', entryNodeId: 'para-start' }],
  // Headache Hub (Phase 7) — canonical EM; cross-list into Neurology per PLAN.md R5.
  'headache-hub':     [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'hh-start' }],
  'unilateral-facial-pain-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'ufp-start' }],
  'chest-pain-hub':   [{ categoryId: 'cardiology', displayTitle: null, displaySubtitle: null, entryNodeId: 'cp-start' }],
  'transplant-patient-ed': [{ categoryId: 'emergency-medicine', displayTitle: null, displaySubtitle: null, entryNodeId: 'tpe-start' }],
  'dyspnea-hub':      [{ categoryId: 'critical-care', displayTitle: 'Shortness of Breath Hub', displaySubtitle: null, entryNodeId: 'dysp-start' }],
  'altered-mental-status-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'ams-start' }],
  'generalized-weakness-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'gw-start' }],
  'dizziness-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'diz-start' }],
  'neck-pain-hub': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'np-start' }],
  'back-pain-hub': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'bp-start' }],
  'monocular-vision-loss-hub': [{ categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'mvl-start' }],
  // Optic Neuropathy Hub — canonical ophthalmology; cross-list into neurology per spec.
  'optic-neuropathy-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'on-hub-start' }],
  'new-onset-psychosis-hub': [{ categoryId: 'psychiatry', displayTitle: null, displaySubtitle: null, entryNodeId: 'nop-start' }],
  'pelvic-pain-female-hub': [{ categoryId: 'ob-gyn', displayTitle: null, displaySubtitle: null, entryNodeId: 'ppf-start' }],
  'vaginal-bleeding-hub': [{ categoryId: 'ob-gyn', displayTitle: null, displaySubtitle: null, entryNodeId: 'vb-start' }],
  'crying-infant-hub': [{ categoryId: 'pediatrics', displayTitle: null, displaySubtitle: null, entryNodeId: 'ci-start' }],
  'abdominal-pain-hub': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'ap-start' }],
  'anorectal-bleeding-hub': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'arb-start' }],
  'hip-pain-hub': [{ categoryId: 'orthopedics', displayTitle: null, displaySubtitle: null, entryNodeId: 'hip-start' }],
  'dysuria-hub': [{ categoryId: 'urology', displayTitle: null, displaySubtitle: null, entryNodeId: 'dys-start' }],
  'painless-scrotal-swelling-hub': [{ categoryId: 'urology', displayTitle: null, displaySubtitle: null, entryNodeId: 'psm-sick-check' }],
  'unilateral-leg-swelling-hub': [{ categoryId: 'vascular', displayTitle: null, displaySubtitle: null, entryNodeId: 'uls-sick-check' }],
  'generalized-pruritus-hub': [{ categoryId: 'dermatology', displayTitle: null, displaySubtitle: null, entryNodeId: 'prur-start' }],
  'proximal-weakness-hub': [{ categoryId: 'neurology', displayTitle: null, displaySubtitle: null, entryNodeId: 'pmw-sick-check' }],
  'behavior-change-hub': [{ categoryId: 'psychiatry', displayTitle: null, displaySubtitle: null, entryNodeId: 'beh-start' }],
  'sore-throat-hub': [{ categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'st-start' }],
  'otalgia-hub': [{ categoryId: 'ent', displayTitle: null, displaySubtitle: null, entryNodeId: 'otalgia-sick-check' }],
  'gi-bleed-hub': [{ categoryId: 'gastroenterology', displayTitle: null, displaySubtitle: null, entryNodeId: 'gib-start' }],
  'culture-positive-results-ed': [{ categoryId: 'emergency-medicine' }],
  'pe-treatment':     [{ categoryId: 'emergency-medicine' }],
  'pep':              [{ categoryId: 'emergency-medicine' }],
  'stroke':           [{ categoryId: 'emergency-medicine' }],
  'nstemi':           [{ categoryId: 'emergency-medicine' }],
  'potassium':        [{ categoryId: 'emergency-medicine' }],
  'sodium':           [{ categoryId: 'emergency-medicine' }],
  'uti-peds':         [{ categoryId: 'emergency-medicine' }],
  'bronchiolitis':    [{ categoryId: 'emergency-medicine' }],
  'peds-fever':       [{ categoryId: 'emergency-medicine' }],
  'neonatal-resus':   [{ categoryId: 'emergency-medicine' }],
  'pedi-resus-numbers': [{ categoryId: 'emergency-medicine' }],
  'chest-tube':       [{ categoryId: 'procedures', displayTitle: 'Tube Thoracostomy', displaySubtitle: 'Preparation → Insertion → Management', entryNodeId: 'ctube-anatomy' }],
  'priapism':         [{ categoryId: 'urology' }],
  'lateral-canthotomy': [{ categoryId: 'ophthalmology', displayTitle: null, displaySubtitle: null, entryNodeId: 'lcc-start' }],
  'afib-rvr':         [{ categoryId: 'procedures', displayTitle: 'Synchronized Cardioversion', displaySubtitle: 'A-Fib RVR: Stability → Cardioversion Protocol' }],
  'chs':              [{ categoryId: 'emergency-medicine' }],
  'diarrhea':         [{ categoryId: 'emergency-medicine' }],
  'hiv':              [{ categoryId: 'emergency-medicine' }],
  'sah':              [{ categoryId: 'emergency-medicine' }],
  'delirium':         [{ categoryId: 'emergency-medicine' }],
  'excited-delirium': [{ categoryId: 'critical-care' }, { categoryId: 'psychiatry' }, { categoryId: 'toxicology' }],
  'sickle-cell':      [{ categoryId: 'pediatrics' }],
  'vp-shunt':         [{ categoryId: 'pediatrics', displayTitle: 'VP Shunt Complications', displaySubtitle: 'Recognition → Malfunction vs Infection → Imaging/U/S → ICP Rescue → Shunt Tap → Disposition', entryNodeId: 'vps-start' }],
  'sepsis':           [{ categoryId: 'critical-care' }],
  'rhabdomyolysis':   [{ categoryId: 'emergency-medicine' }],
  'ed-methadone':     [{ categoryId: 'toxicology' }],
  'cvst':             [{ categoryId: 'neurology' }],
  'ct-decision-support': [{ categoryId: 'emergency-medicine' }],
  'malaria':             [{ categoryId: 'emergency-medicine' }],
  'cardiac-arrest':      [{ categoryId: 'cardiology' }],
  'pea-arrest':          [{ categoryId: 'cardiology' }],
  'bradycardic-arrest':  [{ categoryId: 'cardiology' }],
  'ventricular-tachycardia': [{ categoryId: 'cardiology' }],
  'wide-complex-tachycardia': [{ categoryId: 'cardiology' }],
  'post-rosc':           [{ categoryId: 'cardiology' }],
  'refractory-vfvt':     [{ categoryId: 'emergency-medicine' }],
  'torsades-de-pointes': [{ categoryId: 'emergency-medicine' }],
  'asthma-exacerbation': [{ categoryId: 'emergency-medicine' }],
  'cricothyrotomy': [{ categoryId: 'procedures' }],
  'pph':            [{ categoryId: 'emergency-medicine' }],
  'amaurosis-fugax': [{ categoryId: 'neurology' }],
};

const reg = TREE_REGISTRY[consultId];
if (!reg) {
  console.error(`Unknown consult ID: "${consultId}". Known IDs:\n  ${Object.keys(TREE_REGISTRY).join(', ')}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// REST helpers — FAIL-CLOSED (R7 / Round 2 H1 / Round 4 H3)
//
// These helpers used to log on non-2xx but return `false`, and most call sites
// (`await supaUpsert(...)`) discarded the return value. A mid-push failure
// would log to stderr but the script would continue, eventually exiting 0 —
// the cache/git phase then advanced on a half-built tree.
//
// Now: every non-2xx throws. Module-level `await`s propagate the rejection,
// which surfaces as an unhandled-rejection process exit with code 1 — exactly
// what the staged-then-flip flow needs to gate `/deploy code-only`.
// ---------------------------------------------------------------------------
async function supaPost(table, data) {
  if (isDryRun) {
    console.log(`  [DRY RUN] POST ${table}: ${Array.isArray(data) ? data.length + ' rows' : '1 row'}`);
    return true;
  }
  const res = await fetch(`${BASE}/${table}`, {
    method: 'POST',
    headers: { ...HEADERS, 'Prefer': 'return=minimal,resolution=merge-duplicates' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`POST ${table} failed: ${res.status} ${err}`);
  }
  return true;
}

async function supaUpsert(table, data) {
  if (isDryRun) {
    console.log(`  [DRY RUN] UPSERT ${table}: ${Array.isArray(data) ? data.length + ' rows' : '1 row'}`);
    return true;
  }
  const res = await fetch(`${BASE}/${table}`, {
    method: 'POST',
    headers: { ...HEADERS, 'Prefer': 'return=minimal,resolution=merge-duplicates' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`UPSERT ${table} failed: ${res.status} ${err}`);
  }
  return true;
}

async function supaDelete(table, filter) {
  if (isDryRun) {
    console.log(`  [DRY RUN] DELETE ${table} where ${filter}`);
    return true;
  }
  const res = await fetch(`${BASE}/${table}?${filter}`, {
    method: 'DELETE',
    headers: HEADERS,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`DELETE ${table} (filter=${filter}) failed: ${res.status} ${err}`);
  }
  return true;
}

async function supaPatch(table, filter, data) {
  if (isDryRun) {
    console.log(`  [DRY RUN] PATCH ${table} where ${filter}`);
    return true;
  }
  const res = await fetch(`${BASE}/${table}?${filter}`, {
    method: 'PATCH',
    headers: HEADERS,
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`PATCH ${table} (filter=${filter}) failed: ${res.status} ${err}`);
  }
  return true;
}

// ---------------------------------------------------------------------------
// Load compiled data
// ---------------------------------------------------------------------------
console.log(`\n📦 Loading tree data for "${consultId}"...`);

const treeModule = await import(pathToFileURL(resolve(docsDir, 'data', 'trees', `${consultId}.js`)).href);
const nodes = treeModule[`${reg.prefix}_NODES`];
const moduleLabels = treeModule[`${reg.prefix}_MODULE_LABELS`];
const citations = treeModule[`${reg.prefix}_CITATIONS`];

if (!nodes || !moduleLabels || !citations) {
  console.error(`Could not find exports: ${reg.prefix}_NODES, ${reg.prefix}_MODULE_LABELS, ${reg.prefix}_CITATIONS`);
  process.exit(1);
}

console.log(`  ${nodes.length} nodes, ${moduleLabels.length} modules, ${citations.length} citations`);

// Load categories for display title/subtitle
const catModule = await import(pathToFileURL(resolve(docsDir, 'data', 'categories.js')).href);
const categories = catModule.DEFAULT_CATEGORIES || catModule.default?.DEFAULT_CATEGORIES || [];
function findTreeInCategory(catId, treeId) {
  const cat = categories.find(c => c.id === catId);
  if (!cat) return null;
  return cat.decisionTrees?.find(t => t.id === treeId) || null;
}

// Fall back to ANY category that lists the consult. The registry's categoryId and
// the app's category lists disagree for ~50 consults; without this the title was
// silently overwritten with the consult id on --update.
const primaryListing = findTreeInCategory(reg.categoryId, consultId)
  || categories.map(c => c.decisionTrees?.find(t => t.id === consultId)).find(Boolean)
  || null;
const treeTitle = primaryListing?.title || consultId;
const treeSubtitle = primaryListing?.subtitle || '';
const treeVersion = primaryListing?.version || '1.0';
const treeNodeCount = primaryListing?.nodeCount || nodes.length;

// ---------------------------------------------------------------------------
// Optional pre-push snapshot (R12 / Phase 8a — rollback prep)
// ---------------------------------------------------------------------------
if (isSnapshotFirst) {
  console.log(`\n📸 Snapshot before push (--snapshot-first)...`);
  const { spawnSync } = await import('child_process');
  const snap = spawnSync('node', [
    resolve(__dirname, 'supabase-snapshot.mjs'),
    consultId,
  ], { stdio: 'inherit' });
  if (snap.status !== 0) {
    throw new Error(`supabase-snapshot.mjs exited non-zero (${snap.status}); aborting push to keep rollback safe.`);
  }
}

// ---------------------------------------------------------------------------
// Push to Supabase
// ---------------------------------------------------------------------------
console.log(`\n🚀 Pushing "${consultId}" to Supabase...${isDryRun ? ' (DRY RUN)' : ''}${isNoVisibility ? ' (HIDDEN — category_trees skipped)' : ''}`);

if (!isUpdate) {
  // ---- FULL INSERT (new consult) ----

  // 1. decision_trees metadata
  console.log('\n1️⃣  decision_trees...');
  await supaUpsert('decision_trees', {
    id: consultId,
    title: treeTitle,
    subtitle: treeSubtitle,
    version: treeVersion,
    node_count: treeNodeCount,
    entry_node_id: reg.entryNodeId,
    module_labels: moduleLabels,
  });

  // 2. category_trees (SKIPPED when --no-visibility: staged-then-flip hides the
  // tree from category lists until a separate visibility flip writes these rows).
  if (isNoVisibility) {
    console.log('2️⃣  category_trees... SKIPPED (--no-visibility, staging mode)');
  } else {
    console.log('2️⃣  category_trees...');
    const catRows = [
      { category_id: reg.categoryId, tree_id: consultId, display_title: null, display_subtitle: null, entry_node_id: reg.entryNodeId, sort_order: 0 },
    ];
    const crossListings = CROSS_LISTINGS[consultId] || [];
    crossListings.forEach((cl, idx) => {
      catRows.push({
        category_id: cl.categoryId,
        tree_id: consultId,
        display_title: cl.displayTitle || null,
        display_subtitle: cl.displaySubtitle || null,
        entry_node_id: cl.entryNodeId || null,
        sort_order: idx + 1,
      });
    });
    await supaUpsert('category_trees', catRows);
  }

  // 3. tree_citations (delete + insert)
  console.log(`3️⃣  tree_citations (${citations.length})...`);
  await supaDelete('tree_citations', `tree_id=eq.${consultId}`);
  if (citations.length > 0) {
    const citRows = citations.map(c => ({
      tree_id: consultId,
      num: c.num,
      text: c.text,
    }));
    await supaPost('tree_citations', citRows);
  }

  // 4. decision_nodes (delete + insert in batches)
  console.log(`4️⃣  decision_nodes (${nodes.length})...`);
  await supaDelete('decision_nodes', `tree_id=eq.${consultId}`);

  // Convert nodes to Supabase format
  const nodeRows = nodes.map((n, i) => nodeRowFromDecisionNode(n, consultId, i));

  // Batch insert (Supabase has row limits)
  const BATCH_SIZE = 50;
  for (let i = 0; i < nodeRows.length; i += BATCH_SIZE) {
    const batch = nodeRows.slice(i, i + BATCH_SIZE);
    const ok = await supaPost('decision_nodes', batch);
    if (ok) {
      console.log(`    Inserted nodes ${i + 1}-${Math.min(i + BATCH_SIZE, nodeRows.length)}`);
    }
  }

} else {
  // ---- UPDATE MODE (existing consult, just update nodes) ----
  console.log('\n🔄 Update mode — patching existing nodes...');

  // Delete and re-insert all nodes (cleanest approach for updates)
  console.log(`  Replacing ${nodes.length} nodes...`);
  await supaDelete('decision_nodes', `tree_id=eq.${consultId}`);

  const nodeRows = nodes.map((n, i) => nodeRowFromDecisionNode(n, consultId, i));

  const BATCH_SIZE = 50;
  for (let i = 0; i < nodeRows.length; i += BATCH_SIZE) {
    const batch = nodeRows.slice(i, i + BATCH_SIZE);
    const ok = await supaPost('decision_nodes', batch);
    if (ok) {
      console.log(`    Inserted nodes ${i + 1}-${Math.min(i + BATCH_SIZE, nodeRows.length)}`);
    }
  }

  // Also update citations
  console.log(`  Replacing ${citations.length} citations...`);
  await supaDelete('tree_citations', `tree_id=eq.${consultId}`);
  if (citations.length > 0) {
    await supaPost('tree_citations', citations.map(c => ({
      tree_id: consultId, num: c.num, text: c.text,
    })));
  }

  // Update metadata
  await supaPatch('decision_trees', `id=eq.${consultId}`, {
    title: treeTitle,
    subtitle: treeSubtitle,
    version: treeVersion,
    node_count: treeNodeCount,
    entry_node_id: reg.entryNodeId,
    module_labels: moduleLabels,
  });

  // Keep the primary category listing's entry node in step with the registry.
  // Cross-listing rows are left alone (null = "use the tree's entry").
  if (!isNoVisibility) {
    await supaPatch('category_trees', `category_id=eq.${reg.categoryId}&tree_id=eq.${consultId}`, {
      entry_node_id: reg.entryNodeId,
    });
  }
}

// 5. Drugs (if specified)
if (drugIds.length > 0 || updateDrugIds.length > 0) {
  console.log(`\n💊 Drugs...`);
  const drugModule = await import(pathToFileURL(resolve(docsDir, 'data', 'drug-store.js')).href);
  const allDrugs = drugModule.ALL_DRUGS || drugModule.default?.ALL_DRUGS || [];

  // Convert camelCase drug object to snake_case Supabase columns
  function drugToSnakeCase(drug) {
    return {
      id: drug.id,
      name: drug.name,
      generic_name: drug.genericName,
      drug_class: drug.drugClass,
      route: drug.route,
      indications: drug.indications,
      dosing: drug.dosing,
      contraindications: drug.contraindications || null,
      cautions: drug.cautions || null,
      monitoring: drug.monitoring || null,
      notes: drug.notes || null,
      image: drug.image || null,
      citations: drug.citations || [],
    };
  }

  for (const did of drugIds) {
    const drug = allDrugs.find(d => d.id === did);
    if (!drug) { console.error(`  Drug not found: ${did}`); continue; }
    await supaUpsert('drugs', drugToSnakeCase(drug));
    console.log(`  Inserted: ${did}`);
  }

  for (const did of updateDrugIds) {
    const drug = allDrugs.find(d => d.id === did);
    if (!drug) { console.error(`  Drug not found: ${did}`); continue; }
    await supaPatch('drugs', `id=eq.${did}`, drugToSnakeCase(drug));
    console.log(`  Updated: ${did}`);
  }
}

// 6. Info pages (if specified)
if (infoPageIds.length > 0) {
  console.log(`\n📄 Info pages...`);
  const infoModule = await import(pathToFileURL(resolve(docsDir, 'data', 'info-pages.js')).href);
  const allInfoPages = infoModule.INFO_PAGES || infoModule.default?.INFO_PAGES || {};

  for (const pid of infoPageIds) {
    const page = allInfoPages[pid];
    if (!page) { console.error(`  Info page not found: ${pid}`); continue; }
    await supaUpsert('info_pages', {
      id: pid,
      title: page.title,
      subtitle: page.subtitle || null,
      sections: page.sections || [],
      citations: page.citations || [],
      shareable: page.shareable ?? false,
      sort_order: 0,
    });
    console.log(`  Inserted: ${pid}`);
  }
}

console.log(`\n✅ Done! "${consultId}" pushed to Supabase.${isDryRun ? ' (DRY RUN — nothing was actually pushed)' : ''}\n`);
