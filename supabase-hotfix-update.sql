-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-09
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: hern-start (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":1,"title":"Brain Herniation — Recognition","body":"**Herniation = brain tissue displacement through rigid intracranial compartments.**\n\n**Immediately Concerning Signs:**\n\n| Finding | Significance |\n|---------|-------------|\n| 👁️ **Anisocoria** | CN III compression (uncal herniation) |\n| 💪 **Posturing** | Brainstem involvement |\n| 📉 **Declining GCS** | Progressing herniation |\n| 🫀 **Cushing triad** | Imminent/active herniation |\n\n**Cushing Triad (late, ominous):**\n1. Hypertension (often SBP >200)\n2. Bradycardia\n3. Irregular respirations\n\n⚠️ **Do NOT wait for CT** if clinical signs present — start treatment immediately! [1][2]\n\nRelated: [Head Trauma consult](#/tree/head-trauma)","citation":[1,2],"options":[{"label":"Clinical herniation signs","description":"Anisocoria, posturing, declining GCS, Cushing triad","next":"hern-emergency","urgency":"critical"},{"label":"CT shows mass effect","description":"Midline shift, hematoma, edema on imaging","next":"hern-imaging-findings"},{"label":"Review herniation types","description":"Understand the different syndromes","next":"hern-types"}],"calculatorLinks":[{"id":"hern-icp","label":"ICP Calc"}],"summary":"Anisocoria + altered consciousness = assume herniation — treat before CT","safetyLevel":"critical"}'::jsonb
WHERE id = 'hern-start' AND tree_id = 'brain-herniation';

-- Node: ct-start (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"info","module":1,"title":"CT Scan Decision Support","body":"[CT Decision Support Steps Summary](#/info/ct-steps-summary)\n\nCT imaging is used in **27 per 100 ED encounters** — nearly matching ECG usage. An estimated **103,000 new cancers annually** may be attributable to CT imaging in the U.S. [1,2]\n\nThis tool applies validated clinical decision rules to guide CT ordering. Each rule has been prospectively validated in large multicenter studies.\n\n[Radiation Dose Reference](#/info/ct-radiation-doses) · [Special Populations](#/info/ct-special-populations) · [Choosing Wisely](#/info/ct-choosing-wisely)\n\nRelated: [Head Trauma consult](#/tree/head-trauma)","citation":[1,2],"next":"ct-scenario","summary":"Evidence-based decision support for CT imaging — reduce unnecessary radiation and contrast exposure"}'::jsonb
WHERE id = 'ct-start' AND tree_id = 'ct-decision-support';

COMMIT;