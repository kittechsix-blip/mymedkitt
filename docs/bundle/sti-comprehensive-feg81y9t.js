import"./shared-bhdkw3cb.js";var a=46,b=[{id:"sti-start",type:"info",module:1,title:"STI Comprehensive Consult",body:`[CDC 2024 STI Regimens](#/calculator/sti-cdc-regimens) | [Syndromic Rx Picker](#/calculator/sti-syndromic-rx)

**Syndrome-based approach** - treat empirically based on presentation, then narrow based on test results.

**2024-2025 Key Updates:**
- **DoxyPEP — CDC clinical guideline** (MMWR, June 6 2024) - 200mg doxycycline within 72h post-sex for MSM/TGW with a bacterial STI (syphilis, chlamydia, or gonorrhea) diagnosed in past 12 months; shared decision-making; test at exposure sites + reassess need q3-6mo
- **Syphilis screening x3 in pregnancy** - 1st visit, 28-32w, AND delivery (ACOG 2024)
- **Azithromycin no longer co-treatment for GC** - Ceftriaxone monotherapy is now standard
- **Bicillin shortage** - imported alternatives available; prioritize penicillin for pregnancy
- **Metronidazole + alcohol myth debunked** - no disulfiram-like reaction`,citation:[1,2,3,4,14,15],calculatorLinks:[{id:"sti-cdc-regimens",label:"CDC Regimen Reference"},{id:"sti-syndromic-rx",label:"Syndromic Rx Picker"}],next:"sti-syndrome-picker",summary:"Syndrome-based empiric treatment — key 2024 updates: doxyPEP, syphilis 3x pregnancy screen, azithromycin no longer for GC",skippable:!0},{id:"sti-syndrome-picker",type:"question",module:1,title:"Presenting Syndrome",body:`Select the primary clinical syndrome. Multiple syndromes may coexist.

**Clinical tip:** Always test at all sites of exposure (urethral, pharyngeal, rectal) in MSM.`,citation:[1],options:[{label:"Urethral/Cervical Syndrome",description:"Discharge, dysuria, cervicitis",next:"sti-urethral-assess"},{label:"Genital Ulcer",description:"HSV, syphilis, chancroid, LGV",next:"sti-ulcer-ddx"},{label:"Pelvic/Regional Syndrome",description:"PID, epididymitis, proctitis, pharyngeal",next:"sti-pelvic-picker"},{label:"Special Population Screen",description:"Pregnancy, HIV+, MSM, adolescent, sexual assault",next:"sti-special-pop"}],summary:"Select presenting syndrome — urethral/cervical, genital ulcer, pelvic/regional, or special population screen"},{id:"sti-risk-factors",type:"info",module:1,title:"Risk Factor Assessment",body:`**Higher risk factors requiring expanded testing/treatment:**

**MSM (men who have sex with men):**
- Test all 3 sites: urethral, pharyngeal, rectal
- Higher rates of LGV proctitis, M. genitalium, mpox
- Offer doxyPEP if bacterial STI in past 12 months

**HIV-positive:**
- Same treatment regimens as HIV-negative (with few exceptions)
- Watch for drug interactions with ART
- More aggressive suppressive therapy for HSV

**Pregnancy:**
- [Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety) - medication reference
- Doxycycline contraindicated - use azithromycin
- Syphilis: penicillin is ONLY effective treatment

**Sexual assault:**
- [DFSA Workup Consult](#/tree/dfsa-workup) - comprehensive protocol
- Empiric prophylaxis for GC, CT, trichomoniasis
- Pregnancy and HIV PEP assessment`,citation:[1,4,5],calculatorLinks:[{id:"sti-pregnancy-safety",label:"Pregnancy Drug Safety"}],next:"sti-syndrome-picker",summary:"MSM: test all 3 sites; HIV+: same regimens mostly; pregnancy: doxycycline contraindicated; PCN only for syphilis",skippable:!0},{id:"sti-empiric-vs-await",type:"question",module:1,title:"Empiric vs Await Testing?",body:`**Expedited empiric treatment is indicated when:**
- High pretest probability (classic presentation)
- Unreliable follow-up
- Partner with known infection
- Patient preference

**Consider awaiting results when:**
- Atypical presentation
- Prior treatment failure (need susceptibility testing)
- Low pretest probability
- Good follow-up assured`,citation:[1],options:[{label:"Treat Empirically Now",description:"High probability or unreliable follow-up",next:"sti-syndrome-picker"},{label:"Await NAAT Results",description:"Low probability, reliable follow-up, or treatment failure workup",next:"sti-testing-overview"}],summary:"Empiric treatment if high probability or unreliable follow-up; await results if atypical or treatment failure workup"},{id:"sti-testing-overview",type:"info",module:1,title:"STI Testing Overview",body:`**NAAT (Nucleic Acid Amplification Test):**
- Gold standard for GC/CT detection
- Urine, urethral, cervical, rectal, pharyngeal specimens
- Results in 1-3 days (some point-of-care in 30 min)

**Site-specific testing (MSM, based on exposure):**
- Urethral: urine NAAT or urethral swab
- Pharyngeal: throat swab NAAT (lower sensitivity for CT)
- Rectal: rectal swab NAAT

**Syphilis:**
- [Syphilis Staging & Serology](#/calculator/sti-syphilis-staging)
- Screening: RPR or VDRL (nontreponemal)
- Confirmation: TP-PA or FTA-ABS (treponemal)
- Reverse algorithm: treponemal test first at many labs

**HIV:** 4th gen Ag/Ab combo test (window period ~2-4 weeks)

**Trichomoniasis:** NAAT (more sensitive than wet mount)`,citation:[1,6],calculatorLinks:[{id:"sti-syphilis-staging",label:"Syphilis Staging Tool"}],next:"sti-syndrome-picker",summary:"NAAT is gold standard for GC/CT; syphilis: RPR/VDRL for screening + treponemal for confirmation; HIV 4th gen combo",skippable:!0},{id:"sti-sexual-assault",type:"info",module:1,title:"Sexual Assault - Link to DFSA",body:`**For comprehensive sexual assault workup:**

[DFSA Workup Consult](#/tree/dfsa-workup)

Includes:
- Forensic specimen collection timelines
- Consent framework
- STI prophylaxis (GC, CT, trichomoniasis)
- Pregnancy prophylaxis
- HIV PEP assessment
- Safety and follow-up planning

**Quick STI prophylaxis for sexual assault:**
- Ceftriaxone 500mg IM x1 (1 g if ≥150 kg)
- Doxycycline 100mg BID x 7 days (or azithromycin 1g if pregnant)
- Metronidazole 500mg PO BID x 7 days (women; men: none)`,citation:[1,7,14],next:"sti-syndrome-picker",summary:"Sexual assault: CTX 500mg IM + doxy 100mg BID x 7d + metro 500mg BID x 7d (women only) — see DFSA consult for full protocol"},{id:"sti-urethral-assess",type:"question",module:2,title:"Urethral/Cervical Assessment",body:`**Urethritis (male):** Discharge, dysuria, urethral pruritus
**Cervicitis:** Mucopurulent discharge, cervical friability, intermenstrual bleeding

**Exam findings:**
- Urethral discharge (purulent, mucopurulent, or mucoid)
- Gram stain: >2 WBC/HPF or positive leukocyte esterase
- Cervical mucopus or friability

What is the clinical presentation?`,citation:[1],options:[{label:"Male Urethritis",description:"Discharge, dysuria - treat empirically",next:"sti-urethritis-rx"},{label:"Cervicitis",description:"Mucopurulent discharge, cervical friability",next:"sti-cervicitis-rx"},{label:"Recurrent/Persistent Symptoms",description:"Failed initial treatment",next:"sti-mgen-workup"}],summary:"Differentiate male urethritis vs cervicitis vs recurrent/persistent — guides empiric regimen"},{id:"sti-urethritis-rx",type:"result",module:2,title:"Urethritis - Empiric Treatment",body:`[Syndromic Rx Picker](#/calculator/sti-syndromic-rx)

**Empiric treatment covers GC + CT:**

**First-line:**
- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (1g if >=150kg)
- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days**

**2021 Update:** Azithromycin no longer added routinely - ceftriaxone monotherapy for gonorrhea.

**Alternative (if IM not possible):**
- Cefixime 800mg PO x1 + Doxycycline 100mg BID x 7d
- *Note: Cefixime less reliable for pharyngeal GC*

**Chlamydia only (GC ruled out):**
- Doxycycline 100mg PO BID x 7 days`,recommendation:"Treat empirically for both GC and CT. Order NAAT confirmation. Partner therapy within 60 days. Abstain until 7 days after treatment completion.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline",dose:"CTX 500mg IM + Doxy 100mg PO",route:"IM + PO",frequency:"CTX x1, Doxy BID",duration:"CTX x1 dose, Doxy x 7 days"},alternative:{drug:"Cefixime + Doxycycline",dose:"Cefixime 800mg + Doxy 100mg",route:"PO",frequency:"Cefixime x1, Doxy BID",duration:"Cefixime x1 dose, Doxy x 7 days",notes:"If IM not possible; less reliable for pharyngeal GC"},monitoring:"Test of cure not routine unless pharyngeal, pregnant, or treatment failure. Retest in 3 months for reinfection screening."},confidence:"definitive",citation:[1,14],calculatorLinks:[{id:"sti-syndromic-rx",label:"Syndromic Rx Picker"}],next:"sti-partner-mgmt"},{id:"sti-cervicitis-rx",type:"result",module:2,title:"Cervicitis - Treatment",body:`**Same regimen as urethritis:**

**First-line:**
- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**
- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days**

**If GC ruled out (CT only):**
- Doxycycline 100mg PO BID x 7 days

**Pregnancy modification:**
- Ceftriaxone 500mg IM x1 (same)
- PLUS [Azithromycin](#/drug/azithromycin) **1g PO x1** (instead of doxycycline)

**Recurrent cervicitis:**
- Consider M. genitalium testing
- Rule out BV (commonly co-occurs)`,recommendation:"Treat empirically. Rule out PID (cervical motion tenderness, uterine/adnexal tenderness). Partner treatment required.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline",dose:"CTX 500mg IM + Doxy 100mg PO",route:"IM + PO",frequency:"CTX x1, Doxy BID",duration:"CTX x1 dose, Doxy x 7 days"},pregnancy:{drug:"Ceftriaxone + Azithromycin",dose:"CTX 500mg IM + Azithro 1g PO",route:"IM + PO",frequency:"Both x1",duration:"Single dose each",notes:"Doxycycline contraindicated in pregnancy"},monitoring:"Rule out PID. Partner treatment. Test of cure if pregnant."},confidence:"definitive",citation:[1,14],next:"sti-pid-check"},{id:"sti-pid-check",type:"question",module:2,title:"PID Assessment",body:`**Does the patient meet PID criteria?**

Minimum criteria (any 1 of 3):
- Cervical motion tenderness
- Uterine tenderness
- Adnexal tenderness

If any present plus pelvic/lower abdominal pain, diagnose PID and escalate treatment.`,citation:[1],options:[{label:"No PID Criteria",description:"Cervicitis only - current treatment adequate",next:"sti-partner-mgmt"},{label:"PID Criteria Met",description:"CMT, uterine, or adnexal tenderness present",next:"sti-pid-severity",urgency:"urgent"}],summary:"PID if cervical motion/uterine/adnexal tenderness present — escalate to PID treatment if any criterion met"},{id:"sti-mgen-workup",type:"info",module:2,title:"Mycoplasma genitalium Workup",body:`**Consider M. genitalium when:**
- Persistent/recurrent urethritis or cervicitis
- Initial GC/CT treatment failure
- NGU with negative GC/CT

**Key facts:**
- Causes 15-25% of NGU cases
- **Macrolide resistance: 44-90% in US**
- Beta-lactams do NOT work (no cell wall)
- NAAT available at reference labs

**Treatment (resistance testing available):**
- Macrolide-sensitive: Doxy 100mg BID x 7d, THEN azithromycin 1g day 1, then 500mg daily x 3d (2.5g total)
- Macrolide-resistant: Doxy 100mg BID x 7d, THEN moxifloxacin 400mg daily x 7d

**Treatment (no resistance testing):**
- Doxy 100mg BID x 7d, THEN moxifloxacin 400mg daily x 7d

**Test of cure:** 21 days post-treatment if symptoms persist`,citation:[1,8],next:"sti-partner-mgmt",summary:"M. genitalium causes 15-25% of NGU — 44-90% macrolide resistant in US; doxy then moxifloxacin if no resistance testing"},{id:"sti-pregnancy-mods",type:"info",module:2,title:"Pregnancy Modifications",body:`[Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)

**Safe in pregnancy:**
- Ceftriaxone (all trimesters)
- Azithromycin (all trimesters)
- Metronidazole (all trimesters - CDC category B)
- Acyclovir/Valacyclovir (safe in pregnancy)

**Contraindicated in pregnancy:**
- [Doxycycline](#/drug/doxycycline) - use azithromycin 1g x1 instead for CT
- **Fluoroquinolones** (moxifloxacin, ciprofloxacin)
- **Tinidazole** - use metronidazole

**Syphilis in pregnancy:**
- Penicillin is the ONLY effective treatment
- If PCN allergic, MUST desensitize
- Screen at 1st visit, 28-32 weeks, AND delivery (ACOG 2024)`,citation:[1,3],calculatorLinks:[{id:"sti-pregnancy-safety",label:"Pregnancy Drug Safety"}],next:"sti-syndrome-picker",summary:"Pregnancy: doxycycline CI (use azithromycin); syphilis requires PCN only — desensitize if allergic",safetyLevel:"warning"},{id:"sti-hiv-mods",type:"info",module:2,title:"HIV+ Modifications",body:`**Generally same treatment as HIV-negative patients:**

**No changes needed:**
- Gonorrhea: Ceftriaxone 500mg IM x1
- Chlamydia: Doxycycline 100mg BID x 7d
- Syphilis: Benzathine PCN 2.4 MU IM (same staging/dosing)

**Considerations:**
- HSV: May need higher doses or longer duration; suppressive therapy more strongly recommended
- Drug interactions: Check ART interactions (especially with fluoroquinolones, azole antifungals)
- Syphilis: CSF exam recommended if neurologic symptoms, treatment failure, or tertiary disease
- More aggressive follow-up serology for syphilis

**Testing:**
- Screen for all STIs at least annually
- More frequent screening (every 3-6 months) if ongoing risk`,citation:[1,14],next:"sti-syndrome-picker",summary:"HIV+: generally same treatment; check ART interactions; more aggressive syphilis follow-up and HSV suppression",skippable:!0},{id:"sti-trichomonas-rx",type:"result",module:2,title:"Trichomoniasis Treatment",body:`**Trichomonas vaginalis** - most common curable STI worldwide.

**Women (7-day regimen preferred - 2021 update):**
- [Metronidazole](#/drug/metronidazole) **500mg PO BID x 7 days**

**Men (single dose adequate):**
- Metronidazole **2g PO x1**

**Alternative:**
- Tinidazole 2g PO x1 (both sexes)
- Secnidazole 2g PO x1

**Treatment failure:**
- Metronidazole or tinidazole 2g PO daily x 7 days
- Resistance testing available through CDC

**Pregnancy:**
- Metronidazole 500mg PO BID x 7 days (safe all trimesters)
- Avoid tinidazole in pregnancy

**Alcohol + metronidazole:** 2021 update - no convincing evidence of disulfiram-like reaction. Alcohol restriction unnecessary.`,recommendation:"MUST treat ALL partners - required for cure. EPT recommended. Retest at 3 months.",treatment:{firstLine:{drug:"Metronidazole",dose:"500mg",route:"PO",frequency:"BID",duration:"7 days (women), single 2g dose (men)"},alternative:{drug:"Tinidazole",dose:"2g",route:"PO",frequency:"x1",duration:"Single dose",notes:"Avoid in pregnancy"},monitoring:"Retest at 3 months (reinfection common). Resistance testing available via CDC if treatment failure."},confidence:"definitive",citation:[1],next:"sti-partner-mgmt"},{id:"sti-bv-info",type:"info",module:2,title:"Bacterial Vaginosis (BV)",body:`**Not technically an STI but frequently co-occurs.**

**First-line treatment:**
- Metronidazole 500mg PO BID x 7 days, OR
- Metronidazole gel 0.75% intravaginally daily x 5 days, OR
- Clindamycin cream 2% intravaginally at bedtime x 7 days

**Alternative:**
- Clindamycin 300mg PO BID x 7 days
- Secnidazole 2g PO x1

**Partner treatment:**
- Traditionally NOT recommended
- **2025 RCT:** Partner treatment reduced recurrence (35% vs 63% at 12 weeks) - consider offering

**Recurrent BV:**
- Metronidazole gel 0.75% twice weekly for 4-6 months

**Pregnancy:** Treat all symptomatic. Metronidazole safe.`,citation:[1,9],next:"sti-syndrome-picker",summary:"BV: metronidazole 500mg BID x 7d — not strictly STI but frequently co-occurs; 2025 RCT supports partner treatment",skippable:!0},{id:"sti-ulcer-ddx",type:"question",module:3,title:"Genital Ulcer Differential",body:`**Diagnostic approach based on ulcer characteristics:**

| Etiology | Pain | Appearance | Other |
|----------|------|------------|-------|
| **HSV** | Painful | Vesicles/shallow ulcers, bilateral | May recur |
| **Syphilis** | Painless | Indurated, clean base, single | Firm lymphadenopathy |
| **Chancroid** | Painful | Purulent, ragged edges | Suppurative nodes |
| **LGV** | Painless initially | Small papule | Regional lymphadenopathy |

**All patients with genital ulcers should have:**
- HSV PCR/NAAT from lesion
- Syphilis serology (RPR/VDRL + treponemal test)
- HIV testing

Most likely etiology?`,citation:[1],options:[{label:"HSV (Herpes Simplex)",description:"Painful vesicles/ulcers, may be recurrent",next:"sti-hsv-assess"},{label:"Syphilis (Chancre)",description:"Painless, indurated, clean base",next:"sti-syphilis-staging"},{label:"Chancroid",description:"Painful, purulent, rare in US",next:"sti-chancroid-rx"},{label:"LGV",description:"Chlamydia L1-L3, especially MSM proctitis",next:"sti-lgv-rx"},{label:"Unclear - Treat Empirically",description:"Unable to distinguish clinically",next:"sti-ulcer-empiric"}],summary:"Ulcer DDx by characteristics: HSV painful/vesicular, syphilis painless/indurated, chancroid painful/purulent, LGV painless"},{id:"sti-hsv-assess",type:"question",module:3,title:"HSV Episode Type",body:`**Herpes Simplex Virus (HSV-1 or HSV-2)**

**First episode:** More severe, systemic symptoms common, longer duration
**Recurrent:** Milder, shorter, often with prodrome (tingling, burning)

**Diagnosis:**
- PCR/NAAT from lesion (preferred)
- Type-specific serology (HSV-1, HSV-2 IgG)
- Viral culture (less sensitive than PCR)

Is this a first episode or recurrent?`,citation:[1,10],options:[{label:"First Episode",description:"No prior history, more severe presentation",next:"sti-hsv-first"},{label:"Recurrent Episode",description:"Known history, milder symptoms",next:"sti-hsv-recurrent"},{label:"Frequent Recurrences (>=6/year)",description:"Candidate for suppressive therapy",next:"sti-hsv-suppressive"}],summary:"Determine first episode vs recurrent vs frequent recurrences — guides treatment duration and suppressive therapy discussion"},{id:"sti-hsv-first",type:"result",module:3,title:"HSV First Episode - Treatment",body:`**First episode treatment (7-10 days):**

| Drug | Dose | Frequency |
|------|------|-----------|
| [Acyclovir](#/drug/acyclovir) | 400mg PO | TID x 7-10d |
| [Valacyclovir](#/drug/valacyclovir) | 1g PO | BID x 7-10d |
| Famciclovir | 250mg PO | TID x 7-10d |

**Extend to 14+ days if healing incomplete.**

**Severe disease (hospitalized):**
- Acyclovir 5-10 mg/kg IV q8h until improving, then oral to complete course

**Pregnancy:**
- Acyclovir and valacyclovir safe in pregnancy
- Suppressive therapy from 36 weeks if history of genital herpes`,recommendation:"Start treatment ASAP - most effective within 72h of onset. Counsel on transmission, asymptomatic shedding, and disclosure. Offer suppressive therapy discussion at follow-up.",treatment:{firstLine:{drug:"Valacyclovir",dose:"1g",route:"PO",frequency:"BID",duration:"7-10 days",notes:"Extend if incomplete healing"},alternative:{drug:"Acyclovir",dose:"400mg",route:"PO",frequency:"TID",duration:"7-10 days"},monitoring:"Educate on transmission risk and asymptomatic shedding. Discuss suppressive therapy at follow-up."},confidence:"definitive",citation:[1,10],next:"sti-partner-mgmt"},{id:"sti-hsv-recurrent",type:"result",module:3,title:"HSV Recurrent Episode - Treatment",body:`**Episodic therapy (start within 24h of onset or during prodrome):**

| Drug | Dose | Duration |
|------|------|----------|
| Acyclovir | 400mg PO TID | 5 days |
| Acyclovir | 800mg PO BID | 5 days |
| Valacyclovir | 500mg PO BID | 3 days |
| Valacyclovir | 1g PO daily | 5 days |
| Famciclovir | 125mg PO BID | 5 days |

**Patient-initiated therapy:** Prescribe in advance so patient can start at first symptom.

**Consider suppressive therapy if:**
- >=6 recurrences per year
- Significant psychological impact
- Serodiscordant partner
- Desire to reduce transmission`,recommendation:"Episodic treatment reduces duration by 1-2 days. Discuss suppressive therapy for frequent recurrences. Transmission occurs even without symptoms.",treatment:{firstLine:{drug:"Valacyclovir",dose:"500mg",route:"PO",frequency:"BID",duration:"3 days",notes:"Start within 24h of onset"},alternative:{drug:"Acyclovir",dose:"800mg",route:"PO",frequency:"BID",duration:"5 days"},monitoring:"Prescribe in advance for patient-initiated therapy at symptom onset."},confidence:"definitive",citation:[1,10],next:"sti-hsv-suppressive"},{id:"sti-hsv-suppressive",type:"result",module:3,title:"HSV Suppressive Therapy",body:`**Indicated for >=6 recurrences/year or to reduce transmission:**

| Drug | Dose |
|------|------|
| Acyclovir | 400mg PO BID |
| Valacyclovir | 500mg PO daily (1g if >=10 episodes/yr) |
| Famciclovir | 250mg PO BID |

**Benefits:**
- Reduces recurrences by **70-80%**
- Reduces transmission to partners by **~50%**
- Safe for long-term use (years)

**Reassess annually** - many patients have fewer recurrences over time.

**Pregnancy:**
- Suppressive therapy recommended from **36 weeks** if history of genital herpes
- Reduces risk of active lesions at delivery and need for cesarean`,recommendation:"Continue daily suppressive therapy indefinitely. Reassess need annually. Safe for long-term use.",treatment:{firstLine:{drug:"Valacyclovir",dose:"500mg (or 1g if >=10 episodes/yr)",route:"PO",frequency:"Daily",duration:"Indefinite - reassess annually"},alternative:{drug:"Acyclovir",dose:"400mg",route:"PO",frequency:"BID",duration:"Indefinite"},monitoring:"Annual reassessment. Many patients have fewer recurrences over time and may discontinue."},confidence:"definitive",citation:[1,10]},{id:"sti-syphilis-staging",type:"info",module:3,title:"Syphilis Staging",body:`[Syphilis Staging & Serology](#/calculator/sti-syphilis-staging) | [Syphilis Consult](#/tree/syphilis)

**Primary:** Chancre (painless, indurated ulcer at inoculation site)
**Secondary:** Rash (palms/soles), mucous patches, condyloma lata, systemic symptoms
**Early Latent:** <1 year, asymptomatic, positive serology
**Late Latent:** >1 year or unknown duration, asymptomatic
**Tertiary:** Gummas, cardiovascular syphilis (rare now)
**Neurosyphilis:** Can occur at ANY stage - CSF exam if neurologic symptoms

**Serology interpretation:**
- **RPR/VDRL (nontreponemal):** Screening, titers for treatment response
- **TP-PA/FTA-ABS (treponemal):** Confirmatory, remains positive for life
- Prozone phenomenon: false-negative RPR in secondary syphilis (dilute specimen)`,citation:[1,11],calculatorLinks:[{id:"sti-syphilis-staging",label:"Syphilis Staging Tool"}],next:"sti-syphilis-rx",summary:"Syphilis staging determines treatment — primary/secondary/early latent vs late latent vs tertiary vs neuro",skippable:!0},{id:"sti-syphilis-rx",type:"result",module:3,title:"Syphilis Treatment",body:`**[Syphilis Consult](#/tree/syphilis) - for full workup**

| Stage | Treatment |
|-------|----------|
| **Primary/Secondary/Early Latent** | Benzathine PCN G 2.4 MU IM x1 |
| **Late Latent/Tertiary** | Benzathine PCN G 2.4 MU IM weekly x 3 weeks |
| **Neurosyphilis** | Aqueous PCN G 18-24 MU/day IV x 10-14 days |

**PCN allergy (non-pregnant):**
- Early: Doxycycline 100mg PO BID x 14 days
- Late: Doxycycline 100mg PO BID x 28 days
- Neurosyphilis: MUST desensitize - no alternative

**Pregnancy:** Penicillin is the ONLY effective treatment. Desensitize if allergic.

**Bicillin shortage (2024-2026):**
- FDA authorized imports: Lentocilin, Extencilline
- Prioritize penicillin for pregnant patients

**Jarisch-Herxheimer reaction:** Febrile reaction within 24h of treatment. Supportive care. NOT an allergy.`,recommendation:"Follow-up serology at 6 and 12 months (24 months for late latent). Fourfold decline expected by 6-12 months. Evaluate for neurosyphilis if failure to decline.",treatment:{firstLine:{drug:"Benzathine Penicillin G",dose:"2.4 million units",route:"IM",frequency:"x1 (early) or weekly x 3 (late)",duration:"Per staging"},pcnAllergy:{drug:"Doxycycline",dose:"100mg",route:"PO",frequency:"BID",duration:"14 days (early) or 28 days (late)",notes:"Non-pregnant only. Must desensitize for neurosyphilis or pregnancy."},monitoring:"RPR/VDRL titers at 6 and 12 months. Fourfold decline expected. Evaluate for neuro if no decline."},confidence:"definitive",citation:[1,11],next:"sti-partner-mgmt"},{id:"sti-chancroid-rx",type:"result",module:3,title:"Chancroid Treatment",body:`**Haemophilus ducreyi** - rare in US but endemic in some regions.

**Clinical:** Painful ulcer with purulent base, ragged undermined edges. Suppurative inguinal lymphadenopathy ("buboes").

**Treatment (any one):**
- [Azithromycin](#/drug/azithromycin) **1g PO x1**
- Ceftriaxone 250mg IM x1
- Ciprofloxacin 500mg PO BID x 3 days
- Erythromycin base 500mg PO TID x 7 days

**HIV+:** May need longer treatment courses. Monitor closely for healing.

**Buboes:** Large fluctuant nodes may require aspiration through healthy skin (NOT incision and drainage).`,recommendation:"Re-examine in 3-7 days. Ulcers should improve within 7 days. HIV testing required. Partner treatment.",treatment:{firstLine:{drug:"Azithromycin",dose:"1g",route:"PO",frequency:"x1",duration:"Single dose"},alternative:{drug:"Ceftriaxone",dose:"250mg",route:"IM",frequency:"x1",duration:"Single dose"},monitoring:"Re-examine in 3-7 days for healing. Large buboes may need aspiration."},confidence:"definitive",citation:[1],next:"sti-partner-mgmt"},{id:"sti-lgv-rx",type:"result",module:3,title:"LGV Treatment",body:`**Lymphogranuloma venereum** - Chlamydia trachomatis serovars L1, L2, L3.

**Presentation:**
- Small painless papule/ulcer (often unnoticed)
- Painful inguinal lymphadenopathy ("groove sign")
- **MSM:** Often presents as severe proctitis

**Treatment:**
- [Doxycycline](#/drug/doxycycline) **100mg PO BID x 21 days**

**Alternative:**
- Erythromycin base 500mg PO QID x 21 days
- Azithromycin 1g PO weekly x 3 weeks (limited data)

**Note:** This is LONGER than standard chlamydia treatment (21 days vs 7 days).

**Partner treatment:**
- Partners within 60 days should receive doxycycline 100mg BID x 7 days (standard CT treatment) even without LGV confirmation`,recommendation:"Extend to 21 days (vs 7 days for non-LGV chlamydia). Consider LGV in any MSM with severe proctitis. Partner treatment within 60 days.",treatment:{firstLine:{drug:"Doxycycline",dose:"100mg",route:"PO",frequency:"BID",duration:"21 days",notes:"Longer than standard chlamydia (21d vs 7d)"},alternative:{drug:"Erythromycin base",dose:"500mg",route:"PO",frequency:"QID",duration:"21 days"},monitoring:"Partner treatment x 7 days. Follow until symptoms resolve."},confidence:"definitive",citation:[1],next:"sti-partner-mgmt"},{id:"sti-ulcer-empiric",type:"result",module:3,title:"Genital Ulcer - Empiric Treatment",body:`**When etiology unclear, treat for HSV + syphilis:**

**HSV coverage:**
- Valacyclovir 1g PO BID x 7-10 days (or acyclovir 400mg TID)

**Syphilis coverage:**
- Benzathine PCN G 2.4 MU IM x1

**Add chancroid coverage if:**
- Endemic area or recent travel
- Purulent ulcer with suppurative nodes
- Azithromycin 1g PO x1

**Testing:**
- HSV PCR/NAAT from lesion
- Syphilis serology (RPR + treponemal)
- HIV testing (all patients with genital ulcers)`,recommendation:"Cover both HSV and syphilis empirically when diagnosis unclear. Narrow based on test results.",treatment:{firstLine:{drug:"Valacyclovir + Benzathine PCN G",dose:"Val 1g + PCN 2.4 MU",route:"PO + IM",frequency:"Val BID, PCN x1",duration:"Val 7-10d, PCN single dose"},monitoring:"HSV PCR, syphilis serology, HIV testing. Narrow therapy based on results."},confidence:"recommended",citation:[1],next:"sti-partner-mgmt"},{id:"sti-pelvic-picker",type:"question",module:4,title:"Pelvic/Regional Syndrome Type",body:"Select the primary syndrome:",citation:[1],options:[{label:"PID (Pelvic Inflammatory Disease)",description:"Lower abdominal pain, CMT, adnexal tenderness",next:"sti-pid-severity"},{label:"Epididymitis/Orchitis",description:"Scrotal pain, swelling, tenderness",next:"sti-epididymitis"},{label:"Proctitis",description:"Rectal pain, discharge, tenesmus (especially MSM)",next:"sti-proctitis"},{label:"Pharyngeal Infection",description:"Often asymptomatic, test if oral exposure",next:"sti-pharyngeal"}],summary:"Select pelvic/regional syndrome — PID, epididymitis, proctitis, or pharyngeal infection"},{id:"sti-pid-severity",type:"question",module:4,title:"PID Severity Assessment",body:`**Minimum diagnostic criteria for PID** (sexually active woman with pelvic pain PLUS any 1 of):
- Cervical motion tenderness
- Uterine tenderness
- Adnexal tenderness

**Hospitalization criteria:**
- Pregnancy
- Tubo-ovarian abscess (TOA)
- Severe illness (high fever, N/V, temp >38.5C)
- Unable to tolerate/comply with outpatient regimen
- No improvement after 72h outpatient therapy
- Surgical emergency cannot be excluded

Does the patient meet hospitalization criteria?`,citation:[1],options:[{label:"Mild-Moderate (Outpatient)",description:"No hospitalization criteria, can tolerate oral meds",next:"sti-pid-outpatient"},{label:"Severe (Inpatient)",description:"Meets hospitalization criteria",next:"sti-pid-inpatient",urgency:"urgent"}],summary:"PID: any 1 of CMT/uterine/adnexal tenderness — hospitalize if pregnant, TOA, severe illness, unable to comply"},{id:"sti-pid-outpatient",type:"result",module:4,title:"PID Outpatient Treatment",body:`**Recommended regimen (2021 update - metronidazole now ROUTINE):**

- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (1g if >=150kg)
- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 14 days**
- PLUS [Metronidazole](#/drug/metronidazole) **500mg PO BID x 14 days**

**Alternative:**
- Cefoxitin 2g IM x1 WITH Probenecid 1g PO x1
- PLUS Doxycycline 100mg PO BID x 14 days
- PLUS Metronidazole 500mg PO BID x 14 days

**IUD in place:** Do NOT remove. Treat according to guidelines. Reassess in 48-72h.

**Follow-up:** Re-evaluate in **72 hours**. If no improvement, hospitalize.`,recommendation:"Complete full 14-day course. Re-evaluate in 72h - if no improvement, hospitalize. IUD can remain in place. Partner treatment within 60 days.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline + Metronidazole",dose:"CTX 500mg IM, Doxy 100mg PO, Metro 500mg PO",route:"IM + PO",frequency:"CTX x1, Doxy BID, Metro BID",duration:"CTX x1 dose, Doxy+Metro x 14 days",notes:"Metronidazole now routinely added (2021 update)"},monitoring:"Re-evaluate in 72h. Hospitalize if no improvement. Partner treatment."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-pid-inpatient",type:"result",module:4,title:"PID Inpatient Treatment",body:`**Parenteral regimen:**

**Recommended:**
- Ceftriaxone 1g IV q24h
- PLUS Doxycycline 100mg PO/IV q12h
- PLUS Metronidazole 500mg IV/PO q12h

**Alternative:**
- Cefotetan 2g IV q12h + Doxycycline 100mg PO/IV q12h, OR
- Cefoxitin 2g IV q6h + Doxycycline 100mg PO/IV q12h

**Transition to oral:** After 24-48h clinical improvement, complete **14-day total course** with oral doxycycline + metronidazole.

**Pregnancy:** Hospitalize ALL pregnant patients with PID. Substitute azithromycin for doxycycline.

**TOA:** May need IR drainage or surgical intervention if not improving.`,recommendation:"IV therapy until 24-48h clinical improvement, then complete 14-day oral course. Imaging for TOA if not improving. Partner treatment.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline + Metronidazole",dose:"CTX 1g IV, Doxy 100mg, Metro 500mg",route:"IV (transition to PO)",frequency:"CTX q24h, Doxy q12h, Metro q12h",duration:"14 days total"},monitoring:"Transition to oral after 24-48h improvement. Imaging if TOA suspected. Total 14-day course."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-epididymitis",type:"question",module:4,title:"Epididymitis - Age/Risk Based",body:`**Etiology varies by age and risk factors:**

| Population | Likely Pathogens |
|------------|------------------|
| Sexually active **<35** | GC, CT |
| MSM (insertive anal sex) | GC, CT AND enteric bacteria |
| Men **>35** or recent instrumentation | Enteric bacteria (E. coli, Pseudomonas) |

**Red flags - consider torsion:**
- Sudden onset
- Absent cremasteric reflex
- High-riding testis
- Age <25 (torsion peak age)

What is the likely etiology?`,citation:[1],options:[{label:"STI-Related (<35, sexually active)",description:"GC/CT likely",next:"sti-epididymitis-sti"},{label:"MSM with Insertive Anal Sex",description:"GC/CT plus enteric bacteria",next:"sti-epididymitis-msm"},{label:"Enteric Organisms (>35 or post-procedure)",description:"E. coli, Pseudomonas",next:"sti-epididymitis-enteric"}],summary:"Epididymitis etiology by age: <35 STI (GC/CT), >35 enteric bacteria; MSM needs dual coverage; rule out torsion"},{id:"sti-epididymitis-sti",type:"result",module:4,title:"Epididymitis - STI Etiology",body:`**GC/CT likely - same regimen as urethritis + extended doxycycline:**

- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**
- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 10 days**

**Note:** Doxycycline extended to **10 days** (vs 7 days for urethritis).

**Supportive care:**
- Scrotal elevation
- NSAIDs for pain
- Ice packs

**Hospitalization if:**
- Severe pain suggesting torsion or abscess
- Systemic symptoms (fever, unable to take PO)
- Diagnostic uncertainty`,recommendation:"NAAT testing for GC/CT. Partner treatment within 60 days. Supportive care. Reevaluate if no improvement in 48-72h.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline",dose:"CTX 500mg IM + Doxy 100mg PO",route:"IM + PO",frequency:"CTX x1, Doxy BID",duration:"CTX x1 dose, Doxy x 10 days",notes:"Doxy extended to 10 days (vs 7 for urethritis)"},monitoring:"Re-evaluate in 48-72h if not improving. Partner treatment. NAAT confirmation."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-epididymitis-msm",type:"result",module:4,title:"Epididymitis - MSM with Insertive Anal",body:`**Cover GC/CT AND enteric bacteria:**

- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**
- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 10 days**
- Consider adding [Levofloxacin](#/drug/levofloxacin) **500mg PO daily x 10 days** if enteric organisms suspected

**Supportive care:**
- Scrotal elevation, NSAIDs, ice packs

**Testing:**
- Urine NAAT for GC/CT
- Urine culture (midstream clean catch) for enteric organisms`,recommendation:"Broad coverage for both STI and enteric pathogens. NAAT + urine culture. Partner treatment.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline +/- Levofloxacin",dose:"CTX 500mg + Doxy 100mg +/- Levo 500mg",route:"IM + PO",frequency:"CTX x1, Doxy BID, Levo daily",duration:"CTX x1, Doxy+Levo x 10 days"},monitoring:"NAAT + urine culture. Reevaluate in 48-72h."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-epididymitis-enteric",type:"result",module:4,title:"Epididymitis - Enteric Organisms",body:`**Enteric bacteria (E. coli, Pseudomonas) - NOT STI related:**

- [Levofloxacin](#/drug/levofloxacin) **500mg PO daily x 10 days**

**Indications for fluoroquinolone monotherapy:**
- Age >35
- Recent urologic instrumentation/surgery
- Known urologic abnormality
- Low STI risk

**Testing:**
- Urine culture (midstream clean catch)
- UA
- Consider prostatic involvement if febrile`,recommendation:"Urine culture to guide therapy. If STI not ruled out, add ceftriaxone and NAAT.",treatment:{firstLine:{drug:"Levofloxacin",dose:"500mg",route:"PO",frequency:"Daily",duration:"10 days"},monitoring:"Urine culture. Reevaluate if not improving. Consider imaging if abscess suspected."},confidence:"definitive",citation:[1]},{id:"sti-proctitis",type:"result",module:4,title:"Proctitis Treatment (MSM Focus)",body:`**Etiology in MSM:** GC, CT (including LGV), HSV, syphilis.

**Differential includes mpox** - consider if skin lesions present.

**Empiric treatment:**
- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**
- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days** (extend to **21 days if LGV suspected**)

**HSV proctitis:**
- Valacyclovir 1g PO BID x 7-10 days, OR
- Acyclovir 400mg PO TID x 7-10 days

**Testing:**
- Rectal NAAT for GC/CT
- LGV PCR if available
- HSV NAAT from lesions
- Syphilis serology
- Consider anoscopy

**If LGV confirmed/suspected:** Extend doxycycline to **21 days total**.`,recommendation:"Empiric treatment. Extend doxycycline to 21 days if LGV confirmed or strongly suspected. Screen for HIV, syphilis. Consider mpox in differential.",treatment:{firstLine:{drug:"Ceftriaxone + Doxycycline",dose:"CTX 500mg IM + Doxy 100mg PO",route:"IM + PO",frequency:"CTX x1, Doxy BID",duration:"CTX x1, Doxy 7d (21d if LGV)"},monitoring:"Rectal NAAT, LGV PCR. Extend doxy to 21d if LGV confirmed. Syphilis serology. HIV testing."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-pharyngeal",type:"result",module:4,title:"Pharyngeal GC/CT",body:`**Often asymptomatic. Test if oral exposure history.**

**Key points:**
- More difficult to eradicate than urogenital/rectal
- **NO reliable alternative to ceftriaxone for pharyngeal GC**
- **Test of cure REQUIRED for all pharyngeal gonorrhea**

**Treatment:**
- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (ONLY recommended regimen)
- If chlamydia not excluded: add Doxycycline 100mg BID x 7d

**Test of cure:**
- Required for ALL pharyngeal gonorrhea
- Timing: 7-14 days post-treatment
- Method: Culture preferred (with NAAT); if NAAT positive, culture before retreatment

**Treatment failure:**
- Ceftriaxone 1g IM + Azithromycin 2g PO
- Antimicrobial susceptibility testing
- Report to health department`,recommendation:"Test of cure REQUIRED 7-14 days post-treatment. No reliable oral alternative. Report treatment failures.",treatment:{firstLine:{drug:"Ceftriaxone",dose:"500mg",route:"IM",frequency:"x1",duration:"Single dose",notes:"ONLY recommended regimen for pharyngeal GC"},monitoring:"Test of cure at 7-14 days (REQUIRED). Culture preferred."},confidence:"definitive",citation:[1,14],next:"sti-partner-mgmt"},{id:"sti-special-pop",type:"question",module:5,title:"Special Population",body:"Select the special population for targeted guidance:",citation:[1,2,3,4,5],options:[{label:"Pregnancy",description:"Screening schedules, treatment modifications",next:"sti-pregnancy-screen"},{label:"HIV+",description:"Treatment modifications, drug interactions",next:"sti-hiv-mods"},{label:"MSM",description:"Multi-site testing, LGV, mpox, doxyPEP",next:"sti-msm-specific"},{label:"Adolescent",description:"Confidentiality, minor consent laws",next:"sti-adolescent"},{label:"Sexual Assault",description:"DFSA workup, empiric prophylaxis",next:"sti-sexual-assault"}],summary:"Select special population for targeted screening and treatment guidance"},{id:"sti-pregnancy-screen",type:"info",module:5,title:"STI Screening in Pregnancy",body:`[Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)

**Routine screening at first prenatal visit:**
- HIV
- Syphilis (RPR/VDRL + treponemal)
- Hepatitis B (HBsAg)
- Chlamydia
- Gonorrhea (if <25 or high-risk)

**Syphilis screening (ACOG 2024 - 3x screening now standard):**
- **1st prenatal visit**
- **28-32 weeks gestation**
- **At delivery**

**Third trimester rescreen (high-risk):**
- Age <25
- Multiple partners
- New partner
- Partner with STI
- Prior STI
- Geographic area with high rates

**Vertical transmission prevention:**
- Syphilis: Treat >=30 days before delivery for best outcomes
- HSV: Suppressive therapy from 36 weeks if history of genital herpes
- HIV: ART, consider cesarean if detectable VL`,citation:[1,3,4],calculatorLinks:[{id:"sti-pregnancy-safety",label:"Pregnancy Drug Safety"}],next:"sti-pregnancy-mods",summary:"ACOG 2024: syphilis screening 3x (1st visit, 28-32w, delivery); HSV suppression from 36 weeks if history"},{id:"sti-msm-specific",type:"info",module:5,title:"MSM-Specific Considerations",body:`[DoxyPEP Eligibility](#/calculator/sti-doxypep)

**Testing - all 3 anatomic sites:**
- Urethral: urine NAAT or swab
- Pharyngeal: throat swab NAAT
- Rectal: rectal swab NAAT

**Higher prevalence conditions:**
- LGV proctitis (C. trachomatis L1-L3)
- M. genitalium
- Hepatitis A (recommend vaccination)

**Mpox differential:**
- Consider in MSM with genital/perianal lesions
- Can present as proctitis
- Does NOT rule out concurrent STI - test for both
- JYNNEOS vaccine for at-risk MSM

**DoxyPEP (June 2024 CDC):**
- Doxycycline 200mg PO within 72h post-sex
- For MSM/TGW with bacterial STI in past 12 months
- Reduces syphilis 73-87%, chlamydia 70-88%, gonorrhea ~50%
- Does NOT replace PrEP for HIV prevention`,citation:[1,2,14,15],calculatorLinks:[{id:"sti-doxypep",label:"DoxyPEP Eligibility"}],next:"sti-doxypep-guide",summary:"MSM: test all 3 sites; doxyPEP 200mg within 72h post-sex reduces syphilis 73-87%, CT 70-88%, GC ~50%"},{id:"sti-adolescent",type:"info",module:5,title:"Adolescent STI Care",body:`**Confidentiality:**
- In most states, minors can consent to STI diagnosis and treatment without parental consent
- Check your state-specific laws
- Maintain confidentiality to promote health-seeking behavior

**Consent considerations:**
- Minor consent laws vary by state
- Generally, minors can consent to: STI testing/treatment, contraception, prenatal care
- Document capacity and understanding

**Special considerations:**
- Screen for trafficking indicators
- Assess safety of sexual relationships
- Partner age difference (statutory rape reporting varies by state)
- Vaccination catch-up (HPV, Hep A, Hep B)

**Treatment:** Same regimens as adults (weight-based dosing if needed)`,citation:[1,5],next:"sti-syndrome-picker",summary:"Minor consent in most states; screen for trafficking; same regimens as adults; vaccination catch-up (HPV, HepA/B)",skippable:!0},{id:"sti-doxypep-guide",type:"result",module:5,title:"DoxyPEP Guidance",body:`[DoxyPEP Eligibility Tool](#/calculator/sti-doxypep)

**CDC Guidelines (June 2024):**

**Who should be offered doxyPEP:**
- Gay/bisexual men (MSM) with bacterial STI in past 12 months
- Transgender women with bacterial STI in past 12 months
- Can discuss with MSM/TGW without recent STI who engage in high-risk activities

**Dosing:**
- [Doxycycline](#/drug/doxycycline) **200mg PO** as soon as possible, **within 72 hours** after oral, vaginal, or anal sex
- Maximum: 200mg in 24 hours

**Efficacy:**
- Syphilis: 73-87% reduction
- Chlamydia: 70-88% reduction
- Gonorrhea: ~50% reduction (concern for resistance)

**NOT recommended for:**
- Cisgender women, cisgender heterosexual men, transgender men (insufficient data)

**Monitoring:**
- Baseline STI screening
- STI testing every 3-6 months at all exposure sites
- Reassess need for doxyPEP every 3-6 months`,recommendation:"Offer to eligible MSM/TGW. Does not replace condoms or HIV PrEP. Regular STI screening required.",treatment:{firstLine:{drug:"Doxycycline",dose:"200mg",route:"PO",frequency:"Within 72h post-exposure",duration:"Single dose (max 200mg/24h)",notes:"MSM/TGW with STI hx in past 12mo"},monitoring:"Baseline STI screen. Retest every 3-6 months. Reassess need every 3-6 months."},confidence:"recommended",citation:[2,15],calculatorLinks:[{id:"sti-doxypep",label:"DoxyPEP Eligibility"}]},{id:"sti-mpox-ddx",type:"info",module:5,title:"Mpox in STI Differential",body:`**Consider mpox when:**
- MSM or transgender women with new skin lesions
- Anyone with genital/perianal ulcers
- High local mpox incidence

**Clinical features:**
- Skin lesions (vesicles, pustules, ulcers)
- Can mimic HSV, syphilis, chancroid
- May present as proctitis
- Systemic symptoms (fever, lymphadenopathy)

**Key point: Mpox does NOT rule out STI**
- 41% of mpox patients reported STI in prior year
- 38% had HIV at diagnosis
- TEST FOR BOTH

**Testing:**
- PCR from lesion swabs (2-3 swabs)
- Not indicated for asymptomatic screening

**Management:**
- Mostly supportive care
- Tecovirimat available (efficacy not proven)
- Isolation until lesions crusted and healed

**JYNNEOS vaccination** for at-risk MSM, known/suspected exposure.`,citation:[1,12],next:"sti-syndrome-picker",summary:"Consider mpox in MSM with genital/perianal lesions — 41% had STI in prior year; TEST FOR BOTH"},{id:"sti-partner-mgmt",type:"info",module:6,title:"Partner Management",body:`[EPT Generator](#/calculator/sti-ept-generator)

**Partner notification:**
- Sex partners within **60 days** should be evaluated and treated
- For syphilis, extend lookback period based on staging

**Expedited Partner Therapy (EPT):**
- Patient provides medication/prescription to partner
- **Legal in 47 states + DC** (not allowed: Kansas, South Dakota)
- Most effective for chlamydia

**EPT regimens:**
| Infection | EPT Regimen |
|-----------|-------------|
| Chlamydia | Doxycycline 100mg BID x 7 days |
| Gonorrhea | Cefixime 800mg PO x1 |
| Trichomonas | Female partner: metronidazole 500mg BID x 7 days. Male partner: metronidazole 2g PO x1 |

**Important:**
- Partners should still be evaluated if possible
- Document EPT in medical record
- Inform patient about drug allergies, side effects`,citation:[1,13],calculatorLinks:[{id:"sti-ept-generator",label:"EPT Generator"}],next:"sti-toc-indications",summary:"Partners within 60 days evaluated + treated; EPT legal in 47 states — CT/doxy, GC/cefixime, trich/metro"},{id:"sti-toc-indications",type:"info",module:6,title:"Test of Cure Indications",body:`**Test of cure (TOC) REQUIRED:**
- **Pharyngeal gonorrhea** - all cases (7-14 days post-treatment)
- **Pregnancy** - GC and CT (3-4 weeks post-treatment)
- **Treatment failure** or persistent symptoms
- **HIV+** with syphilis - RPR titers

**TOC NOT routinely required:**
- Uncomplicated urogenital GC/CT in non-pregnant adults

**Reinfection screening (NOT test of cure):**
- Retest ALL patients with GC/CT at **3 months**
- Reinfection is common (high reinfection rates from untreated partners)

**Method notes:**
- NAAT can remain positive for weeks after successful treatment (dead organisms)
- For TOC, wait at least 7-14 days (pharyngeal) or 3-4 weeks (pregnancy)
- Culture preferred for pharyngeal TOC when possible`,citation:[1],next:"sti-reporting",summary:"TOC required for pharyngeal GC (7-14d), pregnancy (3-4w), treatment failure; retest ALL GC/CT at 3 months"},{id:"sti-reporting",type:"info",module:6,title:"Reporting Requirements",body:`**Nationally notifiable STIs (report to state/local health department):**
- Syphilis (all stages)
- Gonorrhea
- Chlamydia
- Chancroid
- HIV

**State-specific reporting:**
- Requirements vary by state
- Check local health department guidelines
- Most labs auto-report positive results

**Contact tracing:**
- Health department may assist with partner notification
- Especially important for syphilis clusters

**Antimicrobial resistance reporting:**
- Report suspected treatment failures (especially gonorrhea)
- CDC monitors through GISP (Gonococcal Isolate Surveillance Project)`,citation:[1],next:"sti-followup-summary",summary:"Nationally notifiable: syphilis, GC, CT, chancroid, HIV — report suspected GC treatment failures to CDC/health dept"},{id:"sti-followup-summary",type:"result",module:6,title:"Follow-Up Summary",body:`**Standard follow-up schedule:**

**All STIs:**
- Abstain from sex until treatment complete and symptoms resolved
- Partner treatment within 60 days
- Retest for reinfection at **3 months**

**Syphilis:**
- RPR/VDRL titers at 6 and 12 months (24 months for late latent)
- Fourfold decline expected by 6-12 months

**Pharyngeal GC:**
- Test of cure at 7-14 days (REQUIRED)

**Pregnancy:**
- Test of cure for GC/CT at 3-4 weeks
- Retest in third trimester

**HIV PEP (if given):**
- Complete 28-day course
- HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks

**DoxyPEP users:**
- STI screening every 3-6 months
- Reassess need at each visit`,recommendation:"Ensure patient understands follow-up schedule. Provide written instructions. Partner treatment critical to prevent reinfection.",confidence:"definitive",citation:[1]},{id:"sti-resources",type:"info",module:6,title:"Resources & References",body:`**Clinical Resources:**
- [CDC STI Treatment Guidelines](https://www.cdc.gov/std/treatment-guidelines/)
- [CDC DoxyPEP Guidelines](https://www.cdc.gov/mmwr/volumes/73/rr/rr7302a1.htm)
- [EPT Legal Status by State](https://www.cdc.gov/sti/php/ept-legal-status/index.html)

**Patient Resources:**
- [CDC STI Information](https://www.cdc.gov/std/)
- [Planned Parenthood STI Info](https://www.plannedparenthood.org/learn/stds-hiv-safer-sex)

**Related Consults:**
- [Syphilis Consult](#/tree/syphilis)
- [HIV Consult](#/tree/hiv)
- [PEP Consult](#/tree/pep)
- [DFSA Workup](#/tree/dfsa-workup)

**Calculators:**
- [CDC Regimen Reference](#/calculator/sti-cdc-regimens)
- [Syndromic Rx Picker](#/calculator/sti-syndromic-rx)
- [EPT Generator](#/calculator/sti-ept-generator)
- [Syphilis Staging](#/calculator/sti-syphilis-staging)
- [Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)
- [DoxyPEP Eligibility](#/calculator/sti-doxypep)`,citation:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]}],c=["Initial Assessment & Triage","Urethral/Cervical Syndromes","Genital Ulcer Syndromes","Pelvic & Regional Syndromes","Special Populations","Partner Management & Follow-up"],d=[{text:"Gonorrhea + Chlamydia co-treatment always: ceftriaxone 500 mg IM + doxycycline 100 mg PO BID x 7 days",nodeId:"sti-urethritis-rx"},{text:"DoxyPEP 200 mg within 72h post-exposure reduces STI risk 60-80% (MSM, transgender women)",nodeId:"sti-doxypep-guide"},{text:"Syphilis treatment: benzathine PCN 2.4 million units IM (primary/secondary/early latent)",nodeId:"sti-syphilis-rx"},{text:"Disseminated GC: ceftriaxone 1-2g IV q24h x 7 days (endocarditis/meningitis = 4 weeks)",nodeId:"sti-start"},{text:"BV treatment: metronidazole 500 mg PO BID x 7 days (alcohol does not need to be avoided)",nodeId:"sti-bv-info"},{text:"Pelvic Inflammatory Disease (PID): ceftriaxone 500 mg IM + doxycycline 100 mg BID x 14 days + metronidazole 500 mg BID x 14 days",nodeId:"sti-pid-outpatient"},{text:"Expedited Partner Therapy (EPT) legal in most states - give patient meds for partner(s)",nodeId:"sti-partner-mgmt"},{text:"Test of cure for pharyngeal GC at 2 weeks, rectal GC at 3 months, syphilis at 6 months",nodeId:"sti-toc-indications"},{text:"HIV/Hep B/C screening with all STI diagnoses",nodeId:"sti-testing-overview"},{text:"Pregnancy test mandatory before treatment (doxycycline teratogenic)",nodeId:"sti-pregnancy-mods"}],e=[{num:1,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. PMID 34292926."},{num:2,text:"Luetkemeyer AF, Donnell D, Dombrowski JC, et al. Postexposure Doxycycline to Prevent Bacterial Sexually Transmitted Infections. N Engl J Med. 2023;388(14):1296-1306. doi:10.1056/NEJMoa2211934. PMID 37018493."},{num:3,text:"American College of Obstetricians and Gynecologists. Screening for Syphilis in Pregnancy. Practice Advisory. April 2024."},{num:4,text:"US Preventive Services Task Force. Screening for Chlamydia and Gonorrhea: US Preventive Services Task Force Recommendation Statement. JAMA. 2021;326(10):949-956. doi:10.1001/jama.2021.14081. PMID 34519796."},{num:5,text:"Committee on Adolescence, American Academy of Pediatrics. Confidentiality in the Care of Adolescents: Policy Statement. Pediatrics. 2024;153(5):e2024066326. doi:10.1542/peds.2024-066326. PMID 38646693."},{num:6,text:"Gaydos CA, Ako MC, Lewis M, Hsieh YH, Rothman RE, Dugas AF. Use of a Rapid Diagnostic for Chlamydia trachomatis and Neisseria gonorrhoeae for Women in the Emergency Department Can Improve Clinical Management: Report of a Randomized Clinical Trial. Ann Emerg Med. 2019;74(1):36-44. doi:10.1016/j.annemergmed.2018.09.012. PMID 30392736."},{num:7,text:"US Department of Justice, Office on Violence Against Women. A National Protocol for Sexual Assault Medical Forensic Examinations: Adults/Adolescents. 2nd ed. 2013."},{num:8,text:"Jensen JS, Cusini M, Gomberg M, Moi H, Wilson J, Unemo M. 2021 European guideline on the management of Mycoplasma genitalium infections. J Eur Acad Dermatol Venereol. 2022;36(5):641-650. doi:10.1111/jdv.17972. PMID 35182080."},{num:9,text:"Vodstrcil LA, Plummer EL, Fairley CK, et al. Male-Partner Treatment to Prevent Recurrence of Bacterial Vaginosis. N Engl J Med. 2025;392(10):947-957. doi:10.1056/NEJMoa2405404. PMID 40043236."},{num:10,text:"Patel R, Moran B, Clarke E, et al. 2024 European guidelines for the management of genital herpes. J Eur Acad Dermatol Venereol. 2025;39(4):742-758. doi:10.1111/jdv.20450. PMID 39620271."},{num:11,text:"Park IU, Fakile YF, Chow JM, et al. Performance of Treponemal Tests for the Diagnosis of Syphilis. Clin Infect Dis. 2019;68(6):913-918. doi:10.1093/cid/ciy558. PMID 29986060."},{num:12,text:"Thornhill JP, Barkati S, Walmsley S, et al. Monkeypox Virus Infection in Humans across 16 Countries. N Engl J Med. 2022;387(8):679-691. doi:10.1056/NEJMoa2207323. PMID 35866746."},{num:13,text:"Centers for Disease Control and Prevention. EPT Legal Status by Jurisdiction. https://www.cdc.gov/sti/php/ept-legal-status/index.html. Accessed 2024."},{num:14,text:"St. Cyr S, Barbee L, Workowski KA, et al. Update to CDC's Treatment Guidelines for Gonococcal Infection, 2020. MMWR Morb Mortal Wkly Rep. 2020;69(50):1911-1916. doi:10.15585/mmwr.mm6950a6. PMID 33332296. (Basis for ceftriaxone 500 mg IM monotherapy)"},{num:15,text:"Bachmann LH, Barbee LA, Chan P, et al. CDC Clinical Guidelines on the Use of Doxycycline Postexposure Prophylaxis for Bacterial Sexually Transmitted Infection Prevention, United States, 2024. MMWR Recomm Rep. 2024;73(2):1-8. doi:10.15585/mmwr.rr7302a1. PMID 38833414."}];export{a as STI_COMPREHENSIVE_NODE_COUNT,b as STI_COMPREHENSIVE_NODES,c as STI_COMPREHENSIVE_MODULE_LABELS,d as STI_COMPREHENSIVE_CRITICAL_ACTIONS,e as STI_COMPREHENSIVE_CITATIONS};
