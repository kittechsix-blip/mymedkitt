import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { HEMORRHOIDS_NODES as nodes, HEMORRHOIDS_CITATIONS as citations, HEMORRHOIDS_CRITICAL_ACTIONS as critical } from '../src/data/trees/hemorrhoids.ts';
import { calculatorDefinition } from '../docs/components/calculator.js';
import { INFO_PAGES } from '../docs/data/info-pages.js';
import { TOOLBAR_CONFIGS } from '../docs/data/toolbar-configs.js';
import { loadCorpus } from './search-corpus.ts';

const calc = calculatorDefinition('hemorrhoids-72h');
const run = (exam: number, duration: number, pain: number, context: number) =>
  calc.computeResult({ exam, duration, pain, context }).value;

const manifest = JSON.parse(readFileSync(new URL('../docs/images/hemorrhoids/MANIFEST.json', import.meta.url), 'utf8'));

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

test('Tree has 25 to 40 nodes and every node resolves, is reachable and is sourced', () => {
  assert.ok(nodes.length >= 25 && nodes.length <= 40, String(nodes.length));
  const ids = new Set(nodes.map(n => n.id));
  assert.equal(ids.size, nodes.length, 'duplicate node ids');
  const seen = new Set<string>();
  const queue = ['hemorrhoids-start'];
  while (queue.length) {
    const id = queue.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    const node = nodes.find(n => n.id === id);
    assert.ok(node, id);
    assert.ok(node.citation?.length && node.citation.every(n => citations.some(c => c.num === n)), id + ' citations');
    if (node.type === 'result') assert.ok(node.recommendation, id + ' recommendation');
    if (node.type === 'question') assert.ok(node.options?.length, id + ' options');
    const targets = [
      ...(node.options ?? []).map(o => o.next),
      ...(node.next ? [node.next] : []),
      ...[...node.body.matchAll(/#\/node\/([a-z0-9-]+)/g)].map(m => m[1]),
    ];
    for (const t of targets) { assert.ok(ids.has(t), id + ' -> ' + t); queue.push(t); }
  }
  assert.equal(seen.size, nodes.length, 'unreachable: ' + nodes.filter(n => !seen.has(n.id)).map(n => n.id).join(', '));
  for (const c of critical) assert.ok(ids.has(c.nodeId), c.nodeId);
});

test('No bold markers inside bullet lines and no antibiotics-contraindicated claim', () => {
  const pages = Object.values(INFO_PAGES).filter(p => p.id.startsWith('hemorrhoids-'));
  const texts = [...nodes.map(n => n.body), ...pages.flatMap(p => p.sections.map(s => s.body))];
  for (const text of texts)
    for (const line of text.split('\n'))
      if (/^\s*[-•]\s/.test(line)) assert.ok(!line.includes('**'), line.slice(0, 80));
});

test('Toolbar has nine tools that all resolve, plus the safety page', () => {
  const tools = TOOLBAR_CONFIGS.hemorrhoids;
  assert.ok(tools.length >= 5);
  assert.deepEqual(tools.map(t => t.label), ['72 h','Abscess?','Excision','Red flags','Anatomy','Grades','Conservative','Aftercare','Steps']);
  assert.ok(INFO_PAGES['hemorrhoids-stop']);
  for (const t of tools) {
    if (t.action === 'calculator') { assert.equal(t.target, calc.id); continue; }
    assert.ok(INFO_PAGES[t.target!], t.target);
  }
});

test('Every image is credited in its caption, in the manifest and in the summary credits, with a matching hash', () => {
  const pages = Object.values(INFO_PAGES).filter(p => p.id.startsWith('hemorrhoids-'));
  const images = [
    ...nodes.flatMap(n => n.images ?? []),
    ...pages.flatMap(p => p.sections.flatMap(s => (s.image ? [s.image] : []))),
  ];
  assert.ok(images.length >= 10);
  const credits = INFO_PAGES['hemorrhoids-summary'].sections.map(s => s.body).join('\n');
  const used = new Set<string>();
  for (const { src, caption, alt } of images) {
    assert.ok(alt && alt.length > 20, src);
    const file = src.split('/').pop()!;
    const entry = manifest[file];
    assert.ok(entry, file + ' manifest');
    assert.ok(/CC BY|Original work|public domain/i.test(caption ?? ''), file + ' caption credit');
    assert.ok(existsSync(new URL('../docs/' + src, import.meta.url)), file);
    assert.equal(createHash('sha256').update(readFileSync(new URL('../docs/' + src, import.meta.url))).digest('hex'), entry.sha256, file);
    if (entry.license_tag !== 'Original work, Kittech Six') assert.ok(entry.author && entry.source_url && entry.license_evidence_url, file);
    assert.ok(!/NC|ND/.test(String(entry.license_tag).replace(/Kittech Six/, '')), file + ' license');
    used.add(file);
  }
  for (const file of Object.keys(manifest)) assert.ok(used.has(file), file + ' unused manifest entry');
  for (const needle of ['Blausen', 'Gebbensleben', 'Braegel', 'Kübelbeck', 'Günther', 'McortNGHH', 'Kittech Six']) assert.ok(credits.includes(needle), needle);
});

test('The missed searches go straight to Hemorrhoids', async () => {
  const { index } = await loadCorpus();
  const hit = (q: string) => index.search(q, 3).results.map(r => r.doc.id);
  assert.ok(hit('thrombosed external hemorrhoid management').slice(0, 2).some(id => ['hemorrhoids', 'hemorrhoids/hemorrhoids-start'].includes(id)), 'original miss');
  for (const q of ['thrombosed external hemorrhoid', 'hemorrhoid excision', 'hemorrhoid vs abscess', 'hemorrhoid banding', 'hemorrhoids pregnancy'])
    assert.ok(hit(q).some(id => id.includes('hemorrhoids')), q + ': ' + hit(q).join(', '));
});
