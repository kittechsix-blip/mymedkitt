// Deliberately volatile. Never serialize OB history into consult slots or analytics.
export const fields = ['G', 'T', 'P', 'A', 'L'] as const;
export type HistoryCounts = Record<typeof fields[number], number | null>;
export type OBPatient = {
  history: HistoryCounts;
  status: 'unknown' | 'pregnant' | 'not-pregnant';
  dating?: { source: 'edd' | 'lmp'; date: string };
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
export function gestation(dating: NonNullable<OBPatient['dating']>, today = localDate()) {
  const due = calendarDay(dating.date) + (dating.source === 'lmp' ? 280 : 0);
  const days = calendarDay(today) - due + 280;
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
