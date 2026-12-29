const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');

// 自分専用のローカルプレビューを使う。外部サービスは許可せず、送信はすべて模擬する。
async function withPreview(root, test) {
  const { preview } = await import('astro');
  const server = await preview({
    root: resolve(root),
    logLevel: 'silent',
    server: { host: '127.0.0.1', port: 0 },
  });
  const baseURL = 'http://127.0.0.1:' + server.port;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 1440, height: 900 },
      serviceWorkers: 'block',
    });
    const errors = [];
    await context.route('**/*', (route) => {
      const request = route.request();
      if (new URL(request.url()).origin !== baseURL || request.method() !== 'GET') {
        errors.push('unexpected request ' + request.url());
        return route.abort();
      }
      return route.continue();
    });
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (res) => {
      if (res.status() >= 400 && res.url().startsWith(baseURL)) errors.push(res.url());
    });
    await test(page, baseURL);
    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    await server.stop();
  }
}
module.exports = { withPreview };
