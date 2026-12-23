// Chest tube, Insertion Site card: the lateral chest wall with the arm raised, the safe triangle drawn over it, and
// four keys (landmarks, ribs, muscle, organs) for the patient's right or left side. Overlay numbers are pixels of the
// left-side view (900x1000); the right side is the same view mirrored. Images: docs/assets/chest-tube/p-*.webp
// (see MANIFEST.json there). The captions repeat the wording of this card; scripts/site-picture.dom.test.mjs fails
// if that card text changes.

type Side = 'left' | 'right';
type Point = readonly [number, number];
type Anchor = 'start' | 'middle' | 'end';

const A = 'assets/chest-tube/';
const LAYERS = ['skin', 'ribs', 'muscle', 'ics', 'lung', 'organ', 'dia'];

const KEYS: ReadonlyArray<{ label: string; say: string; show: Readonly<Record<string, number>> }> = [
  { label: 'Landmarks', say: '4th or 5th intercostal space, mid-axillary line (within the safe triangle).', show: { skin: 1, ribs: 0.36, muscle: 0.18 } },
  { label: 'Ribs', say: 'Always insert over the SUPERIOR edge of the rib to minimize risk, but be aware the bundle position is variable.', show: { ribs: 1, ics: 0.75 } },
  { label: 'Muscle', say: 'Anterior: lateral edge of pectoralis major. Posterior: anterior border of latissimus dorsi.', show: { ribs: 1, muscle: 0.88, ics: 0.6 } },
  { label: 'Organs', say: 'Avoid: below 6th ICS (risk of intra-abdominal placement \u2014 liver on right, spleen on left)', show: { lung: 1, organ: 1, dia: 0.55, ribs: 0.35 } },
];

const RIBS: readonly Point[] = [[400, 392], [400, 454], [400, 517], [400, 580], [400, 648], [400, 719]];
const PEC: readonly Point[] = [[558, 380], [546, 400], [535, 420], [524, 440], [514, 460], [504, 480], [495, 500], [487, 520], [479, 540], [472, 560], [465, 580], [458, 600], [450, 620], [441, 640], [432, 660], [424, 675]];
const LAT: readonly Point[] = [[647, 380], [641, 420], [634, 480], [626, 530], [621, 552]];
const FLOOR: readonly Point[] = [[424, 675], [449, 664], [473, 653], [498, 639], [523, 626], [547, 607], [572, 587], [596, 570], [621, 552]];
const ZONE: readonly Point[] = [...PEC, ...FLOOR.slice(1), ...[...LAT].reverse().slice(1)];
const LABELS: ReadonlyArray<{ text: string[]; at: Point; anchor: Anchor; to: Point }> = [
  { text: ['Axilla'], at: [470, 205], anchor: 'end', to: [598, 392] },
  { text: ['Anterior border of', 'latissimus dorsi'], at: [890, 690], anchor: 'end', to: [630, 505] },
  { text: ['5th ICS'], at: [650, 868], anchor: 'middle', to: [545, 612] },
  { text: ['Lateral border of', 'pectoralis major'], at: [152, 790], anchor: 'start', to: [481, 545] },
];

/** Everything drawn for one side: the seven layers, then the triangle, rib numbers and labels. */
function drawing(side: Side, hatch: string): string {
  const X = (x: number): number => (side === 'left' ? x : 900 - x);
  const path = (pts: readonly Point[]): string => 'M' + pts.map(([x, y]) => `${X(x)} ${y}`).join(' L');
  const label = (l: (typeof LABELS)[number]): string => {
    const anchor: Anchor = side === 'left' || l.anchor === 'middle' ? l.anchor : l.anchor === 'end' ? 'start' : 'end';
    const x = X(l.at[0]), y = l.at[1];
    const from = l.to[1] > y ? [x, y + 10 + 30 * (l.text.length - 1)] : [x, y - 30];
    if (anchor !== 'middle') from[0] += anchor === 'start' ? 60 : -60;
    return `<path d="M${from[0]} ${from[1]} L${X(l.to[0])} ${l.to[1]}" stroke="#2a1b14" stroke-width="2.5" fill="none"/><circle cx="${X(l.to[0])}" cy="${l.to[1]}" r="7" fill="#2a1b14" stroke="#fff" stroke-width="3"/>`
      + `<text class="dissect-picture__tag" text-anchor="${anchor}">${l.text.map((t, i) => `<tspan x="${x}" y="${y}" dy="${i * 1.1}em">${t}</tspan>`).join('')}</text>`;
  };
  return LAYERS.map((n) => `<image class="site-picture__layer" data-l="${n}" href="${A}p-${side}-${n}.webp" width="900" height="1000"/>`).join('')
    + `<path d="${path(ZONE)}Z" fill="#228B22" fill-opacity=".2"/><path data-zone d="${path(ZONE)}Z" fill="url(#${hatch})" stroke="#14601a" stroke-width="4" stroke-linejoin="round"/>`
    + `<g fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 9"><path d="${path(PEC)}"/><path d="${path(LAT)}"/><path d="${path(FLOOR)}"/></g>`
    + `<g data-v="0 1">${RIBS.map(([x, y], i) => `<circle class="site-picture__disc" cx="${X(x)}" cy="${y}" r="19"/><text class="site-picture__num" x="${X(x)}" y="${y}" dy=".36em">${i + 1}</text>`).join('')}</g>`
    + LABELS.map(label).join('')
    + `<g data-v="3"><text class="dissect-picture__tag" data-organ="lung" x="${X(455)}" y="430" text-anchor="middle">Lung</text>`
    + (side === 'left'
      ? '<path d="M500 748 L515 800" stroke="#2a1b14" stroke-width="2.5"/><circle data-organ="organ" cx="515" cy="800" r="7" fill="#2a1b14" stroke="#fff" stroke-width="3"/><text class="dissect-picture__tag" x="495" y="735" text-anchor="middle">Spleen</text>'
      : '<text class="dissect-picture__tag" data-organ="organ" x="480" y="735" text-anchor="middle">Liver</text>')
    + '</g>';
}

let drawn = 0;

/** Adds the picture to the chest tube Insertion Site card; does nothing on any other card. */
export function drawSitePicture(card: HTMLElement, node: { id: string }, treeId: string | undefined): void {
  if (treeId !== 'chest-tube' || node.id !== 'ctube-anatomy') return;

  const hatch = 'site-hatch-' + ++drawn;
  const box = document.createElement('section');
  box.className = 'dissect-picture site-picture';
  box.innerHTML = `<div class="dissect-picture__keys" role="group" aria-label="Anatomy shown"></div><div class="site-picture__sides" role="group" aria-label="Side of the patient"></div><div class="dissect-picture__stage"><svg role="img"><defs><pattern id="${hatch}" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="17" stroke="#fff" stroke-width="7"/></pattern></defs><g data-body></g></svg></div><p class="dissect-picture__say" aria-live="polite"></p><p class="dissect-picture__credit">Anatomy rendered from Z-Anatomy (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>), built on BodyParts3D \u00A9 DBCLS. Arm raised by moving the atlas model, so muscle shape in this position is approximate. Not yet reviewed.</p>`;
  const say = box.querySelector('.dissect-picture__say') as HTMLElement;
  const keys = box.querySelector('.dissect-picture__keys') as HTMLElement;
  const sides = box.querySelector('.site-picture__sides') as HTMLElement;
  const svg = box.querySelector('svg') as SVGSVGElement;
  const body = svg.querySelector('[data-body]') as SVGGElement;
  let side: Side = 'left';
  let step = 0;

  const press = (row: HTMLElement, at: number): void => {
    Array.from(row.children).forEach((b, n) => b.setAttribute('aria-pressed', String(n === at)));
  };
  const show = (i: number): void => {
    step = i;
    say.textContent = KEYS[i].say;
    press(keys, i);
    body.querySelectorAll<SVGElement>('[data-l]').forEach((e) => { e.style.opacity = String(KEYS[i].show[e.getAttribute('data-l') as string] ?? 0); });
    body.querySelectorAll<SVGElement>('[data-v]').forEach((e) => { e.style.display = (e.getAttribute('data-v') as string).split(' ').includes(String(i)) ? '' : 'none'; });
  };
  const turn = (to: Side): void => {
    side = to;
    press(sides, to === 'right' ? 0 : 1);
    svg.setAttribute('viewBox', to === 'left' ? '140 135 760 745' : '0 135 760 745');
    svg.setAttribute('aria-label', `Patient's ${to} chest wall with the arm raised, showing the safe area between pectoralis major, latissimus dorsi, the axilla and the 5th intercostal space`);
    body.innerHTML = drawing(to, hatch);
    // Without all its pictures the drawing would mislead: take it away and leave the card's text.
    body.querySelectorAll('image').forEach((im) => im.addEventListener('error', () => box.remove()));
    show(step);
  };
  const button = (row: HTMLElement, text: string, tap: () => void): void => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = tap;
    row.append(b);
  };

  KEYS.forEach((k, i) => button(keys, k.label, () => show(i)));
  (['right', 'left'] as const).forEach((s) => button(sides, `Patient's ${s}`, () => { if (s !== side) turn(s); }));
  turn(side);
  card.appendChild(box);

  // Labels stay about 13px on screen whatever the picture's scale.
  if (typeof ResizeObserver === 'undefined') return;
  let attached = false;
  const watch = new ResizeObserver(() => {
    if (!svg.isConnected) { if (attached) watch.disconnect(); return; }
    attached = true;
    const m = svg.getScreenCTM();
    if (m && m.a) svg.style.setProperty('--fs', 13 / m.a + 'px');
  });
  watch.observe(svg);
}
