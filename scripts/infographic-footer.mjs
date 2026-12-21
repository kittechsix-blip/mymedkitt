#!/usr/bin/env node
// Infographic footer: read it, list it, and change the review facts on one page.
//
// Every page in docs/infographics keeps its review facts twice: in the footer
// (a version line and a reviewer line) and in the "meta" object inside the
// inlined <script type="application/json" id="ig-spec"> block. This script
// changes exactly those values together and nothing else, byte for byte, and
// refuses any page whose shape it does not recognise.
//
//   node scripts/infographic-footer.mjs --list <dir>
//   node scripts/infographic-footer.mjs --review <id> --on YYYY-MM-DD [--dir docs/infographics]
//
// --list prints a JSON array, one entry per page. --review prints "changed" or
// "unchanged"; a refusal prints the plain reason to stderr and exits 2.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, renameSync, statSync, chmodSync, unlinkSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REVIEWER = 'A. Kitlowski, MD (Emergency Medicine)';

export class FooterShapeError extends Error {
  constructor(message) {
    super(message);
    this.name = 'FooterShapeError';
  }
}

const FOOTER_OPEN = '<footer class="ig-footer">';
const SPEC_PREFIX = '<script type="application/json" id="ig-spec">';
const SPEC_SUFFIX = '</script>';
const VERSION_RE =
  /^  <div>v(\S+) · reviewed (\d{4}-\d{2}-\d{2})(?: · evidence through (.+?))?(?: · next review (\d{4}-\d{2}-\d{2}))?<\/div>$/;
const REVIEWER_RE = /^  <div>([^<]*)<\/div>$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const sha = (s) => createHash('sha256').update(s).digest('hex');

function unescapeHtml(s) {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

export function isRealDate(s) {
  const m = DATE_RE.exec(String(s));
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d;
}

/** One year after a date; 29 Feb becomes 28 Feb. */
export function plusOneYear(s) {
  const [, y, mo, d] = DATE_RE.exec(s);
  const ny = Number(y) + 1;
  const leapDay = mo === '02' && d === '29';
  return `${String(ny).padStart(4, '0')}-${mo}-${leapDay ? '28' : d}`;
}

// ---- minimal JSON scanner: finds where each top-level member's value sits in the raw text.
function scanJson(text) {
  let i = 0;
  const ws = () => { while (i < text.length && ' \t\n\r'.includes(text[i])) i++; };
  const fail = () => { throw new Error('bad json'); };
  function str() {
    if (text[i] !== '"') fail();
    i++;
    while (i < text.length) {
      const c = text[i];
      if (c === '\\') i += 2;
      else if (c === '"') { i++; return; }
      else i++;
    }
    fail();
  }
  // Returns members when the value is an object, else null.
  function value() {
    ws();
    const c = text[i];
    if (c === '{') {
      i++;
      const members = [];
      ws();
      if (text[i] === '}') { i++; return members; }
      for (;;) {
        ws();
        const ks = i;
        str();
        const key = JSON.parse(text.slice(ks, i));
        ws();
        if (text[i] !== ':') fail();
        i++;
        ws();
        const vs = i;
        const sub = value();
        members.push({ key, vs, ve: i, sub });
        ws();
        if (text[i] === ',') { i++; continue; }
        if (text[i] === '}') { i++; return members; }
        fail();
      }
    }
    if (c === '[') {
      i++;
      ws();
      if (text[i] === ']') { i++; return null; }
      for (;;) {
        value();
        ws();
        if (text[i] === ',') { i++; continue; }
        if (text[i] === ']') { i++; return null; }
        fail();
      }
    }
    if (c === '"') { str(); return null; }
    const m = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|^true|^false|^null/.exec(text.slice(i));
    if (!m) fail();
    i += m[0].length;
    return null;
  }
  const root = value();
  ws();
  if (i !== text.length) fail();
  return root;
}

const only = (members, key) => {
  const hits = members.filter((m) => m.key === key);
  if (hits.length > 1) throw new Error('duplicate key');
  return hits[0] || null;
};

// ---- analysis: everything we need to read or rewrite one page.
function analyse(html) {
  const out = { shape: 'odd', why: '' };
  const none = (why) => ({ ...out, shape: 'none', why });
  const odd = (why) => ({ ...out, shape: 'odd', why });

  const footerCount = html.split('<footer class="ig-footer"').length - 1;
  if (footerCount === 0) return none('no footer');
  if (footerCount > 1) return odd('two footers');
  if (html.includes('\r')) return odd('line endings are not plain (carriage returns found)');

  const lines = html.split('\n');
  const fi = lines.indexOf(FOOTER_OPEN);
  if (fi < 0 || fi + 2 >= lines.length) return odd('footer lines are not in the expected form');
  const vm = VERSION_RE.exec(lines[fi + 1]);
  const rm = REVIEWER_RE.exec(lines[fi + 2]);
  if (!vm || !rm) return odd('footer lines are not in the expected form');

  const specIdx = [];
  lines.forEach((l, n) => { if (l.startsWith(SPEC_PREFIX)) specIdx.push(n); });
  if (specIdx.length !== 1 || html.split('id="ig-spec"').length - 1 !== 1) {
    return odd('stored facts unreadable (need exactly one stored-facts block)');
  }
  const si = specIdx[0];
  const specLine = lines[si];
  if (!specLine.endsWith(SPEC_SUFFIX)) return odd('stored facts unreadable (block is not on one line)');
  const jsonText = specLine.slice(SPEC_PREFIX.length, specLine.length - SPEC_SUFFIX.length);

  let spec;
  const spans = {};
  try {
    spec = JSON.parse(jsonText);
    const root = scanJson(jsonText);
    const meta = only(root, 'meta');
    if (!meta || !meta.sub || spec.meta === null || typeof spec.meta !== 'object') throw new Error('no meta');
    for (const key of ['lastReviewed', 'reviewer', 'nextReview']) {
      const m = only(meta.sub, key);
      if (!m) continue;
      if (jsonText[m.vs] !== '"') throw new Error('not a string');
      spans[key] = { start: m.vs, end: m.ve };
    }
    if (!spans.lastReviewed || !spans.reviewer) throw new Error('missing');
    if (typeof spec.meta.version !== 'string') throw new Error('no version');
  } catch {
    return odd('stored facts unreadable');
  }
  const meta = spec.meta;
  if (typeof meta.lastReviewed !== 'string' || typeof meta.reviewer !== 'string') {
    return odd('stored facts unreadable');
  }
  if ('nextReview' in meta && typeof meta.nextReview !== 'string') return odd('stored facts unreadable');

  const [, version, reviewed, evidenceRaw, next] = vm;
  const evidence = evidenceRaw === undefined ? undefined : unescapeHtml(evidenceRaw);
  const reviewerLine = unescapeHtml(rm[1]);
  const rebuilt =
    `v${meta.version} · reviewed ${meta.lastReviewed}` +
    (meta.evidenceThrough ? ` · evidence through ${meta.evidenceThrough}` : '') +
    (meta.nextReview ? ` · next review ${meta.nextReview}` : '');
  const shownVersion =
    `v${version} · reviewed ${reviewed}` +
    (evidence !== undefined ? ` · evidence through ${evidence}` : '') +
    (next !== undefined ? ` · next review ${next}` : '');
  if (rebuilt !== shownVersion || reviewerLine !== meta.reviewer || ('nextReview' in meta) !== (next !== undefined)) {
    return odd('footer and its stored facts disagree');
  }
  if (!isRealDate(reviewed) || (next !== undefined && !isRealDate(next))) {
    return odd('footer lines are not in the expected form (a date is not a real date)');
  }

  const reviewerKind = /pending/i.test(reviewerLine)
    ? 'pending'
    : reviewerLine === REVIEWER
      ? 'standard'
      : /\bandy\b/i.test(reviewerLine) && !/kitlowski/i.test(reviewerLine)
        ? 'name-wrong'
        : 'other';
  const versionForm = evidence !== undefined ? (next !== undefined ? 'evidence+next' : 'evidence') : next !== undefined ? 'next' : 'bare';

  return {
    shape: 'ok', why: '', lines, fi, si, jsonText, spans, spec,
    version, reviewed, evidence, evidenceRaw, next, versionForm, reviewerLine, reviewerKind,
  };
}

// The file with the two footer lines and the three meta values blanked out.
function fingerprintOf(html, a) {
  if (a.shape !== 'ok') return sha(html);
  const lines = a.lines.slice();
  lines[a.fi + 1] = '';
  lines[a.fi + 2] = '';
  let json = a.jsonText;
  for (const { start, end } of Object.values(a.spans).sort((x, y) => y.start - x.start)) {
    json = json.slice(0, start) + '""' + json.slice(end);
  }
  lines[a.si] = SPEC_PREFIX + json + SPEC_SUFFIX;
  return sha(lines.join('\n'));
}

export function readFooter(html) {
  const a = analyse(html);
  const fingerprint = fingerprintOf(html, a);
  if (a.shape !== 'ok') return { shape: a.shape, why: a.why, fingerprint };
  return {
    shape: 'ok', why: '',
    version: a.version,
    reviewed: a.reviewed,
    evidence: a.evidence ?? null,
    evidenceRaw: a.evidenceRaw ?? null,
    next: a.next ?? null,
    versionForm: a.versionForm,
    reviewerLine: a.reviewerLine,
    reviewerKind: a.reviewerKind,
    fingerprint,
  };
}

// `builder` is a test seam: a test can pass a deliberately wrong one to prove the self-proof below catches it.
export function rewriteFooter(html, reviewedOn, builder = build) {
  if (!isRealDate(reviewedOn)) throw new FooterShapeError('the review date is not a real date (use YYYY-MM-DD)');
  const a = analyse(html);
  if (a.shape !== 'ok') throw new FooterShapeError(a.why);

  const result = builder(a, reviewedOn);

  // Self-proof: the page still reads cleanly, only the expected facts moved, only 3 lines changed.
  const fail = (why) => { throw new FooterShapeError(`the rewrite did not check out (${why}); nothing was written`); };
  const b = analyse(result);
  if (b.shape !== 'ok') fail('the result is not readable');
  if (b.reviewed !== reviewedOn || b.reviewerLine !== REVIEWER || b.reviewerKind !== 'standard') fail('wrong facts');
  if (b.version !== a.version || b.evidenceRaw !== a.evidenceRaw) fail('version or evidence moved');
  if ((b.next !== undefined) !== (a.next !== undefined)) fail('next review appeared or vanished');
  if (fingerprintOf(result, b) !== fingerprintOf(html, a)) fail('other content moved');
  const expectedSpec = JSON.parse(JSON.stringify(a.spec));
  expectedSpec.meta.lastReviewed = reviewedOn;
  expectedSpec.meta.reviewer = REVIEWER;
  if (a.spans.nextReview) expectedSpec.meta.nextReview = plusOneYear(reviewedOn);
  if (JSON.stringify(b.spec) !== JSON.stringify(expectedSpec)) fail('stored facts differ');
  const after = result.split('\n');
  if (after.length !== a.lines.length) fail('line count changed');
  const changed = after.filter((l, n) => l !== a.lines[n]).length;
  if (changed > 3) fail(`${changed} lines changed`);
  if (build(b, reviewedOn) !== result) fail('a second rewrite changed it');
  return result;
}

// The one place that builds the new page text from an analysed page.
function build(a, reviewedOn) {
  const lines = a.lines.slice();
  lines[a.fi + 1] =
    `  <div>v${a.version} · reviewed ${reviewedOn}` +
    (a.evidenceRaw !== undefined ? ` · evidence through ${a.evidenceRaw}` : '') +
    (a.next !== undefined ? ` · next review ${plusOneYear(reviewedOn)}` : '') +
    '</div>';
  lines[a.fi + 2] = `  <div>${REVIEWER}</div>`;
  const repl = [
    [a.spans.lastReviewed, JSON.stringify(reviewedOn)],
    [a.spans.reviewer, JSON.stringify(REVIEWER)],
  ];
  if (a.spans.nextReview) repl.push([a.spans.nextReview, JSON.stringify(plusOneYear(reviewedOn))]);
  let json = a.jsonText;
  for (const [{ start, end }, text] of repl.sort((x, y) => y[0].start - x[0].start)) {
    json = json.slice(0, start) + text + json.slice(end);
  }
  lines[a.si] = SPEC_PREFIX + json + SPEC_SUFFIX;
  return lines.join('\n');
}

export function listFooters(dir) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.html'))
    .sort()
    .map((f) => ({ id: f.slice(0, -5), ...readFooter(readFileSync(join(dir, f), 'utf8')) }));
}

export const EARLIEST_REVIEW = '2026-01-01';

export function reviewPage(dir, id, reviewedOn) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new FooterShapeError('that is not a page id');
  if (!isRealDate(reviewedOn)) throw new FooterShapeError('the review date is not a real date (use YYYY-MM-DD)');
  // UTC is never behind Chicago, so a real review day is never "in the future" by this test.
  if (reviewedOn > new Date().toISOString().slice(0, 10)) throw new FooterShapeError('the review date is in the future');
  if (reviewedOn < EARLIEST_REVIEW) throw new FooterShapeError(`the review date is before ${EARLIEST_REVIEW}`);
  const file = join(dir, `${id}.html`);
  let buf;
  try { buf = readFileSync(file); } catch { throw new FooterShapeError('that page does not exist'); }
  const html = buf.toString('utf8');
  if (!Buffer.from(html, 'utf8').equals(buf)) throw new FooterShapeError('the page is not plain UTF-8 text');
  const shown = readFooter(html);
  if (shown.shape === 'ok' && reviewedOn < shown.reviewed) {
    throw new FooterShapeError(`the page already says it was reviewed on a later date (${shown.reviewed})`);
  }
  const next = rewriteFooter(html, reviewedOn);
  if (next === html) return 'unchanged';
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    writeFileSync(tmp, next, 'utf8');
    chmodSync(tmp, statSync(file).mode);
    renameSync(tmp, file);
  } catch (e) {
    try { unlinkSync(tmp); } catch { /* nothing to clean */ }
    throw e;
  }
  return 'changed';
}

function main(argv) {
  const arg = (name) => {
    const i = argv.indexOf(name);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  if (argv.includes('--list')) {
    const dir = arg('--list');
    if (!dir) { console.error('usage: --list <dir>'); return 1; }
    process.stdout.write(JSON.stringify(listFooters(resolve(dir)), null, 1) + '\n');
    return 0;
  }
  if (argv.includes('--review')) {
    const id = arg('--review');
    const on = arg('--on');
    if (!id || !on) { console.error('usage: --review <id> --on YYYY-MM-DD [--dir docs/infographics]'); return 1; }
    const dir = resolve(arg('--dir') || 'docs/infographics');
    try {
      console.log(reviewPage(dir, id, on));
      return 0;
    } catch (e) {
      if (e instanceof FooterShapeError) {
        console.error(`refused: ${e.message}`);
        return 2;
      }
      console.error(`failed: ${e && e.message ? e.message : e}; nothing was written`);
      return 1;
    }
  }
  console.error('usage: --list <dir> | --review <id> --on YYYY-MM-DD [--dir docs/infographics]');
  return 1;
}

// Compare real paths: node resolves import.meta.url through links (/var -> /private/var on macOS),
// so a script started through a linked folder would otherwise match nothing and print nothing.
const realOf = (p) => { try { return realpathSync(p); } catch { return resolve(p); } };
if (process.argv[1] && realOf(process.argv[1]) === realOf(fileURLToPath(import.meta.url))) {
  process.exitCode = main(process.argv.slice(2)); // not process.exit: a piped --list must flush
}
