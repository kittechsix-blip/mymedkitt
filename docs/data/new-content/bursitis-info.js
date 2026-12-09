// myMedKitt: Bursitis info pages (summary and image credits, sites atlas, antibiotics, aspiration, steroid checklist, surgery and referral).
// Citation numbers match the tree's BURSITIS_CITATIONS. Abstract-only and secondary-read sources are labeled there.
// No bursitis-specific doses are stated: none of the sources reviewed gives them. Drug cards hold the doses.
import { BURSITIS_CITATIONS } from '../trees/bursitis.js';
const pick = (...nums) => BURSITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const BURSITIS_INFO_PAGES = [
    {
        id: 'bursitis-summary',
        title: 'Bursitis: Steps Summary',
        subtitle: 'Septic versus aseptic, aspirate first, who needs surgery',
        sections: [
            { heading: '1 · Bursa or joint', body: 'Conditions mistaken for bursitis include joint effusion, septic and inflammatory arthritis, cellulitis and Morel-Lavallee lesions. [1] The full-motion discriminator is commonly taught but no study has tested it. [4] Open [Red flags](#/node/bur-redflags).' },
            { heading: '2 · Aspirate before antibiotics', body: 'When septic bursitis is suspected or the cause is uncertain, aspirate under sterile conditions, 18 to 22 gauge, Z-track, and send cell count, Gram stain, culture, glucose and crystals. [1] Open [Aspiration](#/node/bur-aspirate).' },
            { heading: '3 · Septic bursitis', body: 'First-generation cephalosporin or penicillinase-resistant penicillin; clindamycin or TMP-SMX if allergic; IV vancomycin if MRSA is likely. [1] Systemic signs or immunocompromise: admit. Commonly 10 to 14 days. [1] Open [Septic care](#/node/bur-septic-rx).' },
            { heading: '4 · Aseptic bursitis and steroid', body: 'Ice, elevation, padding, compression, analgesics. [1][8] No steroid injection when infection is possible or the skin is inflamed. [9][10] Open [Steroid gate](#/node/bur-steroid-q).' },
            { heading: '5 · Surgery', body: 'Septic bursitis that fails antibiotics, recurs, comes with an acutely ill patient or a possible foreign body: consider drainage or bursectomy. [1] Chronic aseptic bursitis that fails conservative care or limits function: refer. [1] Open [Surgery criteria](#/node/bur-surgery-q).' },
            {
                heading: 'Evidence note: aspirate first, and the contrary data',
                body: 'Aspirate-first is the standard path. Beyde 2022 followed select ED patients with suspected septic olecranon bursitis treated with empiric antibiotics and no aspiration: 88.1% resolved without complication. It is observational, and the authors call it a reasonable approach in select patients, not a rule. [4] Open the [evidence note](#/node/bur-beyde).',
            },
            {
                heading: 'Evidence status',
                body: 'Read in full: Khodaee 2017, Beyde 2022, El Zein 2024, StatPearls Bursitis (mirror copy), AAPM&R olecranon page. Abstract only: Baumbach 2014, Lormeau 2019, Charret 2021, Aaron 2011, Redmond 2016, Greenhill 2016. Cardone 2002 and Creech-Organ 2023 were read through web-fetch extracts. [1][2][3][4][5][6][7][8][9][10][11][12][13]',
            },
            {
                heading: 'Image credits',
                body: 'Olecranon bursitis photograph: NJC123, public domain, Wikimedia Commons (File:Bursitis_Elbow_WC.JPG).\n\nPrepatellar bursitis in a retired concrete finisher: CheckDO, CC0, Wikimedia Commons (File:Left_knee_prepatellar_bursitis.jpg).\n\nAcute prepatellar bursitis: Olaf Schmale, CC BY-SA 4.0, Wikimedia Commons (File:Akute_Bursitis_präpatellaris.jpg). Resized.\n\nZ-track aspiration diagram: original work, Kittech Six.',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13),
    },
    {
        id: 'bursitis-sites',
        title: 'Common Sites and Causes of Bursitis',
        subtitle: 'Location, etiology and key exam finding',
        sections: [
            {
                heading: 'Olecranon (elbow)',
                image: {
                    src: 'images/bursitis/olecranon-bursitis.jpg',
                    alt: 'Photograph of an elbow held flexed with a rounded, mildly pink swelling over the point of the olecranon',
                    caption: 'Olecranon bursitis. Photo: NJC123, public domain, via Wikimedia Commons.',
                },
                body: '**LOCATION:** superficial bursa over the point of the elbow. [1]\n\n**CAUSE:** chronic microtrauma from leaning on the elbows is the most common; also acute trauma, gout, rheumatoid arthritis and infection. Up to 7% of hemodialysis patients develop it in the fistula arm. [1]\n\n**KEY EXAM:** swelling over the bursa. In acute bursitis pain comes with flexion, not extension. [8] Warmth, erythema, skin break and a skin temperature more than 2.2 C above the other side point to infection. [1][16] The joint should move fully. [4]\n\n**TRAP:** septic arthritis can coexist with a septic olecranon bursa, rarely. [13]',
            },
            {
                heading: 'Prepatellar (front of the knee)',
                image: {
                    src: 'images/bursitis/prepatellar-chronic.jpg',
                    alt: 'Photograph of a seated man showing both knees; the right knee in the image has a smooth rounded swelling over the kneecap',
                    caption: 'Prepatellar bursitis in a retired concrete finisher. Photo: CheckDO, CC0, via Wikimedia Commons.',
                },
                body: '**LOCATION:** superficial bursa over the patella; the second most common superficial bursitis. [1]\n\n**CAUSE:** repeated kneeling (housemaid\'s, coal miner\'s, carpet layer\'s knee); also trauma with bleeding, and infection. [1]\n\n**KEY EXAM:** swelling over the kneecap; knee bursitis does not usually produce a joint effusion, which helps separate it from joint disease. [8] Acute bursitis can hurt with flexion but not extension. [8]',
            },
            {
                heading: 'Superficial infrapatellar (pretibial)',
                body: '**CAUSE:** rare; same kneeling occupations as prepatellar bursitis. [1] Often called clergyman\'s knee. [8]\n\n**TRAP:** gout can mimic bursitis at the olecranon, prepatellar and infrapatellar bursae. [8]',
            },
            {
                heading: 'Subcutaneous calcaneal and retrocalcaneal (heel)',
                body: '**CAUSE:** subcutaneous calcaneal bursitis ("pump bumps") follows tight or ill-fitting footwear or a Haglund deformity; seen in figure skaters, dancers and rowers. [1]\n\n**TRAP:** retrocalcaneal bursitis can look like Achilles tendinitis, enthesopathy, bone spur pain or plantar fasciitis. [8]',
            },
            {
                heading: 'Greater trochanter (GTPS)',
                body: '**LOCATION:** lateral hip.\n\n**CAUSE:** greater trochanteric pain syndrome covers trochanteric bursitis, external coxa saltans (snapping hip) and abductor tendinopathy. [11] More common in women and in obesity; often follows gluteus minimus or medius tendinopathy. [8]\n\n**KEY EXAM:** tenderness at the trochanter. IT band syndrome is tender more distally. [8]\n\n**NEXT:** nonsurgical care first; open and endoscopic surgery exist if it fails. [11]',
            },
            {
                heading: 'Pes anserine and MCL bursa (medial knee)',
                body: '**CAUSE:** more common in women and obesity; pes planus and genu valgum are risk factors. [8]\n\n**TRAP:** can look like MCL strain, meniscal injury or tibial plateau fracture. Knee bursitis does not usually make an effusion. [8]',
            },
            {
                heading: 'Subacromial (shoulder)',
                body: '**CAUSE:** subacromial bursitis shows raised inflammatory mediators. [8]\n\n**TRAP:** overlaps rotator cuff tear and impingement. A steroid injection can relieve pain and delay recognition of a rotator cuff tear. [8] Immobilization can lead to atrophy and frozen shoulder. [8]',
            },
            {
                heading: 'Iliopsoas (groin)',
                body: '**TRAP:** can look like arthritis, running overuse injury, synovitis, labral tear or avascular necrosis of the femoral head. [8]',
            },
            {
                heading: 'Ischial (buttock)',
                body: '**CAUSE:** prolonged sitting pressure ("weaver\'s bottom"). [8]\n\n**KEY EXAM:** pain is worse sitting, which helps separate it from sciatica; it can also be mistaken for ankylosing spondylitis or sacroiliitis. A foam donut can help. [8]',
            },
            {
                heading: 'Causes in one view',
                body: '**TRAUMA OR HEMORRHAGE:** a direct blow; spontaneous bleeding on anticoagulants or with coagulopathy. [1]\n\n**MICROTRAUMA:** repetitive pressure or friction; the most common cause of superficial bursitis. [1][8]\n\n**CRYSTAL AND INFLAMMATORY:** gout (rarely pseudogout), rheumatoid arthritis, lupus, scleroderma, spondyloarthropathy. [1][8]\n\n**SEPTIC:** usually from nearby cellulitis, direct inoculation after trauma, or an earlier aspiration; spread through the blood is rare because the bursa has a limited blood supply. [1] Staphylococcus aureus causes 80% to 85% of septic olecranon and prepatellar cases, then Streptococcus pyogenes; E. coli and Candida are rare. [1] Up to half of septic cases occur with chronic conditions such as diabetes or chronic kidney disease; alcoholism, HIV and immunocompromise add risk. [1][8]\n\n**NOT COVERED:** mycobacterial and other fungal bursitis in the immunocompromised are not addressed by the sources reviewed.',
            },
        ],
        citations: pick(1, 4, 8, 11, 13, 16),
    },
    {
        id: 'bursitis-antibiotics',
        title: 'Empiric Antibiotics for Septic Bursitis',
        subtitle: 'Agents, route, duration. Doses live on the drug cards.',
        sections: [
            {
                body: 'Send cell count, Gram stain, culture, glucose and crystals before the first dose. [1] Staphylococcus aureus causes 80% to 85% of septic olecranon and prepatellar bursitis. [1] None of the sources reviewed gives bursitis-specific doses, so doses are not stated here. Open the linked drug card for each agent.',
            },
            {
                heading: 'Agents',
                body: '',
                drugTable: [
                    { drug: '[Cephalexin](#/drug/cephalexin/cellulitis)', regimen: 'First-generation cephalosporin: first-line for Staphylococcus and Streptococcus. Oral. Dose: see drug card. [1]' },
                    { drug: '[Cefazolin](#/drug/cefazolin/MSSA)', regimen: 'First-generation cephalosporin: first-line, IV. Dose: see drug card. [1]' },
                    { drug: '[Nafcillin](#/drug/nafcillin/MSSA cellulitis)', regimen: 'Penicillinase-resistant penicillin: first-line, IV. The card steps down to oral dicloxacillin or cephalexin. Dose: see drug card. [1]' },
                    { drug: '[Clindamycin](#/drug/clindamycin/skin soft tissue)', regimen: 'If allergic to the agents above. Dose: see drug card. [1]' },
                    { drug: '[TMP-SMX](#/drug/tmp-smx/mrsa ssti)', regimen: 'If allergic to the agents above. Dose: see drug card. [1]' },
                    { drug: '[Vancomycin](#/drug/vancomycin/mrsa coverage)', regimen: 'IV when MRSA is likely. Dose: see drug card. [1] MRSA was 26% of S. aureus isolates (15 of 58) in one US surgical cohort. [5]' },
                ],
            },
            {
                heading: 'Route',
                body: 'Mild to moderate severity in an immunocompetent patient: oral antibiotics with daily reevaluation. Oral-only failures have been reported in 39% to 50%, so IV for everyone is also reasonable. Systemic signs or immunocompromise: always hospitalize with IV antibiotics. [1] A multicentre series started IV in 41%. [6]',
            },
            {
                heading: 'Duration',
                body: 'No optimum is defined; 10 to 14 days is commonly recommended. [1] In a multicentre series, failures were more frequent when therapy lasted under 14 days. [6] After bursectomy, Khodaee notes a short course is typical [1]; a retrospective surgical cohort linked a median of 21 postoperative days with fewer failures and asks for a randomized trial. [5]',
            },
            {
                heading: 'Do not',
                body: 'Do not give antibiotics into the bursa. [1] Aspirate before antibiotics when aspiration can be done promptly. [1] Tailor to the culture. [1]',
            },
            {
                heading: 'Evidence note',
                body: 'An ED cohort treated select suspected septic olecranon bursitis with empiric antibiotics and no aspiration; 88.1% had uncomplicated resolution. Observational. [4] See the [evidence note](#/node/bur-beyde).',
            },
        ],
        citations: pick(1, 4, 5, 6),
    },
    {
        id: 'bursitis-aspiration',
        title: 'Bursa Aspiration Technique',
        subtitle: 'Z-track, sterile, before antibiotics',
        sections: [
            {
                heading: 'Whether to aspirate',
                body: '**ASPIRATE:** suspected septic bursitis, or uncertainty after history, exam, labs and imaging. [1]\n\n**DO NOT:** a clearly aseptic, noninflammatory bursa with full range of motion; microtraumatic bursitis generally, because of iatrogenic septic bursitis. [1]\n\n**MAY HELP:** a large acute hemorrhagic bursa that interferes with daily activity. [1]\n\n**EVIDENCE NOTE:** [Beyde 2022](#/node/bur-beyde). [4]',
            },
            {
                heading: 'Steps',
                image: {
                    src: 'images/bursitis/z-track-aspiration.svg',
                    alt: 'Three-step schematic: skin pulled sideways, needle advanced into the bursa, skin released so the skin hole and bursa hole are offset',
                    caption: 'Z-track aspiration, schematic. Original work, Kittech Six.',
                },
                body: '1. Sterile conditions; 18 to 22 gauge needle. [1]\n2. Ultrasound if the bursa is small or cellulitis surrounds it. [1]\n3. Pull the skin horizontally, advance the needle into the bursa, aspirate, then release (Z-track). This limits leakage and carries fewer skin bacteria in. [1]\n4. At the olecranon, the zigzag trick enters posterolaterally 1 to 2 cm from the most fluctuant point and avoids the medial approach (ulnar nerve). [15] See [Zigzag tract](#/info/tricks-procedures).\n5. Send cell count, Gram stain, culture, glucose and crystals. [1]\n6. Apply a compressive bandage. [1]',
            },
            {
                heading: 'Joint and skin cautions',
                body: 'Do not tap the elbow or knee joint through an infected bursa or cellulitis. The app\'s arthrocentesis page says to avoid passing a needle through overlying cellulitis or abscess when another route or an image-guided approach is possible. [14] No source reviewed addresses an infected bursa specifically; this applies the cellulitis rule.\n\nIf the joint is the question, use the [Septic Arthritis consult](#/tree/septic-arthritis).',
            },
            {
                heading: 'Other points',
                body: 'Do not inject antibiotics into the bursa. [1] Aspiration on therapeutic anticoagulation was safe in one small study. [1] A chronic draining sinus is a recognized complication of needle aspiration. [13] If the tap fails and septic bursitis remains a concern, obtain an MRI. [1] Interpret the fluid with the [Fluid interpreter](#/calculator/bursitis-fluid).',
            },
        ],
        citations: pick(1, 4, 13, 14, 15),
    },
    {
        id: 'bursitis-steroid',
        title: 'Steroid Injection Checklist and Contraindications',
        subtitle: 'Only after infection is excluded',
        sections: [
            {
                heading: 'Contraindications',
                body: 'Absolute: infection, including local cellulitis, septic arthritis and bacteremia; fracture; a joint prosthesis; drug allergy; tendinous sites at high risk of rupture. [9] Infection at the injection site is absolute. [10]\n\nRelative: coagulopathy or anticoagulation, systemic infection, a history of vasovagal reaction. [9][10]\n\nThese rules apply to therapeutic injection, not to diagnostic aspiration. [9]',
            },
            {
                heading: 'Before anyone injects a bursa',
                body: '1. Is infection excluded? Fever, warmth, erythema, skin break, recent aspiration or immunocompromise mean not yet. [1]\n2. Was fluid analysed and not septic? Baumbach allows injection for confirmed aseptic bursitis. [2]\n3. Is the skin over the bursa intact and not inflamed? [9][10]\n4. Is the bursa superficial or deep? [8]\n5. Is a different diagnosis being masked, such as a rotator cuff tear? [8]\n6. Is the benefit worth the risk? [1]',
            },
            {
                heading: 'What the evidence says',
                body: 'Superficial aseptic microtraumatic bursitis: high-quality evidence of benefit is unavailable, a recent study suggests none, and risks include skin atrophy, depigmentation and infection; not routine. [1] StatPearls does not recommend injection into superficial bursae because of iatrogenic septic bursitis, tendon injury, skin atrophy and draining sinus, and allows steroid with or without local anesthetic for deeper bursae. [8] Aaron\'s review says a local steroid may be used for prepatellar and olecranon bursitis. [7] The sources differ.\n\nAcute gout or rheumatoid flare: Khodaee recommends an attempt to aspirate and possibly inject, extrapolated from intra-articular gout studies. [1]',
            },
            {
                heading: 'Complications described',
                body: 'Skin atrophy and septic olecranon bursitis after bursal corticosteroid injection. [13] Tendon rupture, infection, steroid flare, hypopigmentation and soft tissue atrophy. [9]',
            },
            {
                heading: 'Frequency and dose',
                body: 'Frequency limits differ: a maximum of four injections a year with about four to six weeks between them [9]; no more often than every three months [10]. No bursitis source reviewed gives a bursal steroid dose, so none is stated. Procedure reference: [Tendon Sheath Injection](#/tree/tendon-sheath-injection).',
            },
        ],
        citations: pick(1, 2, 7, 8, 9, 10, 13),
    },
    {
        id: 'bursitis-surgery',
        title: 'Who Needs Surgery or Orthopedic Referral',
        subtitle: 'Septic, chronic aseptic, Morel-Lavallee',
        sections: [
            {
                heading: 'Septic bursitis',
                body: 'Consider going straight to surgery (incision and drainage, or bursectomy) when septic bursitis does not respond to antibiotics, or is persistent or recurrent, particularly if the patient is acutely ill or a foreign body is a concern. A short antibiotic course is typically added. [1]\n\nBaumbach: surgery should be restricted to severe, refractory, or chronic or recurrent cases; the evidence did not support immediate bursectomy. [2] Practice varies between institutions, and controlled trials are needed. [1][3]\n\nIn a multicentre series 26% were treated surgically; success was equivalent in the surgical and non-surgical groups. [6]',
            },
            {
                heading: 'Chronic aseptic bursitis',
                body: 'Persistent or recurrent bursitis, or a bursa so large it interferes with function: refer for surgery. [1] Surgery is the last resort after conservative care fails. [8]\n\nOptions: open or endoscopic bursectomy, sometimes with partial excision of the underlying bone. Open surgery can cause delayed healing, scar or fistula, infection including septic arthritis, and hypersensitive skin; endoscopic bursectomy has lower complication rates. [1]\n\nLateral hip (GTPS): open and endoscopic options exist when nonsurgical treatment fails. [11]',
            },
            {
                heading: 'Morel-Lavallee lesion',
                body: 'A closed degloving injury from violent soft tissue shear, most often peritrochanteric, with a hematoma that has a high rate of bacterial colonization and chronic recurrence. Conservative treatment works best when managed acutely; diagnosis is often delayed or missed, and no universal algorithm exists. [12] It is one of the conditions mistaken for bursitis. [1] Involve orthopedics early.',
            },
            {
                heading: 'Call orthopedics or infectious disease early',
                body: 'Acutely ill patient with septic bursitis. [1]\n\nSuspected foreign body in the bursa. [1]\n\nPersistent or recurrent infection. [1]\n\nSeptic bursitis with possible joint involvement: [Septic Arthritis consult](#/tree/septic-arthritis). Septic arthritis occasionally coexists with a septic olecranon bursa. [13]\n\nIf the fluid is infected, StatPearls advises an infectious disease and orthopedic consult. [8]',
            },
            {
                heading: 'Antibiotic duration around surgery',
                body: 'A retrospective cohort of bursectomy patients linked a median of 21 postoperative days with fewer failures and calls for a randomized trial. [5] Khodaee describes a short course as typical. [1]',
            },
        ],
        citations: pick(1, 2, 3, 5, 6, 8, 11, 12, 13),
    },
];
