import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapterKind, titleish } from '../src/components/detail-chapters.ts';

const k = (label: string, o: Partial<{ labelHasChildren: boolean; wholeLine: boolean; isFirstLine: boolean }> = {}) =>
  chapterKind({ label, labelHasChildren: false, wholeLine: true, isFirstLine: false, ...o });

test('colon heading', () => assert.equal(k('Dosing:'), 'h'));
test('sentence-case phrase with lowercase word is not titleish (prototype behaviour)', () => assert.equal(k('Standard DKA insulin regimen'), null));
test('Title Case heading', () => assert.equal(k('Standard DKA Insulin Regimen'), 'h'));
test('first bold line over 48 chars is a lead statement', () => assert.equal(k('Initial Management Of Severe Diabetic Ketoacidosis In Adults', { isFirstLine: true }), null));
test('bold ending in a period is not a heading', () => assert.equal(k('Give Fluids First.'), null));
test('label with children is a name', () => assert.equal(k('Dosing:', { labelHasChildren: true }), null));
test('label with trailing text is kv', () => assert.equal(k('Timing:', { wholeLine: false }), 'kv'));
test('long label with trailing text is not kv', () => assert.equal(k('A'.repeat(61) + ':', { wholeLine: false }), null));
test('Step N is a heading', () => assert.equal(k('Step 2 Fluids'), 'h'));
test('ALL CAPS is a heading', () => assert.equal(k('KEY POINTS'), 'h'));
test('lowercase fragment is not a heading', () => assert.equal(k('consider early intubation'), null));
test('over 90 chars ending in colon is not a heading', () => assert.equal(k('Word '.repeat(19) + 'end:'), null));
test('titleish rejects more than 9 words', () => assert.equal(titleish('A B C D E F G H I J'), false));
