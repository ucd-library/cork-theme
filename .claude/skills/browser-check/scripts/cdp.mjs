#!/usr/bin/env node
/**
 * @file Evaluates a JavaScript expression on one or more pages in headless Chrome, over the DevTools protocol, and prints
 * each result as JSON with the page's console errors and warnings. Optionally screenshots each page after evaluating.
 *
 * Usage: node cdp.mjs <exprFile> <url>... [--shots <dir>] [--width 1280] [--height 900] [--wait 5000]
 *
 * The expression file holds an expression, usually an async IIFE that returns something JSON-serializable:
 *   (async () => ({ title: document.title }))()
 *
 * Each run uses its own temporary Chrome profile and lets Chrome pick a free debugging port, so several runs can go at once.
 * Set CHROME_PATH if Chrome isn't at the default macOS path.
 */
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/**
 * @description Waits a while.
 * @param {Number} ms - Milliseconds.
 * @returns {Promise}
 */
const wait = ms => new Promise(r => setTimeout(r, ms));

/**
 * @description Reads the command line.
 * @param {String[]} argv - Arguments after the script name.
 * @returns {Object} {exprFile, urls, shots, width, height, waitMs}
 */
function parseArgs(argv) {
  const opts = { urls: [], shots: '', width: 1280, height: 900, waitMs: 5000 };
  for ( let i = 0; i < argv.length; i++ ) {
    const arg = argv[i];
    if ( arg === '--shots' ) opts.shots = argv[++i];
    else if ( arg === '--width' ) opts.width = Number(argv[++i]);
    else if ( arg === '--height' ) opts.height = Number(argv[++i]);
    else if ( arg === '--wait' ) opts.waitMs = Number(argv[++i]);
    else if ( !opts.exprFile ) opts.exprFile = arg;
    else opts.urls.push(arg);
  }
  if ( !opts.exprFile || !opts.urls.length ) {
    console.error('Usage: node cdp.mjs <exprFile> <url>... [--shots <dir>] [--width 1280] [--height 900] [--wait 5000]');
    process.exit(1);
  }
  return opts;
}

/**
 * @description Starts headless Chrome with a temporary profile, and waits for its DevTools port.
 * @param {Object} opts - {width, height}
 * @returns {Promise<Object>} {chrome, profile, port}
 */
async function startChrome(opts={}) {
  const profile = mkdtempSync(path.join(tmpdir(), 'cork-cdp-'));
  const chrome = spawn(CHROME, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    `--window-size=${opts.width},${opts.height}`, 'about:blank'
  ], { stdio: 'ignore' });
  const portFile = path.join(profile, 'DevToolsActivePort');
  for ( let i = 0; i < 100 && !existsSync(portFile); i++ ) await wait(100);
  if ( !existsSync(portFile) ) throw new Error(`Chrome didn't start: is it at ${CHROME}? Set CHROME_PATH.`);
  const port = readFileSync(portFile, 'utf8').split('\n')[0];
  return { chrome, profile, port };
}

/**
 * @description Connects to Chrome's first page target over a WebSocket.
 * @param {String} port - Chrome's DevTools port.
 * @returns {Promise<Object>} {send, close, logs}: send(method, params) resolves with the response; logs collects console errors and warnings.
 */
async function connect(port) {
  let targets = [];
  for ( let i = 0; i < 50 && !targets.length; i++ ) {
    try { targets = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).filter(t => t.type === 'page'); } catch (e) { /* not ready */ }
    if ( !targets.length ) await wait(100);
  }
  const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0;
  const pending = {};
  const logs = [];
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if ( pending[d.id] ) { pending[d.id](d); delete pending[d.id]; }
    if ( d.method === 'Runtime.exceptionThrown' ) {
      logs.push('exception: ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).slice(0, 300));
    }
    if ( d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type) ) {
      logs.push(d.params.type + ': ' + d.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 300));
    }
    if ( d.method === 'Log.entryAdded' && ['error', 'warning'].includes(d.params.entry.level) ) {
      logs.push(d.params.entry.level + ': ' + d.params.entry.text.slice(0, 300) + ' ' + (d.params.entry.url || ''));
    }
  };
  const send = (method, params={}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable');
  await send('Log.enable');
  return { send, logs, close: () => ws.close() };
}

/**
 * @description Visits each URL, evaluates the expression, prints the result and console messages, and takes screenshots.
 */
async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const expression = readFileSync(opts.exprFile, 'utf8');
  if ( opts.shots ) mkdirSync(opts.shots, { recursive: true });
  const { chrome, profile, port } = await startChrome(opts);
  try {
    const page = await connect(port);
    // the window can't go below about 500px wide in headless Chrome, so set the viewport directly; narrow widths act as a phone
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: opts.width, height: opts.height, deviceScaleFactor: 1, mobile: opts.width < 768
    });
    for ( const [i, url] of opts.urls.entries() ) {
      page.logs.length = 0;
      await page.send('Page.navigate', { url });
      await wait(opts.waitMs);
      const res = await page.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      const value = res.result?.exceptionDetails ? { error: res.result.exceptionDetails.exception?.description } : res.result?.result?.value;
      console.log(`### ${url}`);
      console.log(JSON.stringify(value ?? null, null, 1));
      console.log('console: ' + JSON.stringify(page.logs.filter(l => !l.includes('Lit is in dev mode'))));
      if ( opts.shots ) {
        const shot = await page.send('Page.captureScreenshot', { format: 'png' });
        const file = path.join(opts.shots, `shot-${i}.png`);
        writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
        console.log(`screenshot: ${file}`);
      }
    }
    page.close();
  } finally {
    chrome.kill();
    await wait(300);
    rmSync(profile, { recursive: true, force: true });
  }
}

main();
