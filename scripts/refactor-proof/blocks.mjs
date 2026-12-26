#!/usr/bin/env node
// Source-block check: every top-level calculator definition and helper is identical, character
// for character, in two trees, wherever it now lives. A moved block may gain or lose `export`.
//   node scripts/refactor-proof/blocks.mjs <repoA> <repoB>
import { readFileSync, readdirSync, existsSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export function calculatorFiles(repo) {
  const c = join(repo, 'src/components');
  const files = [join(c, 'calculator.ts'), join(c, 'calculator-types.ts')].filter(existsSync);
  const dir = join(c, 'calculators');
  if (existsSync(dir)) for (const f of readdirSync(dir, { recursive: true }).sort()) if (f.endsWith('.ts')) files.push(join(dir, f));
  return files;
}

/** Top-level statements of one file as [name, text]. Imports and bare re-exports are skipped. */
export function blocksOf(file, text = readFileSync(file, 'utf8')) {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const out = [];
  for (const s of sf.statements) {
    if (ts.isImportDeclaration(s) || ts.isExportDeclaration(s)) continue;
    const name = s.name?.text
      ?? s.declarationList?.declarations.map((d) => d.name.getText(sf)).join(',')
      ?? '(statement)';
    out.push([name, s.getText(sf).replace(/^export\s+(default\s+)?/, '')]);
  }
  return out;
}

function collect(repo) {
  const map = new Map();
  for (const f of calculatorFiles(repo)) for (const [n, t] of blocksOf(f)) map.set(n, [...(map.get(n) ?? []), t]);
  return map;
}

export function compareBlocks(a, b) {
  const A = collect(a), B = collect(b), problems = [];
  let count = 0;
  for (const name of new Set([...A.keys(), ...B.keys()])) {
    const x = (A.get(name) ?? []).sort(), y = (B.get(name) ?? []).sort();
    count += x.length;
    if (!y.length) problems.push(`missing from second tree: ${name}`);
    else if (!x.length) problems.push(`new in second tree: ${name}`);
    else if (JSON.stringify(x) !== JSON.stringify(y)) {
      const p = x.join('\n'), q = y.join('\n');
      let i = 0; while (p[i] === q[i]) i++;
      const cut = (s) => JSON.stringify(s.slice(Math.max(0, i - 30), i + 50));
      problems.push(`changed: ${name}\n    first:  ${cut(p)}\n    second: ${cut(q)}`);
    }
  }
  return { problems, count };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [a, b] = process.argv.slice(2);
  if (!a || !b) { console.error('usage: blocks.mjs <repoA> <repoB>'); process.exit(2); }
  const { problems, count } = compareBlocks(a, b);
  if (count < 600) { console.error(`only ${count} blocks found in ${a}: the check did not look at the calculators`); process.exit(2); }
  if (problems.length) { console.log(problems.join('\n')); console.log(`${problems.length} block difference(s)`); process.exit(1); }
  console.log(`${count} top-level blocks identical`);
}
