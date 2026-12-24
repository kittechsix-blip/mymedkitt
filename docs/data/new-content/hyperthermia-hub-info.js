// myMedKitt: Hyperthermia Hub info pages (steps, stop). Same ids as the older pages in info-pages.ts; these replace them.
// Citation numbers match HYPERTHERMIA_HUB_CITATIONS.
// A copy of HYPERTHERMIA_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const HYPERTHERMIA_HUB_CITATIONS = [
    { "num": 1, "text": "Walter EJ, Carraretto M. The neurological and cognitive consequences of hyperthermia. Crit Care. 2016;20:199." },
    { "num": 2, "text": "Volpi-Abadie J, Kaye AM, Kaye AD. Serotonin syndrome. Ochsner J. 2013;13(4):533-540. PMC3865832." },
    { "num": 3, "text": "Malignant Hyperthermia Association of the United States. Managing a Crisis: emergency treatment for an acute MH event. https://www.mhaus.org/healthcare-professionals/managing-a-crisis/" },
    { "num": 4, "text": "Clinical Practice Guideline for the Prevention, Diagnosis, and Management of Exertional Heat Illness. US Military Joint Service Medical Providers, Army Heat Center and CHAMP. June 2024." },
    { "num": 5, "text": "Dunkley EJ, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003;96(9):635-642. PMID 12925718." },
    { "num": 6, "text": "Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011;1(1):41-47." },
    { "num": 7, "text": "Ross DS, Burch HB, Cooper DS, et al. 2016 ATA guidelines for diagnosis and management of hyperthyroidism and thyrotoxicosis. Thyroid. 2016;26(10):1343-1421." },
    { "num": 8, "text": "Dawson AH, Buckley NA. Pharmacological management of anticholinergic delirium - theory, evidence and practice. Br J Clin Pharmacol. 2016;81(3):516-524." },
    { "num": 9, "text": "Juurlink DN, Gosselin S, Kielstein JT, et al; EXTRIP Workgroup. Extracorporeal treatment for salicylate poisoning: systematic review and recommendations. Ann Emerg Med. 2015;66(2):165-181. PMID 25986310." },
    { "num": 10, "text": "Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines 2021. Intensive Care Med. 2021;47(11):1181-1247." },
    { "num": 11, "text": "Ylli D, Klubo-Gwiezdzinska J, Wartofsky L. Thyroid emergencies. Pol Arch Intern Med. 2019;129:526. PMID 31237256." },
    { "num": 12, "text": "Proudfoot AT, Krenzelok EP, Vale JA. Position paper on urine alkalinization. J Toxicol Clin Toxicol. 2004;42(1):1-26. PMID 15083932." },
    { "num": 13, "text": "Potts AJ, Bowman NJ, Seger DL, Thomas SHL. Toxicoepidemiology and predictors of death in 2,4-dinitrophenol (DNP) toxicity. Clin Toxicol (Phila). 2021;59(6):515-520. PMID 33021407." },
    { "num": 14, "text": "Lindeman E, Sommer T, Leffler M, et al. Runaway uncoupling in 2,4-dinitrophenol poisoning: clinical and mitochondrial observations from two cases. Toxicol Rep. 2025;16:102183. PMID 41487961." },
    { "num": 15, "text": "National Institute for Health and Care Excellence. Suspected sepsis in people aged 16 or over: recognition, assessment and early management (NG253). 2025, updated 2026. https://www.nice.org.uk/guidance/ng253" },
    { "num": 16, "text": "O'Grady NP, Alexander E, Alhazzani W, et al. Society of Critical Care Medicine and the Infectious Diseases Society of America Guidelines for Evaluating New Fever in Adult Patients in the ICU. Crit Care Med. 2023;51(11):1570-1586. PMID: 37902340." },
];
const pick = (...nums) => HYPERTHERMIA_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const HYPERTHERMIA_HUB_INFO_PAGES = {
    'hyper-steps': {
        id: 'hyper-steps',
        title: 'Hyperthermia Hub - Steps Summary',
        subtitle: 'Core temp, cause triage, active cooling, disposition',
        sections: [
            {
                body: '1. **Core temp first.** Get a rectal/esophageal/bladder temperature - peripheral temps underestimate. Distinguish **fever** (raised set point, antipyretics work) from **true hyperthermia** (normal set point, failed heat dissipation, antipyretics fail). [2][4]\n2. **If core >40C with altered mental status, start active cooling NOW** while you work the cause.\n3. **Pick the most likely cause:**\n   - Exertion/heat exposure -> [Heat Stroke](#/tree/heat-stroke).\n   - Serotonergic drug + clonus/hyperreflexia/mydriasis, rapid onset -> [Serotonin Syndrome](#/tree/serotonin-syndrome).\n   - Antipsychotic + lead-pipe rigidity, slow onset, bradyreflexia -> [NMS](#/tree/nms).\n   - Recent succinylcholine or volatile anesthetic, rising CO\u2082 -> [Malignant Hyperthermia](#/tree/malignant-hyperthermia).\n   - Hyperthyroid history, AF, agitation -> [Thyroid Storm](#/tree/thyroid).\n   - Dry/flushed skin, mydriasis, urinary retention -> [Anticholinergic Toxicity](#/tree/anticholinergic-toxicity).\n   - Tinnitus, hyperpnea, mixed acid-base -> [Salicylate](#/tree/salicylate).\n   - Infection source, rigors, hypotension -> [Sepsis](#/tree/sepsis).\n4. **Cooling:** cold-water immersion for exertional heat stroke, evaporative cooling and ice packs otherwise; cold IV fluids; benzodiazepines for agitation; stop active cooling at about 39C; paralysis for intractable >41C (avoid succinylcholine with rhabdo). Antipyretics do not work. [2][4]\n5. **Disposition:** ICU for >40C, AMS, rigidity, rhabdo/AKI, DIC, or instability. The consult for the cause drives definitive therapy.',
            },
        ],
        citations: pick(1, 2, 4),
    },
    'hyper-stop': {
        id: 'hyper-stop',
        title: 'Hyperthermia Hub - Do NOT',
        subtitle: 'Critical pitfalls in the hot patient',
        sections: [
            { heading: 'Do NOT rely on antipyretics in true hyperthermia', body: 'Acetaminophen and NSAIDs target a raised set point. In heat illness, toxidromes, NMS, and thyroid storm the set point is normal - they do not work, and NSAIDs add renal/GI/coagulopathy risk. Active cooling is the treatment. [Cooling](#/node/hyper-cooling) [2][4]' },
            { heading: 'Do NOT trust a peripheral temperature', body: 'Oral and axillary temps underestimate core. A normal peripheral reading does not exclude life-threatening core hyperthermia. Measure rectal/esophageal/bladder temp. [First minutes](#/node/hyper-start) [4]' },
            { heading: 'Do NOT wait for the diagnosis to start cooling', body: 'Core >40C with AMS is a cooling emergency. Begin active cooling within minutes while the workup runs. [Cooling](#/node/hyper-cooling) [4]' },
            { heading: 'Do NOT give succinylcholine when rhabdomyolysis is likely', body: 'If paralysis is needed for intractable hyperthermia with rigidity, use rocuronium/vecuronium. Succinylcholine risks lethal hyperkalemia in rhabdo. [Cooling](#/node/hyper-cooling) [2]' },
            { heading: 'Do NOT interchange cause-specific antidotes', body: 'Cyproheptadine (serotonin syndrome), dantrolene/bromocriptine (NMS), and thionamide+beta-blocker+iodine (thyroid storm) are not interchangeable. Bromocriptine is contraindicated in serotonin syndrome. Confirm the diagnosis first. [Likely cause](#/node/hyper-triage) [2][6]' },
        ],
        citations: pick(1, 2, 4, 6),
    },
};
