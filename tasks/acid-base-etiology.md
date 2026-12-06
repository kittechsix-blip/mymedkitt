# Acid-base etiology expansion

Approved scope: extend existing consult with differential discrimination and verified in-app disease links.

- [x] Harness map and architect blueprint; isolated worktree.
- [x] Cause-finding branches after HAGMA; shared access from Stewart.
- [x] Ketone interpretation and cause comparison; update related NAGMA and respiratory differential.
- [x] Correct touched contradictory potassium, disposition and osmolal-gap guidance.
- [ ] Focused graph/safety tests, full deploy gates, independent clinical review, mobile clicks.
- [ ] Supabase + Pages release and live verification.

Contracts: preserve existing node IDs/calculators. Existing DecisionNode and InfoPage types only. Branches rejoin mixed-disorder assessment; mixed causes always possible. No automatic diagnosis from BHB, lactate or osmolal gap alone. No schema changes.

Files: src/data/trees/acid-base.ts, src/data/info-pages.ts, src/data/toolbar-configs.ts, scripts/acid-base-etiology.test.ts, package.json; generated docs/index/cache/skill release outputs. Relevant acid-base research and verification record.

Harness amendment: align linked adult DKA diagnosis/potassium/resolution, related insulin and potassium drug cards/info pages, and osmolal calculator interpretation. Independent principal review APPROVE. Initial full suite passed; final full suite 1,217 + 5 indication checks passed; final focused suite 11 scenarios.
