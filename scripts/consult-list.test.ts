// The consult list: every consult has a line, every line loads a whole consult. Reads compiled docs/ (run tsc first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { CONSULT_LIST } from '../docs/data/consult-list.js';
import { FLAGS } from '../docs/data/feature-flags.js';
import { TREE_REGISTRY } from './tree-registry.mjs';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const source = read('src/data/consult-list.ts');
const ids: string[] = Object.keys(CONSULT_LIST);

// These consults export no critical actions. Do not add to this list for a new consult.
const NO_CRITICAL_ACTIONS = new Set([
  'arterial-line', 'sjs-ten', 'wrist-injuries', 'giant-cell-arteritis-pmr', 'systemic-lupus-erythematosus',
  'systemic-vasculitis', 'systemic-sclerosis', 'antiphospholipid-syndrome', 'inflammatory-myopathies',
  'rheumatoid-arthritis', 'radiculopathies', 'peripheral-neuropathy', 'ankle-fractures', 'hand-infections',
  'neck-trauma', 'altitude-sickness', 'ibd-flare', 'mammalian-bite',
]);

// The deploy jobs add lines by text, so the shape is fixed.
const LINE = /^  '([a-z0-9-]+)': \{ prefix: '[A-Z0-9_]+', entryNodeId: '[a-z0-9-]+', categoryId: '[a-z0-9-]+', (?:appCategoryId: '[a-z0-9-]+', )?(?:type: '(?:standard|hub|procedure)', )?load: \(\) => import\('\.\/trees\/\1\.js'\) \},$/;

test('every line in the list has the fixed shape and sits above the closing line', () => {
  const lines = source.split('\n');
  const open = lines.indexOf('export const CONSULT_LIST: Record<string, ConsultLine> = {');
  const close = lines.indexOf('}; // end CONSULT_LIST');
  assert.ok(open >= 0 && close > open, 'opening and closing lines');
  const body = lines.slice(open + 1, close);
  for (const line of body) assert.match(line, LINE);
  assert.deepEqual(body.map((line) => line.match(LINE)![1]), ids, 'one line per consult, none repeated');
  assert.deepEqual(Object.keys(TREE_REGISTRY), ids);
});

test('every consult file has a line', () => {
  const files = readdirSync(new URL('../src/data/trees/', import.meta.url)).filter((f) => f.endsWith('.ts')).map((f) => f.slice(0, -3));
  assert.ok(files.length > 400);
  assert.deepEqual(files.filter((id) => !Object.hasOwn(CONSULT_LIST, id)), []);
});

test('tree-service.ts does not name consult files itself', () => {
  assert.doesNotMatch(read('src/services/tree-service.ts'), /import\(\s*['"]\.\.\/data\/trees\//);
});

test('every consult loads with all its parts', async () => {
  globalThis.fetch = async () => { throw new Error('no network in this test'); };
  const { getBundledNodes } = await import('../docs/services/tree-service.js');
  const { loadConsult } = await import('../docs/data/consult-list.js');
  assert.ok(ids.length > 400);
  for (const id of ids) {
    const c = await loadConsult(id);
    for (const part of ['nodes', 'moduleLabels'] as const) assert.ok(Array.isArray(c[part]) && c[part].length, `${id}: ${part}`);
    assert.ok(Array.isArray(c.citations), `${id}: citations`); // a few are still empty
    assert.ok(c.categoryId, `${id}: categoryId`);
    assert.ok(c.nodes.some((n: { id: string }) => n.id === c.entryNodeId), `${id}: entry node ${c.entryNodeId}`);
    if (NO_CRITICAL_ACTIONS.has(id)) assert.ok(!('criticalActions' in c), `${id}: has critical actions, take it off the exception list`);
    else assert.ok(Array.isArray(c.criticalActions), `${id}: criticalActions`);
    assert.equal(await getBundledNodes(id), FLAGS.hiddenTreeIds.includes(id) ? null : c.nodes, id);
  }
  assert.equal(await loadConsult('no-such-consult'), null);
});
