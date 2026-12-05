-- =====================================================================
-- MedKitt — Auto-generated UPDATE SQL for changed nodes
-- Generated: 2026-12-05
-- Review carefully, then paste into Supabase SQL Editor.
-- =====================================================================

BEGIN;

-- Node: trach-bleeding-massive (2 field(s) changed)
UPDATE decision_nodes SET data = '{"type":"info","module":5,"title":"Massive Trach Hemorrhage","body":"**MASSIVE HEMORRHAGE - TIF protocol:**\n\n**Step 1: Hyperinflate the cuff**\n- Inject 50 mL air into cuff (adult)\n- Creates tamponade against innominate artery\n- If uncuffed tube: replace with cuffed ETT\n\n**Step 2: If cuff hyperinflation fails - UTLEY MANEUVER**\n[See the Utley maneuver: picture and step-by-step](#/tree/tracheo-innominate-fistula/node/tif-utley-technique)\n- Insert finger into tracheostomy stoma\n- Apply digital compression of innominate artery against posterior sternum\n- Maintain pressure until OR\n\n**Step 3: Resuscitate**\n- Activate massive transfusion protocol\n- Reverse anticoagulation\n- Aggressive suctioning of blood\n\n**Definitive treatment:**\n- Emergency OR for median sternotomy\n- Innominate artery ligation and resection\n- Cardiothoracic surgery consultation STAT\n\n**Do NOT attempt interventional radiology - mortality too high.** [4][6][7][8]","citation":[4,6,7,8],"next":"trach-disposition-ent","images":[{"src":"images/tracheo-innominate-fistula/cuff-hyperinflation.svg","alt":"Tracheostomy cuff hyperinflated with 50 mL of air to tamponade the innominate artery","caption":"Step 1: hyperinflate the cuff to tamponade the innominate artery."},{"src":"images/tracheo-innominate-fistula/utley-maneuver.svg","alt":"Utley maneuver showing a finger inserted through the tracheostomy stoma compressing the innominate artery against the posterior sternum","caption":"Step 2 (Utley): finger through stoma compresses the innominate artery against the sternum."}],"summary":"Hyperinflate cuff 50mL, Utley maneuver if fails (finger compression against sternum), emergency sternotomy","safetyLevel":"critical"}'::jsonb
WHERE id = 'trach-bleeding-massive' AND tree_id = 'trach-emergency';

COMMIT;