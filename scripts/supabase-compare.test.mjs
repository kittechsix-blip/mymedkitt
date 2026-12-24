// The live-against-repo comparison: it must see a correction that never reached Supabase, forgive only the exact
// text that was accepted, fail loudly when it cannot look, and never print the key. No network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, judge, diffKey, diffHash, fetchAll, loadRepo, main } from './supabase-compare.mjs';

const node = { id: 'a-start', type: 'info', module: 1, title: 'T', body: 'Give 1 g.' };
const repo = {
  trees: { a: { nodes: [node], entry: 'a-start', modules: ['M'], cits: [{ num: 1, text: 'Ref' }] } },
  overrides: new Set(), hidden: new Set(), drugs: [], categories: [],
  pages: [{ id: 'p', title: 'P', subtitle: 's', sections: [{ heading: 'h', body: 'new' }], citations: [] }],
};
const tables = (body = 'Give 1 g.', pageBody = 'new') => ({
  decision_trees: [{ id: 'a', entry_node_id: 'a-start', module_labels: ['M'] }],
  decision_nodes: [{ ...node, body, tree_id: 'a', sort_order: 0 }],
  tree_citations: [{ tree_id: 'a', num: 1, text: 'Ref' }],
  drugs: [], categories: [], category_trees: [],
  info_pages: [{ id: 'p', title: 'P', subtitle: 's', sections: [{ heading: 'h', body: pageBody }], citations: [] }],
});

test('matching sides show no difference', () => assert.deepEqual(compare(repo, tables()), []));

test('a consult card and an info page that are only corrected in the repo are both reported', () => {
  assert.deepEqual(compare(repo, tables('Give 2 g.', 'old')).map(diffKey), ['consult|a|a-start|body', 'info||p|section 0']);
});

test('an accepted difference is forgiven only while both sides keep that exact text', () => {
  const [d] = compare(repo, tables('Give 2 g.'));
  const allow = [{ key: diffKey(d), hash: diffHash(d), why: 'test' }];
  assert.equal(judge([d], allow).unexpected.length, 0);
  assert.equal(judge(compare(repo, tables('Give 3 g.')), allow).unexpected.length, 1);
  assert.equal(judge([], allow).stale.length, 1);
});

test('a short page from the server is an error, not a clean result', async () => {
  const fetchFn = async () => ({ ok: true, headers: new Map([['content-range', '0-0/5']]), json: async () => [] });
  await assert.rejects(fetchAll('x', 'k', 'drugs', fetchFn), /got 0 of 5/);
});

test('a failed comparison exits 2 and does not print the key', async () => {
  const lines = [];
  let seen = '';
  const fetchFn = async (url, { headers }) => { seen = headers.apikey; throw new Error(`refused ${seen}`); };
  assert.equal(await main({ fetchFn, log: (l) => lines.push(l) }), 2);
  assert.ok(seen.length > 20);
  assert.ok(!lines.join('\n').includes(seen));
});

test('the compiled repo can be read', async () => {
  const r = await loadRepo();
  assert.ok(Object.keys(r.trees).length > 400 && r.pages.length > 1000 && r.drugs.length > 400);
});
