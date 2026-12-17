import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDay, asrmWindow, rcogWindow, cycleReport, IVF_CYCLE_DAY } from '../docs/data/ivf-cycle-day.js';

const text = (r: ReturnType<typeof cycleReport>) => r.sections.flatMap(s => [s.heading, ...s.lines]).join('\n');

test('parseDay accepts real calendar dates only', () => {
  assert.equal(parseDay('2026-12-17'), Date.UTC(2026, 11, 17) / 86400000);
  for (const bad of ['', undefined, '2026-02-30', '2026-13-01', '2026-1-1', '17/12/2026', '2026-12-17T00:00', 'abc'])
    assert.equal(parseDay(bad), null, String(bad));
  assert.notEqual(parseDay('2028-02-29'), null);
  assert.equal(parseDay('2027-02-29'), null);
});

test('ASRM windows: early 4 to 7, day 8 between, late 9 or more', () => {
  const w = [0, 3, 4, 7, 8, 9, 14].map(asrmWindow);
  assert.deepEqual(w, ['before', 'before', 'early', 'early', 'between', 'late', 'late']);
});

test('RCOG windows: early within 7, day 8 and 9 between, late 10 or more', () => {
  const w = [0, 3, 7, 8, 9, 10, 14].map(rcogWindow);
  assert.deepEqual(w, ['early', 'early', 'early', 'between', 'between', 'late', 'late']);
});

test('day counts stay whole across a daylight saving change', () => {
  const r = cycleReport({ today: '2026-03-15', trigger: '2026-03-07' });
  assert.match(text(r), /Day 8 after the trigger/);
});

test('both schemes are shown together and neither is picked', () => {
  const t = text(cycleReport({ today: '2026-12-17', trigger: '2026-12-10' }));
  assert.match(t, /Day 7 after the trigger/);
  assert.match(t, /ASRM 2024: inside the early window \(4 to 7 days/);
  assert.match(t, /RCOG 2026: inside the early window \(within 7 days/);
});

test('day 9 is late for ASRM but between the labels for RCOG', () => {
  const t = text(cycleReport({ today: '2026-12-17', trigger: '2026-12-08' }));
  assert.match(t, /ASRM 2024: inside the late window \(9 or more days\)/);
  assert.match(t, /RCOG 2026: between the early window/);
  assert.match(t, /Day 8 to 9 sits between the two sets of labels/);
});

test('day 10 is late for both', () => {
  const t = text(cycleReport({ today: '2026-12-17', trigger: '2026-12-07' }));
  assert.match(t, /ASRM 2024: inside the late window/);
  assert.match(t, /RCOG 2026: inside the late window \(10 or more days\)/);
});

test('retrieval today says to ask the hour; later days name the late case', () => {
  assert.match(text(cycleReport({ today: '2026-12-17', retrieval: '2026-12-17' })), /Retrieved today[^\n]*12 hours[^\n]*Ask the hour/);
  const later = text(cycleReport({ today: '2026-12-17', retrieval: '2026-12-16' }));
  assert.match(later, /1 day since retrieval/);
  assert.match(later, /one late case came at 4 days/);
});

test('OHSS windows need the trigger date: retrieval alone does not stand in for it', () => {
  const t = text(cycleReport({ today: '2026-12-17', retrieval: '2026-12-12' }));
  assert.match(t, /Enter the trigger date/);
  assert.doesNotMatch(t, /ASRM 2024: (before|inside|between)/);
});

test('transfer gives no day window and names no beta-hCG day', () => {
  const t = text(cycleReport({ today: '2026-12-17', transfer: '2026-12-10' }));
  assert.match(t, /7 days since transfer/);
  assert.match(t, /no day window for ectopic or heterotopic pregnancy/);
  assert.doesNotMatch(t, /beta-hCG[^\n]*\bday \d+/i);
});

test('torsion, infection and clots carry no day window', () => {
  const t = text(cycleReport({ today: '2026-12-17', trigger: '2026-12-10' }));
  assert.match(t, /No day window in the sources/);
  assert.match(t, /several weeks after OHSS/);
});

test('bad input prints a message and no windows', () => {
  for (const [input, msg] of [
    [{ today: '', trigger: '2026-12-10' }, /today's date/],
    [{ today: '2026-12-17' }, /at least one date/],
    [{ today: '2026-12-17', trigger: '2026-02-30' }, /Check the trigger date/],
    [{ today: '2026-12-17', retrieval: '2026-12-20' }, /retrieval date is after today/],
  ] as const) {
    const r = cycleReport(input);
    assert.match(r.error ?? '', msg);
    assert.equal(r.sections.length, 0);
  }
});

test('dates in a doubtful order are flagged, not corrected', () => {
  const a = cycleReport({ today: '2026-12-17', trigger: '2026-12-10', retrieval: '2026-12-08' });
  assert.match(a.warnings.join(' '), /Retrieval is entered before the trigger/);
  const b = cycleReport({ today: '2026-12-17', retrieval: '2026-12-10', transfer: '2026-12-08' });
  assert.match(b.warnings.join(' '), /Transfer is entered before retrieval/);
});

test('calculator definition is plain text and cites its sources', () => {
  assert.equal(IVF_CYCLE_DAY.id, 'ivf-cycle-day');
  assert.doesNotMatch(IVF_CYCLE_DAY.description, /[*_#|]/);
  assert.ok(IVF_CYCLE_DAY.citations.length >= 4);
  assert.ok(IVF_CYCLE_DAY.citations.every(c => c.length > 20));
});
