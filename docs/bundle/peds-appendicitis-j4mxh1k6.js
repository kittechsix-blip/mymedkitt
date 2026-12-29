import"./shared-qab3xfew.js";var b=[{text:"Calculate Pediatric Appendicitis Score (PAS) on every suspected case",nodeId:"pa-pas-calc"},{text:"Risk-stratify: PAS ≤3 low / 4-6 intermediate / ≥7 high",nodeId:"pa-pas-stratify"},{text:"CBC, CRP, urinalysis, bHCG (post-menarchal females)",nodeId:"pa-workup"},{text:"Imaging pathway: US first; MRI for equivocal; CT only as last resort",nodeId:"pa-imaging-strategy"},{text:"Preop antibiotics within 1 hour if appendicitis confirmed",nodeId:"pa-antibiotics"},{text:"Surgical consult for all PAS ≥7 and confirmed appendicitis on imaging",nodeId:"pa-dispo"},{text:"Discharge with 12-24h rapid recheck for low-risk equivocal cases (shared decision)",nodeId:"pa-dispo-discharge"},{text:"Maintain high suspicion in <5yo — atypical presentation, higher perforation rate",nodeId:"pa-pitfalls"}],a=[{id:"pa-start",type:"info",module:1,title:"Pediatric Appendicitis Overview",body:`See [Steps Summary](#/node/pa-steps-summary) for the rapid-action checklist.

**Why it matters:** [1,2]
- Most common surgical emergency in children
- Lifetime incidence ~7%; peak age 10-14
- Perforation rate in children ~30-40% overall, **about 50% at age 4 rising to over 80% in infants** (delayed/atypical presentation)
- Missed diagnosis is a top driver of pediatric ED malpractice claims

**Classic presentation (older kids/teens):** [1,3]
- Periumbilical pain → migration to RLQ (Carnett sign less reliable in kids)
- Anorexia, nausea, vomiting (vomiting AFTER pain — reverse order suggests gastroenteritis)
- Low-grade fever (≥38°C)
- Pain with cough, percussion, or hopping (Markle sign)

**Atypical in younger kids (<5yo):** [2,4]
- Diffuse abdominal pain or "won't bear weight"
- Diarrhea (mimics gastroenteritis)
- Lethargy, irritability
- May present with perforation/abscess at first ED visit
- Always re-examine the abdomen — appearance evolves rapidly

**Red flags suggesting perforation or complicated disease:**
- Diffuse peritonitis, rebound, guarding
- Fever ≥39°C
- WBC >18k
- Symptoms >48h
- Hemodynamic instability`,citation:[1,2,3,4],calculatorLinks:[{id:"peds-appendicitis-score",label:"PAS Calculator"}],next:"pa-history-exam",summary:"Most common peds surgical emergency; perforation rate 30-40% overall and >80% in <5yo; vomit-AFTER-pain is the classic sequence."},{id:"pa-steps-summary",type:"info",module:1,title:"Steps Summary",body:`**Rapid-action checklist for suspected pediatric appendicitis:** [1,2,5]

1. **History + exam** — migration, anorexia, vomiting after pain, fever, RLQ tenderness, pain with cough/hop
2. **Calculate PAS** — 10-point score (use the [PAS Calculator](#/calculator/peds-appendicitis-score))
3. **Stratify:**
   - PAS **≤3** → low risk; consider discharge with return precautions or short observation
   - PAS **4-6** → intermediate; imaging (US first)
   - PAS **≥7** → high risk; surgical consult + confirmatory US
4. **Labs** — CBC, CRP, UA (rule out UTI), bHCG in post-menarchal females
5. **Imaging pathway** — graded compression US → MRI if equivocal → CT only as last resort
6. **Antibiotics** — preop coverage (cefoxitin OR pip-tazo OR ceftriaxone + metronidazole)
7. **Disposition** — OR vs admit for observation vs discharge with 12-24h recheck
8. **Watch the <5yo group** — atypical presentation, higher perforation rate, lower threshold to image`,citation:[1,2,5],next:"pa-history-exam",skippable:!0},{id:"pa-history-exam",type:"info",module:1,title:"Focused History & Exam",body:`**History elements (each maps to PAS):** [5,6]
- **Anorexia** — "would your kid normally eat their favorite food right now?"
- **Nausea/vomiting** — sequence matters; vomit BEFORE pain → gastroenteritis more likely
- **Migration** — periumbilical → RLQ over 12-24h
- **Fever** — ≥38°C
- **Duration** — >48h raises perforation risk

**Exam:** [1,3]
- General appearance: still/quiet vs writhing (peritoneal pain is positional)
- **RLQ tenderness** — palpate gently, watch the face
- **Pain with cough, percussion, or hopping** (Markle/heel-drop sign) — strongest physical exam finding in kids
- **Rovsing**, **Psoas**, **Obturator** — supportive but less reliable in kids than adults
- Rectal exam **NOT routinely needed** in modern practice (low yield, traumatic for child)
- Always check for hernias, testicular exam in boys (torsion mimic)

**Pitfalls in young children (<5):** [2,4]
- Cannot reliably localize pain
- Atypical presentation: diarrhea, refusal to walk, irritability
- High perforation rate at presentation — have a low threshold for imaging
- Reassess frequently — abdomen can change in 2-4 hours`,citation:[1,2,3,4,5,6],next:"pa-pas-calc",summary:"Migration, anorexia, vomiting-after-pain, fever, RLQ tenderness, pain with cough/hop; rectal exam not routine; <5yo presents atypically."},{id:"pa-pas-calc",type:"info",module:2,title:"Pediatric Appendicitis Score (PAS)",body:`**Samuel 2002 — 10-point validated score for kids 4-15.** Derivation cohort: sensitivity 100%, specificity 92% (Samuel 2002); external validation is weaker and supports two cut-points (rule-out and rule-in) rather than a single threshold; used to stratify imaging and disposition. [5,6]

| Criterion | Points |
|-----------|:------:|
| RLQ tenderness | **2** |
| Pain with cough, percussion, or hopping | **2** |
| Migration of pain to RLQ | 1 |
| Anorexia | 1 |
| Nausea or vomiting | 1 |
| Fever ≥38°C (100.4°F) | 1 |
| Leukocytosis (WBC ≥10,000/μL) | 1 |
| Neutrophilia (PMN >7,500/μL) | 1 |
| **TOTAL** | **/10** |

**Interpretation:** [5,6,7]
- **PAS ≤3:** Low likelihood; ~2% appendicitis rate; consider discharge with return precautions
- **PAS 4-6:** Equivocal; ~30% appendicitis rate; imaging indicated
- **PAS ≥7:** High likelihood; ~80% appendicitis rate; surgical consult

**Important caveats:** [6,7]
- PAS does NOT replace clinical judgment — use as a stratification aid
- Poor sensitivity in **<5yo** (limited validation in this age group)
- Score updated by serial exams — the same child can move categories over 4-6 hours
- A "low" PAS does NOT rule out appendicitis; the rate is low but not zero

**Use the [PAS Calculator](#/calculator/peds-appendicitis-score) to compute and document.**`,citation:[5,6,7],calculatorLinks:[{id:"peds-appendicitis-score",label:"PAS Calculator"}],next:"pa-pas-stratify",summary:"PAS = 10-point score (Samuel 2002): tenderness/cough-pain 2 pts each, others 1 pt each; ≤3 low, 4-6 equivocal, ≥7 high; not validated in <5yo."},{id:"pa-pas-stratify",type:"question",module:2,title:"PAS Risk Stratification",body:"Based on the PAS calculation, select the risk band: [5,6,7]",citation:[5,6,7],options:[{label:"PAS ≥7 — High risk",description:"~80% appendicitis rate; surgical consult + confirmatory imaging",next:"pa-workup",urgency:"critical"},{label:"PAS 4-6 — Intermediate",description:"~30% appendicitis rate; imaging indicated (US first)",next:"pa-workup",urgency:"urgent"},{label:"PAS ≤3 — Low risk",description:"~2% appendicitis rate; discharge with return precautions or short observation",next:"pa-workup"}]},{id:"pa-workup",type:"info",module:3,title:"Laboratory Workup",body:`**Send labs on every suspected case before final imaging/dispo decision.** [1,2,7]

**Core labs:**
- **CBC** — WBC and PMN feed directly into PAS; WBC >18k or left shift suggests perforation
- **CRP** — elevated CRP + leukocytosis has high specificity; **normal CRP + normal WBC** carries a strong negative predictive value, especially after 24h of symptoms [7,8]
- **Urinalysis** — rule out UTI (pyuria mimicker); a few WBCs on UA is normal in appendicitis (ureter irritation)
- **bHCG** — mandatory in **all post-menarchal females** (rule out ectopic, document pre-imaging)
- **BMP** — only if vomiting/dehydration; not routine

**Optional:**
- **Lipase** — only if pancreatitis suspected
- **Type and screen** — if going to OR

**Pitfalls:** [1,7]
- Normal WBC does **NOT** rule out appendicitis (15-20% have normal WBC)
- Pyuria on UA does NOT rule out appendicitis — inflamed appendix can irritate adjacent ureter
- Mild hyperglycemia, ketosis common from anorexia/vomiting`,citation:[1,2,7,8],next:"pa-imaging-strategy",summary:"CBC, CRP, UA, bHCG (post-menarchal); normal WBC does not rule out; pyuria does not rule out; CRP + WBC normal after 24h symptoms has strong NPV."},{id:"pa-imaging-strategy",type:"info",module:4,title:"Imaging Pathway — US First, CT Last",body:`**Goal: minimize ionizing radiation in children.** Use a stepwise pathway. [9,10]

**Step 1 — Graded Compression Ultrasound (first-line):** [9]
- Sensitivity 85-95%, specificity 90-95% in experienced hands
- **Diagnostic criteria:**
  - Non-compressible blind-ending tubular structure ≥**6-7 mm** outer diameter
  - Appendicolith
  - Periappendiceal fluid/fat stranding
  - Hyperemia on color Doppler
- **Operator-dependent** — sensitivity drops sharply with inexperience or body habitus
- US can also identify alternative diagnoses (ovarian pathology, intussusception)

**Step 2 — MRI (preferred if US equivocal and MRI is available):** [9,10]
- No radiation, sensitivity/specificity comparable to CT (>95%)
- Limited availability and longer scan times; many centers cannot offer 24/7
- Especially useful in pregnant teens and when US visualization is poor

**Step 3 — CT abdomen/pelvis with IV contrast (last resort):** [10]
- Sensitivity/specificity >95%
- Reserve for: MRI unavailable AND US equivocal AND ongoing high suspicion
- Use weight-based, low-dose pediatric protocols (ALARA)
- A negative CT effectively rules out appendicitis

**Practical workflow:** [9,10]
- **PAS ≥7 + classic exam:** US to confirm + surgical consult; if US definitively shows appendicitis → OR
- **PAS 4-6:** US first; if equivocal/inconclusive → MRI if available, otherwise observe with serial exams ± CT
- **PAS ≤3:** imaging usually NOT needed; consider observation or discharge
- **Pregnant adolescents:** US first, MRI if needed; **avoid CT**

**Key principle:** A non-visualized appendix on US in a low-PAS child does **not** require CT — serial exams + repeat US in 6-12h is reasonable.`,citation:[9,10],next:"pa-imaging-decision",summary:"US first (≥6-7 mm non-compressible appendix); MRI if equivocal; CT only as last resort; pregnant adolescent: US/MRI, avoid CT.",safetyLevel:"warning"},{id:"pa-imaging-decision",type:"question",module:4,title:"Imaging Result",body:"Based on imaging findings, route the case: [9,10]",citation:[9,10],options:[{label:"Imaging POSITIVE for appendicitis",description:"Non-compressible appendix ≥6-7 mm, appendicolith, periappendiceal stranding, hyperemia",next:"pa-antibiotics",urgency:"critical"},{label:"Imaging EQUIVOCAL or appendix not visualized",description:"Serial exams + repeat imaging vs MRI/CT vs admit for observation",next:"pa-equivocal",urgency:"urgent"},{label:"Imaging NEGATIVE",description:"Appendix visualized and normal, OR negative MRI/CT",next:"pa-dispo-discharge"}]},{id:"pa-equivocal",type:"info",module:4,title:"Equivocal Imaging Pathway",body:`**Non-visualized appendix on US is common — the algorithm depends on PAS and clinical trajectory.** [9,10]

**Options:**

1. **Serial exams in the ED (4-6h):** [10]
   - Re-examine, re-trend WBC/CRP, recalculate PAS
   - Many low-equivocal cases declare themselves (better or clearly worse)
   - Document each reassessment

2. **MRI:** [9,10]
   - Preferred next step if available and clinical suspicion remains moderate-high
   - Especially indicated in pregnant teens, prior abdominal surgery, obese kids where US visualization fails

3. **CT abdomen/pelvis with IV contrast:** [10]
   - Reserve for: MRI unavailable AND clinical suspicion remains high AND US non-diagnostic
   - Use pediatric low-dose ALARA protocols

4. **Admission for observation:** [10]
   - Reasonable when imaging is equivocal but PAS is borderline (4-6)
   - Surgical service or pediatric hospitalist with q4h reassessments
   - Repeat imaging in 12-24h if no clinical improvement

5. **Shared decision discharge:** [10]
   - Low PAS (≤3) + equivocal US + reliable family
   - Strict 12-24h recheck
   - Clear return precautions

**Avoid:**
- Defaulting to CT without trying US/MRI first
- Sending home without specific recheck plan when imaging non-diagnostic`,citation:[9,10],next:"pa-dispo",summary:"Non-visualized appendix: serial exams + MRI > CT > admit for observation; shared decision discharge with strict recheck only if low PAS + reliable family."},{id:"pa-antibiotics",type:"info",module:5,title:"Preop Antibiotics",body:`**Administer broad-spectrum antibiotics within 1 hour of diagnosis.** [11,12]

**Coverage required:**
- Gram-negatives (E. coli, Klebsiella)
- Anaerobes (Bacteroides fragilis)
- Enterococcus (variable, often covered empirically in complicated cases)

**First-line regimens (uncomplicated appendicitis):** [11,12]

| Regimen | Pediatric Dose |
|---------|----------------|
| **Cefoxitin** (single-agent) | 40 mg/kg IV q6h (max 2 g/dose) |
| **Ceftriaxone + Metronidazole** | Ceftriaxone 50-75 mg/kg IV q24h (max 2 g) + Metronidazole 10 mg/kg IV q8h (max 500 mg) |
| **Ampicillin-Sulbactam** | 50 mg/kg ampicillin component IV q6h (max 3 g amp/dose) |

**Complicated/perforated appendicitis or septic:** [11,12]

| Regimen | Pediatric Dose |
|---------|----------------|
| **Piperacillin-tazobactam** | >9 months: 100 mg/kg pip component IV q8h; 2-9 months: 80 mg/kg pip component IV q8h; >40 kg: adult dose 3.375 g (3 g pip) IV q6h |
| **Meropenem** (severe, MDR risk) | 20 mg/kg IV q8h (max 1 g/dose) |

**Penicillin allergy (true IgE-mediated):**
- Ciprofloxacin 10 mg/kg IV q12h (max 400 mg/dose) + Metronidazole 10 mg/kg IV q8h

**Non-operative management (NOM):** [12,13]
- Selected **uncomplicated** cases (no abscess, no perforation, no appendicolith) may be candidates for antibiotic-only therapy with delayed/avoided appendectomy
- Discuss with pediatric surgery — institutional protocols vary
- Higher recurrence rate (~30% at 1 year) — informed consent required
- NOT appropriate for: complicated appendicitis, appendicolith on imaging, severe symptoms, immunocompromised`,citation:[11,12,13],next:"pa-dispo",summary:"Cefoxitin OR ceftriaxone+metronidazole OR amp-sulbactam for uncomplicated; pip-tazo for complicated/perforated; NOM is an option for select uncomplicated cases.",safetyLevel:"critical"},{id:"pa-dispo",type:"question",module:6,title:"Disposition",body:"Select disposition based on imaging, PAS, and clinical trajectory: [10,11,12]",citation:[10,11,12],options:[{label:"OR — appendectomy",description:"Confirmed appendicitis on imaging, surgical service accepting",next:"pa-dispo-or",urgency:"critical"},{label:"Admit for observation",description:"Equivocal imaging + persistent symptoms, or NOM trial, or perforated awaiting OR",next:"pa-dispo-admit",urgency:"urgent"},{label:"Discharge with rapid recheck",description:"Low PAS + negative imaging OR low PAS + non-diagnostic US + reliable family",next:"pa-dispo-discharge"}]},{id:"pa-dispo-or",type:"result",module:6,title:"OR — Appendectomy",body:`**Laparoscopic appendectomy is the gold standard for confirmed pediatric appendicitis.** [11,12]

**Pre-op:**
- IV access, NPO, IVF maintenance
- Antibiotics within 1 hour of diagnosis ([see Antibiotics](#/node/pa-antibiotics))
- Type and screen if complicated/perforated
- Pain control: IV opioids titrated (avoid masking exam until surgical decision made)
- Antiemetic: ondansetron 0.15 mg/kg IV (max 8 mg)

**Surgical consult:**
- All confirmed cases
- Complicated/perforated: pediatric surgery, not adult general surgery, when possible
- Discuss timing — most go to OR same day; very early or stable cases sometimes deferred to morning

**Post-op disposition (for the consulting team):**
- Uncomplicated: discharge POD 1
- Perforated/abscess: IV abx ≥3-5 days, may need drain placement`,recommendation:"Surgical consult for laparoscopic appendectomy. Administer preop antibiotics within 1 hour. NPO, IVF maintenance, antiemetic, opioid pain control.",confidence:"definitive",citation:[11,12]},{id:"pa-dispo-admit",type:"result",module:6,title:"Admit for Observation",body:`**Admission criteria:** [10,12]
- Equivocal imaging + ongoing symptoms
- Non-operative management trial (selected uncomplicated cases)
- Perforated appendicitis with planned interval appendectomy
- Abscess requiring drainage
- Failed outpatient management/return visit

**Admission management:**
- IV abx ([see Antibiotics](#/node/pa-antibiotics))
- NPO until surgical decision finalized
- IVF maintenance
- Surgical team or pediatric hospitalist co-management
- q4h abdominal exams
- Repeat imaging in 12-24h if non-diagnostic at index visit

**Escalation criteria → OR / PICU:**
- Worsening peritoneal signs
- New fever spike or tachycardia despite abx
- Hemodynamic instability
- Imaging progression (new abscess, free air, free fluid)`,recommendation:"Admit to surgical service or pediatric hospitalist. IV antibiotics, NPO, IVF, q4h abdominal exams, repeat imaging in 12-24h if needed.",confidence:"recommended",citation:[10,12]},{id:"pa-dispo-discharge",type:"result",module:6,title:"Discharge with Rapid Recheck",body:`**Discharge criteria (shared decision-making):** [10,12]
- PAS ≤3 with negative or non-diagnostic imaging, OR negative MRI/CT
- Tolerating PO without vomiting
- Adequate pain control with oral medications
- Reliable family with transportation and phone
- Live within 30-60 min of an ED capable of pediatric surgery
- No language/communication barriers
- Explicit return precautions verbalized back

**Discharge plan:**
- **Recheck within 12-24 hours** — PCP, surgical clinic, or ED return
- Pain: weight-based ibuprofen 10 mg/kg PO q6h (max 600 mg) and/or acetaminophen 15 mg/kg PO q4-6h (max 1 g)
- Avoid masking with strong opioids at home

**Strict return precautions:**
- Worsening or migrating pain
- New or persistent fevers
- Persistent vomiting (>2-3 episodes)
- Inability to tolerate liquids
- Lethargy, sleepy, "not acting right"
- Bilious or bloody emesis
- Pain with walking/jumping that wasn't there before

**Document:**
- Specific recheck plan with date/time
- Return precautions reviewed with family
- Shared decision-making conversation

**Why this matters:** Pediatric appendicitis is a top driver of ED malpractice. A documented, time-bound recheck plan is your best defense against the inevitable presentation drift in 5-10% of low-risk cases.`,recommendation:"Discharge only if PAS ≤3, tolerating PO, reliable family, and explicit 12-24h recheck plan documented. Return precautions reviewed.",confidence:"consider",citation:[10,12]},{id:"pa-pitfalls",type:"info",module:6,title:"Pitfalls & Atypical Presentations",body:`**Don't miss these patterns.** [2,4,7]

**Children <5 years old:** [2,4]
- Cannot localize pain — present with diffuse abdominal pain, refusal to walk, irritability
- May have **diarrhea** — easily misdiagnosed as gastroenteritis
- Perforation rate at presentation **>80%**
- Lower threshold to image (US first)
- Re-examine frequently if observing

**Retrocecal appendix:**
- Pain more lateral, may radiate to flank
- Less anterior tenderness; psoas sign more pronounced
- US may miss it; consider MRI/CT if high suspicion

**Pelvic appendix:**
- Pain low, suprapubic; may have urinary symptoms and pyuria mimicking UTI
- Tenesmus or diarrhea (rectal irritation)
- Pelvic exam in adolescent females; consider transvaginal US

**Perforated appendicitis:** [12]
- Symptoms >48h, fever >39°C, WBC >18k
- May have transient improvement after rupture, then worsening peritonitis
- Imaging shows abscess, free fluid, or phlegmon
- IV abx + possible drainage; interval appendectomy 6-8 weeks later

**Pregnancy (adolescents):** [10]
- Position shifts up and laterally with gestation
- US first; MRI if equivocal — avoid CT
- High maternal-fetal complication rate if missed

**Immunocompromised children:**
- Blunted inflammatory response — normal WBC and minimal exam findings
- Lower threshold to image
- Broader antibiotic coverage (pip-tazo or carbapenem)

**Documentation pearls:**
- PAS at presentation and after observation
- Imaging modality chosen and rationale (especially CT vs MRI)
- Surgical consultation timing
- Shared decision-making for borderline disposition
- Return precautions and recheck plan`,citation:[2,4,7,10,12],next:"pa-dispo",summary:"<5yo presents atypically with >80% perforation rate; retrocecal: flank pain, psoas sign; pelvic: urinary sx; pregnancy: avoid CT; immunocompromised: blunted response.",skippable:!0}],c=a.length,d=["Recognition","PAS Scoring","Workup","Imaging","Antibiotics","Disposition"],e=[{num:1,text:"Bundy DG, Byerley JS, Liles EA, et al. Does this child have appendicitis? JAMA. 2007;298(4):438-451. doi:10.1001/jama.298.4.438"},{num:2,text:"Rothrock SG, Pagane J. Acute appendicitis in children: emergency department diagnosis and management. Ann Emerg Med. 2000;36(1):39-51."},{num:3,text:"Becker T, Kharbanda A, Bachur R. Atypical clinical features of pediatric appendicitis. Acad Emerg Med. 2007;14(2):124-129."},{num:4,text:"Marzuillo P, Germani C, Krauss BS, Barbi E. Appendicitis in children less than five years old: a challenge for the general practitioner. World J Clin Pediatr. 2015;4(2):19-24."},{num:5,text:"Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877-881. doi:10.1053/jpsu.2002.32893"},{num:6,text:"Goldman RD, Carter S, Stephens D, et al. Prospective validation of the pediatric appendicitis score. J Pediatr. 2008;153(2):278-282."},{num:7,text:"Saucier A, Huang EY, Emeremni CA, Pershad J. Prospective evaluation of a clinical pathway for suspected appendicitis. Pediatrics. 2014;133(1):e88-95."},{num:8,text:"Yu CW, Juan LI, Wu MH, et al. Systematic review and meta-analysis of the diagnostic accuracy of procalcitonin, C-reactive protein and white blood cell count for suspected acute appendicitis. Br J Surg. 2013;100(3):322-329."},{num:9,text:"Doria AS, Moineddin R, Kellenberger CJ, et al. US or CT for diagnosis of appendicitis in children and adults? A meta-analysis. Radiology. 2006;241(1):83-94."},{num:10,text:"EB Medicine. Pediatric Appendicitis: Diagnosis and Management in the Emergency Department. Pediatr Emerg Med Pract. Updated 2024. https://www.ebmedicine.net/topics/abdominal/pediatric-appendicitis"},{num:11,text:"Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27. doi:10.1186/s13017-020-00306-3"},{num:12,text:"Lee SL, Islam S, Cassidy LD, Abdullah F, Arca MJ; American Pediatric Surgical Association Outcomes and Clinical Trials Committee. Antibiotics and appendicitis in the pediatric population: an American Pediatric Surgical Association Outcomes and Clinical Trials Committee systematic review. J Pediatr Surg. 2010;45(11):2181-2185."},{num:13,text:"Minneci PC, Hade EM, Lawrence AE, et al. Association of nonoperative management using antibiotic therapy vs laparoscopic appendectomy with treatment success and disability days in children with uncomplicated appendicitis. JAMA. 2020;324(6):581-593."}];export{c as PEDS_APPENDICITIS_NODE_COUNT,a as PEDS_APPENDICITIS_NODES,d as PEDS_APPENDICITIS_MODULE_LABELS,b as PEDS_APPENDICITIS_CRITICAL_ACTIONS,e as PEDS_APPENDICITIS_CITATIONS};
