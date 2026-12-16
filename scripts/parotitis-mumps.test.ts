import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PAROTITIS_MUMPS_NODES as nodes, PAROTITIS_MUMPS_CITATIONS as cites, PAROTITIS_MUMPS_CRITICAL_ACTIONS as critical,
  PAROTITIS_MUMPS_MODULE_LABELS as modules, PAROTITIS_MUMPS_NODE_COUNT as count,
} from '../docs/data/trees/parotitis-mumps.js';
import { PAROTITIS_MUMPS_INFO_PAGES as pages } from '../docs/data/new-content/parotitis-mumps-info.js';
import { ADDITIONS_PAROTITIS_MUMPS as additions } from '../docs/data/new-content/parotitis-mumps-drugs.js';
import {
  mumpsClock, mumpsClockText, parseDay, formatDay, whichSwelling, FINDINGS, CAUSES, WHICH_SWELLING_FOOTER, PAROTITIS_MUMPS_CALCULATORS as calcs,
} from '../docs/data/parotitis-mumps-calculators.js';

const ids = new Set(nodes.map((n: any) => n.id));
const byId = new Map(nodes.map((n: any) => [n.id, n]));
const allText = JSON.stringify(nodes) + JSON.stringify(pages);

// ---------- structure ----------
test('node count and modules', () => {
  assert.equal(count, nodes.length);
  assert.ok(count >= 18 && count <= 26, `count ${count}`);
  assert.equal(modules.length, 5);
  for (const n of nodes) assert.ok(n.module >= 1 && n.module <= 5, n.id);
  assert.equal(nodes[0].id, 'paro-start');
  assert.equal(new Set(ids).size, nodes.length, 'duplicate node ids');
});

function edges(n: any): string[] {
  return [...(n.options ?? []).map((o: any) => o.next), ...(n.next ? [n.next] : [])];
}
test('every edge resolves and every node is reachable from the start', () => {
  for (const n of nodes) for (const e of edges(n)) assert.ok(ids.has(e), `${n.id} -> ${e}`);
  const seen = new Set<string>(['paro-start']);
  const stack = ['paro-start'];
  while (stack.length) for (const e of edges(byId.get(stack.pop()!))) if (!seen.has(e)) { seen.add(e); stack.push(e); }
  assert.deepEqual([...ids].filter(i => !seen.has(i)), []);
});
test('every path ends: every non-result node has a way forward and every result is terminal', () => {
  for (const n of nodes as any[]) {
    if (n.type === 'result') assert.equal(edges(n).length, 0, `${n.id} result has edges`);
    else assert.ok(edges(n).length > 0, `${n.id} dead end`);
  }
  // no cycles that lack an exit: every node can reach a result
  const results = new Set((nodes as any[]).filter(n => n.type === 'result').map(n => n.id));
  for (const n of nodes as any[]) {
    const seen = new Set<string>([n.id]); const st = [n.id]; let ok = results.has(n.id);
    while (st.length && !ok) for (const e of edges(byId.get(st.pop()!))) { if (results.has(e)) ok = true; if (!seen.has(e)) { seen.add(e); st.push(e); } }
    assert.ok(ok, `${n.id} cannot reach a result`);
  }
});
test('critical actions resolve', () => {
  assert.ok(critical.length >= 3 && critical.length <= 5);
  for (const c of critical) assert.ok(ids.has(c.nodeId), c.nodeId);
});
test('every citation number resolves and every citation is used', () => {
  const nums = new Set(cites.map((c: any) => c.num));
  assert.equal(nums.size, cites.length);
  const used = new Set<number>();
  for (const n of nodes as any[]) for (const c of n.citation ?? []) { assert.ok(nums.has(c), `${n.id} cites ${c}`); used.add(c); }
  assert.deepEqual([...nums].filter(c => !used.has(c)), []);
  for (const p of Object.values(pages) as any[]) for (const c of p.citations) assert.ok(nums.has(c.num));
});
test('inline [N] markers resolve', () => {
  const nums = new Set(cites.map((c: any) => c.num));
  for (const n of nodes as any[]) for (const m of n.body.matchAll(/\[(\d+)\](?!\()/g)) assert.ok(nums.has(Number(m[1])), `${n.id} [${m[1]}]`);
});
test('node and tree links resolve', () => {
  const info = new Set(Object.keys(pages));
  for (const m of allText.matchAll(/#\/node\/([a-z0-9-]+)/g)) assert.ok(ids.has(m[1]), `node link ${m[1]}`);
  for (const m of allText.matchAll(/#\/info\/([a-z0-9-]+)/g)) assert.ok(info.has(m[1]) || m[1].startsWith('cs-'), `info link ${m[1]}`);
  for (const m of allText.matchAll(/#\/calculator\/([a-z0-9-]+)/g)) assert.ok(calcs[m[1]], `calc link ${m[1]}`);
  const root = (p: string) => readFileSync(new URL('../src/data/trees/' + p, import.meta.url), 'utf8');
  const sialo = root('sialolithiasis.ts');
  for (const m of allText.matchAll(/#\/tree\/([a-z0-9-]+)(?:\/node\/([a-z0-9-]+))?/g)) {
    const src = (() => { try { return root(m[1] + '.ts'); } catch { return null; } })();
    assert.ok(src, `tree ${m[1]} exists`);
    if (m[2]) assert.ok(src!.includes(`id: '${m[2]}'`), `${m[1]} has node ${m[2]}`);
  }
  assert.ok(sialo.includes("'sialo-infected'"));
});
test('drug links carry an indication hint and the dosing row exists', () => {
  const drugStore = readFileSync(new URL('../src/data/drug-store.ts', import.meta.url), 'utf8');
  const central = readFileSync(new URL('../src/data/new-content/facial-swelling-drugs.ts', import.meta.url), 'utf8');
  for (const m of allText.matchAll(/#\/drug\/([a-z0-9-]+)(\/[^)]*)?\)/g)) {
    assert.ok(m[2] && m[2].length > 1, `drug link ${m[1]} has no hint`);
    const hint = m[2].slice(1).toLowerCase();
    const added = additions.find((a: any) => a.drugId === m[1]);
    const rows: string[] = added ? added.dosing.map((d: any) => d.indication.toLowerCase()) : [];
    const inStore = new RegExp(`id: '${m[1]}'`).test(drugStore) || central.includes(`id: '${m[1]}'`);
    assert.ok(inStore, `drug ${m[1]} not in store`);
    const words = hint.split(/\s+/);
    const matches = rows.some(r => words.every(w => r.includes(w))) ||
      (!added && (m[1] === 'ampicillin-sulbactam' || m[1] === 'vancomycin' || m[1] === 'tmp-smx'));
    assert.ok(matches, `no dosing row matches hint "${hint}" for ${m[1]}`);
  }
  assert.ok(/indication: 'Sepsis \/ MRSA coverage'/.test(drugStore));
  assert.ok(/indication: 'MRSA SSTI/.test(drugStore));
  assert.ok(central.includes('Head and neck infection, adult'));
});
test('metronidazole: maintenance capped at 1000 per dose, load uncapped, pharmacy warning present', () => {
  const d: any = (additions as any[]).find(a => a.drugId === 'metronidazole').dosing[0];
  const [load, maint] = d.weightCalc;
  assert.equal(load.maxDose, undefined); assert.equal(maint.dosePerKg, 7.5); assert.equal(maint.maxDose, 1000);
  assert.match(d.regimen, /above about 105 kg the load plus three doses passes it, so agree the dose with pharmacy/);
  assert.ok(105 * (15 + 3 * 7.5) <= 4000 && 107 * (15 + 3 * 7.5) > 4000);
});
test('review fixes: no-pus sick patient reaches severity; stone with fever reaches IV antibiotics; pregnancy in exposure', () => {
  const duct: any = byId.get('paro-duct');
  const labels = duct.options.map((o: any) => o.label);
  assert.ok(labels.includes('No pus, and well') && !labels.includes('Clear saliva or nothing; gland tender'));
  const sick = duct.options.find((o: any) => /^No pus, but fever/.test(o.label));
  assert.equal(sick.next, 'paro-severity'); assert.equal(sick.urgency, 'urgent');
  assert.equal(duct.options.find((o: any) => o.label === 'No pus, and well').next, 'paro-nopus');
  assert.match((byId.get('paro-nopus') as any).body, /\*\*Only for a well patient\.\*\* Fever, toxic look, trismus, spreading swelling, cannot drink or frail: treat as bacterial, \[How sick\]\(#\/node\/paro-severity\)/);
  assert.equal((byId.get('paro-severity') as any).title, 'Bacterial Parotitis: How Sick?');
  assert.match((byId.get('paro-severity') as any).body, /no pus but a sick-looking patient/);
  const stone: any = byId.get('paro-stone');
  assert.match(stone.body, /Stone with fever, pus or a toxic look is an infected blocked gland:\*\* IV antibiotics and ENT today, \[Admit\]\(#\/node\/paro-abx-iv\)/);
  assert.match(stone.body, /#\/tree\/sialolithiasis\/node\/sialo-infected/);
  const ex: any = byId.get('paro-exposure');
  assert.match(ex.body, /\*\*PREGNANT CONTACT:\*\* check immunity and call obstetrics\. MMR is contraindicated in pregnancy\. Mumps is generally not more severe in pregnancy; studies of first-trimester loss conflict\. \[1\]\[9\]/);
  assert.ok(ex.citation.includes(1) && ex.citation.includes(9));
});
test('info pages: steps and stop exist; stop has 5-10 items each with a node link', () => {
  assert.ok(pages['paro-steps']); assert.ok(pages['parotitis-mumps-stop']);
  const stop = pages['parotitis-mumps-stop'].sections;
  assert.ok(stop.length >= 5 && stop.length <= 10);
  for (const s of stop) assert.match(s.body, /#\/node\//);
});
test('banned words and unsourced claims stay out', () => {
  assert.doesNotMatch(allText, /dreaded|dreadful/i);
  assert.doesNotMatch(allText, /immune globulin|immunoglobulin (is|are) (useless|ineffective)/i);
  assert.doesNotMatch(allText, /\b\d+\s*(seconds|secs|minutes of massage)\b/i, 'no massage seconds');
  assert.match(allText, /No guideline or trial gives a parotitis-specific dose/);
});
test('card bodies stay short (under 1100 characters)', () => {
  for (const n of nodes as any[]) assert.ok(n.body.length < 1100, `${n.id} ${n.body.length}`);
});
test('start node: steps and stop on the first line, critical safety', () => {
  const s: any = byId.get('paro-start');
  assert.match(s.body.split('\n')[0], /#\/info\/paro-steps.*#\/info\/parotitis-mumps-stop/);
  assert.equal(s.safetyLevel, 'critical');
});
test('result nodes with drugs carry treatment (firstLine, pcnAllergy, monitoring)', () => {
  for (const id of ['paro-abx-iv', 'paro-abx-oral']) {
    const t = (byId.get(id) as any).treatment;
    assert.ok(t.firstLine.dose && t.pcnAllergy.drug === 'Clindamycin' && t.monitoring, id);
  }
});

// ---------- pinned clinical numbers ----------
test('pinned numbers: label doses and CDC rules appear in text', () => {
  const iv: any = byId.get('paro-abx-iv'), po: any = byId.get('paro-abx-oral');
  assert.match(iv.treatment.firstLine.dose, /3 g/); assert.match(iv.treatment.firstLine.frequency, /6 hours/);
  assert.match(iv.treatment.alternative.dose, /1 to 2 g/); assert.match(iv.treatment.otherOption.dose, /750 mg/);
  assert.match(iv.treatment.pcnAllergy.dose, /1200 to 2700 mg per day/); assert.match(iv.treatment.mrsa.dose, /600 mg/);
  assert.match(po.treatment.firstLine.dose, /875\/125 mg/); assert.match(po.treatment.alternative.dose, /500 mg/);
  assert.match(po.treatment.pcnAllergy.dose, /150 to 300 mg/);
  const m: any = byId.get('paro-mumps');
  assert.match(m.body, /3 days or fewer/); assert.match(m.body, /13-50%/); assert.match(m.body, /30-71%/); assert.match(m.body, /about 25%/);
  const e: any = byId.get('paro-exposure');
  assert.match(e.body, /day 10 after the first/); assert.match(e.body, /day 25 after the last/);
  assert.match((byId.get('paro-isolate') as any).body, /5 days after the swelling began/);
  const c: any = byId.get('paro-complic'); assert.match(c.body, /30% vs 6%/);
  assert.match((byId.get('paro-drain') as any).body, /12\.9%/);
});

// ---------- Mumps Clock ----------
const T = '2026-12-16';
test('clock: isolate through onset + 5 and test by days', () => {
  const r = mumpsClock({ onset: '2026-12-14', today: T });
  assert.equal(r.errors.length, 0); assert.equal(r.daysSinceOnset, 2); assert.equal(r.test, 'swab');
  assert.equal(r.isolateThrough, parseDay('2026-12-19'));
});
test('clock: 3 days swab, 4 days swab plus IgM', () => {
  assert.equal(mumpsClock({ onset: '2026-12-13', today: T }).test, 'swab');
  assert.equal(mumpsClock({ onset: '2026-12-12', today: T }).test, 'swab-igm');
  assert.equal(mumpsClock({ onset: T, today: T }).daysSinceOnset, 0);
});
test('clock: month end and year end', () => {
  assert.equal(mumpsClock({ onset: '2026-12-29', today: '2026-12-30' }).isolateThrough, parseDay('2027-01-03'));
  assert.equal(mumpsClock({ onset: '2026-02-26', today: '2026-02-27' }).isolateThrough, parseDay('2026-03-03'));
  assert.equal(mumpsClock({ onset: '2028-02-26', today: '2028-02-27' }).isolateThrough, parseDay('2028-03-02'), 'leap year');
  const r = mumpsClock({ firstExposure: '2026-12-10', lastExposure: '2026-12-12', today: T });
  assert.equal(r.excludeFrom, parseDay('2026-12-20')); assert.equal(r.excludeThrough, parseDay('2027-01-06'));
  const y = mumpsClock({ firstExposure: '2026-12-31', lastExposure: '2026-12-31', today: '2026-12-31' });
  assert.equal(y.excludeFrom, parseDay('2027-01-10')); assert.equal(y.excludeThrough, parseDay('2027-01-25'));
});
test('clock: rejects future and impossible dates and reversed exposures', () => {
  assert.match(mumpsClock({ onset: '2026-12-17', today: T }).errors.join(' '), /future/);
  assert.equal(mumpsClock({ onset: '2026-12-17', today: T }).isolateThrough, null);
  assert.match(mumpsClock({ onset: '2026-02-30', today: T }).errors.join(' '), /not a real date/);
  assert.match(mumpsClock({ firstExposure: '2026-12-20', lastExposure: '2026-12-20', today: T }).errors.join(' '), /future/);
  assert.match(mumpsClock({ firstExposure: '2026-12-12', lastExposure: '2026-12-10', today: T }).errors.join(' '), /before/);
  assert.match(mumpsClock({ firstExposure: '2026-12-12', today: T }).errors.join(' '), /both/);
  assert.equal(mumpsClock({ firstExposure: '2026-12-12', lastExposure: '2026-12-10', today: T }).excludeFrom, null);
});
test('clock: empty input and finished isolation', () => {
  assert.match(mumpsClockText(mumpsClock({ today: T })).join(' '), /Enter the date/);
  assert.match(mumpsClockText(mumpsClock({ onset: '2026-12-01', today: T })).join(' '), /ended/);
  assert.match(mumpsClockText(mumpsClock({ onset: '2026-12-14', today: T })).join(' '), /Isolate through Sat Dec 19, 2026/);
  assert.equal(formatDay(parseDay('2027-01-06')!), 'Wed Jan 6, 2027');
  assert.equal(parseDay('2026-1-5'), null);
});

// ---------- Which Swelling ----------
test('which swelling: nothing ticked gives empty columns', () => {
  const r = whichSwelling([]); assert.equal(r.ticked, 0);
  for (const c of CAUSES) assert.equal(r.columns[c.id].length, 0);
});
test('which swelling: findings land in the right columns and nothing is ranked', () => {
  const r = whichSwelling(['pus', 'ear-out']);
  assert.equal(r.columns.bacterial.length, 2); assert.equal(r.columns.mumps.length, 1);
  assert.equal(r.columns.node.length, 0);
  const n = whichSwelling(['angle-seen']); assert.equal(n.columns.node.length, 1); assert.equal(n.columns.bacterial.length, 0);
  const t = whichSwelling(['weak']); assert.equal(t.columns.tumor.length, 1); assert.equal(t.columns.bacterial.length, 1);
  assert.equal(whichSwelling(['meals']).columns.stone.length, 1);
  assert.equal(whichSwelling(['outbreak', 'both-sides', 'testis']).columns.mumps.length, 3);
  assert.equal(Object.keys(r).sort().join(), 'columns,notes,ticked');
});
test('which swelling: chronic bilateral fits no column but adds a note; unknown ids are ignored', () => {
  const r = whichSwelling(['chronic-both', 'nonsense']);
  assert.equal(r.ticked, 1); assert.equal(r.notes.length, 1);
  for (const c of CAUSES) assert.equal(r.columns[c.id].length, 0);
});
test('which swelling: footer says it does not diagnose; every finding is real', () => {
  assert.match(WHICH_SWELLING_FOOTER, /does not make a diagnosis/);
  assert.equal(new Set(FINDINGS.map(f => f.id)).size, FINDINGS.length);
  assert.match(calcs['paro-which-swelling'].thresholdNote, /does not make a diagnosis/);
  assert.doesNotMatch(JSON.stringify(calcs['paro-which-swelling']), /most likely|diagnosis is/i);
});
test('calculators carry citations and the registry map has both ids', () => {
  assert.deepEqual(Object.keys(calcs).sort(), ['paro-mumps-clock', 'paro-which-swelling']);
  for (const c of Object.values(calcs) as any[]) assert.ok(c.citations.length >= 3 && typeof c.customRender === 'function');
});

// ---------- toolbar and wiring (needs the integrator) ----------
test('toolbar: wired by the integrator (skipped until then)', async (t) => {
  const mod: any = await import('../docs/data/toolbar-configs.js');
  const cfg = (mod.TOOLBAR_CONFIGS ?? mod.CONSULT_TOOLBARS ?? {})['parotitis-mumps'];
  if (!cfg) return t.skip('toolbar not wired yet');
  assert.ok(cfg.length >= 5);
});
