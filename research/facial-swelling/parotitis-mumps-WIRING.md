# Parotitis & Mumps: wiring notes for the integrator

id `parotitis-mumps`, PREFIX `PAROTITIS_MUMPS`, node prefix `paro-`, entry `paro-start`, 24 nodes, 5 modules.
Category: ent (cross-list infectious-disease). Tree exports `PAROTITIS_MUMPS_NODES / _CRITICAL_ACTIONS / _NODE_COUNT / _MODULE_LABELS / _CITATIONS`.

## Files
- src/data/trees/parotitis-mumps.ts
- src/data/new-content/parotitis-mumps-info.ts (`PAROTITIS_MUMPS_INFO_PAGES`: Record keyed `paro-steps`, `parotitis-mumps-stop`, `paro-gland-exam`, `paro-antibiotics`)
- src/data/parotitis-mumps-calculators.ts (`PAROTITIS_MUMPS_CALCULATORS`: `paro-mumps-clock`, `paro-which-swelling`)
- src/data/new-content/parotitis-mumps-drugs.ts (`DRUGS_PAROTITIS_MUMPS` empty; `ADDITIONS_PAROTITIS_MUMPS` rows for ceftriaxone, levofloxacin, metronidazole, clindamycin, linezolid, amoxicillin-clavulanate, cefuroxime; all with indication hint "suppurative parotitis")
- docs/images/parotitis-mumps/parotid-side-view.svg + MANIFEST.json
- scripts/parotitis-mumps.test.ts (imports compiled docs output; add to package.json test list; 1 test skips until the toolbar is wired)

## Toolbar (6)
```ts
'parotitis-mumps': [
  { id: 'paro-clock', label: 'Mumps Clock', icon: '📅', action: 'calculator', target: 'paro-mumps-clock', pinned: true },
  { id: 'paro-which', label: 'Which Swell', icon: '🔎', action: 'calculator', target: 'paro-which-swelling', pinned: true },
  { id: 'paro-exam', label: 'Gland Exam', icon: '🧑', action: 'overlay', target: 'paro-gland-exam', pinned: true },
  { id: 'paro-abx', label: 'Antibiotics', icon: '💊', action: 'overlay', target: 'paro-antibiotics', pinned: true },
  { id: 'paro-steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'paro-steps' },
  { id: 'paro-stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'parotitis-mumps-stop' },
],
```
"Which Swelling" is 14 characters, over the 12-character label limit, so the button reads "Which Swell"; the calculator title stays "Which Swelling".

## Registrations needed
categories.ts, tree-service.ts, generate-supabase-sql.mjs and supabase-push.mjs TREE_REGISTRY (PREFIX `PAROTITIS_MUMPS`), calculator.ts CALCULATORS map (spread `PAROTITIS_MUMPS_CALCULATORS`), info-pages map, drug-store ADDITIONS merge, sw cache, `calculatorLinks` ids resolve (`paro-mumps-clock`, `paro-which-swelling`, tree `testicular-torsion`, tree `sialolithiasis`).
Not a RAPID consult (not a resuscitation fixed sequence).

## Search aliases
parotitis, parotid, mumps, swollen cheek, jaw angle swelling, puffy jaw, sialadenitis, parotid abscess, suppurative parotitis, Stensen duct, ear pushed out, orchitis mumps, mumps exposure staff, mumps isolation, mumps swab, buccal swab, mumps IgM, outbreak college.

## Cross-link suggestions for existing consults
- sialolithiasis: add a link in `sialo-start` or `sialo-exam` to `#/tree/parotitis-mumps` for "both sides, outbreak, or exposure" and for pus with systemic illness (this consult already links back to `sialo-infected` and `sialo-exam`).
- deep-neck-infection: link for hot cheek with trismus.
- sepsis, testicular-torsion, meningitis, sudden-hearing-loss: already linked from this consult; reciprocal links optional.
- facial-swelling-hub: route "unilateral cheek swelling at the jaw angle" and "bilateral jaw swelling" here.

## Claims wanted but not sourced (left out)
- Seconds of parotid massage before a mumps swab, or before milking the duct: no source gives a number. Text says "per your lab's kit instructions" and "stop when you have your answer".
- Immune globulin for mumps exposure: no source stated it. Nothing said either way. Exposure text says no post-exposure prophylaxis (CDC HCP page) and MMR is not PEP.
- Supportive care or any antiviral for mumps: not found on any CDC page read. Not stated.
- Mumps pregnancy details beyond "generally not more severe" and "MMR contraindicated".
- A parotitis-specific antibiotic dose, a guideline duration, adult mortality, sialogogue agents with doses, postoperative parotitis: none sourced.
- Neonatal antibiotic doses (only one case report). Newborn node says use pediatric pharmacy and ID.
- TMP-SMX dose: the FDA label has no skin infection indication in the text read; the card's existing MRSA SSTI row is linked, no number quoted.
- Saliva penetration of any drug (Troeltzsch 2013 abstract only).
- Some CDC pages (outbreak strategies, Pink Book) were read as web extracts; reconfirm wording on the live pages.
