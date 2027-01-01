// The info pages of these consults carry a copy of the consult's reference list. The copy must not drift.
// Run after compiling: node --test scripts/cchub4-info-citations.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const IDS = ['acute-bronchitis', 'acute-lymphadenitis', 'basilar-occlusion', 'binocular-vision-loss-hub', 'bone-metastasis', 'bradycardia-hub', 'brash-syndrome', 'cholinergic-toxicity', 'clonidine-toxicity', 'emergency-pacing', 'pediatric-bradycardia', 'cough-hub', 'diarrhea-hub', 'double-vision-hub', 'extremity-pain-hub', 'heart-block', 'hyperthermia-hub', 'ischemic-colitis', 'lung-mass', 'lymphadenopathy-hub', 'malignant-hyperthermia', 'new-leukemia-lymphoma', 'peds-gastroenteritis', 'pertussis', 'postpartum-psychosis', 'pres', 'psoas-abscess', 'scfe', 'superficial-vein-thrombosis'];

test('each info page reference list matches its consult', async () => {
  for (const id of IDS) {
    const P = id.toUpperCase().replace(/-/g, '_');
    const tree = (await import(`../docs/data/trees/${id}.js`) as any)[`${P}_CITATIONS`];
    const pages = (await import(`../docs/data/new-content/${id}-info.js`) as any)[`${P}_INFO_PAGES`];
    const src = readFileSync(new URL(`../src/data/new-content/${id}-info.ts`, import.meta.url), 'utf8');
    const copy = src.slice(src.indexOf(`const ${P}_CITATIONS = [`), src.indexOf('\n];', src.indexOf(`const ${P}_CITATIONS = [`)));
    assert.deepEqual(copy.split('\n').slice(1).map((l) => JSON.parse(l.trim().replace(/,$/, ''))), tree, id);
    for (const page of Object.values(pages) as any[]) for (const c of page.citations ?? []) assert.ok(tree.some((x: any) => x.num === c.num && x.text === c.text), `${id} ${page.id} [${c.num}]`);
  }
});
