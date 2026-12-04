/**
 * In-consult search rows: node-kind plates (src/components/search-kind.ts, pure; wiring in consult-flow.ts renderResults).
 * Run: node --test scripts/consult-search-plates.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nodeKindPlate } from '../src/components/search-kind.ts';

const KINDS: Record<string, string> = {
  info: 'Info', question: 'Question', result: 'Result', hub: 'Hub', checkbox: 'Checklist', input: 'Input',
};

const flow = readFileSync(new URL('../src/components/consult-flow.ts', import.meta.url), 'utf8');
const icons = readFileSync(new URL('../src/components/tool-icons.ts', import.meta.url), 'utf8');
const start = flow.indexOf('function renderResults(');
const body = flow.slice(start, flow.indexOf('/** Render specialty-colored header bar */', start));

test('the six node kinds have their exact plain word', () => {
  for (const [k, word] of Object.entries(KINDS)) assert.equal(nodeKindPlate(k).word, word, k);
});

test('unknown kinds (including prototype names) get the generic icon and no word', () => {
  for (const k of ['', 'zzz', 'constructor', '__proto__', 'toString']) assert.deepEqual(nodeKindPlate(k), { icon: 'generic', word: '' }, k);
});

test('every plate icon (and pin, generic) is a drawn icon in tool-icons', () => {
  for (const icon of [...Object.keys(KINDS).map((k) => nodeKindPlate(k).icon), 'generic', 'pin']) {
    assert.ok(new RegExp(`^  '${icon}':`, 'm').test(icons), icon);
  }
});

test('renderResults: text stays verbatim, plate built from nodeKindPlate, badge outside the title', () => {
  assert.ok(start > 0 && body.length > 100);
  assert.ok(body.includes('title.textContent = node.title'));
  assert.ok(body.includes('context.textContent = matchContext'));
  assert.ok(body.includes('nodeKindPlate(node.type)'));
  assert.ok(!/badge\.textContent\s*=\s*node\.type/.test(body));
  assert.ok(!/title\.appendChild\(badge\)/.test(body));
  assert.ok(body.indexOf('item.appendChild(badge)') < body.indexOf('item.appendChild(title)'));
});

test('renderResults: "You are here" only when the node is the controller current node', () => {
  assert.ok(/node\.id === controller\?\.getCurrentNode\(\)\?\.id/.test(body));
  assert.ok(body.indexOf("'You are here'") > body.indexOf('getCurrentNode()'));
  assert.ok(body.includes("'No matching nodes'"));
  assert.ok(body.includes('more results'));
});

test('renderResults: no new listeners (still one click per item, no keydown)', () => {
  const adds = body.match(/addEventListener\(\s*'[a-z]+'/g) ?? [];
  assert.deepEqual(adds.map((a) => a.replace(/.*'([a-z]+)'/, '$1')), ['click']);
});
