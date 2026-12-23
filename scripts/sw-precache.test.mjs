import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, mkdtempSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { classifyAsset, collectAssets } from './sw-precache-classify.mjs';
import { writeStableJson } from './lib/write-stable-json.mjs';

const docs = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const { core, lazy, bundle } = collectAssets(docs);
const coreSet = new Set(core.map((f) => f.path));
const lazySet = new Set(lazy.map((f) => f.path));

test('docs has a meaningful number of files (the walk really looked)', () => {
  assert.ok(core.length > 150, `core=${core.length}`);
  assert.ok(lazy.length > 100, `lazy=${lazy.length}`);
});

test('the separate compiled modules are not saved; the bundle built from them is', () => {
  for (const dir of ['data/trees', 'services', 'components']) {
    const files = readdirSync(join(docs, dir)).filter((f) => f.endsWith('.js') && f !== 'pwa-install-hero.js');
    assert.ok(files.length > 0, dir);
    for (const f of files) assert.ok(!coreSet.has(`./${dir}/${f}`) && !lazySet.has(`./${dir}/${f}`), `${dir}/${f}`);
  }
  assert.ok(bundle.length > 400, `bundle=${bundle.length}`);
  assert.ok(coreSet.has('./bundle/start.js'), 'the file that opens the app');
  assert.ok(coreSet.has('./data/node-tree-map.json'), 'data files the app fetches stay saved');
});

test('docs/sw.js lists exactly the bundle files on disk', () => {
  const sw = readFileSync(join(docs, 'sw.js'), 'utf8');
  const list = (n) => [...new RegExp(`const ${n} = \\[([^\\]]*)\\]`).exec(sw)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual([...list('BUNDLE_ASSETS'), ...list('BUNDLE_KEEP')].sort(), bundle.map((f) => f.path).sort());
});

test('infographics and skill are LAZY; procedure apps are CORE (offline from install)', () => {
  for (const p of coreSet) assert.ok(!/^\.\/(infographics|skill)\//.test(p), p);
  assert.ok([...lazySet].some((p) => p.startsWith('./infographics/')));
  for (const p of lazySet) assert.ok(!p.startsWith('./procedures/'), p);
  for (const id of ['chest-tube', 'thoracotomy-procedure', 'arterial-line']) {
    assert.ok(coreSet.has(`./procedures/${id}/index.html`), id);
  }
  // the Blunt Dissection picture: all three saved at install, though wall.webp is over the size limit
  for (const f of ['wall', 'kelly', 'finger']) assert.ok(coreSet.has(`./assets/chest-tube/${f}.webp`), f);
  // the Insertion Site picture: seven layers for each side
  for (const s of ['left', 'right']) for (const l of ['skin', 'ribs', 'muscle', 'ics', 'lung', 'organ', 'dia']) {
    assert.ok(coreSet.has(`./assets/chest-tube/p-${s}-${l}.webp`), `p-${s}-${l}`);
  }
  // the Tube Insertion picture
  for (const f of ['bone', 'lung', 'liver', 'dia']) assert.ok(coreSet.has(`./assets/chest-tube/aim-${f}.webp`), `aim-${f}`);
});

test('no path appears in both lists', () => {
  for (const p of lazySet) assert.ok(!coreSet.has(p), p);
});

test('visual-review/ and images/ appear in neither list', () => {
  for (const p of [...coreSet, ...lazySet]) {
    assert.ok(!/^\.\/(visual-review|images)\//.test(p), p);
    assert.ok(!p.startsWith('./assets/icons/source/'), p);
    assert.notEqual(p, './sw.js');
  }
});

test('classifier rules on synthetic paths', () => {
  assert.equal(classifyAsset('images/x/a.png', 10), null);
  assert.equal(classifyAsset('visual-review/a.html', 10), null);
  assert.equal(classifyAsset('sw.js', 10), null);
  assert.equal(classifyAsset('infographics/dka.html', 10), 'lazy');
  assert.equal(classifyAsset('assets/big.png', 5_000_000), 'lazy');
  assert.equal(classifyAsset('assets/small.png', 1000), 'core');
  assert.equal(classifyAsset('data/huge.json', 9_000_000), 'core');
  assert.equal(classifyAsset('data/trees/x.js', 9_000_000), null);
  assert.equal(classifyAsset('bundle/dka-abcd1234.js', 9_000_000), 'bundle');
  assert.equal(classifyAsset('bundle/start.js', 10), 'core');
  assert.equal(classifyAsset('assets/mymedkitt-bag-transparent.png', 515246), 'core');
});

test('writeStableJson keeps the old timestamp (and bytes) when content is unchanged', () => {
  const f = join(mkdtempSync(join(tmpdir(), 'wsj-')), 'x.json');
  writeStableJson(f, { generated: 'T1', n: 1, a: [1] });
  const first = readFileSync(f, 'utf8');
  assert.equal(writeStableJson(f, { generated: 'T2', n: 1, a: [1] }), false);
  assert.equal(readFileSync(f, 'utf8'), first);
  assert.equal(writeStableJson(f, { generated: 'T3', n: 2, a: [1] }), true);
  assert.equal(JSON.parse(readFileSync(f, 'utf8')).generated, 'T3');
});
