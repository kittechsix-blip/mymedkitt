// Three-field view of the consult list for the deploy and push scripts.
// Do not add consults here: add one line to src/data/consult-list.ts, then compile.
import { existsSync, readFileSync } from 'node:fs';
import { CONSULT_LIST } from '../docs/data/consult-list.js'; // fails if it has not been compiled

export const TREE_REGISTRY = Object.fromEntries(Object.entries(CONSULT_LIST).map(
  ([id, { prefix, entryNodeId, categoryId }]) => [id, { prefix, entryNodeId, categoryId }],
));

// A compiled list that is behind the source would drop or keep the wrong consults without a word.
// (A copy of the repo holding only scripts/ and compiled docs/ has no source to compare.)
if (existsSync(new URL('../src/', import.meta.url))) {
  const source = readFileSync(new URL('../src/data/consult-list.ts', import.meta.url), 'utf8');
  const ids = [...source.matchAll(/^  '([a-z0-9-]+)': \{ prefix: /gm)].map((m) => m[1]);
  if (ids.join() !== Object.keys(TREE_REGISTRY).join()) {
    throw new Error('docs/data/consult-list.js does not match src/data/consult-list.ts: compile first (bunx tsc --skipLibCheck --noUnusedLocals false)');
  }
}
