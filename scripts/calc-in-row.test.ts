// The calculator answers in the Home search row: the pure rule (src/services/calc-in-row.ts, compiled to docs/).
// Run: node --test scripts/calc-in-row.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { calcPlate, CALC_FACT_MAP } = await import('../docs/services/calc-in-row.js');

const fact = (key: string, value: number, unit: string, shown?: string) => ({ key, value, unit, text: String(value), span: [0, 1], ...(shown ? { shown } : {}) });
const field = (name: string, label: string, unit: string, extra = {}) => ({ name, label, type: 'number', unit, valueIsPoints: true, ...extra });

function shockDef(compute?: (v: Record<string, number>) => any) {
  const calls: Record<string, number>[] = [];
  const def = {
    id: 'shock-index', title: 'Shock Index',
    fields: [field('hr', 'Heart Rate', 'bpm'), field('sbp', 'Systolic Blood Pressure', 'mmHg')],
    computeResult: (v: Record<string, number>) => { calls.push({ hr: v.hr, sbp: v.sbp }); return compute ? compute(v) : { value: (v.hr / v.sbp).toFixed(2), label: 'Elevated' }; },
  };
  return { def, calls };
}
const HR = fact('hr', 120, '/min'), SBP = fact('sbp', 90, 'mmHg');

test('the table has the 15 calculators', () => { assert.equal(Object.keys(CALC_FACT_MAP).length, 15); });

test('every input typed: the calculator answers, once, with exactly the typed values', () => {
  const { def, calls } = shockDef();
  const p = calcPlate('shock-index', def, [HR, SBP]);
  assert.equal(p?.state, 'result');
  assert.deepEqual(p?.answer, { value: '1.33', label: 'Elevated' });
  assert.deepEqual(p?.chips.map((c: any) => [c.label, c.value]), [['Heart Rate', '120 bpm'], ['Systolic Blood Pressure', '90 mmHg']]);
  assert.deepEqual(calls, [{ hr: 120, sbp: 90 }]);
});

test('the number is shown as typed ("4.0" stays "4.0")', () => {
  const def = { id: 'corrected-na', title: 'Corrected Sodium', fields: [field('measured-na', 'Measured Na', 'mEq/L'), field('glucose', 'Glucose', 'mg/dL')], computeResult: (v: Record<string, number>) => ({ value: String(v['measured-na'] + v.glucose * 0), label: 'Corrected Na' }) };
  const p = calcPlate('corrected-na', def, [fact('na', 128, 'mEq/L', '128.0'), fact('glucose', 600, 'mg/dL')]);
  assert.equal(p?.chips[0].value, '128.0 mEq/L');
});

test('some inputs missing: dashed chips, no answer, the calculator is not called', () => {
  const { def, calls } = shockDef();
  const p = calcPlate('shock-index', def, [HR]);
  assert.equal(p?.state, 'partial');
  assert.equal(p?.answer, undefined);
  assert.equal(p?.chips[0].value, '120 bpm');
  assert.equal(p?.chips[1].value, undefined);
  assert.equal(p?.chips[1].unit, 'mmHg');
  assert.equal(calls.length, 0);
});

const dose = (id: string, title: string, value: string) => ({ id, title, fields: [field('weight', 'Patient Weight', 'kg')], computeResult: (v: Record<string, number>) => (v.weight, { value, label: 'x' }) });
const W = fact('weight', 80, 'kg');

test('a dose calculator by name shows chips and no number', () => {
  const p = calcPlate('nac-dosing', dose('nac-dosing', 'NAC IV Dosing', '14'), [W]);
  assert.equal(p?.state, 'chips'); assert.equal(p?.answer, undefined);
  assert.deepEqual(p?.chips.map((c: any) => [c.label, c.value]), [['Patient Weight', '80 kg']]);
});
test('a dose calculator by amount unit in the value shows chips', () => {
  const p = calcPlate('bicarb-dose', dose('bicarb-dose', 'Bicarb', '12 mg'), [W]);
  assert.equal(p?.state, 'chips');
});
test('mEq/L is a concentration, not a dose', () => {
  const p = calcPlate('shock-index', shockDef(() => ({ value: '131 mEq/L', label: 'x' })).def, [HR, SBP]);
  assert.equal(p?.state, 'result');
  assert.equal(p?.answer?.value, '131 mEq/L');
});

test('declines', () => {
  const { def } = shockDef();
  assert.equal(calcPlate('shock-index', def, [fact('hr', 120, 'bpm'), SBP]), null, 'unit differs from the table');
  assert.equal(calcPlate('shock-index', def, []), null, 'no facts');
  assert.equal(calcPlate('shock-index', def, [fact('weight', 80, 'kg')]), null, 'no typed input for this calculator');
  assert.equal(calcPlate('shock-index', undefined, [HR, SBP]), null, 'no definition');
  assert.equal(calcPlate('not-in-table', def, [HR, SBP]), null, 'id outside the table');
});

test('declines when the definition no longer matches the table', () => {
  const renamed = { ...shockDef().def, fields: [field('heart', 'Heart Rate', 'bpm'), field('sbp', 'SBP', 'mmHg')] };
  assert.equal(calcPlate('shock-index', renamed, [HR, SBP]), null, 'field renamed');
  const extra = { ...shockDef().def, fields: [...shockDef().def.fields, field('age', 'Age', 'y')] };
  assert.equal(calcPlate('shock-index', extra, [HR, SBP]), null, 'extra field');
  const notPoints = { ...shockDef().def, fields: [field('hr', 'Heart Rate', 'bpm', { valueIsPoints: false }), field('sbp', 'SBP', 'mmHg')] };
  assert.equal(calcPlate('shock-index', notPoints, [HR, SBP]), null, 'valueIsPoints false');
  const notNumber = { ...shockDef().def, fields: [field('hr', 'Heart Rate', 'bpm', { type: 'select' }), field('sbp', 'SBP', 'mmHg')] };
  assert.equal(calcPlate('shock-index', notNumber, [HR, SBP]), null, 'not a number field');
});

test('declines when a field unit changed, or a temperature was typed in F', () => {
  const na = (gUnit: string) => ({ id: 'corrected-na', title: 'Corrected Sodium', fields: [field('measured-na', 'Measured Na', 'mEq/L'), field('glucose', 'Glucose', gUnit)], computeResult: (v: Record<string, number>) => ({ value: String(v['measured-na'] + v.glucose * 0 + 2), label: 'x' }) });
  const facts = [fact('na', 128, 'mEq/L'), fact('glucose', 600, 'mg/dL')];
  assert.equal(calcPlate('corrected-na', na('mg/dL'), facts)?.state, 'result');
  assert.equal(calcPlate('corrected-na', na('mmol/L'), facts), null, 'glucose field now mmol/L');
  const hypo = { id: 'hypo-key-temps', title: 'Hypothermia', fields: [field('temp', 'Temp', '°C')], computeResult: (v: Record<string, number>) => ({ value: String(v.temp - 60), label: 'x' }) };
  assert.equal(calcPlate('hypo-key-temps', hypo, [fact('temp', 95, '°C')])?.state, 'result');
  assert.equal(calcPlate('hypo-key-temps', hypo, [fact('temp', 95, '°F')]), null, 'temp typed in F');
});

test('declines when the calculator throws, gives nothing, or gives no digit', () => {
  assert.equal(calcPlate('shock-index', shockDef(() => { throw new Error('x'); }).def, [HR, SBP]), null);
  assert.equal(calcPlate('shock-index', shockDef(() => null).def, [HR, SBP]), null);
  assert.equal(calcPlate('shock-index', shockDef(() => ({ value: 'n/a', label: 'x' })).def, [HR, SBP]), null);
});

test('declines when the calculator reads a field the facts did not supply', () => {
  const { def } = shockDef((v) => ({ value: String(v.hr + (v as any).age), label: 'x' }));
  assert.equal(calcPlate('shock-index', def, [HR, SBP]), null);
});
