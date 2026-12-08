// Home search pin for the pediatric weight card: '10kg RSI' opens the Pediatric Dose Calculator on the RSI card for 10 kg.
// Pure and synchronous. Returns null for every other query, so no other query's ranking is touched.
// Nothing typed is stored: the zone field makes entryFromResult skip Recents, and the route carries the weight and key only.
import { headerLine, resolvePatient } from '../components/pedi-resus-engine.js';
import { cardKeyLabels, cardRoute, parseWeightConditionQuery } from '../components/peds-weight-card-data.js';
import type { PedsDoseDef } from '../components/peds-weight-card-data.js';
import type { SearchResult } from './search-service.js';

export function pedsCardPin(query: string, def: PedsDoseDef): SearchResult | null {
  const hit = parseWeightConditionQuery(query);
  if (!hit) return null;
  const p = resolvePatient({ weightKg: hit.weightKg });
  if (!p || p.zone.kind !== 'zone') return null;
  return {
    type: 'calculator',
    label: `${headerLine(p)} · ${cardKeyLabels(def)[hit.key]}`,
    sublabel: def.title,
    route: cardRoute(hit.weightKg, hit.key),
    zone: { bgHex: p.zone.zone.bgHex, textHex: p.zone.zone.textHex },
    score: 0,
  };
}
