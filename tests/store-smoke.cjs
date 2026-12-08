// Run against the local static server; see README.md.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:8765';
const output = process.env.SCREENSHOT_DIR;
(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  async function go(path) { await page.goto(base + '/' + path); }
  async function cart() { return page.evaluate(() => JSON.parse(sessionStorage.getItem('fiu-poz') || '{}')); }
  async function waitCart() { await page.waitForFunction(() => !document.body.classList.contains('koszyk-zajety')); }
  async function count() { return Object.values(await cart()).reduce((a, b) => a + b, 0); }
  async function money(selector) { return Number((await page.locator(selector).innerText()).replace(/[^\d,]/g, '').replace(',', '.')); }
  await go('koszyk.html');
  assert.equal(await count(), 0, 'Empty cart stays empty');
  assert.equal(await page.locator('#koszyk-propozycje').isVisible(), false);
  await page.locator('a[href="zamowienie.html"]').dispatchEvent('click');
  assert.match(page.url(), /koszyk.html$/);
  const input = page.getByRole('combobox', {name:'Szukaj produktu'});
  await input.fill('reczniki');
  assert.ok(await page.locator('.szukaj-wynik').count() > 0, 'Polish accents optional');
  await input.press('ArrowDown');
  assert.equal(await input.getAttribute('aria-activedescendant'), 'szukaj-opcja-0');
  await input.press('Escape');
  assert.equal(await page.locator('.szukaj-panel').isVisible(), false);
  await input.fill('nieistniejacy-produkt-xyz');
  assert.equal(await page.locator('.szukaj-wynik').count(), 0);
  await input.fill('szampon biovax');
  await input.press('Enter');
  await page.waitForURL(/kategoria/);
  assert.ok(await page.locator('[data-produkty="kategoria"] .karta').count() > 0, 'Same token matching on results page');
  await page.getByRole('combobox', {name:'Szukaj produktu'}).fill('szampon biovax');
  await page.getByRole('combobox', {name:'Szukaj produktu'}).press('ArrowDown');
  await page.getByRole('combobox', {name:'Szukaj produktu'}).press('Enter');
  await page.waitForURL(/produkt/);
  const add = page.locator('.kup [data-do-koszyka]');
  const id = await add.getAttribute('data-do-koszyka');
  await add.click();
  assert.equal(await add.isDisabled(), true);
  assert.equal(await page.locator('.koszyk-status').isVisible(), true);
  await add.dispatchEvent('click');
  await page.locator('.naglowek a[href="koszyk.html"]').dispatchEvent('click');
  assert.match(page.url(), /produkt/);
  await waitCart();
  assert.equal((await cart())[id], 1, 'Rapid clicks add exactly once');
  assert.equal(await add.isDisabled(), false);
  await go('koszyk.html');
  assert.equal(await page.locator('#koszyk-upsell').isVisible(), true);
  assert.equal(await page.locator('#koszyk-cross .karta').count(), 4);
  assert.equal(await page.locator('#koszyk-cross [data-do-koszyka="' + id + '"]').count(), 0, 'No cart items in cross-sell');
  if (output) await page.screenshot({path: output + '/cart-desktop.png', fullPage:true});
  const before = await money('.suma-razem');
  const basePrice = await page.evaluate(id => Number(window.FIU_PRODUKTY.find(p => p.id === id).cena.replace(' zł', '').replace(',', '.')), id);
  await page.locator('#koszyk-upsell [data-do-koszyka="' + id + '"]').click();
  await waitCart();
  assert.equal((await cart())[id], 2);
  assert.equal(await money('.suma-razem'), Number((Math.round(basePrice * 95) / 100 * 2 + 10.49).toFixed(2)), 'Quantity discount and shipping');
  assert.ok(await money('.suma-razem') > before);
  await page.locator('.pozycja input').fill('3');
  await page.locator('.pozycja input').press('Tab');
  assert.equal((await cart())[id], 3);
  assert.equal(await page.locator('#koszyk-upsell').isVisible(), false, 'Highest discount removes upsell');
  const deliveryId = await page.locator('#koszyk-domknij [data-do-koszyka]').getAttribute('data-do-koszyka');
  await page.locator('#koszyk-domknij [data-do-koszyka]').click();
  await waitCart();
  assert.equal((await cart())[deliveryId], 1);
  assert.equal(await page.locator('.koszt-dostawy').innerText(), 'Darmowa');
  assert.equal(await page.locator('#koszyk-domknij').isVisible(), false);
  await page.reload();
  assert.equal(await count(), 4, 'Cart persists on reload');
  await page.locator('[data-usun="' + deliveryId + '"]').click();
  assert.equal(await page.locator('.koszt-dostawy').innerText(), '10,49 zł');
  await page.locator('.pozycja input').fill('1');
  await page.locator('.pozycja input').press('Tab');
  const cross = page.locator('#koszyk-cross [data-do-koszyka]').first();
  const crossId = await cross.getAttribute('data-do-koszyka');
  await cross.click();await waitCart();
  assert.equal((await cart())[crossId], 1);
  assert.equal(await page.locator('#koszyk-cross [data-do-koszyka="' + crossId + '"]').count(), 0);
  // Counter must be derived from current quantities after manual edits/removal/addition.
  assert.equal(Number(await page.locator('#licznik').innerText()), await count());
  for (const width of [390, 320]) {
    await page.setViewportSize({width, height:844});
    await page.evaluate(() => scrollTo(0,0));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'No horizontal overflow at ' + width);
    if (output && width === 390) await page.screenshot({path:output + '/cart-mobile.png',fullPage:true});
    await page.getByRole('combobox', {name:'Szukaj produktu'}).fill('krem');
    assert.equal(await page.locator('.szukaj-panel').isVisible(), true);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if (output && width === 390) await page.screenshot({path:output + '/search-mobile.png'});
    await page.getByRole('combobox', {name:'Szukaj produktu'}).press('Escape');
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  const mobileAdd=page.locator('#koszyk-cross [data-do-koszyka]').first();
  await mobileAdd.click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Animation fits 320 px');
  assert.equal(await page.locator('.koszyk-status .spinner').evaluate(el=>getComputedStyle(el).animationName), 'none');
  await waitCart();
  await go('zamowienie.html');
  assert.equal(Number(await page.locator('#licznik').innerText()), await count());
  await go('koszyk.html');
  while (await page.locator('[data-usun]').count()) await page.locator('[data-usun]').first().click();
  assert.equal(await count(), 0);
  assert.equal(await page.locator('#koszyk-propozycje').isVisible(), false);
  await page.reload();assert.equal(await count(), 0);
  await go('index.html');
  await page.locator('[data-do-koszyka]').first().click();await waitCart();
  assert.equal(await count(), 1, 'Home page add');
  // Product quantity and sticky CTA share one quantity; related cards use their own.
  await go('produkt.html?id=17807463298');
  await page.locator('.kup .ilosc input').fill('3');
  const beforeSticky = (await cart())['17807463298'] || 0;
  await page.locator('.przypiety [data-do-koszyka]').dispatchEvent('click');await waitCart();
  assert.equal((await cart())['17807463298'], beforeSticky + 3);
  const related=page.locator('[data-produkty="podobne"] [data-do-koszyka]').first();
  const relatedId=await related.getAttribute('data-do-koszyka');
  const beforeRelated=(await cart())[relatedId]||0;
  await related.click();await waitCart();
  assert.equal((await cart())[relatedId],beforeRelated+1);
  // Storage failure must restore controls and preserve the previous cart.
  const beforeFailure=await cart();
  await page.evaluate(()=>{window.originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='fiu-poz')throw new Error('test quota');return window.originalSetItem.call(this,key,value)}});
  await page.locator('.kup [data-do-koszyka]').click();
  assert.equal(await page.locator('.kup [data-do-koszyka]').isDisabled(),false);
  assert.deepEqual(await cart(),beforeFailure);
  assert.match(await page.locator('.toast').innerText(),/Nie udało się/);
  await page.evaluate(()=>{Storage.prototype.setItem=window.originalSetItem});
  // A promotional product has no additional quantity discount offer.
  await page.evaluate(()=>sessionStorage.setItem('fiu-poz',JSON.stringify({'19043716590':1})));
  await go('koszyk.html');
  assert.equal(await page.locator('#koszyk-upsell').isVisible(),false);
  await page.getByRole('combobox', {name:'Szukaj produktu'}).fill('krem');
  await page.mouse.click(4, 300); // Outside the panel, including on narrow screens.
  assert.equal(await page.locator('.szukaj-panel').isVisible(),false);
  await page.getByRole('combobox', {name:'Szukaj produktu'}).fill('krem');
  await page.locator('.szukaj-wynik').first().click();await page.waitForURL(/produkt/);
  assert.deepEqual(errors, [], 'No browser JS errors');
  console.log('PASS: autocomplete, keyboard, rapid-click lock, quantity discounts, shipping, cross-sell, persistence, empty cart, checkout, mobile and reduced motion.');
  await browser.close();
})().catch(err => { console.error(err); process.exit(1); });
