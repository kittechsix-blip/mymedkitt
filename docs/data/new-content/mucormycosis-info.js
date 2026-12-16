// myMedKitt: Mucormycosis info pages (steps, stop, where to look, imaging, tissue diagnosis, antifungal detail, evidence limits).
// Citation numbers match MUCORMYCOSIS_CITATIONS in ../trees/mucormycosis.ts.
import { MUCORMYCOSIS_CITATIONS } from '../trees/mucormycosis.js';
const pick = (...nums) => MUCORMYCOSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const MUCORMYCOSIS_INFO_PAGES = {
    'mucor-steps': {
        id: 'mucor-steps',
        title: 'Mucormycosis: Steps Summary',
        subtitle: 'Suspect, look, treat, operate, place',
        sections: [
            { heading: '1 · Suspect', body: 'Swollen, painful or numb face or eye in diabetes (especially DKA), neutropenia, transplant, long steroids or severe COVID. [2][30] Open [Who is at risk](#/node/mucor-risk) and the [bedside exam](#/node/mucor-exam).' },
            { heading: '2 · Black tissue: act now', body: 'Black or dead turbinate, palate or eye discharge in an at-risk patient: liposomal amphotericin B and ENT tonight, no waiting for biopsy. [1][2] Open [Necrosis seen](#/node/mucor-necrosis).' },
            { heading: '3 · No black tissue yet', body: 'A numb cheek or eye signs with a normal-looking CT still needs ENT scope and contrast MRI, and treatment on suspicion. [9] Open [the early case](#/node/mucor-early) and [normal-looking study](#/node/mucor-nondiag).' },
            { heading: '4 · Drug', body: 'Liposomal amphotericin B 5 to 10 mg/kg once daily from day 1; 10 mg/kg/day if the brain is involved; off-label in the US. [1][16] Use the [AmB Dose tool](#/calculator/mucor-amb-dose). Open [Start amphotericin B](#/node/mucor-antifungal).' },
            { heading: '5 · Product check', body: 'Liposomal only. Conventional amphotericin B never above 1.5 mg/kg. 5% dextrose only, no saline, flush the line. [16][19] Open [Product check](#/node/mucor-product).' },
            { heading: '6 · Driver', body: 'Glucose and DKA, steroids, neutrophils. Fixing the acidosis alone does not stop it. [1][24][25] Open [Reverse the driver](#/node/mucor-driver).' },
            { heading: '7 · Surgery and team', body: 'ENT debridement and targeted biopsy tonight; ophthalmology for eye signs; skull-base help for brain disease. [1][8] Open [ENT tonight](#/node/mucor-surgery) and [Who to call](#/node/mucor-team).' },
            { heading: '8 · Place', body: 'Highest level of care if ENT, infectious diseases, MRI and pathology are not available tonight; start the drug before transfer. [1] Open [Can this hospital do it](#/node/mucor-transfer).' },
            { heading: 'Evidence status', body: 'Read in full: the 2019 ECMM/MSG-ERC guideline main text, one 2025 diagnostic review, the AmBisome, Cresemba, Noxafil and amphotericin B deoxycholate labels. Abstract only: most case series and trials. Secondary reviews: echinocandin resistance, deferoxamine. Not found in any source read, so not stated: a child dose of L-AmB, a saline-loading regimen with L-AmB, an endorsed staging system, a transfer checklist. More: [tissue diagnosis](#/info/mucor-tissue), [antifungal evidence and grades](#/info/mucor-antifungal-detail), [what the evidence does not tell us](#/info/mucor-evidence-limits).' },
            { heading: 'Image credits', body: 'Imaging figure: original work, Kittech Six. A schematic, not a scan.\n\nEyelid photo: CDC / Dr. Thomas F. Sellers, Emory University, public domain.\n\nMRI and microscope images: Meena V, Barath S, Singh S, et al., PMC10926969, CC BY 4.0.' },
        ],
        citations: pick(1, 2, 8, 9, 16, 19, 24, 25, 30),
    },
    'mucormycosis-stop': {
        id: 'mucormycosis-stop',
        title: 'Mucormycosis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for biopsy, MRI or ENT to start the drug', body: 'Immediate treatment of suspected disease in an at-risk host is strongly recommended and diagnostic attempts must not delay it. [1] Starting 6 or more days after diagnosis went with 83% versus 49% 12-week mortality in blood-cancer patients. [4] [Start amphotericin B](#/node/mucor-antifungal).' },
            { heading: '🛑 Do NOT confuse the two amphotericin B products', body: 'Conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg; a mucormycosis dose of it can cause fatal cardiac arrest. [19] Liposomal and conventional are not interchangeable mg for mg. [16] [Product check](#/node/mucor-product).' },
            { heading: '🛑 Do NOT mix liposomal amphotericin B with saline', body: 'Reconstitute with sterile water, dilute in 5% dextrose to 1 to 2 mg/mL, and flush the line with 5% dextrose or use a separate line. Saline precipitates it. [16] [Product check](#/node/mucor-product).' },
            { heading: '🛑 Do NOT step the dose up slowly', body: 'Full daily dose from day 1; gradual escalation is advised against (D IIu). [1] Do not drop below 5 mg/kg/day for toxicity without infectious diseases. [1] [Dose](#/node/mucor-antifungal).' },
            { heading: '🛑 Do NOT rely on voriconazole or an echinocandin', body: 'Voriconazole is not active against Mucorales and prior exposure may be associated with higher incidence. [2] Echinocandins do not cover Mucorales (secondary review). [27] Beta-D-glucan and galactomannan do not detect them, so a negative test means nothing. [2][9] [Alternatives](#/node/mucor-alt).' },
            { heading: '🛑 Do NOT be reassured by a normal CT or no eschar', body: 'Early CT is non-specific, MRI shows devitalised mucosa earlier, and one in four cases had no eschar. [9][21] A numb cheek is the finding to keep. [Normal-looking study](#/node/mucor-nondiag).' },
            { heading: '🛑 Do NOT let the glucose be the whole plan', body: 'Correcting DKA alone does not stop the infection. [25] Treat the infection, the glucose, the steroids and the neutropenia together. [1][24] [Driver](#/node/mucor-driver).' },
            { heading: '🛑 Do NOT inject amphotericin B behind the eye, or add deferasirox', body: 'Retrobulbar injection is recommended against (D III). [1] Adjunctive deferasirox is not supported by the DEFEAT trial. [7] [Orbit](#/node/mucor-orbit), [Driver](#/node/mucor-driver).' },
            { heading: '🛑 Do NOT take blind sinus biopsies, or discharge an at-risk patient with facial numbness', body: 'Biopsy should be targeted by endoscopy. [9] An at-risk patient with facial pain and sinus findings needs a scope or MRI plan before discharge. [9] [Low suspicion](#/node/mucor-low).' },
        ],
        citations: pick(1, 2, 4, 7, 9, 16, 19, 21, 24, 25, 27),
    },
    'mucor-where-to-look': {
        id: 'mucor-where-to-look',
        title: 'Where to Look',
        subtitle: 'Face, nose, palate, eye, and the route of spread',
        sections: [
            {
                heading: 'Face, inside the nose, palate, and spread',
                body: '**NOSE:** black, grey or dusky mucosa and crusting; the middle turbinate is the commonest site. Early mucosa may only be pale or swollen. [9][11]\n\n**PALATE:** black or necrotic ulcer on the hard palate. [2]\n\n**CHEEK:** numbness in the cheek or upper lip means early nerve invasion until proven otherwise. [9]\n\n**EYE:** ptosis, proptosis, limited movement, reduced vision; black discharge from the eye is a diagnostic sign. [2]\n\n**SPREAD:** from the sinuses through bone to orbit, eye and brain. [1] [Bedside exam](#/node/mucor-exam).',
            },
            {
                heading: 'Photo: what early eye disease looks like',
                image: { src: 'images/mucormycosis/mucor-periorbital-cdc-phil2831.jpg', alt: 'Swollen, red, drooping upper eyelid in a patient with periorbital mucormycosis; no black tissue is visible', caption: 'Periorbital mucormycosis. CDC / Dr. Thomas F. Sellers, Emory University, PHIL #2831. Public domain.', openable: true },
                body: 'Swollen, red, drooping lid and no black tissue on the skin. It can pass for simple cellulitis, so look in the nose and at the palate.',
            },
        ],
        citations: pick(1, 2, 9, 11),
    },
    'mucor-imaging': {
        id: 'mucor-imaging',
        title: 'Imaging: Black Turbinate and Its Limits',
        subtitle: 'What contrast MRI and CT can and cannot say',
        sections: [
            {
                heading: 'The black turbinate sign',
                image: {
                    src: 'images/mucormycosis/imaging.svg',
                    alt: 'Schematic contrast MRI of the nose showing a normal enhancing turbinate with a bright rim beside a non-enhancing black turbinate, with the limits of the sign',
                    caption: 'Schematic, not a scan. Original work, Kittech Six.',
                    openable: true,
                },
                body: 'A turbinate that does not enhance on contrast T1 MRI is devitalised mucosa. [14] **Absent enhancement is seen in about 60% of invasive fungal sinusitis, and non-enhancing turbinates occur in up to 30% of patients without it.** Peripheral enhancement and thin septations help separate normal. [9]',
            },
            { heading: 'MRI versus CT', body: 'The guideline prefers MRI to CT when eye or brain disease is suspected, for its greater sensitivity. [1] In 17 cases and 6 controls (mixed mucor and aspergillus) MRI sensitivity was 85% and 86% for two readers versus 57% and 69% for CT; negative predictive value 71 to 100% versus 45 to 67%. [10] No prospective study of mucormycosis alone was found.' },
            { heading: 'What CT shows', body: 'Early CT: mucosal thickening or opacification, with or without a fluid level, and it may not separate bacterial sinusitis from invasive fungal disease. Later: subtle bone erosion and reticulation of the fat behind the maxillary sinus. [9] Erosion ranged from 0 to 57% across studies, and infection can cross small vascular channels without erosion. [15] CT is complementary for surgical planning. [9]' },
            { heading: 'Other MRI findings', body: 'Restricted diffusion in about 90%. Retro-antral fat involvement about 30%, pterygopalatine fossa about 7%. Orbit involvement up to 83% at first MRI; cavernous sinus and brain each 5 to 10%. [9]' },
            { heading: 'Rule', body: 'Do not delay treatment for imaging, and do not let a normal study cancel a numb cheek in an at-risk host. [1][9] [Imaging step](#/node/mucor-imaging).' },
            {
                heading: 'Scan: black turbinate',
                image: { src: 'images/mucormycosis/rocm-mri-black-turbinate-sign.jpg', alt: 'Coronal contrast MRI with an arrow at a left turbinate that does not enhance, beside left maxillary sinus disease', caption: 'Black turbinate sign (arrow) on contrast MRI. Meena V, et al. Cureus 2024. doi:10.7759/cureus.53962. CC BY 4.0.', openable: true },
                body: 'The arrow marks a turbinate that does not take up contrast.',
            },
        ],
        citations: pick(1, 9, 10, 14, 15),
    },
    'mucor-tissue': {
        id: 'mucor-tissue',
        title: 'Tissue and Lab Diagnosis',
        subtitle: 'What to send, what the tests cannot do',
        sections: [
            { heading: 'Endoscopy and biopsy', body: 'In diabetic patients with facial pain, sinusitis, proptosis or ophthalmoplegia, CT or MRI, then endoscopy, then biopsy are all strongly recommended. [1] Rigid endoscopy with frozen-section biopsy of suspicious areas and the middle turbinate allows timely diagnosis. [11] Blind sinonasal biopsy is not recommended. [9]' },
            { heading: 'Frozen section', body: 'Frozen section versus paraffin: sensitivity 90.6%, specificity 72.7%, accuracy 86.0% in one centre (43 patients). [12]' },
            { heading: 'Histology', body: 'Hyphae 6 to 16 um wide, ribbon-like, non-septate or sparsely septate, irregular branching. Aspergillus hyphae are 3 to 5 um, regularly septate. Width and ribbon shape are more reliable than septa or branching angle. The commonest error is calling Mucorales Aspergillus. [1] Stains: H&E, PAS, GMS; calcofluor white for direct microscopy. Culture: avoid homogenising tissue, incubate at 30 and 37 C. [1]' },
            { heading: 'Swab', body: 'A nasal swab with hyphae on microscopy is highly indicative and may suffice to start treatment, but cannot separate colonisation from invasion. [9]' },
            { heading: 'Blood tests', body: 'Beta-D-glucan and Aspergillus galactomannan do not detect Mucorales; no routine blood test exists. [2][9] Not stated: a published sensitivity of beta-D-glucan for mucormycosis was not found.' },
            {
                heading: 'Slide: what pathology is looking for',
                image: { src: 'images/mucormycosis/rocm-histology-aseptate-hyphae-he.jpg', alt: 'Two H&E microscope fields showing broad ribbon-like fungal hyphae with wide-angle branching', caption: 'Mucorales in tissue, H&E. Meena V, et al. Cureus 2024. doi:10.7759/cureus.53962. CC BY 4.0.', openable: true },
                body: 'Broad, ribbon-like hyphae with wide-angle branching, clearest in panel A.',
            },
        ],
        citations: pick(1, 2, 9, 11, 12),
    },
    'mucor-antifungal-detail': {
        id: 'mucor-antifungal-detail',
        title: 'Antifungal Evidence and Grades',
        subtitle: 'ECMM/MSG-ERC 2019 grades, labels, conflicts',
        sections: [
            { heading: 'Liposomal amphotericin B', body: '5 to 10 mg/kg/day: A IIu, all sites. Brain involved: 10 mg/kg/day for an initial 28 days: A III (animal data and 9 patients). Gradual escalation: D IIu (against). Doses above 10 mg/kg did not raise blood levels. 10 mg/kg brought substantial but mostly reversible creatinine rises. [1]' },
            { heading: 'Off-label in the US', body: 'The AmBisome label has no mucormycosis indication. Its initial doses are 3 mg/kg/day empirical, 3 to 5 mg/kg/day for Aspergillus, Candida and Cryptococcus, 6 mg/kg/day for cryptococcal meningitis in HIV. [16]' },
            { heading: 'Conflict: is more than 5 mg/kg worth it?', body: 'The guideline says 5 to 10 mg/kg. A Japanese national analysis of 82 patients (70.7% pulmonary) found no survival gain above 5 mg/kg (adjusted HR 0.86, 95% CI 0.28 to 2.68). [20][1] Low relevance to the sinus, but the guideline dose for brain disease is the one with the weakest base.' },
            { heading: 'Isavuconazonium', body: '372 mg (= 200 mg isavuconazole) every 8 hours for 6 doses, then 372 mg daily from 12 to 24 hours after the last load: B IIh first line, strong as salvage. Open-label trial of 37 patients: day-42 death 33% (primary treatment) versus 39% in matched amphotericin controls. [1][5][17]' },
            { heading: 'Posaconazole', body: 'Delayed-release tablet or IV 300 mg twice on day 1 then 300 mg daily: B IItu first line. Oral suspension: C IIu. Not on the US label for mucormycosis. [1][18]' },
            { heading: 'Do not cover Mucorales', body: 'Voriconazole (CDC). Echinocandins (secondary review). The guideline names only two proven classes: polyenes and, now, isavuconazole and posaconazole. [1][2][27]' },
            { heading: 'Combination therapy', body: 'Guideline: only marginal support (C). One retrospective series of 41 biopsy-proven cases found success 100% with polyene plus caspofungin versus 45% with polyene alone, but a propensity analysis cited in the guideline text found no benefit in blood-cancer patients. [1][6] The reported mortality 6.6% with amphotericin plus azole versus 31.5% with amphotericin alone is observational and likely confounded. [23]' },
            { heading: 'Amphotericin B safety', body: 'Monitor kidney, liver and blood counts and electrolytes, particularly magnesium and potassium. Anaphylaxis is reported with all amphotericin B products; stop the infusion and do not re-challenge. Corticosteroids add to potassium loss. [16] The AmBisome label has no saline-loading instruction.' },
        ],
        citations: pick(1, 2, 5, 6, 16, 17, 18, 20, 23, 27),
    },
    'mucor-evidence-limits': {
        id: 'mucor-evidence-limits',
        title: 'What the Evidence Does Not Tell Us',
        subtitle: 'Conflicts and gaps',
        sections: [
            { heading: 'Staging', body: 'The 2019 guideline main text has no staging system. A 34-patient Indian series proposed stages I to III; other schemes exist but none is endorsed. [1][8]' },
            { heading: 'Orbit', body: 'The guideline asks for early complete surgery; a small series supports orbit sparing in limited rhino-orbital disease with rapid metabolic control. The two are not reconciled. [1][8]' },
            { heading: 'Delay', body: 'The delay data (6 or more days after diagnosis) are from blood-cancer patients, not DKA. No threshold for diabetic disease was found. [4]' },
            { heading: 'Imaging', body: 'No prospective mucormycosis-only comparison of CT and MRI was found; figures are from small mixed series. [10]' },
            { heading: 'Hyperbaric oxygen and iron chelation', body: 'Hyperbaric oxygen: efficacy uncertain (CDC). [2] Deferasirox: the DEFEAT trial does not support it. [7] Deferoxamine: a secondary review lists it as a risk setting; no stop order was found. [28]' },
            { heading: 'Children and pregnancy', body: 'The guideline has a paediatric section in its appendix (pages 23 and 25) that was not read for this consult. Agree the dose with paediatric infectious disease and pharmacy now; do not delay the first dose. No pregnancy outcome series for L-AmB in mucormycosis was found: only the labels. [1][16][26]' },
            { heading: 'Transfer and admission', body: 'No published ROCM transfer checklist or ED admission rule was found. The guideline rule is referral to the highest level of care. [1]' },
        ],
        citations: pick(1, 2, 4, 7, 8, 10, 16, 26, 28),
    },
};
