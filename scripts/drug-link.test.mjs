// A drug row on a consult's order sheet may open a Pharmacy drug only when the row names that drug.
// (src/data/drug-store.ts findDrugIdByName, compiled to docs/). Run: node --test scripts/drug-link.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findDrugIdByName, getDrug } from '../docs/data/drug-store.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { collectOrderRows, rowNamesDrug, pairKey } from './drug-link-inputs.mjs';

const SNAPSHOT = new URL('./drug-link.snapshot.json', import.meta.url);

test('known wrong links are gone: the old matcher found a drug INSIDE a longer word', () => {
  const none = undefined;
  const cases = [
    ['Insulin glargine (basal)', 'insulin-glargine'],      // was aspirin ("ASA" in bASAl)
    ['Insulin Glargine (Basal)', 'insulin-glargine'],
    ['Increase existing basal insulin', none],
    ['Norepinephrine', 'norepinephrine'],                  // was epinephrine
    ['Norepinephrine (push-dose)', 'norepinephrine'],
    ['Hydrochlorothiazide + Amiloride', none],           // was chlorothiazide; the HCTZ entry is the hypertension one
    ['Merocel sponge', none],                              // was rocuronium ("roc")
    ['Sumatriptan nasal', 'sumatriptan'],                  // was aspirin ("ASA" in nASAl)
    ['Glucagon Intranasal (Baqsimi)', none],              // was aspirin; the glucagon entry is IV/IM only
    ['Valacyclovir', 'valacyclovir'],                      // was acyclovir
    ['Ampicillin-sulbactam', 'ampicillin-sulbactam'],      // was ampicillin, a different drug; it now has its own Pharmacy entry
    ['Penicillin V (strep eradication)', none],            // the entry is adult dental dosing only; the order row is for rheumatic fever in children
    ['Rilonacept', none],                                  // was N-acetylcysteine ("NAC")
    ['North American Coral Snake Antivenin (NACSA)', none],
    ['Enoxaparin (pregnancy) or Warfarin (postpartum)', 'enoxaparin'], // was alteplase
    // combinations: only the first-named agent, and only if it is a Pharmacy drug
    ['Cyclosporine, IVIG (with steroids)', none], ['Heparin \u2192 Warfarin', none], ['Chloroquine + Primaquine', none],
    ['NSAIDs OR Colchicine OR Prednisone', none], ['Lidocaine 2% with Epinephrine', none], ['Lidocaine with epinephrine', none],
    ['Ampicillin/sulbactam', none], ['Amoxicillin - clavulanate', none], ['Aspirin/Clopidogrel', none],
    // form, route, salt, strength
    ['Ascorbic acid 10% eye drops', none], ['Erythromycin base', none], ['Triamcinolone Acetonide intra-articular', none],
    ['Prednisolone acetate 1%', none], ['Albuterol MDI', none], ['Penicillin G benzathine', none], ['Amphotericin B deoxycholate', none],
    ['Lidocaine 2%', none],
    // negation
    ['Hold pyridostigmine', none], ['Avoid succinylcholine', none], ['No aspirin', none], ['Heparin (not enoxaparin)', none], ['Stop warfarin', none],
    // two entries cannot be told apart by name: no link (the hypertension entry is not reachable from an order row)
    ['Metoprolol succinate', none],
    ['Idarucizumab (dabigatran)', 'idarucizumab'],         // was dabigatran, the drug it reverses
    ['Vancomycin (C. difficile) or Ganciclovir (CMV colitis)', 'vancomycin'], // was lipid emulsion ("ILE")
  ];
  for (const [row, want] of cases) assert.equal(findDrugIdByName(row), want, row);
});

test('known-good links still resolve', () => {
  const cases = [
    ['Aspirin', 'aspirin'], ['Epinephrine (push-dose)', 'epinephrine'], ['Racemic Epinephrine', 'racemic-epinephrine'],
    ['Alteplase (tPA)', 'alteplase'], ['IV tPA (if within 4.5h AND no contraindications)', 'alteplase'],
    ['Ceftriaxone + Vancomycin', 'ceftriaxone'], ['Amoxicillin-clavulanate', 'amoxicillin-clavulanate'],
    ['Regular insulin IV drip', 'regular-insulin'], ['UFH (low-dose)', 'ufh'], ['Calcium Gluconate 2.5% Gel', 'calcium-gluconate-gel'],
    ['Potassium Chloride Oral (immediate-release)', 'potassium-chloride-oral'],
    ['pRBCs', 'packed-rbcs'], ['Regular insulin SC (if rapid-acting unavailable)', 'insulin-regular'],
  ];
  for (const [row, want] of cases) assert.equal(findDrugIdByName(row), want, row);
});

test('a short alias never matches part of a name, and two equally good drugs give no link', () => {
  assert.equal(findDrugIdByName('basal'), undefined);
  assert.equal(findDrugIdByName('Insulin + ASA-free diet'), undefined);
  assert.equal(findDrugIdByName('ASA'), 'aspirin');
  assert.equal(findDrugIdByName(''), undefined);
  assert.equal(findDrugIdByName('Normal saline bolus'), undefined);
});

test('GCA orders and lupus-specific names resolve without taking over general oral rows', () => {
  for (const [name, route, id] of [
    ['Methylprednisolone (Solu-Medrol · GCA)', 'IV infusion', 'methylprednisolone-gca'],
    ['Prednisone (GCA and PMR)', 'PO', 'prednisone-gca'],
    ['Ibuprofen (lupus pericarditis)', 'PO', 'ibuprofen-sle'],
    ['Colchicine (lupus pericarditis)', 'PO', 'colchicine-sle'],
    ['Ibuprofen', 'PO', 'ibuprofen'],
    ['Colchicine', 'PO', 'colchicine'],
  ]) assert.equal(findDrugIdByName(name, route), id, name);
});

test('every order-sheet row in the data: a link is only ever to a drug the row names, as a whole word', async () => {
  const { rows, pairs, nodesWithTreatment } = await collectOrderRows();
  assert.ok(rows.size > 600 && nodesWithTreatment > 800, `rows=${rows.size} nodes=${nodesWithTreatment}`);
  const bad = [];
  let linked = 0;
  for (const { name: row, route, where } of pairs.values()) {
    const id = findDrugIdByName(row, route);
    if (!id) continue;
    linked++;
    const drug = getDrug(id);
    if (!drug || !rowNamesDrug(row, drug)) bad.push(`"${row}" [${route}] -> ${id} (${where[0]})`);
    // the route field may only ever REMOVE a link the name alone gives, except a stated strength made unambiguous by an IV-compatible route
    if (findDrugIdByName(row) && findDrugIdByName(row) !== id) bad.push(`route moved a link: "${row}" [${route}] ${findDrugIdByName(row)} -> ${id}`);
  }
  assert.ok(linked > 400, `linked=${linked}`);
  assert.deepEqual(bad, [], 'wrong drug link:\n' + bad.join('\n'));
});

test('snapshot: every order-sheet row (name + route field) resolves exactly as reviewed (a data edit or matcher change that adds or moves a link must update the snapshot on purpose)', async () => {
  const { pairs } = await collectOrderRows();
  const now = {};
  for (const k of [...pairs.keys()].sort()) { const { name, route } = pairs.get(k); now[pairKey(name, route)] = findDrugIdByName(name, route) ?? null; }
  if (process.env.UPDATE_DRUG_LINK_SNAPSHOT === '1') {
    writeFileSync(SNAPSHOT, JSON.stringify(now, null, 1) + '\n');
    return;
  }
  const want = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));
  const diff = [];
  for (const k of new Set([...Object.keys(want), ...Object.keys(now)])) {
    if (!(k in want)) diff.push(`NEW ROW ${JSON.stringify(k)} -> ${now[k]}`);
    else if (!(k in now)) diff.push(`ROW GONE ${JSON.stringify(k)} (was ${want[k]})`);
    else if (want[k] !== now[k]) diff.push(`${JSON.stringify(k)}: reviewed ${want[k]}, now ${now[k]}`);
  }
  assert.deepEqual(diff, [], 'link changes need a deliberate snapshot update (UPDATE_DRUG_LINK_SNAPSHOT=1 node --test scripts/drug-link.test.mjs), then review the diff:\n' + diff.join('\n'));
});

test('the route field never adds a link the name rules reject for form, and removes eye / topical / nasal / inhaled / intra-articular ones', () => {
  assert.equal(findDrugIdByName('Ascorbic acid 10%', 'Ophthalmic'), undefined);
  assert.equal(findDrugIdByName('Ascorbic acid 10%'), undefined);
  assert.equal(findDrugIdByName('Ascorbic acid 10%', 'IV'), 'ascorbic-acid'); // an IV order of the IV/PO entry; the data's row says Ophthalmic
  assert.equal(findDrugIdByName('Dextrose 10% (D10W)', 'IV infusion'), 'dextrose');
  assert.equal(findDrugIdByName('Dextrose 10% (D10W)'), undefined);      // no route field: not certain
  assert.equal(findDrugIdByName('Dextrose 10% (D10W)', 'Ophthalmic'), undefined);
  assert.equal(findDrugIdByName('Calcium Chloride 10%', 'IV over 10-20 min (central line preferred)'), 'calcium-chloride');
  assert.equal(findDrugIdByName('Methylene Blue 1%', 'IV'), 'methylene-blue');
  assert.equal(findDrugIdByName('Methylene Blue 1%', 'Topical'), undefined);
  assert.equal(findDrugIdByName('Triamcinolone Acetonide', 'Intra-articular'), undefined);
  assert.equal(findDrugIdByName('Albuterol', 'Nebulized'), 'albuterol-neb');
  assert.equal(findDrugIdByName('Albuterol', 'Inhaled (MDI with spacer)'), undefined);
  assert.equal(findDrugIdByName('Dextrose 10% (D10W)', 'SC'), undefined); // SC with an IV-only entry
  assert.equal(findDrugIdByName('Medroxyprogesterone 1%', 'Ophthalmic'), undefined);
  assert.equal(findDrugIdByName('Prednisolone acetate 1%', 'Ophthalmic'), undefined);
  assert.equal(findDrugIdByName('Lidocaine 2% with Epinephrine', 'Local infiltration'), undefined);
});
