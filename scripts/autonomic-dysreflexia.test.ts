import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adNitrate, adPressure, AD_NITRATE_CALCULATOR as nitrate, AD_PRESSURE_CALCULATOR as pressure } from '../src/data/ad-calculators.ts';
import {
  AUTONOMIC_DYSREFLEXIA_NODES as NODES, AUTONOMIC_DYSREFLEXIA_CRITICAL_ACTIONS as ACTIONS,
  AUTONOMIC_DYSREFLEXIA_CITATIONS as CITES, AUTONOMIC_DYSREFLEXIA_MODULE_LABELS as LABELS,
} from '../src/data/trees/autonomic-dysreflexia.ts';

test('each drug window closes exactly at its hour', () => {
  for (const [code, hours] of [[2, 24], [3, 24], [4, 48], [5, 12]]) {
    assert.equal(adNitrate(code, hours - 0.5).status, 'out', `${code} inside`);
    assert.equal(adNitrate(code, hours).status, 'past', `${code} at the line`);
  }
});

test('anything unknown keeps nitrates out', () => {
  assert.equal(adNitrate(0, 100).status, 'not-asked');
  assert.equal(adNitrate(6, 100).status, 'unknown');
  for (const h of [undefined, 0, -3, NaN]) assert.equal(adNitrate(4, h).status, 'need-hours');
  for (const v of [{ pde5: 6 }, { pde5: 4 }, { pde5: 4, sinceDose: 14 }, { pde5: 2, sinceDose: 23 }]) {
    const r = nitrate.computeResult(v as Record<string, number>);
    assert.equal(r.value, 'No nitrates');
    assert.match(r.description, /captopril/);
  }
  assert.equal(nitrate.computeResult({}).value, 'Ask first');
});

test('a past window is never shown as safe', () => {
  for (const code of [2, 3, 4, 5]) {
    const r = nitrate.computeResult({ pde5: code, sinceDose: 200 });
    assert.notEqual(r.colorVar, '--color-success');
    assert.match(r.description, /CAUTION/);
  }
});

test('the rise must exceed 20 in adults and adolescents, 15 in children', () => {
  for (const age of [0, 1]) {
    assert.equal(adPressure(age, 100, 120).riseMet, false);
    assert.equal(adPressure(age, 100, 121).riseMet, true);
  }
  for (const age of [2, 3]) {
    assert.equal(adPressure(age, 90, 105).riseMet, false);
    assert.equal(adPressure(age, 90, 106).riseMet, true);
  }
});

test('drug thresholds are met at the number, not above it', () => {
  for (const [age, line] of [[0, 150], [1, 140], [2, 130], [3, 120]]) {
    assert.equal(adPressure(age, 0, line - 1).drugMet, false);
    assert.equal(adPressure(age, 0, line).drugMet, true);
  }
});

test('missing and impossible entries', () => {
  assert.equal(adPressure(0, undefined, 160).rise, null);
  assert.equal(adPressure(0, 100, 1600).valid, false);
  assert.equal(adPressure(0, 10, 160).valid, false);
  assert.equal(pressure.computeResult({}).value, 'Enter pressures');
  assert.equal(pressure.computeResult({ usual: 102, current: 206 }).value, '+104 mmHg');
  assert.match(pressure.computeResult({ usual: 102, current: 206 }).label, /at or above 150/);
});

test('every screen is reached by tapping forward, and result cards carry their own link', () => {
  const byId = new Map(NODES.map((n) => [n.id, n]));
  const links = (body: string) => [...body.matchAll(/#\/node\/([a-z0-9-]+)/g)].map((m) => m[1]);
  const seen = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    const n = byId.get(id);
    assert.ok(n, `missing screen ${id}`);
    for (const o of n.options ?? []) walk(o.next!);
    if (n.type !== 'result' && n.next) walk(n.next); // result cards draw no Continue button
    for (const l of links(n.body)) walk(l);
  };
  walk('ad-start');
  assert.deepEqual(NODES.filter((n) => !seen.has(n.id)).map((n) => n.id), []);
  for (const n of NODES.filter((x) => x.type === 'result' && !['ad-admit', 'ad-discharge'].includes(x.id))) {
    assert.ok(links(n.body).length > 0, `${n.id} has no onward link`);
    assert.equal(n.next, undefined);
  }
});

test('critical actions, citations and section names line up', () => {
  const ids = new Set(NODES.map((n) => n.id));
  for (const a of ACTIONS) assert.ok(ids.has(a.nodeId));
  const nums = new Set(CITES.map((c) => c.num));
  for (const n of NODES) {
    for (const c of n.citation ?? []) assert.ok(nums.has(c), `${n.id} [${c}]`);
    for (const m of n.body.matchAll(/\[(\d+)\]/g)) assert.ok(nums.has(Number(m[1])), `${n.id} body [${m[1]}]`);
  }
  assert.equal(new Set(NODES.map((n) => n.module)).size, LABELS.length);
});

test('no per-kg dose is written, so no uncapped dose key appears', () => {
  assert.doesNotMatch(JSON.stringify(NODES), /\d ?(mg|mcg|mL|units)\/kg/);
});
