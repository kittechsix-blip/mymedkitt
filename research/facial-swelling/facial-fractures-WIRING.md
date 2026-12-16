# Facial Fractures: wiring notes for the integrator

Tree id `facial-fractures`, PREFIX `FACIAL_FRACTURES`, entry `ffx-start`, 29 nodes, 5 modules, category trauma-surg (cross-list ent).
Required cross-link ids: `ffx-septal`, `ffx-nasal`, `ffx-orbit`, `ffx-mandible`, `ffx-frontal` (all present). Also `ffx-ocs`, `ffx-webof`, `ffx-airway`, `ffx-bleed`, `ffx-region`, `ffx-imaging`, `ffx-csf`, `ffx-abx-op`, `ffx-dispo`.

## Files
- `src/data/trees/facial-fractures.ts`, `src/data/new-content/facial-fractures-info.ts` (`FACIAL_FRACTURES_INFO_PAGES`, Record), `src/data/facial-fractures-calculators.ts` (`FACIAL_FRACTURES_CALCULATORS`), `src/data/new-content/facial-fractures-drugs.ts` (`DRUGS_FACIAL_FRACTURES` empty, `ADDITIONS_FACIAL_FRACTURES` two rows), `scripts/facial-fractures.test.ts`, `docs/images/facial-fractures/{face-map.svg,septum.svg,MANIFEST.json}`.
- Info pages: `ffx-steps`, `facial-fractures-stop`, `ffx-face-map` (figure plus sign table), `ffx-septum` (figure), `ffx-antibiotic-sources`.
- Calculators: `ffx-jaw-rule`, `ffx-orbit-check`.
- ADDITIONS: `ampicillin-sulbactam` (hint "open mandible fracture"), `cefazolin` (hint "operative facial fracture"). Both rows are adult fixed doses from the Orlando institutional guideline; no weightCalc.

## Toolbar (6)
```ts
'facial-fractures': [
  { id: 'ffx-jaw', label: 'Jaw Rule', icon: '🦴', action: 'calculator', target: 'ffx-jaw-rule', pinned: true },
  { id: 'ffx-orbit-check', label: 'Orbit Check', icon: '👁️', action: 'calculator', target: 'ffx-orbit-check', pinned: true },
  { id: 'ffx-map', label: 'Face Map', icon: '🗺️', action: 'overlay', target: 'ffx-face-map', pinned: true },
  { id: 'ffx-septum', label: 'Septum', icon: '👃', action: 'overlay', target: 'ffx-septum', pinned: true },
  { id: 'ffx-steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'ffx-steps' },
  { id: 'ffx-stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'facial-fractures-stop' },
],
```
Calculators need registering in the calculator registry; info pages in the info map; drugs through the ADDITIONS merge; `ffx-antibiotic-sources` is reached from node `ffx-antibiotics` (no toolbar button).

## Search aliases
broken jaw, broken nose, nasal fracture, septal hematoma, nasal septal hematoma, blowout fracture, orbital floor fracture, white-eyed blowout, trapdoor fracture, entrapment, zygomatic fracture, ZMC, tripod fracture, cheekbone fracture, mandible fracture, jaw fracture, tongue blade test, bite test, frontal sinus fracture, NOE fracture, naso-orbito-ethmoid, telecanthus, facial trauma, facial fracture, CSF rhinorrhea after trauma, Wisconsin criteria.

## Cross-links to add in existing consults (integrator)
- le-fort-fracture: link to `#/tree/facial-fractures/node/ffx-region` for non-Le Fort fractures.
- lateral-canthotomy `lcc-start` or `lcc-recognize`: link to `#/tree/facial-fractures/node/ffx-ocs`.
- ocular-trauma `oct-orbital-fx`, `oct-peds-webof`: link to `ffx-orbit`, `ffx-webof`.
- dental-trauma (alveolar and jaw injuries): link to `ffx-mandible`.
- epistaxis `epi-start`: link to `ffx-septal` (septal hematoma check after nasal trauma).
- head-trauma, neck-trauma, facial-swelling-hub: link to `ffx-start`.

## Where an existing consult disagrees with this evidence (not edited)
1. `oct-orbital-fx`: amoxicillin-clavulanate 875 mg PO BID for 7 to 10 days for sinus communication. SIS and AAST both advise no antibiotics for closed non-operative orbital fractures. The consult itself calls it controversial.
2. `lefort-antibiotics`: lists CSF leak as an antibiotic indication. AAST and Cochrane (5 trials) advise against prophylaxis for CSF leak or basilar skull fracture. It also gives no cap other than "no evidence beyond 24 hours post-operatively", which matches SIS; sinus-communicating fractures as an indication conflicts with SIS for non-operative cases.
3. `lefort-cspine`: cervical spine injury 1.4 to 5.4%. The evidence file range is 0.8 to 12% across series.
4. `oct-peds-webof`: fibrosis "within 24 to 48 hr" and OR "within 24-48 hr". The evidence says repair within 48 hours is generally agreed, immediate with a positive oculocardiac reflex, and no source states a 24-hour fibrosis figure.
5. `lefort-hemorrhage-refractory`: TXA 1 g then 1 g over 8 h (CRASH-2) is not supported by any facial-fracture source in the evidence; this consult says IV dose and role per trauma team.

## Claims wanted but not sourced (left out or sent to "per ENT/plastics/OMFS")
- Sit the patient upright with a facial fracture (no source; the lateral position with the jaw pulled forward for massive bleeding is sourced and used).
- Orogastric versus nasogastric tube rule (only case reports of intracranial nasal tubes).
- Hours to septal cartilage necrosis; local anesthetic for septal drainage; packing duration after septal drainage; days to avoid nose blowing; packing duration after nasal fracture (1 to 14 days in the literature, stated as a range only).
- Repair windows for zygoma (practice mean only), NOE, frontal sinus; mandible (no consensus, 6 hours to 7 days proposed, mean 4.8 days).
- Canthotomy step list in this consult (links to the lateral-canthotomy consult); adjunct drug doses for orbital compartment syndrome.
- Intercanthal distance and bimanual tendon test sensitivity; telecanthus and V2/V3 numbness graded statements.
- IV TXA dose and ED role; reversal of anticoagulation in facial fracture; pediatric antibiotic statement; SIS grades and strength of recommendation; EAST guidance; ACR ratings; Schaller 2013 and Stewart 2020 numbers; ACIP tetanus footnote intervals (the card links the Tetanus consult).
- Written discharge or return precautions per fracture (no source). The three return-trigger lists in `ffx-mandible-clean`, `ffx-dispo-nose` and `ffx-dispo-outpt` are built from symptom lists in cited papers and labeled that way; Andy should read them.
- Antibiotic for septal hematoma: sources disagree (TMP-SMX or doxycycline; penicillin or clindamycin; clindamycin first); no dose or duration anywhere; the card says choose with ENT.

## Evidence observation
REDUCTION-I midface aid "missed 35 midface fractures" but the listed breakdown sums to 43 fractures (15 ZMC, 12 nasal, 9 orbital, 4 sinus, 1 frontal, 1 LF I, 1 LF II): fractures versus patients. The card says "missed fractures included 15 zygomatic, 12 nasal and 9 orbital" and does not state 35.
