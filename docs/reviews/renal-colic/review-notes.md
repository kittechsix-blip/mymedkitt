# Renal colic proposal review

2026-11-29. Adult ED consult in Urology. Not integrated or deployed; awaiting clinical-outline approval under the build-consult workflow.

## Scope
Seven modules and seven toolbar tools: Steps, Pain Rx, Admit?, MET, Procedures, Prevention, Complications. Source-linked original synthesis of EAU 2026, NICE, CARI, CUA, drug labels and trials. Existing abdominal-pain analgesia wording gets a renal-colic NSAID-first exception at integration. Search queries should route to indication-specific nodes. No new clinical imagery.

## Verification
- Independent AI-assisted clinical review: no blockers after adding ketorolac interaction exclusions, hydromorphone precautions and directly supporting prevention/forniceal rupture references.
- Disposition logic independently reviewed: unknown values are not reassuring; infection/instability, renal threat, refractory symptoms and inadequate outpatient support override routine discharge.
- Browser: all seven toolbar buttons at 390, 768 and 1440 px; no page overflow.
- Twelve disposition scenarios passed through actual form changes: uncomplicated; infected obstruction; unstable without obstruction; AKI; anuria; bilateral obstruction; solitary kidney; pregnancy; persistent symptoms; inadequate support; incomplete assessment; infection with obstruction excluded.
- No browser console errors or warnings after reload.

## Integration after approval
Use existing app tool/overlay patterns, not the preview shell. Add tree, info pages, drug indication links, toolbar, categories, tree loader, registry and search aliases/targeted ranking. Include appropriate locked/capped weight-based medication calculator only if needed. Run clinical/link/reachability/search tests; compile; build companion skill; follow full deployment playbook with Supabase verification and live phone checks.
