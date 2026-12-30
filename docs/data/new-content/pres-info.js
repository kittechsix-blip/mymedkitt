// myMedKitt: PRES info pages: steps and stop.
// Citation numbers match PRES_CITATIONS.
// A copy of PRES_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const PRES_CITATIONS = [
    { "num": 1, "text": "Hinchey J, Chaves C, Appignani B, et al. A reversible posterior leukoencephalopathy syndrome. N Engl J Med. 1996;334(8):494-500. https://pubmed.ncbi.nlm.nih.gov/8559202/" },
    { "num": 2, "text": "Fugate JE, Claassen DO, Cloft HJ, et al. Posterior reversible encephalopathy syndrome: associated clinical and radiologic findings. Mayo Clin Proc. 2010;85(5):427-432. https://pubmed.ncbi.nlm.nih.gov/20435835/" },
    { "num": 3, "text": "McKinney AM, Short J, Truwit CL, et al. Posterior reversible encephalopathy syndrome: incidence of atypical regions of involvement and imaging findings. AJR Am J Roentgenol. 2007;189(4):904-912. https://pubmed.ncbi.nlm.nih.gov/17885064/" },
    { "num": 4, "text": "Lee VH, Wijdicks EF, Manno EM, Rabinstein AA. Clinical spectrum of reversible posterior leukoencephalopathy syndrome. Arch Neurol. 2008;65(2):205-210. https://pubmed.ncbi.nlm.nih.gov/18268188/" },
    { "num": 5, "text": "Hefzy HM, Bartynski WS, Boardman JF, Lacomis D. Hemorrhage in posterior reversible encephalopathy syndrome: imaging and clinical features. AJNR Am J Neuroradiol. 2009;30(7):1371-1379. https://pubmed.ncbi.nlm.nih.gov/19386731/" },
    { "num": 6, "text": "Legriel S, Schraub O, Azoulay E, et al. Determinants of recovery from severe posterior reversible encephalopathy syndrome. PLoS One. 2012;7(9):e44534. https://pubmed.ncbi.nlm.nih.gov/23024751/" },
    { "num": 7, "text": "Covarrubias DJ, Luetmer PH, Campeau NG. Posterior reversible encephalopathy syndrome: prognostic utility of quantitative diffusion-weighted MR images. AJNR Am J Neuroradiol. 2002;23(6):1038-1048. https://pubmed.ncbi.nlm.nih.gov/12063238/" },
    { "num": 8, "text": "Dandoy CE, Linscott LL, Davies SM, et al. Clinical utility of computed tomography and magnetic resonance imaging for diagnosis of posterior reversible encephalopathy syndrome after stem cell transplantation in children and adolescents. Biol Blood Marrow Transplant. 2015;21(11):2028-2032. https://pubmed.ncbi.nlm.nih.gov/26226408/" },
    { "num": 9, "text": "Vest T, Verho L, Rantanen K, et al. A population-based study of posterior reversible encephalopathy syndrome and reversible cerebral vasoconstriction syndrome during pregnancy and puerperium. Eur J Neurol. 2026;33(5):e70615. https://pubmed.ncbi.nlm.nih.gov/42059197/" },
    { "num": 10, "text": "Wagner SJ, Acquah LA, Lindell EP, et al. Posterior reversible encephalopathy syndrome and eclampsia: pressing the case for more aggressive blood pressure control. Mayo Clin Proc. 2011;86(9):851-856. https://pubmed.ncbi.nlm.nih.gov/21878596/" },
    { "num": 11, "text": "Singhal AB, Hajj-Ali RA, Topcuoglu MA, et al. Reversible cerebral vasoconstriction syndromes: analysis of 139 cases. Arch Neurol. 2011;68(8):1005-1012. https://pubmed.ncbi.nlm.nih.gov/21482916/" },
    { "num": 12, "text": "Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. https://pubmed.ncbi.nlm.nih.gov/38284265/" },
    { "num": 13, "text": "Venkatesan A, Tunkel AR, Bloch KC, et al. Case definitions, diagnostic algorithms, and priorities in encephalitis: consensus statement of the International Encephalitis Consortium. Clin Infect Dis. 2013;57(8):1114-1128. https://pubmed.ncbi.nlm.nih.gov/23861361/" },
    { "num": 14, "text": "2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Hypertension. 2025. Section 6.2, Hypertensive Emergencies and Severe Hypertension in Nonpregnant and Nonstroke Patients. https://www.ahajournals.org/doi/10.1161/HYP.0000000000000249" },
];
const pick = (...nums) => PRES_CITATIONS.filter((c) => nums.includes(c.num));
export const PRES_INFO_PAGES = {
    'pres-steps': {
        id: 'pres-steps',
        title: 'PRES: Steps Summary',
        subtitle: 'Recognize, image, exclude look-alikes, treat the cause',
        sections: [
            { heading: '1 · Recognize', body: 'Headache, seizure, confusion or vision loss in both eyes with high or swinging pressure, kidney disease, pregnancy, transplant drugs or chemotherapy. [1][2] Open [Start](#/node/pres-start).' },
            { heading: '2 · MRI', body: 'CT can be normal. [8] Open [MRI](#/node/pres-imaging).' },
            { heading: '3 · Look-alikes', body: 'Basilar stroke, venous sinus thrombosis, vasoconstriction syndrome, encephalitis. Open [Look-alikes](#/node/pres-mimics).' },
            { heading: '4 · Blood pressure and seizures', body: 'Titrate an IV drug and treat seizures. Open [Blood pressure](#/node/pres-bp) and [Seizures](#/node/pres-seizure).' },
            { heading: '5 · Trigger', body: 'Delay in controlling the cause is associated with worse recovery. [6] Open [Find the trigger](#/node/pres-trigger), [pregnancy](#/node/pres-preg), [drug](#/node/pres-drug) and [medical](#/node/pres-medical).' },
            { heading: '6 · Bleeding', body: 'Hemorrhage occurred in 15.2% of one series. [5] Open [Bleeding and infarction](#/node/pres-complications).' },
            { heading: '7 · Disposition', body: 'Admit all. Open [Disposition](#/node/pres-dispo), [ICU](#/node/pres-icu) and [monitored bed](#/node/pres-ward).' },
        ],
        citations: pick(1, 2, 5, 6, 8),
    },
    'pres-stop': {
        id: 'pres-stop',
        title: 'PRES: Do NOT',
        subtitle: 'Pitfalls',
        sections: [
            { heading: '🛑 Do NOT exclude PRES on a normal CT', body: 'CT made the diagnosis in only 8 of 20 in one transplant series. [MRI](#/node/pres-imaging)' },
            { heading: '🛑 Do NOT reject it because the edema is not occipital', body: 'Frontal, temporal, cerebellar and brainstem involvement are common. [MRI](#/node/pres-imaging)' },
            { heading: '🛑 Do NOT lower the pressure before thinking of basilar stroke', body: 'Ischemic stroke has different pressure rules. [Look-alikes](#/node/pres-mimics)' },
            { heading: '🛑 Do NOT rule it out because the pressure is only moderately high', body: 'Eclampsia with PRES often has a systolic below 180 mm Hg. [Pregnancy](#/node/pres-preg)' },
            { heading: '🛑 Do NOT treat the pressure and leave the trigger running', body: 'Stop or reduce the drug, deliver, dialyze or treat sepsis. [Trigger](#/node/pres-trigger)' },
            { heading: '🛑 Do NOT assume persistent confusion is postictal', body: 'Get an EEG. [Seizures](#/node/pres-seizure)' },
            { heading: '🛑 Do NOT assume it will reverse', body: 'Hemorrhage and infarction occur. [Bleeding and infarction](#/node/pres-complications)' },
        ],
        citations: pick(2, 3, 5, 6, 8, 10),
    },
};
