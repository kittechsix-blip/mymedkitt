/**
 * Home search suggestion rows: the kind of a result as a drawn icon plus one plain word (pure, no DOM).
 * Icon names are keys of ICON_MARKUP in tool-icons.ts. Unknown kinds get no word and the generic icon.
 */
export const KIND_PLATES: ReadonlyMap<string, { icon: string; word: string }> = new Map([
  ['consult', { icon: 'clipboard', word: 'Consult' }],
  ['node', { icon: 'target', word: 'Step' }],
  ['info', { icon: 'book', word: 'Reference' }],
  ['drug', { icon: 'pill', word: 'Drug' }],
  ['calculator', { icon: 'calculator', word: 'Calculator' }],
  ['trick', { icon: 'bolt', word: 'Trick' }],
  ['category', { icon: 'toolbox', word: 'Category' }],
]);

export function kindPlate(type: string): { icon: string; word: string } {
  return KIND_PLATES.get(type) ?? { icon: '', word: '' };
}
