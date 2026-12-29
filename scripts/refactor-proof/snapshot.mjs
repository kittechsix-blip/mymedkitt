#!/usr/bin/env node
// Snapshot of every consult, registry row, generated SQL and calculator in a repo. No network.
//   node scripts/refactor-proof/snapshot.mjs <repoDir> <outDir>     (outDir must not exist or be empty)
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, mkdtempSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, resolve, extname, normalize } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { blocksOf } from './blocks.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const LIMIT = 20000, WALK_STEPS = 600;
const [repoArg, outArg] = process.argv.slice(2);
if (!repoArg || !outArg) { console.error('usage: snapshot.mjs <repoDir> <outDir>'); process.exit(2); }
const repo = resolve(repoArg), out = resolve(outArg);
if (existsSync(out) && readdirSync(out).length) { console.error(`${out} is not empty`); process.exit(2); }

const started = Date.now();
const log = (m) => console.log(`[${((Date.now() - started) / 1000).toFixed(0)}s] ${m}`);
const put = (rel, data) => { mkdirSync(join(out, rel, '..'), { recursive: true }); writeFileSync(join(out, rel), data); };

// ---- 1. compile src into a temporary folder (the repo's docs/ is never written) ----
const work = mkdtempSync(join(tmpdir(), 'proof-'));
const build = join(work, 'docs');
const require = createRequire(join(repo, 'package.json'));
execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', join(repo, 'tsconfig.json'), '--outDir', build, '--skipLibCheck', '--noUnusedLocals', 'false'], { stdio: 'inherit' });
writeFileSync(join(build, 'package.json'), '{"type":"module"}');
appendFileSync(join(build, 'components/calculator.js'), '\nexport const __PROOF_CALCULATORS = CALCULATORS;\n');
log('compiled');

// ---- 2. registry, and the SQL each consult would generate ----
cpSync(join(repo, 'scripts'), join(work, 'scripts'), { recursive: true, filter: (f) => !f.includes('node_modules') });
const { TREE_REGISTRY } = await import(pathToFileURL(join(work, 'scripts/tree-registry.mjs')).href);
const registryIds = Object.keys(TREE_REGISTRY);
put('registry.json', JSON.stringify(TREE_REGISTRY, null, 1)); // kept in the registry's own order
const run = promisify(execFile);
const queue = [...registryIds], sqlErrors = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let id = queue.shift(); id; id = queue.shift()) {
    try {
      await run(process.execPath, ['--import', pathToFileURL(join(HERE, 'guard.mjs')).href, join(work, 'scripts/generate-supabase-sql.mjs'), id], { env: { PATH: process.env.PATH, TZ: 'America/Chicago' } });
      put(`sql/${id}.sql`, readFileSync(join(work, `supabase-${id}-insert.sql`), 'utf8'));
    } catch (e) {
      const why = String(e.stderr || e.message).split('\n').find((l) => /Error|Unknown|Could not/.test(l)) ?? 'failed';
      sqlErrors.push(id);
      put(`sql/${id}.sql`, `NOT GENERATED: ${why.replaceAll(work, '')}\n`);
    }
  }
}));
log(`SQL for ${registryIds.length - sqlErrors.length} of ${registryIds.length} consults`);

// ---- 3. browser: the compiled app from a local server; every other request is aborted ----
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = createServer((rq, rs) => {
  const path = normalize(decodeURIComponent(new URL(rq.url, 'http://x').pathname));
  if (path === '/__proof.html') { rs.writeHead(200, { 'content-type': 'text/html' }); return rs.end('<!doctype html><meta charset="utf-8"><body>'); }
  for (const root of [build, join(repo, 'docs')]) {
    try { const b = readFileSync(join(root, path)); rs.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }); return rs.end(b); } catch { /* next */ }
  }
  rs.writeHead(404);
  rs.end();
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true });
let blocked = 0;
async function newPage() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'America/Chicago', locale: 'en-US', serviceWorkers: 'block' });
  await context.route('**/*', (route) => (route.request().url().startsWith(origin + '/') ? route.continue() : (blocked++, route.abort())));
  await context.addInitScript({ path: join(HERE, 'page.js') });
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date('2026-01-15T12:00:00Z'));
  await page.goto(origin + '/__proof.html');
  await page.evaluate(() => window.__watchTimers());
  return page;
}
// The port and the temporary folder change between runs, so they are removed from anything saved.
const clean = (s) => s.replaceAll(origin, '').replaceAll(work, '');

let page = await newPage();
const treeFiles = readdirSync(join(repo, 'src/data/trees')).filter((f) => f.endsWith('.ts')).map((f) => f.slice(0, -3));
const { consults, categories } = await page.evaluate((ids) => window.__consults(ids), [...new Set([...registryIds, ...treeFiles])]);
for (const [id, t] of Object.entries(consults)) put(`consults/${id}.json`, clean(t));
put('categories.json', clean(categories));
const notLoaded = Object.keys(consults).filter((id) => !JSON.parse(consults[id]).config);
const loaded = Object.keys(consults).length - notLoaded.length;
log(`consults loaded: ${loaded}; ids with no consult: ${notLoaded.length}`);
for (const [name, t] of Object.entries(await page.evaluate((n) => window.__exports(n), treeFiles))) put(`exports/${name}.json`, clean(t));
await page.context().close();

page = await newPage();
const fromServer = await page.evaluate((c) => window.__online(c), consults);
await page.reload(); // same profile, empty memory: now the saved copy answers
const fromSaved = await page.evaluate((c) => window.__online(c), consults);
const online = { server: 0, savedCopy: 0 };
for (const id of Object.keys(consults)) {
  if (fromServer[id].from === 'server') online.server++;
  if (fromSaved[id].from === 'saved copy') online.savedCopy++;
  put(`online/${id}.json`, clean(JSON.stringify({ server: fromServer[id], savedCopy: fromSaved[id] })));
}
log(`online path: ${online.server} from server rows, ${online.savedCopy} from the saved copy`);
await page.context().close();

// ---- 4. calculator definitions ----
page = await newPage();
const { defs, info, order } = await page.evaluate(() => window.__definitions());
put('calc/order.json', clean(order));
for (const [key, t] of Object.entries(defs)) put(`calc/def/${key}.json`, clean(t));
log(`calculator keys: ${info.length}`);

// ---- 5. inputs: every choice; typed boxes get the numbers found in the calculator's own code and helpers ----
const decls = new Map();
for (const f of readdirSync(join(build, 'components'), { recursive: true }).filter((f) => f.endsWith('.js'))) {
  for (const [name, body] of blocksOf(f, readFileSync(join(build, 'components', f), 'utf8'))) if (name !== 'CALCULATORS' && name !== '(statement)') decls.set(name, body);
}
function literals(code) {
  const numbers = new Set(), names = new Set();
  const visit = (n) => {
    if (ts.isNumericLiteral(n)) numbers.add(Number(n.text));
    if (ts.isIdentifier(n)) names.add(n.text);
    ts.forEachChild(n, visit);
  };
  visit(ts.createSourceFile('x.js', code, ts.ScriptTarget.Latest, true));
  return { numbers, names };
}
function thresholds(calc) {
  const found = new Set(calc.bounds), seen = new Set(), todo = [`({${calc.functions.replace(/^/, 'f: ')}})`, calc.functions];
  while (todo.length) {
    const { numbers, names } = literals(todo.pop());
    numbers.forEach((n) => found.add(n));
    for (const name of names) if (decls.has(name) && !seen.has(name) && !/_CALCULATOR$/.test(name)) { seen.add(name); todo.push(decls.get(name)); }
  }
  return [...found].filter((n) => Number.isFinite(n) && Math.abs(n) <= 1e6);
}
function domain(field, compute, numbers) {
  if (field.type === 'select') return [...new Set(field.options.length ? field.options : [0])];
  if (field.type === 'toggle') return [0, compute && field.points === 0 ? 1 : field.points];
  const values = new Set([0, 1, 2, 5, 10, 18, 40, 65, 70, 100, 150, 500, 1000]);
  for (const n of numbers) for (const v of field.valueIsPoints ? [n - 1, n - 0.1, n - 0.01, n, n + 0.01, n + 0.1, n + 1] : [n - 1, n, n + 1]) {
    values.add(field.valueIsPoints ? Math.round(v * 1000) / 1000 : Math.trunc(v));
  }
  if (field.allowNegative) for (const v of [...values]) values.add(-v);
  return [...values].filter((v) => field.allowNegative || v >= 0).sort((a, b) => a - b);
}
const coverage = { keys: info.length, choiceOnlyAll: 0, choiceOnlySampled: 0, typedAll: 0, typedSampled: 0, noOutputs: [], custom: 0, walkCapped: [], screenErrors: [] };
for (const calc of info) {
  if (!calc.fields.length) { coverage.noOutputs.push(calc.key); continue; }
  const typed = calc.fields.some((f) => f.type === 'number');
  const numbers = typed ? thresholds(calc) : [];
  const domains = calc.fields.map((f) => [f.name, domain(f, calc.compute, numbers)]);
  const result = await page.evaluate(([k, d, l]) => window.__outputs(k, d, l), [calc.key, domains, LIMIT]);
  coverage[(typed ? 'typed' : 'choiceOnly') + (result.mode === 'all' ? 'All' : 'Sampled')]++;
  result.outputs = result.outputs.map(clean);
  put(`calc/out/${calc.key}.json.gz`, gzipSync(JSON.stringify(result)));
}
log('calculator outputs done');
await page.context().close();

// ---- 6. screens: every calculator as it opens; custom screens walked forwards and backwards ----
const record = (key, suffix, steps) => {
  if (steps.some(([, s]) => s.startsWith('ERROR ')) && !coverage.screenErrors.includes(key)) coverage.screenErrors.push(key);
  put(`calc/screen/${key}${suffix}.json`, clean(JSON.stringify(steps)));
};
page = await newPage();
for (const calc of info.filter((c) => !c.custom)) record(calc.key, '', await page.evaluate((k) => window.__screen(k), calc.key));
await page.context().close();
for (const calc of info.filter((c) => c.custom)) {
  coverage.custom++;
  for (const reverse of [false, true]) {
    page = await newPage(); // a fresh page: these screens keep their own state
    const steps = await page.evaluate(([k, r, n]) => window.__walk(k, r, n), [calc.key, reverse, WALK_STEPS]);
    if (steps.at(-1)[0] === '(stopped at the step limit)' && !coverage.walkCapped.includes(calc.key)) coverage.walkCapped.push(calc.key);
    record(calc.key, reverse ? '.back' : '', steps);
    await page.context().close();
  }
}
log(`screens done (${coverage.custom} custom screens walked)`);

await browser.close();
server.close();
rmSync(work, { recursive: true, force: true });
const meta = { online, consults: loaded, idsWithNoConsult: notLoaded, registry: registryIds.length, sqlNotGenerated: sqlErrors.sort(), calculators: coverage };
put('meta.json', JSON.stringify(meta, null, 1));
log(`${blocked} outside requests aborted. Snapshot written to ${out}`);
if (loaded < 400 || info.length < 600 || online.server < 300 || online.savedCopy < 300) { console.error('far fewer consults or calculators than expected: do not trust this snapshot'); process.exit(1); }
