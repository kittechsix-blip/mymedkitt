// MedKitt — Post Exposure Prophylaxis (PEP) Consult
// Exposure assessment → HIV status → Initiation → Follow-up.
// 4 modules: Exposure Assessment → HIV Assessment → Initiation → Follow-Up
// 15 nodes total.
export const PEP_NODES = [
    // =====================================================================
    // MODULE 1: EXPOSURE ASSESSMENT
    // =====================================================================
    {
        id: 'pep-start',
        type: 'question',
        module: 1,
        title: 'Exposure Type',
        body: '[Patient Info Sheet: PEP](#/info/pep-patient-info) \u2014 printable summary of transmission risk, treatment effectiveness, and side effects.\n\nWhat type of HIV exposure occurred?',
        options: [
            {
                label: 'Occupational',
                description: 'Needlestick, sharps injury, or mucous membrane/non-intact skin splash',
                next: 'pep-timing',
            },
            {
                label: 'Nonoccupational',
                description: 'Sexual exposure, injection drug use, or other non-work-related contact',
                next: 'pep-fluid',
            },
        ],
        summary: 'Classify exposure as occupational or nonoccupational to guide PEP evaluation pathway',
    },
    {
        id: 'pep-fluid',
        type: 'question',
        module: 1,
        title: 'Substantial Risk Fluid?',
        body: 'Was the exposure to a substantial-risk body fluid?\n\nSUBSTANTIAL RISK\n\u2022 Blood\n\u2022 Semen / vaginal secretions\n\u2022 Rectal secretions\n\u2022 Breast milk\n\u2022 Any visibly bloody body fluid\n\nNEGLIGIBLE RISK\n\u2022 Urine, saliva, sweat, tears (without visible blood)',
        citation: [1],
        options: [
            {
                label: 'Yes \u2014 Substantial-risk fluid',
                description: 'Blood, semen, vaginal/rectal secretions, or visibly bloody fluid',
                next: 'pep-timing',
            },
            {
                label: 'No \u2014 Negligible-risk fluid only',
                description: 'Urine, saliva, sweat, tears without visible blood',
                next: 'pep-low-risk',
            },
        ],
        summary: 'Substantial-risk fluids (blood, semen, vaginal/rectal secretions) warrant PEP evaluation',
    },
    {
        id: 'pep-low-risk',
        type: 'result',
        module: 1,
        title: 'PEP Not Indicated',
        body: 'Exposure involved only negligible-risk body fluids. No documented cases of HIV transmission from these fluids.',
        recommendation: 'PEP is not recommended. Provide reassurance and risk reduction counseling.\n\nBASELINE LABS STILL RECOMMENDED\n\u2022 HIV Ag/Ab combo (4th gen)\n\u2022 Hepatitis B [surface Ag](#/info/hbv-serology), [surface Ab](#/info/hbv-serology), [core Ab](#/info/hbv-serology)\n\u2022 Hepatitis C Ab',
        confidence: 'definitive',
        citation: [1, 3],
    },
    {
        id: 'pep-timing',
        type: 'question',
        module: 1,
        title: 'Time Since Exposure',
        body: 'Has it been \u226472 hours since the exposure?\n\nPEP must be initiated as soon as possible. Efficacy decreases with delay and is not recommended after 72 hours.',
        citation: [1, 2],
        options: [
            {
                label: 'Yes \u2014 \u226472 hours',
                description: 'Within the treatment window',
                next: 'pep-patient-hiv',
                urgency: 'urgent',
            },
            {
                label: 'No \u2014 >72 hours',
                description: 'Outside the recommended treatment window',
                next: 'pep-late',
            },
        ],
        summary: 'PEP must start within 72 hours — efficacy decreases with delay, not recommended after window',
        safetyLevel: 'critical',
    },
    {
        id: 'pep-late',
        type: 'result',
        module: 1,
        title: 'PEP Not Indicated',
        body: 'Exposure occurred >72 hours ago. PEP is not recommended beyond this window due to lack of efficacy data.',
        recommendation: 'PEP is not recommended. Provide risk reduction counseling. Discuss **PrEP** for ongoing risk.\n\nOccupational exposure with a high risk of transmission: consult an HIV specialist about starting after 72 hours (2025 USPHS).\n\nBASELINE LABS STILL RECOMMENDED\n\u2022 HIV Ag/Ab combo (4th gen) now \u2014 repeat at 6 weeks and 3 months after exposure\n\u2022 Hepatitis B [surface Ag](#/info/hbv-serology), [surface Ab](#/info/hbv-serology), [core Ab](#/info/hbv-serology)\n\u2022 Hepatitis C Ab',
        confidence: 'definitive',
        citation: [1, 2, 5],
    },
    // =====================================================================
    // MODULE 2: HIV ASSESSMENT
    // =====================================================================
    {
        id: 'pep-patient-hiv',
        type: 'question',
        module: 2,
        title: 'Patient HIV Status',
        body: 'What is the exposed patient\u2019s HIV status?',
        options: [
            {
                label: 'HIV-negative or unknown',
                description: 'Proceed with PEP evaluation',
                next: 'pep-source',
            },
            {
                label: 'Known HIV-positive',
                description: 'Already living with HIV',
                next: 'pep-positive',
            },
        ],
        summary: 'Confirm exposed patient is HIV-negative or unknown — PEP only for HIV-negative individuals',
    },
    {
        id: 'pep-positive',
        type: 'result',
        module: 2,
        title: 'Not a PEP Candidate',
        body: 'Patient is already HIV-positive. PEP is prophylaxis for HIV-negative individuals only.',
        recommendation: 'Refer to HIV specialist for ART management. Verify viral load and treatment adherence. PEP is not applicable.',
        confidence: 'definitive',
        citation: [1],
    },
    {
        id: 'pep-source',
        type: 'question',
        module: 2,
        title: 'Source HIV Status',
        body: 'What is the source person\u2019s HIV status?\n\n\u2022 HIV without sustained viral suppression, or suppression unknown: PEP recommended\n\u2022 Not known whether the source has HIV: decide case by case; after sexual assault, offer PEP\n\u2022 HIV with sustained viral suppression: PEP not routinely recommended after sexual exposure; decide case by case after shared needles; occupational exposure, shared decision with the exposed worker\n\nSustained viral suppression: on ART more than 6 months, consistently adherent, HIV RNA below 200 copies/mL on every test in the last year, most recent within 1\u20132 months of the exposure.',
        citation: [1, 2, 4],
        options: [
            {
                label: 'HIV-positive or unknown',
                description: 'Source is HIV+, unknown status, or cannot be tested',
                next: 'pep-workup',
                urgency: 'urgent',
            },
            {
                label: 'Confirmed HIV-negative',
                description: 'Source has documented negative HIV test',
                next: 'pep-source-neg',
            },
        ],
        summary: 'Sustained suppression: PEP not routine. Unknown status: case by case; offer after sexual assault',
    },
    {
        id: 'pep-source-neg',
        type: 'result',
        module: 2,
        title: 'PEP Not Indicated',
        body: 'Source is confirmed HIV-negative. No HIV transmission risk from this exposure.',
        recommendation: 'PEP is not recommended. If source HIV test was a rapid test, confirm with lab-based assay. Consider window period if source has recent high-risk behavior.\n\nBASELINE LABS STILL RECOMMENDED\n\u2022 HIV Ag/Ab combo (4th gen)\n\u2022 Hepatitis B [surface Ag](#/info/hbv-serology), [surface Ab](#/info/hbv-serology), [core Ab](#/info/hbv-serology)\n\u2022 Hepatitis C Ab',
        confidence: 'definitive',
        citation: [1, 2],
    },
    // =====================================================================
    // MODULE 3: INITIATION
    // =====================================================================
    {
        id: 'pep-workup',
        type: 'info',
        module: 3,
        title: 'Start PEP Immediately',
        body: '**Do not delay PEP for test results.** Start medications now; adjust later based on labs.\n\nBASELINE LABS\n\u2022 HIV Ag/Ab combo (4th gen), rapid or lab-based\n\u2022 Add HIV RNA if injectable PrEP in the past 6 months (12 months if occupational)\n\u2022 Serum creatinine (estimate CrCl), AST, ALT\n\u2022 Hepatitis B [surface Ag](#/info/hbv-serology), [surface Ab](#/info/hbv-serology), [core Ab](#/info/hbv-serology)\n\u2022 Hepatitis C Ab\n\u2022 Pregnancy test (if applicable)\n\u2022 STI testing as indicated (GC/CT NAAT at exposed sites, syphilis serology)\n\nFor occupational exposures, also test the source patient for HIV, HBV, and HCV.',
        citation: [1, 2, 6],
        next: 'pep-special',
        summary: 'Start PEP now; draw HIV, HBV, HCV, creatinine, AST/ALT, pregnancy and STI tests without waiting',
        safetyLevel: 'critical',
    },
    {
        id: 'pep-special',
        type: 'question',
        module: 3,
        title: 'Special Population?',
        body: 'Does the patient have any of the following?',
        options: [
            {
                label: 'Pregnant',
                description: 'Known or suspected pregnancy',
                next: 'pep-pregnancy',
            },
            {
                label: 'Renal impairment (CrCl <50)',
                description: 'Changes which regimen to use',
                next: 'pep-renal',
            },
            {
                label: 'None of the above',
                description: 'Standard regimen',
                next: 'pep-regimen',
            },
        ],
        summary: 'Screen for pregnancy or renal impairment — affects regimen selection and dosing',
    },
    {
        id: 'pep-pregnancy',
        type: 'info',
        module: 3,
        title: 'Pregnancy Considerations',
        body: 'PEP is safe and recommended in pregnancy. Use the same preferred regimens.\n\n**CDC 2025 PREFERRED REGIMENS (28 days), either:**\n\u2022 [Biktarvy](#/drug/biktarvy) (BIC/FTC/TAF) \u2014 single tablet, standard dose in pregnancy\n\u2022 [Dolutegravir](#/drug/dolutegravir) (Tivicay) 50 mg PO daily + a tenofovir/emtricitabine backbone daily × 28 days: [TAF/FTC (Descovy)](#/drug/taf-ftc/hiv pep) 200/25 mg 1 tablet daily, or [TDF/FTC](#/drug/tdf-ftc) (Truvada) 300/200 mg 1 tablet daily\n\u2022 Lamivudine 300 mg daily may replace emtricitabine (reduce the dose if CrCl below 30 or on hemodialysis)\n\n\u2022 Avoid efavirenz-based regimens\n\u2022 OB/HIV specialist consultation recommended',
        citation: [1, 4],
        treatment: {
            firstLine: {
                drug: 'Biktarvy, or Dolutegravir + TAF/FTC or TDF/FTC',
                dose: 'Biktarvy 50/200/25 mg (1 tablet); or dolutegravir 50 mg + TAF/FTC 200/25 mg or TDF/FTC 300/200 mg',
                route: 'PO',
                frequency: 'Once daily',
                duration: '28 days',
                notes: 'Both are CDC 2025 preferred; avoid efavirenz-based regimens',
            },
            monitoring: 'HIV Ag/Ab at baseline; HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks. Closer monitoring in pregnancy, including renal function at 2 weeks; OB/HIV specialist follow-up',
        },
        next: 'pep-regimen',
        summary: 'Biktarvy, or dolutegravir + TAF/FTC or TDF/FTC (CDC 2025 preferred) \u2014 avoid efavirenz, OB/HIV specialist follow-up',
        safetyLevel: 'warning',
    },
    {
        id: 'pep-renal',
        type: 'info',
        module: 3,
        title: 'Renal Impairment',
        body: '**CrCl 30\u201349 mL/min**, either preferred regimen:\n\u2022 [Biktarvy](#/drug/biktarvy) 1 tablet daily\n\u2022 [Dolutegravir](#/drug/dolutegravir) 50 mg daily + [TAF/FTC](#/drug/taf-ftc/hiv pep) 200/25 mg daily\n\n**CrCl below 30 on hemodialysis:** same regimens at standard dose; give after dialysis on dialysis days.\n\n**CrCl below 30, not on hemodialysis:** consult an HIV specialist or the PEPline (888-448-4911). Do not delay the first dose waiting for results.\n\nTAF is preferred over TDF when CrCl is below 50. Alternative for CrCl 30\u201349: dolutegravir plus [TDF/FTC](#/drug/tdf-ftc) 300/200 mg every 48 hours (CDC 2025).',
        citation: [1, 4],
        treatment: {
            firstLine: {
                drug: 'Biktarvy, or Dolutegravir + TAF/FTC',
                dose: 'Biktarvy 50/200/25 mg (1 tablet); or dolutegravir 50 mg + TAF/FTC 200/25 mg',
                route: 'PO',
                frequency: 'Once daily',
                duration: '28 days',
                notes: 'CrCl 30\u201349, or below 30 on hemodialysis (give after dialysis). Not for CrCl below 30 without hemodialysis.',
            },
            alternative: {
                drug: 'Consult ID/Pharmacy',
                dose: 'Individualized dosing',
                route: 'PO',
                frequency: 'Per specialist',
                duration: '28 days',
                notes: 'CrCl below 30 and not on hemodialysis: consult an HIV specialist',
            },
            monitoring: 'Creatinine, AST and ALT at baseline; closer monitoring with renal impairment (recheck creatinine at 2 weeks). HIV Ag/Ab at baseline; HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks',
        },
        next: 'pep-regimen',
        summary: 'CrCl 30\u201349 or dialysis: Biktarvy or dolutegravir + TAF/FTC. Below 30 without dialysis: consult.',
        safetyLevel: 'warning',
    },
    {
        id: 'pep-regimen',
        type: 'info',
        module: 3,
        title: '28-Day Regimen',
        body: '**CDC 2025 PREFERRED REGIMENS (28 days), either:**\n\u2022 [Biktarvy](#/drug/biktarvy) (bictegravir/emtricitabine/TAF) 1 tablet PO daily × 28 days\n\u2022 [Dolutegravir](#/drug/dolutegravir) (Tivicay) 50 mg PO daily + a tenofovir/emtricitabine backbone daily × 28 days: [TAF/FTC (Descovy)](#/drug/taf-ftc/hiv pep) 200/25 mg 1 tablet daily, or [TDF/FTC](#/drug/tdf-ftc) (Truvada) 300/200 mg 1 tablet daily\n\u2022 Lamivudine 300 mg daily may replace emtricitabine (reduce the dose if CrCl below 30 or on hemodialysis)\n\u2022 CrCl below 50: a TAF regimen is preferred\n\n**ALTERNATIVE**\n[TDF/FTC](#/drug/tdf-ftc) or TAF/FTC + [Darunavir](#/drug/darunavir) 800 mg PO daily + [Ritonavir](#/drug/ritonavir) 100 mg PO daily x 28 days\n\u2022 Cobicistat may replace ritonavir (not with TDF if CrCl below 70)\n\u2022 Pregnant: darunavir 600 mg + ritonavir 100 mg twice daily; do not use cobicistat\n\n**Supply:** give the first dose now. Then give the full 28 days, a 3\u20135 day starter pack with a plan for the rest, or a prescription (CDC 2025). Full supply is best when return is uncertain: ED starter packs have had low follow-up and completion. With a starter pack, write the prescription for the rest now or, if nothing will keep the patient from returning, at a visit at least 1 day before it runs out.',
        citation: [1, 2, 4],
        treatment: {
            firstLine: {
                drug: 'Biktarvy, or Dolutegravir + TAF/FTC or TDF/FTC',
                dose: 'Biktarvy 50/200/25 mg (1 tablet); or dolutegravir 50 mg + TAF/FTC 200/25 mg or TDF/FTC 300/200 mg',
                route: 'PO',
                frequency: 'Once daily',
                duration: '28 days',
                notes: 'Both are CDC 2025 preferred; give the first dose now and make sure the patient gets all 28 days',
            },
            alternative: {
                drug: 'TDF/FTC + Darunavir + Ritonavir',
                dose: 'TDF/FTC 300/200 mg + Darunavir 800 mg + Ritonavir 100 mg',
                route: 'PO',
                frequency: 'Once daily',
                duration: '28 days',
                notes: 'Alternative regimen. Pregnant: darunavir 600 mg + ritonavir 100 mg twice daily.',
            },
            monitoring: 'Contact within 24 hours. HIV Ag/Ab at baseline; HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks. No routine repeat creatinine, AST or ALT unless baseline abnormal or symptoms',
        },
        next: 'pep-followup',
        summary: 'Biktarvy, or dolutegravir + TAF/FTC or TDF/FTC, daily × 28 days. Make sure all 28 days are in hand',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 4: FOLLOW-UP
    // =====================================================================
    {
        id: 'pep-followup',
        type: 'result',
        module: 4,
        title: 'Follow-Up & Disposition',
        body: 'FOLLOW-UP SCHEDULE\n\u2022 Within 24 hours: call or see the patient to confirm they have the medication, are tolerating it and are taking it\n\u2022 Occupational exposure: see the worker again within 72 hours\n\u2022 4\u20136 weeks: HIV Ag/Ab plus HIV RNA\n\u2022 12 weeks after exposure: final HIV Ag/Ab plus HIV RNA\n\u2022 No 6-month HIV test\n\u2022 The 4\u20136 week test may be skipped if PEP started within 24 hours and no doses were missed (after nonoccupational exposure, only if not starting PrEP)\n\u2022 PEP declined after nonoccupational exposure: HIV Ag/Ab at 6 weeks and 3 months\n\nMEDICATION AND LABS\n\u2022 Complete all 28 days \u2014 stopping early reduces efficacy\n\u2022 No routine repeat creatinine, AST or ALT unless baseline was abnormal or symptoms suggest kidney or liver injury\n\u2022 Closer monitoring with pregnancy, kidney or liver disease, drug interactions or new symptoms\n\u2022 Pregnancy test at 4\u20136 weeks if pregnancy is possible\n\nHEPATITIS B & C FOLLOW-UP\n\u2022 Review baseline Hepatitis B [surface Ag](#/info/hbv-serology), [surface Ab](#/info/hbv-serology), [core Ab](#/info/hbv-serology) results\n\u2022 If susceptible (all negative): start HBV vaccine series; give HBIG if source HBV+\n\u2022 Not immune at baseline: repeat HBV serology at 6 months\n\u2022 Source HCV-positive or HCV status unknown: HCV RNA at 3\u20136 weeks; if negative, HCV Ab at 4\u20136 months. Early DAA treatment cures >95%\n\nSYPHILIS\n\u2022 If infection in the source cannot be ruled out: repeat serology at 4\u20136 weeks and 3 months\n\nOCCUPATIONAL EXPOSURES\n\u2022 Report to occupational health / employee health\n\nPrEP TRANSITION\n\u2022 For patients with ongoing HIV risk, transition to PrEP after completing PEP and confirming HIV-negative status\n\u2022 No gap needed between PEP and PrEP',
        recommendation: 'Make sure the patient has all 28 days of medication. Contact within 24 hours. HIV Ag/Ab plus HIV RNA at 4\u20136 weeks and 12 weeks. Review HBV serology and vaccinate if susceptible. Discuss PrEP for ongoing risk. For occupational exposures, report to employee health.',
        confidence: 'recommended',
        citation: [1, 2, 5, 6, 7],
    },
];
export const PEP_NODE_COUNT = PEP_NODES.length;
// -------------------------------------------------------------------
// Module Labels (for flowchart progress bar)
// -------------------------------------------------------------------
export const PEP_MODULE_LABELS = [
    'Exposure Assessment',
    'HIV Assessment',
    'Initiation',
    'Follow-Up',
];
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Critical Actions
// -------------------------------------------------------------------
export const PEP_CRITICAL_ACTIONS = [
    { text: 'Start PEP within 72 hours of exposure (sooner is better, most effective within 24h)', nodeId: 'pep-timing' },
    { text: 'CDC 2025 preferred nPEP regimens (28 days): bictegravir/emtricitabine/TAF (Biktarvy), or dolutegravir plus (TAF or TDF) plus (FTC or 3TC).', nodeId: 'pep-regimen' },
    { text: 'HIV transmission risk: receptive anal highest (1.4%), then insertive anal (0.11%), receptive vaginal (0.08%)', nodeId: 'pep-fluid' },
    { text: 'Baseline HIV Ag/Ab, HepB/C, creatinine, AST, ALT and pregnancy test at the first visit; do not hold the first dose for results', nodeId: 'pep-workup' },
    { text: 'Source patient testing: rapid HIV test (if consents), HepB/C status', nodeId: 'pep-source' },
    { text: 'PEP reduces transmission risk by >80% when taken correctly', nodeId: 'pep-start' },
    { text: 'Follow-up HIV Ag/Ab plus HIV RNA at 4-6 weeks and 12 weeks after exposure; no 6-month HIV test', nodeId: 'pep-followup' },
    { text: 'Do NOT wait for source patient HIV results to start PEP (can discontinue if source negative)', nodeId: 'pep-timing' },
    { text: 'Occupational exposure: sharps injury from HIV+ source = start PEP immediately', nodeId: 'pep-fluid' },
    { text: 'Common side effects: GI upset, headache, fatigue (usually resolve after first week)', nodeId: 'pep-regimen' },
];
// Evidence Citations
// -------------------------------------------------------------------
export const PEP_CITATIONS = [
    { num: 1, text: 'Tanner MR, et al. Antiretroviral PEP After Sexual, IDU, or Other Nonoccupational Exposure to HIV \u2014 CDC Recommendations, 2025. MMWR Recomm Rep 2025;74(RR-1):1\u201356.' },
    { num: 2, text: 'Kofman AD, et al. 2025 US PHS Guidelines for Management of Occupational Exposures to HIV. Infect Control Hosp Epidemiol. 2025;46(9):863-873.' },
    { num: 3, text: 'Kuhar DT, et al. Updated US PHS Guidelines for Management of Occupational Exposures to HIV. Infect Control Hosp Epidemiol. 2013;34(9):875-92.' },
    { num: 4, text: 'Gandhi RT, et al. Antiretroviral Drugs for Treatment and Prevention of HIV: 2022 IAS-USA Recommendations. JAMA. 2023;329(1):63-84.' },
    { num: 5, text: 'CDC. Preexposure Prophylaxis for the Prevention of HIV Infection \u2014 2021 Update. Clinical Practice Guideline.' },
    { num: 6, text: 'Workowski KA, et al. STI Treatment Guidelines, 2021. MMWR. 2021;70(4):1-187.' },
    { num: 7, text: 'Schillie S, et al. Prevention of HBV Infection: ACIP Recommendations. MMWR. 2018;67(1):1-31.' },
];
