// Home search order for the Re-expansion Pulmonary Edema page. Pure and synchronous.
// Asked by name, or by a symptom after a chest drain or thoracentesis: the page opens first.
// A plain "pulmonary edema" or "frothy sputum" question keeps the first three rows it has without this page.
import type { SearchResult } from './search-service.js';

const PAGE = '/info/reexpansion-pulmonary-edema';
const BY_NAME = /\bre[- ]?expansion\b/i;
const AFTER_DRAINAGE = /\b(after|post)\b.*\b(chest tube|chest drain|pleural drain|thoracentesis|thoracocentesis)\b/i;
const SYMPTOM = /\b(cough\w*|hypox\w*|desat\w*|frothy|o?edema|rpe)\b/i;
const RPE_DRAIN = /\brpe\b.*\b(chest tube|chest drain|thoracentesis)\b/i;
const PLAIN_EDEMA = /\b(pulmonary o?edema|frothy sputum)\b/i;
const DRAINAGE_WORD = /\b(after|post|drain\w*|tube|thoracentesis|thoracocentesis)\b/i;

export function reexpansionPin(query: string, results: SearchResult[]): SearchResult[] {
  if (BY_NAME.test(query) || RPE_DRAIN.test(query) || (AFTER_DRAINAGE.test(query) && SYMPTOM.test(query))) {
    const page: SearchResult = results.find((r) => r.route === PAGE)
      ?? { type: 'info', label: 'Re-expansion Pulmonary Edema', sublabel: 'After a lung is re-expanded or a large pleural effusion is drained', route: PAGE, score: 0 };
    return [page, ...results.filter((r) => r !== page && r.route !== PAGE)];
  }
  if (!PLAIN_EDEMA.test(query) || DRAINAGE_WORD.test(query)) return results;
  const onPage = (r: SearchResult) => r.route === PAGE || r.route.startsWith(`${PAGE}/`);
  const others = results.filter((r) => !onPage(r));
  return [...others.slice(0, 3), ...results.filter(onPage), ...others.slice(3)];
}
