// shots.mjs - screenshots of full-credit-ky.html for a person to read.
// Run from the project folder:  node checks/shots.mjs
// Nothing to install: it drives the Chrome (or Edge) already on this machine through checks/cdp.mjs.
//
// It writes to screenshots/, which git ignores:
//   first-desktop.png, first-phone.png     the first screen as it opens, 1280 by 800 and 390 by 664
//   first-laptop.png                       the same at 1366 by 650, a 768-tall laptop with the browser's bars taken off
//   step1-desktop.png ... step3-phone.png  each step, the whole page, at 1280 and 390 wide (step1-laptop.png at 1366)
//   play-the-years-laptop.png, -desktop.png, -phone.png   Step 2's Play The Years block, close up
//   break-even-desktop.png, -phone.png     Step 2's comparison of staying and leaving at one stop age, close up
//   break-even-table-desktop.png, -phone.png   the same with See Every Number open
//   plan.pdf                               the printed plan
// All of them show the example, with motion off (?motion=off): a still picture should show the finished page, not an
// effect part way through. SHOTS_SCALE sets the pixel density (2 by default, 1 for smaller files).
// On GitHub the workflow in .github/workflows/tests.yml runs this after the checks and uploads the folder.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PAGE_URL = fileUrl(path.resolve(here, '..', 'full-credit-ky.html')) + '?motion=off';
const OUT = path.resolve(here, '..', 'screenshots');
const SCALE = Number(process.env.SHOTS_SCALE) || 2;
const SIZES = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 664 },
  { name: 'laptop', width: 1366, height: 650, only: [1, 2] },   // the first screen, Step 1 and the Play The Years block
];

fs.mkdirSync(OUT, { recursive: true });
// The page redraws on the next animation frame after a change. Wait for that before taking the picture.
const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))));
async function openAt(browser, size, hash = '') {
  const page = await browser.newPage({ width: size.width, height: size.height, deviceScaleFactor: SCALE });
  await page.goto(PAGE_URL + hash);
  await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
  // Opening on #step-2 scrolls down to that step. A picture of the whole page is taken from the top, so the
  // summary strip, which stays at the top of the window, is drawn in its own place and not over the step.
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle(page);
  return page;
}

const browser = await launch();
const made = [];
let problems = 0;
try {
  for (const size of SIZES) {
    const first = await openAt(browser, size);
    made.push(await first.screenshot(path.join(OUT, `first-${size.name}.png`)));
    problems += first.errors.length;
    await first.close();
    for (const step of size.only || [1, 2, 3]) {
      const page = await openAt(browser, size, `#step-${step}`);
      if (!(size.only && step === 2)) made.push(await page.screenshot(path.join(OUT, `step${step}-${size.name}.png`), { fullPage: true }));
      if (step === 2) {
        // Play The Years, with a little of the card round it.
        const years = await page.evaluate(() => {
          const r = document.getElementById('years').getBoundingClientRect(), wide = document.documentElement.clientWidth;
          return { x: 0, y: Math.max(0, Math.round(r.top + window.scrollY) - 12), width: wide, height: Math.round(r.height) + 24 };
        });
        made.push(await page.screenshot(path.join(OUT, `play-the-years-${size.name}.png`), { clip: years }));
      }
      if (step === 2 && !size.only) {
        // The comparison at the top of Step 2, with a little of the page round it.
        const clip = await page.evaluate(() => {
          const r = document.getElementById('s2-even').getBoundingClientRect(), wide = document.documentElement.clientWidth;
          return { x: 0, y: Math.max(0, Math.round(r.top + window.scrollY) - 12), width: wide, height: Math.round(r.height) + 24 };
        });
        made.push(await page.screenshot(path.join(OUT, `break-even-${size.name}.png`), { clip }));
        // The same with See Every Number open, so the whole table is in the picture.
        await page.evaluate(() => { document.getElementById('even-all').open = true; });
        await settle(page);
        const open = await page.evaluate(() => {
          const r = document.getElementById('s2-even').getBoundingClientRect(), wide = document.documentElement.clientWidth;
          return { x: 0, y: Math.max(0, Math.round(r.top + window.scrollY) - 12), width: wide, height: Math.round(r.height) + 24 };
        });
        made.push(await page.screenshot(path.join(OUT, `break-even-table-${size.name}.png`), { clip: open }));
      }
      problems += page.errors.length;
      for (const text of page.errors) console.log(`page error at step ${step}, ${size.name}: ${text}`);
      await page.close();
    }
  }
  // The printed plan. Chrome lays the page out for paper here, as it does for Print Whole Plan.
  const paper = await openAt(browser, { width: 1280, height: 800 });
  made.push(await paper.pdf(path.join(OUT, 'plan.pdf'), { preferCSSPageSize: true }));
  await paper.close();
} finally {
  await browser.close();
}
for (const file of made) console.log(`${path.relative(path.resolve(here, '..'), file)}  ${Math.round(fs.statSync(file).size / 1024)} KB`);
console.log(`\n${made.length} files in screenshots/` + (problems ? `, ${problems} page errors` : ''));
process.exit(problems ? 1 : 0);
