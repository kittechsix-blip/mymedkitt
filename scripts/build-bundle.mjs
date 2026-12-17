#!/usr/bin/env bun
// Bundles the compiled app (docs/app.js and everything it imports) into docs/bundle/. Runs inside
// scripts/deploy-cache-sync.mjs on every deploy; by hand: bun scripts/build-bundle.mjs   (--check: verify only)
//
//   docs/bundle/<name>-<hash>.js  never change once written, so phones keep them and never re-ask.
//   docs/bundle/start.js          the ONE file that changes: data version, file-name table, entry. app.html loads it.
//   docs/bundle/releases.json     files of this release and the previous ones still served.
//
// Every import('...') is looked up in start.js's table at run time instead of being written into the importing file.
// Without that, editing one consult renames every large file that leads to it (~1.4 MB per deploy).
// Older releases stay so a page left open through a deploy can still open a consult it has not opened yet.
//
// Conflict in docs/bundle/ after a rebase: git checkout origin/main -- docs/bundle, then run this again. Never hand-merge.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join, dirname, relative, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { isAppModule } from './sw-precache-classify.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs');
const OUT = join(DOCS, 'bundle');
const KEEP_RELEASES = 12; // this one plus 11 before it
const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16);

function modules(dir = DOCS, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    const rel = relative(DOCS, full).replace(/\\/g, '/');
    if (e.isDirectory()) { if (rel !== 'bundle') modules(full, out); } else if (isAppModule(rel)) out.push(rel);
  }
  return out.sort();
}
/** Fingerprint of every compiled module: the bundle is fresh only if this still matches. */
export function sourceHash() {
  const h = createHash('sha256');
  const files = modules();
  if (files.length < 300) throw new Error(`only ${files.length} compiled modules found in docs/`);
  for (const f of files) h.update(f + '\0').update(readFileSync(join(DOCS, f))).update('\0');
  return h.digest('hex').slice(0, 16);
}

const contentHash = (files) => { const h = createHash('sha256'); for (const f of [...files].sort()) { const p = join(OUT, f); h.update(f + '\0').update(existsSync(p) ? readFileSync(p) : '').update('\0'); } return h.digest('hex').slice(0, 16); };
const git = (...a) => { try { return execFileSync('git', a, { cwd: ROOT, maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };

/** A release whose app differs from origin/main must carry higher version numbers than it, or phones keep old data. */
export function checkVersions() {
  const bad = [];
  const num = (re, b) => Number(re.exec(String(b ?? ''))?.[1] ?? 0);
  const pairs = [['docs/sw.js', /medkitt-v(\d+)/, 'CACHE_NAME'], ['docs/services/cache-db.js', /DATA_VERSION = (\d+)/, 'DATA_VERSION']];
  const same = (f) => { const b = git('show', `origin/main:${f}`); return b && Buffer.compare(b, readFileSync(join(ROOT, f))) === 0; };
  if (same('docs/bundle/start.js')) return bad;
  for (const [f, re, name] of pairs) {
    const mine = num(re, readFileSync(join(ROOT, f))), live = num(re, git('show', `origin/main:${f}`));
    if (!mine || !live) bad.push(`cannot read ${name} here or on origin/main`);
    else if (mine <= live) bad.push(`${name} is ${mine}, and origin/main already has ${live}`);
  }
  return bad;
}

/** Problems with docs/bundle/ as it stands; [] = built from the current docs/ and complete. */
export function checkBundle() {
  const bad = [];
  let rel;
  try { rel = JSON.parse(readFileSync(join(OUT, 'releases.json'), 'utf8')).releases; } catch { return ['docs/bundle/releases.json is missing or unreadable']; }
  if (rel[0].source !== sourceHash()) bad.push('docs/bundle/ was not built from the current docs/ files');
  if (contentHash(rel[0].files) !== rel[0].content) bad.push('a file in docs/bundle/ is not what the builder wrote');
  const sw = readFileSync(join(DOCS, 'sw.js'), 'utf8');
  const list = (n) => [...(new RegExp(`const ${n} = \\[([^\\]]*)\\]`).exec(sw)?.[1] ?? '').matchAll(/'\.\/bundle\/([^']+)'/g)].map((m) => m[1]).sort().join();
  const older = new Set(rel.slice(1).flatMap((r) => r.files)); for (const f of rel[0].files) older.delete(f);
  if (list('BUNDLE_ASSETS') !== [...rel[0].files].sort().join() || list('BUNDLE_KEEP') !== [...older].sort().join()) bad.push('docs/sw.js does not list the files of this bundle, so phones would not save them');
  if (sha(readFileSync(join(OUT, 'start.js'))) !== rel[0].start) bad.push('docs/bundle/start.js is not the one this release recorded');
  const want = new Set(rel.flatMap((r) => r.files));
  for (const f of want) if (!existsSync(join(OUT, f))) bad.push(`missing docs/bundle/${f}`);
  for (const f of readdirSync(OUT)) if (f.endsWith('.js') && f !== 'start.js' && !want.has(f)) bad.push(`stray docs/bundle/${f}`);
  return bad;
}

const START = (r) => `// GENERATED by scripts/build-bundle.mjs. Do not edit or hand-merge: rebuild.
// Production loads the bundle. Plain-http preview hosts (tests, local and tailnet previews) load the separate
// compiled files, so a fresh tsc shows at once; add ?bundle=1 there to open the bundle.
(function () {
  window.__MK_RELEASE = ${JSON.stringify(r)};
  var bundled = location.protocol !== 'http:' || /[?&]bundle=1(&|$)/.test(location.search);
  var dir = 'bundle/';
  if (bundled) window.__MK_RELEASE.preload.forEach(function (f) {
    var l = document.createElement('link'); l.rel = 'modulepreload'; l.href = dir + f; document.head.appendChild(l);
  });
  var s = document.createElement('script'); s.type = 'module'; s.src = bundled ? dir + window.__MK_RELEASE.entry : 'app.js';
  document.body.appendChild(s);
})();
`;

async function build() {
  const IMPORT = /\bimport\(\s*(['"])(\.[^'"]+)\1\s*\)/g;
  const targets = new Set();
  for (const f of modules()) {
    for (const m of readFileSync(join(DOCS, f), 'utf8').matchAll(IMPORT)) targets.add(relative(DOCS, resolve(DOCS, dirname(f), m[2])).replace(/\\/g, '/'));
  }
  let version = null;
  const res = await Bun.build({
    entrypoints: [join(DOCS, 'app.js'), ...[...targets].sort().map((t) => join(DOCS, t))],
    root: DOCS, target: 'browser', format: 'esm', splitting: true, minify: true,
    naming: { entry: '[name]-[hash].[ext]', chunk: 'shared-[hash].[ext]' },
    plugins: [{
      name: 'mk-release-table',
      setup(b) {
        b.onLoad({ filter: /[\\/]docs[\\/].*\.js$/ }, ({ path }) => {
          const rel = relative(DOCS, path).replace(/\\/g, '/');
          let src = readFileSync(path, 'utf8').replace(IMPORT, (_, _q, spec) =>
            `import("./" + globalThis.__MK_RELEASE.chunks[${JSON.stringify(relative(DOCS, resolve(dirname(path), spec)).replace(/\\/g, '/'))}])`);
          if (rel === 'services/cache-db.js') {
            src = src.replace(/const DATA_VERSION = (\d+);/, (_, n) => { version = Number(n); return 'const DATA_VERSION = globalThis.__MK_RELEASE.dataVersion;'; });
          }
          return { contents: src, loader: 'js' };
        });
      },
    }],
  });
  if (!res.success) { console.error(res.logs.join('\n')); throw new Error('bundle failed'); }
  if (!version) throw new Error('DATA_VERSION not found in docs/services/cache-db.js');

  // Match each entry point to its source by file name.
  const files = new Map();
  for (const o of res.outputs) files.set(basename(o.path), { text: await o.text(), kind: o.kind });
  const chunks = {}; let entry = null;
  const byName = {};
  for (const [name, f] of files) if (f.kind === 'entry-point') (byName[name.replace(/-[a-z0-9]+\.js$/, '')] ??= []).push(name);
  for (const t of ['app.js', ...targets]) {
    let c = byName[basename(t, '.js')] || [];
    if (c.length > 1) { // same file name in two folders: the one that exports what the source exports
      const want = exportNames(readFileSync(join(DOCS, t), 'utf8'));
      c = c.filter((n) => { const got = exportNames(files.get(n).text); return got.length === want.length && want.every((w) => got.includes(w)); });
    }
    if (c.length !== 1) throw new Error(`cannot match ${t} to one bundle file (${c.length})`);
    if (t === 'app.js') entry = c[0]; else chunks[t] = c[0];
  }
  for (const [name, f] of files) if (/\bimport\(\s*["'`]\.[^"'`]*["'`]\s*\)/.test(f.text)) throw new Error(`${name} still names another file directly`);

  // Files the first screen always needs, so they download together instead of one after another.
  const preload = []; const queue = [entry];
  while (queue.length) {
    const f = queue.shift(); if (preload.includes(f)) continue; preload.push(f);
    for (const m of files.get(f).text.matchAll(/(?:\bfrom|\bimport)\s*["']\.\/([^"']+)["']/g)) queue.push(m[1]);
  }

  const live = git('show', 'origin/main:docs/bundle/releases.json');
  const earlier = live ? JSON.parse(live.toString()).releases : [];
  const release = { dataVersion: version, entry, preload, chunks };
  const start = START(release);
  const now = { dataVersion: version, source: sourceHash(), start: sha(start), content: '', files: [...files.keys()].sort() };
  const releases = [now, ...earlier.filter((r) => r.start !== now.start)].slice(0, KEEP_RELEASES);

  mkdirSync(OUT, { recursive: true });
  for (const [name, f] of files) {
    const p = join(OUT, name);
    const old = existsSync(p) ? readFileSync(p, 'utf8') : git('show', `origin/main:docs/bundle/${name}`)?.toString();
    if (old != null && old !== f.text) throw new Error(`${name} would change content under the same name: phones would keep the old copy`);
    writeFileSync(p, f.text);
  }
  now.content = contentHash(now.files);
  const want = new Set(releases.flatMap((r) => r.files));
  for (const f of want) if (!existsSync(join(OUT, f))) {
    const b = git('show', `origin/main:docs/bundle/${f}`);
    if (!b) throw new Error(`an earlier release needs ${f}, and origin/main does not have it`);
    writeFileSync(join(OUT, f), b);
  }
  for (const f of readdirSync(OUT)) if (f.endsWith('.js') && f !== 'start.js' && !want.has(f)) unlinkSync(join(OUT, f));
  writeFileSync(join(OUT, 'start.js'), start);
  writeFileSync(join(OUT, 'releases.json'), JSON.stringify({ releases }, null, 1) + '\n');
  const bytes = [...files.values()].reduce((n, f) => n + f.text.length, 0);
  console.log(`✅ Bundle: ${files.size} files (${(bytes / 1048576).toFixed(1)} MB), ${preload.length} on first open, ${releases.length} release(s) kept, ${want.size} files served`);
}

function exportNames(src) {
  const out = new Set();
  for (const m of src.matchAll(/\bexport\s+(?:async\s+)?(?:const|let|var|function\*?|class)\s+([\w$]+)/g)) out.add(m[1]);
  for (const m of src.matchAll(/\bexport\s*\{([^}]*)\}/g)) for (const p of m[1].split(',')) { const n = p.trim().split(/\s+as\s+/).pop(); if (n) out.add(n); }
  return [...out];
}

if (import.meta.main ?? process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--check')) {
    const bad = checkBundle(), versions = checkVersions();
    if (bad.length || versions.length) {
      console.error([...bad.slice(0, 5), ...versions].map((b) => `❌ ${b}`).join('\n'));
      console.error(versions.length ? 'Run the whole sync: node scripts/deploy-cache-sync.mjs' : 'Run: node scripts/deploy-cache-sync.mjs --skip-data-version --skip-sw');
      console.error('Then: git add -A docs/bundle docs/sw.js docs/services/cache-db.js src/services/cache-db.ts');
      process.exit(1);
    }
    console.log('✅ docs/bundle/ matches the current build');
  } else await build();
}
