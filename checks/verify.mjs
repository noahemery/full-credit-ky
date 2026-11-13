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
//  14. The first screen: at 1366 by 650 and at 390 by 664 the name, who the page is for, the for-education-only line,
//      the summary strip and the whole Step 1 result are on screen without scrolling, for the example and for a blank page.

import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = path.resolve(here, '..', 'full-credit-ky.html');
const PAGE_URL = fileUrl(PAGE_FILE);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fcky-verify-'));

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log('PASS  ' + name); }
  else { failed++; console.log('FAIL  ' + name + (detail ? '\n      ' + String(detail).split('\n').join('\n      ') : '')); }
  return ok;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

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
// The page redraws on the next animation frame after a change. Wait for that before reading what it shows.
const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))));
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
  return { s, tier: b.tier, table: TG.pensionTable(s, s.retireAge), A: TG.evalPlan(s, 'A'), B: data.leaveIn !== null ? TG.evalPlan(s, 'B') : null };
}
// The age checked with the most left to plan for (the first one wins a tie), as the summary shows it.
function worstOf(e) { let w = e.snaps[0]; for (const x of e.snaps) if (x.gap > w.gap + 0.005) w = x; return w; }
// Every number in a calc.js result that is NaN or infinite, by name.
function notFinite(value, name, out = [], seen = new Set()) {
  if (typeof value === 'number') { if (!Number.isFinite(value)) out.push(name); }
  else if (value && typeof value === 'object' && !seen.has(value)) { seen.add(value); for (const [k, v] of Object.entries(value)) notFinite(v, `${name}.${k}`, out, seen); }
  return out;
}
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
    for (const root of [document.getElementById('strip'), document.getElementById('step-' + i)]) {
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
    await expectRejected(page, 'junk file', junk, 'This Is Not A Full Credit KY File');

    const other = path.join(tmp, 'other-app.json');
    fs.writeFileSync(other, JSON.stringify({ app: 'budget-buddy', version: 3, exportedAt: '2026-10-01T12:00:00Z', accounts: [{ name: 'Checking', balance: 1250.5 }], data: { salary: 61000 } }, null, 2));
    await expectRejected(page, 'file from another app', other, 'This File Came From Somewhere Else');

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
    const stripBefore = (await stripText(mine)).replace(/^Example /, '');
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

    await page.click('#btn-clear-example');
    const clearWords = await page.evaluate(() => document.getElementById('dlg-confirm-text').textContent);
    check('clear example, not saved: the page asks first too', (await confirmOpen(page)) && /^Clearing the example replaces/.test(clearWords), clearWords);
    await page.click('#confirm-cancel');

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
          const extra = TG.closeGap(w.s, 'A', worstOf(w.A).age).find((r) => r.chosen).extra, year = (100 + extra) * 12;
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
          check(`${t.name}: Teach Longer says when the income wanted changes with it`, (await stepText(page, 3)).includes('Income wanted would then be $3,200 a month'));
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
            has(card.text, 'New work None This plan treats leaving at 27 as the end of paid work.') && card.text.includes('Income wanted') && !card.open, card.text);
        } },
      { name: 'Plan B with no pay entered', tier: 3, open: true, data: { ...EXAMPLE, nextPayB: null, plan: 'B' },
        extra: async (t, w) => {
          const card = await planBCard(page);
          const lead = await page.evaluate(() => document.getElementById('s2-lead').textContent);
          check(`${t.name}: the card shows the pension that waits and the credits so far`,
            has(card.text, `Pension ${usd(w.B.pensionMonthly)} a month For life, from age 60. It waits in TRS until then.`) && has(card.text, 'Social Security credits so far 24 of 40'), card.text);
          check(`${t.name}: one line stands in for income, savings and what is left`,
            card.open === 'Add what you expect to earn after teaching to finish this plan. Enter 0 if you would stop working.'
            && !/Savings|Income wanted|Left to plan for|is covered|In The Summary|\$2,359/.test(card.text), card.text);
          check(`${t.name}: the lead, the table and the rollover line leave out what depends on a new job`,
            lead.includes('you keep a pension of about $351 a month from age 60.') && lead.includes('Plan B is not finished yet.') && !lead.includes('Social Security')
            && !card.table.includes('Plan B') && !card.rollover.includes('could pay'), `${lead}\n${card.table}\n${card.rollover}`);
          const picks = await planPicks(page);
          check(`${t.name}: Plan B cannot be picked in the summary or in Step 3, and the summary shows Plan A`,
            picks.strip.B.disabled && picks.step3.B.disabled && picks.strip.A.checked && picks.step3.A.checked
            && picks.note === 'Plan B opens once you add what you expect to earn after teaching in Step 2.', JSON.stringify(picks));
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
          check(`${t.name}: a milestone reached after the age it names leaves that age out`, thirty.includes('at age 68') && thirty.endsWith('The career factor rises to 0.5% on every year.'), thirty);
          const lead = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); return document.getElementById('s2-lead').querySelector('.result').textContent; });
          check(`${t.name}: the rollover lead reads as three short sentences`, lead.endsWith(`Leave at 43 and your TRS account, about ${usdRound(w.B.refundToday)}, rolls over to your own retirement account. It could pay about ${usd(w.B.potParts.rollover * 0.04 / 12)} a month from age 67. Your new work adds about ${usd(w.B.ss.monthly)} a month of Social Security at 67.`), lead);
        } },
      { name: 'cash refund after vesting', tier: 3, cash: true, data: { ...EXAMPLE, acctChoice: 'cash', plan: 'B' },
        extra: async (t, w) => {
          await showPlan(page, 'B');
          const strip = await stripTiles(page);
          const notes = await page.evaluate(() => document.getElementById('s2-account-notes').textContent);
          const lead = await page.evaluate(() => { document.querySelector('.stepbtn[data-step="2"]').click(); return document.getElementById('s2-lead').querySelector('.result').textContent; });
          check(`${t.name}: the cash lead reads as three short sentences`, lead.endsWith(`Leave at 33 and your TRS account, about ${usdRound(w.B.refundToday)}, comes to you as cash. About ${usdRound(w.B.cashLost)} of it goes to the 10% federal penalty and income tax. Your new work adds about ${usd(w.B.ss.monthly)} a month of Social Security at 67.`), lead);
          check(`${t.name}: the plan has no pension and the page says a refund cannot be undone`,
            w.B.mode === 'cash' && strip.pension === '$0' && strip.pensionNote === 'none in this plan' && notes.includes('A Refund Cannot Be Undone'), JSON.stringify(strip));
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
    for (const n of [1, 2, 3]) { bad.push(...(await oddText(page, n)).map((b) => `Step ${n}: ${b}`)); texts.push(await stepText(page, n)); }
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
            const out = [...document.querySelectorAll('section.step:not([hidden]) *, #strip *, header *, footer *')].filter((el) => {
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
  try {
    const sizes = [['a 1366 by 650 laptop screen', 1366, 650, false], ['a 390 by 664 phone screen', 390, 664, true]];
    for (const [label, width, height, mobile] of sizes) {
      for (const state of ['the example', 'a blank page']) {
        const page = await browser.newPage({ width, height, mobile });
        await page.goto(PAGE_URL);
        await page.waitFor(() => !!(window.fullCreditKY && document.getElementById('f-salary')));
        if (state === 'a blank page') {
          // New puts the cursor in the first box, which scrolls a phone down to it. The first screen is the top of the page.
          await page.click('#btn-new');
          await settle(page);
          await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
        }
        await settle(page);
        const seen = await page.evaluate(() => {
          const vh = window.innerHeight, vw = document.documentElement.clientWidth;
          const onScreen = (el) => {
            if (!el) return 'is not on the page';
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) return 'is hidden';
            if (r.top < -0.5 || r.left < -0.5 || r.right > vw + 0.5) return `is partly off the screen (left ${Math.round(r.left)}, top ${Math.round(r.top)}, right ${Math.round(r.right)})`;
            if (r.bottom > vh + 0.5) return `ends at ${Math.round(r.bottom)}, below the bottom edge at ${vh}`;
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return hit && (el === hit || el.contains(hit) || hit.contains(el)) ? '' : 'is covered by something else';
          };
          const parts = {
            'the name': document.querySelector('.brand span'),
            'the line saying who it is for': document.getElementById('who'),
            'the for-education-only line': document.querySelector('#notice-top strong'),
            'the summary strip': document.getElementById('strip'),
          };
          const problems = Object.entries(parts).map(([name, el]) => [name, onScreen(el)]).filter(([, why]) => why).map(([name, why]) => `${name} ${why}`);
          const results = [...document.querySelectorAll('#s1-lead .result')].filter((el) => el.getClientRects().length);
          const bottom = results.length ? Math.max(...results.map((el) => el.getBoundingClientRect().bottom)) : null;
          const tabs = document.querySelector('nav.steps').getBoundingClientRect();
          return {
            vh, scrollY: window.scrollY, problems, bottom, text: results.map((el) => el.textContent).join(' '),
            resultProblems: results.map(onScreen).filter(Boolean),
            name: (parts['the name'] || {}).textContent, who: (parts['the line saying who it is for'] || {}).textContent, notice: (parts['the for-education-only line'] || {}).textContent,
            tabsFirst: results.length ? tabs.bottom <= results[0].getBoundingClientRect().top : null,
            sideways: document.documentElement.scrollWidth - vw,
          };
        });
        const wantStart = state === 'the example' ? 'Teaching until 55 earns you 32 years of service credit and a pension of about $3,342 a month for life.' : 'Add your numbers to see what your teaching years have earned.';
        check(`first screen, ${state} on ${label}: the name, who it is for, the education line and the summary are on screen`,
          seen.scrollY === 0 && seen.problems.length === 0 && seen.sideways <= 0 && seen.name === 'Full Credit KY' && seen.notice === 'For education only.'
          && seen.who === 'For Kentucky public school teachers (K-12) in the Teachers\' Retirement System (TRS).', seen.problems.join('\n') || JSON.stringify(seen));
        check(`first screen, ${state} on ${label}: the whole Step 1 result is above the bottom edge`,
          seen.scrollY === 0 && seen.bottom !== null && seen.bottom <= seen.vh && seen.resultProblems.length === 0 && seen.text.startsWith(wantStart),
          `the result ends at ${seen.bottom === null ? 'nowhere' : Math.round(seen.bottom * 10) / 10}; the screen is ${seen.vh} tall\n${seen.resultProblems.join('\n')}\n"${seen.text.slice(0, 120)}"`);
        if (seen.bottom !== null) { const room = Math.round((seen.vh - seen.bottom) * 10) / 10; console.log(`      the result ends ${Math.abs(room)}px ${room >= 0 ? 'above' : 'below'} the bottom edge`); }
        if (state === 'the example') {
          check(`first screen on ${label}: the step buttons sit ${mobile ? 'below' : 'above'} the result`, seen.tabsFirst === !mobile, `step buttons above the result: ${seen.tabsFirst}`);
          // Scroll to the foot of the page, then go on to Step 2 with the Next button there. The summary and the top of Step 2 must come back.
          await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          await page.click('#pager-next');
          await settle(page);
          const moved = await page.evaluate(() => {
            const strip = document.getElementById('strip').getBoundingClientRect(), lead = document.querySelector('#s2-lead .result').getBoundingClientRect();
            const two = document.getElementById('step-2');
            return { stripTop: Math.round(strip.top), stripBottom: Math.round(strip.bottom), leadTop: Math.round(lead.top), leadBottom: Math.round(lead.bottom), vh: window.innerHeight,
              tabsInStep: two.contains(document.querySelector('nav.steps')), bannerInStep: two.contains(document.getElementById('example-banner')),
              bannerSeen: document.getElementById('example-banner').getClientRects().length > 0, current: document.querySelector('.stepbtn[aria-current="step"]').dataset.step,
              focus: document.activeElement && document.activeElement.id };
          });
          check(`first screen on ${label}: going on to Step 2 from the foot of the page brings the summary and the Step 2 result back on screen`,
            moved.stripTop === 0 && moved.leadTop >= moved.stripBottom && moved.leadBottom <= moved.vh && moved.current === '2' && moved.focus === 'step-2-title', JSON.stringify(moved));
          check(`first screen on ${label}: the step buttons and the example banner move with the step`, moved.tabsInStep && moved.bannerInStep && moved.bannerSeen, JSON.stringify(moved));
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
    const noticeAt = async (width) => {
      const p = await browser.newPage({ width, height: 700 });
      await p.goto(PAGE_URL);
      await p.waitFor(() => !!window.fullCreditKY);
      const got = await p.evaluate(() => {
        const n = document.getElementById('notice-top'), box = n.querySelector('.wrap'), style = getComputedStyle(box);
        const inner = box.getBoundingClientRect().height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
        return { text: n.innerText.replace(/\s+/g, ' ').trim(), lines: Math.round(inner / parseFloat(getComputedStyle(n).lineHeight)) };
      });
      await p.close();
      return got;
    };
    const wideNotice = await noticeAt(1366), narrowNotice = await noticeAt(390);
    check('first screen: the top notice is one line, with the full sentence where it fits and the short one where it does not',
      wideNotice.text === `For education only. ${full} Rules And Sources` && narrowNotice.text === 'For education only. Not advice. Rules And Sources' && wideNotice.lines === 1 && narrowNotice.lines === 1,
      `${JSON.stringify(wideNotice)}\n${JSON.stringify(narrowNotice)}`);
    await page.emulateMedia({ media: 'print' });
    const printed = await page.evaluate(() => ({ notice: document.getElementById('notice-top').innerText.replace(/\s+/g, ' ').trim(), example: document.getElementById('print-example').innerText.replace(/\s+/g, ' ').trim(),
      banner: document.getElementById('example-banner').getClientRects().length, tabs: document.querySelector('nav.steps').getClientRects().length }));
    check('first screen: a printed page carries the full notice and the example line at the top, and leaves out the buttons',
      printed.notice === `For education only. ${full}` && printed.example.startsWith('Example. These numbers belong to a made-up teacher') && printed.banner === 0 && printed.tabs === 0, JSON.stringify(printed));
    await page.emulateMedia({});
    await page.close();
  } catch (err) { check('first screen: ran to the end', false, err.stack || err); }
} finally {
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
