import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Load only the shipped calculator definition, without booting the UI.
const js = readFileSync(new URL('../docs/components/calculator.js', import.meta.url),'utf8');
const start = js.indexOf('const AUB_TREATMENT_CALCULATOR = {');
assert.ok(start >= 0);
const compute = runInNewContext(js.slice(start,js.indexOf('\n};',start)+3)+'\nAUB_TREATMENT_CALCULATOR.computeResult');
for (const hemodynamic of [1,2]) for (const severity of [1,2]) {
  test('AUB safety screen, hemodynamics '+hemodynamic+', severity '+severity,()=>{
    const base = {hemodynamic,'bleeding-severity':severity};
    for (const risk of ['vte-history','liver-disease','breast-cancer']) {
      const result=compute({...base,[risk]:1,coagulopathy:1});
      assert.match(result.value,hemodynamic===2?/Resuscitate/:/Gynecology review/);
      assert.doesNotMatch(result.description,/20 mg|Alyacen|1\.3 g/);
    }
    if(hemodynamic===1){
      assert.match(compute({...base,'migraine-aura':1}).description,/MPA 20 mg/);
      for(const coagulopathy of [0,1]){
        const {description}=compute({...base,coagulopathy});
        assert.match(description,/Alyacen 1\/35/);
        assert.match(description,/contraindicated with combined hormonal contraception/);
        assert.doesNotMatch(description,/add(ing)? TXA|TXA 1\.3/i);
      }
    }
  });
}
