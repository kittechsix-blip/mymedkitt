// myMedKitt — which drawn icon a Tricks specialty gets (pure, no DOM; names come from tool-icons.ts).
// Matched on the specialty's visible label. Patterns are anchored so a short stem never fires inside another
// word ("ent" in Dental, "uro" in Neurology): order is first-match-wins, and each pattern is a whole word or a full stem.

const TRICK_LABEL_ICON: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bairway/i, 'lungs'],
  [/\bprocedure/i, 'steth'],
  [/^ent\b|\b(ear|nose|throat)\b/i, 'speaker'],
  [/\bdental\b/i, 'tooth'],
  [/\bophthalm|\beye\b/i, 'eye'],
  [/^urolog|\brenal\b/i, 'drop'],
  [/\bwound|\blaceration/i, 'bandage'],
  [/\bcardio/i, 'heartbeat'],
  [/\bneuro/i, 'brain'],
  [/\btox/i, 'warning'],
  [/\bortho|\bmsk\b|\bfracture/i, 'bone'],
];

export const TRICK_FALLBACK_ICON = 'toolbox';

export function trickIconFor(label: string): string {
  const hit = TRICK_LABEL_ICON.find(([re]) => re.test(label));
  return hit ? hit[1] : TRICK_FALLBACK_ICON;
}
