import { HEMORRHOIDS_CITATIONS as citations } from '../trees/hemorrhoids.js';
export const HEMORRHOIDS_INFO_PAGES = {
    'hemorrhoids-anatomy': {
        id: 'hemorrhoids-anatomy', title: 'External or internal?', subtitle: 'The dentate line determines sensitivity', citations,
        sections: [
            { heading: 'External • below the dentate line', body: 'Somatic innervation makes stretching of anoderm painful. A thrombosed external vein lies under skin at the verge. **No reduction or banding.** The illustration shows location. Color alone does not establish thrombosis. [2,4]',
                image: { openable: true, src: 'images/hemorrhoids/Blausen_0408_Hemorrhoids.png', alt: 'Anal canal with internal cushions above and external hemorrhoids at the verge', caption: 'BruceBlaus, Blausen Medical via Wikimedia Commons. CC BY 3.0, unchanged.' } },
            { heading: 'Internal • above the dentate line', body: 'Bleeding is often painless. Grade I remains internal. Grade II reduces spontaneously. Grade III needs gentle manual reduction if viable. Grade IV is irreducible. New severe pain or dusky irreducible tissue warrants urgent surgical assessment. [1,2]' },
            { heading: 'Banding', body: 'An outpatient option for symptomatic grades I and II and selected grade III internal hemorrhoids after conservative care fails. Never place a band on external tissue. [1]' },
            { heading: 'Image credits', body: '[Blausen 0408 Hemorrhoids](https://commons.wikimedia.org/wiki/File:Blausen_0408_Hemorrhoids.png) by BruceBlaus, Blausen Medical. [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Unchanged.' },
        ],
    },
    'hemorrhoids-differential': {
        id: 'hemorrhoids-differential', title: 'Clot or abscess?', subtitle: 'Examine the skin and the pain trajectory', citations,
        sections: [
            { heading: 'Thrombosed external hemorrhoid', body: 'Sudden pain and a sharply defined tender blue-purple nodule beneath anal verge skin. Uncomplicated thrombosis needs no antibiotics. [2,5]' },
            { heading: 'Anorectal abscess', body: 'Progressive throbbing pain, warmth, redness, induration, pus or fluctuance. Fever can be absent. Consider occult deep infection when pain is severe despite minimal visible changes. [3]',
                image: { openable: true, src: 'images/hemorrhoids/Abscess_diag_02.svg', alt: 'Anal canal and superficial, intersphincteric, ischiorectal and supralevator abscess locations', caption: 'McortNGHH after Armin Kübelbeck, Wikimedia Commons. CC BY-SA 4.0, unchanged.' } },
            { heading: 'Source control', body: 'Arrange prompt drainage evaluation. Involve surgery early for deep disease. Consider CT pelvis with IV contrast in stable patients with suspected occult infection. Add antibiotics for systemic illness, cellulitis or immune compromise. Never delay operative assessment for suspected necrotizing infection. [3]' },
            { heading: 'Other mimics', body: 'Tearing pain with stool and a linear split suggest fissure. Moist radial columns favor internal prolapse. Concentric folds suggest full-thickness rectal prolapse. [2,3]' },
            { heading: 'Image credits', body: '[Abscess diag 02](https://commons.wikimedia.org/wiki/File:Abscess_diag_02.svg) by McortNGHH, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), unchanged. Artist adapted [Armin Kübelbeck’s original](https://commons.wikimedia.org/wiki/File:Piles_diffdiag_01.svg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).' },
        ],
    },
    'hemorrhoids-excision': {
        id: 'hemorrhoids-excision', title: 'Elliptical excision', subtitle: 'Discrete external thrombosis • trained clinicians', citations,
        sections: [
            { heading: '1. Confirm eligibility', body: 'Confirm a focal lesion and informed consent. Review bleeding risk, comorbidities and alternatives. For extensive, necrotic, mixed or uncertain disease, defer bedside excision and involve surgery. [1,2,3,4]' },
            { heading: '2. Exposure and anesthesia', body: 'Use a chaperone, lateral positioning, adequate light and aseptic preparation. Infiltrate around the lesion with local anesthetic within patient-specific dose limits. Confirm anesthesia before cutting. [4]' },
            { heading: '3. Remove the involved plexus', body: 'Use a radial ellipse of skin over the thrombosis. Excise the clot and involved external plexus together, preserving adjacent anoderm and staying superficial to the sphincter. Stop if anatomy is unclear. A simple stab incision risks rethrombosis. [3,4]' },
            { heading: '4. Recheck before discharge', body: 'Apply direct pressure and verify hemostasis. Escalate persistent bleeding immediately. Dress the wound, arrange review and provide [aftercare](#/info/hemorrhoids-aftercare). [4,5]' },
        ],
    },
    'hemorrhoids-aftercare': {
        id: 'hemorrhoids-aftercare', title: 'Aftercare', subtitle: 'Conservative management and post-excision care', citations,
        sections: [
            { heading: 'Soften stool', body: 'Increase dietary fiber gradually, maintain hydration as appropriate and use a stool softener or osmotic laxative for constipation. Avoid straining and prolonged toilet sitting. [1,2,5]' },
            { heading: 'Relieve pain', body: 'Warm sitz baths, wrapped cold packs and nonopioid analgesia as appropriate. Avoid NSAIDs with significant bleeding or renal risk. Routine antibiotics are unnecessary for uncomplicated thrombosis or clean excision. [2,5]' },
            { heading: 'Follow-up', body: 'Arrange wound review after excision. Refer recurrence or persistent prolapse to colorectal surgery. Investigate ongoing bleeding, anemia, weight loss or altered bowel habits even with visible hemorrhoids. [1,4,5]' },
            { heading: 'Return immediately', body: 'Heavy bleeding, syncope, worsening pain, spreading redness, fever, pus, darkening tissue or urinary retention require prompt reassessment. [2,3,4]' },
        ],
    },
    'hemorrhoids-stop': {
        id: 'hemorrhoids-stop', title: 'Before discharge', subtitle: 'Hemorrhoid safety check', citations,
        sections: [
            { heading: 'Exclude emergencies', body: 'Unstable bleeding, sepsis, necrosis or disproportionate pain requires emergency evaluation. A deep abscess may have no visible fluctuance. [3]' },
            { heading: 'Confirm the lesion', body: 'Never reduce or band external thrombosis. Avoid forcing painful or dusky prolapsed mucosa. Reassess persistent severe pain regardless of duration. [1,2,3]' },
            { heading: 'Confirm disposition', body: 'Check hemostasis, pain control and access to follow-up. Give [return precautions](#/info/hemorrhoids-aftercare). [4,5]' },
        ],
    },
};
