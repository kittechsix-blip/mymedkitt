// RhoGAM and HyperRHO are labeled for IM use only. No app text may offer them IV.
// Run: node --test scripts/rhogam-route.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const IV = /\bIV\b|intravenous/i;
// The only IV wording allowed next to these products: other products, and retest timing.
const ALLOWED = [
  /WinRho SDF or Rhophylac can (also )?be given IV or IM/g,
  /48 hours after an IV dose/g,
];
const strip = (s: string): string => ALLOWED.reduce((out, re) => out.replace(re, ''), s);

function files(dir: string): string[] {
  return readdirSync(join(ROOT, dir)).flatMap((name) => {
    const rel = join(dir, name);
    if (statSync(join(ROOT, rel)).isDirectory()) return files(rel);
    return /\.(ts|html|json|md)$/.test(name) ? [rel] : [];
  });
}

test('no sentence offers RhoGAM or HyperRHO by an IV route', () => {
  const bad: string[] = [];
  for (const f of [...files('src'), ...files('docs/infographics'), ...files('docs/procedures')]) {
    // Split at sentence ends, line breaks (real or escaped) and HTML tags that end a block.
    const parts = readFileSync(join(ROOT, f), 'utf8').split(/\n|\\n|(?<=\.)\s|<\/(?:p|li|div|td|h\d)>|","/);
    for (const part of parts) {
      if (/rhogam|hyperrho/i.test(part) && IV.test(strip(part))) bad.push(`${f}: ${part.slice(0, 200)}`);
    }
  }
  assert.deepEqual(bad, []);
});

// Route fields and notes on these pages do not repeat the product name, so check every line.
test('the RhoGAM consult and its infographic page carry no other IV wording', () => {
  for (const f of ['src/data/trees/rhogam-early-pregnancy.ts', 'docs/infographics/rhogam-early-pregnancy.html']) {
    const text = strip(readFileSync(join(ROOT, f), 'utf8').replace(/<(style)[\s\S]*?<\/\1>/g, ''));
    const hits = text.match(new RegExp(`.{0,80}(?:${IV.source}).{0,80}`, 'gi')) ?? [];
    assert.deepEqual(hits, [], f);
  }
});
