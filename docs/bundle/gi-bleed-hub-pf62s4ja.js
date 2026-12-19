import"./shared-eyvtjz05.js";var a=[{id:"gib-start",type:"info",module:1,title:"GI Bleed Hub — Sick Check First",body:`**⚠️ 5 DO NOT MISS:**
1. **Hemorrhagic shock / massive bleed** — shock index >1, ongoing hematemesis; activate MTP.
2. **Variceal hemorrhage** — cirrhosis stigmata; octreotide + antibiotics + early endoscopy.
3. **Aortoenteric fistula** — prior aortic graft + GI bleed = catastrophic until excluded.
4. **Brisk upper bleed presenting as hematochezia** — 10–15%, more shocky; place an NG/assess. Caveat: a negative NG aspirate excludes NOTHING (≈42% sensitive for source; negative in up to 15% of actively bleeding UGIB) — EGD is the proving step, not the tube. [3, 4]
5. **Anticoagulant/antiplatelet-driven bleed** — identify agent; reverse where indicated.

Walk into the room. Before any source-finding, sort sick vs not-sick.

Open first:

- [Hub Steps Summary](#/info/gib-steps)
- [Hub Stop / Pitfalls](#/info/gib-stop)

**Scan in 30 seconds:** [1, 2]

- **General appearance** — pale, diaphoretic, end-of-bed ill, altered, vomiting blood at the door?
- **Vitals trend** (not single snapshot) — tachycardia, hypotension, narrow pulse pressure, orthostatic drop, hypoxia
- **Shock index** = HR / SBP — >1.0 = ongoing blood loss, >1.4 = massive hemorrhage posture
- **Mental status** — confused / drowsy = hypoperfusion or hepatic encephalopathy
- **Skin / stigmata** — jaundice, spider angiomata, caput, palmar erythema (cirrhosis), purpura (coag), Telangiectasias (HHT)
- **Abdomen at the door** — distended (ascites), tender (perforation/ischemia), pulsatile mass (AAA aortoenteric fistula)
- **Rectal exam early** — confirms melena vs hematochezia vs occult vs nothing

**If ANY of:** hypotension, ongoing hematemesis, melena + tachycardia, altered, lactate >4, end-of-life appearance — **start resus parallel to workup.** Bay 1, IV × 2 large-bore (16 g+), monitor, type and cross 4-6 units, lactate, [Massive Transfusion Protocol](#/tree/massive-transfusion) ready. If unstable, replace volume promptly (crystalloid first, blood as indicated) to restore tissue perfusion, and avoid over-resuscitation before hemostasis. Do not apply a fixed permissive-hypotension SBP target: ESGE 2021 sets none, and the restrictive-fluid evidence is mostly from trauma. [4]

**Four-question screen** (drives Module 2):

1. **Hematemesis or coffee-grounds?** → upper source until proven otherwise
2. **Melena (black, tarry, foul)?** → upper source ~90% of the time (transit >14 h)
3. **Hematochezia (bright red blood per rectum)?** → lower source usually, BUT brisk upper bleed can present as hematochezia in 10-15% (more shocky)
4. **Cirrhosis, varices, alcohol use, recent NSAID/anticoag/antiplatelet?** → variceal vs PUD vs anticoag-driven changes management

**Continue → Time-Critical Exclusions**`,citation:[1,2,3,4],summary:"Look, count, feel — then commit. Shock index >1 = ongoing loss. Rectal exam now.",safetyLevel:"critical",next:"gib-exclusions"},{id:"gib-exclusions",type:"question",module:2,title:"Time-Critical Exclusions — Pick the Source Pattern",body:"Pick the branch that fits best. If two fit, pick the more dangerous one. None of these are mutually exclusive — patient can have variceal + coag + AAA simultaneously.",citation:[1,2,3],options:[{label:"Hematemesis / coffee-grounds / known varices / cirrhosis",description:"Upper GI bleed — variceal vs non-variceal pathway",next:"gib-exc-ugib",urgency:"urgent"},{label:"Melena (black tarry stool) without hematemesis",description:"Upper source ~90% of the time — treat as UGIB until proven otherwise",next:"gib-exc-melena",urgency:"urgent"},{label:"Bright red blood per rectum (BRBPR) / hematochezia",description:"Lower GI bleed pathway — but rule out brisk upper bleed if shocky",next:"gib-exc-lgib"},{label:"On anticoagulant or antiplatelet + bleeding",description:"Anticoag reversal pathway in parallel with source workup",next:"gib-exc-anticoag",urgency:"urgent"},{label:"Massive bleeding / shock / shock index >1.4",description:"Massive transfusion protocol — 1:1:1 ratio, TXA, source control",next:"gib-exc-massive",urgency:"urgent"},{label:"Age ≥50 + back/abdominal pain + GI bleed + history of AAA repair",description:"Aorto-enteric fistula — herald bleed precedes exsanguination",next:"gib-exc-aef",urgency:"urgent"},{label:"Bleeding + abdominal pain out of proportion / AF / vasculopath",description:"Mesenteric ischemia mimicker — CTA before colonoscopy",next:"gib-exc-mesenteric",urgency:"urgent"},{label:"IBD flare-pattern bleeding (known UC/Crohn or first presentation)",description:"IBD-flare pathway with concurrent bleeding workup",next:"gib-exc-ibd"},{label:"Pediatric (any age) with GI bleed",description:"Peds GI bleed has a distinct differential — intussusception, Meckel, milk-protein colitis, NEC",next:"gib-exc-peds"},{label:"None of the above — stable, undifferentiated GI bleed",description:"Initial bundle + reassess, then route by pattern",next:"gib-rescue"}]},{id:"gib-exc-ugib",type:"info",module:2,title:"Upper GI Bleed Pathway",body:`Open [Upper GI Bleed](#/tree/upper-gi-bleed) consult. Glasgow-Blatchford for triage, variceal vs non-variceal cascade, endoscopy timing.

**Recognize fast:** [4]

- Hematemesis (red blood = active variceal or arterial; coffee-grounds = older blood, less brisk)
- Cirrhotic stigmata: jaundice, spider angiomata, caput, ascites, palmar erythema
- Risk factors: NSAID, ASA, anticoag, prior PUD, prior varices, H. pylori, EtOH binge
- Melena alone (no vomiting) is still upper ~90%

**Next 5 minutes:** [4, 5]

- CBC, CMP, coags, type and cross 2-6 units (more if shock)
- BUN/Cr ratio >30 favors upper source (digested protein bolus)
- 2 large-bore IVs, NPO, PPI bolus + drip (pantoprazole 80 mg IV then 8 mg/h). ACG 2021 accepts high-dose PPI given continuously OR intermittently (80 mg bolus then 40 mg 2-4×/day) — outcomes equivalent. Note ACG 2021 could reach NO recommendation for or against PRE-endoscopic PPI. [3]
- Erythromycin 250 mg IV 20-90 min before EGD (ACG 2021 conditional rec) — improves visualization and diagnostic yield and reduces repeat endoscopy; no proven effect on rebleeding or mortality. [3]
- **If cirrhotic or suspected variceal:** add octreotide 50 mcg IV bolus then 50 mcg/h infusion (continue 2-5 days once portal hypertensive bleeding confirmed, per Baveno VII and AASLD 2024) + ceftriaxone 1 g IV (SBP prophylaxis, mortality benefit) [5, 22]
- Glasgow-Blatchford ≤1 in stable patients → outpatient pathway feasible per institutional protocol. ACG 2021 (conditional): GBS 0-1 should be DISCHARGED with outpatient follow-up rather than admitted — inpatient endoscopy is not a prerequisite. [3]
- NG lavage NOT routinely needed (negative does not exclude UGIB)
- **Endoscopy timing:** within 24 h of presentation, after resuscitation. ACG 2021 deliberately dropped the old <12 h suggestion for NONvariceal UGIB — Lau (NEJM 2020, n=516, GBS ≥12) found urgent (<6 h) endoscopy did NOT lower 30-day mortality (8.9% vs 6.6%, p=0.34) and rebleeding was numerically worse. Stabilize first. Variceal bleeding is the exception: <12 h per Baveno VII / ESGE. [3, 21, 22]
- Massive hematemesis → call GI for emergent endoscopy + IR backup

**Disposition:** ICU if shock, ongoing bleeding, severe coag, cirrhosis with high-risk lesion. Floor if stable post-endoscopy with Forrest IIc/III or low-risk variceal. Glasgow-Blatchford 0-1: discharge from the ED with outpatient follow-up; endoscopy is not required before discharge (ACG 2021, conditional). Individualize for age, comorbidities, reliability, social support and access to care.`,citation:[3,4,5,21,22],summary:"Open [Upper GI Bleed](#/tree/upper-gi-bleed) — Glasgow-Blatchford triage, PPI, octreotide + ceftriaxone if variceal, endoscopy timing.",safetyLevel:"critical"},{id:"gib-exc-melena",type:"info",module:2,title:"Melena — Upper Until Proven Otherwise",body:`Melena (black, tarry, malodorous stool) is upper GI bleed ~90% of the time. Treat as UGIB workup. Right-sided colonic bleed CAN cause melena if transit >14 h, but UGIB is the safer working diagnosis.

Open [Upper GI Bleed](#/tree/upper-gi-bleed) consult.

**BUN/Cr ratio >30** further supports upper source (urea from digested hemoglobin protein).

**Do NOT call it lower without negative upper endoscopy.** Premature commitment to lower source delays the right scope and the right meds (PPI, octreotide if variceal).

**If endoscopy is unrevealing:** push enteroscopy, capsule, or CTA depending on activity. Small bowel sources (AVM, NSAID enteropathy, tumor) get missed without dedicated workup.`,citation:[4,5],summary:"Open [Upper GI Bleed](#/tree/upper-gi-bleed) consult — melena is upper ~90% of the time. BUN/Cr >30 supports.",safetyLevel:"critical"},{id:"gib-exc-lgib",type:"info",module:2,title:"Lower GI Bleed Pathway",body:`Open [Lower GI Bleed](#/tree/lower-gi-bleed) consult. Oakland score for triage, CTA vs colonoscopy timing, embolization decision.

**Red flag — brisk upper bleed presenting as hematochezia:** 10-15% of hematochezia in shocky patients is upper source. Check the four-question screen before committing to lower pathway:

1. Hemodynamically unstable + hematochezia? → suspect brisk upper, place NG and/or send for urgent EGD before colonoscopy. EGD is the proving step — a negative NG aspirate does NOT rule out an upper source (up to 15% of actively bleeding UGIB have a negative aspirate). Exception: prior aortic graft → CTA first, not EGD. [3]
2. Coffee-ground emesis or hematemesis ever during this episode? → upper
3. Known varices, cirrhosis, recent NSAID/ASA/anticoag? → upper more likely
4. BUN/Cr ratio >30? → upper

**Next 5 minutes:** [6]

- CBC, CMP, coags, type and cross 2-4 units
- 2 large-bore IVs, NPO
- Oakland score (age, sex, prior LGIB, DRE findings, HR, SBP, Hgb) — ≤8 = outpatient candidate, >8 = admit
- Massive hematochezia + shock → CTA first, then IR embolization or urgent colonoscopy depending on findings
- Stable and needs inpatient colonoscopy → nonemergent colonoscopy with bowel prep; no 24 h target (ACG 2023) [2]
- ⚠️ **ACG 2023 UPDATE (strong recommendation, moderate-quality evidence): perform a NONEMERGENT inpatient colonoscopy.** Urgent colonoscopy within 24 h has NOT been shown to improve rebleeding, mortality, transfusion requirement, or length of stay. Reserve urgent colonoscopy for ongoing hemodynamically significant bleeding not controlled by resuscitation. The [Lower GI Bleed](#/tree/lower-gi-bleed) consult carries the current ACG 2023 timing pathway — follow it over the 24 h figure above. [2]

**Disposition:** ICU if shock or active bleeding. Floor if stable for colonoscopy. Outpatient only if Oakland ≤8 + reliable follow-up.`,citation:[2,3,6],summary:"Open [Lower GI Bleed](#/tree/lower-gi-bleed) — Oakland score, but rule out brisk upper first if shocky.",safetyLevel:"critical"},{id:"gib-exc-anticoag",type:"info",module:2,title:"Anticoag/Antiplatelet + GI Bleed",body:`Open [Anticoagulation Reversal](#/tree/anticoag-reversal) consult in parallel with source workup. Reversal is independent of source identification — bleeding patient + therapeutic anticoagulant = reverse.

**Identify the agent first** — reversal differs by class:

- **Warfarin** → 4-factor PCC (Kcentra) by INR/weight + vitamin K 10 mg IV
- **Dabigatran** → idarucizumab (Praxbind) 5 g IV
- **Apixaban / rivaroxaban** → for severe or life-threatening bleeding, 4-factor PCC 2,000 units fixed dose or 25-50 U/kg (off-label use of PCC). Andexanet alfa is no longer sold in the US (sales ended December 2025)
- **Edoxaban** → 4-factor PCC 50 U/kg
- **DAPT (ASA + P2Y12)** → platelet transfusion is controversial (PATCH trial: harm in ICH; less data in GI bleed). DDAVP can be considered for ASA-induced platelet dysfunction in life-threatening bleeding.
- **Heparin/LMWH** → protamine (full reversal for UFH; partial for LMWH)

**Restart timing:** balance ongoing bleed risk vs thrombotic risk (mechanical valve, recent VTE, AF + high CHA₂DS₂-VASc). GI bleed alone is rarely sufficient to permanently discontinue — restart in 1-7 days post hemostasis depending on indication.

**Parallel:** transfuse to Hgb 7 (8 in cardiac), platelets >50k for active bleed, fibrinogen >150 for ongoing hemorrhage.`,citation:[7,8,9,20],summary:"Open [Anticoag Reversal](#/tree/anticoag-reversal) — reverse the agent, then work the source. Reversal is independent.",safetyLevel:"critical"},{id:"gib-exc-massive",type:"info",module:2,title:"Massive GI Hemorrhage",body:`Activate [Massive Transfusion Protocol](#/tree/massive-transfusion). Shock index >1.4, ongoing exsanguination, or anticipated need for >10 units in 24 h.

**Targets:** [10]

- 1:1:1 RBC:plasma:platelets ratio (start with the first balanced cooler)
- Do NOT give TXA for GI bleeding. HALT-IT (n=12,009): no reduction in death from bleeding (RR 0.99, 95% CI 0.82-1.18), more VTE (RR 1.85) and seizures (RR 1.73); the investigators conclude TXA should not be used for GI bleeding outside a randomised trial. ACG 2023 issues a STRONG recommendation AGAINST antifibrinolytics in GI bleeding. The sibling [Lower GI Bleed](#/tree/lower-gi-bleed) consult states do NOT give TXA. [2, 10]
- Calcium replacement (citrate chelation from transfused blood causes hypocalcemia — give CaCl 1 g IV every 4 units)
- Permissive hypotension SBP 90-100 mmHg until source controlled (do not over-resuscitate before hemostasis)
- Avoid hypothermia (lethal triad)
- Avoid acidosis (lactic acid + dilutional)
- Empirical IR / endoscopy / surgery activation — do not wait for stability

**Source-specific:**

- Variceal: octreotide (continue 2-5 days once portal hypertensive bleeding is confirmed) + ceftriaxone 1 g IV + emergent EGD with banding, or balloon tamponade (Blakemore/Minnesota tube) as a bridge. AASLD 2024: assess candidacy for **preemptive TIPS** at initial presentation — in selected high-risk patients it improves both bleeding control and survival. [5, 22]
- Non-variceal upper: pantoprazole drip + EGD with clip/cautery/epinephrine
- Lower: CTA + IR embolization OR urgent colonoscopy
- Aorto-enteric fistula: emergent vascular surgery + CT angiography

**HALT-IT note:** the 12,009-patient HALT-IT trial (2020 Lancet) showed TXA did not reduce death from bleeding in upper or lower GI bleed and INCREASED both venous thromboembolic events (RR 1.85) and seizures (RR 1.73). Do NOT give TXA for GI bleeding, including massive hemorrhage with hemodynamic instability, outside a randomised trial. Note that ACG 2023 goes further than "selectively" — it is a STRONG recommendation AGAINST antifibrinolytics in GI bleeding, and no guideline currently endorses routine TXA for GI hemorrhage. [2, 10]`,citation:[2,5,10,11,22],summary:"Activate [MTP](#/tree/massive-transfusion). 1:1:1 ratio. TXA selectively (HALT-IT cautions in GI bleed). Permissive hypotension until source control.",safetyLevel:"critical"},{id:"gib-exc-aef",type:"info",module:2,title:"Aorto-Enteric Fistula",body:`**Don't miss this.** History of [AAA](#/tree/aortic-aneurysm) repair (open or endovascular) + GI bleed = aorto-enteric fistula until proven otherwise. The "herald bleed" precedes exsanguination by minutes-to-days.

**Suspect when:** [12]

- Prior aortic graft (any type, any era — even 20+ years old)
- GI bleed of any volume, especially recurrent or intermittent
- Back pain, abdominal pain, sepsis (graft infection co-exists)
- Pulsatile abdominal mass + bleeding

**Workup:**

- CT angiography with arterial + delayed phases (most sensitive imaging)
- EGD only if CT non-diagnostic and patient stable — usually shows duodenal D3/D4 involvement
- **Emergent vascular surgery consult — do not wait for confirmation**
- Type and cross 6-10 units, MTP-ready

**Mortality:** 30-100% even with surgery. Time is the dominant variable. Do not anchor on UGIB pathway — order the CTA early, call vascular early.

**Same considerations apply to primary aorto-enteric fistula** (no prior surgery) in patients with untreated large AAA + GI bleed. Rare but identical workup.`,citation:[12,13],summary:"Prior aortic graft + GI bleed = aorto-enteric fistula. CTA + vascular surgery NOW. Herald bleed precedes exsanguination.",safetyLevel:"critical"},{id:"gib-exc-mesenteric",type:"info",module:2,title:"Mesenteric Ischemia + GI Bleed",body:`Open [Mesenteric Ischemia](#/tree/mesenteric-ischemia) consult. Pain out of proportion + AF / vasculopath / postprandial pain + GI bleed = mesenteric ischemia until proven otherwise.

**Why this matters:** [14]

- Colonoscopy in active mesenteric ischemia can perforate ischemic bowel
- Resus alone delays the lethal diagnosis
- Lactate may be normal early (5-15% have normal lactate at presentation in arterial mesenteric ischemia) — treat lactate as a LATE marker of transmural infarction, never as a rule-out. A normal lactate does not exclude AMI. Get the CTA. [14]
- D-dimer is sensitive but non-specific

**Workup:**

- CTA mesenteric with arterial + portal venous phases — gold standard, do this BEFORE colonoscopy
- Empirical heparin if AF or arterial thromboembolism suspected (and no contraindication)
- Vascular surgery + IR consult
- NPO, broad-spectrum antibiotics (bowel ischemia → bacterial translocation)

**Patterns:**

- Acute arterial (embolic) — sudden severe pain, AF, prior embolism
- Acute arterial (thrombotic) — gradual onset, atherosclerosis, postprandial pain history
- Mesenteric venous thrombosis — younger, hypercoagulable, subacute
- NOMI (non-occlusive) — shock, vasopressors, cocaine, ergotism

GI bleed can be the lead symptom in any of these. Don't let the bleed anchor you to a colonoscopy-first pathway.`,citation:[14,15],summary:"Open [Mesenteric Ischemia](#/tree/mesenteric-ischemia) — CTA before colonoscopy. Pain out of proportion + bleed.",safetyLevel:"critical"},{id:"gib-exc-ibd",type:"info",module:2,title:"IBD Flare with Bleeding",body:`Open [IBD Flare](#/tree/ibd-flare) consult. UC and Crohn flares can present with significant lower GI bleed; severe UC flare is its own emergency.

**Recognize severe flare (Truelove-Witts):** [16]

- ≥6 bloody stools/day
- AND any of: temp >37.8°C, HR >90, Hgb <10.5 g/dL, ESR >30

**Workup:**

- CBC, CMP, ESR, CRP, lactate, blood cultures if febrile
- Stool studies: C. diff PCR + bacterial pathogens + ova/parasites (C. diff coinfection up to 5% in severe flare)
- KUB or CT to assess for toxic megacolon (transverse colon >6 cm), perforation
- Gastroenterology + colorectal surgery consult for severe flare

**Treatment in ED:**

- IV methylprednisolone 60 mg IV once daily (or hydrocortisone 100 mg IV q6h) — equivalent regimens per ACG severe UC guideline; methylprednisolone is dosed as a 60 mg/day total, NOT q6h
- IV fluids, transfuse if Hgb <7 (8 in cardiac)
- Empirical antibiotics if febrile or perforation suspected (ceftriaxone + metronidazole)
- Hold all anti-motility agents (loperamide, diphenoxylate, anticholinergics) — can precipitate toxic megacolon
- DVT prophylaxis (IBD flare carries high VTE risk even with active bleeding — controversial but recommended in stable bleeding per ACG)

**Refractory:** infliximab or cyclosporine rescue within 3-5 days; colectomy if no response.`,citation:[16,17,20],summary:"Open [IBD Flare](#/tree/ibd-flare) consult. Truelove-Witts for severity. Hold anti-motility. Always test for C. diff.",safetyLevel:"critical"},{id:"gib-exc-peds",type:"info",module:2,title:"Pediatric GI Bleed",body:`Pediatric GI bleed has its own differential. Adult deep-dives don't apply directly.

**Age-based differential:** [18]

- **Neonate (0-30 d):** swallowed maternal blood (NPO + Apt test), NEC ([Neonatal Resus](#/tree/neonatal-resus)), milk-protein allergy, vitamin K deficiency, malrotation/volvulus
- **Infant (1-12 mo):** [intussusception](#/tree/intussusception), milk-protein colitis, Meckel diverticulum, anal fissure
- **Toddler (1-5 y):** [intussusception](#/tree/intussusception) (rare beyond 3 y), Meckel diverticulum (painless brisk LGIB), juvenile polyps, infectious colitis (HUS — [Peds STEC/HUS](#/tree/peds-stec-hus))
- **School-age + adolescent:** IBD, polyps, infectious colitis, AVM, Mallory-Weiss, peptic ulcer (uncommon)

**Workup pearls:**

- Currant-jelly stool + colicky pain + lethargy → intussusception (US first, then air enema)
- Painless brisk LGIB in toddler → Meckel scan (technetium-99m pertechnetate)
- Bloody diarrhea after E. coli exposure → STEC, watch for HUS (Hgb, plt, Cr, LDH, haptoglobin)
- Newborn with bloody emesis → Apt test (alkali denaturation distinguishes fetal Hgb from swallowed maternal)
- Vitamin K-deficient bleeding in unimmunized newborn or post-discharge home-birth

**Resuscitation:** weight-based fluids (20 mL/kg LR), transfuse 10 mL/kg PRBC, age-specific shock thresholds (early tachycardia, late hypotension in peds).

GI consult + peds surgery early for any persistent or massive peds GI bleed.`,citation:[18,19],summary:"Peds GI bleed = different differential. Age-driven. [Intussusception](#/tree/intussusception), Meckel, NEC, milk-protein, [Peds STEC/HUS](#/tree/peds-stec-hus).",safetyLevel:"critical"},{id:"gib-rescue",type:"info",module:3,title:"Initial Bundle (Stable, Undifferentiated)",body:`**Bundle for the stable, undifferentiated GI bleeder.** Use while waiting for the source pattern to declare.

**Resus:**

- 2 large-bore IVs (16 g+), NPO
- Type and cross 2-4 units
- **Transfusion threshold: restrictive, Hgb <7 g/dL; <8 g/dL is reasonable with pre-existing cardiovascular disease.** Villanueva (NEJM 2013, n=921) showed lower 45-day mortality and less rebleeding with the restrictive strategy, most strongly in Child-Pugh A/B cirrhotics — over-transfusion raises portal pressure and worsens variceal bleeding. Transfuse earlier in the exsanguinating, hemodynamically unstable patient. [3, 20]
- Initial fluid bolus 500-1000 mL LR (avoid over-resuscitation; dilutes coag factors)
- Permissive hypotension (SBP 90-100) until hemostasis

**Labs:** [4, 6]

- CBC (baseline Hgb may UNDER-estimate active bleed before hemodilution)
- BMP/CMP (BUN/Cr ratio >30 suggests upper)
- INR/PTT, fibrinogen
- Lactate (perfusion + ischemia)
- Type and cross 2-4 units
- LFTs (cirrhotic vs not)
- Lipase (if abdominal pain)
- Troponin + ECG (demand ischemia in anemic patients, esp. age >50)

**Meds while waiting:**

- Pantoprazole 80 mg IV bolus + 8 mg/h drip (any presumed UGIB). ACG 2021 accepts intermittent high-dose PPI (80 mg bolus then 40 mg 2-4×/day) as an equivalent alternative to the drip, and could reach NO recommendation for or against PRE-endoscopic PPI at all — do not let the drip delay resuscitation or the scope. [3]
- Octreotide 50 mcg IV bolus + 50 mcg/h drip (continue 2-5 days once portal hypertensive bleeding is confirmed) + ceftriaxone 1 g IV — if any concern for variceal bleed [5, 22]
- Erythromycin 250 mg IV 20-90 min before a planned EGD — prokinetic, clears the gastric field, improves diagnostic yield (ACG 2021 conditional rec) [3]
- Hold NSAIDs, antiplatelets, anticoagulants pending reversal decision
- ⚠️ Do NOT add TXA to this bundle. ACG 2023 gives a STRONG recommendation against antifibrinolytics in GI bleeding; HALT-IT showed no mortality benefit with more VTE and seizures. [2, 10]
- Antiemetic (ondansetron 4-8 mg IV) — vomiting can worsen variceal bleed

**Risk stratification scores:**

- Glasgow-Blatchford (UGIB) — ≤1 → outpatient consideration
- Oakland (LGIB) — ≤8 → outpatient consideration
- Rockall (UGIB post-endoscopy)
- Shock index = HR/SBP — >1 = ongoing loss

**Continue → Reassess at 30-60 minutes**`,citation:[2,3,4,5,6,10,20,22],summary:"Bundle = IVs + NPO + T&C + PPI + octreotide if cirrhotic + risk score. Permissive hypotension until hemostasis.",safetyLevel:"critical",next:"gib-rescue-reassess"},{id:"gib-rescue-reassess",type:"question",module:3,title:"Reassess at 30-60 Minutes",body:`Reassess vitals, mental status, ongoing bleed activity (NG aspirate, repeat DRE, stool log), labs returning.

**Pattern changes the plan:**`,citation:[4,6],options:[{label:"Ongoing bleed / dropping vitals / Hgb falling",description:"Escalate — MTP, source-specific call (GI / IR / surgery)",next:"gib-exc-massive",urgency:"urgent"},{label:"New hematemesis or melena emerged",description:"Upper pathway",next:"gib-exc-ugib"},{label:"New BRBPR / hematochezia emerged",description:"Lower pathway (rule out brisk upper if shocky)",next:"gib-exc-lgib"},{label:"Stable + transfused + clear source pattern",description:"Continue to Imaging / Source Control",next:"gib-imaging"},{label:"Stable + no source pattern + bleed stopped",description:"Continue to Disposition (admit obs vs floor)",next:"gib-dispo"}]},{id:"gib-imaging",type:"info",module:4,title:"Imaging + Source Control Strategy",body:`**Match imaging to phenotype — don't shotgun.**

**Upper source suspected:**

- Endoscopy (EGD) — within 24 h for stable, 12 h for cirrhotic, ASAP for shock or active bleed [4]
- ⚠️ Do NOT chase a sub-12 h scope in NONvariceal UGIB. ACG 2021 deliberately deleted the 2012 "<12 h may be considered" language; Lau (NEJM 2020, n=516, GBS ≥12) found urgent (<6 h) endoscopy did not lower 30-day mortality (8.9% vs 6.6%, p=0.34) and rebleeding was numerically worse. Resuscitate and correct comorbidities first, then scope within 24 h. The 12 h window is a VARICEAL quality indicator (Baveno VII / ESGE), not a general UGIB target. [3, 21, 22]
- Erythromycin 250 mg IV 20-90 min pre-EGD as a prokinetic to clear the gastric field — improves visualization and diagnostic yield, reduces repeat endoscopy (ACG 2021 conditional rec) [3]
- CT angiography if endoscopy non-diagnostic or unable

**Lower source suspected, stable:**

- Colonoscopy within 24 h with bowel prep [6]
- ⚠️ **ACG 2023 supersedes that timing (strong recommendation, moderate-quality evidence): NONEMERGENT inpatient colonoscopy.** Urgent colonoscopy within 24 h does not improve rebleeding, mortality, transfusion requirement, or length of stay; in stable patients colonoscopy within 14 days is as effective as within 24 h. Reserve urgent colonoscopy for ongoing hemodynamically significant bleeding not controlled by resuscitation. [2]
- CT angiography if active bleed and unable to prep

**Lower source suspected, unstable / massive bleed:**

- CTA first (85-90% sensitive for active bleeding at rates ≥0.3-0.5 mL/min) [2]
- IR embolization if active extravasation localized
- Urgent colonoscopy if CTA negative but bleeding ongoing
- Surgery if both fail (rare)

**Aorto-enteric fistula suspected:**

- CTA arterial + delayed phases
- Vascular surgery NOW

**Mesenteric ischemia suspected:**

- CTA arterial + portal venous phases
- Vascular surgery + IR

**Capsule endoscopy / push enteroscopy:**

- For obscure GI bleed (negative EGD + colonoscopy)
- Inpatient or outpatient depending on stability

**Tagged RBC scan / nuclear scintigraphy:**

- Slow intermittent bleeding (>0.1 mL/min)
- Less useful in acute setting; can localize roughly

**Continue → Disposition**`,citation:[2,3,4,5,6,21,22],summary:"Phenotype drives imaging. EGD for upper, colonoscopy for lower stable, CTA for unstable lower, CTA + vascular for AEF/mesenteric.",safetyLevel:"critical",next:"gib-dispo"},{id:"gib-dispo",type:"question",module:5,title:"Disposition",body:"Match disposition to stability, source pattern, scope availability, and follow-up.",citation:[4,6],options:[{label:"ICU — shock, ongoing bleed, MTP, cirrhotic with high-risk lesion",description:"Continuous monitoring, transfusion, urgent endoscopy/IR/surgery",next:"gib-dispo-icu",urgency:"urgent"},{label:"Floor admit — stable post-endoscopy, low-risk lesion, observation",description:"Glasgow-Blatchford >1 OR Oakland >8 OR transfused",next:"gib-dispo-floor"},{label:"Obs / ED-obs — stable, low-risk score, awaiting outpatient endoscopy",description:"Glasgow-Blatchford ≤1 with reliable follow-up; serial Hgb + DRE",next:"gib-dispo-obs"},{label:"Discharge — outpatient colonoscopy plan, low Oakland, reliable",description:"Hemodynamically stable + Oakland ≤8 + GI follow-up arranged + return precautions",next:"gib-dispo-discharge"}]},{id:"gib-dispo-icu",type:"info",module:5,title:"ICU Admit",body:`**ICU criteria:**

- Hemodynamic instability (SBP <90, shock index >1)
- Ongoing active bleed
- Massive transfusion activation
- Cirrhotic with variceal bleed (high mortality)
- Forrest Ia/Ib lesion post-endoscopy
- Aorto-enteric fistula
- Mesenteric ischemia

**ICU bundle:**

- Arterial line, central line if pressors needed
- Continuous monitoring, serial Hgb q4-6h
- Standing PPI drip + octreotide if variceal
- Ceftriaxone 1 g IV every 24 h for cirrhotic with GI bleed, up to 5 days. Stop sooner once bleeding is controlled and there is no active infection (AASLD 2024). Tailor to local resistance patterns. [5, 22]
- Coordinated GI + IR + surgery on call
- DVT prophylaxis decision: mechanical (SCDs) safe; pharmacologic held until 24-48 h hemostatic

[Massive Transfusion Protocol](#/tree/massive-transfusion) if criteria still met.`,citation:[4,5,6,10,22],summary:"ICU for shock, ongoing bleed, MTP, variceal cirrhotic, AEF, mesenteric. Bundle includes PPI drip + octreotide + ceftriaxone if variceal.",safetyLevel:"critical"},{id:"gib-dispo-floor",type:"info",module:5,title:"Floor Admit",body:`**Floor criteria:**

- Hemodynamically stable
- Bleeding source identified and low-risk (Forrest IIc/III, post-banding, post-cautery)
- Transfused 1-3 units, stable post-transfusion
- Oakland >8 OR Glasgow-Blatchford >1
- Comorbidities requiring inpatient monitoring (CHF, CKD, severe anemia)

**Floor bundle:**

- Telemetry, serial Hgb q12h initially
- PPI: after endoscopic hemostasis of an ulcer, complete 72 h of high-dose PPI (80 mg bolus then 8 mg/h, or 40 mg 2-4 times daily) before stepping down to BID PO through day 14. Low-risk lesions (Forrest IIc/III): standard oral PPI from the start
- Diet advancement per GI (clears → full liquids → soft → regular)
- Anticoag restart decision per primary team (typically 1-7 days post hemostasis)
- GI follow-up in 2-4 weeks (H. pylori testing, repeat scope per pathology)`,citation:[4,6,7],summary:"Floor: stable post-endoscopy with low-risk lesion. Telemetry, PPI BID, diet advance, anticoag restart per team."},{id:"gib-dispo-obs",type:"info",module:5,title:"Observation / ED-Obs",body:`**Obs criteria:**

- Hemodynamically stable from arrival
- No active bleeding
- Glasgow-Blatchford ≤1 OR Oakland ≤8 in non-anticoagulated patient
- Reliable patient + caregiver + follow-up
- Concern for outpatient endoscopy compliance OR need for serial Hgb 12-24 h

**Obs bundle:**

- Serial vitals q4h, serial Hgb at 6-12 h
- PPI PO BID
- Discharge criteria: stable Hgb, tolerating PO, ambulating, no recurrent bleed evidence on serial DRE
- Outpatient GI consult scheduled within 1 week before discharge from obs

**Convert to admit if:** any Hgb drop >1 g/dL, vital changes, recurrent visible bleed, inability to tolerate PO.`,citation:[4,6],summary:"Obs: stable + low score + reliable patient. Serial Hgb. Discharge from obs with GI in 1 week."},{id:"gib-dispo-discharge",type:"info",module:5,title:"Discharge (Low-Risk)",body:`**Discharge criteria (rare in acute presentation; usually post-obs):**

- Hemodynamically stable throughout ED stay
- Glasgow-Blatchford ≤1 (UGIB) OR Oakland ≤8 (LGIB)
- No active bleeding, stable Hgb
- Not on anticoagulant OR reversal completed + bleeding stopped
- Reliable patient with phone access, caregiver, transportation
- GI follow-up scheduled within 1 week with outpatient endoscopy
- Tolerating PO
- Pre-discharge DRE no active bleed

**Discharge meds:**

- PPI PO BID for 4-8 weeks (suspected PUD)
- H. pylori testing/treatment plan documented if UGIB suspected
- Iron supplementation if Hgb <11
- Anticoagulant restart plan documented with primary team

**Written return precautions (mandatory):**

- Hematemesis or coffee-ground vomiting
- Black tarry stool
- Bright red blood per rectum >small streak
- Lightheadedness, syncope, weakness
- Chest pain, dyspnea
- Tachycardia, fever

Return precautions sheet signed. Follow-up appointment confirmed before walking out — not "will call."`,citation:[4,6],summary:"Discharge only for low Glasgow-Blatchford/Oakland + stable + GI follow-up arranged + WRITTEN return precautions."}],b=["Sick Check","Time-Critical Exclusions","Initial Bundle + Reassess","Imaging + Source Control","Disposition"],c=[{num:1,text:"Wuerth BA, Rockey DC. Changing Epidemiology of Upper Gastrointestinal Hemorrhage in the Last Decade: A Nationwide Analysis. Dig Dis Sci. 2018;63(5):1286-1293."},{num:2,text:"Sengupta N, Feuerstein JD, Jairath V, et al. Management of Patients With Acute Lower Gastrointestinal Bleeding: An Updated ACG Guideline. Am J Gastroenterol. 2023;118(2):208-231. (Supersedes Strate/Gralnek ACG 2016.)"},{num:3,text:"Laine L, Barkun AN, Saltzman JR, et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917."},{num:4,text:"Gralnek IM, Stanley AJ, Morris AJ, et al. ESGE Guideline: Diagnosis and management of nonvariceal upper gastrointestinal hemorrhage. Endoscopy. 2021;53(3):300-332."},{num:5,text:"Kaplan DE, Ripoll C, Thiele M, et al. AASLD Practice Guidance on risk stratification and management of portal hypertension and varices in cirrhosis. Hepatology. 2024;79(5):1180-1211. (Supersedes Garcia-Tsao AASLD 2017.)"},{num:6,text:"Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: BSG guidelines. Gut. 2019;68(5):776-789."},{num:7,text:"Sengupta N, Feuerstein JD, Patwardhan VR, et al. The Risks of Thromboembolism vs. Recurrent Gastrointestinal Bleeding After Interruption of Systemic Anticoagulation in Hospitalized Inpatients With Gastrointestinal Bleeding. Am J Gastroenterol. 2015;110(2):328-335."},{num:8,text:"Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants. J Am Coll Cardiol. 2020;76(5):594-622."},{num:9,text:"Connolly SJ, Crowther M, Eikelboom JW, et al. Full Study Report of Andexanet Alfa for Bleeding Associated with Factor Xa Inhibitors (ANNEXA-4). N Engl J Med. 2019;380(14):1326-1335."},{num:10,text:"HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927-1936."},{num:11,text:"Cannon JW, Khan MA, Raja AS, et al. Damage control resuscitation in patients with severe traumatic hemorrhage: a practice management guideline from the EAST. J Trauma Acute Care Surg. 2017;82(3):605-617."},{num:12,text:"Saers SJ, Scheltinga MR. Primary aortoenteric fistula. Br J Surg. 2005;92(2):143-152."},{num:13,text:"Bergqvist D, Björck M. Secondary arterioenteric fistulation - a systematic literature analysis. Eur J Vasc Endovasc Surg. 2009;37(1):31-42."},{num:14,text:"Bala M, Catena F, Kashuk J, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17(1):54. (Supersedes WSES 2017.)"},{num:15,text:"Acosta S, Björck M. Modern treatment of acute mesenteric ischaemia. Br J Surg. 2014;101(1):e100-e108."},{num:16,text:"Rubin DT, Ananthakrishnan AN, Siegel CA, et al. ACG Clinical Guideline: Ulcerative Colitis in Adults. Am J Gastroenterol. 2019;114(3):384-413."},{num:17,text:"Truelove SC, Witts LJ. Cortisone in ulcerative colitis; final report on a therapeutic trial. Br Med J. 1955;2(4947):1041-1048."},{num:18,text:"Romano C, Oliva S, Martellossi S, et al. Pediatric gastrointestinal bleeding: Perspectives from the Italian Society of Pediatric Gastroenterology. World J Gastroenterol. 2017;23(8):1328-1337."},{num:19,text:"Pai AK, Fox VL. Gastrointestinal Bleeding and Management. Pediatr Clin North Am. 2017;64(3):543-561."},{num:20,text:"Villanueva C, Colomo A, Bosch A, et al. Transfusion Strategies for Acute Upper Gastrointestinal Bleeding. N Engl J Med. 2013;368(1):11-21."},{num:21,text:"Lau JYW, Yu Y, Tang RSY, et al. Timing of Endoscopy for Acute Upper Gastrointestinal Bleeding. N Engl J Med. 2020;382(14):1299-1308."},{num:22,text:"de Franchis R, Bosch J, Garcia-Tsao G, et al. Baveno VII - Renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959-974."}],d=[{text:"Sick check + vitals trend + shock index BEFORE any source workup — shock index >1 = ongoing loss",nodeId:"gib-start"},{text:"Rectal exam early — confirms melena vs hematochezia vs occult vs nothing",nodeId:"gib-start"},{text:"Two large-bore IVs (16 g+), type and cross 2-6 units depending on stability",nodeId:"gib-rescue"},{text:"Permissive hypotension SBP 90-100 until source controlled — don't over-resuscitate before hemostasis",nodeId:"gib-rescue"},{text:"Melena is upper ~90% of the time — don't prematurely commit to lower pathway",nodeId:"gib-exc-melena"},{text:"Hematochezia + shock — rule out brisk upper bleed before colonoscopy (10-15% are upper)",nodeId:"gib-exc-lgib"},{text:"Prior aortic graft + GI bleed = aorto-enteric fistula until proven otherwise — CTA + vascular surgery NOW",nodeId:"gib-exc-aef"},{text:"Anticoagulant reversal is independent of source identification — reverse the agent while working source",nodeId:"gib-exc-anticoag"},{text:"Cirrhotic / variceal suspicion → octreotide + ceftriaxone 1 g IV (mortality benefit, SBP prophylaxis)",nodeId:"gib-exc-ugib"},{text:"HALT-IT: TXA did NOT reduce GI bleed mortality and INCREASED VTE — use selectively, not reflexively",nodeId:"gib-exc-massive"},{text:"BUN/Cr ratio >30 supports upper source (digested protein bolus)",nodeId:"gib-exc-melena"},{text:"Hold anti-motility agents in IBD flare — can precipitate toxic megacolon",nodeId:"gib-exc-ibd"},{text:"Pediatric GI bleed has its own age-based differential — adult algorithms don't apply directly",nodeId:"gib-exc-peds"},{text:"Glasgow-Blatchford ≤1 (UGIB) and Oakland ≤8 (LGIB) define low-risk outpatient pathway candidates",nodeId:"gib-dispo"},{text:"Hub is a triage map, not a treatment playbook — commit to a phenotype then leave the hub for the deep-dive",nodeId:"gib-start"}],e=a.length;export{e as GI_BLEED_HUB_NODE_COUNT,a as GI_BLEED_HUB_NODES,b as GI_BLEED_HUB_MODULE_LABELS,d as GI_BLEED_HUB_CRITICAL_ACTIONS,c as GI_BLEED_HUB_CITATIONS};
