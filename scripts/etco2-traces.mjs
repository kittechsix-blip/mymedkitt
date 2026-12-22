#!/usr/bin/env node
// myMedKitt: End-Tidal CO2 schematic traces.
// Draws the capnograph-style SVGs in docs/images/etco2/ from the plotted points below, so each shape comes from data and not from freehand drawing.
// Every shape follows a sourced text description (see the tree's citations); heights and times are illustrative and every figure says so.
//   notch:        Williams 2024 (breathing out of step with the ventilator; "beaking")
//   oscillations: Singh 2023 case letter (cyclic notches at the heart rate, gone with PEEP 4 cmH2O)
//   rosc:         Kodali 2014 (abrupt and sustained rise in height); bicarbonate numbers are Roh 2024 medians (21 to 41 mmHg, lag 17 s, peak 35 s, lasting 420 s)
//   not-in-trachea: AAGBI 2021 and PUMA 2022 (flat; not sustained over 7 breaths; peak under 7.5 mmHg above baseline); Chau 2026 and Sum Ping 1991 (decaying gastric CO2)
//   alpha:        shapes only, not drawn to measure angles. Normal against the shark fin of Williams 2024 and Hisamuddin 2009 (upstroke loses its steepness, phase III steepens)
//   fall:         Kodali 2014 (falling cardiac output lowers ETCO2); direction only
// Usage: node scripts/etco2-traces.mjs   (writes the SVG files; prints their names)
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'images', 'etco2');
mkdirSync(OUT, { recursive: true });

const W = 640, PL = 70, PR = 624, PT = 50, YMAX = 50;
const COLORS = { bg: '#09140e', grid: '#1b2e23', axis: '#8fa89a', text: '#cfe0d5', trace: '#3dff7a', guide: '#f2c14e' };
const f = (n) => Math.round(n * 10) / 10;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---- point builders: a path is [[t, y, mode], ...]; mode 'S' = smooth step from the previous point, 'L' = straight line.
const smooth = (u) => u * u * (3 - 2 * u);
function expand(path) {
  const out = [];
  for (let i = 0; i < path.length; i++) {
    const [t, y, m] = path[i];
    if (i === 0 || m !== 'S') { out.push([t, y]); continue; }
    const [t0, y0] = path[i - 1];
    for (let k = 1; k <= 10; k++) { const u = k / 10; out.push([t0 + (t - t0) * u, y0 + (y - y0) * smooth(u)]); }
  }
  return out;
}

/** One breath starting at expiration (time t0, period 1): phase I, rapid phase II, sloping phase III, then the fall of inspiration. */
function breath(t0, top, { base = 0, slope = 0.1, p2 = 0.85, plateauEnd = 0.72, notch = null, shape = 'normal' } = {}) {
  const y2 = base + (top - base) * p2;
  const pts = [[t0, base], [t0 + 0.04, base, 'L'], [t0 + 0.11, y2, 'S']];
  const endY = y2 + (top - y2) * 1;
  if (shape === 'fin') {
    pts.splice(2, 1, [t0 + 0.18, base + (top - base) * 0.55, 'S']);
    pts.push([t0 + plateauEnd, top, 'L']);
  } else if (notch) {
    pts.push([t0 + notch - 0.05, y2 + (top - y2) * ((notch - 0.05 - 0.11) / (plateauEnd - 0.11)), 'L']);
    pts.push([t0 + notch, base + (top - base) * notch_depth(notch), 'S']);
    pts.push([t0 + notch + 0.05, y2 + (top - y2) * ((notch + 0.05 - 0.11) / (plateauEnd - 0.11)), 'S']);
    pts.push([t0 + plateauEnd, endY, 'L']);
  } else {
    pts.push([t0 + plateauEnd, endY, 'L']);
  }
  pts.push([t0 + plateauEnd + 0.05, base, 'S']);
  pts.push([t0 + 1, base, 'L']);
  return pts;
}
const notch_depth = () => 0.45;

/** Join breaths into one path. */
const join = (...parts) => parts.flat();

// ---- drawing
// `large` sets bigger lettering for a figure that has to be read on a phone.
function screen({ title, h = 200, path, yMax = YMAX, xEnd, ticks = [0, 20, 40], extra = '', xLabel = 'time', guides = [], paths = null, large = false }) {
  const pb = h - (large ? 46 : 38);
  const titleSize = large ? 27 : 19, axisSize = large ? 22 : 16;
  const sx = (t) => PL + (t / xEnd) * (PR - PL);
  const sy = (y) => pb - (y / yMax) * (pb - PT);
  let s = `<rect x="0" y="0" width="${W}" height="${h}" rx="10" fill="${COLORS.bg}"/>`;
  s += `<text x="16" y="${large ? 34 : 28}" font-size="${titleSize}" font-weight="700" fill="${COLORS.text}">${esc(title)}</text>`;
  s += pill(h, large);
  for (let v = 0; v <= yMax; v += 10) s += `<line x1="${PL}" x2="${PR}" y1="${f(sy(v))}" y2="${f(sy(v))}" stroke="${COLORS.grid}" stroke-width="1"/>`;
  for (const v of ticks) s += `<text x="${PL - 8}" y="${f(sy(v) + 6)}" font-size="${axisSize}" text-anchor="end" fill="${COLORS.axis}">${v}</text>`;
  s += `<text x="${large ? 22 : 16}" y="${f((PT + pb) / 2 + 24)}" font-size="${axisSize}" fill="${COLORS.axis}" transform="rotate(-90 ${large ? 22 : 16} ${f((PT + pb) / 2 + 24)})" text-anchor="middle">mmHg</text>`;
  s += `<line x1="${PL}" x2="${PR}" y1="${pb}" y2="${pb}" stroke="${COLORS.axis}" stroke-width="1.5"/><line x1="${PL}" x2="${PL}" y1="${PT - 6}" y2="${pb}" stroke="${COLORS.axis}" stroke-width="1.5"/>`;
  s += `<text x="${PR}" y="${h - 10}" font-size="${axisSize}" text-anchor="end" fill="${COLORS.axis}">${esc(xLabel)} →</text>`;
  for (const g of guides) {
    s += `<line x1="${PL}" x2="${PR}" y1="${f(sy(g.y))}" y2="${f(sy(g.y))}" stroke="${COLORS.guide}" stroke-width="1.5" stroke-dasharray="6 5"/>`;
    s += `<text x="${PR - 4}" y="${f(sy(g.y) - 6)}" font-size="15" text-anchor="end" fill="${COLORS.guide}">${esc(g.label)}</text>`;
  }
  const lines = paths ?? [path];
  for (const p of lines) {
    const pts = expand(p).map(([t, y]) => `${f(sx(t))},${f(sy(Math.max(0, Math.min(yMax, y))))}`).join(' ');
    s += `<polyline points="${pts}" fill="none" stroke="${COLORS.trace}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  s += typeof extra === 'function' ? extra(sx, sy) : extra;
  return { h, body: s };
}

const pill = (h, large = false) => `<rect x="${PL}" y="${h - (large ? 36 : 32)}" width="${large ? 204 : 170}" height="${large ? 30 : 24}" rx="${large ? 15 : 12}" fill="none" stroke="${COLORS.guide}" stroke-width="1.5"/><text x="${PL + (large ? 102 : 85)}" y="${h - 15}" font-size="${large ? 22 : 15}" font-weight="700" text-anchor="middle" fill="${COLORS.guide}">Schematic trace</text>`;
const label = (x, y, t, anchor = 'start', color = COLORS.text, size = 16) => `<text x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${anchor}" fill="${color}">${esc(t)}</text>`;

function svg(file, title, desc, screens, gap = 14) {
  let y = 0, body = '';
  for (const sc of screens) { body += `<g transform="translate(0 ${y})">${sc.body}</g>`; y += sc.h + gap; }
  const H = y - gap;
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d" font-family="Helvetica, Arial, sans-serif"><title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>${body}</svg>\n`;
  writeFileSync(resolve(OUT, file), out);
  console.log(file);
}

const TOP = 38; // illustrative plateau height used for "normal-looking" breaths
const run = (n, top, opts = {}, t0 = 0.15) => join(...Array.from({ length: n }, (_, i) => (i === 0 ? breath(t0 + i, top, opts) : breath(t0 + i, top, opts).slice(1))));

// 1. Dip in the plateau: breathing against the ventilator
svg('etco2-schem-notch.svg', 'Schematic capnogram: dip in the plateau',
  'Four breaths on a capnograph screen. The first and last have a normal rectangular shape. The middle two have a V-shaped dip in the last third of the plateau, where the patient tries to breathe in during expiration.',
  [screen({ title: 'Dip in the plateau: breathing against the ventilator', xEnd: 4.3, h: 215,
    path: join(breath(0.15, TOP).slice(0, -1), breath(1.15, TOP, { notch: 0.58 }).slice(0, -1), breath(2.15, TOP, { notch: 0.58 }).slice(0, -1), breath(3.15, TOP)),
    extra: (sx, sy) => label(sx(2.2), sy(TOP) - 14, 'dip before the end of expiration', 'middle', COLORS.guide, 15) })]);

// 2. Cardiogenic oscillations
{
  const osc = (t0, top, beats = 6) => {
    const pts = [[t0, 0], [t0 + 0.04, 0, 'L'], [t0 + 0.11, top * 0.85, 'S']];
    const a = 0.72, b = 0.11;
    for (let i = 0; i <= 60; i++) {
      const t = b + ((a - b) * i) / 60;
      const base = top * 0.85 + (top - top * 0.85) * ((t - b) / (a - b));
      const dip = Math.pow(Math.max(0, Math.sin(2 * Math.PI * beats * ((t - b) / (a - b)) * 0.95)), 3) * top * 0.16;
      pts.push([t0 + t, base - dip, 'L']);
    }
    pts.push([t0 + a + 0.05, 0, 'S'], [t0 + 1, 0, 'L']);
    return pts;
  };
  svg('etco2-schem-oscillations.svg', 'Schematic capnogram: cardiogenic oscillations',
    'Three breaths on a capnograph screen. The plateau of each breath carries a row of small regular dips, at the heart rate and faster than the breathing rate.',
    [screen({ title: 'Small regular dips at the heart rate', xEnd: 3.3, h: 215,
      path: join(osc(0.15, TOP), osc(1.15, TOP).slice(1), osc(2.15, TOP).slice(1)),
      extra: (sx, sy) => label(sx(1.45), sy(TOP) - 20, 'one dip per heartbeat', 'middle', COLORS.guide, 15) })]);
}

// 3. ROSC and bicarbonate
{
  const cprBreath = (t0, top) => {
    const pts = [[t0, 0], [t0 + 0.05, 0, 'L'], [t0 + 0.12, top * 0.8, 'S']];
    for (let i = 1; i <= 16; i++) { const t = 0.12 + (0.6 * i) / 16; pts.push([t0 + t, top * 0.8 + (top * 0.2 * i) / 16 - (i % 2 ? top * 0.07 : 0), 'L']); }
    pts.push([t0 + 0.77, 0, 'S'], [t0 + 1, 0, 'L']);
    return pts;
  };
  const pre = join(cprBreath(0.15, 17), cprBreath(1.15, 17).slice(1), cprBreath(2.15, 17).slice(1), cprBreath(3.15, 17).slice(1));
  const post = join(breath(4.15, 38).slice(0, -1), breath(5.15, 38).slice(0, -1), breath(6.15, 38).slice(0, -1), breath(7.15, 38));
  const trendX = (t) => t; // seconds
  const bic = [[0, 21], [17, 21, 'L'], [35, 41, 'S'], [420, 21, 'S'], [480, 21, 'L']];
  svg('etco2-schem-rosc.svg', 'Schematic capnograms: return of circulation and sodium bicarbonate',
    'Top screen: small breaths during chest compressions, then an abrupt step up to taller breaths that stay up. Bottom screen: after sodium bicarbonate the end-tidal CO2 trend rises from 21 to 41 mmHg within about 35 seconds and comes back down over about 7 minutes.',
    [
      screen({ title: 'Return of circulation: an abrupt rise that stays up', xEnd: 8.3, h: 225, path: join(pre, post.slice(1)),
        extra: (sx, sy) => `<line x1="${f(sx(4.12))}" x2="${f(sx(4.12))}" y1="${PT - 4}" y2="${225 - 38}" stroke="${COLORS.guide}" stroke-width="1.5" stroke-dasharray="6 5"/>` + label(sx(4.12) + 8, PT + 14, 'pulse returns', 'start', COLORS.guide, 15) + label(sx(2.0), sy(17) - 12, 'during compressions', 'middle', COLORS.text, 15) }),
      screen({ title: 'Sodium bicarbonate: a rise that is not a pulse', xEnd: 480, h: 235, xLabel: 'seconds after the dose', ticks: [0, 20, 40],
        path: bic.map(([t, y, m]) => [trendX(t), y, m]),
        extra: (sx, sy) => label(sx(35) + 10, sy(41) - 8, 'peak about 35 s', 'start', COLORS.guide, 15) + label(sx(420), sy(21) + 24, 'back near 420 s', 'middle', COLORS.guide, 15) + label(sx(17) + 6, sy(21) + 24, '21 to 41 mmHg (median)', 'start', COLORS.text, 15) }),
    ]);
}

// 4. Not in the trachea
{
  const decay = (n) => join(...Array.from({ length: n }, (_, i) => { const top = 34 * Math.pow(0.55, i); const b = breath(0.15 + i, top, { p2: 0.9 }); return i === 0 ? b : b.slice(1); }));
  svg('etco2-schem-not-in-trachea.svg', 'Schematic capnograms: no carbon dioxide, fading carbon dioxide, and a sustained trace',
    'Three screens. First: a flat line at zero. Second: breaths that get smaller each time and fall under the 7.5 mmHg line. Third: seven or more breaths of the same height, well above 7.5 mmHg.',
    [
      screen({ title: 'No waveform: flat at zero', xEnd: 6.3, h: 170, path: [[0.1, 0], [6.2, 0, 'L']], guides: [], extra: (sx, sy) => label(sx(3.2), sy(0) - 24, 'tube in the esophagus, or no gas reaching the sensor', 'middle', COLORS.guide, 15) }),
      screen({ title: 'Fading breaths: not sustained', xEnd: 6.3, h: 200, path: decay(6), guides: [{ y: 7.5, label: '7.5 mmHg' }], extra: (sx, sy) => label(sx(3.3), sy(30), 'each breath smaller than the last', 'start', COLORS.guide, 15) }),
      screen({ title: 'Sustained: 7 or more breaths, same or rising height', xEnd: 8.3, h: 200, path: run(7, 36, {}, 0.15), guides: [{ y: 7.5, label: '7.5 mmHg' }] }),
    ]);
}

// 5. Normal against bronchospasm (shark fin). Shapes only: not drawn to scale for angles, so no degrees are printed.
{
  const PEAK = 38;
  // Normal: near-vertical upstroke, plateau rising very slightly to the peak, sharp fall to zero.
  const normal = (t0) => [[t0, 0], [t0 + 0.1, 0, 'L'], [t0 + 0.122, 32, 'L'], [t0 + 0.135, 34.6, 'L'], [t0 + 0.165, 36, 'L'], [t0 + 0.66, PEAK, 'L'], [t0 + 0.685, 0, 'L'], [t0 + 1, 0, 'L']];
  // Shark fin: one curve from the slurred upstroke into a continuing upslope; the highest point is the last.
  const curve = (u) => 0.5 * (1 - Math.exp(-6 * u)) + 0.5 * u;
  const fin = (t0) => {
    const pts = [[t0, 0], [t0 + 0.1, 0, 'L']];
    for (let i = 1; i <= 40; i++) pts.push([t0 + 0.1 + (0.62 * i) / 40, (PEAK * curve(i / 40)) / curve(1), 'L']);
    pts.push([t0 + 0.75, 0, 'L'], [t0 + 1, 0, 'L']);
    return pts;
  };
  const three = (shape) => join(shape(0.08), shape(1.08).slice(1), shape(2.08).slice(1));
  // Arc inside the corner of the first normal breath, between upstroke and plateau.
  const arc = (sx, sy) => {
    const cx = sx(0.08 + 0.128), cy = sy(36), r = 32;
    const at = (deg) => `${f(cx + r * Math.cos((deg * Math.PI) / 180))} ${f(cy + r * Math.sin((deg * Math.PI) / 180))}`;
    return `<path d="M ${at(80)} A ${r} ${r} 0 0 0 ${at(10)}" fill="none" stroke="${COLORS.guide}" stroke-width="2.5"/>` +
      label(cx + 14, cy + 58, 'alpha', 'start', COLORS.guide, 22) + label(cx + 14, cy + 82, 'angle', 'start', COLORS.guide, 22);
  };
  const panel = (title, shape, extra) => screen({ title, h: 270, yMax: 43, xEnd: 3.16, path: three(shape), extra, large: true });
  svg('etco2-schem-alpha.svg', 'Schematic capnograms: normal and bronchospasm',
    'Two capnograph screens, three breaths each. Top, normal: a near-vertical upstroke, an almost flat plateau and a sharp fall to zero, with a small arc marking the alpha angle. Bottom, bronchospasm: a slurred upstroke that keeps climbing with no plateau to its highest point at the end of the breath, then a sharp fall to zero (shark fin).',
    [panel('Normal: flat plateau', normal, arc), panel('Bronchospasm: shark fin', fin, '')]);
}

// 6. Gradual fall in height
svg('etco2-schem-fall.svg', 'Schematic capnogram: height falling breath by breath',
  'Seven breaths on a capnograph screen. Each is a normal shape, and each is a little lower than the one before.',
  [screen({ title: 'Height falls breath by breath, shape stays normal', xEnd: 7.3, h: 215,
    path: join(...Array.from({ length: 7 }, (_, i) => { const b = breath(0.15 + i, 38 - i * 4.4); return i === 0 ? b : b.slice(1); })),
    extra: (sx, sy) => label(sx(3.6), sy(38) - 10, 'a falling trend, no value implied', 'middle', COLORS.guide, 15) })]);

