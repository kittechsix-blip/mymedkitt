// Tricks specialty keys: the drawn icon is chosen from the visible label, and never lands on the wrong drawing.
// Run: node --test scripts/trick-icons.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trickIconFor } from '../docs/components/trick-icons.js';
import { ICON_NAMES } from '../docs/components/tool-icons.js';
import { TRICK_SPECIALTIES } from '../docs/data/tricks-registry.js';

const EXPECTED: Record<string, string> = {
  'Airway': 'lungs',
  'Procedures & Access': 'steth',
  'ENT': 'speaker',
  'Dental': 'tooth',
  'Ophthalmology': 'eye',
  'Urology': 'drop',
  'Wound Care': 'bandage',
  'Cardiology': 'heartbeat',
  'Neurology': 'brain',
  'Toxicology': 'warning',
  'General & Diagnostics': 'toolbox',
  'Orthopedics': 'bone',
};

test('named specialties get their drawing', () => {
  assert.equal(trickIconFor('Airway'), 'lungs');
  assert.equal(trickIconFor('Procedures & Access'), 'steth');
  assert.equal(trickIconFor('Cardiology'), 'heartbeat');
});

test('an unknown label falls back to the toolbox', () => {
  assert.equal(trickIconFor('Something New'), 'toolbox');
  assert.equal(trickIconFor(''), 'toolbox');
});

test('short stems never fire inside another word (Dental is not ENT, Neurology is not Urology)', () => {
  assert.equal(trickIconFor('Dental'), 'tooth');
  assert.equal(trickIconFor('Neurology'), 'brain');
  assert.equal(trickIconFor('Heart Clearance'), 'toolbox');
});

test('every real specialty label maps to its intended icon, and the table covers them all', () => {
  assert.ok(TRICK_SPECIALTIES.length > 0);
  for (const spec of TRICK_SPECIALTIES) {
    assert.ok(spec.label in EXPECTED, `no expectation for "${spec.label}"; add it`);
    assert.equal(trickIconFor(spec.label), EXPECTED[spec.label], spec.label);
  }
});

test('every returned icon name exists in the drawn set', () => {
  for (const name of [...Object.values(EXPECTED), trickIconFor('zzz')]) assert.ok(ICON_NAMES.has(name), name);
});
