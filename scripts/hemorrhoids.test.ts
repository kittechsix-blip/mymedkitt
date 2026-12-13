import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { HEMORRHOIDS_NODES as nodes, HEMORRHOIDS_CITATIONS as citations } from '../src/data/trees/hemorrhoids.ts';
import { calculatorDefinition } from '../docs/components/calculator.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { loadCorpus } from './search-corpus.ts';

const calc = calculatorDefinition('hemorrhoids-72h');
const run = (exam: number, duration: number, pain: number, context: number) =>
  calc.computeResult({ exam, duration, pain, context }).value;

test('Only a fully assessed early, severe, low-risk external thrombosis offers excision', () => {
  for (const exam of [0,1,2,3,4]) for (const duration of [0,1,2,3])
    for (const pain of [0,1,2]) for (const context of [0,1,2]) {
      const answer = run(exam,duration,pain,context);
      assert.equal(answer === 'Offer elliptical excision', [exam,duration,pain,context].every(v=>v===1));
      if (exam === 2) assert.equal(answer,'Assess for abscess');
      if (exam === 1 && pain === 1 && duration >= 2) assert.equal(answer,'Reassess now');
      if (exam === 1 && pain === 2 && context === 1 && duration) assert.equal(answer,'Conservative care');
    }
});

test('Every hemorrhoid decision resolves and every node has sources', () => {
  const seen = new Set<string>();
  function visit(id: string) {
    if (seen.has(id)) return;
    seen.add(id);
    const node = nodes.find(n=>n.id===id);
    assert.ok(node, id);
    assert.ok(node.citation?.length && node.citation.every(n=>citations.some(c=>c.num===n)));
    if (node.type === 'result') assert.ok(node.recommendation);
    else assert.ok(node.options?.length);
    for (const option of node.options ?? []) visit(option.next);
  }
  visit('hemorrhoids-start');
  assert.equal(seen.size,nodes.length);
});

test('Five tools, safety page and two credited illustrations resolve', () => {
  const tools = TOOLBAR_CONFIGS.hemorrhoids;
  assert.deepEqual(tools.map(t=>t.label),['72 h','Anatomy','Differential','Excision','Aftercare']);
  assert.ok(INFO_PAGES['hemorrhoids-stop']);
  const manifest = JSON.parse(readFileSync(new URL('../docs/images/hemorrhoids/MANIFEST.json',import.meta.url),'utf8'));
  let count = 0;
  for (const t of tools) {
    if (t.action === 'calculator') { assert.equal(t.target,calc.id); continue; }
    const page = INFO_PAGES[t.target];
    assert.ok(page);
    for (const section of page.sections) {
      if (!section.image) continue;
      const { src, caption } = section.image;
      const credit = manifest[src.split('/').pop()];
      assert.ok(credit.author && caption.includes('CC BY'));
      assert.ok(JSON.stringify(page).includes(credit.source_url));
      assert.equal(createHash('sha256').update(readFileSync(new URL('../docs/'+src, import.meta.url))).digest('hex'),credit.sha256);
      count++;
    }
  }
  assert.equal(count,2);
});

test('Original missed search goes directly to Hemorrhoids', async () => {
  const {index} = await loadCorpus();
  const hit = index.search('thrombosed external hemorrhoid management',1).results[0].doc;
  assert.ok(['hemorrhoids','hemorrhoids/hemorrhoids-start'].includes(hit.id),hit.id);
});
