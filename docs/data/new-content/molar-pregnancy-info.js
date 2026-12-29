// Molar Pregnancy info pages. Citation numbers match ../trees/molar-pregnancy.ts. Pending clinical sign-off.
// The same entries as MOLAR_PREGNANCY_CITATIONS, copied here so the info pages do not pull the consult file into the first load
// (scripts/molar-pregnancy.test.ts holds the two together).
const CITATIONS = [
    { num: 1, text: 'Tidy J, Seckl M, Hancock BW. Management of Gestational Trophoblastic Disease. RCOG Green-top Guideline No. 38. BJOG 2021;128:e1-e27. https://doi.org/10.1111/1471-0528.16266' },
    { num: 2, text: 'Ngan HYS, Seckl MJ, Berkowitz RS, et al. Diagnosis and management of gestational trophoblastic disease: 2025 update. Int J Gynecol Obstet 2025;171(S1):78-86. https://pmc.ncbi.nlm.nih.gov/articles/PMC12411817/' },
    { num: 3, text: 'FIGO staging for gestational trophoblastic neoplasia: 2026. Int J Gynecol Obstet 2026. A correction published 2026-12-25 has not been reviewed. https://pmc.ncbi.nlm.nih.gov/articles/PMC13505264/' },
    { num: 5, text: 'Soper JT. Gestational trophoblastic disease: current evaluation and management. Obstet Gynecol 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7813445/' },
    { num: 6, text: 'Joyce CM, et al. Advances in the diagnosis and early management of gestational trophoblastic disease. BMJ Medicine 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9978730/' },
    { num: 7, text: 'Braga A, et al. Diagnosis and surgical treatment of hydatidiform mole. Diagnostics 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12386084/' },
    { num: 8, text: 'NHS Greater Glasgow and Clyde. Gestational trophoblastic disease (molar pregnancy), guideline 423, version 3, reviewed 25 March 2026. https://www.rightdecisions.scot.nhs.uk/ggc-clinical-guidelines/gynaecology/gynaecology-guidelines/guidelines-a-z-all-gynaecology-guidelines/gestational-trophoblastic-disease-molar-pregnancy-423/' },
    { num: 10, text: 'NHS Lanarkshire. Contraception after pregnancy, version 1, approved 17 December 2025. https://www.rightdecisions.scot.nhs.uk/media/h3rh33ke/guideline-contraception-after-pregnancy.pdf' },
    { num: 12, text: 'Lang J, Byars D, Martin C 3rd, et al. Hook effect in gestational trophoblastic disease: an emergency department case presentation. JACEP Open 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9597097/' },
    { num: 14, text: 'Winder AD, Mora AS, Berry E, et al. The "hook effect" causing a negative pregnancy test in a patient with an advanced molar pregnancy. Gynecol Oncol Rep 2017. https://pmc.ncbi.nlm.nih.gov/articles/PMC5475266/' },
];
const pick = (...nums) => CITATIONS.filter((c) => nums.includes(c.num));
const CC_BY = 'https://creativecommons.org/licenses/by/4.0/';
const BRAGA = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12386084/';
const HAGGSTROM = 'https://commons.wikimedia.org/wiki/File:Molar_pregnancy.jpg';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
export const MOLAR_PREGNANCY_INFO_PAGES = {
    'molar-steps': {
        id: 'molar-steps',
        title: 'Molar Pregnancy: Steps',
        subtitle: 'Stabilize, confirm, evacuate, follow hCG',
        citations: pick(1, 2, 3, 5, 7, 8),
        sections: [
            { heading: '1. Stabilize', body: 'Treat bleeding, blood pressure, thyroid storm, distress or pain first. [1][5]\n\n[Emergencies](#/node/molar-emergency)' },
            { heading: '2. Suspect', body: 'Bleeding, severe vomiting, large uterus, early preeclampsia, very high hCG. [1][7]\n\n[Clues](#/node/molar-suspect)' },
            { heading: '3. Work up', body: 'hCG, blood tests, crossmatch and pelvic ultrasound. [5][7]\n\n[Workup](#/node/molar-workup)' },
            { heading: '4. Call gynecology', body: 'Suction evacuation as an inpatient. [1][8]\n\n[Evacuation](#/node/molar-treatment)' },
            { heading: '5. Rh', body: 'Rh negative: give Rho(D) immune globulin. [2][8]\n\n[Rh](#/node/molar-rh)' },
            { heading: '6. Disposition', body: 'Tissue to pathology and clear return precautions. [8]\n\n[Disposition](#/node/molar-dispo)' },
            { heading: '7. Follow hCG', body: 'A plateau or rise can mean neoplasia. [3]\n\n[After a mole](#/node/molar-after)' },
        ],
    },
    'molar-stop': {
        id: 'molar-stop',
        title: 'Molar Pregnancy: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        citations: pick(1, 5, 7, 8, 10),
        sections: [
            { heading: '🛑 Do NOT rule it out with a normal hCG or scan', body: 'Partial and early moles can have normal values and look like a miscarriage. [1][7][8] [Clues](#/node/molar-suspect).' },
            { heading: '🛑 Do NOT trust a negative urine test if the picture fits', body: 'Very high hCG can read falsely negative. [7] [Dilute the sample](#/node/molar-workup).' },
            { heading: '🛑 Do NOT arrange medical evacuation', body: 'Suction evacuation is the method of choice. The exception is a partial mole with large fetal parts. [1] [Evacuation](#/node/molar-treatment).' },
            { heading: '🛑 Do NOT start oxytocin, misoprostol or ergometrine in the ED in a stable patient', body: 'They may push trophoblast into the circulation. [1][8] Cervical preparation right before evacuation is safe and is gynecology\'s call. [1] [Evacuation](#/node/molar-treatment).' },
            { heading: '🛑 Do NOT biopsy a vaginal lesion', body: 'It can bleed massively. [1][5] [Emergencies](#/node/molar-emergency).' },
            { heading: '🛑 Do NOT forget thyroid function before anesthesia', body: 'Induction can bring on thyroid storm. [7] [Emergencies](#/node/molar-emergency).' },
            { heading: '🛑 Do NOT label it a simple miscarriage', body: 'Send tissue to pathology. Histology makes the diagnosis. [1][8] [Disposition](#/node/molar-dispo).' },
            { heading: '🛑 Do NOT place an IUD while hCG is raised', body: 'Wait for a normal hCG unless the specialist advises otherwise. [10] [After a mole](#/node/molar-after).' },
        ],
    },
    'molar-hcg': {
        id: 'molar-hcg',
        title: 'Molar Pregnancy: hCG',
        subtitle: 'Very high values and the hook effect',
        citations: pick(6, 7, 12, 14),
        sections: [
            { heading: 'What the number means', body: 'Over 100,000 IU/L suggests a mole. A lower value does not exclude it, especially a partial or early mole. [6][7]' },
            { heading: 'Hook effect', body: 'Extremely high hCG, above about 500,000 IU/L, can read falsely low or negative. [6][7]\n\nOne ED patient had a negative urine test with a serum hCG over 1,000,000 mIU/mL. [12]' },
            { heading: 'How to ask for dilution', body: 'Call the lab: "I suspect a molar pregnancy with a very high hCG. Please dilute the serum and run it again." [7][14]\n\nDo this when the exam and ultrasound suggest a mole but the hCG is negative or lower than expected. [7]' },
        ],
    },
    'molar-us': {
        id: 'molar-us',
        title: 'Molar Pregnancy: Ultrasound',
        subtitle: 'What a mole looks like, and what mimics it',
        citations: pick(1, 2, 7, 8),
        sections: [
            {
                heading: 'Cluster of cysts',
                image: {
                    src: 'images/molar-pregnancy/complete-mole-haggstrom.jpg',
                    alt: 'Transvaginal ultrasound of a uterus filled with bright tissue containing many small round black spaces.',
                    caption: 'Molar pregnancy (the source does not say complete or partial). Image: Mikael Häggström, Wikimedia Commons, CC0.',
                    sourceUrl: HAGGSTROM,
                    licenseUrl: CC0,
                },
                body: 'Cystic placental tissue with no fetal parts suggests a complete mole. The classic honeycomb look is uncommon in the first trimester. [2]',
            },
            {
                heading: 'Early complete mole',
                image: {
                    src: 'images/molar-pregnancy/early-complete-mole-braga.jpg',
                    alt: 'Transvaginal ultrasound at 8 weeks showing a bright mass filling the uterine cavity with many tiny cysts and no embryo.',
                    caption: 'Complete mole at 8 weeks: bright mass with small cysts, no embryo. Image: Braga A et al., Diagnostics 2025, CC BY 4.0, unmodified.',
                    sourceUrl: BRAGA,
                    licenseUrl: CC_BY,
                },
                body: 'It can look like an empty sac or a failed pregnancy. [1][7]',
            },
            {
                heading: 'Partial mole',
                image: {
                    src: 'images/molar-pregnancy/partial-mole-braga.jpg',
                    alt: 'Ultrasound showing a fetus in a gestational sac beside a thick placenta with two round cystic spaces.',
                    caption: 'Partial mole, about 15 weeks: non-viable fetus and two cystic spaces in the placenta. Image: Braga A et al., Diagnostics 2025, CC BY 4.0, cropped.',
                    sourceUrl: BRAGA,
                    licenseUrl: CC_BY,
                },
                body: 'Enlarged or cystic placenta, sometimes with an empty sac or a delayed miscarriage. [1]',
            },
            { heading: 'Look-alikes', body: '• Incomplete or missed miscarriage\n• Anembryonic pregnancy\n• Uterine fibroids\n• Ectopic pregnancy [7]' },
            { heading: 'A normal-looking scan does not exclude it', body: 'Before removal, ultrasound identified 86% of complete and 41% of partial moles. [1][8] These figures are not from emergency physician bedside scans.' },
            {
                heading: 'Image Credits',
                body: `Molar pregnancy, transvaginal: Mikael Häggström, [Molar pregnancy](${HAGGSTROM}), Wikimedia Commons, [CC0](${CC0}). Unmodified.\n\nComplete mole and partial mole: Braga A, Chagas M, Asrani M, Soares JP, Sun SY, Araujo Júnior E, Mattar R, Amim Junior J, Rezende-Filho J, Horowitz NS, Berkowitz RS, [Diagnostics 2025](${BRAGA}), Figures 3 and 4, [CC BY 4.0](${CC_BY}). Figure 3 unmodified; Figure 4 cropped at the top.`,
            },
        ],
    },
};
