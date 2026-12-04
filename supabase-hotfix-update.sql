-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-04
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: mcp-red-flag-check (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":2,"title":"Red Flag Assessment","body":"**Are ANY red flags present?**\n\n**Historical:**\n• Age >40 with first psychiatric symptoms\n• Acute onset (hours-days vs weeks-months)\n• No prior psychiatric history\n• Recent head trauma\n• Known medical illness (cancer, HIV, thyroid)\n• New medications or recent changes\n\n**Clinical:**\n• Visual hallucinations (vs auditory)\n• Fluctuating consciousness\n• Disorientation (time, place, person)\n• Abnormal vital signs\n• Focal neurologic findings\n• Signs of intoxication/withdrawal","citation":[1,2],"options":[{"label":"Yes — red flags present","description":"Needs organic workup","next":"mcp-delirium-vs-psychosis","urgency":"urgent"},{"label":"No — no red flags","description":"None of the listed findings, history unknown or unverified. A first psychiatric episode counts as a red flag: choose Yes.","next":"mcp-moderate-risk"}],"summary":"Red flags present (including a first psychiatric episode) = organic workup. No red flags, history unknown = moderate workup."}'::jsonb
WHERE id = 'mcp-red-flag-check' AND tree_id = 'medical-clearance-psych';

-- Node: mcp-moderate-risk (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"info","module":4,"title":"Moderate Risk Workup","body":"**No red flags, but psychiatric history unknown or unverified:**\n\n**Reasonable workup:**\n• Fingerstick glucose\n• CBC, BMP\n• Toxicology screen\n• UA (especially elderly)\n• TSH\n\n**Clinical judgment drives additional testing.**\nThis is an intermediate approach — not as extensive as delirium but more than minimal.","citation":[1],"next":"mcp-disposition","summary":"Moderate risk: glucose, CBC, BMP, tox, UA, TSH. Clinical judgment for more."}'::jsonb
WHERE id = 'mcp-moderate-risk' AND tree_id = 'medical-clearance-psych';

COMMIT;