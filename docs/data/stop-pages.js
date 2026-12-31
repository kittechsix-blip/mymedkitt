// myMedKitt — Stop Pages (Do NOT Items)
// All "Do NOT" info pages for every consult — 5-10 critical pitfalls per consult.
// Auto-registered via info-service.ts. Auto-surfaced via 🛑 Stop button in contextual toolbar.
import { STOP_PAGES_01 } from './stop-pages/batch-01.js';
import { STOP_PAGES_02 } from './stop-pages/batch-02.js';
import { STOP_PAGES_03 } from './stop-pages/batch-03.js';
import { STOP_PAGES_04 } from './stop-pages/batch-04.js';
import { STOP_PAGES_05 } from './stop-pages/batch-05.js';
import { STOP_PAGES_06 } from './stop-pages/batch-06.js';
import { STOP_PAGES_07 } from './stop-pages/batch-07.js';
import { STOP_PAGES_08 } from './stop-pages/batch-08.js';
import { STOP_PAGES_09 } from './stop-pages/batch-09.js';
import { STOP_PAGES_10 } from './stop-pages/batch-10.js';
import { STOP_PAGES_11 } from './stop-pages/batch-11.js';
import { STOP_PAGES_12 } from './stop-pages/batch-12.js';
import { STOP_PAGES_13 } from './stop-pages/batch-13.js';
import { STOP_PAGES_14 } from './stop-pages/batch-14.js';
import { STOP_PAGES_15 } from './stop-pages/batch-15.js';
import { STOP_PAGES_16 } from './stop-pages/batch-16.js';
export const STOP_PAGES = {
    ...STOP_PAGES_01,
    ...STOP_PAGES_02,
    ...STOP_PAGES_03,
    ...STOP_PAGES_04,
    ...STOP_PAGES_05,
    ...STOP_PAGES_06,
    ...STOP_PAGES_07,
    ...STOP_PAGES_08,
    ...STOP_PAGES_09,
    ...STOP_PAGES_10,
    ...STOP_PAGES_11,
    ...STOP_PAGES_12,
    ...STOP_PAGES_13,
    ...STOP_PAGES_14,
    ...STOP_PAGES_15,
    ...STOP_PAGES_16,
    'hantavirus-pulmonary-syndrome-stop': {
        id: 'hantavirus-pulmonary-syndrome-stop',
        title: 'Hantavirus pulmonary syndrome • Pitfalls',
        subtitle: 'Critical actions and treatment errors',
        citations: [
            { num: 1, text: 'CDC • Clinician Brief: Hantavirus Pulmonary Syndrome https://www.cdc.gov/hantavirus/hcp/clinical-overview/hps.html' },
            { num: 2, text: 'PAHO • Clinical management of hantavirus infection, 2026 https://www.paho.org/sites/default/files/2026/05/updatedhantavirusguideclinical-managepaho.pdf' },
        ],
        sections: [
            { heading: 'Do not wait for serology', body: 'Start ICU care on suspicion. Early negative testing can miss HPS. [1][2]' },
            { heading: 'Do not delay transfer until collapse', body: 'Call the ECMO center at first deterioration. [1][2]' },
            { heading: 'Avoid large fluid boluses', body: 'Capillary leak can accelerate pulmonary edema. Use early pressors for shock when fluid tolerance is poor. [2]' },
            { heading: 'Avoid reflex diuresis in shock', body: 'This pulmonary edema is capillary leak with a falling circulating volume, not fluid overload. Reassess perfusion and bedside echo before any diuretic. [2]' },
            { heading: 'Do not rely on IV ribavirin', body: 'Benefit has not been demonstrated in HPS. Prioritize cardiopulmonary support. [1]' },
        ],
    },
};
export function getAllStopPages() {
    return Object.values(STOP_PAGES);
}
