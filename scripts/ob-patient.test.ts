import { test } from 'node:test';
import assert from 'node:assert/strict';
import {validateOB, gtpal, gestation, readOB, saveOB, clearOB, localDate} from '../src/services/ob-patient.ts';

const history = {G: 3, T: 1, P: 0, A: 1, L: 2};
const patient = {history, status: 'pregnant' as const};
test('twins count as one delivery and two living children, unknown is distinct from zero',()=>{
  validateOB(patient);
  assert.equal(gtpal({...history,A:null}),'G3 T1 P0 A? L2');
  validateOB({...patient,history:{...history,G:4,A:null}});
  assert.throws(()=>validateOB({...patient,history:{...history,G:2}}));
  assert.throws(()=>validateOB({...patient,status:'not-pregnant'}));
  for(const L of [-1,1.5,NaN]) assert.throws(()=>validateOB({...patient,history:{...history,L}}));
});
test('LMP and due date give identical dating across leap day and daylight saving',()=>{
  const expected = {weeks: 2, days: 4, due: '2024-11-30'};
  assert.deepEqual(gestation({source:'lmp',date:'2024-02-24'},'2024-03-13'),expected);
  assert.deepEqual(gestation({source:'edd',date:expected.due},'2024-03-13'),expected);
  assert.equal(localDate(new Date(2026,11,12,22)), '2026-12-12');
});
test('empty, impossible and future periods rejected, due date + 28 days inclusive',()=>{
  for (const date of ['', '2025-02-29','2025-03-04']) assert.throws(()=>gestation({source:'lmp',date},'2025-03-03'));
  assert.equal(gestation({source:'edd',date:'2025-02-01'},'2025-03-01').weeks,44);
  assert.throws(()=>gestation({source:'edd',date:'2025-02-01'},'2025-03-02'));
  assert.throws(()=>validateOB({...patient,status:'unknown',dating:{source:'edd',date:localDate()}}));
});
test('history clears manually or expires at 30 minutes',t=>{
  t.mock.timers.enable({apis:['Date'],now:1000});
  saveOB(patient);
  assert.equal(readOB()?.history.L,2);
  clearOB();
  assert.equal(readOB(),undefined);
  saveOB(patient);
  t.mock.timers.tick(1800000);
  assert.equal(readOB(),undefined);
});

test('living children require a possible delivery without restricting multiples',()=>{
  assert.throws(()=>validateOB({...patient,history:{G:1,T:0,P:0,A:0,L:1}}));
  assert.throws(()=>validateOB({...patient,history:{G:2,T:null,P:null,A:1,L:1}}));
  validateOB({...patient,history:{G:2,T:1,P:0,A:0,L:3}});
});
