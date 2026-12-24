// myMedKitt: Vaginitis & Vaginal Discharge info pages: steps and stop.
// Citation numbers match VAGINITIS_CITATIONS.
// A copy of VAGINITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const VAGINITIS_CITATIONS = [
    { "num": 1, "text": "Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021: Diseases Characterized by Vulvovaginal Itching, Burning, Irritation, Odor, or Discharge. MMWR Recomm Rep. 2021;70(4):1-187. https://www.cdc.gov/std/treatment-guidelines/vaginal-discharge.htm" },
    { "num": 2, "text": "CDC. STI Treatment Guidelines 2021: Vulvovaginal Candidiasis. https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm" },
    { "num": 3, "text": "CDC. STI Treatment Guidelines 2021: Bacterial Vaginosis. https://www.cdc.gov/std/treatment-guidelines/bv.htm" },
    { "num": 4, "text": "CDC. STI Treatment Guidelines 2021: Trichomoniasis. https://www.cdc.gov/std/treatment-guidelines/trichomoniasis.htm" },
    { "num": 5, "text": "CDC. STI Treatment Guidelines 2021: Pelvic Inflammatory Disease. https://www.cdc.gov/std/treatment-guidelines/pid.htm" },
    { "num": 6, "text": "CDC. STI Treatment Guidelines 2021: Sexual Assault or Abuse of Children. https://www.cdc.gov/std/treatment-guidelines/sexual-assault-children.htm" },
    { "num": 7, "text": "North American Society for Pediatric and Adolescent Gynecology. Prepubertal Vulvovaginitis (patient handout). https://www.naspag.org/assets/docs/prepubertalvulvovaginitis_ap.pdf" },
    { "num": 8, "text": "Zuckerman A, Romano M. Clinical Recommendation: Vulvovaginitis. J Pediatr Adolesc Gynecol. 2016;29(6):673-679. https://pubmed.ncbi.nlm.nih.gov/27969009/" },
    { "num": 9, "text": "Kaufman MR, Ackerman AL, Amin KA, et al. The AUA/SUFU/AUGS Guideline on Genitourinary Syndrome of Menopause. J Urol. 2025;214(3):242-250. https://pubmed.ncbi.nlm.nih.gov/40298120/" },
    { "num": 10, "text": "Vodstrcil LA, Plummer EL, Fairley CK, et al. Male-Partner Treatment to Prevent Recurrence of Bacterial Vaginosis. N Engl J Med. 2025;392(10):947-957. https://pubmed.ncbi.nlm.nih.gov/40043236/" },
    { "num": 11, "text": "Ekinci S, Karnak İ, Tanyel FC, Çiftçi AÖ. Prepubertal vaginal discharge: vaginoscopy to rule out foreign body. Turk J Pediatr. 2016 (retrospective series of 20 girls). https://doi.org/10.24953/turkjped.2016.02.007" },
];
const pick = (...nums) => VAGINITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const VAGINITIS_INFO_PAGES = {
    'vaginitis-steps': {
        id: 'vaginitis-steps',
        title: 'Vaginitis: Steps Summary',
        subtitle: 'Rule out, test, treat',
        sections: [
            { heading: '1 · Rule out the dangerous causes', body: 'Pregnancy test, pelvic tenderness, foreign body, bleeding, ulcers. Open [Start](#/node/vgn-start), [which patient](#/node/vgn-screen) and [PID](#/node/vgn-pid). [5]' },
            { heading: '2 · Special groups', body: 'Open [pregnancy](#/node/vgn-pregnancy), [girl before puberty](#/node/vgn-child) and [after menopause](#/node/vgn-atrophic). [6][9]' },
            { heading: '3 · pH and wet mount', body: 'pH, saline slide, KOH slide, whiff test. A negative slide does not exclude infection. Open [pH and wet mount](#/node/vgn-tests). [1]' },
            { heading: '4 · Treat the cause', body: 'Open [yeast](#/node/vgn-yeast), [BV](#/node/vgn-bv), [trichomonas](#/node/vgn-trich) or [no organism](#/node/vgn-noninfectious). [2][3][4]' },
            { heading: '5 · Partners and follow-up', body: 'Trichomonas: treat all partners and retest at 3 months. BV: discuss partner treatment for recurrence. Yeast: partners need none. [2][3][4]' },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 9),
    },
    'vaginitis-stop': {
        id: 'vaginitis-stop',
        title: 'Vaginitis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT treat discharge without a pregnancy test', body: 'Pregnancy changes the drugs and the dangerous diagnoses. [Start](#/node/vgn-start) [2]' },
            { heading: '🛑 Do NOT call pelvic pain "just vaginitis"', body: 'Cervical motion, uterine or adnexal tenderness with no other cause: treat for PID. [PID](#/node/vgn-pid) [5]' },
            { heading: '🛑 Do NOT diagnose from the history alone', body: 'Symptoms overlap. Examine and test. [pH and wet mount](#/node/vgn-tests) [1]' },
            { heading: '🛑 Do NOT trust a negative wet mount', body: 'Microscopy is about 50% sensitive for trichomonas and yeast. [pH and wet mount](#/node/vgn-tests) [1]' },
            { heading: '🛑 Do NOT give oral fluconazole in pregnancy', body: 'Use a topical azole for 7 days. [Yeast in pregnancy](#/node/vgn-preg-yeast) [2]' },
            { heading: '🛑 Do NOT use single-dose metronidazole for women with trichomonas', body: 'The 7-day course cuts test-of-cure positives by half. [Trichomonas](#/node/vgn-trich) [4]' },
            { heading: '🛑 Do NOT forget the partners in trichomonas', body: 'Untreated partners cause reinfection. [Trichomonas](#/node/vgn-trich) [4]' },
            { heading: '🛑 Do NOT give a child presumptive STI treatment before testing', body: 'Collect specimens first and report suspected abuse. [Girl before puberty](#/node/vgn-child) [6]' },
            { heading: '🛑 Do NOT accept postmenopausal bleeding as dryness', body: 'It needs its own workup. [After menopause](#/node/vgn-atrophic) [9]' },
        ],
        citations: pick(1, 2, 4, 5, 6, 9),
    },
};
