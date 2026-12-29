const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { withPreview } = require('./browser.cjs');
const current = require('../latest.json');
const keys = ['darwin-arm64', 'win32-x64'];
const repo = 'https://github.com/mitoudaisuke/NIRFI-RELEASE';
const read = (file) => fs.readFileSync(file, 'utf8');

// 架空の更新は一時コピーで実行し、本物のGitHub APIやダウンロード先には接続しない。
function simulateUpdate() {
  fs.mkdirSync('qa', { recursive: true });
  const root = fs.mkdtempSync(path.resolve('qa/updates-'));
  const nextVersion = '0.0.99-test';
  const release = {
    tag_name: 'v' + nextVersion,
    name: 'NIRFI test only',
    html_url: repo + '/releases/tag/v' + nextVersion,
    assets: keys.map((id, i) => {
      const name = current.platforms[id].fileName;
      return {
        name,
        size: 1024 * 1024 * (10 + i),
        browser_download_url: repo + '/releases/download/v' + nextVersion + '/' + name,
      };
    }),
  };
  try {
    fs.mkdirSync(path.join(root, 'tools'));
    const updater = 'tools/update-latest-json.mjs';
    fs.copyFileSync(updater, path.join(root, updater));
    for (const input of ['software.html', 'dist/software.html']) {
      fs.copyFileSync(input, path.join(root, 'software.html'));
      fs.copyFileSync('latest.json', path.join(root, 'latest.json'));
      const mock =
        'globalThis.fetch = async () => Response.json(' +
        JSON.stringify(release) +
        '); await import("./tools/update-latest-json.mjs");';
      execFileSync(process.execPath, ['--input-type=module', '--eval', mock], {
        cwd: root,
        env: { NIRFI_RELEASE_VERSION: nextVersion },
      });
      const html = read(path.join(root, 'software.html'));
      for (const asset of release.assets) assert(html.includes(asset.browser_download_url), input);
      assert(html.includes('Version ' + nextVersion + ' &middot; DMG'));
      assert(html.includes('Version ' + nextVersion + ' &middot; ZIP'));
      assert(html.includes('NIRFI ' + nextVersion));
    }
    return JSON.parse(read(path.join(root, 'latest.json')));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function validateOutput() {
  assert.equal(read('dist/latest.json'), read('latest.json'));
  const html = read('dist/software.html');
  assert(html.includes('id="nirfi-release-notes"'));
  assert(html.includes(current.releaseTitle));
  for (const id of keys) {
    const item = current.platforms[id];
    assert(html.includes('href="' + item.downloadUrl + '"'));
    assert(html.includes(item.assetSizeDisplay));
    assert(html.includes(item.fileName));
  }
  assert.equal(read('dist/.htaccess'), read('public/.htaccess'));
}

async function checkRelease(page, expected) {
  const info = page.locator('[data-nirfi-release-title]').first();
  await page.waitForFunction(
    (title) => document.querySelector('[data-nirfi-release-title]')?.textContent === title,
    expected.releaseTitle,
  );
  assert.equal(await info.innerText(), expected.releaseTitle);
  assert.equal(await page.locator('[data-nirfi-download]').count(), 2);
  for (const id of keys) {
    const item = expected.platforms[id];
    const link = page.locator('[data-nirfi-download="' + id + '"]');
    assert.equal(await link.getAttribute('href'), item.downloadUrl);
    assert((await link.textContent()).includes(item.fileName));
    assert(
      (await link.locator('..').locator('.platform-meta').textContent()).includes(item.version),
    );
    assert(
      (await page.locator('[data-nirfi-file-size-detail]').textContent()).includes(
        item.assetSizeDisplay,
      ),
    );
  }
}

async function test(page, baseURL) {
  validateOutput();
  const next = simulateUpdate();
  await page.goto('/software.html');
  await page.waitForLoadState('networkidle');
  await checkRelease(page, current);
  assert.equal(await page.locator('.nav-links a[aria-current="page"]').textContent(), 'Software');
  assert.equal(
    await page.locator('[data-nirfi-release-link]').getAttribute('href'),
    current.platforms[keys[0]].releasePageUrl,
  );
  const json = await page.evaluate(async () => {
    const r = await fetch('/latest.json');
    return { type: r.headers.get('content-type'), body: await r.json() };
  });
  assert.match(json.type, /application\/json/);
  assert.deepEqual(json.body, current);

  for (const width of [
    320, 360, 375, 390, 414, 480, 600, 768, 769, 860, 1024, 1120, 1121, 1280, 1440,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const state = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      fits: [...document.querySelectorAll('[data-nirfi-download]')].every(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 &&
          el.scrollHeight <= el.clientHeight + 1 &&
          el.getBoundingClientRect().right <= innerWidth + 1 &&
          el.getBoundingClientRect().left >= 0,
      ),
    }));
    assert.equal(state.overflow, 0, 'horizontal overflow @ ' + width);
    assert(state.fits, 'cropped download text @ ' + width);
  }

  // URLを検証しつつ、テストではブラウザ内で数バイトの代替応答を返す。
  for (const id of keys) {
    const item = current.platforms[id];
    await page.route(
      item.downloadUrl,
      (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/octet-stream',
          headers: { 'content-disposition': 'attachment; filename="' + item.fileName + '"' },
          body: 'QA',
        }),
      { times: 1 },
    );
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 10000 }),
      page.locator('[data-nirfi-download="' + id + '"]').click(),
    ]);
    assert.equal(download.suggestedFilename(), item.fileName);
    assert.equal(await download.failure(), null);
  }
  await page.locator('footer a[href="#nirfi-release-notes"]').click();
  await page.waitForURL(baseURL + '/software.html#nirfi-release-notes');
  await page.waitForFunction(
    () => Math.abs(document.getElementById('nirfi-release-notes').getBoundingClientRect().top) < 2,
  );
  await page.goto('/software.html#nirfi-release-notes');
  assert.equal(await page.locator('#nirfi-release-notes tbody tr').count(), 10);
  console.log('Software: static HTML, JSON, 15 widths, release notes and both download buttons OK');

  await page.route('**/latest.json', (route) => route.fulfill({ json: next }), { times: 1 });
  await page.goto('/software.html');
  await checkRelease(page, next);
  const mixed = structuredClone(next);
  mixed.platforms[keys[0]] = current.platforms[keys[0]];
  await page.route('**/latest.json', (route) => route.fulfill({ json: mixed }), { times: 1 });
  await page.reload();
  await checkRelease(page, mixed);
  assert.equal(
    await page.locator('[data-nirfi-release-heading]').innerText(),
    'NIRFI platform releases',
  );
  const invalid = structuredClone(next);
  invalid.platforms[keys[0]].downloadUrl = 'https://example.invalid/untrusted.dmg';
  for (const reply of [
    (route) => route.abort(),
    (route) => route.fulfill({ json: invalid }),
    (route) => route.fulfill({ body: 'invalid JSON' }),
  ]) {
    await page.route('**/latest.json', reply, { times: 1 });
    await page.reload({ waitUntil: 'networkidle' });
    await checkRelease(page, current);
  }
  console.log(
    'Software: existing release updater, mixed versions, offline and invalid metadata OK',
  );
}
withPreview('.', test).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
