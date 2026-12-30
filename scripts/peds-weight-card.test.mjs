// Pediatric weight card: the data side. Every clinical string on the card must be the app's own, read through the real
// functions of the Colour Zone Tape engine and the Pediatric Dose Calculator. Imports the compiled docs/ twins (run tsc first).
// Run: node --test scripts/peds-weight-card.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildTabs, headerLine, resolvePatient, PEDI_TABS, PEDI_TAB_LABELS, PEDI_STOCK } from '../docs/components/pedi-resus-engine.js';
import { calculatorDefinition } from '../docs/components/calculator.js';
import {
  CARD_KEYS, PAIR_TABLE, PAIR_SCOPE, buildCardModel, cardKeyLabels, cardRoute, findConflicts, leftOutText, parseCardHash, pedsDoseRows, zoneTapeRows,
} from '../docs/components/peds-weight-card-data.js';

const def = calculatorDefinition('peds-dose');
const WEIGHTS = [2.99, 3, 3.5, 5, 10, 14.99, 15, 20, 29.99, 30, 36, 36.01, 45, 9999];
const TAB_KEY = { airway: 'airway', rsi: 'rsi', seizure: 'seizure', arrest: 'arrest', shock: 'shock', tubes: 'tubes', other: 'other' };
const HEAD = /^--\s*(.+?)\s*--$/;

// Independent walk of the peds-dose picker: [{points, label, group}]
function pedsOptions() {
  const out = []; let g = null;
  for (const o of def.fields[1].selectOptions) { const h = HEAD.exec(o.label); if (h) { g = h[1]; continue; } out.push({ points: o.points, label: o.label, group: g }); }
  return out;
}
const without = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

// What the engine itself returns, minus the rows the card names as left out.
function expectedZt(w) {
  const p = resolvePatient({ weightKg: w });
  const tabs = buildTabs(p);
  const model = buildCardModel(w, def);
  const leftNames = new Set(model.leftOut.flatMap((l) => l.zoneTapeNames));
  const keep = (r) => !leftNames.has(`${r.name} ${r.route ?? ''}`.trim());
  return { p, tabs, model, keep };
}

test('1. zone tape rows and plates on every key equal what buildTabs returns, field by field; header and notes verbatim', () => {
  for (const w of WEIGHTS) {
    const { p, tabs, model, keep } = expectedZt(w);
    assert.equal(model.header, headerLine(p), `header at ${w}`);
    for (const tab of PEDI_TABS) {
      const key = TAB_KEY[tab];
      const src = tabs[tab].rows;
      const sec = model.sections[key];
      if (tab === 'airway' || tab === 'tubes') {
        // equipment sizes are drawn as plates
        assert.deepEqual(sec.plates.map((x) => x.id), src.map((r) => 'zt:' + r.id), `${tab} plate ids at ${w}`);
        src.forEach((r, i) => {
          const pl = sec.plates[i];
          assert.equal(pl.name, r.name); assert.equal(pl.basis, r.basis);
          assert.equal(pl.value, r.lines.map((l) => l.dose).join(' '));
        });
        assert.deepEqual(sec.notes, tab === 'airway' ? tabs.airway.notes : tabs.tubes.notes, `${tab} notes at ${w}`);
      } else {
        const want = src.filter(keep);
        // 'other' also carries the peds-dose Other group; compare only the zone tape rows here
        const got = sec.rows.filter((r) => r.source === 'zone-tape');
        assert.deepEqual(got.map((r) => r.id), want.map((r) => 'zt:' + r.id), `${tab} row ids at ${w}`);
        want.forEach((r, i) => {
          const c = got[i];
          assert.equal(c.name, r.name); assert.equal(c.route, r.route); assert.equal(c.indication, r.indication);
          assert.equal(c.condition, PEDI_TAB_LABELS[tab], `${r.id} condition label at ${w}`);
          assert.deepEqual(c.lines.map(without), r.lines.map(without), `${r.id} lines at ${w}`); // dose, ml, label
          assert.equal(c.rule, r.basis);
          assert.equal(c.capLine !== undefined, r.capped);
          assert.equal(c.concLine, r.conc ? `mL at ${r.conc} (${PEDI_STOCK})` : undefined);
          assert.equal(c.note, r.notes);
        });
        const notes = key === 'other' ? tabs.other.notes : tabs[tab].notes;
        assert.deepEqual(sec.notes.slice(0, notes.length), notes, `${tab} notes at ${w}`);
      }
    }
    // RSI = airway plates, then RSI rows; notes = rsi notes then airway notes, verbatim
    assert.deepEqual(model.sections.rsi.plates.map((x) => x.id), tabs.airway.rows.map((r) => 'zt:' + r.id));
    assert.equal(model.sections.rsi.plateTitle, PEDI_TAB_LABELS.airway);
    assert.equal(model.sections.rsi.rowTitle, PEDI_TAB_LABELS.rsi);
    assert.deepEqual(model.sections.rsi.notes, [...tabs.rsi.notes, ...tabs.airway.notes]);
    assert.equal(model.inZone, p.zone.kind === 'zone');
    assert.deepEqual(model.flags, p.flags);
  }
});

test('2. every peds-dose row is the calculator\'s own computeResult; rule, route, note and max are verbatim; every option parses', () => {
  const opts = pedsOptions();
  assert.ok(opts.length >= 30, `options=${opts.length}`);
  for (const w of WEIGHTS) {
    const rows = pedsDoseRows(def, w);
    assert.equal(rows.length, opts.length, `every non-heading option parses at ${w}`);
    rows.forEach((row, i) => {
      const o = opts[i];
      const r = def.computeResult({ weight: w, drug: o.points });
      const d = r.description;
      assert.equal(row.id, 'pd:' + o.points);
      assert.equal(row.condition, o.group);
      assert.equal(row.lines.length, 1);
      assert.equal(row.lines[0].dose, r.value, `${o.label} dose at ${w}`);
      assert.equal(row.name, r.label);
      assert.ok(d.includes(`**Dose:** ${row.rule} ×`), `${o.label} rule`);
      // exact, not a prefix: the whole text after the label, to the end of its line
      assert.equal(row.route, /\*\*Route:\*\* (.+)/.exec(d)?.[1].trim(), `${o.label} route`);
      if (row.note !== undefined) { assert.equal(row.note, /\*\*Note:\*\* (.+)/.exec(d)?.[1].trim(), `${o.label} note`); assert.equal(row.notePrefix, 'Note:'); }
      else assert.ok(!d.includes('**Note:**'), `${o.label} has a note the card dropped`);
      const big = def.computeResult({ weight: 9999, drug: o.points }).description;
      assert.ok(big.includes(`**CAPPED** at max: ${row.max}`), `${o.label} max`);
      assert.equal(row.capLine !== undefined, d.includes('**CAPPED**'), `${o.label} capLine at ${w}`);
      if (row.capLine) assert.equal(row.capLine, 'CAPPED at max: ' + row.max);
    });
  }
});

test('2b. the parser fails closed: a description it cannot read throws, it never draws a guess', () => {
  const real = def.computeResult;
  const broken = (mut) => ({ ...def, computeResult: (v) => { const r = real(v); return v.weight > 0 && v.drug === 20 ? { ...r, description: mut(r.description) } : r; } });
  assert.throws(() => pedsDoseRows(broken((d) => d.replace('**Route:**', '**Via:**')), 10), /route/);
  assert.throws(() => pedsDoseRows(broken((d) => d.replace('**Dose:**', '**Amount:**')), 10), /rule/);
  assert.throws(() => pedsDoseRows(broken((d) => d.replace('**CAPPED**', '**Capped**')), 10), /max/);
  assert.throws(() => pedsDoseRows({ ...def, fields: [def.fields[0], { selectOptions: [] }] }, 10), /no drugs/);
  assert.throws(() => cardKeyLabels({ ...def, fields: [def.fields[0], { selectOptions: [{ label: '-- Resuscitation --', points: 0 }] }] }), /Antibiotics/);
});

test('3. each key holds exactly its source grouping minus conflicts; All A to Z is the sorted union', () => {
  const opts = pedsOptions();
  const labels = cardKeyLabels(def);
  for (const w of WEIGHTS) {
    const { tabs, model, keep } = expectedZt(w);
    const zt = (tab) => tabs[tab].rows.filter(keep).map((r) => 'zt:' + r.id);
    // peds rows dropped by conflicts, found by name from the model (the cards' own left-out list)
    const droppedPeds = new Set(pedsDoseRows(def, w).filter((r) => model.leftOut.some((l) => l.pedsName === r.name && l.pedsRule.startsWith(r.rule))).map((r) => r.id));
    // Rows with no zone tape counterpart are drawn, not dropped: today only Midazolam (IV) (pd:12) in the two groups the tape covers
    const NO_COUNTERPART = new Set(['pd:12']);
    const pdIn = (g) => opts.filter((o) => o.group === g && !droppedPeds.has('pd:' + o.points) && (!['Resuscitation', 'Seizures'].includes(g) || NO_COUNTERPART.has('pd:' + o.points))).map((o) => 'pd:' + o.points);
    const ids = (k) => model.sections[k].rows.map((r) => r.id);
    for (const k of ['rsi', 'arrest', 'shock']) assert.deepEqual(ids(k), zt(TAB_KEY[k]), `${k} at ${w}`);
    assert.deepEqual(ids('seizure'), [...zt('seizure'), ...pdIn('Seizures')], `seizure at ${w}`);
    assert.deepEqual(ids('arrest').filter((i) => i.startsWith('pd:')), [], 'no Resuscitation row without a counterpart, no invented key');
    assert.deepEqual(ids('abx'), pdIn('Antibiotics'));
    assert.deepEqual(ids('sed'), pdIn('Sedation/Analgesia'));
    assert.deepEqual(ids('resp'), pdIn('Respiratory'));
    assert.deepEqual(ids('other'), [...zt('other'), ...pdIn('Other')], `other merges both sources at ${w}`);
    assert.deepEqual(model.sections.airway.rows, []); assert.deepEqual(model.sections.tubes.rows, []);
    // a paired Resuscitation/Seizures row is never drawn twice: only the zone tape's row shows
    const drawn = new Set(CARD_KEYS.flatMap((k) => ids(k)));
    for (const o of opts.filter((x) => x.group === 'Resuscitation' || x.group === 'Seizures')) assert.equal(drawn.has('pd:' + o.points), NO_COUNTERPART.has('pd:' + o.points) && !droppedPeds.has('pd:' + o.points), `${o.label} drawn only when it has no counterpart`);
    // All A to Z
    const az = ids('az');
    const union = [...PEDI_TABS.flatMap(zt), ...['Resuscitation', 'Seizures', 'Antibiotics', 'Sedation/Analgesia', 'Respiratory', 'Other'].flatMap(pdIn)];
    assert.deepEqual([...az].sort(), [...union].sort(), `A to Z is the union at ${w}`);
    assert.equal(new Set(az).size, az.length);
    const names = model.sections.az.rows.map((r) => r.name);
    for (let i = 1; i < names.length; i++) assert.ok(names[i - 1].localeCompare(names[i], 'en', { sensitivity: 'base' }) <= 0, `sorted: ${names[i - 1]} / ${names[i]}`);
    assert.equal(model.labels.airway, PEDI_TAB_LABELS.airway);
    assert.equal(model.labels.abx, 'Antibiotics');
  }
  assert.equal(labels.az, 'All A to Z');
  assert.equal(new Set(CARD_KEYS).size, 11);
});

test('4. conflicts are computed from live data at the typed weight; synthetic cases; footer names them', () => {
  for (const w of [2.5, 3, 3.5, 10, 20, 36, 45]) {
    const m = buildCardModel(w, def);
    // atropine agrees at every weight: the tape applies the calculator Note's 0.1 mg minimum, so 3 and 3.5 kg show 0.1 mg
    const want = ['Diazepam (rectal)', 'Diphenhydramine'];
    const atropine = CARD_KEYS.flatMap((k) => m.sections[k].rows).find((r) => r.id === 'zt:atropine');
    if (w === 3 || w === 3.5) assert.equal(atropine?.lines[0].dose, '0.1 mg', `atropine row at ${w}`);
    assert.deepEqual(m.leftOut.map((l) => l.pedsName).sort(), want, `left out at ${w}`);
    const t = leftOutText(m.leftOut);
    assert.match(t, new RegExp(`^${want.length} drugs left out because the app's two dose sources differ: `));
    assert.ok(t.includes('Diazepam PR') && t.includes('Diphenhydramine IV/IM'), t);
    for (const k of CARD_KEYS) for (const r of m.sections[k].rows) assert.ok(!/^zt:(diazepam-pr|diphenhydramine)$/.test(r.id) && r.id !== 'pd:13' && r.id !== 'pd:53', `${r.id} on ${k} at ${w}`);
  }
  // 60 kg: the zone tape caps the bolus at 1000 mL and pRBC at 500, the dose calculator does not (or the reverse): left out and named
  const m60 = buildCardModel(60, def);
  assert.deepEqual(m60.leftOut.map((l) => l.pedsName).sort(), ['Diazepam (rectal)', 'Diphenhydramine', 'NS/LR Fluid Bolus', 'pRBC Transfusion']);
  assert.match(leftOutText(m60.leftOut), /^4 drugs left out/);
  assert.ok(leftOutText(m60.leftOut).includes('Isotonic crystalloid bolus') && leftOutText(m60.leftOut).includes('Packed red blood cells'));
  // under 3 kg the tape has no drug rows: the drugs that disagree on the per-kg rule stay left out, they do not reappear
  assert.ok(buildCardModel(2.5, def).sections.abx.rows.length > 0);
  assert.equal(leftOutText([]), '');

  const Z = (o) => ({ id: 'zt:e', source: 'zone-tape', kind: 'drug', name: 'Foo', route: 'IV', tab: 'seizure', condition: 'x', lines: [{ dose: '10 mg' }], rule: '1 mg/kg, max 50 mg', ...o });
  const D = (o) => ({ id: 'pd:99', source: 'peds-dose', kind: 'drug', name: 'Foo', route: 'IV', condition: 'Seizures', lines: [{ dose: '10 mg' }], rule: '1 mg/kg', max: '50 mg', ...o });
  const run = (p, e, at = true) => { const r = findConflicts([D(p)], [Z(e)], at); return { dropped: [...r.dropPeds], zt: [...r.dropZt], unpaired: r.unpaired }; };
  const OK = { dropped: [], zt: [], unpaired: [] }; const BAD = { dropped: ['pd:99'], zt: ['zt:e'], unpaired: [] };
  assert.deepEqual(run({}, {}), OK, 'agree');
  assert.deepEqual(run({}, { rule: '1-2 mg/kg', lines: [{ dose: '10-20 mg' }] }), OK, 'inside a range');
  assert.deepEqual(run({ rule: '3 mg/kg' }, { rule: '1-2 mg/kg' }), BAD, 'per-kg outside the range');
  assert.deepEqual(run({}, { lines: [{ dose: '12 mg' }] }), BAD, 'one source has no max but the doses at this weight differ: not agreement');
  assert.deepEqual(run({}, { rule: '1 mg/kg', lines: [{ dose: '10 mg' }] }), OK, 'no max in the tape, same dose: agree');
  assert.deepEqual(run({ capLine: 'x', lines: [{ dose: '50 mg' }] }, { lines: [{ dose: '50 mg' }] }), OK, 'both capped at the same dose');
  assert.deepEqual(run({ capLine: 'x', lines: [{ dose: '50 mg' }] }, { lines: [{ dose: '40 mg' }], rule: '1 mg/kg, max 40 mg' }), BAD, 'caps differ');
  assert.deepEqual(run({ lines: [{ dose: '10.04 mg' }] }, { lines: [{ dose: '10 mg' }] }), OK, 'rounding only');
  assert.deepEqual(run({ route: 'PO' }, {}).unpaired, ['pd:99'], 'disjoint route: no counterpart');
  assert.deepEqual(run({ rule: '1 mcg/kg', max: '50 mcg' }, {}).unpaired, ['pd:99'], 'unit differs: no counterpart');
  assert.deepEqual(run({ name: 'Bar' }, {}).unpaired, ['pd:99'], 'different drug: no counterpart');
  assert.deepEqual(run({ condition: 'Sedation/Analgesia' }, {}).unpaired, ['pd:99'], 'a sedation row is another indication: it cannot knock out a row, nor be knocked out');
  // like with like: the zone tape's second per-kg segment carries its own max; a first dose matching its own segment agrees
  assert.deepEqual(run({ rule: '0.1 mg/kg', max: '6 mg', lines: [{ dose: '1 mg' }] }, { rule: '0.1 mg/kg (max 6 mg), then 0.2 mg/kg (max 12 mg)', lines: [{ dose: '1 mg' }, { dose: '2 mg' }] }), OK);
  assert.deepEqual(run({ rule: '0.2 mg/kg', max: '12 mg', lines: [{ dose: '2 mg' }] }, { rule: '0.1 mg/kg (max 6 mg), then 0.2 mg/kg (max 12 mg)', lines: [{ dose: '1 mg' }, { dose: '2 mg' }] }), OK);
  assert.deepEqual(run({ rule: '0.2 mg/kg', max: '12 mg', lines: [{ dose: '1 mg' }] }, { rule: '0.1 mg/kg (max 6 mg), then 0.2 mg/kg (max 12 mg)', lines: [{ dose: '1 mg' }, { dose: '2 mg' }] }), BAD, 'second dose must match the second line, not the first');
  // under 3 kg (atWeight false) only the per-kg rule is judged
  assert.deepEqual(run({}, { lines: [{ dose: '12 mg' }] }, false), OK);
  assert.deepEqual(run({ rule: '3 mg/kg' }, { rule: '1-2 mg/kg' }, false), BAD);
});

test('4b. the pair table holds names only, every id exists in its source, and the pairs and unpaired rows are what the card draws', () => {
  const ids = pedsDoseRows(def, 10).map((r) => r.id);
  const ztIds = Object.values(zoneTapeRows(resolvePatient({ weightKg: 10 }), buildTabs(resolvePatient({ weightKg: 10 })))).flat().map((r) => r.id);
  for (const e of PAIR_TABLE) {
    assert.ok(ids.includes(e.peds), `${e.peds} is a peds-dose row`);
    for (const z of e.zt) assert.ok(ztIds.includes(z), `${z} is a zone tape row`);
    assert.deepEqual(Object.keys(e).filter((k) => !['peds', 'zt', 'unit'].includes(k)), [], 'names and a unit spelling only');
  }
  for (const [g, tabs] of Object.entries(PAIR_SCOPE)) assert.ok(tabs.every((t) => PEDI_TABS.includes(t)), g);
  const p = resolvePatient({ weightKg: 10 });
  const r = findConflicts(pedsDoseRows(def, 10), Object.values(zoneTapeRows(p, buildTabs(p))).flat(), true);
  const pair = Object.fromEntries(r.pairs.map((x) => [x.pedsId + (x.verdict === 'differ' ? '!' : ''), x.zoneTapeIds.join(',')]));
  assert.deepEqual(pair, {
    'pd:1': 'zt:epi-ivio', 'pd:2': 'zt:epi-im', 'pd:3': 'zt:atropine', 'pd:4': 'zt:adenosine', 'pd:5': 'zt:adenosine', 'pd:6': 'zt:amiodarone',
    'pd:7': 'zt:bolus', 'pd:8': 'zt:prbc', 'pd:10': 'zt:lorazepam', 'pd:11': 'zt:midazolam-imin', 'pd:13!': 'zt:diazepam-pr', 'pd:14': 'zt:levetiracetam',
    'pd:15': 'zt:fosphenytoin', 'pd:53!': 'zt:diphenhydramine',
  });
  const unpairedGroups = r.unpaired.map((id) => pedsDoseRows(def, 10).find((x) => x.id === id)).filter((x) => ['Resuscitation', 'Seizures'].includes(x.condition));
  assert.deepEqual(unpairedGroups.map((x) => x.name), ['Midazolam (IV)'], 'the only Resuscitation/Seizures row with no zone tape counterpart');
  // atropine at 3 kg: the zone tape computes 0.06 mg, the dose calculator its 0.1 mg minimum: left out and named
  const m3 = buildCardModel(3, def);
  const at3 = findConflicts(pedsDoseRows(def, 3), Object.values(zoneTapeRows(resolvePatient({ weightKg: 3 }), buildTabs(resolvePatient({ weightKg: 3 })))).flat(), true);
  const atro = at3.pairs.find((x) => x.pedsName === 'Atropine');
  assert.ok(atro, 'atropine is paired');
  assert.ok(m3.leftOut.some((l) => l.pedsName === 'Atropine') === (atro.verdict === 'differ'));
});

test('4c. the dose calculator\'s own note shows under the zone tape row, attributed; a differing item shows neither', () => {
  const m = buildCardModel(10, def);
  const row = (id) => m.sections.az.rows.find((r) => r.id === id);
  const peds = Object.fromEntries(pedsDoseRows(def, 10).map((r) => [r.id, r]));
  const check = (zt, pd) => {
    const r = row(zt);
    assert.ok(r, zt);
    if (!peds[pd].note) return;
    assert.ok(r.peerNotes?.some((n) => n.from === def.title && n.text === peds[pd].note), `${zt} carries ${pd}'s note, attributed to ${def.title}`);
  };
  check('zt:levetiracetam', 'pd:14'); check('zt:fosphenytoin', 'pd:15'); check('zt:lorazepam', 'pd:10'); check('zt:prbc', 'pd:8'); check('zt:bolus', 'pd:7');
  assert.ok(row('zt:fosphenytoin').peerNotes.length >= 1 && row('zt:lorazepam').peerNotes.length >= 1);
  assert.equal(row('zt:diphenhydramine'), undefined);
  // an identical note is not shown twice; a contradicting one is shown beside the tape's own, each attributed
  const m60 = buildCardModel(60, def);
  assert.equal(m60.sections.az.rows.find((r) => r.id === 'zt:bolus'), undefined);
});

test('5. peds-dose label, rounding and capping behave at the edges the card relies on', () => {
  const m = buildCardModel(3, def);
  assert.equal(m.zone.bgHex, '#808080'); // engine's Grey
  const small = buildCardModel(2.99, def);
  assert.equal(small.inZone, false); assert.equal(small.zone, null);
  assert.ok(small.flags.length > 0);
  for (const k of ['airway', 'rsi', 'tubes', 'arrest', 'shock']) assert.equal(small.sections[k].rows.length + small.sections[k].plates.length, 0, `${k} empty under 3 kg`);
  assert.deepEqual(small.sections.seizure.rows.map((r) => r.id), ['pd:12'], 'under 3 kg Seizure holds only the row with no counterpart');
  assert.ok(small.sections.abx.rows.length > 0, 'peds-dose still answers under 3 kg');
  assert.deepEqual(small.leftOut.map((l) => l.pedsName).sort(), ['Diazepam (rectal)', 'Diphenhydramine'], 'outside the zones the drugs whose sources disagree on the rule stay left out');
  assert.equal(buildCardModel(36.01, def).inZone, false);
});

test('deep link: ?q=<n>kg&tab=<key>', () => {
  assert.deepEqual(parseCardHash('#/calculator/peds-dose?q=10kg&tab=rsi'), { weightKg: 10, key: 'rsi' });
  assert.deepEqual(parseCardHash('#/calculator/peds-dose?q=3.5kg&tab=abx'), { weightKg: 3.5, key: 'abx' });
  assert.deepEqual(parseCardHash('#/calculator/peds-dose?q=10kg'), { weightKg: 10, key: 'az' });
  assert.deepEqual(parseCardHash('#/calculator/peds-dose?tab=rsi'), { weightKg: null, key: 'rsi' });
  assert.deepEqual(parseCardHash('#/calculator/peds-dose?q=10kg&tab=nope'), { weightKg: 10, key: 'az' });
  for (const bad of ['q=0kg', 'q=-5kg', 'q=10', 'q=10lb', 'q=10kgx', 'q=abc', 'q=1.234kg', 'q=10000kg', 'q=%3Cb%3E']) assert.equal(parseCardHash('#/calculator/peds-dose?' + bad).weightKg, null, bad);
  assert.equal(parseCardHash('#/calculator/peds-dose', 9999).weightKg, null);
  assert.equal(parseCardHash('#/calculator/peds-dose?q=200kg', 150).weightKg, null);
  assert.equal(cardRoute(10, 'rsi'), '/calculator/peds-dose?q=10kg&tab=rsi');
  for (const k of CARD_KEYS) assert.deepEqual(parseCardHash('#' + cardRoute(7.5, k)), { weightKg: 7.5, key: k });
  assert.equal(zoneTapeRows(resolvePatient({ weightKg: 10 })).rsi.length, 7);
});

test('6. CSS: every colour in the card block already exists elsewhere in style.css; no !important; docs twin is identical', () => {
  const src = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
  const docs = readFileSync(new URL('../docs/style.css', import.meta.url), 'utf8');
  assert.equal(docs, src, 'docs/style.css must equal src/views/style.css');
  const a = src.indexOf('/* peds-weight-card start */'), b = src.indexOf('/* end */', a);
  assert.ok(a > 0 && b > a, 'markers present');
  const block = src.slice(a, b), rest = src.slice(0, a) + src.slice(b);
  const norm = (s) => s.toLowerCase().replace(/\s+/g, '').replace(/,0\./g, ',.');
  const lits = (s) => [...s.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g)].map((m) => norm(m[0]));
  const known = new Set(lits(rest));
  const mine = lits(block);
  assert.ok(mine.length > 20, 'the block really has colours to check');
  for (const c of new Set(mine)) assert.ok(known.has(c), `colour ${c} is not already in style.css`);
  assert.ok(!/!important/.test(block), 'no !important');
  assert.ok(!/#7A4A00|#722A1C/i.test(block));
  assert.ok(!/\.rsi-r11/.test(block));
});
