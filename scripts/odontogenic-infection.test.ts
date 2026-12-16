import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  ODONTOGENIC_INFECTION_NODES as nodes,
  ODONTOGENIC_INFECTION_CITATIONS as refs,
  ODONTOGENIC_INFECTION_CRITICAL_ACTIONS as critical,
  ODONTOGENIC_INFECTION_NODE_COUNT as count,
  ODONTOGENIC_INFECTION_MODULE_LABELS as modules,
} from '../docs/data/trees/odontogenic-infection.js';
import { ODONTOGENIC_INFECTION_INFO_PAGES as pages } from '../docs/data/new-content/odontogenic-infection-info.js';
import { DRUGS_ODONTOGENIC_INFECTION as newDrugs, ADDITIONS_ODONTOGENIC_INFECTION as additions } from '../docs/data/new-content/odontogenic-infection-drugs.js';
import { DRUGS_FACIAL_SWELLING } from '../docs/data/new-content/facial-swelling-drugs.js';
import { pickIndicationCard } from '../docs/components/dose-match.js';
import {
  ODONTOGENIC_INFECTION_CALCULATORS as calcs, findSpaces, formatSpaceResult, airwayRisk, formatAirwayResult, FLYNN_POINTS, tierOfPoints, AIRWAY_FINDINGS,
} from '../docs/data/odontogenic-infection-calculators.js';

const id = 'odontogenic-infection';
const byId = new Map(nodes.map(n => [n.id, n]));
const text = (n: any) => [n.title, n.body, n.recommendation ?? '', JSON.stringify(n.treatment ?? {}), ...(n.options ?? []).map((o: any) => o.label + ' ' + (o.description ?? ''))].join('\n');
const all = () => nodes.map(text).join('\n') + '\n' + JSON.stringify(pages) + '\n' + JSON.stringify(additions);

test('every path ends, no cycles, every node is reachable from the entry', () => {
  const seen = new Set<string>();
  const visit = (key: string, path: string[]) => {
    assert.ok(!path.includes(key), 'cycle at ' + key);
    const n = byId.get(key);
    assert.ok(n, 'missing node ' + key);
    seen.add(key);
    if (n.options?.length) n.options.forEach(o => visit(o.next, [...path, key]));
    else if (n.next) visit(n.next, [...path, key]);
    else assert.equal(n.type, 'result', key + ' ends but is not a result');
  };
  visit('odi-start', []);
  assert.deepEqual(nodes.filter(n => !seen.has(n.id)).map(n => n.id), []);
  assert.equal(count, nodes.length);
  assert.ok(count >= 18 && count <= 24, 'node count ' + count);
  assert.equal(new Set(nodes.map(n => n.id)).size, nodes.length);
  assert.ok(nodes.every(n => n.id.startsWith('odi-')));
  assert.equal(modules.length, 5);
  assert.ok(nodes.every(n => n.module >= 1 && n.module <= 5));
});

test('critical actions resolve; start node links Steps and Stop on its first line and is critical', () => {
  critical.forEach(c => assert.ok(byId.has(c.nodeId), c.nodeId));
  const start = byId.get('odi-start')!;
  const first = start.body.split('\n')[0];
  assert.match(first, /#\/info\/odi-steps/);
  assert.match(first, /#\/info\/odontogenic-infection-stop/);
  assert.equal(start.safetyLevel, 'critical');
  assert.equal(start.options![0].next, 'odi-airway');
});

test('every citation number resolves and every citation is used', () => {
  const used = new Set<number>();
  nodes.forEach(n => (n.citation ?? []).forEach(c => used.add(c)));
  used.forEach(u => assert.ok(refs.some(r => r.num === u), 'unresolved ' + u));
  refs.forEach(r => assert.ok(used.has(r.num), 'unused citation ' + r.num));
  assert.deepEqual(refs.map(r => r.num), refs.map((_, i) => i + 1));
  nodes.forEach(n => assert.ok((n.citation ?? []).length > 0, n.id + ' has no citation'));
  Object.values(pages).forEach(p => p.citations.forEach(c => assert.ok(refs.some(r => r.num === c.num && r.text === c.text))));
});

test('inline links resolve: nodes, info pages, calculators, drugs with matching hints', () => {
  const links = [...all().matchAll(/\]\((#\/[^)]+)\)/g)].map(m => m[1]);
  assert.ok(links.length > 30);
  for (const l of links) {
    let m;
    if ((m = l.match(/^#\/node\/(.+)$/))) assert.ok(byId.has(m[1]), l);
    else if ((m = l.match(/^#\/info\/(.+)$/))) assert.ok(pages[m[1]], l);
    else if ((m = l.match(/^#\/calculator\/(.+)$/))) assert.ok(calcs[m[1]], l);
    else if ((m = l.match(/^#\/drug\/([^/]+)\/(.+)$/))) assert.ok(drugHintResolves(m[1], decodeURIComponent(m[2])), l);
    else if ((m = l.match(/^#\/tree\/([^/]+)(?:\/node\/(.+))?$/))) assert.ok(m[1].length, l);
    else assert.fail('unknown link ' + l);
  }
  assert.ok(!/#\/drug\/[a-z0-9-]+\)/.test(all()), 'a drug link has no indication hint');
});

function drugHintResolves(drugId: string, hint: string): boolean {
  const rows: string[] = [];
  additions.filter(a => a.drugId === drugId).forEach(a => a.dosing.forEach(d => rows.push(d.indication.toLowerCase())));
  newDrugs.filter(d => d.id === drugId).forEach(d => d.dosing.forEach(r => rows.push(r.indication.toLowerCase())));
  DRUGS_FACIAL_SWELLING.filter(d => d.id === drugId).forEach(d => d.dosing.forEach(r => rows.push(r.indication.toLowerCase())));
  // Existing store rows used only by hint: vancomycin "Sepsis / MRSA coverage"
  if (drugId === 'vancomycin') rows.push('sepsis / mrsa coverage');
  return !!pickIndicationCard(rows, hint);
}

test('drug rows: mg/kg doses carry weightCalc, none invents a cap, new drug is complete', () => {
  additions.forEach(a => a.dosing.forEach(d => {
    if (/mg\/kg/.test(d.regimen)) assert.ok(d.weightCalc, d.indication + ' needs weightCalc');
  }));
  const ped = additions.find(a => a.drugId === 'amoxicillin')!.dosing.find(d => /pediatric/i.test(d.indication))!;
  assert.deepEqual((ped.weightCalc as any[]).map(w => [w.dosePerKg, w.dailyDivided, w.maxDose]), [[20, 3, 250], [40, 3, 500]]);
  const metro = additions.find(a => a.drugId === 'metronidazole')!.dosing.find(d => /IV/.test(d.indication))!;
  assert.deepEqual((metro.weightCalc as any[]).map(w => w.dosePerKg), [15, 7.5]);
  assert.equal(newDrugs.length, 1);
  assert.equal(newDrugs[0].id, 'penicillin-v-potassium');
  assert.ok(newDrugs[0].citations.length >= 1);
  const central = new Set(DRUGS_FACIAL_SWELLING.map(d => d.id));
  assert.ok(central.has('ampicillin-sulbactam'));
  assert.ok(!newDrugs.some(d => d.id === 'ampicillin-sulbactam'), 'ampicillin-sulbactam is central');
});

test('clinically critical numbers are pinned to their text (ADA 2019, IDSA, labels)', () => {
  const oral = text(byId.get('odi-abx-oral'));
  assert.match(oral, /500 mg three times a day, 3 to 7 days/);
  assert.match(oral, /500 mg four times a day/);
  assert.match(oral, /clindamycin[^\n]*300 mg four times a day/i);
  assert.match(oral, /500 mg day 1 then 250 mg daily for 4 days/);
  assert.match(oral, /REVIEW IN 3 DAYS/);
  assert.match(oral, /24 hours after symptoms resolve/);
  const fail = text(byId.get('odi-abx-fail'));
  assert.match(fail, /500 mg three times a day for 7 days/);
  assert.match(fail, /500\/125 mg three times a day for 7 days/);
  const iv = text(byId.get('odi-abx-iv'));
  assert.match(iv, /3 g IV every 6 hours/);
  assert.match(iv, /600 mg IV every 8 hours/);
  assert.match(iv, /1,200 to 2,700 mg a day/);
  const home = byId.get('odi-dispo-home-abx')!.treatment as any;
  assert.equal(home.firstLine.dose, '500 mg'); assert.equal(home.firstLine.frequency, 'three times a day');
  assert.equal(home.pcnAllergy.dose, '500 mg'); assert.match(home.pcnAllergy.frequency, /four times/);
  assert.equal(home.otherOption.dose, '300 mg');
  assert.match(home.failure.dose, /500 mg/);
  const admit = byId.get('odi-dispo-admit')!.treatment as any;
  assert.equal(admit.firstLine.drug, 'Ampicillin-sulbactam'); assert.match(admit.firstLine.dose, /3 g/);
  assert.equal(admit.pcnAllergy.dose, '600 mg');
  const pain = text(byId.get('odi-pain'));
  ['400 mg', '440 mg', '500 mg', '1,000 mg', '2,400 mg', '1,100 mg', '4,000 mg'].forEach(x => assert.ok(pain.includes(x), x));
  const abx = pages['odi-antibiotics'].sections.map(s => JSON.stringify(s)).join('\n');
  assert.match(abx, /500\/125 mg PO three times daily for 7 days/);
  assert.match(abx, /3 g \(2 g \+ 1 g\) IV every 6 hours/);
});

test('ADA 2019 no-antibiotic rule and exclusions are stated; guideline scope is said', () => {
  assert.match(text(byId.get('odi-toothache')), /NO ANTIBIOTIC/);
  assert.match(text(byId.get('odi-toothache')), /strong recommendation/);
  assert.match(text(byId.get('odi-abx-q')), /do not add an antibiotic/);
  assert.match(text(byId.get('odi-peds')), /DOES NOT COVER CHILDREN/);
  assert.match(text(byId.get('odi-immuno')), /EXCLUDES IMMUNOCOMPROMISED ADULTS/);
});

test('evidence honesty: no validated trismus cut-off, steroid at true level, Flynn labelled not validated', () => {
  const body = all();
  assert.match(text(byId.get('odi-airway')), /No millimetre cut-off is validated/);
  assert.ok(!/<\s?\d+\s?mm|>\s?\d+\s?mm|\d+ mm (cut|thresh)/i.test(nodes.map(n => n.body).join('\n').replace(/10 to 29 mm/g, '')));
  const st = text(byId.get('odi-steroid'));
  assert.match(st, /NOT ROUTINE/); assert.match(st, /low certainty/); assert.match(st, /No dose is stated/);
  assert.ok(!/dexamethasone[^\n]*\d+ ?mg/i.test(st));
  assert.match(body, /not a validated ED rule/i);
  assert.ok(!/dreaded/i.test(body));
  assert.ok(!/evidence file|builder/i.test(nodes.map(text).join('\n')));
});

test('Flynn rows: only rows both reproductions agree on; tiers', () => {
  assert.equal(FLYNN_POINTS['buccal'], 1);
  assert.equal(FLYNN_POINTS['submandibular'], 2);
  assert.equal(FLYNN_POINTS['sublingual'], 2);
  assert.equal(FLYNN_POINTS['submasseteric'], 2);
  assert.equal(FLYNN_POINTS['lateral pharyngeal (parapharyngeal)'], 3);
  assert.equal(FLYNN_POINTS['retropharyngeal'], 3);
  ['subperiosteal', 'deep temporal', 'infratemporal', 'intracranial'].forEach(k => assert.ok(!(k in FLYNN_POINTS), k));
  assert.equal(tierOfPoints(1), 'low'); assert.equal(tierOfPoints(2), 'moderate'); assert.equal(tierOfPoints(3), 'severe');
  const sp = JSON.stringify(pages['odi-spaces']);
  assert.match(sp, /Not used because the reviews disagree/);
});

test('Space Finder: mappings, tiers and next step at each boundary', () => {
  const lowerMolar = (findings: any[]) => findSpaces({ arch: 'lower', tooth: 'molar', findings });
  assert.equal(lowerMolar([]).tier, 'none');
  assert.equal(lowerMolar(['gum']).tier, 'low');
  assert.equal(lowerMolar(['gum']).nodeId, 'odi-local');
  assert.equal(lowerMolar(['cheek']).hits[0].space, 'buccal');
  assert.equal(lowerMolar(['underjaw']).hits[0].space, 'submandibular');
  assert.equal(lowerMolar(['underjaw']).tier, 'moderate');
  assert.equal(lowerMolar(['underjaw']).nodeId, 'odi-moderate');
  assert.equal(lowerMolar(['trismus']).tier, 'moderate');
  assert.equal(lowerMolar(['gum', 'cheek']).tier, 'low');
  assert.equal(lowerMolar(['cheek', 'underjaw']).tier, 'moderate');
  // floor of mouth, voice and neck are airway findings and force severe
  const floor = lowerMolar(['floor']);
  assert.equal(floor.hits[0].space, 'sublingual'); assert.equal(floor.tier, 'severe'); assert.equal(floor.nodeId, 'odi-airway'); assert.ok(floor.airwayFlag);
  assert.match(lowerMolar(['floor', 'underjaw']).notes.join(' '), /Ludwig/);
  assert.equal(lowerMolar(['voice']).tier, 'severe');
  assert.equal(lowerMolar(['neck']).hits[0].space, 'lateral pharyngeal (parapharyngeal)');
  // eye findings go to the upper-face node first
  assert.equal(lowerMolar(['eye', 'gum']).nodeId, 'odi-upper');
  // upper teeth: buccal, canine note; front and premolar groups say no source maps them
  const up = findSpaces({ arch: 'upper', tooth: 'molar', findings: ['cheek'] });
  assert.equal(up.hits[0].space, 'buccal'); assert.match(up.notes.join(' '), /canine/);
  const front = findSpaces({ arch: 'lower', tooth: 'front', findings: ['cheek'] });
  assert.match(front.notes.join(' '), /No source maps/);
  const upFloor = findSpaces({ arch: 'upper', tooth: 'molar', findings: ['floor'] });
  assert.match(upFloor.hits[0].why, /Lower teeth are the usual source/);
  // lower third molar note on trismus
  assert.match(lowerMolar(['trismus']).notes.join(' '), /third molar/);
  const out = formatSpaceResult({ arch: 'lower', tooth: 'molar', findings: ['floor'] }, floor);
  assert.match(out, /^NEXT STEP:/); assert.match(out, /FLYNN SEVERITY SCORE/); assert.match(out, /not a validated ED rule/);
  assert.equal(formatSpaceResult({ arch: 'lower', tooth: 'molar', findings: [] }, lowerMolar([])), 'Choose at least one finding.');
});

test('Airway Risk: threat, risk, none; says not validated; every finding carries its cohort statement', () => {
  assert.equal(airwayRisk([]).verdict, 'none');
  assert.equal(airwayRisk(['trismus']).verdict, 'risk');
  assert.equal(airwayRisk(['trismus', 'fever', 'labs', 'ctmid']).verdict, 'risk');
  assert.equal(airwayRisk(['floor']).verdict, 'threat');
  assert.equal(airwayRisk(['stridor', 'trismus']).verdict, 'threat');
  assert.equal(airwayRisk(['voice']).nodeId, 'odi-airway');
  assert.equal(airwayRisk(['trismus']).nodeId, 'odi-severe');
  assert.equal(airwayRisk(['not-a-finding']).verdict, 'none');
  AIRWAY_FINDINGS.forEach(f => assert.ok(f.predicted.length > 20, f.id));
  const out = formatAirwayResult(['trismus', 'flynn5']);
  assert.match(out, /^ACTION:/); assert.match(out, /NOT A VALIDATED RULE/); assert.match(out, /OR 3\.70/); assert.match(out, /NPV 93%/);
  assert.match(out, /No validated millimetre cut-off/);
  assert.match(formatAirwayResult([]), /does not clear the airway/);
  assert.equal(AIRWAY_FINDINGS.find(f => f.id === 'ctairway')!.predicted.includes('5.6'), true);
  assert.equal(AIRWAY_FINDINGS.find(f => f.id === 'dysphagia')!.predicted.includes('6.9'), true);
});

test('Calculator definitions are complete and render with DOM APIs only', () => {
  Object.entries(calcs).forEach(([k, c]) => {
    assert.equal(c.id, k); assert.ok(c.title && c.description && c.thresholdNote && c.citations.length >= 3);
    assert.equal(typeof c.customRender, 'function');
  });
  assert.ok(calcs['odi-space-finder'].title.length <= 12);
  assert.match(calcs['odi-airway-risk'].description, /not a validated rule/);
  assert.match(calcs['odi-space-finder'].thresholdNote, /not a validated ED rule/);
});

const TOOLBAR = [
  { id: 'space-finder', label: 'Space Finder', action: 'calculator', target: 'odi-space-finder' },
  { id: 'airway-risk', label: 'Airway Risk', action: 'calculator', target: 'odi-airway-risk' },
  { id: 'spaces', label: 'Spaces', action: 'overlay', target: 'odi-spaces' },
  { id: 'antibiotics', label: 'Antibiotics', action: 'overlay', target: 'odi-antibiotics' },
  { id: 'steps', label: 'Steps', action: 'overlay', target: 'odi-steps' },
  { id: 'stop', label: 'Stop', action: 'overlay', target: 'odontogenic-infection-stop' },
];

test('the six toolbar tools resolve against this consult\'s own files; labels are 12 characters or fewer', () => {
  assert.equal(TOOLBAR.length, 6);
  TOOLBAR.forEach(t => {
    assert.ok(t.label.length <= 12, t.label);
    assert.ok(t.action === 'calculator' ? calcs[t.target] : pages[t.target], t.target);
  });
  assert.ok(TOOLBAR.filter(t => t.action === 'calculator').length >= 2);
});

test('Stop page has 5 to 10 items, each linking to a real node or info/calculator; steps page exists', () => {
  const stop = pages['odontogenic-infection-stop'];
  assert.ok(stop.sections.length >= 5 && stop.sections.length <= 10);
  stop.sections.forEach(s => {
    const m = s.body.match(/\]\(#\/(node|calculator)\/([^)]+)\)/);
    assert.ok(m, s.heading);
    assert.ok(m![1] === 'node' ? byId.has(m![2]) : calcs[m![2]], s.heading);
  });
  assert.ok(pages['odi-steps'].sections.every(s => /#\/node\/|#\/calculator\//.test(s.body)));
});

test('card bodies are short enough to read in ten seconds', () => {
  nodes.forEach(n => assert.ok(n.body.length <= 1250, n.id + ' body ' + n.body.length));
});

// ---- Needs the integrator's wiring: expected to fail until the shared files are updated ----
test('review fix 1 to 3: airway flag always wins; moderate wording; cheek and trismus routing', () => {
  const finds = ['gum', 'cheek', 'underjaw', 'floor', 'trismus', 'voice', 'neck', 'eye'] as const;
  let n = 0;
  for (const arch of ['upper', 'lower'] as const) for (const tooth of ['front', 'premolar', 'molar'] as const) {
    for (let mask = 1; mask < 256; mask++) {
      const findings = finds.filter((_, i) => mask & (1 << i)) as any[];
      const r = findSpaces({ arch, tooth, findings });
      n++;
      const airway = findings.some(x => x === 'floor' || x === 'voice' || x === 'neck');
      if (airway) {
        assert.equal(r.nodeId, 'odi-airway', arch + tooth + findings);
        assert.ok(r.action.startsWith('Treat as an airway patient. Sit upright, monitor, and call a senior airway operator and OMFS or ENT now. Scan only once the airway is protected.'));
        assert.equal(r.action.includes('Eye findings are also present'), findings.includes('eye'));
      } else {
        assert.notEqual(r.nodeId, 'odi-airway');
        assert.ok(!/airway patient/.test(r.action));
        if (findings.includes('eye')) assert.equal(r.nodeId, 'odi-upper');
        else if (findings.includes('trismus')) assert.equal(r.nodeId, 'odi-severe');
      }
      assert.ok(!/with the airway safe/.test(r.action), 'claims the airway is safe');
      if (findings.includes('trismus')) assert.match(r.action, /airway/i, 'trismus ticked but no airway mention: ' + arch + tooth + findings);
      if (findings.includes('trismus') && findings.includes('eye') && !airway) assert.match(r.action, /Trismus is also present: plan for a hard airway\. Check voice, swallowing and floor of mouth, and tell the senior airway operator and OMFS or ENT before the scan\.$/);
    }
  }
  assert.equal(n, 6 * 255);
  const L = (f: any[]) => findSpaces({ arch: 'lower', tooth: 'molar', findings: f });
  assert.equal(L(['eye', 'voice']).nodeId, 'odi-airway');
  assert.equal(L(['eye', 'floor']).nodeId, 'odi-airway');
  assert.match(L(['eye', 'floor']).action, /Eye findings are also present: once the airway is safe, emergency imaging for orbital or cavernous sinus spread\.$/);
  assert.match(L(['cheek']).action, /No airway sign was ticked, which does not clear the airway: check voice, swallowing and floor of mouth now and again\./);
  assert.equal(L(['cheek']).nodeId, 'odi-moderate');
  assert.equal(L(['cheek']).hits[0].points, 1);
  assert.equal(L(['gum', 'cheek']).nodeId, 'odi-moderate');
  assert.equal(L(['gum']).nodeId, 'odi-local');
  assert.equal(L(['trismus']).nodeId, 'odi-severe');
  assert.equal(L(['underjaw']).nodeId, 'odi-moderate');
});

test('review fix 4: trismus is stated as conflicting evidence everywhere', () => {
  const t = text(byId.get('odi-airway'));
  assert.match(t, /plan for a hard airway/i); assert.match(t, /its own table points the other way/); assert.doesNotMatch(t, /18\.9%/); assert.match(t, /17 of 17/); assert.match(t, /Do not count on that/);
  assert.ok(!/trismus alone should not decide/.test(t));
  const tr = AIRWAY_FINDINGS.find(f => f.id === 'trismus')!.predicted;
  assert.match(tr, /own table points the other way/); assert.match(tr, /do not count on it/);
  assert.match(JSON.stringify(pages['odontogenic-infection-stop']), /data on trismus conflict: plan for a hard airway/);
  assert.ok(!/Trismus eased in 17 of 17/.test(JSON.stringify(pages)));
  // the judgement sentence carries no citation number
  assert.ok(!/Do not count on the mouth opening after induction\.? ?\[/.test(t));
});

test('review fix 5 to 8: antibiotic gate option, NSAID cautions, pediatric caps, metronidazole 4 g', () => {
  const q = byId.get('odi-abx-q')!;
  assert.ok(q.options!.some(o => /no drainage or dental treatment available today/.test(o.label) && o.next === 'odi-abx-oral'));
  const pain = text(byId.get('odi-pain'));
  assert.match(pain, /anticoagulants and pregnancy\. Avoid NSAIDs from about 20 weeks; use acetaminophen\./);
  assert.ok(!/Check renal function and bleeding before/.test(pain));
  for (const d of ['ibuprofen', 'naproxen']) {
    assert.match(additions.find(a => a.drugId === d)!.dosing[0].regimen, /anticoagulants and pregnancy\. Avoid NSAIDs from about 20 weeks; use acetaminophen/);
  }
  const metro = additions.find(a => a.drugId === 'metronidazole')!.dosing.find(d => /IV/.test(d.indication))!;
  assert.match(metro.regimen, /Count the loading dose in the 4 g: above about 105 kg the load plus three doses passes it, so agree the dose with pharmacy/);
  assert.ok(15 * 105 + 3 * 7.5 * 105 > 3900 && 15 * 100 + 3 * 7.5 * 100 < 4000);
});

test('review 2: Airway Risk wording and Ludwig regimen pointer', () => {
  assert.match(airwayRisk(['ctairway']).action, /^Airway at risk\. No threat sign ticked, which does not clear it\./);
  assert.ok(!/not failing/.test(airwayRisk(['trismus']).action));
  const iv = byId.get('odi-abx-iv')!.body;
  assert.match(iv, /Ludwig angina or deep neck disease[^\n]*#\/tree\/deep-neck-infection\/node\/dni-ludwig/);
  assert.ok(byId.get('odi-abx-iv')!.body.length <= 1150);
});

test('WIRING: toolbar, info map and tree registry (fails until the integrator wires it)', async () => {
  const { TOOLBAR_CONFIGS } = await import('../docs/data/toolbar-configs.js');
  const tools = (TOOLBAR_CONFIGS as any)[id];
  assert.ok(tools, 'toolbar not wired');
  assert.deepEqual(tools.map((t: any) => t.label), TOOLBAR.map(t => t.label));
  const { INFO_PAGES } = await import('../docs/data/info-pages.js');
  Object.keys(pages).forEach(k => assert.ok((INFO_PAGES as any)[k], 'info page not registered: ' + k));
});
