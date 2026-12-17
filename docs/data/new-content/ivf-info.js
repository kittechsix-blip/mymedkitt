// myMedKitt: IVF Complications info pages (steps, stop, timeline, history and decoder, medication table, heterotopic, fertility clinic call).
// Citation numbers match IVF_CITATIONS in ../trees/ivf.ts. Pending clinical sign-off.
import { IVF_CITATIONS } from '../trees/ivf.js';
const pick = (...nums) => IVF_CITATIONS.filter((c) => nums.includes(c.num));
export const IVF_INFO_PAGES = {
    'ivf-steps': {
        id: 'ivf-steps',
        title: 'IVF Complications: Steps Summary',
        subtitle: 'Ask, rule out the five dangers, call the fertility clinic',
        citations: pick(1, 2, 3, 12, 16, 20, 21, 24, 25, 27, 44),
        sections: [
            { heading: '1 · Ask the 5 questions', body: 'Cycle stage, retrieval date, eggs retrieved, trigger type and date, transfer date and embryo count. [1][16][44] Open [First look](#/node/ivf-start) and the [Cycle Day tool](#/calculator/ivf-cycle-day).' },
            { heading: '2 · Shock or a rigid belly', body: 'After retrieval: bleeding into the belly. After transfer or with a positive test: ruptured ectopic or heterotopic pregnancy. Call gynecology now. [12][20][21] Open [Shock or peritonism](#/node/ivf-hemoperitoneum).' },
            { heading: '3 · Sudden one-sided pain', body: 'Torsion. A normal Doppler does not exclude it. [24][25][27] Open [Torsion](#/node/ivf-torsion).' },
            { heading: '4 · Bloated, little urine, short of breath', body: 'OHSS. Count days from the trigger and open the OHSS consult. This consult states no fluid plan. [1][2] Open [OHSS](#/node/ivf-ohss).' },
            { heading: '5 · Swollen limb or chest pain', body: 'Clots, including arm, neck, brain and eye. [2][3] Open [Clot risk](#/node/ivf-vte).' },
            { heading: '6 · Bleeding or pain after transfer', body: 'Ectopic or heterotopic until proven otherwise. An intrauterine pregnancy does not exclude it. [20][21] Open [Early pregnancy](#/node/ivf-early-preg).' },
            { heading: '7 · Call the fertility clinic', body: 'RCOG advises specialist advice for severe abdominal pain or fever after fertility treatment. [2] Open [Hand-off](#/node/ivf-dispo).' },
        ],
    },
    'ivf-stop': {
        id: 'ivf-stop',
        title: 'IVF Complications: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        citations: pick(2, 19, 20, 21, 24, 25, 27, 44, 45, 58),
        sections: [
            { heading: '🛑 Do NOT let a normal Doppler exclude torsion', body: 'Flow was normal in 27% to 61% of proven torsions in one study. No study tested stimulated ovaries. Torsion is a surgical diagnosis. [24][25][27] [Torsion](#/node/ivf-torsion).' },
            { heading: '🛑 Do NOT stop at an intrauterine pregnancy', body: 'After ART the adnexa may not be examined with diligence once an IUP is found, and a heterotopic pregnancy is missed. [19][20][21] [IUP seen](#/node/ivf-iup-seen).' },
            { heading: '🛑 Do NOT give methotrexate with a viable intrauterine pregnancy', body: 'It is contraindicated with a simultaneous IUP because of teratogenic effects. [21] [Guardrail](#/node/ivf-heterotopic).' },
            { heading: '🛑 Do NOT let the hCG trigger explain away a positive test', body: 'A positive test can be a real pregnancy (transfer, IUI or intercourse after the trigger). With pain or bleeding, work up for ectopic: [bleeding or pain after transfer](#/node/ivf-early-preg). The trigger can also interfere with tests; exogenous hCG falls over 24 to 48 hours. [44][45] [Positive test](#/node/ivf-hcg-false).' },
            { heading: '🛑 Do NOT give NSAIDs in OHSS', body: 'RCOG advises avoiding NSAIDs because of renal function. [2][58] [Severe OHSS](#/node/ivf-ohss-severe).' },
            { heading: '🛑 Do NOT dismiss dizziness, visual loss or neck pain after OHSS', body: 'RCOG: unusual symptoms may be an upper-body or arterial clot, even weeks after OHSS seems to have resolved. [2] [Upper-body clot](#/node/ivf-vte-upper).' },
        ],
    },
    'ivf-timeline': {
        id: 'ivf-timeline',
        title: 'IVF Complications: Timeline',
        subtitle: 'The cycle, the OHSS windows and which emergency when',
        citations: pick(1, 2, 5, 12, 20, 21, 36, 48),
        sections: [
            {
                heading: 'The IVF cycle and the OHSS windows',
                image: {
                    src: 'images/ivf/ivf-timeline.svg',
                    alt: 'Vertical drawing. Top: the steps in order, stimulation, trigger, retrieval, fresh or frozen transfer, luteal support, pregnancy test per clinic. Below: bars on a days-after-trigger axis showing early OHSS 4 to 7 days (ASRM) and within 7 days (RCOG), late OHSS 9 or more days (ASRM) and 10 or more days (RCOG), and the 12-hour bleeding window after retrieval.',
                    caption: 'IVF cycle and OHSS windows. Original work, Kittech Six.',
                },
                body: 'Day 0 is the trigger. ASRM and RCOG label the OHSS windows differently, and bleeding after retrieval is counted in hours from retrieval, not days from the trigger. [1][2][12] Open the [Cycle Day tool](#/calculator/ivf-cycle-day).',
            },
            {
                heading: 'Which emergency when',
                image: {
                    src: 'images/ivf/ivf-when.svg',
                    alt: 'Five stage cards from stimulation to any time later, each naming what to fear: stimulation (OHSS, torsion, clots, drug reactions), retrieval first 12 hours (bleeding), days after trigger (early and late OHSS), after transfer or positive test (ectopic or heterotopic pregnancy), and any time (clots, torsion, infection).',
                    caption: 'Which emergency when. Original work, Kittech Six.',
                },
                body: 'Torsion, pelvic infection and clots have no day window in our sources. A clot can come several weeks after OHSS seems to have resolved. [2][20][21] [Where is she in the cycle?](#/node/ivf-stage)',
            },
            {
                heading: 'The IVF steps, drawn',
                image: {
                    src: 'images/ivf/ivf-steps-diagram.png',
                    alt: 'Six hand-drawn panels: injection into an ovary, egg retrieval through the vagina, a sample cup, insemination, embryo culture and selection, and embryo transfer into the uterus',
                    caption: 'Hand-drawn overview of the IVF steps. Image: Dusdn5959, Wikimedia Commons, CC BY-SA 4.0, unmodified.',
                },
                body: 'It shows stimulation, retrieval, insemination, embryo selection and transfer. It does not show the trigger, OHSS windows, luteal support or the pregnancy test. [5][36][48]',
            },
            {
                heading: 'Image Credits',
                body: 'Cycle timeline: Original work, Kittech Six.\nWhich emergency when: Original work, Kittech Six.\nIVF steps diagram: Dusdn5959, "A diagram of the steps involved in IVF", Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:A_diagram_of_the_steps_involved_in_IVF.png. Unmodified. ShareAlike covers the image and any edit of it.\nMild OHSS ultrasound: Mikael Häggström, "Vaginal ultrasonography in mild ovarian hyperstimulation syndrome, sagittal", Wikimedia Commons, CC0 (https://creativecommons.org/publicdomain/zero/1.0/), https://commons.wikimedia.org/wiki/File:Vaginal_ultrasonography_in_mild_ovarian_hyperstimulation_syndrome_-_sagittal.jpg. Unmodified.\nOHSS ultrasound schematic: BruceBlaus, "Vaginal ultrasonography in OHSS, coronal", derived from Blausen 0602 Laparoscopy 02, Wikimedia Commons, CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/), https://commons.wikimedia.org/wiki/File:Vaginal_ultrasonography_in_OHSS_-_coronal.png. Resized.',
            },
        ],
    },
    'ivf-history': {
        id: 'ivf-history',
        title: 'IVF Complications: Questions and decoder',
        subtitle: 'What to ask, and what the clinic words mean',
        citations: pick(1, 2, 5, 6, 8, 16, 36, 44, 47, 48, 55, 65),
        sections: [
            {
                heading: 'Ask these 5 questions',
                body: '1. Cycle stage: stimulating, retrieved, transferred or pregnant. Early OHSS begins 4 to 7 days after the trigger (ASRM) or within 7 days (RCOG). Late OHSS is 9 or more days (ASRM) or 10 or more days (RCOG). [1][2]\n2. Retrieval date.\n3. Eggs retrieved. ASRM risk factors: more than 15 oocytes retrieved, more than 17 follicles over 10 mm at trigger, estradiol above 3,500 pg/mL at trigger. [1]\n4. Trigger type and date. An hCG trigger can make a pregnancy test positive. [44]\n5. Transfer date and number of embryos. Ectopic risk rises with embryo number. [16]',
            },
            {
                heading: 'Also ask',
                body: 'Prior OHSS, polycystic ovaries, antral follicle count above 24, AMH above 3.4 ng/mL (ASRM risk list). [1]\n\nWhether she is a gestational carrier or used donor eggs. The carrier has primacy of autonomy; share information with intended parents only with her consent. [65] [Gestational carrier](#/node/ivf-carrier)\n\nMedicines now: progesterone, estradiol, aspirin, LMWH. The clinic name and a 24-hour number.',
            },
            {
                heading: 'Jargon decoder',
                body: 'The app\'s own plain wording, anchored to the cited sources.\n\nOvulation induction: Pills (clomiphene, letrozole) or injections to make her ovulate. [47][55]\nIUI: Sperm placed in the uterus. No egg retrieval.\nTrigger: The final injection, hCG or a GnRH agonist, that gives the ovulatory dose. [1][5]\nStimulation: Gonadotropin injections that grow many follicles and enlarge the ovaries. [48]\nRetrieval: Needle aspiration of eggs by transvaginal ultrasound, usually under sedation. [6][8]\nFresh transfer: Embryo transfer soon after retrieval.\nFrozen transfer (FET): Transfer in a later cycle, with natural or programmed endometrial preparation.\nFreeze-all: All embryos frozen for later transfer. ESHRE recommends a GnRH agonist trigger with freeze-all for women at risk of OHSS. [5]\nLuteal support: Progesterone (vaginal, IM or oral), sometimes estradiol, hCG or a GnRH agonist. [36]\nDonor oocytes: Eggs from another woman.\nGestational carrier: She carries an embryo for intended parents.\nREI: The reproductive endocrinologist, the fertility specialist.',
            },
        ],
    },
    'ivf-meds': {
        id: 'ivf-meds',
        title: 'IVF Complications: Medication table',
        subtitle: 'Drug, class and the effects its label lists',
        citations: pick(36, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55),
        sections: [
            {
                heading: 'Drug, class, label effects',
                body: '| Drug | Class | ED-relevant label effects |\n|---|---|---|\n| Menotropins | Gonadotropin | OHSS, ovarian torsion, thromboembolism, multiple births; cramps, enlarged abdomen, headache, injection-site reaction [48] |\n| Cetrorelix, ganirelix | GnRH antagonist | Hypersensitivity including anaphylaxis from the first dose; OHSS (cetrorelix) [49][50] |\n| Leuprolide | GnRH agonist | Hot flashes, anxiety, blurred vision, pituitary apoplexy. Label read is for prostate cancer; IVF use is off-label [51] |\n| hCG (Ovidrel, Novarel) | Trigger | Can make a pregnancy test positive; OHSS, ovarian cyst rupture with hemoperitoneum, arterial thromboembolism [44][54] |\n| Estradiol | Estrogen | Retinal vascular thrombosis reported; contraindicated with active DVT or PE (valerate injection label) [52] |\n| Progesterone, vaginal | Luteal support | Pain after retrieval, abdominal pain, nausea, OHSS; thromboembolic warning [53] |\n| Progesterone in oil | Luteal support | Label text not read. IM versus vaginal: OR 1.24 for live birth, very low quality [36] |\n| Clomiphene | Ovulation induction | Visual symptoms; ovarian enlargement; multiple pregnancy including coexisting tubal and intrauterine [47] |\n| Letrozole | Ovulation induction | Label read is for breast cancer; fertility use is off-label; contraindicated in pregnancy [55] |',
            },
            {
                heading: 'How long luteal support runs',
                body: 'ASRM\'s patient fact sheet says progesterone may continue throughout the first trimester. It is patient-level text, not a Practice Committee statement, and no guideline stop date was found. [46]',
            },
            {
                heading: 'Drug cards',
                body: 'No fertility-drug cards are in the app yet. Existing cards used by this consult: [enoxaparin](#/drug/enoxaparin/VTE prophylaxis) and [methotrexate](#/drug/methotrexate/ectopic pregnancy).',
            },
        ],
    },
    'ivf-heterotopic': {
        id: 'ivf-heterotopic',
        title: 'IVF Complications: Heterotopic pregnancy',
        subtitle: 'The guardrail, the figures that disagree, the schematic',
        citations: pick(16, 17, 18, 19, 20, 21, 47),
        sections: [
            {
                heading: 'Guardrail',
                body: 'An intrauterine pregnancy seen on ultrasound does not exclude an ectopic pregnancy after ART. [20][21]\n\nMethotrexate is contraindicated with a simultaneous intrauterine pregnancy and should be avoided because of its teratogenic effects on the viable pregnancy. [21] Call gynecology and the fertility clinic. [Heterotopic node](#/node/ivf-heterotopic)',
            },
            {
                heading: 'Schematic',
                image: {
                    src: 'images/ivf/ivf-heterotopic.svg',
                    alt: 'Schematic of a uterus with a gestational sac inside, a fallopian tube with a ring-shaped tubal pregnancy, and an ovary with a corpus luteum. Caption: an intrauterine pregnancy seen does not exclude an ectopic after ART.',
                    caption: 'Schematic, not a scan. Original work, Kittech Six.',
                },
                body: 'A tubal pregnancy can be misread as a luteal cyst. Look for multiple corpora lutea and count the embryos transferred. [20][21]',
            },
            {
                heading: 'How common: the figures do not agree',
                body: '| Figure | What it is |\n|---|---|\n| 0.09% (485 of 553,577 ART pregnancies) | US registry, 2001-2011; 0.10% fresh nondonor, 0.06% other cycles [16] |\n| About 0.16% (207 vs 132,660) | US registry, 1999-2002; our arithmetic [17] |\n| About 1 in 100 | Review of published cases 1971-1993, not a rate with a denominator; repeated as "1% of pregnancies conceived via ART" [18][20] |\n| About 1.1% (184 of 16,483 women) | One center, early ultrasound after IVF-ET; our arithmetic [19] |\n| 0.04% (1 in 2,500) | UK ART pregnancies; second-hand via Farren [20] |\n| 0.05% (1 in 2,000) | UK early pregnancy units, not an ART denominator; second-hand [20] |\n| 0.003% (1 in 30,000) | Spontaneous; origin unverified [20] |',
            },
            {
                heading: 'Any ectopic after ART, by embryos transferred',
                body: '| Embryos | Fresh nondonor cycles |\n|---|---|\n| 1 | 1.6% |\n| 2 | 1.7% |\n| 3 | 2.2% (adjusted RR 1.33, 1.12 to 1.56) |\n| 4 or more | 2.5% (adjusted RR 1.49, 1.25 to 1.78) |\n\nOverall 1.7%, and it fell from 2.0% (2001) to 1.6% (2011). This includes heterotopic pregnancy. [16]',
            },
            {
                heading: 'Image Credits',
                body: 'Heterotopic schematic: Original work, Kittech Six.',
            },
        ],
    },
    'ivf-rei-call': {
        id: 'ivf-rei-call',
        title: 'IVF Complications: What to tell the fertility clinic',
        subtitle: 'One call, everything they need',
        citations: pick(1, 2),
        sections: [
            {
                heading: 'Why call',
                body: 'RCOG advises specialist advice from the fertility team for severe abdominal pain or fever after fertility treatment. [2]',
            },
            {
                heading: 'The checklist',
                body: 'The app\'s own checklist, not a study finding.\n\n1. Procedure and dates: stimulation start, trigger, retrieval, transfer.\n2. Trigger drug and date.\n3. Embryos transferred, and whether fresh or frozen.\n4. hCG values and dates.\n5. Vitals and exam.\n6. Ultrasound findings.\n7. Labs.\n8. What you have given.\n9. Your plan, and the question you need answered.\n10. If OHSS: the severity scheme you used, ASRM or RCOG. [1][2]',
            },
        ],
    },
};
