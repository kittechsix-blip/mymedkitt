-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-29
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: large-ptx (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"result","module":4,"title":"Symptomatic PSP — Intervention","body":"**2024 ERS/EACTS/ESTS strong recommendation:** Needle aspiration is **preferred over chest tube** as the first invasive intervention for symptomatic PSP. [6]\n\n**Step 1 — Needle Aspiration:**\n• 16-18G angiocath or aspiration kit, 2nd ICS MCL\n• Aspirate up to 2.5 L; stop if resistance, cough, or 2.5 L reached\n• Reassess with CXR — if lung re-expanded: observe, then discharge with close follow-up\n• Success rate ~60-70% for PSP\n\n**Step 2 — Chest Drain (if aspiration fails or SSP):**\n• **Small-bore pigtail catheter (<14 Fr) preferred for PSP** (2010 BTS, retained in 2023)\n• Large-bore (>28 Fr) reserved for SSP with hemothorax, large air leak, or mechanical ventilation\n• Connect to underwater seal. No suction at first drainage; add low-pressure suction only if the lung fails to re-expand (BTS 2023) [9]\n\n**Ambulatory device (Heimlich/Atrium Pneumostat):** Increasingly favored for select PSP patients with good support and access to follow-up.\n\nSee [Chest Tube / Pneumothorax Management](#/tree/chest-tube) for tube thoracostomy procedure.\n\nNew cough or falling SpO2 after the lung is re-expanded: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)","citation":[1,6,9],"confidence":"recommended"}'::jsonb
WHERE id = 'large-ptx' AND tree_id = 'pneumothorax';

-- Citations changed — DELETE and re-INSERT
DELETE FROM tree_citations WHERE tree_id = 'pneumothorax';
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 1, 'American College of Emergency Physicians. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department with Suspected Pneumothorax. Ann Emerg Med. 2019;74(4):e41-e46. https://doi.org/10.1016/j.annemergmed.2019.07.015');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 2, 'Volpicelli G, Elbarbary M, Blaivas M, et al. International Evidence-Based Recommendations for Point-of-Care Lung Ultrasound. Intensive Care Med. 2012;38(4):577-91. https://doi.org/10.1007/s00134-012-2513-4');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 3, 'Lichtenstein DA, Mezière GA. Bedside Lung Ultrasound in the Critically Ill (BLUE) Protocol. Chest. 2008;134(1):117-25. https://doi.org/10.1378/chest.07-2800');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 4, 'Sistrom CL, Reiheld CT, Gay SB, et al. Accuracy of Transthoracic Sonography in Detection of Pneumothorax After Sonographically Guided Lung Biopsy. J Ultrasound Med. 2004;23(4):495-503. https://doi.org/10.7863/jum.2004.23.4.495');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 5, 'Dietrich CF, Mathis G, Blaivas M, et al. EFSUMB Guidelines and Recommendations on the Clinical Use of Lung Ultrasound. Ultraschall Med. 2012;33(1):32-9. https://doi.org/10.1055/s-0031-1286386');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 6, 'Mummadi SR, Lehmann KJ, Murray E, et al; ERS/EACTS/ESTS Task Force. ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax. Eur Respir J. 2024;63(5):2300797. https://doi.org/10.1183/13993003.00797-2023');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 7, 'NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 8, 'Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg. 2025;20(1):39. doi:10.1186/s13017-025-00613-7. PMID 40383767');
INSERT INTO tree_citations (tree_id, num, text) VALUES ('pneumothorax', 9, 'Asciak R, Bedawi EO, Bhatnagar R, et al. British Thoracic Society Clinical Statement on pleural procedures. Thorax. 2023;78(Suppl 3):s43-s68.');

COMMIT;