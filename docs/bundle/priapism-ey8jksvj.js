import"./shared-ak41wf4b.js";var b=[{text:"Ischemic priapism is urologic EMERGENCY - smooth muscle necrosis begins at 4-6 hours",nodeId:"priapism-ischemic-confirm"},{text:"Phenylephrine 200 mcg (2 mL of 100 mcg/mL) intracavernosal q5 min, max 5 doses total (NOT per side)",nodeId:"priapism-phenylephrine-dose"},{text:"Corporal aspiration + phenylephrine: 70-100% success rate - do NOT delay",nodeId:"priapism-phenylephrine-intro"},{text:"Dorsal penile nerve block: 10 mL total 1% lidocaine WITHOUT epinephrine (end-artery territory)",nodeId:"priapism-penile-block-intro"},{text:"Hold phenylephrine if SBP >160 or HR >110 - check BP/HR q5 min between injections",nodeId:"priapism-phenylephrine-dose"},{text:"Aspiration alone: only 36% success - proceed to phenylephrine if still rigid",nodeId:"priapism-aspiration-response"},{text:"Non-ischemic priapism is NOT emergency - 62% resolve spontaneously, observe or refer for embolization",nodeId:"priapism-nonischemic-info"},{text:"Delayed treatment >24h → 30-70% erectile dysfunction rate",nodeId:"priapism-ischemic-confirm"},{text:"SCD priapism <4h: try supportive care first - do NOT use RBC transfusion to treat priapism",nodeId:"priapism-scd-supportive"}],a=[{id:"priapism-start",type:"info",module:1,title:"Priapism: Overview",body:`Priapism = prolonged erection lasting > 4 hours, unrelated to sexual stimulation.

Two types:
• Ischemic (low-flow) — EMERGENCY. Most common. Veno-occlusive.
• Non-ischemic (high-flow) — NOT an emergency. Arterial. Usually post-trauma.

History to obtain:
• Duration of erection
• Pain level
• Trauma history (straddle injury, perineal blunt trauma)
• PDE5 inhibitor or intracavernosal injection (ICI) use
• Sickle cell disease
• Medications (antipsychotics, trazodone, anticoagulants)`,citation:[1,2,8],next:"priapism-differential",summary:"Erection >4h unrelated to stimulation — classify ischemic vs non-ischemic, assess SCD/medication history",skippable:!0},{id:"priapism-differential",type:"info",module:1,title:"Ischemic vs Non-Ischemic: Key Differences",body:`ISCHEMIC (Low-Flow)
• Painful, fully rigid
• No trauma history
• Dark blood on aspiration
• Compartment syndrome of the penis
• UROLOGIC EMERGENCY

NON-ISCHEMIC (High-Flow)
• Painless or mild discomfort
• Partially erect (not fully rigid)
• Trauma history (straddle injury, kick, fall)
• Bright red blood on aspiration
• Arterial fistula → unregulated inflow
• NOT an emergency

If unsure, corporal blood gas or Color Doppler ultrasound can help differentiate.`,citation:[1,2,10,11],next:"priapism-type",summary:"Ischemic: painful, rigid, dark blood, emergency; Non-ischemic: painless, partial, post-trauma, not emergency",skippable:!0},{id:"priapism-type",type:"question",module:1,title:"Classification",body:"Based on history and exam, which type of priapism is this?",options:[{label:"Ischemic (low-flow)",description:"Painful, fully rigid, no trauma, dark blood expected",next:"priapism-ischemic-confirm",urgency:"critical"},{label:"Non-ischemic (high-flow)",description:"Painless or mild discomfort, partially erect, post-traumatic",next:"priapism-nonischemic-info"},{label:"Uncertain — need blood gas",description:"Clinical picture unclear, aspirate for corporal blood gas",next:"priapism-bloodgas",urgency:"urgent"}],summary:"Classify ischemic vs non-ischemic based on pain, rigidity, trauma history, blood color"},{id:"priapism-bloodgas",type:"info",module:1,title:"Corporal Blood Gas Analysis",body:`Aspirate blood from corpus cavernosum and send for blood gas.

BLOOD COLOR
• Dark, deoxygenated = ischemic
• Bright red, oxygenated = non-ischemic

ISCHEMIC PATTERN
• pO₂ < 30 mmHg
• pCO₂ > 60 mmHg
• pH < 7.25

NON-ISCHEMIC PATTERN
• pO₂ > 90 mmHg
• pCO₂ < 40 mmHg
• pH 7.35–7.45

Note: Exact cutoffs are not standardized across studies, but the pattern of hypoxia + hypercarbia + acidosis reliably identifies ischemic priapism.

Color Doppler ultrasound is a complementary noninvasive option if available.`,citation:[1,2,9,10,11],next:"priapism-bloodgas-result",summary:"Ischemic: pO2 <30, pCO2 >60, pH <7.25, dark blood; Non-ischemic: pO2 >90, pH normal, bright red"},{id:"priapism-bloodgas-result",type:"question",module:1,title:"Blood Gas Result",body:"What does the corporal blood gas show?",options:[{label:"Ischemic pattern",description:"pO₂ < 30, pCO₂ > 60, pH < 7.25, dark blood",next:"priapism-ischemic-confirm",urgency:"critical"},{label:"Non-ischemic pattern",description:"pO₂ > 90, pCO₂ < 40, pH 7.35–7.45, bright red blood",next:"priapism-nonischemic-info"}],summary:"Interpret corporal blood gas pattern to definitively classify ischemic vs non-ischemic"},{id:"priapism-nonischemic-info",type:"info",module:1,title:"Non-Ischemic Priapism",body:`NOT a urologic emergency.

• Usually from perineal trauma → arterial fistula
• Partially tumescent, painless
• 62% resolve spontaneously
• No aspiration or phenylephrine needed
• ED risk much lower than ischemic type`,citation:[1,2,3,7],next:"priapism-nonischemic-result",summary:"Not an emergency — 62% resolve spontaneously, no aspiration or phenylephrine needed"},{id:"priapism-nonischemic-result",type:"result",module:1,title:"Non-Ischemic Priapism — Observation",body:`Non-ischemic priapism is not an emergency.

• Most cases resolve on their own
• If persistent: selective arterial embolization (85–100% success)
• Requires interventional radiology referral
• Erectile function preserved in 80–100% of cases`,recommendation:"Observation is first-line. If persistent or patient prefers intervention, refer to interventional radiology for selective arterial embolization. Urology follow-up within 1–2 weeks.",confidence:"recommended",citation:[1,2,7,11]},{id:"priapism-ischemic-confirm",type:"info",module:1,title:"Ischemic Priapism — Emergency",body:`UROLOGIC EMERGENCY.

• Ischemic priapism = compartment syndrome of the penis
• Smooth muscle necrosis begins at 4–6 hours
• Delayed treatment > 24 hours → 30–70% erectile dysfunction
• Time-sensitive: proceed to assess duration and etiology now`,citation:[1,2,8],next:"priapism-sickle-check",summary:"Compartment syndrome of the penis — smooth muscle necrosis begins at 4-6h, ED at 30-70% if >24h",safetyLevel:"critical"},{id:"priapism-sickle-check",type:"question",module:2,title:"Sickle Cell Disease?",body:`Does this patient have sickle cell disease (SCD)?

• ~40% of males with SCD experience priapism
• SCD priapism has specific initial management steps`,citation:[1,6],options:[{label:"Yes — Sickle cell disease",description:"Known HbSS, HbSC, or sickle-beta thalassemia",next:"priapism-scd-duration",urgency:"urgent"},{label:"No — Not sickle cell",description:"No sickle cell disease",next:"priapism-duration"}],summary:"40% of males with SCD experience priapism — SCD has specific initial management steps"},{id:"priapism-scd-duration",type:"question",module:2,title:"SCD Priapism — Duration",body:`How long has the erection been present?

• < 4 hours: supportive measures may help
• ≥ 4 hours: requires emergent procedural intervention`,citation:[1,6],options:[{label:"< 4 hours",description:"Erection less than 4 hours",next:"priapism-scd-supportive"},{label:"≥ 4 hours",description:"Erection 4 hours or longer",next:"priapism-scd-emergent",urgency:"critical"}],summary:"SCD <4h: try supportive measures first; >=4h: emergent procedural intervention required"},{id:"priapism-scd-supportive",type:"info",module:2,title:"SCD Priapism < 4hr — Supportive Care",body:`Try supportive measures first:

• IV hydration (NS bolus)
• Analgesia (ketorolac, opioids PRN)
• Warm shower or warm packs
• Supplemental O₂

⚠️ Do NOT use RBC transfusion to treat priapism in SCD patients.

Monitor for resolution. If no improvement, proceed to aspiration.`,citation:[1,6],next:"priapism-scd-supportive-response",summary:"IV hydration, analgesia, warm packs, O2 — do NOT use RBC transfusion to treat priapism in SCD",safetyLevel:"warning"},{id:"priapism-scd-supportive-response",type:"question",module:2,title:"SCD Supportive Care Response",body:"Did supportive measures produce detumescence (complete resolution of rigidity)?",options:[{label:"Yes — Resolved",description:"Erection resolving with supportive care",next:"priapism-scd-resolved"},{label:"No — Persistent or now ≥ 4hr",description:"No improvement, or duration now ≥ 4 hours",next:"priapism-scd-emergent",urgency:"critical"}],summary:"Assess if supportive measures produced complete detumescence — if persistent, proceed to aspiration"},{id:"priapism-scd-resolved",type:"result",module:2,title:"SCD Priapism — Resolved",body:`Priapism resolved with supportive care.

• Hematology follow-up for recurrence prevention
• Options: hydroxyurea, GnRH agonists, PDE5i prophylaxis

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Discharge with hematology follow-up. Discuss recurrence prevention. Return immediately for any erection lasting > 4 hours.",confidence:"definitive",citation:[1,6]},{id:"priapism-scd-emergent",type:"info",module:2,title:"SCD Priapism ≥ 4hr — Emergent",body:`SCD priapism ≥ 4 hours requires the same procedural treatment as non-SCD ischemic priapism.

• Continue IV hydration and analgesia
• Hematology consult for crisis management
• Do NOT use RBC transfusion to treat priapism
• Proceed to penile block for anesthesia`,citation:[1,6],next:"priapism-penile-block-intro",summary:"SCD >=4h: same treatment as non-SCD ischemic — continue hydration, hematology consult, proceed to block",safetyLevel:"warning"},{id:"priapism-duration",type:"question",module:2,title:"Ischemic Priapism — Duration",body:"How long has the erection been present? Duration drives treatment urgency and prognosis.",citation:[1,2],options:[{label:"Post-ICI, < 4 hours",description:"After intracavernosal injection (alprostadil, papaverine, etc.)",next:"priapism-post-ici"},{label:"4–36 hours",description:"Standard ischemic priapism window",next:"priapism-penile-block-intro",urgency:"urgent"},{label:"> 36–48 hours",description:"Prolonged ischemic priapism, high risk of necrosis",next:"priapism-prolonged",urgency:"critical"}],summary:"Duration drives urgency — post-ICI may try conservative, 4-36h = penile block, >36h = surgical likely"},{id:"priapism-post-ici",type:"info",module:2,title:"Post-ICI Prolonged Erection (< 4hr)",body:`Post-intracavernosal injection priapism.

Conservative measures (try briefly, < 30–60 min):
• Ice packs
• Attempt ejaculation
• Exercise (walking, climbing stairs)

⚠️ Do NOT let conservative measures delay treatment.
If fully rigid and painful, proceed directly to phenylephrine.`,citation:[1,4,5],next:"priapism-post-ici-response",summary:"Try ice packs, ejaculation, exercise briefly (<30-60 min) — do not delay if fully rigid and painful"},{id:"priapism-post-ici-response",type:"question",module:2,title:"Post-ICI Response",body:"Did conservative measures produce detumescence?",options:[{label:"Yes — Resolving",description:"Erection subsiding",next:"priapism-post-ici-resolved"},{label:"No — Persistent or now ≥ 4hr",description:"No improvement, proceed to procedural intervention",next:"priapism-penile-block-intro",urgency:"urgent"}],summary:"Assess if conservative measures produced detumescence — if not, proceed to phenylephrine"},{id:"priapism-post-ici-resolved",type:"result",module:2,title:"Post-ICI Priapism — Resolved",body:`Prolonged erection resolved with conservative measures.

• Observe 30–60 min to confirm sustained resolution
• Adjust ICI dose on follow-up with urology

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Observe 30–60 minutes. Discharge with urology follow-up to adjust ICI dose. Return immediately for any erection > 4 hours.",confidence:"definitive",citation:[1,5]},{id:"priapism-prolonged",type:"info",module:2,title:"Prolonged Ischemic Priapism (> 36–48hr)",body:`Duration > 36–48 hours:

• Smooth muscle necrosis likely advanced
• Aspiration + phenylephrine less likely to succeed
• Still attempt aspiration + phenylephrine first
• If unsuccessful: immediate surgical consultation
• AUA/SMSNA recommends early penile prosthesis over delayed placement

Proceed to penile block.`,citation:[1,7,8],next:"priapism-penile-block-intro",summary:">36-48h: smooth muscle necrosis advanced — still attempt aspiration/phenylephrine, early prosthesis if failed",safetyLevel:"critical"},{id:"priapism-penile-block-intro",type:"info",module:3,title:"Dorsal Penile Nerve Block — Overview",body:`Adequate anesthesia is essential before aspiration.

Dorsal penile nerve block provides excellent analgesia for corporal aspiration and irrigation.

Agent: 1% lidocaine WITHOUT epinephrine
• The penis is supplied by end-arteries
• NEVER use epinephrine — risk of ischemic necrosis

Dose: ~10 mL total (5 mL per side)`,citation:[1,9],summary:"10 mL total 1% lidocaine WITHOUT epinephrine — end-artery territory, NEVER use epi",safetyLevel:"critical",images:[{src:"images/priapism/penile-block.png",alt:"Two panels: A, injection sites on the dorsum at the penile base; B, section through the penis labeling the dorsal nerves, vessels, Buck's fascia, corpora and urethra",caption:"Dorsal penile nerve block: injection sites at the base at about 10 and 2 o'clock (A) and a section through the penis (B); place the anesthetic under Buck fascia, lateral to the dorsal midline."}],next:"priapism-penile-block-technique"},{id:"priapism-penile-block-technique",type:"info",module:3,title:"Dorsal Penile Nerve Block — Technique",body:`PROCEDURE

1. Clean the base of the penis with antiseptic
2. Identify the **10 o'clock** and **2 o'clock** positions at the penile base
3. Insert a **27-gauge needle** at the **10 o'clock** position
4. Advance under Buck's fascia (feel a slight pop)
5. Aspirate to ensure you're not in a vessel
6. Inject 5 mL of 1% lidocaine (no epi)
7. Repeat at the **2 o'clock** position with 5 mL

**You must pop through Buck's fascia to anesthetize the nerve.**

Total: 10 mL of 1% lidocaine without epinephrine

⚠️ Avoid the 12 o'clock midline (dorsal vein and deep dorsal artery)`,citation:[1,9],summary:"Inject at 10 and 2 o'clock positions under Buck's fascia — avoid 12 o'clock (dorsal vein) and 6 o'clock (urethra)",images:[{src:"images/priapism/cross-section.png",alt:"Atlas cross-section of the penis labeling the corpora cavernosa, cavernosal arteries, tunica albuginea, corpus spongiosum, urethra, Buck fascia and dorsal veins",caption:"Where to enter, on a cross-section with dorsal at the top: enter laterally at 2 or 10 o'clock; avoid 12 o'clock (dorsal neurovascular bundle) and 6 o'clock (ventral urethra). (Courtesy: Frank M. Corl, MS, Johns Hopkins Medical Institutions)"}],next:"priapism-penile-block-complete"},{id:"priapism-penile-block-complete",type:"info",module:3,title:"Penile Block — Confirm Anesthesia",body:`• Wait 5–10 minutes for full anesthetic effect
• Test with pinprick on penile shaft
• If inadequate, supplement with additional local at injection sites

When adequate anesthesia confirmed, proceed to corporal aspiration.`,citation:[1],next:"priapism-aspiration-intro",summary:"Wait 5-10 min for full effect, test with pinprick — supplement if inadequate",skippable:!0},{id:"priapism-aspiration-intro",type:"info",module:4,title:"Corporal Aspiration — Setup",body:`EQUIPMENT
• 18–21 gauge butterfly needle or angiocath
• Three-way stopcock
• 20–60 mL syringe (for aspiration)
• 10–20 mL syringe with normal saline (for irrigation)
• Sterile prep and drape

INJECTION SITE
• Lateral aspect of proximal penile shaft
• 2 o'clock or 10 o'clock position
• AVOID 12 o'clock (dorsal neurovascular bundle)
• AVOID 6 o'clock (urethra)

Single-side entry is sufficient — the two corpora communicate via the intercavernosal septum.`,citation:[1,2,5,9],summary:"18-21g butterfly at 2 or 10 o'clock — avoid 12 (dorsal NV bundle) and 6 (urethra), single side sufficient",images:[{src:"images/priapism/cross-section.png",alt:"Atlas cross-section of the penis labeling the corpora cavernosa, cavernosal arteries, tunica albuginea, corpus spongiosum, urethra, Buck fascia and dorsal veins",caption:"Penile cross-section: paired corpora cavernosa, corpus spongiosum with urethra (ventral), and the dorsal neurovascular bundle. Enter laterally at 2 or 10 o'clock. (Courtesy: Frank M. Corl, MS, Johns Hopkins Medical Institutions)"},{src:"images/priapism/aspiration-setup.jpg",alt:"Three-way stopcock connected to butterfly needle and syringes for priapism aspiration setup",caption:"Aspiration setup: Three-way stopcock, butterfly needle, aspiration syringe, and saline irrigation syringe. (Source: EmDocs.net)"}],next:"priapism-aspiration-technique"},{id:"priapism-aspiration-technique",type:"info",module:4,title:"Corporal Aspiration — Procedure",body:`PROCEDURE

1. Insert needle at 2 or 10 o'clock into corpus cavernosum
2. Aspirate dark, deoxygenated blood
3. Continue aspirating until blood turns bright red
   (bright red = fresh arterial inflow restored)
4. Typically 20–30 mL per aspiration cycle

TIP: Can send initial aspirate for blood gas if type not yet confirmed.

IRRIGATION
5. After aspiration, irrigate with 20–30 mL normal saline
6. Re-aspirate
7. Repeat aspiration–irrigation cycles until aspirate is bright red

Irrigation clears clotted blood and metabolic waste, improving resolution rates.`,citation:[1,2,3,9],summary:"Aspirate until blood turns bright red, irrigate with NS 20-30 mL, repeat cycles to clear stagnant blood",images:[{src:"images/priapism/aspiration-procedure.png",alt:"Corporal aspiration procedure showing needle inserted into corpus cavernosum with three-way stopcock and syringe connected",caption:"Aspiration in progress: Needle in corpus cavernosum, stopcock connected, syringe aspirating blood. (Source: Mieczkowski JM et al., 2021)"}],next:"priapism-aspiration-response"},{id:"priapism-aspiration-response",type:"question",module:4,title:"Aspiration Response",body:`Did aspiration and irrigation produce detumescence?

• Aspiration + irrigation alone: ~36% success rate
• If not resolved, proceed to phenylephrine injection`,citation:[1,3],options:[{label:"Yes — Detumescence",description:"Penis becoming flaccid after aspiration/irrigation",next:"priapism-aspiration-success"},{label:"No — Still rigid",description:"Persistent rigidity, proceed to phenylephrine",next:"priapism-phenylephrine-intro",urgency:"urgent"}],summary:"Aspiration alone only 36% success — if still rigid, proceed to intracavernosal phenylephrine"},{id:"priapism-aspiration-success",type:"result",module:4,title:"Aspiration Successful",body:`Priapism resolved with aspiration and irrigation.

• Observe 30–60 min to confirm sustained resolution
• Urology follow-up in 1–2 days

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Observe 30–60 minutes to confirm sustained detumescence. Discharge with urology follow-up in 1–2 days. Return immediately for recurrence > 4 hours.",confidence:"definitive",citation:[1,3,9]},{id:"priapism-phenylephrine-intro",type:"info",module:5,title:"Intracavernosal Phenylephrine",body:`Phenylephrine = first-line sympathomimetic (AUA/SMSNA 2022).

Why phenylephrine?
• Pure alpha-1 agonist → no intrinsic inotropy, no increase in heart rate
• Causes smooth muscle contraction → venous outflow
• 74% success rate (vs 25% terbutaline)
• Combined with aspiration: 70–100% success

Onset: 1 minute | Duration: 10–20 minutes

Tap for mixing instructions:
• [Phenylephrine](#/drug/phenylephrine/priapism) — first-line
• [Epinephrine](#/drug/epinephrine/priapism) — alternative if no phenylephrine`,citation:[1,3,4,5],next:"priapism-phenylephrine-dose",summary:"Pure alpha-1 agonist — 74% success rate, combined with aspiration 70-100%, onset 1 min"},{id:"priapism-phenylephrine-dose",type:"info",module:5,title:"Phenylephrine — Dosing Protocol",body:`⚠️ The corpora cavernosa communicate freely — only ONE side needs to be injected.

PHENYLEPHRINE (first-line)
• 200 mcg (2 mL of 100 mcg/mL solution) per dose
• Inject into corpus cavernosum
• Every 5 minutes
• Up to 5 doses TOTAL (= 1 mg max)

EPINEPHRINE (alternative — if phenylephrine unavailable)
• 20 mcg (2 mL of 10 mcg/mL solution) per dose
• Inject into corpus cavernosum
• Every 5 minutes
• Up to 5 doses TOTAL (= 100 mcg max)

MONITORING
• Check BP and HR every 5 min between injections
• HOLD if SBP > 160 or HR > 110
• Contraindicated: uncontrolled HTN, MAO inhibitor use

PEDIATRIC / SCD: use lower dose (100 mcg phenylephrine per injection)`,citation:[1,4,5],next:"priapism-phenylephrine-inject",summary:"200 mcg q5 min x5 doses max (1mg total) — hold if SBP >160 or HR >110, monitor BP/HR between doses",safetyLevel:"critical"},{id:"priapism-phenylephrine-inject",type:"info",module:5,title:"Phenylephrine — Injection Technique",body:`TECHNIQUE

1. Inject 2 mL phenylephrine (200 mcg) through the same needle used for aspiration
2. Wait 5 minutes
3. Re-aspirate to remove additional stagnant blood
4. Assess for detumescence
5. If still rigid, repeat injection (up to 5 doses total)

Remember: Corpora cavernosa communicate freely.
Only one side needs injection. 5 doses = 5 doses TOTAL, not per side.

Alternating approach:
• Aspirate → Inject phenylephrine → Wait 5 min → Aspirate again → Reassess
• Continue cycling up to 5 doses`,citation:[1,5],next:"priapism-phenylephrine-response",summary:"Inject through aspiration needle, wait 5 min, re-aspirate, assess — 5 doses TOTAL not per side"},{id:"priapism-phenylephrine-response",type:"question",module:5,title:"Phenylephrine Response",body:`After phenylephrine injection(s), has detumescence occurred?

• May require up to 5 doses (every 5 min)
• Combined aspiration + phenylephrine: 70–100% success`,citation:[1,3,4],options:[{label:"Yes — Detumescence",description:"Resolution after phenylephrine",next:"priapism-phenylephrine-success"},{label:"No — Refractory after 1 hour",description:"Persistent rigidity despite max phenylephrine",next:"priapism-refractory",urgency:"critical"}],summary:"Assess after up to 5 doses — refractory after 1 hour requires surgical intervention"},{id:"priapism-phenylephrine-success",type:"result",module:5,title:"Phenylephrine Successful",body:`Priapism resolved with aspiration + phenylephrine.

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Observe 60 minutes. Monitor BP/HR. Discharge with urology follow-up in 1–2 days. Return immediately for recurrence > 4 hours.",confidence:"definitive",citation:[1,3,4,5],treatment:{firstLine:{drug:"Phenylephrine",dose:"200 mcg (2 mL of 100 mcg/mL solution)",route:"Intracavernosal injection",frequency:"Every 5 minutes",duration:"Up to 5 doses total (1 mg max)",notes:"Corpora communicate freely - only ONE side needs injection. Hold if SBP > 160 or HR > 110."},alternative:{drug:"Epinephrine",dose:"20 mcg (2 mL of 10 mcg/mL solution)",route:"Intracavernosal injection",frequency:"Every 5 minutes",duration:"Up to 5 doses total (100 mcg max)",notes:"Use only if phenylephrine unavailable. Higher cardiovascular risk than phenylephrine."},monitoring:"Check BP and HR every 5 minutes between injections. Hold if SBP > 160 or HR > 110. Contraindicated in uncontrolled HTN or MAO inhibitor use."}},{id:"priapism-refractory",type:"info",module:6,title:"Refractory Ischemic Priapism",body:`Failed aspiration, irrigation, and phenylephrine (1 hour max).

• This is refractory ischemic priapism
• Requires surgical intervention
• Duration of priapism determines surgical approach
• Urgent urology consultation required`,citation:[1,7],next:"priapism-refractory-duration",summary:"Failed medical management after 1 hour — requires surgical shunting or prosthesis based on duration"},{id:"priapism-refractory-duration",type:"question",module:6,title:"Refractory — Total Duration",body:"How long has the priapism been present in total? This determines the surgical strategy.",citation:[1,7],options:[{label:"< 36 hours total",description:"Still within window for shunting procedures",next:"priapism-shunting-info",urgency:"urgent"},{label:"≥ 36–48 hours total",description:"Prolonged duration, consider immediate prosthesis",next:"priapism-prosthesis-consider",urgency:"critical"}],summary:"Total duration determines surgical approach — <36h shunting, >=36-48h consider immediate prosthesis"},{id:"priapism-shunting-info",type:"info",module:7,title:"Surgical Shunting",body:`Shunting creates a pathway for blood to drain from the corpora cavernosa.

Two categories:
• DISTAL shunts — preferred first (less invasive, lower morbidity)
• PROXIMAL shunts — if distal fails (more invasive, higher complication rate)

Distal shunts connect corpus cavernosum to glans penis.
Proximal shunts connect to corpus spongiosum or saphenous vein.

Urology consultation required for all shunting procedures.`,citation:[1,7],next:"priapism-shunting-types",summary:"Distal shunts first (less invasive), proximal if distal fails — urology consultation required"},{id:"priapism-shunting-types",type:"question",module:7,title:"Shunt Selection",body:"Which shunt is being performed? Distal shunts are attempted first.",citation:[1,7],options:[{label:"Distal shunt",description:"Winter, Ebbehoj, Al-Ghorab, or T-shunt (corporoglanular)",next:"priapism-distal-shunt"},{label:"Proximal shunt",description:"Quackels or Grayhack (if distal shunt failed)",next:"priapism-proximal-shunt",urgency:"urgent"}],summary:"Select shunt type — distal (corporoglanular) attempted first, proximal only if distal fails"},{id:"priapism-distal-shunt",type:"info",module:7,title:"Distal Shunt Procedures",body:`WINTER (percutaneous)
• Tru-Cut biopsy needle through glans into distal corpora

EBBEHOJ (percutaneous)
• No. 11 scalpel blade through glans into corpora

AL-GHORAB (open)
• Open excision of distal tunica albuginea through glans incision

T-SHUNT (variation)
• No. 10 blade with 90-degree rotation

All create a fistula at the glans for blood to drain into the corpus spongiosum.`,citation:[1,7],next:"priapism-shunt-response",summary:"Winter (Tru-Cut), Ebbehoj (#11 blade), Al-Ghorab (open), T-shunt — fistula for drainage through glans"},{id:"priapism-proximal-shunt",type:"info",module:7,title:"Proximal Shunt Procedures",body:`QUACKELS
• Corporospongiosal shunt at penoscrotal junction

GRAYHACK
• Saphenous vein-to-corpus cavernosum anastomosis

⚠️ More invasive, higher complication rate.
Used only when distal shunts fail.`,citation:[1,7],next:"priapism-shunt-response",summary:"Quackels or Grayhack — more invasive, higher complications, only when distal shunts fail"},{id:"priapism-shunt-response",type:"question",module:7,title:"Post-Shunt Assessment",body:"Did surgical shunting produce detumescence?",options:[{label:"Yes — Detumescence",description:"Resolution after shunt procedure",next:"priapism-shunt-success"},{label:"No — Persistent",description:"Shunting failed to resolve priapism",next:"priapism-shunt-fail",urgency:"critical"}],summary:"Assess detumescence after surgical shunting — if persistent, consider proximal shunt or prosthesis"},{id:"priapism-shunt-success",type:"result",module:7,title:"Shunt Successful",body:`Priapism resolved with surgical shunting.

• Post-op monitoring per urology
• ED risk depends on duration of priapism before resolution
• Consider PDE5i trial at 4–6 weeks for erectile rehabilitation

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Post-op monitoring per urology. Follow-up within 48 hours. Counsel on erectile dysfunction risk (depends on duration). PDE5i trial at 4–6 weeks for rehabilitation.",confidence:"definitive",citation:[1,7]},{id:"priapism-shunt-fail",type:"result",module:7,title:"Shunting Failed",body:`Shunting has failed to produce detumescence.

Options:
• If distal shunt attempted → may try proximal shunt
• If both failed, or duration > 48hr with necrotic tissue:
  → Immediate penile prosthesis recommended (AUA/SMSNA 2022)

Early prosthesis (within days) has better outcomes than delayed placement:
• Easier implantation
• Less penile fibrosis
• Better length preservation
• Patient satisfaction 60–100%`,recommendation:"Urgent urology consultation for penile prosthesis implantation. Early implantation preferred over delayed. If proximal shunt not yet attempted, consider before prosthesis.",confidence:"recommended",citation:[1,7,8]},{id:"priapism-prosthesis-consider",type:"info",module:7,title:"Prolonged Priapism (> 36–48hr) — Prosthesis",body:`Duration > 36–48 hours with failed medical management:

• Smooth muscle necrosis likely advanced
• AUA/SMSNA 2022: consider immediate penile prosthesis
• Still attempt aspiration + phenylephrine first if not yet done
• If unsuccessful, do not delay surgical consultation

Early prosthesis placement (within days) has better outcomes:
• Easier implantation before fibrosis develops
• Better penile length preservation
• Patient satisfaction 60–100%`,citation:[1,7,8],next:"priapism-prosthesis-attempt",summary:">36-48h with failed medical management — early prosthesis preferred (better outcomes, less fibrosis)",safetyLevel:"warning"},{id:"priapism-prosthesis-attempt",type:"question",module:7,title:"Treatment Approach — Prolonged Priapism",body:"After attempting aspiration + phenylephrine, what is the plan?",citation:[1,7],options:[{label:"Detumescence achieved",description:"Aspiration + phenylephrine succeeded despite prolonged duration",next:"priapism-prolonged-resolved"},{label:"Shunting procedure",description:"Proceed to surgical shunt attempt",next:"priapism-shunting-info",urgency:"urgent"},{label:"Immediate penile prosthesis",description:"Urology recommends immediate prosthesis placement",next:"priapism-prosthesis-result",urgency:"critical"}],summary:"After attempting aspiration/phenylephrine — decide: resolved, shunt, or immediate prosthesis"},{id:"priapism-prolonged-resolved",type:"result",module:7,title:"Prolonged Priapism — Resolved",body:`Detumescence achieved despite prolonged duration.

• High risk of erectile dysfunction (30–70% at > 24hr duration)
• Urology follow-up within 48 hours
• Early erectile rehabilitation counseling
• PDE5i trial at 4–6 weeks

[Return Precautions](#/info/priapism-return-precautions)`,recommendation:"Observe. Urology follow-up within 48 hours. High probability of ED given prolonged duration. Early erectile rehabilitation counseling. PDE5i trial at 4–6 weeks.",confidence:"recommended",citation:[1,2,8],treatment:{firstLine:{drug:"Phenylephrine",dose:"200 mcg (2 mL of 100 mcg/mL solution)",route:"Intracavernosal injection",frequency:"Every 5 minutes",duration:"Up to 5 doses total (1 mg max)",notes:"Corpora communicate freely - only ONE side needs injection. Hold if SBP > 160 or HR > 110."},alternative:{drug:"Epinephrine",dose:"20 mcg (2 mL of 10 mcg/mL solution)",route:"Intracavernosal injection",frequency:"Every 5 minutes",duration:"Up to 5 doses total (100 mcg max)",notes:"Use only if phenylephrine unavailable. Higher cardiovascular risk than phenylephrine."},monitoring:"Check BP and HR every 5 minutes between injections. Hold if SBP > 160 or HR > 110. Contraindicated in uncontrolled HTN or MAO inhibitor use."}},{id:"priapism-prosthesis-result",type:"result",module:7,title:"Immediate Penile Prosthesis",body:`Immediate prosthesis implantation for refractory prolonged ischemic priapism.

AUA/SMSNA 2022: early placement preferred over delayed.

Benefits:
• Prevents penile shortening from fibrosis
• Restores erectile function
• Avoids difficult delayed implantation in scarred tissue
• Patient satisfaction 60–100%`,recommendation:"Urology proceeding with penile prosthesis implantation. Post-op care per urology team. This is the definitive treatment for refractory prolonged ischemic priapism.",confidence:"definitive",citation:[1,7,8]}],c=a.length,d=["Classification","Duration","Penile Block","Aspiration","Phenylephrine","Reassessment","Escalation"],e=[{num:1,text:"Bivalacqua TJ, Allen BK, Brock GB, et al. The Diagnosis and Management of Recurrent Ischemic Priapism, Priapism in Sickle Cell Patients, and Non-Ischemic Priapism: An AUA/SMSNA Guideline. J Urol. 2022;208(1):43-52."},{num:2,text:"Salonia A, Eardley I, Giuliano F, et al. European Association of Urology Guidelines on Priapism. Eur Urol. 2014;65(2):480-9."},{num:3,text:"Capogrosso P, Dimitropolous K, Russo GI, et al. Conservative and Medical Treatments of Non-Sickle Cell Disease-Related Ischemic Priapism: A Systematic Review by the EAU. Int J Impot Res. 2024;36(1):6-19."},{num:4,text:"Martin C, Cocchio C. Effect of Phenylephrine and Terbutaline on Ischemic Priapism: A Retrospective Review. Am J Emerg Med. 2016;34(2):222-4."},{num:5,text:"Graham BA, et al. An Overview of Emergency Pharmacotherapy for Priapism. Expert Opin Pharmacother. 2022;23(12):1371-1380."},{num:6,text:"Kavanagh PL, Fasipe TA, Wun T. Sickle Cell Disease: A Review. JAMA. 2022;328(1):57-68."},{num:7,text:"Milenkovic U, Cocci A, Veeratterapillay R, et al. Surgical and Minimally Invasive Treatment of Ischaemic and Non-Ischaemic Priapism: A Systematic Review. Int J Impot Res. 2024;36(1):36-49."},{num:8,text:"Pang KH, Alnajjar HM, Lal A, Muneer A. An Update on Mechanisms and Treatment Options for Priapism. Nat Rev Urol. 2025."},{num:9,text:"Burnett AL, Sharlip ID. Standard Operating Procedures for Priapism. J Sex Med. 2013;10(1):180-94."},{num:10,text:"Melman A, Serels S. Priapism. Int J Impot Res. 2000;12 Suppl 4:S133-9."},{num:11,text:"McHugh K, Gibbons RC. Point-of-Care Ultrasound Diagnosis of High Flow Priapism. J Emerg Med. 2022;62(2):207-209."}],f=["Ischemic priapism is a urologic EMERGENCY — equivalent to compartment syndrome. Smooth muscle necrosis begins at 4–6 hours.","Delayed treatment > 24 hours is associated with 30–70% erectile dysfunction rate.","Corporal blood gas distinguishes ischemic from non-ischemic when exam is unclear. Ischemic: pO₂ < 30, dark blood. Non-ischemic: pO₂ > 90, bright red.","Phenylephrine is the recommended first-line sympathomimetic (AUA/SMSNA 2022). Alpha-1 selective = lower cardiovascular risk than epinephrine.","Phenylephrine dosing: 200 mcg (2 mL of 100 mcg/mL) every 5 min, up to 5 doses total (1 mg max). Corpora communicate freely — only one side needs injection. Monitor BP/HR every 5 min. Hold if SBP > 160 or HR > 110.","Sickle cell priapism < 4hr: try supportive care first (IV fluids, analgesia). Do NOT use RBC transfusion to treat priapism.","Non-ischemic priapism is NOT an emergency. 62% resolve spontaneously. Selective arterial embolization for persistent cases.","For refractory priapism > 48hr, AUA/SMSNA recommends considering immediate penile prosthesis over delayed implantation.","NEVER use epinephrine with local anesthetic for penile block — end-artery territory, risk of ischemic necrosis.","Distal shunts preferred over proximal shunts — less invasive, lower morbidity, attempted first."];export{c as PRIAPISM_NODE_COUNT,a as PRIAPISM_NODES,d as PRIAPISM_MODULE_LABELS,b as PRIAPISM_CRITICAL_ACTIONS,f as PRIAPISM_CLINICAL_NOTES,e as PRIAPISM_CITATIONS};
