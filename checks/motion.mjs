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
//   31. The opening: on load with motion on the notebook plays under the top line for about 6 seconds and then is gone; only
//       Skip Intro, Escape, the Skip To Content link or a top-line button ends it early; the page does not move or scroll
//       meanwhile; and it never shows with motion off, reduced motion, on paper or with scripts off.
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
// Wait, a frame at a time, until test(arg) run in the page gives a truthy answer, and return it (or the last answer
// after max frames). A check waits on the thing it is about, not on a set number of frames or milliseconds, so a fast
// machine does not read before it has happened and a slow one does not read after it has gone. The test is written into
// the code the browser is asked to run, because the page's own policy forbids eval; it must not use anything outside itself.
export const until = (page, test, arg = null, max = 180) => page.evaluate(`new Promise((done) => {
  const test = ${String(test)}, arg = ${JSON.stringify(arg)};
  let n = 0;
  const tick = () => { let v = null; try { v = test(arg); } catch (e) { v = null; } if (v || ++n >= ${max}) done(v === undefined ? null : v); else requestAnimationFrame(tick); };
  tick();
})`);
// A test for until: something matching sel is animating.
export const isAnimating = (sel) => document.getAnimations().some((a) => a.effect && a.effect.target && a.effect.target.matches && a.effect.target.matches(sel));
// The opening plays on every load with motion on. A check that is about something else ends it as a reader can,
// with Escape, so the page under it is in reach. Item 31 checks the opening itself.
export const endIntro = async (page) => {
  if (!(await page.evaluate(() => !!document.getElementById('intro')))) return;
  await page.press('Escape');
  await page.waitFor(() => !document.getElementById('intro'), { timeout: 3000 });
};
async function openAt(browser, url, { width = 1280, height = 800, mobile = false, before = null, intro = false } = {}) {
  const page = await browser.newPage({ width, height, mobile });
  if (before) await before(page);
  await front(page);
  await page.goto(url);
  await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
  if (!intro) await endIntro(page);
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

  // ---- 10 to 17. The extended effects, one at a time ----
  // Each is checked for what it shows while it plays and that it ends on the plain page. Items 18 to 23 below then
  // cover all of them together: the same text as motion off, no layout shift, pausing, and nothing left running.
  const frames = (p, n = 2) => p.evaluate((n) => new Promise((done) => { const go = () => (n-- > 0 ? requestAnimationFrame(go) : done(true)); go(); }), n);
  // What is animating now, as "selector-ish name: properties", so a check can say what moved and that it only moved or faded.
  const animating = (p, sel) => p.evaluate((sel) => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.matches && a.effect.target.matches(sel)).map((a) => ({
    pseudo: a.effect.pseudoElement || '', once: a.effect.getComputedTiming().iterations === 1, props: [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)).filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)))].sort().join('+') })), sel);
  const onlyMoves = (list) => list.length > 0 && list.every((a) => a.once && ['opacity', 'transform', 'opacity+transform'].includes(a.props));

  if (want(10)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const tally = (p) => p.evaluate(() => { const host = document.querySelector('#s1-formula .tally'), row = host.parentNode;
        return { row: row.querySelector('dt').textContent, value: row.querySelector('dd').textContent, hidden: host.getAttribute('aria-hidden'), groups: [...host.querySelectorAll('svg')].map((g) => g.querySelectorAll('.tally__mark').length),
          cross: [...host.querySelectorAll('svg')].map((g) => g.querySelectorAll('.tally__mark--cross').length), heavy: [...host.querySelectorAll('.tally__mark--heavy')].map((m) => Number(m.dataset.year)),
          inBook: !!host.closest('.book'), wide: host.scrollWidth <= host.clientWidth + 1 }; });
      const w = workOut(EXAMPLE), steps = TG.milestones(w.s).filter((m) => /multiplier|career factor|counts at/.test(m.text)).map((m) => m.at + (m.past ? 1 : 0)).filter((y) => y <= 32).sort((a, b) => a - b);
      const t = await tally(off);
      check(`tally: under "Years of service credit at 55" there are 32 pencil marks in fives, the fifth across the other four, with the marks for years ${steps.join(', ')} (the multiplier steps) drawn heavier, hidden from screen readers and outside the first screen`,
        t.row === 'Years of service credit at 55' && t.value === '32' && same(t.groups, [5, 5, 5, 5, 5, 5, 2]) && same(t.cross, [1, 1, 1, 1, 1, 1, 0]) && same(t.heavy, steps) && steps.length > 0 && t.hidden === 'true' && !t.inBook && t.wide, JSON.stringify(t));
      await front(on);
      // Each read waits for the page to have done what it is reading: the marks to start drawing, or the tally for the new age to be drawn.
      const marksAre = (n) => document.querySelectorAll('#s1-formula .tally__mark').length === n;
      await on.evaluate(() => document.querySelector('#s1-formula .tally').scrollIntoView({ block: 'center' }));
      await until(on, isAnimating, '.tally__mark');
      const first = await animating(on, '.tally__mark');
      await motionSettled(on);
      await moveRuler(on, 58);
      await until(on, isAnimating, '.tally__mark');
      const added = await animating(on, '.tally__mark'), after = await tally(on);
      await motionSettled(on);
      await moveRuler(on, 50);
      await until(on, marksAre, 27);
      const fewer = await animating(on, '.tally__mark'), less = await tally(on);
      check('tally: the first time it is in view all 32 marks are drawn, each once. Three more years on the ruler draws only the three new marks, and fewer years draws none',
        first.length === 32 && onlyMoves(first) && added.length === 3 && onlyMoves(added) && same(after.groups, [5, 5, 5, 5, 5, 5, 5]) && fewer.length === 0 && same(less.groups, [5, 5, 5, 5, 5, 2]), JSON.stringify([first.length, added.length, fewer.length, after.groups, less.groups]));
      await front(off);
      await off.evaluate(() => document.querySelector('#s1-formula .tally').scrollIntoView({ block: 'center' }));
      await moveRuler(off, 58);
      await until(off, marksAre, 35);
      check('tally: with motion off the marks are simply there and follow the ruler', (await animating(off, '.tally__mark')).length === 0 && same((await tally(off)).groups, [5, 5, 5, 5, 5, 5, 5]), '');
      // A phone: the tally wraps inside its card and nothing scrolls sideways.
      const phone = await openAt(browser, QUIET_URL, { width: 320, height: 568, mobile: true });
      await moveRuler(phone, 67); await settle(phone);
      const narrow = await phone.evaluate(() => ({ marks: document.querySelectorAll('#s1-formula .tally__mark').length, sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        inside: (() => { const h = document.querySelector('#s1-formula .tally').getBoundingClientRect(), c = document.getElementById('s1-formula').getBoundingClientRect(); return h.left >= c.left && h.right <= c.right; })() }));
      check('tally: at 320 wide, 44 marks wrap inside the card with no sideways scroll', narrow.marks === 44 && narrow.sideways <= 0 && narrow.inside, JSON.stringify(narrow));
      check('tally: no page errors', on.errors.length + off.errors.length + phone.errors.length === 0, on.errors.concat(off.errors, phone.errors).join('\n'));
      await on.close(); await off.close(); await phone.close();
    } catch (err) { check('tally: ran to the end', false, err.stack || err); }
  }

  if (want(11)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const boxes = (p) => p.evaluate(() => ({ live: [...document.querySelectorAll('#s1-lead .caution:not(.caution--leaving)')].map((c) => c.querySelector('.caution__title').textContent),
        leaving: [...document.querySelectorAll('.caution--leaving')].map((c) => ({ hidden: c.getAttribute('aria-hidden'), pos: getComputedStyle(c).position, bg: getComputedStyle(c).backgroundColor, title: c.querySelector('.caution__title').textContent })),
        bg: [...document.querySelectorAll('#s1-lead .caution')].map((c) => getComputedStyle(c).backgroundColor + ' ' + getComputedStyle(c).borderLeftColor) }));
      await front(on);
      const none = await boxes(on);
      await moveRuler(on, 49);   // one more year, to 27 years, opens a full pension: the heads-up for staying appears
      await until(on, isAnimating, '#s1-lead .caution');
      const inAnim = await animating(on, '#s1-lead .caution'), shown = await boxes(on);
      await motionSettled(on);
      const rested = await boxes(on);
      await moveRuler(on, 55);
      await until(on, isAnimating, '.caution--leaving');
      const outAnim = await animating(on, '.caution--leaving'), going = await boxes(on);
      await motionSettled(on);
      const gone = await boxes(on);
      check('heads-up: when a change to the ruler makes the heads-up appear it fades in and settles, once, moving and fading only, in the same colors from first frame to last',
        none.live.length === 0 && shown.live.length === 1 && /^Heads-Up If You Stay/.test(shown.live[0]) && onlyMoves(inAnim) && inAnim.length === 1 && same(shown.bg, rested.bg), JSON.stringify({ inAnim, shown, rested }));
      check('heads-up: when a change makes it go away, the box fades out where it stood from a copy that is hidden from screen readers and takes no room, and then it is gone',
        going.live.length === 0 && going.leaving.length === 1 && going.leaving[0].hidden === 'true' && going.leaving[0].pos === 'absolute' && onlyMoves(outAnim) && outAnim[0].props === 'opacity' && gone.leaving.length === 0 && gone.live.length === 0, JSON.stringify({ outAnim, going, gone }));
      // Opening a step is not a change to the numbers: a heads-up already there does not play.
      await moveRuler(on, 49); await motionSettled(on);
      await goStep(on, 2); await frames(on, 3);
      const onStep = await animating(on, '.caution');
      check('heads-up: opening a step does not play it, and with motion off it simply appears and goes', onStep.length === 0 && await (async () => { await front(off); await moveRuler(off, 49); await until(off, () => !!document.querySelector('#s1-lead .caution')); const a = await animating(off, '.caution'), b = await boxes(off); await moveRuler(off, 55); await until(off, () => !document.querySelector('#s1-lead .caution')); const c = await boxes(off); return a.length === 0 && b.live.length === 1 && c.live.length === 0 && c.leaving.length === 0; })(), JSON.stringify(onStep));
      check('heads-up: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('heads-up: ran to the end', false, err.stack || err); }
  }

  if (want(12)) {
    try {
      for (const [width, height, mobile] of [[1280, 800, false], [390, 664, true]]) {
        const on = await openAt(browser, MOTION_URL, { width, height, mobile }), off = await openAt(browser, QUIET_URL, { width, height, mobile });
        await front(on);
        const seen = await on.evaluate(() => new Promise((done) => {
          const tabs = [...document.querySelectorAll('.stepbtn')].map((b) => { const r = b.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round); }), out = { tabs, path: [], nav: document.querySelector('nav.steps').offsetHeight };
          document.querySelector('.stepbtn[data-step="3"]').click();
          const tick = () => { const m = document.querySelector('.steps__mark');
            if (m) { const r = m.getBoundingClientRect(); out.path.push([Math.round(r.left), Math.round(r.top), Math.round(r.width), Number(getComputedStyle(m).opacity).toFixed(2)]); out.hidden = m.getAttribute('aria-hidden'); out.events = getComputedStyle(m).pointerEvents; }
            if (out.path.length < 40 && (m || out.path.length === 0)) requestAnimationFrame(tick);
            else done({ ...out, left: document.querySelectorAll('.steps__mark').length, current: document.querySelector('.stepbtn[aria-current="step"]').dataset.step, navAfter: document.querySelector('nav.steps').offsetHeight, tabsAfter: [...document.querySelectorAll('.stepbtn')].map((b) => { const r = b.getBoundingClientRect(); return [r.left, r.width, r.height].map(Math.round); }) }); };
          requestAnimationFrame(tick);
        }));
        const p0 = seen.path[0], p1 = seen.path[seen.path.length - 1], from = seen.tabs[0], to = seen.tabs[2];
        await front(off);
        const quiet = await off.evaluate(() => new Promise((done) => { document.querySelector('.stepbtn[data-step="3"]').click(); requestAnimationFrame(() => done(document.querySelectorAll('.steps__mark').length)); }));
        check(`step tabs at ${width} wide: picking Step 3 slides an ink marker from the Step 1 tab to the Step 3 tab, fading as it arrives. It is hidden from screen readers, lets clicks through, takes no room and is gone at the end`,
          seen.path.length > 5 && Math.abs(p0[0] - from[0]) <= 30 + Math.abs(to[0] - from[0]) / 3 && Math.abs(p1[0] - to[0]) <= 3 && Number(p0[3]) > Number(p1[3]) && seen.hidden === 'true' && seen.events === 'none' && seen.left === 0 && seen.current === '3' && seen.nav === seen.navAfter && quiet === 0,
          JSON.stringify({ from, to, start: p0, end: p1, frames: seen.path.length, quiet }));
        await on.close(); await off.close();
      }
    } catch (err) { check('step tabs: ran to the end', false, err.stack || err); }
  }

  if (want(13)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      await front(on);
      const seenDialogs = {};
      for (const id of ['dlg-about', 'dlg-rules']) {
        await on.evaluate((id) => document.querySelector(`.foot [data-open="${id}"]`).click(), id);
        await until(on, isAnimating, '#' + id);
        seenDialogs[id] = await animating(on, '#' + id);
        await motionSettled(on);
        seenDialogs[id + ' open'] = await on.evaluate((id) => document.getElementById(id).open && getComputedStyle(document.getElementById(id)).opacity === '1', id);
        await on.evaluate((id) => document.querySelector(`#${id} [data-close]`).click(), id);
      }
      check('dialogs: About and Rules And Sources fade in with the dimmed page behind them, each once, moving and fading only, and end fully shown',
        ['dlg-about', 'dlg-rules'].every((id) => onlyMoves(seenDialogs[id]) && seenDialogs[id].some((a) => a.pseudo === '::backdrop') && seenDialogs[id].some((a) => a.pseudo === '') && seenDialogs[id + ' open']), JSON.stringify(seenDialogs));
      // The three kinds of box that open: a real click on the summary, then a look at what is fading.
      await on.setViewport({ width: 900, height: 800 });   // under 1080 wide Your Numbers can be folded
      await settle(on);
      const opens = {};
      for (const [name, sel, prep] of [['Table View', '#c1 details.tview', null], ['Your Numbers', '#s1-numbers', null], ['See Every Number', '#even-all', 2]]) {
        if (prep) await goStep(on, prep);
        await motionSettled(on);
        await on.evaluate((sel) => { const d = document.querySelector(sel); if (d.open) d.open = false; d.scrollIntoView({ block: 'center' }); }, sel);
        await frames(on, 2);
        await on.click(sel + ' > summary');
        await until(on, isAnimating, sel + ' > *:not(summary)');
        opens[name] = { open: await on.evaluate((sel) => document.querySelector(sel).open, sel), fading: await animating(on, sel + ' > *:not(summary)') };
        await motionSettled(on);
      }
      await on.evaluate(() => { const d = document.querySelector('#even-all'); d.open = false; d.open = true; });
      await frames(on, 2);
      const byScript = await animating(on, '#even-all > *');
      check('disclosures: opening Table View, Your Numbers or See Every Number by its heading fades its contents in, once, by opacity only. Opening one from the script does not',
        Object.values(opens).every((o) => o.open && onlyMoves(o.fading) && o.fading.every((a) => a.props === 'opacity')) && byScript.length === 0, JSON.stringify({ opens, byScript }));
      await front(off);
      await off.evaluate(() => document.querySelector('.foot [data-open="dlg-about"]').click());
      await frames(off, 2);
      const offDialog = await off.evaluate(() => document.getAnimations().length);
      await off.evaluate(() => { document.querySelector('#dlg-about [data-close]').click(); });
      await off.click('#c1 details.tview > summary');
      await frames(off, 2);
      check('dialogs and disclosures: with motion off they open at once', offDialog === 0 && (await off.evaluate(() => document.getAnimations().length)) === 0, String(offDialog));
      check('dialogs and disclosures: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('dialogs and disclosures: ran to the end', false, err.stack || err); }
  }

  if (want(14)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const spot = (p, age) => p.evaluate((age) => { const r = document.getElementById('ruler-age'), b = r.getBoundingClientRect(), min = Number(r.min), max = Number(r.max), T = 30; return { x: b.left + T / 2 + (age - min) / (max - min) * (b.width - T), y: b.top + b.height / 2 }; }, age);
      const mouse = (p, type, at, buttons) => p._send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 });
      const look = (p) => p.evaluate(() => { const g = document.querySelector('.ruler__ghost'), i = document.getElementById('ruler-age'); return { value: i.value, ghost: g ? Math.round(g.getBoundingClientRect().left + g.getBoundingClientRect().width / 2) : null, hidden: g ? g.getAttribute('aria-hidden') : null,
        gliding: i.classList.contains('is-gliding'), tab: document.getElementById('ruler-tab').textContent, counts: document.querySelectorAll('#hero-num .roll').length, ruler: document.querySelector('.ruler').offsetHeight + ' ' + document.querySelector('.ruler').offsetWidth }; });
      await front(on);
      const rest = await look(on), at42 = await spot(on, 42), at55 = await spot(on, 55);
      await mouse(on, 'mouseMoved', at42, 0); await mouse(on, 'mousePressed', at42, 1);
      // Read a frame at a time until both things this check is about are under way: the copy has left 55 and the amount is counting
      // (the count starts with the page's redraw, a frame after the click), or the copy has gone. At most twenty frames.
      let mid = null;
      for (let i = 0; i < 20; i++) { await frames(on, 1); mid = await look(on); if (mid.ghost === null || (mid.ghost < Math.round(at55.x) && mid.counts > 0)) break; }
      await mouse(on, 'mouseReleased', at42, 0);
      await motionSettled(on);
      const end = await look(on);
      check('marker glide: a click on the ruler at 42 puts the marker there at once, and to the eye a copy of the marker glides there from 55 with the age tab while the amounts roll. The copy takes no room and is hidden from screen readers',
        rest.value === '55' && mid.value === '42' && mid.tab === '42' && mid.ghost !== null && mid.ghost < Math.round(at55.x) && mid.ghost > Math.round(at42.x) - 2 && mid.gliding && mid.hidden === 'true' && mid.counts === 1 && mid.ruler === rest.ruler, JSON.stringify({ rest, mid, at42, at55 }));
      check('marker glide: when it ends the copy is gone and the real marker shows at 42', end.ghost === null && !end.gliding && end.value === '42', JSON.stringify(end));
      // A drag from the marker itself is not a click: no copy.
      const hold = await spot(on, 42), drag = await spot(on, 50);
      await mouse(on, 'mouseMoved', hold, 0); await mouse(on, 'mousePressed', hold, 1); await mouse(on, 'mouseMoved', { x: (hold.x + drag.x) / 2, y: hold.y }, 1); await mouse(on, 'mouseMoved', drag, 1);
      await until(on, (v) => document.getElementById('ruler-age').value === v, '50');
      const dragged = await look(on);
      await mouse(on, 'mouseReleased', drag, 0);
      await front(off);
      const off42 = await spot(off, 42);
      await mouse(off, 'mouseMoved', off42, 0); await mouse(off, 'mousePressed', off42, 1);
      await until(off, (v) => document.getElementById('ruler-age').value === v, '42');
      const offMid = await look(off);
      await mouse(off, 'mouseReleased', off42, 0);
      check('marker glide: dragging the marker does not make a copy, and with motion off a click simply moves it', dragged.value === '50' && dragged.ghost === null && !dragged.gliding && offMid.value === '42' && offMid.ghost === null && !offMid.gliding, JSON.stringify({ dragged, offMid }));
      check('marker glide: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('marker glide: ran to the end', false, err.stack || err); }
  }

  if (want(15)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const save = (p) => p.evaluate(() => { const big = document.querySelector('#way-save-body .way__big'); return { big: big ? (big.querySelector('.rollbox__final') ? big.firstChild.textContent : big.firstChild.nodeValue) : null, small: big && big.querySelector('small') ? big.querySelector('small').textContent : null,
        counts: document.querySelectorAll('#way-save-body .roll').length, bigCount: big ? big.querySelectorAll('.roll').length : 0, cells: [...document.querySelectorAll('#way-save-body td')].map((td) => (td.querySelector('.rollbox__final') || td).textContent), text: document.getElementById('way-save-body').innerText.length }; });
      for (const p of [on, off]) { await goStep(p, 3); await settle(p); }
      await motionSettled(on);
      await front(on);
      const before = await save(on);
      await on.evaluate(() => document.querySelector('input[name="plan-step3"][value="B"]').click());
      await until(on, () => document.querySelectorAll('#way-save-body .roll').length > 0);
      const mid = await save(on);
      await motionSettled(on);
      const after = await save(on);
      await on.evaluate(() => { const f = document.getElementById('f-returnPct'); f.value = '4'; f.dispatchEvent(new Event('input', { bubbles: true })); });
      await until(on, () => document.querySelectorAll('#way-save-body .roll').length > 0);
      const mid2 = await save(on);
      await motionSettled(on);
      const after2 = await save(on);
      await front(off);
      await off.evaluate(() => { document.querySelector('input[name="plan-step3"][value="B"]').click(); const f = document.getElementById('f-returnPct'); f.value = '4'; f.dispatchEvent(new Event('input', { bubbles: true })); });
      await settle(off);
      const want2 = await save(off);
      check('step 3 rolls: switching to Leave makes the Save More amount and its table count to their new values, with the line under the amount left alone, and it ends as plain text',
        mid.bigCount === 1 && mid.counts >= 3 && mid.small !== null && before.big !== after.big && after.counts === 0, JSON.stringify({ before, mid, after }));
      check('step 3 rolls: a new yearly return does the same, and the card then reads the same as with motion off', mid2.counts >= 2 && after2.counts === 0 && after2.big === want2.big && same(after2.cells, want2.cells) && after2.text === want2.text && want2.counts === 0, JSON.stringify({ mid2, after2, want2 }));
      check('step 3 rolls: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('step 3 rolls: ran to the end', false, err.stack || err); }
  }

  if (want(16)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      await front(on);
      // Nothing is hidden to wait its turn: every card is fully shown as the page opens, in view or not.
      const atOpen = await on.evaluate(() => { const cards = [...document.querySelectorAll('#step-1 .card, #step-1 .chart')].filter((c) => c.getClientRects().length); return { cards: cards.length, below: cards.filter((c) => c.getBoundingClientRect().top > innerHeight).length,
        faint: cards.filter((c) => getComputedStyle(c).opacity !== '1' || getComputedStyle(c).transform !== 'none').length }; });
      // Scroll down a screen at a time and note each card that fades up.
      const seen = await on.evaluate(() => new Promise((done) => {
        const played = new Set(), bad = [];
        let y = 0, n = 0;
        const tick = () => {
          for (const a of document.getAnimations()) { const t = a.effect.target; if (t.matches && t.matches('.card, .chart') && !a.effect.pseudoElement) { played.add(t.id || t.getAttribute('aria-labelledby') || t.className);
            const props = [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)))].filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)).sort().join('+');
            if (props !== 'opacity+transform' || a.effect.getComputedTiming().iterations !== 1) bad.push(props); } }
          if (++n % 12 === 0) { y += Math.round(innerHeight * 0.6); window.scrollTo(0, y); }
          if (y < document.documentElement.scrollHeight && n < 600) requestAnimationFrame(tick); else done({ played: [...played], bad, frames: n });
        };
        requestAnimationFrame(tick);
      }));
      await motionSettled(on);
      const again = await on.evaluate(() => new Promise((done) => { window.scrollTo(0, 0); let n = 0, any = 0; const tick = () => { any += document.getAnimations().filter((a) => a.effect.target.matches && a.effect.target.matches('.card, .chart') && !a.effect.pseudoElement).length;
        if (++n % 10 === 0) window.scrollBy(0, innerHeight); if (n < 80) requestAnimationFrame(tick); else done(any); }; requestAnimationFrame(tick); }));
      await front(off);
      const offSeen = await off.evaluate(() => new Promise((done) => { let n = 0, any = 0; const tick = () => { any += document.getAnimations().length; if (++n % 10 === 0) window.scrollBy(0, innerHeight); if (n < 80) requestAnimationFrame(tick); else done(any); }; requestAnimationFrame(tick); }));
      check(`first reveal: as the page opens all ${atOpen.cards} cards of Step 1 are fully shown, the ${atOpen.below} below the first screen too: none is hidden to wait its turn`, atOpen.cards >= 5 && atOpen.below >= 3 && atOpen.faint === 0, JSON.stringify(atOpen));
      check(`first reveal: scrolling down, ${seen.played.length} cards below the first screen fade up a few pixels as they arrive, each once, by opacity and transform only. Scrolling back over them plays nothing, and with motion off nothing plays`,
        seen.played.length >= 3 && seen.bad.length === 0 && again === 0 && offSeen === 0, JSON.stringify({ seen, again, offSeen }));
      check('first reveal: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('first reveal: ran to the end', false, err.stack || err); }
  }

  if (want(17)) {
    try {
      // The line follows the opening. Read the page from the load until 2.6 seconds after the opening has gone.
      const pencil = (p) => p.evaluate(() => new Promise((done) => {
        const say = document.getElementById('hero-say'), box = () => say.offsetWidth + ' ' + say.offsetHeight + ' ' + say.offsetTop, out = { widths: [], boxes: new Set([box()]), early: 0 };
        let gone = null;
        const tick = () => {
          const now = performance.now(), intro = !!document.getElementById('intro');
          if (!intro && gone === null) gone = now;
          const b = say.querySelector('strong.penciled');
          if (b) {
            const cs = getComputedStyle(b, '::after'), m = cs.transform === 'none' ? 1 : new DOMMatrix(cs.transform).a, mine = document.getAnimations().filter((a) => a.effect.target === b);
            if (intro && mine.length) out.early++;
            out.amount = b.textContent; out.pos = cs.position;
            if (gone !== null) out.widths.push([Math.round(now - gone), Math.round(m * 100) / 100, Number(cs.opacity)]);
          }
          out.boxes.add(box());
          if (gone === null || now - gone < 2600) requestAnimationFrame(tick); else done({ ...out, boxes: [...out.boxes], left: document.getAnimations().length, gone: Math.round(gone) });
        };
        tick();
      }));
      const p = await browser.newPage({ width: 1366, height: 650 });
      await front(p);
      await p.goto(MOTION_URL);
      await p.waitFor(() => !!window.fullCreditKY);
      const seen = await pencil(p);
      const drawn = seen.widths.filter((w) => w[2] === 1 && w[1] > 0.02), full = seen.widths.filter((w) => w[2] === 1 && w[1] === 1), last = seen.widths[seen.widths.length - 1];
      check(`pencil underline: once the opening has ended (${seen.gone}ms after the load) a line is drawn from left to right under the bold $3,342 in the first sentence, held, and faded, once. Nothing of it plays while the opening shows, and it takes no room: the sentence never changes size`,
        seen.amount === '$3,342' && seen.early === 0 && drawn.length > 10 && drawn[0][0] >= 0 && full.length > 5 && drawn[0][1] < 1 && last[2] === 0 && seen.pos === 'absolute' && seen.boxes.length === 1 && seen.left === 0,
        JSON.stringify({ amount: seen.amount, early: seen.early, first: seen.widths.slice(0, 3), last, boxes: seen.boxes }));
      await p.close();
      // Ended early with Escape, the line follows soon after.
      const q = await browser.newPage({ width: 1366, height: 650 });
      await front(q);
      await q.goto(MOTION_URL);
      await q.waitFor(() => !!window.fullCreditKY);
      await sleep(400);
      await q.press('Escape');
      const soon = await pencil(q);
      const soonDrawn = soon.widths.filter((w) => w[2] === 1 && w[1] > 0.02);
      check(`pencil underline: when the opening is ended early with Escape, the line is drawn ${soonDrawn.length ? soonDrawn[0][0] : '?'}ms later`, soon.early === 0 && soonDrawn.length > 10 && soonDrawn[0][0] < 700, JSON.stringify({ first: soon.widths.slice(0, 3), early: soon.early }));
      await q.close();
      const off = await openAt(browser, QUIET_URL, { width: 1366, height: 650 });
      const quiet = await off.evaluate(() => ({ cls: document.querySelectorAll('#hero-say strong.penciled').length, anims: document.getAnimations().length }));
      check('pencil underline: with motion off there is no line', quiet.cls === 0 && quiet.anims === 0, JSON.stringify(quiet));
      await off.close();
    } catch (err) { check('pencil underline: ran to the end', false, err.stack || err); }
  }

  // ---- 30. Defects the final review found, each fixed and checked here ----
  if (want(30)) {
    try {
      const on = await openAt(browser, MOTION_URL);
      await front(on);
      // The figures in the two boxes count, as the table's do. They used to fade, because a line was written in several pieces.
      await goStep(on, 2); await motionSettled(on);
      await on.evaluate(() => document.getElementById('stop-up').click());
      await until(on, () => document.querySelectorAll('#give-stay li .roll, #give-leave li .roll').length >= 2);
      const boxes = await on.evaluate(() => ({ counting: document.querySelectorAll('#give-stay li .roll, #give-leave li .roll').length, lines: document.querySelectorAll('#give-stay li, #give-leave li').length }));
      await motionSettled(on);
      check('review: in Step 2, a new stop age makes the figures in the two boxes count to their new values', boxes.counting >= 2 && boxes.lines >= 2, JSON.stringify(boxes));
      // A count keeps to the same words even when it takes over from one in flight, and a table amount that went away is forgotten.
      const stale = await on.evaluate(() => new Promise(async (done) => {
        const frame = () => new Promise((r) => requestAnimationFrame(() => r())), bad = [];
        const words = (n) => (n.querySelector('.rolltext') ? [...n.childNodes].map((c) => (c.nodeType === 3 ? c.nodeValue : [...c.childNodes].map((k) => (k.nodeType === 3 ? k.nodeValue : '$')).join(''))).join('') : n.textContent).replace(/\$[\d,]*/g, '$').replace(/\d+/g, '#');
        document.getElementById('even-all').open = true;
        for (const pick of ['62', '70', '67', '62']) { document.querySelector(`#claim-seg input[value="${pick}"]`).click(); document.getElementById('stop-up').click(); await frame(); await frame();
          for (const n of document.querySelectorAll('#even-grid .even__parts li')) { const over = n.querySelector('.roll'), under = n.querySelector('.rollbox__final'); if (over && under && Math.abs(Number(over.textContent.replace(/[^0-9]/g, '')) - Number(under.textContent.replace(/[^0-9]/g, ''))) > 6000) bad.push(over.textContent + ' to ' + under.textContent + ' in ' + words(n)); } }
        done(bad);
      }));
      await motionSettled(on);
      check('review: changes made faster than a count takes never start a table amount from an unrelated figure', stale.length === 0, stale.join('\n'));
      // A heads-up that goes away after a step change does not fade over the step now showing.
      await goStep(on, 1); await moveRuler(on, 49); await settle(on); await motionSettled(on);
      await goStep(on, 2); await frames(on, 2);
      await on.evaluate(() => { const f = document.getElementById('f-stopAt'); f.dispatchEvent(new Event('change', { bubbles: true })); });
      await goStep(on, 1); await frames(on, 2);
      await moveRuler(on, 55); await until(on, () => !!document.querySelector('.caution--leaving'));
      const ghost = await on.evaluate(() => [...document.querySelectorAll('.caution--leaving')].map((g) => { const r = g.getBoundingClientRect(), lead = document.getElementById('s1-lead').getBoundingClientRect(); return Math.round(r.top) >= Math.round(lead.top) - 2 && Math.round(r.bottom) <= Math.round(lead.bottom + r.height) + 2 && r.left >= lead.left - 2; }));
      await motionSettled(on);
      check('review: after moving between steps, a heads-up that goes away fades out where it stood in the step now showing', ghost.length === 1 && ghost[0] === true, JSON.stringify(ghost));
      // Two saves in a row: the second stamp shows.
      // The second save comes while the first stamp is fully shown. The read waits until the stamp pressed by the second save
      // is 300ms into its own clock, well past the frame on which the old defect hid it.
      const stampFull = () => !document.getElementById('saved-stamp').hidden && getComputedStyle(document.getElementById('saved-stamp')).opacity === '1';
      await on.evaluate(() => { window.scrollTo(0, 0); document.getElementById('btn-save').click(); });
      await until(on, stampFull);
      const second = await on.evaluate(() => { const t = document.timeline.currentTime; document.getElementById('btn-save').click(); return t; });
      await until(on, (t0) => document.getAnimations().some((a) => a.effect && a.effect.target && a.effect.target.id === 'saved-stamp' && a.startTime !== null && a.startTime >= t0 && a.currentTime >= 300), second);
      const stamp = await on.evaluate(() => ({ shown: !document.getElementById('saved-stamp').hidden, opacity: getComputedStyle(document.getElementById('saved-stamp')).opacity }));
      await motionSettled(on);
      const stampEnd = await on.evaluate(() => document.getElementById('saved-stamp').hidden);
      check('review: a second save while the stamp is showing presses a new stamp, which then goes away as usual', stamp.shown && stamp.opacity === '1' && stampEnd, JSON.stringify({ stamp, stampEnd }));
      // New numbers that move the page's own stop age and its flags together do not pop a flag.
      await on.click('#btn-mine'); await settle(on);
      const popped = await on.evaluate(() => new Promise((done) => {
        const f = document.getElementById('f-service'); f.value = '12'; f.dispatchEvent(new Event('input', { bubbles: true }));
        let n = 0, seen = 0; const tick = () => { seen += document.getAnimations().filter((a) => a.effect.target.closest && a.effect.target.closest('#ruler-flags, #ruler-ticks')).length; if (++n < 8) requestAnimationFrame(tick); else done(seen); }; requestAnimationFrame(tick);
      }));
      check('review: typing a new number of years, which redraws the flags, does not pop one', popped === 0, String(popped));
      // Hover adds a move to a step tab and nothing else: no fill is animated that was not before.
      const tabs = await on.evaluate(() => [getComputedStyle(document.querySelector('.stepbtn')).transitionProperty, getComputedStyle(document.querySelector('.barbtn')).transitionProperty, getComputedStyle(document.getElementById('hero-num')).fontVariantNumeric]);
      const sheet = fs.readFileSync(PAGE_FILE, 'utf8');
      check('review: the hover rules give a step tab its old edge transition plus the move, and a top-line button its old fill transition plus the move, and nothing more',
        /html\[data-motion="on"\] \.stepbtn, html\[data-motion="on"\] \.example button \{ transition: border-color var\(--m-fast\) var\(--m-ease\), transform var\(--m-fast\) var\(--m-ease\); \}/.test(sheet) && /html\[data-motion="on"\] \.barbtn \{ transition: background-color var\(--m-fast\) var\(--m-ease\), transform var\(--m-fast\) var\(--m-ease\); \}/.test(sheet), JSON.stringify(tabs));
      check('review: no page errors', on.errors.length === 0, on.errors.join('\n'));
      await on.close();
    } catch (err) { check('review fixes: ran to the end', false, err.stack || err); }
  }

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
          // In view until its effects have started (with motion off, until the page has drawn), then back to the top.
          await both('the chart and How This Pension Is Figured come into view (bars, show your work)', async (p) => { await p.evaluate(() => document.getElementById('s1-formula').scrollIntoView({ block: 'center' }));
            if (p === on) await until(p, isAnimating, '#c1-plot .col, #s1-formula .facts > div'); else await settle(p); await p.evaluate(() => window.scrollTo(0, 0)); },
            async (p) => ({ 'step 1': await seenText(p) }));
        }
        if (state.even) {
          await both('Stop Working At and the Social Security picker change (glide)', async (p) => { await goStep(p, 2); await p.evaluate(() => { document.getElementById('even-all').open = true; document.getElementById('stop-up').click(); }); await settle(p);
            await p.evaluate(() => document.querySelector('#claim-seg input[value="62"]').click()); }, async (p) => ({ 'step 2': await seenText(p) }));
          // The example runs Play The Years to its end. The others are taken over part way with the End key, which also ends at 85.
          // With motion on: the example waits for the run to end by itself, the others for the marker to be under way before End takes over.
          // With motion off the button has already put the marker at 85.
          await both('Play The Years runs' + (plan.key === 'example' ? ' to 85' : ' and the End key takes over'), async (p) => {
            await p.evaluate(() => document.getElementById('years-play').click());
            if (plan.key === 'example') { if (p === on) await p.waitFor(() => document.getElementById('years-play').textContent === 'Replay' && !document.getAnimations().some((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark')), { timeout: 15000 }); }
            else { if (p === on) await until(p, () => document.getElementById('years-tab').textContent !== document.getElementById('years-age').min); await p.evaluate(() => document.getElementById('years-age').focus()); await p.press('End'); }
          }, async (p) => ({ 'step 2': await seenText(p), marker: await p.evaluate(() => document.getElementById('years-age').value + ' ' + document.getElementById('years-tab').textContent) }));
        }
        if (state.leave) await both('Leave is picked in the summary and in Step 3 (bars)', async (p) => { await goStep(p, 3); await p.evaluate(() => document.querySelector('input[name="plan-step3"][value="B"]').click()); });
        // both() waits for every effect to end after the act, the stamp included.
        await both('the plan is saved (stamp)', async (p) => { await p.evaluate(() => window.scrollTo(0, 0)); await p.click('#btn-save'); await p.waitForDownload({ timeout: 10000 }); });
        const left = await on.evaluate(() => ({ overlays: document.querySelectorAll('.roll, .rolltext, .ghost').length, stamp: !document.getElementById('saved-stamp').hidden, running: window.fullCreditKY.motion().running, anims: document.getAnimations().length }));
        check(`parity, ${plan.name}: after each effect settles the visible text is the same with motion on and off (${stages.length} stages: ${stages.join('; ')})`,
          problems.length === 0 && start['step 1'].length > 500 && same(left, { overlays: 0, stamp: false, running: 0, anims: 0 }), problems.slice(0, 4).join('\n') || JSON.stringify(left));
      }
      check('parity: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('parity: ran to the end', false, err.stack || err); }
  }

  // ---- 19. No layout shift ----
  // While an effect plays, no piece of the page may change its layout box, and the browser must report no layout
  // shift. A layout box is where the page puts a piece before any transform, so a flag that pops or a marker that
  // slides does not count, and a piece that is pushed, widened or wrapped does. The watch starts on the frame after
  // the action, once the page has drawn its own answer to it (a longer sentence, a new status line): what is
  // measured is the effect, from there to the frame it ends. The boxes it ends on must also be the boxes the page
  // has with motion off after the same action.
  if (want(19)) {
    try {
      const FIRST = ['#notice-top', '.bar__note', '.bar__nav', '#btn-save', '.book', '.cover', '.plate', '#book-name', '.plate__lede', '#built-for', '.page', '#example-banner', '#file-status', '#hero', '#hero-num', '#hero-unit', '#hero-say',
        '.pick', '.pick label', '.ruler', '#ruler-age', '#ruler-tab', '#ruler-flags', '.flag', '.flag b', '#paths', '#path-stay', '#path-leave', '#path-stay-body .path__big b', '#path-leave-body .path__big b', '.path__line', '.paths__go',
        '#stripbar', '#strip', '.tile', '.tile__value', '.tile__note', 'nav.steps', '.stepbtn'];
      const STEP1 = ['#s1-lead', '#c1', '#c1-plot', '#c1-readout', '#s1-formula', '#s1-formula .facts > div', '#s1-formula dd', '#s1-aside .card'];
      const STEP2 = ['#s2-lead', '#s2-even', '.evenpick', '#even-say', '#even-say > .even__line', '#even-where', '.even__give', '.even__give li', '#years', '.years__head', '#years-play', '#years-plot', '.ytrack', '.ytrack__head', '.ytrack__name', '.ytrack__sum', '.ytrack__plot',
        '.years__mark', '#years-tab', '#even-all', '.even__row', '.even__cell', '.even__amt', '#s2-main', '.plan', '.cov__bar'];
      const STEP3 = ['#s3-lead', '#c4', '.cov__row', '.cov__bar', '.way', '.way__big'];
      // The layout box of every piece, and a watcher that reads them every frame and listens for layout shifts.
      const install = (p) => p.evaluate(() => {
        // Places are read as whole pixels from each piece's measuring parent. A card that is being faded up becomes a measuring
        // parent for that moment, which would change how the same place rounds. So, for this check only, every card is made
        // one all the time, on both pages. It changes where nothing is drawn.
        document.head.appendChild(Object.assign(document.createElement('style'), { textContent: '.card, .chart, .caution { position: relative; }' }));
        // offsetLeft is measured from the inside of the parent's border, so each parent's border is added on the way up. A card that is
        // being faded up becomes such a parent for the moment, and without its border in the sum everything inside it would read 1px off.
        const box = (el) => { let x = 0, y = 0, n = el; while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; if (n) { x += n.clientLeft; y += n.clientTop; } } return x + ' ' + y + ' ' + el.offsetWidth + ' ' + el.offsetHeight; };
        const boxes = (sels) => { const out = {}; for (const sel of sels) out[sel] = [...document.querySelectorAll(sel)].map(box).join(' | '); return out; };
        const shifts = [];
        try { new PerformanceObserver((list) => { for (const e of list.getEntries()) shifts.push({ at: e.startTime, value: e.value, input: e.hadRecentInput }); }).observe({ type: 'layout-shift', buffered: true }); } catch (e) { shifts.push({ at: -1, value: -1 }); }
        window.__watch = {
          boxes,
          // Read the boxes now, then on every frame until no effect has been in flight for six frames (and at least minMs).
          run: (sels, minMs) => new Promise((done) => {
            const first = boxes(sels), t0 = performance.now(), moved = [];
            let frames = 0, calm = 0, busy = 0;
            const tick = () => {
              frames++;
              const now = boxes(sels);
              for (const sel of sels) if (now[sel] !== first[sel] && !moved.some((m) => m.sel === sel)) moved.push({ sel, frame: frames, was: first[sel].slice(0, 160), now: now[sel].slice(0, 160) });
              const live = document.getAnimations().length + window.fullCreditKY.motion().running;
              if (live) { busy++; calm = 0; } else calm++;
              if ((calm >= 6 && performance.now() - t0 >= minMs) || performance.now() - t0 > 9000) done({ frames, busy, moved, shifts: shifts.filter((s) => s.at > t0), ms: Math.round(performance.now() - t0), last: now });
              else requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }),
        };
      });
      // act runs on both pages. On the motion page the watch then runs to the end of the effect.
      const during = async (label, size, on, off, sels, act, minMs = 0, mustPlay = true) => {
        await front(off); await act(off); await settle(off); await settle(off);
        await front(on); await act(on);
        await on.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(true))));   // the page's own redraw
        const seen = await on.evaluate((sels, minMs) => window.__watch.run(sels, minMs), sels, minMs);
        const quiet = await off.evaluate((sels) => window.__watch.boxes(sels), sels);
        const differs = sels.filter((sel) => seen.last[sel] !== quiet[sel]);
        check(`no layout shift, ${size}: ${label} (${sels.length} kinds of piece watched for ${seen.frames} frames, ${seen.busy} of them with an effect playing)`,
          seen.moved.length === 0 && seen.shifts.length === 0 && differs.length === 0 && (!mustPlay || seen.busy > 0),
          seen.moved.slice(0, 5).map((m) => `${m.sel} moved at frame ${m.frame}\n  was ${m.was}\n  now ${m.now}`).concat(seen.shifts.slice(0, 3).map((s) => `a layout shift of ${s.value} at ${Math.round(s.at)}ms`),
            differs.slice(0, 5).map((sel) => `${sel} ends differently from motion off\n  on:  ${String(seen.last[sel]).slice(0, 160)}\n  off: ${String(quiet[sel]).slice(0, 160)}`), mustPlay && !seen.busy ? ['no effect played'] : []).join('\n'));
      };
      for (const [width, height, mobile] of [[1366, 650, false], [390, 664, true]]) {
        const size = `${width} by ${height}`;
        // The opening plays as the page opens, so the watch starts straight after the load and lasts the whole of it.
        const on = await browser.newPage({ width, height, mobile }), off = await openAt(browser, QUIET_URL, { width, height, mobile });
        await install(off);
        await front(on);
        await on.goto(MOTION_URL);
        // The page fills in its content as it loads, and the browser reports that as a layout shift (the cover's label and
        // the big number move down) on the first frame it draws after the load, with motion off as well as on. That is the
        // page arriving, not an effect, and on a fast machine the load event can come just before it. So the watch starts
        // once the page has drawn that frame: the second of two animation frames runs after the first one has been drawn.
        await settle(on);
        await install(on);
        const opening = await on.evaluate((sels) => window.__watch.run(sels, 6200), FIRST), plain = await off.evaluate((sels) => window.__watch.boxes(sels), FIRST);
        const openDiff = FIRST.filter((sel) => opening.last[sel] !== plain[sel]);
        check(`no layout shift, ${size}: while the opening plays as the page opens (${opening.busy} frames with an effect playing)`, opening.moved.length === 0 && opening.shifts.length === 0 && openDiff.length === 0 && opening.busy > 0,
          JSON.stringify({ moved: opening.moved.slice(0, 4), shifts: opening.shifts.slice(0, 3), openDiff }));
        const span = await on.evaluate(() => [Number(document.getElementById('ruler-age').min), Number(document.getElementById('ruler-age').max)]);
        await during('while the amounts roll after the ruler moves down', size, on, off, FIRST, (p) => moveRuler(p, 49));
        // The second move is made once the first count is under way (with motion off there is none, so once the page has drawn).
        await during('while a flag pops on the way up and the amounts roll again from a second move made mid-count', size, on, off, FIRST, async (p) => { await moveRuler(p, span[1]); if (p === on) await until(p, () => document.querySelectorAll('.roll').length > 0); else await settle(p); await moveRuler(p, 52); });
        // A count is drawn in the finished amount's box. Coming down from a longer number ($1,607 to $789) it must still fit, or it would run over the words after it.
        {
          await moveRuler(on, 49); await settle(on); await motionSettled(on);
          const fit = await on.evaluate(() => new Promise((done) => {
            const r = document.getElementById('ruler-age'), out = { frames: 0, counts: 0, over: [], from: document.getElementById('strip-left').textContent };
            r.value = '55'; r.dispatchEvent(new Event('input', { bubbles: true }));
            const tick = () => {
              for (const box of document.querySelectorAll('.rollbox')) { const c = box.querySelector('.roll > span').getBoundingClientRect(), f = box.querySelector('.rollbox__final').getBoundingClientRect(); out.counts++;
                if (c.width > f.width + 0.6) out.over.push(box.querySelector('.roll').textContent + ' over ' + box.querySelector('.rollbox__final').textContent); }
              if (++out.frames < 30) requestAnimationFrame(tick); else done({ ...out, to: document.getElementById('strip-left').textContent });
            };
            requestAnimationFrame(tick);
          }));
          check(`no layout shift, ${size}: a count never has more digits than the amount it is counting to, so it stays inside that amount's box (Left To Plan For going from ${fit.from} to ${fit.to})`,
            fit.counts > 20 && fit.over.length === 0 && /^\$\d,\d{3} at \d+$/.test(fit.from) && /^\$\d{3} at \d+$/.test(fit.to), JSON.stringify({ counts: fit.counts, over: fit.over.slice(0, 6) }));
          await moveRuler(off, 49); await settle(off); await moveRuler(off, 55); await settle(off); await motionSettled(on);
        }
        await during('while the chart\'s bars fill and How This Pension Is Figured is penciled in', size, on, off, FIRST.concat(STEP1), (p) => p.evaluate(() => document.getElementById('s1-formula').scrollIntoView({ block: 'center' })), 1300);
        for (const p of [on, off]) { await goStep(p, 2); await p.evaluate(() => { document.getElementById('even-all').open = true; }); await settle(p); }
        await motionSettled(on);
        await during('while the comparison glides to a new stop age', size, on, off, FIRST.concat(STEP2), (p) => p.evaluate(() => document.getElementById('stop-up').click()));
        await during('while the comparison glides to a new Social Security age', size, on, off, FIRST.concat(STEP2), (p) => p.evaluate(() => document.querySelector('#claim-seg input[value="62"]').click()));
        await during('while Play The Years runs from the stop age to 85', size, on, off, FIRST.concat(STEP2), (p) => p.evaluate(() => { document.getElementById('years').scrollIntoView({ block: 'center' }); document.getElementById('years-play').click(); }), 6200);
        await during('while the plan and income bars fill lower down Step 2', size, on, off, FIRST.concat(STEP2), (p) => p.evaluate(() => document.getElementById('s2-plans').scrollIntoView({ block: 'center' })), 600, false);
        for (const p of [on, off]) { await goStep(p, 3); await settle(p); }
        await during('while Step 3\'s income bars fill and its amounts change for Leave', size, on, off, FIRST.concat(STEP3), (p) => p.evaluate(() => document.querySelector('input[name="plan-step3"][value="B"]').click()), 600, false);
        await during('while the Saved stamp is pressed on and fades', size, on, off, FIRST.concat(STEP3), async (p) => { await p.evaluate(() => window.scrollTo(0, 0)); await p.evaluate(() => document.getElementById('btn-save').click()); }, 1500);
        check(`no layout shift, ${size}: no page errors`, on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
        await on.close(); await off.close();
      }
    } catch (err) { check('no layout shift: ran to the end', false, err.stack || err); }
  }

  // ---- 20. Stress ----
  // 200 things done in quick succession, three to a frame, with motion on: ruler moves, stop ages, Social Security
  // picks and Stay or Leave switches, drawn from a fixed seed so a failure can be repeated. The same list is then
  // done to a page with motion off. Once the motion page has settled the two must be the same page.
  if (want(20)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const range = await on.evaluate(() => ({ min: Number(document.getElementById('ruler-age').min), max: Number(document.getElementById('ruler-age').max), stopMin: Number(document.getElementById('f-stopAt').min), stopMax: Number(document.getElementById('f-stopAt').max) }));
      let seed = 20261120;
      const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      const pick = (a, b) => a + Math.floor(rnd() * (b - a + 1));
      const makeList = () => Array.from({ length: 200 }, () => { const k = rnd(); return k < 0.4 ? ['ruler', pick(range.min, range.max)] : k < 0.65 ? ['stop', pick(range.stopMin, range.stopMax)] : k < 0.85 ? ['claim', [62, 67, 70][pick(0, 2)]] : ['plan', rnd() < 0.5 ? 'A' : 'B']; });
      const run = (p, list) => p.evaluate((list) => new Promise((done) => {
        const fire = (el) => el.dispatchEvent(new Event('input', { bubbles: true }));
        const doOne = ([what, v]) => {
          if (what === 'ruler') { const r = document.getElementById('ruler-age'); r.value = String(v); fire(r); }
          else if (what === 'stop') { const f = document.getElementById('f-stopAt'); f.value = String(v); fire(f); f.dispatchEvent(new Event('change', { bubbles: true })); }
          else if (what === 'claim') document.querySelector(`#claim-seg input[value="${v}"]`).click();
          else { const r = document.querySelector(`input[name="plan-strip"][value="${v}"]`); if (!r.disabled) r.click(); }
        };
        let i = 0, most = 0;
        const frame = () => {
          for (let k = 0; k < 3 && i < list.length; k++) doOne(list[i++]);
          most = Math.max(most, document.getAnimations().length + window.fullCreditKY.motion().running);
          if (i < list.length) requestAnimationFrame(frame); else done(most);
        };
        frame();
      }), list);
      const state = (p) => p.evaluate(() => ({ snap: window.fullCreditKY.snapshot(), ruler: document.getElementById('ruler-age').value, stop: document.getElementById('f-stopAt').value, claim: (document.querySelector('#claim-seg input:checked') || {}).value,
        years: document.getElementById('years-age').value + ' ' + document.getElementById('years-tab').textContent + ' ' + document.getElementById('years-play').textContent, overlays: document.querySelectorAll('.roll, .rolltext, .ghost').length }));
      for (const step of [1, 2]) {
        const list = makeList(), counts = list.reduce((n, [w]) => ({ ...n, [w]: (n[w] || 0) + 1 }), {});
        for (const p of [on, off]) { await goStep(p, step); if (step === 2) await p.evaluate(() => { document.getElementById('even-all').open = true; }); }
        await front(off); await run(off, list); await settle(off);
        await front(on);
        const most = await run(on, list);
        await settle(on); await motionSettled(on);
        const a = await allText(on), sa = await state(on);
        await front(off);
        const b = await allText(off), sb = await state(off);
        const diffs = textDiffs(a, b);
        check(`stress, with Step ${step} showing: after 200 quick changes (${counts.ruler} ruler moves, ${counts.stop} stop ages, ${counts.claim} Social Security picks, ${counts.plan} Stay or Leave switches, up to ${most} effects at once) the settled page is the same as with motion off`,
          diffs.length === 0 && same(sa, sb) && sa.overlays === 0 && most > 0, diffs.slice(0, 3).join('\n') || `${JSON.stringify(sa)}\n${JSON.stringify(sb)}`);
      }
      check('stress: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('stress: ran to the end', false, err.stack || err); }
  }

  // ---- 21. Play The Years numbers ----
  // For each teacher, at the first, the opening and the last stop age and at each Social Security age in the picker,
  // the marker is put on every age from the stop age to 85. Each track's total must be calc.js's at(age) for that
  // path, worked out here in Node. The totals at the same-age row's age and at 85 must be the table's figures.
  if (want(21)) {
    try {
      const page = await openAt(browser, MOTION_URL);
      for (const plan of PLANS) {
        await loadPlan(page, tmp, plan);
        await goStep(page, 2);
        const shown = await page.evaluate(() => !document.getElementById('s2-even').hidden);
        if (plan.key === 'blank') {
          const blank = await page.evaluate(() => ({ years: document.getElementById('years').getClientRects().length, sums: document.getElementById('years-sum-stay').textContent + document.getElementById('years-sum-leave').textContent }));
          check(`play the years numbers, ${plan.name}: there is no comparison, so the block is hidden`, !shown && blank.years === 0, JSON.stringify(blank));
          continue;
        }
        const w = workOut(plan.data), wrong = [];
        let cases = 0, totals = 0;
        const box = await page.evaluate(() => ({ min: Number(document.getElementById('f-stopAt').min), max: Number(document.getElementById('f-stopAt').max), open: Number(document.getElementById('f-stopAt').value), claims: [...document.querySelectorAll('#claim-seg input')].map((r) => Number(r.value)) }));
        for (const stop of [...new Set([box.min, box.open, box.max])]) {
          for (const claim of box.claims) {
            const seen = await page.evaluate((stop, claim) => {
              const f = document.getElementById('f-stopAt'), fire = (el, type) => el.dispatchEvent(new Event(type, { bubbles: true }));
              f.value = String(stop); fire(f, 'input'); fire(f, 'change');
              document.querySelector(`#claim-seg input[value="${claim}"]`).click();
              const slider = document.getElementById('years-age'), rows = {}, out = { stop: Number(slider.min), ages: [], table: {} };
              for (let age = Number(slider.min); age <= 85; age++) { slider.value = String(age); fire(slider, 'input');
                out.ages.push([age, document.getElementById('years-tab').textContent, document.getElementById('years-sum-stay').textContent, document.getElementById('years-sum-leave').textContent, document.getElementById('years-say-stay').textContent, document.getElementById('years-say-leave').textContent]); }
              for (const row of document.querySelectorAll('#even-grid .even__row')) { const label = row.querySelector('.even__label'), m = label && /^Each month at (\d+)/.exec(label.textContent); if (m) out.table[m[1]] = [...row.querySelectorAll('.even__amt b')].map((b) => (b.querySelector('.rollbox__final') || b).textContent); }   // the amount itself, not a count passing over it
              return out;
            }, stop, claim);
            const e = pathsAt(w.s, stop, claim), at = Math.max(e.stay.allAge, e.leave.allAge);
            cases++;
            if (seen.stop !== stop || seen.ages.length !== 85 - stop + 1) wrong.push(`stop ${stop}, Social Security at ${claim}: the track runs from ${seen.stop} with ${seen.ages.length} ages`);
            for (const [age, tab, stay, leave, sayStay, sayLeave] of seen.ages) {
              totals += 2;
              const want = [usd(e.stay.at(age).total), usd(e.leave.at(age).total)];
              if (tab !== String(age) || stay !== want[0] || leave !== want[1] || sayStay !== want[0] || sayLeave !== want[1]) wrong.push(`stop ${stop}, Social Security at ${claim}, age ${age}: the tracks say ${stay} and ${leave}, calc.js says ${want.join(' and ')}`);
            }
            for (const age of [at, 85]) {
              const row = seen.table[String(age)], track = seen.ages.find((x) => x[0] === age);
              if (!row || !track || row[0] !== track[2] || row[1] !== track[3]) wrong.push(`stop ${stop}, Social Security at ${claim}: the table's row at ${age} says ${row}, the tracks say ${track && track.slice(2, 4)}`);
            }
          }
        }
        check(`play the years numbers, ${plan.name}: at ${cases} pairs of stop age and Social Security age, all ${totals} track totals are calc.js's at(age), and the totals at the same-age row's age and at 85 are the figures in See Every Number`,
          shown && wrong.length === 0 && cases >= 3 && totals > 100, wrong.slice(0, 6).join('\n'));
      }
      check('play the years numbers: no page errors', page.errors.length === 0, page.errors.join('\n'));
      await page.close();
    } catch (err) { check('play the years numbers: ran to the end', false, err.stack || err); }
  }

  // ---- 22. Pause and reduced motion ----
  // With motion off by any of its three routes, a long list of things is done and after each one nothing may be
  // animating: not at once, not a frame later, not a fifth of a second later. Then, with motion on, Pause Motion is
  // pressed while effects are in flight, and the page must be in its finished state at once.
  if (want(22)) {
    try {
      // Everything a reader can do that starts an effect when motion is on. Each returns once it has been done.
      const ACTS = [
        ['the ruler is moved across a flag', () => { const r = document.getElementById('ruler-age'); r.value = '49'; r.dispatchEvent(new Event('input', { bubbles: true })); r.value = '58'; r.dispatchEvent(new Event('input', { bubbles: true })); }],
        ['a point on the ruler is clicked', () => { const r = document.getElementById('ruler-age'), b = r.getBoundingClientRect(); r.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: b.left + b.width * 0.3, clientY: b.top + 10 })); r.value = '41'; r.dispatchEvent(new Event('input', { bubbles: true })); }],
        ['How This Pension Is Figured is scrolled into view', () => document.getElementById('s1-formula').scrollIntoView({ block: 'center' })],
        ['Table View is opened under the chart', () => { document.querySelector('#c1 details.tview').open = true; }],
        ['Rules And Sources is opened', () => document.querySelector('.foot [data-open="dlg-rules"]').click()],
        ['Rules And Sources is closed', () => document.querySelector('#dlg-rules [data-close]').click()],
        ['About is opened', () => document.querySelector('.foot [data-open="dlg-about"]').click()],
        ['About is closed', () => document.querySelector('#dlg-about [data-close]').click()],
        ['Step 2 is opened', () => document.querySelector('.stepbtn[data-step="2"]').click()],
        ['Stop Working At goes up a year', () => document.getElementById('stop-up').click()],
        ['Social Security is set to 62', () => document.querySelector('#claim-seg input[value="62"]').click()],
        ['See Every Number is opened', () => { document.getElementById('even-all').open = true; }],
        ['Play The Years is pressed', () => document.getElementById('years-play').click()],
        ['the Play The Years marker is moved', () => { const i = document.getElementById('years-age'); i.value = '66'; i.dispatchEvent(new Event('input', { bubbles: true })); }],
        ['the plan cards are scrolled into view', () => document.getElementById('s2-plans').scrollIntoView({ block: 'center' })],
        ['Roll It Over is picked', () => document.querySelector('input[name="acctChoice"][value="rollover"]').click()],
        ['Leave It In TRS is picked', () => document.querySelector('input[name="acctChoice"][value="leave"]').click()],
        ['Step 3 is opened', () => document.querySelector('.stepbtn[data-step="3"]').click()],
        ['Leave is picked', () => document.querySelector('input[name="plan-step3"][value="B"]').click()],
        ['the yearly return is changed', () => { const f = document.getElementById('f-returnPct'); f.value = '4'; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); }],
        ['Your Numbers is folded and unfolded', () => { const d = document.getElementById('s3-numbers'); d.open = !d.open; d.open = true; }],
        ['Stay is picked in the summary', () => document.querySelector('input[name="plan-strip"][value="A"]').click()],
        ['the plan is saved', () => document.getElementById('btn-save').click()],
        ['Step 1 is opened and the page is scrolled to the top and back down', () => { document.querySelector('.stepbtn[data-step="1"]').click(); window.scrollTo(0, 0); window.scrollTo(0, document.documentElement.scrollHeight); }],
      ];
      // The list is written into the code the browser is asked to run. The page's own policy forbids eval, as it should.
      const runActs = (p) => p.evaluate(`(async () => {
        const acts = [${ACTS.map(([label, fn]) => `[${JSON.stringify(label)}, ${String(fn)}]`).join(', ')}];
        const count = () => document.getAnimations().length + window.fullCreditKY.motion().running, bad = [];
        const frame = () => new Promise((r) => requestAnimationFrame(() => r())), wait = (ms) => new Promise((r) => setTimeout(r, ms));
        for (const [label, act] of acts) {
          try { act(); } catch (e) { bad.push(label + ': could not be done, ' + e.message); continue; }
          const now = count(); await frame(); const next = count(); await frame(); await wait(200); const later = count();
          if (now + next + later) bad.push(label + ': ' + now + ' animating at once, ' + next + ' a frame later, ' + later + ' after a fifth of a second');
        }
        return { bad, attr: document.documentElement.getAttribute('data-motion'), overlays: document.querySelectorAll('.roll, .rolltext, .ghost').length, stamp: !document.getElementById('saved-stamp').hidden };
      })()`);
      const MODES = [
        ['Pause Motion picked', MOTION_URL, null, async (p) => { await p.click('.bar__nav > [data-motion-toggle]'); }],
        ['?motion=off on the address', QUIET_URL, null, null],
        ['a device that asks for less motion', MOTION_URL, (p) => p.emulateMedia({ features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }), null],
      ];
      for (const [mode, url, before, after] of MODES) {
        const p = await openAt(browser, url, { before });
        if (after) await after(p);
        await front(p);
        const r = await runActs(p);
        check(`pause, ${mode}: after each of ${ACTS.length} interactions nothing is animating, and no count, copy or stamp is on the page`,
          r.attr === 'off' && r.bad.length === 0 && r.overlays === 0 && !r.stamp && p.errors.length === 0, r.bad.concat(p.errors).join('\n') || JSON.stringify(r));
        await p.close();
      }
      // The same list with motion on must start effects, or the three results above would prove nothing.
      const live = await openAt(browser, MOTION_URL);
      await front(live);
      const moving = await runActs(live);
      check(`pause: with motion on the same ${ACTS.length} interactions do start effects (${moving.bad.length} of them had something animating)`, moving.attr === 'on' && moving.bad.length >= 8 && live.errors.length === 0, moving.bad.concat(live.errors).join('\n'));
      await live.close();

      // Pausing in the middle of everything at once.
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      const stir = (p) => p.evaluate(() => {
        const r = document.getElementById('ruler-age');
        document.querySelector('.stepbtn[data-step="2"]').click();
        document.getElementById('even-all').open = true;
        r.value = '49'; r.dispatchEvent(new Event('input', { bubbles: true }));
        document.getElementById('stop-up').click();
        document.querySelector('#claim-seg input[value="70"]').click();
        document.getElementById('years-play').click();
        document.getElementById('btn-save').click();
      });
      const facts = (p) => p.evaluate(() => ({ strip: document.getElementById('strip').textContent.replace(/\s+/g, ' ').trim(), say: document.getElementById('even-say').textContent, gives: document.getElementById('give-stay').textContent + ' | ' + document.getElementById('give-leave').textContent,
        grid: document.getElementById('even-grid').textContent, years: [document.getElementById('years-age').value, document.getElementById('years-tab').textContent, document.getElementById('years-play').textContent, document.getElementById('years-sum-stay').textContent, document.getElementById('years-sum-leave').textContent].join(' '),
        marks: [...document.querySelectorAll('.years__mark')].map((m) => m.style.transform).join(' ') }));
      await front(off); await stir(off); await settle(off);
      await front(on); await stir(on);
      // Wait until everything set going is under way: counts and copies on the page, the stamp showing, Play The Years moving.
      await until(on, () => document.querySelectorAll('.roll, .ghost').length > 3 && !document.getElementById('saved-stamp').hidden
        && document.getAnimations().some((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark') && a.currentTime > 0));
      const mid = await on.evaluate(() => ({ anims: document.getAnimations().length, running: window.fullCreditKY.motion().running, overlays: document.querySelectorAll('.roll, .ghost').length, stamp: !document.getElementById('saved-stamp').hidden, tab: document.getElementById('years-tab').textContent }));
      // Press Pause Motion and look in the same breath, before another frame can be drawn.
      const paused = await on.evaluate(() => { document.querySelector('.bar__nav > [data-motion-toggle]').click();
        return { attr: document.documentElement.getAttribute('data-motion'), anims: document.getAnimations().length, running: window.fullCreditKY.motion().running, overlays: document.querySelectorAll('.roll, .rolltext, .ghost').length, stamp: !document.getElementById('saved-stamp').hidden }; });
      const a = await facts(on), b = await facts(off);
      check(`pause: Pause Motion pressed mid-effect (${mid.anims} animations, ${mid.overlays} counts and copies, the stamp showing, Play The Years at ${mid.tab}) ends them all at once`,
        mid.anims > 5 && mid.running > 5 && mid.overlays > 3 && mid.stamp && Number(mid.tab) < 85 && same(paused, { attr: 'off', anims: 0, running: 0, overlays: 0, stamp: false }), `${JSON.stringify(mid)}\n${JSON.stringify(paused)}`);
      check('pause: what is left is the finished state: every amount, the headline, the boxes, the table and Play The Years at 85 reading "Replay", the same as a page that had motion off throughout',
        same(a, b) && a.years.startsWith('85 85 Replay'), Object.keys(a).filter((k) => a[k] !== b[k]).map((k) => `${k}\n  paused: ${String(a[k]).slice(0, 200)}\n  off:    ${String(b[k]).slice(0, 200)}`).join('\n'));
      check('pause: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('pause: ran to the end', false, err.stack || err); }
  }

  // ---- 23. Nothing left running ----
  // Every animation the page starts is noted as it is made. After a burst of everything, ending with Play The Years,
  // the page is left alone for ten seconds. Then nothing may be animating, and nothing ever started may repeat.
  if (want(23)) {
    try {
      const spy = (p) => p._send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const made = []; window.__made = made; const real = Element.prototype.animate;
        Element.prototype.animate = function (frames, opts) { const a = real.call(this, frames, opts); made.push(a); return a; }; })();` });
      const page = await openAt(browser, MOTION_URL, { before: spy });
      await front(page);
      await page.evaluate(() => new Promise(async (done) => {
        const frame = () => new Promise((r) => requestAnimationFrame(() => r())), fire = (el) => el.dispatchEvent(new Event('input', { bubbles: true }));
        const r = document.getElementById('ruler-age');
        for (const age of [49, 60, 44, 52]) { r.value = String(age); fire(r); await frame(); }
        document.getElementById('s1-formula').scrollIntoView({ block: 'center' }); await frame();
        document.getElementById('btn-save').click(); await frame();
        document.querySelector('.stepbtn[data-step="3"]').click(); await frame();
        document.querySelector('.stepbtn[data-step="2"]').click(); await frame();
        document.getElementById('stop-up').click(); await frame();
        document.querySelector('#claim-seg input[value="62"]').click(); await frame();
        document.getElementById('years').scrollIntoView({ block: 'center' });
        document.getElementById('years-play').click();   // the last input: six seconds of it
        done(true);
      }));
      const seen = [];
      for (let i = 0; i < 20; i++) { await sleep(500); seen.push(await page.evaluate(() => ({ anims: document.getAnimations().length, running: window.fullCreditKY.motion().running, forever: document.getAnimations().filter((a) => a.effect.getComputedTiming().iterations === Infinity).length }))); }
      const end = await page.evaluate(() => ({ anims: document.getAnimations().map((a) => a.playState + ' ' + (a.animationName || a.transitionProperty || 'script')), running: window.fullCreditKY.motion().running, made: window.__made.length,
        states: [...new Set(window.__made.map((a) => a.playState))], forever: window.__made.filter((a) => !a.effect || a.effect.getTiming().iterations !== 1).length,
        longest: Math.max(...window.__made.map((a) => (a.effect ? a.effect.getComputedTiming().endTime : 0))), tab: document.getElementById('years-tab').textContent,
        sheet: [...document.styleSheets].flatMap((sh) => [...sh.cssRules]).map((r) => r.cssText).filter((t) => /infinite|animation-iteration-count/.test(t)).length }));
      check(`nothing left running: ten seconds after the last input no animation is running or held (${end.made} were started by the script, the longest ${Math.round(end.longest)}ms), and Play The Years has ended at 85`,
        end.anims.length === 0 && end.running === 0 && end.made > 40 && end.states.every((st) => st === 'finished' || st === 'idle') && end.tab === '85' && end.longest <= 6600 && seen[seen.length - 1].anims === 0, JSON.stringify(end));
      check('nothing left running: every animation the script started plays exactly once, none seen along the way repeats forever, and the style sheet has no rule that repeats one',
        end.forever === 0 && end.sheet === 0 && seen.every((x) => x.forever === 0), JSON.stringify({ forever: end.forever, sheet: end.sheet }));
      check('nothing left running: no page errors', page.errors.length === 0, page.errors.join('\n'));
      await page.close();
    } catch (err) { check('nothing left running: ran to the end', false, err.stack || err); }
  }

  // ---- 24. Save and open ----
  if (want(24)) {
    try {
      // Every way a page can keep something on the device is counted, from before the page's own scripts run.
      const spy = (p) => p._send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const calls = []; window.__stored = calls; const note = (what) => { calls.push(what); };
        for (const m of ['getItem', 'setItem', 'removeItem', 'clear', 'key']) { const real = Storage.prototype[m]; Storage.prototype[m] = function (...a) { note('Storage.' + m); return real.apply(this, a); }; }
        for (const name of ['localStorage', 'sessionStorage', 'indexedDB', 'caches', 'cookieStore']) { const d = Object.getOwnPropertyDescriptor(window, name) || Object.getOwnPropertyDescriptor(Window.prototype, name);
          if (d && d.get) Object.defineProperty(window, name, { configurable: true, get() { note(name); return d.get.call(window); } }); }
        const c = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
        Object.defineProperty(document, 'cookie', { configurable: true, get() { note('cookie read'); return c.get.call(document); }, set(v) { note('cookie write'); c.set.call(document, v); } });
        // One clock for both pages, so two saves can be compared byte for byte.
        const Real = Date; window.Date = class extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.UTC(2026, 10, 20, 15, 0, 0)); } static now() { return Real.UTC(2026, 10, 20, 15, 0, 0); } };
      })();` });
      const on = await openAt(browser, MOTION_URL, { before: spy }), off = await openAt(browser, QUIET_URL, { before: spy });
      const save = async (p) => { await p.click('#btn-save'); const got = await p.waitForDownload({ timeout: 10000 }); return { name: got.suggestedFilename, bytes: fs.readFileSync(got.path) }; };
      // Save while amounts are still counting.
      for (const p of [off, on]) { await front(p); await moveRuler(p, 58); await p.evaluate(() => document.querySelector('input[name="acctChoice"][value="rollover"]').click()); }
      const mid = await on.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(document.querySelectorAll('.roll').length)))));
      const a = await save(on);
      await front(off);
      const b = await save(off);
      let parsed = null;
      try { parsed = JSON.parse(a.bytes.toString('utf8')); } catch { /* reported below */ }
      check(`save and open: a plan saved with motion on, while ${mid} amounts were still counting, is byte for byte the file saved with motion off (${a.bytes.length} bytes), and the file says nothing about motion`,
        mid > 0 && a.bytes.equals(b.bytes) && a.name === b.name && !!parsed && same(Object.keys(parsed), ['app', 'version', 'savedAt', 'isExample', 'data']) && parsed.data.retireAge === 58 && !/motion/i.test(a.bytes.toString('utf8')),
        `${a.name} ${a.bytes.length} bytes, ${b.name} ${b.bytes.length} bytes\n${a.bytes.toString('utf8').slice(0, 300)}`);
      // Open another teacher's file while everything is moving.
      const other = PLANS[1], file = path.join(tmp, 'motion-open-mid.json');
      fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: other.data }, null, 2));
      const stir = (p) => p.evaluate(() => { const r = document.getElementById('ruler-age'); document.querySelector('.stepbtn[data-step="2"]').click(); document.getElementById('even-all').open = true;
        r.value = '49'; r.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('stop-up').click(); document.getElementById('years-play').click(); });
      await front(off); await stir(off); await off.setInputFiles('#file-input', [file]); await settle(off);
      await front(on); await stir(on);
      const before = await on.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r({ anims: document.getAnimations().length, counts: document.querySelectorAll('.roll').length, tab: document.getElementById('years-tab').textContent })))));
      await on.setInputFiles('#file-input', [file]);
      await on.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(other.data));
      const atOnce = await on.evaluate(() => ({ counts: document.querySelectorAll('.roll, .rolltext, .ghost').length, running: window.fullCreditKY.motion().running, years: document.getElementById('years-tab').textContent + ' ' + document.getElementById('years-play').textContent, stop: document.getElementById('years-age').min,
        status: document.getElementById('file-status').textContent }));
      await settle(on); await motionSettled(on);
      const ta = await allText(on);
      await front(off);
      const tb = await allText(off), diffs = textDiffs(ta, tb);
      check(`save and open: a file opened mid-effect (${before.anims} animations, ${before.counts} amounts counting, Play The Years at ${before.tab}) ends every effect, Play The Years rests at the new plan's stop age, and the page is then the opened plan, the same as with motion off`,
        before.anims > 5 && before.counts > 0 && Number(before.tab) < 85 && atOnce.counts === 0 && atOnce.running === 0 && atOnce.years === atOnce.stop + ' Play The Years' && Number(atOnce.stop) < 85 && atOnce.status === 'Opened motion-open-mid.json.' && diffs.length === 0 && same((await snapshot(on)).data, other.data),
        diffs.slice(0, 3).join('\n') || JSON.stringify({ before, atOnce }));
      // A file the page cannot use, opened mid-effect, changes nothing.
      const junk = path.join(tmp, 'motion-junk.json');
      fs.writeFileSync(junk, '{"app":"something-else"}');
      await front(on);
      await moveRuler(on, 60);
      await on.setInputFiles('#file-input', [junk]);
      await on.waitFor(() => document.getElementById('dlg-msg').open, { timeout: 4000 });
      const kept = same((await snapshot(on)).data, { ...other.data, retireAge: 60 });
      await on.evaluate(() => document.querySelector('#dlg-msg [data-close]').click());
      check('save and open: a file the page cannot use, opened while amounts are counting, is refused and the work on the page is kept', kept, JSON.stringify((await snapshot(on)).data));
      // A long session on the motion page, then count what was stored.
      await front(on);
      await on.evaluate(() => new Promise(async (done) => {
        const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
        for (const b of document.querySelectorAll('[data-motion-toggle]')) { if (b.getClientRects().length) { b.click(); await frame(); b.click(); await frame(); } }
        for (const n of [1, 2, 3, 1]) { document.querySelector(`.stepbtn[data-step="${n}"]`).click(); await frame(); }
        document.getElementById('years-play').click(); await frame();
        document.getElementById('btn-save').click(); await frame();
        done(true);
      }));
      await on.waitForDownload({ timeout: 10000 }).catch(() => {});
      await motionSettled(on);
      const stored = await on.evaluate(() => window.__stored), storedOff = await off.evaluate(() => window.__stored);
      check('save and open: through all of that the page never touched localStorage, sessionStorage, cookies, IndexedDB or the cache, with motion on or off', stored.length === 0 && storedOff.length === 0, JSON.stringify([stored, storedOff]));
      check('save and open: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
    } catch (err) { check('save and open: ran to the end', false, err.stack || err); }
  }

  // ---- 25. Print and scripts off ----
  if (want(25)) {
    try {
      const on = await openAt(browser, MOTION_URL), off = await openAt(browser, QUIET_URL);
      // Start effects everywhere, then print while they are in flight. The motion-off page is taken through the same steps.
      const stir = (p) => p.evaluate(() => new Promise(async (done) => {
        const frame = () => new Promise((r) => requestAnimationFrame(() => r())), r = document.getElementById('ruler-age');
        document.getElementById('c1-plot').scrollIntoView({ block: 'center' }); await frame();
        r.value = '58'; r.dispatchEvent(new Event('input', { bubbles: true })); await frame();
        document.querySelector('.stepbtn[data-step="2"]').click(); await frame();
        document.getElementById('stop-up').click(); document.getElementById('years-play').click(); await frame();
        document.getElementById('btn-save').click(); await frame(); await frame();
        done({ anims: document.getAnimations().length, running: window.fullCreditKY.motion().running });
      }));
      const paper = async (p) => {
        await front(p);
        const live = await stir(p);
        await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
        await p.emulateMedia({ media: 'print' });
        const seen = await p.evaluate(() => {
          const size = (el) => { const r = el.getBoundingClientRect(); return Math.round(r.width * 10) / 10 + 'x' + Math.round(r.height * 10) / 10; };
          const all = (sel) => [...document.querySelectorAll(sel)].filter((el) => el.getClientRects().length);
          // Everything drawn on paper whose own opacity is below 1. The three account choices are left out: each is a
          // card drawn over the browser's own radio button, which the page has always kept unseen under it.
          const faded = [...document.body.querySelectorAll('*')].filter((el) => el.getClientRects().length && Number(getComputedStyle(el).opacity) < 1 && !el.matches('.choice input')).map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ').join('.') : ''));
          const turned = [...document.body.querySelectorAll('.col, .part, .meter rect, #years rect, .years__mark, .flag b, #book-name, .rollbox, #s1-formula .facts > div')].filter((el) => el.getClientRects().length && getComputedStyle(el).transform !== 'none').length;
          return { bars: all('#c1-plot path.col').map(size), parts: all('.cov__bar .part').map(size), credits: all('.meter rect').map(size), bands: all('#years rect[class^="f-"]').map(size), faded, turned,
            extras: all('.roll, .ghost, .stamp, .years__range, #years-play').length, years: document.getElementById('years-tab').textContent + ' ' + document.getElementById('years-sum-stay').textContent + ' ' + document.getElementById('years-sum-leave').textContent,
            // How far each half of the marker stands from the tick of the age on its tab.
            mark: all('.years__mark').map((m) => { const ticks = [...m.parentNode.querySelectorAll('line.ytick')], t = ticks[Number(document.getElementById('years-tab').textContent) - Number(document.getElementById('years-age').min)].getBoundingClientRect(), r = m.getBoundingClientRect();
              return Math.round(Math.abs((r.left + r.width / 2) - (t.left + t.width / 2))); }), tab: document.getElementById('years-tab').textContent, stop: document.getElementById('years-age').min, anims: document.getAnimations().length, running: window.fullCreditKY.motion().running,
            steps: all('.step').length, text: ['#notice-top', 'main', '.foot'].map((s) => document.querySelector(s).innerText).join('\n').replace(/\s+/g, ' ').trim() };
        });
        await p.emulateMedia({ media: '' });
        await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
        return { live, seen };
      };
      const a = await paper(on), b = await paper(off);
      check(`print: printing mid-effect (${a.live.anims} animations in flight) ends them first: on paper nothing is animating, turned or scaled, and no count, copy, stamp, slider or Play button is drawn`,
        a.live.anims > 5 && a.seen.anims === 0 && a.seen.running === 0 && a.seen.turned === 0 && a.seen.extras === 0, JSON.stringify({ live: a.live, anims: a.seen.anims, running: a.seen.running, turned: a.seen.turned, extras: a.seen.extras }));
      check(`print: every bar and band is at its full size on paper: ${a.seen.bars.length} chart bars, ${a.seen.parts.length} income bar parts, ${a.seen.credits.length} credits bars and ${a.seen.bands.length} Play The Years bands, each the size it has with motion off`,
        a.seen.steps === 3 && a.seen.bars.length > 10 && a.seen.parts.length > 5 && a.seen.bands.length >= 6 && same(a.seen.bars, b.seen.bars) && same(a.seen.parts, b.seen.parts) && same(a.seen.credits, b.seen.credits) && same(a.seen.bands, b.seen.bands),
        `bars ${a.seen.bars.slice(0, 5)} | off ${b.seen.bars.slice(0, 5)}\nparts ${a.seen.parts.slice(0, 5)} | off ${b.seen.parts.slice(0, 5)}\nbands ${a.seen.bands} | off ${b.seen.bands}`);
      check('print: nothing on paper has opacity below 1, a Play The Years run that was in flight prints ended, with its marker on the tick for 85, and the printed words are the same as with motion off',
        a.seen.faded.length === 0 && b.seen.faded.length === 0 && a.seen.years.startsWith('85 ') && a.seen.years === b.seen.years && a.seen.mark.length === 2 && a.seen.mark.every((m) => m <= 1) && b.seen.mark.every((m) => m <= 1) && a.seen.text === b.seen.text,
        `faded: ${a.seen.faded.slice(0, 8).join(', ')}\noff: ${b.seen.faded.slice(0, 8).join(', ')}\n${a.seen.years} | ${b.seen.years} | ${a.seen.mark}\n` + (a.seen.text === b.seen.text ? '' : firstDiff(a.seen.text, b.seen.text)));
      check('print: no page errors', on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
      await on.close(); await off.close();
      // A page where Play The Years has not been run prints the marker where it rests, on the stop age.
      {
        const rest = await openAt(browser, MOTION_URL + '#step-2');
        await rest.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
        await rest.emulateMedia({ media: 'print' });
        const seen = await rest.evaluate(() => { const stop = document.getElementById('years-age').min, tab = document.getElementById('years-tab').textContent;
          return { stop, tab, off: [...document.querySelectorAll('.years__mark')].map((m) => { const t = m.parentNode.querySelector('line.ytick').getBoundingClientRect(), r = m.getBoundingClientRect(); return Math.round(Math.abs((r.left + r.width / 2) - (t.left + t.width / 2))); }) }; });
        await rest.emulateMedia({ media: '' });
        await rest.evaluate(() => window.dispatchEvent(new Event('afterprint')));
        check(`print: a page where Play The Years has not been run prints its marker where it rests, on the tick for the stop age (${seen.stop})`, seen.tab === seen.stop && Number(seen.stop) < 85 && seen.off.length === 2 && seen.off.every((d) => d <= 1), JSON.stringify(seen));
        await rest.close();
      }

      // Scripts off. The page cannot work, but nothing may be hidden or waiting on an effect that will never come.
      for (const [width, height] of [[1280, 800], [390, 664]]) {
        const p = await browser.newPage({ width, height });
        await p._send('Emulation.setScriptExecutionDisabled', { value: true });
        await p.goto(MOTION_URL);
        const seen = await p.evaluate(() => {
          const drawn = [...document.body.querySelectorAll('*')].filter((el) => el.getClientRects().length);
          const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
          const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ').join('.') : '');
          const seeThrough = (el) => { for (let n = el; n && n.nodeType === 1; n = n.parentNode) { const cs = getComputedStyle(n); if (Number(cs.opacity) < 1 || cs.visibility === 'hidden') return true; } return false; };
          return { attr: document.documentElement.getAttribute('data-motion'), hidden: drawn.filter((el) => own(el) && seeThrough(el)).map(name), moved: drawn.filter((el) => getComputedStyle(el).transform !== 'none' && !el.matches('.skip, .tip, .chev, .ruler__tab, .ruler__ticks span, .flag b, .stamp, .years__mark')).map(name),
            animating: drawn.filter((el) => getComputedStyle(el).animationName !== 'none').map(name), anims: document.getAnimations().length, name: document.getElementById('book-name').innerText, nameWide: Math.round(document.getElementById('book-name').getBoundingClientRect().width),
            rule: getComputedStyle(document.getElementById('built-for')).borderTopColor, stamp: document.getElementById('saved-stamp').getClientRects().length, notice: !!document.getElementById('noscript-notice'), intro: document.querySelectorAll('#intro, .intro').length };
        });
        check(`scripts off at ${width} wide: there is no motion switch, so nothing is hidden, see-through, moved or waiting on an effect: the label and its rule are plain, no stamp shows and there is no opening`,
          seen.attr === null && seen.hidden.length === 0 && seen.moved.length === 0 && seen.animating.length === 0 && seen.anims === 0 && seen.name === 'Full Credit' && seen.nameWide > 100 && seen.rule === 'rgb(20, 23, 26)' && seen.stamp === 0 && seen.notice && seen.intro === 0, JSON.stringify(seen));
        await p.close();
      }
    } catch (err) { check('print and scripts off: ran to the end', false, err.stack || err); }
  }

  // ---- 26. Keyboard and contrast ----
  if (want(26)) {
    try {
      // The Tab order of the page as it stood on main before the motion layer (commit 4311aa2), read with the Tab key
      // from each step's title round to where it began. The page today must give the same order once the three new
      // controls are taken out: the motion control, the Play The Years button and its slider.
      const BEFORE = {"step 1 at 1280 wide": ["#f-birthYear", "#f-service", "#f-entryMonth", "#f-entryYear", "#f-salary", "#f-raisePct", "#f-inflPct", "#age-down", "#f-retireAge", "#age-up", "summary:Table View", "#c2-plot", "summary:Table View", "#pager-next", "button:dlg-rules", "button:dlg-about", "a:Skip To Content", "#btn-open", "#btn-save", "#btn-new", "button:dlg-rules", "button:dlg-about", "#btn-clear-example", "#btn-mine", "#ruler-age", "button:Compare in Step 2", "plan-strip=A", "button:1", "button:2", "button:3"], "step 2 at 1280 wide": ["#f-leaveIn", "#f-nextPayB", "#f-workUntilB", "#f-nextPayA", "#f-workUntilA", "#f-pastYears", "#f-pastPay", "#f-sidePay", "#f-claimAge", "#f-spousePIA", "summary:TRS Account Details (Optional)", "#stop-down", "#f-stopAt", "#stop-up", "claim-even=67", "summary:See Every Number", "button:Shown In The Summary", "button:Show In The Summary", "summary:Table View", "acctChoice=leave", "button:See Rules And Sources", "#pager-back", "#pager-next", "button:dlg-rules", "button:dlg-about", "a:Skip To Content", "#btn-open", "#btn-save", "#btn-new", "button:dlg-rules", "button:dlg-about", "#btn-clear-example", "#btn-mine", "#ruler-age", "button:Compare in Step 2", "plan-strip=A", "button:1", "button:2", "button:3"], "step 3 at 1280 wide": ["plan-step3=A", "#f-targetPct", "#f-balance", "#f-monthly", "#f-returnPct", "#f-drawPct", "summary:Table View", "#f-nextPayA-way", "#f-workUntilA-way", "#btn-print-todo", "#btn-print-all", "#pager-back", "button:dlg-rules", "button:dlg-about", "a:Skip To Content", "#btn-open", "#btn-save", "#btn-new", "button:dlg-rules", "button:dlg-about", "#btn-clear-example", "#btn-mine", "#ruler-age", "button:Compare in Step 2", "plan-strip=A", "button:1", "button:2", "button:3"], "step 1 at 390 wide": ["summary:Your Numbers", "#age-down", "#f-retireAge", "#age-up", "summary:Table View", "#c2-plot", "summary:Table View", "#pager-next", "button:dlg-rules", "button:dlg-about", "a:Skip To Content", "#btn-open", "#btn-save", "#btn-new", "#btn-more", "#btn-clear-example", "#btn-mine", "#ruler-age", "button:Compare in Step 2", "plan-strip=A", "button:1", "button:2", "button:3"]};
      const NAME = `(() => { const el = document.activeElement; if (!el || el === document.body) return 'body';
        if (el.id) return '#' + el.id; if (el.type === 'radio') return el.name + '=' + el.value;
        return el.tagName.toLowerCase() + ':' + (el.getAttribute('data-open') || el.getAttribute('data-step') || el.getAttribute('aria-label') || el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40); })()`;
      const NEW = ['button:Play Motion', 'button:Pause Motion', '#years-play', '#years-age'];
      for (const [key, width, height, mobile, step] of [['step 1 at 1280 wide', 1280, 800, false, 1], ['step 2 at 1280 wide', 1280, 800, false, 2], ['step 3 at 1280 wide', 1280, 800, false, 3], ['step 1 at 390 wide', 390, 664, true, 1]]) {
        const order = {};
        for (const [mode, url] of [['off', QUIET_URL], ['on', MOTION_URL]]) {
          const p = await browser.newPage({ width, height, mobile });
          await p.goto(url + '#step-' + step);
          await p.waitFor(() => !!window.fullCreditKY);
          await endIntro(p);
          await p.evaluate(() => { window.scrollTo(0, 0); if (document.activeElement) document.activeElement.blur(); });
          const seq = [];
          for (let i = 0; i < 200; i++) { await p.press('Tab'); const n = await p.evaluate(NAME); if (seq.length && n === seq[0]) break; if (n !== 'body') seq.push(n); }
          order[mode] = seq;
          await p.close();
        }
        const added = order.off.filter((n) => NEW.includes(n)), old = (seq) => seq.filter((n) => !NEW.includes(n));
        check(`keyboard, ${key}: the Tab key visits the ${BEFORE[key].length} controls that were there before in the same order as on main, with motion off and on. The new ones are ${added.join(', ')}`,
          same(old(order.off), BEFORE[key]) && same(old(order.on), BEFORE[key]) && added.length >= 1 && added.length === order.off.length - BEFORE[key].length,
          `main: ${BEFORE[key].join(' > ')}\nnow:  ${order.off.join(' > ')}`);
      }
      // High contrast mode: every band on both tracks keeps its name, in the system's text color, and stays drawn.
      const hc = await openAt(browser, MOTION_URL + '#step-2', { before: (p) => p.emulateMedia({ features: [{ name: 'forced-colors', value: 'active' }] }) });
      const tracks = await hc.evaluate(() => ({ forced: matchMedia('(forced-colors: active)').matches, page: getComputedStyle(document.body).backgroundColor,
        tracks: ['stay', 'leave'].map((id) => { const svg = document.querySelector(`#years-svg-${id} svg`), box = document.querySelector(`#years-svg-${id}`);
          return { lanes: [...new Set([...svg.querySelectorAll('rect[class^="f-"]')].map((r) => r.getAttribute('class')))], bands: [...svg.querySelectorAll('rect[class^="f-"]')].map((r) => { const b = r.getBoundingClientRect(); return [getComputedStyle(r).fill, Math.round(b.width), Math.round(b.height)].join(' '); }),
            names: [...box.querySelectorAll('text.yname')].map((t) => { const b = t.getBoundingClientRect(); return { text: t.textContent, fill: getComputedStyle(t).fill, edge: getComputedStyle(t).stroke, wide: Math.round(b.width), tall: Math.round(b.height) }; }) }; }),
        mark: getComputedStyle(document.querySelector('.years__mark')).borderTopColor, tab: getComputedStyle(document.getElementById('years-tab')).color }));
      const WORDS = { 'f-pension': 'Pension', 'f-ss': 'Social Security', 'f-savings': 'Savings', 'f-left': 'Left To Plan For' };
      check('contrast: in high contrast mode every Play The Years band is still drawn and still has its name above it, in the system\'s text color and not the page\'s, edged in the page\'s color',
        tracks.forced && tracks.tracks.every((t) => t.lanes.length >= 3 && same(t.lanes.map((c) => WORDS[c]), t.names.map((n) => n.text)) && t.names.every((n) => n.wide > 20 && n.tall > 6 && n.fill !== tracks.page && n.fill !== 'none' && n.edge === tracks.page)
          && t.bands.every((b) => !b.startsWith('none') && Number(b.split(' ').slice(-2)[0]) >= 2)) && tracks.mark !== tracks.page, JSON.stringify(tracks));
      check('contrast: no page errors', hc.errors.length === 0, hc.errors.join('\n'));
      await hc.close();
    } catch (err) { check('keyboard and contrast: ran to the end', false, err.stack || err); }
  }

  // ---- 27. Sealed frame ----
  // A gallery viewer may show the entry inside a sandboxed frame that allows scripts and nothing else: no storage,
  // no downloads, no pop-ups, and an origin of its own. The page must still open, and motion must play and pause.
  if (want(27)) {
    try {
      const host = path.join(tmp, 'motion-frame-host.html');
      fs.writeFileSync(host, `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Viewer</title></head><body style="margin:0"><iframe id="entry" sandbox="allow-scripts" src="${MOTION_URL}" style="display:block;width:1280px;height:900px;border:0"></iframe></body></html>`);
      const page = await browser.newPage({ width: 1300, height: 920 });
      await front(page);
      const logs = [];
      const onEvent = page._onEvent.bind(page);
      page._onEvent = (method, p) => { if (method === 'Log.entryAdded' && p.entry && p.entry.level === 'error') logs.push(p.entry.text); if (method === 'Runtime.consoleAPICalled' && p.type === 'error') logs.push(p.args.map((x) => x.value || x.description).join(' ')); return onEvent(method, p); };
      await page.goto(fileUrl(host));
      // Find the frame, whether the browser keeps it in this process or gives it one of its own.
      const inFrame = async () => {
        const tree = (await page._send('Page.getFrameTree')).frameTree, child = (tree.childFrames || [])[0];
        if (child) { const { executionContextId } = await page._send('Page.createIsolatedWorld', { frameId: child.frame.id, worldName: 'check' }); return { send: (m, a) => page._send(m, a), contextId: executionContextId, sandboxed: true }; }
        for (const [sessionId, sub] of page._browser._pages) { if (sub !== page && sub._parent === page) return { send: (m, a) => page._browser._send(m, a, sessionId), contextId: undefined }; }
        const { targetInfos } = await page._browser._send('Target.getTargets');
        const t = targetInfos.find((x) => x.type === 'iframe' && x.url.startsWith('file:') && x.url.includes('full-credit-ky.html'));
        if (!t) return null;
        const { sessionId } = await page._browser._send('Target.attachToTarget', { targetId: t.targetId, flatten: true });
        await page._browser._send('Runtime.enable', {}, sessionId);
        return { send: (m, a) => page._browser._send(m, a, sessionId), contextId: undefined };
      };
      let frame = null;
      for (let i = 0; i < 40 && !frame; i++) { frame = await inFrame().catch(() => null); if (!frame) await sleep(100); }
      const run = async (expression) => {
        const { result, exceptionDetails } = await frame.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, ...(frame.contextId ? { contextId: frame.contextId } : {}) });
        if (exceptionDetails) throw new Error('in the frame: ' + (exceptionDetails.exception ? exceptionDetails.exception.description : exceptionDetails.text));
        return result.value;
      };
      for (let i = 0; i < 50; i++) { if (await run(`!!document.getElementById('hero-num') && document.getElementById('hero-num').textContent.length > 0`).catch(() => false)) break; await sleep(100); }
      const opened = await run(`({ origin: (() => { try { return String(window.origin); } catch (e) { return 'unknown'; } })(), motion: document.documentElement.getAttribute('data-motion'), hero: document.getElementById('hero-num').textContent, toggle: document.querySelector('.bar__nav > [data-motion-toggle]').textContent,
        years: document.getElementById('years-tab').textContent, stop: document.getElementById('years-age').min, strip: document.getElementById('strip-pension').textContent,
        intro: !!document.getElementById('intro') && document.getElementById('intro').getBoundingClientRect().top === document.getElementById('notice-top').getBoundingClientRect().bottom })`);
      // Each step waits, a frame at a time and at most 120 frames, for what it is about, not for a set number of frames.
      const moving = await run(`new Promise((done) => { const r = document.getElementById('ruler-age'); r.value = '49'; r.dispatchEvent(new Event('input', { bubbles: true }));
        let n = 0; const tick = () => { const counts = document.querySelectorAll('.roll').length;
          if (counts || ++n >= 120) done({ counts, anims: document.getAnimations().length, under: document.querySelector('#hero-num .rollbox__final') ? document.querySelector('#hero-num .rollbox__final').textContent : null }); else requestAnimationFrame(tick); };
        requestAnimationFrame(tick); })`);
      const paused = await run(`(() => { document.querySelector('.bar__nav > [data-motion-toggle]').click(); return { motion: document.documentElement.getAttribute('data-motion'), counts: document.querySelectorAll('.roll').length, anims: document.getAnimations().length,
        toggle: document.querySelector('.bar__nav > [data-motion-toggle]').textContent, hero: document.getElementById('hero-num').textContent, intro: document.querySelectorAll('#intro, .intro').length }; })()`);
      // Play Motion and a ruler move: wait for the amounts to count. Then Step 2 and Play The Years: wait until the run is under
      // way (both halves of the marker animating, their clocks started), or has been gone for a few frames, which it would
      // stay. The button and the marker's tab are reported too, so a failure says how the run ended.
      const again = await run(`new Promise((done) => { document.querySelector('.bar__nav > [data-motion-toggle]').click(); const r = document.getElementById('ruler-age'); r.value = '60'; r.dispatchEvent(new Event('input', { bubbles: true }));
        const marks = () => document.getAnimations().filter((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark'));
        let n = 0, counts = 0, pressed = false;
        const tick = () => {
          if (!pressed) {
            counts = document.querySelectorAll('.roll').length;
            if (counts || n >= 120) { pressed = true; n = 0; document.querySelector('.stepbtn[data-step="2"]').click(); document.getElementById('years-play').click(); }
          } else {
            const m = marks(), going = m.length === 2 && m.every((a) => a.currentTime > 0);
            if (going || (m.length === 0 && n >= 3) || n >= 120) { done({ motion: document.documentElement.getAttribute('data-motion'), counts, playing: m.length, going, button: document.getElementById('years-play').textContent, tab: document.getElementById('years-tab').textContent }); return; }
          }
          n++; requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick); })`);
      const want49 = usd(TG.pensionAt(workOut(EXAMPLE).s, 49).monthly);
      check('sealed frame: inside a sandboxed frame that allows scripts only, the page opens with motion on and its numbers worked out, and the opening plays under the top line',
        opened.origin === 'null' && opened.motion === 'on' && opened.hero === '$3,342' && opened.toggle === 'Pause Motion' && opened.years === opened.stop && Number(opened.stop) < 85 && opened.intro, JSON.stringify(opened));
      check('sealed frame: motion plays there (amounts count after a ruler move, Play The Years runs) and Pause Motion stops it at once, the opening with it, then Play Motion brings it back',
        moving.counts > 0 && moving.anims > 0 && moving.under === want49 && same(paused, { motion: 'off', counts: 0, anims: 0, toggle: 'Play Motion', hero: want49, intro: 0 }) && again.motion === 'on' && again.counts > 0 && again.playing === 2 && again.going, JSON.stringify({ moving, paused, again }));
      await sleep(300);
      check('sealed frame: no page errors and nothing written to the console as an error', page.errors.length === 0 && logs.length === 0, page.errors.concat(logs).join('\n'));
      await page.close();
    } catch (err) { check('sealed frame: ran to the end', false, err.stack || err); }
  }

  // ---- 29. Size and speed ----
  if (want(29)) {
    try {
      const bytes = fs.statSync(PAGE_FILE).size;
      check(`size: full-credit-ky.html is ${bytes.toLocaleString('en-US')} bytes (${(bytes / 1024).toFixed(0)} KB), under the 2 MB limit, and still one file with no script or style sheet of its own to fetch`,
        bytes < 2 * 1024 * 1024 && !/<script[^>]+src=|<link[^>]+rel=["']?stylesheet/i.test(fs.readFileSync(PAGE_FILE, 'utf8')), String(bytes));
      const page = await openAt(browser, MOTION_URL);
      await front(page);
      await page.evaluate(() => { window.__long = []; new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: false }); });
      // A real drag: press on the marker, carry it to the left end, to the right end and back, in small steps.
      const geo = await page.evaluate(() => { const r = document.getElementById('ruler-age'), b = r.getBoundingClientRect(), min = Number(r.min), max = Number(r.max), thumb = 30;
        return { y: b.top + b.height / 2, left: b.left + thumb / 2, right: b.right - thumb / 2, x: b.left + thumb / 2 + (Number(r.value) - min) / (max - min) * (b.width - thumb), min, max }; });
      const mouse = (type, x, buttons) => page._send('Input.dispatchMouseEvent', { type, x, y: geo.y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 });
      await mouse('mouseMoved', geo.x, 0); await mouse('mousePressed', geo.x, 1);
      const seenAges = new Set();
      const sweep = async (from, to, steps) => { for (let i = 1; i <= steps; i++) { await mouse('mouseMoved', from + (to - from) * i / steps, 1); seenAges.add(await page.evaluate(() => document.getElementById('ruler-age').value)); } };
      const t0 = Date.now();
      await sweep(geo.x, geo.left, 40); await sweep(geo.left, geo.right, 90); await sweep(geo.right, geo.left, 90); await sweep(geo.left, geo.x, 40);
      await mouse('mouseReleased', geo.x, 0);
      const dragMs = Date.now() - t0;
      // And the worst case: every age in turn, one a frame, with the frames timed from inside the page.
      const frames = await page.evaluate(() => new Promise((done) => {
        const r = document.getElementById('ruler-age'), min = Number(r.min), max = Number(r.max), ages = [], gaps = [];
        for (let a = min; a <= max; a++) ages.push(a);
        for (let a = max; a >= min; a--) ages.push(a);
        let i = 0, last = performance.now();
        const tick = () => { const now = performance.now(); gaps.push(now - last); last = now; if (i < ages.length) { r.value = String(ages[i++]); r.dispatchEvent(new Event('input', { bubbles: true })); requestAnimationFrame(tick); } else done({ worst: Math.round(Math.max(...gaps.slice(1))), frames: gaps.length, long: window.__long }); };
        requestAnimationFrame(tick);
      }));
      await motionSettled(page);
      const worstTask = Math.max(0, ...frames.long);
      check(`speed: dragging the ruler across its whole range and back with motion on (${seenAges.size} ages by mouse in ${dragMs}ms, then ${frames.frames} moves one a frame) has no main-thread task over 100ms: the longest reported was ${worstTask || 'under 50'}ms and the longest frame ${frames.worst}ms`,
        seenAges.size >= geo.max - geo.min && worstTask <= 100 && frames.worst <= 100, JSON.stringify({ long: frames.long, worstFrame: frames.worst, ages: seenAges.size }));
      check('size and speed: no page errors', page.errors.length === 0, page.errors.join('\n'));
      await page.close();
    } catch (err) { check('size and speed: ran to the end', false, err.stack || err); }
  }

  // ---- 31. The opening ----
  // On load with motion on, the page's notebook fills the window under the top line for about 3.3 seconds: the cover's
  // label is written, the cover swings open, a page for each step flips past, and the last page fades into the page.
  if (want(31)) {
    try {
      const PIECES = ['#notice-top', '.bar__note', '.bar__nav', '#btn-save', '.book', '.cover', '.plate', '#book-name', '.plate__lede', '#built-for', '.page', '#example-banner', '#hero', '#hero-num', '#hero-say',
        '.pick', '.ruler', '#ruler-age', '#ruler-tab', '#ruler-flags', '.flag', '#paths', '#path-stay', '#path-leave', '#stripbar', '#strip', '.tile', 'nav.steps', '.stepbtn'];
      const boxes = (p) => p.evaluate((sels) => Object.fromEntries(sels.map((sel) => [sel, [...document.querySelectorAll(sel)].map((el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 10) / 10).join(' '); }).join(' | ')])), PIECES);
      const widths = (p) => p.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth, inner: innerWidth, x: Math.round(scrollX), y: Math.round(scrollY) }));
      const showing = (p) => p.evaluate(() => !!document.getElementById('intro'));
      const look = (p) => p.evaluate(() => {
        const o = document.getElementById('intro');
        if (!o) return null;
        const r = o.getBoundingClientRect(), bar = document.getElementById('notice-top').getBoundingClientRect(), note = document.querySelector('.bar__note strong').getBoundingClientRect();
        const hit = document.elementFromPoint(note.left + note.width / 2, note.top + note.height / 2), skip = o.querySelector('.intro__skip'), cs = getComputedStyle(skip), sb = skip.getBoundingClientRect(), plate = o.querySelector('.intro__plate').getBoundingClientRect();
        const mine = (a) => a.effect && a.effect.target && (a.effect.target === o || o.contains(a.effect.target));
        return { top: Math.round(r.top * 10) / 10, barBottom: Math.round(bar.bottom * 10) / 10, fills: Math.round(r.left) === 0 && Math.round(r.bottom) === innerHeight && Math.round(r.right) === document.documentElement.clientWidth,
          fixed: getComputedStyle(o).position, noteSeen: !!hit && !!hit.closest('.bar__note'), stage: o.querySelector('.intro__stage').getAttribute('aria-hidden'),
          readable: [...o.querySelectorAll('*')].filter((el) => !el.closest('[aria-hidden="true"]') && el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())).map((el) => el.textContent),
          skip: { tag: skip.tagName, type: skip.type, tab: skip.tabIndex, size: parseFloat(cs.fontSize), color: cs.color, bg: cs.backgroundColor, right: Math.round(r.right - sb.right), bottom: Math.round(r.bottom - sb.bottom), h: Math.round(sb.height), w: Math.round(sb.width) },
          title: o.querySelector('.intro__name').textContent, lede: o.querySelector('.intro__lede').textContent, page: document.getElementById('book-name').textContent,
          // The contents page, in its own order, top to bottom: each line's circled number and name.
          steps: [...o.querySelectorAll('.intro__line')].map((l) => [l.querySelector('.intro__n').textContent, l.querySelector('.intro__nm').textContent]), tabs: [...document.querySelectorAll('.stepbtn__t')].map((t, i) => [String(i + 1), t.textContent]),
          plateIn: plate.left >= r.left && plate.right <= r.right && plate.top >= r.top && plate.bottom <= r.bottom,
          // The paper: sheets that turn, each blank one with six curl strips that have a ruled back, a shadow for each turning sheet, the stack edge, the light.
          paper: { sheets: o.querySelectorAll('.intro__sheet').length, strips: [...o.querySelectorAll('.intro__sheet')].map((sh) => sh.querySelectorAll('.intro__seg').length), versos: [...o.querySelectorAll('.intro__verso')].filter((v) => getComputedStyle(v).backgroundImage.includes('repeating-linear-gradient')).length,
            casts: o.querySelectorAll('.intro__book .intro__cast').length, curves: o.querySelectorAll('.intro__curve').length, stack: getComputedStyle(o.querySelector('.intro__base')).boxShadow.split('px,').length, light: !!o.querySelector('.intro__light'), oldPages: o.querySelectorAll('.intro__write, .intro__t').length },
          anims: document.getAnimations().filter(mine).map((a) => { const t = a.effect.target, line = t.closest ? t.closest('.intro__line') : null;
            return { cls: t === o ? 'intro' : (t.className || (t.closest('.intro__nm') ? 'toc-letter' : 'letter')), line: line ? [...o.querySelectorAll('.intro__line')].indexOf(line) : -1, delay: a.effect.getTiming().delay, dur: a.effect.getTiming().duration, once: a.effect.getComputedTiming().iterations === 1,
            props: [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)))].filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)).sort().join('+'),
            turn: a.effect.getKeyframes().map((k) => k.transform || '').join(' ').includes('rotateY'), top: Math.max(...a.effect.getKeyframes().map((k) => (k.opacity === undefined ? 0 : Number(k.opacity)))) }; }) };
      });
      // Watch the contents page live, a frame at a time, until all three lines are fully shown together: note when each
      // first began to show and when it was fully shown, and at that moment where each line is and whether it is inside the
      // window. A line is fully shown when its circled number and every letter of its name are at full opacity.
      const tocWatch = (s) => {
        const o = document.getElementById('intro');
        if (!o) return { gone: true };
        const st = window.__tocWatch || (window.__tocWatch = { began: [null, null, null], shown: [null, null, null] }), now = Math.round(performance.now());
        const lines = [...o.querySelectorAll('.intro__line')], op = (el) => Number(getComputedStyle(el).opacity);
        lines.forEach((l, i) => {
          const parts = [l.querySelector('.intro__n'), ...l.querySelectorAll('.intro__nm span')];
          if (st.began[i] === null && parts.some((el) => op(el) > 0.05)) st.began[i] = now;
          if (st.shown[i] === null && parts.length > 1 && parts.every((el) => op(el) >= 0.99)) st.shown[i] = now;
        });
        const all = lines.length === 3 && lines.every((l) => [l.querySelector('.intro__n'), ...l.querySelectorAll('.intro__nm span')].every((el) => op(el) >= 0.99));
        if (!all) return null;
        const win = o.getBoundingClientRect();
        return { began: st.began, shown: st.shown, text: lines.map((l) => l.querySelector('.intro__n').textContent + ' ' + l.querySelector('.intro__nm').textContent),
          tops: lines.map((l) => Math.round(l.querySelector('.intro__nm').getBoundingClientRect().top)),
          inside: lines.map((l) => [l.querySelector('.intro__n'), l.querySelector('.intro__nm'), l.querySelector('.intro__ul')].every((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.left >= Math.max(0, win.left) && b.right <= Math.min(innerWidth, win.right) + 0.5 && b.top >= win.top && b.bottom <= Math.min(innerHeight, win.bottom); })) };
      };
      // The contrast of the Skip Intro words against its own backing, laid over black (its worst case on the marble).
      const lum = (rgb) => { const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const contrast = (fg, bg) => { const f = fg.match(/[\d.]+/g).map(Number), b = bg.match(/[\d.]+/g).map(Number), a = b.length > 3 ? b[3] : 1, over = b.slice(0, 3).map((v) => v * a);
        const l1 = lum(f.slice(0, 3)), l2 = lum(over); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
      const mouseAt = async (p, x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await p._send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: type === 'mousePressed' ? 1 : 0, clickCount: type === 'mouseMoved' ? 0 : 1 }); };
      // A finger drawn up the screen, as touch events: a swipe that scrolls the page.
      const swipe = async (p, x, from, to) => {
        await p._send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: from }] });
        for (let y = from - 10; y >= to; y -= 10) { await p._send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); await sleep(8); }
        await p._send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await sleep(250);
      };
      const center = (p, sel) => p.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
      const fresh = async (width, height, mobile, more = {}) => {
        const p = await browser.newPage({ width, height, mobile });
        if (more.touch) await p._send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
        if (more.features || more.media) await p.emulateMedia({ media: more.media || '', features: more.features || [] });
        await front(p);
        await p.goto(more.url || MOTION_URL);
        await p.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
        return p;
      };
      const html = fs.readFileSync(PAGE_FILE, 'utf8');
      check('opening: the page has no opening in its HTML: a script builds it, right after the top line, so it is in place before the page under it is first drawn',
        !/id="intro"/.test(html) && /<\/header>\s*\n(?:<!--[\s\S]*?-->\s*\n)?<script id="intro-script">/.test(html), '');

      // A run with no input at each of the four sizes: under the top line, the disclaimer in sight, gone in time, and the page as it was.
      for (const [width, height, mobile] of [[1366, 650, false], [1280, 800, false], [390, 664, true], [320, 568, true]]) {
        const size = `${width} by ${height}`;
        const off = await openAt(browser, QUIET_URL, { width, height, mobile });
        const offBoxes = await boxes(off), offWide = await widths(off);
        const on = await fresh(width, height, mobile);
        const first = await look(on), during = await widths(on), duringBoxes = await boxes(on);
        const toc = await until(on, tocWatch, null, 900);
        await on.waitFor(() => !document.getElementById('intro'), { timeout: 10000 }).catch(() => {});
        const goneAt = await on.evaluate(() => (document.getElementById('intro') ? null : Math.round(performance.now())));
        await motionSettled(on);
        const after = await widths(on), afterBoxes = await boxes(on), moved = PIECES.filter((sel) => afterBoxes[sel] !== offBoxes[sel]), movedDuring = PIECES.filter((sel) => duringBoxes[sel] !== offBoxes[sel]);
        check(`opening, ${size}: it shows as the page opens, fixed under the top line and filling the rest of the window, with the "For education only" line in sight above it`,
          !!first && first.fixed === 'fixed' && first.top === first.barBottom && first.fills && first.noteSeen, JSON.stringify(first && { top: first.top, bar: first.barBottom, fills: first.fills, note: first.noteSeen }));
        check(`opening, ${size}: the label is inside the window, and the contents page lists the three steps by number with the step buttons' own names, top to bottom`,
          !!first && first.plateIn && first.tabs.length === 3 && same(first.steps, first.tabs) && first.title === first.page && first.lede === 'You earned a pension.', JSON.stringify(first && { steps: first.steps, tabs: first.tabs, plate: first.plateIn, title: first.title }));
        check(`opening, ${size}: on the contents page the three lines are written in one after another (fully shown at ${toc && toc.shown ? toc.shown.join(', ') : '?'}ms), then are all shown together, in order top to bottom, each fully inside the window`,
          !!toc && !toc.gone && same(toc.text, first.tabs.map((t) => t.join(' '))) && toc.began.every((t, i) => t !== null && (i === 0 || t > toc.began[i - 1])) && toc.shown.every((t, i) => t !== null && (i === 0 || t > toc.shown[i - 1]))
          && toc.shown.every((t, i) => i === 2 || t <= toc.began[i + 1]) && toc.tops.every((y, i) => i === 0 || y > toc.tops[i - 1]) && toc.inside.every(Boolean), JSON.stringify(toc));
        check(`opening, ${size}: with no input it is gone ${goneAt}ms after the page started to load (no more than 7.5 seconds), and the page is at the top`,
          goneAt !== null && goneAt <= 7500 && after.y === 0 && after.x === 0, JSON.stringify({ goneAt, after }));
        check(`opening, ${size}: every first-screen piece is where it is with motion off, while it plays and afterward, and the page is as wide as with motion off throughout`,
          moved.length === 0 && movedDuring.length === 0 && same(during, offWide) && same(after, offWide), JSON.stringify({ moved, movedDuring, during, after, off: offWide }));
        if (width === 1366) {
          const a = first.anims, letters = a.filter((x) => x.cls === 'letter'), turns = a.filter((x) => x.turn && /intro__leaf/.test(x.cls)), end = Math.max(...a.map((x) => x.delay + x.dur));
          const cover = turns.find((x) => /intro__cover/.test(x.cls)), flips = turns.filter((x) => !/intro__cover/.test(x.cls)).sort((m, n) => m.delay - n.delay);
          const light = a.find((x) => x.cls === 'intro__light'), fade = a.find((x) => x.cls === 'intro');
          // Each contents line: its number, its letters and its underline, from the first of them to start to the last to end.
          const lineSpan = [0, 1, 2].map((i) => { const mine = a.filter((x) => x.line === i); return { from: Math.min(...mine.map((x) => x.delay)), to: Math.max(...mine.map((x) => x.delay + x.dur)), letters: mine.filter((x) => x.cls === 'toc-letter').length, underline: mine.some((x) => x.cls === 'intro__ul') }; });
          const gaps = flips.map((x, i) => (i ? x.delay - flips[i - 1].delay : null)).slice(1);
          check(`opening: only transform and opacity move, each once, and the whole of it lasts about 6 seconds (${end}ms)`,
            a.length > 60 && a.every((x) => x.once && ['opacity', 'transform', 'opacity+transform'].includes(x.props)) && end >= 5700 && end <= 6400, JSON.stringify({ n: a.length, end, odd: a.filter((x) => !['opacity', 'transform', 'opacity+transform'].includes(x.props)) }));
          check('opening: beat 1, the ten letters of "Full Credit" rise in one at a time, then the rule and the line, all within 1.6 seconds; beat 2, the cover opens once, unhurried, from 1.6 to 2.5 seconds',
            letters.length === 10 && letters.every((x, i) => i === 0 || x.delay > letters[i - 1].delay) && letters.every((x) => x.delay + x.dur <= 1600) && !!cover && cover.delay === 1600 && cover.dur === 900 && turns.filter((x) => /intro__cover/.test(x.cls)).length === 1,
            JSON.stringify({ letters: letters.map((x) => x.delay), cover }));
          check(`opening: beat 3, the contents page from 2.5 seconds: each line written in over about half a second (${lineSpan.map((l) => l.to - l.from).join(', ')}ms) with its underline, one after another with a pause, then all three hold for ${flips.length ? flips[0].delay - lineSpan[2].to : '?'}ms`,
            lineSpan.every((l, i) => l.letters > 5 && l.underline && l.to - l.from <= 560 && l.to - l.from >= 400 && (i === 0 || l.from >= lineSpan[i - 1].to + 100)) && lineSpan[0].from >= 2500 && flips.length > 0 && flips[0].delay - lineSpan[2].to >= 500,
            JSON.stringify(lineSpan));
          check(`opening: beat 4, ${flips.length} pages flip past from ${flips.length ? flips[0].delay : '?'}ms, faster and faster (starting ${gaps.join(', ')}ms apart), within 0.7 seconds, as light comes up through the paper; beat 5, the light fades into the page over the last half second`,
            flips.length >= 5 && flips.length <= 6 && gaps.every((g, i) => i === 0 || g < gaps[i - 1]) && flips.every((x, i) => i === 0 || x.dur < flips[i - 1].dur) && Math.max(...flips.map((x) => x.delay + x.dur)) - flips[0].delay <= 700
            && !!light && light.delay === flips[0].delay && light.dur === 700 && light.top >= 0.9 && !!fade && fade.delay === light.delay + light.dur && fade.dur === 500 && fade.props === 'opacity' && end === fade.delay + fade.dur,
            JSON.stringify({ flips: flips.map((x) => [x.cls, x.delay, x.dur]), light, fade }));
          const pp = first.paper;
          check(`opening: the paper reads as paper: ${pp.sheets} blank sheets under the contents page each curl their free edge with ${pp.strips.join('/')} strips that show a ruled back, each turning sheet casts its own shadow and carries a shaded curve, the page block shows the edges of the sheets under it, and there are no step pages left`,
            pp.sheets >= 4 && pp.strips.every((n) => n === 6) && pp.versos === pp.sheets * 6 && pp.casts === pp.sheets + 1 && pp.curves === pp.sheets + 1 && pp.stack >= 6 && pp.light && pp.oldPages === 0, JSON.stringify(pp));
          const sk = first.skip, ratio = contrast(sk.color, sk.bg);
          check(`opening: a screen reader meets only the Skip Intro button. It is small gray type in the bottom corner, readable (contrast ${ratio.toFixed(1)} to 1 at worst) and in the Tab order`,
            first.stage === 'true' && same(first.readable, ['Skip Intro']) && sk.tag === 'BUTTON' && sk.type === 'button' && sk.tab === 0 && sk.size <= 14 && sk.size >= 12 && sk.color === 'rgb(86, 96, 90)' && ratio >= 4.5 && sk.right <= 24 && sk.bottom <= 24 && sk.h <= 40,
            JSON.stringify({ stage: first.stage, readable: first.readable, sk }));
          // Ten seconds after the load nothing is animating.
          await on.waitFor(() => performance.now() > 10000, { timeout: 12000 });
          const later = await on.evaluate(() => ({ anims: document.getAnimations().length, ...window.fullCreditKY.motion(), left: document.querySelectorAll('.intro, .intro__leaf').length }));
          check('opening: ten seconds after the load nothing is animating and nothing of it is left on the page', later.anims === 0 && later.running === 0 && later.intro === false && later.left === 0, JSON.stringify(later));
        }
        check(`opening, ${size}: no page errors`, on.errors.length + off.errors.length === 0, on.errors.concat(off.errors).join('\n'));
        await on.close(); await off.close();
      }

      // What does not end it: a click on it, a tap, the wheel, a swipe and ordinary keys. The page does not scroll meanwhile.
      {
        const desk = await fresh(1280, 800, false), mid = await center(desk, '#intro'), tries = [];
        await mouseAt(desk, mid.x, mid.y); tries.push(['click', await showing(desk), (await widths(desk)).y]);
        await desk._send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: mid.x, y: mid.y, deltaX: 0, deltaY: 500 }); await sleep(120); tries.push(['wheel', await showing(desk), (await widths(desk)).y]);
        for (const key of ['x', 'Enter', 'Space', 'PageDown', 'ArrowDown', 'End']) { await desk.press(key); await sleep(30); tries.push([key, await showing(desk), (await widths(desk)).y]); }
        const keptAll = await showing(desk);
        await desk.waitFor(() => !document.getElementById('intro'), { timeout: 10000 });
        // The same wheel once it has gone does scroll, so the test above means something.
        await desk._send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: mid.x, y: mid.y, deltaX: 0, deltaY: 500 });
        await until(desk, () => scrollY > 0, null, 60);
        const wheelLater = (await widths(desk)).y;
        check('opening: a click on it, the mouse wheel and the keys x, Enter, Space, Page Down, Arrow Down and End do not end it, and the page stays at the top (the same wheel scrolls the page once it has gone)',
          tries.every((t) => t[1] === true && t[2] === 0) && keptAll && wheelLater > 0, JSON.stringify({ tries, wheelLater }));
        const phone = await fresh(390, 664, true, { touch: true }), pm = await center(phone, '#intro'), taps = [];
        await phone._send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pm.x, y: pm.y }] }); await phone._send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        taps.push(['tap', await showing(phone), (await widths(phone)).y]);
        await swipe(phone, Math.round(pm.x), Math.round(pm.y + 150), Math.round(pm.y - 150));
        taps.push(['swipe', await showing(phone), (await widths(phone)).y]);
        await phone.waitFor(() => !document.getElementById('intro'), { timeout: 10000 });
        await swipe(phone, Math.round(pm.x), Math.round(pm.y + 150), Math.round(pm.y - 150));
        await until(phone, () => scrollY > 0, null, 60);
        const swipeLater = (await widths(phone)).y;
        check('opening: on a phone a tap on it and a swipe do not end it, and the page stays at the top (the same swipe scrolls the page once it has gone)', taps.every((t) => t[1] === true && t[2] === 0) && swipeLater > 0, JSON.stringify({ taps, swipeLater }));
        check('opening: no page errors while it was clicked, scrolled and typed at', desk.errors.length + phone.errors.length === 0, desk.errors.concat(phone.errors).join('\n'));
        await desk.close(); await phone.close();
      }

      // What ends it at once: Skip Intro, Escape, a button in the top line. The Skip To Content link too.
      {
        const ends = {};
        let p = await fresh(1280, 800, false);
        const sk = await center(p, '.intro__skip');
        await mouseAt(p, sk.x, sk.y);
        ends.skip = await p.evaluate(() => ({ gone: !document.getElementById('intro'), y: scrollY, focus: document.activeElement && document.activeElement.id }));
        await p.close();
        p = await fresh(1280, 800, false);
        await p.press('Escape');
        ends.escape = await p.evaluate(() => ({ gone: !document.getElementById('intro'), y: scrollY }));
        await p.close();
        p = await fresh(1280, 800, false);
        const about = await center(p, '.bar__nav > [data-open="dlg-about"]');
        await mouseAt(p, about.x, about.y);
        ends.about = await p.evaluate(() => ({ gone: !document.getElementById('intro'), dialog: document.getElementById('dlg-about').open }));
        await p.close();
        p = await fresh(390, 664, true);
        const more = await center(p, '#btn-more');
        await mouseAt(p, more.x, more.y);
        ends.more = await p.evaluate(() => ({ gone: !document.getElementById('intro'), menu: !document.getElementById('more-menu').hidden }));
        await p.close();
        p = await fresh(1280, 800, false);
        await p.click('.bar__nav > [data-motion-toggle]');
        ends.pause = await p.evaluate(() => ({ gone: !document.getElementById('intro'), motion: document.documentElement.getAttribute('data-motion'), anims: document.getAnimations().length }));
        await p.close();
        check('opening: Skip Intro ends it at once, with the page at the top and the keyboard handed to the page', ends.skip.gone && ends.skip.y === 0 && ends.skip.focus === 'main', JSON.stringify(ends.skip));
        check('opening: Escape ends it at once', ends.escape.gone && ends.escape.y === 0, JSON.stringify(ends.escape));
        check('opening: a button in the top line ends it at once and does its own job: About opens, More opens its menu on a phone, and Pause Motion turns motion off with nothing left moving',
          ends.about.gone && ends.about.dialog && ends.more.gone && ends.more.menu && ends.pause.gone && ends.pause.motion === 'off' && ends.pause.anims === 0, JSON.stringify(ends));
        // By keyboard: Skip Intro comes right after the top line's buttons, and Enter on it ends it.
        p = await fresh(1280, 800, false);
        await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
        const order = [];
        for (let i = 0; i < 12; i++) { await p.press('Tab'); const n = await p.evaluate(() => { const el = document.activeElement; return el.classList.contains('intro__skip') ? 'Skip Intro' : el.id ? '#' + el.id : el.textContent.trim(); }); order.push(n); if (n === 'Skip Intro') break; }
        await p.press('Enter');
        const byKey = await p.evaluate(() => ({ gone: !document.getElementById('intro'), focus: document.activeElement && document.activeElement.id }));
        await p.close();
        check(`opening: by keyboard, Skip Intro comes right after the top line's buttons (${order.join(', ')}), and Enter on it ends it and moves on into the page`,
          same(order, ['Skip To Content', '#btn-open', '#btn-save', '#btn-new', 'Rules And Sources', 'About', 'Pause Motion', 'Skip Intro']) && byKey.gone && byKey.focus === 'main', JSON.stringify({ order, byKey }));
        p = await fresh(1280, 800, false);
        await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
        await p.press('Tab'); await p.press('Enter');
        const viaSkip = await p.evaluate(() => ({ gone: !document.getElementById('intro'), focus: document.activeElement && document.activeElement.id }));
        await p.close();
        check('opening: the Skip To Content link ends it too, since it is the keyboard\'s way past the top line', viaSkip.gone && viaSkip.focus === 'main', JSON.stringify(viaSkip));
      }

      // When it never shows: motion off, a device that asks for less motion, paper and scripts off. It plays once a load.
      {
        const never = {};
        for (const [name, more] of [['?motion=off', { url: QUIET_URL }], ['reduced motion', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }], ['print', { media: 'print' }]]) {
          const p = await fresh(1280, 800, false, more);
          never[name] = await p.evaluate(() => document.querySelectorAll('#intro, .intro').length);
          await p.close();
        }
        const dark = await browser.newPage({ width: 1280, height: 800 });
        await dark._send('Emulation.setScriptExecutionDisabled', { value: true });
        await dark.goto(MOTION_URL);
        never['scripts off'] = await dark.evaluate(() => document.querySelectorAll('#intro, .intro').length);
        await dark.close();
        // Printing while it plays: paper never shows it, and it is ended.
        const p = await fresh(1280, 800, false);
        await p.emulateMedia({ media: 'print' });
        const onPaper = await p.evaluate(() => { const o = document.getElementById('intro'); return o ? getComputedStyle(o).display : 'gone'; });
        await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
        const printed = await p.evaluate(() => !document.getElementById('intro'));
        await p.emulateMedia({ media: '' });
        await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
        // It plays once a load: New, Open, Clear Example and Show The Example do not bring it back.
        await motionSettled(p);
        const again = [];
        const watchFor = () => p.evaluate(() => new Promise((done) => { let seen = false, n = 0; const tick = () => { seen = seen || !!document.querySelector('#intro, .intro'); if (++n < 20) requestAnimationFrame(tick); else done(seen); }; tick(); }));
        await p.click('#btn-clear-example'); again.push(['Clear Example', await watchFor()]);
        await p.evaluate(() => document.querySelector('[data-show-example]').click()); again.push(['Show The Example', await watchFor()]);
        await p.click('#btn-new'); if (await p.evaluate(() => document.getElementById('dlg-confirm').open)) await p.click('#confirm-go'); again.push(['New', await watchFor()]);
        await loadPlan(p, tmp, PLANS[1]); again.push(['Open', await watchFor()]);
        check('opening: it never shows with ?motion=off, with reduced motion, on paper or with scripts off', Object.values(never).every((n) => n === 0), JSON.stringify(never));
        check('opening: printing while it plays leaves it off the paper and ends it', onPaper === 'none' && printed, JSON.stringify({ onPaper, printed }));
        check('opening: it plays once a load, and Clear Example, Show The Example, New and Open do not bring it back', again.every((a) => a[1] === false), JSON.stringify(again));
        check('opening: no page errors when it is printed, or after New and Open', p.errors.length === 0, p.errors.join('\n'));
        await p.close();
      }
    } catch (err) { check('opening: ran to the end', false, err.stack || err); }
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
