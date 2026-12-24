// myMedKitt: Neonatal Jaundice info pages (steps, stop). Citation numbers match NEONATAL_JAUNDICE_CITATIONS.
// A copy of NEONATAL_JAUNDICE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const NEONATAL_JAUNDICE_CITATIONS = [
    { "num": 1, "text": "Kemper AR, Newman TB, Slaughter JL, et al. Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation. Pediatrics. 2022;150(3):e2022058859. https://doi.org/10.1542/peds.2022-058859" },
    { "num": 2, "text": "Fawaz R, Baumann U, Ekong U, et al. Guideline for the Evaluation of Cholestatic Jaundice in Infants: Joint Recommendations of NASPGHAN and ESPGHAN. J Pediatr Gastroenterol Nutr. 2017;64(1):154-168. Abstract. https://pubmed.ncbi.nlm.nih.gov/27429428/" },
    { "num": 3, "text": "Hsiao CH, Chang MH, Chen HL, et al. Universal screening for biliary atresia using an infant stool color card in Taiwan. Hepatology. 2008;47(4):1233-1240. https://pubmed.ncbi.nlm.nih.gov/18306391/" },
    { "num": 4, "text": "Serinet MO, Wildhaber BE, Broué P, et al. Impact of age at Kasai operation on its results in late childhood and adolescence: a rational basis for biliary atresia screening. Pediatrics. 2009;123(5):1280-1286. https://pubmed.ncbi.nlm.nih.gov/19403492/" },
];
const pick = (...nums) => NEONATAL_JAUNDICE_CITATIONS.filter((c) => nums.includes(c.num));
export const NEONATAL_JAUNDICE_INFO_PAGES = {
    'neonatal-jaundice-steps': {
        id: 'neonatal-jaundice-steps',
        title: 'Neonatal Jaundice: Steps Summary',
        subtitle: 'Brain, sepsis, bilirubin, curve, treat',
        sections: [
            { heading: '1 · Danger signs', body: 'Arching, hypertonia, high-pitched cry, apnea mean urgent exchange. [1] Open [Start](#/node/nnj-start) and [Danger signs](#/node/nnj-screen). Ill infant: [Sick Neonate](#/tree/misfits-peds).' },
            { heading: '2 · Measure', body: 'Total and direct bilirubin, age in hours, gestational age. Hemolysis tests when treating. [1] Open [What to send](#/node/nnj-labs).' },
            { heading: '3 · Cholestasis', body: 'Pale stool or direct above 1.0 mg/dL: biliary atresia workup and gastroenterology. [1][2][3] Open [Check direct](#/node/nnj-direct).' },
            { heading: '4 · Risk factors and curve', body: 'Pick the AAP curve. [1] Open [Risk factors](#/node/nnj-risk) and [Thresholds](#/node/nnj-threshold).' },
            { heading: '5 · Treat', body: 'Open [Phototherapy](#/node/nnj-phototherapy), [Escalation](#/node/nnj-escalate) and [Exchange](#/node/nnj-exchange).' },
            { heading: '6 · Disposition', body: 'Book the recheck before discharge. [1] Open [Below treatment level](#/node/nnj-home).' },
        ],
        citations: pick(1, 2, 3),
    },
    'neonatal-jaundice-stop': {
        id: 'neonatal-jaundice-stop',
        title: 'Neonatal Jaundice: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT judge the level by eye', body: 'Visual estimates can be off by 13 to 15 mg/dL. Measure it. [1] [What to send](#/node/nnj-labs)' },
            { heading: '🛑 Do NOT subtract direct bilirubin from the total', body: 'The curves use total serum bilirubin. [1] [Thresholds](#/node/nnj-threshold)' },
            { heading: '🛑 Do NOT use an adult or remembered threshold', body: 'Read the curve for gestational age, hour of life and risk factors. [1] [Thresholds](#/node/nnj-threshold)' },
            { heading: '🛑 Do NOT wait for a number when there are signs of encephalopathy', body: 'Intermediate or advanced signs call for urgent exchange. [1] [Exchange](#/node/nnj-exchange)' },
            { heading: '🛑 Do NOT give water or dextrose water', body: 'It does not prevent or lower hyperbilirubinemia. Feed milk. [1] [Phototherapy](#/node/nnj-phototherapy)' },
            { heading: '🛑 Do NOT call persistent jaundice breast milk jaundice without a direct bilirubin', body: 'Check total and direct bilirubin and the stool color. [1][3] [Check direct](#/node/nnj-direct)' },
            { heading: '🛑 Do NOT be reassured by a normal G6PD level during hemolysis', body: 'It can be falsely normal. Repeat at least 3 months later. [1] [Risk factors](#/node/nnj-risk)' },
            { heading: '🛑 Do NOT send a jaundiced infant home without a booked recheck', body: 'Delay discharge if follow-up bilirubin cannot be arranged. [1] [Below treatment level](#/node/nnj-home)' },
        ],
        citations: pick(1, 3),
    },
};
