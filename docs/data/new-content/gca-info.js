import { GCA_SOURCES } from './gca-drugs.js';
function sheet(id, title, subtitle, sections, refs) {
    return { id, title, subtitle, sections: sections.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((num, i) => ({ num: i + 1, text: GCA_SOURCES[num - 1] })) };
}
export const GCA_PAGES = {
    'gca-steps': sheet('gca-steps', 'GCA and PMR workup', 'Draw promptly without delaying urgent steroids', [
        ['First minute', 'Ask about transient or persistent vision loss, diplopia, jaw or tongue fatigue with chewing and new neurologic symptoms. Check acuity separately, pupils, fields, eye movements and neurologic status. [Visual symptoms](#/node/gca-eye) · [Acute ischemia](#/node/gca-emergency)'],
        ['Examination', 'Palpate both temporal arteries for nodularity, tenderness or reduced pulse. Compare arm pressures and peripheral pulses. Listen for bruits. Check shoulder and hip motion, proximal power, gait and small-joint synovitis.'],
        ['Suspected GCA', 'ESR, CRP and CBC with platelets before steroids when feasible. Anemia and thrombocytosis may support suspicion. Normal markers cannot exclude GCA, especially after treatment. Check glucose, renal and hepatic function, BP and infection risk. Document time of first steroid and arrange [confirmation](#/info/gca-confirm).'],
        ['Suspected isolated PMR', 'Obtain inflammatory markers, CBC, glucose, creatinine, liver tests, calcium, alkaline phosphatase and urinalysis. RF and anti-CCP help evaluate RA. Consider CK, TSH, protein electrophoresis and targeted infection testing according to presentation. Shoulder ultrasound may show bursitis or biceps tenosynovitis, neither diagnostic alone.'],
    ], [1, 2, 3, 4, 6, 7]),
    'gca-doses': sheet('gca-doses', 'Steroid selection', 'Adults · choose one pathway and document the first dose', [
        ['Threatened vision or transient visual loss', 'With suspected GCA give [methylprednisolone sodium succinate](#/drug/methylprednisolone-gca/gca-with-threatened-vision) **500–1,000 mg IV now**, then every 24 hours for 3 doses total. Infuse per pulse protocol. ACR describes 3–5 days and BSR up to 3 days. The pulse preference is conditional. Transition to high-dose oral treatment without a gap. [Emergency eye care](#/node/gca-eye)'],
        ['IV delayed', 'If swallowing safely give [prednisolone](#/drug/prednisolone-gca/gca-with-visual-loss) **60–100 mg PO now** while arranging emergency transfer. BSR allows once daily for up to 3 days if IV remains unavailable. Coordinate subsequent doses with the receiving team.'],
        ['Strong suspicion without acute ischemia', '[Prednisone with calculator](#/drug/prednisone-gca/gca-without-acute-ischemia) **1 mg/kg PO once daily, maximum 80 mg/day** under ACR/VF. EULAR recommends 40–60 mg daily. Use one protocol. Start now and arrange specialist assessment within 24 hours. No automatic short taper.'],
        ['Confirmed isolated PMR', 'Exclude GCA and infection. [Prednisone](#/drug/prednisone-gca/isolated-pmr) **15 mg PO each morning** is within both the BSR 12.5–15 mg and EULAR 15–25 mg initial ranges. Individualize for comorbidity. Reassess diagnosis and adherence if response is poor.'],
        ['PMR taper example · prescriber supervised', 'Once controlled, BSR suggests lowering by 2.5 mg every 2–4 weeks to 10 mg daily, then by 1 mg every 4–8 weeks as tolerated. Pause and reassess recurrent symptoms. Never apply this schedule to GCA. [Treatment complications](#/info/gca-risks)'],
    ], [1, 2, 3, 5, 6, 8]),
    'gca-confirm': sheet('gca-confirm', 'Confirm suspected GCA', 'Treat strong suspicion immediately · do not wait for testing', [
        ['Expert ultrasound available now', 'EULAR recommends temporal and axillary artery ultrasound first where skilled operators and appropriate equipment are available. Aim before steroids or within 72 hours of starting. Look for mural thickening and a noncompressible halo. Routine bedside scanning cannot safely exclude GCA.'],
        ['Biopsy pathway', 'ACR/VF favors temporal artery biopsy in settings with less ultrasound expertise. Arrange promptly, ideally within 2 weeks after starting steroids. A later biopsy may still help. Request a segment longer than 1 cm because disease can skip segments. Start unilaterally when localized.'],
        ['When the result disagrees', 'High suspicion with convincing expert imaging may establish GCA under EULAR guidance. With negative, equivocal or discordant findings, review pretest probability and timing. Discuss biopsy, contralateral sampling or further imaging. Do not stop steroids solely because one test is negative.'],
        ['Large-vessel symptoms or negative biopsy', 'Discuss CTA or MRA of neck, chest, abdomen and pelvis to assess major branches and aorta. FDG-PET can reveal extracranial inflammation. Select by urgency, kidney function and expertise. [Acute aortic or limb threat](#/node/gca-emergency) requires immediate emergency imaging and specialist care.'],
    ], [1, 2, 3, 4]),
    'gca-mimics': sheet('gca-mimics', 'What else fits?', 'Avoid a diagnostic steroid trial', [
        ['Head or eye symptoms', 'Thunderclap headache, meningismus, painful red eye or acute monocular loss require parallel emergency pathways. Consider retinal embolus, nonarteritic ischemic optic neuropathy, glaucoma, dissection, zoster or infection. [Monocular vision loss](#/tree/monocular-vision-loss-hub)'],
        ['Chewing pain', 'Jaw claudication typically builds with use and eases at rest. Focal dental tenderness, clicking or joint-line pain suggest alternatives but cannot independently exclude GCA. Tongue ischemia is an emergency.'],
        ['Pain or weakness?', 'Difficulty moving because of pain is common in PMR. True weakness, dysphagia, dark urine or high CK suggests muscle disease or toxicity. Ask about statins, check reflexes and assess breathing.'],
        ['Articular or systemic disease', 'Hand or wrist synovitis suggests [elderly-onset RA](#/tree/rheumatoid-arthritis). A focal hot joint needs urgent sampling. Fever, weight loss, night sweats or bone pain warrant targeted evaluation for infection, endocarditis, cancer and large-vessel inflammation.'],
    ], [2, 6, 7, 11, 13]),
    'gca-risks': sheet('gca-risks', 'Complications and maintenance', 'Specialist therapy · never substitute a biologic for emergency steroids', [
        ['GCA beyond vision', 'Screen for stroke, arm claudication and aortic disease. New focal deficit, cold limb or abrupt chest or back pain → [emergency evaluation](#/node/gca-emergency). Arrange long-term vascular review for stenosis, aneurysm and dissection risk.'],
        ['Glucocorticoids', 'Monitor glucose, BP, infection, mood, delirium, fluid retention, GI bleeding and visual symptoms. Assess fracture risk at initiation and arrange bone protection. BSR recommends a bisphosphonate for PMR starting steroids unless contraindicated. Review kidney function and contraindications with the prescriber. Provide sick-day advice and avoid abrupt withdrawal.'],
        ['GCA · tocilizumab (Actemra)', '[Tocilizumab](#/drug/tocilizumab-gca/adult-gca) **162 mg SC weekly** with a supervised steroid taper. Some patients use every other week. Verify the prescription and last injection.'],
        ['PMR · sarilumab (Kevzara)', '[Sarilumab](#/drug/sarilumab-pmr/adult-pmr) **200 mg SC every 2 weeks** with taper for inadequate response or inability to tolerate steroid taper.'],
        ['Both IL-6 inhibitors', 'Serious infection may occur despite low CRP. Interrupt for serious infection. Check for neutropenia, thrombocytopenia, elevated liver enzymes and lipid changes. Assess new abdominal pain urgently for perforation. Review TB and hepatitis screening. [Relapse assessment](#/node/gca-relapse)'],
    ], [1, 3, 4, 5, 9, 10, 12]),
    'giant-cell-arteritis-pmr-stop': sheet('giant-cell-arteritis-pmr-stop', 'Stop · GCA and PMR', 'Mistakes that can cost vision or delay emergency care', [
        ['Protect vision', '• [Do not dismiss resolved visual loss](#/node/gca-eye).\n• [Do not wait for biopsy or ESR](#/node/gca-treat) when suspicion is strong.\n• [Do not miss stroke or dissection](#/node/gca-emergency) while arranging steroids.'],
        ['Avoid false reassurance', '• [Do not exclude GCA from normal markers alone](#/node/gca-cranial).\n• [Do not use PMR dosing for suspected GCA](#/node/gca-isolated).\n• [Do not diagnose PMR from steroid response alone](#/node/gca-mimic).'],
        ['During therapy', '• [Do not interpret low CRP as proof of safety](#/node/gca-relapse) on IL-6 blockade.\n• [Do not stop chronic steroids abruptly](#/node/gca-toxic).'],
    ], [1, 2, 3, 5, 6, 9, 10, 12]),
};
