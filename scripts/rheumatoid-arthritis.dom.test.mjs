import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const release = JSON.parse(/__MK_RELEASE = (\{.*\});/.exec(readFileSync(join(DOCS, 'bundle/start.js'), 'utf8'))[1]);
const req = createRequire(import.meta.url);
let pw;
for (const from of [null, process.env.PLAYWRIGHT_PATH]) {
  try { pw = from ? createRequire(from.endsWith('.json') ? from : from + '/package.json')('playwright') : req('playwright'); break; } catch { /* next */ }
}
assert.ok(pw, 'playwright not found');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let server, base, browser, asked = [];
/** path -> body, null (404) or undefined (the real file) */
let override = () => undefined;
before(async () => {
  server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, 'http://x').pathname); asked.push(p);
    const o = override(p);
    if (o === null) { rs.writeHead(404); return rs.end(); }
    try { const b = o ?? await readFile(normalize(join(DOCS, p.endsWith('/') ? p + 'index.html' : p))); rs.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' }); rs.end(b); }
    catch { rs.writeHead(404); rs.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/app.html`;
  browser = await (process.env.BUNDLE_ENGINE === 'webkit' ? pw.webkit : pw.chromium).launch();
});
after(async () => { await browser?.close(); server?.closeAllConnections?.(); server?.close(); });
beforeEach(() => { asked = []; override = () => undefined; });
async function open(sw = 'block') {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: sw });
  await ctx.addInitScript(() => { localStorage.setItem('medkitt-legal-acknowledged', 'true'); localStorage.setItem('medkitt-legal-acknowledged-date', new Date().toISOString()); });
  await ctx.route(/supabase\.co/, (r) => r.abort());
  const page = await ctx.newPage(); page.errs = []; page.on('pageerror', (e) => page.errs.push(e.message));
  return { ctx, page };
}
const CARD = '.decision-card--active';
const B = '?bundle=1#/tree/';
const ready = (page) => page.evaluate(async (n) => {
  for (let i = 0; i < 300; i++) {
    const c = await caches.open('medkitt-bundle-v1');
    if ((await c.keys()).length >= n && navigator.serviceWorker.controller) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}, 1 + release.preload.length + Object.keys(release.chunks).length - 2);
const url=()=>base+B+'rheumatoid-arthritis';
test('RA mobile navigation, tools, pharmacy and search', async()=>{
 const {ctx,page:p}=await open();
 p.setDefaultTimeout(7000);
 await p.goto(url());await p.waitForSelector(CARD);
 const card=p.locator(CARD).last();
 for(const width of [390,375,320]){
  await p.setViewportSize({width,height:844}); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.match(await card.innerText(),/what changed/i);

  assert.ok(await p.locator('.contextual-toolbar').isVisible());
 }
 await p.setViewportSize({width:390,height:844});
 for(const [label,match] of Object.entries({'Hot joint':/Infection can look/i,Flare:/prior flares/i,Toxicity:/medication signal/i,Disposition:/function safely/i,'Red flags':/first actions/i,Variants:/patterns and look/i,Workup:/Suspected RA/i,'Biologics / JAK':/Biologics and JAK/i,Stop:/avoid these errors/i,DMARDs:/Methotrexate/i})){
  await p.reload();await p.waitForSelector(CARD);
  const button=p.locator('.contextual-toolbar__item').filter({hasText:label});
  if(await button.count())await button.first().click();
  else {await p.locator('.toolbar-tools-btn').click();await p.locator('.toolbar-tools-item').filter({hasText:label}).first().click()}
  await p.waitForTimeout(320);
  assert.match(await p.locator('body').innerText(),match,label);console.log('opened',label);
  if(label==='DMARDs'){await p.getByText('Pharmacy details',{exact:true}).first().click();await p.locator('.drug-window').waitFor();assert.match(await p.locator('.drug-window').innerText(),/WEEKLY/)}
  if(label==='Variants'){await p.goBack();await p.waitForSelector(CARD);assert.equal(await p.locator('.info-sheet:visible').count(),0)}
 }
 await p.setViewportSize({width:390,height:844});
 await p.goto(url()+'/node/ra-tap');
 await p.locator('.pipe-table__table').first().waitFor();
 assert.match(await p.locator('.pipe-table__table').first().innerText(),/culture first/i);
 await p.goto(base+'?bundle=1#/'); const cat=p.locator('.category-card-v2').filter({hasText:'Rheumatology'});await cat.waitFor();console.log(await cat.innerText());await cat.click();
 await p.getByText('Rheumatoid Arthritis',{exact:true}).first().click();await p.waitForSelector(CARD);await p.goto(base+'?bundle=1#/');
 const search=p.locator('input[placeholder*="Search or ask"]').first();await search.fill('ra flare');await p.waitForTimeout(700);assert.match(await p.locator('body').innerText(),/Rheumatoid Arthritis/i);
 assert.deepEqual(p.errs,[]);await ctx.close()
});
test('All seven rheumatology consults in cold offline tabs', {timeout:120000},async()=>{
 const {ctx,page}=await open('allow');await page.goto(base+B+'hip-pain-hub');await page.waitForSelector(CARD);assert.ok(await ready(page));await page.waitForTimeout(1600);
 // The first load installs the worker. Reload under its control to save
 // the localhost-only ?bundle=1 URL, as in bundle.dom.test.mjs.
 await page.reload();
 await page.waitForSelector(CARD);
 await page.waitForFunction(async () => !!(await caches.match(location.href.split('#')[0])));
 override = () => null;
 await ctx.setOffline(true);
 for (const [route, title] of [[base+B+'antiphospholipid-syndrome',/clot, bleeding or pregnancy/i],[url(), /what changed/i], [gcaUrl(), /any ischemia/i], [sleUrl(), /changing today/i], [vascUrl(), /which organ is at risk/i], [sscUrl(), /scleroderma.*what changed/i], [iimUrl(), /muscle weakness.*what changed/i]]) {
   const tab = await ctx.newPage();
   await tab.goto(route);
   await tab.waitForSelector(CARD);
   assert.match(await tab.locator(CARD).last().innerText(), title);
   await tab.locator(CARD+' .rheum-diagnosis').click();
   await tab.locator('[data-info-page-id^="rheum-dx-"]').waitFor();
 }
 await ctx.close();
});

// Run against the same specialty, bundle and offline fixture as the RA consult.
const gcaUrl = () => base + B + 'giant-cell-arteritis-pmr';
test('GCA and PMR · specialty, tools, oral cap and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/');
  const category = page.locator('.category-card-v2').filter({hasText: 'Rheumatology'});
  assert.match(await category.innerText(), /10/);
  await category.click();
  await page.getByText('Giant Cell Arteritis & Polymyalgia Rheumatica', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /any ischemia/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const checks = {Vision: /protect the fellow eye/i, PMR: /stiffness or true weakness/i,
    Relapse: /symptoms during treatment/i, Workup: /first minute/i, 'US / Biopsy': /expert ultrasound/i,
    Mimics: /what else fits/i, Complications: /complications and maintenance/i,
    Stop: /protect vision/i, Steroids: /steroid selection/i};
  for (const [label, expected] of Object.entries(checks)) {
    await page.reload();
    await page.waitForSelector(CARD);
    const button = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await button.count()) await button.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
  }
  await page.getByText('Prednisone with calculator', {exact: true}).click();
  await page.locator('.drug-window .dose-calc-link').first().click();
  for (const [weight, dose] of [[62, 62], [102, 80]]) {
    await page.getByLabel('Patient weight in kg').first().fill(String(weight));
    await page.locator('.dose-calc-go-btn:visible').first().click();
    const output = page.locator('.dose-calc-result-value:visible').first();
    assert.match(await output.innerText(), new RegExp(dose + '\\s*mg'));
  }
  await page.goto(base + '?bundle=1#/');
  const search = page.locator('input[placeholder*="Search or ask"]').first();
  await search.fill('temporal arteritis');
  await page.getByText(/Giant Cell Arteritis & Polymyalgia/i).first().waitFor();
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

const sleUrl = () => base + B + 'systemic-lupus-erythematosus';
test('SLE mobile · specialty, emergency shortcuts, dosing and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('.category-card-v2').filter({hasText: 'Rheumatology'}).click();
  await page.getByText('Systemic Lupus Erythematosus', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /changing today/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const tools = {
    Infection: /flare, infection or both/i, Workup: /lupus workup/i, Nephritis: /is there active lupus nephritis/i,
    Chest: /before calling it serositis/i, Neuro: /new neurologic or behavioral/i, Cytopenias: /which blood cell/i,
    'APS / Pregnancy': /APS and pregnancy/i, Disposition: /discharge only after/i, Stop: /avoid these errors/i,
    Drugs: /lupus medications/i,
  };
  for (const [label, expected] of Object.entries(tools)) {
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector(CARD);
    const inline = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await inline.count()) await inline.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
    if (label === 'Cytopenias') await page.locator('.pipe-table__table').first().waitFor();
  }
  for (const [index, values] of [[1, [30, 40]], [2, [300, 400]]]) {
    if (index === 2) {
      await page.reload({waitUntil: 'domcontentloaded'});
      await page.waitForSelector(CARD);
      await page.locator('.contextual-toolbar__item').filter({hasText: 'Drugs'}).first().click();
    }
    await page.getByText('Pharmacy details', {exact: true}).nth(index).click();
    await page.locator('.drug-window .dose-calc-link').first().click();
    for (const [weight, dose] of [[60, values[0]], [100, values[1]]]) {
      await page.getByLabel('Patient weight in kg').first().fill(String(weight));
      await page.locator('.dose-calc-go-btn:visible').first().click();
      const output = page.locator('.dose-calc-result-value:visible').first();
      assert.match(await output.innerText(), new RegExp(dose + '\\s*mg'));
    }
  }
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('input[placeholder*="Search or ask"]').first().fill('lupus nephritis');
  await page.getByText(/Systemic Lupus Erythematosus/i).first().waitFor();
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

const vascUrl = () => base + B + 'systemic-vasculitis';
test('Vasculitis mobile · specialty, emergency shortcuts and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('.category-card-v2').filter({hasText: 'Rheumatology'}).click();
  await page.getByText('Systemic Vasculitis', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /which organ is at risk/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const tools = {
    'Lung bleed': /diffuse alveolar hemorrhage/i, Workup: /vasculitis workup/i, Kidney: /kidney function deteriorating/i,
    Purpura: /purpura confined/i, Ischemia: /perfusion threatened/i, Patterns: /compare vasculitis patterns/i,
    'Induction / PLEX': /induction and plasma exchange/i, Drugs: /vasculitis medications/i,
    Disposition: /safe disposition/i, Stop: /avoid these errors/i,
  };
  for (const [label, expected] of Object.entries(tools)) {
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector(CARD);
    const inline = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await inline.count()) await inline.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
  }
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('input[placeholder*="Search or ask"]').first().fill('pulmonary renal syndrome');
  await page.getByText(/Systemic Vasculitis/i).first().waitFor();
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

const sscUrl = () => base + B + 'systemic-sclerosis';
test('Systemic sclerosis mobile · specialty, emergency shortcuts and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('.category-card-v2').filter({hasText: 'Rheumatology'}).click();
  await page.getByText('Systemic Sclerosis', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /scleroderma.*what changed/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const tools = {
    'Renal crisis': /could this be scleroderma/i, Digits: /is the digit threatened/i,
    Workup: /systemic sclerosis workup/i, PAH: /pulmonary arterial hypertension and RV/i,
    ILD: /interstitial lung disease or another/i, Cardiac: /cardiac injury, arrhythmia/i,
    Variants: /variants and antibodies/i, Drugs: /scleroderma medications/i,
    Disposition: /disposition and return precautions/i, Stop: /avoid these errors/i,
  };
  for (const [label, expected] of Object.entries(tools)) {
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector(CARD);
    const inline = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await inline.count()) await inline.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
  }
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('input[placeholder*="Search or ask"]').first().fill('scleroderma renal crisis');
  await page.getByText(/Systemic Sclerosis/i).first().waitFor();
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

test('Symptom launcher and all ten undiagnosed pathways preserve consult state', async () => {
  const {ctx,page}=await open();
  page.setDefaultTimeout(8000);
  try {
    await page.goto(base+'?bundle=1#/',{waitUntil:'domcontentloaded'});
    await page.locator('.category-card-v2').filter({hasText:'Rheumatology'}).click();
    const launch = page.getByRole('button',{name:'Start with symptoms'});
    await launch.click();
    await page.locator('[data-info-page-id="rheum-dx-start"] [data-link-id="rheum-dx-ra"]').click();
    await page.locator('[data-info-page-id="rheum-dx-ra"] [data-link-id="rheumatoid-arthritis/node/ra-hot"]').click();
    await page.locator(CARD+'[data-node-id="ra-hot"]').waitFor();
    assert.equal(await page.locator('.rheum-diagnosis').count(),0);
    await page.goto(base+'?bundle=1#/category/rheumatology',{waitUntil:'domcontentloaded'});
    await launch.click();
    await page.locator('[data-info-page-id="rheum-dx-start"] [data-link-id="rheum-dx-ra"]').click();
    await page.locator('[data-info-page-id="rheum-dx-ra"] [data-link-id="rheumatoid-arthritis"]').click();
    await page.locator(CARD+'[data-node-id="ra-start"]').waitFor();
    for (const [tree,key] of Object.entries({
      'rheumatoid-arthritis':'ra','giant-cell-arteritis-pmr':'gca','systemic-lupus-erythematosus':'sle',
      'systemic-vasculitis':'vasc','systemic-sclerosis':'ssc','inflammatory-myopathies':'iim','antiphospholipid-syndrome':'aps','acute-monoarthritis-hub':'mono',
      'septic-arthritis':'septic',gout:'gout',
    })) {
      await page.goto(base+B+tree,{waitUntil:'domcontentloaded'});
      const button=page.locator(CARD+' .rheum-diagnosis');
      await page.waitForFunction(id => location.hash.endsWith('/'+id),tree);
      await button.first().waitFor();
      const link=page.url();
      await button.first().click();
      const modal=page.locator('[data-info-page-id="rheum-dx-'+key+'"]');
      await modal.waitFor();
      for (const width of [320,390]) {
        await page.setViewportSize({width,height:844});
        assert.ok(await modal.locator('.info-modal-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1),tree);
      }
      await modal.getByRole('button',{name:'Close',exact:true}).first().click();
      await modal.waitFor({state:'detached'});
      assert.equal(page.url(),link);
      assert.equal(await button.count(),1);
    }
    await page.goto(base+B+'hip-pain-hub',{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>!document.querySelector('.rheum-diagnosis') && !!document.querySelector('.decision-card--active'));
    await page.evaluate(()=>{
      localStorage.removeItem('medkitt-full-access');
      localStorage.setItem('medkitt-shared-consults',JSON.stringify(['rheumatoid-arthritis']));
    });
    await page.goto(url());
    await page.locator(CARD+'[data-node-id="ra-start"]').waitFor();
    assert.equal(await page.locator('.rheum-diagnosis').count(),0);
    assert.deepEqual(page.errs,[]);
  } finally { await ctx.close(); }
});

const iimUrl = () => base + B + 'inflammatory-myopathies';
test('Inflammatory myopathies mobile · specialty, emergency shortcuts and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('.category-card-v2').filter({hasText: 'Rheumatology'}).click();
  await page.getByText('Inflammatory Myopathies', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /muscle weakness.*what changed/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const tools = {
    Breathing: /muscle, lung or both/i, Swallow: /dysphagia and aspiration risk/i,
    Localize: /localize the weakness/i, CK: /interpreting CK/i, Compare: /compare myopathy patterns/i,
    'Skin signs': /skin signs of myositis/i, Antibodies: /myositis antibody guide/i,
    'Cancer risk': /cancer risk in adult myositis/i, Disposition: /disposition and safe follow-up/i,
    Stop: /avoid these errors/i, Drugs: /myositis medications/i,
  };
  for (const [label, expected] of Object.entries(tools)) {
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector(CARD);
    const inline = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await inline.count()) await inline.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
  }
  await page.getByText('Pharmacy details', {exact:true}).nth(2).click();
  await page.locator('.drug-window .dose-calc-link').first().click();
  for (const [weight,dose] of [[60,24],[100,40]]) {
    await page.getByLabel('Patient weight in kg').first().fill(String(weight));
    await page.locator('.dose-calc-go-btn:visible').first().click();
    assert.match(await page.locator('.dose-calc-result-value:visible').first().innerText(),new RegExp(dose + '\\s*g'));
  }
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('input[placeholder*="Search or ask"]').first().fill('dermatomyositis');
  await page.getByText(/Inflammatory Myopathies/i).first().waitFor();
  assert.deepEqual(page.errs, []);
  await ctx.close();
});

test('Rheumatology definitions preserve the card and nested sheet', async () => {
  const {ctx,page} = await open();
  page.setDefaultTimeout(6200);
  const route = vascUrl() + '/node/vasc-pattern';
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const active = page.locator('.decision-card--active[data-node-id="vasc-pattern"]');
  await active.waitFor();
  const canonical = page.url();
  for (const term of ['GPA','EGPA']) {
    const key = page.getByRole('button',{name:'Define '+term,exact:true}).first();
    await key.click();
    const dialog = page.getByRole('dialog',{name:'Clinical definitions'});
    await dialog.waitFor();
    assert.match(await dialog.innerText(), term === 'GPA' ? /Granulomatosis with polyangiitis/ : /Eosinophilic granulomatosis/);
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'detached'});
    assert.equal(page.url(),canonical);
    await active.waitFor();
    assert.equal(await key.evaluate(el=>document.activeElement===el),true);
  }
  assert.equal(await page.locator('button .rheum-term,a .rheum-term').count(),0);
  const workup = page.locator('.contextual-toolbar__item').filter({hasText:'Workup'});
  if (await workup.count()) await workup.first().click();
  else {
    await page.locator('.toolbar-tools-btn').click();
    await page.locator('.toolbar-tools-item').filter({hasText:'Workup'}).first().click();
  }
  const sheet = page.locator('[data-info-page-id="vasc-steps"]');
  await sheet.locator('.rheum-term').filter({hasText:/^GPA$/}).first().click();
  await page.keyboard.press('Escape');
  await sheet.waitFor();
  await sheet.getByText(/^Abbreviations \(/).click();
  await page.locator('dialog[open] button').click();
  await sheet.waitFor();
  assert.deepEqual(page.errs,[]);
  await ctx.close();
});

test('Lupus biopsy class IV is distinct from IV pulses', async () => {
  const {ctx,page} = await open();
  page.setDefaultTimeout(7000);
  await page.goto(base+'?bundle=1#/info/sle-kidney',{waitUntil:'domcontentloaded'});
  const sheet=page.locator('[data-info-page-id="sle-kidney"]');
  await sheet.waitFor();
  const biopsy=sheet.locator('.info-page-section').filter({hasText:'Classes III–IV'});
  assert.equal(await biopsy.count(),1);
  assert.equal(await biopsy.locator('[aria-label="Define IV"]').count(),0);
  await sheet.locator('.info-page-section-heading').filter({hasText:'After IV pulses'}).locator('[aria-label="Define IV"]').click();
  assert.match(await page.locator('dialog[open]').innerText(),/Intravenous/);
  await ctx.close();
});

test('Antiphospholipid syndrome mobile · specialty, emergency shortcuts and search', async () => {
  const {ctx, page} = await open();
  page.setDefaultTimeout(10000);
  await page.goto(base + '?bundle=1#/', {waitUntil: 'domcontentloaded'});
  await page.locator('.category-card-v2').filter({hasText: 'Rheumatology'}).click();
  await page.getByText('Antiphospholipid Syndrome', {exact: true}).first().click();
  await page.waitForSelector(CARD);
  for (const width of [390, 375, 320]) {
    await page.setViewportSize({width, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await page.locator(CARD).last().innerText(), /clot, bleeding or pregnancy/i);
  }
  await page.setViewportSize({width: 390, height: 844});
  const tools = {
    Catastrophic: /suspect catastrophic APS/i, 'First labs': /first blood draw/i, Antibodies: /which antibody tests/i,
    Mimics: /clots with low platelets/i, Monitoring: /can I trust the clotting time/i, Pregnancy: /pregnancy or postpartum emergency/i,
    Recurrence: /new symptoms despite anticoagulation/i, Prevention: /secondary prevention/i, Disposition: /disposition and follow-up/i,
    Stop: /avoid preventable harm/i, Drugs: /anticoagulants and rescue drugs/i,
  };
  for (const [label, expected] of Object.entries(tools)) {
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector(CARD);
    const inline = page.locator('.contextual-toolbar__item').filter({hasText: label});
    if (await inline.count()) await inline.first().click();
    else {
      await page.locator('.toolbar-tools-btn').click();
      await page.locator('.toolbar-tools-item').filter({hasText: label}).first().click();
    }
    await page.getByText(expected).first().waitFor();
    if (label === 'First labs') {
      await page.locator('.pipe-table [aria-label="Define CBC"]').first().click();
      assert.match(await page.locator('dialog[open]').innerText(),/Complete blood count/);
      await page.locator('dialog[open] button').click();
    }
  }

  await page.locator('[data-info-page-id="aps-drugs"] [data-link-type="drug"]').first().click();
  await page.locator('.drug-window').waitFor();
  assert.match(await page.locator('.drug-window').innerText(),/enoxaparin/i);
  await page.goto(base + '?bundle=1#/',{waitUntil:'domcontentloaded'});
  await page.locator('input[placeholder*="Search or ask"]').first().fill('lupus anticoagulant');
  await page.getByText(/Antiphospholipid Syndrome/i).first().waitFor();
  assert.deepEqual(page.errs,[]);
  await ctx.close();
});
