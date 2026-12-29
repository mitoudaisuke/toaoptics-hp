const fs = require('node:fs');
const { chromium } = require('playwright');
const { join } = require('node:path');
const assert = require('node:assert/strict');

const root = process.env.QA_DIR ?? 'qa';
const reference = process.argv[2] === 'reference';
const origin = reference
  ? 'https://toaoptics.com'
  : (process.env.LOCAL_URL ?? 'http://127.0.0.1:4321');
const out = join(root, reference ? 'reference' : 'local');
const viewports = [
  [1440, 900],
  [768, 1024],
  [390, 844],
];
const routes = ['index', 'nirfi', 'about', 'news', 'contact'];
fs.mkdirSync(out, { recursive: true });

async function capture(context, width, height, route, jp) {
  const path = (jp ? '/jp/' : '/') + route + '.html';
  const id = [jp ? 'ja' : 'en', route, width].join('-');
  const page = await context.newPage();
  await page.setViewportSize({ width, height });
  const issues = [];
  page.on('pageerror', (err) => issues.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(msg.text());
  });
  page.on('response', (res) => {
    if (res.status() >= 400) issues.push(res.status() + ' ' + res.url());
  });
  page.on('requestfailed', (req) => issues.push(req.url() + ' ' + req.failure().errorText));
  const shot = async (suffix = '', fullPage = false) =>
    page.screenshot({
      path: join(out, id + suffix + '.png'),
      fullPage,
      animations: 'disabled',
      caret: 'hide',
    });
  try {
    const res = await page.goto(origin + path, { waitUntil: 'load', timeout: 45000 });
    assert.equal(res.status(), 200);
    await page.locator('h1').waitFor({ state: 'visible' });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.waitForTimeout(1080);
    const info = await page.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      description: document.querySelector('meta[name=description]')?.content,
      links: Array.from(document.links, (a) => [a.getAttribute('href'), a.textContent.trim()]),
      text: document.body.innerText.replace(/\s+/g, ' ').trim(),
      images: [...document.images].map((i) => [new URL(i.src).pathname, i.alt]),
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      fonts: Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family),
    }));
    if (width <= 768) {
      const toggle = page.locator('.hamburger');
      await toggle.click();
      await page.waitForTimeout(380);
      assert(await page.locator('.mobile-menu').isVisible());
      await shot('-menu');
      await toggle.click();
      assert(!(await page.locator('.mobile-menu').isVisible()));
    } else {
      await page
        .locator('.nav-links a')
        .nth(route === 'nirfi' ? 2 : 1)
        .hover();
      await page.waitForTimeout(380);
      await shot('-hover');
    }
    await page.mouse.move(1, 1);
    // 各セクションを画面内に入れ、IntersectionObserver と遅延画像を両方動かす。
    for (let y = 0; y < info.height; y += Math.floor(height * 0.58)) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      await page.evaluate(
        () =>
          new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
      );
    }
    await page.evaluate(async () => {
      await Promise.all([...document.images].map((img) => img.decode()));
      await document.fonts.ready;
    });
    if (await page.locator('.fade-up:not(.visible)').count()) {
      for (const el of await page.locator('.fade-up:not(.visible)').all()) {
        await el.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'center' }));
        await page.evaluate(
          () =>
            new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
        );
      }
      await page.evaluate(() =>
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
      );
    }
    await page.waitForTimeout(1080);
    await shot('-bottom');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);
    info.height = await page.evaluate(() => document.documentElement.scrollHeight);
    info.hidden = await page.locator('.fade-up:not(.visible)').count();
    info.issues = issues;
    await shot('', true);
    fs.writeFileSync(join(out, id + '.json'), JSON.stringify(info, null, 2));
    console.log(
      id,
      info.height,
      'hidden:',
      info.hidden,
      'overflow:',
      info.width - width,
      issues.join(', '),
    );
    if (
      info.hidden ||
      (!reference && info.width > width) ||
      !info.fonts.includes('Inter') ||
      (!reference && issues.length)
    )
      process.exitCode = 1;
  } finally {
    await page.close();
  }
}
async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const context = await browser.newContext({ deviceScaleFactor: 1, locale: 'en-US' });
    console.log('Chromium', browser.version(), origin);
    const tasks = [];
    for (const [w, h] of viewports)
      for (const jp of [false, true])
        for (const route of jp ? routes : [...routes, 'software']) {
          if (
            !process.env.ONLY ||
            (jp ? 'ja-' : 'en-').concat(route, '-', w).match(process.env.ONLY)
          )
            tasks.push([w, h, route, jp]);
        }
    // 異なる幅のタブを同時に描画すると、Chromium が全体画像の一部を重複して記録することがある。
    for (const task of tasks) {
      try {
        await capture(context, ...task);
      } catch (error) {
        console.error(task, error);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
