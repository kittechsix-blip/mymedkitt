// Optional extras shown with a figure's caption: a plain clinical note, a source-page link and a license link.
// Images without these fields are drawn exactly as before. Links are https only and built with DOM calls.

export interface ImageCredit {
  /** A clinical warning about how to read the picture, shown above the caption */
  note?: string;
  /** https page the picture came from */
  sourceUrl?: string;
  /** https page of the license terms */
  licenseUrl?: string;
}

/** Pictures opened from a text link have no image record on the card. Their caption and links are kept here,
 *  keyed by the path written in the link. A linked picture not listed here keeps the link text as its caption. */
export const LINKED_IMAGE_CREDITS: Record<string, ImageCredit & { caption: string }> = {
  'ugib/egd-endoscopy.jpg': {
    caption: 'Duodenal ulcer with visible vessel (Forrest IIa). Jmarchn, Wikimedia Commons, CC BY-SA 3.0.',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Duodenal_ulcer.jpg',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
};

/** The URL if it is a well-formed https address, otherwise null. */
export function httpsUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.startsWith('https://')) return null;
  try { return new URL(value).protocol === 'https:' ? value : null; } catch { return null; }
}

export function hasImageCredit(image: ImageCredit): boolean {
  return !!(image.note || httpsUrl(image.sourceUrl) || httpsUrl(image.licenseUrl));
}

/** Fill a caption element: note, then the caption, then the links. `alt` names the picture for screen readers. */
export function fillImageCaption(el: HTMLElement, caption: string, image: ImageCredit, alt: string): void {
  el.textContent = '';
  if (image.note) {
    const note = document.createElement('strong');
    note.className = 'image-note';
    note.textContent = image.note;
    el.appendChild(note);
  }
  if (caption) {
    const text = document.createElement('span');
    text.className = 'image-credit-text';
    text.textContent = caption;
    el.appendChild(text);
  }
  const links: Array<[string, string | null]> = [
    ['Source page', httpsUrl(image.sourceUrl)],
    ['License terms', httpsUrl(image.licenseUrl)],
  ];
  if (!links.some(([, url]) => url)) return;
  const row = document.createElement('span');
  row.className = 'image-credit-links';
  for (const [label, url] of links) {
    if (!url) continue;
    const a = document.createElement('a');
    a.className = 'image-credit-link';
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    a.setAttribute('aria-label', `${label} for image: ${alt} (opens in a new tab)`);
    row.appendChild(a);
  }
  el.appendChild(row);
}
