# Mucormycosis (Mucor Sinusitis): integrator wiring

Consult id `mucormycosis`, PREFIX `MUCORMYCOSIS`, entry `mucor-start`, 23 nodes, 5 modules. Category: infectious-disease, cross-list ent. Specialty colour: Infectious Disease.

## Files
- `src/data/trees/mucormycosis.ts` exports `MUCORMYCOSIS_CRITICAL_ACTIONS`, `MUCORMYCOSIS_NODES`, `MUCORMYCOSIS_NODE_COUNT`, `MUCORMYCOSIS_MODULE_LABELS`, `MUCORMYCOSIS_CITATIONS` (28 entries, numbered 1 to 30; numbers 19 and 20 are both present, all entries are used).
- `src/data/new-content/mucormycosis-info.ts` exports `MUCORMYCOSIS_INFO_PAGES: Record<string, InfoPage>`: `mucor-steps`, `mucormycosis-stop`, `mucor-where-to-look`, `mucor-imaging`, `mucor-tissue`, `mucor-antifungal-detail`, `mucor-evidence-limits`. Spread into `INFO_PAGES`.
- `src/data/mucormycosis-calculators.ts` exports `MUCORMYCOSIS_CALCULATORS`: `mucor-danger-screen`, `mucor-amb-dose`, `mucor-call-script`. Register all three in the calculator registry.
- `src/data/new-content/mucormycosis-drugs.ts`: `DRUGS_MUCORMYCOSIS` is empty; `ADDITIONS_MUCORMYCOSIS` adds two rows to `amphotericin-b` ("Rhino-orbital-cerebral mucormycosis (no CNS disease)", "Mucormycosis with CNS involvement"), both with `weightCalc` and no `maxDose`. Also push the `amphotericin-b` drug row to Supabase when the consult is pushed.
- `docs/images/mucormycosis/where-to-look.svg`, `imaging.svg`, `MANIFEST.json` (original work).
- `scripts/mucormycosis.test.ts` (add to the `npm test` list).
- Drug hints used: `amphotericin-b` "rhino orbital cerebral" and "cns involvement"; `isavuconazonium` "mucormycosis"; `posaconazole` "mucormycosis". All resolve in the test.

## Toolbar (`TOOLBAR_CONFIGS['mucormycosis']`, 7 tools; labels 12 characters or fewer)
```ts
'mucormycosis': [
  { id: 'mucor-danger', label: 'Danger', icon: '🚨', action: 'calculator', target: 'mucor-danger-screen', pinned: true },
  { id: 'mucor-dose', label: 'AmB Dose', icon: '🧮', action: 'calculator', target: 'mucor-amb-dose', pinned: true },
  { id: 'mucor-look', label: 'Look', icon: '👁️', action: 'overlay', target: 'mucor-where-to-look', pinned: true },
  { id: 'mucor-imaging', label: 'Imaging', icon: '🧲', action: 'overlay', target: 'mucor-imaging', pinned: true },
  { id: 'mucor-call', label: 'Call Script', icon: '📞', action: 'calculator', target: 'mucor-call-script' },
  { id: 'mucor-steps', label: 'Steps', icon: '📋', action: 'overlay', target: 'mucor-steps' },
  { id: 'stop', label: 'Stop', icon: '🛑', action: 'overlay', target: 'mucormycosis-stop' },
],
```
"Danger Screen" and "Where to Look" are 13 characters, over the 12-character label limit, so the buttons say "Danger" and "Look"; the calculator and overlay titles keep the full names.

## Search aliases
mucor, mucormycosis, mucor sinusitis, black turbinate, black palate, black eye discharge, rhino-orbital-cerebral mucormycosis, ROCM, invasive fungal sinusitis, acute invasive fungal rhinosinusitis, AIFRS, zygomycosis, rhizopus, eschar nose, DKA swollen eye, liposomal amphotericin B mucor, AmBisome mucor, isavuconazole mucor, posaconazole mucor, numb cheek diabetic.

## Cross-link suggestions for existing consults (not done by this builder)
- `orbital-cellulitis` (orbital-spa): "Immunocompromised or DKA, black turbinate: [Mucormycosis](#/tree/mucormycosis)".
- `diplopia` (diplopia-cavernous): same line for diabetic or immunocompromised cavernous sinus syndrome.
- `hyperglycemia-ed` (DKA node): "DKA with a swollen painful eye or black turbinate: [Mucormycosis](#/tree/mucormycosis)".
- `sinusitis-complications` (builder 3): link in its immunocompromised branch to `mucor-start`.
- `cvst`, `sepsis`, `meningitis`: optional.
- This consult links OUT to: `orbital-cellulitis/node/orbital-spa`, `diplopia/node/diplopia-cavernous`, `sinusitis-complications`, `hyperglycemia-ed`, `cvst`. `sinusitis-complications` does not exist until that builder lands; lint will flag it until then.

## Claims wanted but not supportable (left out)
- Fluconazole inactivity: not found in any primary source opened. Only voriconazole (CDC) and echinocandins (secondary review, Pourghasem 2026) are named as not covering Mucorales. Echinocandin wording rests on a secondary source.
- A child-specific mucormycosis L-AmB dose, and any pregnancy outcome data for L-AmB in mucormycosis (labels only).
- Saline loading or K/Mg replacement thresholds with L-AmB (the deoxycholate label's saline-loading line is not applied to AmBisome).
- Any instruction to stop deferoxamine (none located); any staging system as consensus; a transfer checklist or an ED admission rule; a symptom-to-diagnosis interval; a serum beta-D-glucan sensitivity for mucor; a nasal endoscopy sensitivity for early disease; Roden rhinocerebral mortality; HBO as standard care.
- Insulin or fluid doses: left to the hyperglycemia consult.
- Actual versus adjusted body weight for obese patients: no source; the AmB Dose field says to confirm with pharmacy.

## Things the integrator should know
- Existing `amphotericin-b` drug entry (src/data/drug-store.ts) says "prehydrate with NS" in `cautions` and "Liposomal ... Cryptococcal" only. The AmBisome label has no saline-loading instruction and forbids saline in the preparation. A patient hydration instruction is not the same as saline in the bag, but a reader can confuse them; consider rewording that caution in a separate change. This builder did not touch it.
- DEFEAT Mucor (deferasirox) is cited from the abstract as "30-day mortality 45% versus 11%" without naming the arms in the consult text; the evidence file does not label the arms. The consult says "not supported".
- Volume and pages of Chen 2024 (Can Assoc Radiol J) were not confirmed against the journal; DOI and PMID are given.
- AmBisome mixing facts used in AmB Dose (50 mg vial, 12 mL sterile water, 4 mg/mL, 5 micron filter per vial, discard partial vials) were read from the openFDA label on 2026-12-16 and added to the evidence file addendum.
- RAPID: not built (the contract forbids it). This is a time-critical consult; Andy may want to decide later.
