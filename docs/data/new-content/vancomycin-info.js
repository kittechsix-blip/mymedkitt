// myMedKitt - Vancomycin Infusion Reaction (info page).
// Reached from the vancomycin drug card caution and from the anaphylaxis tree (anaph-diagnosis, anaph-mild).
// Registered in INFO_PAGES via the spread in info-pages.ts. Citations are inlined (own numbering).
// Sources: DailyMed label, Sivagnanam 2003, Alvarez-Arango NEJM 2021, Alvarez-Arango JACI Pract 2026 (author manuscript).
const VIR_CITATIONS = [
    { num: 1, text: 'Vancomycin hydrochloride for injection (lyophilized powder) prescribing information, Warnings, Adverse Reactions, Dosage and Administration. DailyMed, NLM. dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1bda7fa4-fdee-410a-a216-02cfbf91632f' },
    { num: 2, text: 'Sivagnanam S, Deleu D. Red man syndrome. Crit Care. 2003;7(2):119-120. doi:10.1186/cc1871. PMID 12720556. (Short commentary; 2003, so it predates the MRGPRX2 mechanism.)' },
    { num: 3, text: 'Alvarez-Arango S, Ogunwole SM, Sequist TD, Burk CM, Blumenthal KG. Vancomycin Infusion Reaction - Moving beyond "Red Man Syndrome". N Engl J Med. 2021;384(14):1283-1286. doi:10.1056/NEJMp2031891. PMID 33830710.' },
    { num: 4, text: 'Alvarez-Arango S, Konvinse KC, Pujar M, Salciccioli IP, Bland CM, Blumenthal KG. Redefining Diagnostic and Management Approaches to Vancomycin Adverse Drug Reactions. J Allergy Clin Immunol Pract. 2026;14(5):1034-1047. doi:10.1016/j.jaip.2026.02.008. PMID 42103430. (Read as the author manuscript; the final text may differ.)' },
];
export const INFO_PAGES_VIR = {
    'vanc-infusion-reaction': {
        id: 'vanc-infusion-reaction',
        title: 'Vancomycin Infusion Reaction (Red Man Syndrome)',
        subtitle: 'Formerly red man syndrome: flushing, itch, rash during the infusion',
        citations: VIR_CITATIONS,
        sections: [
            {
                heading: 'What it is',
                body: '• A rate-related reaction from histamine release, not an allergy. It occurs without prior sensitization and independent of IgE. [2][3][4]\n• The 2026 review calls direct mast cell activation through MRGPRX2 the best explanation; the mechanism is likely, not proven. [4]\n• Use the term "infusion reaction": it is non-immune, usually infusion-rate dependent, and preventable with rate changes, antihistamine premedication, or both. [3]\n• Reported in 4-47% of exposed patients. [4]',
            },
            {
                heading: 'Recognize it',
                body: '• Pruritus and an erythematous rash of the face, neck, and upper torso, about 4-10 min after the infusion starts or soon after it ends. [2]\n• Label wording: flushing of the upper body ("red neck") or pain and muscle spasm of the chest and back; usually resolves within 20 minutes but may persist for several hours. [1]\n• Less often hypotension and angioedema; in severe cases chest pain and dyspnea. [2]\n• It can occur for the first time after several doses, or with a slow infusion. [2]\n• Other presentations: warmth without erythema, isolated palmar erythema, urticaria. [3]',
            },
            {
                heading: 'Do this now',
                body: '• Stop the infusion. Stopping usually results in prompt cessation of the reaction. [1][2]\n• Diphenhydramine 50 mg IV or PO can abort most reactions. [2]\n• The 2026 review notes current guidance favors nonsedating, high-dose antihistamines over diphenhydramine for non-IgE immediate reactions. It gives no dose in the text reviewed, so none is listed here. [4]\n• Hypotension: IV fluids; vasopressors if severe. [2]\n• Hypotension that does not respond promptly, bronchospasm, or stridor: treat as anaphylaxis and give epinephrine per the [Anaphylaxis](#/tree/anaphylaxis) pathway. [4]\n• Rapid bolus (over several minutes) can cause exaggerated hypotension, including shock and rarely cardiac arrest. [1]',
            },
            {
                heading: 'Restart',
                body: '• Once the rash and itching dissipate, resume at a slower rate and/or a lesser dosage. [2]\n• Label minimum: no faster than 10 mg/min or over at least 60 minutes, whichever is longer, at a concentration of no more than 5 mg/mL. [1]\n• 2026 review: extending the infusion to at least 2 hours for doses over 1 g prevents recurrence in most cases. [4]\n• Healthy volunteers given 1 g: symptoms in 8 of 10 over 1 hour versus 3 of 10 over 2 hours. [2]\n• The label notes infusion-related events may still occur at any rate or concentration. [1]\n• No source reviewed gives a specific restart rate in mg/min after a reaction, so none is listed. Choose a slower rate with pharmacy.',
            },
            {
                heading: 'Not an allergy',
                body: '• Do not label the patient vancomycin-allergic. A documented infusion reaction means vancomycin is reasonably safe to give again if the rate is reduced, the patient is pretreated with an antihistamine, or both. [3]\n• A mislabeled allergy affects a lifetime of clinical decisions; document the drug, the reaction, timing, severity, and what treated it. [3][4]\n• True IgE-mediated vancomycin reactions are exceedingly rare (about 7 case reports described). [4]\n• Tryptase cannot tell the mechanisms apart, and the two can look identical. [4]',
            },
            {
                heading: 'When it is NOT just an infusion reaction',
                body: '• Bronchospasm or cardiovascular compromise, or a reaction that recurs despite a slower infusion: evaluate for a possible IgE-mediated reaction. [4]\n• If anaphylaxis is suspected, give epinephrine. Use the [Anaphylaxis](#/tree/anaphylaxis) pathway for dosing. [4]\n• Refer for allergy evaluation afterward. [4]',
            },
            {
                heading: 'Next doses',
                body: '• Pretreatment studied most often: diphenhydramine 50 mg IV, 30-60 minutes before the infusion. [4]\n• Infuse at the slower rate that worked. [3][4]\n• Risk rises with higher doses, higher concentrations, and faster rates. [4]\n• Other histamine-releasing drugs add to the risk: opioids, muscle relaxants, contrast dye. [2]\n• Anesthetic agents raise the frequency of infusion-related events; the label suggests a 60-minute infusion before anesthetic induction. [1]',
            },
        ],
    },
};
