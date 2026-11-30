import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { FIRST_TRIMESTER_NODES as nodes, FIRST_TRIMESTER_CITATIONS as citations, FIRST_TRIMESTER_CRITICAL_ACTIONS as critical } from '../src/data/trees/first-trimester.ts';
import { FIRST_TRIMESTER_LOSS_INFO_PAGES as pages } from '../src/data/new-content/first-trimester-loss-info.ts';
import { FIRST_TRIMESTER_NODES as compiledNodes } from '../docs/data/trees/first-trimester.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { ALL_DRUGS } from '../docs/data/drug-store.js';
import { getAllCategories } from '../docs/data/categories.js';
import { getCalculatorIds } from '../docs/components/calculator.js';

const map = new Map(nodes.map(n => [n.id, n]));
const edges = (n: typeof nodes[number]) => [...(n.next ? [n.next] : []), ...(n.options ?? []).map(o => o.next)];
function descendants(start: string) {
  const visited = new Set<string>();
  const queue = [start];
  while (queue.length) {
    const id = queue.pop()!;
    if (visited.has(id)) continue;
    visited.add(id);
    const node = map.get(id);
    assert.ok(node, `Missing node ${id}`);
    queue.push(...edges(node));
  }
  return visited;
}

test('first trimester source and compiled graph match with all nodes reachable and cited', () => {
  assert.deepEqual(compiledNodes, nodes, 'Compile after source changes');
  assert.equal(map.size, nodes.length);
  assert.equal(descendants('ft-start').size, nodes.length);
  assert.equal(new Set(citations.map(c => c.num)).size, citations.length);
  for (const node of nodes) {
    assert.ok(node.citation?.length, node.id);
    for (const num of node.citation ?? []) assert.ok(citations.some(c => c.num === num), `${node.id}: ${num}`);
    assert.ok([...descendants(node.id)].some(id => map.get(id)!.type === 'result'), `${node.id}: no disposition`);
  }
  for (const action of critical) assert.ok(map.has(action.nodeId), action.nodeId);
  const entry = getAllCategories().flatMap(c => c.decisionTrees).find(t => t.id === 'first-trimester');
  assert.ok(entry);
  assert.equal(entry.nodeCount, nodes.length);
});

test('high hCG with no IUP routes to PUL without automatic treatment', () => {
  assert.equal(map.get('ft-no-iup-high')!.next, 'ft-pul');
  const unresolved = descendants('ft-no-iup-high');
  for (const id of ['ft-ectopic-medical', 'ft-ectopic-surgical', 'ft-nonviable-mgmt', 'ft-medical-miscarriage', 'ft-medical-incomplete', 'ft-surgical-miscarriage']) {
    assert.ok(!unresolved.has(id), `PUL must not automatically reach ${id}`);
  }
  assert.match(map.get('ft-no-iup-high')!.body, /does not by itself prove ectopic/);
  assert.match(map.get('ft-pul')!.body, /Falling hCG does not exclude ectopic/);
});

test('confirmed IUP undergoes a diagnostic gate and uncertain viability cannot flow to loss treatment', () => {
  assert.ok(edges(map.get('ft-iup-confirmed')!).includes('ft-loss-diagnostic-gate'));
  assert.ok(!edges(map.get('ft-iup-confirmed')!).includes('ft-nonviable-mgmt'));
  const uncertain = descendants('ft-loss-uncertain');
  for (const id of ['ft-medical-miscarriage', 'ft-medical-incomplete', 'ft-surgical-miscarriage', 'ft-expectant']) assert.ok(!uncertain.has(id), id);
  const threatened = descendants('ft-threatened');
  assert.ok(!threatened.has('ft-nonviable-mgmt'));
  assert.match(map.get('ft-complete')!.body, /previously documented IUP/);
  assert.match(map.get('ft-complete')!.body, /Endometrial thickness alone is not an indication for surgery/);
});

test('missed and incomplete loss have separate medication nodes with follow-up', () => {
  const targets = edges(map.get('ft-loss-medication-type')!);
  assert.ok(targets.includes('ft-medical-miscarriage'));
  assert.ok(targets.includes('ft-medical-incomplete'));
  for (const id of ['ft-expectant', 'ft-medical-miscarriage', 'ft-medical-incomplete', 'ft-surgical-miscarriage']) {
    assert.ok(descendants(id).has('ft-loss-reassessment'), id);
  }
  assert.match(map.get('ft-medical-miscarriage')!.body, /24 hours/);
  assert.match(map.get('ft-medical-miscarriage')!.body, /48 hours/);
  assert.match(map.get('ft-medical-incomplete')!.body, /#\/drug\/misoprostol\/incomplete miscarriage/);
  assert.match(map.get('ft-medical-miscarriage')!.body, /#\/drug\/misoprostol\/missed miscarriage/);
});

test('all seven pregnancy-loss toolbar tools, pages and linked indications resolve', () => {
  const tools = TOOLBAR_CONFIGS['first-trimester'];
  for (const label of ['Loss Check', 'US Criteria', 'hCG', 'Options', 'Medication', 'Aspiration', 'Recovery', 'Stop']) assert.ok(tools.some(t => t.label === label), label);
  for (const tool of tools) {
    if (tool.action === 'calculator') assert.ok(getCalculatorIds().includes(tool.target!));
    else if (tool.action === 'jump') assert.ok(map.has(tool.target!), tool.target);
    else assert.ok(INFO_PAGES[tool.target!], tool.target);
  }
  for (const [id, page] of Object.entries(pages)) assert.deepEqual(INFO_PAGES[id], page, id);
  const content = JSON.stringify([...nodes.filter(n => n.module === 3), ...Object.values(pages)]);
  const links = [...content.matchAll(/#\/drug\/([^/\s)"\\]+)\/([^\)\]"\\]+)/g)];
  let lossLinks = 0;
  for (const match of links) {
    const drug = ALL_DRUGS.find(d => d.id === match[1]);
    assert.ok(drug, match[1]);
    const hint = decodeURIComponent(match[2]).toLowerCase().replace(/-/g, ' ');
    assert.ok(drug.dosing.some(d => hint.split(' ').filter(Boolean).every(word => d.indication.toLowerCase().includes(word))), `${drug.id}: unmatched ${hint}`);
    if (['mifepristone', 'misoprostol', 'doxycycline'].includes(drug.id)) lossLinks++;
  }
  assert.ok(lossLinks >= 3, 'Expected disease-specific medication links');
});

// Snapshots of unrelated clinical nodes before this pregnancy-loss expansion.
const unaffected = {
  'ft-nvp-assess': '134d7382a066bad2c5e641d0dd5375f902f01024c25311c9e008718ef3632387',
  'ft-nvp-oral': '80dd378a8e180b59f8e9b05be229b67cc73039a57e8772af40b6f5ff1fd4e578',
  'ft-nvp-oral-step2': '95f30ddc680b401018ab162894d0f24f33dabdb298efb41a01ad11e141ee92c1',
  'ft-nvp-iv': '9eb911f09dd5e5a22889a0b884acb52797cc00e6144feebdf9040c8435cacfb0',
  'ft-hg-admit': 'c5046abaa44f982cd79905144e8c034d972589d320945a3fcc0c26c5d43d109f',
  'ft-uti-eval': '708e95c4f009473961c5ceb24c978eee64ee9d4be84f4fe73959f69c570e43ad',
  'ft-pyelo': '23edc76f3e38f6592ab2ef4763318bed9013b172845bc4477bca358864de95ea',
};
test('NVP, hyperemesis and urinary-infection branches remain unchanged', () => {
  for (const [id, hash] of Object.entries(unaffected)) assert.equal(createHash('sha256').update(JSON.stringify(map.get(id))).digest('hex'), hash, id);
});

test('diagnostic thresholds are visible before confirming loss, with uncertain-scan safeguards', () => {
  const gate = map.get('ft-loss-diagnostic-gate')!;
  assert.equal(gate.summary, undefined, 'Definitive criteria must not be hidden in More Details');
  for (const criterion of ['CRL ≥7 mm', 'Mean sac diameter ≥25 mm', '≥11 days later', '≥14 days later']) assert.ok(gate.body.includes(criterion), criterion);
  assert.match(gate.body, /questionable ultrasound is NOT enough/);
  assert.match(gate.body, /ANY ONE/);
  assert.match(gate.body, /If images, measurements or scan dates are uncertain, do not declare loss/);
  assert.equal(map.get('ft-expectant')!.summary, undefined);
});

test('counseling tool resolves and distinguishes time-specific noncompletion from urgent surgery', () => {
  const tool = TOOLBAR_CONFIGS['first-trimester'].find(t => t.target === 'ft-loss-counseling');
  assert.ok(tool?.pinned);
  const page = INFO_PAGES['ft-loss-counseling'];
  assert.ok(page);
  const text = JSON.stringify(page);
  for (const term of ['day 14', '41 in 100', '48 in 100', 'not synonymous with hemorrhage or emergency surgery', '2.0%', '0.7%', '1.3%', '38% / 37%', 'without fever']) assert.ok(text.includes(term), term);
  assert.equal(new Set(page.citations!.map(c => c.num)).size, page.citations!.length);
});
