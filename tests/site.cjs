const assert = require('node:assert/strict');
const { withPreview } = require('./browser.cjs');
const entries = require('../src/data/news.json');
const pages = ['index', 'nirfi', 'about', 'news', 'contact'];

async function testRoutes(page, baseURL, prefix, lang) {
  const ids = new Map();
  const links = new Set();
  for (const name of pages) {
    const path = prefix + name + '.html';
    const res = await page.goto(path);
    assert.equal(res.status(), 200, path);
    await page.waitForFunction(() => document.fonts.status === 'loaded');
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(
      await page.locator('.nav-links [aria-current=page]').getAttribute('href'),
      name + '.html',
    );
    assert(await page.locator('meta[name=description]').getAttribute('content'));
    assert.equal(await page.locator('link[rel=icon]').getAttribute('href'), '/images/logo.png');
    ids.set(path, await page.locator('[id]').evaluateAll((els) => els.map((e) => e.id)));
    for (const url of await page.locator('a').evaluateAll((els) => els.map((el) => el.href)))
      links.add(url);
    for (const width of [390, 479, 480, 481, 767, 768, 769, 1023, 1024, 1025, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      const sizes = await page.evaluate(() => {
        const cols = (sel) =>
          document.querySelector(sel)
            ? getComputedStyle(document.querySelector(sel)).gridTemplateColumns.split(' ').length
            : 0;
        return {
          menu: !!document.querySelector('.hamburger').offsetWidth,
          overflow: document.documentElement.scrollWidth - innerWidth,
          grid: cols('.features-grid'),
          gallery: cols('.gallery-grid'),
          form: cols('.form-row'),
        };
      });
      assert.equal(sizes.menu, width <= 768, path + ' @ ' + width);
      assert.equal(sizes.overflow, 0, path + ' @ ' + width);
      if (sizes.grid) assert.equal(sizes.grid, width <= 480 ? 1 : width <= 1024 ? 2 : 4);
      if (sizes.gallery) assert.equal(sizes.gallery, width <= 480 ? 1 : width <= 768 ? 2 : 3);
      if (sizes.form) assert.equal(sizes.form, width <= 768 ? 1 : 2);
    }
    if (name === 'news') {
      assert.equal(await page.locator('.news-item').count(), entries.length);
    }
  }
  for (const link of links) {
    const url = new URL(link);
    if (url.origin !== baseURL) {
      assert.equal(url.href, 'https://toaoptics.com/');
      continue;
    }
    if (url.pathname === (lang === 'ja' ? '/index.html' : '/jp/index.html')) continue;
    assert(ids.has(url.pathname), url.href);
    if (url.hash) assert(ids.get(url.pathname).includes(url.hash.slice(1)), url.href);
  }
  console.log(lang, pages.length + ' pages, ' + links.size + ' unique links, 11 widths');
}
async function interactions(page, baseURL, prefix, lang) {
  await page.goto(prefix);
  await page.locator('.hero-buttons a').first().click();
  await page.waitForURL(baseURL + prefix + 'nirfi.html');
  await page.locator('a[href="#specs"]').first().click();
  await page.waitForFunction(
    () => Math.abs(document.getElementById('specs').getBoundingClientRect().top) < 2,
  );
  assert.equal(new URL(page.url()).hash, '#specs');
  assert.equal(await page.locator('tbody tr').count(), 11);
  assert(await page.locator('.nav.scrolled').isVisible());
  await page.locator('.footer a[href="#applications"]').click();
  await page.waitForFunction(
    () => Math.abs(document.getElementById('applications').getBoundingClientRect().top) < 2,
  );
  assert.equal(new URL(page.url()).hash, '#applications');
  assert.equal(await page.locator('.app-card').count(), 6);
  await page.locator('footer a[hreflang]').click();
  await page.waitForURL(baseURL + (lang === 'ja' ? '/index.html' : '/jp/index.html'));
  assert.notEqual(await page.locator('html').getAttribute('lang'), lang);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(prefix);
  const toggle = page.locator('.hamburger');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert(!(await page.locator('.mobile-menu').isVisible()));
  await toggle.click();
  await page.locator('.mobile-menu .btn').click();
  await page.waitForURL(baseURL + prefix + 'contact.html');
  const form = page.locator('#contact-form');
  assert(!(await form.evaluate((el) => el.checkValidity())));
  await page.locator('#name').fill('QA');
  await page.locator('#email').fill('invalid');
  assert(!(await form.evaluate((el) => el.checkValidity())));
  await page.locator('#email').fill('demo@example.org');
  assert(await form.evaluate((el) => el.checkValidity()));
  if (!(await form.getAttribute('action'))) {
    await page.locator('button[type=submit]').click();
    await page.locator('.form-error').waitFor({ state: 'visible' });
    assert(!(await page.locator('#form-success').isVisible()));
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  console.log(
    lang,
    'language switch, anchors, sticky navigation, mobile menu and form validation OK',
  );
}
withPreview('.', async (page, baseURL) => {
  for (const [prefix, lang] of [
    ['/', 'en'],
    ['/jp/', 'ja'],
  ]) {
    await testRoutes(page, baseURL, prefix, lang);
    await interactions(page, baseURL, prefix, lang);
  }
}).catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
