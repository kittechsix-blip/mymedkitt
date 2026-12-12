// myMedKitt: Penile Emergencies info pages (steps summary with image credits, Do NOT, paraphimosis ladder, dorsal slit, penile block card,
// ring removal, fracture check, infection regimen picker, amputated part card).
// Citation numbers match the tree's PENILE_EMERGENCIES_CITATIONS. Doses and regimens are printed only where a cited source states them.
import { PENILE_EMERGENCIES_CITATIONS } from '../trees/penile-emergencies.js';
const pick = (...nums) => PENILE_EMERGENCIES_CITATIONS.filter((c) => nums.includes(c.num));
const IMG_CROSS = {
    src: 'images/penile-emergencies/Penis_cross_section.svg',
    alt: 'Cross-section of the penis labeled with skin, superficial Dartos fascia, areolar tissue, deep Buck fascia and tunica albuginea around two corpora cavernosa, the dorsal nerve, arteries and veins above, and the corpus spongiosum with the urethra below',
    caption: 'Layers of the penile shaft in cross-section: Buck\'s fascia and the tunica albuginea around the corpora cavernosa; dorsal vein, artery and nerve above; urethra below. Figure: Mcstrother, CC BY 3.0, via Wikimedia Commons.',
};
const IMG_BLOCK = {
    src: 'images/penile-emergencies/penile-block.svg',
    alt: 'Dorsal penile nerve block: dorsal view with injection sites at the base at about 10 and 2 o\'clock, and a base cross-section with needles under Buck fascia avoiding the dorsal midline',
    caption: 'Dorsal penile nerve block: injection sites at the base at about 10 and 2 o\'clock (A) and a section at the base showing the needles under Buck fascia, lateral to the dorsal midline (B). Original illustration (Kittech Six).',
};
export const PENILE_EMERGENCIES_INFO_PAGES = [
    {
        id: 'pen-summary',
        title: 'Penile Emergencies: Steps Summary',
        subtitle: 'Glans first, urethra before catheter, the part in iced water',
        sections: [
            { heading: '1 · First look', body: 'Check the glans: dusky, cold or numb is time-critical. [6] A toxic patient with spreading redness or crepitus has necrotizing infection until excluded. [28] Give analgesia early. [1] Open [First look](#/node/pen-start).' },
            { heading: '2 · Paraphimosis', body: 'Compress and reduce, then sugar, hyaluronidase or puncture, then aspiration, then dorsal slit. [1] Always put the foreskin back after a catheter. [3] Open [Recognise](#/node/pen-para-recognize), [Compression](#/node/pen-para-compress) and [After care](#/node/pen-para-after).' },
            { heading: '3 · Foreskin and glans', body: 'Never force a narrow foreskin back. [3] The EAU steroid regimen is 0.05 to 0.1% twice daily for four to eight weeks; Cochrane rates the evidence low-certainty. [2][3] Open [Foreskin problems](#/node/pen-phim-entry) and [Balanoposthitis](#/node/pen-bal-cause).' },
            { heading: '4 · Fracture', body: 'Snap, immediate detumescence and swelling is a clinical diagnosis: urology for exploration, within 24 hours of presentation per the EAU. [4][5] Check the urethra first if there is blood at the meatus, hematuria or he cannot void. [4] Open [Fracture](#/node/pen-fx-entry) and [Urethral injury](#/node/pen-urethral).' },
            { heading: '5 · Amputation, wounds, bites', body: 'Pressure or tourniquet at the stump; part in saline gauze, bag, iced water, never direct on ice; reimplant within 24 hours. [5] Genital animal bites get antibiotic prophylaxis; assess rabies and tetanus. [32] Open [Amputation](#/node/pen-amp-part), [Wounds](#/node/pen-lac) and [Bites](#/node/pen-bite).' },
            { heading: '6 · Rings, threads, foreign bodies', body: 'Grade with Bhat, aspirate the glans, string method, cutting tools. [6][7][8] Hair thread: loupes, blunt probe and scissors, or depilatory cream; urgent referral if not easily removed. [34] Open [Constriction](#/node/pen-strang-entry), [Grade](#/node/pen-strang-grade) and [Ladder](#/node/pen-strang-ladder).' },
            { heading: '7 · Vein, device, bleeding', body: 'Mondor disease is self-limited and managed conservatively. [11] Prosthesis problems go to urology. [14] Bleeding after circumcision: pressure, think vitamin K deficiency and hemophilia. [35][36] Open [Vein, device, bleeding](#/node/pen-vasc-entry).' },
            { heading: '8 · Prostatitis', body: 'Gentle rectal exam, no massage, no biopsy; cultures; admit on any table 4 criterion; image if fever persists past 36 hours. [9] Open [Prostatitis](#/node/pen-pros-work) and [Disposition](#/node/pen-dispo-urology).' },
            { heading: 'Already in the app', body: '[Priapism](#/tree/priapism), [Zipper Entrapment](#/tree/penile-zipper-release), [STI Comprehensive](#/tree/sti-comprehensive), [Syphilis](#/tree/syphilis), [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis), [Urinary Retention](#/tree/urinary-retention), [VKDB](#/tree/vkdb). [26][27][28][29][30][31]' },
            {
                heading: 'Image credits',
                body: 'Paraphimosis photograph: Drvgaikwad, CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/), Wikimedia Commons File:Paraphimosis.jpg. Resized.\n\nKikiros classification of phimosis: George M, Gibson J, Khan A, Modgil V, Pearce I, Stasinou T, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), Wikimedia Commons File:PhimosisGrades.jpg, from doi:10.1002/tre.70003. Resized.\n\nPenile fracture photograph: Yan C, Liang BX, Huang HB, Liang BR, Zhou Z, Wang LJ, Yang ZQ, Xian SX, Int Braz J Urol 2019;45(1):183-186, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), Wikimedia Commons File:Penile_fracture_resembling_an_eggplant.jpg. Not edited.\n\nBalanoposthitis photograph: MFN24, CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/), Wikimedia Commons File:Severe_balanoposthitis.jpg. Resized.\n\nPenile cross-section: Mcstrother, CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/), Wikimedia Commons File:Penis_cross_section.svg. Not edited.\n\nDorsal penile nerve block drawing: original work, Kittech Six.',
                image: IMG_CROSS,
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38),
    },
    {
        id: 'pen-stop',
        title: 'Penile Emergencies: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '\u{1F6D1} Do NOT use epinephrine-containing anesthetic for a penile block', body: 'The penis is supplied by end arteries. The lidocaine and bupivacaine-with-epinephrine labels both warn to restrict epinephrine solutions in areas supplied by end arteries, naming the penis. [15][17] Use plain solution. [Penile block card](#/info/pen-block).' },
            { heading: '\u{1F6D1} Do NOT force a narrow foreskin back', body: 'Forced retraction of a narrow foreskin may cause scar formation and secondary pathological phimosis. [3] [Foreskin problems](#/node/pen-phim-entry).' },
            { heading: '\u{1F6D1} Do NOT pass a catheter before evaluating the urethra', body: 'Blood at the meatus, gross hematuria or inability to void after penile trauma needs urethral evaluation first. [4] [Urethral injury](#/node/pen-urethral).' },
            { heading: '\u{1F6D1} Do NOT leave the foreskin retracted after a catheter or exam', body: 'Reduce the foreskin back over the glans to prevent paraphimosis. [3] [After reduction](#/node/pen-para-after).' },
            { heading: '\u{1F6D1} Do NOT wait for imaging, or discharge a classic fracture', body: 'The diagnosis is clinical when the history is classic, and prompt exploration and repair lowers the risk of erectile dysfunction and curvature. [4][5] [Fracture repair](#/node/pen-fx-repair).' },
            { heading: '\u{1F6D1} Do NOT put the amputated part directly on ice', body: 'Wash with saline, wrap in saline-soaked gauze, place in a sterile bag and immerse in iced water; the part must not touch the ice. [5] [Amputation](#/node/pen-amp-part).' },
            { heading: '\u{1F6D1} Do NOT massage or biopsy the prostate in suspected acute prostatitis', body: 'Vigorous prostatic massage can induce bacteremia and sepsis, and prostate biopsy risks septicemia. [9] [Prostatitis work-up](#/node/pen-pros-work).' },
            { heading: '\u{1F6D1} Do NOT use depilatory cream on mucosa or on thread or fabric', body: 'It is contraindicated on mucosal surfaces and will not treat strangulation by thread or fabric. [34] [Hair or thread tourniquet](#/node/pen-hair).' },
            { heading: '\u{1F6D1} Do NOT needle or aspirate near a penile prosthesis without urology', body: 'Call the implanting urology service first. [14] [Prosthesis](#/node/pen-prosth).' },
            { heading: '\u{1F6D1} Do NOT call a toxic penile infection simple balanitis', body: 'Spreading redness, crepitus or systemic toxicity is necrotizing infection until excluded. [28] [Necrotizing infection](#/node/pen-necrotizing).' },
        ],
        citations: pick(3, 4, 5, 9, 14, 15, 17, 28, 34),
    },
    {
        id: 'pen-paraphimosis-ladder',
        title: 'Paraphimosis Reduction Ladder',
        subtitle: 'In order, with analgesia first',
        sections: [
            {
                heading: 'Before you start',
                body: 'Check the glans: dusky, cold, numb or ulcerated means call urology now. [3] Analgesia: [penile block card](#/info/pen-block). Children: topical 2% lidocaine gel or EMLA for several minutes to an hour. [1]',
                image: {
                    src: 'images/penile-emergencies/Paraphimosis.jpg',
                    alt: 'Clinical photograph of paraphimosis: the foreskin is retracted behind a swollen, red glans and forms a constricting ring, marked by a blue arrow',
                    caption: 'Paraphimosis of four days duration in a 45-year-old diabetic patient; the arrow marks the constricting ring. Photo: Drvgaikwad, CC BY 3.0, via Wikimedia Commons (resized).',
                },
            },
            { heading: '1 · Compress, then reduce', body: 'Plastic wrap with intermittent ice until swelling falls; elastic dressing from glans to base for five to seven minutes; or gloved circumferential hand pressure. Then bring the foreskin forward. [1]' },
            { heading: '2 · Edema adjuncts', body: 'Granulated sugar on the foreskin and glans; hyaluronidase injected into the foreskin (ask pharmacy for the dose); hypodermic needle puncture of the edematous foreskin. [1]' },
            { heading: '3 · Aspiration', body: 'Temporary rubber tourniquet at the base; 18-gauge needle; aspirate corporal blood. Experienced operator only. [1]' },
            { heading: '4 · Dorsal slit', body: 'Local anesthetic; two hemostats at 12 o\'clock for two minutes; incise between them; 4-0 absorbable suture. [1] Steps: [Dorsal slit](#/info/pen-dorsal-slit).' },
            { heading: 'After', body: 'Urology consultation; circumcision later to prevent recurrence. [1] After every catheter, bring the foreskin forward. [3]' },
        ],
        citations: pick(1, 3),
    },
    {
        id: 'pen-dorsal-slit',
        title: 'Dorsal Slit: Steps and Kit',
        subtitle: 'Last rung of the paraphimosis ladder',
        sections: [
            { heading: 'Kit', body: '- Local anesthetic (plain; see the [penile block card](#/info/pen-block))\n- Two straight hemostats\n- A blade or sharp scissors\n- 4-0 absorbable suture\n\n[1]' },
            { heading: 'Steps', body: '1. Anesthetize. Use an experienced operator. [1]\n2. Apply two straight hemostats to crush the foreskin at the 12 o\'clock position, perpendicular to the corona. [1]\n3. Wait two minutes. [1]\n4. Sharply incise the foreskin between the hemostats to release the constricting band. [1]\n5. Approximate the incisions with 4-0 absorbable suture. [1]' },
            { heading: 'Then', body: 'Urology consultation; circumcision later. [1] If you do not do this procedure, call urology: [paraphimosis ladder](#/node/pen-para-slit).' },
        ],
        citations: pick(1),
    },
    {
        id: 'pen-block',
        title: 'Penile Block Card',
        subtitle: 'Dorsal penile nerve block, plain lidocaine',
        sections: [
            {
                heading: 'Agent and rule',
                body: '**1% lidocaine WITHOUT epinephrine.** The penis is supplied by end arteries, and the labels warn to restrict epinephrine solutions there. [15][17] Drug entry: [Lidocaine](#/drug/lidocaine/dorsal penile nerve block).',
                image: IMG_BLOCK,
            },
            { heading: 'Technique and confirming anesthesia', body: 'Needle, landmarks, volumes and onset time are in the Priapism consult: [block technique](#/tree/priapism/node/priapism-penile-block-technique), then [confirm anesthesia](#/tree/priapism/node/priapism-penile-block-complete).', image: IMG_CROSS },
            { heading: 'Maximum dose', body: 'The label maximum for plain lidocaine (adult label figure) is 4.5 mg/kg and in general 300 mg. [15] Bupivacaine plain: do not exceed 400 mg in 24 hours; the label gives no mg/kg figure. [16] Count every injection toward the total: [local anesthetic calculator](#/calculator/pen-la-max), which shows the adult label figure and the more cautious figure together.' },
            { heading: 'Children', body: 'Choe notes a topical anesthetic (2% lidocaine gel or EMLA) for infants and children before penile manipulation. [1] Ask pharmacy or anesthesia for a weight-based plan.' },
            { heading: 'Lower maximums in the literature', body: 'A 2025 systematic review of penile-block toxicity quotes lower maximums without epinephrine: lidocaine 3 mg/kg and bupivacaine 2 mg/kg. It attributes them to a secondary reference (Christie et al.), so the label figures above remain the computed ones, and the lower figure is the more cautious. [39]' },
        ],
        citations: pick(1, 15, 16, 17, 39),
    },
    {
        id: 'pen-ring-removal',
        title: 'Ring and Constriction Removal',
        subtitle: 'Grade first, then the ladder',
        sections: [
            {
                heading: 'Bhat grade',
                body: '- **I:** edema of the distal penis. No evidence of skin ulceration or urethral injury. [6][8]\n- **II:** injury to skin and constriction of corpus spongiosum, no evidence of urethral injury. Distal penile edema with decreased penile sensation. [8]\n- **III:** injury to skin and urethra, but no urethral fistula. Loss of distal penile sensation. [8]\n- **IV:** complete division of corpus spongiosum leading to urethral fistula and constriction of corpus cavernosum with loss of distal penile sensation. [8]\n- **V:** gangrene, necrosis, or complete amputation of the distal penis. [6]\n\nLow grade is I to III; high grade (IV and V) likely needs surgery. [7]',
            },
            { heading: '1 · Analgesia', body: '[Penile block card](#/info/pen-block).' },
            { heading: '2 · Decompress', body: '18-gauge needle into the glans, aspirate corporal blood. About 10 mL drained in one report and allowed the distal ring off. [7][8] Single case reports.' },
            { heading: '3 · String method', body: 'Thread passed between the dorsal penile surface and the ring (mosquito forceps), proximal end secured; distal thread wrapped around the edematous penis; keep draining; unwind the proximal thread gradually so the ring advances and comes off. [7]\n\n**It worked in one case report** (rigid metal ring, low grade) **and failed in another** (silk thread, four stainless steel rings). [7][8]' },
            { heading: '4 · Cutting tools', body: 'Ring cutter, bolt cutter, angle grinder, scissors were used in reported cases. [6] Ring cutters were ineffective on hard stainless steel. [8] Shield the skin and keep the metal cool.' },
            { heading: '5 · Still stuck', body: 'The four-ring case needed general anesthesia, corporal aspiration, temporary base compression and partial cutting. [8] Urology and the operating room.' },
            { heading: 'After removal', body: 'Skin, sensation, urethra, voiding. Reported sequelae include circumcision, partial penectomy, urethroplasty and skin graft. [6]' },
        ],
        citations: pick(6, 7, 8),
    },
    {
        id: 'pen-fracture-check',
        title: 'Penile Fracture Check',
        subtitle: 'Features, imaging, urethra and timing',
        sections: [
            {
                heading: 'Layers',
                body: 'Penile fracture is rupture of the cavernosal tunica albuginea, which may come with a subcutaneous hematoma and lesions of the corpus spongiosum or urethra in 10 to 22% of patients. [5]',
                image: IMG_CROSS,
            },
            { heading: 'Suspect when', body: 'Penile ecchymosis, swelling, a cracking or snapping sound during intercourse or manipulation, and immediate detumescence. [4] Rolling sign: a firm, immobile hematoma, palpable as the penile skin is rolled over it. [38]' },
            { heading: 'Imaging', body: 'Not needed when classic. Ultrasound may be used when equivocal (expert opinion); MRI is superior to ultrasound. [4][5]' },
            { heading: 'Urethral check', body: 'Blood at the meatus, gross hematuria or inability to void: evaluate the urethra, see [urethral injury](#/node/pen-urethral). The EAU reports urethral injury in about 15% (range 1 to 38%). [4][5]' },
            { heading: 'Mimics', body: 'Rupture of the dorsal artery and veins is the most common mimic, and it is usually indistinguishable from corporal rupture except by cavernosography. A presumed fracture without rapid detumescence or the classic snap is more likely to have a negative exploration. [38] If unsure, urology decides.' },
            { heading: 'Timing', body: 'Prompt exploration and repair; the EAU says within 24 hours of presentation, and a late presentation should not prevent exploration. [4][5] [Fracture repair](#/node/pen-fx-repair).' },
        ],
        citations: pick(4, 5, 37, 38),
    },
    {
        id: 'pen-abx',
        title: 'Infection Regimen Picker',
        subtitle: 'Regimens by indication',
        sections: [
            { heading: 'Balanitis and balanoposthitis', body: 'Choose by cause (candidal, anaerobic or aerobic including group A streptococcal) with your local antibiogram and pharmacy. BASHH 2026 advises reducing unnecessary empirical antimicrobials. [21] [Balanoposthitis](#/node/pen-bal-cause).' },
            { heading: 'Shaft cellulitis', body: 'Choose by cause with your local antibiogram. Toxic or crepitus: necrotizing pathway. [28]' },
            { heading: 'Bites', body: 'Animal bite at a high-risk site such as the genitalia: amoxicillin-clavulanate 875 mg/125 mg every 12 hours in adults, 45 mg per kg per day divided every 12 hours in children; alternatives are clindamycin plus ciprofloxacin (adults) or clindamycin plus trimethoprim/sulfamethoxazole (children). [32] Human bite: prophylactic antibiotics reduced infection in a systematic review; agree the agent with pharmacy. [33] Consider rabies and tetanus; offer hepatitis B and HIV prophylaxis after human bites. [5][32] [Bites](#/node/pen-bite).' },
            { heading: 'Penetrating injury', body: 'Consider peri- and postoperative antibiotics per local guidelines. [5]' },
            { heading: 'Acute prostatitis, outpatient', body: 'Men younger than 35 years who are sexually active, and men older than 35 years with high-risk sexual behavior, should get a regimen that covers N. gonorrhoeae and C. trachomatis [9]. Group A: [ceftriaxone](#/drug/ceftriaxone/prostatitis) 500 mg IM once (1 g if 150 kg or more), CDC 2021 [24]; the 2016 table printed 250 mg [9]. Or cefixime 400 mg orally. Then [doxycycline](#/drug/doxycycline/prostatitis) 100 mg twice daily for 10 days. Group B: [ciprofloxacin](#/drug/ciprofloxacin/prostatitis) 500 mg twice daily for 10 to 14 days, or [levofloxacin](#/drug/levofloxacin/prostatitis) 500 to 750 mg daily for 10 to 14 days; alternative [TMP-SMX](#/drug/tmp-smx/prostatitis) 160/800 mg twice daily for 10 to 14 days. [9]' },
            { heading: 'Acute prostatitis, admitted', body: 'Risk factors for antibiotic resistance: IV broad-spectrum regimen [9]. Group C regimens: ciprofloxacin 400 mg IV every 12 hours; or levofloxacin 500 to 750 mg IV every 24 hours; or ceftriaxone 1 to 2 g IV every 24 hours plus levofloxacin 500 to 750 mg IV every 24 hours; or piperacillin-tazobactam 3.375 g IV every 6 hours. Until afebrile, then the Group B oral regimen for 2 to 4 weeks. Group D: piperacillin-tazobactam 3.375 g IV every 6 hours plus an aminoglycoside (gentamicin 7 mg/kg or amikacin 15 mg/kg IV every 24 hours); in the transurethral-manipulation and fluoroquinolone-exposure rows the aminoglycoside is added if clinically unstable. [9]' },
            { heading: 'Gonorrhea (STI risk)', body: 'CDC 2021: ceftriaxone 500 mg IM once under 150 kg; 1 g at 150 kg or more. [24] This differs from the 250 mg in the 2016 prostatitis table; both are shown. Other STI regimens: [STI Comprehensive](#/tree/sti-comprehensive). [27]' },
            { heading: 'Prosthesis infection', body: 'Removal and antibiotics, or removal with salvage replacement. [14]' },
            { heading: 'Urethral foreign body', body: 'Per your local protocol and urology advice. [22]' },
        ],
        citations: pick(5, 9, 14, 21, 22, 24, 27, 28, 32, 33),
    },
    {
        id: 'pen-amputation-card',
        title: 'Amputated Part Card',
        subtitle: 'Stump, part, transfer',
        sections: [
            { heading: 'Stump', body: 'Place a pressure dressing or tourniquet around the penile stump to prevent excessive blood loss. Resuscitate. [5]' },
            { heading: 'The part', body: '1. Wash with sterile saline.\n2. Wrap in saline-soaked gauze.\n3. Place in a sterile bag.\n4. Immerse the bag in iced water.\n\n**The part must not come into direct contact with ice.** [5] The AUA standard describes a plastic bag on ice during transport; the EAU adds the no-direct-contact rule, which is the one printed here. [4][5]' },
            { heading: 'Time and transfer', body: 'Surgical reimplantation should be considered for all patients and done within 24 hours of amputation. [5] Call urology and the replantation center and transfer now. [4]' },
            { heading: 'After', body: 'Self-inflicted injury: psychiatric evaluation once stable. See [amputation](#/node/pen-amp-part).' },
        ],
        citations: pick(4, 5),
    },
];
