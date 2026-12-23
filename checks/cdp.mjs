// cdp.mjs - zero-dependency driver for the locally installed Chrome (or Edge) over the Chrome DevTools Protocol.
// Needs Node >= 22. Nothing to install.
//
//   import { launch, fileUrl } from './cdp.mjs';
//   const browser = await launch();                              // Chrome, else Edge; CHROME_PATH overrides
//   try {
//     const page = await browser.newPage({ width: 1280, height: 800 });
//     await page.goto(fileUrl('C:\\dev\\PFM Challenge\\full-credit-ky.html'));
//     await page.type('#amount', '1200', { clear: true });       // real mouse and key events (user gestures)
//     await page.click('#go');
//     const text = await page.evaluate((sel) => document.querySelector(sel).textContent, '#out');
//     await page.screenshot('out/page.png', { fullPage: true });
//     console.log(text, page.errors, page.requests);
//   } finally {
//     await browser.close();                                     // stops the browser, deletes its temp profile
//   }
//
// Transport: --remote-debugging-pipe (NUL-terminated JSON on the browser's stdio 3 and 4), not a WebSocket.
// Node's built-in WebSocket drops the connection on any message above 4 MiB, which a large screenshot exceeds.

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';

const CALL_TIMEOUT = 30000; // limit for a single protocol call, in ms
const AUTO_ATTACH = { autoAttach: true, waitForDebuggerOnStart: true, flatten: true }; // see Page._adopt
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Windows or POSIX absolute path -> file:/// URL (spaces and other unsafe characters percent-encoded). */
export function fileUrl(absPath) {
  const raw = String(absPath);
  const windows = /^[A-Za-z]:[\\/]/.test(raw) || raw.startsWith('\\\\');
  let p = windows ? raw.replace(/\\/g, '/') : raw;
  let host = '';
  const unc = windows && /^\/\/([^/]+)(\/.*)?$/.exec(p);
  if (unc) [host, p] = [unc[1], unc[2] || '/'];
  else if (windows) p = `/${p}`;
  else if (!p.startsWith('/')) throw new Error(`fileUrl needs an absolute path, got "${raw}"`);
  const url = new URL(`file://${host}`);
  url.pathname = p.replace(/%/g, '%25').replace(/\\/g, '%5C').replace(/\n/g, '%0A').replace(/\r/g, '%0D').replace(/\t/g, '%09');
  return url.href;
}

function findBrowser() {
  const env = process.env;
  const candidates = [
    env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    env.LOCALAPPDATA && path.join(env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/snap/bin/chromium', '/usr/bin/microsoft-edge',
  ];
  const found = candidates.find((candidate) => candidate && fs.existsSync(candidate));
  if (!found) throw new Error('No Chrome or Edge executable found. Set CHROME_PATH to the browser executable.');
  return found;
}

function killTree(pid) {
  try {
    if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
    else process.kill(pid, 'SIGKILL');
  } catch { /* already gone */ }
}

// Resolves true when the promise settles within ms, false otherwise (the timer never outlives the answer).
const settledWithin = (promise, ms) => new Promise((resolve) => {
  const timer = setTimeout(() => resolve(false), ms);
  promise.finally(() => { clearTimeout(timer); resolve(true); });
});

const live = new Set(); // browsers not fully cleaned up yet; the exit hook below is the safety net
process.on('exit', () => { for (const browser of live) browser._destroy(); });

export async function launch({ headless = true, extraArgs = [] } = {}) {
  const executablePath = findBrowser();
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-profile-'));
  const args = [
    ...(headless ? ['--headless=new'] : []),
    '--remote-debugging-pipe', `--user-data-dir=${profileDir}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking',
    '--disable-component-update', '--disable-sync', '--disable-default-apps', '--mute-audio', '--no-pings',
    '--disable-features=Translate,OptimizationHints,MediaRouter',
    ...extraArgs, 'about:blank',
  ];
  let browser;
  try {
    // stdio: 2 = stderr (kept for error messages), 3 = protocol to the browser, 4 = protocol from the browser.
    const proc = spawn(executablePath, args, { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'], windowsHide: true });
    browser = new Browser(proc, executablePath, profileDir);
    browser.version = (await browser._send('Browser.getVersion', {}, undefined, 20000)).product;
    await browser._setDownloadDir(path.join(profileDir, 'downloads')); // never the real Downloads folder
    return browser;
  } catch (err) {
    if (browser) await browser.close(); // kills the browser we started
    else fs.rmSync(profileDir, { recursive: true, force: true });
    throw new Error(`launch failed (${executablePath}): ${err.message}${browser?._stderr ? `\nbrowser stderr: ${browser._stderr}` : ''}`);
  }
}

class Browser {
  constructor(proc, executablePath, profileDir) {
    Object.assign(this, { executablePath, profileDir, version: '', pid: proc.pid });
    Object.assign(this, { _lastId: 0, _calls: new Map(), _pages: new Map(), _downloads: new Map(), _downloadDir: '', _stderr: '', _gone: '' });
    const [, , stderr, toBrowser, fromBrowser] = proc.stdio;
    this._pipe = toBrowser;
    let parts = []; // chunks of the message being received; messages end with a NUL byte
    fromBrowser?.on('data', (chunk) => {
      let start = 0;
      for (let end; (end = chunk.indexOf(0, start)) !== -1; start = end + 1) {
        parts.push(chunk.subarray(start, end));
        const message = JSON.parse(Buffer.concat(parts).toString());
        parts = [];
        this._onMessage(message);
      }
      if (start < chunk.length) parts.push(chunk.subarray(start));
    });
    stderr?.setEncoding('utf8').on('data', (text) => { this._stderr = (this._stderr + text).slice(-2000); });
    for (const stream of proc.stdio) stream?.on('error', () => {}); // a dying browser must not crash the caller
    this._exited = new Promise((resolve) => {
      const gone = (why) => {
        this._gone = why;
        for (const call of [...this._calls.values()]) call.fail(`failed: ${why}`);
        for (const page of new Set(this._pages.values())) page._detached();
        resolve();
      };
      proc.once('exit', (code) => gone(`the browser has exited (code ${code})`));
      proc.once('error', (err) => gone(`the browser could not be started: ${err.message}`));
    });
    live.add(this);
  }

  // One protocol call. Rejects with a readable error on a protocol error, a timeout or a dead browser.
  _send(method, params = {}, sessionId, timeout = CALL_TIMEOUT) {
    const error = new Error(); // created here so the stack points at the caller
    return new Promise((resolve, reject) => {
      const id = ++this._lastId;
      const fail = (why) => { clearTimeout(call.timer); this._calls.delete(id); error.message = `CDP ${method} ${why}`; reject(error); };
      const call = { sessionId, fail, resolve: (result) => { clearTimeout(call.timer); this._calls.delete(id); resolve(result); } };
      if (this._gone) return fail(`failed: ${this._gone}`);
      call.timer = setTimeout(() => fail(`timed out after ${timeout} ms`), timeout);
      this._calls.set(id, call);
      this._pipe.write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
    });
  }

  _onMessage(msg) {
    const call = this._calls.get(msg.id);
    if (call) return msg.error ? call.fail(`failed: ${msg.error.message}`) : call.resolve(msg.result);
    if (msg.sessionId) return this._pages.get(msg.sessionId)?._onEvent(msg.method, msg.params);
    if (msg.method === 'Target.detachedFromTarget') return this._pages.get(msg.params.sessionId)?._detached();
    if (msg.method === 'Browser.downloadWillBegin') {
      const { guid, url, suggestedFilename, frameId } = msg.params;
      this._downloads.set(guid, { suggestedFilename, path: path.join(this._downloadDir, guid), url, frameId });
    } else if (msg.method === 'Browser.downloadProgress' && msg.params.state !== 'inProgress') {
      const download = this._downloads.get(msg.params.guid);
      if (!download) return;
      this._downloads.delete(msg.params.guid);
      const pages = [...new Set(this._pages.values())];
      const owners = pages.filter((page) => page._frames.has(download.frameId));
      for (const page of owners.length ? owners : pages) { page._finished.push({ ...download, state: msg.params.state }); page._notify(); }
    }
  }

  _dropSession(sessionId) { // the session is gone: forget it and fail the calls still waiting on it
    this._pages.delete(sessionId);
    for (const call of [...this._calls.values()]) if (call.sessionId === sessionId) call.fail('failed: the page was closed');
  }

  async _setDownloadDir(dir) {
    fs.mkdirSync(dir, { recursive: true });
    await this._send('Browser.setDownloadBehavior', { behavior: 'allowAndName', downloadPath: dir, eventsEnabled: true });
    this._downloadDir = dir;
  }

  async newPage({ width = 1280, height = 800, deviceScaleFactor = 1, mobile = false } = {}) {
    const { targetId } = await this._send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await this._send('Target.attachToTarget', { targetId, flatten: true });
    const page = new Page(this, targetId, sessionId);
    this._pages.set(sessionId, page);
    await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable', 'Log.enable'].map((method) => page._send(method)));
    await page._send('Page.setLifecycleEventsEnabled', { enabled: true });
    await page._send('Target.setAutoAttach', AUTO_ATTACH);
    await page._send('Emulation.setFocusEmulationEnabled', { enabled: true }); // behaves like the focused tab
    await page.setViewport({ width, height, deviceScaleFactor, mobile });
    return page;
  }

  /** Browser.close, wait for the process to exit (kill it if it does not), delete the temp profile. Never throws. */
  close() {
    this._closing ??= (async () => {
      this._send('Browser.close', {}, undefined, 5000).catch(() => {}); // the browser may exit before it replies
      if (!(await settledWithin(this._exited, 5000))) { killTree(this.pid); await settledWithin(this._exited, 5000); }
      // Child processes hold files for a moment after the main process is gone (EBUSY, EPERM, ENOTEMPTY): retry.
      for (let attempt = 0; attempt < 50 && live.has(this); attempt++) {
        await fs.promises.rm(this.profileDir, { recursive: true, force: true }).then(() => live.delete(this), () => sleep(100));
      }
    })();
    return this._closing;
  }

  _destroy() { // synchronous last resort, run by the exit hook when the process ends without a finished close()
    if (this.pid && !this._gone) killTree(this.pid);
    for (let attempt = 0; attempt < 30; attempt++) {
      try { return fs.rmSync(this.profileDir, { recursive: true, force: true }); } catch { /* still locked */ }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); // sleep 100 ms (rmSync's own retryDelay does not wait)
    }
  }
}

// ---- keyboard ------------------------------------------------------------------------------------------------------
const KEYS = { // name -> [code, windowsVirtualKeyCode, text]
  Enter: ['Enter', 13, '\r'], Tab: ['Tab', 9], Escape: ['Escape', 27], Backspace: ['Backspace', 8], Delete: ['Delete', 46],
  Space: ['Space', 32, ' '], ArrowLeft: ['ArrowLeft', 37], ArrowUp: ['ArrowUp', 38], ArrowRight: ['ArrowRight', 39],
  ArrowDown: ['ArrowDown', 40], Home: ['Home', 36], End: ['End', 35], PageUp: ['PageUp', 33], PageDown: ['PageDown', 34],
};
const MODIFIERS = { Alt: 1, Control: 2, Ctrl: 2, Meta: 4, Cmd: 4, Shift: 8 };
const ROW = "`1234567890-=[]\\;',./", ROW_SHIFTED = '~!@#$%^&*()_+{}|:"<>?'; // US layout
const ROW_CODES = ('Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal '
  + 'BracketLeft BracketRight Backslash Semicolon Quote Comma Period Slash').split(' ');
const ROW_VK = [192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 219, 221, 220, 186, 222, 188, 190, 191];

// Key name ('Tab', 'ArrowLeft', ...) or single character -> { key, code, vk, text, shift }.
function keyInfo(name) {
  if (name === ' ') name = 'Space';
  if (name === '\n' || name === '\r') name = 'Enter';
  if (name === '\t') name = 'Tab';
  if (KEYS[name]) { const [code, vk, text] = KEYS[name]; return { key: text === ' ' ? ' ' : name, code, vk, text }; }
  if ([...name].length !== 1) throw new Error(`press: unknown key "${name}"`);
  if (/^[a-z]$/i.test(name)) return { key: name, code: `Key${name.toUpperCase()}`, vk: name.toUpperCase().charCodeAt(0), text: name, shift: name !== name.toLowerCase() };
  const shift = ROW_SHIFTED.includes(name);
  const index = (shift ? ROW_SHIFTED : ROW).indexOf(name);
  if (index >= 0) return { key: name, code: ROW_CODES[index], vk: ROW_VK[index], text: name, shift };
  return { key: name, text: name }; // no physical US key: keydown/keypress/input still fire, with code '' and keyCode 0
}

// ---- protocol value helpers ----------------------------------------------------------------------------------------
function remoteText(obj) { // console argument (Runtime.RemoteObject) -> text
  if (obj.type === 'string') return obj.value;
  if (obj.unserializableValue) return obj.unserializableValue;
  if ('value' in obj) return String(obj.value);
  if (obj.preview && (!obj.subtype || obj.subtype === 'array')) {
    const isArray = obj.subtype === 'array';
    const parts = obj.preview.properties.map((prop) => (isArray ? prop.value : `${prop.name}: ${prop.value}`));
    if (obj.preview.overflow) parts.push('...');
    return isArray ? `[${parts.join(', ')}]` : `{${parts.join(', ')}}`;
  }
  return obj.description ?? obj.type;
}

function exceptionText(details) { // Runtime.ExceptionDetails -> "Error: message\n    at ..."
  const ex = details.exception;
  if (!ex) return details.text;
  const text = ex.description ?? ('value' in ex ? String(ex.value) : ex.unserializableValue ?? ex.type);
  const at = /\n\s+at /.test(text) || !details.url ? '' : ` (${details.url}:${details.lineNumber + 1}:${details.columnNumber + 1})`;
  return text + at;
}

function writeFile(file, data) {
  const abs = path.resolve(file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, data);
  return abs;
}

// ---- page ----------------------------------------------------------------------------------------------------------
class Page {
  constructor(browser, targetId, sessionId) {
    Object.assign(this, { console: [], errors: [], requests: [], failedRequests: [], dialogs: [], closed: false, targetId });
    Object.assign(this, { _browser: browser, _sessionId: sessionId, _frames: new Set([targetId]), _adopted: new Set(), _urls: new Map() });
    Object.assign(this, { _loaded: new Set(), _loads: 0, _dismissed: 0, _finished: [], _choosers: [], _watchers: new Set(), _policy: null, _dsf: 1 });
  }

  _send(method, params = {}, timeout = CALL_TIMEOUT) {
    if (this.closed) return Promise.reject(new Error(`CDP ${method} failed: the page is closed`));
    return this._browser._send(method, params, this._sessionId, timeout);
  }

  _onEvent(method, p) {
    if (method === 'Runtime.consoleAPICalled') {
      const text = p.args.map(remoteText).join(' ');
      this.console.push({ type: p.type, text });
      if (p.type === 'error' || p.type === 'assert') this.errors.push(text);
    } else if (method === 'Runtime.exceptionThrown') {
      const d = p.exceptionDetails;
      this.errors.push(`${d.text.startsWith('Uncaught (in promise)') ? 'Uncaught (in promise)' : 'Uncaught'} ${exceptionText(d)}`);
    } else if (method === 'Log.entryAdded') {
      const { level, text, url, workerId } = p.entry; // an adopted worker reports its own console calls and exceptions
      if (level === 'error' && !this._adopted.has(workerId)) this.errors.push(url ? `${text} (${url})` : text);
    } else if (method === 'Network.requestWillBeSent') {
      this._urls.set(p.requestId, p.request.url);
      this.requests.push({ url: p.request.url, type: p.type || 'Other', method: p.request.method });
    } else if (method === 'Network.loadingFailed') {
      this.failedRequests.push({ url: this._urls.get(p.requestId) ?? '', errorText: p.errorText });
    } else if (method === 'Page.lifecycleEvent') {
      if (p.name === 'load' && p.frameId === this.targetId) { this._loaded.add(p.loaderId); this._loads++; }
    } else if (method === 'Page.frameAttached') {
      this._frames.add(p.frameId);
    } else if (method === 'Target.attachedToTarget') {
      this._adopt(p.sessionId, p.targetInfo.targetId);
    } else if (method === 'Target.detachedFromTarget') {
      this._browser._dropSession(p.sessionId);
    } else if (method === 'Page.javascriptDialogOpening') {
      this._answerDialog(p);
    } else if (method === 'Page.fileChooserOpened') {
      this._choosers.push(p);
    } else if (method === 'Inspector.targetCrashed') {
      this.errors.push('The page crashed');
    }
    this._notify();
  }

  _notify() { for (const watcher of [...this._watchers]) watcher(); }

  // Workers and cross-process iframes are separate targets: report their requests, console calls and errors here too.
  _adopt(sessionId, targetId) {
    this._browser._pages.set(sessionId, this);
    this._adopted.add(targetId);
    const send = (method, params) => this._browser._send(method, params, sessionId).catch(() => {});
    for (const method of ['Network.enable', 'Runtime.enable', 'Log.enable']) send(method);
    send('Target.setAutoAttach', AUTO_ATTACH);
    send('Runtime.runIfWaitingForDebugger'); // the target was paused until its requests could be observed
  }

  _detached() {
    this.closed = true;
    for (const [sessionId, page] of [...this._browser._pages]) if (page === this) this._browser._dropSession(sessionId);
    this._notify();
  }

  // Resolves with the first truthy check() result. check runs now and again after every protocol event of this page.
  _until(check, timeout, message) {
    return new Promise((resolve, reject) => {
      const settle = (fn, value) => { clearTimeout(timer); this._watchers.delete(run); fn(value); };
      const run = () => {
        try {
          const value = check();
          if (value) settle(resolve, value);
          else if (this.closed) settle(reject, new Error(`${message} (the page was closed)`));
        } catch (err) { settle(reject, err); }
      };
      const timer = setTimeout(() => settle(reject, new Error(message)), timeout);
      this._watchers.add(run);
      run();
    });
  }

  async _answerDialog({ type, message, defaultPrompt }) {
    this.dialogs.push({ type, message });
    let answer = true; // default policy: accept, so nothing hangs
    try { if (this._policy) answer = await this._policy({ type, message }); } catch { /* keep the default */ }
    const accept = answer === undefined || typeof answer === 'string' || Boolean(answer);
    if (type === 'beforeunload' && !accept) this._dismissed++;
    const promptText = typeof answer === 'string' ? answer : defaultPrompt;
    await this._send('Page.handleJavaScriptDialog', { accept, promptText }).catch(() => {});
    this._notify();
  }

  /** fn({ type, message }) -> true accepts, false dismisses, a string accepts a prompt() with that text. null restores the default (accept). */
  onDialog(fn) { this._policy = fn; }

  async goto(url, { timeout = 15000 } = {}) {
    const dismissed = this._dismissed;
    let reply, failure;
    this._send('Page.navigate', { url }, timeout).then((r) => { reply = r; }, (e) => { failure = e; }).finally(() => this._notify());
    await this._until(() => {
      if (this._dismissed > dismissed) throw new Error(`goto ${url} was cancelled: the beforeunload dialog was dismissed`);
      if (failure) throw Object.assign(failure, { message: `goto ${url} failed: ${failure.message}` });
      if (reply?.errorText) throw new Error(`goto ${url} failed: ${reply.errorText}`);
      return reply && (!reply.loaderId || this._loaded.has(reply.loaderId)); // no loaderId: same-document navigation
    }, timeout, `goto ${url}: no load event within ${timeout} ms`);
  }

  async reload({ timeout = 15000 } = {}) {
    const loads = this._loads, dismissed = this._dismissed;
    await this._send('Page.reload', {}, timeout);
    await this._until(() => {
      if (this._dismissed > dismissed) throw new Error('reload was cancelled: the beforeunload dialog was dismissed');
      return this._loads > loads;
    }, timeout, `reload: no load event within ${timeout} ms`);
  }

  async evaluate(fn, ...args) {
    const expression = typeof fn === 'function'
      ? `(${fn})(${args.map((arg) => JSON.stringify(arg) ?? 'undefined').join(', ')})`
      : String(fn);
    const { result, exceptionDetails } = await this._send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (exceptionDetails) throw new Error(`evaluate failed: ${exceptionText(exceptionDetails)}`);
    if (!('unserializableValue' in result)) return result.value;
    const raw = result.unserializableValue; // NaN, Infinity, -Infinity, -0 or a bigint such as 12n
    return result.type === 'bigint' ? BigInt(raw.slice(0, -1)) : Number(raw);
  }

  async waitFor(fn, { timeout = 5000, interval = 50 } = {}, ...args) {
    const start = Date.now();
    for (let last = '';;) {
      try {
        const value = await this.evaluate(fn, ...args);
        if (value) return value;
        last = `last value: ${JSON.stringify(value)}`;
      } catch (err) {
        if (this.closed) throw err;
        last = `last error: ${err.message}`;
      }
      if (Date.now() - start >= timeout) throw new Error(`waitFor timed out after ${timeout} ms (${last}): ${String(fn).slice(0, 300)}`);
      await sleep(interval);
    }
  }

  async setViewport({ width, height, deviceScaleFactor = 1, mobile = false }) {
    await this._send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile });
    this._dsf = deviceScaleFactor;
  }

  /** media: 'print' | 'screen' | ''. features: [{ name, value }]. Each call replaces the previous emulation. */
  async emulateMedia({ media = '', features = [] } = {}) {
    await this._send('Emulation.setEmulatedMedia', { media, features });
  }

  /**
   * PNG. clip is { x, y, width, height } in CSS pixels relative to the document. Returns the absolute path.
   * Chrome renders at most 16384 device pixels per side (past that the image repeats), so a larger capture is
   * scaled down to fit: nothing is cut off, the resolution is lower.
   */
  async screenshot(file, { fullPage = false, clip } = {}) {
    const params = { format: 'png' };
    if (fullPage) {
      const { cssContentSize: size } = await this._send('Page.getLayoutMetrics');
      clip = { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height) };
    }
    if (clip) {
      const scale = Math.min(clip.scale ?? 1, 16384 / (Math.max(clip.width, clip.height) * this._dsf));
      Object.assign(params, { clip: { ...clip, scale }, captureBeyondViewport: true });
    }
    const { data } = await this._send('Page.captureScreenshot', params);
    return writeFile(file, Buffer.from(data, 'base64'));
  }

  /** options go straight to Page.printToPDF (paper sizes and margins in inches). Returns the absolute path. */
  async pdf(file, options = {}) {
    const { data } = await this._send('Page.printToPDF', { printBackground: true, ...options });
    return writeFile(file, Buffer.from(data, 'base64'));
  }

  // Scrolls the element into view and returns the viewport coordinates of its centre; throws when it cannot be hit.
  async _locate(selector, action) {
    const found = await this.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return { problem: 'no element matches' };
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const box = el.getClientRects()[0];
      if (!box || !box.width || !box.height) return { problem: 'the element has no visible box:' };
      const x = box.left + box.width / 2, y = box.top + box.height / 2;
      const hit = document.elementFromPoint(x, y);
      if (!hit) return { problem: 'the centre of the element is outside the viewport:' };
      if (el.contains(hit) || hit.closest('label')?.control === el) return { x, y };
      const name = hit.tagName.toLowerCase() + (hit.id ? `#${hit.id}` : '') + [...hit.classList].map((c) => `.${c}`).join('');
      return { problem: `the centre of the element is covered by <${name}>:` };
    }, selector);
    if (found.problem) throw new Error(`${action}: ${found.problem} ${selector}`);
    return found;
  }

  async click(selector, action = 'click') {
    const { x, y } = await this._locate(selector, action);
    const mouse = (type, button, buttons) => this._send('Input.dispatchMouseEvent', { type, x, y, button, buttons, clickCount: 1 });
    await mouse('mouseMoved', 'none', 0);
    await mouse('mousePressed', 'left', 1);
    await mouse('mouseReleased', 'left', 0);
  }

  // One real key stroke: keydown (+ keypress and input when the key produces text), then keyup.
  async _key(info, modifiers = 0, commands) {
    if (info.shift) modifiers |= MODIFIERS.Shift;
    const text = modifiers & 7 ? undefined : info.text; // with Alt/Ctrl/Meta held the key is a shortcut, not text
    const event = { key: info.key, code: info.code, windowsVirtualKeyCode: info.vk, nativeVirtualKeyCode: info.vk, modifiers };
    await this._send('Input.dispatchKeyEvent', { ...event, type: text ? 'keyDown' : 'rawKeyDown', text, unmodifiedText: text, commands });
    await this._send('Input.dispatchKeyEvent', { ...event, type: 'keyUp' });
  }

  /** 'Tab', 'Shift+Tab', 'Enter', 'Escape', 'Space', 'ArrowLeft', 'Home', 'End', 'Backspace', 'Delete', 'Control+a', 'x' ... */
  async press(key) {
    const [, prefix, name] = /^((?:(?:Shift|Control|Ctrl|Alt|Meta|Cmd)\+)*)(.+)$/s.exec(key) ?? [];
    if (!name) throw new Error(`press: unknown key "${key}"`);
    const modifiers = prefix.split('+').filter(Boolean).reduce((bits, mod) => bits | MODIFIERS[mod], 0);
    // In a shortcut such as Control+A the letter names the key, it does not ask for Shift.
    await this._key(keyInfo(modifiers & 7 && name.length === 1 ? name.toLowerCase() : name), modifiers);
  }

  async type(selector, text, { clear = false } = {}) {
    await this.click(selector, 'type');
    const focused = await this.evaluate((sel) => {
      const el = document.querySelector(sel), active = document.activeElement;
      return !!el && (el === active || el.contains(active) || el.control === active);
    }, selector);
    if (!focused) throw new Error(`type: the element did not take focus when clicked: ${selector}`);
    if (clear) { // select all, then Backspace
      const mac = process.platform === 'darwin';
      await this._key(keyInfo('a'), mac ? MODIFIERS.Meta : MODIFIERS.Control, mac ? ['selectAll'] : undefined);
      await this.press('Backspace');
    }
    for (const char of String(text)) await this._key(keyInfo(char));
  }

  async setInputFiles(selector, files) {
    const paths = [].concat(files).map((file) => path.resolve(file));
    for (const file of paths) if (!fs.existsSync(file)) throw new Error(`setInputFiles: file not found: ${file}`);
    const { result } = await this._send('Runtime.evaluate', { expression: `document.querySelector(${JSON.stringify(selector)})` });
    if (!result.objectId) throw new Error(`setInputFiles: no element matches ${selector}`);
    await this._send('DOM.setFileInputFiles', { files: paths, objectId: result.objectId });
  }

  /** Keep the system file dialog from opening. Each time the page asks for one, the request is kept for waitForFileChooser. */
  async interceptFileChooser(enabled = true) { await this._send('Page.setInterceptFileChooserDialog', { enabled }); }

  /**
   * Needs interceptFileChooser() first. Resolves with the oldest file chooser the page asked for and not returned before:
   * { mode, accept(files) }. Not calling accept is the same as pressing Cancel in the dialog. Rejects when none opens in time.
   */
  async waitForFileChooser({ timeout = 3000 } = {}) {
    const asked = await this._until(() => this._choosers.shift(), timeout, `waitForFileChooser: no file chooser opened within ${timeout} ms`);
    return {
      mode: asked.mode,
      accept: async (files) => {
        const paths = [].concat(files).map((file) => path.resolve(file));
        for (const file of paths) if (!fs.existsSync(file)) throw new Error(`file chooser: file not found: ${file}`);
        await this._send('DOM.setFileInputFiles', { files: paths, backendNodeId: asked.backendNodeId });
      },
    };
  }

  /** Browser-wide: downloads of every page land in dir, saved under their download GUID (no extension). */
  async setDownloadDir(dir) { await this._browser._setDownloadDir(path.resolve(dir)); }

  /** Resolves with the oldest finished download not returned before, so it may be called after the click. */
  async waitForDownload({ timeout = 10000 } = {}) {
    const done = await this._until(() => this._finished.shift(), timeout, `waitForDownload: no download finished within ${timeout} ms`);
    if (done.state !== 'completed') throw new Error(`waitForDownload: download ${done.state}: ${done.suggestedFilename} (${done.url})`);
    return { suggestedFilename: done.suggestedFilename, path: done.path, url: done.url };
  }

  /** With runBeforeUnload the page may stay open (dialog dismissed): check page.closed afterwards. */
  async close({ runBeforeUnload = false } = {}) {
    if (this.closed) return;
    const dismissed = this._dismissed;
    const request = runBeforeUnload ? this._send('Page.close') : this._browser._send('Target.closeTarget', { targetId: this.targetId });
    await request.catch((err) => { if (!this.closed) throw err; });
    await this._until(() => this.closed || this._dismissed > dismissed, 5000, 'close: the page did not close').catch(() => {});
  }
}

// ---- a small PNG reader: 8-bit RGB or RGBA, not interlaced, which is what Chrome writes ----
export function readPng(file) {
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
