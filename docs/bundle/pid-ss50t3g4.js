import"./shared-948kd5gs.js";var a=[{id:"pid-start",type:"question",module:1,title:"PID — Clinical Diagnosis",body:`**Pelvic inflammatory disease** is infection of the upper genital tract (uterus, fallopian tubes, ovaries, peritoneum).

**CDC 2021 Minimum Criteria** — treat if ALL present:
• Sexually active female
• Pelvic or lower abdominal pain
• **Cervical motion tenderness**, OR
• **Uterine tenderness**, OR
• **Adnexal tenderness** (unilateral or bilateral)

Low threshold to treat — missed PID leads to serious sequelae (infertility, ectopic pregnancy, chronic pelvic pain).`,citation:[1,2],calculatorLinks:[{id:"pid-criteria",label:"CDC PID Criteria"}],options:[{label:"Minimum Criteria Met",description:"CMT, uterine, or adnexal tenderness present",next:"pid-additional-criteria"},{label:"Criteria Not Met",description:"Consider alternative diagnoses",next:"pid-differential"}],summary:"CDC minimum: sexually active + pelvic pain + CMT/uterine/adnexal tenderness; low threshold to treat",safetyLevel:"warning"},{id:"pid-additional-criteria",type:"info",module:1,title:"Additional Diagnostic Criteria",body:`**Additional criteria increase diagnostic specificity:**

**Clinical:**
• Oral temp >101°F (38.3°C)
• Mucopurulent cervical discharge
• Friable cervix

**Laboratory:**
• Elevated WBC on wet prep (>1 WBC per epithelial cell)
• Elevated ESR or CRP
• Positive NAAT for GC and/or CT
• Positive cervical culture

**Imaging/Definitive:**
• Thickened, fluid-filled tubes on US (tubo-ovarian complex)
• Tubo-ovarian abscess (TOA)
• Laparoscopic findings
• Endometrial biopsy showing endometritis

**Obtain:**
• Pregnancy test (rule out ectopic)
• GC/CT NAAT
• Wet prep
• Consider HIV testing`,citation:[1,2],next:"pid-workup",summary:"Additional: fever >101F, mucopurulent discharge, elevated WBC on wet prep, positive GC/CT NAAT, US findings"},{id:"pid-differential",type:"info",module:1,title:"Differential Diagnosis",body:`**Consider alternative diagnoses if PID criteria not met:**

**Gynecologic:**
• Ectopic pregnancy — always check pregnancy test
• Ovarian cyst rupture/torsion
• Endometriosis
• Ovarian tumor

**GI:**
• Appendicitis (RLQ pain, migration, anorexia)
• Inflammatory bowel disease
• Diverticulitis

**Urologic:**
• UTI/pyelonephritis
• Nephrolithiasis

**Other:**
• Mesenteric lymphadenitis
• Muscle strain

**KEY:** If ectopic pregnancy is possible, imaging is mandatory before treating as PID.`,citation:[1],next:"pid-start",summary:"Rule out ectopic pregnancy; consider appendicitis, ovarian torsion, UTI — imaging if diagnosis unclear"},{id:"pid-workup",type:"question",module:1,title:"Diagnostic Workup",body:`**Standard workup:**
• **Pregnancy test** — mandatory (ectopic must be excluded)
• **GC/CT NAAT** — cervical or urine
• **Wet prep** — WBCs, clue cells, trichomonads, yeast
• **CBC, CMP, CRP** — if systemic illness suspected
• **HIV testing** — offer to all

**Imaging:**
• **Pelvic ultrasound** if:
  - Pelvic mass palpated
  - TOA suspected
  - Diagnosis uncertain
  - Pregnancy test positive
  - Moderate-severe illness

Does the patient require ultrasound or have concerning features?`,citation:[1,2],options:[{label:"Uncomplicated PID",description:"Mild-moderate symptoms, no mass, pregnancy negative",next:"pid-risk-assessment"},{label:"Ultrasound Indicated",description:"Mass, severe symptoms, or ectopic concern",next:"pid-imaging",urgency:"urgent"}],summary:"Pregnancy test mandatory; GC/CT NAAT; wet prep; US if mass, TOA suspected, or severe illness"},{id:"pid-imaging",type:"question",module:1,title:"Pelvic Ultrasound Findings",body:`**Ultrasound findings in PID:**

**Suggestive of PID:**
• Thickened, fluid-filled fallopian tubes
• Free pelvic fluid
• Tubo-ovarian complex (inflamed tube/ovary)

**Tubo-ovarian abscess (TOA):**
• Complex multiloculated pelvic mass
• May involve tube, ovary, bowel
• Requires IV antibiotics and possible drainage

**Alternative findings:**
• Simple ovarian cyst
• Ectopic pregnancy
• Appendicitis

What are the ultrasound findings?`,citation:[1,2],options:[{label:"No TOA — Uncomplicated PID",description:"Mild changes or normal US",next:"pid-risk-assessment"},{label:"Tubo-Ovarian Abscess",description:"Complex mass consistent with TOA",next:"pid-toa",urgency:"urgent"},{label:"Alternative Diagnosis",description:"Findings suggest different pathology",next:"pid-differential"}],summary:"US for TOA: complex multiloculated mass; TOA requires IV antibiotics ± drainage"},{id:"pid-risk-assessment",type:"question",module:2,title:"Risk Assessment — Inpatient vs Outpatient",body:`**CDC criteria for hospitalization:**
• Surgical emergency cannot be excluded (ectopic, appendicitis)
• Tubo-ovarian abscess present
• Pregnancy
• Severe illness (high fever, nausea/vomiting, severe pain)
• Unable to tolerate or follow outpatient regimen
• No clinical response to oral antibiotics within 72 hours

**Additional considerations:**
• Immunocompromised (HIV with low CD4)
• IUD in place (consider removal)
• Adolescent (compliance concerns)`,citation:[1,2],options:[{label:"Outpatient Criteria Met",description:"Mild-moderate, able to take PO, reliable follow-up",next:"pid-outpatient-tx"},{label:"Admission Criteria Met",description:"Severe illness, TOA, pregnancy, unable to take PO",next:"pid-inpatient-tx",urgency:"urgent"}],summary:"Admit if: TOA, pregnancy, severe illness, cannot tolerate PO, surgical emergency not excluded"},{id:"pid-outpatient-tx",type:"info",module:3,title:"Outpatient Treatment — CDC 2021",body:`**Recommended regimen:**

**[Ceftriaxone](#/drug/ceftriaxone/pid) 500 mg IM × 1 dose**
(If weight ≥150 kg: 1 g IM)

**PLUS**

**[Doxycycline](#/drug/doxycycline/pid) 100 mg PO BID × 14 days**

**PLUS**

**[Metronidazole](#/drug/metronidazole/pid) 500 mg PO BID × 14 days**

---

**Metronidazole rationale:**
• Covers anaerobes and BV organisms
• CDC recommends adding for all PID (previously optional)
• Essential if BV on wet prep or TOA concern`,citation:[1],treatment:{firstLine:{drug:"Ceftriaxone",dose:"500 mg (1 g if ≥150 kg)",route:"IM",frequency:"Single dose",duration:"One-time injection",notes:"Given in ED before discharge"},alternative:{drug:"Doxycycline",dose:"100 mg",route:"PO",frequency:"BID",duration:"14 days",notes:"Add metronidazole 500 mg PO BID × 14 days"},pcnAllergy:{drug:"If severe cephalosporin allergy",dose:"Consult ID or CDC guidelines",route:"",frequency:"",duration:"",notes:"May consider azithromycin + metronidazole, but GC coverage less reliable"},monitoring:"Follow-up in 48-72 hours. If no improvement, admit for IV therapy."},next:"pid-outpatient-f-u",summary:"Ceftriaxone 500mg IM × 1 + doxycycline 100mg BID × 14d + metronidazole 500mg BID × 14d",safetyLevel:"warning"},{id:"pid-outpatient-f-u",type:"info",module:3,title:"Outpatient Follow-Up",body:`**Follow-up in 48-72 hours is mandatory.**

**Expected improvement:**
• Decreased pain
• Resolution of fever
• Improved tenderness on exam

**If no improvement in 72 hours:**
• Admit for IV antibiotics
• Consider imaging for TOA
• Reassess diagnosis

**Additional counseling:**
• Complete all antibiotics even if feeling better
• No intercourse until treatment complete AND symptoms resolved AND partners treated
• Return for worsening pain, fever, vomiting

**Test of cure:**
• GC/CT retest in 3 months (high reinfection rate)

**IUD:**
• CDC: IUD can remain in place during treatment
• Consider removal only if no improvement after 48-72h`,citation:[1],next:"pid-partner-tx",summary:"F/U in 48-72h mandatory; admit if no improvement; retest GC/CT in 3 months; IUD may remain during treatment"},{id:"pid-partner-tx",type:"info",module:3,title:"Partner Treatment",body:`**All sexual partners within past 60 days must be treated.**

**Partner regimen (for GC/CT):**
• [Ceftriaxone](#/drug/ceftriaxone/gc) 500 mg IM × 1
• [Doxycycline](#/drug/doxycycline/ct) 100 mg PO BID × 7 days

**Expedited partner therapy (EPT):**
• Legal in most states
• Provide prescription or medication for partner(s)
• Alternative when partner unlikely to seek care

**Counseling:**
• Partners should be treated even if asymptomatic
• Abstain until both partners complete treatment
• Use condoms consistently after treatment

**Reporting:**
• GC and CT are reportable diseases
• Health department may assist with partner notification`,citation:[1],next:"pid-disposition",summary:"Treat all partners from past 60 days; EPT is legal option; partners get ceftriaxone 500mg IM + doxy 7 days"},{id:"pid-inpatient-tx",type:"info",module:4,title:"Inpatient Treatment — CDC 2021",body:`**IV regimen options:**

**OPTION A (preferred):**
• [Cefotetan](#/drug/cefotetan/pid) 2 g IV q12h
  OR [Cefoxitin](#/drug/cefoxitin/pid) 2 g IV q6h
• **PLUS** [Doxycycline](#/drug/doxycycline/pid) 100 mg PO/IV q12h

**OPTION B:**
• [Clindamycin](#/drug/clindamycin/pid) 900 mg IV q8h
• **PLUS** [Gentamicin](#/drug/gentamicin/pid) 2 mg/kg IV load, then 1.5 mg/kg IV q8h (or 5 mg/kg daily)

---

**Transition to oral:**
• After clinical improvement (24-48h afebrile, decreased pain)
• Complete 14-day total course
• Doxycycline 100 mg PO BID + metronidazole 500 mg PO BID`,citation:[1],treatment:{firstLine:{drug:"Cefoxitin",dose:"2 g",route:"IV",frequency:"Every 6 hours",duration:"Until clinical improvement (usually 24-48h)",notes:"Plus doxycycline 100 mg PO/IV q12h. Alternative: Cefotetan 2 g IV q12h."},alternative:{drug:"Clindamycin + Gentamicin",dose:"Clinda 900 mg IV q8h + Gent 5 mg/kg IV daily",route:"IV",frequency:"Clinda q8h; Gent daily or divided q8h",duration:"Until clinical improvement",notes:"Gent: monitor renal function, troughs. Transition to oral doxy + metro when improved."},monitoring:"Daily exam for clinical improvement. Temp, WBC, pain level. Transition to PO when 24-48h afebrile."},next:"pid-toa",summary:"IV: cefoxitin 2g q6h + doxy 100mg q12h; or clinda 900mg q8h + gent; transition to PO after 24-48h improvement",safetyLevel:"warning"},{id:"pid-toa",type:"info",module:4,title:"Tubo-Ovarian Abscess (TOA)",body:`**TOA requires IV antibiotics and possible drainage.**

**Initial management:**
• IV antibiotics (same regimens as severe PID)
• Add [metronidazole](#/drug/metronidazole/toa) 500 mg IV q8h for enhanced anaerobic coverage
• Serial imaging to monitor response

**Drainage indications:**
• Abscess >3-5 cm (varies by institution)
• Failure to improve on antibiotics after 48-72h
• Ruptured TOA (surgical emergency)

**Drainage options:**
• Interventional radiology: CT or US-guided percutaneous
• Surgical: Laparoscopy or laparotomy

**Ruptured TOA:**
• Surgical emergency
• Presents with peritonitis, septic shock
• Requires emergent laparotomy`,citation:[1,2],next:"pid-disposition",summary:"TOA: IV antibiotics + metro; drainage if >3-5cm or no improvement 48-72h; ruptured TOA = surgical emergency",safetyLevel:"critical"},{id:"pid-disposition",type:"question",module:5,title:"Disposition",body:"Final disposition based on severity and treatment response.",citation:[1],options:[{label:"Discharge with Outpatient Treatment",description:"Mild-moderate PID, able to take PO, reliable follow-up",next:"pid-dispo-discharge"},{label:"Admit for IV Antibiotics",description:"Severe PID, TOA, unable to take PO, pregnancy",next:"pid-dispo-admit"},{label:"Surgical Consultation",description:"Ruptured TOA, peritonitis, failed medical management",next:"pid-dispo-surgery",urgency:"critical"}],summary:"Discharge if mild-moderate; admit if severe/TOA/pregnant; surgery if ruptured TOA or peritonitis"},{id:"pid-dispo-discharge",type:"result",module:5,title:"Discharge",body:`**Discharge with outpatient treatment:**

**Prescriptions:**
• Doxycycline 100 mg PO BID × 14 days
• Metronidazole 500 mg PO BID × 14 days
• IM ceftriaxone given in ED

**Follow-up:**
• 48-72 hours for clinical reassessment (MANDATORY)
• GC/CT retest in 3 months

**Patient instructions:**
• Complete all antibiotics
• Partners must be treated
• No intercourse until treatment complete + partners treated
• Return for: worsening pain, fever >101°F, vomiting, inability to take meds

**EPT:**
• Provide partner treatment if patient requests`,recommendation:"Discharge with ceftriaxone IM + doxycycline + metronidazole. Mandatory 48-72h follow-up. Treat partners. Retest GC/CT in 3 months.",citation:[1]},{id:"pid-dispo-admit",type:"result",module:5,title:"Admit",body:`**Admit for IV antibiotics:**

**Orders:**
• IV antibiotics per CDC regimen
• IV fluids
• Pain management
• NPO if surgery possible
• OB/GYN consultation

**Monitoring:**
• Vitals q4h
• Daily abdominal/pelvic exam
• WBC, temp trending

**Transition to oral:**
• After 24-48h afebrile with clinical improvement
• Complete 14-day total course as outpatient

**If TOA:**
• IR or surgical consultation for drainage
• Serial imaging`,recommendation:"Admit. IV cefoxitin + doxycycline (or clinda + gent). OB/GYN consult. Transition to PO after 24-48h improvement.",citation:[1]},{id:"pid-dispo-surgery",type:"result",module:5,title:"Surgical Consultation",body:`**Urgent/emergent surgical consultation:**

**Indications:**
• Ruptured TOA with peritonitis
• Failed medical management of TOA
• Septic shock
• Diagnostic uncertainty (cannot exclude surgical emergency)

**Surgical options:**
• Laparoscopy for drainage and washout
• Laparotomy for ruptured TOA
• Possible salpingectomy or oophorectomy if necrotic tissue

**Pre-operative:**
• Broad-spectrum IV antibiotics
• Aggressive fluid resuscitation
• Blood type and screen
• NPO`,recommendation:"Urgent OB/GYN surgical consultation. IV antibiotics. NPO. Consider OR for drainage or exploration.",citation:[1,2]}],b=["Diagnosis","Risk Assessment","Outpatient Treatment","Inpatient Treatment","Disposition"],c=[{text:"Always rule out ectopic pregnancy — obtain pregnancy test",nodeId:"pid-start"},{text:"CDC minimum criteria: CMT, uterine, or adnexal tenderness + sexually active + pelvic pain",nodeId:"pid-start"},{text:"Outpatient: Ceftriaxone 500 mg IM × 1 + doxycycline 100 mg BID × 14d + metronidazole 500 mg BID × 14d",nodeId:"pid-outpatient-tx"},{text:"Mandatory 48-72 hour follow-up — admit if no improvement",nodeId:"pid-outpatient-f-u"},{text:"Treat all partners from past 60 days — EPT is legal option",nodeId:"pid-partner-tx"},{text:"Ruptured TOA = surgical emergency with peritonitis",nodeId:"pid-toa"}],d=[{num:1,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187."},{num:2,text:"Curry A, Williams T, Penny ML. Pelvic Inflammatory Disease: Diagnosis, Management, and Prevention. Am Fam Physician. 2019;100(6):357-364."}];export{a as PID_NODES,b as PID_MODULE_LABELS,c as PID_CRITICAL_ACTIONS,d as PID_CITATIONS};
