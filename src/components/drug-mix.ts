// Drug window infusion mix (r06): a recipe written inside a dose card ("4 mg in 250 mL D5W (16 mcg/mL)") is drawn as a flat IV bag label.
// Cells: Drug amount | Bag (volume and diluent) | Strength (only when the text itself states it; never worked out).
// Every character of the sentence stays in the DOM: the cut characters (" in ", the brackets, " = ") sit in zero-size spans inside the
// cells, so the field's text (not counting the .mix-cap caption plates, which are aria-hidden) is identical. Words around the recipe stay text.
// Two recipes joined only by " or " are a stacked pair with the original "or" kept between them. Anything else is left as the app drew it.
// findRecipes / planMix are the pure rule (no DOM). Call drawMixLabels(overlay) after the drug window is built (after j05 and k01).

export interface MixRecipe {
  a: number; b: number; text: string;
  amt: string; in1: string; vol: string; sp: string | undefined; dil: string | undefined; alt: string | undefined;
  brOpen: string | undefined; brConc: string | undefined; brClose: string | undefined; eq: string | undefined; eqConc: string | undefined;
}

const UNIT = '(?:mg|mcg|\\u00B5g|g|units?|U|mEq)';
const AMT = `\\d[\\d.,]*\\s?${UNIT}`;
const VOL = '\\d[\\d.,]*\\s?(?:mL|L)';
const D1 = '(?:NS|D5W|LR|D5NS|normal saline|saline|sterile water)';
const DIL = `${D1}(?:/${D1})*`;
const CONC_U = `\\d[\\d.,]*\\s?${UNIT}\\s?/\\s?(?:mL|L)`;
// 1 amount, 2 volume, 3 diluent (optional, with a trailing "(or LR)" kept in the Bag cell), 4 concentration in brackets, 5 concentration after "="
const SRC = `(?<![\\w/.,\\-–—−<>≤≥~×±])(${AMT})(\\s+in\\s+)(${VOL})(?![\\w/])(?:(\\s+)(${DIL})(\\s+\\(or\\s+${DIL}\\))?(?![\\w/]))?(?:(\\s+\\()(${CONC_U})(?![\\w/])(\\))|(\\s*=\\s*)(${CONC_U})(?![\\w/]))?`;
const NUM = /^(\d[\d.,]*)\s?(mL|L)$/;
// an amount that ends a range ("1 to 2 mg", "4 or 8 mg", "1-2 g") is not a recipe
const RANGE_BEFORE = /\d\s*(?:to|or|-|–)\s*$/;
const GAP = /^\s+(?:or|OR)\s+$/;

const mL = (v: string): number => {
  const m = NUM.exec(v);
  if (!m) return 0;
  const n = parseFloat(m[1].replace(/,/g, ''));
  return m[2] === 'L' ? n * 1000 : n;
};

/** Bag recipes in a string, in order. A bag is 50 mL or more; syringes and pledgets are not drawn. */
export function findRecipes(s: string): MixRecipe[] {
  const re = new RegExp(SRC, 'g');
  const out: MixRecipe[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(s)) !== null) {
    if (mL(m[3]) < 50) continue;
    if (RANGE_BEFORE.test(s.slice(0, m.index))) continue;
    out.push({
      a: m.index, b: m.index + m[0].length, text: m[0],
      amt: m[1], in1: m[2], vol: m[3], sp: m[4], dil: m[5], alt: m[6], brOpen: m[7], brConc: m[8], brClose: m[9], eq: m[10], eqConc: m[11],
    });
  }
  return out;
}

/** Recipes grouped: neighbours joined only by " or " share a group (a stacked pair). */
export function planMix(s: string): MixRecipe[][] {
  const list = findRecipes(s);
  const groups: MixRecipe[][] = [];
  for (let i = 0; i < list.length; i++) {
    const grp = [list[i]];
    while (i + 1 < list.length && GAP.test(s.slice(list[i].b, list[i + 1].a))) { grp.push(list[i + 1]); i++; }
    groups.push(grp);
  }
  return groups;
}

/* ---------- DOM ---------- */

const hid = (t: string): HTMLElement => { const s = document.createElement('span'); s.className = 'mix-hid'; s.textContent = t; return s; };
const txt = (t: string): Text => document.createTextNode(t);

function cell(kind: string, caption: string, parts: Node[]): HTMLElement {
  const c = document.createElement('span');
  c.className = `mix-c mix-${kind}`;
  const cap = document.createElement('span');
  cap.className = 'mix-cap';
  cap.setAttribute('aria-hidden', 'true');
  cap.textContent = caption;
  c.append(cap, ...parts);
  return c;
}

function label(r: MixRecipe): HTMLElement {
  const lab = document.createElement('span');
  lab.className = 'mix-lab';
  lab.setAttribute('role', 'group');
  lab.setAttribute('aria-label', 'Infusion mix');
  const conc = r.brConc || r.eqConc;
  lab.append(cell('amt', 'Drug', [txt(r.amt)]));
  const bag: Node[] = [hid(r.in1), txt(r.vol)];
  if (r.dil) { bag.push(txt(r.sp ?? ''), txt(r.dil)); if (r.alt) bag.push(txt(r.alt)); }
  lab.append(cell('bag', 'Bag', bag));
  if (conc) lab.append(cell('conc', 'Strength', r.brConc ? [hid(r.brOpen ?? ''), txt(r.brConc), hid(r.brClose ?? '')] : [hid(r.eq ?? ''), txt(r.eqConc ?? '')]));
  lab.dataset.cells = conc ? '3' : '2';
  return lab;
}

type Swap = { orig: Text; inserted: Node[] };

function dress(node: Text, swaps: Swap[]): number {
  const s = node.nodeValue || '';
  const groups = planMix(s);
  if (!groups.length) return 0;
  const frag = document.createDocumentFragment();
  let at = 0, n = 0;
  for (const grp of groups) {
    if (grp[0].a > at) frag.append(txt(s.slice(at, grp[0].a)));
    const set = document.createElement('span');
    set.className = 'mix-set';
    grp.forEach((g, k) => {
      if (k) { const o = document.createElement('span'); o.className = 'mix-or'; o.textContent = s.slice(grp[k - 1].b, g.a); set.append(o); }
      set.append(label(g)); n++;
    });
    frag.append(set);
    at = grp[grp.length - 1].b;
    if (/[.;,]/.test(s[at] || '')) { frag.append(hid(s[at])); at++; } // a closing stop right after a label stays in the text, drawn at size 0 so it never opens the next line
    const w = /^[ \t]+/.exec(s.slice(at));
    if (w) { frag.append(hid(w[0])); at += w[0].length; } // spaces after a label would indent the next line
  }
  if (at < s.length) frag.append(txt(s.slice(at)));
  swaps.push({ orig: node, inserted: Array.from(frag.childNodes) });
  node.replaceWith(frag);
  return n;
}

function textNodes(field: HTMLElement): Text[] {
  const w = document.createTreeWalker(field, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && n.parentElement.closest('button, a, .mix-set, .mix-hid, .k01-hid, .j05-hid, .j05-mk, .dose-calc-panel')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const a: Text[] = [];
  while (w.nextNode()) a.push(w.currentNode as Text);
  return a;
}

/** The field's text without the caption plates (those are drawn, not source text). */
export function textWithoutCaps(root: Node): string {
  let out = '';
  const walk = (n: Node): void => {
    if (n.nodeType === 3) { out += n.nodeValue ?? ''; return; }
    if (n.nodeType === 1 && (n as Element).classList.contains('mix-cap')) return;
    n.childNodes.forEach(walk);
  };
  walk(root);
  return out;
}

function handle(field: HTMLElement): void {
  if (field.dataset.mix) return;
  const before = textWithoutCaps(field);
  const swaps: Swap[] = [];
  let n = 0;
  for (const t of textNodes(field)) n += dress(t, swaps);
  if (!n) { field.dataset.mix = 'none'; return; }
  if (textWithoutCaps(field) !== before) { // never expected: put the card back as it was
    for (const { orig, inserted } of swaps) { inserted[0].parentNode?.insertBefore(orig, inserted[0]); inserted.forEach((x) => x.parentNode?.removeChild(x)); }
    field.dataset.mix = 'LOST';
    console.warn('mix: text changed, stood down');
    return;
  }
  field.dataset.mix = 'fired';
  field.dataset.mixN = String(n);
}

export function drawMixLabels(overlay: HTMLElement): void {
  overlay.querySelectorAll<HTMLElement>('.info-page-drug-regimen').forEach(handle);
}
