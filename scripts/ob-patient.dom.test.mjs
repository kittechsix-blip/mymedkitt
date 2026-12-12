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
