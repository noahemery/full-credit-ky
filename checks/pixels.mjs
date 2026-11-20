// pixels.mjs - the pixel check for the motion layer: with motion off, the page looks as it did before the layer.
// Run from the project folder:
//
//   node checks/pixels.mjs             compare the page, loaded with ?motion=off, against the baseline
//   node checks/pixels.mjs --capture   write the baseline pictures and stop
//
// The baseline is the page as it stood on main before the motion layer (commit 4311aa2). The pictures are in
// screenshots/baseline/, which git ignores. When that folder is not there, this script makes it again from git
// (`git show 4311aa2:full-credit-ky.html`), so the check can be repeated on any machine with the full history:
// both sets of pictures are then drawn by the same browser with the same fonts. It is not part of verify.mjs,
// because a shallow checkout, as on GitHub, does not have that commit.
//
// It takes the first screen and each step, as a whole page, at 1366 by 650, 1280 by 800, 390 by 664 and 320 by 568.
//
//   First screens must match pixel for pixel, apart from the top line's buttons, where Pause Motion was added.
//   Step 3 must match pixel for pixel down to the footer's row of links, where the motion control was added.
//   Step 1 must match down to the row that now holds the pencil tally. Below it the card is one line taller.
//   Step 2 must match pixel for pixel down to the new Play The Years block. The block itself is new, so it has nothing
//   to be compared with. Below it the page is drawn lower by the block's height, which puts the same words on other
//   sub-pixels, so there the pieces are compared by place and size: each the same height, each lower by that much.
//
// Every other difference is listed with the box that holds it. Nothing to install: it uses checks/cdp.mjs.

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

// One set of pictures: the first screen as it opens, then each step as a whole page. With each picture come the
// places the comparison needs: the top line's buttons, the footer's row of links, and the edges of the new block.
async function shoot(browser, file, query, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const marks = {};
  for (const size of SIZES) {
    for (const view of VIEWS) {
      // A phone has no scrollbar taking room, and a laptop's is hidden, so a longer footer cannot change the picture above it.
      const page = await browser.newPage({ width: size.width, height: size.height, mobile: size.width < 700 });
      await page._send('Emulation.setScrollbarsHidden', { hidden: true });
      await page.goto(fileUrl(file) + query + (view === 'first' ? '' : '#step-' + view.slice(4)));
      await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      const name = `${view}-${size.name}`;
      await page.screenshot(path.join(outDir, name + '.png'), { fullPage: view !== 'first' });
      marks[name] = await page.evaluate(() => {
        const top = (el) => (el && el.getClientRects().length ? Math.floor(el.getBoundingClientRect().top + window.scrollY) : null), q = (s) => document.querySelector(s);
        const r = q('.bar__nav').getBoundingClientRect();
        return { nav: { x: Math.floor(r.left) - 2, y: Math.floor(r.top) - 2, w: Math.ceil(r.width) + 4, h: Math.ceil(r.height) + 4 }, foot: top(q('.foot__links')),
          gives: q('.even__gives') && q('.even__gives').getClientRects().length ? Math.ceil(q('.even__gives').getBoundingClientRect().bottom + window.scrollY) : null, all: top(q('#even-all')),
          // Step 1: the tally under the years of service is new. The row it is in starts here, and these are the card it is in and the chart after it.
          tallyRow: q('#s1-formula .facts > div') && q('#s1-formula .facts > div').getClientRects().length ? top(q('#s1-formula .facts > div')) : null, hasTally: !!q('#s1-formula .tally'),
          card: ['#s1-formula', '#c2'].map((s) => { const el = q(s); if (!el || !el.getClientRects().length) return null; const b = el.getBoundingClientRect(); return [Math.round((b.top + window.scrollY) * 10) / 10, Math.round(b.height * 10) / 10]; }),
          // The pieces of Step 2 under the comparison card, each as top and height, to see that only their distance from the top changed.
          under: ['#even-all', '#s2-main', '#c3', '#s2-plans', '.plan', '#s2-account', '#s2-rules', '.pager'].map((s) => [...document.querySelectorAll(s)].filter((el) => el.getClientRects().length).map((el) => { const b = el.getBoundingClientRect(); return [Math.round((b.top + window.scrollY) * 10) / 10, Math.round(b.height * 10) / 10]; })) };
      });
      await page.close();
    }
  }
  return marks;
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

// Compare rows [fromA, fromA + rows) of picture a with rows [fromB, fromB + rows) of picture b. Pixels inside a mask
// (given in a's rows) are skipped. Returns how many differ and the box, in a's rows, that holds them all.
function diffRows(a, b, fromA, fromB, rows, masks) {
  if (a.width !== b.width) return { count: -1, why: `the pictures are ${a.width} and ${b.width} wide` };
  rows = Math.max(0, Math.min(rows, a.height - fromA, b.height - fromB));
  const masked = (x, y) => masks.some((m) => x >= m.x && x < m.x + m.w && y >= m.y && y < m.y + m.h);
  let count = 0, x0 = a.width, y0 = a.height, x1 = -1, y1 = -1;
  const bands = [];   // the stretches of rows that hold a difference, as [first row, last row, left, right, pixels]
  for (let r = 0; r < rows; r++) for (let x = 0; x < a.width; x++) {
    const i = ((fromA + r) * a.width + x) * 4, j = ((fromB + r) * b.width + x) * 4;
    if (a.px[i] === b.px[j] && a.px[i + 1] === b.px[j + 1] && a.px[i + 2] === b.px[j + 2]) continue;
    if (masked(x, fromA + r)) continue;
    count++; x0 = Math.min(x0, x); y0 = Math.min(y0, fromA + r); x1 = Math.max(x1, x); y1 = Math.max(y1, fromA + r);
    const last = bands[bands.length - 1];
    if (last && fromA + r - last[1] <= 12) { last[1] = fromA + r; last[2] = Math.min(last[2], x); last[3] = Math.max(last[3], x); last[4]++; } else bands.push([fromA + r, fromA + r, x, x, 1]);
  }
  return { count, rows, box: count ? `x ${x0}, y ${y0}, ${x1 - x0 + 1} by ${y1 - y0 + 1}` : '', bands };
}

const capture = process.argv.includes('--capture');
const browser = await launch();
let failed = 0, passed = 0;
const report = (ok, text, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS  ' : 'FAIL  ') + text + (detail ? '\n      ' + detail.split('\n').join('\n      ') : '')); };
try {
  const markFile = path.join(BASE_DIR, 'marks.json');
  let base;
  if (capture || !fs.existsSync(markFile)) {
    // The page as it stood before the motion layer, taken from git so it is the same on every machine.
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fcky-base-'));
    const baseFile = path.join(tmp, 'full-credit-ky.html');
    fs.writeFileSync(baseFile, execFileSync('git', ['show', `${BASE_COMMIT}:full-credit-ky.html`], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }));
    base = await shoot(browser, baseFile, '', BASE_DIR);
    fs.writeFileSync(markFile, JSON.stringify(base));
    console.log(`baseline: ${SIZES.length * VIEWS.length} pictures of commit ${BASE_COMMIT} in screenshots/baseline/`);
  } else base = JSON.parse(fs.readFileSync(markFile, 'utf8'));
  if (!capture) {
    const now = await shoot(browser, PAGE_FILE, '?motion=off', NOW_DIR);
    for (const size of SIZES) for (const view of VIEWS) {
      const name = `${view}-${size.name}`, a = readPng(path.join(BASE_DIR, name + '.png')), b = readPng(path.join(NOW_DIR, name + '.png')), m = base[name], n = now[name], navs = [m.nav, n.nav];
      if (view === 'first') {
        const d = diffRows(a, b, 0, 0, Math.min(a.height, b.height), navs);
        report(d.count === 0 && a.height === b.height, `pixels, first screen at ${size.name}: with motion off it matches main pixel for pixel, apart from the top line's buttons`,
          d.count > 0 ? `${d.count} pixels differ, inside ${d.box}` : (d.count < 0 ? d.why : (a.height !== b.height ? `heights ${a.height} and ${b.height}` : '')));
      } else if (view === 'step1' && n.hasTally && n.tallyRow !== null) {
        // Step 1: the same pixels down to the row that now holds the tally. The tally adds a line to that card, and the chart after it is that much lower.
        const d = diffRows(a, b, 0, 0, Math.min(m.tallyRow, n.tallyRow), navs), grew = Math.round((n.card[0][1] - m.card[0][1]) * 10) / 10, moved = Math.round((n.card[1][0] - m.card[1][0]) * 10) / 10;
        report(d.count === 0 && m.tallyRow === n.tallyRow && grew > 0 && grew === moved && n.card[1][1] === m.card[1][1],
          `pixels, step1 at ${size.name}: with motion off it matches main pixel for pixel down to the years-of-service row (${m.tallyRow} rows). The tally makes that card ${grew}px taller, and the chart after it is the same height and ${moved}px lower`,
          d.count > 0 ? `${d.count} pixels differ, inside ${d.box}` : `row at ${m.tallyRow} on main and ${n.tallyRow} now; card ${JSON.stringify(m.card)} on main and ${JSON.stringify(n.card)} now`);
      } else if (view !== 'step2' || n.gives === null) {
        const d = diffRows(a, b, 0, 0, Math.min(m.foot, n.foot), navs);
        report(d.count === 0 && m.foot === n.foot, `pixels, ${view} at ${size.name}: with motion off the whole step matches main down to the footer's links (${m.foot} rows)`,
          d.count > 0 ? `${d.count} pixels differ, inside ${d.box}` : (d.count < 0 ? d.why : (m.foot !== n.foot ? `the footer's links start at ${m.foot} on main and ${n.foot} now` : '')));
        if (a.height !== b.height) console.log(`      noted: the page is ${b.height - a.height}px taller below that, where the motion control was added to the footer's links`);
      } else {
        // Step 2: the same pixels down to the two boxes, then the new block. Below the block everything is lower by
        // the block's height, so it is drawn at a new place: the same words land on other sub-pixels and a hatched
        // bar shows another part of its pattern. Pixels cannot be set side by side there. The pieces can: each must
        // be the same height as on main and lower by exactly the block's height.
        const grew = Math.round((n.under[0][0][0] - m.under[0][0][0]) * 10) / 10, above = diffRows(a, b, 0, 0, Math.min(m.gives, n.gives), navs), below = diffRows(a, b, m.all, n.all, m.foot - m.all, []);
        const moved = [];
        m.under.forEach((list, k) => list.forEach((was, i) => { const is = (n.under[k] || [])[i]; if (!is || Math.abs(is[1] - was[1]) > 0.11 || Math.abs(is[0] - was[0] - grew) > 0.11) moved.push(`piece ${k}.${i}: top ${was[0]} and height ${was[1]} on main, top ${is && is[0]} and height ${is && is[1]} now`); }));
        report(above.count === 0 && m.gives === n.gives && moved.length === 0 && grew > 0,
          `pixels, step2 at ${size.name}: with motion off it matches main pixel for pixel down to the two boxes (${m.gives} rows). Below the new block, ${m.under.flat().length} pieces are each the same height as on main and exactly ${grew}px lower`,
          [above.count > 0 ? `above the block ${above.count} pixels differ, inside ${above.box}` : '', m.gives !== n.gives ? `the two boxes end at ${m.gives} on main and ${n.gives} now` : ''].concat(moved.slice(0, 6)).filter(Boolean).join('\n'));
        console.log(`      noted: the new Play The Years block takes ${grew}px, so the page below it is redrawn that much lower. Set against main shifted by that much, ${below.count} of ${below.rows * a.width} pixels differ there: words and hatching redrawn on other sub-pixels, and on a laptop the right-hand column, which does not move down`);
      }
    }
    console.log(`\n${passed} passed, ${failed} failed`);
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
