// myMedKitt: Hemorrhoids info pages (anatomy, grades, hemorrhoid or abscess, excision procedure, red flags, conservative care, aftercare, safety check, summary and image credits).
// Citation numbers match the tree's HEMORRHOIDS_CITATIONS. Abstract-only and secondary-read sources are labeled there.
// No local anesthetic maximum dose is stated: none of the sources gives one. The app's lidocaine card and Local Anesthetic Max Dose calculator hold it.
import { HEMORRHOIDS_CITATIONS } from '../trees/hemorrhoids.js';
const pick = (...nums) => HEMORRHOIDS_CITATIONS.filter((c) => nums.includes(c.num));
export const HEMORRHOIDS_INFO_PAGES = {
    'hemorrhoids-anatomy': {
        id: 'hemorrhoids-anatomy',
        title: 'External or internal?',
        subtitle: 'The dentate line decides pain, banding and reduction',
        sections: [
            {
                heading: 'The dentate line',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/Blausen_0408_Hemorrhoids.png',
                    alt: 'Anal canal with internal hemorrhoid cushions above and external hemorrhoids at the anal verge',
                    caption: 'Internal and external hemorrhoids. BruceBlaus, Blausen Medical, CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'Hemorrhoids above the dentate line are internal and painless because they have visceral innervation. External hemorrhoids develop below the dentate line and can become painful when swollen. [10] An external thrombosis lies under skin; complicated internal hemorrhoids are covered by mucosa. [2]',
            },
            {
                heading: 'External below the line: no reduction, no banding',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/thrombosed-external-nodule.jpg',
                    alt: 'Photograph of the anal verge with a single smooth, tense, blue-purple oval nodule and a ruler at the top left',
                    caption: 'Thrombosed external hemorrhoid. Photo: Ole Gebbensleben, York Hilger and Henning Rohde, CC BY 2.0, via Wikimedia Commons, unchanged.',
                },
                body: 'A thrombosed external hemorrhoid is a clot in the external plexus. It causes severe pain, likely from internal sphincter hypertonicity trapping the tissue below the dentate line. [2] Because the skin is pain-sensing, it cannot be reduced or banded. Banding is for internal hemorrhoids only. [10]\n\nThe nodule is typically single, tense, shiny, violaceous or bluish, 0.5 to 3 cm, well defined and not fixed to the sphincter. Bleeding is rare unless the skin ulcerates. [2][11]',
            },
            {
                heading: 'Thrombosis with skin ulceration',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/thrombosed-external-ulcerated.jpg',
                    alt: 'Close photograph of the anal verge with a swollen thrombosed external hemorrhoid, a small ulcerated gray-black clot at the center and a spot of blood',
                    caption: 'Thrombosed external hemorrhoid with skin breakdown over the clot. Photo: Braegel, CC BY 3.0, via Wikimedia Commons, resized.',
                },
                body: 'Bleeding occurs only when the thrombus ulcerates the overlying skin. [2][11]',
            },
            {
                heading: 'Innervation in one line',
                body: 'Internal (above the line): painless, viscerally innervated, so bleeding and prolapse without pain. External (below the line): somatic, pain-sensing skin, so a clot hurts and a band would too. [10]',
            },
        ],
        citations: pick(2, 10, 11),
    },
    'hemorrhoids-grades': {
        id: 'hemorrhoids-grades',
        title: 'Internal hemorrhoid grades',
        subtitle: 'Goligher I to IV and what each grade gets',
        sections: [
            {
                heading: 'Grade I: no prolapse',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/piles-grade-1.svg',
                    alt: 'Diagram of the anal canal in cross-section with enlarged hemorrhoid cushions that do not prolapse',
                    caption: 'Grade I. Armin Kübelbeck (Kuebi), CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'The cushions bleed but do not prolapse. [12] Fiber, fluids and avoiding straining. [9]',
            },
            {
                heading: 'Grade II: prolapse on defecation, reduces by itself',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/piles-grade-2.svg',
                    alt: 'Diagram of the anal canal in cross-section with a hemorrhoid cushion that hangs into the canal',
                    caption: 'Grade II. Armin Kübelbeck (Kuebi), CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'Spontaneous reduction. [12] Persistent symptoms: office banding or infrared coagulation. [9][10]',
            },
            {
                heading: 'Grade III: prolapse that needs manual reduction',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/piles-grade-3.svg',
                    alt: 'Diagram of the anal canal in cross-section with a long hemorrhoid cushion reaching the anal opening',
                    caption: 'Grade III. Armin Kübelbeck (Kuebi), CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'The patient pushes the tissue back. [12] Banding is an option; a grade III that fails banding or has an external component needs a surgical opinion. [9]',
            },
            {
                heading: 'Grade IV: prolapsed and irreducible',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/piles-grade-4.svg',
                    alt: 'Diagram of the anal canal in cross-section with hemorrhoid tissue protruding outside the anus',
                    caption: 'Grade IV. Armin Kübelbeck (Kuebi), CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'Cannot be reduced. [12] Grade IV needs surgical hemorrhoidectomy. [9] Pain, dusky color or necrosis make it strangulated: urgent surgical assessment. [11]',
            },
            {
                heading: 'Strangulated grade IV with necrosis',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/strangulated-grade4.jpg',
                    alt: 'Photograph of large prolapsed pink edematous hemorrhoidal tissue with dark gray-black necrotic patches in the center',
                    caption: 'Grade IV with necrosis and thrombosis. Photo: Dr. K.-H. Günther, Klinikum Main Spessart, CC BY 3.0, via Wikimedia Commons, unchanged.',
                },
                body: 'Radial folds distinguish hemorrhoids from the concentric folds of full-thickness rectal prolapse. [11] Do not force reduction of dusky or necrotic tissue. [11]',
            },
            {
                heading: 'Limits of the grading',
                body: 'Goligher grading is a single-symptom score. Surgeons agree only fairly (kappa 0.376), least on grades II and III. A thrombosed external hemorrhoid or a skin tag should not be graded with it. [12]',
            },
        ],
        citations: pick(9, 10, 11, 12),
    },
    'hemorrhoids-differential': {
        id: 'hemorrhoids-differential',
        title: 'Hemorrhoid or abscess?',
        subtitle: 'Examine the skin, the pain pattern and the patient',
        sections: [
            {
                heading: 'Side by side',
                body: 'Fever and fluctuance may be absent in older, diabetic or immunosuppressed patients, and a deep abscess can show little on the surface. [1]',
                comparisonTable: {
                    columns: [
                        { key: 'feature', label: 'Feature' },
                        { key: 'thromb', label: 'Thrombosed external hemorrhoid' },
                        { key: 'abscess', label: 'Perianal abscess' },
                    ],
                    rows: [
                        { cells: { feature: 'Onset', thromb: 'Sudden, often under 12 to 24 hours; peaks at 48 to 72 hours [11]', abscess: 'Progressive over days [1]' } },
                        { cells: { feature: 'Pain', thromb: 'Constant, not pulsatile; worse sitting, stool, pressure [11]', abscess: 'Throbbing; deep abscess refers to perineum, back or buttocks [1][11]' } },
                        { cells: { feature: 'Skin', thromb: 'Tense blue-purple nodule, well defined, intact or ulcerated [11]', abscess: 'Diffuse erythema, warmth, induration, pus or fluctuance [11]' } },
                        { cells: { feature: 'Fever', thromb: 'Absent; fever suggests infection [11]', abscess: 'Often present, may be absent [1]' } },
                        { cells: { feature: 'Needs', thromb: 'Conservative care or excision [1][3]', abscess: 'Drainage; antibiotics only with sepsis, cellulitis or immunocompromise [1]' } },
                    ],
                },
            },
            {
                heading: 'The clot at the verge',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/thrombosed-external-nodule.jpg',
                    alt: 'Photograph of the anal verge with a single smooth, tense, blue-purple oval nodule and a ruler at the top left',
                    caption: 'Thrombosed external hemorrhoid. Photo: Ole Gebbensleben, York Hilger and Henning Rohde, CC BY 2.0, via Wikimedia Commons, unchanged.',
                },
                body: 'A sudden, sharply defined, tender blue-purple nodule under verge skin. No source reviewed recommends antibiotics for it. [1][2][10]',
            },
            {
                heading: 'Anorectal abscess',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/Abscess_diag_02.svg',
                    alt: 'Anal canal and superficial, intersphincteric, ischiorectal and supralevator abscess locations',
                    caption: 'Anorectal abscess locations. McortNGHH after Armin Kübelbeck, CC BY-SA 4.0, via Wikimedia Commons, unchanged.',
                },
                body: 'Perianal pain, swelling and fever; discharge of pus; occasionally urinary retention. Perianal and ischiorectal are the common sites. [1] Check glucose and HbA1c, and consider undiagnosed Crohn disease. [1] A fluctuant swelling is abscess until proven otherwise (fluctuance occurs in under 2% of thromboses). [11]',
            },
            {
                heading: 'Antibiotics have no role in uncomplicated hemorrhoids',
                body: 'No source reviewed recommends antibiotics for an uncomplicated thrombosed external hemorrhoid. They are suggested after drainage of an anorectal abscess with sepsis, surrounding soft tissue infection or immune disturbance, and are never a substitute for drainage. [1]',
            },
            {
                heading: 'Other mimics',
                body: 'Fissure: tearing pain with stool and a linear split; a thrombosed sentinel tag sits at the posterior midline. [9][11] Rectal prolapse: concentric folds. [11] Condyloma, skin tag, polyp, melanoma and carcinoma: biopsy ulcerated, indurated, pigmented or fixed lesions. [11] Necrotizing infection: pain out of proportion, crepitus, discoloration: [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis). [1]',
            },
        ],
        citations: pick(1, 2, 3, 9, 10, 11),
    },
    'hemorrhoids-excision': {
        id: 'hemorrhoids-excision',
        title: 'Elliptical excision of a thrombosed external hemorrhoid',
        subtitle: 'Severe pain within 72 hours, under local anesthesia',
        sections: [
            {
                heading: 'The technique at a glance',
                image: {
                    openable: true,
                    src: 'images/hemorrhoids/elliptical-excision.svg',
                    alt: 'Three-panel schematic: a radial ellipse marked around a tense nodule with its long axis toward the anus; a cross-section removing the clot and plexus above the sphincter; and a comparison of elliptical excision against simple incision',
                    caption: 'Elliptical excision, schematic. Original work, Kittech Six.',
                },
                body: 'Remove the clot and the entire diseased plexus in one piece through a radial ellipse, without cutting into the sphincter. [3] A simple incision with clot evacuation has a significant rate of rethrombosis; WSES suggests against it. [1][3]',
            },
            {
                heading: '1. Eligibility and consent',
                body: 'Focal single external thrombosis, severe pain, onset within 72 hours, trained operator. [1][2][3] Review anticoagulation, pregnancy, IBD and cirrhosis first. [2][9] Say what to expect: faster relief and fewer recurrences in the studies, with a wound, small bleeding and abscess risk. [4][5][6]',
            },
            {
                heading: '2. Equipment (as named in the sources)',
                body: '- 25-gauge, 1 1/4-inch needle and 1% lidocaine, at least 5 mL (50 mg) [3]\n- Number 15 blade and curved scissors [11]\n- Gauze for pressure, electrocautery or bipolar cautery [3][11]\n- 4-0 absorbable suture if bleeding persists or closure is chosen [11]\n- Antibiotic or petrolatum ointment and gauze for the buttocks [3][11]\n- Light, chaperone, left lateral or prone jackknife position [3][11]',
            },
            {
                heading: '3. Local anesthetic',
                body: 'Infiltrate the base of the hemorrhoid with at least 5 mL of 1% lidocaine, avoiding multiple needle sticks because puncture sites can bleed. [3] Another series used mepivacaine 1% with epinephrine 0.0005% and sodium bicarbonate 8.4%. [2][6] A 2026 narrative review gives lidocaine 1 to 2% with epinephrine 1:100,000, 3 to 5 mL in a fan at the base, not into the clot. [11] Epinephrine can cause bleeding when it wears off. [3]\n\nNo maximum dose for this procedure is given by any source. Check the [lidocaine card](#/drug/lidocaine/local anesthesia) and the [Local Anesthetic Max Dose calculator](#/calculator/la-combo-max). Confirm anesthesia before cutting.',
            },
            {
                heading: '4. Incision and removal',
                body: 'Cut a radial ellipse over the clot, long axis toward the anus. [3] The 2026 review describes 2 to 3 mm margins and avoids circumferential incisions. [11] Remove the clot with the whole plexus, using blunt dissection, and leave no clot remnants. [3][11] Do not cut into the sphincter. [3]',
            },
            {
                heading: '5. Hemostasis and closure',
                body: 'Direct pressure, or electrocautery if needed. [3] The review adds 2 to 3 minutes of gauze compression and bipolar or 4-0 absorbable suture for persistent bleeding. [11] Closure: Zuber says optional (absorbable subcutaneous stitches or open) [3]; the 2026 review says avoid primary closure. [11] Sources differ; follow the operator and local practice. Avoid extensive cautery, which scars. [3]',
            },
            {
                heading: '6. Aftercare',
                body: 'Dress the wound, give extra gauze, prescribe a stool softener to protect the wound, and arrange follow-up (Zuber: about six weeks). [3] Sitz baths, analgesia and return precautions: [Aftercare](#/info/hemorrhoids-aftercare). No routine antibiotics; no source recommends them. [1][2][10]',
            },
            {
                heading: 'Results to quote',
                body: 'Recurrence needing a procedure 6.5%, bleeding needing intervention 0.3%, abscess or fistula 2.1% in 340 office excisions. [6] Resolution 3.9 days versus 24 days, recurrence 6.3% versus 25.4% against conservative care in one retrospective series. [4] Excision beat incision and glyceryl trinitrate for pain by day 4 in a randomized trial. [5]',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 9, 10, 11, 16),
    },
    'hemorrhoids-redflags': {
        id: 'hemorrhoids-redflags',
        title: 'Red flags: who needs a colonoscopy or surgeon',
        subtitle: 'A visible hemorrhoid does not clear the colon',
        sections: [
            {
                heading: 'Colon evaluation',
                body: 'Do not blindly attribute painless bleeding to hemorrhoids. Colonoscopy when IBD or cancer is a concern from history, family history or exam; risk factors are anemia, atypical bleeding, change in bowel habits, weight loss, and personal or family history of colorectal cancer or IBD. [1]\n\nAAFP 2018: over 40 with rectal bleeding, a full colon evaluation unless a normal one in the past 10 years. [10] AAFP 2025: colonoscopy for no obvious source, abdominal pain, new or progressive constipation, or persistent hematochezia after treatment. [15] The app\'s [Anorectal Bleeding Hub](#/tree/anorectal-bleeding-hub) uses 50 or older and notes screening starts at 45. [16] The sources differ on the age.',
            },
            {
                heading: 'Red flag list',
                body: '- Anemia or signs of anemia [1][10]\n- Weight loss, abdominal pain, fever [10]\n- Change in bowel habit or caliber [1]\n- Family history of colorectal cancer or IBD [1][10]\n- Active IBD or perianal Crohn disease [1][9]\n- Cirrhosis or portal hypertension (rectal varices) [9]\n- Palpable mass, ulcer, induration or pigment at the anus [11]',
            },
            {
                heading: 'Who needs a surgeon',
                body: '- Necrosis, failed reduction, uncontrolled bleeding, abscess, perianal sepsis: urgent [1][11]\n- Grade IV, or grade III that failed banding or has an external component [9]\n- Recurrent thrombosis, persistent prolapse or bleeding [4][9][15]\n- Strangulated internal hemorrhoids: [Strangulated](#/node/hemorrhoids-strangulated)',
            },
            {
                heading: 'Imaging',
                body: 'CT, MRI or endoanal ultrasound only when abscess, IBD or neoplasm is suspected (weak recommendation, low-quality evidence). [1]',
            },
        ],
        citations: pick(1, 4, 9, 10, 11, 15, 16),
    },
    'hemorrhoids-conservative': {
        id: 'hemorrhoids-conservative',
        title: 'Conservative care',
        subtitle: 'After 72 hours, mild disease, or by choice',
        sections: [
            {
                heading: 'Basics (every patient)',
                body: 'Non-operative management is first line: more fiber and water and good toilet habits (strong recommendation, moderate-quality evidence). [1] Avoid straining and prolonged time on the toilet. [9][15] Sitz baths are often advised; data are limited. [9] The 2026 review gives warm water at 38 to 40 C for 10 to 15 minutes, three or four times a day. [11] A stool softener or osmotic laxative if constipated; psyllium 3 to 6 g or polyethylene glycol 17 g daily appear in that review. [11]',
            },
            {
                heading: 'Pain',
                body: 'Ibuprofen 400 to 600 mg every 8 hours or naproxen 500 mg every 12 hours; acetaminophen 1 g every 8 hours if NSAIDs are contraindicated; avoid opioids. [11] Drug cards: [Ibuprofen](#/drug/ibuprofen/MSK), [Naproxen](#/drug/naproxen/MSK), [Acetaminophen](#/drug/acetaminophen/analgesia).',
            },
            {
                heading: 'Topical',
                body: '0.3% nifedipine with 1.5% lidocaine ointment every 12 hours for 2 weeks: resolution at 14 days 92% versus 45.8% with lidocaine alone (98 patients). [1][2] Nifedipine must be compounded. [10] Glyceryl trinitrate ointment (0.2% in one trial, 0.4% in AAFP) causes headaches. [1][5][10] Steroid cream: WSES no more than 7 days, AGA no more than 2 weeks. [1][9]',
            },
            {
                heading: 'Flavonoids',
                body: 'WSES suggests flavonoids for symptom relief (weak recommendation). [1]',
            },
            {
                heading: 'What to expect',
                body: 'Pain peaks at 48 to 72 hours then settles; the clot reabsorbs in about 2 to 4 weeks and may leave a painless skin tag. [11] In 619 patients treated without surgery, pain had largely resolved by 5 days and was gone by 10 days. [8] Compared with excision, symptoms last longer (mean 24 days in one series) and recurrence is higher. [4][7]',
            },
            {
                heading: 'No antibiotics',
                body: 'No source reviewed recommends antibiotics for an uncomplicated thrombosed external hemorrhoid. [1][2][10]',
            },
        ],
        citations: pick(1, 2, 4, 5, 7, 8, 9, 10, 11, 15),
    },
    'hemorrhoids-aftercare': {
        id: 'hemorrhoids-aftercare',
        title: 'Aftercare and discharge instructions',
        subtitle: 'Conservative management and after excision',
        sections: [
            {
                heading: 'Soften the stool',
                body: 'Gradually more fiber and water, and a stool softener or osmotic laxative if constipated. Avoid straining and long toilet sits. [1][9][11]',
            },
            {
                heading: 'Relieve pain',
                body: 'Warm sitz baths and oral analgesia as needed. [8][9][11] See [Conservative care](#/info/hemorrhoids-conservative) for doses and topical options.',
            },
            {
                heading: 'After excision',
                body: 'Keep the dressing as directed; gauze between the buttocks; stool softener to protect the wound; follow-up (Zuber: about six weeks). [3] Late bleeding can occur hours later if epinephrine was used and the wound is open. [3]',
            },
            {
                heading: 'Follow-up',
                body: 'Wound review after excision. Colorectal referral for recurrence, persistent prolapse or bleeding. [4][9] A colonoscopy plan when any red flag is present. [1][10]',
            },
            {
                heading: 'Return immediately for',
                body: 'Heavy bleeding or fainting, worsening pain, fever, spreading redness, pus, darkening tissue, or inability to urinate. [1][11]',
            },
        ],
        citations: pick(1, 3, 4, 8, 9, 10, 11),
    },
    'hemorrhoids-stop': {
        id: 'hemorrhoids-stop',
        title: 'Before discharge',
        subtitle: 'Hemorrhoid safety check',
        sections: [
            {
                heading: 'Exclude emergencies',
                body: 'Unstable bleeding, sepsis, necrosis or pain out of proportion need emergency evaluation. A deep abscess may have no visible fluctuance. [1][11]',
            },
            {
                heading: 'Confirm the lesion',
                body: 'Never reduce or band a thrombosed external hemorrhoid. Do not force dusky or necrotic prolapse. Reassess persistent severe pain regardless of duration. [1][10][11]',
            },
            {
                heading: 'Check the colon plan',
                body: 'Any red flag (anemia, weight loss, bowel change, IBD, age with bleeding) needs a colonoscopy plan. [1][10]',
            },
            {
                heading: 'Confirm disposition',
                body: 'Hemostasis, pain control, ability to void and follow-up. Give [return precautions](#/info/hemorrhoids-aftercare). [1][3][11]',
            },
        ],
        citations: pick(1, 3, 10, 11),
    },
    'hemorrhoids-summary': {
        id: 'hemorrhoids-summary',
        title: 'Hemorrhoids: steps summary',
        subtitle: 'The 72 hour decision, excision, no banding of external disease, red flags',
        sections: [
            { heading: '1 · Emergency or not', body: 'Shock, sepsis, necrosis, crepitus or pain out of proportion: escalate and defer bedside procedures. [1] Open [Escalate](#/node/hemorrhoids-emergency).' },
            { heading: '2 · Hemorrhoid or abscess', body: 'A sudden tense blue nodule is a thrombosis; warmth, induration or fluctuance is an abscess for drainage. [1][11] No source recommends antibiotics for an uncomplicated hemorrhoid. [1][2][10] Open [Hemorrhoid or abscess](#/info/hemorrhoids-differential).' },
            { heading: '3 · The 72 hour decision', body: 'Severe pain within 72 hours: offer elliptical excision under local anesthesia, not a simple incision. [1][2][3][5] After 72 hours or improving: conservative care. [3][11] Open the [72 h decision](#/calculator/hemorrhoids-72h).' },
            { heading: '4 · Never reduce or band external tissue', body: 'External hemorrhoids lie below the dentate line under pain-sensing skin. Banding is for internal hemorrhoids only. [10] Open [Anatomy](#/info/hemorrhoids-anatomy).' },
            { heading: '5 · Conservative care', body: 'Fiber, fluids, avoid straining, sitz baths, analgesia; nifedipine 0.3% plus lidocaine 1.5% has RCT support. [1][2][9][11] Open [Conservative care](#/info/hemorrhoids-conservative).' },
            { heading: '6 · Internal and prolapse', body: 'Grade by prolapse; banding or infrared coagulation for grades I to III; grade IV needs surgery; dusky irreducible tissue is urgent. [9][11][12] Open [Grades](#/info/hemorrhoids-grades).' },
            { heading: '7 · Red flags', body: 'Anemia, weight loss, bowel change, IBD, age with bleeding: colonoscopy plan. [1][10] Open [Red flags](#/info/hemorrhoids-redflags).' },
            { heading: '8 · Special situations', body: 'Pregnancy: conservative, procedures postpartum. [2][9] Anticoagulated: conservative by default, no source gives a safe INR for excision. [2] Cirrhosis: varices are not hemorrhoids. [1][9] IBD: wait for remission. [9]' },
            {
                heading: 'Evidence status',
                body: 'Read in full: WSES-AAST 2021, Picciariello 2022, Zuber 2002, Vergara Torrente 2026, Dekker 2022, AAFP 2018 (through a web-fetch extract). Abstract only: Greenspon 2004, Cavcic 2001, Jongen 2003, Chan and Arthur 2013, Alldinger 2022, Hite 2018, AGA 2026 (statements are in the abstract). The ASCRS 2024 guideline text was not available; its early-excision suggestion is relayed second-hand. [1][2][3][4][5][6][7][8][9][10][11][12][13][14][15]',
            },
            {
                heading: 'Image credits',
                body: 'Anatomy: Blausen 0408 Hemorrhoids, BruceBlaus, Blausen Medical, CC BY 3.0, Wikimedia Commons (File:Blausen_0408_Hemorrhoids.png).\n\nThrombosed external hemorrhoid photograph: Ole Gebbensleben, York Hilger and Henning Rohde, CC BY 2.0, Wikimedia Commons (File:Perinanalthrombose_01.jpg), from BMC Res Notes 2009.\n\nThrombosed hemorrhoid with skin breakdown: Braegel, CC BY 3.0, Wikimedia Commons (File:Perianalthrombose.jpg). Resized.\n\nGrade I to IV diagrams: Armin Kübelbeck (Kuebi), CC BY 3.0, Wikimedia Commons (File:Piles_Grade_1.svg to File:Piles_Grade_4.svg).\n\nStrangulated grade IV hemorrhoids with necrosis: Dr. K.-H. Günther, Klinikum Main Spessart, CC BY 3.0, Wikimedia Commons (File:Piles_4th_deg_necrosed_throbosed_01.jpg).\n\nAnorectal abscess locations: McortNGHH after Armin Kübelbeck, CC BY-SA 4.0, Wikimedia Commons (File:Abscess_diag_02.svg).\n\nElliptical excision diagram: original work, Kittech Six.',
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15),
    },
};
