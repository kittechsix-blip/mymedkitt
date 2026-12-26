// Runs inside the browser. Everything here uses the compiled app served from the snapshot's own build.
(() => {
  // Fixed random numbers; note which elements listen for taps; no delayed label resets.
  let seed = 1;
  window.__seed = (n) => { seed = n >>> 0 || 1; };
  Math.random = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, ...rest) {
    if (/^(click|pointer|mouse|touch)/.test(type) && this instanceof Element && this !== document.body) this.__tap = true;
    return add.call(this, type, ...rest);
  };
  const later = window.setTimeout.bind(window);
  // Called once the fixed clock is in place: drop long delays, and count the short ones still waiting.
  const pending = new Set();
  window.__watchTimers = () => {
    const set = window.setTimeout.bind(window), cancel = window.clearTimeout.bind(window);
    window.setTimeout = (fn, ms, ...a) => {
      if (ms > 500) return 0;
      const id = set(() => { pending.delete(id); fn(...a); }, ms);
      pending.add(id);
      return id;
    };
    window.clearTimeout = (id) => { pending.delete(id); cancel(id); };
  };
  history.back = () => {};
  window.open = () => null;

  const stable = (v, seen = new Set()) => {
    if (typeof v === 'function') return { $function: v.toString() };
    if (typeof v === 'number' && !Number.isFinite(v)) return { $number: String(v) };
    if (v === undefined) return { $undefined: true };
    if (v === null || typeof v !== 'object') return v;
    if (v instanceof Set) return { $set: [...v].map((x) => stable(x, seen)) };
    if (v instanceof Map) return { $map: [...v].map((x) => stable(x, seen)) };
    if (v instanceof RegExp || v instanceof Date) return { $value: String(v) };
    if (seen.has(v)) return { $cycle: true };
    seen.add(v);
    const out = Array.isArray(v) ? v.map((x) => stable(x, seen))
      : Object.fromEntries(Object.keys(v).sort().map((k) => [k, stable(v[k], seen)]));
    seen.delete(v);
    return out;
  };
  const text = (v) => JSON.stringify(stable(v));

  // ---- consults ----------------------------------------------------------
  window.__consults = async (ids) => {
    let tried = 0, clock = 0;
    window.fetch = async () => { tried++; throw new TypeError('blocked'); };
    const now = Date.now();
    Date.now = () => now + (clock += 120000); // keeps the app's request limiter from hiding a network attempt
    const service = await import('/services/tree-service.js');
    const flags = await import('/data/feature-flags.js');
    const cats = await import('/data/categories.js');
    const listed = cats.DEFAULT_CATEGORIES.flatMap((c) => (c.decisionTrees ?? []).map((t) => t.id));
    const flagText = text(flags.FLAGS);
    const hidden = [...flags.FLAGS.hiddenTreeIds, ...flags.FLAGS.hiddenHubs];
    const whileHidden = {};
    for (const id of hidden) whileHidden[id] = { config: await service.getTreeConfig(id), bundled: await service.getBundledNodes(id) };
    flags.FLAGS.hiddenTreeIds = [];
    flags.FLAGS.hiddenHubs = [];
    const consults = {};
    for (const id of [...new Set([...ids, ...listed])].sort()) {
      const before = tried;
      const config = await service.getTreeConfig(id);
      const askedServerFirst = tried > before;
      consults[id] = text({ config, bundledNodes: await service.getBundledNodes(id), hidden: hidden.includes(id), whileHidden: whileHidden[id] ?? null, askedServerFirst });
    }
    return { consults, categories: text({ categories: cats.DEFAULT_CATEGORIES, flags: JSON.parse(flagText) }) };
  };

  // Everything each consult file exports, as values.
  window.__exports = async (names) => {
    const out = {};
    for (const n of names) out[n] = text({ ...(await import(`/data/trees/${n}.js`)) });
    return out;
  };

  // The online path: a stand-in server answers with rows made from each consult's own nodes, titles marked,
  // so the result shows what came from the rows and what the app added from the bundled file.
  // Run twice in one browser profile: first from the server, then from the saved copy.
  window.__online = async (consults) => {
    const revive = (v) => (Array.isArray(v) ? v.map(revive) : v && typeof v === 'object'
      ? Object.fromEntries(Object.entries(v).filter(([, x]) => !x?.$undefined).map(([k, x]) => [k, revive(x)])) : v);
    const seed = Object.fromEntries(Object.entries(consults).map(([id, t]) => [id, revive(JSON.parse(t)).config]));
    const rows = {
      decision_nodes: (id) => seed[id].nodes.map((n, i) => ({
        id: n.id, tree_id: id, type: n.type, module: n.module, title: 'from server: ' + n.title, body: n.body,
        citation: n.citation ?? null, options: n.options ?? null, inputs: n.inputs ?? null, next: n.next ?? null,
        recommendation: n.recommendation ?? null, treatment: n.treatment ?? null, confidence: n.confidence ?? null,
        images: n.images ?? null, calculator_links: n.calculatorLinks ?? null, sort_order: i, summary: n.summary ?? null,
        skippable: n.skippable ?? null, safety_level: n.safetyLevel ?? null, when_to_use: n.whenToUse ?? null,
        pearls: n.pearls ?? null, evidence: n.evidence ?? null,
      })),
      tree_citations: (id) => (seed[id].citations ?? []).map((c) => ({ tree_id: id, num: c.num, text: c.text })),
      decision_trees: (id) => [{ id, title: id, subtitle: '', version: '1.0', node_count: seed[id].nodes.length, entry_node_id: seed[id].entryNodeId, module_labels: seed[id].moduleLabels }],
    };
    let asked = [], clock = 0;
    window.fetch = async (url) => {
      const u = new URL(url), table = u.pathname.split('/').pop(), id = (u.searchParams.get('tree_id') ?? u.searchParams.get('id') ?? '').replace('eq.', '');
      asked.push(table);
      return new Response(JSON.stringify(seed[id] ? rows[table](id) : []), { headers: { 'content-type': 'application/json' } });
    };
    const now = Date.now();
    Date.now = () => now + (clock += 100000); // past the request limiter's window, well inside the one-hour refresh age
    const service = await import('/services/tree-service.js');
    const flags = await import('/data/feature-flags.js');
    flags.FLAGS.hiddenTreeIds = [];
    flags.FLAGS.hiddenHubs = [];
    const out = {};
    for (const id of Object.keys(seed).sort()) {
      asked = [];
      const config = await service.getTreeConfig(id);
      const from = !config?.nodes[0]?.title.startsWith('from server: ') ? 'bundled' : asked.includes('decision_nodes') ? 'server' : 'saved copy';
      out[id] = { from, text: text(config) };
    }
    return out;
  };

  // ---- calculators --------------------------------------------------------
  const load = () => import('/components/calculator.js');

  window.__definitions = async () => {
    const m = await load();
    const all = m.__PROOF_CALCULATORS;
    const first = new Map(), alias = {}, defs = {};
    for (const [key, calc] of Object.entries(all)) {
      if (first.has(calc)) alias[key] = first.get(calc); else first.set(calc, key);
      defs[key] = text(calc);
    }
    const info = Object.entries(all).map(([key, c]) => ({
      key,
      custom: !!c.customRender,
      compute: !!c.computeResult,
      fields: c.fields.map((f) => ({ name: f.name, type: f.type, points: f.points, valueIsPoints: !!f.valueIsPoints, allowNegative: !!f.allowNegative, options: (f.selectOptions ?? []).map((o) => o.points) })),
      functions: [c.computeResult, c.customRender].filter(Boolean).map(String).join('\n'),
      bounds: c.results.flatMap((r) => [r.min, r.max]).filter(Number.isFinite),
    }));
    return { defs, info, order: text({ registry: Object.keys(all), alias, ids: m.getCalculatorIds(), list: m.getAllCalculators() }) };
  };

  // Outputs for one calculator. `domains` is [[fieldName, values]]. All combinations up to `limit`; above it,
  // every value of every box from three starting points, then random combinations up to the limit.
  window.__outputs = async (key, domains, limit) => {
    const calc = (await load()).__PROOF_CALCULATORS[key];
    window.__seed(12345);
    const total = domains.reduce((n, [, d]) => n * d.length, 1);
    const unique = new Map(), cases = [], seen = new Set();
    const run = (picked) => {
      const sig = picked.join(',');
      if (seen.has(sig)) return;
      seen.add(sig);
      const values = Object.fromEntries(domains.map(([name], i) => [name, picked[i]]));
      let out;
      try {
        if (calc.computeResult) out = text(calc.computeResult(values));
        else { // the same sum-and-band rule updateScore() uses
          let score = 0;
          for (const f of calc.fields) score += values[f.name];
          out = text({ score, band: calc.results.find((r) => score >= r.min && score < r.max) ?? null });
        }
      } catch (e) { out = text({ error: String(e) }); }
      if (!unique.has(out)) unique.set(out, unique.size);
      cases.push([picked, unique.get(out)]);
    };
    const any = (d) => d[Math.floor(Math.random() * d.length)];
    if (total <= limit) {
      for (let n = 0; n < total; n++) {
        let rest = n;
        run(domains.map(([, d]) => { const v = d[rest % d.length]; rest = Math.floor(rest / d.length); return v; }));
      }
    } else {
      const starts = [domains.map(([, d]) => d[0]), domains.map(([, d]) => d[Math.floor(d.length / 2)]), domains.map(([, d]) => any(d))];
      for (const start of starts) domains.forEach(([, d], i) => { for (const v of d) { const p = [...start]; p[i] = v; if (cases.length < limit) run(p); } });
      for (let tries = 0; cases.length < limit && tries < limit * 3; tries++) run(domains.map(([, d]) => any(d)));
    }
    return { mode: total <= limit ? 'all' : 'sampled', total, fields: domains.map(([n]) => n), outputs: [...unique.keys()], cases };
  };

  // ---- screens ------------------------------------------------------------
  const draw = (node) => {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1) return '';
    const attrs = [...node.attributes].map((a) => `${a.name}=${JSON.stringify(a.value)}`).sort();
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(node.tagName)) attrs.push(`.value=${JSON.stringify(node.value)}`);
    if (node.checked) attrs.push('.checked');
    // Table layout marks and the scroll bar's visibility are measured after drawing and vary with machine load.
    const kept = attrs.filter((a) => !(node.hasAttribute('data-pipe-table') && /^data-(mode|edge)=/.test(a)) && !(/^calc-scroll-/.test(node.className) && a.startsWith('style=')));
    return `<${node.tagName.toLowerCase()} ${kept.join(' ')}>\n${[...node.childNodes].map(draw).join('')}</>\n`;
  };
  // Two frames, then wait until the screen's own short delays (a search box, for one) have run.
  const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => later(r, 0))));
  const settle = async () => {
    await frames();
    for (let i = 0; pending.size && i < 200; i++) await new Promise((r) => later(r, 10));
    if (pending.size) throw new Error('screen never settled');
    await frames();
  };

  window.__screen = async (key) => {
    const m = await load();
    window.__seed(999);
    localStorage.clear();
    sessionStorage.clear();
    document.body.replaceChildren();
    const root = document.body.appendChild(document.createElement('div'));
    try { m.renderCalculator(root, key); } catch (e) { return [['open', 'ERROR ' + e]]; }
    await settle();
    return [['open', draw(document.body)]];
  };

  // Custom screens: tap each control once (menus: every choice; boxes: a few values), recording the screen after each.
  window.__walk = async (key, reverse, maxSteps) => {
    const steps = await window.__screen(key);
    const done = new Set();
    let last = steps[0][1], capped = false;
    const name = (el) => {
      let path = '';
      for (let e = el; e && e !== document.body; e = e.parentElement) path = `${e.tagName}:${[...(e.parentElement?.children ?? [])].indexOf(e)}/${path}`;
      return `${path}|${(el.getAttribute('aria-label') ?? el.textContent ?? '').slice(0, 40)}`;
    };
    const controls = () => [...document.body.querySelectorAll('*')].filter((el) =>
      (el.__tap || el.matches('button,input,select,textarea,summary,[role=button]')) && !el.matches('.calculator-plate-back'));
    const note = async (label) => {
      await settle();
      const now = draw(document.body);
      steps.push([label, now === last ? '(same)' : now]);
      last = now;
    };
    const fire = (el, ...types) => types.forEach((t) => el.dispatchEvent(new Event(t, { bubbles: true })));
    for (;;) {
      const list = controls();
      if (reverse) list.reverse();
      const el = list.find((c) => !done.has(name(c)));
      if (!el) break;
      if (steps.length >= maxSteps) { capped = true; break; }
      const id = name(el);
      done.add(id);
      try {
        if (el.tagName === 'SELECT') {
          for (const v of [...el.options].map((o) => o.value)) { el.value = v; fire(el, 'input', 'change'); await note(`${id} = ${v}`); }
        } else if ((el.tagName === 'INPUT' && !/checkbox|radio|button|submit/.test(el.type)) || el.tagName === 'TEXTAREA') {
          const numeric = /number|range/.test(el.type) || /numeric|decimal/.test(el.inputMode);
          const tries = { date: ['2026-01-14', '2026-01-01', '2025-11-20'], time: ['06:00', '23:30'], 'datetime-local': ['2026-01-14T06:00', '2026-01-10T23:30'] }[el.type]
            ?? (numeric ? ['0', '1', '18', '70', '150'] : ['a', 'amio', '70', '']); // ends empty, so a filtered list comes back
          for (const v of tries) { el.value = v; fire(el, 'input', 'change'); await note(`${id} = ${v}`); }
        } else {
          for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) el.dispatchEvent(new MouseEvent(t, { bubbles: true }));
          if (el.click) el.click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          await note(id);
        }
      } catch (e) { steps.push([id, 'ERROR ' + e]); }
    }
    if (capped) steps.push(['(stopped at the step limit)', '']);
    return steps;
  };
})();
