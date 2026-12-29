import"./shared-qab3xfew.js";var a=[{text:"NEVER give haloperidol, prochlorperazine, metoclopramide, or promethazine — all block dopamine and worsen PD",nodeId:"pd-avoid-blockers"},{text:"Time-critical med: levodopa must be given within 30 minutes of scheduled dose to prevent off-state",nodeId:"pd-med-rec"},{text:"NMS-like syndrome (fever + rigidity + autonomic) after abrupt levodopa stop — restart levodopa, supportive care, dantrolene/bromocriptine if severe",nodeId:"pd-pdh"},{text:"Aspiration risk: head-of-bed up, NPO if dysphagia screen failed, swallow eval before any PO med",nodeId:"pd-aspiration"},{text:"Acceptable antiemetics: ondansetron, granisetron, trimethobenzamide. Acceptable antipsychotics: quetiapine, clozapine, pimavanserin",nodeId:"pd-safe-alternatives"},{text:"If NPO: use rotigotine patch 4-8 mg/24h OR apomorphine SC OR IV/NG levodopa via NG tube",nodeId:"pd-npo-bridge"},{text:"Sudden dose reduction or substitution increases fall, aspiration, and PDH risk — match home dose exactly",nodeId:"pd-med-rec"}],b=[{id:"pd-start",type:"info",module:1,title:"Parkinson Disease in the ED",body:`**Parkinson disease (PD)** patients in the ED have higher mortality, longer admissions, and 2-3x more complications than age-matched peers. The two biggest drivers are **medication errors** and **dopamine-blocker exposure**.

**The ED-critical rule:** PD is a **time-sensitive dopamine deficiency**. Every missed or delayed levodopa dose risks:
- Off-state with rigidity, akinesia, fall risk
- Parkinsonism-hyperpyrexia (PDH) — NMS-like syndrome from abrupt withdrawal
- Aspiration from dysphagia worsening
- Behavioral deterioration

**Three first moves in every PD ED visit:**
1. **Med rec the exact home regimen** including dose, drug, and timing
2. **Screen for dysphagia** before any PO
3. **Flag the chart** with PD-unsafe medications list

This consult walks the most common ED-relevant pathways: med reconciliation, off-state vs hyperpyrexic crisis, aspiration risk, dopamine-blocker avoidance, levodopa restart in the NPO patient, and disposition.`,citation:[1,2],next:"pd-med-rec",summary:"PD is time-sensitive dopamine deficiency. Med rec, dysphagia screen, and flag PD-unsafe drugs immediately."},{id:"pd-med-rec",type:"info",module:1,title:"Medication Reconciliation — Get It Right",body:`**The single most important ED action in PD is matching the home regimen exactly.** [1][2][3]

**What to capture (drug, dose, time, last dose taken):**
- **Levodopa/carbidopa** (Sinemet, Rytary, Duopa, Inbrija, **Vyalev/foscarbidopa-foslevodopa SC pump** — FDA approved Oct 2024): immediate-release vs CR vs extended-release vs inhaled vs continuous SC infusion
- **Dopamine agonists:** pramipexole, ropinirole, rotigotine patch, apomorphine
- **MAO-B inhibitors:** selegiline, rasagiline, safinamide
- **COMT inhibitors:** entacapone, opicapone, tolcapone
- **Amantadine** (immediate or ER for dyskinesia)
- **Anticholinergics:** trihexyphenidyl, benztropine (mostly older patients with tremor-predominant)

**Critical dosing detail:**
- Levodopa schedule is patient-specific (q3h, q4h, q5h, with/without food)
- Many patients take levodopa 30 minutes BEFORE meals (protein competes for absorption)
- "1 Sinemet" can mean 25/100, 25/250, or CR 50/200 — ALWAYS clarify the strength

**The 30-minute rule:**
If scheduled dose is missed by >30 minutes, expect off-state. Order levodopa as a stat medication, not a routine.

**Pharmacy verification:**
Call the patient pharmacy or use prescription history in the EMR — patient recall is unreliable in off-states.`,citation:[1,2,3],next:"pd-on-time-meds",summary:"Capture exact drug/dose/time/last dose. Levodopa is a stat medication on a strict schedule. Verify with pharmacy.",safetyLevel:"critical"},{id:"pd-on-time-meds",type:"info",module:1,title:"On-Time Medication Order Set",body:`**Build PD home meds into ED order set as STAT and SCHEDULED, not PRN.** [2][3]

**Order set template:**
\`\`\`
Levodopa/carbidopa [exact strength] PO STAT NOW
Levodopa/carbidopa [exact strength] PO Q[home interval] starting at [next home dose time]
Rotigotine patch [home dose] topical daily (if home med)
Selegiline/rasagiline [home dose] PO QAM (if home med)
Entacapone [home dose] PO with each levodopa (if home med)
Amantadine [home dose] PO BID (if home med)
\`\`\`

**If admission is anticipated:**
- Write inpatient orders to match exact home schedule
- Add nursing note: "DO NOT substitute levodopa formulations or change timing without neurology consult"
- Add allergy/intolerance flag for: haloperidol, metoclopramide, prochlorperazine, promethazine, droperidol

**EMR best practice:** many institutions now have a "PD-friendly" order set — use it if available.

**Get patient pharmacy involved early** — many ED pharmacies do not stock all levodopa formulations (especially Rytary, Inbrija, Duopa). Patient may need to use their own home supply with pharmacy verification.`,citation:[2,3],next:"pd-off-vs-crisis",summary:"Schedule levodopa as STAT + ongoing q-interval. Flag chart for PD-unsafe drugs. Verify formulation availability.",skippable:!0},{id:"pd-off-vs-crisis",type:"question",module:2,title:"Off-State or Hyperpyrexic Crisis?",body:`Two distinct PD emergencies share overlapping features. The distinction matters because management diverges.

**Off-state (common, expected, treatable):**
- Rigidity, bradykinesia, tremor return
- May have dystonia (especially morning off)
- Temperature normal
- No autonomic instability
- Mental status intact
- Triggered by missed dose, wearing-off, dose failure (e.g., high-protein meal blocked absorption)

**Parkinsonism-hyperpyrexia (PDH, rare, life-threatening):**
- NMS-like syndrome from abrupt dopamine withdrawal
- **Fever** (often >101°F)
- **Severe rigidity** (lead-pipe)
- **Autonomic instability** (BP swings, tachycardia, diaphoresis)
- **Altered mental status** (delirium → stupor)
- **CK elevated**, AKI risk
- Mortality up to 4%, with permanent sequelae in a further one-third of patients

**Trigger history:** abrupt levodopa stop, sudden dose reduction, switch to a different formulation, deep brain stimulator battery failure, or surgical NPO without bridge therapy.`,citation:[4,5],options:[{label:"Off-state only — afebrile, stable autonomics, alert",next:"pd-off-management"},{label:"Hyperpyrexic crisis (PDH) — fever + rigidity + autonomic instability + AMS",next:"pd-pdh"}],summary:"Off-state = missed dose, treat with levodopa. PDH = NMS-like withdrawal syndrome, requires aggressive supportive care."},{id:"pd-off-management",type:"info",module:2,title:"Off-State — Acute Rescue",body:`**First-line rescue (if able to swallow):** [4][6]
- **Inbrija (inhaled levodopa)** 84 mg (two 42 mg capsules) via inhaler, max 84 mg per OFF period. Only for patients already taking carbidopa/levodopa. Label efficacy endpoint is 30 minutes post-dose: reassess at 30 minutes. Not recommended in asthma, COPD or other chronic lung disease. Contraindicated with nonselective MAO inhibitors
- OR **levodopa/carbidopa ODT (Parcopa)** 25/100 mg — dissolves on tongue, useful with mild dysphagia
- OR **standard levodopa/carbidopa** 25/100 mg PO — onset 30-60 minutes

**If NPO or severe dysphagia:** [6]
- **Apomorphine SC** 2-6 mg (start low, titrate to effect, premedicate with trimethobenzamide or domperidone if available)
- OR **rotigotine 4-8 mg/24h patch** (bridge until oral resumes, onset 4-6 hours)
- OR **NG tube levodopa** (crush IR tablets — do NOT crush CR or sustained-release)

**Reassessment timing:**
- Inhaled levodopa: reassess at 10-20 minutes
- PO levodopa: reassess at 30-60 minutes
- Apomorphine: reassess at 10-20 minutes
- Rotigotine: bridge therapy, full effect at 24+ hours

**Resume home schedule** as soon as patient is able. Do NOT skip subsequent doses.

**Apomorphine cautions:** profound hypotension, severe nausea. Always give first dose under monitoring with antiemetic on board (use trimethobenzamide or ondansetron, NOT metoclopramide or prochlorperazine).`,citation:[4,6],next:"pd-aspiration",summary:"PO/inhaled levodopa first. NPO patients: apomorphine SC, rotigotine patch, or NG levodopa. Reassess in 30-60 min.",safetyLevel:"critical",treatment:{firstLine:{drug:"Inhaled levodopa (Inbrija)",dose:"84 mg",route:"Inhaled (oral inhaler)",frequency:"Once for rescue; may repeat per neurology",duration:"Single dose for ED rescue",notes:"Onset 10 minutes; ideal ED off-state rescue if patient can use inhaler."},secondLine:"Apomorphine SC 2-6 mg (start low). Premedicate with trimethobenzamide 300 mg PO or ondansetron 4-8 mg IV. NOT with metoclopramide/prochlorperazine. Monitor for hypotension.",monitoring:"Reassess motor function at 10-20 min (inhaled/apomorphine), 30-60 min (PO levodopa). Resume home schedule when able."}},{id:"pd-pdh",type:"info",module:2,title:"Parkinsonism-Hyperpyrexia (PDH) — NMS-Like Crisis",body:`**PDH is a neuro-emergency.** Mortality 4-25% without aggressive treatment. [4][5][7]

**Pathophysiology:** Abrupt central dopamine deficit produces a syndrome clinically indistinguishable from neuroleptic malignant syndrome (NMS).

**Diagnostic clues vs NMS:**
- PDH: PD patient with recent levodopa change/stop or DBS battery failure
- NMS: typically antipsychotic exposure (haloperidol, risperidone, others)
- Otherwise indistinguishable clinically

**Acute management (parallel tracks):** [4][5]

**Track 1 — Restore dopamine NOW:**
- **Resume home levodopa at full home dose** via NG tube (crush IR tablets, dissolve in water) if patient cannot swallow
- OR **rotigotine patch** dosed by LED conversion, US label max 8 mg/24h (adjunct only: plasma peak is typically 15-18 hours, so it is NOT a rapid rescue)
- OR **apomorphine SC** 2-6 mg q2-4h
- Do NOT wait for confirmatory labs — empiric dopamine replacement is first-line

**Track 2 — Supportive care:**
- **Aggressive cooling:** evaporative + ice packs to groin/axillae; target <38.5°C
- **IV fluids:** crystalloid 1-2 L bolus, then maintenance — protect kidneys from rhabdomyolysis
- **Monitor CK, BUN/Cr, K+, lactate, CBC, coags, LFTs** q6h
- **Treat rhabdo:** consider mannitol or bicarbonate if CK >5,000 or AKI
- **ICU admission** for severe cases

**Adjuncts for severe rigidity/hyperthermia:** [5][7]
- **Dantrolene 80 mg IV TID** (Japanese consensus, NMS/PHS standard) OR **1-2.5 mg/kg IV q6h** (max 10 mg/kg/24h) for acute refractory rigidity — direct muscle relaxant, adjunct only (does not treat the underlying dopamine deficit)
- **Bromocriptine 2.5 mg PO/NG q6h initially, titrate to 5-10 mg TID** (dopamine agonist) — newer agonists (pramipexole, ropinirole, rotigotine, apomorphine) are increasingly substituted
- **Benzodiazepines** for agitation (lorazepam 1-2 mg IV)

**Duration:** Continue dantrolene + bromocriptine for ~10 days after symptom resolution. Early withdrawal can cause rebound.

**Do NOT use:** haloperidol, droperidol, or any typical antipsychotic for agitation — these worsen PDH.

**Consult:** Neurology and ICU immediately.`,citation:[4,5,7],next:"pd-aspiration",summary:"PDH = NMS-like crisis from dopamine withdrawal. Restart levodopa NOW + dantrolene + bromocriptine + cooling + IVF + ICU.",safetyLevel:"critical",treatment:{firstLine:{drug:"Levodopa/carbidopa (IR) via NG tube",dose:"Resume home dose (do not under-dose)",route:"NG tube (crush IR tablets, dissolve in 30 mL water)",frequency:"Per home schedule (typically q4-6h)",duration:"Until oral resumed and crisis resolves",notes:"NEVER crush CR/ER/Rytary/Duopa. Alternates: rotigotine patch 8-12 mg/24h OR apomorphine SC 2-6 mg q2-4h."},secondLine:"Dantrolene 80 mg IV TID (or 1-2.5 mg/kg IV q6h for acute refractory rigidity, max 10 mg/kg/24h). Bromocriptine 2.5 mg PO/NG q6h, titrate to 5-10 mg TID. Continue ~10 days after resolution. Aggressive cooling, IVF, ICU admission.",monitoring:"CK, BUN/Cr, K+, lactate, CBC, LFTs, coags q6h. Continuous cardiac monitoring. Target temp <38.5°C. ICU admission."}},{id:"pd-aspiration",type:"info",module:3,title:"Aspiration Risk — Screen Before PO",body:`**Aspiration pneumonia is the leading cause of death in PD.** [1][8][9]

**Dysphagia prevalence:** up to 80% of PD patients, often silent (no cough or choking visible).

**Quick ED dysphagia screen (Yale Swallow Protocol):** [9]
1. Alert and able to follow commands?
2. No history of recent aspiration pneumonia?
3. Sit patient upright, give 3 oz water uninterrupted
4. PASS = drinks all 3 oz without stopping AND no coughing or choking during or immediately after = safe for PO
5. FAIL = NPO, swallow eval, NG or alternative route for meds

**Red flags for high aspiration risk:** [8]
- Wet/gurgly voice quality
- Drooling, pocketing food
- Coughing or throat-clearing with intake
- Recent weight loss
- Recurrent pneumonia
- Severe off-state (worsens dysphagia)
- Advanced PD (Hoehn-Yahr ≥3)

**HOB up to 30-45° minimum, 90° during meals.**

**If failed screen:**
- **NPO** until formal speech/swallow eval
- **NG tube** for crushed levodopa IR (NEVER crush CR/ER)
- **Rotigotine patch** as parallel coverage if any delay in NG
- **Aspiration precautions:** suction setup, HOB elevated, oral care q4h

**Treat presumed aspiration pneumonia** with ampicillin-sulbactam 3 g IV q6h OR ceftriaxone 2 g IV daily. Add metronidazole 500 mg IV q8h only if lung abscess or empyema is suspected (ATS/IDSA 2019 CAP guideline). Avoid agents that worsen PD (none common in this class).`,citation:[1,8,9],next:"pd-npo-bridge",summary:"Yale Swallow Protocol before PO. HOB 30-45° baseline, 90° for meals. NPO + NG/rotigotine if fail.",safetyLevel:"critical"},{id:"pd-npo-bridge",type:"info",module:3,title:"NPO Patient — Bridge Therapy",body:`**The "NPO PD patient" is at highest risk for off-state and PDH.** Bridge therapy is mandatory. [4][6]

**Bridge options (ranked by ED ease):**

**1. Rotigotine patch (Neupro)** — FIRST CHOICE for most ED NPO patients [6]
- Dose: convert total daily levodopa equivalent (LED) — see LED calculator
- Rough conversion: 1 mg rotigotine ≈ 30 mg levodopa
- Patches: 1, 2, 3, 4, 6, 8 mg/24h
- Onset: slow. About 3 hours before drug is detectable, peak typically 15-18 hours (range 4-27), steady state in 2-3 days. Cover the gap with apomorphine SC or NG levodopa
- Site: rotate q24h, apply to clean dry skin (upper arm, shoulder, abdomen, flank)
- Most ED-available, no GI tract needed

**2. Apomorphine SC** — for rapid rescue [6]
- 2-6 mg SC, may repeat q2-4h
- Premedicate with trimethobenzamide 300 mg PO/PR or ondansetron 4-8 mg IV
- Onset 10-20 minutes
- Reserve for severe off-state with hemodynamic stability (causes hypotension)

**3. NG tube levodopa** [4]
- Crush IR levodopa/carbidopa tablets ONLY (Sinemet 25/100 or 25/250)
- DO NOT crush CR, ER, Rytary, Duopa, or any sustained-release formulation
- Dissolve in 30 mL water, flush NG, follow with water flush
- Resume home schedule

**4. Inhaled levodopa (Inbrija)** [6]
- 84 mg inhaled — bypasses GI, useful if patient can use inhaler
- Rescue only, not maintenance

**5. Continuous IV levodopa** (off-label, ICU only, neuro consult)

**Rotigotine + apomorphine PRN is the most ED-friendly combo for the unstable NPO PD patient.**

Resume PO levodopa as soon as swallow safe — continue rotigotine for 12-24h overlap.`,citation:[4,6],next:"pd-avoid-blockers",summary:"NPO bridge: rotigotine patch first-choice (LED conversion), apomorphine SC for rescue, NG levodopa IR if NG placed.",safetyLevel:"critical"},{id:"pd-avoid-blockers",type:"info",module:4,title:"DO NOT GIVE — PD-Unsafe Medications",body:`**These medications cause acute parkinsonism, off-states, or PDH in PD patients. NEVER give without explicit neurology approval.** [1][2][10]

**ABSOLUTELY AVOID:**

**Antipsychotics (typical + most atypicals):**
- Haloperidol
- Droperidol
- Risperidone
- Olanzapine
- Ziprasidone
- Aripiprazole (partial agonist but still risky)

**Antiemetics (dopamine blockers):**
- Metoclopramide (Reglan)
- Prochlorperazine (Compazine)
- Promethazine (Phenergan)
- Droperidol

**Other dopamine blockers:**
- Methyldopa (BP)
- Reserpine (BP, rare)
- Tetrabenazine (chorea)

**Common ED triggers to flag:** [10]
- "Migraine cocktail" with metoclopramide or prochlorperazine
- Agitation orders defaulting to haloperidol
- Sedation defaulting to droperidol
- Vertigo defaulting to promethazine
- Nausea defaulting to prochlorperazine

**What happens if given:**
- Immediate worsening of rigidity, bradykinesia, freezing
- Risk of NMS or PDH if severe
- Can persist for days to weeks after exposure (especially long-acting depot forms)

**Document allergy/intolerance flags for all listed medications** in the chart.

**Pearl:** **Quetiapine, clozapine, and pimavanserin** are the only antipsychotics safe in PD (low/no D2 affinity). **Trimethobenzamide, ondansetron, and granisetron** are safe antiemetics.`,citation:[1,2,10],next:"pd-safe-alternatives",summary:"NEVER: haloperidol, metoclopramide, prochlorperazine, promethazine, risperidone, olanzapine. Flag chart with allergy/intolerance.",safetyLevel:"critical"},{id:"pd-safe-alternatives",type:"info",module:4,title:"PD-Safe Alternatives Cheat Sheet",body:`**Common ED scenarios and PD-safe substitutes:** [1][2][10]

**Nausea/vomiting:**
- **Ondansetron** 4-8 mg IV/PO q8h ✓
- **Granisetron** 1 mg IV/PO ✓
- **Trimethobenzamide** (Tigan) 300 mg PO or 200 mg IM q6-8h ✓
- **Domperidone** (if available, not US-licensed) ✓
- AVOID: metoclopramide, prochlorperazine, promethazine

**Psychosis/agitation:**
- **Quetiapine** 12.5-25 mg PO q6h PRN (start low) ✓
- **Clozapine** (specialist-managed, ANC monitoring required) ✓
- **Pimavanserin** (long onset, not for acute) ✓
- **Lorazepam** 0.5-1 mg PO/IV PRN agitation (use sparingly — fall risk) ✓
- AVOID: haloperidol, droperidol, risperidone, olanzapine, ziprasidone, aripiprazole

**Migraine cocktail:**
- **Sumatriptan** 6 mg SC or 100 mg PO ✓
- **Ketorolac** 30 mg IV/IM ✓
- **Acetaminophen** 1 g IV/PO ✓
- **Ondansetron** instead of metoclopramide/prochlorperazine ✓

**Sedation for procedures:**
- **Midazolam, fentanyl, ketamine, propofol, etomidate** all OK ✓
- **On an MAO-B inhibitor (rasagiline, selegiline, safinamide):** do NOT give meperidine, tramadol, methadone, dextromethorphan or cyclobenzaprine (contraindicated on the rasagiline label: serotonin syndrome, psychosis)
- Avoid prolonged droperidol or haloperidol-based regimens

**Sleep/anxiety:**
- **Lorazepam, melatonin, trazodone** OK ✓
- **Mirtazapine** OK ✓

**Hypertension:**
- **Labetalol, hydralazine, clevidipine, nicardipine** OK ✓
- AVOID: methyldopa, reserpine

**Vertigo:**
- **Meclizine** OK ✓
- AVOID: promethazine, prochlorperazine

**Pin this list to the chart.**`,citation:[1,2,10],next:"pd-levodopa-restart",summary:"Antiemetic = ondansetron/granisetron/trimethobenzamide. Antipsychotic = quetiapine/clozapine. Migraine = no metoclopramide/prochlorperazine.",skippable:!0},{id:"pd-levodopa-restart",type:"info",module:5,title:"Restarting Levodopa After NPO / Withdrawal",body:`**Three restart scenarios:** [4][6]

**Scenario A — Short NPO (<12 hours) without crisis:**
- Resume home schedule at next scheduled dose
- If late: give the missed dose now AND continue schedule
- No taper needed, no dose adjustment

**Scenario B — Prolonged NPO (>12-24 hours) or off-state:**
- Resume home dose immediately (do NOT under-dose)
- Consider rotigotine 24h overlap to ensure steady state
- Watch for transient nausea (often returns at restart, treat with ondansetron NOT metoclopramide)

**Scenario C — After PDH or severe withdrawal:**
- Restart at FULL HOME DOSE immediately (do NOT taper up)
- Add rotigotine 4-8 mg/24h patch as safety net for 48-72h
- Neurology consult before discharge

**Common mistakes to avoid:** [4]
- **Holding "until tomorrow"** — this triggers PDH
- **Substituting CR for IR or vice versa without dose conversion** — bioavailability differs
- **Adding a "low-dose start"** in a chronic patient — they need their tolerated dose, not a naive one
- **Switching to generic in an extended-release patient** — formulations are NOT bioequivalent

**Bioavailability pearls:** [6]
- Sinemet IR 25/100: 100% reference
- Sinemet CR: ~75% bioavailability — increase dose 20-30% if converting from IR
- Rytary (ER capsules): ~70% — specific conversion table required
- Duopa (intestinal gel): continuous infusion. If the infusion is interrupted for more than 2 hours (pump or tube failure), give oral or NG immediate-release carbidopa-levodopa per the patient's backup regimen. Never stop abruptly (hyperpyrexia and confusion risk)
- Inbrija (inhaled): rescue only, NOT a maintenance substitute

**Check inpatient pharmacy stock** before assuming a formulation will be available — many hospitals stock only IR.`,citation:[4,6],next:"pd-protein-timing",summary:"Resume home dose immediately, no taper, no substitution. Sinemet IR vs CR vs Rytary are NOT bioequivalent.",safetyLevel:"critical"},{id:"pd-protein-timing",type:"info",module:5,title:"Protein-Levodopa Timing Pearl",body:`**Large neutral amino acids (LNAAs) in dietary protein compete with levodopa for transport across the gut and blood-brain barrier.** [6][11]

**Clinical consequence:** Protein-rich meal within 30 minutes of levodopa can reduce effective brain dose by 30-50%, producing an unexpected off-state.

**Home dosing pattern most PD patients use:**
- Levodopa 30 minutes BEFORE meals
- OR 60-90 minutes AFTER meals
- Some patients shift dietary protein to evening only ("protein redistribution diet")

**ED implication:**
- If patient brought levodopa with breakfast tray and is suddenly off, ask about timing
- Order: "Levodopa 30 min BEFORE meals" as standard
- For NPO patients on enteral feeds: hold tube feed 30 min before and after levodopa dose, or use low-protein formula

**Iron supplements:** also bind levodopa — separate by 2+ hours.

**Carbidopa rationale:** carbidopa is a peripheral decarboxylase inhibitor that lets more L-dopa cross the BBB; it does not affect the LNAA competition issue.`,citation:[6,11],next:"pd-dispo-decision",summary:"Levodopa 30 min before OR 60+ min after protein meal. Iron supplements separate by 2h. Tube feeds: pause around dose.",skippable:!0},{id:"pd-dispo-decision",type:"question",module:6,title:"Disposition Decision",body:`Most PD patients with off-state alone go home. Hyperpyrexic crisis, aspiration pneumonia, and uncontrolled symptoms admit.

**Choose the closest match:**`,citation:[1,2],options:[{label:"Off-state resolved, returned to baseline, home meds on board",next:"pd-dispo-home"},{label:"Aspiration pneumonia, unable to PO, or moderate symptoms not controlled",next:"pd-dispo-admit"},{label:"PDH, severe rigidity with autonomic instability, or respiratory compromise",next:"pd-dispo-icu"}],summary:"Three buckets: home (off-state resolved), floor (aspiration/uncontrolled), ICU (PDH/respiratory/autonomic)."},{id:"pd-dispo-home",type:"info",module:6,title:"Discharge Home — Checklist",body:`**Safe discharge requires ALL of the following:** [1][2]

☐ Returned to baseline motor function (patient/family confirms)
☐ Tolerating PO including home medications
☐ Yale Swallow Protocol passed (or not previously failed)
☐ Home medication list confirmed and unchanged
☐ Caregiver/family understands which medications to AVOID
☐ Follow-up with neurology within 1-2 weeks
☐ Return precautions reviewed:
  - Fever + rigidity + confusion → ED (PDH)
  - Choking, recurrent aspiration → ED
  - Severe off-state not responsive to home rescue → ED
  - New psychotic symptoms or falls → urgent neurology

**Discharge prescription pearls:**
- Do NOT change levodopa formulation at discharge
- If new antiemetic needed: ondansetron, unless the patient uses apomorphine in any form. Ondansetron and granisetron are contraindicated with apomorphine (profound hypotension, loss of consciousness); use trimethobenzamide instead
- If new sleep aid: trazodone, melatonin, or lorazepam (NOT diphenhydramine in older adults)
- Hand patient a printed "PD-unsafe medication list" for future ED visits

**Caregiver education:** Provide a written list of medications to refuse if offered at future ED visits — haloperidol, metoclopramide, prochlorperazine, promethazine, droperidol.`,citation:[1,2],summary:"Discharge if baseline + PO tolerating + meds confirmed. Hand patient printed PD-unsafe drug list for future ED visits."},{id:"pd-dispo-admit",type:"info",module:6,title:"Admit — Floor or Step-Down",body:`**Admit for:** [1][2]
- Aspiration pneumonia
- Moderate off-state not resolving with rescue
- New dysphagia requiring formal swallow eval
- Falls with injury
- Functional decline at home with caregiver burnout

**Admission orders checklist:** [2][3]

☐ **Home med schedule reproduced EXACTLY** (drug, dose, time)
☐ Mark levodopa as **STAT and SCHEDULED**, not PRN
☐ NPO status with rotigotine patch bridge if dysphagia
☐ Allergy/intolerance: haloperidol, metoclopramide, prochlorperazine, promethazine, droperidol, risperidone, olanzapine
☐ Antiemetic: ondansetron only (NOT prochlorperazine, NOT metoclopramide)
☐ Antipsychotic if needed: quetiapine 12.5-25 mg PO q6h PRN
☐ Aspiration precautions: HOB 30-45°, NPO until swallow eval
☐ PT/OT consult for fall prevention
☐ Speech/swallow consult if dysphagia screen failed
☐ Neurology consult (especially for medication adjustments)
☐ Pharmacy consult for formulation verification
☐ DVT prophylaxis
☐ Skin care for rotigotine patch rotation

**Reassess motor function q4h** and document any off-states with timing relative to medication.`,citation:[1,2,3],summary:"Floor admit: exact home meds STAT+scheduled, allergy flags, ondansetron only, quetiapine only, swallow eval, neurology."},{id:"pd-dispo-icu",type:"info",module:6,title:"ICU Admission — PDH or Critical PD",body:`**ICU criteria:** [4][5][7]
- PDH (parkinsonism-hyperpyrexia syndrome)
- Severe autonomic instability
- Hypoventilation, hypercapnia, intubation
- Severe rhabdomyolysis (CK >10,000 or rising AKI)
- Severe aspiration pneumonia with septic shock
- Failure to oxygenate on the floor

**ICU-specific orders:** [5][7]

☐ **Continuous cardiac monitoring** (autonomic instability)
☐ **Foley** for I/O monitoring (rhabdo, AKI)
☐ **Aggressive IVF** (1-2 L bolus then maintenance)
☐ **Active cooling** if T >38.5°C (evaporative + ice packs)
☐ **NG tube** for levodopa if NPO
☐ **Rotigotine 8 mg/24h** patch in parallel to NG levodopa
☐ **Apomorphine SC** 2-6 mg q2-4h available as PRN rescue
☐ **Dantrolene 1-2.5 mg/kg IV q6h** if severe rigidity
☐ **Bromocriptine 2.5-5 mg PO/NG q8h** for severe PDH
☐ **CK, BUN/Cr, K+, lactate, CBC, LFTs, coags q6h** initially
☐ **Neurology consult immediately**
☐ **Avoid ALL dopamine blockers** — chart flagged
☐ **Sedation if needed:** propofol, dexmedetomidine, midazolam — NOT haloperidol, NOT droperidol

**Intubation considerations:**
- Rocuronium preferred for RSI. Avoid succinylcholine in PDH or rhabdomyolysis (hyperkalemic arrhythmia and arrest risk per label); in other PD patients use it only after confirming a normal K+
- Avoid prolonged droperidol-based sedation
- Propofol drip is preferred for ongoing sedation
- Dexmedetomidine is PD-friendly (see Dexmedetomidine consult)

**If DBS in place:** check device interrogation; battery failure can precipitate PDH.

**Mortality 4-25% for PDH.** Aggressive early intervention saves lives.`,citation:[4,5,7],summary:"ICU: continuous monitoring, aggressive IVF/cooling, restart levodopa via NG + rotigotine, dantrolene + bromocriptine for severe, neurology immediately.",safetyLevel:"critical"}],c=["Medication Reconciliation","Off-State vs Hyperpyrexic Crisis","Aspiration Risk Screening","Avoid Dopamine Blockers","Levodopa Restart & Bridge","Disposition"],d=20,e=[{num:1,text:"Aminoff MJ, Christine CW, Friedman JH, et al. Management of the hospitalized patient with Parkinson disease: current state of the field and need for guidelines. Parkinsonism Relat Disord. 2011;17(3):139-145. https://pubmed.ncbi.nlm.nih.gov/21159538/"},{num:2,text:"Gerlach OH, Winogrodzka A, Weber WE. Clinical problems in the hospitalized Parkinson's disease patient: systematic review. Mov Disord. 2011;26(2):197-208. https://pubmed.ncbi.nlm.nih.gov/21284037/"},{num:3,text:"Magdalinou KN, Martin A, Kessel B. Prescribing medications in Parkinson's disease (PD) patients during acute admissions to a District General Hospital. Parkinsonism Relat Disord. 2007;13(8):539-540. https://pubmed.ncbi.nlm.nih.gov/17347022/"},{num:4,text:"Newman EJ, Grosset DG, Kennedy PG. The parkinsonism-hyperpyrexia syndrome. Neurocrit Care. 2009;10(1):136-140. https://pubmed.ncbi.nlm.nih.gov/18712508/"},{num:5,text:"Mizuno Y, Takubo H, Mizuta E, Kuno S. Malignant syndrome in Parkinson's disease: concept and review of the literature. Parkinsonism Relat Disord. 2003;9 Suppl 1:S3-S9. https://pubmed.ncbi.nlm.nih.gov/12735909/"},{num:6,text:"Fox SH, Katzenschlager R, Lim SY, et al. International Parkinson and Movement Disorder Society evidence-based medicine review: update on treatments for the motor symptoms of Parkinson's disease. Mov Disord. 2018;33(8):1248-1266. https://pubmed.ncbi.nlm.nih.gov/29570866/"},{num:7,text:"Ikebe S, Harada T, Hashimoto T, et al. Prevention and treatment of malignant syndrome in Parkinson's disease: a consensus statement of the malignant syndrome research group. Parkinsonism Relat Disord. 2003;9 Suppl 1:S47-S49. https://pubmed.ncbi.nlm.nih.gov/12735915/"},{num:8,text:"Suttrup I, Warnecke T. Dysphagia in Parkinson's disease. Dysphagia. 2016;31(1):24-32. https://pubmed.ncbi.nlm.nih.gov/26590572/"},{num:9,text:"Suiter DM, Sloggy J, Leder SB. Validation of the Yale Swallow Protocol: a prospective double-blinded videofluoroscopic study. Dysphagia. 2014;29(2):199-203. https://pubmed.ncbi.nlm.nih.gov/24233810/"},{num:10,text:"Bohlega SA, Al-Foghom NB. Drug-induced Parkinson's disease: a clinical review. Neurosciences (Riyadh). 2013;18(3):215-221. https://pubmed.ncbi.nlm.nih.gov/23887211/"},{num:11,text:"Cereda E, Barichella M, Pedrolli C, Pezzoli G. Low-protein and protein-redistribution diets for Parkinson's disease patients with motor fluctuations: a systematic review. Mov Disord. 2010;25(13):2021-2034. https://pubmed.ncbi.nlm.nih.gov/20669318/"}];export{d as PARKINSON_ED_NODE_COUNT,b as PARKINSON_ED_NODES,c as PARKINSON_ED_MODULE_LABELS,a as PARKINSON_ED_CRITICAL_ACTIONS,e as PARKINSON_ED_CITATIONS};
