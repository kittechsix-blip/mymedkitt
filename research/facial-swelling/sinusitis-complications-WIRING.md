# Sinusitis and Complications: wiring notes for the integrator

Tree id `sinusitis-complications`, PREFIX `SINUSITIS_COMPLICATIONS`, node prefix `sinus-`, entry `sinus-start` (24 nodes, 5 modules). Required hub target: `sinus-pott`.

## Files
- `src/data/trees/sinusitis-complications.ts`
- `src/data/new-content/sinusitis-complications-info.ts` exports `SINUSITIS_COMPLICATIONS_INFO_PAGES: Record<string, InfoPage>` (ids: `sinus-steps`, `sinusitis-complications-stop`, `sinus-danger-map`, `sinus-imaging-info`, `sinus-label-doses`)
- `src/data/sinusitis-complications-calculators.ts` exports `SINUSITIS_COMPLICATIONS_CALCULATORS` (ids `sinus-abrs`, `sinus-antibiotics`)
- `src/data/new-content/sinusitis-complications-drugs.ts`: `DRUGS_SINUSITIS_COMPLICATIONS = []`; `ADDITIONS_SINUSITIS_COMPLICATIONS` adds rows to amoxicillin-clavulanate, doxycycline, levofloxacin, ceftriaxone, cefotaxime, metronidazole, linezolid (all exist in drug-store). Ampicillin-sulbactam link uses the central hint "head and neck infection".
- `scripts/sinusitis-complications.test.ts` (29 tests, pass after `bunx tsc`; the toolbar array is held inside the test, so it passes before wiring)
- `docs/images/sinusitis-complications/danger-map.svg` + `MANIFEST.json`

## Toolbar (6)
```ts
[
  { id: 'abrs', label: 'ABRS Check', icon: '🧮', action: 'calculator', target: 'sinus-abrs' },
  { id: 'map', label: 'Danger Map', icon: '🗺️', action: 'overlay', target: 'sinus-danger-map' },
  { id: 'abx', label: 'Antibiotics', icon: '💊', action: 'calculator', target: 'sinus-antibiotics' },
  { id: 'imaging', label: 'Imaging', icon: '🩻', action: 'overlay', target: 'sinus-imaging-info' },
  { id: 'steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'sinus-steps' },
  { id: 'stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'sinusitis-complications-stop' },
]
```

## Search aliases
sinusitis, sinus infection, acute sinusitis, ABRS, rhinosinusitis, facial pain, face pain, frontal sinusitis, Pott puffy tumor, Potts puffy tumor, forehead swelling, forehead lump, frontal osteomyelitis, subperiosteal abscess, sinogenic brain abscess, epidural abscess, subdural empyema, cavernous sinus thrombosis, orbital complication of sinusitis, double sickening, watchful waiting sinusitis, sinusitis antibiotic.

## Cross-links to suggest in existing consults
- orbital-cellulitis (`orbital-spa`): link to `#/tree/sinusitis-complications/node/sinus-eye`
- diplopia (`diplopia-cavernous`): link to `#/tree/sinusitis-complications/node/sinus-cst`
- cvst, meningitis, head-trauma (frontal sinus fracture): link to `sinus-brain`
- mucormycosis (`mucor-start`): link back to `sinus-start`
- ear-infection mastoid nodes and odontogenic-infection: `sinus-pott` for the forehead swelling branch

## Shared-file notes
- Drug rows come in through the ADDITIONS array; every `[Drug](#/drug/id/hint)` hint matches a row (test checks this). The pediatric metronidazole and the linezolid rows carry no milligrams on purpose.
- Needs Supabase drug push for the 7 drugs listed above (not done: out of scope).
- No RAPID strip (workup consult, not a resuscitation).
- Images: one original SVG, no licence issue.

## Claims wanted but not sourced (left out or stated as "dose with pharmacy or infectious disease")
- Adult ceftriaxone dose for CNS infection: label gives only 1 to 2 g/day, 4 g/day ceiling; no CNS-specific dose.
- Pediatric metronidazole CNS dose: none on the label.
- Linezolid CNS dose, and linezolid course beyond 28 days: label has none; PEG lists 30 to 60 days.
- Cefotaxime has no CNS-specific adult dose; the 2 g every 4 hours is the label's life-threatening-infection dose.
- Beta-lactam allergy alternative for intracranial infection: no source; tool says call infectious disease and pharmacy.
- Systemic steroids in Pott puffy tumor, empyema, CST: no source (only ESCMID for brain-abscess edema or herniation, and a retrospective pediatric orbital series).
- Discharge criteria and ENT follow-up interval for uncomplicated sinusitis; IV course length for hospital sinusitis; the second-line switch after failed oral therapy: not in the sources opened.
- AAO-HNS 2025 update, AAP full text day counts and amoxicillin mg/kg (IDSA doses used for the child), ACR variant ratings, Chandler stages I to III.
- Vancomycin dose or trough target: not given (label gives none).

## Clinical judgement calls for Andy
1. ESCMID's cephalosporin-plus-metronidazole choice is a brain-abscess guideline; applying it to Pott tumor, epidural and subdural empyema is an extension (stated in the node). Ceftriaxone child dose is the label MENINGITIS dose, extrapolated.
2. Antibiotics-now versus watchful waiting is shown as a guideline disagreement, not resolved; the tool lists who favors treatment (severe onset, worsening, age extremes, immune suppression, poor follow-up). That list is clinical judgement, not a sourced criterion.
3. ABRS Check treats "3 or more days" as the severe-onset threshold (IDSA says 3 to 4, AAP and the Italian consensus 3 or more).
4. Danger-sign order in the calculator (brain, forehead, cavernous, eye, host) is mine.
5. Seizure prophylaxis: ESCMID says no for brain abscess, a pediatric review says yes for all intracranial sinus complications; both shown, neither chosen.
6. Per-dose caps in the calculator are the label daily cap divided by the number of doses (ceftriaxone child 2 g/day non-meningitis and 4 g/day meningitis, cefotaxime 12 g/day over 6 doses, metronidazole 4 g/24 h over 4 doses).
