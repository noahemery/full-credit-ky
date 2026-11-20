// pixels.mjs - the pixel check for the motion layer: with motion off, the page looks as it did before the layer.
// Run from the project folder:
//
//   node checks/pixels.mjs             compare the page, loaded with ?motion=off, against the baseline
//   node checks/pixels.mjs --capture   write the baseline pictures and stop
//
// The baseline is the page as it stood on main before the motion layer (commit 4311aa2). The pictures are in
// screenshots/baseline/, which git ignores. When that folder is not there, this script makes it again from git
// (`git show 4311aa2:full-credit-ky.html`), so the check can be repeated on any machine: both sets of pictures are
// then drawn by the same browser with the same fonts.
// It takes the first screen and each step at 1366 by 650, 1280 by 800, 390 by 664 and 320 by 568.
// The first screens must match pixel for pixel, apart from the top line's buttons, where Pause Motion was added.
// The steps are compared too and every difference is listed. Nothing to install: it uses checks/cdp.mjs.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..');
const PAGE_FILE = path.join(ROOT, 'full-credit-ky.html');
const BASE_COMMIT = '4311aa2';
const BASE_DIR = path.join(ROOT, 'screenshots', 'baseline');
const NOW_DIR = path.join(ROOT, 'screenshots', 'motion-off');
const SIZES = [
  { name: '1366x650', width: 1366, height: 650 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '390x664', width: 390, height: 664 },
  { name: '320x568', width: 320, height: 568 },
];
const VIEWS = ['first', 'step1', 'step2', 'step3'];

// The page's own small transitions (a step button's border takes 120ms to change) must be over before a picture is taken.
const settle = (page) => page.evaluate(() => new Promise((done) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => done(true))), 450)));

// One set of pictures: the first screen as it opens, then each step as a whole page.
// Returns, for each picture, the boxes that are allowed to differ (the top line's buttons).
async function shoot(browser, file, query, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const masks = {};
  for (const size of SIZES) {
    for (const view of VIEWS) {
      const page = await browser.newPage({ width: size.width, height: size.height });
      await page.goto(fileUrl(file) + query + (view === 'first' ? '' : '#step-' + view.slice(4)));
      await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      const name = `${view}-${size.name}`;
      await page.screenshot(path.join(outDir, name + '.png'), { fullPage: view !== 'first' });
      masks[name] = await page.evaluate(() => {
        const r = document.querySelector('.bar__nav').getBoundingClientRect();
        return { x: Math.floor(r.left) - 2, y: Math.floor(r.top) - 2, w: Math.ceil(r.width) + 4, h: Math.ceil(r.height) + 4 };
      });
      await page.close();
    }
  }
  return masks;
}

// ---- a small PNG reader: 8-bit RGB or RGBA, not interlaced, which is what Chrome writes ----
function readPng(file) {
  const buf = fs.readFileSync(file);
  let at = 8, width = 0, height = 0, type = 0;
  const data = [];
  while (at < buf.length) {
    const len = buf.readUInt32BE(at), kind = buf.toString('latin1', at + 4, at + 8), body = buf.subarray(at + 8, at + 8 + len);
    if (kind === 'IHDR') { width = body.readUInt32BE(0); height = body.readUInt32BE(4); type = body[9]; if (body[8] !== 8 || (type !== 2 && type !== 6) || body[12]) throw new Error('unexpected PNG format in ' + file); }
    else if (kind === 'IDAT') data.push(body);
    at += 12 + len;
  }
  const bpp = type === 6 ? 4 : 3, stride = width * bpp, raw = zlib.inflateSync(Buffer.concat(data)), px = Buffer.alloc(width * height * 4);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)], line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? line[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let add = 0;
      if (f === 1) add = a; else if (f === 2) add = b; else if (f === 3) add = (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); add = pa <= pb && pa <= pc ? a : (pb <= pc ? b : c); }
      line[i] = (line[i] + add) & 255;
    }
    for (let x = 0; x < width; x++) {
      px[(y * width + x) * 4] = line[x * bpp]; px[(y * width + x) * 4 + 1] = line[x * bpp + 1]; px[(y * width + x) * 4 + 2] = line[x * bpp + 2];
      px[(y * width + x) * 4 + 3] = bpp === 4 ? line[x * bpp + 3] : 255;
    }
    prev = line;
  }
  return { width, height, px };
}

// Count the pixels that differ outside the masks, and the box that holds them all.
function diff(a, b, masks) {
  if (a.width !== b.width || a.height !== b.height) return { size: `${a.width}x${a.height} against ${b.width}x${b.height}` };
  const masked = (x, y) => masks.some((m) => x >= m.x && x < m.x + m.w && y >= m.y && y < m.y + m.h);
  let count = 0, x0 = a.width, y0 = a.height, x1 = -1, y1 = -1;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 4;
    if (a.px[i] === b.px[i] && a.px[i + 1] === b.px[i + 1] && a.px[i + 2] === b.px[i + 2]) continue;
    if (masked(x, y)) continue;
    count++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return { count, box: count ? { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } : null };
}

const capture = process.argv.includes('--capture');
const browser = await launch();
let failed = 0;
try {
  const maskFile = path.join(BASE_DIR, 'masks.json');
  let baseMasks;
  if (capture || !fs.existsSync(maskFile)) {
    // The page as it stood before the motion layer, taken from git so it is the same on every machine.
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fcky-base-'));
    const baseFile = path.join(tmp, 'full-credit-ky.html');
    fs.writeFileSync(baseFile, execFileSync('git', ['show', `${BASE_COMMIT}:full-credit-ky.html`], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }));
    baseMasks = await shoot(browser, baseFile, '', BASE_DIR);
    fs.writeFileSync(maskFile, JSON.stringify(baseMasks));
    console.log(`baseline: ${SIZES.length * VIEWS.length} pictures of commit ${BASE_COMMIT} in screenshots/baseline/`);
  } else baseMasks = JSON.parse(fs.readFileSync(maskFile, 'utf8'));
  if (!capture) {
    const nowMasks = await shoot(browser, PAGE_FILE, '?motion=off', NOW_DIR);
    for (const size of SIZES) for (const view of VIEWS) {
      const name = `${view}-${size.name}`;
      const d = diff(readPng(path.join(BASE_DIR, name + '.png')), readPng(path.join(NOW_DIR, name + '.png')), [baseMasks[name], nowMasks[name]]);
      const same = !d.size && d.count === 0;
      if (!same) failed++;
      console.log((same ? 'PASS  ' : 'FAIL  ') + `pixels, ${name}: motion off matches the page before the motion layer, apart from the top line's buttons` +
        (same ? '' : '\n      ' + (d.size ? 'the pictures are different sizes: ' + d.size : `${d.count} pixels differ, inside x ${d.box.x}, y ${d.box.y}, ${d.box.w} by ${d.box.h}`)));
    }
    console.log(`\n${SIZES.length * VIEWS.length - failed} passed, ${failed} failed`);
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
