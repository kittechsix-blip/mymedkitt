import"./shared-y27br542.js";var b=[{text:"FVC 20 mL/kg or less, hypoxemia/hypercapnia or cannot protect airway → intubate (NIF weaker than -40 cmH2O = ICU, high risk)",nodeId:"mg-airway"},{text:"STOP all anticholinesterase if uncertain myasthenic vs cholinergic crisis",nodeId:"mg-uncertain-crisis"},{text:"Atropine 0.5-1 mg IV for cholinergic crisis (SLUDGE/BBB symptoms)",nodeId:"mg-cholinergic-treatment"},{text:"IVIG or plasmapheresis for crisis - start immediately, do NOT delay",nodeId:"mg-ivig-plex"},{text:'Steroids can cause initial worsening - give with IVIG/PLEX "cover" in moderate-severe disease',nodeId:"mg-steroids"},{text:"Rocuronium 0.3-0.5 mg/kg (1/3 to 1/2 normal dose) if NMB needed - MG patients very sensitive; monitor with nerve stimulator, sugammadex ready",nodeId:"mg-airway"},{text:"Ice pack test: ptosis improvement of 2 mm or more supports ocular MG. Sensitivity varies widely (about 38-100%), so a negative test does NOT exclude MG",nodeId:"mg-diagnostics"},{text:"Avoid: aminoglycosides, FQs, beta-blockers, magnesium IV - all can precipitate crisis",nodeId:"mg-triggers"}],a=[{id:"mg-start",type:"info",module:1,title:"Myasthenia Gravis",body:`[MG Quick Reference](#/info/mg-summary) — recognition, crisis management, and treatment pathway.

**Myasthenia gravis (MG)** is an autoimmune disorder affecting the neuromuscular junction, caused by antibodies against acetylcholine receptors (AChR) or related proteins.

**Hallmark feature:** Fatigable weakness — worse with use, better with rest.

**Key patterns:**
• Ocular symptoms (ptosis, diplopia) present in **85% at onset**
• Bulbar involvement: dysarthria, dysphagia, facial weakness
• Limb weakness: proximal > distal
• Respiratory muscles can be involved — this is the emergency
• **Diurnal variation** — symptoms worsen throughout the day

**Critical distinction:** MG weakness fluctuates and improves with rest. GBS weakness is progressive and does not fluctuate.`,images:[{src:"images/myasthenia-gravis/mg-ptosis-diplopia.jpg",alt:"Patient with myasthenia gravis showing bilateral ptosis and strabismus attempting to look upward — classic fatigable ocular muscle weakness",caption:"Myasthenic crisis — bilateral ptosis and diplopia from fatigable ocular muscle weakness. Present in 85% at onset. Respiratory compromise (FVC 20 mL/kg or less, hypoxemia or hypercapnia, or inability to protect the airway) defines crisis requiring intubation. (CC BY-SA 3.0, James Heilman MD)"}],citation:[1,4],next:"mg-mgfa-class",summary:"Autoimmune NMJ disorder — fatigable weakness (worse with use, better with rest), 85% present with ocular symptoms first"},{id:"mg-mgfa-class",type:"info",module:1,title:"MGFA Classification",body:`[MGFA Classification Tool](#/info/mg-mgfa) — standardized severity grading.

**Myasthenia Gravis Foundation of America (MGFA) Classification:**

**Class I:** Ocular MG only
• Ptosis, diplopia
• No other muscle involvement

**Class II:** Mild generalized weakness
• IIa: Predominantly limb/axial
• IIb: Predominantly bulbar/respiratory

**Class III:** Moderate generalized weakness
• IIIa: Predominantly limb/axial
• IIIb: Predominantly bulbar/respiratory

**Class IV:** Severe generalized weakness
• IVa: Predominantly limb/axial
• IVb: Predominantly bulbar/respiratory

**Class V:** Intubation required
• With or without mechanical ventilation
• Defines **myasthenic crisis**

Higher classes correlate with crisis risk and need for aggressive immunotherapy.`,citation:[1],next:"mg-is-crisis",summary:"MGFA Class I-V: ocular → mild generalized → moderate → severe → intubation; higher class = higher crisis risk",skippable:!0},{id:"mg-is-crisis",type:"question",module:1,title:"Is This Crisis?",body:`Assess for signs of impending or active respiratory failure.

**Red flags for crisis:**
• Dyspnea at rest or with minimal exertion
• Orthopnea, inability to lie flat
• Use of accessory muscles
• Weak cough, difficulty clearing secretions
• Staccato speech (gasping between words)
• Severe bulbar weakness (aspiration risk)

**Objective measures:**
• FVC 20 mL/kg or less = intubation threshold (EAN/PNS 2023 [9])
• NIF weaker than -40 cmH2O = high risk, ICU (EAN/PNS 2023 [9]; Lawn 2001 used -30 [10])
• SpO2 declining despite supplemental O2

[FVC/NIF Monitoring Tool](#/info/mg-fvc-nif) — respiratory parameter tracking.`,citation:[2,9,10],options:[{label:"Respiratory compromise — crisis",description:"FVC 20 mL/kg or less, FVC fall of 50% in under 24 h, cannot protect airway, hypoxemia/hypercapnia, or respiratory distress",next:"mg-crisis",urgency:"critical"},{label:"Worsening but stable respiratory status",description:"Symptomatic but FVC above 20 mL/kg, no rapid fall, airway protected, NIF stronger than -40",next:"mg-crisis-vs-cholinergic",urgency:"urgent"},{label:"Stable MG — no respiratory concerns",description:"Ocular symptoms, mild weakness, or known stable disease",next:"mg-diagnostics"}],summary:"Assess for crisis: FVC 20 mL/kg or less, NIF weaker than -40, staccato speech, severe bulbar weakness",safetyLevel:"critical"},{id:"mg-crisis",type:"info",module:2,title:"Myasthenic Crisis",body:`**Myasthenic crisis** = respiratory failure requiring mechanical ventilation in a patient with MG.

**Epidemiology:**
• **15-20%** of MG patients will experience crisis
• Modern mortality: **4-8%** (down from 40% historically)
• Mean ICU stay: 2 weeks

**Common triggers:**
• Infection (most common — 40%)
• Surgery (especially thymectomy)
• Medication changes (starting/stopping immunotherapy)
• Non-compliance with pyridostigmine or immunosuppressants
• Pregnancy/postpartum
• Offending medications (see Drug Triggers module)

**Key differences from GBS:**
• MG: fluctuating weakness, history of MG, may respond to pyridostigmine
• GBS: progressive ascending weakness, sensory symptoms, no fluctuation

**Immediate actions:**
• Airway assessment — intubation threshold is LOW
• Serial FVC/NIF measurements q2-4h
• ICU admission
• Identify and treat trigger`,citation:[2,3],next:"mg-crisis-vs-cholinergic",summary:"15-20% of MG patients will crisis — infection is most common trigger (40%); modern mortality 4-8%; low intubation threshold"},{id:"mg-crisis-vs-cholinergic",type:"question",module:3,title:"Myasthenic or Cholinergic Crisis?",body:`[Crisis Differentiator Tool](#/info/mg-crisis) — side-by-side comparison.

**This distinction is CRITICAL** — treatment is opposite.

**Myasthenic crisis:** Worsening MG from disease
• DRY — no excessive secretions
• Pupils normal (MG spares the pupils; abnormal pupils suggest another diagnosis)
• No fasciculations
• Weakness improves with more anticholinesterase

**Cholinergic crisis:** EXCESS pyridostigmine (overdose)
• WET — **SLUDGE/BBB** symptoms
• Miosis (constricted pupils)
• Fasciculations present
• Weakness WORSENS with more anticholinesterase

**SLUDGE/BBB:**
**S**alivation, **L**acrimation, **U**rination, **D**efecation, **GI** cramping, **E**mesis
**B**radycardia, **B**ronchorrhea, **B**ronchospasm

**If in doubt:** STOP all anticholinesterase medications, support airway, give atropine for secretions.`,citation:[2,3],options:[{label:"Myasthenic crisis — DRY, no SLUDGE",description:"Weakness without cholinergic signs",next:"mg-treatment-acute",urgency:"critical"},{label:"Cholinergic crisis — WET, SLUDGE symptoms",description:"Excessive secretions, miosis, fasciculations",next:"mg-cholinergic-treatment",urgency:"critical"},{label:"Uncertain — cannot differentiate",description:"Mixed features or unclear presentation",next:"mg-uncertain-crisis",urgency:"critical"}],summary:"CRITICAL distinction: myasthenic (DRY, mydriasis) vs cholinergic (WET, SLUDGE/BBB, miosis) — treatment is OPPOSITE",safetyLevel:"critical"},{id:"mg-cholinergic-treatment",type:"info",module:3,title:"Cholinergic Crisis Management",body:`**Cholinergic crisis** results from excessive acetylcholinesterase inhibitor (pyridostigmine overdose).

**Immediate management:**

1. **STOP all anticholinesterase medications** — pyridostigmine, neostigmine

2. **Airway management:**
• Suction copious secretions
• Intubate early if significant bronchorrhea/bronchospasm
• Have atropine ready before intubation

3. [Atropine](#/drug/atropine/organophosphate) for muscarinic effects:
• 0.5-1 mg IV, repeat q5-10min as needed
• Targets secretions, bradycardia, bronchospasm
• Does NOT reverse nicotinic effects (weakness, fasciculations)

4. **Supportive care:**
• IV fluids
• Monitor for aspiration
• Cardiac monitoring (bradycardia can be severe)

**Recovery:**
• Effects resolve as pyridostigmine metabolizes (half-life 1-2 hours)
• Can carefully restart pyridostigmine at lower dose after resolution
• Re-evaluate total daily dose — maximum typically 480-600 mg/day

**Edrophonium test** is rarely done now — risk of worsening cholinergic crisis.`,citation:[2,3],treatment:{firstLine:{drug:"Atropine",dose:"0.5-1 mg IV",route:"IV",frequency:"Repeat q5-10min as needed",duration:"Until secretions controlled",notes:"For muscarinic effects only (secretions, bradycardia, bronchospasm). Does NOT reverse weakness."},monitoring:"STOP all anticholinesterase medications. Airway management priority. Cardiac monitoring for bradycardia."},next:"mg-airway",summary:"Cholinergic crisis: STOP all anticholinesterase + atropine 0.5-1mg IV for muscarinic effects; resolves as drug clears",safetyLevel:"critical"},{id:"mg-uncertain-crisis",type:"info",module:3,title:"Uncertain Crisis Type — Safe Approach",body:`**When you cannot distinguish myasthenic from cholinergic crisis:**

**Step 1: STOP all anticholinesterase medications**
• This is safe for both crisis types
• If cholinergic: patient will improve as drug clears
• If myasthenic: weakness may worsen as the drug wears off (pyridostigmine is symptomatic, not disease-modifying). Hold it only with close respiratory monitoring and airway support ready

**Step 2: Support the airway**
• Low threshold for intubation
• Suction secretions
• Atropine 0.5-1 mg IV if significant secretions

**Step 3: Observe**
• Reassess in 30-60 minutes
• Cholinergic: secretions should decrease, fasciculations stop
• Myasthenic: weakness persists or worsens without cholinergic signs

**Step 4: Treat underlying crisis type**
• Once differentiated, proceed to appropriate treatment pathway

**Do NOT give more pyridostigmine** until you are confident this is myasthenic crisis.

**Historical note:** Edrophonium (Tensilon) test was used to differentiate — brief-acting anticholinesterase. Improvement = myasthenic, worsening = cholinergic. Rarely used now due to risk and availability.`,citation:[2,3],treatment:{firstLine:{drug:"Hold pyridostigmine",dose:"Stop all anticholinesterase medications",route:"N/A",frequency:"Until diagnosis clear",duration:"Minimum 30-60 minutes observation",notes:"Safe for both crisis types. Do not restart until diagnosis is certain."},alternative:{drug:"Atropine",dose:"0.5-1 mg IV",route:"IV",frequency:"As needed for secretions",duration:"PRN",notes:"For excessive secretions regardless of crisis type."},monitoring:"Reassess in 30-60 min. Watch for resolution of cholinergic signs vs persistent weakness."},next:"mg-airway",summary:"If uncertain: STOP all anticholinesterase (safe for both), support airway, atropine for secretions, reassess in 30-60min",safetyLevel:"critical"},{id:"mg-diagnostics",type:"info",module:4,title:"Diagnostic Workup",body:`**Bedside tests:**

[Ice Pack Test](#/info/mg-ice-test) — simple, non-invasive
• Place ice on closed eyelid for 2 minutes
• >2mm improvement in ptosis = positive
• **80% sensitive** for ocular MG
• Works because cold improves neuromuscular transmission

**Antibody testing:**
• **AChR antibodies:** 85% sensitive in generalized MG, 50% in ocular MG
• **Anti-MuSK:** 5-10% of "seronegative" MG
• **Anti-LRP4:** Rare, newer marker
• Seronegative MG exists — 5-10% have no detectable antibodies

**Electrodiagnostics:**
• **Repetitive nerve stimulation (RNS):** >10% decrement is positive
• **Single-fiber EMG:** Most sensitive test (92-99%), but requires expertise

**Imaging:**
• **CT chest:** Thymoma in 10-15%, thymic hyperplasia in 65%
• All newly diagnosed MG patients need chest imaging

**Associated conditions:**
• Autoimmune thyroid disease — check TFTs
• Other autoimmune disorders (lupus, RA)`,citation:[1,4],next:"mg-triggers",summary:"Ice pack test 80% sensitive for ocular MG; AChR antibodies 85% in generalized; all need CT chest for thymoma (10-15%)"},{id:"mg-triggers",type:"info",module:5,title:"Drug-Induced Exacerbation",body:`[Drugs to Avoid in MG](#/info/mg-drugs-avoid) — comprehensive contraindication list.

**MEDICATIONS THAT CAN PRECIPITATE CRISIS:**

**Antibiotics:**
• Aminoglycosides (gentamicin, tobramycin, amikacin)
• Fluoroquinolones (especially respiratory FQs — levofloxacin, moxifloxacin)
• Macrolides (azithromycin, erythromycin, clarithromycin)

**Cardiovascular:**
• Beta-blockers (including ophthalmic — timolol drops!)
• Calcium channel blockers
• Procainamide, quinidine

**Critical care:**
• **Magnesium IV** — neuromuscular blockade
• Neuromuscular blockers — **prolonged effect** (use succinylcholine cautiously, rocuronium at reduced dose)

**Other:**
• Botulinum toxin
• D-penicillamine (can induce MG)
• **Immune checkpoint inhibitors** (nivolumab, pembrolizumab) — can trigger new-onset MG
• Interferons
• Chloroquine/hydroxychloroquine
• Statins (case reports)

**Safe antibiotics in MG:**
• Penicillins, cephalosporins, carbapenems
• Trimethoprim-sulfamethoxazole
• Vancomycin`,citation:[3,4],next:"mg-treatment-acute",summary:"AVOID: aminoglycosides, FQs, beta-blockers, IV magnesium, NMBs at full dose — safe: PCNs, cephalosporins, carbapenems",safetyLevel:"critical"},{id:"mg-treatment-acute",type:"info",module:6,title:"Acute Treatment Overview",body:`**Acute MG treatment has two components:**

**1. Symptomatic therapy:**
• [Pyridostigmine (Mestinon)](#/drug/pyridostigmine) — improves transmission at NMJ
• Does NOT modify disease course
• May need to HOLD if concern for cholinergic crisis

**2. Immunotherapy:**
• **Rapid-acting:** IVIG, plasmapheresis (PLEX)
• **Slower-acting:** Corticosteroids, steroid-sparing agents

**Treatment selection depends on:**
• Severity (mild vs moderate-severe vs crisis)
• Urgency (stable vs rapidly worsening)
• Comorbidities (diabetes, infection risk)

**Approach by severity:**
• **Ocular only:** Pyridostigmine ± low-dose prednisone
• **Mild generalized:** Pyridostigmine + prednisone
• **Moderate-severe:** Pyridostigmine + IVIG or PLEX + steroids
• **Crisis:** IVIG or PLEX (first) + hold pyridostigmine if cholinergic concern + ICU`,citation:[1,3],next:"mg-pyridostigmine",summary:"Two components: pyridostigmine (symptomatic) + immunotherapy (IVIG/PLEX rapid-acting, steroids slower); severity guides selection"},{id:"mg-pyridostigmine",type:"info",module:6,title:"Pyridostigmine (Mestinon)",body:`[Pyridostigmine Dosing Guide](#/info/mg-pyridostigmine) — titration and monitoring.

**Mechanism:** Acetylcholinesterase inhibitor — increases acetylcholine at NMJ.

**Dosing:**
• Start: 30 mg PO TID (with meals)
• Titrate: Increase by 30 mg q3-5 days as tolerated
• Typical maintenance: 60 mg PO q4-6h (while awake)
• Average dose: about 600 mg/day in divided doses; severe cases may need up to 1,500 mg/day (US label). The label sets no per-dose maximum. Overdose can cause cholinergic crisis, so reassess if weakness increases as the dose rises

**Onset:** 30-45 minutes; duration 3-6 hours

**Extended-release (Mestinon Timespan):**
• 180 mg at bedtime for overnight coverage
• Do NOT crush or chew
• Absorption less predictable

**Common side effects (cholinergic):**
• GI: cramping, diarrhea, nausea
• Increased salivation, lacrimation
• Muscle twitching

**Watch for cholinergic crisis** if excessive dosing — see SLUDGE/BBB symptoms.

**Key point:** Pyridostigmine is symptomatic only. It does NOT prevent crisis or modify disease course. Immunotherapy is needed for disease control.`,citation:[1,3],treatment:{firstLine:{drug:"Pyridostigmine (Mestinon)",dose:"30-60 mg PO",route:"PO",frequency:"q4-6h while awake",duration:"Ongoing — symptomatic therapy",notes:"Start 30 mg TID, titrate up. Max 120 mg/dose, 480-600 mg/day. Take with food to reduce GI effects."},alternative:{drug:"Pyridostigmine ER (Mestinon Timespan)",dose:"180 mg PO",route:"PO",frequency:"At bedtime",duration:"Overnight coverage",notes:"Do NOT crush. For nocturnal symptoms. Less predictable absorption."},monitoring:"Watch for cholinergic side effects. STOP if SLUDGE symptoms develop."},next:"mg-ivig-plex",summary:"Pyridostigmine 30-60mg q4-6h — symptomatic only, does NOT modify disease; max 480-600mg/day, watch for cholinergic crisis"},{id:"mg-ivig-plex",type:"question",module:6,title:"IVIG vs Plasmapheresis",body:`[IVIG vs PLEX Comparison](#/info/mg-ivig-plex) — efficacy, logistics, and side effects.

**Both are equally effective for MG crisis and acute exacerbation.**

**IVIG:**
• Dose: 0.4 g/kg/day × 5 days OR 1 g/kg/day × 2 days
• Onset: 2-5 days
• Duration of effect: 3-6 weeks
• Advantages: Easier logistics, peripheral IV access, no central line
• Disadvantages: Risk of thrombosis, aseptic meningitis, renal toxicity
• Contraindicated: IgA deficiency (anaphylaxis risk)

**Plasmapheresis (PLEX):**
• Protocol: 5 exchanges over 10-14 days (alternate days)
• Onset: Faster than IVIG (1-2 days)
• Duration of effect: 4-6 weeks
• Advantages: Faster onset, useful if IVIG contraindicated
• Disadvantages: Requires central venous access, specialized equipment
• Complications: Hypotension, citrate toxicity, line infection

**Choice often depends on availability and patient factors.**

Both provide temporary benefit — must add maintenance immunotherapy.`,citation:[1,3,5],options:[{label:"IVIG — proceed",description:"Easier access, no central line needed",next:"mg-ivig-dosing"},{label:"Plasmapheresis — proceed",description:"Faster onset, or IVIG contraindicated",next:"mg-plex-dosing"},{label:"Steroids only (mild exacerbation)",description:"Not in crisis, stable respiratory status",next:"mg-steroids"}],summary:"IVIG vs PLEX equally effective — IVIG easier logistics, PLEX faster onset; choice depends on availability/patient factors"},{id:"mg-ivig-dosing",type:"info",module:6,title:"IVIG Dosing",body:`**Intravenous Immunoglobulin (IVIG) for MG:**

**Standard dosing:**
• **Option 1:** 0.4 g/kg/day × 5 days (total 2 g/kg)
• **Option 2:** 1 g/kg/day × 2 days (total 2 g/kg)

**Practical example (80 kg patient):**
• Option 1: 32 g/day × 5 days = 160 g total
• Option 2: 80 g/day × 2 days = 160 g total

**Administration:**
• Start slow: 0.5-1 mL/kg/hr for first 30 min
• Titrate up to 4-8 mL/kg/hr as tolerated
• Premedicate with acetaminophen ± diphenhydramine

**Side effects:**
• Common: Headache (30%), fever, chills, myalgias
• Aseptic meningitis (severe headache, meningismus)
• **Thrombosis** — especially in elderly, immobile, hypercoagulable
• Acute kidney injury (sucrose-containing formulations)
• Hemolytic anemia (blood type incompatibility)

**Contraindication:** IgA deficiency — risk of anaphylaxis
• Check IgA level before first dose if not known

**Onset:** 2-5 days; **Duration:** 3-6 weeks

Must add maintenance immunotherapy — IVIG effect is temporary.`,citation:[1,3],treatment:{firstLine:{drug:"IVIG",dose:"0.4 g/kg/day × 5 days OR 1 g/kg/day × 2 days",route:"IV infusion",frequency:"Daily for 2-5 days",duration:"Total dose 2 g/kg",notes:"Start slow (0.5-1 mL/kg/hr), titrate up. Premedicate with acetaminophen. Check IgA level."},monitoring:"Watch for headache, fever, thrombosis. Monitor renal function. Effect lasts 3-6 weeks."},next:"mg-steroids",summary:"IVIG 2g/kg total (0.4g/kg/d x5 or 1g/kg/d x2) — onset 2-5d, check IgA first (anaphylaxis if deficient), thrombosis risk"},{id:"mg-plex-dosing",type:"info",module:6,title:"Plasmapheresis (PLEX)",body:`**Plasmapheresis for MG:**

**Protocol:**
• 5 exchanges over 10-14 days
• Typically every other day (Mon-Wed-Fri-Mon-Wed)
• Each exchange removes 1-1.5 plasma volumes
• Replacement fluid: 5% albumin (preferred) or FFP

**Mechanism:** Physically removes circulating AChR antibodies.

**Advantages over IVIG:**
• Faster onset (1-2 days vs 2-5 days)
• Can repeat without cumulative toxicity
• No IgA deficiency concern

**Requirements:**
• Central venous catheter (dialysis-type)
• Specialized apheresis equipment and trained staff
• Often limited to tertiary centers

**Complications:**
• Hypotension (during procedure)
• Citrate toxicity (hypocalcemia) — paresthesias, muscle cramps
• Line infection/thrombosis
• Coagulopathy (removes clotting factors)
• Allergic reactions to albumin

**Practical note:** If PLEX unavailable, IVIG is equally effective.

**Duration of effect:** 4-6 weeks — must add maintenance immunotherapy.`,citation:[1,3],treatment:{firstLine:{drug:"Plasmapheresis",dose:"1-1.5 plasma volumes per exchange",route:"Central venous access",frequency:"5 exchanges over 10-14 days",duration:"Every other day typically",notes:"Replacement with 5% albumin. Faster onset than IVIG. Requires specialized equipment."},monitoring:"Monitor for hypotension during procedure. Check calcium (citrate toxicity). Watch line site for infection."},next:"mg-steroids",summary:"PLEX 5 exchanges over 10-14d — faster onset 1-2d; requires central venous access, watch for citrate toxicity/hypotension"},{id:"mg-steroids",type:"info",module:6,title:"Corticosteroids",body:`**Corticosteroids in MG:**

**Dosing:**
• High-dose: Prednisone 1 mg/kg/day (max 60-80 mg)
• OR pulse: Methylprednisolone 1 g IV × 3-5 days, then oral taper

**⚠️ CRITICAL WARNING:**
**Steroids can cause INITIAL WORSENING in first 1-2 weeks.**
• Up to 50% of patients experience transient worsening
• Can precipitate myasthenic crisis
• **Start in hospital if moderate-severe disease**

**Safe steroid initiation strategies:**

**Option 1 — High-dose with IVIG/PLEX "cover":**
• Give IVIG or PLEX first
• Start high-dose steroids while immunotherapy takes effect
• IVIG/PLEX "bridges" past the steroid-induced weakness

**Option 2 — Low-dose escalation (outpatient, mild disease):**
• Start prednisone 10-20 mg/day
• Increase by 5-10 mg every 3-5 days
• Slower, avoids acute worsening
• Takes 4-6 weeks to reach therapeutic dose

**Response:** 70-80% improve on steroids. Onset 2-4 weeks.

**Long-term:** Taper slowly over months. Add steroid-sparing agent (azathioprine, mycophenolate) for maintenance.`,citation:[1,3,4],treatment:{firstLine:{drug:"Prednisone",dose:"1 mg/kg/day (max 60-80 mg)",route:"PO",frequency:"Daily",duration:"Months, then slow taper",notes:"WARNING: Can cause initial worsening. Start in hospital if moderate-severe. Give with IVIG/PLEX cover."},alternative:{drug:"Methylprednisolone",dose:"1 g IV daily",route:"IV",frequency:"Daily × 3-5 days",duration:"Then transition to oral prednisone",notes:"Pulse dosing for severe exacerbation or crisis, given with IVIG or PLEX, not alone. WARNING: can cause early worsening. It may be appropriate to wait several days for IVIG or PLEX to take effect first. Start in hospital with respiratory monitoring."},monitoring:"Monitor for initial worsening × 2 weeks. Blood glucose. Consider PPI and calcium/vitamin D supplementation."},next:"mg-airway",summary:"Steroids cause INITIAL WORSENING in up to 50% — start in hospital with IVIG/PLEX cover for moderate-severe disease",safetyLevel:"critical"},{id:"mg-airway",type:"info",module:7,title:"Airway Management",body:`**Intubation indications (same tiers as the Intubation Decision Tool (EAN/PNS 2023 [9])):**
• FVC 20 mL/kg or less (or <1 L in average adult)
• Hypoxemia or hypercapnia, or cannot protect the airway
• NIF weaker than -40 cmH2O = high risk, ICU level (Lawn 2001 used -30 [10])
• Declining trend despite treatment
• Severe bulbar dysfunction (aspiration risk)
• Respiratory distress, accessory muscle use

[Intubation Decision Tool](#/calculator/nm-intubation) — tiers for GBS, myasthenic crisis and botulism.

**⚠️ NEUROMUSCULAR BLOCKER CONSIDERATIONS:**

**Succinylcholine:**
• Variable response — may be RESISTANT (need higher dose) or SENSITIVE
• Resistance due to reduced functional AChRs
• Generally AVOID if possible

**Rocuronium:**
• MG patients are VERY SENSITIVE
• Use **1/3 to 1/2 normal dose** (0.3-0.5 mg/kg instead of 0.6-1.2 mg/kg)
• Prolonged duration of action
• Sugammadex can reverse

**Preferred approach:**
• If possible, use topical anesthesia + sedation only (awake intubation)
• If paralysis needed, low-dose rocuronium with sugammadex available

**BiPAP:**
• May temporize in mild respiratory failure
• **AVOID if severe bulbar involvement** — aspiration risk
• Not a substitute for intubation if criteria met

**Anticipate difficult weaning** — may need prolonged ventilatory support.`,citation:[2,3,9,10],treatment:{firstLine:{drug:"Rocuronium (if NMB needed)",dose:"0.3-0.5 mg/kg IV (1/3 to 1/2 normal dose)",route:"IV",frequency:"Single dose for intubation",duration:"Prolonged effect expected",notes:"MG patients very sensitive. Have sugammadex available. Avoid succinylcholine if possible."},monitoring:"Serial FVC/NIF q2-4h until stable. Low threshold for intubation. Anticipate difficult weaning."},next:"mg-thymectomy",summary:"Rocuronium 1/3 to 1/2 dose (0.3-0.5 mg/kg) — MG patients VERY sensitive; sugammadex available; avoid succinylcholine",safetyLevel:"critical"},{id:"mg-thymectomy",type:"info",module:8,title:"Thymectomy",body:`**Indications for thymectomy:**

**Definite indication:**
• Thymoma (any stage) — must resect for oncologic reasons
• Present in 10-15% of MG patients

**Strong indication (MGTX trial):**
• Generalized MG, AChR antibody positive, age 18-50: consider thymectomy early (2020 international consensus update)
• Generalized MG, AChR antibody positive, with inadequate response to or intolerable side effects from initial immunotherapy: strongly consider thymectomy
• MGTX enrolled ages 18-65
• Even WITHOUT thymoma
• MGTX trial showed: thymectomy + prednisone > prednisone alone
• Better clinical status, lower prednisone requirements at 3 years

**Less clear benefit:**
• Ocular MG only
• MuSK-positive MG (thymus usually normal)
• Age >65 (less thymic tissue)
• Seronegative MG

**Timing:**
• **Elective procedure** — NOT emergent
• Stabilize medically first (optimize with IVIG/PLEX + steroids)
• Do NOT operate during crisis
• Wait until FVC stable and patient off ventilator

**Surgical approach:**
• Video-assisted thoracoscopic surgery (VATS) or robotic
• Median sternotomy for larger thymomas

**Post-op:** Monitor closely — up to 30% experience post-thymectomy crisis.`,citation:[1,5],next:"mg-disposition",summary:"Thymectomy for thymoma (any stage) or generalized AChR+ MG age 18-65 — elective, stabilize first, do NOT operate in crisis",skippable:!0},{id:"mg-disposition",type:"question",module:9,title:"Disposition",body:`[Newer MG Maintenance Therapies (FcRn & Complement Inhibitors)](#/info/mg-newer-maintenance-therapies) — clinician reference: what to ask, complement-inhibitor meningococcal sepsis risk.

Disposition depends on presentation severity and response to treatment.

**Consider:**
• Respiratory status (FVC, NIF)
• Bulbar function (swallowing, secretion management)
• Response to initial treatment
• Ability to manage at home (medication compliance, follow-up)
• Social support`,citation:[1,2,6,7,8],options:[{label:"ICU — myasthenic crisis",description:"Respiratory failure, intubated, or impending crisis",next:"mg-dispo-icu",urgency:"critical"},{label:"Admit — worsening or new diagnosis with bulbar/respiratory symptoms",description:"Needs monitoring, not yet crisis",next:"mg-dispo-admit",urgency:"urgent"},{label:"Outpatient — stable ocular MG or mild exacerbation",description:"No respiratory concerns, reliable follow-up",next:"mg-dispo-outpatient"}],summary:"Disposition by severity: ICU for crisis/intubated, monitored bed for worsening, outpatient for stable ocular/mild"},{id:"mg-dispo-icu",type:"result",module:9,title:"ICU Admission",body:`**Myasthenic crisis requires ICU admission.**

**ICU management:**
• Mechanical ventilation if intubated
• Serial FVC/NIF q4-6h if not intubated
• IVIG or plasmapheresis (begin immediately)
• Hold pyridostigmine initially (risk of cholinergic crisis, secretions)
• Steroids after IVIG/PLEX initiated (not before — worsening risk)
• Identify and treat trigger (infection most common)
• DVT prophylaxis
• Nutrition support (may need NG/PEG if prolonged intubation)

**Expected ICU stay:** 1-2 weeks average

**Weaning from ventilator:**
• Often prolonged — days to weeks
• Wean as immunotherapy takes effect
• May need tracheostomy if prolonged

**Consults:**
• Neurology (MG specialist if available)
• Pulmonology/critical care
• Consult thoracic surgery if thymoma`,recommendation:"ICU admission for myasthenic crisis. Begin IVIG or PLEX immediately. Hold pyridostigmine initially. Identify trigger. Neurology consultation.",confidence:"definitive",citation:[2,3]},{id:"mg-dispo-admit",type:"result",module:9,title:"Hospital Admission",body:`**Admit to monitored bed (step-down or floor with telemetry).**

**Indications for admission:**
• New diagnosis with bulbar or respiratory symptoms
• Worsening symptoms despite outpatient treatment
• Starting high-dose steroids (risk of initial worsening)
• Need for IVIG or plasmapheresis
• Unreliable follow-up or social situation

**Inpatient management:**
• Serial FVC/NIF q6-8h initially
• Continue/adjust pyridostigmine
• Initiate immunotherapy (IVIG/PLEX if indicated, steroids)
• Avoid MG-exacerbating medications
• Swallow evaluation if bulbar symptoms
• Monitor for progression to crisis

**Discharge criteria:**
• FVC stable and adequate (>25-30 mL/kg)
• Tolerating oral intake
• On stable medication regimen
• Neurology follow-up arranged within 1-2 weeks
• Patient/family educated on warning signs`,recommendation:"Admit to monitored bed. Serial respiratory monitoring. Initiate appropriate immunotherapy. Neurology consultation. Educate on warning signs before discharge.",confidence:"recommended",citation:[1,2]},{id:"mg-dispo-outpatient",type:"result",module:9,title:"Outpatient Management",body:`**Outpatient management appropriate for:**
• Ocular MG only (Class I)
• Mild, stable generalized symptoms
• No respiratory or bulbar concerns
• Reliable patient with good follow-up

**Outpatient plan:**

**1. Medications:**
• Start or adjust pyridostigmine (30-60 mg TID)
• Consider low-dose prednisone (10-20 mg, slow escalation) if not responding to pyridostigmine alone

**2. Patient education:**
• Warning signs requiring ED return: difficulty breathing, swallowing, speaking
• Medication list to avoid (provide written list)
• Do not take extra pyridostigmine without guidance
• Symptoms often worse at end of day — normal pattern

**3. Follow-up:**
• Neurology within 1-2 weeks (sooner if new diagnosis)
• Consider antibody testing, EMG if not yet diagnosed
• Chest CT to evaluate for thymoma

**4. Lifestyle:**
• Adequate rest, avoid overexertion
• Avoid extreme heat (worsens symptoms)
• MedicAlert bracelet recommended`,recommendation:"Outpatient management with pyridostigmine. Neurology follow-up within 1-2 weeks. Provide medication avoidance list. Educate on warning signs. Chest imaging to rule out thymoma.",confidence:"recommended",citation:[1,4]}],c=a.length,d=["Recognition","Myasthenic Crisis","Cholinergic Crisis","Diagnostics","Drug Triggers","Acute Treatment","Airway Management","Thymectomy","Disposition"],e=[{num:1,text:"Sanders DB, Wolfe GI, Benatar M, et al. International Consensus Guidance for Management of Myasthenia Gravis: Executive Summary. Neurology. 2016;87(4):419-425."},{num:2,text:"Wendell LC, Levine JM. Myasthenic Crisis. Neurohospitalist. 2011;1(1):16-22."},{num:3,text:"Farmakidis C, Pasnoor M, Dimachkie MM, Barohn RJ. Treatment of Myasthenia Gravis. Neurol Clin. 2018;36(2):311-337."},{num:4,text:"Gilhus NE. Myasthenia Gravis. N Engl J Med. 2016;375(26):2570-2581."},{num:5,text:"Wolfe GI, Kaminski HJ, Aban IB, et al. Randomized Trial of Thymectomy in Myasthenia Gravis (MGTX). N Engl J Med. 2016;375(6):511-522."},{num:6,text:"Howard JF Jr, Bril V, Vu T, et al. Safety, efficacy, and tolerability of efgartigimod in patients with generalised myasthenia gravis (ADAPT): a multicentre, randomised, placebo-controlled, phase 3 trial. Lancet Neurol. 2021;20(7):526-536."},{num:7,text:"Howard JF Jr, Utsugisawa K, Benatar M, et al. Safety and efficacy of eculizumab in anti-acetylcholine receptor antibody-positive refractory generalised myasthenia gravis (REGAIN): a phase 3, randomised, double-blind, placebo-controlled, multicentre study. Lancet Neurol. 2017;16(12):976-986."},{num:8,text:"McNamara LA, Topaz N, Wang X, et al. High Risk for Invasive Meningococcal Disease Among Patients Receiving Eculizumab (Soliris) Despite Receipt of Meningococcal Vaccine. MMWR Morb Mortal Wkly Rep. 2017;66(27):734-737."},{num:9,text:"van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barre syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073. PMID: 37814552."},{num:10,text:"Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barre syndrome. Arch Neurol. 2001;58(6):893-898. doi:10.1001/archneur.58.6.893. PMID: 11405803."}];export{c as MYASTHENIA_GRAVIS_NODE_COUNT,a as MYASTHENIA_GRAVIS_NODES,d as MYASTHENIA_GRAVIS_MODULE_LABELS,b as MYASTHENIA_GRAVIS_CRITICAL_ACTIONS,e as MYASTHENIA_GRAVIS_CITATIONS};
