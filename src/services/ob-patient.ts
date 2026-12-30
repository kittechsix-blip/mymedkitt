// Deliberately volatile. Never serialize OB history into consult slots or analytics.
export const fields = ['G', 'T', 'P', 'A', 'L'] as const;
export type HistoryCounts = Record<typeof fields[number], number | null>;
export const ivfEvents = {
  day5: { label: 'Day-5 transfer', offset: 261 },
  day3: { label: 'Day-3 transfer', offset: 263 },
  retrieval: { label: 'Egg retrieval', offset: 266 },
} as const;
export const fundalLandmarks = {
  pubis: { label: 'Symphysis pubis', weeks: 12 },
  umbilicus: { label: 'Umbilicus', weeks: 20 },
  xiphoid: { label: 'Xiphoid', weeks: 36 },
} as const;
type Age = { weeks: number; days: number };
type Ultrasound = { source: 'us'; date: string; lmp?: string } &
  (({ mode: 'report' } & Age) | { mode: 'crl'; mm: number });
export type Dating =
  | { source: 'edd' | 'lmp'; date: string }
  | Ultrasound
  | { source: 'ivf'; date: string; event: keyof typeof ivfEvents }
  | ({ source: 'estimate'; date: string } &
    (({ mode: 'stated' } & Age) | { mode: 'fundus'; landmark: keyof typeof fundalLandmarks }));
export type OBPatient = {
  history: HistoryCounts;
  status: 'unknown' | 'pregnant' | 'not-pregnant';
  dating?: Dating;
};
const day = 86400000;
export function localDate(now = new Date()): string {
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
function calendarDay(date: string): number {
  const value = Date.parse(date + 'T00:00:00Z');
  if (!Number.isFinite(value) || new Date(value).toISOString().slice(0,10) !== date)
    throw new Error('Enter a valid calendar date.');
  return value / day;
}
function ageDays({ weeks, days }: Age) {
  if (!Number.isInteger(weeks) || weeks < 0 || !Number.isInteger(days) || days < 0 || days > 6)
    throw new Error('Enter whole weeks and 0–6 days.');
  return weeks * 7 + days;
}

function scanAge(scan: Ultrasound) {
  if (scan.mode === 'report') return ageDays(scan);
  if (!Number.isFinite(scan.mm) || scan.mm < 10 || scan.mm > 84)
    throw new Error('Enter crown-rump length in mm (10–84) or use the reported gestational age.');
  // Corrected Robinson–Fleming equation, matching Ob/Gyn-Kitt. Round only for display dating.
  return 8.052 * Math.sqrt(1.037 * scan.mm) + 23.73;
}

export function scanComparison(scan: Ultrasound) {
  if (!scan.lmp) return '';
  const menstrual = calendarDay(scan.date) - calendarDay(scan.lmp);
  if (menstrual < 0) throw new Error('The LMP cannot be after the ultrasound.');
  const delta = scanAge(scan) - menstrual;
  const difference = Math.abs(delta);
  const magnitude = difference < 0.05 ? '<0.1' : String(Number(difference.toFixed(1)));
  return (delta === 0 ? 'U/S and LMP agree.' :
    'U/S measures ' + magnitude + ' d ' + (delta > 0 ? 'ahead of' : 'behind') + ' LMP at scan.') +
    ' Review dating with OB. No automatic redating.';
}

export function gestation(dating: Dating, today = localDate()) {
  const now = calendarDay(today);
  const date = calendarDay(dating.date);
  if (dating.source !== 'edd' && date > now) throw new Error('The event date cannot be in the future.');
  let due: number;
  switch (dating.source) {
    case 'lmp': due = date + 280; break;
    case 'edd': due = date; break;
    case 'us':
      scanComparison(dating);
      due = date + 280 - Math.floor(scanAge(dating));
      break;
    case 'ivf':
      if (!Object.prototype.hasOwnProperty.call(ivfEvents, dating.event)) throw new Error('Choose the IVF event.');
      due = date + ivfEvents[dating.event].offset;
      break;
    case 'estimate':
      if (dating.mode === 'fundus') {
        if (!Object.prototype.hasOwnProperty.call(fundalLandmarks, dating.landmark)) throw new Error('Choose a fundal landmark.');
        due = date + 280 - fundalLandmarks[dating.landmark].weeks * 7;
      } else {
        due = date + 280 - ageDays(dating);
      }
      break;
  }
  const days = now - due + 280;
  if (days < 0 || days > 308) throw new Error('Check the date and dating method. Supported range is 0 to 44 weeks.');
  return { weeks: Math.floor(days / 7), days: days % 7, due: new Date(due * day).toISOString().slice(0,10) };
}
export function validateOB(patient: OBPatient) {
  const { history, status, dating } = patient;
  const counts = fields.map(key => history[key]);
  if (counts.some(n => n !== null && (!Number.isSafeInteger(n) || n < 0 || n > 99)))
    throw new Error('Use whole counts from 0 to 99 or leave unknown fields blank.');
  if (status === 'unknown' && counts.every(n => n === null))
    throw new Error('Enter pregnancy status or at least one count.');
  if (dating && status !== 'pregnant') throw new Error('Confirm current pregnancy before entering dates.');
  if (dating) gestation(dating);
  const { G,T,P,A } = history;
  const known = (T ?? 0) + (P ?? 0) + (A ?? 0);
  const current = Number(status === 'pregnant');
  if ((history.L ?? 0) > 0 && ((T === 0 && P === 0) ||
      (G !== null && G <= current + (A ?? 0))))
    throw new Error('Review living children. The entered history leaves no prior delivery.');
  if (G !== null && (G < known + current ||
    (![T,P,A].includes(null) && G > known + (status === 'not-pregnant' ? 0 : 1))))
    throw new Error('Review Gravida. Count each prior pregnancy once and include a current pregnancy. Leave uncertain counts blank.');
}
export function gtpal(h: HistoryCounts) {
  return fields.map(k => k + String(h[k] ?? '?')).join(' ');
}
/** Parity as it is charted: "G3 P1011". Unknown is "?"; hyphens once any count reaches two digits. */
export function parity(h: HistoryCounts) {
  const tpal = fields.slice(1).map(k => h[k] ?? '?');
  return 'G' + (h.G ?? '?') + ' P' + tpal.join(tpal.some(n => typeof n === 'number' && n > 9) ? '-' : '');
}
export const obLifetime = 30 * 60000;
let patient: OBPatient | undefined;
let expires = 0;
export function readOB() {
  if (Date.now() >= expires) patient = undefined;
  return patient;
}
export function saveOB(value: OBPatient) {
  validateOB(value);
  patient = value;
  expires = Date.now() + obLifetime;
}
export function clearOB() { patient = undefined; }
