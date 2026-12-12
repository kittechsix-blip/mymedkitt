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

import {scanComparison, type Dating} from '../src/services/ob-patient.ts';

test('scan date plus GA at scan and all IVF anchors agree with established EDC', () => {
  const today = '2026-04-20';
  const expected = gestation({source:'lmp',date:'2026-01-01'},today);
  assert.deepEqual(expected, {weeks:15,days:4,due:'2026-10-08'});
  const inputs: Dating[] = [
    {source:'us',mode:'report',date:'2026-03-10',weeks:9,days:5},
    {source:'edd',date:'2026-10-08'},
    {source:'ivf',date:'2026-01-20',event:'day5'},
    {source:'ivf',date:'2026-01-18',event:'day3'},
    {source:'ivf',date:'2026-01-15',event:'retrieval'},
    {source:'estimate',date:today,mode:'stated',weeks:15,days:4},
  ];
  for (const input of inputs) assert.deepEqual(gestation(input,today),expected);
});

test('U/S compares on scan day without changing the selected basis', () => {
  const scan = {source:'us',mode:'report',date:'2026-03-10',weeks:9,days:5,lmp:'2026-01-08'} as const;
  assert.match(scanComparison(scan),/7 d ahead/);
  assert.equal(gestation(scan,'2026-04-20').due,'2026-10-08');
  assert.throws(()=>gestation({...scan,lmp:'2026-03-11'},'2026-04-20'));
  const crl = {source:'us',mode:'crl',date:'2026-02-01',mm:20} as const;
  assert.deepEqual(gestation(crl,'2026-02-08'),{weeks:9,days:4,due:'2026-09-09'});
  for (const mm of [10,84]) assert.doesNotThrow(()=>gestation({...crl,mm},crl.date));
  for (const mm of [NaN,1.5,9.99,84.1]) assert.throws(()=>gestation({...crl,mm},crl.date));
});

test('rejects future events, invalid GA, incomplete IVF and GA past 44w0d', () => {
  const date = '2026-01-04';
  const scan = {source:'us',mode:'report',date,weeks:12,days:3} as const;
  const invalid: Dating[] = [
    {...scan,weeks:1.5}, {...scan,days:7}, {...scan,days:-1}, {...scan,weeks:44,days:1},
    {source:'ivf',event:'' as 'day3',date}, {source:'estimate',mode:'stated',date,weeks:NaN,days:0},
  ];
  for (const d of invalid) assert.throws(()=>gestation(d,date));
  for (const d of [scan,{source:'ivf',event:'day5',date} as const]) assert.throws(()=>gestation(d,'2026-01-03'));
  assert.throws(()=>gestation({...scan,weeks:44,days:0},'2026-01-05'));
});

test('estimated GA advances from its anchor over midnight without converting to established dating', () => {
  const date = '2026-03-08';
  for (const [landmark,weeks] of [['pubis',12],['umbilicus',20],['xiphoid',36]] as const) {
    const input = {source:'estimate',mode:'fundus',date,landmark} as const;
    assert.equal(gestation(input,date).weeks,weeks);
    assert.equal(gestation(input,'2026-03-09').days,1);
  }
  const stated = {source:'estimate',mode:'stated',date,weeks:20,days:6} as const;
  assert.equal(gestation(stated,'2026-03-09').weeks,21);
});
