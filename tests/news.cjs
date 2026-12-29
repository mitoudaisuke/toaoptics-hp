const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { withPreview } = require('./browser.cjs');

// 本番の原稿と成果物に触れないよう、作業用の複製だけをビルドする。
async function rehearsal() {
  fs.mkdirSync('qa', { recursive: true });
  const root = fs.mkdtempSync(path.resolve('qa/fixture-'));
  const testId = 'previewtest';
  try {
    for (const file of [
      'package.json',
      'tsconfig.json',
      'astro.config.mjs',
      'src',
      'public',
      'latest.json',
    ]) {
      fs.cpSync(file, path.join(root, file), { recursive: true });
    }
    const article = {
      date: '2099-12-31',
      category: 'event',
      en: {
        tag: 'Event',
        title: 'Temporary event for QA',
        homeTitle: 'Short QA title',
        body: 'Test entry',
      },
      ja: { tag: 'イベント', title: '検証用ニュース記事', body: '更新テスト' },
    };
    const source = path.join(root, 'src/data/news.json');
    const before = JSON.parse(fs.readFileSync(source, 'utf8'));
    fs.writeFileSync(source, JSON.stringify([...before, article]));
    execFileSync(process.execPath, [path.resolve('node_modules/astro/bin/astro.mjs'), 'build'], {
      cwd: root,
      env: { ...process.env, PUBLIC_FORMSPREE_ID: testId, ASTRO_TELEMETRY_DISABLED: '1' },
      stdio: 'inherit',
    });

    await withPreview(root, async (page) => {
      let mode = 'success';
      const submissions = [];
      // 通信はブラウザ内で完結する。想定外の外部アクセスは browser.cjs で拒否。
      await page.route('https://formspree.io/f/' + testId, async (route) => {
        const request = route.request();
        assert.equal(request.method(), 'POST');
        const data = await new Response(request.postDataBuffer(), {
          headers: { 'Content-Type': request.headers()['content-type'] },
        }).formData();
        submissions.push(data);
        if (mode === 'offline') return route.abort();
        await new Promise((resolve) => setTimeout(resolve, 500));
        return route.fulfill({
          status: mode === 'success' ? 200 : 422,
          headers: { 'access-control-allow-origin': '*' },
          json: { ok: mode === 'success' },
        });
      });
      for (const [locale, path, subject] of [
        ['en', '/', '【Toa Optics】Website Inquiry'],
        ['ja', '/jp/', '【東亜光学HP】お問い合わせ'],
      ]) {
        const item = article[locale];
        await page.goto(path);
        const cards = page.locator('.news-card');
        assert.equal(await cards.count(), 3);
        assert.equal(
          await cards.first().locator('.news-title').textContent(),
          item.homeTitle ?? item.title,
        );
        await page.goto(path + 'news.html');
        assert.equal(await page.locator('.news-item').count(), before.length + 1);
        assert.equal(await page.locator('.news-item-title').first().textContent(), item.title);
        assert.equal(await page.locator('.news-item-body').first().textContent(), item.body);
        console.log(locale, 'new article propagated to both pages');
        await page.goto(path + 'contact.html');
        assert.equal(
          await page.locator('form').getAttribute('action'),
          'https://formspree.io/f/' + testId,
        );
        const btn = page.locator('button[type=submit]');
        const success = page.locator('#form-success');
        const label = await btn.textContent();
        await page.fill('#name', 'Demo');
        await page.fill('#email', 'demo@example.org');
        await page.selectOption('#inquiry', 'demo');
        for (mode of ['error', 'offline', 'success']) {
          let dialog;
          if (mode !== 'success')
            dialog = new Promise((resolve) =>
              page.once('dialog', async (d) => {
                await d.dismiss();
                resolve(d.message());
              }),
            );
          await btn.click();
          if (mode === 'success') {
            await page.waitForSelector('button[type=submit]:disabled');
            assert.equal(await btn.textContent(), 'Sending...');
            await success.waitFor({ state: 'visible' });
            assert.equal(await page.inputValue('#name'), '');
          } else {
            assert.equal(
              await dialog,
              mode === 'offline'
                ? 'Network error. Please try again.'
                : 'Something went wrong. Please try again.',
            );
            assert(!(await success.isVisible()));
            assert.equal(await page.inputValue('#name'), 'Demo');
          }
          await page.waitForSelector('button[type=submit]:enabled');
          assert.equal(await btn.textContent(), label);
          assert.equal(submissions.at(-1).get('email'), 'demo@example.org');
          assert.deepEqual(submissions.at(-1).getAll('subject'), [subject]);
        }
        console.log(locale, 'mocked form success, HTTP failure and offline states OK');
      }
      assert.equal(submissions.length, 6);
    });
  } finally {
    fs.rmSync(root, { force: true, recursive: true });
  }
}
rehearsal().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
