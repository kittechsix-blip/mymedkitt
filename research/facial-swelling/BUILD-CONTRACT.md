# Facial swelling release: build contract (locked 2026-12-16)

One hub plus five consults. Each builder owns ONLY its own files. Shared files are wired by the integrator.

| Consult | id | PREFIX | node prefix | entry | category (cross-list) |
|---|---|---|---|---|---|
| Facial Swelling Hub | facial-swelling-hub | FACIAL_SWELLING_HUB | fs- | fs-start | emergency-medicine (ent) |
| Mucormycosis (Mucor Sinusitis) | mucormycosis | MUCORMYCOSIS | mucor- | mucor-start | infectious-disease (ent) |
| Acute Sinusitis & Complications | sinusitis-complications | SINUSITIS_COMPLICATIONS | sinus- | sinus-start | ent |
| Facial Fractures | facial-fractures | FACIAL_FRACTURES | ffx- | ffx-start | trauma-surg (ent) |
| Odontogenic Facial Infection | odontogenic-infection | ODONTOGENIC_INFECTION | odi- | odi-start | ent (infectious-disease) |
| Parotitis & Mumps | parotitis-mumps | PAROTITIS_MUMPS | paro- | paro-start | ent (infectious-disease) |

## Files per consult (builder-owned)
1. `src/data/trees/<id>.ts`: exports `<P>_CRITICAL_ACTIONS`, `<P>_NODES: DecisionNode[]`, `<P>_NODE_COUNT`, `<P>_MODULE_LABELS`, `<P>_CITATIONS: Citation[]` (type from `./neurosyphilis.js`).
   - Exact syntax matters, the gates parse source: `export const <P>_CITATIONS: Citation[] = [` then one line per entry `{ num: 1, text: '...' },`. Node `id: '...'` alone on its own line, single quotes, unquoted keys. No spreads, no generated nodes.
2. `src/data/new-content/<id>-info.ts`: `export const <P>_INFO_PAGES: Record<string, InfoPage>`; `import type { InfoPage } from '../info-pages.js'`. Must include `<id>-stop` and `<node-prefix>steps`.
3. `src/data/<id>-calculators.ts`: `export const <P>_CALCULATORS: Record<string, CalculatorDefinition>`; `import type` from `../components/calculator.js`. Pure logic exported as separate functions so tests can call them. DOM APIs only, never innerHTML with data.
4. `src/data/new-content/<id>-drugs.ts`: `export const DRUGS_<P>: DrugEntry[]` (new drugs only) and `export const ADDITIONS_<P>: { drugId: string; dosing: DrugDose[]; indications?: string[] }[]`; `import type` from `../drug-store.js`. Empty arrays are fine. Mg/kg doses carry `weightCalc` (with maxDose only if the source states a cap).
5. `scripts/<id>.test.ts`: imports from `../docs/...` compiled output. Tests: every path ends and every node is reachable from the entry; every critical action resolves; every citation number resolves and every citation is used; 5+ toolbar tools resolve; calculator logic at each boundary; each clinically critical number is pinned to its text.
6. `docs/images/<id>/`: original SVG illustrations plus `MANIFEST.json` (copy the shape in `docs/images/compartment-syndrome/MANIFEST.json`; license_tag `Original work, Kittech Six`; real sha256).
7. `research/facial-swelling/<id>-WIRING.md`: the toolbar array (5-6 tools, see below), search aliases, cross-link suggestions for existing consults, and every claim you wanted to make but could not source.

## Content rules
- Every number, dose, threshold and recommendation comes from `research/facial-swelling/*-evidence.md`. If it is not in the evidence file, look it up in a primary source, add it to the evidence file with its source, then use it. Never from memory. A conflict between sources is shown, not silently resolved.
- Citations: guidelines, primary literature, FDA labels. Full bibliographic text with DOI or URL. No StatPearls, UpToDate, EMCrit, WikEM.
- Own words. Bedside style: lead with the action, short bullets, bold the decision words. A card should read in ten seconds: body under about 900 characters unless it is a table. Detail goes into info pages.
- Never the word "dreaded". No emoji as decoration. No reference to evidence files, builders, reviews or uncertainty about our process inside clinical text.
- Start node: first line links Steps and Stop; `safetyLevel: 'critical'` where true. Start screens put the life, airway and sight threats first.
- Result nodes that give drugs carry `treatment` (firstLine, pcnAllergy if a beta-lactam, monitoring).
- Every drug link has an indication hint: `[Name](#/drug/<id>/<hint>)`, and that drug must have a dosing row matching the hint (add it through ADDITIONS).
- Node links inside the tree `#/node/<id>`; to other consults `#/tree/<id>` or `#/tree/<id>/node/<node>`. Check the target exists.
- Stop page: 5-10 items, each linking to its node.
- The tool never picks the diagnosis. It shows the branch and the reasoning; the clinician decides.
- Calculator outputs: plain sentences, the action first. Nothing stored or sent.

## Toolbar: at least 5 real tools
At least 2 must be interactive (`calculator`), at least 1 a figure page (`overlay` with an illustration), plus Steps and Stop. A jump button does not count toward the 5. Labels 12 characters or fewer.

## Illustrations
Code-drawn SVG, 900 px wide viewBox, white or warm paper ground, text 15 px or larger at 900 px width, dark text, red (#B22222) only for danger, umber (#8A3324) for structure. Every label legible on a 390 px phone (tap opens zoom). Anatomy must be right: patient's right is on the viewer's left; label it. Schematic, never pretending to be a photograph. Render to PNG (`qlmanage -t -s 900 -o <scratch> file.svg`) and look at it with Read before finishing.

## Links that already exist (do not rebuild)
orbital-cellulitis (orbital-spa, orbital-cst), diplopia (diplopia-cavernous), cvst, dka (ketoacidosis; NOT hyperglycemia-ed), deep-neck-infection (dni-ludwig, dni-airway-algorithm), angioedema, anaphylaxis, necrotizing-fasciitis (nf-head-neck), le-fort-fracture, lateral-canthotomy, ocular-trauma (oct-orbital-fx, oct-peds-webof), sialolithiasis, dental-pain-hub, dental-nerve-blocks, dental-trauma, dental-extraction-complications, ear-infection (ear-mastoid-*, ear-moe-*), auricular-hematoma-drainage, peritonsillar-abscess, oncological-emergencies (onc-svc-recognize), thyroid, htn-pregnancy, dress-syndrome, acute-keratitis (acute-keratitis-zoster), head-trauma, neck-trauma, epistaxis, hyperglycemia-ed, sepsis, meningitis, peds-ssti.
Image candidates with checked licences: `research/facial-swelling/image-candidates/CANDIDATES.md`. Photos are wired by the integrator, not by builders.

## Not allowed
Editing any file not listed for your consult; git commit, push or stash; Supabase; deploy; RAPID strips.
To compile for your own tests run `bunx tsc --skipLibCheck --noUnusedLocals false`; toolbar, registry and info-map tests will fail until the integrator wires them, which is expected.

## Addenda (integrator)
- `weightCalc.maxDose` is the cap PER SINGLE DOSE, applied after `dailyDivided` splits the day. Never put a daily maximum there.
- Already added centrally in `src/data/new-content/facial-swelling-drugs.ts`: `ampicillin-sulbactam` (hints "head and neck infection", "pediatric head and neck"), `isavuconazonium` (hint "mucormycosis"), `posaconazole` (hint "mucormycosis"). Do not redefine them. `amphotericin-b` exists (add the mucormycosis rows through ADDITIONS).
- `maxDose` only where a source states a cap.
- Sources that work without login: Europe PMC (`https://www.ebi.ac.uk/europepmc/webservices/rest/search` with `resultType=core`, full text at `/rest/<PMCID>/fullTextXML`) and openFDA labels (`https://api.fda.gov/drug/label.json?search=openfda.brand_name:"x"`). CDC pages refuse curl; use the lines already in the evidence files.
- Run downloaded-data scripts with `python3 -I`. No personal details in any request.
- Known pre-existing failure: `scripts/patient-strip.dom.test.mjs` "Close this consult with numbers".
