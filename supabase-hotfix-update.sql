-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-28
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: afib-refractory-mg (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"info","module":4,"title":"Add IV Magnesium","body":"IV [Magnesium Sulfate](#/drug/magnesium-sulfate)\n\n• 2–4 grams IV bolus, may follow with continuous infusion\n• Blocks slow calcium channels in SA and AV nodes\n• Minimal toxicity — one meta-analysis detected no adverse events\n• Even if cardioversion doesn’t occur, magnesium reduces heart rate and augments efficacy of other antiarrhythmics\n• GFR <30 mL/min or oliguria: risk of magnesium intoxication. Avoid continuous infusion. If a bolus is judged necessary, use caution: monitor serum magnesium, check knee reflexes and urine output (at least 100 mL over the prior 4 h) before each dose, and have IV calcium ready. Label maximum in severe renal insufficiency: 20 g/48 h\n• Target serum level ~3–4 mg/dL for optimal antiarrhythmic effect","citation":[1,6],"next":"afib-refractory-reassess","treatment":{"firstLine":{"drug":"Magnesium Sulfate","dose":"2-4 grams","route":"IV","frequency":"Bolus, may follow with continuous infusion","duration":"Target serum level 3-4 mg/dL","notes":"Blocks slow Ca channels at SA/AV nodes. Minimal toxicity. Augments efficacy of other antiarrhythmics."},"monitoring":"Serum magnesium level (target 3-4 mg/dL). GFR <30 mL/min or oliguria: no continuous infusion; a bolus only with these precautions: check level, knee reflexes and urine output first, and have IV calcium ready."},"summary":"IV Mg 2-4g — blocks slow Ca channels with minimal toxicity; augments other antiarrhythmics; no infusion if GFR <30"}'::jsonb
WHERE id = 'afib-refractory-mg' AND tree_id = 'afib-rvr';

-- Node: afib-refractory-reassess (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":4,"title":"Post-Intervention Reassessment","body":"Is the rate now controlled after second-line intervention?","options":[{"label":"Yes — Rate controlled","description":"Heart rate at target, symptoms improved","next":"afib-oral-ef"},{"label":"No — Still refractory","description":"Consider combining agents or rhythm control if not yet attempted","next":"afib-refractory","urgency":"urgent"},{"label":"No, and EF 40% or lower","description":"Low-EF options, including cardioversion. No diltiazem or verapamil.","next":"afib-hfref-refractory","urgency":"urgent"}],"summary":"Reassess after second-line agent — if still refractory, combine agents or try rhythm control"}'::jsonb
WHERE id = 'afib-refractory-reassess' AND tree_id = 'afib-rvr';

COMMIT;