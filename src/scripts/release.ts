import { releaseView } from '../data/release';

async function refreshRelease() {
  try {
    const response = await fetch('/latest.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const { fields, assets, releaseUrl } = releaseView(await response.json());
    for (const [key, text] of Object.entries(fields)) {
      document.querySelectorAll('[data-nirfi-' + key + ']').forEach((node) => {
        node.textContent = text;
      });
    }
    const releaseLink = document.querySelector<HTMLAnchorElement>('[data-nirfi-release-link]');
    if (releaseLink) releaseLink.href = releaseUrl;
    document.querySelectorAll<HTMLAnchorElement>('[data-nirfi-download]').forEach((link) => {
      const card = link.closest<HTMLElement>('.platform-download-card');
      if (!card) return;
      const asset = assets.find((item) => item.key === link.dataset.nirfiDownload);
      card.hidden = !asset;
      if (!asset) return;
      link.href = asset.url;
      const meta = card.querySelector('.platform-meta');
      if (meta)
        meta.textContent = ['Version ' + asset.version, asset.format, asset.install].join(' · ');
    });
  } catch {
    // 通信断・JSONの不備がある場合は、ビルド時に検証したリンクをそのまま使う。
  }
}

void refreshRelease();
