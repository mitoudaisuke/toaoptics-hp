const { readFileSync, existsSync, readdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { PNG } = require('pngjs');
const dir = process.env.QA_DIR ?? 'qa';
const read = (side, file) => readFileSync(join(dir, side, file));
const results = [];

// 同じ大きさのPNGについて、色の差に許容幅を設けず全ピクセルを比較。
function compareImages(file) {
  const a = read('reference', file);
  const b = read('local', file);
  const size = (buffer) => [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
  const [width, height] = size(a);
  const [localWidth, localHeight] = size(b);
  const result = { file, width, height, localWidth, localHeight, pixels: 0 };
  if (a.equals(b)) return result;
  if (width !== localWidth || height !== localHeight) return { ...result, pixels: null };
  const source = PNG.sync.read(a).data;
  const current = PNG.sync.read(b).data;
  let left = width,
    right = 0,
    top = height,
    bottom = 0;
  for (let i = 0; i < source.length; i += 4) {
    if (source.readUInt32LE(i) === current.readUInt32LE(i)) continue;
    result.pixels++;
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  if (result.pixels) result.region = [left, top, right, bottom];
  return result;
}

const ids = readdirSync(join(dir, 'reference'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.slice(0, -5));
for (const id of ids) {
  if (!existsSync(join(dir, 'local', id + '.json'))) continue;
  const a = JSON.parse(read('reference', id + '.json'));
  const b = JSON.parse(read('local', id + '.json'));
  const fields = ['lang', 'title', 'description', 'links', 'text', 'images', 'width', 'height'];
  const mismatch = fields.filter((key) => JSON.stringify(a[key]) !== JSON.stringify(b[key]));
  for (const state of ['', a.width <= 768 ? '-menu' : '-hover', '-bottom']) {
    const result = compareImages(id + state + '.png');
    if (!state) result.mismatch = mismatch;
    results.push(result);
    if (result.pixels !== 0 || result.mismatch?.length) console.log(JSON.stringify(result));
  }
}
writeFileSync(join(dir, 'results.json'), JSON.stringify(results, null, 2) + '\n');
const viewer = readFileSync(join(__dirname, 'review.html'), 'utf8');
writeFileSync(
  join(dir, 'index.html'),
  viewer.replace('const results = [];', 'const results = ' + JSON.stringify(results) + ';'),
);
console.log('PNG matches:', results.filter((r) => r.pixels === 0).length, '/', results.length);
console.log(
  'Content matches:',
  results.filter((r) => r.mismatch?.length === 0).length,
  '/',
  ids.length,
);
if (
  ids.length !== 33 ||
  results.length !== 99 ||
  results.some((r) => r.pixels !== 0 || r.mismatch?.length)
)
  process.exitCode = 1;
