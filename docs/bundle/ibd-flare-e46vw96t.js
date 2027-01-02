import"./shared-5v15kf1h.js";var a=[{id:"ibd-start",type:"question",module:1,title:"IBD Flare — ED Evaluation",body:`[Steps Summary](#/info/ibd-steps)

**Key History:**
• IBD type (Crohn's vs UC) and extent
• Current medications (biologics, steroids, immunomodulators)
• Prior hospitalizations, surgeries
• Recent med changes or non-adherence
• Recent infections (C. diff risk)

**Assess for:**
• Dehydration
• Anemia
• Infection vs flare
• Complications (obstruction, perforation, toxic megacolon)

**What type of IBD?** [1][2]`,options:[{label:"Ulcerative Colitis",description:"Colon only, bloody diarrhea",next:"ibd-uc-severity"},{label:"Crohn's Disease",description:"Any GI location, varied presentation",next:"ibd-crohn-severity"},{label:"Unknown or new diagnosis",description:"Undifferentiated IBD",next:"ibd-new-diagnosis"},{label:"Concern for complication",description:"Obstruction, perforation, abscess",next:"ibd-complications",urgency:"critical"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"ibd-uc-severity",type:"question",module:2,title:"UC Severity — Truelove-Witts Criteria",body:`**Truelove-Witts Severity Criteria:**

| Feature | Mild | Moderate | Severe |
|---------|------|----------|--------|
| Stools/day | <4 | 4-6 | >6 |
| Blood in stool | Intermittent | Frequent | Continuous |
| Temperature | Normal | <37.8°C | >37.8°C |
| Heart rate | Normal | <90 | >90 |
| Hemoglobin | >11 | 10-11 | <10 |
| ESR/CRP | Normal | Elevated | >30/High |

**Severe = ANY of:**
• ≥6 bloody stools/day PLUS
• ANY systemic sign (fever >37.8, HR >90, Hgb <10.5, ESR >30)

**What is the severity?** [1][3]`,options:[{label:"Mild UC flare",description:"<4 stools, no systemic signs",next:"ibd-mild-treatment"},{label:"Moderate UC flare",description:"4-6 stools, minor systemic signs",next:"ibd-moderate-treatment"},{label:"Severe UC flare",description:"≥6 bloody stools + systemic signs",next:"ibd-severe-uc",urgency:"urgent"},{label:"Fulminant/Toxic megacolon",description:">10 stools, toxic, distension",next:"ibd-toxic-megacolon",urgency:"critical"}],citation:[1,3]},{id:"ibd-crohn-severity",type:"question",module:2,title:"Crohn's Severity Assessment",body:`**Crohn's Disease Activity Index (simplified):**

**Mild-Moderate:**
• Ambulatory
• Tolerating PO
• No obstruction, abscess, or systemic toxicity
• <10% weight loss

**Moderate-Severe:**
• Failed outpatient treatment
• Significant symptoms (pain, weight loss)
• Fever, anemia, or elevated CRP
• Concern for complications

**Severe-Fulminant:**
• Persistent symptoms despite steroids
• High fever, vomiting, obstruction
• Abscess, peritonitis
• Cachexia

**What is the severity?** [2][4]`,options:[{label:"Mild-Moderate Crohn's",description:"Ambulatory, tolerating PO, no complications",next:"ibd-mild-treatment"},{label:"Moderate-Severe Crohn's",description:"Failed outpatient, significant symptoms",next:"ibd-moderate-treatment"},{label:"Severe-Fulminant Crohn's",description:"Systemic toxicity, possible complication",next:"ibd-severe-crohn",urgency:"urgent"},{label:"Obstruction suspected",description:"Vomiting, distension, prior strictures",next:"ibd-obstruction",urgency:"critical"}],citation:[2,4]},{id:"ibd-new-diagnosis",type:"info",module:2,title:"New/Undifferentiated IBD",body:`**First presentation of IBD:**

**ED priorities:**
1. Rule out infection (especially C. diff, bacterial)
2. Assess severity and need for admission
3. Start supportive care
4. GI consultation for expedited workup

**Workup:**
• CBC, CMP, ESR, CRP
• Stool studies: C. diff toxin, culture, O&P
• Consider fecal calprotectin (if available)
• Abdominal imaging if obstruction/perforation concern

**Do NOT give steroids until:**
• C. diff and other infections ruled out
• OR patient critically ill and needs treatment

**GI consult for:**
• Inpatient colonoscopy if severe
• Outpatient colonoscopy if stable [1][2]`,next:"ibd-workup",citation:[1,2]},{id:"ibd-complications",type:"question",module:3,title:"IBD Complications",body:`**Surgical emergencies in IBD:**

**Toxic megacolon:**
• Colonic dilation >6cm + systemic toxicity
• Medical emergency, high mortality
• Urgent surgical consult

**Perforation:**
• Free air, peritonitis
• Emergent surgery

**Obstruction:**
• More common in Crohn's (strictures)
• May need surgery if complete

**Abscess:**
• Crohn's with fistulizing disease
• May need IR drainage

**Massive hemorrhage:**
• Rare, usually UC
• May need emergent colectomy

**What complication is suspected?** [2][5]`,options:[{label:"Toxic megacolon",description:"Dilated colon, systemic toxicity",next:"ibd-toxic-megacolon",urgency:"critical"},{label:"Perforation",description:"Free air, peritonitis",next:"ibd-perforation",urgency:"critical"},{label:"Small bowel obstruction",description:"Crohn's with stricture",next:"ibd-obstruction"},{label:"Abscess",description:"Fistulizing Crohn's",next:"ibd-abscess"},{label:"No surgical complication",description:"Medical flare only",next:"ibd-start"}],citation:[2,5]},{id:"ibd-toxic-megacolon",type:"info",module:3,title:"Toxic Megacolon — Emergency",body:`**Toxic Megacolon — Surgical Emergency:**

**Diagnostic criteria:**
• Radiographic colonic dilation (>6cm transverse colon)
• PLUS ≥3 of: fever >38.6°C, HR >120, WBC >10.5, anemia
• PLUS ≥1 of: dehydration, AMS, electrolyte disturbance, hypotension

**Immediate management:**
1. NPO, NG tube if vomiting
2. IV fluids — aggressive resuscitation
3. IV steroids: methylprednisolone 60mg or hydrocortisone 100mg q8h
4. Broad-spectrum antibiotics (metronidazole + fluoroquinolone or ceftriaxone)
5. DVT prophylaxis
6. Serial abdominal exams q6-8h
7. **Surgical consult STAT**

**Avoid:**
• Opioids, anticholinergics, antidiarrheals (↑ dilation)
• Colonoscopy (perforation risk)

**Surgery indicated if:** No improvement in 24-72h, perforation, or deterioration. [5][6]`,next:"ibd-disposition",citation:[5,6],safetyLevel:"critical"},{id:"ibd-perforation",type:"info",module:3,title:"Perforation — Emergent Surgery",body:`**Perforation — Surgical Emergency:**

**Clinical features:**
• Sudden severe abdominal pain
• Peritoneal signs (guarding, rigidity, rebound)
• Free air on imaging
• Sepsis/shock

**Immediate management:**
1. NPO, NG tube
2. Large-bore IV access, aggressive IVF
3. Broad-spectrum antibiotics
4. Blood products if needed
5. **Surgery consult STAT**
6. Prepare for OR

**Imaging:**
• Upright CXR (free air under diaphragm)
• CT if stable and diagnosis uncertain

**Surgery:**
• Usually requires resection
• May need diverting ostomy
• High morbidity/mortality

**Hold immunosuppressants** — infection risk, impaired healing. [5]`,next:"ibd-disposition",citation:[5],safetyLevel:"critical"},{id:"ibd-obstruction",type:"info",module:3,title:"Small Bowel Obstruction",body:`**SBO in Crohn's Disease:**

**Causes:**
• Stricture (most common) — fibrotic vs inflammatory
• Adhesions from prior surgery
• Phlegmon/abscess causing mass effect

**Inflammatory vs Fibrotic stricture:**
| Feature | Inflammatory | Fibrotic |
|---------|--------------|----------|
| Onset | During flare | Insidious |
| CRP | Elevated | Normal |
| Response to steroids | Yes | No |
| Treatment | Medical | Surgical |

**Management:**
1. NPO, NG tube if vomiting
2. IV fluids, electrolyte correction
3. CT abdomen/pelvis with contrast
4. Surgery consult
5. If inflammatory: trial of IV steroids
6. If complete or not resolving: surgery

**Strictureplasty vs resection** — surgery decision. [2][5]`,next:"ibd-disposition",citation:[2,5]},{id:"ibd-abscess",type:"info",module:3,title:"Intra-abdominal Abscess",body:`**Abscess in Crohn's Disease:**

Common in fistulizing/penetrating Crohn's.

**Clinical features:**
• Fever, localized pain
• Palpable mass
• Elevated WBC, CRP
• May have fistula drainage

**Imaging:**
• CT abdomen/pelvis with IV contrast
• Look for fistula tracts

**Management:**
1. IV antibiotics (cover GNR + anaerobes)
   - Ciprofloxacin + metronidazole OR
   - Piperacillin-tazobactam
2. IR drainage if >3cm and accessible
3. NPO if concurrent obstruction
4. Surgery consult
5. **Hold biologics/immunosuppressants**

**After drainage:**
• Continue antibiotics 2-4 weeks
• Delayed surgery often needed for fistula
• May restart biologics once infection controlled [2][5]`,next:"ibd-disposition",citation:[2,5]},{id:"ibd-workup",type:"info",module:4,title:"ED Workup",body:`**Standard IBD Flare Workup:**

**Labs:**
• CBC — anemia, leukocytosis
• Low hemoglobin: [Anemia Workup](#/tree/anemia-workup)
• CMP — dehydration, electrolytes
• ESR, CRP — inflammatory markers
• Albumin — nutritional status, severity marker
• LFTs — if on immunomodulators

**Stool studies (CRITICAL):**
• **C. difficile** — test ALL IBD flares
   - High risk on immunosuppression
   - Can mimic or trigger flare
• Stool culture
• Consider CMV if steroid-refractory

**Imaging:**
• AXR if obstruction concern (toxic megacolon screening)
• CT abdomen/pelvis if: abscess, perforation, or obstruction suspected

**Do NOT scope in ED** — perforation risk if severe. [1][2]`,next:"ibd-start",citation:[1,2]},{id:"ibd-mild-treatment",type:"info",module:4,title:"Mild IBD Flare — Treatment",body:`**Mild Flare — Usually Outpatient:**

**Ulcerative Colitis:**
• Oral 5-ASA: mesalamine 4.8g/day
• Topical therapy if distal:
  - Mesalamine suppository (proctitis)
  - Mesalamine enema (left-sided)
• If not responding: oral prednisone 40mg/day

**Crohn's Disease:**
• Oral budesonide 9mg/day (ileal/right colon)
• Or prednisone 40mg/day if more extensive
• 5-ASA less effective in Crohn's

**For both:**
• Ensure adherence to maintenance meds
• Avoid NSAIDs (trigger flares)
• Antidiarrheals OK if no toxic megacolon risk

**GI follow-up:** Within 1-2 weeks to assess response. [1][4]`,next:"ibd-disposition",citation:[1,4]},{id:"ibd-moderate-treatment",type:"info",module:4,title:"Moderate IBD Flare — Treatment",body:`**Moderate Flare — May Need Admission:**

**Treatment:**
• IV fluids for dehydration
• Oral prednisone 40-60mg/day if tolerating PO
• If not tolerating PO or more severe:
  - IV methylprednisolone 40-60mg/day OR
  - IV hydrocortisone 300mg/day divided
• Electrolyte repletion
• DVT prophylaxis (IBD = hypercoagulable)

**Rule out infection:**
• C. diff testing mandatory
• Treat C. diff if positive (oral vancomycin preferred)

**Consider admission if:**
• Unable to tolerate PO
• Significant dehydration
• Anemia requiring transfusion
• Failed outpatient treatment
• Social factors

**GI consult** for biologic discussion if steroid-dependent. [1][2][4]`,next:"ibd-disposition",citation:[1,2,4]},{id:"ibd-severe-uc",type:"info",module:4,title:"Severe UC Flare — Admit",body:`**Severe UC — Requires Admission:**

**Initial management:**
1. **NPO** initially, advance diet as tolerated
2. **IV steroids:** methylprednisolone 60mg/day or hydrocortisone 100mg q8h
3. **IV fluids** — monitor I/O
4. **DVT prophylaxis** — critical (hypercoagulable)
5. **Check C. diff** — treat if positive
6. **Daily labs:** CBC, CMP, CRP
7. **Daily AXR** — monitor for toxic megacolon

**Assess response at day 3:**
• Stool frequency, blood, CRP
• If not improving: salvage therapy

**Salvage options (GI decision):**
• Infliximab
• Cyclosporine
• Surgery (colectomy)

**Surgical consult early** — may need colectomy if failing medical therapy. [3][6]`,next:"ibd-biologics",citation:[3,6],safetyLevel:"warning"},{id:"ibd-severe-crohn",type:"info",module:4,title:"Severe Crohn's Flare — Admit",body:`**Severe Crohn's — Requires Admission:**

**Initial management:**
1. Rule out surgical complications (abscess, obstruction, perforation)
2. **IV steroids:** methylprednisolone 40-60mg/day
3. **IV fluids**, electrolyte correction
4. **Nutritional support** — may need TPN if prolonged NPO
5. **DVT prophylaxis**
6. **Infection workup:** C. diff, CMV if steroid-refractory

**Imaging:**
• CT enterography or MR enterography to assess disease extent
• Look for abscess, fistula, stricture

**If abscess present:**
• Antibiotics + IR drainage
• Hold biologics until controlled

**If obstruction:**
• NGT, bowel rest
• Steroids if inflammatory
• Surgery if fibrotic or not resolving

**GI consult** for biologic management. [2][4]`,next:"ibd-biologics",citation:[2,4],safetyLevel:"warning"},{id:"ibd-biologics",type:"info",module:5,title:"Biologics in IBD",body:`**Common Biologics — ED Considerations:**

**Anti-TNF agents:**
• Infliximab, adalimumab, certolizumab, golimumab
• ↑ Infection risk (TB, fungal, bacterial)
• Check TB, Hep B before starting (usually outpatient)

**Anti-integrin:**
• Vedolizumab (gut-selective, lower infection risk)

**Anti-IL12/23:**
• Ustekinumab

**JAK inhibitors:**
• Tofacitinib, upadacitinib (UC)
• FDA boxed warning: ↑ VTE/PE and death (10mg BID, ORAL Surveillance); also herpes zoster risk
• ACG 2025 positions JAK inhibitors AFTER anti-TNF failure; use lowest effective dose, screen VTE risk before starting

**ED considerations:**
• **Continue biologics** during flare if no active infection
• **Hold if:** active infection, abscess, surgery planned
• Patients on biologics have higher infection risk
• Consider opportunistic infections in workup

**Do not start biologics in ED** — GI decision. [1][2]`,next:"ibd-disposition",citation:[1,2]},{id:"ibd-disposition",type:"question",module:6,title:"Disposition",body:`**Admit to ICU:**
• Toxic megacolon
• Perforation/peritonitis
• Sepsis/hemodynamic instability
• Massive GI hemorrhage

**Admit to floor:**
• Severe UC or Crohn's flare
• Unable to tolerate PO
• Dehydration requiring IV fluids
• Need for IV steroids
• Anemia requiring transfusion
• Obstruction or abscess

**Discharge:**
• Mild flare responding to treatment
• Tolerating PO
• Stable vital signs
• Close GI follow-up arranged

**What is the disposition?**`,options:[{label:"Admit ICU",description:"Toxic megacolon, sepsis, surgery",next:"ibd-admit-icu"},{label:"Admit floor",description:"Severe flare, IV steroids, dehydration",next:"ibd-admit-floor"},{label:"Discharge",description:"Mild flare, stable, GI follow-up",next:"ibd-discharge"}],citation:[1]},{id:"ibd-admit-icu",type:"result",module:6,title:"Admit ICU",body:`**ICU Admission:**

**Indications:**
• Toxic megacolon
• Perforation or pending surgery
• Sepsis/shock
• Massive hemorrhage

**Orders:**
• NPO, NG tube if indicated
• IV steroids (hold if septic and no clear benefit)
• Broad-spectrum antibiotics
• Aggressive IVF, pressors if needed
• Serial abdominal exams
• DVT prophylaxis (mechanical if surgery imminent)
• Blood products PRN

**Consults:**
• GI (urgent)
• Surgery (stat if toxic megacolon, perforation)
• IR (if abscess needs drainage)

**Monitor for:** Perforation, worsening distension, organ failure.`,recommendation:"Admit ICU. NPO, IV steroids if appropriate, broad antibiotics. Surgery and GI consults stat.",citation:[5,6]},{id:"ibd-admit-floor",type:"result",module:6,title:"Admit Floor",body:`**Floor Admission:**

**Orders:**
• Diet: NPO → clear liquids → low residue as tolerated
• IV methylprednisolone 40-60mg/day (or hydrocortisone 100mg q8h)
• IV fluids — correct dehydration
• DVT prophylaxis (enoxaparin preferred)
• Daily labs: CBC, CMP, CRP
• Daily AXR if severe UC (toxic megacolon monitoring)
• Stool C. diff if not already sent

**GI consult:**
• Timing of scope
• Biologic escalation discussion
• Nutritional support

**Assess response:**
• Day 3: if not improving, discuss salvage therapy
• Surgical consult if medical therapy failing

**VTE risk is HIGH** — do not skip prophylaxis.`,recommendation:"Admit for IV steroids, IVF. DVT prophylaxis mandatory. GI consult. Daily AXR if severe UC.",citation:[1,3]},{id:"ibd-discharge",type:"result",module:6,title:"Discharge — Mild Flare",body:`**Discharge Criteria:**
• Mild flare only
• Tolerating PO
• Hemodynamically stable
• No signs of complications
• C. diff negative (or treated)
• Reliable with close follow-up

**Prescriptions:**
• Prednisone 40mg PO daily (if escalating therapy)
  - Taper per GI guidance (usually over 6-8 weeks)
• Or optimize 5-ASA if not on maximal dose
• Antidiarrheals PRN (if no toxic megacolon concern)

**Instructions:**
• Strict medication adherence
• Avoid NSAIDs
• Hydration, low residue diet during flare

**Return immediately for:**
• Fever, worsening abdominal pain
• Bloody diarrhea >6x/day
• Inability to tolerate PO
• Dizziness or syncope

**Follow-up:** GI within 1-2 weeks.`,recommendation:"Discharge with oral steroids or optimized 5-ASA. GI follow-up 1-2 weeks. Written return precautions.",citation:[1,4]}],b=["Assessment","Severity","Complications","Treatment","Biologics","Disposition"],c=[{num:1,text:"Rubin DT, et al. ACG Clinical Guideline: Ulcerative Colitis in Adults. Am J Gastroenterol. 2019;114(3):384-413."},{num:2,text:"Lichtenstein GR, et al. ACG Clinical Guideline: Management of Crohn's Disease in Adults. Am J Gastroenterol. 2018;113(4):481-517."},{num:3,text:"Truelove SC, Witts LJ. Cortisone in ulcerative colitis; final report on a therapeutic trial. Br Med J. 1955;2(4947):1041-1048."},{num:4,text:"Torres J, et al. ECCO Guidelines on Therapeutics in Crohn's Disease: Medical Treatment. J Crohns Colitis. 2020;14(1):4-22."},{num:5,text:"Berg DF, et al. Acute surgical emergencies in inflammatory bowel disease. Am J Surg. 2002;184(1):45-51."},{num:6,text:"Gan SI, Beck PL. A new look at toxic megacolon: an update and review of incidence, etiology, pathogenesis, and management. Am J Gastroenterol. 2003;98(11):2363-2371."}];export{a as IBD_FLARE_NODES,b as IBD_FLARE_MODULE_LABELS,c as IBD_FLARE_CITATIONS};
