import"./shared-747pq79z.js";var b=[{text:"Target SpO2 88-92% (NOT higher - avoid hyperoxia)",nodeId:"copd-start"},{text:"Nebulized albuterol + ipratropium q4-6h scheduled (can give through BiPAP)",nodeId:"copd-bronchodilators"},{text:"Prednisone 40 mg PO daily x 5 days (no taper needed)",nodeId:"copd-steroids"},{text:"Antibiotics if purulent sputum + 1 other symptom OR on NIV",nodeId:"copd-antibiotics"},{text:"Start BiPAP if RR >30, respiratory acidosis, or severe dyspnea",nodeId:"copd-niv-indication"},{text:"BiPAP settings: start 10/5, titrate to 18-20/8 cm H2O, FiO2 to SpO2 88-92%",nodeId:"copd-niv-management"},{text:"Reassess BiPAP response at 2 hours (pH should improve)",nodeId:"copd-niv-response"},{text:"Dexmedetomidine for BiPAP intolerance (no respiratory depression)",nodeId:"copd-niv-management"},{text:"Intubation: ketamine preferred (bronchodilator), watch for auto-PEEP",nodeId:"copd-intubation"},{text:"Permissive hypercapnia post-intubation (target pH 7.25-7.35, not normal CO2)",nodeId:"copd-vent-management"}],a=[{id:"copd-start",type:"info",module:1,title:"COPD Exacerbation: Initial Assessment",body:`**Acute Exacerbation of COPD (AECOPD)** - acute worsening of respiratory symptoms requiring additional therapy.

**Cardinal Symptoms (Anthonisen Criteria):**
- Increased dyspnea
- Increased sputum volume
- Increased sputum purulence

**Common Triggers:**
- Viral infection (50-70%)
- Bacterial infection (30-50%)
- Environmental pollutants
- Medication non-adherence
- Unknown (30%)

**Initial Actions:**
1. IV access, cardiac monitor, SpO2
2. Target SpO2 **88-92%** (avoid hyperoxia)
3. Continue home long-acting maintenance inhalers (LABA/LAMA ± ICS); add short-acting bronchodilators
4. Labs: CBC, BMP, VBG/ABG, procalcitonin
5. CXR (rule out pneumonia, CHF, PTX)
6. ECG (arrhythmia, RV strain)

**Key Question:** How sick is this patient? [1][2]`,images:[{src:"images/copd-exacerbation/copd-cxr.jpg",alt:"PA chest X-ray showing severe COPD with marked hyperinflation, flattened hemidiaphragms, and small cardiac silhouette",caption:"Severe COPD CXR — hyperinflation, flattened diaphragms, barrel chest configuration. (CC BY-SA 3.0, James Heilman MD, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:COPD.JPG)"}],citation:[1,2],next:"copd-severity",summary:"Target SpO2 88-92% NOT higher — hyperoxia worsens V/Q mismatch and CO2 retention",safetyLevel:"warning"},{id:"copd-severity",type:"question",module:1,title:"AECOPD Severity Assessment",body:`**Rome Classification (GOLD 2024):**

| Severity | Criteria |
|----------|----------|
| **Mild** | SpO2 >92%, RR <24, HR <95 |
| **Moderate** | SpO2 88-92%, RR 24-30, accessory muscle use |
| **Severe** | SpO2 <88%, RR >30, altered mental status, hemodynamic instability |

**Clinical Red Flags:**
- Respiratory rate >30/min
- Accessory muscle use
- Paradoxical breathing
- Cyanosis
- New arrhythmia
- Hemodynamic instability
- Acute confusion/somnolence

**Select severity level:**`,citation:[1,3],calculatorLinks:[{id:"copd-severity",label:"COPD Severity Calculator"},{id:"anthonisen-criteria",label:"Anthonisen Criteria"}],options:[{label:"Mild Exacerbation",description:"SpO2 >92%, RR <24, no distress",next:"copd-mild"},{label:"Moderate Exacerbation",description:"SpO2 88-92%, RR 24-30, accessory muscle use",next:"copd-moderate",urgency:"urgent"},{label:"Severe Exacerbation",description:"SpO2 <88%, RR >30, AMS, impending respiratory failure",next:"copd-severe",urgency:"critical"}],summary:"Rome classification: mild (SpO2 >92%), moderate (88-92%, accessory muscles), severe (SpO2 <88%, AMS)"},{id:"copd-mild",type:"info",module:2,title:"Mild AECOPD: Outpatient Management",body:`**Mild exacerbation - often managed outpatient:**

**Bronchodilators:**
- Increase SABA frequency (albuterol MDI 4-8 puffs q4h)
- Add SAMA if not already using (ipratropium MDI 2 puffs q4h)

**Systemic Corticosteroids:**
- [Prednisone](#/drug/prednisone/copd) 40 mg PO daily x 5 days
- No taper needed for 5-day course

**Antibiotics:**
- Consider if 2+ cardinal symptoms WITH purulent sputum
- [Azithromycin](#/drug/azithromycin/copd) 500 mg PO x 3 days OR
- [Doxycycline](#/drug/doxycycline/copd) 100 mg PO BID x 5 days

**Discharge with:**
- Action plan for worsening
- PCP follow-up within 7 days
- Pulmonology referral if frequent exacerbations
- Smoking cessation counseling [1][2][4]`,citation:[1,2,4],treatment:{firstLine:{drug:"Prednisone",dose:"40 mg PO daily",route:"PO",frequency:"Once daily",duration:"5 days",notes:"No taper needed for 5-day course. Equivalent to methylprednisolone 32 mg IV."},alternative:{drug:"Albuterol MDI + Ipratropium MDI",dose:"Albuterol 4-8 puffs + Ipratropium 2 puffs",route:"Inhaled (MDI with spacer)",frequency:"q4-6h",duration:"Until symptoms improve",notes:"Increase frequency from baseline. Spacer recommended for optimal delivery."},monitoring:"Return precautions for worsening dyspnea, fever, or altered mental status."},next:"copd-disposition",summary:"Mild: outpatient — prednisone 40mg PO x5 days (no taper), consider azithromycin or doxycycline"},{id:"copd-moderate",type:"info",module:2,title:"Moderate AECOPD: ED Treatment",body:`**Moderate exacerbation - requires ED treatment:**

**Simultaneous interventions:**

**1. Oxygen Therapy:**
- Target SpO2 **88-92%** (not higher!)
- Hyperoxia worsens V/Q mismatch and CO2 retention

**2. Nebulized Bronchodilators:**
- [Albuterol](#/drug/albuterol-neb/copd) 2.5-5 mg + [Ipratropium](#/drug/ipratropium-neb/copd) 0.5 mg nebulized
- Schedule q4-6h, PRN albuterol q2h
- Can give through BiPAP without removing mask

**3. Systemic Corticosteroids:**
- Methylprednisolone 125 mg IV (ED dose)
- Then prednisone 40-60 mg PO daily x 5 days

**4. Consider NIV early:**
- If RR >24-28 after initial bronchodilators
- If accessory muscle use persists
- If hypercapnia suspected

**Reassess in 1-2 hours.** [1][2][5]`,citation:[1,2,5],treatment:{firstLine:{drug:"Albuterol + Ipratropium",dose:"Albuterol 2.5-5 mg + Ipratropium 0.5 mg",route:"Nebulized",frequency:"q4-6h scheduled, albuterol q2h PRN",duration:"Until stable",notes:"Can deliver through BiPAP in-line. DuoNeb contains both agents."},alternative:{drug:"Methylprednisolone",dose:"125 mg IV",route:"IV",frequency:"Once in ED",duration:"Then transition to PO prednisone 40-60 mg daily x 5 days",notes:"Higher initial dose for moderate-severe exacerbations. No benefit to prolonged IV."},monitoring:"RR, SpO2 (target 88-92%), work of breathing. Reassess for NIV need in 1-2 hours."},next:"copd-response-moderate",summary:"Moderate: nebs q4-6h + methylpred 125mg IV + target SpO2 88-92% — reassess for BiPAP in 1-2h"},{id:"copd-response-moderate",type:"question",module:2,title:"Response to Initial Treatment",body:`**Reassess at 1-2 hours:**

**Good Response:**
- RR improving (<24)
- Less accessory muscle use
- Patient more comfortable
- SpO2 maintained 88-92% on low-flow O2

**Partial/No Response:**
- RR still >24-28
- Persistent accessory muscle use
- Worsening or unchanged dyspnea
- Rising CO2 or respiratory acidosis

**What is the response?**`,citation:[1,2],options:[{label:"Good Response",description:"RR improving, less work of breathing",next:"copd-antibiotics"},{label:"Partial/No Response",description:"Still tachypneic, distressed",next:"copd-niv-indication",urgency:"urgent"}],summary:"Reassess at 1-2h: RR improving, less accessory muscle use = good; still distressed = start BiPAP"},{id:"copd-severe",type:"info",module:2,title:"Severe AECOPD: Immediate Interventions",body:`**Severe exacerbation - imminent respiratory failure:**

**Immediate simultaneous actions:**

**1. BiPAP - Start NOW:**
- Initial: 10 cm iPAP / 5 cm ePAP
- Titrate to: 18-20 cm iPAP / 8 cm ePAP
- FiO2 to target SpO2 88-92%

**2. Nebulized bronchodilators:**
- [Albuterol](#/drug/albuterol-neb/copd) + [Ipratropium](#/drug/ipratropium-neb/copd) through BiPAP
- Continuous albuterol 10-15 mg/hr if severe

**3. IV Methylprednisolone:**
- 125 mg IV push

**4. IV Magnesium (if refractory):**
- 2g IV over 20 minutes
- May reduce hospitalizations

**5. ABG/VBG:**
- Check for respiratory acidosis
- pH <7.25 concerning

**Do NOT delay BiPAP for ABG!**
Even patients who look terrible often improve rapidly on BiPAP. [1][2][6]`,citation:[1,2,6],treatment:{firstLine:{drug:"BiPAP",dose:"Start 10/5, titrate to 18-20/8 cm H2O",route:"Non-invasive ventilation",frequency:"Continuous",duration:"Until work of breathing improves",notes:"FiO2 to target SpO2 88-92%. Monitor tidal volume >300-400 mL, minute ventilation >5-6 L/min."},alternative:{drug:"Magnesium Sulfate",dose:"2g IV",route:"IV over 20 minutes",frequency:"Once",duration:"Single dose",notes:"Consider if refractory to bronchodilators. Reduces hospitalizations in severe cases."},monitoring:"Continuous SpO2, RR, mental status. ABG/VBG within 2 hours of BiPAP initiation."},next:"copd-niv-management",summary:"Severe: start BiPAP NOW 10/5 titrate to 18-20/8 — do NOT delay for ABG, give nebs through BiPAP",safetyLevel:"warning"},{id:"copd-bronchodilators",type:"info",module:3,title:"Bronchodilator Therapy",body:`**SABA + SAMA Combination:**

**Nebulized (preferred in acute setting):**
- [Albuterol](#/drug/albuterol-neb/copd) 2.5-5 mg + [Ipratropium](#/drug/ipratropium-neb/copd) 0.5 mg
- DuoNeb = combination product
- Schedule: q4-6h, with albuterol q2h PRN

**MDI with spacer (equally effective):**
- Albuterol 4-8 puffs + Ipratropium 2-4 puffs
- May be difficult in severe respiratory distress

**Key Points:**
- Combination SABA + SAMA superior to either alone [7]
- Can deliver through BiPAP in-line without removing mask
- Nebulizer may be easier in sicker patients
- MDI + spacer equally effective if patient can coordinate

**Continuous nebulization:**
- Reserved for severe/refractory cases
- Albuterol 10-15 mg/hr continuous
- Watch for tachycardia, tremor, hypokalemia [1][2][7]`,citation:[1,2,7],treatment:{firstLine:{drug:"Albuterol + Ipratropium (DuoNeb)",dose:"Albuterol 2.5-5 mg + Ipratropium 0.5 mg",route:"Nebulized",frequency:"q4-6h scheduled, albuterol q2h PRN",duration:"Until symptoms improve",notes:"Combination superior to either alone. Can deliver through BiPAP in-line."},alternative:{drug:"Continuous Albuterol",dose:"10-15 mg/hr",route:"Continuous nebulization",frequency:"Continuous",duration:"Until improved, then switch to intermittent",notes:"For severe/refractory cases. Monitor for tachycardia, tremor, hypokalemia."},monitoring:"HR (tachycardia common), tremor, K+ if prolonged use. Response assessed by RR, work of breathing."},next:"copd-steroids",summary:"Albuterol + ipratropium nebulized q4-6h — combination superior to either alone, can give through BiPAP"},{id:"copd-steroids",type:"info",module:3,title:"Systemic Corticosteroids",body:`**Systemic steroids improve outcomes in AECOPD:**
- Shorten recovery time
- Improve FEV1 and oxygenation
- Reduce treatment failure
- Reduce hospitalization duration [8]

**GOLD 2024 Recommendation:**
- [Prednisone](#/drug/prednisone/copd) 40 mg PO daily x **5 days**
- No taper needed
- Longer courses offer no additional benefit

**Severe/ICU patients:**
- Methylprednisolone 125 mg IV initially
- If critically ill: 125 mg IV daily x 1-2 days
- Then transition to prednisone 40-60 mg PO

**IV vs PO:**
- IV not superior to PO
- Use IV if patient cannot take PO

**Adverse effects (short course):**
- Hyperglycemia (monitor glucose)
- Insomnia, agitation
- Rarely: psychosis, GI bleed [1][2][8]`,citation:[1,2,8],treatment:{firstLine:{drug:"Prednisone",dose:"40 mg PO daily",route:"PO",frequency:"Once daily",duration:"5 days (no taper)",notes:"GOLD 2024 standard. Longer courses not beneficial. Monitor glucose."},alternative:{drug:"Methylprednisolone",dose:"125 mg IV",route:"IV",frequency:"Once daily",duration:"1-2 days if critically ill, then transition to PO",notes:"Use if unable to take PO. IV not superior to PO. Transition to prednisone 40-60 mg when able."},monitoring:"Blood glucose (especially diabetics). Mental status changes. GI symptoms."},next:"copd-antibiotics",summary:"Prednisone 40mg PO daily x 5 days — no taper needed, longer courses offer no additional benefit"},{id:"copd-antibiotics",type:"question",module:4,title:"Antibiotic Indications",body:`**When to use antibiotics in AECOPD:**

**Anthonisen Criteria (GOLD 2024):**
- 3 cardinal symptoms (dyspnea, sputum volume, sputum purulence) OR
- 2 cardinal symptoms IF one is **purulent sputum** OR
- Requires mechanical ventilation (NIV or invasive)

**Point System:**
| Symptom | Points |
|---------|--------|
| Increased dyspnea | 1 |
| Increased sputum volume | 1 |
| Purulent sputum | 2 |

**Antibiotics indicated if score >=3**

**All ICU-level AECOPD warrants antibiotics.**

**Key Pathogens:**
- *H. influenzae* (most common)
- *S. pneumoniae*
- *M. catarrhalis*
- Pseudomonas (if severe COPD, frequent exacerbations, recent antibiotics)

**Does this patient meet antibiotic criteria?**`,citation:[1,4,9],options:[{label:"Yes - Antibiotics Indicated",description:"Purulent sputum + 1 other symptom, OR 3 symptoms, OR on NIV",next:"copd-antibiotic-choice"},{label:"No - Viral/No Antibiotics",description:"Does not meet criteria",next:"copd-niv-indication"},{label:"ICU/Ventilated Patient",description:"All ICU patients warrant antibiotics",next:"copd-antibiotic-icu",urgency:"urgent"}],summary:"Antibiotics if purulent sputum + 1 other cardinal symptom OR on NIV — not routine for all exacerbations"},{id:"copd-antibiotic-choice",type:"info",module:4,title:"Antibiotic Selection - Standard",body:`**Uncomplicated AECOPD:**

Age <65, no cardiac disease, <3 exacerbations/year, FEV1 >50%

**First-Line Options (5 days):**

- [Azithromycin](#/drug/azithromycin/copd) 500 mg PO daily x 3 days
  - Preferred if not recent use
  - Long half-life provides 7+ days coverage

- [Doxycycline](#/drug/doxycycline/copd) 100 mg PO BID x 5 days
  - Excellent tolerability
  - Low C. difficile risk
  - Good H. influenzae coverage

- Amoxicillin-clavulanate 875/125 mg PO BID x 5 days
  - Good if recent macrolide use

**Narrow-spectrum antibiotics are sufficient.**
Goal is suppressing chronic airway colonization, not sterilization.
Avoid broad-spectrum escalation based on sputum cultures. [1][4][9]`,citation:[1,4,9],treatment:{firstLine:{drug:"Azithromycin",dose:"500 mg PO daily",route:"PO",frequency:"Once daily",duration:"3 days",notes:"Long half-life provides 7+ days coverage. Preferred if not used recently. Watch QTc."},alternative:{drug:"Doxycycline",dose:"100 mg PO BID",route:"PO",frequency:"Twice daily",duration:"5 days",notes:"Excellent tolerability, low C. diff risk. Good H. influenzae coverage. Take with food."},monitoring:"Clinical improvement expected in 48-72 hours. Reassess if no improvement."},next:"copd-niv-indication",summary:"Uncomplicated: azithromycin 500mg x 3d or doxycycline 100mg BID x 5d — narrow spectrum sufficient"},{id:"copd-antibiotic-icu",type:"info",module:4,title:"Antibiotic Selection - ICU/Complicated",body:`**Complicated AECOPD (any of):**
- Age >65
- FEV1 <50% predicted
- >=3 exacerbations/year
- Cardiac comorbidity
- Recent antibiotic use
- Recent hospitalization

**Consider Pseudomonas coverage if:**
- Frequent antibiotic exposure
- Recent hospitalization
- Severe COPD (FEV1 <30%)
- Prior Pseudomonas isolation

**Standard Complicated:**
- Levofloxacin 750 mg PO/IV daily x 5 days OR
- Amoxicillin-clavulanate 875/125 mg PO BID

**Pseudomonas Risk:**
- Piperacillin-tazobactam 4.5g IV q6h OR
- Cefepime 2g IV q8h OR
- Levofloxacin 750 mg IV daily

**Duration:** 5 days (7 days if Pseudomonas) [1][4][9]`,citation:[1,4,9],treatment:{firstLine:{drug:"Levofloxacin",dose:"750 mg PO/IV daily",route:"PO or IV",frequency:"Once daily",duration:"5 days",notes:"Good respiratory penetration. Covers atypicals. Boxed warning: tendinitis/tendon rupture, peripheral neuropathy, CNS effects, myasthenia gravis exacerbation; label says reserve for bronchitis exacerbations when there is no alternative. Not reliable alone for Pseudomonas: use or add an anti-pseudomonal beta-lactam."},alternative:{drug:"Piperacillin-Tazobactam",dose:"4.5g IV q6h",route:"IV",frequency:"q6h",duration:"5-7 days",notes:"For Pseudomonas risk factors. Extended infusion (4 hours) preferred if available."},monitoring:"Cultures if intubated. Procalcitonin trend. Clinical response in 48-72 hours."},next:"copd-niv-management",summary:"Complicated/ICU: levofloxacin 750mg daily; Pseudomonas risk: pip-tazo or cefepime"},{id:"copd-niv-indication",type:"question",module:5,title:"NIV (BiPAP) Indications",body:`**BiPAP strongly recommended in AECOPD with:**

- Respiratory acidosis (pH <7.35, PaCO2 >45)
- Severe dyspnea with signs of increased work of breathing
- Respiratory rate >30/min
- Hypercapnic encephalopathy (somnolence from CO2)
- Persistent hypoxemia despite supplemental O2

**Evidence for BiPAP:**
- Reduces intubation (RR 0.41, NNT 4)
- Reduces mortality (RR 0.52, NNT 10)
- Reduces complications [10]

**Contraindications:**
- Immediate need for intubation
- Vomiting/high aspiration risk
- Facial trauma/surgery
- Uncooperative patient (consider sedation first)

**Does this patient need BiPAP?**`,citation:[1,2,10],calculatorLinks:[{id:"bipap-titration",label:"BiPAP Settings Guide"}],options:[{label:"Yes - Start BiPAP",description:"RR >30, respiratory acidosis, or severe dyspnea",next:"copd-niv-management",urgency:"urgent"},{label:"No - Continue Medical Therapy",description:"Improving on bronchodilators/steroids",next:"copd-disposition"},{label:"Contraindication to NIV",description:"Vomiting, unable to protect airway",next:"copd-intubation",urgency:"urgent"}],summary:"BiPAP reduces intubation (NNT 4) and mortality (NNT 10) — start if RR >30 or respiratory acidosis"},{id:"copd-niv-management",type:"info",module:5,title:"BiPAP Management",body:`**Initial BiPAP Settings:**
- iPAP: 10 cm H2O
- ePAP: 5 cm H2O
- FiO2: Titrate to SpO2 88-92%

**Titration:**
- Increase iPAP by 2-3 cm every 5-10 min
- Target: iPAP 18-20 cm / ePAP 8 cm
- Max practical: ~20 cm iPAP / 8-10 cm ePAP

**Monitoring on BiPAP:**
- Tidal volume >300-400 mL
- Minute ventilation >5-6 L/min
- Respiratory rate trending down
- Patient comfort and synchrony

**Sedation for BiPAP intolerance:**
- [Dexmedetomidine](#/drug/dexmedetomidine/copd) preferred (no respiratory depression)
- Haloperidol 2-5 mg IM if agitated. IV use is off-label: continuous ECG monitoring, check QTc, correct K+ and Mg2+, caution with other QT-prolonging drugs (azithromycin, levofloxacin)
- Avoid benzodiazepines/opioids

**Reassess in 2 hours:**
- If pH improving and RR decreasing - continue
- If no improvement or worsening - consider intubation [1][2][6]`,citation:[1,2,6],treatment:{firstLine:{drug:"BiPAP",dose:"Start 10/5, titrate to 18-20/8 cm H2O",route:"Non-invasive ventilation",frequency:"Continuous",duration:"12-24 hours typical, avoid >48 hours continuous",notes:"FiO2 to SpO2 88-92%. Monitor TV >300-400 mL, MV >5-6 L/min. Can give nebs in-line."},alternative:{drug:"Dexmedetomidine",dose:"0.2-0.7 mcg/kg/hr",route:"IV infusion",frequency:"Continuous",duration:"While on BiPAP",notes:"For BiPAP intolerance. Minimal respiratory depression at sedative doses, but keep monitoring ventilation. Causes bradycardia and hypotension (some fatal per label): continuous HR/BP monitoring, reduce or stop the infusion if they occur. Label limits infusion to 24 hours."},monitoring:"Continuous SpO2, RR, TV/MV on device. ABG/VBG at 2 hours. If pH not improving, escalate care."},next:"copd-niv-response",summary:"Start 10/5, titrate to 18-20/8 — dexmedetomidine for intolerance (no respiratory depression)"},{id:"copd-niv-response",type:"question",module:5,title:"BiPAP Response Assessment",body:`**Assess at 1-2 hours:**

**Improvement on BiPAP:**
- pH improving (should see change by 2 hours)
- PaCO2 trending down
- RR decreasing
- Less accessory muscle use
- Patient more alert/comfortable

**Failure of BiPAP:**
- pH <7.25 or worsening
- Rising PaCO2
- Persistent tachypnea >30
- Worsening mental status
- Hemodynamic instability
- Unable to tolerate despite sedation

**Key principle:** Improvement in pH and PCO2 within 2 hours predicts NIV success.

**What is the response?**`,citation:[1,2,6],options:[{label:"Improving",description:"pH improving, RR down, less distressed",next:"copd-niv-continue"},{label:"Failing BiPAP",description:"No improvement or worsening",next:"copd-intubation",urgency:"critical"}],summary:"pH should improve within 2h on BiPAP — if no improvement, prepare for intubation"},{id:"copd-niv-continue",type:"info",module:5,title:"Continue BiPAP - Weaning Plan",body:`**Patient improving on BiPAP:**

**Continue therapy:**
- Maintain current BiPAP settings
- Continue scheduled bronchodilators through BiPAP
- Complete steroid course
- Antibiotics if indicated

**Weaning approach:**
- Avoid continuous BiPAP >48 hours (nasal ulceration)
- Trial breaks as tolerated (meals, communication)
- Gradually reduce support over 24-48 hours
- Step down: BiPAP -> HFNC -> NC

**When to attempt off BiPAP:**
- RR <25 on BiPAP
- SpO2 maintained on FiO2 <40%
- Alert, cooperative
- Secretions manageable

**Admission:** ICU or step-down for BiPAP monitoring. [1][2]`,citation:[1,2],next:"copd-disposition",summary:"Improving on BiPAP — wean gradually over 24-48h, avoid continuous >48h (nasal ulceration)"},{id:"copd-hfnc",type:"info",module:5,title:"HFNC: Now Formally Endorsed (GOLD 2026)",body:`**High-Flow Nasal Cannula (HFNC):**

**GOLD 2026 update:** HFNC is now formally endorsed as a salvage or comfort option for hypercapnic AECOPD patients who fail or cannot tolerate NIV (BiPAP). Previously HFNC was off-label/adjunctive; GOLD 2026 elevates it into the official escalation pathway. [13]

**Use when:**
- BiPAP contraindicated (vomiting, facial issues)
- BiPAP failed or not tolerated (GOLD 2026 Level B)
- Hypercapnic AECOPD as salvage or comfort option (GOLD 2026)
- Not sick enough for BiPAP, but needs more than NC
- Weaning from BiPAP

**Settings (GOLD 2026):**
- Flow: 30-60 L/min
- FiO2: Titrate to SpO2 88-92%
- Start 40-50 L/min, maximize as tolerated

**Benefits:**
- Better tolerated than BiPAP
- Allows eating, speaking
- Some PEEP effect (2-5 cm H2O)
- Washes out dead space (reduces CO2 rebreathing)

**Limitations:**
- Less pressure support than BiPAP
- Less effective for severe hypercapnia than BiPAP
- Consider as bridge or salvage, not first-line in severe respiratory acidosis [1][2][13]`,citation:[1,2,13],treatment:{firstLine:{drug:"HFNC",dose:"Flow 30-60 L/min, FiO2 to SpO2 88-92%",route:"High-flow nasal cannula",frequency:"Continuous",duration:"Until ready to wean to NC",notes:"GOLD 2026 formally endorsed for hypercapnic AECOPD failing or intolerant of NIV. Maximize flow first for CO2 washout. Better tolerated than BiPAP."},monitoring:"Continuous SpO2, RR, work of breathing; repeat VBG/ABG at 1-2 hours. If worsening or no improvement: intubate when BiPAP was contraindicated, failed or not tolerated. Trial BiPAP only if it has not yet been tried and is not contraindicated."},next:"copd-niv-response",summary:"GOLD 2026 endorses HFNC for hypercapnic AECOPD failing/intolerant of NIV — flow 30-60 L/min, FiO2 to SpO2 88-92%"},{id:"copd-intubation",type:"info",module:5,title:"Intubation - Last Resort",body:`**Intubation in AECOPD - proceed if:**

- NIV contraindicated or failed
- Respiratory arrest
- Unable to protect airway
- Multiorgan failure/shock
- Deteriorating despite maximal NIV

**Pre-intubation considerations:**

**Hemodynamics:**
- Optimize with fluids/vasopressors before intubation
- These patients crash with induction

**Induction agents:**
- [Ketamine](#/drug/ketamine/copd) 1-2 mg/kg IV (bronchodilation, BP preserved)
- Propofol (causes hypotension - have vasopressor ready)

**Post-intubation ventilator:**
- Volume control: TV 6-8 mL/kg IBW
- Rate: 12-14/min (allow long expiratory time)
- PEEP: 5-8 cm H2O
- Watch for auto-PEEP!

**Permissive hypercapnia acceptable** - target pH 7.25-7.35, not normal CO2. [1][2][6]`,citation:[1,2,6],treatment:{firstLine:{drug:"Ketamine (induction)",dose:"1-2 mg/kg IV",route:"IV push",frequency:"Once",duration:"Single induction dose",notes:"Bronchodilator properties. Preserves BP better than propofol. Have vasopressor ready regardless."},alternative:{drug:"Norepinephrine (post-intubation)",dose:"0.05-0.1 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"As needed post-intubation",notes:"Have ready for post-intubation hypotension. Auto-PEEP and positive pressure ventilation cause hypotension."},monitoring:"Post-intubation ABG. Watch for auto-PEEP (persistent expiratory flow). Plateau pressure <30."},next:"copd-vent-management",summary:"Ketamine preferred for induction (bronchodilation) — low RR to prevent auto-PEEP, have NE ready",safetyLevel:"critical"},{id:"copd-vent-management",type:"info",module:5,title:"Ventilator Management in COPD",body:`**Initial ventilator settings:**

| Parameter | Setting |
|-----------|----------|
| Mode | Volume Control (AC) |
| TV | 6-8 mL/kg IBW |
| RR | 12-14/min (low!) |
| PEEP | 5-8 cm H2O |
| FiO2 | Titrate to SpO2 88-92% |

**Critical: Prevent Auto-PEEP**

- Use low RR (12-14) to allow complete exhalation
- Watch expiratory flow on vent waveform
- If persistent flow at end-expiration = auto-PEEP
- Reduce RR further, sedate adequately

**Permissive hypercapnia:**
- Target pH 7.25-7.35 (not normal CO2)
- Accept elevated CO2 if pH acceptable
- Match patient's chronic baseline

**Weaning:**
- Rest patient 24 hours minimum
- Aggressive weaning at 36-48 hours
- Consider extubation to HFNC or BiPAP [1][2][6]`,citation:[1,2,6],next:"copd-disposition",summary:"Low RR 12-14 for long expiratory time — permissive hypercapnia target pH 7.25-7.35, not normal CO2",safetyLevel:"critical"},{id:"copd-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Determine appropriate level of care:**

**ICU Admission:**
- Requiring NIV (BiPAP)
- Intubated/mechanically ventilated
- Hemodynamic instability
- Altered mental status
- Refractory hypoxemia

**Telemetry/Floor:**
- Moderate exacerbation responding to treatment
- Stable on low-flow O2 (SpO2 88-92%)
- No NIV requirement
- Stable mental status

**Observation (if available):**
- Mild-moderate responding well
- May be discharge candidate in <24 hours

**ED Discharge:**
- Mild exacerbation
- Good response to treatment
- Return to baseline or near-baseline
- Reliable follow-up

**Select disposition:**`,citation:[1,2,11],options:[{label:"ICU Admission",description:"NIV, intubated, or unstable",next:"copd-admit-icu",urgency:"critical"},{label:"Telemetry/Floor Admission",description:"Moderate, stable, no NIV",next:"copd-admit-floor"},{label:"ED Discharge",description:"Mild, returned to baseline",next:"copd-discharge"}],summary:"ICU if on BiPAP/intubated; floor if stable on low-flow O2; discharge if returned to baseline"},{id:"copd-admit-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission for severe AECOPD:**

**Continue:**
- BiPAP or mechanical ventilation
- Scheduled bronchodilators
- Steroids (methylprednisolone 125 mg IV daily x 1-2 days, then PO)
- Antibiotics if indicated

**Orders:**
- Continuous SpO2, cardiac monitoring
- ABG/VBG q4-6h until stable
- Respiratory therapy q4-6h
- NPO if on BiPAP/intubated
- DVT prophylaxis
- Stress ulcer prophylaxis if intubated

**Consults:**
- Pulmonology
- Respiratory therapy

**Goals:**
- Wean NIV/ventilator as tolerated
- Identify and treat precipitant
- Transition to oral therapy when able`,recommendation:"ICU admission for BiPAP or mechanical ventilation. Continue bronchodilators, steroids, antibiotics. Goal: wean respiratory support, identify precipitant.",confidence:"recommended",citation:[1,2],summary:"ICU for BiPAP or mechanical ventilation — ABG q4-6h, respiratory therapy q4-6h, wean as tolerated"},{id:"copd-admit-floor",type:"result",module:6,title:"Telemetry/Floor Admission",body:`**Floor admission for moderate AECOPD:**

**Orders:**
- Supplemental O2 to SpO2 88-92%
- [Albuterol](#/drug/albuterol-neb/copd) + [Ipratropium](#/drug/ipratropium-neb/copd) neb q4-6h scheduled, albuterol q2h PRN
- [Prednisone](#/drug/prednisone/copd) 40 mg PO daily (5-day total course)
- Antibiotics if indicated
- Continue home maintenance inhalers
- **Check blood eosinophil count** on admission (GOLD 2026 — guides discharge maintenance therapy)

**Monitoring:**
- SpO2 checks q4h
- RR assessment
- Escalate to BiPAP if worsening (or HFNC if NIV intolerant — GOLD 2026)

**Before discharge (GOLD 2026 maintenance escalation):**
- Inhaler technique education
- Smoking cessation counseling
- Action plan for future exacerbations
- **Initiate or escalate to LABA/LAMA** after this single moderate/severe exacerbation (GOLD 2026 lowered threshold from ≥2 to 1) [13]
- **If blood eos ≥300 cells/µL → escalate to LABA/LAMA/ICS triple therapy** (GOLD 2026 Level A) [13]
- **If on triple therapy + eos ≥300 + ≥2 exac/yr → pulmonology referral for dupilumab/mepolizumab** (GOLD 2026 Level A) [13]
- **RSV vaccine** if age ≥50 (GOLD 2026 + ACIP 2025 lowered from ≥60) [14]
- Influenza + pneumococcal vaccination per ACIP
- PCP follow-up within 7 days
- Pulmonology referral if frequent exacerbations

**Average length of stay:** 3-5 days`,recommendation:"Telemetry/floor admission. Complete steroid course, bronchodilators, antibiotics if indicated. Check blood eos to guide GOLD 2026 maintenance escalation: LABA/LAMA after this single exacerbation; triple therapy if eos ≥300; biologics referral if still exacerbating. RSV vaccine if ≥50. Discharge when stable on room air or baseline O2.",confidence:"recommended",citation:[1,2,11,13,14],summary:"Nebs q4-6h, prednisone 5d, check eos — GOLD 2026: LABA/LAMA + triple if eos ≥300, RSV vax ≥50"},{id:"copd-discharge",type:"result",module:6,title:"ED Discharge - Mild AECOPD (GOLD 2026 Updated)",body:`**Discharge criteria:**
- Mild exacerbation
- Returned to baseline or near-baseline
- SpO2 >90% on room air (or baseline O2)
- Able to take oral medications
- Reliable follow-up
- Adequate home support

**Discharge medications:**
- [Prednisone](#/drug/prednisone/copd) 40 mg PO daily x 5 days
- Increase SABA frequency as needed
- Antibiotics if criteria met (azithromycin 500 mg x 3d OR doxycycline 100 mg BID x 5d)
- Continue home maintenance inhalers

**GOLD 2026 — Maintenance Therapy Escalation (NEW):**

**1. LABA/LAMA after a single moderate/severe exacerbation:**
Initiate or escalate to LABA/LAMA combination inhaler after a **single** moderate/severe exacerbation requiring systemic steroids, antibiotics, an ED visit, or hospitalization. GOLD 2026 lowered this threshold from ≥2 exacerbations/year to 1. [13]

**2. Blood eosinophils ≥300 cells/µL → add ICS (Level A):**
Check blood eosinophil count on this admission/visit. If **≥300 cells/µL**, escalate to LABA/LAMA/ICS **triple therapy** at discharge. GOLD 2026 Level A. [13]

**3. Advanced biologics referral (eosinophilic COPD):**
- **Dupilumab** and **mepolizumab** are now GOLD 2026 Level A recommendations for patients with eosinophilic COPD (≥300 eos), already on triple therapy, with ≥2 exacerbations/year. [13]
- Refer to pulmonology for biologic consideration in this phenotype.

**Discharge vaccine checklist (GOLD 2026 + ACIP 2025):**
- Influenza vaccine (annual)
- Pneumococcal vaccination per ACIP
- **RSV vaccine** (Arexvy, Abrysvo, or mResvia) recommended for all COPD patients **age ≥50** per GOLD 2026 + ACIP 2025. Prior threshold was ≥60; lowered to 50 for adults with chronic lung disease. [14]
- Tdap, COVID-19 per current ACIP schedule

**Discharge instructions:**
- Smoking cessation (most important intervention!)
- Return if worsening dyspnea, fever, confusion
- PCP follow-up within 7 days
- Pulmonology referral if frequent exacerbations or eos ≥300

**Red flags for return:**
- Cannot speak in full sentences
- Persistent dyspnea despite rescue inhaler
- Fever >101F
- New confusion or drowsiness [1][2][11][12][13][14]`,recommendation:"ED discharge with 5-day prednisone, increased bronchodilators, antibiotics if indicated. GOLD 2026: initiate/escalate LABA/LAMA after this single exacerbation; if blood eos ≥300 → LABA/LAMA/ICS triple therapy and consider biologics referral. RSV vaccine if age ≥50. PCP follow-up within 7 days. Smoking cessation counseling.",confidence:"recommended",citation:[1,2,11,12,13,14],summary:"GOLD 2026: LABA/LAMA after 1 exacerbation; eos ≥300 → triple therapy; dupi/mepo Level A; RSV vaccine ≥50"}],c=a.length,d=["Initial Assessment","Severity-Based Management","Bronchodilators & Steroids","Antibiotics","NIV & Intubation","Disposition"],e=[{num:1,text:"Global Initiative for Chronic Obstructive Lung Disease (GOLD). 2024 Report: Global Strategy for Prevention, Diagnosis, and Management of COPD. goldcopd.org. Accessed 2024."},{num:2,text:"Farkas J. EMCrit IBCC: Acute Exacerbation of COPD (AECOPD). emcrit.org/ibcc/aecopd. Accessed 2024."},{num:3,text:"Celli BR, et al. An Updated Definition and Severity Classification of COPD Exacerbations: The Rome Proposal. Am J Respir Crit Care Med. 2021;204(11):1251-1258."},{num:4,text:"Anthonisen NR, et al. Antibiotic Therapy in Exacerbations of Chronic Obstructive Pulmonary Disease. Ann Intern Med. 1987;106(2):196-204."},{num:5,text:"Leuppi JD, et al. Short-term vs Conventional Glucocorticoid Therapy in Acute Exacerbations of COPD: The REDUCE Randomized Clinical Trial. JAMA. 2013;309(21):2223-2231. https://pubmed.ncbi.nlm.nih.gov/23695200/"},{num:6,text:"Osadnik CR, et al. Non-invasive Ventilation for the Management of Acute Hypercapnic Respiratory Failure Due to Exacerbation of COPD. Cochrane Database Syst Rev. 2017;7:CD004104."},{num:7,text:"Appleton S, et al. Ipratropium Bromide versus Short-Acting Beta-2 Agonists for Stable COPD. Cochrane Database Syst Rev. 2006;(2):CD001387."},{num:8,text:"Walters JA, et al. Systemic Corticosteroids for Acute Exacerbations of COPD. Cochrane Database Syst Rev. 2014;(9):CD001288."},{num:9,text:"Vollenweider DJ, et al. Antibiotics for Exacerbations of COPD. Cochrane Database Syst Rev. 2018;10:CD010257."},{num:10,text:"Lightowler JV, et al. Non-invasive Positive Pressure Ventilation to Treat Respiratory Failure Resulting from Exacerbations of COPD. BMJ. 2003;326(7382):185."},{num:11,text:"Wedzicha JA, et al. Management of COPD Exacerbations: A European Respiratory Society/American Thoracic Society Guideline. Eur Respir J. 2017;49(3):1600791."},{num:12,text:"Criner GJ, et al. Prevention of Acute Exacerbations of COPD: American College of Chest Physicians and Canadian Thoracic Society Guideline. Chest. 2015;147(4):894-942."},{num:13,text:"Global Initiative for Chronic Obstructive Lung Disease (GOLD). 2026 Report: Global Strategy for Prevention, Diagnosis and Management of COPD. Released November 2025. https://goldcopd.org/2026-gold-report/"},{num:14,text:"Britton CL, et al. ACIP Recommendations for Use of Respiratory Syncytial Virus Vaccine in Adults Aged 50-59 Years at Increased Risk for Severe RSV Disease — United States, 2025. MMWR Morb Mortal Wkly Rep. 2025;74. https://www.cdc.gov/mmwr/volumes/74/rr/rr7402a1.htm"}];export{c as COPD_EXACERBATION_NODE_COUNT,a as COPD_EXACERBATION_NODES,d as COPD_EXACERBATION_MODULE_LABELS,b as COPD_EXACERBATION_CRITICAL_ACTIONS,e as COPD_EXACERBATION_CITATIONS};
