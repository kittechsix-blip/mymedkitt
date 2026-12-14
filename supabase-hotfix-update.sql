-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-14
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: anaph-diagnosis (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"question","module":1,"title":"Does This Meet Anaphylaxis Criteria?","body":"**WAO 2020 Diagnostic Criteria — either criterion:**\n\n**Criterion 1:** Skin/mucosal involvement (urticaria, flushing, angioedema) PLUS at least one of:\n• Respiratory compromise (dyspnea, wheeze, stridor, hypoxemia)\n• Hypotension or end-organ dysfunction (syncope, incontinence, collapse)\n• Severe GI symptoms (crampy abdominal pain, repetitive vomiting)\n\n**Criterion 2:** Acute onset of **hypotension OR bronchospasm OR laryngeal involvement** (stridor, voice change, odynophagia) after exposure to a **known or highly probable allergen** for that patient (minutes to several hours), **even without typical skin involvement**\n\n[Differential Diagnosis](#/info/anaph-ddx)\n\nRecurrent nighttime reactions? Ask about mammalian meat 2–6 hours earlier and tick bites. After stabilization, see [Alpha-gal Syndrome](#/tree/alpha-gal-syndrome). [14]\n\n**Onset timing:** IV medications <30 min, insect stings ~15 min, food minutes to hours. [1][3][9]\n\nFlushing during a vancomycin infusion? See [Vancomycin Infusion Reaction](#/info/vanc-infusion-reaction).","citation":[1,3,9,14],"options":[{"label":"Yes — Anaphylaxis criteria met","next":"anaph-source-control","urgency":"critical"},{"label":"Isolated urticaria / mild allergic reaction","next":"anaph-mild"},{"label":"Uncertain — monitor and reassess","next":"anaph-uncertain"}],"images":[{"src":"images/anaphylaxis/anaphylaxis-signs.png","alt":"Signs and symptoms of anaphylaxis body diagram","caption":"Anaphylaxis recognition: multi-system involvement required — skin (urticaria/angioedema) + respiratory or cardiovascular compromise (Wikimedia Commons, CC BY-SA 3.0)"}],"summary":"WAO criteria: skin+respiratory/CV/GI involvement, OR 2+ systems after known allergen exposure"}'::jsonb
WHERE id = 'anaph-diagnosis' AND tree_id = 'anaphylaxis';

-- Citations changed — DELETE and re-INSERT
DELETE FROM tree_citations WHERE tree_id = 'anaphylaxis';
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 1, 'Farkas J. Anaphylaxis. Internet Book of Critical Care (IBCC). September 15, 2025.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 2, 'Nunez J, Santillanes G. Anaphylaxis in Pediatric Patients: Early Recognition and Treatment Are Critical for Best Outcomes. Pediatric Emergency Medicine Practice (EB Medicine). 2019;16(6):1-24.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 3, 'Singer E, Zodda D. Allergy and Anaphylaxis: Principles of Acute Emergency Management. Emergency Medicine Practice (EB Medicine). 2015;17(8):1-24.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 4, 'Farkas J. PulmCrit — How to use IV epinephrine for anaphylaxis. EMCrit/PulmCrit. August 26, 2019.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 5, 'Golden DBK, Wang J, et al. Anaphylaxis: A 2023 Practice Parameter Update. Ann Allergy Asthma Immunol. 2024;132(2):124-176.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 6, 'Dodd A, Hughes A, Sargant N, et al. Evidence update for the treatment of anaphylaxis. Resuscitation. 2021;163:86-96.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 7, 'McHugh K, Repanshek Z. Anaphylaxis: Emergency Department Treatment. Emerg Med Clin North Am. 2022;40(1):19-32.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 8, 'Gorham NP. Anaphylaxis: After the Emergency Department. Emerg Med Clin North Am. 2022;40(1):33-37.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 9, 'Long B, Gottlieb M. Emergency medicine updates: Anaphylaxis. Am J Emerg Med. 2021;49:35-39.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 10, 'Brown SGA, Blackman KE, Stenlake V, Heddle R. Insect sting anaphylaxis; prospective evaluation of treatment with intravenous adrenaline and volume resuscitation. Emerg Med J. 2004;21(2):149-154.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 11, 'Krishnaswamy G. Critical Care Management of the Patient With Anaphylaxis: A Concise Definitive Review. Crit Care Med. 2021;49(5):838-857.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 12, 'Pumphrey RS. Lessons for management of anaphylaxis from a study of fatal reactions. Clin Exp Allergy. 2000;30(8):1144-50.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 13, 'Jackson CA, et al. Retrospective comparison between 0.3 mg and 0.5 mg dosing of intramuscular epinephrine for anaphylaxis. Am J Emerg Med. Jan 2026. doi:10.1016/j.ajem.2025.10.020.');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('anaphylaxis', 14, 'CDC. Symptoms of Alpha-gal Syndrome. https://www.cdc.gov/alpha-gal-syndrome/signs-symptoms/index.html');

COMMIT;