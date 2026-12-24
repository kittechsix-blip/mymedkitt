// myMedKitt: TMJ Disorder and Jaw Dislocation info pages: steps and stop. Citation numbers match TMJ_DISORDER_CITATIONS.
// A copy of TMJ_DISORDER_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const TMJ_DISORDER_CITATIONS = [
    { "num": 1, "text": "Schiffman E, Ohrbach R, Truelove E, et al. Diagnostic criteria for temporomandibular disorders (DC/TMD). J Oral Facial Pain Headache. 2014;28(1):6-27. doi:10.11607/jop.1151" },
    { "num": 2, "text": "Busse JW, Casassus R, Carrasco-Labra A, et al. Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline. BMJ. 2023;383:e076227. doi:10.1136/bmj-2023-076227" },
    { "num": 3, "text": "Ta LE, Dionne RA. Treatment of painful temporomandibular joints with a cyclooxygenase-2 inhibitor: celecoxib compared with naproxen. Pain. 2004;111(1-2):13-21. doi:10.1016/j.pain.2004.04.029" },
    { "num": 4, "text": "Herman CR, Schiffman EL, Look JO, Rindal DB. Clonazepam or cyclobenzaprine added to education and self-care for jaw pain upon awakening. J Orofac Pain. 2002;16(1):64-70." },
    { "num": 5, "text": "Kreiner M, Okeson JP, Michelis V, Lujambio M, Isberg A. Craniofacial pain as the sole symptom of cardiac ischemia. J Am Dent Assoc. 2007;138(1):74-79. doi:10.14219/jada.archive.2007.0024" },
    { "num": 6, "text": "Molina-Collada J, Castrejon I, Monjo I, et al. Performance of the 2022 ACR/EULAR giant cell arteritis classification criteria for diagnosis in patients with suspected giant cell arteritis. RMD Open. 2023;9. doi:10.1136/rmdopen-2022-002970" },
    { "num": 7, "text": "Ardehali MM, Tari N, Bastaninejad S, Amirizad E. Comparison of different approaches to the reduction of anterior temporomandibular joint dislocation: a randomized clinical trial. Int J Oral Maxillofac Surg. 2016;45(8):1009-1014. doi:10.1016/j.ijom.2016.04.015" },
    { "num": 8, "text": "Gorchynski J, Karabidian E, Sanchez M. The syringe technique for reduction of acute nontraumatic temporomandibular dislocations in the emergency department. J Emerg Med. 2014;47(6):676-681. doi:10.1016/j.jemermed.2014.06.050" },
    { "num": 9, "text": "Lum VWM, Poh J. Refractory temporomandibular joint dislocation: reduction using the wrist pivot method (technique descriptions). Clin Pract Cases Emerg Med. 2017;1(4):380-383. doi:10.5811/cpcem.2017.9.35834" },
    { "num": 10, "text": "Prechel U, Ottl P, Ahlers OM, Neff A. The treatment of temporomandibular joint dislocation: a systematic review. Dtsch Arztebl Int. 2018;115(5):59-64. doi:10.3238/arztebl.2018.0059" },
    { "num": 11, "text": "Lin WQ, Wang YH, Lu Y, Lin F, Wang HD. Rapid reduction of temporomandibular joint dislocation with a patient-guided technique: a retrospective case series. BMC Oral Health. 2026;26:963. doi:10.1186/s12903-026-08232-7" },
    { "num": 12, "text": "Yoshida K. Long-standing temporomandibular joint dislocation: a comprehensive review and treatment algorithm. Medicina (Kaunas). 2025;61(9):1505. doi:10.3390/medicina61091505" },
];
const pick = (...nums) => TMJ_DISORDER_CITATIONS.filter((c) => nums.includes(c.num));
export const TMJ_DISORDER_INFO_PAGES = {
    'tmj-disorder-steps': {
        id: 'tmj-disorder-steps',
        title: 'TMJ Disorder: Steps Summary',
        subtitle: 'Danger causes, reduction, pain plan, follow-up',
        sections: [
            { heading: '1 · Dangerous causes', body: 'Heart, temporal artery, infection, fracture, dystonia, tetanus. [5][6] Open [What brought them in](#/node/tmj-screen) and [Dangerous causes](#/node/tmj-danger).' },
            { heading: '2 · Jaw stuck open', body: 'Image first after trauma; ask how long it has been out. [11][12] Open [Confirm](#/node/tmj-dislocation) and [Method](#/node/tmj-reduce).' },
            { heading: '3 · Reduce', body: 'Syringe or extraoral, then intraoral, then sedation. [8][10][12] Open [Syringe or extraoral](#/node/tmj-handsfree), [Intraoral](#/node/tmj-manual) and [Failed](#/node/tmj-failed).' },
            { heading: '4 · After reduction', body: 'Soft diet, no wide opening, oral surgery follow-up. [11] Open [After reduction](#/node/tmj-aftercare).' },
            { heading: '5 · Pain without dislocation', body: 'Reproduce the pain on exam. [1] Open [Jaw exam](#/node/tmj-tmd), [acute pain](#/node/tmj-acute), [closed lock](#/node/tmj-closed-lock) and [chronic pain](#/node/tmj-chronic).' },
        ],
        citations: pick(1, 5, 6, 8, 10, 11, 12),
    },
    'tmj-disorder-stop': {
        id: 'tmj-disorder-stop',
        title: 'TMJ Disorder: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call jaw pain TMJ before thinking of the heart', body: 'Craniofacial pain can be the only symptom of ischemia. [5] [Dangerous causes](#/node/tmj-danger)' },
            { heading: '🛑 Do NOT miss giant cell arteritis at age 50 or older', body: 'Pain that builds with chewing raises the likelihood, and vision is at risk. [6] [Dangerous causes](#/node/tmj-danger)' },
            { heading: '🛑 Do NOT reduce a traumatic jaw without imaging', body: 'Forceful movement can worsen a fracture. [11] [Confirm](#/node/tmj-dislocation)' },
            { heading: '🛑 Do NOT put unprotected thumbs on the molars', body: 'The patient can bite as the joint goes back; use a hands-free or extraoral method when you can. [7] [Method](#/node/tmj-reduce)' },
            { heading: '🛑 Do NOT keep forcing against muscle spasm', body: 'Add analgesia, a relaxant or sedation, or call oral surgery. [12] [Intraoral](#/node/tmj-manual)' },
            { heading: '🛑 Do NOT force open a closed lock or a trismus with fever', body: 'Look for infection first and refer. [Closed lock](#/node/tmj-closed-lock)' },
            { heading: '🛑 Do NOT discharge a reduced jaw without opening limits', body: 'Soft diet and no wide yawning. [11] [After reduction](#/node/tmj-aftercare)' },
            { heading: '🛑 Do NOT treat chronic TMJ pain with opioids', body: 'Strong recommendation against opioids with NSAIDs. [2] [Chronic pain](#/node/tmj-chronic)' },
        ],
        citations: pick(2, 5, 6, 7, 11, 12),
    },
};
