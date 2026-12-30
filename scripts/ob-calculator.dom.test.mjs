// The OB Calculator on a 390 px phone, and the Home search names that open it. Serves docs/ only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import fs from 'node:fs';

async function open(browser) {
  const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/Chicago' });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  await page.clock.setFixedTime(new Date('2026-04-20T18:00:00Z'));
  await page.route('http://localhost/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path !== '/' && fs.existsSync('docs' + path)) return route.fulfill({ path: 'docs' + path });
    return route.fulfill({ contentType: 'text/html', body: '<link rel="stylesheet" href="/style.css"><div class="main-content"><main class="calculator-form"></main></div>' });
  });
  await page.goto('http://localhost/');
  return page;
}
const mount = page => page.evaluate(async () => {
  const { mountOB } = await import('/components/ob-calculator.js');
  const main = document.querySelector('main');
  main.replaceChildren();
  mountOB(main);
});

test('OB Calculator: live result, saved history, Clear and expiry', async () => {
  const browser = await chromium.launch();
  try {
    const page = await open(browser);
    await mount(page);
    const box = page.locator('.obc');
    const result = () => box.locator('.obc-result').innerText();
    const count = name => box.getByLabel(name, { exact: true });
    const tap = name => box.getByRole('button', { name, exact: true }).click();
    const saved = () => page.evaluate(async () => (await import('/services/ob-patient.js')).readOB() ?? null);

    // opens ready: LMP picked, nothing to add first, unknown counts are "?"
    assert.equal(await box.getByRole('button', { name: 'LMP', exact: true }).getAttribute('aria-pressed'), 'true');
    assert.match(await result(), /G and P\s+Add counts below/);
    assert.doesNotMatch(await result(), /G\?|P\?|Term/);
    await count('Living').fill('1');
    assert.match(await result(), /G\? P\?\?\?1/, 'one count shows the string, unknowns as "?"');
    await count('Living').fill('');
    assert.match(await result(), /G and P\s+Add counts below/);

    await box.getByLabel('First day of last menstrual period').fill('2026-01-01');
    assert.match(await result(), /15w 4d\s+Due Oct 8, 2026\s+LMP/);
    for (const [name, value] of [['Gravida', '3'], ['Term', '1'], ['Preterm', '0'], ['Abortions', '1'], ['Living', '1']]) await count(name).fill(value);
    assert.match(await result(), /G3 P1011/);
    assert.match(await result(), /Term 1\s+Preterm 0\s+Abortions 1\s+Living 1/);
    assert.equal(await saved(), null, 'typing alone saves nothing');
    assert.equal(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage])), '[{},{}]');

    // steppers: "?" to 0 with minus, back to "?" from 0, never a guessed zero
    await count('Preterm').fill('');
    assert.match(await result(), /P1\?11/);
    await tap('Subtract one, Preterm');
    assert.equal(await count('Preterm').inputValue(), '0');
    await tap('Subtract one, Preterm');
    assert.equal(await count('Preterm').inputValue(), '');
    await tap('Add one, Preterm');
    assert.equal(await count('Preterm').inputValue(), '1');
    assert.match(await box.locator('.obc-error').innerText(), /Review Gravida/);
    await tap('Use in OB consults');
    assert.equal(await saved(), null, 'a history that fails the counting rules is not saved');
    await tap('Subtract one, Preterm');

    await box.getByLabel('First day of last menstrual period').fill('2026-05-01');
    assert.match(await result(), /cannot be in the future/);
    assert.match(await result(), /G3 P1011/, 'counts stand without dates');
    await box.getByLabel('First day of last menstrual period').fill('2026-01-01');

    for (const [button, fill, pattern] of [
      ['GA today', async () => { await box.getByLabel('Weeks').fill('15'); await box.getByLabel('Days').fill('4'); }, /≈15w 4d\s+Approx. due Oct 8, 2026\s+Estimate · Stated GA/],
      ['EDC', () => box.getByLabel('Established due date (EDC / EDD)').fill('2026-10-08'), /15w 4d\s+Due Oct 8, 2026\s+Established EDC/],
      ['U/S', async () => { await box.getByLabel('Ultrasound date').fill('2026-03-10'); await box.getByLabel('Weeks').fill('9'); await box.getByLabel('Days').fill('5'); }, /15w 4d\s+Due Oct 8, 2026\s+U\/S · Report/],
      ['IVF', async () => { await box.getByLabel('IVF event').selectOption('day5'); await box.getByLabel('Transfer or retrieval date').fill('2026-01-20'); }, /15w 4d\s+Due Oct 8, 2026\s+IVF · Day-5 transfer/],
      ['Fundus', () => box.getByLabel('Fundus at').selectOption('umbilicus'), /≈20w\s+No due date from fundal level/],
    ]) {
      await tap(button);
      await fill();
      assert.match(await result(), pattern, button);
      if (button === 'GA today' || button === 'Fundus') {
        const note = await box.locator('.obc-dating').innerText();
        assert.match(note, /Approximate only\. Confirm dating with records or ultrasound\./, button);
        assert.equal(/Fundal level does not establish a due date/.test(note), button === 'Fundus', button);
      }
    }
    for (const small of await box.locator('button, input:not([type=checkbox]), select, summary').all())
      if (await small.isVisible()) {
        const r = await small.boundingBox();
        assert.ok(r.width >= 44 && r.height >= 44, await small.evaluate(e => e.outerHTML));
      }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    await tap('LMP');
    await tap('Use in OB consults');
    assert.equal((await saved()).history.G, 3);
    await mount(page);
    assert.match(await result(), /15w 4d[\s\S]*G3 P1011/);
    assert.match(await result(), /Filled from the OB history saved in this tab/);

    await tap('Clear');
    assert.equal(await saved(), null);
    assert.match(await result(), /G and P\s+Add counts below/);
    assert.equal(await box.getByLabel('First day of last menstrual period').inputValue(), '');

    // expiry: an unsaved draft and a saved history both empty after 30 minutes
    for (const save of [false, true]) {
      await count('Gravida').fill('4');
      if (save) await tap('Use in OB consults');
      await page.clock.setFixedTime(new Date(Date.parse('2026-04-20T18:00:00Z') + (save ? 2 : 1) * 1800001));
      await page.evaluate(() => window.dispatchEvent(new Event('pageshow')));
      assert.equal(await count('Gravida').inputValue(), '', save ? 'saved' : 'draft');
      assert.match(await result(), /expired or changed/);
    }
  } finally { await browser.close(); }
});

test('Home search: the OB Calculator names open it first; nearby searches do not', async () => {
  const browser = await chromium.launch();
  try {
    const page = await open(browser);
    const firsts = await page.evaluate(async () => {
      const search = await import('/services/search-service.js');
      search.buildSearchIndex();
      for (let i = 0; i < 100 && search.getSearchState() !== 'ready'; i++) await new Promise(r => setTimeout(r, 100));
      return Object.fromEntries(['OB calculator', 'gravida para', 'grava para', 'G P', 'GTPAL', 'TPAL', 'gestational age', 'gestational age calculator',
        'due date', 'due date calculator', 'EDD', 'EDC', 'LMP', 'last menstrual period', 'how many weeks pregnant', 'weeks pregnant',
        'pregnancy calculator', 'pregnancy wheel', 'OB wheel', 'pregnancy', 'pregnant abdominal pain', 'ectopic', 'IVF cycle day', 'eclampsia', 'GP']
        .map(q => [q, search.search(q)[0]?.route]));
    });
    const others = ['pregnancy', 'pregnant abdominal pain', 'ectopic', 'IVF cycle day', 'eclampsia', 'GP'];
    for (const [query, route] of Object.entries(firsts))
      assert.equal(route === '/calculator/ob-calculator', !others.includes(query), query + ' -> ' + route);
  } finally { await browser.close(); }
});
