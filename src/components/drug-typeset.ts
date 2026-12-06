// Drug window dose cards typeset (j05). Typed markup (**bold**, [label](#/drug/..), "• " / "- " lines) is drawn instead of
// shown raw, and label-led rows ("**IV:** ...", "<60 kg: 30 mg") become a two-column dose table.
// Rules: visible text = source minus only "**" and link syntax; an unpaired "**", an unknown link type or anything doubtful
// leaves the field exactly as the app drew it (data-j05="declined"). Existing nodes (per-kg dose buttons, citation
// buttons) are MOVED, never copied. Colons and bullets stay in the DOM, hidden with font-size 0.

export interface TypesetDeps {
  hasDrug: (id: string) => boolean;
  openDrug: (id: string, hint?: string) => void;
}

interface TextPart { type: 'text'; s: string; bold: boolean }
interface LinkPart { type: 'link'; label: string; href: string; bold: boolean }
interface NodePart { type: 'node'; n: Element; bold: boolean }
type Part = TextPart | LinkPart | NodePart;
interface Line { parts: Part[]; gap: boolean }
interface Tokens { lines: Line[]; toggles: number; links: number }
interface Row { label: Part[]; dose: Part[]; bold: boolean }
interface Item { l: Line; marker: string; parts: Part[]; row: Row | null; heading: boolean }
interface ChainRow { label: string; dose: string }
interface Chain { lead: string; rows: ChainRow[]; tail: string }
type Block =
  | { kind: 'table'; run: Item[] }
  | { kind: 'chain'; c: Chain; gap: boolean }
  | { kind: 'li' | 'line'; it: Item };
type Plan = { declined: true } | { none: true } | { blocks: Block[]; rows: number };

const BAND = /\d|[<>≥≤]|^(adults?|peds?|pediatrics?|paediatrics?|children|child|neonates?|infants?|elderly|geriatrics?)\b/i;
const INLINE = /\*\*|\[([^\]\n]*)\]\(([^)\n]*)\)|\n/g;
const MARK = /^\s*([•]|-)\s+/;
const MAXLABEL = 26; // longer labels are sentences, not keys: that line stays a line
const MAXDOSE = 180; // a row whose text is a paragraph stays a paragraph

const T = (s: string, bold: boolean): TextPart => ({ type: 'text', s, bold });
const isBlank = (p: Part): boolean => p.type === 'text' && p.s.trim() === '';
const partText = (p: Part): string => (p.type === 'link' ? p.label : p.type === 'node' ? p.n.textContent || '' : p.s);

/** Source of one field -> lines of parts, or null when the field must stay as the app drew it. */
function tokenise(host: Element): Tokens | null {
  const lines: Line[] = [];
  let cur: Part[] = [];
  let bold = false;
  let blank = false;
  let toggles = 0;
  let links = 0;
  const endLine = (): boolean => {
    if (bold) return false; // a bold span may not cross a line
    if (cur.some((p) => p.type !== 'text' || p.s.trim() !== '')) {
      lines.push({ parts: cur, gap: blank && lines.length > 0 });
      blank = false;
    } else if (lines.length) blank = true;
    cur = [];
    return true;
  };
  for (const n of Array.from(host.childNodes)) {
    if (n.nodeType === 3) {
      const s = n.nodeValue || '';
      let last = 0;
      INLINE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = INLINE.exec(s)) !== null) {
        if (m.index > last) cur.push(T(s.slice(last, m.index), bold));
        last = m.index + m[0].length;
        if (m[0] === '**') { bold = !bold; toggles++; }
        else if (m[0] === '\n') { if (!endLine()) return null; }
        else {
          if (m[1].includes('**') || m[1] === '') return null;
          links++;
          cur.push({ type: 'link', label: m[1], href: m[2], bold });
        }
      }
      if (last < s.length) cur.push(T(s.slice(last), bold));
    } else if (n.nodeType === 1) cur.push({ type: 'node', n: n as Element, bold });
    else return null;
  }
  if (!endLine()) return null;
  if (toggles % 2) return null;
  for (const l of lines) {
    for (const p of l.parts) {
      if (p.type === 'text' && (p.s.includes('](') || p.s.includes('**'))) return null; // syntax we did not understand
      if (p.type === 'link' && !/^#\/(drug|info|tree)\/\S[^\n]*$/.test(p.href) && !/^https:\/\//.test(p.href)) return null;
    }
  }
  return { lines, toggles, links };
}

/** Split off a leading bullet marker. */
function stripMarker(parts: Part[]): { marker: string; parts: Part[] } {
  const f = parts[0];
  if (f && f.type === 'text' && !f.bold) {
    const m = MARK.exec(f.s);
    if (m) {
      const rest: Part[] = [T(f.s.slice(m[0].length), false), ...parts.slice(1)];
      return { marker: m[0], parts: rest.filter((p) => p.type !== 'text' || p.s !== '') };
    }
  }
  return { marker: '', parts };
}

/** A label-led row, a heading marker (bold lead-in with nothing after the colon), or null. */
function labelRow(parts: Part[]): Row | { heading: true } | null {
  let i = 0;
  while (i < parts.length && isBlank(parts[i])) i++;
  const f = parts[i];
  if (!f) return null;
  if (f.type === 'text' && f.bold) {
    let j = i;
    let txt = '';
    for (;;) {
      const p = parts[j];
      if (!p || p.type !== 'text' || !p.bold) break;
      txt += p.s;
      j++;
    }
    if (/:\s*$/.test(txt) && txt.length <= 70) {
      const dose = parts.slice(j);
      if (dose.some((p) => !isBlank(p))) {
        if (txt.trim().length - 1 > MAXLABEL || dose.map(partText).join('').length > MAXDOSE) return null;
        return { label: parts.slice(0, j), dose, bold: true };
      }
      return { heading: true };
    }
    return null;
  }
  if (f.type === 'text' && !f.bold) {
    const m = /^(\s*)([^:\n.;]{1,32}?):(?=\s|$)/.exec(f.s);
    if (!m || !BAND.test(m[2])) return null;
    const rest = f.s.slice(m[0].length);
    const dose: Part[] = [T(rest, false), ...parts.slice(i + 1)].filter((p) => p.type !== 'text' || p.s !== '');
    if (!dose.some((p) => !isBlank(p))) return null;
    if (m[2].trim().length > MAXLABEL || dose.map(partText).join('').length > MAXDOSE) return null;
    return { label: [T(m[0], false)], dose, bold: false };
  }
  return null;
}

/** "Weight-based: <60 kg: 30 mg; 60-69 kg: 35 mg; ... Tail." typed as one plain line: segments or null. */
function chain(parts: Part[]): Chain | null {
  let s = '';
  for (const p of parts) {
    if (p.type !== 'text' || p.bold) return null;
    s += p.s;
  }
  const segs = s.split(/(?<=;)\s+/);
  if (segs.length < 2) return null;
  const SEG = /^([^:\n.;]{1,32}?):\s+\S/;
  let lead = '';
  let first = segs[0];
  const lm = /^([^:\n;]{1,40}:\s+)(?=[^:\n.;]{1,32}?:\s+\S)/.exec(first);
  if (lm && !(BAND.test(first.slice(0, first.indexOf(':'))) && SEG.test(first))) {
    lead = lm[1];
    first = first.slice(lead.length);
  }
  const body = [first, ...segs.slice(1)];
  const out: ChainRow[] = [];
  let tail = '';
  for (let k = 0; k < body.length; k++) {
    let seg = body[k];
    if (k === body.length - 1) {
      const t = /^(.*?[A-Za-z0-9%)])\.(\s+[A-Z].*)$/s.exec(seg);
      if (t) { seg = t[1] + '.'; tail = t[2]; }
    }
    const m = /^([^:\n.;]{1,32}?):(\s+)(\S[\s\S]*)$/.exec(seg);
    if (!m || !BAND.test(m[1])) return null;
    out.push({ label: m[1] + ':', dose: m[2] + m[3] });
  }
  if (out.length < 2) return null;
  return { lead, rows: out, tail };
}

/** Build the plan for a field: a list of blocks, or declined / none. */
function plan(host: Element): Plan {
  const tk = tokenise(host);
  if (!tk) return { declined: true };
  const items: Item[] = tk.lines.map((l) => {
    const { marker, parts } = stripMarker(l.parts);
    const r = labelRow(parts);
    const row = r && 'label' in r ? r : null;
    return { l, marker, parts, row, heading: !!(r && 'heading' in r) };
  });
  const blocks: Block[] = [];
  let rows = 0;
  let i = 0;
  while (i < items.length) {
    const it = items[i];
    if (it.row) {
      // a run of label-led rows with nothing blank between; plain lines inside the run stay in place as full-width rows
      let j = i;
      let lastRow = i;
      while (j + 1 < items.length && !items[j + 1].l.gap) { j++; if (items[j].row) lastRow = j; }
      const run = items.slice(i, lastRow + 1);
      const n = run.filter((x) => x.row).length;
      if (n >= 2) { blocks.push({ kind: 'table', run }); rows += n; i = lastRow + 1; continue; }
    }
    if (!it.row && !it.marker) {
      const c = chain(it.parts);
      if (c) { blocks.push({ kind: 'chain', c, gap: it.l.gap }); rows += c.rows.length; i++; continue; }
    }
    blocks.push({ kind: it.marker ? 'li' : 'line', it });
    i++;
  }
  const hasMarkup = tk.toggles > 0 || tk.links > 0 || items.some((x) => x.marker) || rows > 0;
  if (!hasMarkup) return { none: true };
  return { blocks, rows };
}

// ---------- drawing ----------
const el = (tag: string, cls?: string, txt?: string): HTMLElement => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
};
const withRole = (e: HTMLElement, role: string): HTMLElement => { e.setAttribute('role', role); return e; };

function link(p: LinkPart, deps: TypesetDeps): HTMLElement {
  const isDrug = p.href.startsWith('#/drug/');
  if (isDrug && !deps.hasDrug(p.href.slice(7).split('/')[0])) return el('span', 'j05-dead', p.label); // a drug the app does not have: its words, not a dead link
  const a = document.createElement('a');
  a.className = 'j05-link';
  a.textContent = p.label;
  a.href = p.href;
  if (p.href.startsWith('https://')) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  } else if (isDrug) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = p.href.slice('#/drug/'.length);
      const k = id.indexOf('/');
      if (k === -1) deps.openDrug(id);
      else deps.openDrug(id.slice(0, k), id.slice(k + 1));
    });
  }
  return a;
}

function inline(parent: Element, parts: Part[], deps: TypesetDeps): void {
  let strong: HTMLElement | null = null;
  for (const p of parts) {
    const node: Node = p.type === 'link' ? link(p, deps) : p.type === 'node' ? p.n : document.createTextNode(p.s);
    if (p.bold) {
      if (!strong) { strong = document.createElement('strong'); parent.appendChild(strong); }
      strong.appendChild(node);
    } else { strong = null; parent.appendChild(node); }
  }
}

/** Label cell: the colon and any typed bullet stay in the text but are hidden (the app does the same for its bullets). */
function labelCell(it: Item, row: Row, deps: TypesetDeps): HTMLElement {
  const c = withRole(el('div', 'j05-lbl'), 'rowheader');
  const parts: Part[] = row.label.map((p) => ({ ...p }));
  const txt = parts.map(partText).join('');
  if (/[\d<>≥≤]/.test(txt) && txt.trim().length <= 20) c.classList.add('j05-mono');
  if (it.marker) c.appendChild(el('span', 'j05-hid', it.marker));
  const lastIdx = parts.length - 1;
  const lp = parts[lastIdx];
  const m = lp && lp.type === 'text' ? /^([\s\S]*?)(:\s*)$/.exec(lp.s) : null;
  if (m && lp.type === 'text') {
    parts[lastIdx] = { ...lp, s: m[1] };
    inline(c, parts, deps);
    c.appendChild(el('span', 'j05-hid', m[2]));
  } else inline(c, parts, deps);
  return c;
}

function drawTable(run: Item[], deps: TypesetDeps): HTMLElement {
  const t = withRole(el('div', 'j05-dose'), 'table');
  for (const it of run) {
    const r = withRole(el('div', 'j05-row'), 'row');
    if (it.row) {
      r.appendChild(labelCell(it, it.row, deps));
      const v = withRole(el('div', 'j05-val'), 'cell');
      inline(v, it.row.dose, deps);
      v.appendChild(document.createTextNode('\n'));
      r.appendChild(v);
    } else {
      const v = withRole(el('div', 'j05-span'), 'cell');
      if (it.marker) v.appendChild(el('span', 'j05-hid', it.marker));
      inline(v, it.parts, deps);
      v.appendChild(document.createTextNode('\n'));
      r.appendChild(v);
    }
    t.appendChild(r);
  }
  return t;
}

function drawChain(c: Chain, gap: boolean): DocumentFragment {
  const frag = document.createDocumentFragment();
  if (c.lead) {
    const d = el('div', 'j05-ln' + (gap ? ' j05-gap' : ''), c.lead);
    d.appendChild(document.createTextNode('\n'));
    frag.appendChild(d);
  }
  const t = withRole(el('div', 'j05-dose'), 'table');
  for (const r of c.rows) {
    const row = withRole(el('div', 'j05-row'), 'row');
    const l = withRole(el('div', 'j05-lbl' + (/[\d<>≥≤]/.test(r.label) ? ' j05-mono' : '')), 'rowheader');
    l.appendChild(document.createTextNode(r.label.replace(/:$/, '')));
    l.appendChild(el('span', 'j05-hid', ':'));
    const v = withRole(el('div', 'j05-val'), 'cell');
    const semi = /;$/.test(r.dose);
    v.appendChild(document.createTextNode(semi ? r.dose.slice(0, -1) : r.dose));
    if (semi) v.appendChild(el('span', 'j05-hid', ';'));
    v.appendChild(document.createTextNode('\n'));
    row.append(l, v);
    t.appendChild(row);
  }
  frag.appendChild(t);
  if (c.tail) frag.appendChild(el('div', 'j05-ln', c.tail.replace(/^\s+/, '') + '\n'));
  return frag;
}

function drawLine(it: Item, deps: TypesetDeps): HTMLElement {
  const allBold = it.parts.every((p) => isBlank(p) || p.bold);
  const d = el('div', it.marker ? 'j05-li' : 'j05-ln');
  if (it.l.gap) d.classList.add('j05-gap');
  if (!it.marker && allBold && it.heading) d.classList.add('j05-sub');
  if (it.marker) d.appendChild(el('span', 'j05-mk', it.marker));
  inline(d, it.parts, deps);
  d.appendChild(document.createTextNode('\n'));
  return d;
}

const countKeep = (f: Element): number => f.querySelectorAll('.dose-calc-link, .cite-link, button').length;

function apply(field: HTMLElement, deps: TypesetDeps): void {
  if (field.dataset.j05) return;
  const before = countKeep(field);
  const first = field.firstElementChild;
  const keepMk = first && first.classList.contains('drug-list-mk') ? first : null;
  let host: HTMLElement = field;
  let sub: HTMLElement | null = null;
  if (keepMk) { // caution / monitoring items: keep the app's own marker, work on the rest
    const s = document.createElement('span');
    Array.from(field.childNodes).filter((n) => n !== keepMk).forEach((n) => s.appendChild(n));
    sub = s;
    host = s;
  }
  const pl = plan(host);
  if ('declined' in pl || 'none' in pl) {
    if (sub) Array.from(sub.childNodes).forEach((n) => field.appendChild(n));
    field.dataset.j05 = 'declined' in pl ? 'declined' : 'none';
    return;
  }
  const out: Node[] = pl.blocks.map((b) => (b.kind === 'table' ? drawTable(b.run, deps) : b.kind === 'chain' ? drawChain(b.c, b.gap) : drawLine(b.it, deps)));
  const multi = out.length > 1 || pl.blocks.some((b) => b.kind !== 'line');
  const target: HTMLElement = sub || field;
  target.replaceChildren();
  const only = pl.blocks[0];
  if (!multi && only.kind === 'line') {
    // one plain line: put the parts straight in, so a short sentence stays an inline sentence
    inline(target, only.it.parts, deps);
    if (sub) field.appendChild(sub);
  } else {
    field.classList.add('j05-field');
    out.forEach((o) => target.appendChild(o));
    if (sub) { sub.className = 'j05-body'; field.appendChild(sub); }
  }
  // the newline written after each line is a separator: none after the last one, so the text ends exactly as the source did
  let tail: Element = field;
  while (tail.lastChild && tail.lastChild.nodeType === 1) tail = tail.lastChild as Element;
  const t = tail.lastChild;
  if (t && t.nodeType === 3) {
    t.nodeValue = (t.nodeValue || '').replace(/\n$/, '');
    if (t.nodeValue === '') t.parentNode?.removeChild(t);
  }
  field.dataset.j05 = countKeep(field) !== before ? 'LOST' : 'fired'; // LOST is never expected; the test asserts none
}

/** Typeset one fully built drug window (call before it is appended). Runs once per overlay. */
export function typesetDrugWindow(overlay: HTMLElement, deps: TypesetDeps): void {
  if (overlay.dataset.j05done) return;
  overlay.dataset.j05done = '1';
  overlay.querySelectorAll<HTMLElement>('.info-page-drug-regimen').forEach((f) => apply(f, deps));
  overlay.querySelectorAll<HTMLElement>('.modal-body p.info-page-text').forEach((p) => {
    if (p.closest('.drug-ind-keys')) return;
    if (!/\*\*|\]\(/.test(p.textContent || '')) return;
    apply(p, deps);
  });
}
