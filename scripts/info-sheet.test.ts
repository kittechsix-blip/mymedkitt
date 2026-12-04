import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listMarkerLead } from '../src/components/info-sheet.ts';

test('hyphen, bullet, en dash markers', () => {
  assert.equal(listMarkerLead('- a'), '- ');
  assert.equal(listMarkerLead('• a'), '• ');
  assert.equal(listMarkerLead('– a'), '– ');
});
test('numeric markers', () => {
  assert.equal(listMarkerLead('1. a'), '1. ');
  assert.equal(listMarkerLead('12) a'), '12) ');
});
test('leading spaces are part of the lead', () => assert.equal(listMarkerLead('  - a'), '  - '));
test('no match without a space after the marker', () => {
  assert.equal(listMarkerLead('-a'), null);
  assert.equal(listMarkerLead('-5 mg'), null);
});
test('no match for three digits, mid-line dash or minus sign', () => {
  assert.equal(listMarkerLead('123. a'), null);
  assert.equal(listMarkerLead('a - b'), null);
  assert.equal(listMarkerLead('−5 mmHg'), null);
});
