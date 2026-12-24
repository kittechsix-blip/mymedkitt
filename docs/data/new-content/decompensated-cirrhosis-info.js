// myMedKitt: Decompensated cirrhosis Steps and Stop pages. Citation numbers match DECOMPENSATED_CIRRHOSIS_CITATIONS.
// A copy of DECOMPENSATED_CIRRHOSIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const DECOMPENSATED_CIRRHOSIS_CITATIONS = [
    { "num": 1, "text": "Biggins SW, Angeli P, Garcia-Tsao G, et al. Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: 2021 practice guidance by AASLD. Hepatology. 2021;74(2):1014-1048. doi:10.1002/hep.31884" },
    { "num": 2, "text": "Nadim MK, Kellum JA, Forni L, et al. Acute kidney injury in patients with cirrhosis: ADQI and International Club of Ascites consensus. J Hepatol. 2024;81(1):163-183. https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/" },
    { "num": 3, "text": "TERLIVAZ (terlipressin) US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a35b86c-f451-4fac-8499-43019e4da354" },
    { "num": 4, "text": "O'Leary JG, Greenberg CS, Patton HM, Caldwell SH. AGA clinical practice update: coagulation in cirrhosis. Gastroenterology. 2019;157(1):34-43. https://pubmed.ncbi.nlm.nih.gov/30986390/" },
];
const pick = (...nums) => DECOMPENSATED_CIRRHOSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const DECOMPENSATED_CIRRHOSIS_INFO_PAGES = {
    'decompensated-cirrhosis-steps': {
        id: 'decompensated-cirrhosis-steps',
        title: 'Decompensated Cirrhosis: Steps Summary',
        subtitle: 'Stabilize, find the trigger, treat each complication, decide',
        sections: [
            { heading: '1 · Stabilize', body: 'Airway, circulation, mental status, glucose. Infection signs may be absent. [1] Open [Start](#/node/cirr-start).' },
            { heading: '2 · Bleeding', body: 'Any GI bleeding: treat as variceal. Open [GI bleeding](#/node/cirr-variceal).' },
            { heading: '3 · Trigger and tap', body: 'Cultures, urine, chest x-ray and a diagnostic tap for every admitted patient with ascites. No plasma or platelets just for the tap. [1][4] Open [Trigger](#/node/cirr-trigger) and [Tap](#/node/cirr-tap).' },
            { heading: '4 · Kidney injury', body: 'Stop diuretics and nephrotoxins, restore volume, then decide on hepatorenal syndrome. [2] Open [Kidney injury](#/node/cirr-aki) and [Hepatorenal syndrome](#/node/cirr-hrs).' },
            { heading: '5 · Other complications', body: 'Open [Encephalopathy](#/node/cirr-he), [Jaundice or liver failure](#/node/cirr-liver), [Ascites and sodium](#/node/cirr-ascites) and [Coagulopathy](#/node/cirr-coag).' },
            { heading: '6 · Drugs', body: 'No NSAIDs, ACE inhibitors, ARBs or aminoglycosides. [1] Open [Drugs to avoid](#/node/cirr-meds).' },
            { heading: '7 · Disposition', body: 'Admit for a new complication. Score with [MELD 3.0](#/calculator/meld-3) and [Child-Pugh](#/calculator/child-pugh). Ask about transplant. [1] Open [Disposition](#/node/cirr-dispo).' },
        ],
        citations: pick(1, 2, 4),
    },
    'decompensated-cirrhosis-stop': {
        id: 'decompensated-cirrhosis-stop',
        title: 'Decompensated Cirrhosis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT rule out infection because there is no fever', body: 'Typical symptoms may be absent. Suspect infection whenever the patient gets worse. [1] [Find the trigger](#/node/cirr-trigger)' },
            { heading: '🛑 Do NOT admit ascites without a diagnostic tap', body: 'Tap even without signs of infection. [1] [Tap](#/node/cirr-tap)' },
            { heading: '🛑 Do NOT transfuse to fix the INR before a tap', body: 'Coagulopathy is not a contraindication, and INR targets are not supported. [1][4] [Coagulopathy](#/node/cirr-coag)' },
            { heading: '🛑 Do NOT continue diuretics in kidney injury', body: 'Stop diuretics and nephrotoxins and look for the cause. [1][2] [Kidney injury](#/node/cirr-aki)' },
            { heading: '🛑 Do NOT start terlipressin in a hypoxic or overloaded patient', body: 'It can cause fatal respiratory failure. [3] [Hepatorenal syndrome](#/node/cirr-hrs)' },
            { heading: '🛑 Do NOT give NSAIDs, ACE inhibitors, ARBs or aminoglycosides', body: 'They lower kidney perfusion or injure the kidney. [1] [Drugs to avoid](#/node/cirr-meds)' },
            { heading: '🛑 Do NOT correct chronic low sodium by more than 8 mEq/L in 24 hours', body: 'Risk of osmotic demyelination. Aim for 4 to 6. [1] [Ascites and sodium](#/node/cirr-ascites)' },
        ],
        citations: pick(1, 2, 3, 4),
    },
};
