#!/usr/bin/env node
// Read-only check: Supabase entry_node_id vs scripts/tree-registry.mjs entryNodeId.
// Usage: node scripts/check-entry-nodes.mjs   (exit 1 if any mismatch)
// Requires: SUPABASE_SERVICE_ROLE_KEY in .env. Never prints the key.
// category_trees rows with a null entry_node_id mean "use the tree's entry" and pass.

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { TREE_REGISTRY } from './tree-registry.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '..', '.env');

if (!existsSync(envPath)) {
  console.error('ERROR: No .env file found. Need SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}
const env = {};
for (const line of readFileSync(envPath, 'utf8').split('\n')) {
  const m = line.match(/^([A-Z_]+)=(.+)$/);
  if (m) env[m[1]] = m[2].trim();
}
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!SERVICE_KEY) {
  console.error('ERROR: SUPABASE_SERVICE_ROLE_KEY not found in .env');
  process.exit(1);
}

const BASE = 'https://kzzqloklnxlqbccxbxgr.supabase.co/rest/v1';
const HEADERS = { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` };

async function getAll(table, select) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const res = await fetch(`${BASE}/${table}?select=${select}`, {
      headers: { ...HEADERS, Range: `${from}-${from + 999}` },
    });
    if (!res.ok) throw new Error(`GET ${table} failed: ${res.status}`);
    const page = await res.json();
    rows.push(...page);
    if (page.length < 1000) break;
  }
  return rows;
}

const [trees, cats] = await Promise.all([
  getAll('decision_trees', 'id,entry_node_id'),
  getAll('category_trees', 'category_id,tree_id,entry_node_id'),
]);

const mismatches = [];
for (const t of trees) {
  const reg = TREE_REGISTRY[t.id];
  if (reg && t.entry_node_id !== reg.entryNodeId) {
    mismatches.push(`decision_trees ${t.id}: supabase=${t.entry_node_id} registry=${reg.entryNodeId}`);
  }
}
for (const c of cats) {
  const reg = TREE_REGISTRY[c.tree_id];
  if (reg && c.entry_node_id != null && c.entry_node_id !== reg.entryNodeId) {
    mismatches.push(`category_trees ${c.category_id}/${c.tree_id}: supabase=${c.entry_node_id} registry=${reg.entryNodeId}`);
  }
}

console.log(`Checked ${trees.length} decision_trees, ${cats.length} category_trees.`);
mismatches.forEach(m => console.log('MISMATCH ' + m));
console.log(`${mismatches.length} mismatches`);
process.exit(mismatches.length ? 1 : 0);
