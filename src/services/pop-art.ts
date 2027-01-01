/** Decorative specialty paintings (docs/assets/pop/). The look itself is in style.css under "Pop-Out". */
import { CONSULT_LIST } from '../data/consult-list.js';

// position in this list = painting number; the second value is the specialty's hue
const SPECIALTIES: ReadonlyArray<readonly [string, number]> = [
  ['anesthesia-airway', 196], ['cardiology', 352], ['dermatology', 24], ['emergency-medicine', 6],
  ['ent', 266], ['gastroenterology', 32], ['heme-onc', 345], ['infectious-disease', 140],
  ['nephro-rheum-endo', 215], ['neurology', 250], ['ob-gyn', 322], ['ophthalmology', 186],
  ['orthopedics', 40], ['pediatrics', 280], ['pharmacist', 162], ['procedures', 204],
  ['psychiatry', 298], ['critical-care', 190], ['rheumatology', 18], ['toxicology', 104],
  ['trauma-surg', 358], ['us-rads', 228], ['urology', 200], ['vascular', 338],
];
const FALLBACK = 3;

// hub and trick titles are matched by their words; the first match wins
const TOPICS: ReadonlyArray<readonly [RegExp, number]> = [
  [/airway/i, 0], [/chest|palpit|brady|syncope|cardio/i, 1], [/prurit|skin|derm|wound/i, 2],
  [/procedure|access/i, 15], [/\bear\b|otalg|sore throat|\bent\b|dental|facial/i, 4],
  [/abdom|epigas|diarr|\bgi\b|jaundice|rectal/i, 5], [/vaginal|pelvic/i, 10], [/bleed|bruis|lymph/i, 6], [/fever|infect/i, 7],
  [/toxic|ingestion/i, 19], [/urin|dysur|scrot|\burolog|genito/i, 22],
  [/headache|dizz|seizure|neuro|proximal|^weakness|mental/i, 9], [/vaginal|pelvic|\bob\b/i, 10],
  [/vision|optic|ophth/i, 11], [/extrem|\bhip\b|back pain|neck|arthritis|ortho|musculo/i, 12],
  [/infant|child|pediatr/i, 13], [/behavio|psych/i, 16], [/breath|cough|cyanos|hemopt/i, 17],
  [/leg swell|vascular/i, 23], [/diagnos|imag/i, 21],
];

// an absolute address: a relative one inside a custom property would be read against the stylesheet
const artUrl = (n: number): string => `url("${new URL(`assets/pop/art-${n}.webp`, document.baseURI).href}")`;

export function specialtyNumber(categoryId: string): number {
  const n = SPECIALTIES.findIndex(([id]) => id === categoryId);
  return n < 0 ? FALLBACK : n;
}

export function topicNumber(title: string): number {
  return TOPICS.find(([words]) => words.test(title))?.[1] ?? FALLBACK;
}

export function paintSpecialty(el: HTMLElement, categoryId: string): void {
  const n = specialtyNumber(categoryId);
  el.style.setProperty('--art', artUrl(n));
  el.style.setProperty('--h', String(SPECIALTIES[n][1]));
}

export function paintTopic(el: HTMLElement, title: string): void {
  el.style.setProperty('--art', artUrl(topicNumber(title)));
}

/** The painting on a consult's first card: hubs go by complaint, everything else by specialty. */
export function paintConsult(treeId: string, categoryId: string | undefined, title: string): void {
  const line = CONSULT_LIST[treeId];
  const n = treeId.endsWith('-hub') ? topicNumber(title)
    : specialtyNumber(line?.appCategoryId ?? line?.categoryId ?? categoryId ?? '');
  document.documentElement.style.setProperty('--consult-art', artUrl(n));
}
