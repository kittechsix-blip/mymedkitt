import"./shared-5v15kf1h.js";var b=[{text:"DO NOT give diuretics for OHSS ascites - worsens hemoconcentration",nodeId:"ohss-why-no-diuretics"},{text:"VTE prophylaxis required for all moderate-severe OHSS (enoxaparin 40mg SC daily)",nodeId:"ohss-vte-prophylaxis"},{text:"Hematocrit >45% = severe OHSS requiring hospitalization",nodeId:"ohss-severe"},{text:"Therapeutic paracentesis if respiratory compromise or tense ascites",nodeId:"ohss-paracentesis"},{text:"Ovarian torsion risk 6-16% in severe OHSS - high suspicion for unilateral pain",nodeId:"ohss-torsion"},{text:"Albumin 25% 50-100g IV for severe hemoconcentration or with large-volume paracentesis",nodeId:"ohss-fluid-management"}],a=[{id:"ohss-start",type:"info",module:1,title:"OHSS Overview",body:`**Ovarian Hyperstimulation Syndrome (OHSS) is an iatrogenic complication of ovarian stimulation** - most commonly from IVF/ART.

**Key Concept:** OHSS results from exaggerated ovarian response to gonadotropin stimulation, leading to VEGF-mediated capillary leak and third-spacing.

**Timing:** [1,2]
- **Early OHSS:** 3-7 days after hCG trigger (before embryo transfer)
- **Late OHSS:** 12-17 days after hCG (due to endogenous hCG from pregnancy)
- Can present up to 2 weeks after oocyte retrieval

**Epidemiology:** [1]
- Mild OHSS: 20-33% of stimulated cycles
- Moderate OHSS: 3-6%
- Severe OHSS: 0.1-2%

**Why ED matters:** [3]
- Can mimic acute abdomen, peritonitis, ectopic pregnancy
- Life-threatening if severe (VTE, renal failure, ARDS)
- Often presents when REI clinic is closed

Related: [IVF Complications consult](#/tree/ivf).`,citation:[1,2,3],calculatorLinks:[{id:"ohss-severity",label:"OHSS Severity Classification"},{id:"ohss-fluid",label:"Fluid/Electrolyte Guide"},{id:"ohss-vte",label:"VTE Prophylaxis in OHSS"},{id:"ohss-admission",label:"Admission Criteria"}],next:"ohss-history",summary:"Iatrogenic IVF complication from VEGF-mediated capillary leak — early (3-7d post-hCG) or late (12-17d); can mimic acute abdomen, life-threatening if severe",skippable:!0},{id:"ohss-history",type:"info",module:1,title:"Key History Questions",body:`**Essential history for suspected OHSS:** [1,2]

**IVF/ART Timeline:**
- Date of last menstrual period
- Date of hCG trigger injection
- Date of oocyte retrieval (egg retrieval)
- Did embryo transfer occur? (affects management)
- Has she had a positive pregnancy test?

**Risk Factors for OHSS:** [1,3]
| Factor | Risk Increase |
|--------|---------------|
| Young age (<35) | High |
| Low BMI | High |
| PCOS | Very high |
| High antral follicle count | High |
| Previous OHSS | Very high |
| High estradiol (>3500 pg/mL) | High |
| Large number of follicles (>14) | High |

**Ask about:**
- Medications (gonadotropins, hCG, clomiphene, letrozole)
- Prior OHSS episodes
- Amount and timing of fluid intake
- Urine output (oliguria is concerning)`,citation:[1,2,3],next:"ohss-presentation",summary:"Key history: hCG trigger date, oocyte retrieval date, embryo transfer status, pregnancy test; risk factors: young, low BMI, PCOS, prior OHSS"},{id:"ohss-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Signs and Symptoms of OHSS:** [1,2,3]

**Abdominal Symptoms (most common):**
- Bloating and abdominal distension
- Abdominal pain (lower, bilateral)
- Nausea and vomiting
- Diarrhea

**Respiratory Symptoms:**
- Dyspnea (pleural effusion or ARDS)
- Decreased breath sounds at bases
- Tachypnea

**Systemic Signs:**
- Weight gain (>1 kg/day from third-spacing)
- Decreased urine output (<500 mL/24h)
- Hypotension (intravascular depletion)
- Tachycardia

**Physical Exam Findings:**
- Enlarged, tender ovaries (can be 10-12 cm or larger)
- Ascites (shifting dullness, fluid wave)
- Peripheral edema
- Pleural effusion (usually right-sided)

**Caution:** Avoid aggressive pelvic exam - enlarged ovaries are fragile and prone to torsion or rupture.`,citation:[1,2,3],next:"ohss-ddx",summary:"Bloating, bilateral lower pain, N/V, weight gain >1kg/day, oliguria, hypotension, tachycardia — avoid aggressive pelvic exam (fragile ovaries)"},{id:"ohss-ddx",type:"info",module:1,title:"Differential Diagnosis",body:`**Must rule out before diagnosing OHSS:** [2,3]

**Critical to Exclude:**

**Ovarian Torsion:** [4]
- Sudden, severe unilateral pain
- Nausea/vomiting
- Absent or decreased Doppler flow to ovary
- OHSS increases torsion risk (enlarged, heavy ovaries)

**Ectopic Pregnancy:**
- Positive pregnancy test + pelvic pain
- Ultrasound showing no intrauterine pregnancy
- Can coexist with OHSS (heterotopic pregnancy)

**Ruptured Ovarian Cyst:**
- Acute onset pain
- Free fluid in pelvis
- May need surgical intervention if hemorrhagic

**Other Considerations:**
- Appendicitis
- Pelvic inflammatory disease
- Peritonitis from other causes
- Pulmonary embolism (OHSS is hypercoagulable state)

**Key:** Always get pelvic ultrasound. Always check pregnancy test.`,citation:[2,3,4],next:"ohss-branch-severity",summary:"Exclude torsion (sudden unilateral pain, absent Doppler), ectopic pregnancy, ruptured cyst, PE — always get pelvic US and pregnancy test",safetyLevel:"warning"},{id:"ohss-branch-severity",type:"question",module:2,title:"Severity Assessment",body:`**Classify OHSS severity based on clinical and laboratory findings.** [1,5]

Severity determines disposition and management intensity.

**Select the severity category that best matches patient presentation:**`,citation:[1,5],summary:"Classify severity to determine disposition: mild (outpatient), moderate (may need admission), severe (Hct>45%, admit), critical (ICU)",options:[{label:"Mild OHSS",description:"Bloating, mild pain, ovaries <8 cm, no lab abnormalities",next:"ohss-mild"},{label:"Moderate OHSS",description:"Moderate pain, N/V, US evidence of ascites, ovaries 8-12 cm",next:"ohss-moderate",urgency:"urgent"},{label:"Severe OHSS",description:"Clinical ascites, oliguria, Hct >45%, or dyspnea from pleural effusion",next:"ohss-severe",urgency:"critical"},{label:"Critical OHSS",description:"Renal failure, VTE, ARDS, or anasarca",next:"ohss-critical",urgency:"critical"}]},{id:"ohss-mild",type:"info",module:2,title:"Mild OHSS",body:`**Mild OHSS Classification:** [1,5]

**Clinical Features:**
- Abdominal bloating and discomfort
- Mild abdominal pain
- Ovarian size <8 cm on ultrasound

**Laboratory Findings:**
- Normal hematocrit (<45%)
- Normal WBC (<15,000)
- Normal creatinine
- No electrolyte abnormalities

**Ultrasound:**
- Mildly enlarged ovaries
- No or minimal free fluid

**Prognosis:**
- Self-limiting in 7-10 days
- Can be managed outpatient
- Rarely progresses if not pregnant

**Management:** Supportive care, oral hydration, activity restriction`,citation:[1,5],next:"ohss-pathophys",summary:"Mild: bloating, mild pain, ovaries <8cm, normal labs — self-limiting 7-10 days, outpatient supportive care",skippable:!0},{id:"ohss-moderate",type:"info",module:2,title:"Moderate OHSS",body:`**Moderate OHSS Classification:** [1,5]

**Clinical Features:**
- Moderate abdominal pain
- Nausea and vomiting
- Abdominal distension
- Weight gain 2-5 kg

**Laboratory Findings:**
- Hematocrit may be elevated (but <45%)
- WBC 10,000-15,000
- Normal or mildly elevated creatinine

**Ultrasound:**
- Ovarian size 8-12 cm
- Ultrasound evidence of ascites

**Key Features Distinguishing from Severe:**
- No significant hemoconcentration
- Urine output maintained
- No respiratory symptoms

**Management:** May require brief hospitalization. IV fluids, close monitoring.`,citation:[1,5],next:"ohss-pathophys",summary:"Moderate: N/V, ovaries 8-12cm, US ascites, Hct may be elevated but <45% — may require brief hospitalization for IV fluids"},{id:"ohss-severe",type:"info",module:2,title:"Severe OHSS",body:`**Severe OHSS Classification:** [1,5,6]

**Clinical Features:**
- Tense ascites
- Severe abdominal pain
- Persistent nausea/vomiting
- Oliguria (<500 mL/24h or <30 mL/h)
- Dyspnea (pleural effusion)
- Weight gain >5 kg

**Laboratory Findings - KEY MARKERS:**
| Finding | Value | Significance |
|---------|-------|---------------|
| Hematocrit | >45% | Hemoconcentration |
| WBC | >15,000 | Inflammation |
| Creatinine | >1.0-1.6 mg/dL | Prerenal AKI |
| Na+ | <135 | Dilutional |
| K+ | >5.0 | Reduced clearance |
| Albumin | <3.0 | Capillary leak |

**Ultrasound:**
- Ovaries >12 cm
- Significant ascites
- Possible pleural effusion

**THIS IS A MEDICAL EMERGENCY - ADMIT TO HOSPITAL**`,citation:[1,5,6],next:"ohss-pathophys",summary:"Severe: Hct >45%, oliguria, tense ascites, dyspnea, ovaries >12cm — MEDICAL EMERGENCY requiring hospitalization",safetyLevel:"critical"},{id:"ohss-critical",type:"info",module:2,title:"Critical OHSS",body:`**Critical OHSS - Life-Threatening:** [1,5,6]

**Defining Features:**

**Thromboembolic Events:**
- DVT, PE (most common)
- Arterial thrombosis (stroke, MI) - RARE but described
- VTE risk 10-100x increased

**Acute Respiratory Distress Syndrome (ARDS):**
- Severe hypoxia requiring high-flow O2 or intubation
- Bilateral infiltrates on CXR

**Renal Failure:**
- Creatinine >1.6 mg/dL
- Oliguria/anuria despite fluids
- May require hemodialysis

**Anasarca:**
- Massive total body edema
- Significant ascites requiring repeated paracentesis

**Laboratory:**
- Hematocrit >55%
- Creatinine >1.6
- Hyponatremia <125

**REQUIRES ICU ADMISSION**
Consult: REI, Nephrology, Pulm/Critical Care, Hematology`,citation:[1,5,6],next:"ohss-pathophys",summary:"Critical: VTE (10-100x risk), ARDS, renal failure (Cr>1.6), anasarca, Hct>55% — requires ICU with multidisciplinary consults",safetyLevel:"critical"},{id:"ohss-pathophys",type:"info",module:3,title:"Pathophysiology",body:`**Understanding the mechanism guides treatment:** [1,6,7]

**The VEGF Cascade:**
1. hCG administration triggers massive ovarian VEGF release
2. VEGF increases vascular permeability
3. Capillary leak causes third-spacing of fluid
4. Intravascular depletion despite total body fluid overload

**Key Pathophysiologic Events:**

**Third-Spacing:**
- Fluid shifts to peritoneal cavity (ascites)
- Pleural effusions (usually right-sided)
- Pericardial effusion (rare)

**Hemoconcentration:**
- Plasma volume depletion
- Elevated Hct (>45% indicates severe disease)
- Increased blood viscosity

**Hypercoagulability:** [8]
- Hemoconcentration + estrogen = VTE risk
- BOTH arterial AND venous thrombosis
- Sites: cerebral, coronary, extremity, PE

**Renal Effects:**
- Prerenal AKI from volume depletion
- Reduced GFR
- Ascites can cause abdominal compartment syndrome`,citation:[1,6,7,8],next:"ohss-why-no-diuretics",summary:"VEGF-mediated capillary leak causes third-spacing with intravascular depletion — hemoconcentration drives VTE risk (both arterial and venous)",skippable:!0},{id:"ohss-why-no-diuretics",type:"info",module:3,title:"Why NOT Diuretics",body:`**Critical Concept: Do NOT give diuretics for OHSS ascites!** [1,2,6]

**The Paradox:**
- Patient appears fluid-overloaded (ascites, edema, weight gain)
- BUT intravascular space is severely DEPLETED
- Giving diuretics worsens hemoconcentration and VTE risk

**What happens with diuretics:**
1. Further intravascular volume depletion
2. Worsening hemoconcentration (Hct rises)
3. Increased VTE risk
4. Worsening renal function
5. Electrolyte abnormalities

**Correct Approach:**
- Volume expansion with IV fluids
- Paracentesis for symptomatic ascites relief
- Support renal function with adequate preload

**Exception:** Diuretics may be considered ONLY after:
- Adequate intravascular volume restored (Hct normalizing)
- In consultation with REI/nephrology
- Patient in recovery phase`,citation:[1,2,6],next:"ohss-ed-management",summary:"Do NOT give diuretics — patient appears fluid-overloaded but intravascular space is DEPLETED; diuretics worsen hemoconcentration and VTE risk",safetyLevel:"critical"},{id:"ohss-ed-management",type:"info",module:4,title:"ED Management Principles",body:`**ED Management Goals:** [1,2,3]

**1. Volume Resuscitation:**
- Replace intravascular volume
- Target: UOP >0.5-1 mL/kg/hr
- Monitor Hct (goal: normalize from elevated baseline)

**2. Pain Control:**
- Acetaminophen (safe in pregnancy)
- Opioids as needed (avoid NSAIDs - renal risk)

**3. Prevent Complications:**
- VTE prophylaxis
- Monitor for torsion, rupture, ARDS

**4. Supportive Care:**
- Antiemetics
- Electrolyte management
- Respiratory support if needed

**Initial Workup:**
- CBC, CMP, LFTs
- Coagulation studies (PT/INR, PTT, fibrinogen)
- Urinalysis
- Pregnancy test (hCG)
- Pelvic ultrasound with Doppler
- CXR if respiratory symptoms

**Contact REI clinic** - even after hours, they have on-call coverage`,citation:[1,2,3],next:"ohss-fluid-management",summary:"ED goals: volume resuscitation (UOP>0.5-1 mL/kg/hr), pain control (no NSAIDs), VTE prophylaxis, contact REI clinic even after hours"},{id:"ohss-fluid-management",type:"info",module:4,title:"Fluid Management",body:`**IV Fluid Resuscitation for OHSS:** [1,2,6]

**Crystalloid vs Colloid Debate:**

**Crystalloids (NS or LR):**
- First-line for initial resuscitation
- Give IV crystalloid when acutely dehydrated or unable to maintain oral intake; no guideline specifies a bolus volume, so titrate to urine output and hematocrit and reassess often
- Avoid vigorous infusion (worsens ascites); return to oral fluids guided by thirst as soon as tolerated
- May require large volumes (2-3 L/day)
- Risk: may worsen third-spacing

**Colloids (Albumin 25%):**
- Consider for severe OHSS with significant hemoconcentration
- Dose: 50-100g (200-400 mL of 25% albumin)
- Better intravascular expansion
- Often given with paracentesis

**Fluid Targets:**
| Parameter | Target |
|-----------|--------|
| Urine output | >30-50 mL/hr |
| Hematocrit | <40-45% |
| CVP | 8-12 mmHg (if monitored) |

**Avoid:**
- Dextrose-containing solutions (can worsen hyponatremia)
- Excessive fluid (can worsen ascites)
- Diuretics (see previous node)

**Balance:** Enough to restore intravascular volume, not so much to worsen third-spacing.`,citation:[1,2,6],treatment:{firstLine:{drug:"Normal Saline or Lactated Ringers",dose:"1-2 L bolus, then maintenance",route:"IV",frequency:"Continuous, titrate to UOP",duration:"Until intravascular volume restored",notes:"Target UOP >0.5-1 mL/kg/hr. Follow Hct."},alternative:{drug:"Albumin 25%",dose:"50-100g (200-400 mL)",route:"IV",frequency:"Over 2-4 hours",duration:"May repeat daily",notes:"For severe OHSS with hemoconcentration. Often given with paracentesis."},monitoring:"Strict I/O, daily weights, Hct q6-12h, BMP daily, UOP hourly."},next:"ohss-pain-antiemetics",summary:"NS/LR 1-2L bolus then reassess; albumin 25% 50-100g for severe hemoconcentration; target UOP>30-50 mL/hr, Hct<40-45%; avoid excessive fluids"},{id:"ohss-pain-antiemetics",type:"info",module:4,title:"Pain Control & Antiemetics",body:`**Symptom Management in OHSS:** [1,2]

**Pain Control:**

**AVOID NSAIDs:**
- NSAIDs can worsen renal function
- Already at risk for prerenal AKI
- Avoid ibuprofen, ketorolac, naproxen

**Safe Options:**
- [Acetaminophen](#/drug/acetaminophen/pregnancy) 650-1000 mg PO/IV q6h
- Opioids for severe pain (hydromorphone, morphine)
- Heating pad for comfort

**Antiemetics:**
- [Ondansetron](#/drug/ondansetron/pregnancy) 4-8 mg IV/PO q8h
- Metoclopramide 10 mg IV/PO q6h (promotes gastric emptying)
- Prochlorperazine 10 mg IV/IM q6h

**Caution with antiemetics in pregnancy:**
- Ondansetron: Generally safe, some concern for cardiac defects in 1st trimester (low absolute risk)
- Metoclopramide: Consider for prolonged vomiting

**Note:** These patients may become pregnant - use pregnancy-safe medications.`,citation:[1,2],next:"ohss-paracentesis",summary:"Avoid NSAIDs (renal risk); acetaminophen and opioids safe; ondansetron for nausea — use pregnancy-safe medications as patients may be pregnant",safetyLevel:"warning"},{id:"ohss-paracentesis",type:"info",module:4,title:"Paracentesis",body:`**Therapeutic Paracentesis for Severe OHSS:** [1,2,9]

**Indications:**
- Respiratory compromise from tense ascites
- Severe abdominal pain/distension
- Oliguria despite IV fluids
- Concern for abdominal compartment syndrome

**Technique Considerations:**
- **Ultrasound-guided** (enlarged ovaries make blind approach dangerous)
- Avoid ovaries - they can be 10+ cm
- Use midline or lateral approach away from ovaries
- Slow removal (1-2 L at a time)

**Volume to Remove:**
- Remove enough for symptom relief (typically 1-3 L)
- May remove up to 4-5 L if needed
- Consider albumin replacement for large-volume paracentesis

**Post-Paracentesis:**
- 25% albumin 6-8g per liter removed (if >2L)
- Recheck Hct after procedure
- May need repeated paracentesis

**Complications:**
- Ovarian injury (use US guidance)
- Bleeding
- Infection
- Re-accumulation (common)`,citation:[1,2,9],next:"ohss-complications",summary:"US-guided paracentesis for respiratory compromise or tense ascites — avoid ovaries (10+ cm), slow removal 1-3L, albumin 6-8g/L if >2L removed"},{id:"ohss-complications",type:"info",module:5,title:"Major Complications",body:`**Life-Threatening Complications of OHSS:** [1,5,8]

**1. Venous Thromboembolism (VTE):**
- DVT, PE most common
- Risk: 10-100x increased vs general population
- Can occur weeks after OHSS onset

**2. Arterial Thromboembolism:** [8]
- Less common but devastating
- Stroke, MI, limb ischemia
- Often in unusual sites (upper extremity, cerebral)

**3. Ovarian Torsion:** [4]
- Enlarged, heavy ovaries prone to twist
- Sudden severe unilateral pain
- Surgical emergency

**4. Ovarian Rupture:**
- Can cause significant hemoperitoneum
- May require surgery

**5. Acute Renal Failure:**
- Prerenal from volume depletion
- May require dialysis

**6. ARDS:**
- Severe capillary leak affecting lungs
- May require intubation

**7. Electrolyte Disturbances:**
- Hyponatremia, hyperkalemia
- Can cause arrhythmias`,citation:[1,5,8],next:"ohss-vte-prophylaxis",summary:"Life-threatening complications: VTE (10-100x risk), ovarian torsion (6-16%), ovarian rupture, AKI, ARDS, electrolyte disturbances",safetyLevel:"critical"},{id:"ohss-vte-prophylaxis",type:"info",module:5,title:"VTE Prophylaxis",body:`**VTE Prevention is Critical in OHSS:** [1,8,10]

**Severe or critical OHSS, and any patient admitted with OHSS, should receive LMWH prophylaxis. In moderate OHSS, assess thrombosis risk factors and give antiembolism stockings or LMWH if indicated.**

**LMWH (Preferred):**
- [Enoxaparin](#/drug/enoxaparin/vte-prophylaxis) 40 mg SC daily
- Or Dalteparin 5000 units SC daily
- Continue throughout acute illness
- Continue for 3 months if pregnant

**Duration of Prophylaxis:**
| Scenario | Duration |
|----------|----------|
| Severe OHSS, not pregnant | No agreed duration. Do not stop just because symptoms resolved: individualize by risk factors with REI/hematology (ACCP suggests 3 months after resolution) |
| Severe OHSS + pregnancy | At least until the end of the first trimester; individualize by VTE risk factors |
| Critical OHSS | Extended prophylaxis, heme consult |

**Risk Factors Requiring Longer Prophylaxis:**
- Personal/family history of VTE
- Immobility
- Obesity
- Age >35

**Mechanical Prophylaxis:**
- SCDs while hospitalized
- Early ambulation when able

**Note:** Risk persists for weeks after OHSS resolves.`,citation:[1,8,10],treatment:{firstLine:{drug:"Enoxaparin",dose:"40 mg",route:"SC",frequency:"Daily",duration:"Throughout acute illness, longer if pregnant",notes:"Adjust dose for renal function. Check anti-Xa if needed."},alternative:{drug:"Unfractionated Heparin",dose:"5000 units",route:"SC",frequency:"q8-12h",duration:"Throughout acute illness",notes:"Use if severe renal impairment (CrCl <30)."},monitoring:"Watch for bleeding. Check platelets for HIT if prolonged use. Anti-Xa levels if obese or renal impairment."},next:"ohss-torsion",summary:"All moderate-severe OHSS need VTE prophylaxis — enoxaparin 40mg SC daily, continue throughout illness, 3 months postpartum if pregnant",safetyLevel:"critical"},{id:"ohss-torsion",type:"info",module:5,title:"Ovarian Torsion",body:`**Ovarian Torsion in OHSS Setting:** [1,4]

**Why OHSS Increases Torsion Risk:**
- Enlarged, heavy ovaries (can be >10 cm)
- Longer pedicle with more room to twist
- Increased mobility
- Risk: 6-16% in severe OHSS

**Clinical Presentation:**
- Sudden onset severe unilateral pain
- Nausea and vomiting
- May have intermittent pain (torsion-detorsion)
- Fever (late sign, indicates necrosis)

**Diagnosis:**
- Pelvic ultrasound with Doppler
- Absent or reduced flow to ovary
- May see "whirlpool sign" of twisted pedicle
- Note: Flow may be present despite torsion (collateral circulation)

**Management:**
- **Surgical emergency**
- Laparoscopy or laparotomy
- Goal: detorsion and ovarian salvage
- Oophorectomy if necrotic

**Key Point:** High clinical suspicion for torsion in any OHSS patient with sudden unilateral pain.

See [Ovarian Torsion](#/tree/ovarian-torsion)`,citation:[1,4],next:"ohss-renal",summary:"Torsion risk 6-16% in severe OHSS — sudden unilateral pain, absent Doppler flow, surgical emergency; flow may be present despite torsion",safetyLevel:"critical"},{id:"ohss-renal",type:"info",module:5,title:"Renal Complications",body:`**Acute Kidney Injury in OHSS:** [1,5,6]

**Mechanism:**
- Prerenal AKI from intravascular volume depletion
- Hemoconcentration reduces renal perfusion
- Tense ascites can cause abdominal compartment syndrome

**Laboratory Findings:**
- Rising creatinine (>1.0-1.6 = severe OHSS)
- BUN:Cr ratio >20:1 (prerenal pattern)
- FENa <1% (prerenal)
- Oliguria (<500 mL/24h)

**Management:**
- **Aggressive IV fluid resuscitation**
- Albumin if severe hemoconcentration
- Paracentesis if tense ascites causing compression
- Avoid nephrotoxins (NSAIDs, contrast if possible)
- Monitor potassium (may be elevated)

**When to Involve Nephrology:**
- Creatinine >2.0 or rising despite fluids
- Hyperkalemia >6.0
- Metabolic acidosis
- Anuria
- Consider dialysis if refractory

**Prognosis:** Usually reversible with appropriate volume resuscitation.`,citation:[1,5,6],next:"ohss-disposition",summary:"AKI from prerenal volume depletion — aggressive IV resuscitation, avoid nephrotoxins (NSAIDs), paracentesis if compartment syndrome, nephrology if Cr>2.0"},{id:"ohss-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Determine appropriate level of care based on OHSS severity:** [1,2,5]

**Admission Criteria (any of):**
- Intractable nausea/vomiting
- Unable to maintain PO intake
- Hematocrit >45%
- Creatinine >1.0 mg/dL
- Severe abdominal pain
- Respiratory symptoms
- Oliguria
- Concern for torsion or rupture

**Outpatient Criteria (ALL must be met):**
- Mild OHSS only
- Tolerating PO
- Adequate urine output
- Normal labs
- Reliable follow-up with REI
- Understands return precautions`,citation:[1,2,5],summary:"Admit if: Hct>45%, Cr>1.0, intractable N/V, oliguria, respiratory symptoms, torsion concern; discharge only if mild, tolerating PO, reliable REI f/u",options:[{label:"Discharge - Mild OHSS",description:"Stable, tolerating PO, normal labs, reliable follow-up",next:"ohss-discharge"},{label:"Admit - Floor/Telemetry",description:"Moderate OHSS, dehydration, need for IV fluids",next:"ohss-admit-floor",urgency:"urgent"},{label:"Admit - ICU",description:"Severe/Critical OHSS, respiratory distress, renal failure, VTE",next:"ohss-admit-icu",urgency:"critical"}]},{id:"ohss-discharge",type:"result",module:6,title:"Discharge - Mild OHSS",body:`**Outpatient Management of Mild OHSS:** [1,2]

**Discharge Instructions:**

**Hydration:**
- Drink 1-1.5 L/day of electrolyte-containing fluids (Gatorade, Pedialyte)
- Avoid excessive water (can worsen hyponatremia)

**Activity:**
- Pelvic rest (no intercourse, tampons)
- Avoid strenuous activity, heavy lifting
- Gentle walking OK

**Monitoring:**
- Daily weights (return if gain >2 lbs/day)
- Track urine output (return if decreased)

**Medications:**
- Acetaminophen for pain
- Avoid NSAIDs

**Return Precautions:**
- Severe abdominal pain
- Vomiting (unable to keep fluids down)
- Decreased urination
- Shortness of breath
- Dizziness or fainting
- Fever

**Follow-up:**
- REI clinic within 24-48 hours
- They may arrange serial labs and ultrasounds`,recommendation:"Discharge with strict return precautions. REI follow-up within 24-48 hours. Daily weights and hydration monitoring.",confidence:"recommended",citation:[1,2]},{id:"ohss-admit-floor",type:"result",module:6,title:"Admit - Floor/Telemetry",body:`**Inpatient Management of Moderate OHSS:** [1,2,5]

**Admission Orders:**

**Monitoring:**
- Strict I/O
- Daily weights
- Telemetry (for electrolyte abnormalities)

**Labs:**
- BMP q12-24h (Hct, creatinine, electrolytes)
- CBC daily
- LFTs if concerned for hepatic involvement

**Fluids:**
- NS or LR at 150-200 mL/hr initially
- Titrate to UOP >0.5-1 mL/kg/hr
- Consider albumin if Hct >45%

**Medications:**
- VTE prophylaxis: Enoxaparin 40 mg SC daily
- Antiemetics PRN
- Acetaminophen for pain
- Avoid NSAIDs

**Consultations:**
- REI (primary team or consultant)
- OB/GYN if pregnant

**Watch for progression:**
- Worsening Hct (>45%)
- Decreasing UOP
- Respiratory symptoms
- Escalate to ICU if needed`,recommendation:"Admit to floor/telemetry. IV fluids, VTE prophylaxis, close lab monitoring. Consult REI.",confidence:"definitive",citation:[1,2,5],treatment:{firstLine:{drug:"Normal Saline",dose:"150-200 mL/hr",route:"IV",frequency:"Continuous",duration:"Until Hct normalizes and UOP adequate",notes:"Titrate to UOP >30-50 mL/hr."},vteProphylaxis:{drug:"Enoxaparin",dose:"40 mg",route:"SC",frequency:"Daily",duration:"Throughout hospitalization and beyond",notes:"Continue until symptoms resolve. Longer if pregnant."},monitoring:"Strict I/O, daily weights, Hct and BMP q12-24h."}},{id:"ohss-admit-icu",type:"result",module:6,title:"Admit - ICU",body:`**Critical Care for Severe/Critical OHSS:** [1,5,6]

**ICU Admission Criteria:**
- Respiratory distress/ARDS
- Renal failure (Cr >1.6 or oliguria)
- VTE (PE, DVT, stroke)
- Hemodynamic instability
- Severe hemoconcentration (Hct >55%)
- Multi-organ dysfunction

**ICU Management:**

**Respiratory:**
- High-flow O2, BiPAP, or intubation as needed
- Thoracentesis for large pleural effusions

**Cardiovascular:**
- Central line for CVP monitoring
- Vasopressors if hypotensive despite fluids
- Arterial line for BP monitoring

**Renal:**
- Aggressive volume resuscitation
- Consider nephrology for dialysis
- Serial paracentesis for abdominal compartment syndrome

**Hematologic:**
- Therapeutic anticoagulation if VTE
- Monitor for DIC

**Consultations:**
- REI, Nephrology, Pulm/Critical Care
- Hematology if VTE or coagulopathy
- Surgery if torsion/rupture suspected

**Prognosis:** Even critical OHSS is usually survivable with aggressive supportive care.`,recommendation:"ICU admission required. Multidisciplinary care: REI, nephrology, pulmonary, hematology. Aggressive supportive care.",confidence:"definitive",citation:[1,5,6]},{id:"ohss-rei-communication",type:"info",module:6,title:"REI Communication",body:`**Always Contact the REI (Fertility) Clinic:** [1,2]

**Information to Communicate:**

**Patient Identifiers:**
- Name and DOB
- REI clinic and physician name

**Timeline:**
- Date of hCG trigger
- Date of oocyte retrieval
- Did embryo transfer occur?
- Current pregnancy status

**Clinical Status:**
- OHSS severity classification
- Current vital signs
- Key lab values (Hct, Cr, electrolytes)
- Ultrasound findings (ovarian size, ascites)

**ED Management:**
- Fluids given
- Medications administered
- Procedures performed (paracentesis)

**Disposition Plan:**
- Discharge vs admit
- When to follow up

**Why This Matters:**
- REI can modify future stimulation protocols
- They have baseline labs for comparison
- May affect decisions about embryo transfer
- Continuity of care`,citation:[1,2],next:"ohss-prognosis",summary:"Contact REI with timeline (hCG, retrieval, transfer, pregnancy status), severity, labs, management given, and disposition plan",skippable:!0},{id:"ohss-prognosis",type:"info",module:6,title:"Prognosis & Recovery",body:`**OHSS Prognosis:** [1,2,5]

**Natural History:**

**If NOT Pregnant:**
- OHSS resolves with next menstrual period
- Usually 7-10 days after onset
- Self-limiting once hCG clears

**If Pregnant:**
- OHSS may worsen initially (endogenous hCG rises)
- Peak symptoms at 8-10 weeks gestation
- Gradually improves as hCG plateaus
- Can take weeks to fully resolve

**Long-term Outcomes:**
- Fertility is preserved
- Future IVF cycles can use modified protocols
- No evidence of long-term ovarian damage
- No evidence of adverse effects on offspring

**Mortality:**
- Rare with modern management
- Deaths usually from VTE or ARDS
- Prevention and early recognition are key

**Prevention in Future Cycles:**
- Lower gonadotropin doses
- GnRH agonist trigger instead of hCG
- Freeze-all embryos (no fresh transfer)
- Dopamine agonists (cabergoline)`,citation:[1,2,5],summary:"Not pregnant: resolves with menses (7-10d); pregnant: may worsen then improves by 8-10wk; fertility preserved, mortality rare with modern care",skippable:!0}],c=a.length,d=["Recognition","Classification","Pathophysiology","ED Management","Complications","Disposition"],e=[{num:1,text:"ASRM Practice Committee. Prevention and treatment of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril. 2023;119(6):929-940."},{num:2,text:"RCOG Green-top Guideline No. 5. The Management of Ovarian Hyperstimulation Syndrome. Royal College of Obstetricians and Gynaecologists. 2016."},{num:3,text:"Fiedler K, Ezcurra D. Predicting and preventing ovarian hyperstimulation syndrome (OHSS): the need for individualized not standardized treatment. Reprod Biol Endocrinol. 2012;10:32."},{num:4,text:"Gorkemli H, et al. Adnexal torsion after gonadotropin ovulation induction for IVF. J Assist Reprod Genet. 2002;19(9):422-424."},{num:5,text:"Navot D, et al. Ovarian hyperstimulation syndrome in novel reproductive technologies: prevention and treatment. Fertil Steril. 1992;58(2):249-261."},{num:6,text:"Humaidan P, et al. Ovarian hyperstimulation syndrome: review and new classification criteria for reporting in clinical trials. Hum Reprod. 2016;31(9):1997-2004."},{num:7,text:"Levin ER, et al. Role of vascular endothelial cell growth factor in ovarian hyperstimulation syndrome. J Clin Invest. 1998;102(11):1978-1985."},{num:8,text:'Chan WS, Dixon ME. The "ART" of thromboembolism: a review of assisted reproductive technology and thromboembolic complications. Thromb Res. 2008;121(6):713-726.'},{num:9,text:"Abramov Y, et al. Therapeutic paracentesis in severe ovarian hyperstimulation syndrome: a clinical and hemodynamic evaluation. J Reprod Med. 2001;46(3):249-254."},{num:10,text:"Rova K, et al. Venous thromboembolism in relation to in vitro fertilization: an approach to determining the incidence and increase in risk with treatment. Fertil Steril. 2012;97(1):95-100."}];export{c as OHSS_NODE_COUNT,a as OHSS_NODES,d as OHSS_MODULE_LABELS,b as OHSS_CRITICAL_ACTIONS,e as OHSS_CITATIONS};
