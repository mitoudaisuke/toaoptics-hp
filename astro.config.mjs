import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://toaoptics.com',
  output: 'static',
  build: { format: 'preserve' },
  // 半透明の色が8桁のHEX値に丸められるのを避ける。
  vite: { build: { cssMinify: false } },
  devToolbar: { enabled: false },
});
