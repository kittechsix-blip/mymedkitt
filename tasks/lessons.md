# Lessons Learned — myMedKitt

Rules and patterns extracted from mistakes. Review at session start.

---

## CRITICAL: Never Make Things Up (2026-04-16)

**Context:** Used a fake URL format (`#/calc/weight?dose=0.3&unit=units&drug=insulin-lispro`) for weight-based drug links that didn't exist in the codebase. Andy caught broken hyperlinks going to wrong places.

**Rule:** NEVER invent or assume code patterns, URL formats, routing schemes, or technical implementations in this medical app. Always verify against:
1. CLAUDE.md documentation (project instructions)
2. Existing code examples (grep/search the codebase for similar patterns)
3. Ask Andy if still uncertain

**Why this matters:** People's health is at risk. This is a clinical decision support tool used by physicians at the bedside. A broken link or wrong information could delay critical treatment or cause harm.

**The correct pattern was:** Drug links use `#/drug/drug-id/indication-hint` format, and weight-based calculations require `weightCalc` fields on drug dosing entries in `drug-store.ts`. This was documented and could have been discovered by searching the codebase.

**Prevention:** Before implementing any feature involving navigation, linking, or data formats:
- Search for existing examples: `grep -r "#/drug" src/` or `grep -r "weightCalc" src/`
- Read the relevant component code to understand the actual implementation
- If no clear example exists, ASK before inventing

---

## Add future lessons below

---

## CRITICAL: Do Not Use git-via-tmp for Surgical Commits (2026-05-26)

**Context:** The EDEADLK helper `~/Desktop/claude-brain/bin/git-via-tmp.sh` runs `git add -A` on the fast path. Even if specific files were staged first, the helper will sweep every dirty file in the worktree into the commit.

**Rule:** For scoped work in a dirty myMedKitt tree, do not use `git-via-tmp.sh` unless the intended commit is explicitly "commit everything currently dirty." Use normal `git commit` after staging exact files. Reserve `git-via-tmp.sh` for true Desktop/iCloud git deadlock fallback only.

**Prevention:** Before committing:
- Run `git status --short` and identify unrelated dirty files.
- Stage exact files only.
- Run `git diff --cached --stat`.
- Commit with `git commit -m "..."; git push`.
- If Desktop git fails with EDEADLK, then discuss fallback rather than calling the helper reflexively.


## 2026-09-14: Keep Dell Seton initial rates separate from Rule of 10s
The Dell Seton starting rate is exactly 10 × numeric %TBSA mL/hr, without the generic Rule of 10s weight adjustment. Below 20% has no protocol-driven resuscitation; 20–<40% gets 1 unit FFP then LR; ≥40% gets FFP only. Test the 20/40 boundaries and weights above 80 kg in both BurnKitt and the myMedKitt port. Preserve separate later titration rules and distinguish starting rates from current infusion rates. Source: Dr. Kitlowski clarification, September 14, 2026.

## 2026-11-05: Clinical corrections must include every toolbar surface
When updating a consult recommendation, inspect its tree, summaries, critical actions, calculators, drug cards, linked info pages, Stop panel, and embedded Visual infographic. Infographics carry their own text, source spec, calculator expressions/ASTs and test vectors; changing the tree does not update them. Search and verify each reachable surface before the first deploy, including database precedence. Malaria's separate Stop and Visual copies retained CDC IND procurement and old parasitemia/pediatric dosing after tree fixes.

## 2026-11-29: Keep shared DVT guidance institution-neutral
myMedKitt DVT is for clinicians across practice settings. Do not include Dell Seton/USACS branding, local service routing or institution-specific timing. Use professional-society evidence and clinically determined referral, imaging and disposition; keep the original institutional infographic in Dell Seton Ops. Review titles, option labels, summaries, references and search indexes as well as body text.

## 2026-11-29: Counseling needs actionable numbers and visible diagnostic criteria
- User correction: listing treatment choices and generic side effects did not answer failure likelihood, event frequency or diagnostic certainty.
- For pregnancy-loss counseling, show diagnosis-specific outcomes with time horizon, population and endpoint. Distinguish incomplete response from additional treatment and emergency surgery. Quantify common adverse effects and rare serious events from the relevant regimen trial, retaining uncertainty.
- Irreversible-treatment diagnostic criteria must be visible before the confirmation choice, not hidden under More Details. State which findings are definitive, which are uncertain and the exact repeat interval; do not diagnose from hCG alone.

## 2026-12-12: Match the reference OB calculator before calling parity
- Inspect the named reference app’s actual inputs and save/edit behavior. Test each dating source in the shared category panel and verify the source survives navigation. A stand-alone calculator does not establish that the shared panel supports the same methods.

## 2026-12-12: Confirm the exact consult before adding a Rapid card
- Resolve the user's wording against the category list and verify the consult title in the rendered card. Abnormal Uterine Bleeding is `aub`. The separate `vaginal-bleeding-hub` cannot substitute for it. Scope changes to the named app.
- Check per-dose limits and infusion rate limits separately across Rapid, the source node, the treatment table and the drug store. Test a weight above the cap.
- Test the first-screen RAPID key by opening the named consult without a deep link. Check production registration and approval separately from the local preview.

### 2026-12-18 • Landmark-guided procedures
For a bedside block, show palpable external landmarks, orientation, the estimated target and nearby hazards in a surface view at the marking step. Check the diagram against the steps, summary and documentation template. A deep dissection alone cannot guide skin marking.
