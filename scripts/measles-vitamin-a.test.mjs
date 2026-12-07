// Measles vitamin A calculator: the select passes the option's points (1/2/3) as values.age.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculatorDefinition } from '../docs/components/calculator.js';

const calc = calculatorDefinition('measles-vitamin-a');

test('age select offers the four options with points 0-3', () => {
  assert.deepEqual(calc.fields[0].selectOptions.map((o) => [o.label, o.points]),
    [['Select age', 0], ['<6 months', 1], ['6-11 months', 2], ['≥12 months', 3]]);
});
test('age 2 (6-11 months) gives 100,000 IU', () => {
  assert.equal(calc.computeResult({ age: 2 }).value, '100,000 IU');
});
test('age 1 and 3 give 50,000 and 200,000 IU', () => {
  assert.equal(calc.computeResult({ age: 1 }).value, '50,000 IU');
  assert.equal(calc.computeResult({ age: 3 }).value, '200,000 IU');
});
test('age 0 shows the full table', () => {
  const r = calc.computeResult({ age: 0 });
  assert.equal(r.value, 'See Doses');
  assert.match(r.description, /50,000 IU[\s\S]*100,000 IU[\s\S]*200,000 IU/);
});
