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

import fs from 'node:fs';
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
} finally {
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
