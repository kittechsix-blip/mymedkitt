/**
 * Chief Complaint Hubs home: search ranking, A-Z grouping and rail state (pure functions).
 * Run: node --test scripts/hubs-home-search.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  filterHubs, groupByLetter, letterAnchorId, letterOf, normalizeText, railState, scoreHub, RAIL_LETTERS,
  type HubSearchEntry,
} from '../src/components/hubs-home-search.ts';

const hub = (id: string, title: string, subtitle = '', keywords: string[] = []): HubSearchEntry => ({ id, title, subtitle, keywords });
const HUBS = [
  hub('abd', 'Abdominal Pain', 'sick check → imaging → disposition'),
  hub('chest', 'Chest Pain', 'ACS → PE → dissection'),
  hub('hdc', 'Headache', 'SAH → meningitis', ['migraine', 'cephalgia']),
  hub('syn', 'Syncope', 'cardiac → orthostatic'),
  hub('sob', 'Shortness of Breath', 'dyspnea → PE'),
  hub('fp', 'Unilateral Facial Pain', 'trigeminal neuralgia → zoster', ['jaw pain']),
  hub('ang', 'Ångström Vision', 'accent title'),
];

test('normalizeText strips accents, case and punctuation', () => {
  assert.equal(normalizeText('  Ångström-Vision!! '), 'angstrom vision');
  assert.equal(normalizeText('CAFÉ'), 'cafe');
});

test('empty or whitespace query returns every hub in title order', () => {
  const sorted = [...HUBS].sort((a, b) => a.title.localeCompare(b.title));
  assert.deepEqual(filterHubs(sorted, '').map(h => h.id), sorted.map(h => h.id));
  assert.equal(filterHubs(sorted, '   ').length, sorted.length);
});

test('title word-prefix ranks before substring, before subtitle/keyword matches', () => {
    const r = filterHubs(HUBS, 'pa').map(h => h.id);
  assert.deepEqual(r.slice(0, 3), ['abd', 'chest', 'fp']); // title word starts with "pa", alphabetical ties
  // "ain" is a title substring only ("Pain"); subtitle-only matches come after
  const sub = [hub('a', 'Alpha', 'contains pain here'), hub('b', 'Rain Check', ''), hub('c', 'Pain Index', '')];
  assert.deepEqual(filterHubs(sub, 'pain').map(h => h.id), ['c', 'a']);
  assert.deepEqual(filterHubs(sub, 'ain').map(h => h.id), ['c', 'b', 'a']); // two title substrings (alphabetical), then subtitle
  assert.ok(scoreHub(sub[2], 'pain') < scoreHub(sub[0], 'pain'));
});

test('mid-title word prefix counts as title word-prefix', () => {
  const r = filterHubs(HUBS, 'breath');
  assert.equal(r[0].id, 'sob');
  assert.ok(scoreHub(HUBS[4], 'breath') < scoreHub(hub('x', 'Xbreath thing'), 'breath'));
});

test('matches subtitle and keywords, case- and accent-insensitive', () => {
  assert.deepEqual(filterHubs(HUBS, 'MIGRAINE').map(h => h.id), ['hdc']);
  assert.deepEqual(filterHubs(HUBS, 'jaw').map(h => h.id), ['fp']);
  assert.deepEqual(filterHubs(HUBS, 'zoster').map(h => h.id), ['fp']);
  assert.deepEqual(filterHubs(HUBS, 'angstrom').map(h => h.id), ['ang']);
  assert.deepEqual(filterHubs(HUBS, 'ÅNG').map(h => h.id), ['ang']);
});

test('multi-word queries need every word to match', () => {
  assert.deepEqual(filterHubs(HUBS, 'facial pain').map(h => h.id), ['fp']);
  assert.deepEqual(filterHubs(HUBS, 'chest zoster').map(h => h.id), []);
});

test('no match returns an empty list', () => {
  assert.deepEqual(filterHubs(HUBS, 'qqqq'), []);
});

test('letterOf and groupByLetter', () => {
  assert.equal(letterOf('Ångström'), 'A');
  assert.equal(letterOf('  chest'), 'C');
  assert.equal(letterOf('5th disease'), '#');
  const sorted = [...HUBS].sort((a, b) => a.title.localeCompare(b.title));
  const groups = groupByLetter(sorted);
  assert.deepEqual(groups.map(g => g.letter), ['A', 'C', 'H', 'S', 'U']);
  assert.equal(groups[0].items.length, 2); // Abdominal Pain + Ångström Vision share A
  assert.equal(groups.reduce((n, g) => n + g.items.length, 0), HUBS.length);
});

test('railState shows A-Z and dims letters with no hub', () => {
  const groups = groupByLetter([...HUBS].sort((a, b) => a.title.localeCompare(b.title)));
  const st = railState(groups);
  assert.equal(st.length, 26);
  assert.deepEqual(st.map(s => s.letter), [...RAIL_LETTERS]);
  const on = st.filter(s => s.enabled).map(s => s.letter);
  assert.deepEqual(on, ['A', 'C', 'H', 'S', 'U']);
  assert.equal(st.find(s => s.letter === 'Z')?.enabled, false);
});

test('anchor ids are stable and the rail letter maps to a header id', () => {
  assert.equal(letterAnchorId('C'), 'hubs-letter-C');
  assert.equal(letterAnchorId('#'), 'hubs-letter-other');
});

test('source contract: hubs-home wires search, rail, empty message and sticky offset', () => {
  const src = readFileSync(new URL('../src/components/hubs-home.ts', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/views/style.css', import.meta.url), 'utf8');
  assert.match(src, /type = 'search'/);
  assert.match(src, /Search chief complaints/);
  assert.match(src, /No chief complaint matches/);
  assert.match(src, /elementFromPoint/);
  assert.match(src, /bar\.offsetHeight/);
  assert.match(css, /\.hubs-home__search-input[^}]*font: 400 16px/);
  assert.match(css, /\.hubs-rail \{[^}]*width: 44px/);
  assert.match(css, /safe-area-inset-right/);
});
