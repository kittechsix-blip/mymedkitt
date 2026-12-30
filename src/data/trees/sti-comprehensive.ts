// MedKitt - Comprehensive STI (Sexually Transmitted Infections) Consult
// Unified syndrome-based approach with 6 modules.
// 46 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from '../../services/tree-service.js';

export const STI_COMPREHENSIVE_NODE_COUNT = 46;

export const STI_COMPREHENSIVE_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT & TRIAGE (6 nodes)
  // =====================================================================

  {
    id: 'sti-start',
    type: 'info',
    module: 1,
    title: 'STI Comprehensive Consult',
    body: '[CDC 2024 STI Regimens](#/calculator/sti-cdc-regimens) | [Syndromic Rx Picker](#/calculator/sti-syndromic-rx)\n\n**Syndrome-based approach** - treat empirically based on presentation, then narrow based on test results.\n\n**2024-2025 Key Updates:**\n- **DoxyPEP — CDC clinical guideline** (MMWR, June 6 2024) - 200mg doxycycline within 72h post-sex for MSM/TGW with a bacterial STI (syphilis, chlamydia, or gonorrhea) diagnosed in past 12 months; shared decision-making; test at exposure sites + reassess need q3-6mo\n- **Syphilis screening x3 in pregnancy** - 1st visit, 28-32w, AND delivery (ACOG 2024)\n- **Azithromycin no longer co-treatment for GC** - Ceftriaxone monotherapy is now standard\n- **Bicillin shortage** - imported alternatives available; prioritize penicillin for pregnancy\n- **Metronidazole + alcohol myth debunked** - no disulfiram-like reaction',
    citation: [1, 2, 3, 4, 14, 15],
    calculatorLinks: [
      { id: 'sti-cdc-regimens', label: 'CDC Regimen Reference' },
      { id: 'sti-syndromic-rx', label: 'Syndromic Rx Picker' },
    ],
    next: 'sti-syndrome-picker',

    summary: 'Syndrome-based empiric treatment — key 2024 updates: doxyPEP, syphilis 3x pregnancy screen, azithromycin no longer for GC',
    skippable: true,
  },

  {
    id: 'sti-syndrome-picker',
    type: 'question',
    module: 1,
    title: 'Presenting Syndrome',
    body: 'Select the primary clinical syndrome. Multiple syndromes may coexist.\n\n**Clinical tip:** Always test at all sites of exposure (urethral, pharyngeal, rectal) in MSM.',
    citation: [1],
    options: [
      {
        label: 'Urethral/Cervical Syndrome',
        description: 'Discharge, dysuria, cervicitis',
        next: 'sti-urethral-assess',
      },
      {
        label: 'Genital Ulcer',
        description: 'HSV, syphilis, chancroid, LGV',
        next: 'sti-ulcer-ddx',
      },
      {
        label: 'Pelvic/Regional Syndrome',
        description: 'PID, epididymitis, proctitis, pharyngeal',
        next: 'sti-pelvic-picker',
      },
      {
        label: 'Special Population Screen',
        description: 'Pregnancy, HIV+, MSM, adolescent, sexual assault',
        next: 'sti-special-pop',
      },
    ],

    summary: 'Select presenting syndrome — urethral/cervical, genital ulcer, pelvic/regional, or special population screen',
  },

  {
    id: 'sti-risk-factors',
    type: 'info',
    module: 1,
    title: 'Risk Factor Assessment',
    body: '**Higher risk factors requiring expanded testing/treatment:**\n\n**MSM (men who have sex with men):**\n- Test all 3 sites: urethral, pharyngeal, rectal\n- Higher rates of LGV proctitis, M. genitalium, mpox\n- Offer doxyPEP if bacterial STI in past 12 months\n\n**HIV-positive:**\n- Same treatment regimens as HIV-negative (with few exceptions)\n- Watch for drug interactions with ART\n- More aggressive suppressive therapy for HSV\n\n**Pregnancy:**\n- [Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety) - medication reference\n- Doxycycline contraindicated - use azithromycin\n- Syphilis: penicillin is ONLY effective treatment\n\n**Sexual assault:**\n- [DFSA Workup Consult](#/tree/dfsa-workup) - comprehensive protocol\n- Empiric prophylaxis for GC, CT, trichomoniasis\n- Pregnancy and HIV PEP assessment',
    citation: [1, 4, 5],
    calculatorLinks: [
      { id: 'sti-pregnancy-safety', label: 'Pregnancy Drug Safety' },
    ],
    next: 'sti-syndrome-picker',

    summary: 'MSM: test all 3 sites; HIV+: same regimens mostly; pregnancy: doxycycline contraindicated; PCN only for syphilis',
    skippable: true,
  },

  {
    id: 'sti-empiric-vs-await',
    type: 'question',
    module: 1,
    title: 'Empiric vs Await Testing?',
    body: '**Expedited empiric treatment is indicated when:**\n- High pretest probability (classic presentation)\n- Unreliable follow-up\n- Partner with known infection\n- Patient preference\n\n**Consider awaiting results when:**\n- Atypical presentation\n- Prior treatment failure (need susceptibility testing)\n- Low pretest probability\n- Good follow-up assured',
    citation: [1],
    options: [
      {
        label: 'Treat Empirically Now',
        description: 'High probability or unreliable follow-up',
        next: 'sti-syndrome-picker',
      },
      {
        label: 'Await NAAT Results',
        description: 'Low probability, reliable follow-up, or treatment failure workup',
        next: 'sti-testing-overview',
      },
    ],

    summary: 'Empiric treatment if high probability or unreliable follow-up; await results if atypical or treatment failure workup',
  },

  {
    id: 'sti-testing-overview',
    type: 'info',
    module: 1,
    title: 'STI Testing Overview',
    body: '**NAAT (Nucleic Acid Amplification Test):**\n- Gold standard for GC/CT detection\n- Urine, urethral, cervical, rectal, pharyngeal specimens\n- Results in 1-3 days (some point-of-care in 30 min)\n\n**Site-specific testing (MSM, based on exposure):**\n- Urethral: urine NAAT or urethral swab\n- Pharyngeal: throat swab NAAT (lower sensitivity for CT)\n- Rectal: rectal swab NAAT\n\n**Syphilis:**\n- [Syphilis Staging & Serology](#/calculator/sti-syphilis-staging)\n- Screening: RPR or VDRL (nontreponemal)\n- Confirmation: TP-PA or FTA-ABS (treponemal)\n- Reverse algorithm: treponemal test first at many labs\n\n**HIV:** 4th gen Ag/Ab combo test (window period ~2-4 weeks)\n\n**Trichomoniasis:** NAAT (more sensitive than wet mount)',
    citation: [1, 6],
    calculatorLinks: [
      { id: 'sti-syphilis-staging', label: 'Syphilis Staging Tool' },
    ],
    next: 'sti-syndrome-picker',

    summary: 'NAAT is gold standard for GC/CT; syphilis: RPR/VDRL for screening + treponemal for confirmation; HIV 4th gen combo',
    skippable: true,
  },

  {
    id: 'sti-sexual-assault',
    type: 'info',
    module: 1,
    title: 'Sexual Assault - Link to DFSA',
    body: '**For comprehensive sexual assault workup:**\n\n[DFSA Workup Consult](#/tree/dfsa-workup)\n\nIncludes:\n- Forensic specimen collection timelines\n- Consent framework\n- STI prophylaxis (GC, CT, trichomoniasis)\n- Pregnancy prophylaxis\n- HIV PEP assessment\n- Safety and follow-up planning\n\n**Quick STI prophylaxis for sexual assault:**\n- Ceftriaxone 500mg IM x1 (1 g if ≥150 kg)\n- Doxycycline 100mg BID x 7 days (or azithromycin 1g if pregnant)\n- Metronidazole 500mg PO BID x 7 days (women; men: none)',
    citation: [1, 7, 14],
    next: 'sti-syndrome-picker',

    summary: 'Sexual assault: CTX 500mg IM + doxy 100mg BID x 7d + metro 500mg BID x 7d (women only) — see DFSA consult for full protocol',
  },

  // =====================================================================
  // MODULE 2: URETHRAL/CERVICAL SYNDROMES (9 nodes)
  // =====================================================================

  {
    id: 'sti-urethral-assess',
    type: 'question',
    module: 2,
    title: 'Urethral/Cervical Assessment',
    body: '**Urethritis (male):** Discharge, dysuria, urethral pruritus\n**Cervicitis:** Mucopurulent discharge, cervical friability, intermenstrual bleeding\n\n**Exam findings:**\n- Urethral discharge (purulent, mucopurulent, or mucoid)\n- Gram stain: >2 WBC/HPF or positive leukocyte esterase\n- Cervical mucopus or friability\n\nWhat is the clinical presentation?',
    citation: [1],
    options: [
      {
        label: 'Male Urethritis',
        description: 'Discharge, dysuria - treat empirically',
        next: 'sti-urethritis-rx',
      },
      {
        label: 'Cervicitis',
        description: 'Mucopurulent discharge, cervical friability',
        next: 'sti-cervicitis-rx',
      },
      {
        label: 'Recurrent/Persistent Symptoms',
        description: 'Failed initial treatment',
        next: 'sti-mgen-workup',
      },
    ],

    summary: 'Differentiate male urethritis vs cervicitis vs recurrent/persistent — guides empiric regimen',
  },

  {
    id: 'sti-urethritis-rx',
    type: 'result',
    module: 2,
    title: 'Urethritis - Empiric Treatment',
    body: '[Syndromic Rx Picker](#/calculator/sti-syndromic-rx)\n\n**Empiric treatment covers GC + CT:**\n\n**First-line:**\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (1g if >=150kg)\n- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days**\n\n**2021 Update:** Azithromycin no longer added routinely - ceftriaxone monotherapy for gonorrhea.\n\n**Alternative (if IM not possible):**\n- Cefixime 800mg PO x1 + Doxycycline 100mg BID x 7d\n- *Note: Cefixime less reliable for pharyngeal GC*\n\n**Chlamydia only (GC ruled out):**\n- Doxycycline 100mg PO BID x 7 days',
    recommendation: 'Treat empirically for both GC and CT. Order NAAT confirmation. Partner therapy within 60 days. Abstain until 7 days after treatment completion.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline',
        dose: 'CTX 500mg IM + Doxy 100mg PO',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID',
        duration: 'CTX x1 dose, Doxy x 7 days',
      },
      alternative: {
        drug: 'Cefixime + Doxycycline',
        dose: 'Cefixime 800mg + Doxy 100mg',
        route: 'PO',
        frequency: 'Cefixime x1, Doxy BID',
        duration: 'Cefixime x1 dose, Doxy x 7 days',
        notes: 'If IM not possible; less reliable for pharyngeal GC',
      },
      monitoring: 'Test of cure not routine unless pharyngeal, pregnant, or treatment failure. Retest in 3 months for reinfection screening.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    calculatorLinks: [
      { id: 'sti-syndromic-rx', label: 'Syndromic Rx Picker' },
    ],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-cervicitis-rx',
    type: 'result',
    module: 2,
    title: 'Cervicitis - Treatment',
    body: '**Same regimen as urethritis:**\n\n**First-line:**\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**\n- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days**\n\n**If GC ruled out (CT only):**\n- Doxycycline 100mg PO BID x 7 days\n\n**Pregnancy modification:**\n- Ceftriaxone 500mg IM x1 (same)\n- PLUS [Azithromycin](#/drug/azithromycin) **1g PO x1** (instead of doxycycline)\n\n**Recurrent cervicitis:**\n- Consider M. genitalium testing\n- Rule out BV (commonly co-occurs)',
    recommendation: 'Treat empirically. Rule out PID (cervical motion tenderness, uterine/adnexal tenderness). Partner treatment required.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline',
        dose: 'CTX 500mg IM + Doxy 100mg PO',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID',
        duration: 'CTX x1 dose, Doxy x 7 days',
      },
      pregnancy: {
        drug: 'Ceftriaxone + Azithromycin',
        dose: 'CTX 500mg IM + Azithro 1g PO',
        route: 'IM + PO',
        frequency: 'Both x1',
        duration: 'Single dose each',
        notes: 'Doxycycline contraindicated in pregnancy',
      },
      monitoring: 'Rule out PID. Partner treatment. Test of cure if pregnant.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-pid-check',
  },

  {
    id: 'sti-pid-check',
    type: 'question',
    module: 2,
    title: 'PID Assessment',
    body: '**Does the patient meet PID criteria?**\n\nMinimum criteria (any 1 of 3):\n- Cervical motion tenderness\n- Uterine tenderness\n- Adnexal tenderness\n\nIf any present plus pelvic/lower abdominal pain, diagnose PID and escalate treatment.',
    citation: [1],
    options: [
      {
        label: 'No PID Criteria',
        description: 'Cervicitis only - current treatment adequate',
        next: 'sti-partner-mgmt',
      },
      {
        label: 'PID Criteria Met',
        description: 'CMT, uterine, or adnexal tenderness present',
        next: 'sti-pid-severity',
        urgency: 'urgent',
      },
    ],

    summary: 'PID if cervical motion/uterine/adnexal tenderness present — escalate to PID treatment if any criterion met',
  },

  {
    id: 'sti-mgen-workup',
    type: 'info',
    module: 2,
    title: 'Mycoplasma genitalium Workup',
    body: '**Consider M. genitalium when:**\n- Persistent/recurrent urethritis or cervicitis\n- Initial GC/CT treatment failure\n- NGU with negative GC/CT\n\n**Key facts:**\n- Causes 15-25% of NGU cases\n- **Macrolide resistance: 44-90% in US**\n- Beta-lactams do NOT work (no cell wall)\n- NAAT available at reference labs\n\n**Treatment (resistance testing available):**\n- Macrolide-sensitive: Doxy 100mg BID x 7d, THEN azithromycin 1g day 1, then 500mg daily x 3d (2.5g total)\n- Macrolide-resistant: Doxy 100mg BID x 7d, THEN moxifloxacin 400mg daily x 7d\n\n**Treatment (no resistance testing):**\n- Doxy 100mg BID x 7d, THEN moxifloxacin 400mg daily x 7d\n\n**Test of cure:** 21 days post-treatment if symptoms persist',
    citation: [1, 8],
    next: 'sti-partner-mgmt',

    summary: 'M. genitalium causes 15-25% of NGU — 44-90% macrolide resistant in US; doxy then moxifloxacin if no resistance testing',
  },

  {
    id: 'sti-pregnancy-mods',
    type: 'info',
    module: 2,
    title: 'Pregnancy Modifications',
    body: '[Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)\n\n**Safe in pregnancy:**\n- Ceftriaxone (all trimesters)\n- Azithromycin (all trimesters)\n- Metronidazole (all trimesters - CDC category B)\n- Acyclovir/Valacyclovir (safe in pregnancy)\n\n**Contraindicated in pregnancy:**\n- [Doxycycline](#/drug/doxycycline) - use azithromycin 1g x1 instead for CT\n- **Fluoroquinolones** (moxifloxacin, ciprofloxacin)\n- **Tinidazole** - use metronidazole\n\n**Syphilis in pregnancy:**\n- Penicillin is the ONLY effective treatment\n- If PCN allergic, MUST desensitize\n- Screen at 1st visit, 28-32 weeks, AND delivery (ACOG 2024)',
    citation: [1, 3],
    calculatorLinks: [
      { id: 'sti-pregnancy-safety', label: 'Pregnancy Drug Safety' },
    ],
    next: 'sti-syndrome-picker',

    summary: 'Pregnancy: doxycycline CI (use azithromycin); syphilis requires PCN only — desensitize if allergic',
    safetyLevel: 'warning',
  },

  {
    id: 'sti-hiv-mods',
    type: 'info',
    module: 2,
    title: 'HIV+ Modifications',
    body: '**Generally same treatment as HIV-negative patients:**\n\n**No changes needed:**\n- Gonorrhea: Ceftriaxone 500mg IM x1\n- Chlamydia: Doxycycline 100mg BID x 7d\n- Syphilis: Benzathine PCN 2.4 MU IM (same staging/dosing)\n\n**Considerations:**\n- HSV: May need higher doses or longer duration; suppressive therapy more strongly recommended\n- Drug interactions: Check ART interactions (especially with fluoroquinolones, azole antifungals)\n- Syphilis: CSF exam recommended if neurologic symptoms, treatment failure, or tertiary disease\n- More aggressive follow-up serology for syphilis\n\n**Testing:**\n- Screen for all STIs at least annually\n- More frequent screening (every 3-6 months) if ongoing risk',
    citation: [1, 14],
    next: 'sti-syndrome-picker',

    summary: 'HIV+: generally same treatment; check ART interactions; more aggressive syphilis follow-up and HSV suppression',
    skippable: true,
  },

  {
    id: 'sti-trichomonas-rx',
    type: 'result',
    module: 2,
    title: 'Trichomoniasis Treatment',
    body: '**Trichomonas vaginalis** - most common curable STI worldwide.\n\n**Women (7-day regimen preferred - 2021 update):**\n- [Metronidazole](#/drug/metronidazole) **500mg PO BID x 7 days**\n\n**Men (single dose adequate):**\n- Metronidazole **2g PO x1**\n\n**Alternative:**\n- Tinidazole 2g PO x1 (both sexes)\n- Secnidazole 2g PO x1\n\n**Treatment failure:**\n- Metronidazole or tinidazole 2g PO daily x 7 days\n- Resistance testing available through CDC\n\n**Pregnancy:**\n- Metronidazole 500mg PO BID x 7 days (safe all trimesters)\n- Avoid tinidazole in pregnancy\n\n**Alcohol + metronidazole:** 2021 update - no convincing evidence of disulfiram-like reaction. Alcohol restriction unnecessary.',
    recommendation: 'MUST treat ALL partners - required for cure. EPT recommended. Retest at 3 months.',
    treatment: {
      firstLine: {
        drug: 'Metronidazole',
        dose: '500mg',
        route: 'PO',
        frequency: 'BID',
        duration: '7 days (women), single 2g dose (men)',
      },
      alternative: {
        drug: 'Tinidazole',
        dose: '2g',
        route: 'PO',
        frequency: 'x1',
        duration: 'Single dose',
        notes: 'Avoid in pregnancy',
      },
      monitoring: 'Retest at 3 months (reinfection common). Resistance testing available via CDC if treatment failure.',
    },
    confidence: 'definitive',
    citation: [1],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-bv-info',
    type: 'info',
    module: 2,
    title: 'Bacterial Vaginosis (BV)',
    body: '**Not technically an STI but frequently co-occurs.**\n\n**First-line treatment:**\n- Metronidazole 500mg PO BID x 7 days, OR\n- Metronidazole gel 0.75% intravaginally daily x 5 days, OR\n- Clindamycin cream 2% intravaginally at bedtime x 7 days\n\n**Alternative:**\n- Clindamycin 300mg PO BID x 7 days\n- Secnidazole 2g PO x1\n\n**Partner treatment:**\n- Traditionally NOT recommended\n- **2025 RCT:** Partner treatment reduced recurrence (35% vs 63% at 12 weeks) - consider offering\n\n**Recurrent BV:**\n- Metronidazole gel 0.75% twice weekly for 4-6 months\n\n**Pregnancy:** Treat all symptomatic. Metronidazole safe.',
    citation: [1, 9],
    next: 'sti-syndrome-picker',

    summary: 'BV: metronidazole 500mg BID x 7d — not strictly STI but frequently co-occurs; 2025 RCT supports partner treatment',
    skippable: true,
  },

  // =====================================================================
  // MODULE 3: GENITAL ULCER SYNDROMES (10 nodes)
  // =====================================================================

  {
    id: 'sti-ulcer-ddx',
    type: 'question',
    module: 3,
    title: 'Genital Ulcer Differential',
    body: '**Diagnostic approach based on ulcer characteristics:**\n\n| Etiology | Pain | Appearance | Other |\n|----------|------|------------|-------|\n| **HSV** | Painful | Vesicles/shallow ulcers, bilateral | May recur |\n| **Syphilis** | Painless | Indurated, clean base, single | Firm lymphadenopathy |\n| **Chancroid** | Painful | Purulent, ragged edges | Suppurative nodes |\n| **LGV** | Painless initially | Small papule | Regional lymphadenopathy |\n\n**All patients with genital ulcers should have:**\n- HSV PCR/NAAT from lesion\n- Syphilis serology (RPR/VDRL + treponemal test)\n- HIV testing\n\nMost likely etiology?',
    citation: [1],
    options: [
      {
        label: 'HSV (Herpes Simplex)',
        description: 'Painful vesicles/ulcers, may be recurrent',
        next: 'sti-hsv-assess',
      },
      {
        label: 'Syphilis (Chancre)',
        description: 'Painless, indurated, clean base',
        next: 'sti-syphilis-staging',
      },
      {
        label: 'Chancroid',
        description: 'Painful, purulent, rare in US',
        next: 'sti-chancroid-rx',
      },
      {
        label: 'LGV',
        description: 'Chlamydia L1-L3, especially MSM proctitis',
        next: 'sti-lgv-rx',
      },
      {
        label: 'Unclear - Treat Empirically',
        description: 'Unable to distinguish clinically',
        next: 'sti-ulcer-empiric',
      },
    ],

    summary: 'Ulcer DDx by characteristics: HSV painful/vesicular, syphilis painless/indurated, chancroid painful/purulent, LGV painless',
  },

  {
    id: 'sti-hsv-assess',
    type: 'question',
    module: 3,
    title: 'HSV Episode Type',
    body: '**Herpes Simplex Virus (HSV-1 or HSV-2)**\n\n**First episode:** More severe, systemic symptoms common, longer duration\n**Recurrent:** Milder, shorter, often with prodrome (tingling, burning)\n\n**Diagnosis:**\n- PCR/NAAT from lesion (preferred)\n- Type-specific serology (HSV-1, HSV-2 IgG)\n- Viral culture (less sensitive than PCR)\n\nIs this a first episode or recurrent?',
    citation: [1, 10],
    options: [
      {
        label: 'First Episode',
        description: 'No prior history, more severe presentation',
        next: 'sti-hsv-first',
      },
      {
        label: 'Recurrent Episode',
        description: 'Known history, milder symptoms',
        next: 'sti-hsv-recurrent',
      },
      {
        label: 'Frequent Recurrences (>=6/year)',
        description: 'Candidate for suppressive therapy',
        next: 'sti-hsv-suppressive',
      },
    ],

    summary: 'Determine first episode vs recurrent vs frequent recurrences — guides treatment duration and suppressive therapy discussion',
  },

  {
    id: 'sti-hsv-first',
    type: 'result',
    module: 3,
    title: 'HSV First Episode - Treatment',
    body: '**First episode treatment (7-10 days):**\n\n| Drug | Dose | Frequency |\n|------|------|-----------|\n| [Acyclovir](#/drug/acyclovir) | 400mg PO | TID x 7-10d |\n| [Valacyclovir](#/drug/valacyclovir) | 1g PO | BID x 7-10d |\n| Famciclovir | 250mg PO | TID x 7-10d |\n\n**Extend to 14+ days if healing incomplete.**\n\n**Severe disease (hospitalized):**\n- Acyclovir 5-10 mg/kg IV q8h until improving, then oral to complete course\n\n**Pregnancy:**\n- Acyclovir and valacyclovir safe in pregnancy\n- Suppressive therapy from 36 weeks if history of genital herpes',
    recommendation: 'Start treatment ASAP - most effective within 72h of onset. Counsel on transmission, asymptomatic shedding, and disclosure. Offer suppressive therapy discussion at follow-up.',
    treatment: {
      firstLine: {
        drug: 'Valacyclovir',
        dose: '1g',
        route: 'PO',
        frequency: 'BID',
        duration: '7-10 days',
        notes: 'Extend if incomplete healing',
      },
      alternative: {
        drug: 'Acyclovir',
        dose: '400mg',
        route: 'PO',
        frequency: 'TID',
        duration: '7-10 days',
      },
      monitoring: 'Educate on transmission risk and asymptomatic shedding. Discuss suppressive therapy at follow-up.',
    },
    confidence: 'definitive',
    citation: [1, 10],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-hsv-recurrent',
    type: 'result',
    module: 3,
    title: 'HSV Recurrent Episode - Treatment',
    body: '**Episodic therapy (start within 24h of onset or during prodrome):**\n\n| Drug | Dose | Duration |\n|------|------|----------|\n| Acyclovir | 400mg PO TID | 5 days |\n| Acyclovir | 800mg PO BID | 5 days |\n| Valacyclovir | 500mg PO BID | 3 days |\n| Valacyclovir | 1g PO daily | 5 days |\n| Famciclovir | 125mg PO BID | 5 days |\n\n**Patient-initiated therapy:** Prescribe in advance so patient can start at first symptom.\n\n**Consider suppressive therapy if:**\n- >=6 recurrences per year\n- Significant psychological impact\n- Serodiscordant partner\n- Desire to reduce transmission',
    recommendation: 'Episodic treatment reduces duration by 1-2 days. Discuss suppressive therapy for frequent recurrences. Transmission occurs even without symptoms.',
    treatment: {
      firstLine: {
        drug: 'Valacyclovir',
        dose: '500mg',
        route: 'PO',
        frequency: 'BID',
        duration: '3 days',
        notes: 'Start within 24h of onset',
      },
      alternative: {
        drug: 'Acyclovir',
        dose: '800mg',
        route: 'PO',
        frequency: 'BID',
        duration: '5 days',
      },
      monitoring: 'Prescribe in advance for patient-initiated therapy at symptom onset.',
    },
    confidence: 'definitive',
    citation: [1, 10],
    next: 'sti-hsv-suppressive',
  },

  {
    id: 'sti-hsv-suppressive',
    type: 'result',
    module: 3,
    title: 'HSV Suppressive Therapy',
    body: '**Indicated for >=6 recurrences/year or to reduce transmission:**\n\n| Drug | Dose |\n|------|------|\n| Acyclovir | 400mg PO BID |\n| Valacyclovir | 500mg PO daily (1g if >=10 episodes/yr) |\n| Famciclovir | 250mg PO BID |\n\n**Benefits:**\n- Reduces recurrences by **70-80%**\n- Reduces transmission to partners by **~50%**\n- Safe for long-term use (years)\n\n**Reassess annually** - many patients have fewer recurrences over time.\n\n**Pregnancy:**\n- Suppressive therapy recommended from **36 weeks** if history of genital herpes\n- Reduces risk of active lesions at delivery and need for cesarean',
    recommendation: 'Continue daily suppressive therapy indefinitely. Reassess need annually. Safe for long-term use.',
    treatment: {
      firstLine: {
        drug: 'Valacyclovir',
        dose: '500mg (or 1g if >=10 episodes/yr)',
        route: 'PO',
        frequency: 'Daily',
        duration: 'Indefinite - reassess annually',
      },
      alternative: {
        drug: 'Acyclovir',
        dose: '400mg',
        route: 'PO',
        frequency: 'BID',
        duration: 'Indefinite',
      },
      monitoring: 'Annual reassessment. Many patients have fewer recurrences over time and may discontinue.',
    },
    confidence: 'definitive',
    citation: [1, 10],
  },

  {
    id: 'sti-syphilis-staging',
    type: 'info',
    module: 3,
    title: 'Syphilis Staging',
    body: '[Syphilis Staging & Serology](#/calculator/sti-syphilis-staging) | [Syphilis Consult](#/tree/syphilis)\n\n**Primary:** Chancre (painless, indurated ulcer at inoculation site)\n**Secondary:** Rash (palms/soles), mucous patches, condyloma lata, systemic symptoms\n**Early Latent:** <1 year, asymptomatic, positive serology\n**Late Latent:** >1 year or unknown duration, asymptomatic\n**Tertiary:** Gummas, cardiovascular syphilis (rare now)\n**Neurosyphilis:** Can occur at ANY stage - CSF exam if neurologic symptoms\n\n**Serology interpretation:**\n- **RPR/VDRL (nontreponemal):** Screening, titers for treatment response\n- **TP-PA/FTA-ABS (treponemal):** Confirmatory, remains positive for life\n- Prozone phenomenon: false-negative RPR in secondary syphilis (dilute specimen)',
    citation: [1, 11],
    calculatorLinks: [
      { id: 'sti-syphilis-staging', label: 'Syphilis Staging Tool' },
    ],
    next: 'sti-syphilis-rx',

    summary: 'Syphilis staging determines treatment — primary/secondary/early latent vs late latent vs tertiary vs neuro',
    skippable: true,
  },

  {
    id: 'sti-syphilis-rx',
    type: 'result',
    module: 3,
    title: 'Syphilis Treatment',
    body: '**[Syphilis Consult](#/tree/syphilis) - for full workup**\n\n| Stage | Treatment |\n|-------|----------|\n| **Primary/Secondary/Early Latent** | Benzathine PCN G 2.4 MU IM x1 |\n| **Late Latent/Tertiary** | Benzathine PCN G 2.4 MU IM weekly x 3 weeks |\n| **Neurosyphilis** | Aqueous PCN G 18-24 MU/day IV x 10-14 days |\n\n**PCN allergy (non-pregnant):**\n- Early: Doxycycline 100mg PO BID x 14 days\n- Late: Doxycycline 100mg PO BID x 28 days\n- Neurosyphilis: MUST desensitize - no alternative\n\n**Pregnancy:** Penicillin is the ONLY effective treatment. Desensitize if allergic.\n\n**Bicillin shortage (2024-2026):**\n- FDA authorized imports: Lentocilin, Extencilline\n- Prioritize penicillin for pregnant patients\n\n**Jarisch-Herxheimer reaction:** Febrile reaction within 24h of treatment. Supportive care. NOT an allergy.',
    recommendation: 'Follow-up serology at 6 and 12 months (24 months for late latent). Fourfold decline expected by 6-12 months. Evaluate for neurosyphilis if failure to decline.',
    treatment: {
      firstLine: {
        drug: 'Benzathine Penicillin G',
        dose: '2.4 million units',
        route: 'IM',
        frequency: 'x1 (early) or weekly x 3 (late)',
        duration: 'Per staging',
      },
      pcnAllergy: {
        drug: 'Doxycycline',
        dose: '100mg',
        route: 'PO',
        frequency: 'BID',
        duration: '14 days (early) or 28 days (late)',
        notes: 'Non-pregnant only. Must desensitize for neurosyphilis or pregnancy.',
      },
      monitoring: 'RPR/VDRL titers at 6 and 12 months. Fourfold decline expected. Evaluate for neuro if no decline.',
    },
    confidence: 'definitive',
    citation: [1, 11],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-chancroid-rx',
    type: 'result',
    module: 3,
    title: 'Chancroid Treatment',
    body: '**Haemophilus ducreyi** - rare in US but endemic in some regions.\n\n**Clinical:** Painful ulcer with purulent base, ragged undermined edges. Suppurative inguinal lymphadenopathy ("buboes").\n\n**Treatment (any one):**\n- [Azithromycin](#/drug/azithromycin) **1g PO x1**\n- Ceftriaxone 250mg IM x1\n- Ciprofloxacin 500mg PO BID x 3 days\n- Erythromycin base 500mg PO TID x 7 days\n\n**HIV+:** May need longer treatment courses. Monitor closely for healing.\n\n**Buboes:** Large fluctuant nodes may require aspiration through healthy skin (NOT incision and drainage).',
    recommendation: 'Re-examine in 3-7 days. Ulcers should improve within 7 days. HIV testing required. Partner treatment.',
    treatment: {
      firstLine: {
        drug: 'Azithromycin',
        dose: '1g',
        route: 'PO',
        frequency: 'x1',
        duration: 'Single dose',
      },
      alternative: {
        drug: 'Ceftriaxone',
        dose: '250mg',
        route: 'IM',
        frequency: 'x1',
        duration: 'Single dose',
      },
      monitoring: 'Re-examine in 3-7 days for healing. Large buboes may need aspiration.',
    },
    confidence: 'definitive',
    citation: [1],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-lgv-rx',
    type: 'result',
    module: 3,
    title: 'LGV Treatment',
    body: '**Lymphogranuloma venereum** - Chlamydia trachomatis serovars L1, L2, L3.\n\n**Presentation:**\n- Small painless papule/ulcer (often unnoticed)\n- Painful inguinal lymphadenopathy ("groove sign")\n- **MSM:** Often presents as severe proctitis\n\n**Treatment:**\n- [Doxycycline](#/drug/doxycycline) **100mg PO BID x 21 days**\n\n**Alternative:**\n- Erythromycin base 500mg PO QID x 21 days\n- Azithromycin 1g PO weekly x 3 weeks (limited data)\n\n**Note:** This is LONGER than standard chlamydia treatment (21 days vs 7 days).\n\n**Partner treatment:**\n- Partners within 60 days should receive doxycycline 100mg BID x 7 days (standard CT treatment) even without LGV confirmation',
    recommendation: 'Extend to 21 days (vs 7 days for non-LGV chlamydia). Consider LGV in any MSM with severe proctitis. Partner treatment within 60 days.',
    treatment: {
      firstLine: {
        drug: 'Doxycycline',
        dose: '100mg',
        route: 'PO',
        frequency: 'BID',
        duration: '21 days',
        notes: 'Longer than standard chlamydia (21d vs 7d)',
      },
      alternative: {
        drug: 'Erythromycin base',
        dose: '500mg',
        route: 'PO',
        frequency: 'QID',
        duration: '21 days',
      },
      monitoring: 'Partner treatment x 7 days. Follow until symptoms resolve.',
    },
    confidence: 'definitive',
    citation: [1],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-ulcer-empiric',
    type: 'result',
    module: 3,
    title: 'Genital Ulcer - Empiric Treatment',
    body: '**When etiology unclear, treat for HSV + syphilis:**\n\n**HSV coverage:**\n- Valacyclovir 1g PO BID x 7-10 days (or acyclovir 400mg TID)\n\n**Syphilis coverage:**\n- Benzathine PCN G 2.4 MU IM x1\n\n**Add chancroid coverage if:**\n- Endemic area or recent travel\n- Purulent ulcer with suppurative nodes\n- Azithromycin 1g PO x1\n\n**Testing:**\n- HSV PCR/NAAT from lesion\n- Syphilis serology (RPR + treponemal)\n- HIV testing (all patients with genital ulcers)',
    recommendation: 'Cover both HSV and syphilis empirically when diagnosis unclear. Narrow based on test results.',
    treatment: {
      firstLine: {
        drug: 'Valacyclovir + Benzathine PCN G',
        dose: 'Val 1g + PCN 2.4 MU',
        route: 'PO + IM',
        frequency: 'Val BID, PCN x1',
        duration: 'Val 7-10d, PCN single dose',
      },
      monitoring: 'HSV PCR, syphilis serology, HIV testing. Narrow therapy based on results.',
    },
    confidence: 'recommended',
    citation: [1],
    next: 'sti-partner-mgmt',
  },

  // =====================================================================
  // MODULE 4: PELVIC & REGIONAL SYNDROMES (10 nodes)
  // =====================================================================

  {
    id: 'sti-pelvic-picker',
    type: 'question',
    module: 4,
    title: 'Pelvic/Regional Syndrome Type',
    body: 'Select the primary syndrome:',
    citation: [1],
    options: [
      {
        label: 'PID (Pelvic Inflammatory Disease)',
        description: 'Lower abdominal pain, CMT, adnexal tenderness',
        next: 'sti-pid-severity',
      },
      {
        label: 'Epididymitis/Orchitis',
        description: 'Scrotal pain, swelling, tenderness',
        next: 'sti-epididymitis',
      },
      {
        label: 'Proctitis',
        description: 'Rectal pain, discharge, tenesmus (especially MSM)',
        next: 'sti-proctitis',
      },
      {
        label: 'Pharyngeal Infection',
        description: 'Often asymptomatic, test if oral exposure',
        next: 'sti-pharyngeal',
      },
    ],

    summary: 'Select pelvic/regional syndrome — PID, epididymitis, proctitis, or pharyngeal infection',
  },

  {
    id: 'sti-pid-severity',
    type: 'question',
    module: 4,
    title: 'PID Severity Assessment',
    body: '**Minimum diagnostic criteria for PID** (sexually active woman with pelvic pain PLUS any 1 of):\n- Cervical motion tenderness\n- Uterine tenderness\n- Adnexal tenderness\n\n**Hospitalization criteria:**\n- Pregnancy\n- Tubo-ovarian abscess (TOA)\n- Severe illness (high fever, N/V, temp >38.5C)\n- Unable to tolerate/comply with outpatient regimen\n- No improvement after 72h outpatient therapy\n- Surgical emergency cannot be excluded\n\nDoes the patient meet hospitalization criteria?',
    citation: [1],
    options: [
      {
        label: 'Mild-Moderate (Outpatient)',
        description: 'No hospitalization criteria, can tolerate oral meds',
        next: 'sti-pid-outpatient',
      },
      {
        label: 'Severe (Inpatient)',
        description: 'Meets hospitalization criteria',
        next: 'sti-pid-inpatient',
        urgency: 'urgent',
      },
    ],

    summary: 'PID: any 1 of CMT/uterine/adnexal tenderness — hospitalize if pregnant, TOA, severe illness, unable to comply',
  },

  {
    id: 'sti-pid-outpatient',
    type: 'result',
    module: 4,
    title: 'PID Outpatient Treatment',
    body: '**Recommended regimen (2021 update - metronidazole now ROUTINE):**\n\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (1g if >=150kg)\n- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 14 days**\n- PLUS [Metronidazole](#/drug/metronidazole) **500mg PO BID x 14 days**\n\n**Alternative:**\n- Cefoxitin 2g IM x1 WITH Probenecid 1g PO x1\n- PLUS Doxycycline 100mg PO BID x 14 days\n- PLUS Metronidazole 500mg PO BID x 14 days\n\n**IUD in place:** Do NOT remove. Treat according to guidelines. Reassess in 48-72h.\n\n**Follow-up:** Re-evaluate in **72 hours**. If no improvement, hospitalize.',
    recommendation: 'Complete full 14-day course. Re-evaluate in 72h - if no improvement, hospitalize. IUD can remain in place. Partner treatment within 60 days.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline + Metronidazole',
        dose: 'CTX 500mg IM, Doxy 100mg PO, Metro 500mg PO',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID, Metro BID',
        duration: 'CTX x1 dose, Doxy+Metro x 14 days',
        notes: 'Metronidazole now routinely added (2021 update)',
      },
      monitoring: 'Re-evaluate in 72h. Hospitalize if no improvement. Partner treatment.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-pid-inpatient',
    type: 'result',
    module: 4,
    title: 'PID Inpatient Treatment',
    body: '**Parenteral regimen:**\n\n**Recommended:**\n- Ceftriaxone 1g IV q24h\n- PLUS Doxycycline 100mg PO/IV q12h\n- PLUS Metronidazole 500mg IV/PO q12h\n\n**Alternative:**\n- Cefotetan 2g IV q12h + Doxycycline 100mg PO/IV q12h, OR\n- Cefoxitin 2g IV q6h + Doxycycline 100mg PO/IV q12h\n\n**Transition to oral:** After 24-48h clinical improvement, complete **14-day total course** with oral doxycycline + metronidazole.\n\n**Pregnancy:** Hospitalize ALL pregnant patients with PID. Substitute azithromycin for doxycycline.\n\n**TOA:** May need IR drainage or surgical intervention if not improving.',
    recommendation: 'IV therapy until 24-48h clinical improvement, then complete 14-day oral course. Imaging for TOA if not improving. Partner treatment.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline + Metronidazole',
        dose: 'CTX 1g IV, Doxy 100mg, Metro 500mg',
        route: 'IV (transition to PO)',
        frequency: 'CTX q24h, Doxy q12h, Metro q12h',
        duration: '14 days total',
      },
      monitoring: 'Transition to oral after 24-48h improvement. Imaging if TOA suspected. Total 14-day course.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-epididymitis',
    type: 'question',
    module: 4,
    title: 'Epididymitis - Age/Risk Based',
    body: '**Etiology varies by age and risk factors:**\n\n| Population | Likely Pathogens |\n|------------|------------------|\n| Sexually active **<35** | GC, CT |\n| MSM (insertive anal sex) | GC, CT AND enteric bacteria |\n| Men **>35** or recent instrumentation | Enteric bacteria (E. coli, Pseudomonas) |\n\n**Red flags - consider torsion:**\n- Sudden onset\n- Absent cremasteric reflex\n- High-riding testis\n- Age <25 (torsion peak age)\n\nWhat is the likely etiology?',
    citation: [1],
    options: [
      {
        label: 'STI-Related (<35, sexually active)',
        description: 'GC/CT likely',
        next: 'sti-epididymitis-sti',
      },
      {
        label: 'MSM with Insertive Anal Sex',
        description: 'GC/CT plus enteric bacteria',
        next: 'sti-epididymitis-msm',
      },
      {
        label: 'Enteric Organisms (>35 or post-procedure)',
        description: 'E. coli, Pseudomonas',
        next: 'sti-epididymitis-enteric',
      },
    ],

    summary: 'Epididymitis etiology by age: <35 STI (GC/CT), >35 enteric bacteria; MSM needs dual coverage; rule out torsion',
  },

  {
    id: 'sti-epididymitis-sti',
    type: 'result',
    module: 4,
    title: 'Epididymitis - STI Etiology',
    body: '**GC/CT likely - same regimen as urethritis + extended doxycycline:**\n\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**\n- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 10 days**\n\n**Note:** Doxycycline extended to **10 days** (vs 7 days for urethritis).\n\n**Supportive care:**\n- Scrotal elevation\n- NSAIDs for pain\n- Ice packs\n\n**Hospitalization if:**\n- Severe pain suggesting torsion or abscess\n- Systemic symptoms (fever, unable to take PO)\n- Diagnostic uncertainty',
    recommendation: 'NAAT testing for GC/CT. Partner treatment within 60 days. Supportive care. Reevaluate if no improvement in 48-72h.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline',
        dose: 'CTX 500mg IM + Doxy 100mg PO',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID',
        duration: 'CTX x1 dose, Doxy x 10 days',
        notes: 'Doxy extended to 10 days (vs 7 for urethritis)',
      },
      monitoring: 'Re-evaluate in 48-72h if not improving. Partner treatment. NAAT confirmation.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-epididymitis-msm',
    type: 'result',
    module: 4,
    title: 'Epididymitis - MSM with Insertive Anal',
    body: '**Cover GC/CT AND enteric bacteria:**\n\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**\n- PLUS [Doxycycline](#/drug/doxycycline) **100mg PO BID x 10 days**\n- Consider adding [Levofloxacin](#/drug/levofloxacin) **500mg PO daily x 10 days** if enteric organisms suspected\n\n**Supportive care:**\n- Scrotal elevation, NSAIDs, ice packs\n\n**Testing:**\n- Urine NAAT for GC/CT\n- Urine culture (midstream clean catch) for enteric organisms',
    recommendation: 'Broad coverage for both STI and enteric pathogens. NAAT + urine culture. Partner treatment.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline +/- Levofloxacin',
        dose: 'CTX 500mg + Doxy 100mg +/- Levo 500mg',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID, Levo daily',
        duration: 'CTX x1, Doxy+Levo x 10 days',
      },
      monitoring: 'NAAT + urine culture. Reevaluate in 48-72h.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-epididymitis-enteric',
    type: 'result',
    module: 4,
    title: 'Epididymitis - Enteric Organisms',
    body: '**Enteric bacteria (E. coli, Pseudomonas) - NOT STI related:**\n\n- [Levofloxacin](#/drug/levofloxacin) **500mg PO daily x 10 days**\n\n**Indications for fluoroquinolone monotherapy:**\n- Age >35\n- Recent urologic instrumentation/surgery\n- Known urologic abnormality\n- Low STI risk\n\n**Testing:**\n- Urine culture (midstream clean catch)\n- UA\n- Consider prostatic involvement if febrile',
    recommendation: 'Urine culture to guide therapy. If STI not ruled out, add ceftriaxone and NAAT.',
    treatment: {
      firstLine: {
        drug: 'Levofloxacin',
        dose: '500mg',
        route: 'PO',
        frequency: 'Daily',
        duration: '10 days',
      },
      monitoring: 'Urine culture. Reevaluate if not improving. Consider imaging if abscess suspected.',
    },
    confidence: 'definitive',
    citation: [1],
  },

  {
    id: 'sti-proctitis',
    type: 'result',
    module: 4,
    title: 'Proctitis Treatment (MSM Focus)',
    body: '**Etiology in MSM:** GC, CT (including LGV), HSV, syphilis.\n\n**Differential includes mpox** - consider if skin lesions present.\n\n**Empiric treatment:**\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1**\n- PLUS [Doxycycline](#/drug/doxycycline/sexual assault) **100mg PO BID x 7 days** (extend to **21 days if LGV suspected**)\n\n**HSV proctitis:**\n- Valacyclovir 1g PO BID x 7-10 days, OR\n- Acyclovir 400mg PO TID x 7-10 days\n\n**Testing:**\n- Rectal NAAT for GC/CT\n- LGV PCR if available\n- HSV NAAT from lesions\n- Syphilis serology\n- Consider anoscopy\n\n**If LGV confirmed/suspected:** Extend doxycycline to **21 days total**.',
    recommendation: 'Empiric treatment. Extend doxycycline to 21 days if LGV confirmed or strongly suspected. Screen for HIV, syphilis. Consider mpox in differential.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone + Doxycycline',
        dose: 'CTX 500mg IM + Doxy 100mg PO',
        route: 'IM + PO',
        frequency: 'CTX x1, Doxy BID',
        duration: 'CTX x1, Doxy 7d (21d if LGV)',
      },
      monitoring: 'Rectal NAAT, LGV PCR. Extend doxy to 21d if LGV confirmed. Syphilis serology. HIV testing.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  {
    id: 'sti-pharyngeal',
    type: 'result',
    module: 4,
    title: 'Pharyngeal GC/CT',
    body: '**Often asymptomatic. Test if oral exposure history.**\n\n**Key points:**\n- More difficult to eradicate than urogenital/rectal\n- **NO reliable alternative to ceftriaxone for pharyngeal GC**\n- **Test of cure REQUIRED for all pharyngeal gonorrhea**\n\n**Treatment:**\n- [Ceftriaxone](#/drug/ceftriaxone/sexual assault) **500mg IM x1** (ONLY recommended regimen)\n- If chlamydia not excluded: add Doxycycline 100mg BID x 7d\n\n**Test of cure:**\n- Required for ALL pharyngeal gonorrhea\n- Timing: 7-14 days post-treatment\n- Method: Culture preferred (with NAAT); if NAAT positive, culture before retreatment\n\n**Treatment failure:**\n- Ceftriaxone 1g IM + Azithromycin 2g PO\n- Antimicrobial susceptibility testing\n- Report to health department',
    recommendation: 'Test of cure REQUIRED 7-14 days post-treatment. No reliable oral alternative. Report treatment failures.',
    treatment: {
      firstLine: {
        drug: 'Ceftriaxone',
        dose: '500mg',
        route: 'IM',
        frequency: 'x1',
        duration: 'Single dose',
        notes: 'ONLY recommended regimen for pharyngeal GC',
      },
      monitoring: 'Test of cure at 7-14 days (REQUIRED). Culture preferred.',
    },
    confidence: 'definitive',
    citation: [1, 14],
    next: 'sti-partner-mgmt',
  },

  // =====================================================================
  // MODULE 5: SPECIAL POPULATIONS (6 nodes)
  // =====================================================================

  {
    id: 'sti-special-pop',
    type: 'question',
    module: 5,
    title: 'Special Population',
    body: 'Select the special population for targeted guidance:',
    citation: [1, 2, 3, 4, 5],
    options: [
      {
        label: 'Pregnancy',
        description: 'Screening schedules, treatment modifications',
        next: 'sti-pregnancy-screen',
      },
      {
        label: 'HIV+',
        description: 'Treatment modifications, drug interactions',
        next: 'sti-hiv-mods',
      },
      {
        label: 'MSM',
        description: 'Multi-site testing, LGV, mpox, doxyPEP',
        next: 'sti-msm-specific',
      },
      {
        label: 'Adolescent',
        description: 'Confidentiality, minor consent laws',
        next: 'sti-adolescent',
      },
      {
        label: 'Sexual Assault',
        description: 'DFSA workup, empiric prophylaxis',
        next: 'sti-sexual-assault',
      },
    ],

    summary: 'Select special population for targeted screening and treatment guidance',
  },

  {
    id: 'sti-pregnancy-screen',
    type: 'info',
    module: 5,
    title: 'STI Screening in Pregnancy',
    body: '[Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)\n\n**Routine screening at first prenatal visit:**\n- HIV\n- Syphilis (RPR/VDRL + treponemal)\n- Hepatitis B (HBsAg)\n- Chlamydia\n- Gonorrhea (if <25 or high-risk)\n\n**Syphilis screening (ACOG 2024 - 3x screening now standard):**\n- **1st prenatal visit**\n- **28-32 weeks gestation**\n- **At delivery**\n\n**Third trimester rescreen (high-risk):**\n- Age <25\n- Multiple partners\n- New partner\n- Partner with STI\n- Prior STI\n- Geographic area with high rates\n\n**Vertical transmission prevention:**\n- Syphilis: Treat >=30 days before delivery for best outcomes\n- HSV: Suppressive therapy from 36 weeks if history of genital herpes\n- HIV: ART, consider cesarean if detectable VL',
    citation: [1, 3, 4],
    calculatorLinks: [
      { id: 'sti-pregnancy-safety', label: 'Pregnancy Drug Safety' },
    ],
    next: 'sti-pregnancy-mods',

    summary: 'ACOG 2024: syphilis screening 3x (1st visit, 28-32w, delivery); HSV suppression from 36 weeks if history',
  },

  {
    id: 'sti-msm-specific',
    type: 'info',
    module: 5,
    title: 'MSM-Specific Considerations',
    body: '[DoxyPEP Eligibility](#/calculator/sti-doxypep)\n\n**Testing - all 3 anatomic sites:**\n- Urethral: urine NAAT or swab\n- Pharyngeal: throat swab NAAT\n- Rectal: rectal swab NAAT\n\n**Higher prevalence conditions:**\n- LGV proctitis (C. trachomatis L1-L3)\n- M. genitalium\n- Hepatitis A (recommend vaccination)\n\n**Mpox differential:**\n- Consider in MSM with genital/perianal lesions\n- Can present as proctitis\n- Does NOT rule out concurrent STI - test for both\n- JYNNEOS vaccine for at-risk MSM\n\n**DoxyPEP (June 2024 CDC):**\n- Doxycycline 200mg PO within 72h post-sex\n- For MSM/TGW with bacterial STI in past 12 months\n- Reduces syphilis 73-87%, chlamydia 70-88%, gonorrhea ~50%\n- Does NOT replace PrEP for HIV prevention',
    citation: [1, 2, 14, 15],
    calculatorLinks: [
      { id: 'sti-doxypep', label: 'DoxyPEP Eligibility' },
    ],
    next: 'sti-doxypep-guide',

    summary: 'MSM: test all 3 sites; doxyPEP 200mg within 72h post-sex reduces syphilis 73-87%, CT 70-88%, GC ~50%',
  },

  {
    id: 'sti-adolescent',
    type: 'info',
    module: 5,
    title: 'Adolescent STI Care',
    body: '**Confidentiality:**\n- In most states, minors can consent to STI diagnosis and treatment without parental consent\n- Check your state-specific laws\n- Maintain confidentiality to promote health-seeking behavior\n\n**Consent considerations:**\n- Minor consent laws vary by state\n- Generally, minors can consent to: STI testing/treatment, contraception, prenatal care\n- Document capacity and understanding\n\n**Special considerations:**\n- Screen for trafficking indicators\n- Assess safety of sexual relationships\n- Partner age difference (statutory rape reporting varies by state)\n- Vaccination catch-up (HPV, Hep A, Hep B)\n\n**Treatment:** Same regimens as adults (weight-based dosing if needed)',
    citation: [1, 5],
    next: 'sti-syndrome-picker',

    summary: 'Minor consent in most states; screen for trafficking; same regimens as adults; vaccination catch-up (HPV, HepA/B)',
    skippable: true,
  },

  {
    id: 'sti-doxypep-guide',
    type: 'result',
    module: 5,
    title: 'DoxyPEP Guidance',
    body: '[DoxyPEP Eligibility Tool](#/calculator/sti-doxypep)\n\n**CDC Guidelines (June 2024):**\n\n**Who should be offered doxyPEP:**\n- Gay/bisexual men (MSM) with bacterial STI in past 12 months\n- Transgender women with bacterial STI in past 12 months\n- Can discuss with MSM/TGW without recent STI who engage in high-risk activities\n\n**Dosing:**\n- [Doxycycline](#/drug/doxycycline) **200mg PO** as soon as possible, **within 72 hours** after oral, vaginal, or anal sex\n- Maximum: 200mg in 24 hours\n\n**Efficacy:**\n- Syphilis: 73-87% reduction\n- Chlamydia: 70-88% reduction\n- Gonorrhea: ~50% reduction (concern for resistance)\n\n**NOT recommended for:**\n- Cisgender women, cisgender heterosexual men, transgender men (insufficient data)\n\n**Monitoring:**\n- Baseline STI screening\n- STI testing every 3-6 months at all exposure sites\n- Reassess need for doxyPEP every 3-6 months',
    recommendation: 'Offer to eligible MSM/TGW. Does not replace condoms or HIV PrEP. Regular STI screening required.',
    treatment: {
      firstLine: {
        drug: 'Doxycycline',
        dose: '200mg',
        route: 'PO',
        frequency: 'Within 72h post-exposure',
        duration: 'Single dose (max 200mg/24h)',
        notes: 'MSM/TGW with STI hx in past 12mo',
      },
      monitoring: 'Baseline STI screen. Retest every 3-6 months. Reassess need every 3-6 months.',
    },
    confidence: 'recommended',
    citation: [2, 15],
    calculatorLinks: [
      { id: 'sti-doxypep', label: 'DoxyPEP Eligibility' },
    ],
  },

  {
    id: 'sti-mpox-ddx',
    type: 'info',
    module: 5,
    title: 'Mpox in STI Differential',
    body: '**Consider mpox when:**\n- MSM or transgender women with new skin lesions\n- Anyone with genital/perianal ulcers\n- High local mpox incidence\n\n**Clinical features:**\n- Skin lesions (vesicles, pustules, ulcers)\n- Can mimic HSV, syphilis, chancroid\n- May present as proctitis\n- Systemic symptoms (fever, lymphadenopathy)\n\n**Key point: Mpox does NOT rule out STI**\n- 41% of mpox patients reported STI in prior year\n- 38% had HIV at diagnosis\n- TEST FOR BOTH\n\n**Testing:**\n- PCR from lesion swabs (2-3 swabs)\n- Not indicated for asymptomatic screening\n\n**Management:**\n- Mostly supportive care\n- Tecovirimat available (efficacy not proven)\n- Isolation until lesions crusted and healed\n\n**JYNNEOS vaccination** for at-risk MSM, known/suspected exposure.',
    citation: [1, 12],
    next: 'sti-syndrome-picker',

    summary: 'Consider mpox in MSM with genital/perianal lesions — 41% had STI in prior year; TEST FOR BOTH',
  },

  // =====================================================================
  // MODULE 6: PARTNER MANAGEMENT & FOLLOW-UP (5 nodes)
  // =====================================================================

  {
    id: 'sti-partner-mgmt',
    type: 'info',
    module: 6,
    title: 'Partner Management',
    body: '[EPT Generator](#/calculator/sti-ept-generator)\n\n**Partner notification:**\n- Sex partners within **60 days** should be evaluated and treated\n- For syphilis, extend lookback period based on staging\n\n**Expedited Partner Therapy (EPT):**\n- Patient provides medication/prescription to partner\n- **Legal in 47 states + DC** (not allowed: Kansas, South Dakota)\n- Most effective for chlamydia\n\n**EPT regimens:**\n| Infection | EPT Regimen |\n|-----------|-------------|\n| Chlamydia | Doxycycline 100mg BID x 7 days |\n| Gonorrhea | Cefixime 800mg PO x1 |\n| Trichomonas | Female partner: metronidazole 500mg BID x 7 days. Male partner: metronidazole 2g PO x1 |\n\n**Important:**\n- Partners should still be evaluated if possible\n- Document EPT in medical record\n- Inform patient about drug allergies, side effects',
    citation: [1, 13],
    calculatorLinks: [
      { id: 'sti-ept-generator', label: 'EPT Generator' },
    ],
    next: 'sti-toc-indications',

    summary: 'Partners within 60 days evaluated + treated; EPT legal in 47 states — CT/doxy, GC/cefixime, trich/metro',
  },

  {
    id: 'sti-toc-indications',
    type: 'info',
    module: 6,
    title: 'Test of Cure Indications',
    body: '**Test of cure (TOC) REQUIRED:**\n- **Pharyngeal gonorrhea** - all cases (7-14 days post-treatment)\n- **Pregnancy** - GC and CT (3-4 weeks post-treatment)\n- **Treatment failure** or persistent symptoms\n- **HIV+** with syphilis - RPR titers\n\n**TOC NOT routinely required:**\n- Uncomplicated urogenital GC/CT in non-pregnant adults\n\n**Reinfection screening (NOT test of cure):**\n- Retest ALL patients with GC/CT at **3 months**\n- Reinfection is common (high reinfection rates from untreated partners)\n\n**Method notes:**\n- NAAT can remain positive for weeks after successful treatment (dead organisms)\n- For TOC, wait at least 7-14 days (pharyngeal) or 3-4 weeks (pregnancy)\n- Culture preferred for pharyngeal TOC when possible',
    citation: [1],
    next: 'sti-reporting',

    summary: 'TOC required for pharyngeal GC (7-14d), pregnancy (3-4w), treatment failure; retest ALL GC/CT at 3 months',
  },

  {
    id: 'sti-reporting',
    type: 'info',
    module: 6,
    title: 'Reporting Requirements',
    body: '**Nationally notifiable STIs (report to state/local health department):**\n- Syphilis (all stages)\n- Gonorrhea\n- Chlamydia\n- Chancroid\n- HIV\n\n**State-specific reporting:**\n- Requirements vary by state\n- Check local health department guidelines\n- Most labs auto-report positive results\n\n**Contact tracing:**\n- Health department may assist with partner notification\n- Especially important for syphilis clusters\n\n**Antimicrobial resistance reporting:**\n- Report suspected treatment failures (especially gonorrhea)\n- CDC monitors through GISP (Gonococcal Isolate Surveillance Project)',
    citation: [1],
    next: 'sti-followup-summary',

    summary: 'Nationally notifiable: syphilis, GC, CT, chancroid, HIV — report suspected GC treatment failures to CDC/health dept',
  },

  {
    id: 'sti-followup-summary',
    type: 'result',
    module: 6,
    title: 'Follow-Up Summary',
    body: '**Standard follow-up schedule:**\n\n**All STIs:**\n- Abstain from sex until treatment complete and symptoms resolved\n- Partner treatment within 60 days\n- Retest for reinfection at **3 months**\n\n**Syphilis:**\n- RPR/VDRL titers at 6 and 12 months (24 months for late latent)\n- Fourfold decline expected by 6-12 months\n\n**Pharyngeal GC:**\n- Test of cure at 7-14 days (REQUIRED)\n\n**Pregnancy:**\n- Test of cure for GC/CT at 3-4 weeks\n- Retest in third trimester\n\n**HIV PEP (if given):**\n- Complete 28-day course\n- HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks\n\n**DoxyPEP users:**\n- STI screening every 3-6 months\n- Reassess need at each visit',
    recommendation: 'Ensure patient understands follow-up schedule. Provide written instructions. Partner treatment critical to prevent reinfection.',
    confidence: 'definitive',
    citation: [1],
  },

  {
    id: 'sti-resources',
    type: 'info',
    module: 6,
    title: 'Resources & References',
    body: '**Clinical Resources:**\n- [CDC STI Treatment Guidelines](https://www.cdc.gov/std/treatment-guidelines/)\n- [CDC DoxyPEP Guidelines](https://www.cdc.gov/mmwr/volumes/73/rr/rr7302a1.htm)\n- [EPT Legal Status by State](https://www.cdc.gov/sti/php/ept-legal-status/index.html)\n\n**Patient Resources:**\n- [CDC STI Information](https://www.cdc.gov/std/)\n- [Planned Parenthood STI Info](https://www.plannedparenthood.org/learn/stds-hiv-safer-sex)\n\n**Related Consults:**\n- [Syphilis Consult](#/tree/syphilis)\n- [HIV Consult](#/tree/hiv)\n- [PEP Consult](#/tree/pep)\n- [DFSA Workup](#/tree/dfsa-workup)\n\n**Calculators:**\n- [CDC Regimen Reference](#/calculator/sti-cdc-regimens)\n- [Syndromic Rx Picker](#/calculator/sti-syndromic-rx)\n- [EPT Generator](#/calculator/sti-ept-generator)\n- [Syphilis Staging](#/calculator/sti-syphilis-staging)\n- [Pregnancy Drug Safety](#/calculator/sti-pregnancy-safety)\n- [DoxyPEP Eligibility](#/calculator/sti-doxypep)',
    citation: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  },

];

export const STI_COMPREHENSIVE_MODULE_LABELS: string[] = [
  'Initial Assessment & Triage',
  'Urethral/Cervical Syndromes',
  'Genital Ulcer Syndromes',
  'Pelvic & Regional Syndromes',
  'Special Populations',
  'Partner Management & Follow-up',
];

export const STI_COMPREHENSIVE_CRITICAL_ACTIONS = [
  { text: 'Gonorrhea + Chlamydia co-treatment always: ceftriaxone 500 mg IM + doxycycline 100 mg PO BID x 7 days', nodeId: 'sti-urethritis-rx' },
  { text: 'DoxyPEP 200 mg within 72h post-exposure reduces STI risk 60-80% (MSM, transgender women)', nodeId: 'sti-doxypep-guide' },
  { text: 'Syphilis treatment: benzathine PCN 2.4 million units IM (primary/secondary/early latent)', nodeId: 'sti-syphilis-rx' },
  { text: 'Disseminated GC: ceftriaxone 1-2g IV q24h x 7 days (endocarditis/meningitis = 4 weeks)', nodeId: 'sti-start' },
  { text: 'BV treatment: metronidazole 500 mg PO BID x 7 days (alcohol does not need to be avoided)', nodeId: 'sti-bv-info' },
  { text: 'Pelvic Inflammatory Disease (PID): ceftriaxone 500 mg IM + doxycycline 100 mg BID x 14 days + metronidazole 500 mg BID x 14 days', nodeId: 'sti-pid-outpatient' },
  { text: 'Expedited Partner Therapy (EPT) legal in most states - give patient meds for partner(s)', nodeId: 'sti-partner-mgmt' },
  { text: 'Test of cure for pharyngeal GC at 2 weeks, rectal GC at 3 months, syphilis at 6 months', nodeId: 'sti-toc-indications' },
  { text: 'HIV/Hep B/C screening with all STI diagnoses', nodeId: 'sti-testing-overview' },
  { text: 'Pregnancy test mandatory before treatment (doxycycline teratogenic)', nodeId: 'sti-pregnancy-mods' },
];

export const STI_COMPREHENSIVE_CITATIONS: Citation[] = [
  { num: 1, text: 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. PMID 34292926.' },
  { num: 2, text: 'Luetkemeyer AF, Donnell D, Dombrowski JC, et al. Postexposure Doxycycline to Prevent Bacterial Sexually Transmitted Infections. N Engl J Med. 2023;388(14):1296-1306. doi:10.1056/NEJMoa2211934. PMID 37018493.' },
  { num: 3, text: 'American College of Obstetricians and Gynecologists. Screening for Syphilis in Pregnancy. Practice Advisory. April 2024.' },
  { num: 4, text: 'US Preventive Services Task Force. Screening for Chlamydia and Gonorrhea: US Preventive Services Task Force Recommendation Statement. JAMA. 2021;326(10):949-956. doi:10.1001/jama.2021.14081. PMID 34519796.' },
  { num: 5, text: 'Committee on Adolescence, American Academy of Pediatrics. Confidentiality in the Care of Adolescents: Policy Statement. Pediatrics. 2024;153(5):e2024066326. doi:10.1542/peds.2024-066326. PMID 38646693.' },
  { num: 6, text: 'Gaydos CA, Ako MC, Lewis M, Hsieh YH, Rothman RE, Dugas AF. Use of a Rapid Diagnostic for Chlamydia trachomatis and Neisseria gonorrhoeae for Women in the Emergency Department Can Improve Clinical Management: Report of a Randomized Clinical Trial. Ann Emerg Med. 2019;74(1):36-44. doi:10.1016/j.annemergmed.2018.09.012. PMID 30392736.' },
  { num: 7, text: 'US Department of Justice, Office on Violence Against Women. A National Protocol for Sexual Assault Medical Forensic Examinations: Adults/Adolescents. 2nd ed. 2013.' },
  { num: 8, text: 'Jensen JS, Cusini M, Gomberg M, Moi H, Wilson J, Unemo M. 2021 European guideline on the management of Mycoplasma genitalium infections. J Eur Acad Dermatol Venereol. 2022;36(5):641-650. doi:10.1111/jdv.17972. PMID 35182080.' },
  { num: 9, text: 'Vodstrcil LA, Plummer EL, Fairley CK, et al. Male-Partner Treatment to Prevent Recurrence of Bacterial Vaginosis. N Engl J Med. 2025;392(10):947-957. doi:10.1056/NEJMoa2405404. PMID 40043236.' },
  { num: 10, text: 'Patel R, Moran B, Clarke E, et al. 2024 European guidelines for the management of genital herpes. J Eur Acad Dermatol Venereol. 2025;39(4):742-758. doi:10.1111/jdv.20450. PMID 39620271.' },
  { num: 11, text: 'Park IU, Fakile YF, Chow JM, et al. Performance of Treponemal Tests for the Diagnosis of Syphilis. Clin Infect Dis. 2019;68(6):913-918. doi:10.1093/cid/ciy558. PMID 29986060.' },
  { num: 12, text: 'Thornhill JP, Barkati S, Walmsley S, et al. Monkeypox Virus Infection in Humans across 16 Countries. N Engl J Med. 2022;387(8):679-691. doi:10.1056/NEJMoa2207323. PMID 35866746.' },
  { num: 13, text: 'Centers for Disease Control and Prevention. EPT Legal Status by Jurisdiction. https://www.cdc.gov/sti/php/ept-legal-status/index.html. Accessed 2024.' },
  { num: 14, text: 'St. Cyr S, Barbee L, Workowski KA, et al. Update to CDC\'s Treatment Guidelines for Gonococcal Infection, 2020. MMWR Morb Mortal Wkly Rep. 2020;69(50):1911-1916. doi:10.15585/mmwr.mm6950a6. PMID 33332296. (Basis for ceftriaxone 500 mg IM monotherapy)' },
  { num: 15, text: 'Bachmann LH, Barbee LA, Chan P, et al. CDC Clinical Guidelines on the Use of Doxycycline Postexposure Prophylaxis for Bacterial Sexually Transmitted Infection Prevention, United States, 2024. MMWR Recomm Rep. 2024;73(2):1-8. doi:10.15585/mmwr.rr7302a1. PMID 38833414.' },
];
