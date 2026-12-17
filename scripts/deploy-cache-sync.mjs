#!/usr/bin/env node
// =====================================================================
// MedKitt — Deploy Cache Sync
// Automates the three-tier cache problem:
//   1. Detects which tree/node/drug data changed via git diff
//   2. Generates Supabase UPDATE SQL for changed fields
//   3. Bumps DATA_VERSION in cache-db (src + docs) to force IndexedDB wipe
//   4. Bumps SW cache version in docs/sw.js
//
// Usage: node scripts/deploy-cache-sync.mjs [--dry-run] [--skip-data-version] [--skip-sw]
//
// Run AFTER compiling TypeScript and BEFORE committing.
// =====================================================================

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'fs';
import { resolve, dirname, join, relative } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { execSync } from 'child_process';
import { createHash } from 'crypto';
import { TREE_REGISTRY } from './tree-registry.mjs';
import { collectAssets } from './sw-precache-classify.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, '..');
const docsDir = resolve(projectRoot, 'docs');

// ---------------------------------------------------------------------------
// CLI flags
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const skipDataVersion = args.includes('--skip-data-version');
const skipSW = args.includes('--skip-sw');

if (dryRun) console.log('🔍 DRY RUN — no files will be modified\n');

// ---------------------------------------------------------------------------
// 1. Detect changed tree files via git diff
// ---------------------------------------------------------------------------
console.log('=== Step 1: Detecting changed tree data ===\n');

let diffOutput = '';
try {
  // Compare staged + unstaged changes against HEAD for tree source files
  diffOutput = execSync(
    'git diff HEAD -- src/data/trees/*.ts src/data/drug-store.ts src/data/info-pages.ts',
    { cwd: projectRoot, encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 }
  );
} catch (e) {
  // git diff returns exit code 1 when there are differences
  if (e.stdout) diffOutput = e.stdout;
}

if (!diffOutput.trim()) {
  console.log('No tree/drug/info-page data changes detected in git diff.');
  console.log('Skipping Supabase UPDATE SQL generation.\n');
} else {
  // Parse which files changed.
  // The diff header line looks like: `diff --git a/PATH_A b/PATH_B`.
  // The path may contain spaces only if quoted, but tree filenames don't, so a
  // non-greedy "match until the next space" works: it stops at the boundary
  // between PATH_A and ` b/...`.
  const changedFiles = new Set();
  for (const line of diffOutput.split('\n')) {
    const match = line.match(/^diff --git a\/(src\/data\/[^ \t]+\.ts) /);
    if (match) changedFiles.add(match[1]);
  }
  console.log('Changed data files:');
  for (const f of changedFiles) console.log(`  • ${f}`);
  console.log('');

  // ---------------------------------------------------------------------------
  // 2. Generate UPDATE SQL for changed tree/node data
  // ---------------------------------------------------------------------------
  const treeFiles = [...changedFiles].filter(f => f.startsWith('src/data/trees/'));

  if (treeFiles.length > 0) {
    console.log('=== Step 2: Generating Supabase UPDATE SQL ===\n');
    // TREE_REGISTRY is the shared registry imported at the top of this file —
    // single source of truth, kept in sync across all deploy/push scripts.

    const sqlLines = [];
    sqlLines.push('-- =====================================================================');
    sqlLines.push(`-- MedKitt — Auto-generated UPDATE SQL for changed nodes`);
    sqlLines.push(`-- Generated: ${new Date().toISOString().slice(0, 10)}`);
    sqlLines.push('-- Review carefully, then paste into Supabase SQL Editor.');
    sqlLines.push('-- =====================================================================');
    sqlLines.push('');
    sqlLines.push('BEGIN;');
    sqlLines.push('');

    let totalUpdates = 0;

    for (const treeFile of treeFiles) {
      const treeId = treeFile.replace('src/data/trees/', '').replace('.ts', '');
      const reg = TREE_REGISTRY[treeId];
      if (!reg) {
        console.log(`  ⚠ Unknown tree "${treeId}" — skipping`);
        continue;
      }

      console.log(`  Processing: ${treeId}`);

      // Load the CURRENT compiled version (what we're deploying)
      const compiledPath = resolve(docsDir, 'data', 'trees', `${treeId}.js`);
      if (!existsSync(compiledPath)) {
        console.log(`    ⚠ Compiled file not found: ${compiledPath}`);
        continue;
      }

      let treeModule;
      try {
        treeModule = await import(pathToFileURL(compiledPath).href);
      } catch (e) {
        console.log(`    ⚠ Failed to import ${compiledPath}: ${e.message}`);
        continue;
      }

      const currentNodes = treeModule[`${reg.prefix}_NODES`];
      if (!currentNodes) {
        console.log(`    ⚠ No ${reg.prefix}_NODES export found`);
        continue;
      }

      // Load the OLD version from git HEAD
      let oldNodesData;
      try {
        oldNodesData = execSync(
          `git show HEAD:docs/data/trees/${treeId}.js`,
          { cwd: projectRoot, encoding: 'utf-8', maxBuffer: 5 * 1024 * 1024 }
        );
      } catch (e) {
        // File doesn't exist in HEAD — it's a brand new tree, use full INSERT instead
        console.log(`    → New tree (not in HEAD). Use generate-supabase-sql.mjs for full INSERT.`);
        continue;
      }

      // Parse old nodes by writing to temp file and importing
      const tmpPath = resolve(projectRoot, `.tmp-old-${treeId}.js`);
      writeFileSync(tmpPath, oldNodesData, 'utf-8');
      let oldModule;
      try {
        oldModule = await import(pathToFileURL(tmpPath).href + `?t=${Date.now()}`);
      } catch (e) {
        console.log(`    ⚠ Failed to parse old version: ${e.message}`);
        try { execSync(`rm -f ${tmpPath}`); } catch (_) {}
        continue;
      }
      try { execSync(`rm -f ${tmpPath}`, { cwd: projectRoot }); } catch (_) {}

      const oldNodes = oldModule[`${reg.prefix}_NODES`] || [];
      const oldNodeMap = new Map(oldNodes.map(n => [n.id, n]));

      // Compare each current node against old
      let treeUpdates = 0;
      const nodeFields = ['type', 'module', 'title', 'body', 'citation', 'options', 'inputs', 'next', 'recommendation', 'treatment', 'confidence', 'images', 'calculatorLinks', 'summary', 'skippable', 'safetyLevel', 'whenToUse', 'pearls', 'evidence'];

      for (const node of currentNodes) {
        const oldNode = oldNodeMap.get(node.id);
        if (!oldNode) {
          // New node — needs INSERT, not UPDATE. The full INSERT script handles this.
          sqlLines.push(`-- NEW NODE: ${node.id} — use generate-supabase-sql.mjs for full INSERT`);
          continue;
        }

        // Find changed fields
        const changes = [];
        for (const field of nodeFields) {
          const oldVal = JSON.stringify(oldNode[field] ?? null);
          const newVal = JSON.stringify(node[field] ?? null);
          if (oldVal !== newVal) {
            changes.push({ field, oldVal, newVal, newRaw: node[field] });
          }
        }

        if (changes.length === 0) continue;

        treeUpdates++;
        totalUpdates++;

        sqlLines.push(`-- Node: ${node.id} (${changes.length} field(s) changed)`);

        // Build the full data JSONB replacement (safest approach — replaces entire data column)
        const nodeData = {};
        for (const field of nodeFields) {
          if (node[field] !== undefined && node[field] !== null) {
            nodeData[field] = node[field];
          }
        }

        const escapedJson = JSON.stringify(nodeData).replace(/'/g, "''");
        sqlLines.push(`UPDATE decision_nodes SET data = '${escapedJson}'::jsonb`);
        sqlLines.push(`WHERE id = '${node.id}' AND tree_id = '${treeId}';`);
        sqlLines.push('');
      }

      // Check for deleted nodes
      for (const oldNode of oldNodes) {
        const stillExists = currentNodes.find(n => n.id === oldNode.id);
        if (!stillExists) {
          sqlLines.push(`-- DELETED NODE: ${oldNode.id}`);
          sqlLines.push(`DELETE FROM decision_nodes WHERE id = '${oldNode.id}' AND tree_id = '${treeId}';`);
          sqlLines.push('');
          totalUpdates++;
        }
      }

      // Check module labels and citations
      const oldModuleLabels = oldModule[`${reg.prefix}_MODULE_LABELS`] || [];
      const currentModuleLabels = treeModule[`${reg.prefix}_MODULE_LABELS`] || [];
      if (JSON.stringify(oldModuleLabels) !== JSON.stringify(currentModuleLabels)) {
        const escapedLabels = JSON.stringify(currentModuleLabels).replace(/'/g, "''");
        sqlLines.push(`-- Module labels changed`);
        sqlLines.push(`UPDATE decision_trees SET module_labels = '${escapedLabels}'::jsonb`);
        sqlLines.push(`WHERE id = '${treeId}';`);
        sqlLines.push('');
        totalUpdates++;
      }

      const oldCitations = oldModule[`${reg.prefix}_CITATIONS`] || [];
      const currentCitations = treeModule[`${reg.prefix}_CITATIONS`] || [];
      if (JSON.stringify(oldCitations) !== JSON.stringify(currentCitations)) {
        sqlLines.push(`-- Citations changed — DELETE and re-INSERT`);
        sqlLines.push(`DELETE FROM tree_citations WHERE tree_id = '${treeId}';`);
        for (const c of currentCitations) {
          const escapedText = String(c.text).replace(/'/g, "''");
          sqlLines.push(`INSERT INTO tree_citations (tree_id, num, text) VALUES ('${treeId}', ${c.num}, '${escapedText}');`);
        }
        sqlLines.push('');
        totalUpdates++;
      }

      console.log(`    → ${treeUpdates} update(s) generated`);
    }

    sqlLines.push('COMMIT;');

    // Write SQL file
    if (totalUpdates > 0) {
      const sqlFile = resolve(projectRoot, 'supabase-hotfix-update.sql');
      if (!dryRun) {
        writeFileSync(sqlFile, sqlLines.join('\n'), 'utf-8');
        console.log(`\n✅ UPDATE SQL written to: supabase-hotfix-update.sql (${totalUpdates} changes)`);
      } else {
        console.log(`\n📝 Would write ${totalUpdates} changes to supabase-hotfix-update.sql`);
        console.log('\nPreview:');
        console.log(sqlLines.join('\n'));
      }
    } else {
      console.log('\n✅ No node-level changes detected — no UPDATE SQL needed.');
    }
  }

  // Check for drug changes
  if (changedFiles.has('src/data/drug-store.ts')) {
    console.log('\n⚠ Drug store changed — review manually or use:');
    console.log('  node scripts/generate-supabase-sql.mjs <tree-id> --update-drugs <drug-ids>');
  }

  if (changedFiles.has('src/data/info-pages.ts')) {
    console.log('\n⚠ Info pages changed — review manually or use:');
    console.log('  node scripts/generate-supabase-sql.mjs <tree-id> --info-pages <page-ids>');
  }
}

// ---------------------------------------------------------------------------
// 3. Bump DATA_VERSION in cache-db (forces IndexedDB wipe on all users)
// ---------------------------------------------------------------------------
if (!skipDataVersion) {
  console.log('\n=== Step 3: Bumping DATA_VERSION ===\n');

  const srcFile = resolve(projectRoot, 'src/services/cache-db.ts');
  const docsFile = resolve(projectRoot, 'docs/services/cache-db.js');

  const srcContent = readFileSync(srcFile, 'utf-8');
  const match = srcContent.match(/const DATA_VERSION = (\d+);/);
  if (!match) {
    console.log('⚠ Could not find DATA_VERSION in cache-db.ts');
  } else {
    const oldVersion = parseInt(match[1]);
    const newVersion = oldVersion + 1;

    if (!dryRun) {
      // Update src
      const newSrcContent = srcContent.replace(
        `const DATA_VERSION = ${oldVersion};`,
        `const DATA_VERSION = ${newVersion};`
      );
      writeFileSync(srcFile, newSrcContent, 'utf-8');

      // Update compiled docs
      const docsContent = readFileSync(docsFile, 'utf-8');
      const newDocsContent = docsContent.replace(
        `const DATA_VERSION = ${oldVersion};`,
        `const DATA_VERSION = ${newVersion};`
      );
      writeFileSync(docsFile, newDocsContent, 'utf-8');

      console.log(`✅ DATA_VERSION: ${oldVersion} → ${newVersion} (both src + docs)`);
      console.log('   Users\' IndexedDB will wipe on next app load.');
    } else {
      console.log(`📝 Would bump DATA_VERSION: ${oldVersion} → ${newVersion}`);
    }
  }
} else {
  console.log('\n⏭ Skipping DATA_VERSION bump (--skip-data-version)');
}

// ---------------------------------------------------------------------------
// 4. Bump SW cache version (triggers service worker update)
// ---------------------------------------------------------------------------
if (!skipSW) {
  console.log('\n=== Step 4: Bumping SW cache version ===\n');

  const swFile = resolve(projectRoot, 'docs/sw.js');
  const swContent = readFileSync(swFile, 'utf-8');
  const swMatch = swContent.match(/const CACHE_NAME = 'medkitt-v(\d+)';/);

  if (!swMatch) {
    console.log('⚠ Could not find CACHE_NAME in sw.js');
  } else {
    const oldSW = parseInt(swMatch[1]);
    const newSW = oldSW + 1;

    if (!dryRun) {
      const newSwContent = swContent.replace(
        `const CACHE_NAME = 'medkitt-v${oldSW}';`,
        `const CACHE_NAME = 'medkitt-v${newSW}';`
      );
      writeFileSync(swFile, newSwContent, 'utf-8');
      console.log(`✅ SW cache: medkitt-v${oldSW} → medkitt-v${newSW}`);
    } else {
      console.log(`📝 Would bump SW cache: medkitt-v${oldSW} → medkitt-v${newSW}`);
    }
  }
} else {
  console.log('\n⏭ Skipping SW cache bump (--skip-sw)');
}

// ---------------------------------------------------------------------------
// 4.5. Regenerate search-node-index.json if any tree changed.
//      The in-app search bar's "node body" index is a pre-baked JSON. If a
//      tree edit ships without rebuilding this JSON, the search bar's
//      in-consult hits go stale (still works against the prior snapshot).
//      Cheap to run (~150ms) — always regenerate on deploy so it stays fresh.
//      Carry-forward: was a manual step until 2026-05-26; now part of every
//      deploy so the index never drifts.
// ---------------------------------------------------------------------------
console.log('\n=== Step 4.5: Regenerating in-app search node index ===\n');

// node-tree-map.json backs the bare `#/node/<id>` route (src/services/node-resolver.ts).
// It MUST be regenerated alongside the search index: a consult renamed or a node id
// changed without rebuilding it turns working in-body links back into dead ends.
// Runs before Step 5 so the fresh file lands in the regenerated SW precache list.
const generatedIndexes = [
  ['search index', 'node scripts/build-search-node-index.mjs'],
  // Question search: info-page sections, whole pages, and nodes the scrape above cannot read.
  // Reads the COMPILED docs/ modules, so it must run after the playbook's compile step (it always does).
  ['search answer index', 'node scripts/build-search-answer-index.mjs'],
  ['node→consult map', 'node scripts/build-node-tree-map.mjs'],
];

if (!dryRun) {
  for (const [label, cmd] of generatedIndexes) {
    try {
      const out = execSync(cmd, { cwd: projectRoot, encoding: 'utf-8' });
      // Trim and prefix each line so the wrap is obvious in deploy logs.
      out.trim().split('\n').forEach(line => console.log('  ' + line));
    } catch (e) {
      console.error(`⚠  ${label} regen failed (non-fatal):`, e.message);
    }
  }
} else {
  for (const [, cmd] of generatedIndexes) console.log(`📝 Would run: ${cmd}`);
}

// ---------------------------------------------------------------------------
// 4.6. Rebuild the app bundle (docs/bundle/): what production runs. After the version bump and
//      before Step 5, which lists its files. A failure stops the deploy: shipping without it
//      would leave every phone on the previous app while the deploy looks done.
// ---------------------------------------------------------------------------
console.log('\n=== Step 4.6: Building the app bundle ===\n');
if (!dryRun) execSync('bun scripts/build-bundle.mjs', { cwd: projectRoot, stdio: 'inherit' });
else console.log('📝 Would run: bun scripts/build-bundle.mjs');

// ---------------------------------------------------------------------------
// 5. Regenerate SW precache asset list from docs/ contents
//    Eliminates hand-maintained drift (the cause of the 2026-04 SW install
//    failure where listed files breadcrumb-nav.js, lab-parser.js, etc. didn't
//    exist on disk and cache.addAll() rejected). Walks docs/, includes app
//    code/data, excludes large clinical images and source archives.
// ---------------------------------------------------------------------------
console.log('\n=== Step 5: Regenerating SW precache asset list ===\n');

{
  const swFile = resolve(projectRoot, 'docs/sw.js');
  const startMarker = '// AUTO-GENERATED ASSETS START';
  const endMarker = '// AUTO-GENERATED ASSETS END';

  // Two-tier classification lives in scripts/sw-precache-classify.mjs (unit-tested).
  // CORE = install-time precache; LAZY = background-warmed (infographics, procedures, big media).
  const { core, lazy, bundle } = collectAssets(docsDir);
  const releases = JSON.parse(readFileSync(resolve(docsDir, 'bundle/releases.json'), 'utf-8')).releases;
  const current = new Set(releases[0].files.map(f => './bundle/' + f));
  const bundleAssets = bundle.map(f => f.path).filter(p => current.has(p));
  const bundleKeep = bundle.map(f => f.path).filter(p => !current.has(p));
  if (bundleAssets.length !== current.size) throw new Error('docs/bundle/ is missing files of the current release');
  const coreAssets = ['./', ...core.map(f => f.path)];
  const lazyAssets = lazy.map(f => f.path);
  const assets = [...coreAssets, ...lazyAssets];
  const sum = (arr) => arr.reduce((n, f) => n + f.size, 0);

  const block = [
    startMarker + ' — do not edit by hand.',
    '// Regenerated by scripts/deploy-cache-sync.mjs (walks docs/ and writes this block).',
    '// CORE_ASSETS: precached at install. LAZY_ASSETS: warmed in the background / cached on first open.',
    'const CORE_ASSETS = [',
    ...coreAssets.map(a => `  '${a}',`),
    '];',
    'const LAZY_ASSETS = [',
    ...lazyAssets.map(a => `  '${a}',`),
    '];',
    '// The app itself: file names carry a content hash, so a saved copy is never stale.',
    'const BUNDLE_ASSETS = [',
    ...bundleAssets.map(a => `  '${a}',`),
    '];',
    '// Files of earlier releases that a page left open through a deploy may still ask for.',
    'const BUNDLE_KEEP = [',
    ...bundleKeep.map(a => `  '${a}',`),
    '];',
    '// Content hash per lazy asset. The lazy cache outlives deploys, so a file replaced in place',
    '// (e.g. a corrected procedure image) is evicted and refetched when its hash changes.',
    'const LAZY_HASHES = {',
    ...lazyAssets.map(a => `  '${a}': '${createHash('sha1').update(readFileSync(resolve(docsDir, a.slice(2)))).digest('hex').slice(0, 10)}',`),
    '};',
    endMarker,
  ].join('\n');

  const swContent = readFileSync(swFile, 'utf-8');
  const re = new RegExp(
    startMarker.replace(/[/\-]/g, '\\$&') + '[\\s\\S]*?' + endMarker.replace(/[/\-]/g, '\\$&')
  );
  if (!re.test(swContent)) {
    console.log('⚠ Could not find AUTO-GENERATED ASSETS markers in docs/sw.js — skipping');
  } else {
    const newSw = swContent.replace(re, block);
    if (!dryRun) {
      writeFileSync(swFile, newSw, 'utf-8');
      console.log(`✅ SW asset list regenerated: ${coreAssets.length} core (${(sum(core)/1048576).toFixed(1)} MB) + ${bundleAssets.length} bundle (+${bundleKeep.length} kept) + ${lazyAssets.length} lazy (${(sum(lazy)/1048576).toFixed(1)} MB)`);
    } else {
      console.log(`📝 Would write ${coreAssets.length} core (${sum(core)} bytes) + ${lazyAssets.length} lazy (${sum(lazy)} bytes) entries to docs/sw.js`);
    }
  }
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log('\n=== Done ===\n');
if (diffOutput.trim()) {
  console.log('Next steps:');
  console.log('  1. Review supabase-hotfix-update.sql (if generated)');
  console.log('  2. Run: bunx tsc (recompile after DATA_VERSION bump)');
  console.log('  3. Verify exports: (use deploy checklist step 2)');
  console.log('  4. Stage all changes in src/ and docs/');
  console.log('  5. Commit, push, and sync dev fork');
  console.log('  6. Paste SQL into Supabase (if generated)');
  console.log('  7. Remind users to visit clear.html if needed');
} else {
  console.log('No data changes — just deploy normally.');
}
