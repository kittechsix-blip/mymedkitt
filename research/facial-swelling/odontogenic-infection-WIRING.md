# Odontogenic Facial Infection: wiring notes (builder, 2026-12-16)

id `odontogenic-infection`, PREFIX `ODONTOGENIC_INFECTION`, node prefix `odi-`, entry `odi-start`, 23 nodes, modules: Airway First, Which Space, Drain and Image, Antibiotics, Disposition. Category: ent (cross-list infectious-disease).

## Toolbar (src/data/toolbar-configs.ts)
```ts
'odontogenic-infection': [
  { id: 'space-finder', label: 'Space Finder', icon: '🦷', action: 'calculator', target: 'odi-space-finder' },
  { id: 'airway-risk', label: 'Airway Risk', icon: '🫁', action: 'calculator', target: 'odi-airway-risk' },
  { id: 'spaces', label: 'Spaces', icon: '🗺️', action: 'overlay', target: 'odi-spaces' },
  { id: 'antibiotics', label: 'Antibiotics', icon: '💊', action: 'overlay', target: 'odi-antibiotics' },
  { id: 'steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'odi-steps' },
  { id: 'stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'odontogenic-infection-stop' },
],
```
Register: `ODONTOGENIC_INFECTION_CALCULATORS` (2 entries) in the calculator registry; `ODONTOGENIC_INFECTION_INFO_PAGES` (4 pages: odi-steps, odontogenic-infection-stop, odi-spaces, odi-antibiotics) in the info map; `DRUGS_ODONTOGENIC_INFECTION` (1 new drug: penicillin-v-potassium) and `ADDITIONS_ODONTOGENIC_INFECTION` (rows for amoxicillin, amoxicillin-clavulanate, cephalexin, clindamycin, azithromycin, metronidazole, ibuprofen, naproxen, acetaminophen) in the drug store. Drug-link hints used: `odontogenic oral`, `odontogenic iv`, `odontogenic pediatric`, `dental pain`, `head and neck infection`, `pediatric head and neck` (central), `sepsis mrsa coverage` (existing vancomycin row). Image: docs/images/odontogenic-infection/odi-spaces.svg (manifest done).
Tests that need wiring: the last test in scripts/odontogenic-infection.test.ts (toolbar + INFO_PAGES) fails until wired. Also generate-supabase-sql and supabase-push TREE_REGISTRY, tree-service, categories.

## Search aliases
dental abscess, tooth abscess, odontogenic infection, facial swelling tooth, swollen cheek tooth, face swelling after dental infection, Ludwig angina, floor of mouth swelling, trismus, lockjaw, can't open mouth, facial space infection, submandibular abscess, sublingual abscess, buccal space abscess, canine space abscess, masticator space, deep neck infection dental, dental infection antibiotics, amoxicillin dental abscess, pericoronitis spread, Flynn score, OISS.

## Cross-link suggestions for existing consults
- dental-pain-hub: dp-deep-space and dp-systemic-infection and dp-local-abscess should link to `#/tree/odontogenic-infection` (odi-start, odi-where, odi-local).
- deep-neck-infection: dni-ludwig and dni-airway-assess link back to `#/tree/odontogenic-infection/node/odi-airway`.
- facial-swelling-hub (fs-start): option "swelling from a tooth, trismus, floor of mouth" to `#/tree/odontogenic-infection`.
- orbital-cellulitis, diplopia (diplopia-cavernous), cvst: "dental source" to `#/tree/odontogenic-infection/node/odi-upper`.
- necrotizing-fasciitis (nf-head-neck): odontogenic source to odi-severe.
- dental-nerve-blocks: link from odi-local already points to dnb-ianb.

## Claims wanted but not sourced (left out)
- Surface landmarks per space (canine space = loss of nasolabial fold, etc.) and eyelid closure as a graded danger sign: no source. The Spaces page says so.
- Tooth-by-tooth map for upper and lower incisors, canines and premolars: no source. The Space Finder says "the findings decide".
- Flynn points for subperiosteal, deep temporal, infratemporal and intracranial: the two reproductions disagree, so no value is given. Original Flynn table not opened.
- Validated millimetre cut-off for trismus: none exists. Stated as such.
- Clinical rule for who needs CT: none. Stated as such; the trigger list in odi-ct is the builder's reading of how the hospital series scan (judgement call).
- Adult IV penicillin G or ampicillin dose, IV duration, IV-to-oral switch criteria in adults, cephalosporin cross-reactivity, pregnancy and renal dosing: not retrieved.
- Dexamethasone dose for airway oedema: no graded source; none is given.
- Infiltration or block technique for draining a vestibular abscess, and how infection changes block success: only the 30 to 45% IANB failure figure and "infection is a cause of failure" were found.
- ADA 2024 analgesic dosing intervals; opioid doses (not given, only the principle).
- A "dental follow-up within 24 hours" time frame: the ADA says "urgent" with no hours.
- Paediatric odontogenic doses from a guideline: only label ENT dosing for amoxicillin; the RCT doses in the scoping review are ambiguous.
