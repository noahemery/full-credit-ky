// verify.mjs - checks Save, Open and the unsaved-changes warning in full-credit-ky.html.
// Run from the project folder:  node checks/verify.mjs
// Nothing to install: it drives the Chrome (or Edge) already on this machine through checks/cdp.mjs.
//
// What it tests, and only this:
//   1. Save and reopen: Save downloads a file, and opening that file brings the numbers back.
//   2. A junk file is rejected and the work on the page is unchanged.
//   3. A file from another app is rejected and the work is unchanged.
//   4. A file with an out-of-range number is rejected and the work is unchanged.
//   5. The browser warns before closing with unsaved changes, and only then.
//   6. Save still downloads with the Content-Security-Policy tag in force.
//   7. New, Clear Example and These Are Mine do what their names say.
//   8. New asks first when the numbers on the page are not saved yet: Cancel, Escape, Continue Without Saving, Save First.
//   9. Open asks first in the same way, and only then brings up the file chooser.
//  10. Other teachers: TRS 1, 2, 3 and 4 start dates, leaving with 4 years, a cash refund and a spousal benefit.
//      The summary must match calc.js run here in Node, and no step may show NaN, undefined or a broken amount.
//  11. A blank page shows no amounts, and fills in cleanly one box at a time.
//  12. Show The Example brings the example back from a blank page, and asks first when numbers are not saved.
//  13. Nothing scrolls sideways at 320 or 390 wide, in any step, for the example, a blank page and four other teachers.
//  14. The first screen: at 1366 by 650 the name, the Built For line, the for-education line, the big number, the sentence,
//      the ruler, the Stay and Leave cards and the link under them are all on screen without scrolling. At 390 by 664
//      everything through the ruler is, and so are the Stay and Leave amounts at the top of the two cards. A blank page shows its prompt in
//      place of the number and hides the ruler and the cards, and on the laptop its summary strip and step buttons are
//      on screen too. More works on a phone.
//  15. The ruler: it and Step 1's chart, buttons and table stay in step both ways, and arrow keys move it one year.
//      An ink tab under the marker says the age. From 320 to 1366 wide the flag that opens a full pension says so,
//      and no flag touches another, the hint, the marker's focus ring or the end of the ruler. At the same widths
//      the summary's labels stay in their boxes and Step 3's Save More table fits its card. In dark high contrast
//      mode nothing is left in ink on the black page.
//  16. Ctrl+S and Cmd+S download the plan, the same as the Save button. About carries the line about the automated checks,
//      and the name people read is "Full Credit".
//  17. The Stay and Leave cards on the first page, under the ruler: the example against calc.js, the ruler moving the Stay card, the
//      one-more-year line with and without a milestone, Plan B with no pay yet, no Plan B, and a blank plan.
//  18. Wording from the reviewer's notes: the plan cards say what comes in, the target and where the target comes from,
//      and nothing on the page calls the target what "you want". The service box asks for finished school years, and a
//      line under it works that number out from the TRS start date without changing what was typed. Coming back to
//      teaching (KRS 161.470) is said on the account cards, in What Leaving Changes, in Rules And Sources and the to-do list.
//      When a pension waits, How This Pension Is Figured has a row for inflation over the wait, and its rows add up.
//      The two plans are named "Stay Teaching" and "Leave Teaching" wherever they are named, on screen and in print, and
//      their buttons read "Stay" and "Leave". No visible text, label or message says "Plan A" or "Plan B".
//  19. The example stays the example while the ruler, the age buttons and the plan buttons move it about. Typing in
//      any Your Numbers box makes the plan the teacher's own.
//  20. The comparison at the top of Step 2: staying beside leaving, with work stopping at the same age. The measure
//      is each path's total from the stop age through 85, in today's dollars, summing each year. A sentence for the
//      age in the box says which path brings in more through 85 and by how much, or that the two are about the same
//      (within 5% of the larger total). A second line of that headline, when pay until the stop age differs by more
//      than 5%, says which path pays more in paychecks; the two figures are never added together. A smaller line says
//      where the lead changes across stop ages, in age order.
//      The box starts at the age just before the lead switches from one path to the other (47 for the example). With
//      several switches it is the one nearest the ruler's age, and when the lead never switches it is the ruler's age.
//      The table sets the two paths side by side at one age, the first age both have every check running, with a row
//      for each step of the years before, a row at 85 and a row for the two totals, which equal the sum of the
//      yearly figures. The table is inside a closed See Every Number disclosure, with a line on why the pension reads
//      lower at later ages, and it prints open. Two boxes above it list what each path gives, each line true against
//      the table. A second what-if picks the age Social Security starts (62, 67 or 70) for this table only, and it
//      does not move the stop age.
//      Everything is checked against calc.js, and parts add up to their total at the same age. The box takes whole
//      ages from the year after Plan B leaves to 70 and nothing else. It is a what-if: it does not move the ruler, the
//      plan cards or the summary, it does not mark the plan as changed, and it is not in the saved file. A line says
//      what the comparison needs while Step 1, the leaving date or the new-job pay is not there. It fits 320 and 390
//      wide, has a table view with the same amounts, prints without its box, and the engine in the page is calc.js
//      byte for byte.
//  21. A file saved before the plans were renamed Stay and Leave (checks/saved-before-rename.json) still opens with
//      every number, its saved choice still picks the same plan, and saving it again writes the same format and keys.
//  22. With scripts off, as in a phone's file preview, a notice near the top of the page says it needs a web browser and
//      how to open it, and the for-education lines stay visible. With scripts on, the notice is not shown.
//  23. The TRS account choice (Leave It In TRS, Roll It Over, Take It As Cash) belongs to Leave Teaching. With each of
//      the three picked, every Stay figure is the same: the first-screen number and Stay card, the summary with Stay
//      selected, the Stay plan card, Step 3 for Stay and the Stay column of the comparison. The comparison headline
//      follows calc.js with Stay's account left in TRS, so it moves only with Leave's own numbers, and taking cash
//      never tips it toward leaving.
//  24. Fixes from the final review. On a phone the summary shows the line under Left To Plan For (the amount at the
//      other ages checked), with the two amounts in that row level.
//      The Leave plan card says why its target is higher when the new job pays more than teaching, and only then.
//      An empty box in the comparison reads "After work stops, no monthly amount is higher on this path." (checked in
//      section 20). In Step 3 with Leave picked, Teach Longer starts "If you stayed until {age} instead" and says that
//      is a different plan; with Stay picked it still reads "Teach until {age}".
//      Work After Teaching says "Working longer at the same pay does not change it." when no later age lowers the
//      amount, and keeps "Working until {age} narrows it" when one does.
//      The account cards call the 12% bracket and the 6% return starting guesses from Your Numbers until the teacher
//      changes them, the rollover income line ends "Not guaranteed.", the cash card says state income tax may also
//      apply, and the heads-up says a refund owes income tax, plus the penalty unless you leave at 55 or later.
//      Kentucky Deferred Comp is "open to public school employees where the district takes part. Ask your district.",
//      in Rules And Sources and in Step 3, and nowhere is it open to public school employees without that.
//  25. The motion layer's switch. Sections 1 to 24 load the page with ?motion=off. Motion is on by default, with
//      timing tokens of about 120, 220 and 420ms. Pause Motion turns it off and reads Play Motion, in the top line, in
//      More on a phone and in the footer, and the same control turns it back on. ?motion=off and a device that asks
//      for less motion both start with it off. Nothing is stored. The top line keeps its height at every laptop
//      width, the control keeps its width under either label, and every first-screen piece sits in the same place
//      with motion on and off at 1366 by 650, 1280 by 800, 390 by 664 and 320 by 568.
//  26. The motion effects, one at a time. Each is checked for what it shows while it plays, that nothing changes size,
//      and that it ends on the page as it stands with motion off.
//      The number roll: moving the ruler lays a count over the big number, the Stay amount and the summary amounts.
//      The amount underneath is already the new one, its box keeps its width, a second move starts from the number
//      then showing, and with motion off no count appears.
//      The comparison glide: a new Stop Working At age or Social Security age makes the amounts in the table count,
//      a box line with new words fades in, and the old headline fades out over the new one without taking room.
//      The milestone flags: a flag the marker reaches or passes going up pops once, with its mark and the ruler's
//      tick. Going down past a flag does nothing. A flag that was not crossed does not move, and nothing is left running.
//      The bars: each time a step's bars come into view they grow from zero, once for that visit. They play again
//      only after they have fully left the window or their step was closed, not for a small scroll. In an income bar
//      the hatched Left To Plan For part starts last. They end at the size they have with motion off.
//      Hover and press: with a mouse, a step tab, a top-line button and an account choice lift under the pointer and
//      press down, and so does the ruler's marker. The heads-up boxes and Take It As Cash do not. Nothing lifts on a
//      touch screen or with motion off.
//      Show Your Work: the first time How This Pension Is Figured comes into view its rows appear one after another,
//      ending on the pension, in about 1.2 seconds. Every row is in the page from the start.
//      Play The Years: the block sits between the two boxes and See Every Number, with a track for each path from the
//      stop age to 85. Each band is named in words and starts at the age calc.js starts that check. The marker rests
//      at the stop age with each path's total from calc.js. The button runs it from there to 85 in about six seconds,
//      once, then reads Replay. Arrow keys and dragging move it, and take over from a run. With motion off the marker
//      rests at the stop age too and the button puts it at 85. It is hidden with the comparison and fits 320 and 390 wide.
//      Under the tracks one caption says what the marker's amounts are.
//      The label is static: nothing plays on the small cover label as the page opens, and it sits where it does with motion off.
//      The Saved stamp: after a save the word Saved is pressed on just under the Save button, fixed to the window,
//      hidden from screen readers, for about a second and a half. Nothing moves for it, and it is never shown with
//      motion off.
//  27. The motion layer's whole-page checks, which live in checks/motion.mjs and can be run alone from there: the
//      same text with motion on and off for five teachers, no layout shift, a stress run, Play The Years against
//      calc.js, pausing, nothing left running, save and open, print and scripts off, the keyboard and high contrast,
//      a sealed frame, size and speed, and the opening notebook. That file's header lists them.

import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl, readPng } from './cdp.mjs';
import { motionChecks, endIntro, until } from './motion.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = path.resolve(here, '..', 'full-credit-ky.html');
// Sections 1 to 24 load the page with motion off (?motion=off), so they test the finished page and never an effect
// part way through. Section 25 on tests the motion layer itself and loads MOTION_URL, where motion is on by default.
const MOTION_URL = fileUrl(PAGE_FILE);
const PAGE_URL = MOTION_URL + '?motion=off';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fcky-verify-'));

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log('PASS  ' + name); }
  else { failed++; console.log('FAIL  ' + name + (detail ? '\n      ' + String(detail).split('\n').join('\n      ') : '')); }
  return ok;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// The sideways scale in a computed transform such as "matrix(0.58, 0, 0, 1, 0, 0)". Used as: new DOMMatrixLite(text) < 0.1.
class DOMMatrixLite { constructor(text) { this.a = Number((/matrix\(([-\d.e]+)/.exec(text) || [0, 1])[1]); } valueOf() { return this.a; } }

// ---- small page helpers ----
const snapshot = (page) => page.evaluate(() => window.fullCreditKY.snapshot());
const stripText = (page) => page.evaluate(() => document.getElementById('strip').innerText.replace(/\s+/g, ' ').trim());
const fieldText = (page, id) => page.evaluate((i) => document.getElementById(i).value, id);
async function openPage(browser) {
  const page = await browser.newPage({ width: 1280, height: 800 });
  await page.goto(PAGE_URL);
  await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
  return page;
}
// The same page with motion on, as it opens by default, once anything that plays on load has ended.
async function openMotion(browser, size = { width: 1280, height: 800 }) {
  const page = await browser.newPage(size);
  await page.goto(MOTION_URL);
  await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
  await endIntro(page);
  await motionSettled(page);
  return page;
}
// A tab that is not in front gets about one animation frame a second, so an effect is over before it can be watched.
// Bring the page to the front before reading an effect frame by frame.
const front = (page) => page._send('Page.bringToFront');
// The page redraws on the next animation frame after a change. Wait for that before reading what it shows.
const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))));
// Wait until no effect of the motion layer is in flight: no running animation and none of the page's own, for two frames running.
const motionSettled = (page, timeout = 15000) => page.waitFor(() => new Promise((done) => {
  const quiet = () => document.getAnimations().length === 0 && window.fullCreditKY.motion().running === 0;
  requestAnimationFrame(() => { const one = quiet(); requestAnimationFrame(() => done(one && quiet())); });
}), { timeout });
// Type a salary the way a person would: click the box, clear it, type, then leave the box.
async function typeSalary(page, text) {
  await page.type('#f-salary', text, { clear: true });
  await page.press('Tab');
  await settle(page);
}
// Click Save and return the downloaded file's name, text and parsed content.
async function saveAndRead(page) {
  await page.click('#btn-save');
  const got = await page.waitForDownload({ timeout: 10000 });
  const text = fs.readFileSync(got.path, 'utf8');
  let json = null;
  try { json = JSON.parse(text); } catch { /* reported by the caller */ }
  return { name: got.suggestedFilename, url: got.url, text, json };
}
// Hand a file to the page's Open input, as the file chooser would.
async function openFile(page, file) { await page.setInputFiles('#file-input', [file]); }
const confirmOpen = (page) => page.evaluate(() => document.getElementById('dlg-confirm').open);
const bannerShown = (page) => page.evaluate(() => !document.getElementById('example-banner').hidden);
// What New and Clear Example leave behind: no personal numbers, only the starting assumptions.
const BLANK = {
  birthYear: null, entryYear: null, entryMonth: null, service: null, salary: null, raisePct: 2.5, inflPct: 2.5, retireAge: null,
  acctBal: null, suppBal: null, pastYears: null, pastPay: null, sidePay: null, spousePIA: null, claimAge: 67,
  leaveIn: null, acctChoice: 'leave', nextPayA: null, workUntilA: 67, nextPayB: null, workUntilB: 67,
  fedBracket: 12, balance: null, monthly: null, returnPct: 6, targetPct: 80, drawPct: 4, plan: 'A',
};

// ---- helpers for the "other teachers" checks ----
// calc.js itself, run here in Node, so the page's numbers are compared with the tested engine and not with the page's own copy.
const TG = createRequire(import.meta.url)('../calc.js');
const usd = (x) => '$' + Math.round(Math.max(0, x)).toLocaleString('en-US');
const usdRound = (x) => (x >= 10000 ? '$' + (Math.round(x / 100) * 100).toLocaleString('en-US') : usd(x));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// The TRS account choice (leave it, roll it over, cash) belongs to the Leave path. The page hands calc.js the Stay
// path with the account left in TRS, whatever is picked.
const stayIn = (s) => ({ ...s, acctChoice: 'leave' });
// What the page should hand to calc.js for these numbers: blanks count as zero, and a blank stopping age means the first age with a full pension.
function workOut(data) {
  const s = { nowYear: new Date().getFullYear() };
  for (const [k, v] of Object.entries(data)) s[k] = typeof v === 'string' ? v : (typeof v === 'number' && Number.isFinite(v) ? v : 0);
  for (const [k, v] of [['claimAge', 67], ['workUntilA', 67], ['workUntilB', 67], ['drawPct', 4], ['entryMonth', 8]]) if (!s[k]) s[k] = v;
  const b = TG.basics(s);
  let full = null;
  for (let a = b.age0; a <= 80 && full === null; a++) { const e = TG.elig(b.tier, a, s.service + a - b.age0); if (e.ok && e.cut === 0) full = a; }
  s.retireAge = clamp(data.retireAge === null ? (full || 65) : data.retireAge, b.age0, 80);
  if (data.leaveIn !== null) s.leaveIn = clamp(s.leaveIn, 0, 80 - b.age0);
  return { s, tier: b.tier, table: TG.pensionTable(s, s.retireAge), A: TG.evalPlan(stayIn(s), 'A'), B: data.leaveIn !== null ? TG.evalPlan(s, 'B') : null };
}
// The age checked with the most left to plan for (the first one wins a tie), as the summary shows it.
function worstOf(e) { let w = e.snaps[0]; for (const x of e.snaps) if (x.gap > w.gap + 0.005) w = x; return w; }
// Every number in a calc.js result that is NaN or infinite, by name.
function notFinite(value, name, out = [], seen = new Set()) {
  if (typeof value === 'number') { if (!Number.isFinite(value)) out.push(name); }
  else if (value && typeof value === 'object' && !seen.has(value)) { seen.add(value); for (const [k, v] of Object.entries(value)) notFinite(v, `${name}.${k}`, out, seen); }
  return out;
}
// ---- helpers for the comparison at the top of Step 2 (it began as the break-even comparison) ----
// The page's rule, worked out here from calc.js and not from the page's own copy. For every stop age from the year
// after Plan B leaves teaching to 70: staying (teach until then, with no work after) beside leaving (the new job
// until then), by everything each path brings in from the stop age through 85, in today's dollars: twelve months
// at each age, added up, and rounded as the page shows a total (to the nearest $100 from $10,000).
// At each stop age one path is ahead, or the two are "about the same": within 5% of the larger total.
// The table still sets the two monthly amounts side by side at one age, sameAge: the later of the two ages at which
// each path's last check has started.
// claim is the age Social Security starts, when the picker in the comparison is not on the age in Your Numbers.
const END = 85;
const roundShown = (x) => (x >= 10000 ? Math.round(x / 100) * 100 : Math.round(x));
// What one path brings in each year from the stop age through 85, and the sum of those years.
const yearly = (e, age) => { const out = []; for (let a = age; a <= END; a++) out.push(12 * e.at(a).total); return out; };
const through85 = (e, age) => yearly(e, age).reduce((n, x) => n + x, 0);
const sideOf = (a, b) => (Math.abs(a - b) <= 0.05 * Math.max(a, b) ? 'same' : (a > b ? 'stay' : 'leave'));
function breakEven(data, claim) {
  const w = workOut(data), min = w.B.sepAge + 1, list = [], claimAge = claim || w.s.claimAge;
  for (let age = min; age <= 70; age++) {
    const stay = TG.evalPlan(stayIn({ ...w.s, retireAge: age, nextPayA: 0, claimAge }), 'A'), leave = TG.evalPlan({ ...w.s, workUntilB: age, claimAge }, 'B');
    const totals = [roundShown(through85(stay, age)), roundShown(through85(leave, age))];
    list.push({ age, stay, leave, sameAge: Math.max(stay.allAge, leave.allAge), totals, diff: totals[0] - totals[1], side: sideOf(totals[0], totals[1]) });
  }
  const at = (age) => list[age - min];
  // The stop ages as ranges in age order.
  const ranges = [];
  for (const r of list) { const last = ranges[ranges.length - 1]; if (last && last.side === r.side) last.to = r.age; else ranges.push({ side: r.side, from: r.age, to: r.age }); }
  // A lead switch: the first age one path is ahead after the other had been. Ages that are about the same have no leader.
  const switches = [];
  let leader = '';
  for (const g of ranges) { if (g.side === 'same') continue; if (leader && g.side !== leader) switches.push(g.from); leader = g.side; }
  // The box starts just before the switch nearest the ruler's age (the later one on a tie), or at the ruler's age when there is none.
  const ruler = w.s.retireAge;
  const age = switches.length ? switches.reduce((best, a) => (Math.abs(a - 1 - ruler) <= Math.abs(best - 1 - ruler) ? a : best), switches[0]) - 1 : clamp(ruler, min, 70);
  return { w, min, list, at, ranges, switches, ruler, age, claimAge, mine: w.s.claimAge };
}
const WORD = { stay: 'staying', leave: 'leaving' };
const AHEAD = { stay: 'staying brings in more', leave: 'leaving brings in more', same: 'the two are about the same' };
// The line beside the box: where the page opens the box and why, then the range. With a lead switch the reason is the
// end of a close stretch or the last age before the other path is ahead. Once the box is on another age (box), the
// line names the opening age as the break-even that the link goes back to.
const startHint = (be, box = be.age) => {
  const why = !be.switches.length ? (be.ruler >= be.min && be.ruler <= 70 ? 'the age on the ruler' : 'the age nearest the ruler')
    : be.at(be.age).side === 'same' ? 'the last stop age where the two are about the same' : `the last stop age before ${AHEAD[be.at(be.age + 1).side]}`;
  return `${be.switches.length && box !== be.age ? 'Break-even is' : 'Opens on'} ${be.age}, ${why}. Any age from ${be.min} to 70.`;
};
// The pay over the years the two paths differ, from the year Plan B leaves teaching to the stop age: teaching pay if you
// stay (each year's, added up), the new job's pay if you leave, each total rounded as the page shows it.
const payWant = (be, age) => {
  const years = be.list.filter((r) => r.age <= age).map((r) => r.stay.pension.payToday);
  const teach = roundShown(years.reduce((n, x) => n + x, 0)), work = roundShown(be.at(age).leave.nextPay * years.length);
  return { side: sideOf(teach, work), more: Math.abs(teach - work) };
};
// The headline for the age in the box, two lines: which path brings in more through 85, by the difference between the
// two totals as shown, then, when pay until the stop age differs by more than 5%, which path pays more in paychecks.
const evenFirst = (be, age) => {
  const r = be.at(age);
  return r.side === 'same' ? `After work stops at ${age}, the two paths bring in about the same through age 85.` : `After work stops at ${age}, ${WORD[r.side]} brings in about ${usd(Math.abs(r.diff))} more through age 85.`;
};
const evenPayLine = (be, age) => { const p = payWant(be, age); return p.side === 'same' ? '' : `Until then, ${WORD[p.side]} pays about ${usd(p.more)} more in paychecks.`; };
const evenHeadline = (be, age) => [evenFirst(be, age), evenPayLine(be, age)].filter(Boolean).join(' ');
// The smaller line under it: where the lead changes across stop ages, every range in age order.
function evenWhere(be) {
  const up = (t) => t[0].toUpperCase() + t.slice(1);
  return be.ranges.map((g, i) => {
    if (be.ranges.length === 1) return `${up(AHEAD[g.side])} ${be.min === 70 ? 'at stop age 70' : `at every stop age from ${be.min} to 70`}.`;
    if (i === 0) return `${up(AHEAD[g.side])} ${g.from === g.to ? `at stop age ${g.from}` : `at stop ages ${g.from} to ${g.to}`}.`;
    return `${g.from === g.to ? 'At' : 'From'} ${g.from}, ${AHEAD[g.side]}.`;
  }).join(' ');
}
const ONLY = 'Through 85 only. A longer life adds more to the path that pays more later.';
// The three sources at one age as the whole dollars the page shows, which add up to the whole-dollar total.
function wholeParts(x) {
  const total = Math.round(x.total), out = { pension: x.pension >= 0.5 ? Math.round(x.pension) : 0, ss: x.ss >= 0.5 ? Math.round(x.ss) : 0, savings: 0 };
  if (x.savings >= 0.5) out.savings = Math.max(0, total - out.pension - out.ss);
  else if (out.ss) out.ss = Math.max(0, total - out.pension);
  else if (out.pension) out.pension = total;
  return out;
}
// When a plan's income starts, as the page says it: the age every check has started, and whether one started earlier.
// Its checks grouped by the age each begins, earliest first: [{ age, names }].
const incomeStart = (e) => {
  const list = [e.hasPension && e.pensionMonthly >= 0.5 && ['pension', e.drawAge], e.ss.monthly >= 0.5 && ['Social Security', e.claimAge], e.savingsMonthly >= 0.5 && ['savings', e.stopAge]].filter(Boolean);
  return [...new Set(list.map((x) => x[1]))].sort((a, b) => a - b).map((age) => ({ age, names: list.filter((x) => x[1] === age).map((x) => x[0]) }));
};
// The line on a first-screen card, whose amount is given at one age: "The pension has been paying since 55." for a
// start before that age (naming what started then), "Starts at 67." for a start at it, and "The pension has been paying
// since 60, the rest from 67." when one check starts first.
const startLine = (groups, at) => {
  if (!groups.length) return null;
  const names = (g) => listAnd(g.names.map((n) => (n === 'pension' ? 'the pension' : n)));
  const paying = (g) => `${g.names.length === 1 && g.names[0] !== 'savings' ? ' has' : ' have'} been paying since ${g.age}`;
  const when = (g) => (g.age < at ? paying(g) : ` from ${g.age}`);
  if (groups.length === 1 && groups[0].age >= at) return `Starts at ${groups[0].age}.`;
  const text = groups.length === 1 ? `${names(groups[0])}${paying(groups[0])}`
    : groups.length === 2 ? `${names(groups[0])}${when(groups[0])}, the rest ${groups[1].age < at ? 'since' : 'from'} ${groups[1].age}` : groups.map((g) => `${names(g)}${when(g)}`).join(', ');
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
};
// The age the two plans as set are put side by side at: the later of the two ages at which each plan's last check has started.
const sharedAge = (w) => Math.max(w.A.allAge, w.B.allAge);
const listAnd = (a) => (a.length <= 1 ? a.join('') : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
// Step 2's lead for two whole plans, up to the sentence about the TRS account that can follow it: both totals at the
// shared age in one sentence, then when each path starts paying.
function leadWant(w) {
  const { A, B } = w, at = sharedAge(w);
  const the = (g) => listAnd(g.names.map((n) => (n === 'pension' ? 'the pension' : n))), verb1 = (g) => (g.names.length === 1 && g.names[0] !== 'savings' ? 'starts' : 'start');
  // With a new job, the Leave path is on a paycheck until it ends, and the sentence says so first.
  const start = (who, groups, job) => {
    if (!groups.length) return job ? ` If you leave, you work your new job until ${job}.` : '';
    if (groups.length === 1 && !job) return ` ${who === 'stay' ? 'Staying' : 'Leaving'} pays from ${groups[0].age}.`;
    const parts = job ? [`you work your new job until ${job}`] : [];
    if (groups.length === 1) return ` If you ${who}, ${parts[0]}, and your retirement income starts at ${groups[0].age}.`;
    parts.push(`${the(groups[0])} ${verb1(groups[0])} at ${groups[0].age}`);
    if (groups.length === 2) parts.push(`the rest at ${groups[1].age}`); else parts.push(...groups.slice(1).map((g) => `${the(g)} at ${g.age}`));
    return ` If you ${who}, ${listAnd(parts)}.`;
  };
  const job = B.hasNext && B.stopAge > B.sepAge ? B.stopAge : null;
  return `At ${at}, staying until ${A.sepAge} brings in about ${usd(A.at(at).total)} a month and ${B.sepAge === A.age0 ? 'leaving now' : `leaving at ${B.sepAge}`} about ${usd(B.at(at).total)}.${start('stay', incomeStart(A))}${start('leave', incomeStart(B), job)}`;
}
// The lines on a first-screen card when both plans are whole: the amount at the shared age, when the income starts,
// then the pension lines. The Leave card's one-more-year line, when it has one, comes after these.
function cardWant(w, which) {
  const e = which === 'A' ? w.A : w.B, at = sharedAge(w), start = startLine(incomeStart(e), at), lines = [`${usd(e.at(at).total)} a month at ${at}`];
  if (start) lines.push(start);
  const ss = which === 'B' && e.ss.monthly >= 0.5, work = e.hasNext ? 'your new work' : 'your other work', also = ss ? `, plus Social Security from ${work}` : '';
  const none = !e.pension.vested ? 'A pension starts at 5 years of service credit.' : e.mode === 'cash' ? 'The account is taken as cash, so no pension is drawn.' : 'The account is rolled over, so no pension is drawn.';
  if (!e.hasPension) lines.push((ss ? `Social Security from ${work}. ` : '') + none);
  else if (e.drawAge < at) lines.push(`Pension ${usd(wholeParts(e.at(at)).pension)} a month by then, in today’s dollars${also}.`, `The pension starts at ${usd(e.pensionMonthly)} a month at ${e.drawAge}.`);
  else lines.push(`Pension ${usd(e.pensionMonthly)} a month${e.drawAge > e.sepAge ? ` from ${e.drawAge}` : ''}${also}.`);
  return lines;
}
const partLines = (x) => { const p = wholeParts(x); return [p.pension && `Pension ${usd(p.pension)}`, p.ss && `Social Security ${usd(p.ss)}`, p.savings && `Savings ${usd(p.savings)}`].filter(Boolean); };
// The comparison as a teacher reads it: the box, the sentence, the column heads and every cell.
const evenRead = (page) => page.evaluate(() => {
  const shown = (n) => !!n && n.getClientRects().length > 0, flat = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');
  const fig = document.getElementById('s2-even'), need = document.getElementById('s2-even-need'), input = document.getElementById('f-stopAt'), back = document.getElementById('even-back');
  const cell = (c) => ({ text: flat(c.querySelector('.even__text')), big: flat(c.querySelector('.even__amt b')), amt: flat(c.querySelector('.even__amt')), parts: [...c.querySelectorAll('.even__parts li')].map(flat),
    since: flat(c.querySelector('.even__since')), note: flat(c.querySelector('.even__note:not(.even__since)')) });
  const radios = [...document.querySelectorAll('#claim-seg input')];
  const plans = document.getElementById('s2-plans');
  return {
    shown: shown(fig), need: shown(need) ? flat(need) : '', title: flat(document.getElementById('even-title')),
    inStep2: !!document.querySelector('#step-2 #s2-body > #s2-even'), abovePlans: shown(fig) && shown(plans) && fig.getBoundingClientRect().bottom <= plans.getBoundingClientRect().top,
    box: input.value, min: input.min, max: input.max, hint: flat(document.getElementById('h-stopAt')), back: shown(back) ? flat(back) : '', error: flat(document.getElementById('e-stopAt')),
    down: document.getElementById('stop-down').disabled, up: document.getElementById('stop-up').disabled, say: flat(document.getElementById('even-say')),
    where: flat(document.getElementById('even-where')), only: flat(document.getElementById('even-only')), live: flat(document.getElementById('even-live')),
    giveTitles: [...fig.querySelectorAll('.even__give h4')].map(flat),
    gives: { stay: [...document.querySelectorAll('#give-stay li')].map(flat), leave: [...document.querySelectorAll('#give-leave li')].map(flat) },
    none: { stay: flat(document.querySelector('#give-stay .even__none')), leave: flat(document.querySelector('#give-leave .even__none')) },
    cols: [...fig.querySelectorAll('.even__col')].map((c) => ({ name: flat(c.querySelector('b')), how: flat(c.querySelector('span')) })),
    rows: [...fig.querySelectorAll('.even__row:not(.even__row--head)')].map((r) => ({ label: r.querySelector('.even__label').firstChild.textContent.replace(/\s+/g, ' ').trim(), both: flat(r.querySelector('.even__both')),
      key: r.classList.contains('is-key'), gap: r.classList.contains('is-gap'), shared: r.classList.contains('is-shared'), cells: [...r.querySelectorAll('.even__cell')].map(cell) })),
    claimLabel: flat(document.getElementById('l-claimAt')), claims: radios.map((n) => n.value), claim: (radios.find((n) => n.checked) || {}).value || '', claimHint: flat(document.getElementById('h-claimAt')),
    cap: flat(document.getElementById('even-cap')), why: document.getElementById('even-why').hidden ? '' : flat(document.getElementById('even-why')), focusOnBox: document.activeElement === input,
    all: (() => { const d = document.getElementById('even-all'), grid = document.getElementById('even-grid'), gives = fig.querySelector('.even__gives');
      return { open: d.open, summary: flat(d.querySelector(':scope > summary')), gridSeen: grid.checkVisibility(), holdsGrid: d.contains(grid), holdsCaption: d.contains(document.getElementById('even-cap')) && d.contains(document.getElementById('even-why')),
        holdsTableView: !!d.querySelector(':scope > details.tview #even-table'), belowBoxes: shown(d) && shown(gives) && d.getBoundingClientRect().top >= gives.getBoundingClientRect().bottom, tall: Math.round(d.querySelector(':scope > summary').getBoundingClientRect().height) }; })(),
  };
});
// The ages after the stop age at which a check starts on either path, in order. The last one is the shared age.
const stepAges = (S, L, age) => [...new Set([S, L].flatMap((e) => [e.hasPension && e.drawAge > age ? e.drawAge : null, e.ss.monthly > 0 && e.claimAge > age ? e.claimAge : null]).filter(Boolean))].sort((a, b) => a - b);
// What the two boxes should say for one stop age, from calc.js. Four things are looked at, in this order, and each
// goes to the path it favours: income that starts sooner, more each month in each stretch of the years before both
// paths are fully paying, more each month from the shared age, and more each month at 85. Pay while working is the
// headline's second line, so no box says it.
// Monthly amounts are whole dollars. Two amounts within 5% of the larger go in neither box. A box takes its first three.
const NOTHING = { stay: 'After work stops, no monthly amount is higher on this path.', leave: 'After work stops, no monthly amount is higher on this path.' };
function givesWant(be, age) {
  const { stay: S, leave: L, sameAge } = be.at(age), out = { stay: [], leave: [] };
  const give = (a, b, text) => { const side = sideOf(a, b); if (side !== 'same') out[side].push(text); };
  const month = (e, x) => Math.round(e.at(x).total), first = (e) => { for (let a = age; a <= END; a++) if (e.at(a).total >= 0.5) return a; return null; };
  const fromS = first(S), fromL = first(L), steps = stepAges(S, L, age);
  if (fromS !== null && fromL !== null && fromS !== fromL) { const n = Math.abs(fromS - fromL); out[fromS < fromL ? 'stay' : 'leave'].push(`Income ${n} ${n === 1 ? 'year' : 'years'} sooner, from ${Math.min(fromS, fromL)}`); }
  steps.forEach((T, i) => { const from = i ? steps[i - 1] : age, a = month(S, from), b = month(L, from); give(a, b, `${usd(Math.max(a, b))} a month from ${from} to ${T}, against ${usd(Math.min(a, b))}`); });
  for (const [x, tail] of [[sameAge, `from ${sameAge}`], [END, `at ${END}`]]) { const a = month(S, x), b = month(L, x); give(a, b, `${usd(Math.abs(a - b))} more a month ${tail}`); }
  // Pay while working is the headline's second line, not a box line.
  return { stay: out.stay.slice(0, 3), leave: out.leave.slice(0, 3) };
}
// Every line in the two boxes, checked against the rows of the table on the page and not against calc.js: the figures
// must be the table's own, and the path whose box a line is in must be the one with more, by more than 5% of the larger.
function boxProblems(seen, age) {
  const out = [], rows = seen.rows, money = (c) => dollars(c.amt), figures = (c) => (c.text.match(/\$[\d,]+/g) || []).map((t) => Number(t.replace(/[$,]/g, '')));
  const ahead = (a, b) => a > b && a - b > 0.05 * a, num = (t) => Number(t.replace(/,/g, ''));
  for (const side of ['stay', 'leave']) {
    const me = side === 'stay' ? 0 : 1, other = 1 - me, bad = (line, why) => out.push(`${side}: "${line}" ${why}`);
    if (seen.gives[side].length > 3) out.push(`${side}: ${seen.gives[side].length} lines`);
    if (!seen.gives[side].length && seen.none[side] !== NOTHING[side]) out.push(`${side}: an empty box reads "${seen.none[side]}"`);
    if (seen.gives[side].length && seen.none[side]) out.push(`${side}: a box with lines also says it has nothing`);
    for (const line of seen.gives[side]) {
      let m, row;
      if ((m = /^\$([\d,]+) a month from (\d+) to (\d+), against \$([\d,]+)$/.exec(line))) {
        row = rows.find((r) => r.gap && r.label.startsWith(`Each month from ${m[2]} until `) && r.label.endsWith(` at ${m[3]}`));
        if (!row) bad(line, 'has no row for that stretch');
        else if (row.cells[me].amt !== `$${m[1]}` || row.cells[other].amt !== `$${m[4]}` || !ahead(num(m[1]), num(m[4]))) bad(line, `beside a row of ${row.cells[me].amt} and ${row.cells[other].amt}`);
      } else if ((m = /^\$([\d,]+) more a month (?:from (\d+)|at 85)$/.exec(line))) {
        row = m[2] ? rows.find((r) => r.shared && r.label.startsWith(`Each month at ${m[2]}, when `)) : rows.find((r) => r.label === 'Each month at 85');
        if (!row) bad(line, 'has no row at that age');
        else if (money(row.cells[me]) - money(row.cells[other]) !== num(m[1]) || !ahead(money(row.cells[me]), money(row.cells[other]))) bad(line, `beside a row of ${row.cells[me].amt} and ${row.cells[other].amt}`);
      } else if ((m = /^Income (\d+) years? sooner, from (\d+)$/.exec(line))) {
        // In the table this path's first row with money in it starts at that age, and the other path's that many years later.
        const firstPaid = (k) => { const r = rows.find((x) => (x.gap || x.shared) && money(x.cells[k]) > 0); return r ? Number(/^Each month (?:from|at) (\d+)/.exec(r.label)[1]) : null; };
        if (firstPaid(me) !== Number(m[2]) || firstPaid(other) !== Number(m[2]) + Number(m[1]) || (m[1] === '1') !== / 1 year /.test(line)) bad(line, `beside first amounts at ${firstPaid(me)} and ${firstPaid(other)}`);
      } else bad(line, 'is not one of the four kinds of line (pay is the headline\'s, not a box\'s)');
    }
  }
  return out;
}
// What the comparison's rows should say for one stop age, from calc.js: working years, pay, a row for each step of the
// years before every check has started, the row at the shared age, the row at 85, the two totals through 85 and the target.
function evenWant(be, age) {
  const { stay: S, leave: L, sameAge, totals } = be.at(age), s = be.w.s, pay = (e) => { const a = usdRound(s.salary), b = usdRound(e.pension.payToday); return a === b ? `${a} a year` : `${a} to ${b} a year`; };
  const money = (x) => ({ amt: usd(x.total), parts: partLines(x), since: '', note: x.total < 0.5 ? 'No check has started yet.' : '' });
  // What starts at one age after work has stopped, as the labels say it.
  const starts = (T) => {
    const pen = [S, L].map((e) => e.hasPension && e.drawAge === T && T > age), soc = [S, L].some((e) => e.ss.monthly > 0 && e.claimAge === T && T > age);
    const whose = pen[1] && !pen[0] && S.hasPension && S.drawAge < T ? 'Leave ' : (pen[0] && !pen[1] && L.hasPension && L.drawAge < T ? 'Stay ' : '');
    return (pen[0] || pen[1]) && soc ? `the ${whose}pension and Social Security start` : (pen[0] || pen[1]) ? `the ${whose}pension starts` : soc ? 'Social Security starts' : '';
  };
  const steps = stepAges(S, L, age);
  const rows = [
    { label: 'Your working years', cells: [{ text: `${S.pension.service} teaching` }, { text: `${L.pension.service} teaching + ${age - L.sepAge} new job` }] },
    { label: 'Pay until then', cells: [{ text: pay(S) }, { text: (L.t >= 1 ? `${pay(L)}, then ` : '') + `${usdRound(L.nextPay)} a year` }] },
  ];
  steps.forEach((T, i) => {
    const from = i ? steps[i - 1] : age, until = `${starts(T)} at ${T}`, cells = [money(S.at(from)), money(L.at(from))];
    const savingsOnly = (x) => x.savings >= 0.5 && x.pension < 0.5 && x.ss < 0.5, a = S.at(from), b = L.at(from);
    rows.push({ label: `Each month from ${from} until ${until}`, gap: true, cells, both: savingsOnly(a) && savingsOnly(b) && usd(a.total) === usd(b.total) ? `The same on both paths. Only savings pay until ${until}.` : '' });
  });
  const shared = (e) => ({ ...money(e.at(sameAge)), since: [e.hasPension ? `Pension since ${e.drawAge}` : '', e.ss.monthly >= 0.5 ? `Social Security since ${e.claimAge}` : ''].filter(Boolean).join(', ').replace(/(.)$/, '$1.'),
    ...(e.hasPension ? {} : { note: undefined }) });
  rows.push({ label: `Each month at ${sameAge}, when ${starts(sameAge) || 'work stops'}`, shared: true, cells: [shared(S), shared(L)] });
  rows.push({ label: 'Each month at 85', cells: [money(S.at(85)), money(L.at(85))] });
  rows.push({ label: `Total from ${age} through 85`, key: true, cells: totals.map((t) => ({ amt: usdRound(t), parts: [], since: '', note: '' })) });
  rows.push({ label: `Target (${s.targetPct}% of pay)`, cells: [{ amt: usd(S.target), note: `${s.targetPct}% of ${usdRound(S.basePay)} a year` }, { amt: usd(L.target), note: `${s.targetPct}% of ${usdRound(L.basePay)} a year` }] });
  return rows;
}
// Every place a comparison's rows differ from what calc.js says for that stop age. Empty when they agree.
function evenDiffs(seen, be, age) {
  const out = [], want = evenWant(be, age);
  if (seen.rows.length !== want.length) out.push(`${seen.rows.length} rows, not ${want.length}: ${JSON.stringify(seen.rows.map((r) => r.label))}`);
  want.forEach((w, i) => {
    const row = seen.rows[i];
    if (!row) return;
    if (row.label !== w.label) out.push(`row ${i + 1} is "${row.label}", not "${w.label}"`);
    if (!!row.key !== !!w.key || !!row.gap !== !!w.gap || !!row.shared !== !!w.shared) out.push(`row ${i + 1} ("${w.label}") is marked key ${row.key}, gap ${row.gap}, shared ${row.shared}`);
    if ((row.both || '') !== (w.both || '')) out.push(`${w.label}: under the label "${row.both}", not "${w.both || ''}"`);
    w.cells.forEach((c, k) => {
      const got = row.cells[k] || {}, who = `${w.label}, ${k ? 'leave' : 'stay'}`;
      if (c.text !== undefined && got.text !== c.text) out.push(`${who}: "${got.text}", not "${c.text}"`);
      if (c.amt !== undefined && got.amt !== c.amt) out.push(`${who}: "${got.amt}", not "${c.amt}"`);
      if (c.parts !== undefined && !same(got.parts, c.parts)) out.push(`${who}: parts ${JSON.stringify(got.parts)}, not ${JSON.stringify(c.parts)}`);
      if (c.since !== undefined && got.since !== c.since) out.push(`${who}: "${got.since}", not "${c.since}"`);
      if (c.note !== undefined && got.note !== c.note) out.push(`${who}: note "${got.note}", not "${c.note}"`);
    });
  });
  return out;
}
// The row at the shared age, and the two amounts in it. Then the row of the two totals through 85.
const sharedRow = (seen) => seen.rows.find((r) => r.shared) || { label: '', cells: [{ amt: '', parts: [] }, { amt: '', parts: [] }] };
const totalRow = (seen) => seen.rows.find((r) => r.key) || { label: '', cells: [{ amt: '' }, { amt: '' }] };
// The caption under the table, which follows the picker.
const evenCaption = (be, age) => {
  const { stay: S, leave: L } = be.at(age), own = be.claimAge === be.mine;
  return 'Today’s dollars. ' + (S.ss.monthly >= 0.5 || L.ss.monthly >= 0.5 ? `Social Security starts at ${be.claimAge}${own ? ', the age in Your Numbers.' : ' here.'}` : 'No Social Security is owed on either path at this stop age.')
    + ` The plans below use the ages you set in Your Numbers and Step 2${own ? '.' : `, with Social Security at ${be.mine}.`}`;
};
// The second caption line, inside See Every Number: why a pension reads lower at later ages, from the page's own two figures.
const evenWhy = (be, age) => {
  const { stay: S, leave: L } = be.at(age), raise = 1.5, infl = be.w.s.inflPct;
  if (!S.hasPension && !L.hasPension) return '';
  return `The pension reads ${infl > raise ? 'lower at later ages' : infl < raise ? 'higher at later ages' : 'the same at every age'} because it rises ${raise}% a year ${infl === raise ? 'and' : 'while'} prices rise ${infl}% a year, the Yearly Inflation in Your Numbers.`;
};
const dollars = (text) => Number((text.match(/\$([\d,]+)/) || ['', 'NaN'])[1].replace(/,/g, ''));
const stripTiles = (page) => page.evaluate(() => {
  const t = (id) => document.getElementById(id).textContent.trim();
  return { pension: t('strip-pension'), pensionNote: t('strip-pension-note'), ss: t('strip-ss'), savings: t('strip-savings'), want: t('strip-want'), left: t('strip-left'), leftNote: t('strip-left-note') };
});
async function showPlan(page, which) {
  await page.click(`label:has(input[name="plan-strip"][value="${which}"])`);
  await settle(page);
}
// Go to a step and return everything it says, table views included.
async function stepText(page, n) {
  await page.click(`.stepbtn[data-step="${n}"]`);
  await settle(page);
  return page.evaluate((i) => {
    // Table views count even when folded shut. Pieces the page is hiding (the example banner on a teacher's own plan) do not.
    const copy = document.getElementById('step-' + i).cloneNode(true);
    copy.querySelectorAll('[hidden]').forEach((el) => el.remove());
    return copy.textContent.replace(/\s+/g, ' ');
  }, n);
}
// Go to a step and list anything in it, or in the summary, that reads NaN, undefined, Infinity, null or a negative dollar amount.
async function oddText(page, n) {
  await page.click(`.stepbtn[data-step="${n}"]`);
  await settle(page);
  return page.evaluate((i) => {
    const re = /NaN|undefined|Infinity|\bnull\b|\[object|\$-|-\$/, found = [];
    for (const root of [document.querySelector('.book'), document.getElementById('strip'), document.getElementById('step-' + i)]) {
      for (const el of root.querySelectorAll('*')) {
        for (const a of el.attributes) if (a.name !== 'class' && re.test(a.value)) found.push(`<${el.tagName.toLowerCase()} ${a.name}="${a.value.slice(0, 80)}">`);
      }
      const hit = root.textContent.match(new RegExp('.{0,50}(?:' + re.source + ').{0,50}'));
      if (hit) found.push(`"${hit[0].replace(/\s+/g, ' ')}"`);
    }
    return found;
  }, n);
}
// Step 2's Plan B card: its words, the "finish this plan" line when it shows, and the lines beside it that depend on a new job.
async function planBCard(page) {
  await page.click('.stepbtn[data-step="2"]');
  await settle(page);
  return page.evaluate(() => {
    const flat = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');
    return { text: flat(document.querySelector('#s2-plans > section:nth-child(2)')), open: flat(document.getElementById('plan-B-open')),
      table: flat(document.getElementById('c3-table')), rollover: flat(document.getElementById('acct-rollover-text')) };
  });
}
// True when the words are in the text, whatever the spacing (a label and its value sit in separate boxes with no space between).
const has = (text, words) => text.replace(/\s+/g, '').includes(words.replace(/\s+/g, ''));
// Which plan the summary and Step 3 have picked, and whether Plan B can be picked at all.
const planPicks = (page) => page.evaluate(() => {
  const read = (name) => Object.fromEntries(['A', 'B'].map((v) => { const r = document.querySelector(`input[name="${name}"][value="${v}"]`); return [v, { checked: r.checked, disabled: r.disabled }]; }));
  return { strip: read('plan-strip'), step3: read('plan-step3'), note: document.getElementById('s3-plan-note').textContent };
});
const messageOpen = (page) => page.evaluate(() => document.getElementById('dlg-msg').open);
const messageText = (page) => page.evaluate(() => ({
  title: document.getElementById('dlg-msg-title').textContent,
  text: document.getElementById('dlg-msg-text').textContent,
}));

// A bad file must bring up the message, and leave the numbers, the unsaved mark and the page output as they were.
async function expectRejected(page, label, file, wantTitle, wantInText) {
  const before = { snap: await snapshot(page), strip: await stripText(page), salary: await fieldText(page, 'f-salary') };
  await openFile(page, file);
  let shown = true;
  try { await page.waitFor(() => document.getElementById('dlg-msg').open, { timeout: 4000 }); } catch { shown = false; }
  await settle(page);
  const msg = shown ? await messageText(page) : { title: '', text: '' };
  check(`${label}: the page says why it was rejected`, shown && msg.title === wantTitle && (!wantInText || msg.text.includes(wantInText)),
    `message shown: ${shown}\ntitle: "${msg.title}" (wanted "${wantTitle}")\ntext: "${msg.text}"${wantInText ? `\nwanted the text to include "${wantInText}"` : ''}`);
  check(`${label}: the message says the numbers were not changed`, shown && /have not been changed/.test(msg.text), `text: "${msg.text}"`);
  const after = { snap: await snapshot(page), strip: await stripText(page), salary: await fieldText(page, 'f-salary') };
  check(`${label}: the work on the page is unchanged`, same(before, after), `before: ${JSON.stringify(before)}\nafter:  ${JSON.stringify(after)}`);
  if (shown) {
    await page.click('#dlg-msg [data-close]');
    check(`${label}: the message closes`, !(await messageOpen(page)));
  }
}

const browser = await launch();
try {
  // ------------------------------------------------------------------ 1. Save and reopen
  const page = await openPage(browser);
  let savedFile = '';
  try {
    const start = await snapshot(page);
    await typeSalary(page, '61000');
    const edited = await snapshot(page);
    check('save: an edit is taken and marked as not saved', edited.data.salary === 61000 && edited.dirty === true && start.dirty === false,
      `salary ${edited.data.salary}, dirty ${edited.dirty}, dirty at start ${start.dirty}`);
    const stripAtSave = await stripText(page);

    const saved = await saveAndRead(page);
    check('save: clicking Save downloads a .json file', /^full-credit-ky-\d{4}-\d{2}-\d{2}\.json$/.test(saved.name), `file name: "${saved.name}"`);
    check('save: the file holds the numbers on the page',
      !!saved.json && saved.json.app === 'full-credit-ky' && saved.json.version === 1 && same(saved.json.data, edited.data),
      `file: ${saved.text.slice(0, 300)}`);
    check('save: the page no longer counts the numbers as unsaved', (await snapshot(page)).dirty === false);
    savedFile = path.join(tmp, 'saved-plan.json');
    fs.writeFileSync(savedFile, saved.text);

    await typeSalary(page, '70000');
    const changed = await snapshot(page);
    check('reopen: a later edit changes the page first', changed.data.salary === 70000 && changed.dirty === true, `salary ${changed.data.salary}, dirty ${changed.dirty}`);
    await openFile(page, savedFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.salary === 61000, { timeout: 4000 }).catch(() => {});
    await settle(page);
    const reopened = await snapshot(page);
    check('reopen: opening the saved file brings the numbers back', same(reopened.data, edited.data) && reopened.dirty === false,
      `salary ${reopened.data.salary}, dirty ${reopened.dirty}`);
    check('reopen: the boxes and the summary show the saved numbers', (await fieldText(page, 'f-salary')) === '61,000' && (await stripText(page)) === stripAtSave,
      `salary box "${await fieldText(page, 'f-salary')}"\nsummary now:  ${await stripText(page)}\nsummary then: ${stripAtSave}`);

    // The same file in a page that was just opened, as it would be on another day.
    const fresh = await openPage(browser);
    await openFile(fresh, savedFile);
    await fresh.waitFor(() => window.fullCreditKY.snapshot().data.salary === 61000, { timeout: 4000 }).catch(() => {});
    const freshSnap = await snapshot(fresh);
    check('reopen: the saved file opens in a newly opened page', same(freshSnap.data, edited.data) && freshSnap.dirty === false && freshSnap.isExample === saved.json.isExample,
      `salary ${freshSnap.data.salary}, dirty ${freshSnap.dirty}, example flag ${freshSnap.isExample}`);
    check('save and reopen: no page errors', page.errors.length === 0 && fresh.errors.length === 0, [...page.errors, ...fresh.errors].join('\n'));
    await fresh.close();
  } catch (err) { check('save and reopen: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 2 to 4. Files the page must reject
  try {
    // Start from work that has an unsaved edit, so "unchanged" covers the unsaved mark too.
    await typeSalary(page, '58000');
    const working = await snapshot(page);
    check('rejects: set up work with an unsaved edit', working.data.salary === 58000 && working.dirty === true, `salary ${working.data.salary}, dirty ${working.dirty}`);

    const junk = path.join(tmp, 'junk.json');
    fs.writeFileSync(junk, Buffer.concat([Buffer.from([0, 1, 2, 255, 254]), Buffer.from('PK\u0003\u0004 this is not a saved plan {{{ ]]')]));
    await expectRejected(page, 'junk file', junk, 'This Is Not A Full Credit File');

    const other = path.join(tmp, 'other-app.json');
    fs.writeFileSync(other, JSON.stringify({ app: 'budget-buddy', version: 3, exportedAt: '2026-10-01T12:00:00Z', accounts: [{ name: 'Checking', balance: 1250.5 }], data: { salary: 61000 } }, null, 2));
    await expectRejected(page, 'file from another app', other, 'This File Came From Somewhere Else', 'It was not saved by Full Credit, so');

    const good = JSON.parse(fs.readFileSync(savedFile, 'utf8'));
    good.data.salary = 99999999;
    const tooBig = path.join(tmp, 'out-of-range.json');
    fs.writeFileSync(tooBig, JSON.stringify(good, null, 2));
    await expectRejected(page, 'out-of-range number', tooBig, 'This File Has A Number The Page Cannot Use', 'Yearly Salary is $99,999,999');

    check('rejects: no page errors', page.errors.length === 0, page.errors.join('\n'));
  } catch (err) { check('rejects: ran to the end', false, err.stack || err); }
  await page.close();

  // ------------------------------------------------------------------ 5. The unsaved-changes warning
  try {
    const clean = await openPage(browser);
    await clean.close({ runBeforeUnload: true });
    check('warning: a page with no changes closes without a warning', clean.closed === true && !clean.dialogs.some((d) => d.type === 'beforeunload'),
      `closed ${clean.closed}, dialogs ${JSON.stringify(clean.dialogs)}`);
    if (!clean.closed) await clean.close();

    const edited = await openPage(browser);
    await typeSalary(edited, '64000');
    edited.onDialog(() => false); // answer "stay on the page"
    await edited.close({ runBeforeUnload: true });
    const warned = edited.dialogs.filter((d) => d.type === 'beforeunload').length;
    check('warning: closing with unsaved changes brings up the browser warning', warned === 1, `beforeunload dialogs seen: ${warned}, all dialogs: ${JSON.stringify(edited.dialogs)}`);
    check('warning: choosing to stay keeps the page and the edit', edited.closed === false && (await snapshot(edited)).data.salary === 64000);

    await saveAndRead(edited);
    edited.onDialog(null);
    await edited.close({ runBeforeUnload: true });
    const warnedAfterSave = edited.dialogs.filter((d) => d.type === 'beforeunload').length;
    check('warning: after Save the page closes without a warning', edited.closed === true && warnedAfterSave === 1,
      `closed ${edited.closed}, beforeunload dialogs seen in all: ${warnedAfterSave}`);
    if (!edited.closed) await edited.close();
  } catch (err) { check('warning: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 6. Save with the Content-Security-Policy tag in force
  try {
    const guarded = await openPage(browser);
    const policy = await guarded.evaluate(() => {
      const tag = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      return tag ? tag.getAttribute('content') : '';
    });
    check('policy: the Content-Security-Policy tag is in the page', policy.includes("default-src 'none'"), `content: "${policy}"`);
    // Prove the tag is being enforced: a request from the page must be refused before it leaves.
    const probe = await guarded.evaluate(() => new Promise((resolve) => {
      const seen = [];
      document.addEventListener('securitypolicyviolation', (e) => seen.push(e.effectiveDirective || e.violatedDirective));
      fetch('https://example.invalid/ping').then(() => resolve({ refused: false, seen }), () => setTimeout(() => resolve({ refused: true, seen }), 100));
    }));
    check('policy: the browser enforces it (a request from the page is refused)', probe.refused && probe.seen.includes('connect-src'), JSON.stringify(probe));
    const saved = await saveAndRead(guarded);
    check('policy: Save still downloads the plan with the tag in force',
      !!saved.json && saved.json.app === 'full-credit-ky' && /^blob:/.test(saved.url) && /\.json$/.test(saved.name),
      `file name "${saved.name}", from ${saved.url}\n${saved.text.slice(0, 200)}`);
    const online = guarded.requests.filter((r) => /^(https?|wss?|ftp):/i.test(r.url) && !/example\.invalid/.test(r.url));
    check('policy: the page made no network requests of its own', online.length === 0, online.map((r) => r.url).join('\n'));
    await guarded.close();
  } catch (err) { check('policy: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 7. New, Clear Example, These Are Mine
  try {
    // New on a page with nothing unsaved: no question, straight to a blank plan.
    const fresh = await openPage(browser);
    const example = await snapshot(fresh);
    check('new: the page starts on the example with nothing unsaved', example.isExample === true && example.dirty === false && (await bannerShown(fresh)),
      `example flag ${example.isExample}, dirty ${example.dirty}`);
    await fresh.click('.stepbtn[data-step="3"]');
    await fresh.click('#btn-new');
    await settle(fresh);
    const blank = await snapshot(fresh);
    check('new: with nothing unsaved it does not ask first', !(await confirmOpen(fresh)));
    check('new: personal numbers are empty and the starting assumptions are kept', same(blank.data, BLANK), JSON.stringify(blank.data));
    check('new: the plan is no longer the example and has nothing unsaved', blank.isExample === false && blank.dirty === false && !(await bannerShown(fresh)),
      `example flag ${blank.isExample}, dirty ${blank.dirty}, banner shown ${await bannerShown(fresh)}`);
    const look = await fresh.evaluate(() => ({
      step: document.querySelector('section.step:not([hidden])').id,
      focus: document.activeElement && document.activeElement.id,
      salary: document.getElementById('f-salary').value,
      raise: document.getElementById('f-raisePct').value,
      ret: document.getElementById('f-returnPct').value,
      strip: document.getElementById('strip').innerText,
      status: document.getElementById('file-status').textContent,
      tags: [...document.querySelectorAll('[data-example-tag]')].filter((t) => !t.hidden).length,
    }));
    check('new: it returns to Step 1 with the first box ready to type in', look.step === 'step-1' && look.focus === 'f-birthYear', JSON.stringify(look));
    check('new: the boxes are empty, the summary shows no amounts, and the page says what happened',
      look.salary === '' && look.raise === '2.5' && look.ret === '6' && !/[\d$]/.test(look.strip) && look.status === 'Started a new, blank plan.' && look.tags === 0, JSON.stringify(look));
    await fresh.close({ runBeforeUnload: true });
    check('new: a blank plan closes without a warning', fresh.closed === true && !fresh.dialogs.some((d) => d.type === 'beforeunload'), JSON.stringify(fresh.dialogs));
    check('new: no page errors', fresh.errors.length === 0, fresh.errors.join('\n'));
    if (!fresh.closed) await fresh.close();

    // Clear Example, from the banner.
    const cleared = await openPage(browser);
    await cleared.click('#btn-clear-example');
    await settle(cleared);
    const afterClear = await snapshot(cleared);
    check('clear example: the example numbers are removed without asking', same(afterClear.data, BLANK) && afterClear.isExample === false && afterClear.dirty === false && !(await confirmOpen(cleared)),
      JSON.stringify(afterClear));
    check('clear example: the banner goes away and the page says what happened',
      !(await bannerShown(cleared)) && (await cleared.evaluate(() => document.getElementById('file-status').textContent)) === 'The example is cleared. Add your own numbers.');
    check('clear example: no page errors', cleared.errors.length === 0, cleared.errors.join('\n'));
    await cleared.close();

    // These Are Mine: same numbers, now the teacher's own, and not saved yet.
    const mine = await openPage(browser);
    const stripBefore = (await stripText(mine)).replace(' Example ', ' ');
    await mine.click('#btn-mine');
    await settle(mine);
    const kept = await snapshot(mine);
    check('these are mine: the numbers stay as they were', same(kept.data, example.data) && (await stripText(mine)) === stripBefore,
      `summary before: ${stripBefore}\nsummary after:  ${await stripText(mine)}`);
    check('these are mine: the plan is no longer marked as the example', kept.isExample === false && !(await bannerShown(mine))
      && (await mine.evaluate(() => [...document.querySelectorAll('[data-example-tag]')].every((t) => t.hidden))));
    check('these are mine: the numbers count as not saved yet', kept.dirty === true
      && /not saved/.test(await mine.evaluate(() => document.getElementById('btn-save').textContent)));
    mine.onDialog(() => false); // answer "stay on the page"
    await mine.close({ runBeforeUnload: true });
    check('these are mine: closing now brings up the browser warning', mine.closed === false && mine.dialogs.filter((d) => d.type === 'beforeunload').length === 1, JSON.stringify(mine.dialogs));
    const mineSaved = await saveAndRead(mine);
    check('these are mine: Save writes them as the teacher\'s own numbers', !!mineSaved.json && mineSaved.json.isExample === false && same(mineSaved.json.data, example.data),
      mineSaved.text.slice(0, 200));
    check('these are mine: no page errors', mine.errors.length === 0, mine.errors.join('\n'));
    mine.onDialog(null);
    await mine.close();
  } catch (err) { check('new, clear example, these are mine: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 8. The "not saved yet" question on New
  try {
    const page = await openPage(browser);
    await typeSalary(page, '61000');
    const working = await snapshot(page);
    const stripWorking = await stripText(page);
    const unchanged = async () => same(await snapshot(page), working) && (await stripText(page)) === stripWorking && (await fieldText(page, 'f-salary')) === '61,000';

    await page.click('#btn-new');
    const asked = await confirmOpen(page);
    const words = await page.evaluate(() => ({ title: document.getElementById('dlg-confirm-title').textContent, text: document.getElementById('dlg-confirm-text').textContent }));
    check('new, not saved: the page asks before replacing the numbers', asked && words.title === 'Your Changes Are Not Saved'
      && words.text === 'Starting new replaces the numbers on the page. They have not been saved to a file yet.', JSON.stringify(words));
    check('new, not saved: nothing changes while the question is up', await unchanged());
    await page.click('#confirm-cancel');
    check('new, not saved: Cancel closes the question and keeps the work', !(await confirmOpen(page)) && (await unchanged()), JSON.stringify(await snapshot(page)));

    await page.click('#btn-new');
    await page.press('Escape');
    await settle(page);
    check('new, not saved: Escape closes the question and keeps the work', !(await confirmOpen(page)) && (await unchanged()), JSON.stringify(await snapshot(page)));

    // Clear Example asks first too. Typing over the example makes the plan the teacher's own and takes that button
    // away, so the unsaved change here is the ruler's, which leaves the example an example.
    const moved = await openPage(browser);
    await moved.evaluate(() => document.getElementById('ruler-age').focus());
    await moved.press('ArrowRight');
    await settle(moved);
    const movedSnap = await snapshot(moved);
    await moved.click('#btn-clear-example');
    const clearWords = await moved.evaluate(() => document.getElementById('dlg-confirm-text').textContent);
    check('clear example, not saved: the page asks first too', movedSnap.isExample === true && movedSnap.dirty === true && (await confirmOpen(moved)) && /^Clearing the example replaces/.test(clearWords), clearWords);
    await moved.click('#confirm-cancel');
    await moved.close();

    await page.click('#btn-new');
    await page.click('#confirm-go');
    await settle(page);
    const gone = await snapshot(page);
    check('new, not saved: Continue Without Saving starts a blank plan', !(await confirmOpen(page)) && same(gone.data, BLANK) && gone.dirty === false && gone.isExample === false, JSON.stringify(gone));
    check('new, not saved: nothing was downloaded on the way', page._finished.length === 0);
    check('new, not saved: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();

    const saver = await openPage(browser);
    await typeSalary(saver, '61000');
    await saver.click('#btn-new');
    await saver.click('#confirm-save');
    const got = await saver.waitForDownload({ timeout: 10000 });
    let kept = null;
    try { kept = JSON.parse(fs.readFileSync(got.path, 'utf8')); } catch { /* reported below */ }
    await settle(saver);
    const after = await snapshot(saver);
    check('new, not saved: Save First downloads the numbers that were on the page', !!kept && kept.app === 'full-credit-ky' && same(kept.data, working.data), JSON.stringify(kept).slice(0, 200));
    check('new, not saved: Save First then starts a blank plan', !(await confirmOpen(saver)) && same(after.data, BLANK) && after.dirty === false, JSON.stringify(after));
    check('new, not saved, Save First: no page errors', saver.errors.length === 0, saver.errors.join('\n'));
    await saver.close();
  } catch (err) { check('new, not saved: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 9. The "not saved yet" question on Open
  try {
    const page = await openPage(browser);
    await page.interceptFileChooser();
    const noChooser = async () => { try { await page.waitForFileChooser({ timeout: 600 }); return false; } catch { return true; } };
    const example = await snapshot(page);
    const planFile = path.join(tmp, 'plan-70000.json');
    fs.writeFileSync(planFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: { ...example.data, salary: 70000 } }, null, 2));
    const junk = path.join(tmp, 'junk-2.json');
    fs.writeFileSync(junk, 'this is not a saved plan {{{');

    await page.click('#btn-open');
    let chooser = await page.waitForFileChooser().catch(() => null);
    check('open: with nothing unsaved the file chooser comes up without a question', !!chooser && !(await confirmOpen(page)));
    await settle(page);
    check('open: closing the file chooser without a file changes nothing', same(await snapshot(page), example));

    await typeSalary(page, '61000');
    const working = await snapshot(page);
    await page.click('#btn-open');
    const words = await page.evaluate(() => document.getElementById('dlg-confirm-text').textContent);
    check('open, not saved: the page asks before the file chooser comes up', (await confirmOpen(page)) && (await noChooser())
      && words === 'Opening a file replaces the numbers on the page. They have not been saved to a file yet.', words);
    await page.click('#confirm-cancel');
    check('open, not saved: Cancel closes the question, brings up no file chooser and keeps the work',
      !(await confirmOpen(page)) && (await noChooser()) && same(await snapshot(page), working), JSON.stringify(await snapshot(page)));

    await page.click('#btn-open');
    await page.click('#confirm-go');
    chooser = await page.waitForFileChooser().catch(() => null);
    check('open, not saved: Continue Without Saving brings up the file chooser', !!chooser && !(await confirmOpen(page)));
    await settle(page);
    check('open, not saved: closing the file chooser without a file keeps the work and the unsaved mark', same(await snapshot(page), working));

    await page.click('#btn-open');
    await page.click('#confirm-go');
    chooser = await page.waitForFileChooser().catch(() => null);
    if (chooser) await chooser.accept(planFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.salary === 70000, { timeout: 4000 }).catch(() => {});
    await settle(page);
    const opened = await snapshot(page);
    check('open, not saved: the chosen file replaces the numbers', opened.data.salary === 70000 && opened.dirty === false && opened.isExample === false
      && (await fieldText(page, 'f-salary')) === '70,000', JSON.stringify(opened));
    check('open, not saved: nothing was downloaded on the way', page._finished.length === 0);

    await typeSalary(page, '64000');
    const second = await snapshot(page);
    await page.click('#btn-open');
    await page.click('#confirm-save');
    const got = await page.waitForDownload({ timeout: 10000 }).catch(() => null);
    let kept = null;
    try { kept = JSON.parse(fs.readFileSync(got.path, 'utf8')); } catch { /* reported below */ }
    chooser = await page.waitForFileChooser().catch(() => null);
    check('open, not saved: Save First downloads the numbers that were on the page', !!kept && same(kept.data, second.data), JSON.stringify(kept).slice(0, 200));
    check('open, not saved: Save First then brings up the file chooser', !!chooser && !(await confirmOpen(page)));
    const savedState = await snapshot(page);
    check('open, not saved: after Save First the numbers count as saved', savedState.dirty === false && savedState.data.salary === 64000, JSON.stringify(savedState));
    if (chooser) await chooser.accept(junk);
    let shown = true;
    try { await page.waitFor(() => document.getElementById('dlg-msg').open, { timeout: 4000 }); } catch { shown = false; }
    check('open, not saved: a file that is not a plan, picked in the chooser, is rejected and the work stays',
      shown && same(await snapshot(page), savedState) && /have not been changed/.test((await messageText(page)).text), JSON.stringify(await messageText(page)));
    check('open, not saved: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('open, not saved: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 10. Other teachers
  // Each teacher is loaded as a saved file. The summary must show what calc.js works out for the same numbers,
  // and no step may show NaN, undefined or a broken amount. A few lines are checked by name where the case calls for it.
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const teachers = [
      { name: 'example', data: EXAMPLE, tier: 3,
        extra: async (t) => {
          await showPlan(page, 'A');
          const strip = await stripTiles(page);
          check(`${t.name}: the summary shows the wiring numbers from CLAUDE.md`,
            strip.pension === '$3,342' && strip.want === '$3,467' && strip.savings === '$187' && strip.left === '$789 at 85' && strip.leftNote === '$0 at 55', JSON.stringify(strip));
          check(`${t.name}: Step 3 says about $505 more a month covers it`, (await stepText(page, 3)).includes('$505 more a month'));
        } },
      { name: 'TRS 1 start date', tier: 1,
        data: { ...EXAMPLE, birthYear: 1974, entryYear: 1998, entryMonth: 8, service: 28, salary: 78000, retireAge: 57, leaveIn: 1, nextPayB: 40000 },
        extra: async (t, w) => {
          // Age 52: two plans at $24,500 plus two catch-ups at $8,000. The extra saving plus the $100 a month saved now is past that.
          await showPlan(page, 'A');
          const text = await stepText(page, 3), L = TG.RULES.limits, limit = 2 * L.deferral + 2 * L.catch50;
          const extra = TG.closeGap(stayIn(w.s), 'A', worstOf(w.A).age).find((r) => r.chosen).extra, year = (100 + extra) * 12;
          check(`${t.name}: Save More keeps the amount and says it is past the yearly limits`, year > limit && text.includes(`${usd(extra)} more a month`)
            && text.includes(`With what you save now, that comes to ${usdRound(year)} a year, more than the ${usd(limit)} the yearly limits allow at 52, so teaching longer or working after teaching can cover part of it.`),
            (text.match(/Save More[^]{0,400}/) || [''])[0]);
          await showPlan(page, 'B');
          check(`${t.name}: an amount inside the limits gets no such sentence`, !(await stepText(page, 3)).includes('yearly limits allow'));
        } },
      { name: 'TRS 1, June 2002', tier: 1, data: { ...BLANK, birthYear: 1974, entryYear: 2002, entryMonth: 6, service: 24, salary: 78000 },
        extra: async (t) => {
          const text = await stepText(page, 3);
          check(`${t.name}: saving more than a month's pay is described, not shown as a share of pay`, /That is more than your pay of \$6,500 a month/.test(text) && !/% of your pay/.test(text),
            (text.match(/Save More[^]{0,300}/) || [''])[0]);
        } },
      { name: 'TRS 2, July 2002', tier: 2, data: { ...BLANK, birthYear: 1981, entryYear: 2002, entryMonth: 7, service: 24, salary: 68000 } },
      { name: 'TRS 2 start date', tier: 2, data: { ...EXAMPLE, birthYear: 1981, entryYear: 2005, entryMonth: 8, service: 21, salary: 68000, retireAge: null, leaveIn: 2 } },
      { name: 'TRS 3, December 2021, leaving now with 4 years, cash refund', tier: 3, fourYears: true, cash: true,
        data: { ...EXAMPLE, birthYear: 1997, entryYear: 2021, entryMonth: 12, service: 4, salary: 48000, retireAge: null, leaveIn: 0, acctChoice: 'cash' },
        extra: async (t) => {
          await showPlan(page, 'B');
          check(`${t.name}: Teach Longer says when the target changes with it`, (await stepText(page, 3)).includes('The target would then be $3,200 a month'));
        } },
      { name: 'TRS 4, January 2022, leaving with 4 years, cash refund', tier: 4, fourYears: true, cash: true,
        data: { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 2, salary: 47000, retireAge: null, leaveIn: 2, acctChoice: 'cash' },
        extra: async (t) => {
          // This teacher reaches 30 years at 55, so the milestone keeps its age.
          const miles = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="1"]').click(); return [...document.querySelectorAll('#s1-aside .miles li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()); });
          check(`${t.name}: a milestone reached before the age it names keeps that age`, miles.some((m) => m.startsWith('30 years') && m.includes('at age 55') && m.endsWith('you can retire at 57 with no reduction.')), miles.join(' | '));
        } },
      { name: 'TRS 4, leaving now with 4 years, 0 entered for new work', tier: 4, fourYears: true,
        data: { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 4, salary: 47000, retireAge: null, leaveIn: 0, nextPayB: 0 },
        extra: async (t) => {
          const card = await planBCard(page);
          check(`${t.name}: the plan is worked out, and says it treats the leaving age as the end of paid work`,
            has(card.text, 'New work None This plan treats leaving at 27 as the end of paid work.') && card.text.includes('Target$') && !card.open, card.text);
        } },
      { name: 'Plan B with no pay entered', tier: 3, open: true, data: { ...EXAMPLE, nextPayB: null, plan: 'B' },
        extra: async (t, w) => {
          const card = await planBCard(page);
          const lead = await page.evaluate(() => document.getElementById('s2-lead').textContent);
          check(`${t.name}: the card shows the pension that waits and the credits so far`,
            has(card.text, `Pension ${usd(w.B.pensionMonthly)} a month For life, from age 60. It waits in TRS until then.`) && has(card.text, 'Social Security credits so far 24 of 40'), card.text);
          check(`${t.name}: one line stands in for income, savings and what is left`,
            card.open === 'Add what you expect to earn after teaching to finish this plan. Enter 0 if you would stop working.'
            && !/Savings|Target\$|Left to plan for|is covered|In The Summary|\$2,359/.test(card.text), card.text);
          check(`${t.name}: the lead, the table and the rollover line leave out what depends on a new job`,
            lead.includes('you keep a pension of about $351 a month from age 60.') && lead.includes('Leave Teaching is not finished yet.') && !lead.includes('Social Security')
            && !card.table.includes('Leave Teaching') && !card.rollover.includes('could pay'), `${lead}\n${card.table}\n${card.rollover}`);
          const picks = await planPicks(page);
          check(`${t.name}: Plan B cannot be picked in the summary or in Step 3, and the summary shows Plan A`,
            picks.strip.B.disabled && picks.step3.B.disabled && picks.strip.A.checked && picks.step3.A.checked
            && picks.note === 'Leave opens once you add what you expect to earn after teaching in Step 2.', JSON.stringify(picks));
        } },
      { name: 'Plan B with no pay entered, under 5 years', tier: 4, open: true,
        data: { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 4, salary: 47000, retireAge: null, leaveIn: 0, nextPayB: null },
        extra: async (t, w) => {
          const card = await planBCard(page);
          check(`${t.name}: the card shows the account that leaves with the teacher`,
            has(card.text, 'Pension None A pension starts at 5 years of service credit.') && has(card.text, `TRS account About ${usdRound(w.B.refundToday)}`) && !!card.open, card.text);
        } },
      { name: 'TRS 4 early retirement', tier: 4,
        data: { ...EXAMPLE, birthYear: 1985, entryYear: 2023, entryMonth: 8, service: 3, salary: 55000, retireAge: 58, leaveIn: 2, acctChoice: 'rollover' },
        extra: async (t, w) => {
          // This teacher reaches 30 years at 68, so the milestone must not say "you can retire at 57".
          const miles = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="1"]').click(); return [...document.querySelectorAll('#s1-aside .miles li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()); });
          const thirty = miles.find((m) => m.startsWith('30 years')) || '';
          check(`${t.name}: a milestone reached after the age it names leaves that age out`, thirty.includes('at age 68') && thirty.endsWith('The career factor rises to 0.5% on all your years, including ones already worked.'), thirty);
          const lead = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); return document.getElementById('s2-lead').querySelector('.result').textContent; });
          check(`${t.name}: the rollover lead gives both totals at one age, when each path starts paying, then the account`,
            lead === `${leadWant(w)} Your TRS account, about ${usdRound(w.B.refundToday)}, rolls over to your own retirement account. It could pay about ${usd(w.B.potParts.rollover * 0.04 / 12)} a month from age 67.`
            && lead.includes(`and leaving at 43 about ${usd(w.B.at(sharedAge(w)).total)}. `) && !/That is |The pension itself/.test(lead), lead);
        } },
      { name: 'cash refund after vesting', tier: 3, cash: true, data: { ...EXAMPLE, acctChoice: 'cash', plan: 'B' },
        extra: async (t, w) => {
          await showPlan(page, 'B');
          const strip = await stripTiles(page);
          const notes = await page.evaluate(() => document.getElementById('s2-account-notes').textContent);
          const lead = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); return document.getElementById('s2-lead').querySelector('.result').textContent; });
          check(`${t.name}: the cash lead gives both totals at one age, when each path starts paying, then the account`,
            lead === `${leadWant(w)} Your TRS account, about ${usdRound(w.B.refundToday)}, comes to you as cash. About ${usdRound(w.B.cashLost)} of it goes to the 10% federal penalty and income tax.`
            && lead.includes(`and leaving at 33 about ${usd(w.B.at(sharedAge(w)).total)}. `) && !/That is |The pension itself/.test(lead), lead);
          check(`${t.name}: the plan has no pension and the page says a refund cannot be undone`,
            w.B.mode === 'cash' && strip.pension === '$0' && strip.pensionNote === 'none in this plan' && notes.includes('A Refund Cannot Be Undone'), JSON.stringify(strip));
          // Yellow belongs to the ruler and gold to savings, so a heads-up is ink and gray. It must still read as more than an ordinary note.
          const box = await page.evaluate(() => {
            const el = document.querySelector('#s2-account-notes .caution'), cs = getComputedStyle(el), title = el.querySelector('.caution__title');
            const rgb = (c) => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
            const lum = (c) => { const [r, g, b] = rgb(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
            const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return Math.round((hi + 0.05) / (lo + 0.05) * 10) / 10; };
            const gray = (c) => { const [r, g, b] = rgb(c); return Math.max(r, g, b) - Math.min(r, g, b) <= 12; };
            return { title: title.textContent, weight: Number(getComputedStyle(title).fontWeight), edge: cs.borderLeftWidth, edgeColor: cs.borderLeftColor, fill: cs.backgroundColor,
              icon: !!el.querySelector('svg use[href="#i-caution"]'), iconSize: Math.round(el.querySelector('svg').getBoundingClientRect().width),
              grayFill: gray(cs.backgroundColor) && cs.backgroundColor !== 'rgba(0, 0, 0, 0)', text: ratio(cs.color, cs.backgroundColor), edgeOnFill: ratio(cs.borderLeftColor, cs.backgroundColor),
              amber: (document.querySelector('style').textContent + document.querySelector('svg defs').innerHTML).match(/fab219|a87400|fdf4dc/gi) || [] };
          });
          check(`${t.name}: the refund note is a heads-up in ink and gray: a 3px ink edge, a pale gray fill, a small warning sign and a bold "Heads-Up" lead-in, with no amber left in the page`,
            box.title === 'Heads-Up: A Refund Cannot Be Undone' && box.weight >= 700 && box.edge === '3px' && box.edgeColor === 'rgb(20, 23, 26)' && box.grayFill && box.icon && box.iconSize === 20
            && box.text >= 7 && box.edgeOnFill >= 3 && box.amber.length === 0, JSON.stringify(box));
        } },
      { name: 'spousal benefit at 67', tier: 3, data: { ...EXAMPLE, spousePIA: 2800 },
        extra: async (t, w) => {
          await showPlan(page, 'A');
          const text = await stepText(page, 2);
          check(`${t.name}: half of the spouse's benefit is counted in Plan A`, Math.round(w.A.ss.spousal) === 1400 && (await stripTiles(page)).ss === '$1,400'
            && text.includes('counting a spousal benefit of $1,400.') && text.includes('A spousal benefit adds about $1,400 a month at 67'));
        } },
      { name: 'spousal benefit claimed at 62', tier: 3, data: { ...EXAMPLE, spousePIA: 2800, claimAge: 62 },
        extra: async (t, w) => {
          await showPlan(page, 'A');
          const text = await stepText(page, 2);
          check(`${t.name}: the smaller amount is shown with its reason`, Math.round(w.A.ss.spousal) === 910 && (await stripTiles(page)).ss === '$910'
            && text.includes('A spousal benefit adds about $910 a month at 62: half of your spouse’s full benefit, less your own, then reduced for claiming before 67.'));
        } },
      { name: 'spousal benefit smaller than your own', tier: 3, data: { ...EXAMPLE, spousePIA: 900, pastYears: 12, pastPay: 30000 },
        extra: async (t, w) => {
          check(`${t.name}: the page says it adds nothing`, w.A.ss.spousal === 0 && (await stepText(page, 2)).includes('so a spousal benefit adds nothing here'));
        } },
      { name: 'only the five needed numbers', tier: 3, data: { ...BLANK, birthYear: 1990, entryYear: 2015, entryMonth: 8, service: 11, salary: 60000 },
        extra: async (t) => {
          const text = await stepText(page, 3);
          check(`${t.name}: Work After Teaching asks for pay and shows no made-up example`, text.includes('Add what you expect to earn after teaching, and the age you would work until, to see what it covers.')
            && !/half your teaching pay|Half pay|One example/.test(text));
          check(`${t.name}: savings grow at the 6% starting assumption`, text.includes('6% (used here)') && text.includes('The same goal at two points lower and higher.')
            && text.includes('The yearly return is an assumption you can change.') && !text.includes('No yearly return is entered'));
        } },
      { name: 'yearly return typed as 0', tier: 3, data: { ...EXAMPLE, returnPct: 0 },
        extra: async (t) => {
          await showPlan(page, 'A');
          const text = await stepText(page, 3), card = await planBCard(page);
          check(`${t.name}: Step 3 says the teacher entered 0% and marks the row as their choice`, text.includes('You entered a 0% yearly return, so the page shows no growth.')
            && text.includes('0% (your choice)') && !text.includes('No yearly return is entered') && !text.includes('(none entered)'), (text.match(/Save More[^]{0,300}/) || [''])[0]);
          check(`${t.name}: the rollover line names the 0% return`, card.rollover.includes('At your 0% yearly return it could pay about') && !card.rollover.includes('no yearly return entered'), card.rollover);
        } },
      { name: 'yearly return emptied, with a rollover shown', tier: 3, data: { ...EXAMPLE, returnPct: null },
        extra: async (t) => {
          await showPlan(page, 'A');
          const text = await stepText(page, 3), card = await planBCard(page);
          check(`${t.name}: the empty box keeps the none-entered wording`, text.includes('No yearly return is entered, so the page shows no growth.') && text.includes('0% (none entered)')
            && !text.includes('(your choice)') && card.rollover.includes('With no yearly return entered it could pay about'), `${(text.match(/Save More[^]{0,300}/) || [''])[0]}\n${card.rollover}`);
        } },
      { name: 'yearly return emptied', tier: 3, data: { ...BLANK, birthYear: 1990, entryYear: 2015, entryMonth: 8, service: 11, salary: 60000, returnPct: null },
        extra: async (t) => {
          const text = await stepText(page, 3);
          check(`${t.name}: the page shows no growth and says so`, text.includes('0% (none entered)') && !text.includes('(used here)')
            && text.includes('No yearly return is entered, so the page shows no growth.'));
        } },
    ];

    for (const t of teachers) {
      try {
        const file = path.join(tmp, 'teacher.json');
        fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: t.data }, null, 2));
        await openFile(page, file);
        const loaded = await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(t.data)).catch(() => false);
        await settle(page);
        if (!check(`${t.name}: the file opens`, !!loaded && !(await messageOpen(page)), JSON.stringify(await messageText(page)))) {
          if (await messageOpen(page)) await page.click('#dlg-msg [data-close]');
          continue;
        }
        const w = workOut(t.data);
        const odd = [...notFinite(w.A, 'A'), ...notFinite(w.B, 'B'), ...notFinite(w.table, 'table')];
        check(`${t.name}: calc.js gives a real number for everything`, odd.length === 0, odd.join(', '));
        await page.click('.stepbtn[data-step="1"]');
        await settle(page);
        const title = await page.evaluate(() => (document.getElementById('s1-acct-title') || {}).textContent);
        check(`${t.name}: the account type is TRS ${t.tier}`, w.tier === t.tier && title === `Your Account Type: TRS ${t.tier}`, `calc.js says ${w.tier}, page says "${title}"`);

        const bad = [];
        for (const which of w.B && !t.open ? ['A', 'B'] : ['A']) {
          await showPlan(page, which);
          const e = w[which], strip = await stripTiles(page), worst = worstOf(e);
          const want = { pension: usd(e.primary.pension), ss: usd(e.primary.ss), savings: usd(e.primary.savings), want: usd(e.target), left: worst.gap < 0.5 ? '$0' : `${usd(worst.gap)} at ${worst.age}` };
          const got = { pension: strip.pension, ss: strip.ss, savings: strip.savings, want: strip.want, left: strip.left };
          check(`${t.name}: Plan ${which} in the summary matches calc.js`, same(got, want), `page:    ${JSON.stringify(got)}\ncalc.js: ${JSON.stringify(want)}`);
          for (const n of [1, 2, 3]) bad.push(...(await oddText(page, n)).map((b) => `Plan ${which}, Step ${n}: ${b}`));
        }
        check(`${t.name}: no NaN, undefined or broken amount in any step`, bad.length === 0, bad.join('\n'));

        if (t.fourYears) {
          const B = w.B, card = await stepText(page, 2);
          const leave = await page.evaluate(() => ({ big: document.getElementById('acct-leave-big').textContent, off: document.querySelector('input[name="acctChoice"][value="leave"]').disabled }));
          check(`${t.name}: under 5 years there is no pension, and leaving the money for one is not offered`,
            B.pension.service === 4 && !B.pension.vested && !B.hasPension && card.includes('A pension starts at 5 years of service credit.') && leave.big === 'Opens at 5 years' && leave.off === true,
            JSON.stringify(leave));
          if (t.tier === 4) {
            check(`${t.name}: the employer's supplemental share given up is shown`, B.forfeitToday > 0 && card.includes(`about ${usdRound(B.forfeitToday)}`), usdRound(B.forfeitToday));
          }
        }
        if (t.cash) {
          const B = w.B;
          await stepText(page, 2);
          const cash = await page.evaluate(() => ({ big: document.getElementById('acct-cash-big').textContent, text: document.getElementById('acct-cash-text').textContent }));
          check(`${t.name}: the cash refund is the account less the penalty and tax`,
            B.mode === 'cash' && B.cashLost > 0 && cash.big === `${usdRound(B.refundToday - B.cashLost)} to spend` && cash.text.includes(`After about ${usdRound(B.cashLost)} goes to the 10% federal penalty and income tax`),
            `${JSON.stringify(cash)}\ncalc.js: refund ${B.refundToday}, lost ${B.cashLost}`);
        }
        if (t.extra) await t.extra(t, w);
      } catch (err) { check(`${t.name}: ran to the end`, false, err.stack || err); }
    }
    // Emptying Plan B's pay while Plan B is picked: back to Plan A. Then 0, which finishes the plan.
    const pickedB = { ...EXAMPLE, plan: 'B' };
    const pickedFile = path.join(tmp, 'picked-b.json');
    fs.writeFileSync(pickedFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: pickedB }, null, 2));
    await openFile(page, pickedFile);
    await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(pickedB)).catch(() => {});
    await stepText(page, 2);
    const wPicked = workOut(pickedB);
    check('plan B picked: the summary shows Plan B to begin with', (await stripTiles(page)).ss === usd(wPicked.B.primary.ss) && (await planPicks(page)).strip.B.checked, JSON.stringify(await stripTiles(page)));
    // Save More gives its share of pay from the plan shown: Plan B's new job pays $62,000 a year.
    {
      const save = await page.evaluate(() => document.getElementById('way-save-body').textContent.replace(/\s+/g, ' ').trim());
      const g = TG.closeGap(wPicked.s, 'B', worstOf(wPicked.B).age).find((r) => r.chosen);
      const want = `About ${Math.round(g.extra * 12 / pickedB.nextPayB * 100)}% of your new job’s pay, from now until work stops at ${wPicked.B.stopAge}.`;
      check('plan B picked: Save More gives the extra as a share of the new job\'s pay', save.includes(want), `${want}\n${save}`);
    }
    await page.type('#f-nextPayB', '', { clear: true });
    await page.press('Tab');
    await settle(page);
    const cleared = await snapshot(page), clearedStrip = await stripTiles(page), clearedPicks = await planPicks(page);
    check('plan B picked, pay emptied: the page falls back to Plan A', cleared.data.nextPayB === null && cleared.data.plan === 'A' && clearedPicks.strip.A.checked && clearedPicks.strip.B.disabled
      && clearedStrip.pension === usd(wPicked.A.primary.pension) && clearedStrip.want === usd(wPicked.A.target) && !!(await planBCard(page)).open, `${JSON.stringify(cleared.data)}\n${JSON.stringify(clearedStrip)}`);
    await page.type('#f-nextPayB', '0', { clear: true });
    await page.press('Tab');
    await settle(page);
    const zeroPicks = await planPicks(page), zeroCard = await planBCard(page);
    check('plan B, 0 entered: the plan is finished and can be picked again', (await snapshot(page)).data.nextPayB === 0 && !zeroPicks.strip.B.disabled && zeroPicks.strip.A.checked && !zeroCard.open
      && zeroCard.text.includes('This plan treats leaving at 33 as the end of paid work.'), zeroCard.text);
    await showPlan(page, 'B');
    const wZero = workOut({ ...pickedB, nextPayB: 0 }), zeroStrip = await stripTiles(page);
    check('plan B, 0 entered: the summary matches calc.js with no new work', zeroStrip.pension === usd(wZero.B.primary.pension) && zeroStrip.ss === usd(wZero.B.primary.ss)
      && zeroStrip.savings === usd(wZero.B.primary.savings) && zeroStrip.want === usd(wZero.B.target), JSON.stringify(zeroStrip));

    // More service than the time since joining TRS: a soft note under the box, never an error.
    const today = new Date(), sinceJoining = (today.getFullYear() * 12 + today.getMonth() - (EXAMPLE.entryYear * 12 + EXAMPLE.entryMonth - 1)) / 12;
    const mostQuiet = Math.floor(sinceJoining + 1), SERVICE_NOTE = 'This is more service than the time since you joined TRS. That is fine if you bought service credit. If not, check your dates.';
    const longService = { ...EXAMPLE, service: mostQuiet + 4 };
    const longFile = path.join(tmp, 'long-service.json');
    fs.writeFileSync(longFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: longService }, null, 2));
    await openFile(page, longFile);
    await page.waitFor((n) => window.fullCreditKY.snapshot().data.service === n, { timeout: 4000 }, longService.service).catch(() => {});
    await page.click('.stepbtn[data-step="1"]');
    await settle(page);
    const serviceLook = () => page.evaluate(() => ({
      note: document.getElementById('n-service').textContent, shown: document.getElementById('n-service').offsetHeight > 0,
      error: document.getElementById('e-service').textContent, invalid: document.getElementById('f-service').hasAttribute('aria-invalid'),
      described: document.getElementById('f-service').getAttribute('aria-describedby'),
    }));
    const noted = await serviceLook(), wLong = workOut(longService);
    check('long service: the note shows under the box and it is not an error', noted.note === SERVICE_NOTE && noted.shown && noted.error === '' && !noted.invalid && noted.described.includes('n-service'), JSON.stringify(noted));
    check('long service: the page still works the plan out with the service entered', (await stripTiles(page)).pension === usd(wLong.A.primary.pension) && (await snapshot(page)).data.service === longService.service, JSON.stringify(await stripTiles(page)));
    await page.type('#f-service', String(mostQuiet), { clear: true });
    await page.press('Tab');
    await settle(page);
    const quiet = await serviceLook();
    check('long service: service within a year of the time since joining gets no note', quiet.note === '' && !quiet.shown, JSON.stringify(quiet));
    await page.type('#f-service', String(mostQuiet + 1), { clear: true });
    await page.press('Tab');
    await settle(page);
    check('long service: one year more brings the note back', (await serviceLook()).note === SERVICE_NOTE);

    // A teacher near 80: every age the chart offers must be one the page can save and open again.
    const elder = { ...EXAMPLE, birthYear: new Date().getFullYear() - 79, entryYear: 1986, entryMonth: 8, service: 40, salary: 78000, retireAge: null, leaveIn: null };
    const elderFile = path.join(tmp, 'elder.json');
    fs.writeFileSync(elderFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: elder }, null, 2));
    await openFile(page, elderFile);
    await page.waitFor((y) => window.fullCreditKY.snapshot().data.birthYear === y, { timeout: 4000 }, elder.birthYear).catch(() => {});
    await page.click('.stepbtn[data-step="1"]');
    await settle(page);
    const ages = await page.evaluate(() => {
      document.querySelector('#c1 details.tview').open = true;
      return [...document.querySelectorAll('#c1-table .agebtn')].map((b) => Number(b.textContent));
    });
    check('teacher aged 79: the chart offers ages 79 and 80 and none past 80', same(ages, [79, 80]), JSON.stringify(ages));
    await page.click('#c1-table tr:last-child .agebtn');
    await settle(page);
    const picked = await snapshot(page);
    const elderSaved = await saveAndRead(page);
    const elderCopy = path.join(tmp, 'elder-saved.json');
    fs.writeFileSync(elderCopy, elderSaved.text);
    await typeSalary(page, '79000');
    await openFile(page, elderCopy);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.salary === 78000, { timeout: 4000 }).catch(() => {});
    const elderBack = await snapshot(page);
    check('teacher aged 79: the last age offered is taken, saved and opened again', picked.data.retireAge === ages[ages.length - 1] && same(elderBack.data, picked.data) && !(await messageOpen(page)),
      `picked ${picked.data.retireAge}, reopened ${JSON.stringify(elderBack.data)}\n${JSON.stringify(await messageText(page))}`);
    if (await messageOpen(page)) await page.click('#dlg-msg [data-close]');
    // Rules And Sources lists what the page simplifies, in the dialog a teacher opens from the footer.
    await page.click('.foot [data-open="dlg-rules"]');
    const rules = await page.evaluate(() => ({ open: document.getElementById('dlg-rules').open, items: [...document.querySelectorAll('#dlg-rules li')].map((li) => li.textContent.trim()) }));
    const wanted = [
      'The salary you enter counts as this school year\'s. Stopping now counts only the years already finished.',
      'TRS prorates the first 1.5% increase for a partial year. This page applies a full 1.5%.',
      'Social Security is figured as if you claim after you stop working. Claiming before 67 while still working can reduce your checks.',
    ];
    check('rules and sources: the three added simplifications are listed', rules.open && wanted.every((line) => rules.items.includes(line)), wanted.filter((line) => !rules.items.includes(line)).join('\n'));
    check('rules and sources: it says a pension left in TRS is shown from the first age with no reduction',
      rules.items.includes('A pension left in TRS is shown starting at the first age with no reduction. An earlier, reduced start may be possible; ask TRS.'), rules.items.filter((line) => /left in TRS/.test(line)).join(' | '));
    // The line about bought service has to agree with the note under the service box, which says bought credit is fine.
    check('rules and sources: bought service counts when it is in the service number entered',
      rules.items.includes('Sick leave credit is not added. Service you bought counts only if it is in the service number you enter.') && !rules.items.some((line) => /no purchased service/i.test(line)),
      rules.items.filter((line) => /sick leave|bought|purchased/i.test(line)).join('\n'));
    await page.click('#dlg-rules [data-close]');
    check('other teachers: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('other teachers: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 11. A blank page
  try {
    const page = await openPage(browser);
    const blankFile = path.join(tmp, 'blank.json');
    fs.writeFileSync(blankFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: BLANK }, null, 2));
    await openFile(page, blankFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.salary === null, { timeout: 4000 }).catch(() => {});
    await settle(page);
    const bad = [], texts = [];
    // Step 1 says what it still needs at the top of the page, in place of the big number. Steps 2 and 3 say it in their own panels.
    const firstPage = await page.evaluate(() => document.querySelector('.book .page').innerText.split(/\s+/).join(' '));
    for (const n of [1, 2, 3]) { bad.push(...(await oddText(page, n)).map((b) => `Step ${n}: ${b}`)); texts.push((n === 1 ? firstPage + ' ' : '') + await stepText(page, n)); }
    const strip = await stripTiles(page);
    check('blank page: a blank plan opens from a file', same((await snapshot(page)).data, BLANK));
    check('blank page: no NaN, undefined or broken amount in any step', bad.length === 0, bad.join('\n'));
    check('blank page: the summary shows no amounts', Object.values(strip).every((v) => !/[\d$]/.test(v)), JSON.stringify(strip));
    check('blank page: each step says what it still needs and shows no dollar amounts',
      texts.every((t) => /the year you were born, your years of service credit, the month and year you started in TRS and your yearly salary/.test(t) && !/\$\s*\d/.test(t.replace(/Your Numbers[^]*$/, ''))),
      texts.map((t) => t.slice(0, 200)).join('\n---\n'));
    check('blank page: Plan B cannot be picked yet', await page.evaluate(() => document.querySelector('input[name="plan-strip"][value="B"]').disabled));

    // Fill it in the way a teacher would, one box at a time. Nothing odd may show while it is half filled.
    await page.click('.stepbtn[data-step="1"]');
    const half = [];
    const typeBox = async (id, text) => { await page.type('#' + id, text, { clear: true }); await page.press('Tab'); await settle(page); half.push(...(await oddText(page, 1)).map((b) => `after ${id}: ${b}`)); };
    await typeBox('f-birthYear', '1990');
    await typeBox('f-service', '11');
    await page.evaluate(() => { const s = document.getElementById('f-entryMonth'); s.value = '8'; s.dispatchEvent(new Event('change', { bubbles: true })); });
    await typeBox('f-entryYear', '2015');
    check('blank page: with four of the five numbers in, the summary still shows no amounts', Object.values(await stripTiles(page)).every((v) => !/[\d$]/.test(v)), JSON.stringify(await stripTiles(page)));
    await typeBox('f-salary', '60000');
    const filled = { ...BLANK, birthYear: 1990, entryYear: 2015, entryMonth: 8, service: 11, salary: 60000 };
    const w = workOut(filled), after = await stripTiles(page), snap = await snapshot(page);
    check('blank page: nothing odd shows while the numbers are typed in', half.length === 0, half.join('\n'));
    check('blank page: once the five numbers are in, the summary matches calc.js', same(snap.data, filled) && snap.dirty === true
      && after.pension === usd(w.A.primary.pension) && after.want === usd(w.A.target) && after.left === `${usd(worstOf(w.A).gap)} at ${worstOf(w.A).age}`,
      `${JSON.stringify(after)}\ncalc.js: pension ${usd(w.A.primary.pension)}, wanted ${usd(w.A.target)}`);
    // The yearly return starts at 6%. Emptying the box goes back to no growth, with its label.
    const withReturn = await stepText(page, 3);
    await page.type('#f-returnPct', '', { clear: true });
    await page.press('Tab');
    await settle(page);
    const emptied = await snapshot(page), noReturn = await stepText(page, 3);
    check('blank page: a new plan counts savings at 6%, and emptying the box goes back to no growth',
      withReturn.includes('6% (used here)') && emptied.data.returnPct === null && noReturn.includes('0% (none entered)') && noReturn.includes('No yearly return is entered, so the page shows no growth.'),
      `return held: ${emptied.data.returnPct}`);
    check('blank page: an emptied yearly return is not called a choice', !noReturn.includes('(your choice)') && !noReturn.includes('You entered a 0% yearly return'));
    await page.type('#f-returnPct', '0', { clear: true });
    await page.press('Tab');
    await settle(page);
    const zeroed = await snapshot(page), zeroText = await stepText(page, 3);
    check('blank page: a typed 0 yearly return is called the teacher\'s choice, with its own sentence',
      zeroed.data.returnPct === 0 && (await fieldText(page, 'f-returnPct')) === '0' && zeroText.includes('0% (your choice)')
      && zeroText.includes('You entered a 0% yearly return, so the page shows no growth.') && !zeroText.includes('No yearly return is entered') && !zeroText.includes('(none entered)'),
      `return held: ${zeroed.data.returnPct}\n${(zeroText.match(/Save More[^]{0,300}/) || [''])[0]}`);
    check('blank page: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('blank page: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 12. Show The Example, from a blank page
  try {
    const page = await openPage(browser);
    const example = await snapshot(page);
    const stripExample = await stripText(page);
    await page.click('#btn-new');
    await settle(page);
    await page.click('#s1-empty [data-show-example]');
    await settle(page);
    const back = await snapshot(page);
    check('show the example: on a blank page with nothing typed it comes back without a question',
      !(await confirmOpen(page)) && same(back.data, example.data) && back.isExample === true && back.dirty === false, JSON.stringify(back));
    check('show the example: the banner, the summary and the boxes show the example again',
      (await bannerShown(page)) && (await stripText(page)) === stripExample && (await fieldText(page, 'f-salary')) === '52,000'
      && (await page.evaluate(() => document.getElementById('file-status').textContent)) === 'The example is showing again.',
      `summary: ${await stripText(page)}`);
    check('show the example: no Show The Example button is left on screen once the example is showing',
      (await page.evaluate(() => [...document.querySelectorAll('[data-show-example]')].filter((b) => b.offsetParent !== null).length)) === 0);

    // With a number typed and not saved, it asks first. Step 2's blank box has the same button.
    await page.click('#btn-new');
    await settle(page);
    await page.type('#f-birthYear', '1990', { clear: true });
    await page.press('Tab');
    await settle(page);
    const typed = await snapshot(page);
    await page.click('.stepbtn[data-step="2"]');
    await page.click('#s2-empty [data-show-example]');
    const words = await page.evaluate(() => document.getElementById('dlg-confirm-text').textContent);
    check('show the example, not saved: the page asks before replacing the numbers', (await confirmOpen(page)) && typed.dirty === true
      && words === 'Showing the example replaces the numbers on the page. They have not been saved to a file yet.', words);
    await page.click('#confirm-cancel');
    check('show the example, not saved: Cancel keeps the work', !(await confirmOpen(page)) && same(await snapshot(page), { ...typed, step: 2 }), JSON.stringify(await snapshot(page)));
    await page.click('#s2-empty [data-show-example]');
    await page.click('#confirm-go');
    await settle(page);
    const replaced = await snapshot(page);
    check('show the example, not saved: Continue Without Saving brings the example back', same(replaced.data, example.data) && replaced.isExample === true && replaced.dirty === false, JSON.stringify(replaced));
    check('show the example: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('show the example: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 13. No sideways scroll on a small phone
  try {
    const first = await openPage(browser);
    const EXAMPLE = (await snapshot(first)).data;
    await first.close();
    const cases = [
      ['the example', null],
      ['a blank page', BLANK],
      ['a TRS 1 teacher past the saving limits', { ...EXAMPLE, birthYear: 1974, entryYear: 1998, entryMonth: 8, service: 28, salary: 78000, retireAge: 57, leaveIn: 1, nextPayB: 40000, plan: 'B' }],
      ['a TRS 4 teacher leaving with 4 years, cash refund', { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 2, salary: 47000, retireAge: null, leaveIn: 2, acctChoice: 'cash', plan: 'B' }],
      ['Plan B with no pay entered', { ...EXAMPLE, nextPayB: null }],
      ['more service than the time since joining', { ...EXAMPLE, service: 20, spousePIA: 2800, claimAge: 62 }],
    ];
    for (const width of [320, 390]) {
      const wide = [];
      for (const [name, data] of cases) {
        const page = await browser.newPage({ width, height: 700, mobile: true });
        await page.goto(PAGE_URL);
        await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
        if (data) {
          const file = path.join(tmp, 'narrow.json');
          fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
          await openFile(page, file);
          await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data));
        }
        for (const n of [1, 2, 3]) {
          await page.click(`.stepbtn[data-step="${n}"]`);
          // Open Your Numbers and every table view, so the widest things the step can show are on the page.
          await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); window.dispatchEvent(new Event('resize')); });
          await settle(page);
          const over = await page.evaluate(() => {
            const root = document.documentElement, limit = root.clientWidth;
            const out = [...document.querySelectorAll('section.step:not([hidden]) *, #strip *, header *, .book *, nav.steps *, footer *')].filter((el) => {
              const r = el.getBoundingClientRect();
              if (!r.width || !r.height || r.right <= limit + 1) return false;
              for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return false; }
              return !el.classList.contains('sr');
            }).slice(0, 3).map((el) => `<${el.tagName.toLowerCase()} class="${el.getAttribute('class') || ''}"> ends at ${Math.round(el.getBoundingClientRect().right)}`);
            return { extra: root.scrollWidth - limit, out };
          });
          if (over.extra > 0 || over.out.length) wide.push(`${name}, Step ${n}: page is ${over.extra}px too wide${over.out.length ? '; ' + over.out.join('; ') : ''}`);
          // Words drawn inside a chart must not sit on top of each other (the ages under the line chart once did on a phone).
          const clash = await page.evaluate(() => {
            const hits = [];
            for (const plot of document.querySelectorAll('section.step:not([hidden]) .chart__plot')) {
              const words = [...plot.querySelectorAll('svg text')].map((t) => ({ t: t.textContent, r: t.getBoundingClientRect() })).filter((w) => w.r.width && w.r.height);
              for (let a = 0; a < words.length; a++) for (let b = a + 1; b < words.length; b++) {
                const x = Math.min(words[a].r.right, words[b].r.right) - Math.max(words[a].r.left, words[b].r.left);
                const y = Math.min(words[a].r.bottom, words[b].r.bottom) - Math.max(words[a].r.top, words[b].r.top);
                if (x > 1 && y > 3) hits.push(`"${words[a].t}" and "${words[b].t}" in ${plot.id}`);
              }
            }
            return hits.slice(0, 4);
          });
          if (clash.length) wide.push(`${name}, Step ${n}: chart words overlap: ${clash.join('; ')}`);
        }
        if (!data) {
          // The two dialogs a teacher can open, on the example page.
          for (const id of ['dlg-rules', 'dlg-about']) {
            await page.click(`.foot [data-open="${id}"]`);
            const extra = await page.evaluate((i) => { const d = document.getElementById(i), b = d.querySelector('.dlg__body'); return Math.max(b.scrollWidth - b.clientWidth, Math.round(d.getBoundingClientRect().right - document.documentElement.clientWidth)); }, id);
            if (extra > 0) wide.push(`${name}, ${id}: ${extra}px too wide`);
            await page.click(`#${id} [data-close]`);
          }
        }
        if (page.errors.length) wide.push(`${name}: page errors: ${page.errors.join(' | ')}`);
        await page.close();
      }
      check(`narrow screen: nothing scrolls sideways at ${width} wide, and no words in a chart overlap`, wide.length === 0, wide.join('\n'));
    }
  } catch (err) { check('narrow screen: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 14. The first screen
  // A first-time visitor should see the answer without scrolling. The two sizes are a 768-tall laptop and a phone,
  // each with the browser's own bars taken off. "On screen" means wholly inside the window and not covered by anything.
  // The order is the big number, its sentence, the ruler, then the Stay and Leave cards. With the example, on the
  // laptop everything through the cards and the link under them is on screen, and the summary strip starts at the
  // bottom edge. On the phone it is everything through the ruler and the Stay and Leave amounts, which open the two
  // cards; their detail lines follow below the edge. A blank page has neither.
  try {
    const sizes = [['a 1366 by 650 laptop screen', 1366, 650, false], ['a 390 by 664 phone screen', 390, 664, true]];
    for (const [label, width, height, mobile] of sizes) {
      for (const state of ['the example', 'a blank page']) {
        const page = await browser.newPage({ width, height, mobile });
        await page.goto(PAGE_URL);
        await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
        if (state === 'a blank page') {
          // New puts the cursor in the first box, which scrolls the page down to it. The first screen is the top of the page.
          await page.click('#btn-new');
          await settle(page);
          await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
        }
        await settle(page);
        const seen = await page.evaluate((blank, wide) => {
          const vh = window.innerHeight, vw = document.documentElement.clientWidth, q = (s) => document.querySelector(s);
          // below: how far the piece reaches past its own box (the ruler's marker stands 8px proud of the ruler).
          const onScreen = (el, below = 0) => {
            if (!el) return 'is not on the page';
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) return 'is hidden';
            if (r.top < -0.5 || r.left < -0.5 || r.right > vw + 0.5) return `is partly off the screen (left ${Math.round(r.left)}, top ${Math.round(r.top)}, right ${Math.round(r.right)})`;
            if (r.bottom + below > vh + 0.5) return `ends at ${Math.round(r.bottom + below)}, below the bottom edge at ${vh}`;
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return hit && (el === hit || el.contains(hit) || hit.contains(el)) ? '' : 'is covered by something else';
          };
          const parts = [['the name', q('.plate h1')], ['the Built For line', q('#built-for')], ['the for-education line', q('#notice-top .bar__note')]];
          if (blank) parts.push(['the blank-state prompt', q('#hero-prompt')], ['the line saying what the page still needs', q('#hero-say')]);
          else {
            parts.push(['the big number', q('#hero-num')], ['its unit', q('#hero-unit')], ['the sentence', q('#hero-say')],
              ['the ruler\'s label', q('.pick label')], ['the ruler', q('.ruler'), 8], ['the age tab under the marker', q('#ruler-tab')]);
            if (wide) parts.push(['the Stay card', q('#path-stay')], ['the Leave card', q('#path-leave')], ['the link to Step 2', q('.paths__go button')]);
            else parts.push(['the Stay amount', q('#path-stay .path__big b')], ['the Leave amount', q('#path-leave .path__big b')]);
          }
          if (wide && blank) parts.push(['the summary strip', q('#strip')], ['the step buttons', q('nav.steps')]);
          const text = (s) => (q(s) ? q(s).textContent.replace(/\s+/g, ' ').trim() : null), shown = (s) => !!q(s) && q(s).getClientRects().length > 0;
          const cover = q('.cover').getBoundingClientRect(), leaf = q('.page').getBoundingClientRect(), bar = q('.bar__note').getBoundingClientRect(), nav = q('.bar__nav').getBoundingClientRect();
          const ruler = q('.ruler').getBoundingClientRect();
          return {
            vh, scrollY: window.scrollY, sideways: document.documentElement.scrollWidth - vw,
            problems: parts.map(([name, el, below]) => [name, onScreen(el, below)]).filter(([, why]) => why).map(([name, why]) => `${name} ${why}`),
            room: Math.round(vh - (blank ? (wide ? q('nav.steps') : q('#hero-say')).getBoundingClientRect().bottom : wide ? q('.paths__go button').getBoundingClientRect().bottom
              : Math.max(ruler.bottom + 8, q('#ruler-tab').getBoundingClientRect().bottom, q('#path-stay .path__big b').getBoundingClientRect().bottom, q('#path-leave .path__big b').getBoundingClientRect().bottom))),
            amounts: wide ? null : ['#path-stay', '#path-leave'].map((s) => Math.round(q(`${s} .path__big b`).getBoundingClientRect().bottom)),
            cardsShown: shown('#paths'), stripTop: Math.round(q('#strip').getBoundingClientRect().top), cardsTop: Math.round(q('#paths').getBoundingClientRect().top),
            // the order down the page: the sentence, the ruler with its tab, then the cards
            order: blank || (q('#hero-say').getBoundingClientRect().bottom <= q('.pick label').getBoundingClientRect().top && q('#ruler-tab').getBoundingClientRect().bottom <= q('#paths').getBoundingClientRect().top),
            name: text('.plate h1'), lede: text('.plate__lede'), builtFor: text('#built-for'), notice: text('#notice-top .bar__note strong'),
            num: text('#hero-num'), unit: text('#hero-unit'), say: text('#hero-say'), prompt: text('#hero-prompt'),
            numShown: shown('#hero-num'), promptShown: shown('#hero-prompt'), rulerShown: shown('.ruler'), nextShown: shown('#hero-next'),
            exampleLine: shown('#example-banner') ? text('#example-text') : '', lead: text('#s1-lead'), caption: text('#strip-unit'),
            coverBesidePage: cover.right <= leaf.left + 1 && Math.abs(cover.top - leaf.top) < 2, coverAbovePage: cover.bottom <= leaf.top + 1,
            noticeBesideButtons: bar.right <= nav.left && bar.top < nav.bottom && nav.top < bar.bottom, noticeAboveButtons: bar.bottom <= nav.top + 1,
            marble: !!q('.cover svg.marble filter feTurbulence') && shown('.cover svg.marble'),
            wideShown: [...document.querySelectorAll('.bar__wide')].filter((b) => b.getClientRects().length).map((b) => b.textContent), moreShown: shown('#btn-more'),
          };
        }, state === 'a blank page', !mobile);
        const through = mobile ? 'everything through the ruler, and the Stay and Leave amounts' : 'everything through the ruler and the Stay and Leave cards';
        check(`first screen, ${state} on ${label}: ${state === 'the example' ? through : mobile ? 'the label and the blank-state prompt' : 'the label, the blank-state prompt, the summary and the step buttons'} is on screen`,
          seen.scrollY === 0 && seen.problems.length === 0 && seen.sideways <= 0 && seen.order, seen.problems.join('\n') || JSON.stringify(seen));
        console.log(`      the last piece ends ${Math.abs(seen.room)}px ${seen.room >= 0 ? 'above' : 'below'} the bottom edge${state === 'the example' ? `; the cards start at ${seen.cardsTop}${seen.amounts ? `, the two amounts end at ${seen.amounts.join(' and ')}` : ''} and the summary at ${seen.stripTop}, on a screen ${seen.vh} tall` : ''}`);
        check(`first screen, ${state} on ${label}: the label holds the name, the two sentences and the Built For line`,
          seen.name === 'Full Credit' && /^Built for .+\.$/.test(seen.builtFor || '') && seen.notice === 'For education only.' && seen.marble
          && seen.lede === 'Kentucky teachers earn a pension instead of Social Security. See what yours is worth, what changes if you leave, and how to cover the rest.', JSON.stringify(seen));
        check(`first screen, ${state} on ${label}: the cover sits ${mobile ? 'on top of' : 'to the left of'} the page, and the top line ${mobile ? 'wraps above the buttons with the less-used ones under More' : 'is one bar with every button'}`,
          mobile ? seen.coverAbovePage && seen.noticeAboveButtons && seen.moreShown && seen.wideShown.length === 0
            : seen.coverBesidePage && seen.noticeBesideButtons && !seen.moreShown && same(seen.wideShown, ['Rules And Sources', 'About', 'Play Motion']), JSON.stringify(seen));
        if (state === 'the example') {
          check(`first screen on ${label}: Step 1's result is one big number, its unit and one sentence`,
            seen.num === '$3,342' && seen.unit === 'a month' && seen.numShown && !seen.promptShown && !seen.nextShown && seen.exampleLine === 'Example numbers, not yours.'
            && seen.say === 'Teaching until 55 earns you 32 years of service credit and a pension of about $3,342 a month for life.', JSON.stringify(seen));
          check(`first screen on ${label}: the Step 1 panel does not say the result again`, !/Teaching until 55|a pension of about \$3,342/.test(seen.lead)
            && seen.lead.startsWith('This pension is more than the $2,034 a month Social Security would pay on the same salary, and it starts at 55 instead of 67.'), seen.lead);
          // From the top of the page, Step 2 starts below the first screen. Picking it must bring it up.
          await page.click('.stepbtn[data-step="2"]');
          await settle(page);
          const where = () => page.evaluate(() => {
            const strip = document.getElementById('strip').getBoundingClientRect(), lead = document.querySelector('#s2-lead .result').getBoundingClientRect(), tabs = document.querySelector('nav.steps').getBoundingClientRect();
            return { stripTop: Math.round(strip.top), stripBottom: Math.round(strip.bottom), tabsTop: Math.round(tabs.top), leadTop: Math.round(lead.top), leadBottom: Math.round(lead.bottom), vh: window.innerHeight,
              current: document.querySelector('.stepbtn[aria-current="step"]').dataset.step, focus: document.activeElement && document.activeElement.id,
              tabsInMain: document.querySelector('nav.steps').parentElement.parentElement.id === 'main', bannerInBook: !!document.querySelector('.book #example-banner') };
          });
          const picked = await where();
          const atRest = (m) => m.stripTop >= 0 && m.stripTop <= 8 && m.tabsTop >= m.stripBottom && m.leadTop >= m.stripBottom && m.leadBottom <= m.vh && m.current === '2' && m.focus === 'step-2-title';
          check(`first screen on ${label}: picking Step 2 from the top of the page brings the summary and the Step 2 result on screen`, atRest(picked), JSON.stringify(picked));
          // Scroll to the foot of Step 1, then go on to Step 2 with the Next button there. The summary and the top of Step 2 must come back.
          await page.click('.stepbtn[data-step="1"]');
          await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          await page.click('#pager-next');
          await settle(page);
          const moved = await where();
          check(`first screen on ${label}: going on to Step 2 from the foot of the page brings the summary and the Step 2 result back on screen`, atRest(moved), JSON.stringify(moved));
          check(`first screen on ${label}: the step buttons stay under the summary and the example line stays on the first page`, moved.tabsInMain && moved.bannerInBook, JSON.stringify(moved));
        } else {
          check(`first screen, ${state} on ${label}: the prompt stands in place of the number and the ruler is hidden`,
            seen.prompt === 'Add your numbers to see what your teaching years have earned.' && seen.promptShown && !seen.numShown && !seen.rulerShown && !seen.cardsShown && !seen.nextShown && seen.lead === ''
            && seen.caption === 'Monthly income, in today’s dollars'
            && seen.say === 'The page still needs the year you were born, your years of service credit, the month and year you started in TRS and your yearly salary.', JSON.stringify(seen));
        }
        check(`first screen, ${state} on ${label}: no page errors`, page.errors.length === 0, page.errors.join('\n'));
        await page.close();
      }
    }
    // The top line may be short only because the full text is still at the bottom and in About, and comes back in print.
    const page = await openPage(browser);
    const full = 'This page is not financial, tax or legal advice, and it is not connected to TRS or the Social Security Administration.';
    const kept = await page.evaluate(() => ({ bottom: document.getElementById('notice-bottom').textContent, about: document.getElementById('dlg-about').textContent,
      bottomSeen: document.getElementById('notice-bottom').getClientRects().length > 0 }));
    check('first screen: the full for-education-only text is still at the bottom and in About',
      kept.bottom.startsWith('For education only. ' + full) && kept.bottomSeen && kept.about.includes(full), JSON.stringify(kept).slice(0, 300));
    const noticeAt = async (width, mobile) => {
      const p = await browser.newPage({ width, height: 700, mobile });
      await p.goto(PAGE_URL);
      await p.waitFor(() => !!window.fullCreditKY);
      const got = await p.evaluate(() => {
        const n = document.querySelector('#notice-top .bar__note');
        return { text: n.innerText.replace(/\s+/g, ' ').trim(), lines: Math.round(n.getBoundingClientRect().height / parseFloat(getComputedStyle(n).lineHeight)) };
      });
      await p.close();
      return got;
    };
    const topLine = 'For education only. Not advice, and not connected to TRS or the Social Security Administration.';
    const wideNotice = await noticeAt(1366, false), narrowNotice = await noticeAt(390, true);
    check('first screen: the top line says the same thing at both sizes, on one line where it fits and wrapped on a phone',
      wideNotice.text === topLine && narrowNotice.text === topLine && wideNotice.lines === 1 && narrowNotice.lines === 2, `${JSON.stringify(wideNotice)}\n${JSON.stringify(narrowNotice)}`);
    await page.emulateMedia({ media: 'print' });
    const printed = await page.evaluate(() => {
      const seen = (s) => document.querySelector(s).getClientRects().length;
      return { notice: document.querySelector('#notice-top .bar__note').innerText.replace(/\s+/g, ' ').trim(), example: document.getElementById('print-example').innerText.replace(/\s+/g, ' ').trim(),
        banner: seen('#example-banner'), tabs: seen('nav.steps'), files: seen('.bar__nav'), marble: seen('.cover svg.marble'), ruler: seen('.ruler'),
        name: seen('.plate h1'), builtFor: seen('#built-for'), num: seen('#hero-num'), say: seen('#hero-say'), coverPaint: getComputedStyle(document.querySelector('.cover')).backgroundColor };
    });
    check('first screen: a printed page carries the full notice, the label, the example line and the result, and leaves out the buttons and the ruler',
      printed.notice === `For education only. ${full}` && printed.example.startsWith('Example. These numbers belong to a made-up teacher') && printed.banner === 0 && printed.tabs === 0 && printed.files === 0
      && printed.ruler === 0 && printed.name > 0 && printed.builtFor > 0 && printed.num > 0 && printed.say > 0, JSON.stringify(printed));
    check('first screen: the marbled texture is hidden when printing', printed.marble === 0 && /rgba\(0, 0, 0, 0\)|transparent/.test(printed.coverPaint), JSON.stringify(printed));
    await page.emulateMedia({});
    await page.close();

    // On a phone the less-used buttons are under More.
    const phone = await browser.newPage({ width: 390, height: 664, mobile: true });
    await phone.goto(PAGE_URL);
    await phone.waitFor(() => !!window.fullCreditKY);
    const menu = () => phone.evaluate(() => ({ open: !document.getElementById('more-menu').hidden, expanded: document.getElementById('btn-more').getAttribute('aria-expanded'),
      items: [...document.querySelectorAll('#more-menu button')].filter((b) => b.getClientRects().length).map((b) => b.textContent),
      about: document.getElementById('dlg-about').open, rules: document.getElementById('dlg-rules').open, focus: document.activeElement && document.activeElement.id }));
    const shut = await menu();
    await phone.click('#btn-more');
    const opened = await menu();
    check('more: on a phone, More opens a short menu with Rules And Sources, About and the motion control', !shut.open && shut.expanded === 'false' && opened.open && opened.expanded === 'true' && same(opened.items, ['Rules And Sources', 'About', 'Play Motion']),
      `${JSON.stringify(shut)}\n${JSON.stringify(opened)}`);
    await phone.press('Escape');
    const escaped = await menu();
    check('more: Escape shuts the menu and goes back to More', !escaped.open && escaped.expanded === 'false' && escaped.focus === 'btn-more', JSON.stringify(escaped));
    await phone.click('#btn-more');
    await phone.click('#more-menu [data-open="dlg-about"]');
    const inAbout = await menu();
    await phone.click('#dlg-about [data-close]');
    await settle(phone); // focus goes back when the dialog's close event runs, a moment after the click
    const afterAbout = await menu();
    check('more: About opens from the menu, the menu shuts, and closing About goes back to More', inAbout.about && !inAbout.open && !afterAbout.about && afterAbout.focus === 'btn-more',
      `${JSON.stringify(inAbout)}\n${JSON.stringify(afterAbout)}`);
    await phone.click('#btn-more');
    await phone.click('#hero-say');
    check('more: a tap anywhere else shuts the menu', !(await menu()).open);
    // The buttons at the foot of a step. Step 1 has no Back, so Next takes the row and its words stay on one line.
    const pager = async (n) => {
      await phone.click(`.stepbtn[data-step="${n}"]`);
      await settle(phone);
      return phone.evaluate(() => {
        const wrap = document.querySelector('.pager').getBoundingClientRect();
        return [...document.querySelectorAll('.pager .btn')].filter((b) => b.getClientRects().length).map((b) => {
          const r = b.getBoundingClientRect(), words = b.querySelector('span');
          return { text: b.textContent.trim(), share: Math.round(r.width / wrap.width * 100), lines: Math.round(words.getBoundingClientRect().height / parseFloat(getComputedStyle(words).lineHeight)) };
        });
      });
    };
    const foot1 = await pager(1), foot2 = await pager(2), foot3 = await pager(3);
    check('pager on a phone: Step 1 shows only Next and Step 3 only Back, each across the row on one line, and Step 2 shows both',
      same(foot1.map((b) => b.text), ['Next: If Your Plans Change']) && foot1[0].share === 100 && foot1[0].lines === 1
      && same(foot3.map((b) => b.text), ['Back: If Your Plans Change']) && foot3[0].share === 100 && foot3[0].lines === 1
      && same(foot2.map((b) => b.text), ['Back: What You Have Earned', 'Next: Cover The Rest']) && foot2.every((b) => b.share >= 45), JSON.stringify([foot1, foot2, foot3]));
    // A blank plan's box in Step 2 has two buttons. They share a left edge, side by side or one under the other.
    await phone.click('#btn-new');
    await settle(phone);
    await phone.click('.stepbtn[data-step="2"]');
    await settle(phone);
    const blankButtons = await phone.evaluate(() => [...document.querySelectorAll('#s2-empty .btn')].map((b) => { const r = b.getBoundingClientRect(); return { text: b.textContent, left: Math.round(r.left), top: Math.round(r.top) }; }));
    check('blank plan on a phone: the two buttons in the Step 2 box line up', same(blankButtons.map((b) => b.text), ['Go To Step 1', 'Show The Example'])
      && (blankButtons[0].left === blankButtons[1].left || blankButtons[0].top === blankButtons[1].top), JSON.stringify(blankButtons));
    check('more: no page errors', phone.errors.length === 0, phone.errors.join('\n'));
    await phone.close();
  } catch (err) { check('first screen: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 15. The ruler
  // The ruler at the top and Step 1's chart, buttons and table set the same age. Whichever one moves, the others follow.
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const look = () => page.evaluate(() => {
      const r = document.getElementById('ruler-age'), flat = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : ''), shown = (n) => !!n && n.getClientRects().length > 0;
      const span = Math.max(1, Number(r.max) - Number(r.min));
      return {
        ruler: Number(r.value), min: Number(r.min), max: Number(r.max), step: r.step, type: r.type, says: r.getAttribute('aria-valuetext'),
        label: flat(document.querySelector('label[for="ruler-age"]')), described: flat(document.getElementById(r.getAttribute('aria-describedby'))),
        box: document.getElementById('f-retireAge').value, chart: document.querySelector('#c1-plot svg').getAttribute('aria-label'),
        chartPick: flat(document.querySelector('#c1-plot svg text.t-halo')), pressed: [...document.querySelectorAll('#c1-table .agebtn[aria-pressed="true"]')].map((b) => b.textContent),
        tableAges: [...document.querySelectorAll('#c1-table .agebtn')].map((b) => Number(b.textContent)),
        num: shown(document.getElementById('hero-num')) ? flat(document.getElementById('hero-num')) : '', unit: shown(document.getElementById('hero-unit')) ? flat(document.getElementById('hero-unit')) : '',
        say: flat(document.getElementById('hero-say')), next: shown(document.getElementById('hero-next')), stripPension: flat(document.getElementById('strip-pension')),
        stripUnit: flat(document.getElementById('strip-unit')),
        held: window.fullCreditKY.snapshot().data.retireAge, focus: document.activeElement && document.activeElement.id,
        ticks: document.querySelectorAll('#ruler-ticks i').length, numbers: [...document.querySelectorAll('#ruler-ticks i span')].map((n) => Number(n.textContent)),
        flags: [...document.querySelectorAll('#ruler-flags .flag')].filter((f) => !f.hidden).map((f) => [Math.round(Number(r.min) + parseFloat(f.style.left) / 100 * span), flat(f)]),
        tab: (() => {
          // The ink tab under the marker: what it says, and where it is against the ruler, the marker's centre, the tick numbers and the flags.
          const tab = document.getElementById('ruler-tab'), t = tab.getBoundingClientRect(), box = r.closest('.ruler').getBoundingClientRect(), b = r.getBoundingClientRect();
          const thumb = parseFloat(getComputedStyle(r.closest('.pick')).getPropertyValue('--thumb')), centre = b.left + thumb / 2 + (Number(r.value) - Number(r.min)) / span * (b.width - thumb);
          const words = [...document.querySelectorAll('#ruler-ticks i span, #ruler-flags .flag:not([hidden]) b')].map((n) => n.getBoundingClientRect());
          const cs = getComputedStyle(tab);
          return { text: flat(tab), shown: shown(tab), offCentre: Math.round(Math.abs((t.left + t.right) / 2 - centre) * 10) / 10, inside: t.left >= box.left - 0.5 && t.right <= box.right + 0.5,
            under: t.top >= box.bottom - 2.5 && t.top <= box.bottom + 12, clear: words.every((w) => w.bottom <= t.top || w.top >= t.bottom || w.right <= t.left || w.left >= t.right),
            paint: cs.backgroundColor + ' / ' + cs.color, size: parseFloat(cs.fontSize), onPage: t.bottom <= document.querySelector('.page').getBoundingClientRect().bottom };
        })(),
      };
    });
    const pensionAt = (data, age) => { const w = workOut({ ...data, retireAge: age }); return TG.pensionAt(w.s, age); };
    // Every piece of the page that shows the stopping age agrees on this age and on calc.js's pension for it.
    const agrees = (got, age, data = EXAMPLE) => {
      const p = pensionAt(data, age), amount = usd(p.monthly);
      return got.ruler === age && got.held === age && got.box === String(age) && same(got.pressed, [String(age)]) && got.chart.includes(`At ${age}: `)
        && (p.monthly >= 0.5 && p.vested ? got.num === amount && got.chart.includes(`At ${age}: ${amount} a month`) && got.says === `Stop teaching at ${age}, ${amount} a month${p.deferred ? ' from age ' + p.drawAge : ''}`
          : got.num === '' && got.says === `Stop teaching at ${age}, no pension yet`);
    };

    const start = await look();
    check('ruler: it is a real slider with a label, one year to a step, from today\'s age to the last age on the chart',
      start.type === 'range' && start.step === '1' && start.min === 30 && start.max === 67 && start.max === start.tableAges[start.tableAges.length - 1]
      && start.label === 'Slide the marker to the age you stop teaching. The flags mark your years of service.', JSON.stringify(start));
    check('ruler: it starts on the age the page shows and speaks it with the pension', agrees(start, 55) && start.says === 'Stop teaching at 55, $3,342 a month', JSON.stringify(start));
    // The tab hangs under the ruler, centred on the marker, so it cannot cover a tick number or a flag.
    const tabOk = (got, age) => got.tab.text === String(age) && got.tab.shown && got.tab.offCentre <= 1 && got.tab.inside && got.tab.under && got.tab.clear && got.tab.onPage;
    check('ruler: an ink tab under the marker says the chosen age, in white on ink, clear of the tick numbers and the flags',
      tabOk(start, 55) && start.tab.paint === 'rgb(20, 23, 26) / rgb(255, 255, 255)' && start.tab.size >= 13, JSON.stringify(start.tab));
    check('ruler: a tick for every year and a number every five', start.ticks === 38 && same(start.numbers, [30, 35, 40, 45, 50, 55, 60, 65]), JSON.stringify(start.numbers));
    // A step past 10 or 20 years raises the multiplier a year after that many years, at 11 and 21: ages 34 and 44 here.
    check('ruler: three service milestones stand at the ages this teacher reaches them, a step past 10 or 20 years where the multiplier rises',
      same(start.flags, [[34, '10 years'], [44, '20 years'], [50, '27 years, full pension']])
      && start.described === 'Marked on the ruler: more than 10 years of service at age 34, more than 20 years of service at age 44 and 27 years of service and a full pension at age 50.', JSON.stringify(start.flags) + '\n' + start.described);

    // Ruler to chart: arrow keys move the marker one year, and the chart, the buttons, the table and the big number follow.
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    await page.press('ArrowRight');
    await settle(page);
    const right = await look();
    check('ruler: the right arrow key moves it one year later', right.ruler === 56 && right.focus === 'ruler-age', JSON.stringify(right));
    check('ruler to chart: the chart, the age box, the table, the big number and the summary follow the ruler',
      agrees(right, 56) && right.chartPick === usd(pensionAt(EXAMPLE, 56).monthly) && right.stripPension === usd(pensionAt(EXAMPLE, 56).monthly) && (await snapshot(page)).dirty === true, JSON.stringify(right));
    await page.press('ArrowLeft');
    await page.press('ArrowLeft');
    await settle(page);
    const left = await look();
    check('ruler: the left arrow key moves it one year earlier each time', agrees(left, 54), JSON.stringify(left));
    await page.press('ArrowUp');
    await settle(page);
    const up = await look();
    await page.press('ArrowDown');
    await settle(page);
    check('ruler: the up and down arrow keys move it one year too', agrees(up, 55) && agrees(await look(), 54), JSON.stringify(up));
    await page.press('Home');
    await settle(page);
    const home = await look();
    check('ruler: Home goes to today\'s age, where the pension waits, and the line that points to Step 2 shows',
      agrees(home, 30) && home.unit === 'a month, from age 60' && home.next && home.says === `Stop teaching at 30, ${usd(pensionAt(EXAMPLE, 30).monthly)} a month from age 60`
      && home.say.startsWith('If you stop teaching now, at 30, your 7 years of service credit stay in TRS.') && home.tableAges[0] === 30, JSON.stringify(home));
    await page.press('ArrowRight');
    await page.press('ArrowRight');
    await page.press('ArrowRight');
    await settle(page);
    const waits = await look();
    check('ruler: at 33 the pension waits until 60', agrees(waits, 33) && waits.unit === 'a month, from age 60' && waits.next
      && waits.say === 'Stop teaching at 33 and your 10 years of service credit stay in TRS. They become a pension of about $351 a month for life, starting at 60.', JSON.stringify(waits));
    await page.click('#hero-next button');
    await settle(page);
    check('ruler: the line that points to Step 2 goes there', (await snapshot(page)).step === 2);
    await page.click('.stepbtn[data-step="1"]');
    // While the marker is dragged the tab must not wait for the page to redraw: read it in the same turn as the move.
    const dragged = await page.evaluate(() => {
      const r = document.getElementById('ruler-age');
      r.value = '60';
      r.dispatchEvent(new Event('input', { bubbles: true }));
      return document.getElementById('ruler-tab').textContent;
    });
    await settle(page);
    const sixty = await look();
    check('ruler: the tab changes with the marker at once, before the page redraws', dragged === '60' && agrees(sixty, 60) && tabOk(sixty, 60), `${dragged}\n${JSON.stringify(sixty.tab)}`);
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    await page.press('End');
    await settle(page);
    const end = await look();
    check('ruler: End goes to the last age', agrees(end, 67) && !end.next && end.unit === 'a month', JSON.stringify(end));

    // Chart to ruler: the one-year buttons, the age box, the table and the chart itself each move the ruler.
    await page.click('#age-down');
    await settle(page);
    const down = await look();
    check('chart to ruler: the One Year Earlier button moves the ruler', agrees(down, 66), JSON.stringify(down));
    await page.click('#age-up');
    await page.click('#age-up');
    await settle(page);
    const past = await look();
    check('chart to ruler: past 67 the ruler grows with the chart, so the marker never leaves it', agrees(past, 68) && past.max === 68 && past.tableAges[past.tableAges.length - 1] === 68, JSON.stringify(past));
    await page.type('#f-retireAge', '58', { clear: true });
    await page.press('Tab');
    await settle(page);
    const typed = await look();
    check('chart to ruler: an age typed in the box moves the ruler', agrees(typed, 58) && typed.max === 67, JSON.stringify(typed));
    await page.evaluate(() => { document.querySelector('#c1 details.tview').open = true; });
    await page.click('#c1-table .agebtn[data-fk="age-61"]');
    await settle(page);
    const tabled = await look();
    check('chart to ruler: an age picked in the table moves the ruler', agrees(tabled, 61), JSON.stringify(tabled));
    const firstBar = tabled.tableAges[0];
    await page.click(`#c1-plot svg > g:nth-of-type(${52 - firstBar + 1}) .hit`);
    await settle(page);
    const charted = await look();
    check('chart to ruler: an age picked on the chart moves the ruler', agrees(charted, 52), JSON.stringify(charted));
    // A press on the ruler itself, as a finger or a mouse would: the marker jumps to the age under it.
    const spot = await page.evaluate(() => {
      const r = document.getElementById('ruler-age'), box = r.getBoundingClientRect(), thumb = parseFloat(getComputedStyle(r.closest('.pick')).getPropertyValue('--thumb'));
      r.scrollIntoView({ block: 'center' });
      const b = r.getBoundingClientRect(), age = 45, x = b.left + thumb / 2 + (age - Number(r.min)) / (Number(r.max) - Number(r.min)) * (b.width - thumb);
      return { x, y: b.top + b.height / 2, age, width: box.width, thumb };
    });
    for (const [type, button, buttons] of [['mouseMoved', 'none', 0], ['mousePressed', 'left', 1], ['mouseReleased', 'left', 0]]) await page._send('Input.dispatchMouseEvent', { type, x: spot.x, y: spot.y, button, buttons, clickCount: 1 });
    await settle(page);
    const pressed = await look();
    check('ruler: a press on the ruler moves the marker to the age under it, and the chart follows', agrees(pressed, 45), `${JSON.stringify(spot)}\n${JSON.stringify(pressed)}`);
    // The summary's caption names what the amounts are and the age they are for, whatever age is picked.
    const captionFor = (age) => `Monthly income at ${workOut({ ...EXAMPLE, retireAge: age }).A.allAge}, in today’s dollars`;
    check('summary: its caption reads "Monthly income at", the age the amounts are for, "in today\'s dollars", at every age tried',
      [[start, 55], [right, 56], [home, 30], [waits, 33], [end, 67], [past, 68], [typed, 58], [pressed, 45]].every(([got, age]) => got.stripUnit === captionFor(age)) && captionFor(58) === 'Monthly income at 58, in today’s dollars',
      [start, home, end, typed].map((got) => got.stripUnit).join('\n'));
    check('ruler: the tab stays under the marker at every position tried, both ends included',
      [[right, 56], [home, 30], [waits, 33], [end, 67], [past, 68], [typed, 58], [charted, 52], [pressed, 45]].every(([got, age]) => tabOk(got, age)),
      [right, home, waits, end, past, typed, charted, pressed].map((got) => JSON.stringify(got.tab)).join('\n'));

    // No pension to show: the sentence stays and the big number is dropped.
    const early = { ...EXAMPLE, birthYear: 1999, entryYear: 2024, entryMonth: 8, service: 2, salary: 47000, retireAge: 28, leaveIn: null };
    const earlyFile = path.join(tmp, 'early.json');
    fs.writeFileSync(earlyFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: early }, null, 2));
    await openFile(page, earlyFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.service === 2, { timeout: 4000 }).catch(() => {});
    await settle(page);
    const none = await look(), wEarly = workOut(early);
    check('ruler: with no pension to show, the sentence stays and the big number is dropped',
      agrees(none, 28, early) && none.num === '' && none.unit === '' && !none.next && none.min === wEarly.s.nowYear - 1999
      && none.say === `At 28 you would have 3 years of service credit. A pension starts at 5 years. Your own contributions plus interest, about ${usdRound(wEarly.A.refundToday)}, stay yours either way.`, JSON.stringify(none));
    check('ruler: a TRS 4 teacher gets the TRS 4 milestones, each at the age it is reached',
      same(none.flags.map((f) => f[1].replace(', full pension', '')), ['10 years', '20 years', '30 years']) && same(none.flags.map((f) => f[0]), [none.min + 8, none.min + 18, none.min + 28]), JSON.stringify(none.flags));
    // A teacher with 28 years has only one milestone ahead that changes the multiplier: 3.0% for years past 30, from 31 years.
    const late = { ...EXAMPLE, birthYear: 1974, entryYear: 1998, entryMonth: 8, service: 28, salary: 78000, retireAge: 57, leaveIn: null };
    const lateFile = path.join(tmp, 'late.json');
    fs.writeFileSync(lateFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: late }, null, 2));
    await openFile(page, lateFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.service === 28, { timeout: 4000 }).catch(() => {});
    await settle(page);
    const one = await look();
    check('ruler: milestones already reached are not marked', agrees(one, 57, late) && same(one.flags, [[one.min + 3, '30 years']]), JSON.stringify(one.flags));
    check('ruler: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();

    // High contrast mode with a dark theme: the page turns black, and nothing may be left in ink on it.
    {
      const hc = await browser.newPage({ width: 1366, height: 760 });
      await hc.goto(PAGE_URL);
      await hc.waitFor(() => !!window.fullCreditKY);
      await hc.emulateMedia({ features: [{ name: 'forced-colors', value: 'active' }, { name: 'prefers-color-scheme', value: 'dark' }] });
      await settle(hc);
      const seen = await hc.evaluate(() => {
        const cs = (sel, pseudo) => getComputedStyle(document.querySelector(sel), pseudo), probe = document.createElement('i');
        probe.style.cssText = 'color:CanvasText;background:Canvas;border-color:Highlight';
        document.body.appendChild(probe);
        const sys = getComputedStyle(probe), text = sys.color, canvas = sys.backgroundColor, highlight = sys.borderTopColor;
        probe.remove();
        return { on: matchMedia('(forced-colors: active)').matches, text, canvas, highlight,
          rulerKept: /gradient/.test(cs('.ruler').backgroundImage), tick: cs('#ruler-ticks i', '::before').backgroundColor, tickNumber: cs('#ruler-ticks i span').color,
          flagWords: cs('#ruler-flags .flag b').color, flagMark: cs('#ruler-flags .flag', '::after').backgroundColor, tab: cs('#ruler-tab').backgroundColor + ' / ' + cs('#ruler-tab').color,
          step: cs('.stepbtn[aria-current="step"]').backgroundColor, plan: cs('#strip .seg label:has(input:checked)').backgroundColor,
          axis: cs('#c1-plot .t-axis').fill, picked: cs('#c1-plot .t-label').fill, marble: cs('.cover .marble').display };
      });
      check('high contrast, dark: the ruler keeps its yellow, ticks and numbers, and the flags, the marker\'s tab, the chart words and what is picked use the system\'s colors',
        seen.on && seen.text !== 'rgb(20, 23, 26)' && seen.rulerKept && seen.tick === 'rgb(59, 47, 18)' && seen.tickNumber === 'rgb(59, 47, 18)'
        && seen.flagWords === seen.text && seen.flagMark === seen.text && seen.tab === `${seen.text} / ${seen.canvas}`
        && seen.step === seen.highlight && seen.plan === seen.highlight && seen.axis === seen.text && seen.picked === seen.text && seen.marble === 'none', JSON.stringify(seen));
      // The Stay and Leave cards on the first screen keep a visible edge: a solid line in the system's text color.
      const edges = await hc.evaluate(() => ['#path-stay', '#path-leave'].map((sel) => { const c = getComputedStyle(document.querySelector(sel)); return [c.borderTopStyle, c.borderTopWidth, c.borderTopColor, c.borderBottomColor].join(' '); }));
      check('high contrast, dark: the Stay and Leave cards on the first screen keep a solid edge in the system\'s text color',
        edges.every((e) => e === `solid 1px ${seen.text} ${seen.text}`), JSON.stringify({ edges, text: seen.text }));
      check('high contrast: no page errors', hc.errors.length === 0, hc.errors.join('\n'));
      await hc.close();
    }

    // At every width the flag that opens a full pension says so, and no flag touches another or runs past the ruler.
    // Two teachers: the example, whose full pension opens in the middle of the ruler, and one a year from it at the left end.
    const nearFull = { ...EXAMPLE, birthYear: new Date().getFullYear() - 49, entryYear: 2000, entryMonth: 8, service: 26, salary: 78000, retireAge: 55, leaveIn: null };
    const nearFile = path.join(tmp, 'near-full.json');
    fs.writeFileSync(nearFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: nearFull }, null, 2));
    for (const [width, height, mobile] of [[1366, 650, false], [1240, 700, false], [1100, 700, false], [1024, 700, false], [768, 900, false], [390, 664, true], [360, 640, true], [320, 568, true]]) {
      const narrow = await browser.newPage({ width, height, mobile });
      await narrow.goto(PAGE_URL);
      await narrow.waitFor(() => !!window.fullCreditKY);
      await settle(narrow);
      const flagsNow = () => narrow.evaluate(() => {
        const ruler = document.querySelector('.ruler').getBoundingClientRect(), label = document.querySelector('.pick label').getBoundingClientRect();
        const boxes = [...document.querySelectorAll('#ruler-flags .flag')].filter((f) => !f.hidden).map((f) => {
          const r = f.querySelector('b').getBoundingClientRect(), mark = f.getBoundingClientRect().left;
          return { text: f.innerText.trim(), left: Math.round(r.left * 10) / 10, right: Math.round(r.right * 10) / 10, top: r.top, bottom: r.bottom, mark: Math.round(mark * 10) / 10 };
        });
        const numbers = [...document.querySelectorAll('#ruler-ticks i span')].map((n) => n.getBoundingClientRect());
        return { boxes, inside: boxes.every((b) => b.left >= ruler.left - 0.5 && b.right <= ruler.right + 0.5), apart: boxes.every((b, i) => !i || b.left >= boxes[i - 1].right + 4),
          // a flag's words stay over or beside its own mark, never more than a few pixels away from it
          byMark: boxes.every((b) => b.mark >= b.left - 8 && b.mark <= b.right + 8),
          // the marker stands 8px proud of the ruler and its focus ring 5px more: the words stay above both
          clearOfLabel: boxes.every((b) => b.top >= label.bottom - 0.5), aboveRuler: boxes.every((b) => b.bottom <= ruler.top - 13),
          numbersApart: numbers.every((n, i) => !i || n.left >= numbers[i - 1].right + 2), height: ruler.height, hint: document.querySelector('.pick label').textContent };
      });
      // The summary's caption shares its row with the plan buttons. Where it has to wrap, it breaks after the comma.
      const cap = await narrow.evaluate(() => {
        const u = document.getElementById('strip-unit'), tail = u.querySelector('.nowrap'), seg = document.querySelector('#strip .seg').getBoundingClientRect(), box = u.getBoundingClientRect();
        return { text: u.innerText.replace(/\s+/g, ' ').trim(), lines: Math.round(box.height / parseFloat(getComputedStyle(u).lineHeight)), tailWhole: tail.getBoundingClientRect().height < 1.6 * parseFloat(getComputedStyle(u).lineHeight), clearOfButtons: box.right <= seg.left - 4 };
      });
      check(`summary at ${width} wide: the caption reads "Monthly income at 55", on one line from 390 up, and keeps "today's dollars" together where it wraps`,
        cap.text === (width >= 640 ? 'Monthly income at 55, in today’s dollars' : 'Monthly income at 55, today’s dollars') && cap.lines <= (width >= 390 ? 1 : 2) && cap.tailWhole && cap.clearOfButtons, JSON.stringify(cap));
      // No label in the summary may run out of its own box (at 320 "Social Security" once ran over the Savings swatch).
      const tiles = await narrow.evaluate(() => [...document.querySelectorAll('#strip .tile')].map((t) => {
        const label = t.querySelector('.tile__label'), words = document.createRange();
        words.selectNodeContents(label);
        return { name: label.textContent.trim(), room: Math.round((t.getBoundingClientRect().right - words.getBoundingClientRect().right) * 10) / 10, valueBottom: Math.round(t.querySelector('.tile__value').getBoundingClientRect().bottom) };
      }));
      check(`summary at ${width} wide: every label stays inside its own box, and the amounts in a row sit level`,
        tiles.length === 5 && tiles.every((t) => t.room >= 4) && (width >= 861 ? tiles.every((t) => t.valueBottom === tiles[0].valueBottom)
          : tiles[1].valueBottom === tiles[0].valueBottom && tiles[2].valueBottom === tiles[0].valueBottom && tiles[4].valueBottom === tiles[3].valueBottom), JSON.stringify(tiles));
      const eg = await flagsNow();
      check(`ruler at ${width} wide: "27 years, full pension" keeps its reason, and the flags stay apart, on the ruler and clear of the hint and the tick numbers`,
        eg.boxes.some((b) => b.text === '27 years, full pension') && eg.inside && eg.apart && eg.byMark && eg.clearOfLabel && eg.aboveRuler && eg.numbersApart && eg.height >= 44
        && same(eg.boxes.map((b) => b.text), ['10 years', '20 years', '27 years, full pension']), JSON.stringify(eg));
      // Step 3's three cards: side by side they are narrow, and the Save More table must still fit with nothing cut in two.
      await narrow.click('.stepbtn[data-step="3"]');
      await settle(narrow);
      const ways = await narrow.evaluate(() => {
        const cards = [...document.querySelectorAll('#s3-ways .way')], table = document.querySelector('#way-save-body table'), oneLine = (n) => n.getClientRects().length === 1;
        const lines = (n) => Math.round(n.getBoundingClientRect().height / parseFloat(getComputedStyle(n).lineHeight));
        const card = table.closest('.way').getBoundingClientRect(), pad = parseFloat(getComputedStyle(table.closest('.way')).paddingRight);
        return { across: new Set(cards.map((c) => Math.round(c.getBoundingClientRect().top))).size === 1 ? 3 : 1, width: Math.round(card.width), spill: cards.map((c) => c.scrollWidth - c.clientWidth),
          tableFits: table.getBoundingClientRect().right <= card.right - pad + 0.5, head: [...table.querySelectorAll('thead th')].map((th) => th.textContent + ':' + Math.round(th.getBoundingClientRect().height)),
          headHeights: new Set([...table.querySelectorAll('thead th')].map((th) => Math.round(th.getBoundingClientRect().height))).size,
          noteWhole: oneLine(table.querySelector('tr.is-on th .nowrap')), chosen: table.querySelector('tr.is-on th').textContent, bigLines: lines(document.querySelector('#way-save-body .way__big')) };
      });
      check(`three ways at ${width} wide: ${width >= 1080 && width < 1240 ? 'the cards stack' : width >= 860 ? 'the cards sit three across' : 'the cards stack'}, and the Save More table fits its card with "(used here)" in one piece`,
        ways.across === (width >= 860 && !(width >= 1080 && width < 1240) ? 3 : 1) && ways.spill.every((s) => s <= 0) && ways.tableFits && ways.noteWhole && ways.chosen === '6% (used here)' && ways.width >= 240, JSON.stringify(ways));
      await narrow.click('.stepbtn[data-step="1"]');
      await narrow.evaluate(() => window.scrollTo(0, 0));
      await settle(narrow);
      await openFile(narrow, nearFile);
      await narrow.waitFor(() => window.fullCreditKY.snapshot().data.service === 26, { timeout: 4000 }).catch(() => {});
      await settle(narrow);
      const edge = await flagsNow();
      check(`ruler at ${width} wide: a full pension one year away still says "27 years, full pension", on the ruler at its left end`,
        edge.boxes.length > 0 && edge.boxes[0].text === '27 years, full pension' && edge.inside && edge.apart && edge.byMark && edge.clearOfLabel && edge.aboveRuler, JSON.stringify(edge));
      check(`ruler at ${width} wide: no page errors`, narrow.errors.length === 0, narrow.errors.join('\n'));
      await narrow.close();
    }
  } catch (err) { check('ruler: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 16. Ctrl+S and Cmd+S save, and the line in About
  try {
    const page = await openPage(browser);
    await typeSalary(page, '61000');
    const edited = await snapshot(page);
    for (const [keys, name] of [['Control+s', 'Ctrl+S'], ['Meta+s', 'Cmd+S']]) {
      if (name === 'Cmd+S') await typeSalary(page, '62000');
      const before = await snapshot(page);
      await page.press(keys);
      const got = await page.waitForDownload({ timeout: 10000 }).catch(() => null);
      let json = null;
      try { json = JSON.parse(fs.readFileSync(got.path, 'utf8')); } catch { /* reported below */ }
      await settle(page);
      const after = await snapshot(page);
      check(`${name}: it downloads the plan, the same file the Save button writes`,
        !!got && /^full-credit-ky-\d{4}-\d{2}-\d{2}\.json$/.test(got.suggestedFilename) && !!json && json.app === 'full-credit-ky' && json.version === 1 && same(json.data, before.data),
        got ? `${got.suggestedFilename}\n${JSON.stringify(json).slice(0, 200)}` : 'nothing was downloaded');
      check(`${name}: the numbers then count as saved, and the page says so`, before.dirty === true && after.dirty === false && same(after.data, before.data)
        && /^Saved as full-credit-ky-.+\.json/.test(await page.evaluate(() => document.getElementById('file-status').textContent)), JSON.stringify(after));
    }
    check('Ctrl+S: one press saves one file', page._finished.length === 0 && edited.data.salary === 61000, `downloads left over: ${page._finished.length}`);
    await page.evaluate(() => document.activeElement.blur());
    await page.press('s');
    await page.press('Shift+Control+s');
    await settle(page);
    check('Ctrl+S: a plain S, or Ctrl+Shift+S, does not save', page._finished.length === 0, `downloads: ${page._finished.length}`);
    await page.click('.foot [data-open="dlg-about"]');
    const about = await page.evaluate(() => [...document.querySelectorAll('#dlg-about .dlg__body p')].map((p) => p.textContent.trim()));
    check('about: it says how the math and the page are checked, and no longer speaks of hand-worked cases',
      about.includes('The math runs through more than 100 automated checks against the published TRS and Social Security rules, and the page through more than 300 browser checks.')
      && !about.some((p) => /hand-worked/.test(p)), about.slice(0, 3).join('\n'));
    // The MIT text in About is set to wrap at the dialog's width. Its words must still be the license, word for word.
    const MIT = 'MIT License Copyright (c) 2026 Noah Emery and Noah Crider Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.';
    const license = await page.evaluate(() => { const pre = document.querySelector('#dlg-about pre'); return { text: pre.textContent.replace(/\s+/g, ' ').trim(), paragraphs: pre.textContent.trim().split(/\n\s*\n/).length, spill: pre.scrollWidth - pre.clientWidth }; });
    check('about: the MIT License text is there word for word, in five paragraphs that wrap inside their box',
      license.text === MIT && license.paragraphs === 5 && license.spill <= 0 && fs.readFileSync(PAGE_FILE, 'utf8').startsWith('<!-- Copyright (c) 2026 Noah Emery and Noah Crider. Released under the MIT License. -->'),
      JSON.stringify({ ...license, text: license.text.slice(0, 120) }));
    // The name people read is "Full Credit". The file names and the saved file's app id keep "full-credit-ky".
    const named = await page.evaluate(() => {
      const copy = document.body.cloneNode(true);
      copy.querySelectorAll('script, style').forEach((n) => n.remove());
      return { tab: document.title, label: document.getElementById('book-name').textContent, about: document.getElementById('dlg-about-title').textContent,
        aboutText: document.querySelector('#dlg-about .dlg__body p').textContent.slice(0, 30), old: (copy.textContent.match(/.{0,40}Full Credit KY.{0,40}/) || [''])[0] };
    });
    // In the file itself the old name is left only in code comments, which end it with a colon.
    const oldInFile = (fs.readFileSync(PAGE_FILE, 'utf8').match(/.{0,40}Full Credit KY(?!:).{0,40}/) || [''])[0];
    check('name: people read "Full Credit" on the label, in About, in the messages and in the browser tab',
      named.tab === 'Full Credit: Kentucky Teacher Pension Planner' && named.label === 'Full Credit' && named.about === 'About Full Credit'
      && named.aboutText.startsWith('Full Credit is a planning page') && named.old === '' && oldInFile === '', `${JSON.stringify(named)}\nin the file: "${oldInFile}"`);
    check('Ctrl+S: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('Ctrl+S: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 17. The Stay and Leave cards on the first page
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    // Each card as a teacher reads it: its title, its lines in order, and whether its Example tag shows.
    const cards = (p = page) => p.evaluate(() => {
      const shown = (n) => !!n && n.getClientRects().length > 0, flat = (n) => n.textContent.replace(/\s+/g, ' ').trim();
      const card = (id) => { const c = document.getElementById(id), r = c.getBoundingClientRect(); return { title: flat(c.querySelector('h2')), lines: [...c.querySelectorAll('p')].map(flat), tag: shown(c.querySelector('[data-example-tag]')), top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right) }; };
      const host = document.getElementById('paths'), num = document.getElementById('hero-num').getBoundingClientRect(), pick = document.querySelector('.pick'), box = host.getBoundingClientRect();
      return { shown: shown(host), stay: card('path-stay'), leave: card('path-leave'), link: flat(host.querySelector('.paths__go')), linkShown: shown(host.querySelector('.paths__go button')),
        underNumber: shown(host) && box.top >= num.bottom, underRuler: shown(pick) && box.top >= document.getElementById('ruler-tab').getBoundingClientRect().bottom + 4, inBook: !!document.querySelector('.book .page #paths') };
    });
    const loadPlan = async (name, data, isExample = false) => {
      const file = path.join(tmp, name + '.json');
      fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample, data }, null, 2));
      await openFile(page, file);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await settle(page);
      return workOut(data);
    };
    const flatLead = (text) => text.replace(/\s+/g, ' ');
    // Step 2's heads-up for Plan B, which the one-more-year line on the Leave card must agree with.
    const headsUpB = async () => {
      await page.click('.stepbtn[data-step="2"]');
      await settle(page);
      const on = await page.evaluate(() => [...document.querySelectorAll('#s2-lead .caution__title')].some((n) => /If You Leave/.test(n.textContent)));
      await page.click('.stepbtn[data-step="1"]');
      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      return on;
    };

    // The example, against calc.js run here.
    const w = workOut(EXAMPLE), eg = await cards();
    check('cards, the example: two cards sit side by side under the ruler and its age tab, on the first page of the book',
      eg.shown && eg.underNumber && eg.underRuler && eg.inBook && eg.stay.top === eg.leave.top && eg.stay.right < eg.leave.left, JSON.stringify(eg));
    check('cards, the example: the Stay card gives its income at 67, the age both plans have every check running, says "The pension and savings have been paying since 55.", then the pension at 67 and what it starts at',
      eg.stay.title === 'Stay Until 55' && same(eg.stay.lines, cardWant(w, 'A')) && sharedAge(w) === 67 && w.A.allAge === 55
      && same(eg.stay.lines, ['$3,158 a month at 67', 'The pension and savings have been paying since 55.', 'Pension $2,971 a month by then, in today’s dollars.', 'The pension starts at $3,342 a month at 55.']), JSON.stringify(eg.stay));
    const next = TG.pensionAt(w.s, w.B.sepAge + 1);
    check('cards, the example: the Leave card gives its income at the same age, 67, says "The pension has been paying since 60, the rest from 67.", then the pension as it is worth at that age and what it starts at',
      eg.leave.title === `Leave At ${w.B.sepAge}` && w.B.sepAge === new Date().getFullYear() - EXAMPLE.birthYear + 3 && same(eg.leave.lines.slice(0, 4), cardWant(w, 'B'))
      && same(eg.leave.lines.slice(0, 4), ['$3,026 a month at 67', 'The pension has been paying since 60, the rest from 67.', 'Pension $328 a month by then, in today’s dollars, plus Social Security from your new work.', 'The pension starts at $351 a month at 60.'])
      && w.B.drawAge < w.B.allAge && w.B.primary.pension < w.B.pensionMonthly && w.B.hasNext && w.B.ss.monthly > 0, JSON.stringify(eg.leave));
    check('cards, the example: both amounts are at one age, so they can be set side by side', /a month at 67$/.test(eg.stay.lines[0]) && /a month at 67$/.test(eg.leave.lines[0])
      && eg.stay.lines[0] === `${usd(w.A.at(67).total)} a month at 67` && eg.leave.lines[0] === `${usd(w.B.at(67).total)} a month at 67`, JSON.stringify([eg.stay.lines[0], eg.leave.lines[0]]));
    check('cards, the example: one more year crosses a milestone, so the Leave card says what staying a year longer makes the pension, as Step 2\'s heads-up does',
      eg.leave.lines.length === 5 && eg.leave.lines[4] === `Staying to ${w.B.sepAge + 1} makes the pension ${usd(next.monthly)}.` && next.monthly > w.B.pensionMonthly && (await headsUpB()), JSON.stringify(eg.leave));
    // Step 2's lead says the same two totals in one sentence, both at 67, then when each path starts paying.
    const lead2 = flatLead(await stepText(page, 2));
    const leadOnly = () => page.evaluate(() => document.querySelector('#s2-lead .result').textContent.replace(/\s+/g, ' ').trim());
    const wantLead = leadWant(w), leadSeen = await leadOnly();
    check('step 2 lead, the example: both totals at 67 in one sentence, then when each path starts paying, and nothing more', leadSeen === wantLead
      && wantLead === 'At 67, staying until 55 brings in about $3,158 a month and leaving at 33 about $3,026. Staying pays from 55. If you leave, you work your new job until 67, the pension starts at 60 and the rest at 67.', leadSeen);
    check('step 2 lead, the example: three short sentences, with no list of parts and no second pension figure', leadSeen.split('. ').length === 3 && !/That is |The pension itself|by then/.test(leadSeen) && (leadSeen.match(/\$/g) || []).length === 2, leadSeen);
    check('step 2 lead, the example: its totals are the ones on the two cards, at the same age', eg.stay.lines[0] === `${usd(w.A.at(67).total)} a month at 67` && eg.leave.lines[0] === `${usd(w.B.at(67).total)} a month at 67`
      && lead2.includes(`At 67, staying until 55 brings in about ${usd(w.A.at(67).total)} a month and leaving at 33 about ${usd(w.B.at(67).total)}.`), JSON.stringify([eg.stay.lines[0], eg.leave.lines[0]]));
    await page.click('.stepbtn[data-step="1"]');
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    check('cards, the example: both carry the Example tag, and the link under them reads "Compare in Step 2"', eg.stay.tag && eg.leave.tag && eg.link === 'Compare in Step 2' && eg.linkShown, JSON.stringify(eg));
    // The Stay card follows the ruler.
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    await page.press('ArrowRight');
    await settle(page);
    const moved = await cards(), w56 = workOut({ ...EXAMPLE, retireAge: 56 });
    check('cards: the Stay card follows the ruler, and the Leave card does not move', moved.stay.title === 'Stay Until 56' && same(moved.stay.lines, cardWant(w56, 'A')) && moved.stay.lines[1] === 'The pension and savings have been paying since 56.'
      && moved.stay.lines[0] !== eg.stay.lines[0] && same(moved.leave.lines, eg.leave.lines), JSON.stringify(moved));
    await page.press('ArrowLeft');
    await settle(page);
    // The link goes to Step 2.
    await page.click('.paths__go button');
    await settle(page);
    check('cards: "Compare in Step 2" opens Step 2', (await snapshot(page)).step === 2 && await page.evaluate(() => document.activeElement.id === 'step-2-title'));
    await page.click('.stepbtn[data-step="1"]');
    await page.evaluate(() => window.scrollTo(0, 0));

    // A year that crosses no milestone: leaving with 11 years. No line on the card, and no heads-up in Step 2.
    const wPlain = await loadPlan('cards-plain', { ...EXAMPLE, leaveIn: 4 }), plain = await cards();
    check('cards, no milestone in the next year: the Leave card has no one-more-year line, and Step 2 has no heads-up for Plan B',
      plain.leave.title === `Leave At ${wPlain.B.sepAge}` && same(plain.leave.lines, cardWant(wPlain, 'B')) && !plain.leave.lines.some((l) => /Staying to/.test(l)) && !(await headsUpB()), JSON.stringify(plain.leave));
    check('cards, a teacher\'s own plan: no Example tag on either card', !plain.stay.tag && !plain.leave.tag, JSON.stringify(plain));

    // Plan B with no pay entered: the pension only, with the line that asks for the new job.
    const wOpen = await loadPlan('cards-open', { ...EXAMPLE, nextPayB: null }), open = await cards();
    check('cards, no new-job pay yet: the Leave card shows the pension only and says so',
      open.leave.title === `Leave At ${wOpen.B.sepAge}` && open.leave.lines[0] === `${usd(wOpen.B.pensionMonthly)} a month from ${wOpen.B.drawAge}` && open.leave.lines[0] === '$351 a month from 60'
      && open.leave.lines[1] === 'Pension only. Add your new job in Step 2 to see the full picture.' && !open.leave.lines.some((l) => /Social Security/.test(l))
      && open.leave.lines[2] === `Staying to ${wOpen.B.sepAge + 1} makes the pension ${usd(next.monthly)}.`
      // With no whole Leave plan there is no second amount to set beside it, so the Stay card keeps its own age.
      && same(open.stay.lines, ['$3,529 a month from 55', 'Pension $3,342 a month.']), JSON.stringify(open));
    // Under 5 years at leaving and no pay yet: no pension to show, and the year that reaches 5 is named.
    const young = { ...EXAMPLE, entryYear: new Date().getFullYear() - 1, service: 1, nextPayB: null }, wYoung = await loadPlan('cards-young', young), early = await cards();
    const vests = TG.pensionAt(wYoung.s, wYoung.B.sepAge + 1);
    check('cards, under 5 years at leaving and no pay yet: no amount, the 5-year rule, and what one more year would make the pension',
      wYoung.B.pension.service === 4 && !wYoung.B.hasPension && same(early.leave.lines, ['A pension starts at 5 years of service credit.', 'Add your new job in Step 2 to see the full picture.', `Staying to ${wYoung.B.sepAge + 1} makes the pension ${usd(vests.monthly)}.`])
      && vests.vested && vests.monthly > 0, JSON.stringify(early.leave));
    // No new work at all (0 entered): the plan is whole, and Social Security is not put down to a new job.
    const wZero = await loadPlan('cards-zero', { ...EXAMPLE, nextPayB: 0 }), zero = await cards();
    check('cards, 0 entered for new work: the Leave card totals the plan and does not speak of a new job',
      same(zero.leave.lines.slice(0, cardWant(wZero, 'B').length), cardWant(wZero, 'B')) && zero.leave.lines[0] === `${usd(wZero.B.at(sharedAge(wZero)).total)} a month at ${sharedAge(wZero)}`
      && zero.leave.lines.includes(`Pension ${usd(wZero.B.pensionMonthly)} a month from ${wZero.B.drawAge}.`) && !/new work|new job/.test(zero.leave.lines.join(' ')), JSON.stringify(zero.leave));
    await stepText(page, 2);
    const leadZero = await leadOnly();
    check('step 2 lead, 0 entered for new work: both totals at 60, savings from the leaving age and the rest at 60, with no Social Security named',
      leadZero === leadWant(wZero) && leadZero.endsWith(`and leaving at ${wZero.B.sepAge} about ${usd(wZero.B.at(sharedAge(wZero)).total)}. Staying pays from 55. If you leave, savings start at ${wZero.B.sepAge} and the rest at ${wZero.B.drawAge}.`)
      && wZero.B.drawAge === sharedAge(wZero) && !/Social Security|That is /.test(leadZero), leadZero);
    check('cards, 0 entered for new work: the pension starts when the total does, so the card gives it once', zero.leave.lines.filter((l) => /^Pension|pension starts/.test(l)).length === 1, JSON.stringify(zero.leave));
    await page.click('.stepbtn[data-step="1"]');
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    // The same shape for other plans: both totals at one age, then when each path starts paying.
    const leads = [];
    for (const [name, change] of [['salary 47,300', { salary: 47300 }], ['salary 58,900, new work 51,700', { salary: 58900, nextPayB: 51700 }], ['salary 71,250, saving 135', { salary: 71250, monthly: 135 }],
      ['new work 30,000', { nextPayB: 30000 }], ['claiming at 62', { claimAge: 62 }], ['no savings', { balance: 0, monthly: 0 }], ['no savings, no new work', { balance: 0, monthly: 0, nextPayB: 0 }], ['cash', { acctChoice: 'cash' }], ['rollover', { acctChoice: 'rollover' }],
      ['leaving now', { leaveIn: 0 }]]) {
      const wp = await loadPlan('sum-plan', { ...EXAMPLE, ...change });
      await stepText(page, 2);
      const text = await leadOnly(), at = sharedAge(wp);
      if (!text.startsWith(leadWant(wp))) leads.push(`${name}: the lead is not "${leadWant(wp)}" but "${text.slice(0, 500)}"`);
      if (!text.includes(`brings in about ${usd(wp.A.at(at).total)} a month and `) || !text.includes(` about ${usd(wp.B.at(at).total)}.`)) leads.push(`${name}: the two totals at ${at} are not in "${text.slice(0, 300)}"`);
      if (/That is |The pension itself|NaN|undefined/.test(text)) leads.push(`${name}: "${text.slice(0, 300)}"`);
    }
    check('step 2 lead: for ten other plans both totals are at one age in one sentence, followed by when each path starts paying', leads.length === 0, leads.join('\n'));
    const wNow = workOut({ ...EXAMPLE, leaveIn: 0 });
    check('step 2 lead: leaving this year reads "leaving now"', leadWant(wNow).startsWith(`At ${sharedAge(wNow)}, staying until 55 brings in about ${usd(wNow.A.at(sharedAge(wNow)).total)} a month and leaving now about `), leadWant(wNow));
    await page.click('.stepbtn[data-step="1"]');
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    // No leaving date: the Stay card stands, and the Leave card says how to fill it.
    const wStay = await loadPlan('cards-stay', { ...EXAMPLE, leaveIn: null, nextPayB: null }), alone = await cards();
    check('cards, no leaving date: the Stay card stands and the Leave card says it is not set yet',
      alone.shown && alone.stay.lines[0] === `${usd(wStay.A.primary.total)} a month from ${wStay.A.allAge}` && alone.leave.title === 'If You Leave'
      && same(alone.leave.lines, ['Not set yet. Add when you might leave teaching in Step 2 to see it beside staying.']), JSON.stringify(alone));
    const oddCards = await oddText(page, 1);
    check('cards: no NaN, undefined or broken amount in any of these', oddCards.length === 0, oddCards.join('\n'));

    // A blank plan: both cards are hidden until Step 1 has its numbers, then they come back.
    await loadPlan('cards-blank', BLANK);
    const none = await cards();
    check('cards, a blank plan: both cards and the link are hidden while Step 1 is missing numbers', !none.shown && !none.linkShown, JSON.stringify(none));
    await loadPlan('cards-partly', { ...BLANK, birthYear: 1990, service: 11, entryMonth: 8, entryYear: 2015 });
    check('cards, four of the five numbers in: still hidden', !(await cards()).shown);
    const wFilled = await loadPlan('cards-filled', { ...BLANK, birthYear: 1990, service: 11, entryMonth: 8, entryYear: 2015, salary: 60000 }), filled = await cards();
    check('cards, Step 1 filled in: the cards appear, with the age the page picked', filled.shown && filled.stay.title === `Stay Until ${wFilled.s.retireAge}`
      && filled.stay.lines[0] === `${usd(wFilled.A.primary.total)} a month from ${wFilled.A.allAge}` && filled.leave.title === 'If You Leave', JSON.stringify(filled));

    // Side by side down to 360 wide, stacked below that, and never wider than the page.
    for (const width of [1366, 390, 360, 359, 320]) {
      const p = await browser.newPage({ width, height: 700, mobile: width < 700 });
      await p.goto(PAGE_URL);
      await p.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      await settle(p);
      const at = await cards(p), fit = await p.evaluate(() => {
        const leaf = document.querySelector('.page').getBoundingClientRect();
        return { sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          inside: [...document.querySelectorAll('.path')].every((c) => c.getBoundingClientRect().left >= leaf.left && c.getBoundingClientRect().right <= leaf.right + 0.5 && c.scrollWidth <= c.clientWidth),
          amountsWhole: [...document.querySelectorAll('.path__big b')].every((b) => b.getClientRects().length === 1) };
      });
      const beside = at.stay.top === at.leave.top && at.stay.right < at.leave.left, stacked = at.leave.top > at.stay.top && at.leave.left === at.stay.left;
      check(`cards at ${width} wide: ${width >= 360 ? 'side by side' : 'stacked'}, inside the page, each amount on one line`, (width >= 360 ? beside : stacked) && fit.inside && fit.amountsWhole && fit.sideways <= 0, JSON.stringify({ ...fit, stay: at.stay, leave: at.leave }));
      await p.close();
    }
    check('cards: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('cards: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 18. Wording from the reviewer's notes
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data, w = workOut(EXAMPLE), source = fs.readFileSync(PAGE_FILE, 'utf8');
    const flat = (text) => text.replace(/\s+/g, ' ');
    // The sentence under each bar in a plan card, top to bottom, Plan A's then Plan B's.
    const sums = async () => { await page.click('.stepbtn[data-step="2"]'); await settle(page); return page.evaluate(() => [...document.querySelectorAll('#s2-plans > section')].map((card) => [...card.querySelectorAll('.cov__sum')].map((n) => n.textContent.replace(/\s+/g, ' ').trim()))); };
    const lastSum = (e, kind) => { const x = e.snaps[e.snaps.length - 1]; return `At ${x.age} this plan brings in ${usd(x.total)} a month. The target is ${usd(e.target)}, which is 80% of the ${usdRound(e.basePay)} ${kind} pay, so ${x.gap >= 0.5 ? usd(x.gap) + ' is left to plan for.' : 'all of it is covered.'}`; };
    const [sumA, sumB] = await sums();
    check('plan cards at 85: Plan A says what comes in, the target, that it is 80% of the teaching pay, and what is left',
      sumA.length === 2 && sumA[1] === lastSum(w.A, 'teaching') && sumA[1] === 'At 85 this plan brings in $2,677 a month. The target is $3,467, which is 80% of the $52,000 teaching pay, so $789 is left to plan for.', sumA.join('\n'));
    check('plan cards at 85: Plan B\'s target is 80% of the new pay, because the new job pays more than teaching did',
      sumB.length === 2 && sumB[1] === lastSum(w.B, 'new') && w.B.nextPay > w.B.pension.payToday && /which is 80% of the \$62,000 new pay, so \$[\d,]+ is left to plan for\.$/.test(sumB[1]), sumB.join('\n'));
    check('plan cards, the earlier age: the same sentence without the reason, and "all of it is covered" when it is',
      sumA[0] === `At 55 this plan brings in ${usd(w.A.snaps[0].total)} a month. The target is ${usd(w.A.target)}, so all of it is covered.`
      && sumB[0] === `At ${w.B.snaps[0].age} this plan brings in ${usd(w.B.snaps[0].total)} a month. The target is ${usd(w.B.target)}, so ${usd(w.B.snaps[0].gap)} is left to plan for.`, [sumA[0], sumB[0]].join('\n'));
    // A new job that pays less than teaching: the target stays a share of the teaching pay.
    const lowFile = path.join(tmp, 'low-pay.json'), low = { ...EXAMPLE, nextPayB: 30000 }, wLow = workOut(low);
    fs.writeFileSync(lowFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: low }, null, 2));
    fs.writeFileSync(path.join(tmp, 'example-own.json'), JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data: EXAMPLE }, null, 2));
    await openFile(page, lowFile);
    await page.waitFor(() => window.fullCreditKY.snapshot().data.nextPayB === 30000, { timeout: 4000 }).catch(() => {});
    const lowB = (await sums())[1];
    check('plan cards at 85, a new job that pays less than teaching: the target is a share of the teaching pay', lowB[lowB.length - 1] === lastSum(wLow.B, 'teaching') && wLow.B.basePay === wLow.B.pension.payToday, lowB.join('\n'));
    // "You want" is gone wherever it meant the target: in every sentence the page can write, and on the page as it stands.
    const texts = [];
    for (const n of [1, 2, 3]) texts.push(flat(await stepText(page, n)));
    const hits = (source.match(/.{0,50}you want.{0,30}/gi) || []).concat(texts.join(' ').match(/.{0,50}you want.{0,30}/gi) || []);
    check('wording: nothing on the page calls the target what "you want"', hits.length === 0, hits.join('\n'));
    check('wording: Step 3 speaks of the target', texts[2].includes('Income Against Your Target') && /At 55, your pension and savings cover all of the \$[\d,]+ a month target\./.test(texts[2]), texts[2].slice(0, 300));
    // ---- Years Of Service Credit: the hint, and the check line worked out from the start date and today's date.
    // School years run July through June, so the last one finished at the end of the most recent June.
    const today = new Date(), lastJune = today.getMonth() >= 6 ? today.getFullYear() : today.getFullYear() - 1;
    const finished = (year, month) => Math.max(0, Math.round((lastJune * 12 + 6 - (year * 12 + month - 1)) / 12));
    const serviceBox = () => page.evaluate(() => {
      const c = document.getElementById('c-service'), box = document.getElementById('f-service');
      return { hint: document.getElementById('h-service').textContent, line: c.textContent, shown: c.getClientRects().length > 0, typed: box.value, described: box.getAttribute('aria-describedby'),
        under: c.getBoundingClientRect().top >= box.getBoundingClientRect().bottom, saved: window.fullCreditKY.snapshot().data.service };
    });
    const setStart = async (month, year) => {
      await page.evaluate((m) => { const s = document.getElementById('f-entryMonth'); s.value = m; s.dispatchEvent(new Event('change', { bubbles: true })); }, month === null ? '' : String(month));
      await settle(page); // the page redraws, and the boxes move, before the next click
      await page.type('#f-entryYear', year === null ? '' : String(year), { clear: true });
      await page.press('Tab');
      await settle(page);
    };
    await openFile(page, path.join(tmp, 'example-own.json'));
    await page.waitFor(() => window.fullCreditKY.snapshot().data.nextPayB === 62000, { timeout: 4000 }).catch(() => {});
    await settle(page);
    await page.click('.stepbtn[data-step="1"]');
    await page.evaluate(() => { document.getElementById('s1-numbers').open = true; });
    await settle(page);
    const eg4 = await serviceBox();
    check('service box: the hint asks for finished school years only', eg4.hint === 'Count only finished school years. If you are partway through this one, leave it out.', eg4.hint);
    check('service box, the example: the check line counts finished school years from the August 2019 start, under the box',
      eg4.line === `From an August 2019 start, that is about ${finished(2019, 8)} finished school years.` && eg4.shown && eg4.under && eg4.described.includes('c-service') && eg4.typed === '7' && eg4.saved === 7, JSON.stringify(eg4));
    // A start three school years back, then one, then this school year: 3, 1 (said in the singular) and 0.
    await setStart(9, lastJune - 3);
    const three = await serviceBox();
    await setStart(8, lastJune - 1);
    const one = await serviceBox();
    await setStart(8, lastJune);
    const none = await serviceBox();
    check('service box: three school years back reads 3, one reads "1 finished school year", and a start this school year reads 0',
      three.line === `From a September ${lastJune - 3} start, that is about 3 finished school years.` && one.line === `From an August ${lastJune - 1} start, that is about 1 finished school year.`
      && none.line === `From an August ${lastJune} start, that is about 0 finished school years.`, [three.line, one.line, none.line].join('\n'));
    check('service box: the check line never changes the number typed', [three, one, none].every((s) => s.typed === '7' && s.saved === 7), JSON.stringify([three.typed, one.typed, none.typed]));
    // "a" or "an" to suit the month.
    const articles = [];
    for (const m of [1, 4, 10, 12]) { await setStart(m, 2015); articles.push((await serviceBox()).line.slice(0, 22)); }
    check('service box: the line says "a January" and "an April", "an October", "a December"', same(articles.map((a) => a.split(' ').slice(0, 3).join(' ')), ['From a January', 'From an April', 'From an October', 'From a December']), articles.join('\n'));
    // Only when the start date is filled: a month with no year, or a year with no month, shows nothing.
    await setStart(null, 2015);
    const noMonth = await serviceBox();
    await setStart(8, null);
    const noYear = await serviceBox();
    await setStart(8, 2019);
    const back = await serviceBox();
    check('service box: the check line shows only when both the start month and the start year are filled',
      noMonth.line === '' && !noMonth.shown && noYear.line === '' && !noYear.shown && back.line === eg4.line && back.shown, JSON.stringify([noMonth, noYear, back].map((s) => s.line)));
    // Leave Teaching In: what 1 means, then where the number typed lands.
    const leaveHint = async () => { await page.click('.stepbtn[data-step="2"]'); await settle(page); return page.evaluate(() => document.getElementById('h-leaveIn').textContent); };
    const hintSet = await leaveHint(), wOwn = workOut(EXAMPLE);
    check('leave teaching in: the hint says what 1 means, then the age and service the number typed gives',
      hintSet === `1 means you leave after finishing this school year. Your number puts you at age ${wOwn.B.sepAge}, with ${wOwn.B.pension.service} years of service credit.`, hintSet);
    await page.evaluate(() => { document.getElementById('s2-numbers').open = true; });
    await page.type('#f-leaveIn', '', { clear: true });
    await page.press('Tab');
    await settle(page);
    const hintBlank = await page.evaluate(() => document.getElementById('h-leaveIn').textContent);
    check('leave teaching in, left blank: the hint still says what 1 means', hintBlank === '1 means you leave after finishing this school year. Leave it blank if you plan to stay. Add a number of years to see what happens if you leave.', hintBlank);
    // The engine agrees with the hint: leaving in 1 year adds exactly one year of service, the school year in progress.
    check('leave teaching in: in calc.js, 1 adds one year of service to the finished years entered', workOut({ ...EXAMPLE, leaveIn: 1 }).B.pension.service === EXAMPLE.service + 1 && workOut({ ...EXAMPLE, leaveIn: 0 }).B.pension.service === EXAMPLE.service);
    // ---- Returning to teaching, from KRS 161.470.
    const STAY = 'Your years stay in TRS while you are away. If you come back to a Kentucky classroom, they still count.';
    const UNDER5 = 'Under 5 years, membership ends after more than 3 straight years away. If you come back without having taken a refund, those years are restored.';
    const REPAY = 'If you come back, you return as a new member. After a year back you can repay the refund with interest to restore these years.';
    const ROLL = 'A rollover also ends your TRS years, the same as cash. If you come back, you return as a new member. After a year back you can repay the amount with interest to restore these years.';
    const KRS = 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56063';
    const account = async (name, data) => {
      const f = path.join(tmp, name + '.json');
      fs.writeFileSync(f, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
      await openFile(page, f);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await page.click('.stepbtn[data-step="2"]');
      await settle(page);
      return page.evaluate(() => {
        const shown = (n) => !!n && n.getClientRects().length > 0, text = (id) => { const n = document.getElementById(id); return shown(n) ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
        const card = (v) => document.querySelector(`input[name="acctChoice"][value="${v}"]`).closest('label');
        return { leaveBack: text('acct-leave-back'), cashBack: text('acct-cash-back'), rollBack: text('acct-rollover-back'), leaveCard: card('leave').textContent.replace(/\s+/g, ' '), cashCard: card('cash').textContent.replace(/\s+/g, ' '),
          rollCard: card('rollover').textContent.replace(/\s+/g, ' '), notes: text('s2-account-notes'), rules: text('s2-rules'), shown: shown(document.getElementById('s2-account')) };
      });
    };
    const vested = await account('return-vested', EXAMPLE);
    check('returning, 5 years or more at leaving: the Leave It In TRS card says the years stay and still count', wOwn.B.pension.service >= 5 && vested.shown && vested.leaveBack === STAY && vested.leaveCard.includes(STAY), JSON.stringify(vested).slice(0, 400));
    check('returning: the Take It As Cash card says you return as a new member and can repay after a year back', vested.cashBack === REPAY && vested.cashCard.includes(REPAY), vested.cashCard);
    check('returning: the Roll It Over card says a rollover ends the years too, the same as cash, and can be repaid after a year back',
      vested.rollBack === ROLL && vested.rollCard.includes(ROLL) && !vested.leaveCard.includes('new member'), vested.rollCard);
    check('returning: What Leaving Changes carries the under-5 rule with the restored years', vested.rules.includes(UNDER5), vested.rules);
    const youngData = { ...EXAMPLE, entryYear: new Date().getFullYear() - 1, service: 1 }, wYoung5 = workOut(youngData), young5 = await account('return-young', youngData);
    check('returning, under 5 years at leaving: the Leave It In TRS card does not promise the years, and the heads-up carries the under-5 rule',
      wYoung5.B.pension.service === 4 && young5.leaveBack === '' && !young5.leaveCard.includes('still count') && young5.notes.includes(UNDER5) && young5.cashBack === REPAY && young5.rollBack === ROLL, JSON.stringify(young5).slice(0, 500));
    const alone = (source.match(/.{0,40}3 straight years away\.(?! If you come back without having taken a refund, those years are restored\.).{0,20}/g) || []);
    check('returning: the under-5 sentence never stands without its second half, anywhere in the file', alone.length === 0 && source.split(UNDER5).length - 1 === 3, alone.join('\n') + ' | whole sentence found ' + (source.split(UNDER5).length - 1) + ' times');
    // Rules And Sources: the three rules, the statute link, and the day they were reviewed.
    await page.click('.foot [data-open="dlg-rules"]');
    const ret = await page.evaluate(() => {
      const h = [...document.querySelectorAll('#dlg-rules h3')].find((n) => n.textContent === 'Returning To Teaching'), list = h && h.nextElementSibling, src = document.getElementById('rules-return-source');
      return { open: document.getElementById('dlg-rules').open, items: list ? [...list.querySelectorAll('li')].map((li) => li.textContent.trim()) : [], source: src ? src.textContent.replace(/\s+/g, ' ').trim() : '',
        href: src && src.querySelector('a') ? src.querySelector('a').getAttribute('href') : '', target: src && src.querySelector('a') ? src.querySelector('a').getAttribute('rel') : '',
        after: h && h.previousElementSibling && h.previousElementSibling.previousElementSibling ? h.previousElementSibling.previousElementSibling.textContent : '',
        inSources: [...document.querySelectorAll('#dlg-rules .srclist a')].map((a) => a.getAttribute('href')) };
    });
    check('rules and sources: Returning To Teaching lists the three rules, after Leaving', ret.open && ret.after === 'Leaving' && same(ret.items, [
      'With 5 years or more, your years stay in TRS while you are away. If you come back to a Kentucky classroom, they still count.', UNDER5,
      'If you take a refund and come back, you return as a new member. After a year back you can repay the refund with interest to restore those years.']), JSON.stringify(ret.items));
    check('rules and sources: the three rules link to KRS 161.470 and say they were reviewed November 18, 2026',
      ret.href === KRS && ret.target === 'noopener noreferrer' && ret.source === 'Source for these three rules: Kentucky Revised Statutes 161.470 (apps.legislature.ky.gov, PDF). Reviewed November 18, 2026.' && ret.inSources.includes(KRS), JSON.stringify(ret));
    await page.click('#dlg-rules [data-close]');
    // The to-do list: only when the plan shown is leaving teaching.
    const TODO = 'Ask TRS which account type applies if you return to teaching later.';
    await account('return-vested', EXAMPLE);
    const todo = async () => { await page.click('.stepbtn[data-step="3"]'); await settle(page); return page.evaluate(() => [...document.querySelectorAll('#s3-todo li')].map((li) => li.textContent.trim())); };
    const todoA = await todo();
    await showPlan(page, 'B');
    const todoB = await todo();
    check('to-do list: with Plan B shown it asks TRS which account type applies on a return, and with Plan A it does not', todoB.includes(TODO) && !todoA.includes(TODO), todoB.join('\n'));
    await showPlan(page, 'A');
    // ---- How This Pension Is Figured, when the pension waits: a row for inflation over the wait, and rows that add up.
    const figured = async (name, data) => {
      const f = path.join(tmp, name + '.json');
      fs.writeFileSync(f, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
      await openFile(page, f);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await page.click('.stepbtn[data-step="1"]');
      await settle(page);
      return page.evaluate(() => [...document.querySelectorAll('#s1-formula .facts > div')].map((d) => [...d.children].map((c) => c.textContent.trim())));
    };
    const dollars = (text) => Number((text.match(/\$([\d,]+)/) || ['', 'NaN'])[1].replace(/,/g, ''));
    const waitData = { ...EXAMPLE, retireAge: 40 }, wWait = workOut(waitData), pw = TG.pensionAt(wWait.s, 40), rowsWait = await figured('figured-wait', waitData);
    const inflRow = rowsWait.find((r) => /^Inflation over/.test(r[0])) || [], pensionRow = rowsWait.find((r) => r[0] === 'Pension') || [], fasRow = rowsWait.find((r) => r[0] === 'Final average salary') || [];
    const beforeWait = Math.round(pw.fasToday * pw.pct), lessWait = beforeWait - Math.round(pw.annual);
    check('how this pension is figured, a pension that waits: a row says what inflation takes over the years of waiting',
      pw.deferred && inflRow[0] === `Inflation over ${pw.drawAge - 40} years of waiting` && inflRow[1] === `\u2212${usd(lessWait)} a year` && rowsWait.indexOf(inflRow) === rowsWait.indexOf(pensionRow) - 1, JSON.stringify(rowsWait));
    check('how this pension is figured, a pension that waits: service times the multiplier times the salary, less that row, is the pension shown, to the dollar',
      dollars(pensionRow[1]) === Math.round(pw.annual) && beforeWait - dollars(inflRow[1]) === dollars(pensionRow[1]) && Math.abs(pw.service * pw.rate * dollars(fasRow[1]) - beforeWait) <= 1
      && inflRow[2] === `${Math.round(pw.pct * 1000) / 10}% of ${fasRow[1]} is ${usd(beforeWait)} a year. Less this, the pension is ${pensionRow[1]} in today\u2019s dollars.`
      && Math.abs(lessWait - pw.annual * (Math.pow(1.025, pw.drawAge - 40) - 1)) <= 1, JSON.stringify({ inflRow, pensionRow, fasRow, beforeWait, lessWait }));
    const oddWait = await oddText(page, 1);
    check('how this pension is figured, a pension that waits: the minus sign does not read as a broken amount', oddWait.length === 0, oddWait.join(' | '));
    const rowsNow = await figured('figured-now', EXAMPLE);
    check('how this pension is figured, a pension that starts right away: no inflation row', !workOut(EXAMPLE).A.pension.deferred && !rowsNow.some((r) => /^Inflation over/.test(r[0])) && rowsNow.some((r) => r[0] === 'Pension'), JSON.stringify(rowsNow.map((r) => r[0])));
    // ---- The Leave Teaching name. "Leave Early" and "Leave Teaching Early" are gone from every label, on screen and in print, and "leave early" from every sentence.
    await figured('named', EXAMPLE);
    await page.click('.stepbtn[data-step="2"]');
    await settle(page);
    const names2 = await page.evaluate(() => ({ legend: [...document.querySelectorAll('#s2-form legend')].map((n) => n.textContent)[0], card: document.querySelector('#s2-plans > section:nth-child(2) .plan__name').textContent,
      ss: [...document.querySelectorAll('#s2-ss .ssblock h4')].map((n) => n.textContent) }));
    await showPlan(page, 'B');
    const names3 = await page.evaluate(() => ({ radio: document.querySelector('input[name="plan-step3"][value="B"]').closest('label').textContent, print: document.getElementById('strip-plan').textContent }));
    await showPlan(page, 'A');
    const oldNames = source.match(/.{0,30}(Leave Early|Leave Teaching Early|leave early|leaving early).{0,20}/g) || []; // and "leave early" in a sentence
    check('plan B: it is named "Leave Teaching" in Step 2, the Social Security card and the printed summary, and its button reads "Leave"',
      names2.legend === 'Leave Teaching' && names2.card === 'Leave Teaching' && same(names2.ss, ['Stay Teaching', 'Leave Teaching']) && names3.radio === 'Leave'
      && names3.print === 'Leave Teaching' && oldNames.length === 0, JSON.stringify({ names2, names3, oldNames }));
    // With no leaving date, the card that waits for one carries the same name.
    await figured('named-none', { ...EXAMPLE, leaveIn: null, nextPayB: null });
    await page.click('.stepbtn[data-step="2"]');
    await settle(page);
    const unset = await page.evaluate(() => { const c = document.querySelector('#s2-plans > section:nth-child(2)'); return [c.querySelector('.plan__name').textContent, c.querySelector('h4').textContent]; });
    check('plan B, not set yet: the waiting card is named the same way', same(unset, ['Leave Teaching', 'Not Set Yet']), unset.join(' / '));
    // The names still fit their buttons on the narrowest phone.
    const slim = await browser.newPage({ width: 320, height: 640, mobile: true });
    await slim.goto(PAGE_URL);
    await slim.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
    await slim.click('.stepbtn[data-step="3"]');
    await slim.evaluate(() => { document.getElementById('s3-numbers').open = true; });
    await settle(slim);
    const fit9 = await slim.evaluate(() => { const seg = document.querySelector('#s3-form .seg'), form = document.getElementById('s3-form').getBoundingClientRect();
      return { room: Math.round(form.right - seg.getBoundingClientRect().right), oneLine: [...seg.querySelectorAll('span')].every((s) => s.getClientRects().length === 1), sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
    check('plan B at 320 wide: "Stay" and "Leave" fit their box in Step 3, each on one line', fit9.room >= 0 && fit9.oneLine && fit9.sideways <= 0, JSON.stringify(fit9));
    await slim.close();
    check('wording: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('wording: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 19. What ends the example, and what does not
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const look = (p = page) => p.evaluate(() => {
      const shown = (n) => !!n && n.getClientRects().length > 0, snap = window.fullCreditKY.snapshot();
      return { isExample: snap.isExample, dirty: snap.dirty, retireAge: snap.data.retireAge, plan: snap.data.plan, banner: shown(document.getElementById('example-banner')),
        tags: [...document.querySelectorAll('[data-example-tag]')].filter(shown).length, cardTags: [...document.querySelectorAll('#paths [data-example-tag]')].filter(shown).length,
        status: document.getElementById('file-status').textContent };
    });
    const start = await look();
    check('example state: the page opens on the example, with its line and its tags', start.isExample && !start.dirty && start.banner && start.cardTags === 2 && start.tags >= 4, JSON.stringify(start));
    // The ruler by keys and by a press of the mouse, the age buttons on the chart, and the plan buttons: none is typing.
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    await page.press('ArrowRight');
    await page.press('ArrowRight');
    await settle(page);
    const keyed = await look();
    await page.click('#ruler-age');
    await settle(page);
    const pressed = await look();
    check('example state: moving the ruler, by keys or with the mouse, leaves the example an example',
      keyed.retireAge === 57 && keyed.isExample && keyed.banner && keyed.cardTags === 2 && pressed.retireAge !== 57 && pressed.isExample && pressed.banner && pressed.cardTags === 2 && pressed.status === '', JSON.stringify([keyed, pressed]));
    await page.click('#age-down');
    await settle(page);
    const stepped = await look();
    await showPlan(page, 'B');
    const planned = await look();
    await showPlan(page, 'A');
    check('example state: the age buttons on the chart and the plan buttons leave it an example too', stepped.retireAge === pressed.retireAge - 1 && stepped.isExample && planned.plan === 'B' && planned.isExample && planned.banner, JSON.stringify([stepped, planned]));
    // Putting back the number that is already there changes nothing, so the example stays. (Typed key by key, 52000
    // passes through 5,200 on the way, which is a change, so this sets the box in one step, as a paste does.)
    await page.evaluate(() => { document.getElementById('s1-numbers').open = true; });
    await page.evaluate(() => { const n = document.getElementById('f-salary'); n.value = '52,000'; n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); });
    await settle(page);
    check('example state: the same number put back leaves it an example', (await look()).isExample && (await snapshot(page)).data.salary === 52000);
    // Typing a new number ends the example: the line, the buttons and every tag go, and the page says the numbers are the teacher's.
    await typeSalary(page, '61000');
    const typed = await look();
    check('example state: typing a new salary makes the plan the teacher\'s own', !typed.isExample && typed.dirty && !typed.banner && typed.tags === 0 && typed.cardTags === 0
      && typed.status === 'These numbers are now yours. Save keeps them in a file.', JSON.stringify(typed));
    const savedOwn = await saveAndRead(page);
    check('example state: Save then writes them as the teacher\'s own numbers', !!savedOwn.json && savedOwn.json.isExample === false && savedOwn.json.data.salary === 61000, savedOwn.text.slice(0, 200));

    // Every box in every Your Numbers panel. Each starts from the example again, takes one new value, and must end it.
    const exampleFile = path.join(tmp, 'example-again.json');
    fs.writeFileSync(exampleFile, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: true, data: EXAMPLE }, null, 2));
    const fresh = { birthYear: 1995, service: 8, entryMonth: 9, entryYear: 2018, salary: 53000, raisePct: 3, inflPct: 3, leaveIn: 4, nextPayB: 63000, workUntilB: 66, nextPayA: 1000, workUntilA: 66,
      pastYears: 5, pastPay: 9500, sidePay: 100, claimAge: 66, spousePIA: 100, acctBal: 100, suppBal: 100, fedBracket: 22, targetPct: 75, balance: 4100, monthly: 110, returnPct: 5, drawPct: 5 };
    const boxes = await page.evaluate(() => [...document.querySelectorAll('details.numbers input[type="text"], details.numbers select')].map((n) => n.id.replace(/^f-/, '')));
    const stuck = [];
    for (const key of boxes) {
      await openFile(page, exampleFile);
      const back = await page.waitFor((want) => { const s = window.fullCreditKY.snapshot(); return s.isExample && JSON.stringify(s.data) === want; }, { timeout: 4000 }, JSON.stringify(EXAMPLE)).catch(() => false);
      if (!back || !(key in fresh)) { stuck.push(`${key}: ${back ? 'no new value in this check' : 'the example did not come back'}`); continue; }
      await page.evaluate((k, v) => { const n = document.getElementById('f-' + k); n.value = String(v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); }, key, fresh[key]);
      await settle(page);
      const s = await snapshot(page);
      if (s.isExample || s.data[key] !== fresh[key]) stuck.push(`${key}: example flag ${s.isExample}, value ${s.data[key]}`);
    }
    check(`example state: a new value in any of the ${boxes.length} Your Numbers boxes ends the example`, boxes.length === Object.keys(fresh).length && stuck.length === 0, stuck.join('\n') || boxes.join(' '));
    // A file saved from the example opens as the example again, and typing in Step 2's or Step 3's panel ends it there too.
    for (const [step, id, text] of [[2, 'f-nextPayB', '64000'], [3, 'f-monthly', '150']]) {
      await openFile(page, exampleFile);
      await page.waitFor(() => window.fullCreditKY.snapshot().isExample, { timeout: 4000 }).catch(() => {});
      await page.click(`.stepbtn[data-step="${step}"]`);
      await settle(page);
      await page.evaluate((n) => { document.getElementById('s' + n + '-numbers').open = true; }, step);
      const before = await look();
      await page.type('#' + id, text, { clear: true });
      await page.press('Tab');
      await settle(page);
      const after = await look();
      check(`example state: typing in Step ${step}'s Your Numbers ends the example`, before.isExample && before.banner && !after.isExample && !after.banner && after.tags === 0, JSON.stringify([before, after]));
    }
    check('example state: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('example state: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 20. The same-age comparison at the top of Step 2
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const loadPlan = async (name, data, isExample = false) => {
      const file = path.join(tmp, name + '.json');
      fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample, data }, null, 2));
      await openFile(page, file);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await settle(page);
    };
    // Type an age into the Stop Working At box and leave the box, the way a person would.
    const typeStop = async (text) => { await page.type('#f-stopAt', text, { clear: true }); await page.press('Tab'); await settle(page); };
    // Everything else on the page that a what-if must leave alone.
    const around = () => page.evaluate(() => {
      const flat = (id) => document.getElementById(id).innerText.replace(/\s+/g, ' ').trim();
      return { snap: window.fullCreditKY.snapshot(), ruler: document.getElementById('ruler-age').value, hero: flat('hero'), paths: flat('paths'), strip: flat('strip'), lead: flat('s2-lead'),
        plans: flat('s2-plans'), planTable: flat('c3-table'), save: flat('btn-save'), banner: !document.getElementById('example-banner').hidden, status: flat('file-status') };
    });
    await page.click('.stepbtn[data-step="2"]');
    await settle(page);

    // -- The example: the box starts at the break-even age.
    const be = breakEven(EXAMPLE), eg = await evenRead(page);
    check('same-age: the comparison is at the top of Step 2, above the plan cards, with its title',
      eg.shown && eg.inStep2 && eg.abovePlans && !eg.need && eg.title === 'Stay Or Leave, Stopping Work At The Same Age', JSON.stringify({ shown: eg.shown, inStep2: eg.inStep2, abovePlans: eg.abovePlans, need: eg.need, title: eg.title }));
    // The measure is each path's total from the stop age through 85. For the example the lead switches twice: to
    // leaving at 37, once the new job has earned Social Security, and back to staying at 48, after three stop ages
    // (45 to 47) where the two totals are within 5%. The ruler is at 55, so the switch at 48 is the nearer and the
    // box starts at 47.
    check('same-age: for the example the box starts at 47, the age just before the lead switch nearest the ruler',
      eg.box === '47' && be.age === 47 && same(be.switches, [37, 48]) && be.ruler === 55 && !eg.back,
      `box "${eg.box}", calc.js says switches at ${be.switches.join(', ')} and a start at ${be.age} with the ruler at ${be.ruler}; link "${eg.back}"`);
    check('same-age: calc.js has four ranges for the example: staying 34 to 36, leaving 37 to 44, about the same 45 to 47, staying from 48',
      same(be.ranges, [{ side: 'stay', from: 34, to: 36 }, { side: 'leave', from: 37, to: 44 }, { side: 'same', from: 45, to: 47 }, { side: 'stay', from: 48, to: 70 }]) && be.min === 34, JSON.stringify(be.ranges));
    const egWhere = 'Staying brings in more at stop ages 34 to 36. From 37, leaving brings in more. From 45, the two are about the same. From 48, staying brings in more.';
    // The headline is two lines: the totals through 85, then the pay until the stop age, never added together.
    // Stopping at 47, 14 years of teaching at $52,000 beside 14 years of the new job at $62,000.
    check('same-age: the headline for the age in the box says the two paths bring in about the same through 85, and on a second line that leaving pays more until then',
      eg.say === 'After work stops at 47, the two paths bring in about the same through age 85. Until then, leaving pays about $140,000 more in paychecks.' && eg.say === evenHeadline(be, 47), `"${eg.say}"`);
    check('same-age: the smaller line says where the lead changes, every range in age order', eg.where === egWhere && eg.where === evenWhere(be), `"${eg.where}"`);
    {
      const evenText = await page.evaluate(() => document.getElementById('s2-even').textContent.replace(/\s+/g, ' '));
      const sameNote = await page.evaluate(() => { const n = document.getElementById('even-same'); return { shown: n.getClientRects().length > 0, text: n.textContent, count: (document.getElementById('s2-even').textContent.match(/About the same means within 5%\./g) || []).length }; });
      check('same-age: where the comparison says "about the same", one line says "About the same means within 5%."', sameNote.shown && sameNote.text === 'About the same means within 5%.' && sameNote.count === 1, JSON.stringify(sameNote));
      check('same-age: the comparison says which path "brings in more", never that one "is ahead" or "moves ahead"', !/\bahead\b/i.test(evenText) && /From 37, leaving brings in more\./.test(evenText), evenText.slice(0, 400));
    }
    check('same-age: a third line says the totals stop at 85', eg.only === ONLY, `"${eg.only}"`);
    // "About the same" is within 5% of the larger total. For the example 45, 46 and 47 are, and 44 and 48 are just outside.
    const share = (b, a) => { const [x, y] = b.at(a).totals; return Math.abs(x - y) / Math.max(x, y); };
    check('same-age: about the same means within 5% of the larger total: 45 to 47 are, 44 and 48 are not',
      [45, 46, 47].every((a) => be.at(a).side === 'same' && share(be, a) <= 0.05) && be.at(44).side === 'leave' && share(be, 44) > 0.05 && be.at(48).side === 'stay' && share(be, 48) > 0.05,
      JSON.stringify([44, 45, 46, 47, 48].map((a) => [a, ...be.at(a).totals])));
    // The total row: the sum of the yearly figures from the stop age through 85, for each path. Worked out here
    // year by year from calc.js, apart from the helper the other checks use.
    const sumYears = (e, age) => { let n = 0; for (let a = age; a <= 85; a++) n += 12 * e.at(a).total; return n; };
    const totalWant = (b, age) => [usdRound(sumYears(b.at(age).stay, age)), usdRound(sumYears(b.at(age).leave, age))];
    const egTotal = totalRow(eg);
    check('same-age: the total row for the example equals the sum of the yearly figures from 47 through 85: $500,100 beside $481,400',
      egTotal.label === 'Total from 47 through 85' && same(egTotal.cells.map((c) => c.amt), totalWant(be, 47)) && egTotal.cells[0].amt === '$500,100' && egTotal.cells[1].amt === '$481,400'
      && yearly(be.at(47).stay, 47).length === 39, JSON.stringify(egTotal));
    // The whole table is inside a closed disclosure, below the boxes.
    check('same-age: the table is inside a closed disclosure titled See Every Number, below the two boxes, with its captions and the Table View',
      !eg.all.open && eg.all.summary === 'See Every Number' && !eg.all.gridSeen && eg.all.holdsGrid && eg.all.holdsCaption && eg.all.holdsTableView && eg.all.belowBoxes && eg.all.tall >= 44, JSON.stringify(eg.all));
    await page.click('#even-all > summary');
    await settle(page);
    const opened = await evenRead(page);
    check('same-age: See Every Number opens the table, and changes nothing else in the comparison',
      opened.all.open && opened.all.gridSeen && same({ ...opened, all: 0 }, { ...eg, all: 0 }), JSON.stringify(opened.all));
    check('same-age: one caption line says why the pension reads lower at later ages, with the page\'s own 1.5% and 2.5%',
      eg.why === 'The pension reads lower at later ages because it rises 1.5% a year while prices rise 2.5% a year, the Yearly Inflation in Your Numbers.' && eg.why === evenWhy(be, 47) && EXAMPLE.inflPct === 2.5 && TG.RULES.cola === 0.015, `"${eg.why}"`);
    const egDiffs47 = evenDiffs(eg, be, 47);
    check('same-age: every cell for the example at 47 matches calc.js run for that stop age', egDiffs47.length === 0, egDiffs47.join('\n'));
    check('same-age: the box takes ages from 34, the year after Plan B leaves, to 70, and says so',
      eg.min === String(be.w.B.sepAge + 1) && eg.min === '34' && eg.max === '70' && eg.hint === 'Opens on 47, the last stop age where the two are about the same. Any age from 34 to 70.' && eg.hint === startHint(be), JSON.stringify({ min: eg.min, max: eg.max, hint: eg.hint }));

    // -- Stopping at 49: staying brings in more through 85, and the table sets the two paths side by side at 67, when the
    // pension has started on both and Social Security has started if you leave.
    await typeStop('49');
    const at49 = await evenRead(page), egShared = sharedRow(at49), tot49 = totalRow(at49);
    check('same-age: stopping at 49 the headline gives the difference between the two totals in the table: $566,200 beside $507,400 is about $58,800 more for staying',
      at49.say === 'After work stops at 49, staying brings in about $58,800 more through age 85. Until then, leaving pays about $160,000 more in paychecks.' && at49.say === evenHeadline(be, 49) && same(tot49.cells.map((c) => c.amt), ['$566,200', '$507,400'])
      && same(tot49.cells.map((c) => c.amt), totalWant(be, 49)) && dollars(tot49.cells[0].amt) - dollars(tot49.cells[1].amt) === be.at(49).diff && be.at(49).diff === 58800
      && at49.where === egWhere && at49.back === 'Back to break-even' && at49.live === 'Social Security starts at 67. ' + at49.say, JSON.stringify({ say: at49.say, total: tot49, live: at49.live }));
    check('same-age: the columns are Stay Teaching and Leave For New Work, each with its path, and the eight rows are in order',
      same(at49.cols, [{ name: 'Stay Teaching', how: 'Teach until 49' }, { name: 'Leave For New Work', how: 'Teach until 33, then new work until 49' }])
      && same(at49.rows.map((r) => r.label), ['Your working years', 'Pay until then', 'Each month from 49 until the pension starts at 60', 'Each month from 60 until Social Security starts at 67',
        'Each month at 67, when Social Security starts', 'Each month at 85', 'Total from 49 through 85', 'Target (80% of pay)'])
      && same(at49.rows.map((r) => r.shared), [false, false, false, false, true, false, false, false]) && same(at49.rows.map((r) => r.gap), [false, false, true, true, false, false, false, false])
      && same(at49.rows.map((r) => r.key), [false, false, false, false, false, false, true, false]), JSON.stringify([at49.cols, at49.rows.map((r) => r.label)]));
    // One age for both columns: 67, with the reason in the label.
    check('same-age: stopping at 49, both columns are shown at 67, when Social Security starts: $1,845 beside $2,002',
      egShared.label === 'Each month at 67, when Social Security starts' && egShared.cells[0].amt === '$1,845' && egShared.cells[1].amt === '$2,002'
      && same(egShared.cells[0].parts, ['Pension $1,713', 'Savings $132']) && same(egShared.cells[1].parts, ['Pension $328', 'Social Security $1,543', 'Savings $131'])
      && egShared.cells[0].amt === usd(be.at(49).stay.at(67).total) && egShared.cells[1].amt === usd(be.at(49).leave.at(67).total) && be.at(49).sameAge === 67, JSON.stringify(egShared));
    check('same-age: under the parts, each column says when each check began', egShared.cells[0].since === 'Pension since 60.' && egShared.cells[1].since === 'Pension since 60, Social Security since 67.',
      JSON.stringify(egShared.cells.map((c) => c.since)));
    // The years before: one row for each step, from the age it starts until the next check begins.
    check('same-age: the years before are two rows at 49: savings only from 49, then the pension from 60',
      at49.rows[2].cells[0].amt === '$131' && at49.rows[2].cells[1].amt === '$131' && same(at49.rows[2].cells[0].parts, ['Savings $131']) && same(at49.rows[2].cells[1].parts, ['Savings $131'])
      && at49.rows[3].cells[0].amt === '$1,966' && same(at49.rows[3].cells[0].parts, ['Pension $1,835', 'Savings $131']) && at49.rows[3].cells[1].amt === '$483' && same(at49.rows[3].cells[1].parts, ['Pension $351', 'Savings $132'])
      && at49.rows[3].cells[0].amt === usd(be.at(49).stay.at(60).total) && at49.rows[3].cells[1].amt === usd(be.at(49).leave.at(60).total), JSON.stringify(at49.rows.slice(2, 4)));
    check('same-age: when both columns show the same savings-only amount, a line under the label says so',
      at49.rows[2].both === 'The same on both paths. Only savings pay until the pension starts at 60.' && at49.rows[3].both === '' && egShared.both === '', JSON.stringify(at49.rows.map((r) => r.both)));
    check('same-age: at 49 the table reads 26 teaching beside 10 teaching + 16 new job, with the pay and the two targets',
      at49.rows[0].cells[0].text === '26 teaching' && at49.rows[0].cells[1].text === '10 teaching + 16 new job' && at49.rows[1].cells[0].text === '$52,000 a year' && at49.rows[1].cells[1].text === '$52,000 a year, then $62,000 a year'
      && at49.rows[7].cells[0].amt === '$3,467' && at49.rows[7].cells[1].amt === '$4,133', JSON.stringify(at49.rows.map((r) => r.cells.map((c) => c.text || c.amt))));
    const egDiffs = evenDiffs(at49, be, 49);
    check('same-age: every cell at 49 matches calc.js run for that stop age', egDiffs.length === 0, egDiffs.join('\n'));
    // A total and its parts: the parts are the amounts at that same age, and they add up to the total.
    const sums = (seen) => seen.rows.flatMap((r) => r.cells.filter((c) => c.parts.length).map((c) => ({ row: r.label, total: dollars(c.amt), sum: c.parts.reduce((n, p) => n + dollars(p), 0) }))).filter((c) => c.total !== c.sum);
    const L49 = be.at(49).leave;
    check('same-age: parts add up to their total, and sit at the same age as it (the pension is $351 at 60, $328 at 67 and $275 at 85)',
      sums(at49).length === 0 && sums(eg).length === 0 && egShared.cells[1].parts[0] === `Pension ${usd(L49.at(67).pension)}` && usd(L49.pensionMonthly) === '$351' && at49.rows[3].cells[1].parts[0] === 'Pension $351'
      && at49.rows[5].cells[1].parts[0] === `Pension ${usd(L49.at(85).pension)}` && at49.rows[5].cells[1].parts[0] === 'Pension $275', JSON.stringify([sums(at49), egShared.cells[1].parts, at49.rows[5].cells[1].parts]));
    check('same-age: the caption follows the picker, which starts on the age in Your Numbers',
      at49.cap === 'Today’s dollars. Social Security starts at 67, the age in Your Numbers. The plans below use the ages you set in Your Numbers and Step 2.' && at49.cap === evenCaption(be, 49), at49.cap);

    // -- The two boxes under the sentences: what each path gives at this stop age that the other does not.
    const boxesAt = {};
    for (const stop of ['36', '49', '60']) {
      await typeStop(stop);
      const seen = await evenRead(page);
      boxesAt[stop] = { titles: seen.giveTitles, gives: seen.gives, none: seen.none, say: seen.say, totals: totalRow(seen).cells.map((c) => c.amt), want: givesWant(be, Number(stop)), wrong: boxProblems(seen, Number(stop)), diffs: evenDiffs(seen, be, Number(stop)) };
    }
    check('same-age: the two boxes are named What Staying Gives You and What Leaving Gives You', Object.values(boxesAt).every((x) => same(x.titles, ['What Staying Gives You', 'What Leaving Gives You'])), JSON.stringify(boxesAt['49'].titles));
    // Pay until the stop age is the headline's second line, so it is in neither box.
    check('same-age: at 36 staying gives more each month from 60 and at 85, and the headline says leaving pays more until then',
      same(boxesAt['36'].gives, { stay: ['$228 more a month from 60', '$178 more a month at 85'], leave: [] }) && same(boxesAt['36'].gives, boxesAt['36'].want)
      && boxesAt['36'].say === 'After work stops at 36, staying brings in about $62,900 more through age 85. Until then, leaving pays about $30,000 more in paychecks.' && same(boxesAt['36'].totals, ['$185,900', '$123,000']), JSON.stringify(boxesAt['36']));
    check('same-age: at 49 staying gives more each month from 60 to 67, and leaving gives more from 67 and more at 85',
      same(boxesAt['49'].gives, { stay: ['$1,966 a month from 60 to 67, against $483'], leave: ['$157 more a month from 67', '$381 more a month at 85'] }) && same(boxesAt['49'].gives, boxesAt['49'].want)
      && same(boxesAt['49'].totals, ['$566,200', '$507,400']), JSON.stringify(boxesAt['49']));
    check('same-age: at 60 staying gives more each month from 60 to 67, from 67 and at 85, and the headline says leaving pays more until then',
      same(boxesAt['60'].gives, { stay: ['$4,204 a month from 60 to 67, against $595', '$1,307 more a month from 67', '$762 more a month at 85'], leave: [] }) && same(boxesAt['60'].gives, boxesAt['60'].want)
      && boxesAt['60'].say === 'After work stops at 60, staying brings in about $528,600 more through age 85. Until then, leaving pays about $270,000 more in paychecks.' && same(boxesAt['60'].totals, ['$1,172,000', '$643,400']), JSON.stringify(boxesAt['60']));
    check('same-age: every box line at 36, 49 and 60 is true against the table on the page: its figures are the table\'s, and its path has more by over 5%',
      Object.values(boxesAt).every((x) => x.wrong.length === 0 && x.diffs.length === 0 && x.gives.stay.length + x.gives.leave.length > 0), Object.entries(boxesAt).map(([k, x]) => `${k}: ${x.wrong.concat(x.diffs).join('; ')}`).join('\n'));
    // An item within 5% goes in neither box. At 49 both paths pay $131 a month from 49 to 60, so no line names that stretch.
    const lines49 = boxesAt['49'].gives.stay.concat(boxesAt['49'].gives.leave);
    check('same-age: at 49 the stretch from 49 to 60 pays the same on both paths, so it is in neither box',
      Math.round(be.at(49).stay.at(49).total) === 131 && Math.round(be.at(49).leave.at(49).total) === 131 && !lines49.some((t) => /from 49 to 60/.test(t)) && lines49.length === 3, JSON.stringify(lines49));

    // -- The years before, for other stop ages.
    // Stopping at 55 the stay pension starts at once, so the step at 60 is named as the Leave pension's.
    await typeStop('55');
    const at55 = await evenRead(page);
    check('same-age: stopping at 55, the step at 60 reads "until the Leave pension starts at 60", and staying says "Pension since 55."',
      same(at55.rows.filter((r) => r.gap).map((r) => r.label), ['Each month from 55 until the Leave pension starts at 60', 'Each month from 60 until Social Security starts at 67'])
      && sharedRow(at55).label === 'Each month at 67, when Social Security starts' && sharedRow(at55).cells[0].since === 'Pension since 55.' && at55.rows[2].both === ''
      && at55.rows[2].cells[0].amt === '$3,529' && at55.rows[2].cells[1].amt === '$187' && evenDiffs(at55, be, 55).length === 0, JSON.stringify(at55.rows.map((r) => r.label)) + '\n' + evenDiffs(at55, be, 55).join('\n'));
    // Stopping at 67 every check has started on both paths, so there are no years before to show.
    await typeStop('67');
    const at67 = await evenRead(page);
    check('same-age: stopping at 67 there are no rows for the years before, and the shared row reads "Each month at 67, when work stops"',
      at67.rows.filter((r) => r.gap).length === 0 && at67.rows.length === 6 && sharedRow(at67).label === 'Each month at 67, when work stops' && evenDiffs(at67, be, 67).length === 0,
      JSON.stringify(at67.rows.map((r) => r.label)) + '\n' + evenDiffs(at67, be, 67).join('\n'));
    // Step 2's lead gives the two plans as they are set, both at 67: staying until 55, and leaving at 33 with new work
    // until 67. The comparison shows the same two amounts in its same-age row: in the Stay column when work stops at
    // 55, and in the Leave column when work stops at 67.
    const leadText = await page.evaluate(() => document.querySelector('#s2-lead .result').textContent.replace(/\s+/g, ' ').trim());
    const leadNums = /^At (\d+), staying until (\d+) brings in about (\$[\d,]+) a month and leaving at (\d+) about (\$[\d,]+)\./.exec(leadText) || [];
    check('same-age: the lead\'s totals match the same-age row: staying until 55 is the Stay column at stop age 55, and leaving with work until 67 is the Leave column at stop age 67, both at 67',
      leadNums[1] === '67' && leadNums[2] === '55' && sharedRow(at55).label.startsWith('Each month at 67,') && sharedRow(at55).cells[0].amt === leadNums[3] && leadNums[3] === '$3,158'
      && EXAMPLE.workUntilB === 67 && leadNums[4] === '33' && sharedRow(at67).label.startsWith('Each month at 67,') && sharedRow(at67).cells[1].amt === leadNums[5] && leadNums[5] === '$3,026',
      JSON.stringify({ lead: leadText, at55: sharedRow(at55).cells.map((c) => c.amt), at67: sharedRow(at67).cells.map((c) => c.amt) }));
    // Stopping at 35 the new job has not earned Social Security, so neither path has any. The shared age is 60, and the label gives the real reason.
    await typeStop('35');
    const at35 = await evenRead(page);
    check('same-age: stopping at 35 neither path has Social Security, so the shared row reads "Each month at 60, when the pension starts" and the caption says none is owed',
      be.at(35).stay.ss.monthly === 0 && be.at(35).leave.ss.monthly === 0 && be.at(35).sameAge === 60 && sharedRow(at35).label === 'Each month at 60, when the pension starts'
      && same(sharedRow(at35).cells.map((c) => c.since), ['Pension since 60.', 'Pension since 60.']) && at35.rows.filter((r) => r.gap).length === 1 && at35.rows[2].label === 'Each month from 35 until the pension starts at 60'
      && at35.cap === 'Today’s dollars. No Social Security is owed on either path at this stop age. The plans below use the ages you set in Your Numbers and Step 2.' && evenDiffs(at35, be, 35).length === 0,
      JSON.stringify({ label: sharedRow(at35).label, cap: at35.cap }) + '\n' + evenDiffs(at35, be, 35).join('\n'));
    // -- The range: whole ages from the year after Plan B leaves teaching to 70.
    await typeStop('70');
    const top = await evenRead(page);
    check('same-age: 70 is taken, the table follows it, and One Year Later stops there', top.box === '70' && top.up && !top.down && top.cols[0].how === 'Teach until 70' && evenDiffs(top, be, 70).length === 0,
      JSON.stringify({ box: top.box, up: top.up, how: top.cols[0].how }) + '\n' + evenDiffs(top, be, 70).join('\n'));
    await typeStop('71');
    const over = await evenRead(page);
    check('same-age: 71 is not taken: the box goes back to 70, a line gives the range, and the table has not moved',
      over.box === '70' && over.error === 'Enter a whole number from 34 to 70.' && same(over.rows, top.rows), JSON.stringify({ box: over.box, error: over.error }));
    await typeStop('34');
    const low = await evenRead(page);
    check('same-age: 34 is taken, the line clears, and One Year Earlier stops there', low.box === '34' && low.down && !low.up && low.error === '' && evenDiffs(low, be, 34).length === 0,
      JSON.stringify({ box: low.box, down: low.down, error: low.error }) + '\n' + evenDiffs(low, be, 34).join('\n'));
    await typeStop('33');
    const under = await evenRead(page);
    check('same-age: 33, the age Plan B leaves teaching, is not taken', under.box === '34' && under.error === 'Enter a whole number from 34 to 70.' && same(under.rows, low.rows), JSON.stringify({ box: under.box, error: under.error }));
    // The table follows a whole age as it is typed, so "51.5" passes through 51 and stops there: the half is never taken.
    await typeStop('51.5');
    const half = await evenRead(page);
    check('same-age: a half year is not taken: 51.5 leaves the box and the table on 51, with the line about whole numbers',
      half.box === '51' && half.error === 'Enter a whole number from 34 to 70.' && half.cols[0].how === 'Teach until 51' && evenDiffs(half, be, 51).length === 0, JSON.stringify({ box: half.box, error: half.error, how: half.cols[0].how }));
    await page.click('#stop-up');
    await settle(page);
    const up1 = await evenRead(page);
    await page.click('#stop-down');
    await page.click('#stop-down');
    await settle(page);
    const down1 = await evenRead(page);
    check('same-age: the one-year buttons move the box, the sentence and the table a year at a time',
      up1.box === '52' && up1.cols[0].how === 'Teach until 52' && up1.say === evenHeadline(be, 52) && up1.error === '' && down1.box === '50' && down1.say === evenHeadline(be, 50) && evenDiffs(down1, be, 50).length === 0,
      JSON.stringify({ up: up1.box, down: down1.box, say: down1.say }));

    // -- A what-if: nothing else moves, nothing is marked as changed, and nothing reaches the saved file.
    const be62 = breakEven(EXAMPLE, 62), be70 = breakEven(EXAMPLE, 70);
    await page.reload();
    await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
    await page.click('.stepbtn[data-step="2"]');
    await settle(page);
    const before = await around();
    await typeStop('60');
    const moved = await evenRead(page);
    check('same-age: at 60 the sentence and the table show 60 with a Back to break-even link, and the two lines under the sentence stay as they were',
      moved.box === '60' && moved.back === 'Back to break-even' && moved.say === evenHeadline(be, 60) && moved.where === egWhere && moved.only === ONLY && moved.hint === startHint(be, 60) && moved.hint === 'Break-even is 47, the last stop age where the two are about the same. Any age from 34 to 70.' && evenDiffs(moved, be, 60).length === 0 && sums(moved).length === 0,
      JSON.stringify({ box: moved.box, back: moved.back, say: moved.say }) + '\n' + evenDiffs(moved, be, 60).join('\n'));
    // The second what-if: Social Security at 62 in this table. The typed stop age stays, and everything is worked out again.
    await page.click('#claim-seg label:has(input[value="62"])');
    await settle(page);
    const picked = await evenRead(page), after = await around();
    check('same-age: picking 62 moves the table to Social Security at 62 and works the sentences out again, with the typed stop age kept',
      picked.claim === '62' && picked.box === '60' && picked.say === evenHeadline(be62, 60) && picked.say !== moved.say && picked.where === evenWhere(be62) && picked.where !== egWhere && picked.hint === startHint(be62, 60)
      && evenDiffs(picked, be62, 60).length === 0 && sums(picked).length === 0, JSON.stringify({ claim: picked.claim, box: picked.box, say: picked.say, where: picked.where }) + '\n' + evenDiffs(picked, be62, 60).join('\n'));
    check('same-age: the two what-ifs leave the ruler, the first-page cards, the summary, Step 2\'s lead and the plan cards as they were', same(before, after),
      `before: ${JSON.stringify(before)}\nafter:  ${JSON.stringify(after)}`);
    check('same-age: the what-ifs do not mark the plan as changed or end the example', after.snap.dirty === false && after.snap.isExample === true && after.save === 'Save' && after.banner,
      JSON.stringify({ dirty: after.snap.dirty, isExample: after.snap.isExample, save: after.save }));
    const saved = await saveAndRead(page);
    check('same-age: the saved file holds the same numbers as before, with Social Security still at 67 and nothing for either what-if',
      !!saved.json && same(Object.keys(saved.json), ['app', 'version', 'savedAt', 'isExample', 'data']) && same(saved.json.data, before.snap.data) && same(Object.keys(saved.json.data), Object.keys(BLANK))
      && saved.json.data.claimAge === 67 && !/stop|even|whatIf|claimAt/i.test(Object.keys(saved.json.data).join(' ')), saved.text.slice(0, 400));
    const savedPath = path.join(tmp, 'what-if.json');
    fs.writeFileSync(savedPath, saved.text);
    await openFile(page, savedPath);
    await page.waitFor(() => /^Opened/.test(document.getElementById('file-status').textContent), { timeout: 4000 }).catch(() => {});
    await settle(page);
    const reopened = await evenRead(page);
    check('same-age: opening that file brings the box back to 47 and the picker back to 67, with no link', reopened.box === '47' && reopened.claim === '67' && !reopened.back && evenDiffs(reopened, be, 47).length === 0,
      JSON.stringify({ box: reopened.box, claim: reopened.claim, back: reopened.back }));
    await typeStop('58');
    await page.click('#even-back');
    await settle(page);
    const back = await evenRead(page);
    check('same-age: Back to break-even returns the box to 47, hides itself and leaves the keyboard on the box', back.box === '47' && !back.back && back.focusOnBox && back.say === evenHeadline(be, 47) && evenDiffs(back, be, 47).length === 0,
      JSON.stringify({ box: back.box, back: back.back, focusOnBox: back.focusOnBox }));

    // -- Social Security Starts At: 62, 67 or 70, for this table only.
    check('same-age: the picker is named Social Security Starts At, offers 62, 67 and 70, starts on the 67 in Your Numbers and has its one line',
      back.claimLabel === 'Social Security Starts At' && same(back.claims, ['62', '67', '70']) && back.claim === '67' && back.claim === String(EXAMPLE.claimAge)
      && back.claimHint === '67 pays the full amount. 62 pays less and 70 pays more.', JSON.stringify({ label: back.claimLabel, claims: back.claims, claim: back.claim, hint: back.claimHint }));
    // The picker does not move the stop age. It works everything out again for the age already in the box, here the
    // 47 the page opened on. Only Back to break-even picks a new age.
    const pinned = {};
    for (const [age, b] of [['62', be62], ['70', be70], ['67', be]]) {
      await page.click(`#claim-seg label:has(input[value="${age}"])`);
      await settle(page);
      const seen = await evenRead(page);
      pinned[age] = { box: seen.box, opens: b.age, say: seen.say, sayOk: seen.say === evenHeadline(b, 47), where: seen.where, whereOk: seen.where === evenWhere(b), hint: seen.hint, hintOk: seen.hint === startHint(b, 47), capOk: seen.cap === evenCaption(b, 47),
        totalOk: same(totalRow(seen).cells.map((c) => c.amt), totalWant(b, 47)), diffs: evenDiffs(seen, b, 47), back: seen.back, claimHint: seen.claimHint };
    }
    check('same-age: the picker leaves the stop age alone: the box stays on 47 at 62, 70 and 67, and the sentences and the table are worked out again for 47',
      Object.values(pinned).every((x) => x.box === '47' && x.sayOk && x.whereOk && x.hintOk && x.capOk && x.totalOk && x.diffs.length === 0) && pinned['62'].say !== pinned['67'].say
      && pinned['62'].say === 'After work stops at 47, staying brings in about $57,000 more through age 85. Until then, leaving pays about $140,000 more in paychecks.'
      && pinned['67'].say === 'After work stops at 47, the two paths bring in about the same through age 85. Until then, leaving pays about $140,000 more in paychecks.', JSON.stringify(pinned));
    check('same-age: the age the page would open on still follows the picker (45 at 62, 48 at 70, 47 at 67), so the link back shows at 62 and 70 and not at 67',
      be62.age === 45 && be70.age === 48 && be.age === 47 && pinned['62'].back === 'Back to break-even' && pinned['70'].back === 'Back to break-even' && !pinned['67'].back, JSON.stringify(Object.values(pinned).map((x) => [x.opens, x.back])));
    // While the box is held on 47, the line beside it does not say the page "opens on" another age. It names that age as the break-even.
    check('same-age: with the box held on 47 and Social Security at 62, the line beside it reads "Break-even is 45, ...", and at 67 it reads "Opens on 47, ..." again',
      pinned['62'].hint === 'Break-even is 45, the last stop age where the two are about the same. Any age from 34 to 70.' && pinned['70'].hint === 'Break-even is 48, the last stop age where the two are about the same. Any age from 34 to 70.'
      && pinned['67'].hint === 'Opens on 47, the last stop age where the two are about the same. Any age from 34 to 70.', JSON.stringify(Object.values(pinned).map((x) => x.hint)));
    check('same-age: the smaller line at 62 reads "From 44, the two are about the same. From 46, staying brings in more.", and at 70 "From 46" and "From 49"',
      pinned['62'].where === 'Staying brings in more at stop ages 34 to 36. From 37, leaving brings in more. From 44, the two are about the same. From 46, staying brings in more.'
      && pinned['70'].where === 'Staying brings in more at stop ages 34 to 36. From 37, leaving brings in more. From 46, the two are about the same. From 49, staying brings in more.'
      && pinned['67'].where === egWhere, JSON.stringify([pinned['62'].where, pinned['70'].where]));
    // Back to break-even is the one thing that picks a new age: the opening age for the Social Security age picked.
    const goBack = async (claim) => {
      await page.click(`#claim-seg label:has(input[value="${claim}"])`);
      await settle(page);
      const held = await evenRead(page);
      await page.click('#even-back');
      await settle(page);
      const went = await evenRead(page);
      return { held: held.box, heldBack: held.back, box: went.box, back: went.back, claim: went.claim };
    };
    const back62 = await goBack('62'), back70 = await goBack('70'), back67 = await goBack('67');
    check('same-age: only Back to break-even picks a new age: 45 with Social Security at 62, then 48 at 70, then 47 at 67, with the box held until the link is used',
      same(back62, { held: '47', heldBack: 'Back to break-even', box: '45', back: '', claim: '62' }) && same(back70, { held: '45', heldBack: 'Back to break-even', box: '48', back: '', claim: '70' })
      && same(back67, { held: '48', heldBack: 'Back to break-even', box: '47', back: '', claim: '67' }), JSON.stringify([back62, back70, back67]));
    check('same-age: while the picker is off the age in Your Numbers, the line under it says which age Your Numbers has',
      pinned['62'].claimHint === '67 pays the full amount. 62 pays less and 70 pays more. Your Numbers has 67.' && pinned['67'].claimHint === '67 pays the full amount. 62 pays less and 70 pays more.', JSON.stringify([pinned['62'].claimHint, pinned['67'].claimHint]));
    // The same stop age, 49, at each of the three: the shared row and its label follow the choice.
    await typeStop('49');
    const rowAt = {};
    for (const [age, b] of [['62', be62], ['67', be], ['70', be70]]) {
      await page.click(`#claim-seg label:has(input[value="${age}"])`);
      await settle(page);
      const seen = await evenRead(page), row = sharedRow(seen);
      rowAt[age] = { box: seen.box, label: row.label, stay: row.cells[0].amt, leave: row.cells[1].amt, ss: row.cells[1].parts.find((x) => /^Social Security/.test(x)) || '', since: row.cells[1].since, cap: seen.cap,
        gaps: seen.rows.filter((r) => r.gap).map((r) => r.label), diffs: evenDiffs(seen, b, 49), sums: sums(seen), wantStay: usd(b.at(49).stay.at(b.at(49).sameAge).total), wantLeave: usd(b.at(49).leave.at(b.at(49).sameAge).total),
        say: seen.say, sayOk: seen.say === evenHeadline(b, 49), total: totalRow(seen).cells.map((c) => c.amt), totalOk: same(totalRow(seen).cells.map((c) => c.amt), totalWant(b, 49)) };
    }
    const fullSS = be.at(49).leave.ss.monthly;
    check('same-age: stopping at 49 with Social Security at 62, both columns are shown at 62, and Social Security is 70% of the full amount',
      rowAt['62'].box === '49' && rowAt['62'].label === 'Each month at 62, when Social Security starts' && rowAt['62'].stay === rowAt['62'].wantStay && rowAt['62'].leave === rowAt['62'].wantLeave
      && rowAt['62'].ss === `Social Security ${usd(fullSS * 0.70)}` && rowAt['62'].since === 'Pension since 60, Social Security since 62.' && be62.at(49).sameAge === 62
      && same(rowAt['62'].gaps, ['Each month from 49 until the pension starts at 60', 'Each month from 60 until Social Security starts at 62']) && rowAt['62'].diffs.length === 0 && rowAt['62'].sums.length === 0
      && rowAt['62'].cap === 'Today’s dollars. Social Security starts at 62 here. The plans below use the ages you set in Your Numbers and Step 2, with Social Security at 67.', JSON.stringify(rowAt['62']));
    check('same-age: stopping at 49 with Social Security at 67, both columns are shown at 67: $1,845 beside $2,002, with the full $1,543',
      rowAt['67'].label === 'Each month at 67, when Social Security starts' && rowAt['67'].stay === '$1,845' && rowAt['67'].leave === '$2,002' && rowAt['67'].ss === 'Social Security $1,543' && rowAt['67'].ss === `Social Security ${usd(fullSS)}`
      && rowAt['67'].since === 'Pension since 60, Social Security since 67.' && rowAt['67'].diffs.length === 0 && rowAt['67'].sums.length === 0, JSON.stringify(rowAt['67']));
    check('same-age: stopping at 49 with Social Security at 70, both columns are shown at 70, and Social Security is 124% of the full amount',
      rowAt['70'].label === 'Each month at 70, when Social Security starts' && rowAt['70'].stay === rowAt['70'].wantStay && rowAt['70'].leave === rowAt['70'].wantLeave
      && rowAt['70'].ss === `Social Security ${usd(fullSS * 1.24)}` && rowAt['70'].since === 'Pension since 60, Social Security since 70.' && be70.at(49).sameAge === 70
      && same(rowAt['70'].gaps, ['Each month from 49 until the pension starts at 60', 'Each month from 60 until Social Security starts at 70']) && rowAt['70'].diffs.length === 0 && rowAt['70'].sums.length === 0, JSON.stringify(rowAt['70']));
    check('same-age: at each of the three, the box stays on 49 and the sentence and the total row follow the choice', Object.values(rowAt).every((x) => x.box === '49' && x.sayOk && x.totalOk) && new Set(Object.values(rowAt).map((x) => x.say)).size === 3,
      JSON.stringify(Object.values(rowAt).map((x) => [x.say, x.total])));
    // An item within 5% goes in neither box, also when the two amounts differ. With Social Security at 62 and work
    // stopping at 44, the two paths are $56 apart at 62, which is under 5%. At 43 they are $188 apart, which is over.
    await page.click('#claim-seg label:has(input[value="62"])');
    await settle(page);
    const close = {};
    for (const stop of ['44', '43']) {
      await typeStop(stop);
      const seen = await evenRead(page), r = be62.at(Number(stop)), pair = [Math.round(r.stay.at(62).total), Math.round(r.leave.at(62).total)];
      close[stop] = { pair, share: Math.abs(pair[0] - pair[1]) / Math.max(...pair), gives: seen.gives, lines: seen.gives.stay.concat(seen.gives.leave), wantOk: same(seen.gives, givesWant(be62, Number(stop))), wrong: boxProblems(seen, Number(stop)) };
    }
    check('same-age: an item within 5% appears in neither box: no line for the month at 62 when work stops at 44, and one for leaving at 43',
      close['44'].share > 0 && close['44'].share <= 0.05 && !close['44'].lines.some((t) => /more a month from 62/.test(t)) && close['43'].share > 0.05 && same(close['43'].gives.leave.filter((t) => /more a month from 62/.test(t)), ['$188 more a month from 62'])
      && close['44'].wantOk && close['43'].wantOk && close['44'].wrong.length === 0 && close['43'].wrong.length === 0, JSON.stringify(close));
    // Picking the age in Your Numbers again goes back to following it.
    await page.click('#claim-seg label:has(input[value="67"])');
    await settle(page);
    // An age in Your Numbers that is not 62, 67 or 70 is offered too, so the picker can start on it.
    const at65 = { ...EXAMPLE, claimAge: 65 }, be65 = breakEven(at65);
    await loadPlan('even-claim-65', at65);
    const own65 = await evenRead(page);
    check('same-age: with 65 in Your Numbers the picker offers 62, 65, 67 and 70 and starts on 65', same(own65.claims, ['62', '65', '67', '70']) && own65.claim === '65' && own65.box === String(be65.age)
      && own65.cap === evenCaption(be65, be65.age) && /Social Security starts at 65, the age in Your Numbers\./.test(own65.cap) && evenDiffs(own65, be65, be65.age).length === 0, JSON.stringify({ claims: own65.claims, claim: own65.claim, cap: own65.cap }));
    // A plan with no Social Security on either path at any stop age: no other work so far, and new work too small to earn a credit.
    const noSS = { ...EXAMPLE, pastYears: 0, pastPay: 0, nextPayB: 1500 }, beNoSS = breakEven(noSS);
    await loadPlan('even-no-ss', noSS);
    const dry = await evenRead(page);
    await page.click('#claim-seg label:has(input[value="62"])');
    await settle(page);
    const dry62 = await evenRead(page);
    check('same-age: a plan with no Social Security on either path is labelled by the real reason, the pension, and the picker changes no amount',
      beNoSS.list.every((r) => r.stay.ss.monthly === 0 && r.leave.ss.monthly === 0) && dry.box === String(beNoSS.age) && sharedRow(dry).label === 'Each month at 60, when the Leave pension starts'
      && same(sharedRow(dry).cells.map((c) => c.since), ['Pension since 55.', 'Pension since 60.']) && !dry.rows.some((r) => /Social Security/.test(r.label + JSON.stringify(r.cells)))
      && dry.cap === 'Today’s dollars. No Social Security is owed on either path at this stop age. The plans below use the ages you set in Your Numbers and Step 2.'
      && evenDiffs(dry, beNoSS, beNoSS.age).length === 0 && same(dry62.rows, dry.rows) && dry62.say === dry.say && dry62.claim === '62', JSON.stringify({ box: dry.box, label: sharedRow(dry).label, cap: dry.cap }) + '\n' + evenDiffs(dry, beNoSS, beNoSS.age).join('\n'));
    await loadPlan('even-example-again', EXAMPLE, true);
    // A new leaving date moves the range, and a what-if age that falls outside it is dropped.
    // Leaving in 10 years, the two totals come within 5% from 44 to 49 with staying ahead on both sides. That is not
    // a switch, so the box is at the ruler's age.
    await typeStop('36');
    const later = { ...EXAMPLE, leaveIn: 10 }, beLater = breakEven(later);
    await page.evaluate(() => { document.getElementById('s2-numbers').open = true; });
    await page.type('#f-leaveIn', '10', { clear: true });
    await page.press('Tab');
    await settle(page);
    const shifted = await evenRead(page);
    check('same-age: leaving in 10 years moves the range to 41 through 70 and drops a what-if of 36',
      shifted.min === '41' && shifted.hint === startHint(beLater) && /Any age from 41 to 70\.$/.test(shifted.hint) && shifted.box === String(beLater.age) && !shifted.back && evenDiffs(shifted, beLater, beLater.age).length === 0,
      JSON.stringify({ min: shifted.min, hint: shifted.hint, box: shifted.box, want: beLater.age, back: shifted.back }));
    check('same-age: when the two come close and the same path is ahead again, there is no switch and the box starts at the ruler\'s age',
      same(beLater.ranges, [{ side: 'stay', from: 41, to: 43 }, { side: 'same', from: 44, to: 49 }, { side: 'stay', from: 50, to: 70 }]) && beLater.switches.length === 0 && shifted.box === '55' && beLater.age === 55
      && shifted.where === 'Staying brings in more at stop ages 41 to 43. From 44, the two are about the same. From 50, staying brings in more.' && shifted.where === evenWhere(beLater)
      && shifted.hint === 'Opens on 55, the age on the ruler. Any age from 41 to 70.', `box "${shifted.box}", calc.js says ranges ${JSON.stringify(beLater.ranges)} and a start at ${beLater.age}\n"${shifted.where}"`);

    // -- Several switches: the box starts just before the one nearest the ruler's age.
    // The example has two, at 37 and at 48. With the ruler at 55 the box started at 47. With the ruler at 40 the switch
    // at 37 is the nearer, so it starts at 36. The line under the sentence is the same: only where the box starts moves.
    const nearData = { ...EXAMPLE, retireAge: 40 }, beNear = breakEven(nearData);
    await loadPlan('even-ruler-40', nearData);
    const near = await evenRead(page);
    check('same-age: with two switches and the ruler at 40 the box starts at 36, just before the nearer one',
      same(beNear.switches, [37, 48]) && beNear.age === 36 && near.box === '36' && near.where === egWhere && near.say === evenHeadline(beNear, 36)
      && near.hint === 'Opens on 36, the last stop age before leaving brings in more. Any age from 34 to 70.' && !near.back && evenDiffs(near, beNear, 36).length === 0,
      `box "${near.box}", calc.js says switches at ${beNear.switches.join(', ')} and a start at ${beNear.age}; hint "${near.hint}"`);
    // Three years along the ruler, at 43, the switch at 48 is the nearer (47 is 4 away, 36 is 7), and the box follows.
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    for (let i = 0; i < 3; i++) await page.press('ArrowRight');
    await settle(page);
    const swung = await evenRead(page), beSwung = breakEven({ ...EXAMPLE, retireAge: 43 });
    check('same-age: moving the ruler to 43 moves the start to 47, the switch now nearer', beSwung.age === 47 && swung.box === '47' && swung.hint === startHint(beSwung) && !swung.back && evenDiffs(swung, beSwung, 47).length === 0,
      `box "${swung.box}", calc.js says ${beSwung.age}; hint "${swung.hint}"`);

    // -- One close age before a switch.
    const flipData = { ...EXAMPLE, nextPayB: 90000 }, beFlip = breakEven(flipData);
    await loadPlan('even-flip', flipData);
    const flip = await evenRead(page);
    check('same-age: one close age before a switch is named with "At", and the box starts on it',
      same(beFlip.ranges, [{ side: 'stay', from: 34, to: 36 }, { side: 'leave', from: 37, to: 48 }, { side: 'same', from: 49, to: 49 }, { side: 'stay', from: 50, to: 70 }]) && same(beFlip.switches, [37, 50])
      && flip.box === '49' && beFlip.age === 49 && flip.say.startsWith('After work stops at 49, the two paths bring in about the same through age 85.') && flip.say === evenHeadline(beFlip, 49)
      && flip.where === 'Staying brings in more at stop ages 34 to 36. From 37, leaving brings in more. At 49, the two are about the same. From 50, staying brings in more.' && flip.where === evenWhere(beFlip)
      && flip.hint === startHint(beFlip) && !flip.back && evenDiffs(flip, beFlip, 49).length === 0,
      `box "${flip.box}", calc.js says ranges ${JSON.stringify(beFlip.ranges)} and a start at ${beFlip.age}\n"${flip.where}"`);
    // One switch. A close age at the start has no leader before it, so the first path to be ahead after it is not a switch.
    const oneData = { ...EXAMPLE, pastYears: 12, pastPay: 30000, leaveIn: 4 }, beOne = breakEven(oneData);
    await loadPlan('even-one-switch', oneData);
    const one = await evenRead(page);
    check('same-age: one switch, and a close age at the start is not one: "The two are about the same at stop age 35. From 36, leaving brings in more. …"',
      same(beOne.ranges.map((g) => g.side), ['same', 'leave', 'same', 'stay']) && same(beOne.switches, [44]) && beOne.age === 43 && one.box === '43'
      && one.where === 'The two are about the same at stop age 35. From 36, leaving brings in more. From 40, the two are about the same. From 44, staying brings in more.'
      && one.where === evenWhere(beOne) && one.hint === 'Opens on 43, the last stop age where the two are about the same. Any age from 35 to 70.' && evenDiffs(one, beOne, 43).length === 0,
      `box "${one.box}", calc.js says ranges ${JSON.stringify(beOne.ranges)} and a start at ${beOne.age}\n"${one.where}"`);
    const onceData = { ...EXAMPLE, pastYears: 10 }, beOnce = breakEven(onceData);
    await loadPlan('even-once', onceData);
    const once = await evenRead(page);
    check('same-age: a second plan with a close age at the start and two close ages before its one switch',
      same(beOnce.ranges, [{ side: 'same', from: 34, to: 34 }, { side: 'leave', from: 35, to: 43 }, { side: 'same', from: 44, to: 45 }, { side: 'stay', from: 46, to: 70 }]) && same(beOnce.switches, [46]) && once.box === '45' && beOnce.age === 45
      && once.where === 'The two are about the same at stop age 34. From 35, leaving brings in more. From 44, the two are about the same. From 46, staying brings in more.'
      && once.where === evenWhere(beOnce) && evenDiffs(once, beOnce, 45).length === 0,
      `box "${once.box}", calc.js says ranges ${JSON.stringify(beOnce.ranges)} and a start at ${beOnce.age}\n"${once.where}"`);

    // -- The teacher reviewer's plan: year 9, hired 2017, $54,000, leaving now for $65,000, the rest as the example.
    // By the first rule (the smallest difference in dollars) it opened on 32. By the totals through 85 staying is
    // ahead at 32, and the box starts just before the switch at 47.
    const reviewerData = { ...EXAMPLE, birthYear: 1995, entryYear: 2017, entryMonth: 8, service: 9, salary: 54000, leaveIn: 0, nextPayB: 65000, pastYears: 4, pastPay: 9000 }, beRev = breakEven(reviewerData);
    await loadPlan('even-reviewer', reviewerData);
    const rev = await evenRead(page);
    check('same-age: the teacher reviewer\'s plan (year 9, hired 2017, $54,000) opens on 46, not on 32',
      rev.box === '46' && rev.box !== '32' && beRev.age === 46 && beRev.min === 32 && beRev.at(32).side === 'stay' && same(beRev.switches, [37, 47])
      && rev.say.startsWith('After work stops at 46, the two paths bring in about the same through age 85.') && rev.say === evenHeadline(beRev, 46)
      && rev.where === 'Staying brings in more at stop ages 32 to 36. From 37, leaving brings in more. From 44, the two are about the same. From 47, staying brings in more.' && rev.where === evenWhere(beRev)
      && rev.hint === 'Opens on 46, the last stop age where the two are about the same. Any age from 32 to 70.' && rev.cols[1].how === 'Leave now, then new work until 46' && evenDiffs(rev, beRev, 46).length === 0,
      `box "${rev.box}", calc.js says switches at ${beRev.switches.join(', ')} and a start at ${beRev.age}; at 32 ${beRev.at(32).side} by ${beRev.at(32).diff}\n"${rev.where}"\n${evenDiffs(rev, beRev, 46).join('\n')}`);
    const revTotal = totalRow(rev);
    check('same-age: the total row for the reviewer\'s plan equals the sum of the yearly figures from 46 through 85',
      revTotal.label === 'Total from 46 through 85' && same(revTotal.cells.map((c) => c.amt), totalWant(beRev, 46)) && dollars(revTotal.cells[0].amt) > 400000 && yearly(beRev.at(46).leave, 46).length === 40, JSON.stringify(revTotal));

    // -- The lead never switches: the box starts at the ruler's age and follows the ruler.
    const noneData = { ...EXAMPLE, nextPayB: 12000 }, beNone = breakEven(noneData);
    await loadPlan('even-none', noneData);
    const none = await evenRead(page);
    check('same-age: a plan with no switch opens on the ruler\'s age, 55, and the smaller line says staying brings in more at every stop age',
      beNone.switches.length === 0 && same(beNone.ranges, [{ side: 'stay', from: 34, to: 70 }]) && none.box === '55' && none.box === String(noneData.retireAge) && beNone.age === 55
      && none.where === 'Staying brings in more at every stop age from 34 to 70.' && none.where === evenWhere(beNone) && none.say === evenHeadline(beNone, 55) && !none.back && evenDiffs(none, beNone, 55).length === 0
      && none.hint === 'Opens on 55, the age on the ruler. Any age from 34 to 70.',
      `box "${none.box}", calc.js says ranges ${JSON.stringify(beNone.ranges)}\n"${none.where}"`);
    // Here staying has more of everything, pay included, so the Leaving box has nothing to list and says so.
    {
      const noneNote = await page.evaluate(() => document.getElementById('even-same').getClientRects().length > 0);
      check('same-age: with no "about the same" anywhere in the comparison, the 5% line is left out', !noneNote && !/about the same/.test(none.say + none.where + none.hint), JSON.stringify({ noneNote, say: none.say, where: none.where, hint: none.hint }));
    }
    check('same-age: a box with nothing in it reads "After work stops, no monthly amount is higher on this path.", with no word on which path the numbers favor, and the other box keeps to three lines',
      same(none.gives.leave, []) && none.none.leave === 'After work stops, no monthly amount is higher on this path.' && none.none.leave === NOTHING.leave && !/favor|yours to weigh/.test(JSON.stringify(none)) && none.none.stay === ''
      && same(none.gives.stay, ['$3,529 a month from 55 to 60, against $187', '$3,369 a month from 60 to 67, against $539', '$1,961 more a month from 67']) && same(none.gives, givesWant(beNone, 55))
      && boxProblems(none, 55).length === 0, JSON.stringify([none.gives, none.none]) + '\n' + boxProblems(none, 55).join('\n'));
    await page.evaluate(() => document.getElementById('ruler-age').focus());
    await page.press('ArrowRight');
    await settle(page);
    const follows = await evenRead(page);
    await typeStop('40');
    const own = await evenRead(page);
    check('same-age: with no switch the box follows the ruler to 56, and a typed age shows a link back to that age', follows.box === '56' && !follows.back && own.box === '40' && own.back === 'Back to 56',
      JSON.stringify({ afterRuler: follows.box, typed: own.box, back: own.back }));
    await loadPlan('even-none-high', { ...noneData, retireAge: 75 });
    const high = await evenRead(page);
    await loadPlan('even-none-low', { ...noneData, retireAge: 31 });
    const lowRuler = await evenRead(page);
    check('same-age: a ruler age outside the range starts the box at the nearest end, 70 or 34, and the line beside it says so',
      high.box === '70' && lowRuler.box === '34' && high.hint === 'Opens on 70, the age nearest the ruler. Any age from 34 to 70.' && lowRuler.hint === 'Opens on 34, the age nearest the ruler. Any age from 34 to 70.',
      JSON.stringify({ rulerAt75: high.box, rulerAt31: lowRuler.box, hint75: high.hint, hint31: lowRuler.hint }));
    // Leaving brings in more at every age: the same line, the other way round.
    const leaveData = { ...EXAMPLE, birthYear: new Date().getFullYear() - 58, entryYear: 2021, service: 5, salary: 30000, leaveIn: 1, nextPayB: 184000, pastYears: 12, pastPay: 20000, retireAge: 66 }, beLeave = breakEven(leaveData);
    await loadPlan('even-leave', leaveData);
    const leaveAll = await evenRead(page);
    check('same-age: when leaving brings in more at every age the smaller line says that, the sentence names leaving, and the box is at the ruler\'s age',
      same(beLeave.ranges, [{ side: 'leave', from: beLeave.min, to: 70 }]) && leaveAll.where === `Leaving brings in more at every stop age from ${beLeave.min} to 70.` && leaveAll.box === '66' && beLeave.age === 66
      && /^After work stops at 66, leaving brings in about \$[\d,]+ more through age 85\. Until then, leaving pays about \$[\d,]+ more in paychecks\.$/.test(leaveAll.say) && leaveAll.say === evenHeadline(beLeave, 66) && evenDiffs(leaveAll, beLeave, 66).length === 0,
      `calc.js says ranges ${JSON.stringify(beLeave.ranges)}\n"${leaveAll.say}"\n"${leaveAll.where}"\n${evenDiffs(leaveAll, beLeave, beLeave.age).join('\n')}`);

    // -- Other teachers: whatever the case, the box and the table agree with calc.js and the parts add up.
    const others = [
      ['a TRS 1 teacher near a full pension', { ...EXAMPLE, birthYear: 1974, entryYear: 1998, entryMonth: 8, service: 28, salary: 78000, retireAge: 57, leaveIn: 1, nextPayB: 40000 }],
      ['a TRS 4 teacher leaving with 4 years, cash refund', { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 2, salary: 47000, retireAge: null, leaveIn: 2, acctChoice: 'cash', plan: 'B' }],
      ['leaving now', { ...EXAMPLE, leaveIn: 0 }],
      ['a spousal benefit claimed at 62', { ...EXAMPLE, service: 20, spousePIA: 2800, claimAge: 62 }],
      ['raises above inflation and work after teaching in Plan A', { ...EXAMPLE, raisePct: 3.5, nextPayA: 30000, workUntilA: 62 }],
    ];
    const otherBad = [];
    for (const [name, data] of others) {
      const b = breakEven(data);
      await loadPlan('even-other', data);
      const seen = await evenRead(page), text = await page.evaluate(() => document.getElementById('s2-even').innerText);
      const bad = evenDiffs(seen, b, b.age);
      if (seen.box !== String(b.age)) bad.unshift(`box "${seen.box}", calc.js says ${b.age}`);
      if (seen.say !== evenHeadline(b, b.age)) bad.push(`sentence "${seen.say}", not "${evenHeadline(b, b.age)}"`);
      if (seen.where !== evenWhere(b)) bad.push(`smaller line "${seen.where}", not "${evenWhere(b)}"`);
      if (seen.why !== evenWhy(b, b.age)) bad.push(`pension line "${seen.why}", not "${evenWhy(b, b.age)}"`);
      if (!same(totalRow(seen).cells.map((c) => c.amt), totalWant(b, b.age))) bad.push(`totals ${JSON.stringify(totalRow(seen).cells.map((c) => c.amt))}, not ${JSON.stringify(totalWant(b, b.age))}`);
      if (seen.hint !== startHint(b)) bad.push(`line beside the box "${seen.hint}", not "${startHint(b)}"`);
      if (seen.min !== String(b.min)) bad.push(`range starts at ${seen.min}, not ${b.min}`);
      if (sums(seen).length) bad.push(`parts do not add up: ${JSON.stringify(sums(seen))}`);
      if (!same(seen.gives, givesWant(b, b.age))) bad.push(`boxes ${JSON.stringify(seen.gives)}, not ${JSON.stringify(givesWant(b, b.age))}`);
      bad.push(...boxProblems(seen, b.age));
      if (/NaN|undefined|Infinity|\$-|null/.test(text)) bad.push('a broken amount in the text');
      if (bad.length) otherBad.push(`${name}: ${bad.join('; ')}\n   "${seen.say}" "${seen.where}"`);
    }
    check('same-age: five other teachers, where the box, the range, both sentences, the two boxes, the totals and every cell match calc.js and the parts add up', otherBad.length === 0, otherBad.join('\n'));
    // Income that starts sooner: with no savings, nothing pays on the Leave path until its pension at 60. Staying to 55
    // pays from 55. The line is first in its box, and the box stops at three lines.
    const bareData = { ...EXAMPLE, balance: 0, monthly: 0 }, beBare = breakEven(bareData);
    await loadPlan('even-no-savings', bareData);
    await typeStop('55');
    const bare = await evenRead(page);
    check('same-age: with no savings, staying to 55 reads "Income 5 years sooner, from 55" first, and the box stops at three lines',
      same(bare.gives.stay, ['Income 5 years sooner, from 55', '$3,342 a month from 55 to 60, against $0', '$3,182 a month from 60 to 67, against $351']) && same(bare.gives, givesWant(beBare, 55))
      && same(bare.gives.leave, []) && boxProblems(bare, 55).length === 0 && evenDiffs(bare, beBare, 55).length === 0, JSON.stringify(bare.gives) + '\n' + boxProblems(bare, 55).join('\n'));
    // Pay within 5%: a new job paying $53,000 beside $52,000 of teaching pay. The headline keeps to its first line.
    const evenPayData = { ...EXAMPLE, nextPayB: 53000 }, beEvenPay = breakEven(evenPayData);
    await loadPlan('even-same-pay', evenPayData);
    const samePay = await evenRead(page);
    check('same-age: when pay until the stop age is within 5% on the two paths, the headline has no paycheck line',
      samePay.say === evenFirst(beEvenPay, beEvenPay.age) && samePay.say === evenHeadline(beEvenPay, beEvenPay.age) && !/paychecks/.test(samePay.say), `"${samePay.say}"`);
    // Raises above inflation: teaching pay is not the same every year, so the headline's pay line adds up each year's.
    const raiseData = { ...EXAMPLE, raisePct: 3.5 }, beRaise = breakEven(raiseData);
    await loadPlan('even-raises', raiseData);
    await typeStop('50');
    const raised = await evenRead(page);
    check('same-age: with raises above inflation the headline\'s pay line adds up each year\'s teaching pay, and no box repeats it',
      raised.say === evenHeadline(beRaise, 50) && /Until then, leaving pays about \$[\d,]+ more in paychecks\.$/.test(raised.say) && same(raised.gives, givesWant(beRaise, 50))
      && !raised.gives.stay.concat(raised.gives.leave).some((t) => /pay until/.test(t)) && /^\$52,000 to \$[\d,]+ a year$/.test(raised.rows[1].cells[0].text)
      && boxProblems(raised, 50).length === 0, JSON.stringify([raised.say, raised.gives, raised.rows[1].cells.map((c) => c.text)]) + '\n' + boxProblems(raised, 50).join('\n'));
    // Staying means teaching until the stop age and then stopping, even when Plan A has work after teaching.
    const workA = { ...EXAMPLE, nextPayA: 30000, workUntilA: 62 }, beA = breakEven(workA);
    await loadPlan('even-work-a', workA);
    const stayOnly = await evenRead(page);
    check('same-age: the Stay column stops work at the stop age, even when Plan A has work after teaching',
      stayOnly.rows[0].cells[0].text === `${beA.at(beA.age).stay.pension.service} teaching` && beA.at(beA.age).stay.hasNext === false && beA.at(beA.age).stay.stopAge === beA.age && evenDiffs(stayOnly, beA, beA.age).length === 0,
      JSON.stringify(stayOnly.rows[0].cells) + '\n' + evenDiffs(stayOnly, beA, beA.age).join('\n'));

    // The line about the pension follows Yearly Inflation in Your Numbers, and is left out when neither path has a pension.
    const whySeen = {};
    for (const infl of [1, 1.5]) {
      await loadPlan('even-infl', { ...EXAMPLE, inflPct: infl });
      whySeen[infl] = (await evenRead(page)).why;
    }
    const greenData = { ...EXAMPLE, service: 1, leaveIn: 1 }, beGreen = breakEven(greenData);
    await loadPlan('even-green', greenData);
    await typeStop('32');
    const green32 = await evenRead(page);
    await typeStop('34');
    const green34 = await evenRead(page);
    check('same-age: the pension line reads "higher" with inflation at 1%, "the same at every age" at 1.5%, and is left out when neither path has a pension',
      whySeen[1] === 'The pension reads higher at later ages because it rises 1.5% a year while prices rise 1% a year, the Yearly Inflation in Your Numbers.'
      && whySeen[1.5] === 'The pension reads the same at every age because it rises 1.5% a year and prices rise 1.5% a year, the Yearly Inflation in Your Numbers.'
      && !beGreen.at(32).stay.hasPension && !beGreen.at(32).leave.hasPension && green32.why === '' && beGreen.at(34).stay.hasPension && green34.why === evenWhy(beGreen, 34) && /lower at later ages/.test(green34.why)
      && evenDiffs(green32, beGreen, 32).length === 0 && boxProblems(green32, 32).length === 0, JSON.stringify([whySeen, green32.why, green34.why]) + '\n' + evenDiffs(green32, beGreen, 32).concat(boxProblems(green32, 32)).join('\n'));

    // -- Hidden, with a line saying what it needs.
    const what = 'Staying beside leaving, with work stopping at the same age, ';
    const needs = [
      ['no new-job pay yet', { ...EXAMPLE, nextPayB: null }, what + 'appears here once you add what you expect to earn after teaching, in Your Numbers.'],
      ['no leaving date', { ...EXAMPLE, leaveIn: null }, what + 'appears here once you add when you might leave teaching, in Your Numbers.'],
      ['$0 of new work', { ...EXAMPLE, nextPayB: 0 }, what + 'needs new work to compare. Leave Teaching has $0 entered for new work.'],
      ['leaving at 75', { ...EXAMPLE, leaveIn: 45 }, what + 'looks at stop ages up to 70. If you leave, you stop teaching at 75, so there is no stop age to compare.'],
    ];
    const needBad = [];
    for (const [name, data, line] of needs) {
      await loadPlan('even-need', data);
      const seen = await evenRead(page);
      if (seen.shown || seen.need !== line) needBad.push(`${name}: comparison shown ${seen.shown}, line "${seen.need}"`);
    }
    check('same-age: with no new-job pay, no leaving date, $0 of new work or a leaving age past 69, it is hidden and one line says what it needs', needBad.length === 0, needBad.join('\n'));
    await page.click('#btn-new');
    await settle(page);
    if (await confirmOpen(page)) { await page.click('#confirm-go'); await settle(page); }
    await page.click('.stepbtn[data-step="2"]');
    await settle(page);
    const blank = await evenRead(page);
    check('same-age: on a blank plan it is hidden and the line asks for Step 1', !blank.shown && blank.need === what + 'appears here once Step 1 is filled in.', JSON.stringify({ shown: blank.shown, need: blank.need }));
    check('same-age: no page errors', page.errors.length === 0, page.errors.join('\n'));
    const online = page.requests.filter((r) => /^(https?|wss?|ftp):/i.test(r.url));
    check('same-age: the page made no network requests', online.length === 0, online.map((r) => r.url).join('\n'));
    await page.close();

    // -- A phone: the label takes its own line, the two amounts sit side by side, and nothing scrolls sideways.
    for (const width of [320, 390]) {
      const phone = await browser.newPage({ width, height: 700, mobile: true });
      await phone.goto(PAGE_URL);
      await phone.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      await phone.click('.stepbtn[data-step="2"]');
      await phone.evaluate(() => { for (const d of document.querySelectorAll('#s2-even details')) d.open = true; });
      await settle(phone);
      const fit = await phone.evaluate(() => {
        const root = document.documentElement, fig = document.getElementById('s2-even'), box = fig.getBoundingClientRect();
        const out = [...fig.querySelectorAll('*')].filter((n) => { const r = n.getBoundingClientRect(); return r.width && r.height && !n.classList.contains('sr') && !n.closest('.sr, .even__corner, #even-table') && (r.right > box.right + 0.5 || r.left < box.left - 0.5); })
          .slice(0, 3).map((n) => `<${n.tagName.toLowerCase()} class="${n.getAttribute('class') || ''}">`);
        const rows = [...fig.querySelectorAll('.even__row:not(.even__row--head)')].map((r) => {
          const label = r.querySelector('.even__label').getBoundingClientRect(), [a, b] = [...r.querySelectorAll('.even__cell')].map((c) => c.getBoundingClientRect());
          return label.bottom <= a.top + 0.5 && Math.abs(a.top - b.top) < 1 && a.right <= b.left && Math.abs(a.width - b.width) < 1;
        });
        const table = document.getElementById('even-table'), stepper = document.querySelector('#s2-even .stepper').getBoundingClientRect();
        const [g1, g2] = [...fig.querySelectorAll('.even__give')].map((n) => n.getBoundingClientRect());
        return { extra: root.scrollWidth - root.clientWidth, out, stacked: rows.every(Boolean), rows: rows.length, tableSeen: document.getElementById('even-grid').checkVisibility() && table.checkVisibility(), givesStacked: g2.top >= g1.bottom && Math.abs(g1.width - g2.width) < 1 && Math.abs(g1.left - g2.left) < 1, tableScrolls: table.scrollWidth - table.clientWidth, tapHeight: Math.round(stepper.height),
          pickHeight: Math.round(document.querySelector('#claim-seg label').getBoundingClientRect().height) };
      });
      check(`same-age at ${width} wide, with See Every Number open: nothing scrolls sideways, the two boxes are stacked at one width, each label sits over two amounts side by side, and the buttons and the picker are 44px tall`,
        fit.extra <= 0 && fit.out.length === 0 && fit.stacked && fit.tableSeen && fit.givesStacked && fit.rows === 8 && fit.tapHeight >= 44 && fit.pickHeight >= 44, JSON.stringify(fit));
      if (phone.errors.length) check(`same-age at ${width} wide: no page errors`, false, phone.errors.join('\n'));
      await phone.close();
    }

    // -- The table view says the same thing, and the comparison prints without its box.
    const desk = await openPage(browser);
    await desk.click('.stepbtn[data-step="2"]');
    await settle(desk);
    // On a laptop the two boxes sit side by side under the three sentences, the same size and the same style.
    const pairOf = await desk.evaluate(() => {
      const boxes = [...document.querySelectorAll('#s2-even .even__give')], [a, b] = boxes.map((n) => n.getBoundingClientRect());
      const style = (n) => { const c = getComputedStyle(n); return [c.borderTopWidth, c.borderTopColor, c.borderRadius, c.backgroundColor, c.paddingTop, c.paddingLeft, c.color].join(' '); };
      const head = (n) => { const c = getComputedStyle(n.querySelector('h4')); return [c.fontSize, c.fontWeight, c.fontFamily, c.color].join(' '); };
      const item = (n) => { const li = n.querySelector('li'); if (!li) return ''; const c = getComputedStyle(li); return [c.fontSize, c.fontWeight, c.color].join(' '); };
      // No figure in a box line is in bold: a whole amount in bold in one box beside a difference in bold in the other would weigh them unevenly.
      const plain = [...document.querySelectorAll('#s2-even .even__give li')].every((li) => !li.querySelector('strong, b') && Number(getComputedStyle(li).fontWeight) <= 400);
      return { count: boxes.length, sideBySide: Math.abs(a.top - b.top) < 1 && a.right <= b.left, sameSize: Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1, sameStyle: style(boxes[0]) === style(boxes[1]) && head(boxes[0]) === head(boxes[1]) && item(boxes[0]) === item(boxes[1]),
        plain, underSentences: a.top >= document.getElementById('even-only').getBoundingClientRect().bottom, aboveTable: a.bottom <= document.getElementById('even-all').getBoundingClientRect().top };
    });
    check('same-age: on a laptop the two boxes sit side by side under the sentences, the same size and the same style, with no figure in bold',
      pairOf.count === 2 && pairOf.sideBySide && pairOf.sameSize && pairOf.sameStyle && pairOf.plain && pairOf.underSentences && pairOf.aboveTable, JSON.stringify(pairOf));
    const tv = await desk.evaluate(() => {
      const flat = (n) => n.textContent.replace(/\s+/g, ' ').trim(), fig = document.getElementById('s2-even'), grid = document.getElementById('even-grid'), table = document.querySelector('#even-table table');
      const roles = (role) => grid.querySelectorAll(`[role="${role}"]`).length;
      const cells = [...grid.querySelectorAll('.even__cell')].map((c) => [...c.querySelectorAll('.even__text, .even__amt, .even__parts li, .even__note')].map(flat));
      const tds = [...table.querySelectorAll('tbody td')].map(flat);
      return { gridRole: grid.getAttribute('role'), named: !!document.getElementById(grid.getAttribute('aria-labelledby')), rows: roles('row'), colHeads: roles('columnheader'), rowHeads: roles('rowheader'), cellCount: roles('cell'),
        closed: !fig.querySelector('details.tview').open, summary: flat(fig.querySelector('details.tview > summary')), caption: flat(table.querySelector('caption')), heads: [...table.querySelectorAll('thead th')].map(flat),
        rowNames: [...table.querySelectorAll('tbody th')].map(flat),
        labels: [...grid.querySelectorAll('.even__label')].map((n) => { const both = n.querySelector('.even__both'); return n.firstChild.textContent.trim() + (both ? '. ' + flat(both) : ''); }),
        // Every figure and phrase in a cell of the comparison must be in the matching cell of the table view.
        lost: cells.map((bits, i) => bits.filter((b) => !tds[i + 2].toLowerCase().includes(b.replace(/\.$/, '').toLowerCase()))).flat() };
    });
    check('same-age: the comparison is marked up as a table for screen readers: 9 rows, 3 column heads, 8 row heads and 16 cells',
      tv.gridRole === 'table' && tv.named && tv.rows === 9 && tv.colHeads === 3 && tv.rowHeads === 8 && tv.cellCount === 16, JSON.stringify(tv));
    check('same-age: Table View holds the same rows and every amount, with the stop age in its caption',
      tv.closed && tv.summary === 'Table View' && same(tv.heads, ['What Is Compared', 'Stay Teaching', 'Leave For New Work']) && same(tv.rowNames, ['The path', ...tv.labels]) && tv.lost.length === 0
      && tv.caption === 'Work stops at 47 in both columns. Today’s dollars. Social Security starts at 67, the age in Your Numbers. The plans below use the ages you set in Your Numbers and Step 2. The pension reads lower at later ages because it rises 1.5% a year while prices rise 2.5% a year, the Yearly Inflation in Your Numbers.'
      && tv.rowNames[3] === 'Each month from 47 until the pension starts at 60. The same on both paths. Only savings pay until the pension starts at 60.' && tv.rowNames[7] === 'Total from 47 through 85', JSON.stringify(tv));
    // On paper the table is open, though the disclosure is closed on screen. The browser's own print media first:
    // the style sheet alone shows the closed box's contents.
    await desk.emulateMedia({ media: 'print' });
    await settle(desk);
    const paper = await desk.evaluate(() => {
      const on = (sel) => { const n = document.querySelector(sel); return !!n && n.getClientRects().length > 0 && n.checkVisibility(); };
      const fig = document.getElementById('s2-even').getBoundingClientRect(), grid = document.getElementById('even-grid');
      return { closedOnScreen: !document.getElementById('even-all').open, box: on('#s2-even .evenpick'), summary: on('#even-all > summary'), tableView: on('#s2-even details.tview'), gives: on('#give-stay') && on('#give-leave'), grid: on('#even-grid'),
        rows: [...grid.querySelectorAll('.even__row')].filter((r) => r.checkVisibility() && r.getBoundingClientRect().height > 0).length, total: on('#even-grid .even__row.is-key'),
        say: on('#even-say'), where: on('#even-where'), only: on('#even-only'), cap: on('#even-cap'), why: on('#even-why'), title: on('#even-title'),
        how: [...grid.querySelectorAll('.even__col span')].map((n) => n.textContent), inside: [...grid.querySelectorAll('.even__cell')].every((c) => c.getBoundingClientRect().right <= fig.right + 0.5) };
    });
    await desk.emulateMedia({});
    check('same-age in print: the table prints open while it is closed on screen: all nine rows, the total row and both captions',
      paper.closedOnScreen && paper.grid && paper.rows === 9 && paper.total && paper.cap && paper.why && paper.inside && !paper.summary, JSON.stringify(paper));
    check('same-age in print: the three sentences and the two boxes print, the stop age is in the column heads, and the box, See Every Number and Table View do not print',
      !paper.box && !paper.tableView && !paper.summary && paper.gives && paper.say && paper.where && paper.only && paper.title && same(paper.how, ['Teach until 47', 'Teach until 33, then new work until 47']), JSON.stringify(paper));
    // Then the way the page itself gets ready for the printer: it opens the disclosure before printing and closes it
    // after. One the reader had opened stays open.
    const printing = await desk.evaluate(() => {
      const d = document.getElementById('even-all'), out = { before: d.open };
      window.dispatchEvent(new Event('beforeprint'));
      out.during = d.open;
      window.dispatchEvent(new Event('afterprint'));
      out.after = d.open;
      d.open = true;
      window.dispatchEvent(new Event('beforeprint'));
      window.dispatchEvent(new Event('afterprint'));
      out.keptOpen = d.open;
      d.open = false;
      return out;
    });
    check('same-age in print: the page opens See Every Number before printing and closes it after, and one the reader opened stays open',
      same(printing, { before: false, during: true, after: false, keptOpen: true }), JSON.stringify(printing));
    check('same-age: no page errors on the laptop', desk.errors.length === 0, desk.errors.join('\n'));
    await desk.close();

    // -- The engine in the page is calc.js, byte for byte.
    const html = fs.readFileSync(PAGE_FILE, 'utf8'), calc = fs.readFileSync(path.resolve(here, '..', 'calc.js'), 'utf8');
    const open = '<script id="engine">\n', from = html.indexOf(open) + open.length, inlined = html.slice(from, html.indexOf('</script>', from));
    check('same-age: the engine inside the page is calc.js, byte for byte', html.includes(open) && inlined === calc, `the page holds ${inlined.length} characters, calc.js ${calc.length}`);
  } catch (err) { check('same-age: ran to the end', false, err.stack || err); }

  // ------------------------------------------------------------------ 21. A file saved before the Stay and Leave names
  // checks/saved-before-rename.json was saved by the page while the plans were still called Plan A and Plan B, with
  // Plan B picked and a salary of $61,000. The names on screen changed; the file format and its keys did not.
  try {
    const old = path.resolve(here, 'saved-before-rename.json'), oldJson = JSON.parse(fs.readFileSync(old, 'utf8'));
    const pg = await openPage(browser);
    await openFile(pg, old);
    await pg.waitFor(() => window.fullCreditKY.snapshot().data.salary === 61000, { timeout: 4000 }).catch(() => {});
    await settle(pg);
    const snap = await snapshot(pg), picks = await planPicks(pg);
    check('old file: a file saved before the rename opens with no message, and every number comes back',
      !(await messageOpen(pg)) && same(snap.data, oldJson.data) && snap.isExample === false && snap.dirty === false, JSON.stringify(snap));
    check('old file: its saved choice "B" opens as Leave, picked in the summary and in Step 3',
      picks.strip.B.checked && picks.step3.B.checked && (await pg.evaluate(() => document.querySelector('input[name="plan-strip"]:checked').parentNode.textContent.trim())) === 'Leave',
      JSON.stringify(picks));
    const again = await saveAndRead(pg);
    check('old file: saving it again writes the same format, version and keys, with "plan" still "B"',
      !!again.json && again.json.app === oldJson.app && again.json.version === oldJson.version && same(Object.keys(again.json.data), Object.keys(oldJson.data))
      && same(again.json.data, oldJson.data), again.text.slice(0, 300));
    await pg.close();
  } catch (err) { check('old file: ran to the end', false, err.stack || err); }

  // -- No "Plan A" or "Plan B" anywhere a reader or a screen reader meets it: every step, hidden parts, the dialogs
  // (About, Rules And Sources), table views, the print-only lines, labels, and the messages for a file that is rejected.
  try {
    const pg = await openPage(browser);
    const EX = (await snapshot(pg)).data, found = [];
    const look = async (where) => {
      for (const n of [1, 2, 3]) { await pg.click(`.stepbtn[data-step="${n}"]`); await settle(pg); }
      const hits = await pg.evaluate(() => {
        const copy = document.body.cloneNode(true);
        copy.querySelectorAll('script, style').forEach((n) => n.remove());
        const bits = [document.title, copy.textContent];
        for (const el of document.querySelectorAll('*')) for (const a of el.attributes) if (/^(aria-|title$|alt$|placeholder$|value$)/.test(a.name)) bits.push(a.value);
        return bits.join(' \n ').replace(/\s+/g, ' ').match(/.{0,30}\bPlans? [AB]\b.{0,30}/g) || [];
      });
      found.push(...hits.map((h) => `${where}: "${h}"`));
    };
    const load = async (name, data) => {
      const f = path.join(tmp, name + '.json');
      fs.writeFileSync(f, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
      await openFile(pg, f);
      await pg.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await settle(pg);
    };
    await look('example, Stay shown');
    await showPlan(pg, 'B');
    await look('example, Leave shown');
    await pg.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    await look('example, printing');
    await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await load('words-open', { ...EX, nextPayB: null });
    await look('Leave with no pay entered');
    await load('words-none', { ...EX, leaveIn: null, nextPayB: null });
    await look('no leaving date');
    await load('words-zero', { ...EX, nextPayB: 0, nextPayA: 20000, workUntilA: 62 });
    await look('$0 of new work, work after teaching if you stay');
    await load('words-blank', BLANK);
    await look('blank page');
    check('names: no text, label or attribute on the page says "Plan A" or "Plan B", in seven states and in print', found.length === 0, found.slice(0, 12).join('\n'));
    // A rejected file names the two stop ages by the new names.
    const bad = path.join(tmp, 'words-bad.json'), msgs = [];
    for (const [k, v] of [['workUntilA', 200], ['workUntilB', 200]]) {
      fs.writeFileSync(bad, JSON.stringify({ app: 'full-credit-ky', version: 1, isExample: false, data: { ...EX, [k]: v } }));
      await openFile(pg, bad);
      await pg.waitFor(() => document.getElementById('dlg-msg').open, { timeout: 4000 }).catch(() => {});
      msgs.push((await messageText(pg)).text);
      await pg.click('#dlg-msg [data-close]');
    }
    check('names: a rejected file says "Stay Teaching: Work Until Age" and "Leave Teaching: Work Until Age", not Plan A or Plan B',
      msgs[0].startsWith('Stay Teaching: Work Until Age is 200.') && msgs[1].startsWith('Leave Teaching: Work Until Age is 200.') && !/Plan [AB]/.test(msgs.join(' ')), msgs.join('\n'));
    check('names: no page errors', pg.errors.length === 0, pg.errors.join('\n'));
    await pg.close();
  } catch (err) { check('names: ran to the end', false, err.stack || err); }

  // ---- 22. Scripts off: the notice for a phone's file preview ----
  try {
    const NOTICE = 'This page needs a web browser to work. On a phone, a file preview will not run it. Open the file in Safari, Chrome or Edge, or on a computer by double-clicking it.';
    const html = fs.readFileSync(PAGE_FILE, 'utf8');
    const blocks = [...html.matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)];
    const plain = (t) => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const at = (re) => html.search(re);
    const where = blocks.length ? blocks[0].index : -1;
    check('noscript: the HTML has one <noscript> notice with the exact words, after the top for-education line and before the main content',
      blocks.length === 1 && plain(blocks[0][1]) === NOTICE && where > at(/<header class="bar" id="notice-top">/) && where < at(/<main\b/),
      blocks.map((b) => plain(b[1])).join('\n') || 'no <noscript> block');

    const on = await openPage(browser);
    const shownOn = await on.evaluate(() => ({
      el: !!document.getElementById('noscript-notice'),
      text: document.body.innerText.includes('needs a web browser'),
    }));
    check('noscript: with scripts on, the notice is not on the page', !shownOn.el && !shownOn.text, JSON.stringify(shownOn));
    await on.close();

    for (const [w, h] of [[1280, 800], [390, 664]]) {
      const off = await browser.newPage({ width: w, height: h });
      await off._send('Emulation.setScriptExecutionDisabled', { value: true });
      await off.goto(PAGE_URL);
      const seen = await off.evaluate(() => {
        const box = (id) => { const el = document.getElementById(id); if (!el) return null; const r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), text: el.innerText.replace(/\s+/g, ' ').trim() }; };
        return { notice: box('noscript-notice'), top: box('notice-top'), bottom: box('notice-bottom'), vh: innerHeight, sw: document.documentElement.scrollWidth, vw: innerWidth };
      });
      const n = seen.notice;
      check(`noscript: with scripts off at ${w} wide, the notice shows on the first screen, under the for-education line, and both read in full`,
        !!n && n.w > 0 && n.text === NOTICE && n.bottom <= seen.vh && !!seen.top && seen.top.bottom <= n.top + 1 && seen.top.text.startsWith('For education only.') &&
        !!seen.bottom && seen.bottom.text.startsWith('For education only.') && seen.sw <= seen.vw, JSON.stringify(seen));
      await off.close();
    }
  } catch (err) { check('noscript: ran to the end', false, err.stack || err); }

  // ---- 23. The TRS account choice belongs to Leave Teaching ----
  try {
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const loadPlan = async (name, data) => {
      const file = path.join(tmp, name + '.json');
      fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
      await openFile(page, file);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await settle(page);
    };
    const typeStop = async (text) => { await page.type('#f-stopAt', text, { clear: true }); await page.press('Tab'); await settle(page); };
    const PICKS = ['leave', 'rollover', 'cash'], AGES = [36, 44, 47, 49, 50, 60], RANK = { leave: 0, same: 1, stay: 2 };
    const sideSaid = (say) => (/the two paths bring in about the same/.test(say) ? 'same' : /staying brings in about/.test(say) ? 'stay' : /leaving brings in about/.test(say) ? 'leave' : '?');
    // Everything the page says about staying, with one account choice picked on the page itself.
    const readAll = async (data, pick) => {
      await loadPlan('acct-stay', data); // a fresh load, so the comparison's box is on the age it opens on
      await page.click('.stepbtn[data-step="2"]');
      await settle(page);
      await page.click(`label:has(input[name="acctChoice"][value="${pick}"])`);
      await settle(page);
      const out = { pick, picked: (await snapshot(page)).data.acctChoice, even: {} };
      const first = await evenRead(page);
      out.opens = { box: first.box, say: first.say };
      for (const age of AGES) {
        await typeStop(String(age));
        const r = await evenRead(page), stay = r.cols.findIndex((c) => /^Stay/.test(c.name)), leave = r.cols.findIndex((c) => /^Leave/.test(c.name));
        out.even[age] = { say: r.say, stay: r.rows.map((row) => [row.label, row.cells[stay]]), leave: r.rows.map((row) => [row.label, row.cells[leave]]), cols: [stay, leave] };
      }
      await page.click('.stepbtn[data-step="3"]');
      await settle(page);
      Object.assign(out, await page.evaluate(() => {
        const flat = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');
        return { hero: flat(document.getElementById('hero')), stayCard: flat(document.getElementById('path-stay')), leaveCard: flat(document.getElementById('path-leave')),
          strip: flat(document.getElementById('strip')), stripPlan: document.querySelector('input[name="plan-strip"]:checked').value,
          planA: flat(document.querySelector('#s2-plans > section:nth-child(1)')), planB: flat(document.querySelector('#s2-plans > section:nth-child(2)')),
          step3: flat(document.getElementById('s3-lead')) + ' | ' + flat(document.getElementById('s3-main')) };
      }));
      return out;
    };
    const STAY_PLACES = ['hero', 'stayCard', 'strip', 'planA', 'step3'];
    // Two rulers: 49, where the Stay pension waits in TRS until 60 (the case a pick could reach), and the example's own 55.
    for (const [name, data] of [['the ruler at 49', { ...EXAMPLE, retireAge: 49, plan: 'A' }], ['the example\'s ruler at 55', { ...EXAMPLE, plan: 'A' }]]) {
      const seen = {};
      for (const pick of PICKS) seen[pick] = await readAll(data, pick);
      const base = seen.leave, diffs = [];
      for (const pick of ['rollover', 'cash']) {
        for (const k of STAY_PLACES) if (seen[pick][k] !== base[k]) diffs.push(`${pick}, ${k}:\n  ${seen[pick][k].slice(0, 300)}\n  with Leave It In TRS:\n  ${base[k].slice(0, 300)}`);
        // The table has a row for each age a check starts on either path, so a pick can add or drop a row. Every row
        // the two tables share must read the same for Stay, and that always includes 85 and the total through 85.
        for (const age of AGES) {
          const mine = new Map(seen[pick].even[age].stay), theirs = new Map(base.even[age].stay), shared = [...mine.keys()].filter((label) => theirs.has(label));
          const must = ['Each month at 85', `Total from ${age} through 85`].filter((label) => !shared.includes(label));
          const off = shared.filter((label) => !same(mine.get(label), theirs.get(label)));
          if (must.length || off.length) diffs.push(`${pick}, Stay column at stop age ${age}: ${must.length ? `no row "${must.join('", "')}" in both. ` : ''}${off.map((label) => `${label}: ${JSON.stringify(mine.get(label))} against ${JSON.stringify(theirs.get(label))}`).join('; ')}`);
        }
      }
      const tookEffect = PICKS.every((p) => seen[p].picked === p && seen[p].stripPlan === 'A') && base.even[49].cols.every((i) => i >= 0);
      check(`account choice, ${name}: with Roll It Over or Take It As Cash picked, every Stay figure equals the one with Leave It In TRS picked (first-screen number and Stay card, summary with Stay selected, Stay plan card, Step 3 for Stay, the Stay column at stop ages ${AGES.join(', ')})`,
        tookEffect && diffs.length === 0, diffs.join('\n') || JSON.stringify(PICKS.map((p) => [p, seen[p].picked, seen[p].stripPlan])));
      check(`account choice, ${name}: the pick is Leave's, so the Leave card, the Leave plan card and the Leave column do change with it, and no Stay text says the account is taken as cash or rolled over`,
        seen.cash.leaveCard !== base.leaveCard && seen.cash.planB !== base.planB && seen.rollover.planB !== base.planB && !same(seen.cash.even[49].leave, base.even[49].leave)
        && PICKS.every((p) => !/taken as cash|rolled over/.test(seen[p].stayCard + seen[p].planA + JSON.stringify(seen[p].even[49].stay))),
        JSON.stringify({ cash: seen.cash.leaveCard, leave: base.leaveCard, stay49: seen.cash.even[49].stay }));
      // The headline, from calc.js with Stay's account left in TRS. Taking cash only lowers what leaving brings in, so it never tips the headline toward leaving.
      const wrong = [], tipped = [];
      for (const pick of PICKS) {
        const be = breakEven({ ...data, acctChoice: pick });
        if (seen[pick].opens.box !== String(be.age) || seen[pick].opens.say !== evenHeadline(be, be.age)) wrong.push(`${pick}, as it opens: "${seen[pick].opens.box}: ${seen[pick].opens.say}" wanted "${be.age}: ${evenHeadline(be, be.age)}"`);
        for (const age of AGES) {
          if (seen[pick].even[age].say !== evenHeadline(be, age)) wrong.push(`${pick} at ${age}: "${seen[pick].even[age].say}" wanted "${evenHeadline(be, age)}"`);
          if (be.at(age).totals[0] !== breakEven({ ...data, acctChoice: 'leave' }).at(age).totals[0]) wrong.push(`${pick} at ${age}: the Stay total moved`);
        }
      }
      for (const age of AGES) { const a = sideSaid(base.even[age].say), b = sideSaid(seen.cash.even[age].say); if (!(RANK[b] >= RANK[a])) tipped.push(`at ${age}: "${base.even[age].say}" became "${seen.cash.even[age].say}"`); }
      check(`account choice, ${name}: the comparison headline for each pick is calc.js's with Stay's account left in TRS, as it opens and at each stop age, and taking cash never tips it toward leaving`,
        wrong.length === 0 && tipped.length === 0, wrong.concat(tipped).join('\n'));
      console.log(`      ${name}, the headline as the comparison opens:\n` + PICKS.map((p) => `        ${p}, box on ${seen[p].opens.box}: ${seen[p].opens.say}`).join('\n'));
      console.log(`      ${name}, the headline at stop age 49:\n` + PICKS.map((p) => `        ${p}: ${seen[p].even[49].say}`).join('\n'));
    }
    check('account choice: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('account choice: ran to the end', false, err.stack || err); }

  // ---- 24. Fixes from the final review ----
  try {
    // The summary on a phone: Left To Plan For is the amount at one age, and the line under it gives the other ages.
    for (const width of [390, 320]) {
      const page = await browser.newPage({ width, height: 664 });
      await page.goto(PAGE_URL);
      await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      const w = workOut((await snapshot(page)).data);
      const readStrip = () => page.evaluate(() => {
        const box = (id) => { const n = document.getElementById(id), r = n.getBoundingClientRect(); return { text: n.textContent.trim(), shown: n.getClientRects().length > 0, top: Math.round(r.top), bottom: Math.round(r.bottom), right: Math.round(r.right) }; };
        return { left: box('strip-left'), note: box('strip-left-note'), want: box('strip-want'), others: ['strip-pension-note', 'strip-ss-note', 'strip-savings-note', 'strip-want-note'].filter((id) => box(id).shown),
          tile: Math.round(document.querySelector('.tile--left').getBoundingClientRect().right), sideways: document.documentElement.scrollWidth - innerWidth };
      });
      const others = (e) => { const worst = worstOf(e); return e.snaps.filter((x) => x !== worst).map((x) => `${usd(x.gap)} at ${x.age}`).join(', '); };
      const a = await readStrip();
      check(`final review, the summary at ${width} wide: under Left To Plan For "$789 at 85" a line says "$0 at 55", the Target amount is level with it, and the other tiles keep their lines off`,
        a.left.text === '$789 at 85' && a.note.shown && a.note.text === '$0 at 55' && a.note.text === others(w.A) && a.note.top >= a.left.bottom - 1 && a.note.right <= a.tile && Math.abs(a.want.top - a.left.top) <= 1
        && a.others.length === 0 && a.sideways <= 0, JSON.stringify(a));
      await showPlan(page, 'B');
      const b = await readStrip();
      check(`final review, the summary at ${width} wide with Leave selected: the line under Left To Plan For gives the other age checked, from calc.js`,
        b.note.shown && b.note.text === others(w.B) && /^\$[\d,]+ at \d+$/.test(b.note.text) && Math.abs(b.want.top - b.left.top) <= 1 && b.sideways <= 0, JSON.stringify(b));
      await page.close();
    }
    // The rest of the fixes, on a laptop page, each from a plan opened as a file.
    const page = await openPage(browser);
    const EXAMPLE = (await snapshot(page)).data;
    const loadPlan = async (name, data) => {
      const file = path.join(tmp, name + '.json');
      fs.writeFileSync(file, JSON.stringify({ app: 'full-credit-ky', version: 1, savedAt: '2026-11-01T12:00:00.000Z', isExample: false, data }, null, 2));
      await openFile(page, file);
      await page.waitFor((want) => JSON.stringify(window.fullCreditKY.snapshot().data) === want, { timeout: 4000 }, JSON.stringify(data)).catch(() => {});
      await settle(page);
      return workOut(data);
    };
    const planCards = async () => {
      await page.click('.stepbtn[data-step="2"]');
      await settle(page);
      return page.evaluate(() => [1, 2].map((i) => { const n = document.querySelector(`#s2-plans > section:nth-child(${i})`); return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; }));
    };

    // The Leave card's target is higher when the new job pays more than teaching. The card says so, with both targets.
    {
      const HIGHER = /The target is higher here because the new job pays more: (\$[\d,]+), not (\$[\d,]+)\./;
      const w = await loadPlan('target-example', EXAMPLE), [stay, leave] = await planCards(), said = leave.match(HIGHER) || [];
      check('final review, the Leave plan card: with a new job at $62,000 beside $52,000 of teaching pay it says "The target is higher here because the new job pays more: $4,133, not $3,467.", right after what the target is 80% of',
        said[1] === usd(w.B.target) && said[2] === usd(w.A.target) && w.B.target > w.A.target
        && leave.includes('80% of $62,000 a year. The target is higher here because the new job pays more: $4,133, not $3,467.') && !HIGHER.test(stay), leave.slice(-700));
      const quiet = [];
      for (const [name, change] of [['a new job that pays less', { nextPayB: 40000 }], ['a new job at the same pay', { nextPayB: 52000 }], ['no new job', { nextPayB: 0 }]]) {
        const w2 = await loadPlan('target-quiet', { ...EXAMPLE, ...change }), [, card] = await planCards();
        if (HIGHER.test(card) || w2.B.target > w2.A.target + 0.5) quiet.push(`${name}: ${card.match(HIGHER) ? card.match(HIGHER)[0] : 'targets ' + usd(w2.B.target) + ' and ' + usd(w2.A.target)}`);
      }
      check('final review, the Leave plan card: with a new job that pays less, the same, or no new job, the targets are not higher and the card does not say so', quiet.length === 0, quiet.join('\n'));
    }
    // Step 3's Teach Longer. With Leave picked it is about staying past the leaving date, which is another plan.
    const teachLonger = async (which) => {
      await page.click('.stepbtn[data-step="3"]');
      await settle(page);
      await page.click(`label:has(input[name="plan-step3"][value="${which}"])`);
      await settle(page);
      return page.evaluate(() => { const body = document.getElementById('way-teach-body'), big = body.querySelector('.way__big');
        return { big: big ? big.firstChild.textContent.trim() : '', small: big && big.querySelector('small') ? big.querySelector('small').textContent.trim() : '', paras: [...body.querySelectorAll('p:not(.way__big)')].map((n) => n.textContent.replace(/\s+/g, ' ').trim()),
          picked: document.querySelector('input[name="plan-step3"]:checked').value }; });
    };
    {
      const w = await loadPlan('teach-longer', EXAMPLE), leave = await teachLonger('B');
      // The first later leaving age that covers the Leave plan's target, from calc.js.
      let found = null;
      for (let a = w.B.sepAge + 1; a <= 80 && !found; a++) { const e = TG.evalPlan({ ...w.s, leaveIn: a - w.B.age0 }, 'B'); if (Math.max(...e.snaps.map((x) => x.gap)) < 0.5) found = { age: a, e }; }
      check('final review, Step 3 with Leave picked: Teach Longer starts "If you stayed until 55 instead", quotes that pension from calc.js and says "That is a different plan. The other two ways keep your leaving date."',
        leave.picked === 'B' && !!found && found.e.hasPension && leave.big === `If you stayed until ${found.age} instead` && leave.big === 'If you stayed until 55 instead'
        && leave.paras[0] === `Your pension would be about ${usd(found.e.pensionMonthly)} a month from age ${found.e.drawAge}, and that covers it. That is a different plan. The other two ways keep your leaving date.`
        && !/^Leave at/.test(leave.big), JSON.stringify(leave));
      const stay = await teachLonger('A');
      check('final review, Step 3 with Stay picked: Teach Longer still starts "Teach until" and does not call it a different plan',
        stay.picked === 'A' && /^Teach until \d+$/.test(stay.big) && !/different plan|If you stayed/.test(stay.big + stay.paras.join(' ')), JSON.stringify(stay));
    }
    // Step 3's Work After Teaching, when more years at the same pay bring the amount down and when they do not.
    {
      const workWay = async () => {
        await page.click('.stepbtn[data-step="3"]');
        await settle(page);
        return page.evaluate(() => [...document.getElementById('way-work-body').children].map((n) => n.textContent.replace(/\s+/g, ' ').trim()).join(' '));
      };
      const worst = (e) => Math.max(...e.snaps.map((x) => x.gap));
      // The lowest amount left at any later work-until age up to 75, from calc.js.
      const lowest = (w) => { let best = Infinity; for (let u = w.B.stopAge + 1; u <= 75; u++) best = Math.min(best, worst(TG.evalPlan({ ...w.s, workUntilB: u }, 'B'))); return best; };
      const flat = { ...EXAMPLE, birthYear: 1994, entryYear: 2017, service: 9, salary: 54000, retireAge: null, leaveIn: 0, nextPayB: 68000, balance: 0, monthly: 0, pastYears: 0, pastPay: 0, plan: 'B' };
      const wFlat = await loadPlan('work-flat', flat), saidFlat = await workWay();
      check('final review, Work After Teaching: when no later age lowers the amount ($1,723 a month either way) it says "Working longer at the same pay does not change it." and not that working longer narrows it',
        Math.round(lowest(wFlat)) === Math.round(worst(wFlat.B)) && usd(worst(wFlat.B)) === '$1,723'
        && saidFlat === 'This plan already has new work: $68,000 a year until age 67. Working longer at the same pay does not change it.' && !/narrows/.test(saidFlat), saidFlat);
      const wEx = await loadPlan('work-narrows', { ...EXAMPLE, plan: 'B' }), saidEx = await workWay();
      check('final review, Work After Teaching: when a later age does lower the amount it still says "Working until 75 narrows it", with the lower amount from calc.js',
        Math.round(lowest(wEx)) < Math.round(worst(wEx.B)) && saidEx.includes(`Working until 75 narrows itTo ${usd(lowest(wEx))} a month. It does not cover all of it.`) && !/does not change it/.test(saidEx), saidEx);
    }
    // The account cards: the page's own starting guesses are called that, and the tax sentence puts income tax first.
    {
      const account = async () => {
        await page.click('.stepbtn[data-step="2"]');
        await settle(page);
        return page.evaluate(() => { const t = (id) => document.getElementById(id).textContent.replace(/\s+/g, ' ').trim();
          return { rollover: t('acct-rollover-text'), cash: t('acct-cash-text'), notes: t('s2-account-notes'), rules: document.getElementById('dlg-rules').textContent.replace(/\s+/g, ' ') }; });
      };
      const PENALTY = 'A refund owes income tax, plus a 10% federal penalty unless you leave in or after the year you turn 55. A direct rollover avoids both for now.';
      const w = await loadPlan('acct-words', { ...EXAMPLE, acctChoice: 'cash', plan: 'B' }), eRoll = TG.evalPlan({ ...w.s, acctChoice: 'rollover' }, 'B'), seen = await account();
      check('final review, the account cards: the rollover line reads "At a 6% yearly return, a starting guess from Your Numbers, it could pay about $488 a month from age 67. Not guaranteed."',
        seen.rollover === `Into your own retirement account, with no tax now. At a 6% yearly return, a starting guess from Your Numbers, it could pay about ${usd(eRoll.potParts.rollover * 0.04 / 12)} a month from age 67. Not guaranteed.`
        && seen.rollover.includes('about $488 a month'), seen.rollover);
      check('final review, the account cards: the cash card calls the 12% bracket a starting guess from Your Numbers and says "State income tax may also apply."',
        seen.cash === `After about ${usdRound(w.B.cashLost)} goes to the 10% federal penalty and income tax at a 12% bracket, a starting guess from Your Numbers. State income tax may also apply. The page counts it as spent, so it is not in your retirement income.`, seen.cash);
      check('final review, the account cards: the heads-up says "A refund owes income tax, plus a 10% federal penalty unless you leave in or after the year you turn 55.", and nothing on the page puts the penalty before the tax',
        seen.notes.includes(PENALTY) && !/penalty plus income tax/.test(seen.notes + seen.rules)
        && seen.rules.includes('A cash refund owes income tax, plus a 10% federal penalty before age 59 and a half unless you leave in or after the year you turn 55. State income tax may also apply.'), seen.notes);
      // Under 5 years the other heads-up carries the same sentence.
      await loadPlan('acct-words-early', { ...EXAMPLE, birthYear: 1999, entryYear: 2022, entryMonth: 1, service: 2, salary: 47000, retireAge: null, leaveIn: 2, acctChoice: 'cash', plan: 'B' });
      const early = await account();
      check('final review, the account cards: leaving under 5 years with cash, the heads-up carries the same tax sentence', early.notes.includes(PENALTY), early.notes);
      // A bracket and a return the teacher typed are theirs, not guesses.
      await loadPlan('acct-words-own', { ...EXAMPLE, acctChoice: 'cash', plan: 'B', fedBracket: 22, returnPct: 5 });
      const own = await account();
      check('final review, the account cards: a bracket and a return the teacher changed are called theirs, not guesses, and the rollover line still ends "Not guaranteed."',
        own.cash.includes('income tax at your 22% bracket. State income tax may also apply.') && /At your 5% yearly return it could pay about \$[\d,]+ a month from age 67\. Not guaranteed\.$/.test(own.rollover)
        && !/starting guess/.test(own.cash + own.rollover), `${own.cash}\n${own.rollover}`);
    }
    // The state savings program is open only where the district takes part.
    {
      await loadPlan('deferred-comp', EXAMPLE);
      const step3 = await stepText(page, 3), rules = await page.evaluate(() => document.getElementById('dlg-rules').textContent.replace(/\s+/g, ' '));
      const WANT = 'Kentucky Deferred Comp is the state 457(b) and 401(k) program, open to public school employees where the district takes part. Ask your district.';
      const source = fs.readFileSync(PAGE_FILE, 'utf8'), bare = source.match(/open to public school employees(?! where the district takes part\. Ask your district\.)/g) || [];
      check('final review, Kentucky Deferred Comp: Rules And Sources and Step 3 both say it is "open to public school employees where the district takes part. Ask your district.", and no line says it without that',
        rules.includes(WANT) && step3.includes(WANT) && bare.length === 0, `rules: ${rules.includes(WANT)}, step 3: ${step3.includes(WANT)}, without it: ${bare.length}`);
    }
    check('final review: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();
  } catch (err) { check('final review: ran to the end', false, err.stack || err); }

  // ---- 25. The motion layer's switch ----
  try {
    const openAt = async (url, { width = 1280, height = 800, mobile = false, features = null } = {}) => {
      const p = await browser.newPage({ width, height, mobile });
      if (features) await p.emulateMedia({ features });
      await p.goto(url);
      await p.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
      await endIntro(p);
      await motionSettled(p);
      return p;
    };
    const motionState = (p) => p.evaluate(() => ({
      attr: document.documentElement.getAttribute('data-motion'), handle: window.fullCreditKY.motion(),
      labels: [...document.querySelectorAll('[data-motion-toggle]')].map((b) => b.textContent),
      shown: [...document.querySelectorAll('[data-motion-toggle]')].filter((b) => b.getClientRects().length).map((b) => (b.closest('.bar__menu') ? 'more' : b.closest('.foot') ? 'foot' : 'bar')),
    }));
    const page = await openAt(MOTION_URL);
    const first = await motionState(page);
    check('motion: it is on by default, and the control reads Pause Motion in the top line and the footer',
      first.attr === 'on' && first.handle.on === true && same(first.labels, ['Pause Motion', 'Pause Motion', 'Pause Motion']) && same(first.shown, ['bar', 'foot']), JSON.stringify(first));
    const tokens = await page.evaluate(() => { const cs = getComputedStyle(document.documentElement); return ['--m-fast', '--m-mid', '--m-slow', '--m-ease'].map((k) => cs.getPropertyValue(k).trim()); });
    check('motion: the timing tokens are 120ms, 220ms and 420ms with one ease-out curve',
      same(tokens.slice(0, 3), ['120ms', '220ms', '420ms']) && /^cubic-bezier\(/.test(tokens[3]), tokens.join(' | '));
    const barBox = () => page.evaluate(() => { const b = document.querySelector('.bar__nav > [data-motion-toggle]').getBoundingClientRect(), n = document.querySelector('.bar__nav').getBoundingClientRect();
      return [b.left, b.width, n.left, n.width, document.getElementById('notice-top').getBoundingClientRect().height]; });
    const boxOn = await barBox();
    await page.click('.bar__nav > [data-motion-toggle]');
    await settle(page);
    const paused = await motionState(page), boxOff = await barBox();
    check('motion: Pause Motion turns it off, and every copy of the control then reads Play Motion',
      paused.attr === 'off' && paused.handle.on === false && same(paused.labels, ['Play Motion', 'Play Motion', 'Play Motion']), JSON.stringify(paused));
    check('motion: the control keeps its place and width under either label, so nothing in the top line moves', same(boxOn, boxOff), `${boxOn}\n${boxOff}`);
    await page.click('.foot [data-motion-toggle]');
    await settle(page);
    const again = await motionState(page);
    check('motion: Play Motion, here from the footer, turns it back on', again.attr === 'on' && again.handle.on === true && same(again.labels, ['Pause Motion', 'Pause Motion', 'Pause Motion']), JSON.stringify(again));
    const stored = await page.evaluate(() => { try { return [localStorage.length, sessionStorage.length, document.cookie]; } catch (e) { return [0, 0, '']; } });
    check('motion: the choice is kept in memory only: nothing in localStorage, sessionStorage or cookies', same(stored, [0, 0, '']), JSON.stringify(stored));
    await page.reload();
    await page.waitFor(() => !!window.fullCreditKY);
    const reloaded = await motionState(page);
    await page.click('.bar__nav > [data-motion-toggle]');
    await page.reload();
    await page.waitFor(() => !!window.fullCreditKY);
    const forgot = await motionState(page);
    check('motion: a reload starts with motion on again, whatever was picked before', reloaded.attr === 'on' && forgot.attr === 'on', `${reloaded.attr} ${forgot.attr}`);
    check('motion: no page errors', page.errors.length === 0, page.errors.join('\n'));
    await page.close();

    const off = await openAt(PAGE_URL);
    const offState = await motionState(off);
    check('motion: ?motion=off starts with motion off and the control reading Play Motion', offState.attr === 'off' && offState.handle.on === false && same(offState.labels, ['Play Motion', 'Play Motion', 'Play Motion']), JSON.stringify(offState));
    await off.click('.bar__nav > [data-motion-toggle]');
    const offOn = await motionState(off);
    check('motion: with ?motion=off, Play Motion still turns it on', offOn.attr === 'on', JSON.stringify(offOn));
    await off.close();

    const less = await openAt(MOTION_URL, { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const lessState = await motionState(less);
    check('motion: a device that asks for less motion starts with it off', lessState.attr === 'off' && lessState.handle.on === false && same(lessState.labels, ['Play Motion', 'Play Motion', 'Play Motion']), JSON.stringify(lessState));
    await less.close();
    // Asking for less motion while the page is open turns it off too.
    const later = await openAt(MOTION_URL);
    await later.emulateMedia({ features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await settle(later);
    const laterState = await motionState(later);
    check('motion: a device that starts asking for less motion while the page is open turns it off', laterState.attr === 'off', JSON.stringify(laterState));
    await later.close();

    // On a phone the control is under More, and it stays open so the new label can be read.
    const phone = await openAt(MOTION_URL, { width: 390, height: 664, mobile: true });
    const hiddenBar = await motionState(phone);
    await phone.click('#btn-more');
    await phone.click('#more-menu [data-motion-toggle]');
    await settle(phone);
    const inMenu = await phone.evaluate(() => ({ open: !document.getElementById('more-menu').hidden, label: document.querySelector('#more-menu [data-motion-toggle]').textContent,
      attr: document.documentElement.getAttribute('data-motion'), sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
    await phone.press('Escape');
    const shut = await phone.evaluate(() => ({ open: !document.getElementById('more-menu').hidden, focus: document.activeElement && document.activeElement.id }));
    check('motion: on a phone the control is inside More, not in the top line. It turns motion off, the menu stays open on Play Motion, and Escape shuts it',
      same(hiddenBar.shown, ['foot']) && inMenu.open && inMenu.label === 'Play Motion' && inMenu.attr === 'off' && inMenu.sideways <= 0 && !shut.open && shut.focus === 'btn-more',
      `${JSON.stringify(hiddenBar.shown)} ${JSON.stringify(inMenu)} ${JSON.stringify(shut)}`);
    await phone.close();

    // The top line keeps the height it had before the control was added (44px and its border), at every laptop width.
    {
      const tall = [];
      for (const width of [861, 880, 900, 940, 980, 1024, 1100, 1200, 1280, 1366]) {
        const p = await openAt(MOTION_URL, { width, height: 700 });
        const h = await p.evaluate(() => document.getElementById('notice-top').getBoundingClientRect().height);
        if (h !== 45) tall.push(`${width}: ${h}`);
        await p.close();
      }
      check('motion: the top line is still 45px tall with the control in it, from 861 to 1366 wide', tall.length === 0, tall.join(', '));
    }

    // First-screen pieces sit in the same place with motion on and off, once anything that plays on load has ended.
    const PIECES = ['#notice-top', '.bar__note', '.bar__nav', '#btn-open', '#btn-save', '#btn-new', '.book', '.cover', '.plate', '#book-name', '.plate__lede', '#built-for', '.page',
      '#example-banner', '#hero', '#hero-num', '#hero-unit', '#hero-say', '.pick', '.pick label', '.ruler', '#ruler-age', '#ruler-tab', '#ruler-flags', '.flag b', '#paths', '#path-stay', '#path-leave',
      '#path-stay .path__big b', '#path-leave .path__big b', '.paths__go', '#stripbar', '#strip', '#strip-pension', '#strip-ss', '#strip-savings', '#strip-want', '#strip-left', 'nav.steps', '.stepbtn', '#step-1-title', '#s1-lead'];
    const places = (p) => p.evaluate((list) => {
      const out = {};
      for (const sel of list) out[sel] = [...document.querySelectorAll(sel)].map((el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 100) / 100).join(' '); }).join(' | ');
      out.page = document.documentElement.scrollWidth + ' ' + document.documentElement.scrollHeight;
      return out;
    }, PIECES);
    for (const [width, height, mobile] of [[1366, 650, false], [1280, 800, false], [390, 664, true], [320, 568, true]]) {
      const a = await openAt(MOTION_URL, { width, height, mobile }), b = await openAt(PAGE_URL, { width, height, mobile });
      const pa = await places(a), pb = await places(b);
      const moved = Object.keys(pb).filter((k) => pa[k] !== pb[k]);
      check(`motion: at ${width} by ${height} every first-screen piece is in the same place with motion on and off`, moved.length === 0 && Object.keys(pb).length === PIECES.length + 1,
        moved.map((k) => `${k}\n  on:  ${pa[k]}\n  off: ${pb[k]}`).join('\n'));
      await a.close(); await b.close();
    }
  } catch (err) { check('motion: ran to the end', false, err.stack || err); }

  // ---- 26. The motion effects, one at a time ----
  try {
    const page = await openMotion(browser);
    const quiet = await openPage(browser);   // the same page with motion off, to compare the finished state against
    const NUMS = ['#hero-num', '#path-stay-body .path__big b', '#strip-pension', '#strip-savings', '#strip-left'];
    // The number roll. Move the ruler, then read every frame: the count on top, the amount underneath, and the box.
    const rollFrames = (p, moves, frames) => p.evaluate((sels, moves, frames) => new Promise((done) => {
      const ruler = document.getElementById('ruler-age'), seen = [];
      const set = (v) => { ruler.value = String(v); ruler.dispatchEvent(new Event('input', { bubbles: true })); };
      let n = 0;
      const tick = () => {
        if (moves[n] !== undefined && moves[n] !== null) set(moves[n]);
        seen.push(sels.map((sel) => { const el = document.querySelector(sel), over = el.querySelector('.roll'), under = el.querySelector('.rollbox__final'), r = el.getBoundingClientRect();
          return { over: over ? over.textContent : null, hidden: over ? over.getAttribute('aria-hidden') : null, under: under ? under.textContent : null, text: el.textContent, box: [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 100) / 100).join(' ') }; }));
        if (++n < frames) requestAnimationFrame(tick); else done(seen);
      };
      requestAnimationFrame(tick);
    }), NUMS, moves, frames);
    const money = (t) => Number(String(t).replace(/[^0-9]/g, ''));
    await front(page);
    const before = await page.evaluate((sels) => sels.map((sel) => { const el = document.querySelector(sel), r = el.getBoundingClientRect(); return { text: el.textContent, box: [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 100) / 100).join(' ') }; }), NUMS);
    const moves = []; moves[1] = 60; moves[9] = 50;
    const frames = await rollFrames(page, moves, 14);
    await motionSettled(page);
    const after = await page.evaluate((sels) => sels.map((sel) => document.querySelector(sel).textContent), NUMS);
    await quiet.evaluate(() => { const r = document.getElementById('ruler-age'); r.value = '50'; r.dispatchEvent(new Event('input', { bubbles: true })); });
    await settle(quiet);
    const quietAfter = await quiet.evaluate((sels) => sels.map((sel) => document.querySelector(sel).textContent), NUMS);
    const hero = frames.map((f) => f[0]), w60 = workOut({ ...before0(), retireAge: 60 }), w50 = workOut({ ...before0(), retireAge: 50 });
    function before0() { return { birthYear: 1996, entryYear: 2019, entryMonth: 8, service: 7, salary: 52000, raisePct: 2.5, inflPct: 2.5, retireAge: 55, acctBal: 0, suppBal: 0, pastYears: 6, pastPay: 9000, sidePay: 0, spousePIA: 0, claimAge: 67,
      leaveIn: 3, acctChoice: 'leave', nextPayA: 0, workUntilA: 67, nextPayB: 62000, workUntilB: 67, fedBracket: 12, balance: 4000, monthly: 100, returnPct: 6, targetPct: 80, drawPct: 4, plan: 'A' }; }
    const to60 = usd(TG.pensionAt(w60.s, 60).monthly), to50 = usd(TG.pensionAt(w50.s, 50).monthly);
    const mid = hero.slice(3, 9).map((f) => money(f.over));
    check(`roll: moving the ruler to 60 lays a count over the big number that climbs from ${before[0].text} toward ${to60}, while the amount underneath is already ${to60}`,
      before[0].text === '$3,342' && hero[3].under === to60 && hero[3].hidden === 'true' && mid.every((v, i) => v > 3342 && v < money(to60) && (i === 0 || v >= mid[i - 1])) && mid[5] > mid[0],
      JSON.stringify(hero.slice(0, 10).map((f) => [f.over, f.under])));
    // After the second move the count turns round where it stands: never above where it had climbed to, never at the old target.
    const turn = hero.slice(11, 14).map((f) => money(f.over)), peak = Math.max(...hero.slice(3, 11).map((f) => money(f.over)));
    check(`roll: a second move, to 50, starts from the number then showing and heads for ${to50}. It does not finish the first count or wait its turn`,
      hero[11].under === to50 && peak < money(to60) && turn.every((v) => v <= peak && v > money(to50)) && turn[2] < turn[0], JSON.stringify(hero.slice(8, 14).map((f) => [f.over, f.under])));
    const sizes = NUMS.map((sel, i) => [sel, before[i].box, [...new Set(frames.map((f) => f[i].box))]]);
    check('roll: while they count, the big number, the Stay amount and the summary amounts keep the same box, to the hundredth of a pixel',
      sizes.every(([, was, seen]) => seen.length === 1 && seen[0] === was), sizes.map(([sel, was, seen]) => `${sel}: ${was} -> ${seen.join(' / ')}`).join('\n'));
    check('roll: the Stay amount and the summary amounts count too', [1, 2, 3, 4].every((i) => frames.some((f) => f[i].over !== null)), JSON.stringify(frames[4].map((f) => f.over)));
    check('roll: once it ends, each amount is plain text again and reads the same as with motion off', same(after, quietAfter) && after[0] === to50, `${after}\n${quietAfter}`);
    await front(quiet);
    const offFrames = await rollFrames(quiet, [, 62], 8);
    await front(page);
    check('roll: with motion off no count appears, and the new amount is simply shown', offFrames.every((f) => f.every((x) => x.over === null)) && offFrames[3][0].text === usd(TG.pensionAt(w60.s, 62).monthly),
      JSON.stringify(offFrames.map((f) => f[0])));
    // The milestone flags. The example's flags stand at 34, 44 and 50, and both pages have the marker at 50.
    {
      const flagState = (p, to) => p.evaluate((to) => new Promise((done) => {
        const ruler = document.getElementById('ruler-age'), flags = [...document.querySelectorAll('#ruler-flags .flag')];
        // Left edge and size only: the sentence above the ruler can gain or lose a line as the age changes, which moves the ruler down or up.
        const box = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.width, r.height].map((x) => Math.round(x * 100) / 100).join(' '); };
        const rest = flags.map((f) => box(f.firstChild));
        ruler.value = String(to); ruler.dispatchEvent(new Event('input', { bubbles: true }));
        let n = 0, peak = 1;
        const moving = [];
        const tick = () => {
          const anims = document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.ruler'));
          for (const a of anims) { const t = a.effect.target, age = t.dataset.age || (t.closest('.flag') || {}).dataset?.age || 'tick ' + ([...t.parentNode.children].indexOf(t) + Number(ruler.min)); moving.push(age + (a.effect.pseudoElement || '') + ' x' + (a.effect.getComputedTiming().iterations)); }
          for (const f of flags) { const m = new DOMMatrix(getComputedStyle(f.firstChild).transform); peak = Math.max(peak, m.a); }
          if (++n < 40) requestAnimationFrame(tick); else done({ ages: flags.map((f) => f.dataset.age), moving: [...new Set(moving)].sort(), peak: Math.round(peak * 100) / 100, rest, after: flags.map((f) => box(f.firstChild)), left: document.getAnimations().length });
        };
        requestAnimationFrame(tick);
      }), to);
      await front(page);
      const away = await flagState(page, 47), up = await flagState(page, 52), down = await flagState(page, 49);
      await front(quiet);
      const off = await flagState(quiet, 47);
      await front(page);
      const POP = ['50 x1', '50::after x1', 'tick 50::before x1'];
      check('flags: sliding the marker up from 47 to 52 pops the flag at 50 once, with its mark and the ruler tick under it. The flags at 34 and 44 do not move',
        same(up.ages, ['34', '44', '50']) && same(up.moving, POP) && up.peak > 1.05 && up.peak <= 1.12, JSON.stringify(up));
      check('flags: sliding back down past 50 does nothing: a flag pops only on the way up. Sliding off a flag the marker was standing on does nothing either',
        down.moving.length === 0 && down.peak === 1 && away.moving.length === 0 && away.peak === 1, `${JSON.stringify(down)}\n${JSON.stringify(away)}`);
      const upAgain = await flagState(page, 53);
      check('flags: going up past 50 a second time pops it again', same(upAgain.moving, POP), JSON.stringify(upAgain));
      check('flags: afterwards every flag is where it was and nothing is running', same(up.rest, up.after) && same(down.rest, down.after) && up.left === 0 && down.left === 0, JSON.stringify(down));
      check('flags: with motion off no flag moves', off.moving.length === 0 && off.peak === 1, JSON.stringify(off));
      await motionSettled(page);
    }
    // The comparison glide, in Step 2 with See Every Number open.
    {
      for (const p of [page, quiet]) {
        await p.click('.stepbtn[data-step="2"]');
        await p.evaluate(() => { document.getElementById('even-all').open = true; });
        await settle(p);
      }
      await motionSettled(page);
      const evenText = (p) => p.evaluate(() => ['even-say', 'give-stay', 'give-leave', 'even-grid', 'even-live', 'even-where'].map((id) => document.getElementById(id).textContent.replace(/\s+/g, ' ').trim()));
      const glide = (p, press) => p.evaluate((press) => new Promise((done) => {
        const seen = [], q = (s) => document.querySelector(s), box = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 100) / 100).join(' '); };
        const key = () => [...document.querySelectorAll('#even-grid .is-key .even__amt b')];
        const boxes0 = key().map(box).join(' | ');
        press === 'claim' ? q('#claim-seg input[value="62"]').click() : q('#stop-up').click();
        let n = 0;
        const tick = () => {
          const say = q('#even-say'), ghost = say.querySelector('.ghost'), k = key();
          seen.push({ counts: k.map((b) => (b.querySelector('.roll') ? b.querySelector('.roll').textContent : null)), under: k.map((b) => (b.querySelector('.rollbox__final') || b).textContent), boxes: k.map(box).join(' | '),
            ghost: ghost ? { text: ghost.textContent, hidden: ghost.getAttribute('aria-hidden'), pos: getComputedStyle(ghost).position, opacity: Number(getComputedStyle(ghost).opacity) } : null,
            line: say.querySelector('.even__line') ? Number(getComputedStyle(say.querySelector('.even__line')).opacity) : null, live: q('#even-live').textContent,
            fading: [...document.querySelectorAll('#give-stay li, #give-leave li, .even__none')].filter((li) => Number(getComputedStyle(li).opacity) < 1).length });
          if (++n < 8) requestAnimationFrame(tick); else done({ boxes0, seen });
        };
        requestAnimationFrame(tick);
      }), press);
      const was = await evenText(page);
      await front(page);
      const g = await glide(page, 'stop'), f = g.seen[2];
      await motionSettled(page);
      await quiet.click('#stop-up');
      await settle(quiet);
      const now = await evenText(page), want = await evenText(quiet);
      const wantTotals = await quiet.evaluate(() => [...document.querySelectorAll('#even-grid .is-key .even__amt b')].map((b) => b.textContent));
      check('glide: one year later in Stop Working At, the two totals in the table count toward their new amounts, which are already underneath, in boxes that do not change',
        f.counts.every((c) => c !== null) && same(f.under, wantTotals) && wantTotals.length === 2 && g.seen.slice(1).every((x) => x.boxes === g.seen[1].boxes),
        JSON.stringify(g.seen.map((x) => [x.counts, x.under])));
      check('glide: the old headline fades out over the new one as it fades in. The copy is hidden from screen readers, takes no room, and is not in what they are told',
        !!f.ghost && f.ghost.text === was[0] && f.ghost.hidden === 'true' && f.ghost.pos === 'absolute' && f.ghost.opacity < 1 && f.line !== null && f.line < 1 && f.live.endsWith(want[0]) && !f.live.includes(was[0]),
        JSON.stringify(f));
      check('glide: once it ends, the headline, both boxes and the table read the same as with motion off, and the copy of the old headline is gone', same(now, want) && now[0] !== was[0], `${now[0]}\n${want[0]}`);
      await front(page);
      const g2 = await glide(page, 'claim');
      await motionSettled(page);
      await quiet.click('#claim-seg input[value="62"]');
      await settle(quiet);
      const now2 = await evenText(page), want2 = await evenText(quiet);
      check('glide: picking 62 for Social Security does the same, a box line with new words fades in, and it ends the same as with motion off',
        g2.seen[2].counts.some((c) => c !== null) && !!g2.seen[2].ghost && g2.seen.some((x) => x.fading > 0) && same(now2, want2) && now2[3] !== now[3], JSON.stringify(g2.seen[2]));
      for (const p of [page, quiet]) { await p.click('.stepbtn[data-step="1"]'); await settle(p); }
    }
    // The bars. Step 1's chart is below the first screen, so it has not been seen yet on either page.
    {
      const chart = (p) => p.evaluate(() => new Promise((done) => {
        const cols = () => [...document.querySelectorAll('#c1-plot path.col')], tall = () => cols().map((c) => Math.round(c.getBoundingClientRect().height * 10) / 10);
        const seen = [];
        document.getElementById('c1-plot').scrollIntoView({ block: 'center' });
        let n = 0;
        const tick = () => {
          const anims = document.getAnimations().filter((a) => a.effect.target.matches && a.effect.target.matches('#c1-plot path.col'));
          seen.push({ running: anims.length, once: anims.every((a) => a.effect.getComputedTiming().iterations === 1), tall: tall() });
          if (++n < 60) requestAnimationFrame(tick); else done(seen);
        };
        requestAnimationFrame(tick);
      }));
      // The flag checks left the two markers on different ages. Put both back on 55 so the two charts are the same.
      for (const p of [page, quiet]) { await p.evaluate(() => { const r = document.getElementById('ruler-age'); r.value = '55'; r.dispatchEvent(new Event('input', { bubbles: true })); }); await settle(p); }
      await motionSettled(page);
      // A page opened for this, so its chart has not been in view yet whatever the checks above scrolled past.
      const fresh = await openMotion(browser);
      await front(fresh);
      // How many animations a part of the page has on its busiest frame over the next n frames, after an optional scroll.
      const busiest = (p, sel, n, by = 0) => p.evaluate(({ sel, n, by }) => new Promise((done) => {
        if (by) window.scrollBy(0, by);
        let most = 0, i = 0;
        const tick = () => {
          most = Math.max(most, document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest(sel)).length);
          if (++i < n) requestAnimationFrame(tick);
          else { const r = document.querySelector(sel).getBoundingClientRect(); done({ most, seen: r.bottom > 0 && r.top < innerHeight }); }
        };
        requestAnimationFrame(tick);
      }), { sel, n, by });
      // Scroll so that no part of a piece is in the window: just above its top edge, or just below its foot if the page cannot scroll that far.
      const outOfView = (p, sel) => p.evaluate((sel) => new Promise((done) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        window.scrollBy(0, r.bottom + 4);
        if (document.querySelector(sel).getBoundingClientRect().bottom > 0) window.scrollBy(0, document.querySelector(sel).getBoundingClientRect().top - innerHeight - 4);
        requestAnimationFrame(() => requestAnimationFrame(() => { const q = document.querySelector(sel).getBoundingClientRect(); done(q.bottom <= 0 || q.top >= innerHeight); }));
      }), sel);
      const grow = await chart(fresh);
      await motionSettled(fresh);
      // A small scroll down and back up, with part of the chart in the window the whole time.
      const nudge = [await busiest(fresh, '#c1-plot', 20, 90), await busiest(fresh, '#c1-plot', 20, -90)];
      const gone = await outOfView(fresh, '#c1-plot'), again = await chart(fresh);
      await motionSettled(fresh);
      const goneTwice = await outOfView(fresh, '#c1-plot'), twice = await chart(fresh);
      await front(quiet);
      const flat = await chart(quiet), flatOut = await outOfView(quiet, '#c1-plot'), flatAgain = await chart(quiet);
      await front(fresh);
      const last = grow[grow.length - 1].tall, low = grow.filter((f) => f.running > 0), lowAgain = again.filter((f) => f.running > 0), lowTwice = twice.filter((f) => f.running > 0);
      check('bars: the first time the pension chart comes into view its bars grow from zero, each once, and end at the heights they have with motion off',
        low.length > 5 && low.every((f) => f.once) && low[1].tall.every((h, i) => h < last[i]) && same(last, flat[flat.length - 1].tall) && grow[grow.length - 1].running === 0 && last.length > 10,
        `frames growing: ${low.length}, early: ${low[1] && low[1].tall.slice(0, 6)}, end: ${last.slice(0, 6)}, off: ${flat[flat.length - 1].tall.slice(0, 6)}`);
      check('bars: a small scroll down and back up, with part of the chart still in the window, does not play it again',
        nudge.every((n) => n.most === 0 && n.seen), JSON.stringify(nudge));
      check('bars: once the chart has fully left the window, coming back plays it again, and again the next time, each bar once, ending at the same heights',
        gone && goneTwice && lowAgain.length > 5 && lowAgain.every((f) => f.once) && lowAgain[1].tall.every((h, i) => h < last[i]) && same(again[again.length - 1].tall, last) && again[again.length - 1].running === 0 &&
        lowTwice.length > 5 && same(twice[twice.length - 1].tall, last),
        `left: ${gone}, frames growing: ${lowAgain.length} then ${lowTwice.length}, end: ${again[again.length - 1].tall.slice(0, 6)}`);
      check('bars: with motion off the bars never move, the first time or after leaving the window and coming back',
        flatOut && flat.concat(flatAgain).every((f) => f.running === 0 && same(f.tall, flat[0].tall)), `${flat.filter((f) => f.running).length} ${flatAgain.filter((f) => f.running).length}`);
      // Step 3's income bars: every part grows from the left, and the hatched part waits for the others.
      const income = (p) => p.evaluate(() => new Promise((done) => {
        document.querySelector('.stepbtn[data-step="3"]').click();
        const out = { delays: [], running: 0 };
        let n = 0;
        const tick = () => {
          for (const a of document.getAnimations()) { const t = a.effect.target; if (t.matches && t.matches('#c4-rows .part')) { out.running++; out.delays.push([t.classList.contains('f-left') ? 'left' : 'solid', [...t.parentNode.parentNode.parentNode.parentNode.children].indexOf(t.parentNode.parentNode.parentNode), a.effect.getTiming().delay].join(' ')); } }
          if (++n < 70) requestAnimationFrame(tick);
          else done({ running: out.running, delays: [...new Set(out.delays)].sort(), wide: [...document.querySelectorAll('#c4-rows .part')].map((x) => Math.round(x.getBoundingClientRect().width * 10) / 10), left: document.getAnimations().filter((a) => a.effect.target.matches && a.effect.target.matches('.part')).length });
        };
        requestAnimationFrame(tick);
      }));
      const inc = await income(fresh);
      await front(quiet);
      const incOff = await income(quiet);
      await front(page);
      const rowsOf = [...new Set(inc.delays.map((d) => d.split(' ')[1]))];
      const lastInRow = rowsOf.every((row) => { const mine = inc.delays.filter((d) => d.split(' ')[1] === row).map((d) => [d.split(' ')[0], Number(d.split(' ')[2])]); const left = mine.filter((d) => d[0] === 'left'); return left.every((l) => mine.every((d) => d[0] === 'left' || d[1] < l[1])); });
      check('bars: in Step 3 the income bars fill from the left one source after another, and the hatched Left To Plan For part starts last',
        inc.running > 0 && inc.delays.some((d) => d.startsWith('left')) && lastInRow && same(inc.wide, incOff.wide) && inc.left === 0 && incOff.running === 0, JSON.stringify(inc.delays));
      // Step 3's bars play again after leaving the window, and after the step is closed and opened again. A small scroll does not.
      {
        const sel = '#c4-rows .cov__bar';
        await fresh.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel);
        await motionSettled(fresh);
        const small = await busiest(fresh, sel, 20, 60), out3 = await outOfView(fresh, sel);
        await fresh.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel);
        const back3 = await busiest(fresh, sel, 20);
        await motionSettled(fresh);
        await fresh.evaluate((sel) => { document.querySelector('.stepbtn[data-step="1"]').click(); document.querySelector('.stepbtn[data-step="3"]').click(); document.querySelector(sel).scrollIntoView({ block: 'center' }); }, sel);
        const reopened = await busiest(fresh, sel, 20);
        await motionSettled(fresh);
        // Step 2's credits bar, the same way.
        await fresh.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); document.querySelector('.meter svg').scrollIntoView({ block: 'center' }); });
        const credits = await busiest(fresh, '.meter', 20);
        await motionSettled(fresh);
        const outM = await outOfView(fresh, '.meter');
        await fresh.evaluate(() => document.querySelector('.meter svg').scrollIntoView({ block: 'center' }));
        const creditsAgain = await busiest(fresh, '.meter', 20);
        await motionSettled(fresh);
        await fresh.evaluate(() => document.querySelector('.stepbtn[data-step="3"]').click());
        await settle(fresh);
        check('bars: Step 3\'s income bars and Step 2\'s credits bar play again once they have fully left the window, and when their step is closed and opened again, but not for a small scroll',
          small.most === 0 && small.seen && out3 && back3.most > 0 && reopened.most > 0 && credits.most > 0 && outM && creditsAgain.most > 0, JSON.stringify({ small, out3, back3, reopened, credits, outM, creditsAgain }));
      }
      check('bars: no page errors', fresh.errors.length === 0, fresh.errors.join('\n'));
      await fresh.close();
      await quiet.click('.stepbtn[data-step="1"]'); await quiet.evaluate(() => window.scrollTo(0, 0)); await settle(quiet);
      await motionSettled(page);
    }
    // Show Your Work, on a page opened for it so the card has not been in view yet.
    {
      const work = (p) => p.evaluate(() => new Promise((done) => {
        const rows = () => [...document.querySelectorAll('#s1-formula dl.facts > div')], labels = rows().map((r) => r.querySelector('dt').textContent);
        const seen = [], t0 = performance.now();
        document.getElementById('s1-formula').scrollIntoView({ block: 'center' });
        let n = 0;
        const tick = () => {
          const anims = document.getAnimations().filter((a) => a.effect.target.closest && a.effect.target.closest('#s1-formula'));
          seen.push({ t: Math.round(performance.now() - t0), running: anims.length, once: anims.every((a) => a.effect.getComputedTiming().iterations === 1),
            strokes: anims.filter((a) => a.effect.pseudoElement === '::before').length, show: rows().map((r) => Math.round(Number(getComputedStyle(r).opacity) * 100) / 100) });
          if (++n < 130) requestAnimationFrame(tick); else done({ labels, seen, text: document.getElementById('s1-formula').textContent });
        };
        requestAnimationFrame(tick);
      }));
      const fresh = await openMotion(browser);
      const inPage = await fresh.evaluate(() => [...document.querySelectorAll('#s1-formula dl.facts > div')].map((r) => [r.querySelector('dt').textContent, r.getClientRects().length > 0, getComputedStyle(r).opacity]));
      await front(fresh);
      const w = await work(fresh), again = await fresh.evaluate(() => new Promise((done) => { window.scrollTo(0, 0); requestAnimationFrame(() => requestAnimationFrame(() => done(true))); })).then(() => work(fresh));
      await front(quiet);
      const flat = await work(quiet);
      await front(page);
      const live = w.seen.filter((f) => f.running > 0), n = w.labels.length, took = live.length ? live[live.length - 1].t - live[0].t : 0;
      // The frame at which each row is first fully shown. They must come in order, the pension last.
      const full = w.labels.map((_, i) => w.seen.findIndex((f, k) => k >= w.seen.indexOf(live[0]) && f.show[i] === 1 && w.seen.slice(k).every((g) => g.show[i] === 1)));
      check('show your work: every row of How This Pension Is Figured is in the page, shown, before anything plays',
        inPage.length === n && n >= 4 && inPage.every((r) => r[1] && r[2] === '1') && w.labels[n - 1] === 'Pension', JSON.stringify(inPage));
      check('show your work: the first time the card comes into view its rows appear one after another, each once, and the last to arrive is the pension',
        live.length > 20 && live.every((f) => f.once) && live.some((f) => f.show[0] > 0 && f.show[n - 1] === 0) && full.every((k, i) => k > 0 && (i === 0 || k > full[i - 1])) && live.some((f) => f.strokes > 0),
        `rows: ${w.labels.join(', ')}\nfirst fully shown at frame: ${full}\n${JSON.stringify(live.slice(0, 3))}`);
      check(`show your work: it takes about 1.2 seconds (${took}ms here) and ends with every row shown and nothing running`,
        took >= 1000 && took <= 1500 && w.seen[w.seen.length - 1].running === 0 && w.seen[w.seen.length - 1].show.every((o) => o === 1), `${took}ms`);
      check('show your work: it does not play a second time, never plays with motion off, and the card reads the same either way',
        again.seen.every((f) => f.running === 0) && flat.seen.every((f) => f.running === 0 && f.show.every((o) => o === 1)) && w.text === flat.text, `${again.seen.filter((f) => f.running).length} ${flat.seen.filter((f) => f.running).length}`);
      check('show your work: no page errors', fresh.errors.length === 0, fresh.errors.join('\n'));
      await fresh.close();
      await quiet.evaluate(() => window.scrollTo(0, 0));
    }
    // Play The Years, on the example with the comparison at the age it opens on.
    {
      // Two pages opened for this, so the stop age and the Social Security age are the ones the page starts on.
      const yp = await openMotion(browser), yq = await openPage(browser);
      const EX = (await snapshot(yq)).data, w = workOut(EX);
      const paths = (stop, claim) => ({ stay: TG.evalPlan(stayIn({ ...w.s, retireAge: stop, nextPayA: 0, claimAge: claim }), 'A'), leave: TG.evalPlan({ ...w.s, workUntilB: stop, claimAge: claim }, 'B') });
      // The stretches of ages at which a part of the income is at least half a dollar, in the words a band's title uses.
      const runsOf = (e, key, stop) => { const out = []; let open = null; for (let a = stop; a <= 85; a++) { if (e.at(a)[key] >= 0.5) { if (open) open[1] = a; else out.push(open = [a, a]); } else open = null; } return out.map((r) => (r[1] >= 85 ? `from ${r[0]}` : `from ${r[0]} to ${r[1]}`)); };
      const NAMES = { pension: 'Pension', ss: 'Social Security', savings: 'Savings', gap: 'Left To Plan For' };
      const wantBands = (e, stop) => Object.keys(NAMES).flatMap((k) => runsOf(e, k, stop).map((r) => `${NAMES[k]} ${r}`));
      const read = (p) => p.evaluate(() => {
        const q = (s) => document.querySelector(s), years = q('#years'), marks = [...document.querySelectorAll('.years__mark')], input = q('#years-age');
        const track = (id) => { const svg = q(`#years-svg-${id} svg`), box = q(`#years-svg-${id}`); return { names: [...box.querySelectorAll('text.yname')].map((t) => t.textContent), bands: [...svg.querySelectorAll('rect title')].map((t) => t.textContent),
          classes: [...new Set([...svg.querySelectorAll('rect[class^="f-"]')].map((r) => r.getAttribute('class')))], label: svg.getAttribute('aria-label'), ticks: svg.querySelectorAll('line.ytick').length,
          starts: [...svg.querySelectorAll('rect[class^="f-"]')].map((r) => Math.round(r.getBoundingClientRect().left)), nameAt: [...box.querySelectorAll('text.yname')].map((t) => Math.round(t.getBoundingClientRect().left)) }; };
        const mid = (el) => { const r = el.getBoundingClientRect(); return Math.round((r.left + r.width / 2) * 10) / 10; };
        const tickAt = (age) => { const lines = [...q('#years-svg-stay svg').querySelectorAll('line.ytick')]; return mid(lines[age - Number(input.min)]); };
        return { shown: years.getClientRects().length > 0, inCard: !!years.closest('#s2-even'), after: years.previousElementSibling.className, before: years.nextElementSibling.id,
          title: q('#years-title').textContent, titleTag: q('#years-title').tagName, button: q('#years-play').textContent, heads: [...document.querySelectorAll('.ytrack__name')].map((n) => n.textContent),
          min: input.min, max: input.max, value: input.value, valuetext: input.getAttribute('aria-valuetext'), labelled: input.getAttribute('aria-labelledby'), tab: q('#years-tab').textContent,
          sums: [q('#years-sum-stay').textContent, q('#years-sum-leave').textContent], said: [q('#years-say-stay').textContent, q('#years-say-leave').textContent],
          marks: marks.map(mid), markAge: tickAt(Number(q('#years-tab').textContent)), stay: track('stay'), leave: track('leave'),
          running: document.getAnimations().filter((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark')).map((a) => [a.effect.getTiming().duration, a.effect.getTiming().easing, a.effect.getComputedTiming().iterations].join(' ')),
          table85: [...document.querySelectorAll('#even-grid .even__row')].filter((r) => r.querySelector('.even__label') && r.querySelector('.even__label').textContent.startsWith('Each month at 85')).flatMap((r) => [...r.querySelectorAll('.even__amt b')].map((b) => b.textContent)),
          sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      for (const p of [yp, yq]) { await p.click('.stepbtn[data-step="2"]'); await settle(p); }
      await motionSettled(yp);
      await front(yp);
      const stop = Number(await fieldText(yp, 'f-stopAt')), e = paths(stop, 67), still = await read(yp);
      check('play the years: the block is in the comparison card between the two boxes and See Every Number, headed "Play The Years", with a track each for Stay Teaching and Leave Teaching',
        still.shown && still.inCard && still.after === 'even__gives' && still.before === 'even-all' && still.title === 'Play The Years' && still.titleTag === 'H4' && same(still.heads, ['Stay Teaching', 'Leave Teaching']) && still.button === 'Play The Years',
        JSON.stringify({ ...still, stay: 0, leave: 0 }));
      const cap = await yp.evaluate(() => { const c = document.getElementById('years-cap'), r = c.getBoundingClientRect(), tab = document.getElementById('years-tab').getBoundingClientRect(), plot = document.getElementById('years-plot').getBoundingClientRect();
        return { text: c.textContent, tag: c.tagName, last: c === document.getElementById('years').lastElementChild, afterPlot: c.previousElementSibling.id, belowTab: r.top >= tab.bottom - 0.5, belowPlot: r.top >= plot.bottom - 0.5, shown: r.width > 0 && r.height > 0 }; });
      check('play the years: under the tracks, clear of the marker\'s tab, one caption reads "The marker shows one month at that age. The sentence above adds up every month through 85."',
        cap.text === 'The marker shows one month at that age. The sentence above adds up every month through 85.' && cap.tag === 'P' && cap.last && cap.afterPlot === 'years-plot' && cap.belowTab && cap.belowPlot && cap.shown, JSON.stringify(cap));
      check(`play the years: each track runs from the stop age in the box, ${stop}, to 85, with a tick for every age`,
        still.min === String(stop) && still.max === '85' && still.stay.ticks === 85 - stop + 1 && still.leave.ticks === 85 - stop + 1 && still.stay.label.startsWith(`Stay Teaching, ages ${stop} to 85: `), JSON.stringify([still.min, still.max, still.stay.ticks, still.stay.label]));
      check('play the years: every band is named in words above it, and starts at the age calc.js starts that check, on both tracks',
        same(still.stay.bands, wantBands(e.stay, stop)) && same(still.leave.bands, wantBands(e.leave, stop)) && still.stay.names.length === still.stay.classes.length && still.leave.names.length === still.leave.classes.length
        && still.leave.names.includes('Social Security') && still.leave.classes.includes('f-left') && still.stay.names.every((n) => Object.values(NAMES).includes(n)),
        `${still.stay.bands.join('; ')}\nwant ${wantBands(e.stay, stop).join('; ')}\n${still.leave.bands.join('; ')}\nwant ${wantBands(e.leave, stop).join('; ')}`);
      const at85 = [usd(e.stay.at(85).total), usd(e.leave.at(85).total)];
      check(`play the years: the marker rests at the stop age, ${stop}, and each track gives that path's total there from calc.js, ${usd(e.stay.at(stop).total)} and ${usd(e.leave.at(stop).total)}`,
        still.value === String(stop) && still.tab === String(stop) && same(still.sums, [usd(e.stay.at(stop).total), usd(e.leave.at(stop).total)]) && same(still.said, still.sums) && same(still.table85, at85)
        && still.valuetext === `Age ${stop}. Stay Teaching ${still.sums[0]} a month. Leave Teaching ${still.sums[1]} a month.` && still.labelled === 'years-title' && still.marks.every((m) => Math.abs(m - still.markAge) <= 0.6),
        JSON.stringify({ sums: still.sums, said: still.said, table: still.table85, valuetext: still.valuetext, marks: still.marks, at: still.markAge }));
      // Press the button and read the run every 400ms.
      await yp.click('#years-play');
      const run = [];
      const t0 = Date.now();
      for (let i = 0; i < 20; i++) { run.push({ t: Date.now() - t0, ...(await yp.evaluate(() => ({ tab: Number(document.getElementById('years-tab').textContent), sums: [document.getElementById('years-sum-stay').textContent, document.getElementById('years-sum-leave').textContent],
        said: document.getElementById('years-say-stay').textContent, value: document.getElementById('years-age').value, button: document.getElementById('years-play').textContent,
        running: document.getAnimations().filter((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark')).map((a) => [a.effect.getTiming().duration, a.effect.getTiming().easing, a.effect.getComputedTiming().iterations].join(' ')) }))) }); if (!run[run.length - 1].running.length && i > 2) break; await new Promise((r) => setTimeout(r, 400)); }
      const going = run.filter((f) => f.running.length), took = run.find((f) => !f.running.length && f.t > 1000);
      check('play the years: the button moves the marker from the stop age to 85 once, in about six seconds, both halves together, and the totals follow calc.js at every age it passes',
        going.length >= 10 && going.every((f) => same(f.running, ['6000 linear 1', '6000 linear 1'])) && going[0].tab <= stop + 3 && going.every((f, i) => i === 0 || f.tab >= going[i - 1].tab)
        && going.every((f) => same(f.sums, [usd(e.stay.at(f.tab).total), usd(e.leave.at(f.tab).total)])) && !!took && took.t >= 5500 && took.t <= 7500,
        JSON.stringify(run.map((f) => [f.t, f.tab, f.sums.join(' '), f.running.length])));
      check('play the years: while it runs, what a screen reader is given is already the figures for 85, where the run ends. When it ends the marker is at 85, nothing is running and the button reads "Replay"',
        going.every((f) => f.said === at85[0] && f.value === '85' && f.button === 'Play The Years') && !!took && took.tab === 85 && took.button === 'Replay' && same(took.sums, at85), JSON.stringify(took));
      // A hand on the marker takes over from a run. Arrow keys move it a year at a time.
      await yp.click('#years-play');
      // Take over once the run is well under way: the marker three ages past the stop age, still running.
      await until(yp, () => Number(document.getElementById('years-tab').textContent) >= Number(document.getElementById('years-age').min) + 3
        && document.getAnimations().filter((a) => a.effect.target.classList && a.effect.target.classList.contains('years__mark')).length === 2, null, 600);
      await yp.evaluate(() => document.getElementById('years-age').focus());
      const midRun = await read(yp);
      await yp.press('ArrowRight');
      const afterKey = await read(yp);
      await yp.press('ArrowLeft'); await yp.press('ArrowLeft');
      const afterLeft = await read(yp);
      const ring = await yp.evaluate(() => { const i = document.getElementById('years-age'); return { focus: document.activeElement === i, visible: i.matches(':focus-visible'), shadow: getComputedStyle(document.querySelector('.years__mark')).boxShadow }; });
      check('play the years: an arrow key during a run stops it at the age showing and moves one year from there, and the keys keep moving it with the totals following',
        midRun.running.length === 2 && afterKey.running.length === 0 && Number(afterKey.tab) >= Number(midRun.tab) + 1 && Number(afterKey.tab) <= Number(midRun.tab) + 3 && afterKey.value === afterKey.tab
        && Number(afterLeft.tab) === Number(afterKey.tab) - 2 && same(afterLeft.sums, [usd(e.stay.at(Number(afterLeft.tab)).total), usd(e.leave.at(Number(afterLeft.tab)).total)]) && same(afterLeft.said, afterLeft.sums)
        && afterLeft.marks.every((m) => Math.abs(m - afterLeft.markAge) <= 0.6) && afterLeft.button === 'Replay',
        JSON.stringify([midRun.tab, afterKey.tab, afterLeft.tab, afterLeft.sums, afterLeft.marks, afterLeft.markAge]));
      check('play the years: the marker shows keyboard focus with the same white gap and blue ring as the first ruler', ring.focus && ring.visible && /rgb\(47, 109, 181\)/.test(ring.shadow) && /rgb\(255, 255, 255\)/.test(ring.shadow), JSON.stringify(ring));
      // Dragging: a real press on the track at 70, then a move to 60 with the button held.
      const spot = (age) => yp.evaluate((age) => { const svg = document.querySelector('#years-svg-stay svg'), lines = [...svg.querySelectorAll('line.ytick')], r = lines[age - Number(document.getElementById('years-age').min)].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 30 }; }, age);
      await yp.evaluate(() => document.getElementById('years').scrollIntoView({ block: 'center' }));
      const at70 = await spot(70), at60 = await spot(60);
      const mouse = (type, at, buttons) => yp._send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 });
      await mouse('mouseMoved', at70, 0); await mouse('mousePressed', at70, 1);
      const pressed = await read(yp);
      await mouse('mouseMoved', at60, 1);
      const dragged = await read(yp);
      await mouse('mouseReleased', at60, 0);
      check('play the years: pressing on a track puts the marker on that age, and dragging carries it along, with each total from calc.js',
        pressed.tab === '70' && dragged.tab === '60' && same(dragged.sums, [usd(e.stay.at(60).total), usd(e.leave.at(60).total)]) && dragged.marks.every((m) => Math.abs(m - dragged.markAge) <= 0.6), JSON.stringify([pressed.tab, dragged.tab, dragged.sums]));
      // A new stop age starts the block over. The Social Security picker redraws the bands and keeps the marker.
      await yp.click('#stop-up');
      await motionSettled(yp);
      const moved = await read(yp), e2 = paths(stop + 1, 67);
      await yp.evaluate(() => { const i = document.getElementById('years-age'); i.value = '66'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#claim-seg input[value="62"]').click(); });
      await motionSettled(yp);
      const picked = await read(yp), e3 = paths(stop + 1, 62);
      check('play the years: a new stop age starts it over with the marker resting on that age and the button reading "Play The Years" again',
        moved.min === String(stop + 1) && moved.tab === String(stop + 1) && moved.value === String(stop + 1) && moved.button === 'Play The Years' && same(moved.sums, [usd(e2.stay.at(stop + 1).total), usd(e2.leave.at(stop + 1).total)]) && same(moved.leave.bands, wantBands(e2.leave, stop + 1)), JSON.stringify([moved.min, moved.tab, moved.button, moved.sums]));
      check('play the years: the Social Security picker moves the Social Security band to the age picked and the totals with it, and the marker stays on its age',
        picked.tab === '66' && same(picked.leave.bands, wantBands(e3.leave, stop + 1)) && picked.leave.bands.includes('Social Security from 62') && same(picked.sums, [usd(e3.stay.at(66).total), usd(e3.leave.at(66).total)]), JSON.stringify([picked.tab, picked.leave.bands, picked.sums]));
      // Motion off: still, the marker at the stop age, and it can be moved. The button goes straight to where a run ends.
      await front(yq);
      const off = await read(yq);
      await yq.evaluate(() => { const i = document.getElementById('years-age'); i.value = '64'; i.dispatchEvent(new Event('input', { bubbles: true })); });
      const offMoved = await read(yq);
      await yq.click('#years-play');
      const offPlayed = await read(yq);
      check(`play the years: with motion off the block is still, the marker resting at the stop age, ${stop}, with the button reading "Play The Years". It can be moved, and the button puts it straight at 85 and reads "Replay", with nothing running`,
        off.tab === String(stop) && off.value === String(stop) && off.button === 'Play The Years' && same(off.sums, still.sums) && same(off.stay.bands, still.stay.bands) && offMoved.tab === '64' && same(offMoved.sums, [usd(e.stay.at(64).total), usd(e.leave.at(64).total)])
        && offPlayed.tab === '85' && offPlayed.button === 'Replay' && off.running.length + offMoved.running.length + offPlayed.running.length === 0, JSON.stringify([off.tab, offMoved.tab, offMoved.sums, offPlayed.tab, offPlayed.button]));
      // Hidden with the comparison, and inside the yp at phone widths with motion on.
      await yq.click('#btn-new');
      await settle(yq);
      const blank = await yq.evaluate(() => ({ card: document.getElementById('s2-even').hidden, years: document.getElementById('years').getClientRects().length }));
      check('play the years: when the comparison is hidden, on a blank plan, the block is hidden with it', blank.card === true && blank.years === 0, JSON.stringify(blank));
      await yq.evaluate(() => document.querySelector('[data-show-example]').click());
      await settle(yq);
      for (const width of [320, 390]) {
        const phone = await browser.newPage({ width, height: 664, mobile: true });
        await phone.goto(MOTION_URL + '#step-2');
        await phone.waitFor(() => !!window.fullCreditKY);
        await endIntro(phone);
        await front(phone);
        const seen = await read(phone);
        await phone.click('#years-play');
        // Read while it runs: once the marker has moved past the stop age.
        await until(phone, () => document.getElementById('years-tab').textContent !== document.getElementById('years-age').min, null, 600);
        const mid = await phone.evaluate(() => ({ sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth, marks: [...document.querySelectorAll('.years__mark')].map((m) => { const r = m.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }),
          wide: document.documentElement.clientWidth, names: [...document.querySelectorAll('#years text.yname')].every((t) => { const r = t.getBoundingClientRect(), s = t.ownerSVGElement.getBoundingClientRect(); return r.left >= s.left - 0.5 && r.right <= s.right + 0.5; }) }));
        check(`play the years: at ${width} wide it fits with no sideways scroll, at rest and while it runs, and every band name stays on its track`,
          seen.shown && seen.sideways <= 0 && mid.sideways <= 0 && mid.names && mid.marks.every((m) => m[0] >= 0 && m[1] <= mid.wide) && seen.leave.names.length >= 3, JSON.stringify({ sideways: [seen.sideways, mid.sideways], mid }));
        await phone.close();
      }
      // Every band name stays whole wherever the marker stands. With the marker hidden, the dark pixels inside each name's
      // box are its letters. With the marker on each age in turn, from the stop age where it rests to 85, every one of
      // those pixels must be unchanged: the marker passes behind the names, never over them.
      for (const [width, height, mobile] of [[1366, 650, false], [390, 664, true], [320, 664, true]]) {
        const p = await browser.newPage({ width, height, mobile });
        await p.goto(PAGE_URL + '#step-2');
        await p.waitFor(() => !!window.fullCreditKY && document.querySelectorAll('#years text.yname').length > 0);
        const geo = await p.evaluate(() => {
          document.getElementById('years-plot').scrollIntoView({ block: 'center' });
          const plot = document.getElementById('years-plot').getBoundingClientRect(), input = document.getElementById('years-age');
          return { clip: { x: Math.floor(plot.left + scrollX), y: Math.floor(plot.top + scrollY), width: Math.ceil(plot.width), height: Math.ceil(plot.height) }, left: Math.floor(plot.left), top: Math.floor(plot.top),
            min: Number(input.min), max: Number(input.max), value: Number(input.value),
            names: [...document.querySelectorAll('#years text.yname')].map((t) => { const r = t.getBoundingClientRect(); return { text: t.textContent, x0: Math.floor(r.left), y0: Math.floor(r.top), x1: Math.ceil(r.right), y1: Math.ceil(r.bottom) }; }),
            layer: [...document.querySelectorAll('#years .ytrack__plot')].map((pl) => { const a = pl.querySelector('svg[role="img"]').getBoundingClientRect(), b = pl.querySelector('svg.ytrack__names'), c = b.getBoundingClientRect();
              return { same: [a.left, a.top, a.width, a.height].join() === [c.left, c.top, c.width, c.height].join(), out: getComputedStyle(b).position === 'absolute', hidden: b.getAttribute('aria-hidden'), inTrack: pl.querySelectorAll('svg[role="img"] text.yname').length }; }) };
        });
        const shot = async (name) => readPng(await p.screenshot(path.join(tmp, `years-names-${width}-${name}.png`), { clip: geo.clip }));
        await p.evaluate(() => { const s = document.createElement('style'); s.id = 'no-mark'; s.textContent = '.years__mark { visibility: hidden !important; }'; document.head.appendChild(s); });
        await settle(p);
        const ref = await shot('ref');
        await p.evaluate(() => document.getElementById('no-mark').remove());
        // The letters of each name: its dark pixels with no marker in the way.
        const at = (img, x, y) => (y * img.width + x) * 4;
        const letters = geo.names.map((n) => { const px = []; for (let y = Math.max(0, n.y0 - geo.top); y < Math.min(ref.height, n.y1 - geo.top); y++) for (let x = Math.max(0, n.x0 - geo.left); x < Math.min(ref.width, n.x1 - geo.left); x++) { const i = at(ref, x, y); if (0.2126 * ref.px[i] + 0.7152 * ref.px[i + 1] + 0.0722 * ref.px[i + 2] < 110) px.push([x, y]); } return px; });
        const bad = [], crossed = new Set();
        for (let age = geo.min; age <= geo.max; age++) {
          const over = await p.evaluate((age) => {
            const r = document.getElementById('years-age'); r.value = String(age); r.dispatchEvent(new Event('input', { bubbles: true }));
            const marks = [...document.querySelectorAll('.years__mark')].map((m) => m.getBoundingClientRect());
            return [...document.querySelectorAll('#years text.yname')].filter((t) => { const b = t.getBoundingClientRect(); return marks.some((m) => m.left < b.right && m.right > b.left && m.top < b.bottom && m.bottom > b.top); }).map((t) => t.textContent);
          }, age);
          await settle(p);
          if (!over.length) continue;
          over.forEach((t) => crossed.add(age + ' ' + t));
          const img = await shot('at-' + age);
          letters.forEach((px, k) => { const changed = px.filter(([x, y]) => { const i = at(img, x, y); return Math.abs(img.px[i] - ref.px[i]) + Math.abs(img.px[i + 1] - ref.px[i + 1]) + Math.abs(img.px[i + 2] - ref.px[i + 2]) > 30; }).length; if (changed) bad.push(`${geo.names[k].text} at ${age}: ${changed} of ${px.length} letter pixels`); });
        }
        const atRest = [...crossed].filter((c) => c.startsWith(geo.min + ' ')).map((c) => c.slice(String(geo.min).length + 1));
        check(`play the years at ${width} wide: every band name stays whole wherever the marker stands. The marker crossed a name at ${new Set([...crossed].map((c) => c.split(' ')[0])).size} ages, at rest on ${geo.min} too (${atRest.join(', ')}), and not one letter pixel of any name changed`,
          geo.value === geo.min && atRest.length > 0 && letters.every((px) => px.length > 20) && bad.length === 0, JSON.stringify({ bad: bad.slice(0, 8), atRest, letters: letters.map((px) => px.length) }));
        check(`play the years at ${width} wide: the names lie in a layer of the track's own size and place, hidden from screen readers and taking no room, so the block keeps its size`,
          geo.layer.length === 2 && geo.layer.every((l) => l.same && l.out && l.hidden === 'true' && l.inTrack === 0), JSON.stringify(geo.layer));
        await p.close();
      }
      check('play the years: no page errors', yp.errors.length + yq.errors.length === 0, yp.errors.concat(yq.errors).join('\n'));
      await yp.close(); await yq.close();
      await front(page);
    }
    // The label on the cover is static: nothing plays on it as the page opens. Read it frame by frame from the load.
    {
      const label = async (url, size) => {
        const p = await browser.newPage(size);
        await front(p);
        await p.goto(url);
        const out = await p.evaluate(() => new Promise((done) => {
          const seen = [], t0 = performance.now(), plate = document.querySelector('.plate'), name = document.getElementById('book-name');
          const tick = () => {
            const r = name.getBoundingClientRect();
            seen.push({ anims: document.getAnimations().filter((a) => a.effect && a.effect.target && plate.contains(a.effect.target)).length, box: [r.left, r.top, r.width, r.height].join(' '),
              moved: [plate, ...plate.querySelectorAll('*')].filter((n) => getComputedStyle(n).animationName !== 'none' || getComputedStyle(n).transform !== 'none').length, rule: getComputedStyle(document.getElementById('built-for')).borderTopColor });
            if (performance.now() - t0 < 1300) requestAnimationFrame(tick); else done({ seen, text: name.textContent, inside: name.children.length });
          };
          tick();
        }));
        await p.close();
        return out;
      };
      for (const [width, height, mobile] of [[1366, 650, false], [390, 664, true]]) {
        const on = await label(MOTION_URL, { width, height, mobile }), off = await label(PAGE_URL, { width, height, mobile });
        check(`label, ${width} wide: it is static. As the page opens nothing plays on it, frame after frame it reads "Full Credit" over its ink rule, and it sits where it does with motion off`,
          on.seen.length > 10 && on.seen.every((f) => f.anims === 0 && f.moved === 0 && f.rule === 'rgb(20, 23, 26)' && f.box === off.seen[0].box) && on.text === 'Full Credit' && on.inside === 0 && off.seen.every((f) => f.anims === 0 && f.moved === 0),
          JSON.stringify({ on: on.seen.find((f) => f.anims || f.moved || f.box !== off.seen[0].box) || on.seen[0], off: off.seen[0], inside: on.inside }));
      }
      // Pausing and playing again plays nothing on it.
      await page.click('.bar__nav > [data-motion-toggle]'); await page.click('.bar__nav > [data-motion-toggle]');
      const replay = await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done(document.getAnimations().filter((a) => a.animationName || (a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.plate'))).length))));
      check('label: Pause Motion and then Play Motion plays nothing on it', replay === 0 && (await page.evaluate(() => document.documentElement.getAttribute('data-motion'))) === 'on', String(replay));
      await front(page);
    }
    // The Saved stamp.
    {
      const stampNow = (p) => p.evaluate(() => { const s = document.getElementById('saved-stamp'), r = s.getBoundingClientRect(), b = document.getElementById('btn-save').getBoundingClientRect(), cs = getComputedStyle(s);
        return { shown: !s.hidden && r.width > 0, text: s.textContent, hidden: s.getAttribute('aria-hidden'), fixed: cs.position, opacity: Number(cs.opacity), below: Math.round(r.top - b.bottom), across: Math.round(Math.abs((r.left + r.right) / 2 - (b.left + b.right) / 2)),
          events: cs.pointerEvents, running: document.getAnimations().filter((a) => a.effect.target === s).map((a) => a.effect.getComputedTiming().iterations + ' ' + a.effect.getTiming().duration).join(), page: document.documentElement.scrollHeight + ' ' + document.documentElement.scrollWidth,
          status: document.getElementById('file-status').textContent, bar: document.getElementById('notice-top').getBoundingClientRect().height }; });
      await front(page);
      const rest = await stampNow(page);
      const saved = await saveAndRead(page);
      // Read it once it has landed and is held (fully shown, past the press), then once it has gone (its animation is 1.4 seconds, checked below).
      await until(page, () => { const s = document.getElementById('saved-stamp'), a = document.getAnimations().find((x) => x.effect && x.effect.target === s); return !s.hidden && getComputedStyle(s).opacity === '1' && !!a && a.currentTime >= 200; });
      const held = await stampNow(page);
      await until(page, () => document.getElementById('saved-stamp').hidden && !document.getAnimations().some((x) => x.effect && x.effect.target && x.effect.target.id === 'saved-stamp'), null, 300);
      const gone = await stampNow(page);
      check('stamp: after a save, "Saved" is pressed on just under the Save button, fixed to the window, fully shown, hidden from screen readers, and it lets clicks through',
        !rest.shown && saved.json !== null && held.shown && held.text === 'Saved' && held.hidden === 'true' && held.fixed === 'fixed' && held.opacity === 1 && held.below >= 0 && held.below <= 12 && held.across <= 24 && held.events === 'none' && held.running === '1 1400',
        JSON.stringify(held));
      check('stamp: nothing on the page moves for it, the status line says the plan was saved, and about a second and a half later it is gone with nothing running',
        held.page === gone.page && held.bar === rest.bar && /^Saved as full-credit-ky-.*\.json in your downloads folder/.test(held.status) && !gone.shown && gone.running === '', JSON.stringify([rest.page, held.page, gone]));
      await front(quiet);
      await saveAndRead(quiet);
      await new Promise((r) => setTimeout(r, 300));
      const offStamp = await stampNow(quiet);
      check('stamp: with motion off it is never shown, and the status line still says the plan was saved', !offStamp.shown && offStamp.running === '' && /^Saved as /.test(offStamp.status), JSON.stringify(offStamp));
      await front(page);
    }
    // Hover and press. The pointer is moved with real mouse events, then the element's own transform is read.
    // A headless browser has no pointing device at all, so these run in two browsers of their own: one told it has a
    // mouse, as a laptop does, and one told it has a touch screen, as a phone does.
    {
      const withMouse = await launch({ extraArgs: ['--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4'] });
      const withTouch = await launch({ extraArgs: ['--blink-settings=primaryHoverType=1,availableHoverTypes=1,primaryPointerType=2,availablePointerTypes=2'] });
      try {
      const page = await openMotion(withMouse), quiet = await withMouse.newPage({ width: 1280, height: 800 });
      await quiet.goto(PAGE_URL);
      await quiet.waitFor(() => !!window.fullCreditKY);
      const mouse = (p, type, at, down) => p._send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: down ? 'left' : 'none', buttons: type === 'mousePressed' ? 1 : 0, clickCount: down ? 1 : 0 });
      const shift = (p, sel) => p.evaluate((sel) => { const t = getComputedStyle(document.querySelector(sel)).transform; return t === 'none' ? 0 : new DOMMatrix(t).f; }, sel);
      // After the pointer changes, wait for the page to have drawn it (two frames, so any transition has begun) and then for the
      // element's own transition to have ended, if it has one, before reading where it sits.
      const still = async (p, sel) => { await settle(p); await until(p, (sel) => !document.getAnimations().some((a) => a.effect && a.effect.target === document.querySelector(sel)), sel, 120); };
      // Returns how far the element sits from its place: under the pointer, pressed, and after the pointer has left.
      const feel = async (p, sel) => {
        const at = await p._locate(sel, 'hover');
        await mouse(p, 'mouseMoved', at); await still(p, sel);
        const hover = await shift(p, sel);
        await mouse(p, 'mousePressed', at, true); await still(p, sel);
        const press = await shift(p, sel);
        await mouse(p, 'mouseMoved', { x: 2, y: 2 }); await mouse(p, 'mouseReleased', { x: 2, y: 2 }, true); await still(p, sel);
        return [hover, press, await shift(p, sel)];
      };
      const loadCash = (p) => p.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); document.querySelector('input[name="acctChoice"][value="cash"]').click(); });
      await front(page);
      const tab = await feel(page, '.stepbtn[data-step="3"]'), barBtn = await feel(page, '#btn-open'), mineBtn = await feel(page, '#btn-mine');
      await loadCash(page); await settle(page); await motionSettled(page);
      const roll = await feel(page, '.choice:has(input[value="rollover"])'), cash = await feel(page, '.choice:has(input[value="cash"])');
      const caution = await page.evaluate(() => document.querySelectorAll('#step-2 .caution').length), cautionFeel = await feel(page, '#step-2 .caution');
      check('hover: with a mouse, a step tab, a top-line button and an example button lift 1px under the pointer, press down 1px, and go back when the pointer leaves',
        [tab, barBtn, mineBtn].every((f) => f[0] === -1 && f[1] === 1 && f[2] === 0), JSON.stringify([tab, barBtn, mineBtn]));
      check('hover: an account choice lifts 2px, but Take It As Cash and the heads-up boxes never move', roll[0] === -2 && roll[2] === 0 && same(cash, [0, 0, 0]) && caution > 0 && same(cautionFeel, [0, 0, 0]),
        JSON.stringify({ roll, cash, caution, cautionFeel }));
      const sheet = fs.readFileSync(PAGE_FILE, 'utf8');
      const thumb = /html\[data-motion="on"\] \.ruler input:hover::-webkit-slider-thumb \{ transform: translateY\(-1px\); \}/.test(sheet) && /html\[data-motion="on"\] \.ruler input:active::-webkit-slider-thumb \{ transform: translateY\(1px\); \}/.test(sheet);
      const block = sheet.slice(sheet.indexOf('/* Hover and press, for a mouse or trackpad only'), sheet.indexOf('/* Bars that fill grow'));
      check('hover: the ruler\'s marker has the same lift and press, and every hover rule sits inside the mouse-only media query and needs motion on',
        thumb && /@media \(hover: hover\) and \(pointer: fine\) \{/.test(block) && block.split('\n').filter((l) => /transform: translate/.test(l)).every((l) => l.startsWith('  html[data-motion="on"]')), block.slice(0, 200));
      await front(quiet);
      await loadCash(quiet); await settle(quiet);
      const offTab = await feel(quiet, '.stepbtn[data-step="3"]'), offRoll = await feel(quiet, '.choice:has(input[value="rollover"])');
      check('hover: with motion off nothing lifts or presses', same(offTab, [0, 0, 0]) && same(offRoll, [0, 0, 0]), JSON.stringify([offTab, offRoll]));
      const touch = await openMotion(withTouch, { width: 390, height: 664, mobile: true });
      const media = await touch.evaluate(() => ['(hover: none)', '(pointer: coarse)'].every((q) => matchMedia(q).matches)), touchTab = await feel(touch, '.stepbtn[data-step="3"]');
      check('hover: on a touch screen nothing lifts or presses', media && same(touchTab, [0, 0, 0]), JSON.stringify({ media, touchTab }));
      check('hover: no page errors', page.errors.length + quiet.errors.length + touch.errors.length === 0, page.errors.concat(quiet.errors, touch.errors).join('\n'));
      } finally { await withMouse.close(); await withTouch.close(); }
      await front(page);
    }
    check('motion effects: no page errors', page.errors.length === 0 && quiet.errors.length === 0, page.errors.concat(quiet.errors).join('\n'));
    await page.close(); await quiet.close();
  } catch (err) { check('motion effects: ran to the end', false, err.stack || err); }

  // ---- 27. The motion layer's whole-page checks (checks/motion.mjs) ----
  try { await motionChecks({ browser, check, tmp }); } catch (err) { check('motion checks: ran to the end', false, err.stack || err); }
} finally {
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}

// About says "more than 100 automated checks" and "more than 300 browser checks". Count both, so the line stays true.
{
  const { spawnSync } = await import('node:child_process');
  const out = spawnSync(process.execPath, [path.resolve(here, '..', 'test.js')], { encoding: 'utf8' }).stdout || '';
  const engine = Number((out.match(/(\d+) passed, 0 failed/) || [])[1] || 0), browserChecks = passed + failed + 1;
  check(`about: its numbers hold, with ${engine} engine checks passing in test.js and ${browserChecks} browser checks here`, engine > 100 && browserChecks > 300, out.slice(-200));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
