// 生成時とブラウザの再取得時で同じ表示・リンク検証を使う。
const releaseRepository = 'https://github.com/mitoudaisuke/NIRFI-RELEASE';
export const systems = [
  {
    key: 'darwin-arm64',
    label: 'macOS',
    name: 'macOS Apple Silicon',
    file: 'NIRFI-Mac-arm64.dmg',
    format: 'DMG',
    install: 'manual install',
    note: 'Unsigned and not notarized yet. Open the DMG and replace the existing app.',
  },
  {
    key: 'win32-x64',
    label: 'Windows',
    name: 'Windows x64',
    file: 'NIRFI-Windows-x64.zip',
    format: 'ZIP',
    install: 'manual extract',
    note: 'Temporary unsigned ZIP build. Extract the ZIP and run NIRFI.exe.',
  },
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function releaseView(input: unknown) {
  if (
    !isRecord(input) ||
    input.schemaVersion !== 1 ||
    input.appId !== 'com.toaoptics.nirfi' ||
    !isRecord(input.platforms) ||
    typeof input.releaseTitle !== 'string' ||
    !input.releaseTitle.trim()
  ) {
    throw new Error('Invalid NIRFI release manifest');
  }

  const platforms = input.platforms;
  const assets = systems.flatMap((system) => {
    const entry = platforms[system.key];
    if (!isRecord(entry)) throw new Error('Missing platform ' + system.key);
    if (entry.supported === false) return [];
    const { version, releaseTag, fileName, assetSizeBytes } = entry;
    const url = entry.downloadUrl || entry.directAssetUrl;
    // ダウンロード先は公式リリースの同じバージョンとファイルに限定する。
    if (
      typeof version !== 'string' ||
      !/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(version) ||
      releaseTag !== 'v' + version ||
      fileName !== system.file ||
      url !== releaseRepository + '/releases/download/' + releaseTag + '/' + system.file ||
      typeof assetSizeBytes !== 'number' ||
      !Number.isSafeInteger(assetSizeBytes) ||
      assetSizeBytes <= 0
    ) {
      throw new Error('Invalid release asset for ' + system.key);
    }
    const size = (assetSizeBytes / 1024 / 1024).toFixed(1) + ' MiB';
    return [{ ...system, version, tag: 'v' + version, size, url }];
  });
  if (!assets.length) throw new Error('NIRFI requires a supported platform');
  const first = assets[0];
  const sharedTag = assets.every((item) => item.tag === first.tag);
  return {
    assets,
    releaseUrl: releaseRepository + '/releases/tag/' + first.tag,
    fields: {
      'latest-version': assets.map((item) => item.label + ' ' + item.version).join(' / '),
      'release-title': input.releaseTitle,
      'release-tag': sharedTag
        ? first.tag
        : assets.map((item) => item.label + ': ' + item.tag).join(' / '),
      'release-heading': sharedTag ? 'NIRFI ' + first.version : 'NIRFI platform releases',
      'asset-list': assets.map((item) => item.file).join('; '),
      'file-size-list': assets.map((item) => item.label + ': ' + item.size).join(' / '),
      'file-size-detail': assets.map((item) => item.file + ': ' + item.size).join('; '),
    },
  };
}
