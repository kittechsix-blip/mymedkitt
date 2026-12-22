import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluatePeg} from '../docs/components/peg-tube.js';
import {PEG_G_TUBE_NODES as nodes} from '../docs/data/trees/peg-g-tube.js';

test('PEG access: only the reviewed gastric pathways expose instructions', () => {
  let count = 0;
  function check(answers) {
    if (answers.length < 6) {
      const size = [4,4,6,4,5,5][answers.length];
      for (let i=0; i<size; i++) check([...answers,i]);
      return;
    }
    count++;
    for (const finding of ['', 'ok', 'pain', 'unsure']) {
      const {ok,bridge,msg} = evaluatePeg({answers,finding});
      const hold = ['pain','unsure'].includes(finding);
      assert.equal(ok, !hold && ['111111','111121'].includes(answers.join('')));
      assert.equal(bridge, !hold && answers.join('') === '111113');
      if (hold) assert.match(msg,/^(Stop immediately|Hold tube use)/);
    }
  }
  check([]);
  assert.equal(count,9600);
});

test('PEG routes resolve and procedure text stays outside searchable cards', () => {
  for (const node of nodes) {
    assert.doesNotMatch(node.body,/Inflate through|suitable Foley/);
    for (const next of [node.next,...(node.options || []).map(o=>o.next)].filter(Boolean))
      assert.ok(nodes.find(n=>n.id===next),next);
    assert.ok(node.citation.length);
  }
});
