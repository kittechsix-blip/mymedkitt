// myMedKitt: Valproate toxicity info pages (summary, workup tool, pitfalls).
// Citation numbers match the tree's VALPROATE_TOXICITY_CITATIONS. Abstract-only sources are labeled there.
const citations = [
    { num: 1, text: 'Lheureux PE, Penaloza A, Zahir S, Gris M. Science review: carnitine in the treatment of valproic acid-induced toxicity, what is the evidence? Crit Care. 2005;9(5):431-440. doi:10.1186/cc3742.' },
    { num: 2, text: 'Nickson C. Sodium valproate overdose. Life in the Fast Lane, CCC Toxicology. Revised 3 September 2015. https://litfl.com/sodium-valproate-overdose/' },
    { num: 3, text: 'Gziut T, Thanacoody R. L-carnitine for valproic acid-induced toxicity. Br J Clin Pharmacol. 2025;91(3):636. doi:10.1111/bcp.16233.' },
    { num: 4, text: 'Ghannoum M, et al; EXTRIP Workgroup. Extracorporeal treatment for valproic acid poisoning. Clin Toxicol (Phila). 2015;53(5):454-465. PMID 25950372. Abstract only; full text not reviewed.' },
    { num: 7, text: 'CIUSSS de la Capitale-Nationale. Levocarnitine antidote monograph. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/levocarnitine' },
    { num: 8, text: 'Depakote (divalproex sodium) prescribing information. DailyMed set id 08a65cf4-7749-4ceb-6895-8f4805e2b01f, effective 2026-03-31.' },
    { num: 9, text: 'Shadnia S, et al. Favorable results after conservative management of 316 valproate intoxicated patients. J Res Med Sci. 2015;20(7):656. doi:10.4103/1735-1995.166211.' },
    { num: 10, text: 'Barrueto F. Valproic acid and hyperammonemia. University of Maryland EM Educational Pearls #1139. 15 Jul 2010. https://em.umaryland.edu/educational_pearls/1139/' },
    { num: 12, text: 'Hayes B. Naloxone for non-opioid overdoses? University of Maryland EM Educational Pearls #601. 11 Dec 2008. https://em.umaryland.edu/educational_pearls/601/' },
];
const pick = (...nums) => citations.filter((c) => nums.includes(c.num));
export const VALPROATE_INFO_PAGES = [
    {
        id: 'vpa-summary',
        title: 'Valproate: Steps Summary',
        subtitle: 'Valproate / Depakote overdose',
        sections: [
            { heading: '1 · Stabilize', body: 'Airway, breathing and circulation. Check glucose. Send ECG, acetaminophen level, valproate level and **ammonia**. Call the poison center: **1-800-222-1222**. [2]' },
            { heading: '2 · Ammonia', body: 'Send it in every overdose or encephalopathy, even with normal LFTs and level. Open [Workup](#/node/vpa-workup). [1][8][10]' },
            { heading: '3 · L-carnitine', body: 'For symptomatic patients not being hemodialyzed (encephalopathy, decreased consciousness, raised ammonia or hepatotoxicity): **100 mg/kg IV (max 6 g), then 15 mg/kg IV every 4 h**. Open [L-carnitine](#/node/vpa-carnitine). [3][7]' },
            { heading: '4 · Dialysis', body: 'Recommended for level over **1300 mg/L**, cerebral edema or shock. Suggested for level over 900 mg/L, ventilated coma, hyperammonemia or pH 7.10 or lower. Open [EXTRIP](#/node/vpa-extrip). [4]' },
            { heading: '5 · Disposition', body: 'Under 200 mg/kg and well: observe 8 h. Intubated: ICU. Open [Disposition](#/node/vpa-disposition). [2]' },
        ],
        citations: pick(1, 2, 3, 4, 7, 8, 10),
    },
    {
        id: 'vpa-workup-tool',
        title: 'Valproate: Workup List',
        subtitle: 'Labs, imaging and level timing',
        sections: [
            { heading: 'Bedside', body: 'ECG (screening, tachycardia), blood gas with lactate, glucose. [2]' },
            { heading: 'Laboratory', body: 'Valproate level, **ammonia**, CBC, electrolytes with sodium, calcium and creatinine, CK, lipase, osmolality, LFTs, coagulation profile, acetaminophen level. [2]' },
            { heading: 'Imaging', body: 'CT head when cerebral edema is a concern. [2]' },
            { heading: 'Level timing', body: 'Peak is 1 to 4 h for plain tablets and syrup, 3 to 7 h for enteric-coated tablets, and can be delayed up to 18 h in overdose. Bezoars can delay absorption. Repeat every 4 to 6 h in symptomatic patients until falling. [2]' },
            { heading: 'Lab pitfalls', body: 'Write "suspected valproate overdose" and the likely dose on the order, because undiluted samples have given inaccurate levels in severe overdose. [2] Hyperammonemia can occur without hepatotoxicity. [2][10]' },
            { heading: 'Platelets', body: 'A 316-patient series found no evidence that thrombocytopenia indicates severe valproate toxicity. [9]' },
            { heading: 'Normal range', body: 'Therapeutic range is 50 to 100 mg/L (350 to 700 umol/L). [2]' },
        ],
        citations: pick(2, 9, 10),
    },
    {
        id: 'vpa-pitfalls',
        title: 'Valproate: Pitfalls',
        subtitle: 'What is easy to miss',
        sections: [
            { heading: 'Normal LFTs do not exclude hyperammonemia', body: 'Very high ammonia has been reported with normal liver function tests. Send ammonia anyway. [1][10] See [Workup](#/node/vpa-workup).' },
            { heading: 'The level can mislead', body: 'Peaks can be delayed up to 18 h, and severity correlates poorly with the level. Repeat levels and treat the patient. [1][2] See [Levels](#/node/vpa-levels).' },
            { heading: 'Think metabolic, not hepatic', body: 'This is a valproate metabolic effect, not hepatic encephalopathy. L-carnitine is the antidote named in the sources reviewed; none recommends lactulose or nitrogen scavengers. [3][7][10] See [Lactulose](#/node/vpa-lactulose).' },
            { heading: 'Naloxone is not first-line', body: 'Case reports only, with mixed results. [12] See [Support](#/node/vpa-support).' },
            { heading: 'Coma can outlast the level', body: 'Coma may persist after the valproate level normalizes. [2]' },
            { heading: 'Carbapenems lower valproate levels', body: 'Relevant to patients on therapeutic valproate. [8]' },
        ],
        citations: pick(1, 2, 3, 7, 8, 10, 12),
    },
];
