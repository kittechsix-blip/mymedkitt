-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-16
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: drug-packer-stuffer-start (4 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":1,"title":"Drug Packer/Stuffer • Adult","body":"[Steps Summary](#/info/drug-packer-stuffer-steps)\n\n**Definitions**\n• **Packer** • Numerous similar, deliberately wrapped packets. Large cumulative dose.\n• **Stuffer** • Usually fewer, poorly wrapped or loose drugs, hurried ingestion.\n• **Pusher** • Rectal or vaginal concealment.\n\n**Unclear or mixed exposure**\nUse the higher-risk pathway until quantity, route and packaging are clear. Monitor closely. Escalate immediately for toxicity or abdominal findings.\n\n**Ask privately**\n(professional interpreter; record who supplied each fact): route, timing, substances, quantity, damaged packets, co-ingestions, vomiting, stool passage, pain, prior GI surgery and coercion.\n\nUS Poison Control 1-800-222-1222.","citation":[1,2,3,4,5,6],"options":[{"label":"Toxic now","description":"Agitation, seizure, hyperthermia, arrhythmia or opioid toxidrome","next":"drug-packer-stuffer-tox","urgency":"critical"},{"label":"Packer","description":"Planned ingestion of wrapped packets, currently well","next":"dps-packer-ct","urgency":"urgent"},{"label":"Stuffer","description":"Hurried ingestion of loose or poorly wrapped drugs","next":"dps-stuffer","urgency":"urgent"},{"label":"Pusher","description":"Rectal or vaginal insertion","next":"dps-pusher","urgency":"urgent"},{"label":"Unclear or mixed exposure","description":"Use the higher-risk (packer) pathway","next":"dps-packer-ct","urgency":"urgent"},{"label":"Brought in by police or customs","description":"Consent, capacity and privacy","next":"dps-capacity"}],"calculatorLinks":[{"kind":"info","id":"drug-packer-stuffer-steps","label":"Steps summary"},{"kind":"tree","id":"unknown-ingestion-hub","label":"Unknown ingestion"}],"summary":"A toxic packer goes to surgery while you resuscitate; otherwise sort packer, stuffer or pusher.","safetyLevel":"critical"}'::jsonb
WHERE id = 'drug-packer-stuffer-start' AND tree_id = 'drug-packer-stuffer';

-- Node: drug-packer-stuffer-tox (6 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":2,"title":"Toxic now: call surgery, resuscitate","body":"**Known packer with seizure, hyperthermia or severe agitation?**\nCall emergency surgery, anesthesia and medical toxicology **now**. Treat as packet rupture while resuscitating. A soft abdomen cannot exclude leakage.\n\n• **Severe cocaine toxicity in a confirmed packer requires immediate operative removal.** If unavailable, activate emergency transfer with critical care transport now. Continue resuscitation during transfer.\n• NPO. Defer enteral decontamination in severe toxicity. Do not delay the OR for repeat imaging or a drug screen.\n\n**ABCs and monitoring**\nOxygen as indicated, suction and bag-mask ventilation ready. Establish IV access. Continuous ECG and SpO₂, waveform capnography for hypoventilation or sedation, serial BP, core temperature, glucose and mental status. Intubate for failing ventilation, loss of airway protection or refractory seizures.","citation":[1,2,3,4,5,7],"options":[{"label":"Stimulant","description":"Hot, agitated, hypertensive","next":"dps-stimulant","urgency":"critical"},{"label":"Opioid","description":"Slow or absent respirations","next":"dps-opioid","urgency":"critical"},{"label":"Mixed or uncertain syndrome","description":"Treat opioid hypoventilation and stimulant toxicity as present","next":"dps-mixed","urgency":"critical"}],"calculatorLinks":[{"kind":"info","id":"drug-packer-stuffer-stop","label":"Safety checks"}],"summary":"Immediate: surgery, anesthesia, medical toxicology, treat as packet rupture, NPO, defer enteral decontamination","safetyLevel":"critical"}'::jsonb
WHERE id = 'drug-packer-stuffer-tox' AND tree_id = 'drug-packer-stuffer';

-- NEW NODE: dps-mixed — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-stimulant — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-opioid — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-seizure — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-heat — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-cv — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-workup — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-packer-ct — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-stuffer — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-surgery — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-wbi — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-wbi-run — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-charcoal — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-pusher — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-capacity — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-refusal — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-nocapacity — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-forensic — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-privacy — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-setting — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-packer-clear — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-stuffer-obs — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-time — use generate-supabase-sql.mjs for full INSERT
-- NEW NODE: dps-resolved — use generate-supabase-sql.mjs for full INSERT
-- Node: drug-packer-stuffer-transfer (5 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"result","module":6,"title":"Before discharge or custody transfer","body":"• Exposure classified and required monitoring completed with toxicology input.\n• Sustained normal mentation, ventilation, temperature and vital signs. No concerning abdominal symptoms or complications.\n• Packer clearance documented if applicable. No unresolved retained-packet concern.\n• Capacity, safe receiving environment, observer, transport and access to emergency care confirmed.\n\nGive verbal instructions to the patient and direct handoff to receiving medical staff. Describe timing, remaining risks, reassessments, follow-up and access to EMS. Provide [naloxone](#/drug/naloxone/opioid toxicity) and observer training if opioid exposure is possible. An unmonitored cell is unsafe while monitoring is needed.\n\n**Immediate EMS return**\nFor sedation, slow breathing, agitation, sweating, fever, seizure, chest or abdominal pain, vomiting, distention, bleeding or collapse. Monitor for recurrent toxicity after apparent improvement.","citation":[1,2,5,6,19,20],"recommendation":"Confirm the disposition with toxicology and hand off directly to the receiving medical staff. This checklist cannot authorize discharge.","confidence":"recommended","calculatorLinks":[{"kind":"calculator","id":"packet-clearance","label":"Pre-transfer checklist"}],"summary":"Before release confirm classification, monitoring, clearance, capacity and safe receiving; give instructions and EMS return precautions."}'::jsonb
WHERE id = 'drug-packer-stuffer-transfer' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-kind
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-kind' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-kind0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-kind0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-kind1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-kind1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-kind2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-kind2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-kind3
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-kind3' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case3
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case3' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-case4
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-case4' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-tox0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-tox0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-tox1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-tox1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-tox2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-tox2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-complications
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-complications' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-imaging
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-imaging' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-atlas
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-atlas' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-removal
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-removal' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-wbi
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-wbi' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-wbi0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-wbi0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-wbi1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-wbi1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-wbi2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-wbi2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-wbi3
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-wbi3' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-tox-end
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-tox-end' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-capacity
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-capacity' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-capacity0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-capacity0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-capacity1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-capacity1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-capacity2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-capacity2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-capacity3
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-capacity3' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-privacy
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-privacy' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting0
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting0' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting1
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting1' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting2
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting2' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting3
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting3' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-setting4
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-setting4' AND tree_id = 'drug-packer-stuffer';

-- DELETED NODE: drug-packer-stuffer-time
DELETE FROM decision_nodes WHERE id = 'drug-packer-stuffer-time' AND tree_id = 'drug-packer-stuffer';

-- Module labels changed
UPDATE decision_trees SET module_labels = '["First Look","Toxicity Now","Confirm and Locate","Get Them Out","Consent and Custody","Disposition"]'::jsonb
WHERE id = 'drug-packer-stuffer';

-- Citations changed — DELETE and re-INSERT
DELETE FROM tree_citations WHERE tree_id = 'drug-packer-stuffer';
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 1, 'MSD Manual Professional · Body packing and stuffing https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/body-packing-and-body-stuffing');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 2, 'RCEM · Management of suspected internal drug trafficking, 2020 (UK clinical guidance) https://rcem.ac.uk/wp-content/uploads/2021/10/Management_of_Suspected_Internal_Drug_Trafficker_December_2020.pdf');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 3, 'ESGE · Foreign bodies and packet retrieval, recommendation 6 https://pubmed.ncbi.nlm.nih.gov/26862844/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 4, 'AHA · Life-threatening poisoning and resuscitation, 2025 https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 5, 'Utah Poison Control · Body stuffers only https://poisoncontrol.utah.edu/sites/g/files/zrelqx281/files/media/documents/2024/FF-BodyStuffers_042723_NEW.pdf');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 6, 'Chao et al. · US ED patients in custody, 2024 https://pmc.ncbi.nlm.nih.gov/articles/PMC10960077/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 7, 'Merck Manual · Cocaine toxicity https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/cocaine');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 8, 'DailyMed · Lorazepam injection, adult status https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4084fa74-9fd2-45ef-9d56-27bfa31d4e46');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 9, 'DailyMed · Naloxone injection https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21d20dff-6efe-481e-a5a0-9c80ded73ca9');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 10, 'CT with and without oral contrast in packers and stuffers https://pubmed.ncbi.nlm.nih.gov/26065361/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 11, 'Shahnazi et al. · Body Packing and Its Radiologic Manifestations, 2011 https://brieflands.com/journals/ijradiology/articles/75117');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 12, 'de Bakker et al. · Indications for surgery and operative techniques https://pmc.ncbi.nlm.nih.gov/articles/PMC3224221/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 13, 'AACT/EAPCCT · Whole-bowel irrigation position paper https://pubmed.ncbi.nlm.nih.gov/25511637/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 14, 'Austin Health · Whole bowel irrigation protocol, 2024 https://www.austin.org.au/Assets/Files/WBI%20Guideline%20V4%2012-2024.pdf');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 15, 'Management of Body Packers in the Emergency Department · Oil cathartics https://doi.org/10.1177/102490790501200203');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 16, 'ACEP · The four abilities of capacity https://www.acep.org/geriatrics/newsroom/newsroom-articles/dec2019/the-capacity-to-understand-capacity/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 17, 'AMA Code of Medical Ethics · Informed consent and emergencies https://code-medical-ethics.ama-assn.org/ethics-opinions/informed-consent');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 18, 'Moreira et al. · Cocaine stuffing observation study https://pubmed.ncbi.nlm.nih.gov/20825819/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 19, 'ACEP Toxicology Section · Asymptomatic adult opioid stuffers https://www.acep.org/toxicology/newsroom/Oct2020/passing-the-time-after-opioid-stuffing-in-asymptomatic-adults/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 20, 'Prospective residual packet study in 138 cocaine packers https://pubmed.ncbi.nlm.nih.gov/23508274/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 21, 'US poison-center analysis · Body stuffing outcomes, 2026 https://pubmed.ncbi.nlm.nih.gov/42720310/');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('drug-packer-stuffer', 23, 'ASAM/AAAP · Stimulant intoxication and agitation https://pmc.ncbi.nlm.nih.gov/articles/PMC11105801/');

COMMIT;