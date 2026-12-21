// Tests for scripts/infographic-footer.mjs: the footer on each public infographic page
// is a claim made in a physician's name, so the script must change only the review facts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, symlinkSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FooterShapeError, REVIEWER, listFooters, readFooter, rewriteFooter } from './infographic-footer.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(here, 'infographic-footer.mjs');
const REAL = join(here, '..', 'docs', 'infographics');
const ON = '2026-12-21';

// ---- a small page built by hand, shaped like the real ones (Go-style \u003c escapes, loose spacing).
function page({
  version = '1.0', reviewed = '2026-07-12', evidence = 'EB Medicine 2024', next = '2027-07-12',
  reviewer = REVIEWER, provenance = 'Source: medkitt-consult · x · v1.0', specExtra = '',
} = {}) {
  const meta =
    `{"version":"${version}","lastReviewed":"${reviewed}"` +
    (evidence ? `,"evidenceThrough":"${evidence}"` : '') +
    (next ? `,"nextReview":"${next}"` : '') +
    `,"reviewer":"${reviewer}","changelog":"v1.0 \\u003c initial \\u0026 more"}`;
  const v =
    `v${version} · reviewed ${reviewed}` +
    (evidence ? ` · evidence through ${evidence}` : '') +
    (next ? ` · next review ${next}` : '');
  return [
    '<!doctype html>',
    '<div class="body">content \u003c kept</div>',
    '<footer class="ig-footer">',
    `  <div>${v}</div>`,
    `  <div>${reviewer}</div>`,
    `  <div class="ig-provenance">${provenance}</div>`,
    '</footer></div>',
    `<script type="application/json" id="ig-spec">{"specVersion":1, "title":"A \\u003c B \\u0026 C","odd" : [1,  2],"meta":${meta}${specExtra}}</script>`,
    '<script>/* runtime */ var el = document.getElementById("ig-spec");</script>',
    '',
  ].join('\n');
}
const specLine = (html) => html.split('\n').find((l) => l.startsWith('<script type="application/json" id="ig-spec">'));
const refuses = (html, on, reasonRe) =>
  assert.throws(() => rewriteFooter(html, on), (e) => e instanceof FooterShapeError && reasonRe.test(e.message));

// Independent masking: blank the two footer lines and the three meta values, then compare the rest.
function masked(html) {
  const lines = html.split('\n');
  const fi = lines.indexOf('<footer class="ig-footer">');
  lines[fi + 1] = '<V>';
  lines[fi + 2] = '<R>';
  const si = lines.findIndex((l) => l.includes('id="ig-spec"') && l.startsWith('<script type'));
  for (const key of ['lastReviewed', 'reviewer', 'nextReview']) {
    lines[si] = lines[si].replace(new RegExp(`("${key}":)"(?:[^"\\\\]|\\\\.)*"`), '$1"<M>"');
  }
  return lines.join('\n');
}

const realFiles = readdirSync(REAL).filter((f) => f.endsWith('.html')).sort();
const realHtml = (f) => readFileSync(join(REAL, f), 'utf8');

// ---------------------------------------------------------------- real pages
// What must stay true however many pages the owner reviews. A review only ever moves a page INTO the
// standard reviewer kind, so those four counts are checked by direction, never pinned to a day's numbers.
// Adding a page to docs/infographics means updating TOTAL_PAGES (and the version-form counts) on purpose.
const TOTAL_PAGES = 338;
function assertRealInvariants(all) {
  const ok = all.filter((p) => p.shape === 'ok');
  const count = (k, v) => ok.filter((p) => p[k] === v).length;
  assert.equal(all.length, TOTAL_PAGES);
  assert.equal(ok.length, 336);
  assert.deepEqual(all.filter((p) => p.shape === 'none').map((p) => p.id).sort(), ['nerve-root', 'shock-rsi-safety']);
  assert.equal(all.filter((p) => p.shape === 'odd').length, 0);
  assert.equal(new Set(ok.map((p) => p.fingerprint)).size, ok.length, 'every fingerprint is distinct');
  // a review never adds or removes "evidence" or "next review"
  assert.equal(count('versionForm', 'evidence+next'), 215);
  assert.equal(count('versionForm', 'bare'), 108);
  assert.equal(count('versionForm', 'evidence'), 13);
  assert.equal(count('versionForm', 'evidence+next') + count('versionForm', 'bare') + count('versionForm', 'evidence'), ok.length);
  const kinds = ['standard', 'pending', 'name-wrong', 'other'];
  assert.equal(kinds.reduce((n, k) => n + count('reviewerKind', k), 0), ok.length, 'the four reviewer kinds cover every footer');
  assert.ok(count('reviewerKind', 'standard') >= 243, 'standard only grows');
  assert.ok(count('reviewerKind', 'pending') <= 68, 'pending only shrinks');
  assert.ok(count('reviewerKind', 'name-wrong') <= 8);
  assert.ok(count('reviewerKind', 'other') <= 17);
}

test('real pages: 338 pages, 336 readable footers and 2 with no footer; version forms and reviewer kinds hold', () => {
  assertRealInvariants(listFooters(REAL));
});

test('real pages: a review on a copy moves one page from pending to standard and the invariants still hold', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ig-footer-real-'));
  try {
    for (const f of realFiles) copyFileSync(join(REAL, f), join(dir, f));
    const before = listFooters(dir);
    const target = before.find((p) => p.reviewerKind === 'pending');
    assert.ok(target, 'a pending page to review');
    const r = run(['--review', target.id, '--on', ON, '--dir', dir]);
    assert.equal(r.status, 0, r.stderr);
    const after = listFooters(dir);
    assertRealInvariants(after);
    const n = (l, k) => l.filter((p) => p.reviewerKind === k).length;
    assert.equal(n(after, 'standard'), n(before, 'standard') + 1);
    assert.equal(n(after, 'pending'), n(before, 'pending') - 1);
    assert.equal(n(after, 'name-wrong'), n(before, 'name-wrong'));
    assert.equal(n(after, 'other'), n(before, 'other'));
    before.forEach((p, i) => { if (p.id !== target.id) assert.deepEqual(after[i], p, p.id); });
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('real pages: the direction checks go red if a page moves OUT of standard', () => {
  const all = listFooters(REAL);
  // Standard grows as pages are reviewed, so move out as many as it takes to fall one below the floor of 243.
  const std = all.filter((p) => p.reviewerKind === 'standard').map((p) => p.id);
  const moved = new Set(std.slice(0, std.length - 242));
  const out = all.map((p) => (moved.has(p.id) ? { ...p, reviewerKind: 'other' } : p));
  assert.throws(() => assertRealInvariants(out), /standard only grows|AssertionError/);
  // Pending shrinks as pages are reviewed, so move in as many as it takes to rise one above the ceiling of 68.
  const pend = all.filter((p) => p.reviewerKind === 'pending').length;
  const into = new Set(std.slice(0, 69 - pend));
  const inn = all.map((p) => (into.has(p.id) && std.length - into.size >= 243 ? { ...p, reviewerKind: 'pending' } : p));
  if (std.length - into.size >= 243) assert.throws(() => assertRealInvariants(inn), /pending only shrinks|AssertionError/);
});

test('real pages: after a rewrite every byte outside the two footer lines and three meta values is identical', () => {
  let n = 0;
  for (const f of realFiles) {
    const before = realHtml(f);
    if (readFooter(before).shape !== 'ok') continue;
    const after = rewriteFooter(before, ON);
    assert.equal(masked(after), masked(before), `${f}: something outside the footer facts moved`);
    const b = before.split('\n');
    const a = after.split('\n');
    assert.equal(a.length, b.length, f);
    assert.ok(a.filter((l, i) => l !== b[i]).length <= 3, f);
    const fi = b.indexOf('<footer class="ig-footer">');
    assert.equal(a[fi + 3], b[fi + 3], `${f}: provenance line changed`);
    assert.equal(a[fi + 2], `  <div>${REVIEWER}</div>`);
    assert.match(a[fi + 1], new RegExp(` · reviewed ${ON}(?: · evidence through .+?)?(?: · next review 2027-12-21)?</div>$`));
    n++;
  }
  assert.equal(n, 336);
});

test('real pages: a second rewrite is byte-identical, and the read mark (fingerprint) survives', () => {
  for (const f of realFiles) {
    const before = realHtml(f);
    const r = readFooter(before);
    if (r.shape !== 'ok') continue;
    const once = rewriteFooter(before, ON);
    assert.equal(rewriteFooter(once, ON), once, `${f}: second rewrite moved`);
    assert.equal(readFooter(once).fingerprint, r.fingerprint, `${f}: fingerprint moved`);
  }
});

test('real pages: version and evidence text are kept byte for byte', () => {
  for (const f of realFiles) {
    const before = realHtml(f);
    const r = readFooter(before);
    if (r.shape !== 'ok') continue;
    const after = readFooter(rewriteFooter(before, ON));
    assert.equal(after.version, r.version, f);
    assert.equal(after.evidenceRaw, r.evidenceRaw, f);
    assert.equal(after.reviewed, ON, f);
    assert.equal(after.reviewerKind, 'standard', f);
  }
});

test('real pages: the two pages with no footer are refused, by function and by command line', () => {
  for (const id of ['nerve-root', 'shock-rsi-safety']) {
    refuses(realHtml(`${id}.html`), ON, /no footer/);
    const dir = tempDir([id]);
    try {
      const before = readFileSync(join(dir, `${id}.html`), 'utf8');
      const r = run(['--review', id, '--on', ON, '--dir', dir]);
      assert.equal(r.status, 2, id);
      assert.match(r.stderr, /refused: no footer/);
      assert.equal(readFileSync(join(dir, `${id}.html`), 'utf8'), before);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }
});

test('rule: "pending" is decided from the reviewer line only, never the rest of the footer', () => {
  // Real pages whose provenance line says "pending" while the reviewer line does not.
  let seen = 0;
  for (const f of realFiles) {
    const html = realHtml(f);
    const r = readFooter(html);
    if (r.shape !== 'ok') continue;
    const footer = html.slice(html.indexOf('<footer class="ig-footer">'), html.indexOf('</footer>'));
    if (/pending/i.test(footer) && !/pending/i.test(r.reviewerLine)) {
      seen++;
      assert.notEqual(r.reviewerKind, 'pending', f);
    }
    if (/pending/i.test(r.reviewerLine)) assert.equal(r.reviewerKind, 'pending', f);
  }
  assert.ok(seen > 0, 'expected real pages with "pending" only in the provenance line');
  // And a hand-built one.
  assert.equal(readFooter(page({ provenance: 'Source: x · review pending for v1.1' })).reviewerKind, 'standard');
  assert.equal(readFooter(page({ reviewer: 'Reviewer pending' })).reviewerKind, 'pending');
});

// ---------------------------------------------------------------- reviewer classes
test('reviewer classes: standard, pending, name-wrong, other', () => {
  assert.equal(readFooter(page()).reviewerKind, 'standard');
  assert.equal(readFooter(page({ reviewer: 'Andy Kittelson, MD — Emergency Medicine' })).reviewerKind, 'name-wrong');
  assert.equal(readFooter(page({ reviewer: 'Andy K., MD — EM attending' })).reviewerKind, 'name-wrong');
  assert.equal(readFooter(page({ reviewer: 'Andy Kitlowski, MD — Emergency Medicine' })).reviewerKind, 'other');
  assert.equal(readFooter(page({ reviewer: 'A. Kitlowski, MD (Emergency Medicine) — not independently verified' })).reviewerKind, 'other');
  assert.equal(readFooter(page({ reviewer: 'Independent audit, 2026-07-11' })).reviewerKind, 'other');
});

// ---------------------------------------------------------------- the three version-line forms
test('form: evidence and next review: both kept, next review moves to read date plus one year', () => {
  const out = rewriteFooter(page(), ON);
  const lines = out.split('\n');
  assert.equal(lines[3], '  <div>v1.0 · reviewed 2026-12-21 · evidence through EB Medicine 2024 · next review 2027-12-21</div>');
  assert.equal(lines[4], `  <div>${REVIEWER}</div>`);
  assert.match(specLine(out), /"lastReviewed":"2026-12-21"/);
  assert.match(specLine(out), /"nextReview":"2027-12-21"/);
});

test('form: neither evidence nor next review', () => {
  const out = rewriteFooter(page({ evidence: '', next: '' }), ON);
  assert.equal(out.split('\n')[3], '  <div>v1.0 · reviewed 2026-12-21</div>');
  assert.doesNotMatch(specLine(out), /nextReview|evidenceThrough/);
});

test('form: evidence only', () => {
  const out = rewriteFooter(page({ next: '' }), ON);
  assert.equal(out.split('\n')[3], '  <div>v1.0 · reviewed 2026-12-21 · evidence through EB Medicine 2024</div>');
});

test('rule: next review is never added where the page had none', () => {
  for (const f of realFiles) {
    const html = realHtml(f);
    const r = readFooter(html);
    if (r.shape !== 'ok' || r.next) continue;
    const out = rewriteFooter(html, ON);
    assert.doesNotMatch(out.split('\n').slice(0, 400).join('\n').split('<footer class="ig-footer">')[1].split('</footer>')[0], /next review/, f);
    assert.doesNotMatch(specLine(out), /"nextReview"/, f);
  }
  const bare = rewriteFooter(page({ evidence: '', next: '' }), ON);
  assert.doesNotMatch(bare, /next review|nextReview/);
});

test('next review is kept and moved when the page already had one, even if it was stale or odd', () => {
  const out = rewriteFooter(page({ reviewed: '2026-01-05', next: '2026-07-05' }), '2026-12-21');
  assert.match(out, /next review 2027-12-21<\/div>/);
  assert.match(specLine(out), /"nextReview":"2027-12-21"/);
});

test('leap day: 29 Feb becomes 28 Feb the next year', () => {
  const out = rewriteFooter(page(), '2028-02-29');
  assert.match(out, /reviewed 2028-02-29 · evidence through EB Medicine 2024 · next review 2029-02-28<\/div>/);
  assert.match(specLine(out), /"nextReview":"2029-02-28"/);
  assert.match(rewriteFooter(page(), '2024-02-29'), /next review 2025-02-28/);
  assert.match(rewriteFooter(page(), '2026-02-28'), /next review 2027-02-28/);
});

test('reviewer reviewed on a day that is not a real date is refused', () => {
  refuses(page(), '2027-02-29', /not a real date/);
  refuses(page(), '2026-13-01', /not a real date/);
  refuses(page(), '21-12-2026', /not a real date/);
  refuses(page(), '', /not a real date/);
});

test('rule: the JSON is never reserialised (spacing, key order and \\u escapes stay as they were)', () => {
  const before = page();
  const out = rewriteFooter(before, ON);
  const s = specLine(out);
  assert.ok(s.includes('"title":"A \\u003c B \\u0026 C","odd" : [1,  2],"meta":'), 'spec text outside meta values moved');
  assert.ok(s.includes('"changelog":"v1.0 \\u003c initial \\u0026 more"'));
  assert.equal(masked(out), masked(before));
  assert.ok(out.includes('<div class="body">content \u003c kept</div>'));
});

test('standard reviewer pages: only the date moves', () => {
  const before = page({ reviewed: '2026-07-12' });
  const out = rewriteFooter(before, ON);
  assert.equal(before.split('\n').filter((l, i) => l !== out.split('\n')[i]).length, 2); // version line and stored facts; reviewer line was already right
});

test('pending, name-wrong and other pages all become the standard reviewer line', () => {
  for (const reviewer of ['Reviewer pending', 'Andy Kittelson, MD — Emergency Medicine', 'Independent audit, 2026-07-11']) {
    const out = rewriteFooter(page({ reviewer }), ON);
    assert.equal(out.split('\n')[4], `  <div>${REVIEWER}</div>`);
    assert.match(specLine(out), /"reviewer":"A\. Kitlowski, MD \(Emergency Medicine\)"/);
    assert.equal(readFooter(out).reviewerKind, 'standard');
  }
});

test('escaped characters in the evidence text are kept as written', () => {
  const html = page({ evidence: 'ACEP &amp; AAEM 2024' }).replace('"evidenceThrough":"ACEP &amp; AAEM 2024"', '"evidenceThrough":"ACEP \\u0026 AAEM 2024"');
  const out = rewriteFooter(html, ON);
  assert.match(out, /evidence through ACEP &amp; AAEM 2024 · next review/);
  assert.match(specLine(out), /"evidenceThrough":"ACEP \\u0026 AAEM 2024"/);
});

// ---------------------------------------------------------------- refusals
test('refuses: no footer', () => {
  const html = page().replace(/<footer[\s\S]*<\/footer>/, '');
  assert.equal(readFooter(html).shape, 'none');
  refuses(html, ON, /no footer/);
});

test('refuses: two footers', () => {
  const html = page().replace('</footer></div>', '</footer></div>\n<footer class="ig-footer">\n  <div>v1.0 · reviewed 2026-07-12</div>\n</footer>');
  assert.equal(readFooter(html).shape, 'odd');
  refuses(html, ON, /two footers/);
});

test('refuses: footer and its stored facts disagree (date, reviewer, next review, version)', () => {
  for (const [from, to] of [
    ['"lastReviewed":"2026-07-12"', '"lastReviewed":"2026-07-13"'],
    ['"reviewer":"A. Kitlowski, MD (Emergency Medicine)"', '"reviewer":"Someone Else"'],
    [',"nextReview":"2027-07-12"', ''],
    ['"version":"1.0"', '"version":"1.1"'],
    ['"evidenceThrough":"EB Medicine 2024"', '"evidenceThrough":"UpToDate 2024"'],
  ]) {
    const html = page().replace(from, to);
    assert.notEqual(html, page(), from);
    assert.equal(readFooter(html).shape, 'odd', from);
    refuses(html, ON, /footer and its stored facts disagree/);
  }
});

test('refuses: stored facts unreadable (bad JSON, no block, two blocks, no meta, no lastReviewed, duplicate key)', () => {
  const good = page();
  const bad = [
    good.replace('"specVersion":1,', '"specVersion":1,,'),
    good.replace(/<script type="application\/json" id="ig-spec">.*<\/script>\n/, ''),
    good.replace('\n</footer></div>', '\n</footer></div>') + '<script type="application/json" id="ig-spec">{}</script>\n',
    good.replace('"meta":', '"metx":'),
    good.replace('"lastReviewed":"2026-07-12",', ''),
    good.replace('"changelog":', '"nextReview":"2027-07-12","changelog":'),
    good.replace('"lastReviewed":"2026-07-12"', '"lastReviewed":12'),
  ];
  for (const html of bad) {
    assert.notEqual(html, good);
    assert.equal(readFooter(html).shape, 'odd');
    refuses(html, ON, /stored facts unreadable/);
  }
});

test('refuses: carriage returns (CRLF pages)', () => {
  const html = page().replace(/\n/g, '\r\n');
  assert.equal(readFooter(html).shape, 'odd');
  refuses(html, ON, /carriage returns/);
});

test('refuses: footer lines not in the expected form', () => {
  const good = page();
  for (const html of [
    good.replace('  <div>v1.0 · reviewed', '  <div>version 1.0 · reviewed'),
    good.replace(`  <div>${REVIEWER}</div>`, `  <p>${REVIEWER}</p>`),
    good.replace('reviewed 2026-07-12 · evidence', 'reviewed 2026-02-30 · evidence'),
    good.replace('<footer class="ig-footer">', '<footer class="ig-footer" id="x">'),
  ]) {
    assert.notEqual(html, good);
    assert.equal(readFooter(html).shape, 'odd');
    assert.throws(() => rewriteFooter(html, ON), FooterShapeError);
  }
});

// ---------------------------------------------------------------- command line, on temporary copies
function tempDir(ids) {
  const dir = mkdtempSync(join(tmpdir(), 'ig-footer-'));
  for (const id of ids) copyFileSync(join(REAL, `${id}.html`), join(dir, `${id}.html`));
  return dir;
}
const run = (args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

test('command line: --review changes one page, says changed then unchanged, leaves others and no temp files', () => {
  const dir = tempDir(['aacg', 'acetaminophen', 'nerve-root']);
  try {
    const others = ['acetaminophen', 'nerve-root'].map((id) => readFileSync(join(dir, `${id}.html`), 'utf8'));
    const first = run(['--review', 'aacg', '--on', ON, '--dir', dir]);
    assert.equal(first.status, 0, first.stderr);
    assert.equal(first.stdout.trim(), 'changed');
    const body = readFileSync(join(dir, 'aacg.html'), 'utf8');
    const bl = body.split('\n');
    assert.match(bl[bl.indexOf('<footer class="ig-footer">') + 1], /reviewed 2026-12-21 · evidence through .* · next review 2027-12-21<\/div>/);
    const second = run(['--review', 'aacg', '--on', ON, '--dir', dir]);
    assert.equal(second.status, 0);
    assert.equal(second.stdout.trim(), 'unchanged');
    assert.equal(readFileSync(join(dir, 'aacg.html'), 'utf8'), body);
    assert.deepEqual(['acetaminophen', 'nerve-root'].map((id) => readFileSync(join(dir, `${id}.html`), 'utf8')), others);
    assert.deepEqual(readdirSync(dir).sort(), ['aacg.html', 'acetaminophen.html', 'nerve-root.html']);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('command line: refusals exit 2 with a plain reason and write nothing', () => {
  const dir = tempDir(['nerve-root', 'aacg']);
  try {
    const before = readFileSync(join(dir, 'nerve-root.html'), 'utf8');
    const r = run(['--review', 'nerve-root', '--on', ON, '--dir', dir]);
    assert.equal(r.status, 2);
    assert.match(r.stderr, /refused: no footer/);
    assert.equal(readFileSync(join(dir, 'nerve-root.html'), 'utf8'), before);
    assert.equal(run(['--review', 'aacg', '--on', '2027-02-29', '--dir', dir]).status, 2);
    assert.equal(run(['--review', 'missing', '--on', ON, '--dir', dir]).status, 2);
    assert.equal(run(['--review', '../aacg', '--on', ON, '--dir', dir]).status, 2);
    assert.equal(run(['--review', 'aacg', '--dir', dir]).status, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('command line: refuses a page that is not plain UTF-8', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ig-footer-'));
  try {
    writeFileSync(join(dir, 'bad.html'), Buffer.concat([Buffer.from(page()), Buffer.from([0xff, 0xfe, 0x0a])]));
    const r = run(['--review', 'bad', '--on', ON, '--dir', dir]);
    assert.equal(r.status, 2);
    assert.match(r.stderr, /UTF-8/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('command line: --list prints one entry per page with the footer facts and a fingerprint', () => {
  const r = run(['--list', REAL]);
  assert.equal(r.status, 0, r.stderr);
  const all = JSON.parse(r.stdout);
  assert.equal(all.length, 338);
  const a = all.find((p) => p.id === 'aacg');
  assert.equal(a.shape, 'ok');
  assert.equal(a.reviewerKind, 'standard');
  assert.match(a.fingerprint, /^[0-9a-f]{64}$/);
  assert.equal(all.find((p) => p.id === 'nerve-root').shape, 'none');
});

test('rule: a review date in the future, or before 2026, is refused and nothing is written', () => {
  const dir = tempDir(['aacg']);
  try {
    const before = readFileSync(join(dir, 'aacg.html'), 'utf8');
    for (const [on, re] of [['2099-01-01', /in the future/], ['9999-12-31', /in the future/], ['1900-01-01', /before 2026-01-01/], ['2025-12-31', /before 2026-01-01/]]) {
      const r = run(['--review', 'aacg', '--on', on, '--dir', dir]);
      assert.equal(r.status, 2, on);
      assert.match(r.stderr, re, on);
    }
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    assert.equal(run(['--review', 'aacg', '--on', tomorrow, '--dir', dir]).status, 2);
    assert.equal(readFileSync(join(dir, 'aacg.html'), 'utf8'), before);
    assert.equal(run(['--review', 'aacg', '--on', new Date().toISOString().slice(0, 10), '--dir', dir]).status, 0);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('rule: a review date earlier than the one the page already shows is refused; the same date is unchanged', () => {
  const dir = tempDir(['aacg']);
  try {
    assert.equal(run(['--review', 'aacg', '--on', '2026-12-21', '--dir', dir]).status, 0);
    const before = readFileSync(join(dir, 'aacg.html'), 'utf8');
    const r = run(['--review', 'aacg', '--on', '2026-12-20', '--dir', dir]);
    assert.equal(r.status, 2);
    assert.match(r.stderr, /already says it was reviewed on a later date \(2026-12-21\)/);
    assert.equal(readFileSync(join(dir, 'aacg.html'), 'utf8'), before);
    assert.equal(run(['--review', 'aacg', '--on', '2026-12-21', '--dir', dir]).stdout.trim(), 'unchanged');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('rule: the self-proof inside the rewrite catches a wrong page (seam: a deliberately broken builder)', () => {
  const good = page();
  // Builder that also changes text outside the allowed facts.
  const strayEdit = (a, on) => {
    const lines = a.lines.slice();
    lines[1] = '<div class="body">content CHANGED</div>';
    lines[a.fi + 1] = `  <div>v${a.version} · reviewed ${on} · evidence through ${a.evidenceRaw} · next review 2027-12-21</div>`;
    lines[a.fi + 2] = `  <div>${REVIEWER}</div>`;
    let json = a.jsonText;
    json = json.replace('"lastReviewed":"2026-07-12"', `"lastReviewed":"${on}"`).replace('"nextReview":"2027-07-12"', '"nextReview":"2027-12-21"').replace(/"reviewer":"[^"]*"/, `"reviewer":"${REVIEWER}"`);
    lines[a.si] = `<script type="application/json" id="ig-spec">${json}</script>`;
    return lines.join('\n');
  };
  // Builder that updates the footer but forgets the stored facts.
  const forgetMeta = (a, on) => {
    const lines = a.lines.slice();
    lines[a.fi + 1] = `  <div>v${a.version} · reviewed ${on} · evidence through ${a.evidenceRaw} · next review 2027-12-21</div>`;
    lines[a.fi + 2] = `  <div>${REVIEWER}</div>`;
    return lines.join('\n');
  };
  assert.throws(() => rewriteFooter(good, ON, strayEdit), (e) => e instanceof FooterShapeError && /did not check out/.test(e.message));
  assert.throws(() => rewriteFooter(good, ON, forgetMeta), (e) => e instanceof FooterShapeError && /did not check out/.test(e.message));
});

test('any other failure exits 1 with one plain line and no stack trace', () => {
  const dir = tempDir(['aacg']);
  try {
    chmodSync(dir, 0o500); // cannot create the temporary file
    const r = run(['--review', 'aacg', '--on', ON, '--dir', dir]);
    chmodSync(dir, 0o700);
    if (process.getuid && process.getuid() === 0) return; // root ignores permissions
    assert.equal(r.status, 1);
    assert.match(r.stderr, /^failed: .*nothing was written\n$/);
    assert.doesNotMatch(r.stderr, /\n\s+at /);
  } finally { chmodSync(dir, 0o700); rmSync(dir, { recursive: true, force: true }); }
});

test('command line: --list still prints when the script is started through a linked folder', () => {
  const pages = tempDir(['aacg', 'acetaminophen']);
  const root = mkdtempSync(join(tmpdir(), 'ig-footer-link-'));
  try {
    const realDir = join(root, 'real');
    mkdirSync(realDir);
    copyFileSync(SCRIPT, join(realDir, 'infographic-footer.mjs'));
    const linkDir = join(root, 'link');
    symlinkSync(realDir, linkDir);
    const r = spawnSync(process.execPath, [join(linkDir, 'infographic-footer.mjs'), '--list', pages], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.notEqual(r.stdout.trim(), '', 'a linked path must not make the list silent');
    assert.equal(JSON.parse(r.stdout).length, 2);
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(pages, { recursive: true, force: true });
  }
});
