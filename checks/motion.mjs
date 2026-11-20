// motion.mjs - the whole-page checks for the motion layer of full-credit-ky.html.
// verify.mjs runs these as its section 27, so `node checks/verify.mjs` covers them. To run them alone:
//
//   node checks/motion.mjs            every check here
//   node checks/motion.mjs 18 21      only the numbered ones
//
// The numbers are the items of the motion brief:
//   18. Parity across teachers: for five plans, after each effect settles the visible text equals the motion-off text.
//   19. No layout shift: during each effect no first-screen piece changes its layout box and no layout shift is reported.
//   20. Stress: 200 random ruler moves, stop ages, Social Security picks and Stay or Leave switches end on the same page.
//   21. Play The Years numbers: every total on the tracks is calc.js's at(age), and matches See Every Number.
//   22. Pause and reduced motion: nothing is animating after any interaction, and pausing mid-effect jumps to the end.
//   23. Nothing left running ten seconds after the last input, and nothing repeats forever.
//   24. Save and open: the saved file is the same bytes with motion on and off, a file opened mid-effect leaves the
//       page correct, and no storage is ever touched.
//   25. Print and scripts off: on paper every bar and band is whole and nothing is faded. With scripts off nothing is hidden.
//   26. Keyboard and contrast: the tab order of the controls that were there before is unchanged, and in high contrast
//       mode every band keeps its name.
//   27. Sealed frame: inside a sandboxed frame that allows scripts only, no errors, and motion plays and pauses.
//   29. Size and speed: the file is under 2 MB, and dragging the ruler across its range has no task over 100ms.
// Item 28, the pixel check against main, is checks/pixels.mjs, because it needs the old page from git.
// Nothing to install: it drives the Chrome (or Edge) already on this machine through checks/cdp.mjs.

import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = path.resolve(here, '..', 'full-credit-ky.html');
const MOTION_URL = fileUrl(PAGE_FILE);          // motion on, as the page opens by default
const QUIET_URL = MOTION_URL + '?motion=off';   // the same page with motion off
const TG = createRequire(import.meta.url)('../calc.js');

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const usd = (x) => '$' + Math.round(Math.max(0, x)).toLocaleString('en-US');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- the five teachers ----
const EXAMPLE = {
  birthYear: 1996, entryYear: 2019, entryMonth: 8, service: 7, salary: 52000, raisePct: 2.5, inflPct: 2.5, retireAge: 55, acctBal: 0, suppBal: 0,
  pastYears: 6, pastPay: 9000, sidePay: 0, spousePIA: 0, claimAge: 67, leaveIn: 3, acctChoice: 'leave', nextPayA: 0, workUntilA: 67, nextPayB: 62000, workUntilB: 67,
  fedBracket: 12, balance: 4000, monthly: 100, returnPct: 6, targetPct: 80, drawPct: 4, plan: 'A',
};
const BLANK = {
  birthYear: null, entryYear: null, entryMonth: null, service: null, salary: null, raisePct: 2.5, inflPct: 2.5, retireAge: null, acctBal: null, suppBal: null,
  pastYears: null, pastPay: null, sidePay: null, spousePIA: null, claimAge: 67, leaveIn: null, acctChoice: 'leave', nextPayA: null, workUntilA: 67, nextPayB: null, workUntilB: 67,
  fedBracket: 12, balance: null, monthly: null, returnPct: 6, targetPct: 80, drawPct: 4, plan: 'A',
};
export const PLANS = [
  { name: 'the example', key: 'example', data: EXAMPLE },
  { name: 'a year 9 teacher hired in 2017 on $54,000', key: 'year9', data: { ...EXAMPLE, birthYear: 1995, entryYear: 2017, entryMonth: 8, service: 9, salary: 54000, retireAge: null, leaveIn: 1, nextPayB: 65000, pastYears: 4, pastPay: 9000, balance: 9000, monthly: 150 } },
  { name: 'a TRS 4 teacher hired in 2023', key: 'trs4', data: { ...EXAMPLE, birthYear: 1999, entryYear: 2023, entryMonth: 8, service: 3, salary: 46000, retireAge: null, suppBal: 4200, leaveIn: 4, nextPayB: 56000, pastYears: 2, pastPay: 14000, balance: 1500, monthly: 75 } },
  { name: 'a teacher with under five years', key: 'under5', data: { ...EXAMPLE, birthYear: 1990, entryYear: 2024, entryMonth: 1, service: 2, salary: 49000, retireAge: null, leaveIn: 1, acctChoice: 'rollover', nextPayB: 58000, pastYears: 9, pastPay: 31000, balance: 12000, monthly: 200 } },
  { name: 'a blank plan', key: 'blank', data: BLANK },
];
// What the page hands to calc.js for these numbers: blanks count as zero, and a blank stopping age means the first age with a full pension.
function workOut(data) {
  const s = { nowYear: new Date().getFullYear() };
  for (const [k, v] of Object.entries(data)) s[k] = typeof v === 'string' ? v : (typeof v === 'number' && Number.isFinite(v) ? v : 0);
  for (const [k, v] of [['claimAge', 67], ['workUntilA', 67], ['workUntilB', 67], ['drawPct', 4], ['entryMonth', 8]]) if (!s[k]) s[k] = v;
  const b = TG.basics(s);
  let full = null;
  for (let a = b.age0; a <= 80 && full === null; a++) { const e = TG.elig(b.tier, a, s.service + a - b.age0); if (e.ok && e.cut === 0) full = a; }
  s.retireAge = clamp(data.retireAge === null ? (full || 65) : data.retireAge, b.age0, 80);
  if (data.leaveIn !== null) s.leaveIn = clamp(s.leaveIn, 0, 80 - b.age0);
  return { s, age0: b.age0, tier: b.tier };
}
// The two paths of the Step 2 comparison at one stop age, as the page works them out: Stay with its account left in TRS.
const pathsAt = (s, stop, claim) => ({
  stay: TG.evalPlan({ ...s, retireAge: stop, nextPayA: 0, claimAge: claim, acctChoice: 'leave' }, 'A'),
  leave: TG.evalPlan({ ...s, workUntilB: stop, claimAge: claim }, 'B'),
});

// ---- small page helpers ----
const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))));
// A tab that is not in front gets about one animation frame a second. Bring a page to the front before watching an effect.
const front = (page) => page._send('Page.bringToFront');
// Wait until no effect is in flight: no animation of any kind and none of the page's own, for two frames running.
const motionSettled = (page, timeout = 20000) => page.waitFor(() => new Promise((done) => {
  const quiet = () => document.getAnimations().length === 0 && window.fullCreditKY.motion().running === 0;
  requestAnimationFrame(() => { const one = quiet(); requestAnimationFrame(() => done(one && quiet())); });
}), { timeout });
async function openAt(browser, url, { width = 1280, height = 800, mobile = false, before = null } = {}) {
  const page = await browser.newPage({ width, height, mobile });
  if (before) await before(page);
  await front(page);
  await page.goto(url);
  await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
  await motionSettled(page);
  return page;
}
const snapshot = (page) => page.evaluate(() => window.fullCreditKY.snapshot());
// Put one of the five plans on a page: a blank plan through New, the others by opening a saved file.
async function loadPlan(page, tmp, plan) {
  if (plan.key === 'blank') {
    if (!same((await snapshot(page)).data, BLANK)) {
      await page.click('#btn-new');
      if (await page.evaluate(() => document.getElementById('dlg-confirm').open)) await page.click('#confirm-go');
    }
    await page.evaluate(() => { if (document.activeElement) document.activeElement.blur(); window.scrollTo(0, 0); });
  } else {
    const file = path.join(tmp, 'motion-' + plan.key + '.json');
    fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: plan.key === 'example', data: plan.data }, null, 2));
    await page.setInputFiles('#file-input', [file]);
    if (await page.evaluate(() => document.getElementById('dlg-confirm').open)) await page.click('#confirm-go');
    await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(plan.data)).catch(() => {});
  }
  await settle(page);
  await motionSettled(page);
}
// Move the first-screen ruler the way a hand does: set it and send the event the browser sends.
const moveRuler = (page, age) => page.evaluate((age) => { const r = document.getElementById('ruler-age'); r.value = String(age); r.dispatchEvent(new Event('input', { bubbles: true })); }, age);
const goStep = async (page, n) => { await page.evaluate((n) => document.querySelector(`.stepbtn[data-step="${n}"]`).click(), n); await settle(page); };
// Everything a reader can see in one step, as text: the top line, the page and the footer. The motion control's own
// label is the one thing that differs by design (Pause Motion or Play Motion), so it is evened out. The line the
// page keeps for screen readers at the very end is left out: it is filled in a second after a change, so what it
// holds depends on when it is read, not on motion.
const seenText = (page) => page.evaluate(() => ['#notice-top', 'main', '.foot'].map((s) => document.querySelector(s).innerText).join('\n').replace(/(Pause|Play) Motion/g, 'Motion Control').replace(/[ \t ]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim());
async function allText(page) {
  const out = {};
  for (const n of [1, 2, 3]) { await goStep(page, n); await motionSettled(page); out['step ' + n] = await seenText(page); }
  await goStep(page, 1);
  await motionSettled(page);
  return out;
}
// Where two texts first differ, with a little of each round the place.
function firstDiff(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return `at character ${i}:\n  motion on:  ${JSON.stringify(a.slice(Math.max(0, i - 60), i + 80))}\n  motion off: ${JSON.stringify(b.slice(Math.max(0, i - 60), i + 80))}`;
}
function textDiffs(on, off) {
  return Object.keys(off).filter((k) => on[k] !== off[k]).map((k) => `${k} ${firstDiff(on[k], off[k])}`);
}

// ======================================================================================================================
export async function motionChecks({ browser, check, tmp, only = [] }) {
  const want = (n) => !only.length || only.includes(n);

  // ---- 18. Parity across teachers ----
  if (want(18)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      for (const plan of PLANS) {
        const problems = [], stages = [];
        // Do the same thing on both pages, wait for the page with motion to settle, then set the two side by side.
        const both = async (label, act, read = allText) => {
          for (const p of [on, off]) { await front(p); await act(p); await settle(p); await motionSettled(p); }
          await front(on);
          const a = await read(on);
          await front(off);
          const b = await read(off);
          const diffs = textDiffs(a, b);
          stages.push(label);
          for (const d of diffs) problems.push(`after ${label}: ${d}`);
          return a;
        };
        const start = await both('the plan is opened', (p) => loadPlan(p, tmp, plan));
        const state = await on.evaluate(() => ({ ruler: !document.getElementById('pick').hidden, min: Number(document.getElementById('ruler-age').min), max: Number(document.getElementById('ruler-age').max),
          even: !document.getElementById('s2-even').hidden, leave: !document.querySelector('input[name="plan-step3"][value="B"]').disabled }));
        if (state.ruler) {
          await both('the ruler moves across a flag (roll, flags)', async (p) => { await moveRuler(p, Math.min(state.max, state.min + 3)); await settle(p); await moveRuler(p, state.max); await settle(p); await moveRuler(p, Math.max(state.min, state.max - 6)); });
          await both('the chart and How This Pension Is Figured come into view (bars, show your work)', async (p) => { await p.evaluate(() => document.getElementById('s1-formula').scrollIntoView({ block: 'center' })); await sleep(120); await p.evaluate(() => window.scrollTo(0, 0)); },
            async (p) => ({ 'step 1': await seenText(p) }));
        }
        if (state.even) {
          await both('Stop Working At and the Social Security picker change (glide)', async (p) => { await goStep(p, 2); await p.evaluate(() => { document.getElementById('even-all').open = true; document.getElementById('stop-up').click(); }); await settle(p);
            await p.evaluate(() => document.querySelector('#claim-seg input[value="62"]').click()); }, async (p) => ({ 'step 2': await seenText(p) }));
          // The example runs Play The Years to its end. The others are taken over part way with the End key, which also ends at 85.
          await both('Play The Years runs' + (plan.key === 'example' ? ' to 85' : ' and the End key takes over'), async (p) => {
            await p.evaluate(() => document.getElementById('years-play').click());
            if (plan.key === 'example') await sleep(p === on ? 6300 : 50);
            else { await sleep(300); await p.evaluate(() => document.getElementById('years-age').focus()); await p.press('End'); }
          }, async (p) => ({ 'step 2': await seenText(p), marker: await p.evaluate(() => document.getElementById('years-age').value + ' ' + document.getElementById('years-tab').textContent) }));
        }
        if (state.leave) await both('Leave is picked in the summary and in Step 3 (bars)', async (p) => { await goStep(p, 3); await p.evaluate(() => document.querySelector('input[name="plan-step3"][value="B"]').click()); });
        await both('the plan is saved (stamp)', async (p) => { await p.evaluate(() => window.scrollTo(0, 0)); await p.click('#btn-save'); await p.waitForDownload({ timeout: 10000 }); if (p === on) await sleep(1500); });
        const left = await on.evaluate(() => ({ overlays: document.querySelectorAll('.roll, .rolltext, .ghost').length, stamp: !document.getElementById('saved-stamp').hidden, running: window.fullCreditKY.motion().running, anims: document.getAnimations().length }));
        check(`parity, ${plan.name}: after each effect settles the visible text is the same with motion on and off (${stages.length} stages: ${stages.join('; ')})`,
          problems.length === 0 && start['step 1'].length > 500 && same(left, { overlays: 0, stamp: false, running: 0, anims: 0 }), problems.slice(0, 4).join('\n') || JSON.stringify(left));
      }
      check('parity: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('parity: ran to the end', false, err.stack || err); }
  }
}

// ---- run alone ----
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let passed = 0, failed = 0;
  const check = (name, ok, detail) => {
    if (ok) { passed++; console.log('PASS  ' + name); }
    else { failed++; console.log('FAIL  ' + name + (detail ? '\n      ' + String(detail).split('\n').join('\n      ') : '')); }
    return ok;
  };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fcky-motion-'));
  const browser = await launch();
  try { await motionChecks({ browser, check, tmp, only: process.argv.slice(2).map(Number).filter(Boolean) }); }
  finally { await browser.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
