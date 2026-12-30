import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

test('expired OB drafts and edits cannot reintroduce a previous patient', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:320,height:760}});
    await page.route('http://localhost/**', route => {
      const path = new URL(route.request().url()).pathname;
      if (['/components/ob-patient.js','/services/ob-patient.js'].includes(path))
        return route.fulfill({path: 'docs'+path});
      return route.fulfill({contentType:'text/html',body:'<main></main>'});
    });
    await page.goto('http://localhost/');
    await page.evaluate(async () => {
      let now = Date.now();
      Date.now = () => now;
      window.expire = () => { now += 1800001; };
      document.querySelector('main').append((await import('/components/ob-patient.js')).obPanel());
    });
    const click = name => page.getByRole('button',{name,exact:true}).click({timeout:3000});
    const field = page.getByRole('spinbutton').first();
    await click('Add OB history');
    await field.fill('4');
    await page.evaluate(() => { window.expire(); window.dispatchEvent(new Event('pageshow')); });
    assert.equal(await field.count(),0);
    await click('Add OB history');
    assert.equal(await field.inputValue(),'');
    await field.fill('3');
    await click('Save OB history');
    await click('Edit history');
    await page.evaluate(() => { window.expire(); document.querySelector('form').requestSubmit(); });
    assert.equal(await field.count(),0);
    assert.doesNotMatch(await page.locator('main').innerText(),/G3/);
    await click('Add OB history');
    assert.equal(await field.inputValue(),'');
  } finally { await browser.close(); }
});

test('all five dating methods work on a narrow phone and retain source across panels', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:320,height:760},timezoneId:'America/Chicago'});
    page.setDefaultTimeout(4000);
    await page.clock.setFixedTime(new Date('2026-04-20T18:00:00Z'));
    await page.route('http://localhost/**', route => {
      const path = new URL(route.request().url()).pathname;
      if (['/components/ob-patient.js','/services/ob-patient.js','/style.css'].includes(path))
        return route.fulfill({path:'docs'+path});
      return route.fulfill({contentType:'text/html',body:'<link rel="stylesheet" href="/style.css"><main></main>'});
    });
    await page.goto('http://localhost/');
    const mount = () => page.evaluate(async () => {
      document.querySelector('main').replaceChildren((await import('/components/ob-patient.js')).obPanel());
    });
    await mount();
    const box = page.locator('.ob-history');
    const tap = name => box.getByRole('button',{name,exact:true}).click();
    const fill = (label,value) => box.getByLabel(label,{exact:true}).fill(value);
    const saveAndReopen = async pattern => {
      assert.match(await box.locator('output').innerText(),pattern);
      await tap('Save OB history');
      await mount();
      assert.match(await box.locator('.ob-summary').innerText(),pattern);
      assert.match(await box.locator('.ob-summary').innerText(),/G3 /);
      await tap('Edit history');
      assert.match(await box.locator('output').innerText(),pattern);
    };
    await tap('Add OB history');
    await box.getByLabel('Current pregnancy').selectOption('pregnant');
    await fill('Gravida','3');
    for (const width of [320,375,430]) {
      await page.setViewportSize({width,height:760});
      for (const name of ['LMP','U/S','EDC','IVF','Estimate']) {
        await tap(name);
        assert.equal(await box.evaluate(node => node.scrollWidth <= node.clientWidth),true,name+' '+width);
        assert.equal(await box.locator('.ob-choices button').evaluateAll(buttons => buttons.every(b => b.offsetHeight >= 44)),true);
      }
    }
    await tap('LMP');
    await fill('First day of last menstrual period','2026-01-01');
    await saveAndReopen(/15w 4d .*Oct 8, 2026 .*LMP/);
    await tap('U/S');
    await fill('Ultrasound date','2026-03-10');
    await fill('Weeks','9');
    await fill('Days','5');
    await saveAndReopen(/15w 4d .*U\/S · Report/);
    assert.match(await box.locator('output').innerText(),/agree/);
    await tap('CRL (mm)');
    await fill('Crown-rump length (10–84 mm)','20');
    await saveAndReopen(/U\/S · CRL/);
    await fill('Crown-rump length (10–84 mm)','100');
    await tap('EDC');
    await fill('Established due date (EDC / EDD)','2026-10-08');
    await saveAndReopen(/15w 4d .*Established EDC/);
    await tap('IVF');
    await box.getByLabel('IVF event').selectOption('day5');
    await fill('Transfer or retrieval date','2026-01-20');
    assert.match(await box.locator('output').innerText(),/Saving replaces/);
    await tap('Cancel');
    assert.match(await box.innerText(),/Established EDC/);
    await tap('Edit history');
    await tap('IVF');
    await box.getByLabel('IVF event').selectOption('day3');
    await fill('Transfer or retrieval date','2026-01-18');
    await saveAndReopen(/15w 4d .*IVF · Day-3 transfer/);
    await tap('Estimate');
    await fill('Weeks','23');
    assert.match(await box.innerText(),/Fundal level does not establish a due date\./,'the consult panel keeps the whole note');
    await saveAndReopen(/Estimate ≈23w 0d/);
    await tap('Fundal level');
    await box.getByLabel('Fundus at').selectOption('umbilicus');
    await saveAndReopen(/Estimate ≈20w .*umbilicus/);
    assert.doesNotMatch(await box.locator('output').innerText(),/EDC/);
    await tap('U/S');
    await fill('Ultrasound date','2026-03-10');
    await fill('LMP for comparison (optional)','2026-01-01');
    await fill('Weeks','9');
    await fill('Days','5');
    await tap('CRL (mm)');
    await fill('Crown-rump length (10–84 mm)','20');
    await tap('IVF');
    await box.getByLabel('IVF event').selectOption('day3');
    await fill('Transfer or retrieval date','2026-01-18');
    await tap('U/S');
    assert.match(await box.locator('output').innerText(),/U\/S · CRL/);
    await tap('Clear dating');
    for (const name of ['U/S','CRL (mm)','LMP','EDC','IVF','Estimate','Fundal level']) {
      await tap(name);
      assert.equal(await box.locator('.ob-dating input,.ob-dating select').evaluateAll(list => list.every(x => x.value === '')),true,name);
      assert.equal(await box.locator('output').textContent(),'');
    }
    await tap('Clear dating');
    await tap('Save OB history');
    assert.match(await box.innerText(),/dates unknown/);
    await tap('Edit history');
    await tap('U/S');
    await tap('Save OB history');
    assert.ok(await box.getByRole('alert').innerText());
    await box.getByLabel('Current pregnancy').selectOption('not-pregnant');
    await tap('Save OB history');
    assert.match(await box.innerText(),/Not currently pregnant/);
    await tap('Clear OB history');
    assert.doesNotMatch(await box.innerText(),/G3/);
  } finally { await browser.close(); }
});
