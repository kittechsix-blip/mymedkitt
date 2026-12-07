/**
 * Reference sheets (#/info/<id>) fully typeset: a post-processor over the sheet showInfoModal has just built.
 *  1. paired emphasis markers (** * _) the page text left raw, including ones that wrap a [N] citation or a link,
 *     become <strong>/<em> (.info-sheet-e)
 *  2. bold-only lines become sub-headings (h3.info-sheet-sub)
 *  3. runs of 2+ key-led lines become a term list (div.info-sheet-terms)
 *  4. a section that is a strict repeat of [sub-head, "• A: …", "• B: …"] is classed info-sheet-cmp (two-column comparison)
 * Nodes are moved (or only classed), never re-created, so citation buttons and links keep their handlers. Only the marker
 * characters are removed; every other character stays in the DOM. When unsure, a line is left exactly as drawn.
 * Runs once per freshly built sheet; hosts are the section / stop-page bodies, tables are skipped.
 */
const WORD = /[\p{L}\p{N}]/u;
const MAXKEY = 28; // longer terms stay inline
const SIDE_MAX = 16; // term lists whose longest term is within this sit side by side even on a phone
const WARN = /\b(do not|don't|never|avoid|contraindicat|warning|caution|danger|stop|must|critical|emergency|urgent|fatal)\b/i;
function charBefore(node) {
    const p = node.previousSibling;
    if (!p)
        return '';
    if (p.nodeType === 3)
        return p.data.slice(-1);
    return ')'; // an element (citation, link, strong) counts as a touching, non-word neighbour
}
function charAfter(node) {
    const n = node.nextSibling;
    if (!n)
        return '';
    if (n.nodeType === 3)
        return n.data.charAt(0);
    return '(';
}
/** candidate marker tokens among a container's direct text children */
function tokens(container) {
    const out = [];
    for (const node of Array.from(container.childNodes)) {
        if (node.nodeType !== 3)
            continue;
        const text = node;
        const t = text.data;
        const re = /\*+|_+/g;
        let m;
        while ((m = re.exec(t))) {
            const run = m[0];
            const ch = run[0];
            const len = run.length;
            if (len > 2)
                continue; // *** or ___ : leave
            const prev = m.index > 0 ? t[m.index - 1] : charBefore(text);
            const next = m.index + len < t.length ? t[m.index + len] : charAfter(text);
            const spaceP = prev === '' || /\s/.test(prev);
            const spaceN = next === '' || /\s/.test(next);
            let open = !spaceN;
            let close = !spaceP;
            if (ch === '_' && len === 2)
                continue; // __ : leave
            if (len === 1) { // single * or _ must sit on a word boundary
                if (WORD.test(prev))
                    open = false;
                if (WORD.test(next))
                    close = false;
                if (open && /[*_]/.test(next))
                    open = false;
            }
            out.push({ node: text, at: m.index, len, ch, open, close });
        }
    }
    return out;
}
const TAG = { 2: 'strong', 1: 'em' };
/** apply every valid pair of one marker kind; returns the number of pairs drawn */
function pairUp(container, ch, len) {
    let count = 0;
    for (let guard = 0; guard < 60; guard++) {
        const toks = tokens(container).filter((k) => k.ch === ch && k.len === len);
        let o = null;
        let c = null;
        for (const k of toks) {
            if (!o) {
                if (k.open)
                    o = k;
                continue;
            }
            if (k.close && !(k.node === o.node && k.at < o.at + o.len)) {
                c = k;
                break;
            }
        }
        if (!o || !c)
            break;
        // empty or whitespace-only span: not emphasis
        const r = document.createRange();
        r.setStart(o.node, o.at + o.len);
        r.setEnd(c.node, c.at);
        const frag = r.extractContents();
        if (!(frag.textContent ?? '').trim() && !frag.querySelector('button,a')) {
            r.detach();
            break;
        }
        const el = document.createElement(TAG[len]);
        el.className = 'info-sheet-e';
        el.appendChild(frag);
        r.insertNode(el); // lands at the (collapsed) start, inside the opener's text node split
        r.detach();
        // remove the marker characters (opener ends its node's text; closer starts the node after the new element)
        const before = el.previousSibling;
        const after = el.nextSibling;
        if (before && before.nodeType === 3 && before.data.endsWith(ch.repeat(len)))
            before.data = before.data.slice(0, -len);
        if (after && after.nodeType === 3 && after.data.startsWith(ch.repeat(len)))
            after.data = after.data.slice(len);
        count++;
        // markers of a lower rank may sit inside the new element
        if (len === 2) {
            count += pairUp(el, '_', 1);
            count += pairUp(el, '*', 1);
        }
    }
    return count;
}
function emphasiseOne(p) {
    let n = 0;
    n += pairUp(p, '*', 2);
    n += pairUp(p, '_', 1);
    n += pairUp(p, '*', 1);
    // ***x*** : the page drew **...** and left one * on each side
    for (const s of Array.from(p.children)) {
        if (s.tagName !== 'STRONG')
            continue;
        const a = s.firstChild;
        const b = s.nextSibling;
        if (a && a.nodeType === 3 && /^\*[^\s*]/.test(a.data) && b && b.nodeType === 3 && /^\*($|[\s.,;:)])/.test(b.data) && s.childNodes.length === 1) {
            a.data = a.data.slice(1);
            b.data = b.data.slice(1);
            const em = document.createElement('em');
            while (s.firstChild)
                em.appendChild(s.firstChild);
            s.appendChild(em);
            n++;
        }
    }
    return n;
}
function emphasise(p) {
    let n = emphasiseOne(p);
    // a markdown link label can carry markers too: [**Tone** (70-80%) text](#/node/x)
    for (const l of Array.from(p.querySelectorAll(':scope > .body-inline-link')))
        n += emphasiseOne(l);
    // and so can the bold already drawn: ***Candida* species** -> <strong>*Candida* species</strong>
    for (const s of Array.from(p.querySelectorAll(':scope > strong'))) {
        if (/[*_]/.test(s.textContent ?? ''))
            n += pairUp(s, '*', 1) + pairUp(s, '_', 1);
    }
    return n;
}
/* ---------- 2. sub-heads ---------- */
function onlyChild(p) {
    const kids = Array.from(p.childNodes).filter((k) => !(k.nodeType === 3 && !k.data.trim()));
    const k = kids[0];
    return kids.length === 1 && k.nodeType === 1 && k.tagName === 'STRONG' ? k : null;
}
function eligible(p) {
    return p.tagName === 'P' && p.classList.contains('info-page-text') && !p.closest('table, .info-page-drug-card, .info-page-comparison-wrap')
        && !Array.from(p.classList).some((c) => c.startsWith('workshop-card__'));
}
function subhead(p) {
    if (!eligible(p) || p.classList.contains('info-sheet-li'))
        return 0;
    const s = onlyChild(p);
    if (!s)
        return 0;
    const text = (s.textContent ?? '').trim();
    if (text.length < 3 || text.length > 80 || /[.!]$/.test(text) || WARN.test(text) || !/[\p{L}\p{N}]/u.test(text))
        return -1;
    const next = p.nextElementSibling;
    if (!next || next.tagName === 'BR' || next.tagName === 'H2' || next.classList.contains('info-sheet-sub'))
        return -1;
    if (next.tagName === 'P' && onlyChild(next) && !next.classList.contains('info-sheet-li'))
        return -1; // two bold lines in a row: not a heading ladder
    const h = document.createElement('h3');
    h.className = 'info-sheet-sub';
    while (s.firstChild)
        h.appendChild(s.firstChild);
    p.replaceWith(h);
    return 1;
}
/* ---------- 3. term lists ---------- */
const SEP = /^(\s*:\s*|\s+[-–—]\s+)/;
/** the bold key of a key-led line, or null */
function keyOf(p) {
    if (!eligible(p) || p.classList.contains('workshop-card__step'))
        return null;
    const skip = (n) => {
        while (n && n.nodeType === 3 && !n.data)
            n = n.nextSibling;
        return n;
    };
    let first = skip(p.firstChild);
    if (first && first.nodeType === 1 && first.classList.contains('info-sheet-mk'))
        first = skip(first.nextSibling);
    if (!first || first.nodeType !== 1 || first.tagName !== 'STRONG')
        return null;
    const strong = first;
    const key = (strong.textContent ?? '').trim();
    if (!key || key.length > MAXKEY)
        return null;
    const nxt = strong.nextSibling;
    const colonInside = /:$/.test(key);
    const sepOutside = !!nxt && nxt.nodeType === 3 && SEP.test(nxt.data) && /\S/.test(nxt.data.replace(SEP, '') + (nxt.nextSibling ? 'x' : ''));
    if (!colonInside && !sepOutside)
        return null;
    // something must follow the key
    let rest = '';
    for (let n = strong.nextSibling; n; n = n.nextSibling)
        rest += n.textContent ?? '';
    if (!rest.replace(SEP, '').trim())
        return null;
    return strong;
}
function buildRow(p, key) {
    p.classList.add('info-sheet-row');
    const term = document.createElement('span');
    term.className = 'info-sheet-term';
    p.insertBefore(term, key);
    term.appendChild(key);
    const def = document.createElement('span');
    def.className = 'info-sheet-def';
    p.insertBefore(def, term.nextSibling);
    while (def.nextSibling)
        def.appendChild(def.nextSibling);
    // separator: a colon stays with the term; a typed dash is drawn as a hairline gap (kept in the DOM, like the list marker)
    const n = def.firstChild;
    if (n && n.nodeType === 3) {
        const text = n;
        const m = SEP.exec(text.data);
        if (m) {
            const sep = document.createElement('span');
            sep.textContent = m[0];
            text.data = text.data.slice(m[0].length);
            if (/:/.test(m[0])) {
                sep.className = 'info-sheet-colon';
                term.appendChild(sep);
            }
            else {
                sep.className = 'info-sheet-dash';
                def.insertBefore(sep, text);
            }
        }
    }
}
function termLists(host) {
    const kids = Array.from(host.children);
    let run = [];
    const flush = () => {
        if (run.length >= 2) {
            const wrap = document.createElement('div');
            wrap.className = 'info-sheet-terms';
            run[0].p.before(wrap);
            let longest = 0;
            let word = 0;
            for (const { p, key } of run) {
                const kt = key.textContent ?? '';
                longest = Math.max(longest, kt.trim().length);
                for (const w of kt.split(/\s+/))
                    word = Math.max(word, w.replace(/[:,]/g, '').length);
                wrap.appendChild(p);
                buildRow(p, key);
            }
            if (longest > SIDE_MAX || word > 12)
                wrap.classList.add('info-sheet-terms--stack');
        }
        run = [];
    };
    for (const el of kids) {
        const key = el.tagName === 'P' ? keyOf(el) : null;
        if (key)
            run.push({ p: el, key });
        else
            flush();
    }
    flush();
}
/* ---------- 4. comparisons ---------- */
/** the label of a "• Label: text" bullet line, or '' */
function cmpKey(p) {
    if (!p || !p.matches('p.info-sheet-li'))
        return '';
    const m = /^•\s*([^:]{1,28}):\s+\S/u.exec((p.textContent ?? '').trim());
    return m ? m[1] : '';
}
/** a section of repeated [sub-head, bullet A, bullet B] groups is classed so CSS draws it two columns wide; nothing moves */
function comparisons(host) {
    const blocks = Array.from(host.children).filter((el) => !el.matches('h2.info-page-section-heading, br'));
    if (blocks.length < 6 || blocks.length % 3)
        return;
    let labels = null;
    for (let i = 0; i < blocks.length; i += 3) {
        if (!blocks[i].matches('h3.info-sheet-sub'))
            return;
        const pair = [cmpKey(blocks[i + 1]), cmpKey(blocks[i + 2])];
        if (!pair[0] || !pair[1] || pair[0] === pair[1])
            return;
        if (!labels)
            labels = pair;
        else if (pair[0] !== labels[0] || pair[1] !== labels[1])
            return;
    }
    host.classList.add('info-sheet-cmp');
}
/** Typeset a freshly built info sheet body (the .info-modal-body element). */
export function typesetInfoSheet(body) {
    const hosts = Array.from(body.querySelectorAll('.info-page-section, .info-page-stop-body'));
    for (const host of hosts) {
        if (host.closest('table'))
            continue;
        const ps = Array.from(host.children).filter((p) => p.tagName === 'P' && p.classList.contains('info-page-text') && !p.closest('table'));
        for (const p of ps)
            emphasise(p);
        for (const p of ps)
            subhead(p);
        termLists(host);
        if (host.matches('.info-page-section'))
            comparisons(host);
    }
}
