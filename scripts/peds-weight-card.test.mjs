// Pediatric weight card: the data side. Every clinical string on the card must be the app's own, read through the real
// functions of the Colour Zone Tape engine and the Pediatric Dose Calculator. Imports the compiled docs/ twins (run tsc first).
// Run: node --test scripts/peds-weight-card.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildTabs, headerLine, resolvePatient, PEDI_TABS, PEDI_TAB_LABELS, PEDI_STOCK } from '../docs/components/pedi-resus-engine.js';
import { calculatorDefinition } from '../docs/components/calculator.js';
import {
  CARD_KEYS, buildCardModel, cardKeyLabels, cardRoute, findConflicts, leftOutText, parseCardHash, pedsDoseRows, zoneTapeRows,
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
      assert.ok(d.includes(`**Route:** ${row.route}`), `${o.label} route`);
      if (row.note !== undefined) { assert.ok(d.includes(`**Note:** ${row.note}`), `${o.label} note`); assert.equal(row.notePrefix, 'Note:'); }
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
    const pdIn = (g) => opts.filter((o) => o.group === g && !droppedPeds.has('pd:' + o.points)).map((o) => 'pd:' + o.points);
    const ids = (k) => model.sections[k].rows.map((r) => r.id);
    for (const k of ['rsi', 'seizure', 'arrest', 'shock']) assert.deepEqual(ids(k), zt(TAB_KEY[k]), `${k} at ${w}`);
    assert.deepEqual(ids('abx'), pdIn('Antibiotics'));
    assert.deepEqual(ids('sed'), pdIn('Sedation/Analgesia'));
    assert.deepEqual(ids('resp'), pdIn('Respiratory'));
    assert.deepEqual(ids('other'), [...zt('other'), ...pdIn('Other')], `other merges both sources at ${w}`);
    assert.deepEqual(model.sections.airway.rows, []); assert.deepEqual(model.sections.tubes.rows, []);
    // the Resuscitation and Seizures groups are never drawn
    const drawn = new Set(CARD_KEYS.flatMap((k) => ids(k)));
    for (const o of opts.filter((x) => x.group === 'Resuscitation' || x.group === 'Seizures')) assert.ok(!drawn.has('pd:' + o.points), `${o.label} must not be drawn`);
    // All A to Z
    const az = ids('az');
    const union = [...PEDI_TABS.flatMap(zt), ...['Antibiotics', 'Sedation/Analgesia', 'Respiratory', 'Other'].flatMap(pdIn)];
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

test('4. conflicts are computed from live data: Diazepam and Diphenhydramine at 3.5, 10, 20 and 45 kg; synthetic cases; footer names them', () => {
  for (const w of [3.5, 10, 20, 45]) {
    const m = buildCardModel(w, def);
    assert.deepEqual(m.leftOut.map((l) => l.pedsName).sort(), ['Diazepam (rectal)', 'Diphenhydramine'], `left out at ${w}`);
    const t = leftOutText(m.leftOut);
    assert.match(t, /^2 drugs left out because the app's two dose sources differ: /);
    assert.ok(t.includes('Diazepam PR') && t.includes('Diphenhydramine IV/IM'), t);
    // the dropped rows are on no key and not in A to Z
    for (const k of CARD_KEYS) for (const r of m.sections[k].rows) assert.ok(!/^zt:(diazepam-pr|diphenhydramine)$/.test(r.id) && r.id !== 'pd:13' && r.id !== 'pd:53', `${r.id} on ${k} at ${w}`);
  }
  assert.equal(leftOutText([]), '');

  const E = (o) => ({ id: 'zt:e', source: 'zone-tape', kind: 'drug', name: 'Foo', route: 'IV', condition: 'x', lines: [], rule: '1 mg/kg, max 50 mg', ...o });
  const P = (o) => ({ id: 'pd:1', source: 'peds-dose', kind: 'drug', name: 'Foo', route: 'IV', condition: 'y', lines: [], rule: '1 mg/kg', max: '50 mg', ...o });
  const dropped = (p, e) => { const r = findConflicts([P(p)], [E(e)]); return { n: r.leftOut.length, peds: [...r.dropPeds], zt: [...r.dropZt] }; };
  assert.deepEqual(dropped({}, {}), { n: 0, peds: [], zt: [] }, 'agree: none dropped');
  assert.deepEqual(dropped({}, { rule: '1-2 mg/kg' }), { n: 0, peds: [], zt: [] }, 'inside a range, engine has no max: agree');
  assert.deepEqual(dropped({ rule: '3 mg/kg' }, { rule: '1-2 mg/kg' }), { n: 1, peds: ['pd:1'], zt: ['zt:e'] }, 'per-kg outside the range: both dropped');
  assert.deepEqual(dropped({ max: '40 mg' }, {}), { n: 1, peds: ['pd:1'], zt: ['zt:e'] }, 'max differs: both dropped');
  assert.deepEqual(dropped({ route: 'PO' }, {}), { n: 0, peds: [], zt: [] }, 'disjoint route: not the same item');
  assert.deepEqual(dropped({ rule: '1 mcg/kg', max: '50 mcg' }, {}), { n: 0, peds: [], zt: [] }, 'unit differs: not the same item');
  assert.deepEqual(dropped({ name: 'Bar' }, {}), { n: 0, peds: [], zt: [] }, 'different drug: not the same item');

  // A synthetic Diphenhydramine at 1 mg/kg, max 50 mg against the REAL engine row (1 mg/kg, max 50 mg) comes back on the card.
  const synth = { ...def, computeResult: (v) => {
    const r = def.computeResult(v);
    if (v.drug !== 53 || !(v.weight > 0)) return r;
    const capped = v.weight * 1 > 50;
    return { ...r, value: `${Math.min(v.weight, 50)} mg`, description: `**Diphenhydramine**\n\n**Dose:** 1 mg/kg × ${v.weight} kg = ${v.weight} mg${capped ? '\n\n⚠️ **CAPPED** at max: 50 mg' : ''}\n\n**Route:** IV/PO\n\n**Final Dose:** x` };
  } };
  const m = buildCardModel(10, synth);
  assert.deepEqual(m.leftOut.map((l) => l.pedsName), ['Diazepam (rectal)'], 'Diphenhydramine now agrees');
  assert.ok(m.sections.other.rows.some((r) => r.id === 'zt:diphenhydramine') && m.sections.other.rows.some((r) => r.id === 'pd:53'));
  assert.ok(leftOutText(m.leftOut).startsWith('1 drug left out because'));
});

test('5. peds-dose label, rounding and capping behave at the edges the card relies on', () => {
  const m = buildCardModel(3, def);
  assert.equal(m.zone.bgHex, '#808080'); // engine's Grey
  const small = buildCardModel(2.99, def);
  assert.equal(small.inZone, false); assert.equal(small.zone, null);
  assert.ok(small.flags.length > 0);
  for (const k of ['airway', 'rsi', 'tubes', 'seizure', 'arrest', 'shock']) assert.equal(small.sections[k].rows.length + small.sections[k].plates.length, 0, `${k} empty under 3 kg`);
  assert.ok(small.sections.abx.rows.length > 0, 'peds-dose still answers under 3 kg');
  assert.deepEqual(small.leftOut, []);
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
