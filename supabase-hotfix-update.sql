-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-08
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: ps-rescue (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"result","module":4,"title":"Airway Rescue Sequence","body":"Stop procedure stimulation and restore ventilation.\n\nImmediate sequence:\n1. Reposition airway; jaw thrust\n2. Suction if needed\n3. Supplemental oxygen / BVM ventilation\n4. Oral or nasal airway if tolerated\n5. Laryngospasm: jaw thrust plus positive-pressure BVM/CPAP with 100% O2\n   - Persists despite positive pressure: succinylcholine 0.1 mg/kg IV (sub-intubating dose; has broken laryngospasm with spontaneous ventilation preserved), escalate toward 2 mg/kg if no response [5]\n   - Children needing full paralysis: succinylcholine IV 2 mg/kg (infants and small children) or 1 mg/kg (older children and adolescents) [6]\n   - No IV access: succinylcholine IM up to 3-4 mg/kg (max 150 mg) [6]\n   - Boxed warning: pediatric hyperkalemic rhabdomyolysis, cardiac arrest and death; reserve for emergency intubation or immediate airway securing [6]\n   - Be ready to ventilate and intubate. See [Laryngospasm Management](#/tree/awake-intubation/node/awake-laryngospasm)\n6. Intubate or call airway help if ventilation cannot be restored","citation":[1,2,3,5,6],"recommendation":"Ventilation is the endpoint. Escalate early if BVM ventilation is ineffective.","confidence":"definitive","summary":"Rescue airway/ventilation immediately and escalate if BVM fails.","safetyLevel":"critical"}'::jsonb
WHERE id = 'ps-rescue' AND tree_id = 'procedural-sedation';

-- Citations changed — DELETE and re-INSERT
DELETE FROM tree_citations WHERE tree_id = 'procedural-sedation';
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 1, 'Godwin SA, Burton JH, Gerardo CJ, et al. Clinical policy: procedural sedation and analgesia in the emergency department. Ann Emerg Med. 2014;63(2):247-258.e18.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 2, 'American College of Emergency Physicians. Unscheduled procedural sedation: patient care policy statement. ACEP Policy Statement.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 3, 'Green SM, Roback MG, Kennedy RM, Krauss B. Clinical practice guideline for emergency department ketamine dissociative sedation. Ann Emerg Med. 2011;57(5):449-461.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 4, 'Practice Guidelines for Moderate Procedural Sedation and Analgesia 2018: a report by the American Society of Anesthesiologists Task Force. Anesthesiology. 2018;128(3):437-479.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 5, 'Gavel G, Walker RWM. Laryngospasm in anaesthesia. Contin Educ Anaesth Crit Care Pain. 2014;14(2):47-51. doi:10.1093/bjaceaccp/mkt031');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('procedural-sedation', 6, 'Quelicin (succinylcholine chloride) injection, prescribing information, sections 2.3-2.4 and boxed warning. Hospira/Pfizer. DailyMed setid fb08161e-7711-406d-e7b3-ea4515c07983. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fb08161e-7711-406d-e7b3-ea4515c07983');

COMMIT;