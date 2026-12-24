// myMedKitt: decompensated cirrhosis tools. Child-Pugh and MELD 3.0.
// Pure functions plus structural calculator definitions (no registry import, to avoid a cycle).
// Child-Pugh table: FDA guidance, hepatic impairment pharmacokinetics, Table 1.
// MELD 3.0: Kim 2021 equation and bounds; dialysis rule and 6 to 40 limits from OPTN policy 9.1.D.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export function meld3(i) {
    const bili = Math.max(1, i.bilirubin);
    const inr = Math.max(1, i.inr);
    const cr = i.dialysis ? 3 : clamp(i.creatinine, 1, 3);
    const na = clamp(i.sodium, 125, 137);
    const alb = clamp(i.albumin, 1.5, 3.5);
    const raw = (i.female ? 1.33 : 0)
        + 4.56 * Math.log(bili)
        + 0.82 * (137 - na)
        - 0.24 * (137 - na) * Math.log(bili)
        + 9.09 * Math.log(inr)
        + 11.14 * Math.log(cr)
        + 1.85 * (3.5 - alb)
        - 1.83 * (3.5 - alb) * Math.log(cr)
        + 6;
    return clamp(Math.round(raw), 6, 40);
}
export const MELD_3_CALCULATOR = {
    id: 'meld-3',
    title: 'MELD 3.0',
    subtitle: 'Liver disease severity, adults 18 and up',
    description: 'Enter bilirubin, sodium, INR, creatinine and albumin from the same draw. A higher score means a higher risk of death without transplant.',
    fields: [
        { name: 'bilirubin', label: 'Total bilirubin', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        { name: 'sodium', label: 'Sodium', type: 'number', points: 0, valueIsPoints: true, unit: 'mmol/L' },
        { name: 'inr', label: 'INR', type: 'number', points: 0, valueIsPoints: true },
        { name: 'creatinine', label: 'Creatinine', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Not needed if the dialysis switch is on.' },
        { name: 'albumin', label: 'Albumin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
        { name: 'female', label: 'Female', type: 'toggle', points: 0 },
        { name: 'dialysis', label: 'Dialysis twice, or 24 h of CVVHD, in the past week', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Values outside the limits are capped: bilirubin, INR and creatinine at least 1.0, creatinine at most 3.0, sodium 125 to 137, albumin 1.5 to 3.5. Score 6 to 40. Refer a patient with a serious complication of ascites for transplant evaluation whatever the number (AASLD 2021).',
    citations: [
        'Kim WR, Mannalithara A, Heimbach JK, et al. MELD 3.0: the Model for End-stage Liver Disease updated for the modern era. Gastroenterology. 2021;161(6):1887-1895. https://pmc.ncbi.nlm.nih.gov/articles/PMC8608337/',
        'Organ Procurement and Transplantation Network. Policy 9.1.D, MELD Score. https://www.hrsa.gov/sites/default/files/hrsa/optn/optn_policies.pdf',
        'Biggins SW, Angeli P, Garcia-Tsao G, et al. Ascites, SBP and hepatorenal syndrome: 2021 AASLD practice guidance. Hepatology. 2021;74(2):1014-1048. doi:10.1002/hep.31884',
    ],
    computeResult: (values) => {
        const dialysis = values.dialysis > 0;
        const need = ['bilirubin', 'sodium', 'inr', 'albumin', ...(dialysis ? [] : ['creatinine'])];
        if (need.some((k) => !(values[k] > 0))) {
            return { value: '--', label: 'Enter the labs', description: 'Bilirubin, sodium, INR, creatinine and albumin are all needed.', colorVar: '--color-text-muted' };
        }
        const score = meld3({
            female: values.female > 0, dialysis,
            bilirubin: values.bilirubin, sodium: values.sodium, inr: values.inr,
            creatinine: values.creatinine, albumin: values.albumin,
        });
        return {
            value: String(score),
            label: `MELD 3.0: ${score}`,
            description: '**NEXT:** Use the trend with the clinical picture, and call hepatology for a rising score or a new complication. A low score does not make infection, bleeding or kidney injury safe.',
            colorVar: '--color-warning',
        };
    },
};
export const CHILD_PUGH_CALCULATOR = {
    id: 'child-pugh',
    title: 'Child-Pugh Score',
    subtitle: 'Cirrhosis class A, B or C',
    description: 'Score the patient at baseline when you can. An acute bleed, infection or transfusion can raise the score.',
    fields: [
        { name: 'encephalopathy', label: 'Encephalopathy grade', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 1 }, { label: 'Grade 1 or 2', points: 2 }, { label: 'Grade 3 or 4', points: 3 }
            ] },
        { name: 'ascites', label: 'Ascites', type: 'select', points: 0, selectOptions: [
                { label: 'Absent', points: 1 }, { label: 'Slight', points: 2 }, { label: 'Moderate', points: 3 }
            ] },
        { name: 'bilirubin', label: 'Total bilirubin', type: 'select', points: 0, selectOptions: [
                { label: '<2 mg/dL', points: 1 }, { label: '2 to 3 mg/dL', points: 2 }, { label: '>3 mg/dL', points: 3 }
            ] },
        { name: 'albumin', label: 'Albumin', type: 'select', points: 0, selectOptions: [
                { label: '>3.5 g/dL', points: 1 }, { label: '2.8 to 3.5 g/dL', points: 2 }, { label: '<2.8 g/dL', points: 3 }
            ] },
        { name: 'inr', label: 'INR (or PT seconds prolonged)', type: 'select', points: 0, selectOptions: [
                { label: 'INR <1.7 (PT <4 s)', points: 1 }, { label: 'INR 1.7 to 2.3 (PT 4 to 6 s)', points: 2 }, { label: 'INR >2.3 (PT >6 s)', points: 3 }
            ] },
    ],
    results: [
        { min: 5, max: 7, label: 'Class A', risk: 'Mild (5 to 6)', mortality: 'Mild hepatic impairment.', colorVar: '--color-primary' },
        { min: 7, max: 10, label: 'Class B', risk: 'Moderate (7 to 9)', mortality: 'Moderate hepatic impairment. Check drug doses.', colorVar: '--color-warning' },
        { min: 10, max: Infinity, label: 'Class C', risk: 'Severe (10 to 15)', mortality: 'Severe hepatic impairment. Check every drug and dose.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'A 5 to 6, B 7 to 9, C 10 to 15.',
    citations: [
        'US Food and Drug Administration. Guidance for industry: pharmacokinetics in patients with impaired hepatic function. Table 1, Child-Pugh classification. https://www.fda.gov/media/71311/download',
        'Pugh RN, Murray-Lyon IM, Dawson JL, Pietroni MC, Williams R. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg. 1973;60:646-649 (original score, as cited by the FDA guidance).',
    ],
};
