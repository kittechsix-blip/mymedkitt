-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-28
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: afib-hfref-controlled (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":3,"title":"HFrEF Rate Control Assessment","body":"Is the ventricular rate now controlled?\n\nTarget heart rate in HFrEF:\n• <110 bpm is reasonable initial target\n• Titrate to symptom control — some patients tolerate higher rates\n• Avoid aggressive rate control that worsens cardiac output\n• If hypotensive, prioritize digoxin + amiodarone over beta-blockers","options":[{"label":"Yes — Rate controlled","description":"Heart rate at target, symptoms improved","next":"afib-oral-hfref"},{"label":"No — Rate still uncontrolled","description":"Heart rate remains above target despite first-line agent","next":"afib-hfref-refractory","urgency":"urgent"}],"summary":"Target HR<110 in HFrEF — avoid aggressive rate control that worsens cardiac output"}'::jsonb
WHERE id = 'afib-hfref-controlled' AND tree_id = 'afib-rvr';

-- Node: afib-rate-controlled (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":3,"title":"Rate Control Assessment","body":"Is the ventricular rate now controlled?\n\nTarget heart rate:\n• ICU / critically ill: <130 bpm may be reasonable\n• Outpatient / stable: <100–110 bpm (RACE II trial)\n• Titrate primarily to control symptoms rather than strict targets\n• Some patients may benefit from mild compensatory tachycardia — do not aggressively normalize if rate is due to underlying process","options":[{"label":"Yes — Rate controlled","description":"Heart rate at target, symptoms improved","next":"afib-oral-ef"},{"label":"No — Rate still uncontrolled","description":"Heart rate remains above target despite first-line agent","next":"afib-refractory","urgency":"urgent"}],"summary":"Target HR<110 for stable outpatients (RACE II); ICU may tolerate <130; titrate to symptoms not strict targets"}'::jsonb
WHERE id = 'afib-rate-controlled' AND tree_id = 'afib-rvr';

-- NEW NODE: afib-oral-ef — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: afib-oral-preserved — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: afib-oral-hfref — use generate-supabase-sql.mjs for full INSERT
-- Node: afib-refractory-reassess (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":4,"title":"Post-Intervention Reassessment","body":"Is the rate now controlled after second-line intervention?","options":[{"label":"Yes — Rate controlled","description":"Heart rate at target, symptoms improved","next":"afib-oral-ef"},{"label":"No — Still refractory","description":"Consider combining agents or rhythm control if not yet attempted","next":"afib-refractory","urgency":"urgent"}],"summary":"Reassess after second-line agent — if still refractory, combine agents or try rhythm control"}'::jsonb
WHERE id = 'afib-refractory-reassess' AND tree_id = 'afib-rvr';

-- Node: afib-disposition (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"result","module":6,"title":"A-Fib RVR — Disposition & Follow-Up","body":"DISPOSITION CONSIDERATIONS\n\n• Continue rate control agent that achieved control\n• Target resting HR <100–110 bpm for outpatient management\n• Assess heart rate response during exertion (ambulatory monitoring or brisk walk)\n• Ensure electrolytes are corrected (K⁺, Mg²⁺)\n• Address underlying precipitants\n• Cardiology follow-up for: new-onset AF, rhythm control consideration, AV node ablation candidacy\n• For patients with refractory symptoms despite optimal medical therapy, AV node ablation with permanent pacemaker may be considered\n• Rate controlled with IV drugs and no oral dose yet: [Oral Dose After IV Rate Control](#/node/afib-oral-ef)","citation":[1,2,3],"recommendation":"Disposition based on clinical stability and rate control achieved. Ensure anticoagulation addressed per [CHA₂DS₂-VASc](#/calculator/cha2ds2vasc). Arrange cardiology follow-up. Review [Discharge Instructions](#/info/afib-discharge) with patient before discharge.","confidence":"recommended"}'::jsonb
WHERE id = 'afib-disposition' AND tree_id = 'afib-rvr';

-- Citations changed — DELETE and re-INSERT
DELETE FROM tree_citations WHERE tree_id = 'afib-rvr';
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 1, 'Joglar JA, Chung MK, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. J Am Coll Cardiol. 2024;83(1):109-279.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 2, 'Wigginton JG, Agarwal S, et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines for CPR and ECC. Circulation. 2025;152(16_suppl_2):S538-S577.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 3, 'Ko D, Chung MK, et al. Atrial Fibrillation: A Review. JAMA. 2025;333(4):329-342.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 4, 'Prystowsky EN, Padanilam BJ, Fogel RI. Treatment of Atrial Fibrillation. JAMA. 2015;314(3):278-88.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 5, 'Panchal AR, Bartos JA, et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16_suppl_2):S366-S468.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 6, 'Michaud GF, Stevenson WG. Atrial Fibrillation. N Engl J Med. 2021;384(4):353-361.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 7, 'Bosch NA, Cimini J, Walkey AJ. Atrial Fibrillation in the ICU. Chest. 2018;154(6):1424-1434.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 8, 'Chyou JY, Barkoudah E, et al. Atrial Fibrillation Occurring During Acute Hospitalization: AHA Scientific Statement. Circulation. 2023;147(15):e676-e698.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 9, 'Long B, Brady WJ, Gottlieb M. Emergency Medicine Updates: Atrial Fibrillation with Rapid Ventricular Response. Am J Emerg Med. 2023;74:57-64.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 10, 'Wolfes J, Ellermann C, et al. Comparison of Latest ESC, ACC/AHA/ACCP/HRS, and CCS Guidelines on AF Management. JACC Clin Electrophysiol. 2025;11(4):836-849.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 11, 'Stiell IG, de Wit K, Scheuermeyer FX, et al. 2021 CAEP Acute Atrial Fibrillation/Flutter Best Practices Checklist. CJEM. https://pmc.ncbi.nlm.nih.gov/articles/PMC8423652/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 12, 'Diltiazem hydrochloride injection label (Hikma). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=734beeef-3968-4137-af2c-276e8a9317df');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 13, 'Diltiazem immediate-release tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14869f9e-6a66-4f75-b0fc-4d808b1ee85e');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 14, 'Metoprolol tartrate tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3ced6d8c-8a88-47dc-9f11-dddbd4c31609');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 15, 'Metoprolol succinate extended-release label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=26d22b60-4414-40e3-9157-5e67340a0106');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 16, 'Esmolol premixed injection label (WG Critical Care). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59ba978b-a393-421c-9a67-77e690249d88');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 17, 'Digoxin tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dba3b3f7-3ff2-4996-8653-b0e54a398bf9');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('afib-rvr', 18, 'Pharmacy Times. Diltiazem IV to Oral Dose Conversion Formula Remains a Medical Mystery. https://www.pharmacytimes.com/view/diltiazem-iv-to-oral-dose-conversion-formula-remains-a-medical-mystery');

-- Node: boxer-bite (1 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":1,"title":"Fight bite or open injury • act now","body":"• Ask privately about tooth contact.\n• Examine the wound in flexion and extension because the tendon and capsule move relative to skin.\n• Document tendon function.\n• Obtain films for fracture, tooth fragments and gas.\n• A normal film cannot exclude joint penetration.\n\n• Cover, elevate, keep NPO and call hand surgery immediately.\n• Irrigate contaminated bite wounds with saline per hand protocol.\n• Avoid blind probing or primary closure.\n• Update tetanus and assess blood-borne exposure.\n• Start antibiotics promptly per local open-fracture or human-bite protocol.\n• For a deep fight bite cover Eikenella, streptococci, staphylococci and anaerobes.\n• Arrange urgent surgical exploration for a suspected fight bite.\n• Discuss IV antibiotics with hand surgery.\n• Simple oral prophylaxis alone is inadequate for suspected deep involvement. [2][3]\n\n[Bite consult: human bite ↗](#/tree/mammalian-bite/node/mb-human)\n[IV antibiotic doses ↗](#/tree/mammalian-bite/node/mb-abx-treatment)","citation":[2,3],"options":[{"label":"Read the films","next":"boxer-films"}],"safetyLevel":"critical"}'::jsonb
WHERE id = 'boxer-bite' AND tree_id = 'boxers-fracture';

COMMIT;