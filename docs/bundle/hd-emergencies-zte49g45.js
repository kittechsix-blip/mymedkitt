import"./shared-bhdkw3cb.js";var b=[{text:"Use AEIOU framework to triage HD emergencies",nodeId:"hd-start"},{text:"Check potassium immediately and get EKG if elevated",nodeId:"hd-hyperkalemia-severe"},{text:"Give calcium gluconate 3 g IV over 10 min for severe hyperkalemia with EKG changes",nodeId:"hd-hyperkalemia-severe"},{text:"Arrange emergent dialysis for refractory hyperkalemia, pulmonary edema, or uremic emergency",nodeId:"hd-overload-main"},{text:"Preserve vascular access at all costs (avoid blood draws, BP cuffs on access arm)",nodeId:"hd-access-main"},{text:"Give antibiotics early for suspected catheter-related sepsis",nodeId:"hd-infection-main"},{text:"Call nephrology early for all HD-related emergencies",nodeId:"hd-start"}],a=[{id:"hd-start",type:"info",module:1,title:"Hemodialysis Emergencies",body:`**HD Emergency Summary** — AEIOU framework for ESRD complications.

**AEIOU Mnemonic:**
• **A**ccess complications (bleeding, clotted, infected)
• **E**lectrolyte emergencies (hyperkalemia, hypocalcemia)
• **I**nfection (catheter sepsis, endocarditis)
• **O**verload (pulmonary edema, HTN emergency)
• **U**remia (encephalopathy, pericarditis, bleeding)

**Key principles:**
• Many interventions work differently in ESRD
• Diuretics often ineffective (no urine output)
• Emergent dialysis is definitive treatment for many conditions
• Call nephrology early
• Preserve vascular access at all costs`,citation:[1,2],calculatorLinks:[{id:"hd-emergency-triage",label:"HD Emergency Triage"},{id:"hd-hyperkalemia",label:"Hyperkalemia Protocol"}],next:"hd-triage-question",summary:"Dialysis emergencies: hyperkalemia, access complications, infections, fluid overload, uremia"},{id:"hd-triage-question",type:"question",module:1,title:"Primary Complaint Category",body:`**What is the primary presenting complaint?**

**Quick assessment:**
• When was last dialysis? (missed sessions = higher risk)
• What type of access? (fistula, graft, catheter)
• Any fever? (infection until proven otherwise)
• Breathing difficulty? (overload vs infection)

**Remember:** HD patients may present atypically.
• MI without chest pain
• Infection without fever
• Sepsis with hypothermia`,citation:[1],options:[{label:"Access problem",description:"Bleeding, clotted, or swelling",next:"hd-access-main"},{label:"Cardiac/Electrolyte concern",description:"Weakness, arrhythmia, palpitations",next:"hd-electrolyte-main"},{label:"Suspected infection",description:"Fever, access site changes",next:"hd-infection-main"},{label:"Volume overload / Dyspnea",description:"SOB, edema, HTN",next:"hd-overload-main"},{label:"Uremic symptoms",description:"AMS, bleeding, pericarditis",next:"hd-uremia-main"}],summary:"Triage by presentation: electrolyte emergency, access issue, infection, overload, or uremic syndrome"},{id:"hd-electrolyte-main",type:"info",module:2,title:"Electrolyte Emergency",body:`**Hyperkalemia is the most common life-threatening emergency.**

**Immediate actions:**
1. **12-lead ECG** — Look for:
   • Peaked T waves (earliest)
   • PR prolongation
   • QRS widening
   • Loss of P waves
   • Sine wave (pre-arrest)

2. **STAT potassium level**

3. **Continuous cardiac monitoring**

**⚠️ ECG changes may precede lab result** — treat empirically if high suspicion!

**Other electrolyte issues:**
• Hypocalcemia (tetany, seizures)
• Hypomagnesemia (arrhythmias)
• Hyperphosphatemia (usually chronic)`,citation:[2,3],calculatorLinks:[{id:"hd-hyperkalemia",label:"Hyperkalemia Protocol"}],next:"hd-hyperkalemia-ecg",summary:"Hyperkalemia is the most common lethal dialysis emergency — check ECG immediately",safetyLevel:"critical"},{id:"hd-hyperkalemia-ecg",type:"question",module:2,title:"Hyperkalemia — ECG Assessment",body:`**Assess ECG for potassium toxicity:**

**Progressive ECG changes:**
1. Peaked T waves (K+ >5.5)
2. PR prolongation (K+ >6.5)
3. Loss of P waves (K+ >7.0)
4. QRS widening (K+ >7.5)
5. Sine wave → VF/Asystole (K+ >8.0)

**⚠️ ECG may be normal with high K+**
**⚠️ Severe changes may occur at lower K+ levels**

Are ECG changes present?`,citation:[3],options:[{label:"Yes — ECG changes present",description:"Emergent treatment needed",next:"hd-hyperkalemia-severe"},{label:"No — ECG normal, K+ ≥6.5",description:"Severe hyperkalemia: treat emergently, a normal ECG does not exclude danger",next:"hd-hyperkalemia-severe"},{label:"No — ECG normal, K+ 5.5-6.4",description:"Moderate hyperkalemia",next:"hd-hyperkalemia-moderate"},{label:"No — ECG normal, K+ <5.5",description:"Mild hyperkalemia",next:"hd-hyperkalemia-mild"}],summary:"ECG changes: peaked T-waves → wide QRS → sine wave → arrest — treat ECG, not just K+ level",safetyLevel:"critical"},{id:"hd-hyperkalemia-severe",type:"info",module:2,title:"Severe Hyperkalemia Protocol",body:`**\uD83D\uDEA8 SEVERE HYPERKALEMIA — ECG changes present**

**1. CARDIAC MEMBRANE STABILIZATION (Immediate):**
• **Calcium gluconate 3 g IV** over 10 min
• Onset: 1-3 minutes
• Duration: 30-60 minutes
• May repeat if ECG changes persist
• Alternative: Calcium chloride 500-1000 mg (central line preferred)

**2. SHIFT K+ INTRACELLULARLY:**
• **Regular insulin IV — dose by hypoglycemia risk**
  — Give WITH **25 g dextrose (D50 50 mL)** unless glucose >250 mg/dL
  — **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes
  — **10 units** — normal renal function AND adequate glucose
  — **Dialysis patients meet the 5-unit criterion → give 5 units**
  — Onset: 15-30 min, duration 4-6 hr
  — Check glucose at 30, 60, 120 and 240 min (insulin is renally cleared — hypoglycemia is often delayed)
• **Albuterol 10-20 mg nebulized** (additive effect)
  — Onset: 30 min, duration 2 hr

**3. EMERGENT DIALYSIS:**
• **Call nephrology STAT**
• Only definitive treatment in ESRD
• Removes 25-50 mEq K+/hour

**⚠️ NOT emergent therapy:**
• Kayexalate — hours to work, GI complications
• Patiromer/SZC — not for acute use`,citation:[3,4,18],calculatorLinks:[{id:"hd-hyperkalemia",label:"Hyperkalemia Protocol"}],next:"hd-electrolyte-disposition",summary:"Calcium gluconate 3 g IV over 10 min first (repeat if ECG changes persist), then insulin/dextrose, albuterol neb; emergent dialysis for definitive tx",safetyLevel:"critical"},{id:"hd-hyperkalemia-moderate",type:"info",module:2,title:"Moderate Hyperkalemia",body:`**K+ 5.5-6.5, no ECG changes:**

**Management:**

**1. Continuous cardiac monitoring**

**2. Shift therapy:**
• Regular insulin IV + **25 g dextrose (D50 50 mL)** — **5 units** (or 0.1 units/kg, max 10) if dialysis-dependent, eGFR <60, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes; **10 units** only with normal renal function AND adequate glucose. Dialysis patients → **5 units**.
• Albuterol 10-20 mg nebulized (additive)

**3. Contact nephrology:**
• Arrange urgent dialysis
• May need same-day HD

**Consider calcium gluconate if:**
• K+ trending up
• Recent missed dialysis
• High-risk patient

**Repeat K+ in 1-2 hours**

**Fingerstick glucose at 30 min, 1 h, 2 h, 4 h and 6 h** — insulin is renally cleared, so in dialysis patients hypoglycemia is common and frequently delayed past the ~4 h K+ effect. If glucose <70 mg/dL, give additional dextrose.

**Do NOT delay dialysis** — shift therapy is temporary`,citation:[3,4,18],next:"hd-electrolyte-disposition",summary:"Insulin 5 u (10 u if normal renal function) + 25 g dextrose, kayexalate controversial, arrange urgent dialysis within hours"},{id:"hd-hyperkalemia-mild",type:"info",module:2,title:"Mild Hyperkalemia",body:`**K+ <5.5, no symptoms, normal ECG:**

**Management:**
• Continuous cardiac monitoring
• Repeat K+ in 2-4 hours
• Diet review with patient
• Schedule urgent dialysis if trending up
• Contact nephrology for HD timing

**Patient education:**
• High-K foods to avoid (bananas, oranges, tomatoes, potatoes)
• Importance of dialysis adherence
• Salt substitutes often contain KCl

**Disposition:**
• May discharge if stable, HD scheduled within 24h
• Ensure reliable follow-up
• Clear return precautions`,citation:[3],next:"hd-electrolyte-disposition",summary:"Mild hyperK in dialysis patients often manageable with next scheduled session — verify timing",skippable:!0},{id:"hd-electrolyte-disposition",type:"info",module:2,title:"Electrolyte Emergency Disposition",body:`**Disposition based on severity:**

**ADMIT:**
• Any ECG changes
• K+ >6.5 mEq/L
• Symptomatic (weakness, palpitations)
• Multiple missed HD sessions
• Unable to arrange urgent outpatient HD
• Refractory to initial treatment

**May discharge if:**
• K+ <6.0, no symptoms, normal ECG
• Dialysis scheduled within 24 hours
• Reliable patient with good HD adherence history
• Clear return precautions understood

**Always document:**
• Dialysis schedule arranged
• Nephrology contacted
• Patient education provided`,citation:[2,3],next:void 0,summary:"Emergent dialysis for severe hyperK, symptomatic hypo/hypernatremia, or refractory metabolic acidosis"},{id:"hd-access-main",type:"question",module:3,title:"Access Complication Type",body:`**Access is the patient's lifeline — preserve at all costs.**

**Access-arm precautions (KDOQI/ESVS):**
• No venipuncture or blood draws from the access extremity
• No IV placement in the access extremity
• No BP cuff on the access arm
• No constricting bands, restraints, or tourniquets proximal to the access

**Access types:**
• **AVF (arteriovenous fistula)** — preferred, lowest complication rate
• **AVG (arteriovenous graft)** — synthetic conduit
• **Tunneled catheter (Permacath)** — highest infection risk
• **Non-tunneled catheter** — temporary only

What type of access complication?`,citation:[5,6],options:[{label:"Bleeding from access",description:"Post-dialysis or spontaneous",next:"hd-access-bleeding"},{label:"Thrombosed access",description:"No thrill/bruit, unable to use",next:"hd-access-clotted"},{label:"Access site infection",description:"Redness, warmth, drainage",next:"hd-infection-main"},{label:"Arm swelling or steal syndrome",description:"Ischemic symptoms, edema",next:"hd-access-steal"}],summary:"AV fistula/graft complications: bleeding, clotted access, steal syndrome, pseudoaneurysm"},{id:"hd-access-bleeding",type:"info",module:3,title:"Access Site Bleeding",body:`**Bleeding from HD access:**

**Immediate management:**
• **Direct pressure 15-20 minutes**
• Use two fingers, steady pressure
• Elevate extremity
• **Life-threatening bleeding that pressure cannot control:** tourniquet above the access as a bridge to vascular surgery [19]. Otherwise avoid one, because it can clot the fistula.
• Avoid excessive compression (also causes thrombosis)

**If hemodynamically unstable:**
• Large bore IV in contralateral arm
• Crossmatch blood
• Fluid resuscitation
• Vascular surgery STAT

**After bleeding controlled:**
• Observe 30-60 minutes
• Review anticoagulation status
• Check for aneurysm formation
• Contact HD unit for follow-up

**If rebleeding:**
• Prolonged pressure
• Suturing rarely helpful (may damage access)
• Vascular surgery consultation`,citation:[5,6,19],calculatorLinks:[{id:"hd-access-emergency",label:"Access Emergency Guide"}],next:"hd-access-disposition",summary:"Direct pressure 10-20 min — if uncontrolled, consider thrombotic hemostatic agent, vascular surgery",safetyLevel:"warning"},{id:"hd-access-clotted",type:"info",module:3,title:"Thrombosed Access",body:`**Thrombosed fistula/graft — TIME SENSITIVE**

**Assessment:**
• No thrill or bruit = likely thrombosed
• Document when access last worked
• Assess for backup access options

**Best outcomes within 24-48 hours of thrombosis**

**Management options:**

**AVF/AVG:**
• Vascular surgery or IR consultation
• Thrombectomy vs thrombolysis
• May need temporary catheter for HD

**Catheter:**
• tPA lock (2 mg per lumen × 30-120 min)
• Consult nephrology for protocol
• May need catheter exchange over wire

**Urgent needs:**
• Arrange alternative HD access
• Temporary catheter placement if needed
• Contact nephrology for HD scheduling`,citation:[5,6],calculatorLinks:[{id:"hd-access-emergency",label:"Access Emergency Guide"}],next:"hd-access-disposition",summary:"No thrill or bruit = clotted — interventional radiology for thrombectomy, temporary dialysis catheter"},{id:"hd-access-steal",type:"info",module:3,title:"Steal Syndrome",body:`**Dialysis-Associated Steal Syndrome (DASS):**

**Signs:**
• Pale, cool hand distal to access
• Pain, paresthesias, weakness
• Symptoms worse DURING dialysis
• Diminished pulses distally
• May progress to tissue loss

**Severity grading:**

**Mild:** Cool hand, no rest pain
→ Monitor, conservative management

**Moderate:** Rest pain present
→ Urgent vascular surgery referral

**Severe:** Tissue loss, ulceration
→ Emergent vascular surgery

**Central venous stenosis:**
• Unilateral arm/facial swelling
• Collateral veins on chest
• Usually history of prior catheter
• IR consultation for venoplasty`,citation:[5,6],next:"hd-access-disposition",summary:"Steal syndrome: hand ischemia distal to access — pain, coolness, pallor, vascular surgery urgently",safetyLevel:"warning"},{id:"hd-access-disposition",type:"info",module:3,title:"Access Emergency Disposition",body:`**Disposition for access complications:**

**ADMIT:**
• Hemodynamic instability from bleeding
• Unable to control bleeding
• Severe steal syndrome (tissue loss)
• Need for emergent temp catheter and HD
• Access infection (see infection pathway)

**Urgent outpatient management:**
• Clotted access (if HD can wait 24-48h)
• Mild steal syndrome
• Stable post-bleeding

**Key contacts:**
• Vascular surgery (clotted access, steal)
• Interventional radiology (thrombectomy, venoplasty)
• Nephrology (HD scheduling, temp access)
• HD unit (routine follow-up)

**Document:**
• Access type and location
• Current patency (thrill/bruit present?)
• Alternative access options`,citation:[5],next:void 0,summary:"Vascular surgery or IR for access complications — temporary catheter if urgent dialysis needed"},{id:"hd-infection-main",type:"info",module:4,title:"HD-Related Infection",body:`**Catheter-related bloodstream infection (CRBSI):**

**Risk hierarchy:**
• Non-tunneled catheter > Tunneled catheter > AVG > AVF

**Assessment:**
• Blood cultures × 2 (peripheral + through catheter)
• Exit site exam (erythema, purulence)
• Tunnel exam (track erythema)
• Signs of metastatic infection

**Empiric antibiotics (IDSA guidelines):**
• **Vancomycin 25 mg/kg** (dose after HD)
  — Covers MRSA, coag-negative staph
• **PLUS gram-negative coverage:**
  — Cefepime 2g IV, OR
  — Gentamicin (nephrology dosing)

**⚠️ Most antibiotics dosed AFTER dialysis**

**Remove catheter if:**
• Septic shock
• Tunnel infection
• Persistent bacteremia >72h on antibiotics
• Metastatic infection (endocarditis, osteo)
• S. aureus or fungemia`,citation:[7,8],next:"hd-infection-endocarditis",summary:"Blood cultures through catheter AND peripheral — start vancomycin + gram-negative coverage empirically",safetyLevel:"warning"},{id:"hd-infection-endocarditis",type:"info",module:4,title:"Endocarditis Workup",body:`**Consider endocarditis in HD patients with bacteremia:**

**High-risk features:**
• S. aureus bacteremia (up to 25% have IE)
• Prolonged bacteremia
• New murmur
• Embolic phenomena
• Persistent fevers on antibiotics

**Workup:**
• TTE (initial screening)
• TEE (if TTE negative and high suspicion)
• Repeat blood cultures to document clearance

**Duration of antibiotics:**
• Uncomplicated CRBSI: 2-3 weeks
• S. aureus without IE: 4 weeks
• Endocarditis: 6 weeks

**Disposition:**
• Admit all suspected CRBSI
• Contact nephrology for HD without catheter (temp access)
• ID consultation recommended for S. aureus`,citation:[7,8],next:void 0,summary:"Dialysis patients have 50x higher endocarditis risk — echo if blood cultures positive or new murmur",safetyLevel:"warning"},{id:"hd-overload-main",type:"info",module:4,title:"Volume Overload / Pulmonary Edema",body:`**Volume overload in ESRD:**

**⚠️ Diuretics often ineffective (no UOP)**

**EMERGENT DIALYSIS is definitive treatment**

**Temporizing measures:**

**Oxygenation:**
• High-flow O₂
• NIPPV (BiPAP preferred)
• Intubation if failing

**Reduce preload:**
• Nitrates (NTG 400 mcg SL → drip 50-200 mcg/min)
• Positioning (upright)

**Diuretics?**
• Generally ineffective in ESRD
• High-dose furosemide (160-200 mg IV) MAY work if residual function
• Do not delay dialysis waiting for diuretics

**HTN emergency with overload:**
• Nitroprusside or nicardipine drip
• Target 20-25% MAP reduction in first hour
• Avoid fluid boluses`,citation:[9,10,15,16],next:"hd-overload-disposition",summary:"Fluid overload in missed dialysis: BiPAP, nitroglycerin, arrange emergent dialysis for ultrafiltration"},{id:"hd-overload-disposition",type:"info",module:4,title:"Overload Disposition",body:`**Volume overload disposition:**

**Emergent dialysis indications:**
• Severe pulmonary edema (hypoxic)
• HTN emergency with encephalopathy
• Refractory to medical management

**Admit for dialysis:**
• Moderate pulmonary edema
• Significant O₂ requirement
• Unable to arrange same-day outpatient HD
• Missed multiple HD sessions

**May discharge if:**
• Mild symptoms resolving
• Room air saturation
• HD scheduled within 24 hours
• Reliable patient

**Education:**
• Fluid and sodium restriction
• Daily weights
• HD adherence
• When to return (SOB, can't lie flat)`,citation:[9,10],next:void 0,summary:"Admit for emergent dialysis if severe pulmonary edema or not responding to medical management"},{id:"hd-uremia-main",type:"question",module:5,title:"Uremic Emergency Type",body:`**Uremic manifestations:**

**Neurologic:**
• Encephalopathy (AMS, asterixis, myoclonus)
• Seizures
• Peripheral neuropathy

**Cardiovascular:**
• Uremic pericarditis
• Accelerated atherosclerosis

**Hematologic:**
• Platelet dysfunction → bleeding
• Anemia of chronic disease
• Low hemoglobin: [Anemia Workup](#/tree/anemia-workup)

**GI:**
• Uremic gastritis
• GI bleeding

What is the primary uremic manifestation?`,citation:[11],options:[{label:"Encephalopathy / AMS",description:"Confusion, asterixis, seizures",next:"hd-uremic-encephalopathy"},{label:"Pericarditis",description:"Chest pain, friction rub",next:"hd-uremic-pericarditis"},{label:"Uremic bleeding",description:"GI bleed, prolonged bleeding",next:"hd-uremic-bleeding"}],summary:"Uremic syndrome: encephalopathy, pericarditis, bleeding diathesis — all require emergent dialysis",safetyLevel:"warning"},{id:"hd-uremic-encephalopathy",type:"info",module:5,title:"Uremic Encephalopathy",body:`**Uremic Encephalopathy:**

**Presentation:**
• Confusion, disorientation
• Asterixis (metabolic flap)
• Myoclonus
• Seizures
• Progresses to coma

**Differential (rule out):**
• Hypoglycemia
• Electrolyte abnormalities
• Sepsis
• Stroke
• Drug toxicity

**Management:**
• **EMERGENT DIALYSIS** is definitive
• Treat seizures if present:
  — [Lorazepam](#/drug/lorazepam/seizure) 0.1 mg/kg IV
  — [Levetiracetam](#/drug/levetiracetam/seizure) 60 mg/kg IV (max 4500 mg) over 10-15 min for status epilepticus not stopped by a benzodiazepine. Do not reduce the loading dose for renal failure; reduce the maintenance dose (ESETT excluded severe renal impairment, so renal loading advice is extrapolated)

**⚠️ Dialysis Disequilibrium Syndrome (DDS):**
• Risk: first HD, high BUN, pediatric, elderly
• Prevent: slow, gentle initial dialysis
• Target BUN reduction <40% first session`,citation:[11,12,17],calculatorLinks:[{id:"hd-dds-prevention",label:"DDS Prevention"}],next:"hd-uremia-disposition",summary:"Uremic encephalopathy: asterixis, confusion, seizures — dialysis is the treatment",skippable:!0},{id:"hd-uremic-pericarditis",type:"info",module:5,title:"Uremic Pericarditis",body:`**Uremic Pericarditis — DO NOT ANTICOAGULATE**

**Presentation:**
• Pleuritic chest pain (worse supine, better sitting)
• Pericardial friction rub (pathognomonic)
• ECG: usually normal or nonspecific. Classic diffuse ST elevation / PR depression is absent in most cases, so a normal ECG does NOT exclude it
• May progress to tamponade

**⚠️ Critical distinction:**
• Uremic pericarditis → hemorrhagic effusion risk
• **Do NOT anticoagulate**
• **Dialyze WITHOUT heparin**

**Assessment:**
• Echocardiogram (effusion size, tamponade?)
• Hemodynamics (pulsus paradoxus?)

**Management:**
• Emergent dialysis (WITHOUT heparin)
• Daily or intensive dialysis initially
• NSAIDs contraindicated in ESRD
• Colchicine may be used cautiously

**If tamponade:**
• Emergent pericardiocentesis
• Surgical drainage if recurrent`,citation:[11,13],next:"hd-uremia-disposition",summary:"Uremic pericarditis: NO anticoagulation during dialysis — hemorrhagic pericarditis risk",safetyLevel:"critical"},{id:"hd-uremic-bleeding",type:"info",module:5,title:"Uremic Bleeding",body:`**Uremic Platelet Dysfunction:**

**Mechanism:**
• Uremic toxins impair platelet function
• Normal platelet count, prolonged bleeding time

**Presentation:**
• Prolonged bleeding from venipuncture
• GI bleeding
• Epistaxis
• Ecchymoses

**Management:**

**Acute treatment:**
• **DDAVP 0.3 mcg/kg IV** over 20-30 min
  — Onset: 1 hour, duration 4-8 hours
  — Releases vWF from endothelium
  — Tachyphylaxis with repeated doses

**For prolonged effect:**
• Conjugated estrogens 0.6 mg/kg/day IV × 5 days
  — Onset: 6 hours, duration 2 weeks

**Emergent dialysis** if severe bleeding

**Transfuse:**
• pRBCs as needed
• Platelets less helpful (will become dysfunctional)
• Cryoprecipitate (contains vWF)`,citation:[11,14],next:"hd-uremia-disposition",summary:"Uremic bleeding: DDAVP 0.3 mcg/kg IV for acute control, dialysis for definitive treatment",skippable:!0},{id:"hd-uremia-disposition",type:"info",module:5,title:"Uremic Emergency Disposition",body:`**Disposition for uremic emergencies:**

**ADMIT ALL uremic emergencies:**
• Uremic encephalopathy → ICU
• Uremic pericarditis → Telemetry/ICU
• Significant uremic bleeding → Depends on severity

**Dialysis requirements:**
• Emergent for encephalopathy
• Daily/intensive for pericarditis
• WITHOUT heparin for pericarditis
• Slow/gentle for first HD or DDS risk

**Consultations:**
• Nephrology (always)
• Cardiology (pericarditis, tamponade)
• GI (GI bleeding)
• Neurology (seizures)

**Patient requiring new HD initiation:**
• Higher DDS risk
• Start with short (2 hr), gentle dialysis
• Daily sessions until stabilized`,citation:[11,12],calculatorLinks:[{id:"hd-dds-prevention",label:"DDS Prevention"}],next:void 0,summary:"All uremic emergencies require admission for dialysis and monitoring"}],c=[{num:1,text:"Daugirdas JT, et al. Handbook of Dialysis. 5th ed. Lippincott Williams & Wilkins; 2015."},{num:2,text:"KDOQI Clinical Practice Guidelines for Hemodialysis Adequacy. Am J Kidney Dis. 2015;66(5):884-930."},{num:3,text:"Clase CM, et al. Potassium homeostasis and management of dyskalemia in kidney diseases. Kidney Int. 2020;97(1):42-61."},{num:4,text:"Palmer BF. Managing hyperkalemia caused by inhibitors of the renin-angiotensin-aldosterone system. N Engl J Med. 2004;351(6):585-592."},{num:5,text:"Schmidli J, et al. Editor's Choice — Vascular Access: 2018 Clinical Practice Guidelines of the European Society for Vascular Surgery (ESVS). Eur J Vasc Endovasc Surg. 2018;55(6):757-818."},{num:6,text:"Lok CE, et al. KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update. Am J Kidney Dis. 2020;75(4 Suppl 2):S1-S164."},{num:7,text:"Mermel LA, et al. IDSA Guidelines for Intravascular Catheter-Related Infection. Clin Infect Dis. 2009;49(1):1-45."},{num:8,text:"Vanholder R, et al. Diagnosis, prevention and treatment of haemodialysis catheter-related bloodstream infections. Nephrol Dial Transplant. 2010;25(6):1761-1773."},{num:9,text:"Kalantar-Zadeh K, et al. Fluid retention is associated with cardiovascular mortality in chronic kidney disease. Circulation. 2009;119(5):671-679."},{num:10,text:"Felker GM, et al. Diuretic strategies in patients with acute decompensated heart failure (DOSE). N Engl J Med. 2011;364(9):797-805."},{num:11,text:"Meyer TW, Hostetter TH. Uremia. N Engl J Med. 2007;357(13):1316-1325."},{num:12,text:"Patel N, Dalal P, Panesar M. Dialysis disequilibrium syndrome: a narrative review. Semin Dial. 2008;21(5):493-498. doi:10.1111/j.1525-139X.2008.00474.x"},{num:13,text:"Alpert MA, Ravenscraft MD. Pericardial involvement in end-stage renal disease. Am J Med Sci. 2003;325(4):228-236."},{num:14,text:"Hedges SJ, et al. Evidence-based treatment recommendations for uremic bleeding. Nat Clin Pract Nephrol. 2007;3(3):138-153."},{num:15,text:"Cotter G, et al. Randomised trial of high-dose isosorbide dinitrate plus low-dose furosemide versus high-dose furosemide plus low-dose isosorbide dinitrate in severe pulmonary oedema. Lancet. 1998;351(9100):389-393."},{num:16,text:"van den Born BH, et al. ESC Council on Hypertension position document on the management of hypertensive emergencies. Eur Heart J Cardiovasc Pharmacother. 2019;5(1):37-46."},{num:17,text:"Glauser T, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. Report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr. 2016;16(1):48-61."},{num:18,text:"Lindner G, et al. Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference. Eur J Emerg Med. 2020;27(5):329-337."},{num:19,text:"BC Renal. Hemodialysis Complications guideline, updated July 2026. https://www.bcrenal.ca/resource-gallery/Documents/Provincial-Guideline_HD_Complications.pdf"}],d=a.length,e=["AEIOU Triage","Electrolytes","Access","Infection/Overload","Uremia"];export{d as HD_EMERGENCIES_NODE_COUNT,a as HD_EMERGENCIES_NODES,e as HD_EMERGENCIES_MODULE_LABELS,b as HD_EMERGENCIES_CRITICAL_ACTIONS,c as HD_EMERGENCIES_CITATIONS};
