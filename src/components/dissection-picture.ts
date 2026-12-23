// Chest tube, Blunt Dissection card: a cross-section of the chest wall with five steps (cut, dissect, over the
// rib, spread, sweep). Geometry is in the pixels of wall.webp (900x1350): lower rib top near y=750, pleura near
// x=565, skin x=5..68. Images: docs/assets/chest-tube/ (see MANIFEST.json there).
// The captions repeat the wording of the Incision, Blunt Dissection and Finger Sweep cards;
// scripts/dissection-picture.dom.test.mjs fails if that card text changes.

const A = 'assets/chest-tube/';
const CREDIT = 'Original AI-generated illustration, Kittech Six. Not yet reviewed.';
const LABEL = 'Cross-section of the chest wall showing the clamp passing over the top of the rib into the pleural space';

const KEYS = [
  { label: '1 Cut', say: 'Make the skin incision ONE intercostal space BELOW the intended pleural entry point.' },
  { label: '2 Dissect', say: 'Dissect through subcutaneous tissue toward the superior edge of the rib ONE space above the skin incision' },
  { label: '3 Over rib', say: 'Advance the CLOSED clamp through the intercostal muscles directly over the top of the rib' },
  { label: '4 Spread', say: 'Push through the parietal pleura with controlled force \u2014 you will feel a distinct pop. Open the clamp widely to create the tract.' },
  { label: '5 Sweep', say: 'Insert a gloved finger through the tract into the pleural space. Sweep gently to confirm.' },
];

// Instrument pose at each step: tip position and angle (degrees).
const POSE: ReadonlyArray<readonly [number, number, number]> = [[30, 1110, -46], [340, 802, -56], [540, 668, -46], [628, 635, -46], [628, 635, -46]];
const TRACK = 'M20 1122 L 343 793 Q 432 702 625 652';
// Step 2: the tract only goes as far as the instrument has gone.
const TRACK_SHORT = 'M22 1105 L 150 920 Q 232 822 345 795';
const TRACK_WIDTH = [0, 34, 44, 86, 0];

// The clamp is one picture in two parts, so the jaws can open at the hinge. Numbers are pixels of kelly.webp (900x414), drawn 1.25x.
const K = 1.25, HINGE = [619, 211], TIP = [895, 135];
const H = [(HINGE[0] - TIP[0]) * K, (HINGE[1] - TIP[1]) * K];
const part = (from: number, to: number): string =>
  `<svg x="${(from - TIP[0]) * K}" y="${-TIP[1] * K}" width="${(to - from) * K}" height="${414 * K}" viewBox="${from} 0 ${to - from} 414" overflow="hidden"><image href="${A}kelly.webp" width="900" height="414"/></svg>`;
const jaw = (id: string): string =>
  `<g transform="translate(${H})"><g data-jaw="${id}" style="transition:transform .7s ease-in-out .5s"><g transform="translate(${-H[0]},${-H[1]})">${part(HINGE[0] - 2, 900)}</g></g></g>`;
const tag = (x: number, y: number, text: string, anchor = 'start'): string =>
  `<text class="dissect-picture__tag" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;

const drawing = (clip: string): string => `<rect x="-330" y="0" width="1240" height="1350" fill="#f6efe4"/><image href="${A}wall.webp" width="900" height="1350"/>
<path d="M578 0 C 590 400, 566 800, 596 1350 L 690 1350 C 720 1000, 700 800, 724 560 C 735 380, 690 200, 700 0 Z" fill="#43282a"/>
<path data-cut d="M22 1070 L22 1170" stroke="#7a0f0f" stroke-width="16" stroke-linecap="round"/>
<path data-track d="${TRACK}" fill="none" stroke="#3a0805" stroke-opacity=".72" stroke-linecap="round" stroke-width="0"/>
<circle data-pop cx="580" cy="605" r="0" fill="none" stroke="#fff" stroke-width="9"/>
<g data-kelly style="transition:transform .9s ease-in-out"><g transform="scale(1,-1)">${part(0, HINGE[0])}${jaw('a')}${jaw('b')}</g></g>
<clipPath id="${clip}"><rect x="-600" y="0" width="608" height="1500"/><path d="M8 1068 L720 250 L720 432 L8 1250 Z"/></clipPath><g clip-path="url(#${clip})"><g data-finger style="transition:transform .9s ease-in-out"><image href="${A}finger.webp" width="1650" height="736" x="-1639" y="-109"/></g></g>
<g data-v="0">${tag(-230, 980, 'Skin incision')}${tag(-230, 1040, 'one space below')}</g>
<g data-v="1 2">${tag(60, 495, 'Over the top')}${tag(60, 555, 'of the rib')}</g>
<g data-v="2"><path d="M310 585 L420 686" stroke="#14601a" stroke-width="8" fill="none"/><circle cx="463" cy="1068" r="58" fill="none" stroke="#B22222" stroke-width="9"/><circle cx="465" cy="427" r="58" fill="none" stroke="#B22222" stroke-width="9"/>${tag(490, 1200, 'Vein, artery, nerve', 'middle')}</g>
<g data-v="3">${tag(590, 450, 'Pleura', 'middle')}</g>`;

const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
let drawn = 0;

/** Adds the picture to the chest tube Blunt Dissection card; does nothing on any other card. */
export function drawDissectionPicture(card: HTMLElement, node: { id: string }, treeId: string | undefined): void {
  if (treeId !== 'chest-tube' || node.id !== 'ctube-dissection') return;

  const box = document.createElement('section');
  box.className = 'dissect-picture';
  box.innerHTML = `<div class="dissect-picture__keys" role="group" aria-label="Steps of blunt dissection"></div><div class="dissect-picture__stage"><svg viewBox="-330 345 1090 995" role="img" aria-label="${LABEL}">${drawing('dissect-glove-' + ++drawn)}</svg></div><p class="dissect-picture__say" aria-live="polite"></p><p class="dissect-picture__credit"></p>`;
  const say = box.querySelector('.dissect-picture__say') as HTMLElement;
  const keys = box.querySelector('.dissect-picture__keys') as HTMLElement;
  const svg = box.querySelector('svg') as SVGSVGElement;
  (box.querySelector('.dissect-picture__credit') as HTMLElement).textContent = CREDIT;
  const q = <T extends Element = SVGElement>(s: string): T => svg.querySelector(s) as unknown as T;

  const show = (i: number): void => {
    say.textContent = KEYS[i].say;
    Array.from(keys.children).forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    svg.querySelectorAll<SVGElement>('[data-v]').forEach((e) => { e.style.display = (e.getAttribute('data-v') ?? '').split(' ').includes(String(i)) ? '' : 'none'; });
    const clamp = q('[data-kelly]'), finger = q('[data-finger]'), pop = q('[data-pop]'), track = q('[data-track]');
    const move = (e: SVGElement, x: number, y: number, a: number): void => { e.style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`; };
    move(clamp, ...POSE[i]);
    clamp.style.opacity = i === 0 || i === 4 ? '0' : '1';
    q('[data-jaw="a"]').style.transform = `rotate(${i === 3 ? -14 : 0}deg)`;
    q('[data-jaw="b"]').style.transform = `rotate(${i === 3 ? 12 : 0}deg)`;
    finger.style.opacity = i === 4 ? '1' : '0';
    move(finger, i === 4 ? 628 : 0, i === 4 ? 445 : 1150, -49);
    finger.getAnimations?.().forEach((n) => n.cancel());
    if (i === 4 && !calm()) finger.animate?.([{ translate: '0 -26px' }, { translate: '0 26px' }, { translate: '0 -26px' }], { duration: 1800, delay: 900, iterations: 3 });
    track.setAttribute('stroke-width', String(TRACK_WIDTH[i]));
    track.setAttribute('d', i === 1 ? TRACK_SHORT : TRACK);
    pop.getAnimations?.().forEach((n) => n.cancel());
    if (i === 3 && !calm()) pop.animate?.([{ r: '10px', opacity: 1 }, { r: '130px', opacity: 0 }] as Keyframe[], { duration: 900, delay: 500, fill: 'backwards' });
  };

  KEYS.forEach((k, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = k.label;
    b.onclick = () => show(i);
    keys.append(b);
  });
  // Without all three pictures the drawing would mislead: take it away and leave the card's text.
  svg.querySelectorAll('image').forEach((im) => im.addEventListener('error', () => box.remove()));
  show(0);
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
