-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-27
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: acr-monitoring (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"info","module":5,"title":"Post-Reversal Monitoring","body":"**Warfarin (Coumadin):** INR at 30 min post-PCC, then 6h and 24h. Watch for INR rebound when PCC wears off (6-8h). Vitamin K prevents this.\n\n**Dabigatran (Pradaxa):** PTT (or TT) at baseline, 2-4h post-idarucizumab (Praxbind), q12h. Watch for drug rebound >12h (adipose redistribution). [3]\n\n**Xa inhibitors (Eliquis/Xarelto/Savaysa):** INR after PCC (Kcentra), then q6h. Anti-Xa level if available. Rebounding INR may indicate waning PCC. [5]\n\n**UFH:** PTT at 10-15 min, 2h (protamine ~2h duration), then q4h × 24h for heparin rebound.\n\n**LMWH (Lovenox):** Anti-Xa level at 10-15 min, 2h, then q4h × 24h. Don''t expect full anti-Xa normalization.\n\n**tPA (Activase):** Fibrinogen level + coag panel after treatment. Fibrinogen goal at least 150 mg/dL. [24] Repeat TEG if available.\n\n**Antiplatelets:** Clinical reassessment. PFA or TEG with platelet mapping if available.","citation":[1,3,5,16,24],"next":"acr-resume","summary":"Agent-specific monitoring intervals — watch for rebound (PCC wears off 6-8h, idarucizumab >12h adipose redistribution)"}'::jsonb
WHERE id = 'acr-monitoring' AND tree_id = 'anticoag-reversal';

COMMIT;