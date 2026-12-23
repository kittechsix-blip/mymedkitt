// Chest tube, Tube Insertion card: the right lateral chest with the tube drawn toward the apex for air, or low and
// to the back for blood. Geometry is in the pixels of the aim-*.webp layers (900x1100); front of the chest is on the
// right, so posterior is left. Images: docs/assets/chest-tube/aim-*.webp (see MANIFEST.json there). The captions
// repeat the wording of this card; scripts/aim-picture.dom.test.mjs fails if that card text changes.

const A = 'assets/chest-tube/';
const LABEL = 'Right lateral chest showing where the chest tube is aimed for air and for blood';

const KEYS = [
  { label: 'Air (pneumothorax)', say: 'Direct the tube POSTERIORLY and APICALLY for pneumothorax (air rises anteriorly)' },
  { label: 'Blood (hemothorax)', say: 'Direct POSTERIORLY and INFERIORLY for hemothorax (fluid layers dependently)' },
];

// Both tubes start at the entry point (446,514).
const TUBES = ['M446 514 C 370 470, 330 320, 415 175', 'M446 514 C 370 500, 290 540, 300 660'];
const BUBBLES = [[560, 260], [590, 330], [540, 200], [615, 400], [505, 240]];

const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = (name: string, opacity: number): string =>
  `<image data-l="${name}" href="${A}aim-${name}.webp" width="900" height="1100" opacity="${opacity}"/>`;
const tag = (x: number, y: number, text: string, anchor = 'start'): string =>
  `<text class="dissect-picture__tag" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
const tube = (d: string, i: number): string =>
  `<g data-t="${i}" fill="none" stroke-linecap="round"><g data-out opacity=".5"><line x1="580" y1="600" x2="446" y2="514" stroke="#56666e" stroke-width="18" stroke-dasharray="3 24"/></g><path d="${d}" stroke="#3c4a52" stroke-width="30"/><path d="${d}" stroke="#e9f3f6" stroke-width="22"/><path d="${d}" stroke="#56666e" stroke-width="4"/></g>`;
// With reduced motion the bubbles stand still.
const bubbles = (still: boolean): string => BUBBLES.map(([x, y], n) =>
  `<circle data-bubble cx="${x}" cy="${y}" r="${11 + n % 3 * 4}" fill="#fff" fill-opacity=".75" stroke="#7a8a92" stroke-width="3">`
  + (still ? '' : `<animate attributeName="cy" values="${y + 40};${y - 40}" dur="${1.6 + n * 0.25}s" repeatCount="indefinite"/>`)
  + '</circle>').join('');

// Air: the lung is down and air sits above it. Blood: the lung is up and blood layers at the back and bottom.
const drawing = (still: boolean): string =>
  `<g data-v="0" transform="translate(520 500) scale(.78) translate(-520 -500)">${img('lung', 1)}</g><g data-v="1">${img('lung', 1)}</g>`
  + img('liver', 0.5) + img('dia', 0.55) + img('bone', 0.72)
  + `<g data-v="0" data-air><ellipse cx="540" cy="270" rx="120" ry="150" fill="#fff" fill-opacity=".45"/>${bubbles(still)}</g>`
  + '<path data-v="1" data-blood d="M270 420 C 232 520, 236 640, 292 718 C 370 690, 440 650, 490 610 C 400 612, 330 560, 270 420 Z" fill="#8f0d0d" fill-opacity=".62" style="filter:blur(3px)"/>'
  + TUBES.map(tube).join('')
  + '<circle data-entry cx="446" cy="514" r="15" fill="#228B22" stroke="#fff" stroke-width="5"/>'
  + `<g data-v="0">${tag(440, 130, 'Apex')}${tag(170, 330, 'Posterior')}</g>`
  + `<g data-v="1">${tag(170, 750, 'Posterior, inferior')}</g>`
  + tag(170, 128, 'Back') + tag(730, 128, 'Front', 'end');

/** Adds the picture to the chest tube Tube Insertion card; does nothing on any other card. */
export function drawAimPicture(card: HTMLElement, node: { id: string }, treeId: string | undefined): void {
  if (treeId !== 'chest-tube' || node.id !== 'ctube-tube-insert') return;

  const box = document.createElement('section');
  box.className = 'dissect-picture aim-picture';
  box.innerHTML = `<div class="dissect-picture__keys" role="group" aria-label="Air or blood"></div><div class="dissect-picture__stage"><svg viewBox="150 80 600 740" role="img" aria-label="${LABEL}">${drawing(calm())}</svg></div><p class="dissect-picture__say" aria-live="polite"></p><p class="dissect-picture__credit">Anatomy rendered from Z-Anatomy (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>), built on BodyParts3D \u00A9 DBCLS. Arm shown down in the atlas.</p>`;
  const say = box.querySelector('.dissect-picture__say') as HTMLElement;
  const keys = box.querySelector('.dissect-picture__keys') as HTMLElement;
  const svg = box.querySelector('svg') as SVGSVGElement;

  const show = (i: number): void => {
    say.textContent = KEYS[i].say;
    Array.from(keys.children).forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    svg.querySelectorAll<SVGElement>('[data-v]').forEach((e) => { e.style.display = e.getAttribute('data-v') === String(i) ? '' : 'none'; });
    svg.querySelectorAll<SVGElement>('[data-t]').forEach((e) => { e.style.display = e.getAttribute('data-t') === String(i) ? '' : 'none'; });
    // A half-drawn tube from an earlier tap must not linger: cancel, then draw the one picked.
    svg.querySelectorAll<SVGPathElement>('[data-t] path').forEach((p) => p.getAnimations?.().forEach((n) => n.cancel()));
    if (calm()) return;
    svg.querySelectorAll<SVGPathElement>(`[data-t="${i}"] path`).forEach((p) => {
      const n = p.getTotalLength();
      p.style.strokeDasharray = String(n);
      p.animate?.([{ strokeDashoffset: n }, { strokeDashoffset: 0 }], { duration: 1400, easing: 'ease-in-out' });
    });
  };

  KEYS.forEach((k, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = k.label;
    b.onclick = () => show(i);
    keys.append(b);
  });
  // Without all its pictures the drawing would mislead: take it away and leave the card's text.
  svg.querySelectorAll('image').forEach((im) => im.addEventListener('error', () => box.remove()));
  card.appendChild(box);
  show(0);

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
