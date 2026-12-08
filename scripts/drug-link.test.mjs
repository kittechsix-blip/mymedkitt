// A drug row on a consult's order sheet may open a Pharmacy drug only when the row names that drug.
// (src/data/drug-store.ts findDrugIdByName, compiled to docs/). Run: node --test scripts/drug-link.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findDrugIdByName, getDrug } from '../docs/data/drug-store.js';
import { collectOrderRows, rowNamesDrug } from './drug-link-inputs.mjs';

test('known wrong links are gone: the old matcher found a drug INSIDE a longer word', () => {
  const none = undefined;
  const cases = [
    ['Insulin glargine (basal)', 'insulin-glargine'],      // was aspirin ("ASA" in bASAl)
    ['Insulin Glargine (Basal)', 'insulin-glargine'],
    ['Increase existing basal insulin', none],
    ['Norepinephrine', 'norepinephrine'],                  // was epinephrine
    ['Norepinephrine (push-dose)', 'norepinephrine'],
    ['Hydrochlorothiazide + Amiloride', 'htn-hctz'],       // was chlorothiazide
    ['Merocel sponge', none],                              // was rocuronium ("roc")
    ['Sumatriptan nasal', 'sumatriptan'],                  // was aspirin ("ASA" in nASAl)
    ['Glucagon Intranasal (Baqsimi)', 'glucagon'],         // was aspirin
    ['Valacyclovir', 'valacyclovir'],                      // was acyclovir
    ['Ampicillin-sulbactam', none],                        // was ampicillin, a different drug
    ['Rilonacept', none],                                  // was N-acetylcysteine ("NAC")
    ['North American Coral Snake Antivenin (NACSA)', none],
    ['Enoxaparin (pregnancy) or Warfarin (postpartum)', 'enoxaparin'], // was alteplase
    ['Idarucizumab (dabigatran)', 'idarucizumab'],         // was dabigatran, the drug it reverses
    ['Vancomycin (C. difficile) or Ganciclovir (CMV colitis)', 'vancomycin'], // was lipid emulsion ("ILE")
  ];
  for (const [row, want] of cases) assert.equal(findDrugIdByName(row), want, row);
});

test('ten known-good links still resolve', () => {
  const cases = [
    ['Aspirin', 'aspirin'], ['Epinephrine (push-dose)', 'epinephrine'], ['Racemic Epinephrine', 'racemic-epinephrine'],
    ['Alteplase (tPA)', 'alteplase'], ['IV tPA (if within 4.5h AND no contraindications)', 'alteplase'],
    ['Ceftriaxone + Vancomycin', 'ceftriaxone'], ['Amoxicillin-clavulanate', 'amoxicillin-clavulanate'],
    ['Regular insulin IV drip', 'regular-insulin'], ['UFH (low-dose)', 'ufh'], ['Calcium Gluconate 2.5% Gel', 'calcium-gluconate-gel'],
    ['Potassium Chloride Oral (immediate-release)', 'potassium-chloride-oral'], ['L-epinephrine nebulized', 'epinephrine'],
    ['pRBCs', 'packed-rbcs'], ['Lidocaine 2% with Epinephrine', 'lidocaine'],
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

test('every order-sheet row in the data: a link is only ever to a drug the row names, as a whole word', async () => {
  const { rows, nodesWithTreatment } = await collectOrderRows();
  assert.ok(rows.size > 600 && nodesWithTreatment > 800, `rows=${rows.size} nodes=${nodesWithTreatment}`);
  const bad = [];
  let linked = 0;
  for (const [row, where] of rows) {
    const id = findDrugIdByName(row);
    if (!id) continue;
    linked++;
    const drug = getDrug(id);
    if (!drug || !rowNamesDrug(row, drug)) bad.push(`"${row}" -> ${id} (${where[0]})`);
  }
  assert.ok(linked > 400, `linked=${linked}`);
  assert.deepEqual(bad, [], 'wrong drug link:\n' + bad.join('\n'));
});
