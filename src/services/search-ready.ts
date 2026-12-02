// myMedKitt — Search readiness (pure, no DOM, no imports).
//
// Home search ranks from the app's own data (loaded before Home draws) plus two lazy files
// (search-node-index.json, search-answer-index.json) and the question index built from them.
// Until those are final a ranking is PARTIAL. The rule: results always show from whatever exists,
// but nothing AUTO-NAVIGATES on a ranking that is not final.
//
//   loading  a file is still being fetched, or the question index is not built yet
//   ready    both files loaded and the question index built from them (the final ranking)
//   limited  a file failed or timed out: results show, but Enter never auto-opens

export type SearchState = 'loading' | 'ready' | 'limited';
type Part = 'node' | 'answer';
type PartStatus = 'pending' | 'ok' | 'failed';

export interface SearchReadiness {
  /** A lazy file starts (or restarts, on retry) loading. */
  start(part: Part): void;
  /** A lazy file is final for now: loaded (true) or failed / timed out (false). */
  settle(part: Part, ok: boolean): void;
  /** The question index was (re)built from whatever has settled. */
  built(): void;
  /** New data landed after a build: not final again until the next build. */
  invalidate(): void;
  state(): SearchState;
  /** True when no file is still loading (a question-index build may start). */
  filesSettled(): boolean;
  /** Called on every state change. Returns a function that really unregisters it. */
  onChange(cb: (s: SearchState) => void): () => void;
}

export function createSearchReadiness(): SearchReadiness {
  const parts: Record<Part, PartStatus> = { node: 'pending', answer: 'pending' };
  let isBuilt = false;
  const listeners = new Set<(s: SearchState) => void>();
  const compute = (): SearchState => {
    if (parts.node === 'pending' || parts.answer === 'pending' || !isBuilt) return 'loading';
    return parts.node === 'failed' || parts.answer === 'failed' ? 'limited' : 'ready';
  };
  let last = compute();
  const notify = (): void => {
    const now = compute();
    if (now === last) return;
    last = now;
    for (const cb of [...listeners]) cb(now);
  };
  return {
    start(part) { parts[part] = 'pending'; isBuilt = false; notify(); },
    settle(part, ok) { parts[part] = ok ? 'ok' : 'failed'; notify(); },
    built() { isBuilt = true; notify(); },
    invalidate() { isBuilt = false; notify(); },
    state: compute,
    filesSettled: () => parts.node !== 'pending' && parts.answer !== 'pending',
    onChange(cb) {
      listeners.add(cb);
      return () => { listeners.delete(cb); };
    },
  };
}

export type EnterAction = 'open-now' | 'hold' | 'retry' | 'ignore';

/**
 * What Enter does in each state. The ONLY place that decides whether Enter may navigate:
 * dashboard.ts must call it (scripts/search-ready.test.ts fails if that call is removed).
 */
export function decideEnter(state: SearchState, text: string): EnterAction {
  if (!text.trim()) return 'ignore';
  if (state === 'ready') return 'open-now';
  if (state === 'loading') return 'hold';
  return 'retry'; // limited: never auto-open; try to load the full index again
}

/** How long an Enter pressed before the ranking is final is remembered. */
export const PENDING_ENTER_LIMIT_MS = 6000;

/**
 * An Enter pressed while the ranking was not final. Remembered once; carried out once on the final
 * ranking; dropped by anything else (text change, Escape, leaving Home, a tap elsewhere, an overlay,
 * losing focus: the dashboard calls drop()) or after PENDING_ENTER_LIMIT_MS (onExpire runs).
 */
export interface PendingEnter {
  remember(text: string, onExpire: () => void): void;
  drop(): void;
  isPending(): boolean;
  /** True exactly once, when an Enter is pending for exactly this text and Home is still showing. */
  take(currentText: string, stillOnHome: boolean): boolean;
}

export function createPendingEnter(
  limitMs: number = PENDING_ENTER_LIMIT_MS,
  schedule: (fn: () => void, ms: number) => unknown = (fn, ms) => setTimeout(fn, ms),
  cancel: (h: unknown) => void = (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
): PendingEnter {
  let text: string | null = null;
  let timer: unknown = null;
  const clear = (): void => {
    if (timer !== null) cancel(timer);
    timer = null;
  };
  return {
    remember(t, onExpire) {
      clear();
      text = t;
      timer = schedule(() => {
        timer = null;
        if (text === null) return;
        text = null;
        onExpire();
      }, limitMs);
    },
    drop() { text = null; clear(); },
    isPending: () => text !== null,
    take(currentText, stillOnHome) {
      const ok = text !== null && stillOnHome && currentText === text;
      text = null;
      clear();
      return ok;
    },
  };
}
