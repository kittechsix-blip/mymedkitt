// myMedKitt — Home recents parser (no DOM).

export interface ShelfRecent { id: string; title: string; categoryId?: string }

export const MAX_RECENT_KEYS = 6;

/** Sanitise whatever storage held: an array of entries with string id and title, newest first, max 6. */
export function parseRecents(raw: unknown): ShelfRecent[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((e): e is ShelfRecent => !!e && typeof e.id === 'string' && typeof e.title === 'string')
    .slice(0, MAX_RECENT_KEYS);
}
