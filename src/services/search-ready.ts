// myMedKitt — Search readiness (pure, no DOM, no imports).
//
// Home search ranks from three things: the app's own data (loaded before Home draws), and two lazy
// files (search-node-index.json, search-answer-index.json) plus the question index built from them.
// Ranking before those land is PARTIAL (a drug row can win over the right card), so a search must
// wait for the real end of that load. Readiness is keyed to the data, never to a timer:
//   both files settled (loaded, or failed for good) AND the question index built from them.

export interface SearchReadiness {
  /** A lazy index file is final: it loaded, or it failed (search then runs on what the app has). */
  settle(part: 'node' | 'answer'): void;
  /** The question index was (re)built from whatever has settled. Fires waiting callbacks once ready. */
  built(): void;
  /** New data landed after a build: the index is not final again until the next build. */
  invalidate(): void;
  isReady(): boolean;
  /** Run `cb` once, as soon as ready (immediately if already). Returns a cancel function. */
  onReady(cb: () => void): () => void;
  /** True when both files are final (a build may start). */
  filesSettled(): boolean;
}

export function createSearchReadiness(): SearchReadiness {
  const settled = { node: false, answer: false };
  let isBuilt = false;
  const waiting = new Set<() => void>();
  const ready = (): boolean => settled.node && settled.answer && isBuilt;
  const fire = (): void => {
    if (!ready()) return;
    const run = [...waiting];
    waiting.clear();
    for (const cb of run) cb();
  };
  return {
    settle(part) { settled[part] = true; },
    built() { isBuilt = true; fire(); },
    invalidate() { isBuilt = false; },
    isReady: ready,
    filesSettled: () => settled.node && settled.answer,
    onReady(cb) {
      if (ready()) { cb(); return () => {}; }
      waiting.add(cb);
      return () => { waiting.delete(cb); };
    },
  };
}

/**
 * An Enter pressed while the index was not ready. Remembered once; carried out once on the final
 * ranking; dropped if the text changed or the user left Home in the meantime.
 */
export interface PendingEnter {
  remember(text: string): void;
  drop(): void;
  isPending(): boolean;
  /** True exactly once, when an Enter is pending for exactly this text and Home is still showing. */
  take(currentText: string, stillOnHome: boolean): boolean;
}

export function createPendingEnter(): PendingEnter {
  let text: string | null = null;
  return {
    remember(t) { text = t; },
    drop() { text = null; },
    isPending: () => text !== null,
    take(currentText, stillOnHome) {
      const ok = text !== null && stillOnHome && currentText === text;
      text = null;
      return ok;
    },
  };
}
