// Headless Chrome fetch for the 2026-12-01 checker.
// canada.ca often returns an empty body to curl; this uses Chrome's DevTools
// protocol so each saved page has a real HTTP status.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import http from 'node:http';

const OUT = new URL('./pages/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const JOBS = [
  ['ccc', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html'],
  ['l30500', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30499-30500-canada-caregiver-infirm-children-under-18-years.html'],
  ['l30450', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30450-caregiver-infirm-dependant.html'],
  ['l30425', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30425-caregiver-spouse-dependant.html'],
  ['l30300', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30300-spouse-common-law-partner-amount.html'],
  ['l30400', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html'],
  ['idx', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html'],
  ['r25', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html'],
  ['r26', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html'],
  ['on', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html'],
  ['s118', 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html'],
  ['elig', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/who-eligible.html'],
  ['exp', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/expenses-claim.html'],
  ['who', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/who-claim-deduction.html'],
  ['how', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/how-claim.html'],
  ['folio', 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c1-child-care-expense-deduction.html'],
  ['t778', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t778.html'],
  ['s63', 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-63.html'],
  ['sched5', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/5000-s5.html'],
];

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => resolve(d));
    }).on('error', reject);
  });
}

async function fetchOne(key, url, port) {
  const profile = `/tmp/cca-profile-${port}`;
  const chrome = spawn('google-chrome', [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    'about:blank',
  ], { stdio: 'ignore' });
  const started = Date.now();
  let status = 'ERR';
  let finalUrl = url;
  let text = '';
  let modified = 'unknown';
  let title = '';
  try {
    let wsUrl = '';
    for (let i = 0; i < 40; i++) {
      await delay(250);
      try {
        const list = JSON.parse(await get(`http://127.0.0.1:${port}/json/list`));
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) { wsUrl = page.webSocketDebuggerUrl; break; }
      } catch { /* chrome not up yet */ }
    }
    if (!wsUrl) throw new Error('no debugger page');
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0;
    const pending = new Map();
    const events = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg);
        pending.delete(msg.id);
      } else if (msg.method) events.push(msg);
    };
    const send = (method, params = {}) => new Promise((resolve) => {
      const n = ++id;
      pending.set(n, resolve);
      ws.send(JSON.stringify({ id: n, method, params }));
    });
    await send('Network.enable');
    await send('Page.enable');
    const nav = await send('Page.navigate', { url });
    if (nav.result?.errorText) throw new Error(nav.result.errorText);
    const deadline = Date.now() + 45000;
    let mainStatus = null;
    let mainUrl = url;
    while (Date.now() < deadline) {
      await delay(200);
      for (const ev of events) {
        if (ev.method === 'Network.responseReceived' && ev.params.type === 'Document') {
          mainStatus = ev.params.response.status;
          mainUrl = ev.params.response.url;
        }
      }
      if (mainStatus && events.some((e) => e.method === 'Page.loadEventFired')) break;
    }
    await send('Runtime.evaluate', { expression: `document.querySelectorAll('details').forEach(d=>d.open=true)` });
    await delay(800);
    const inner = await send('Runtime.evaluate', { expression: 'document.body ? document.body.innerText : ""', returnByValue: true });
    text = (inner.result?.result?.value || '').replace(/\u00a0/g, ' ');
    const meta = await send('Runtime.evaluate', {
      expression: `(() => {
        const m = document.querySelector('meta[name="dcterms.modified"], meta[property="dcterms:modified"]');
        return JSON.stringify({ title: document.title || '', modified: m ? m.content : '' });
      })()`,
      returnByValue: true,
    });
    try {
      const j = JSON.parse(meta.result?.result?.value || '{}');
      title = j.title || '';
      modified = j.modified || 'unknown';
    } catch { /* ignore */ }
    status = mainStatus ?? 'NO-STATUS';
    finalUrl = mainUrl;
    ws.close();
  } catch (e) {
    text = `FETCH ERROR: ${e.message || e}`;
    status = 'ERR';
  } finally {
    chrome.kill('SIGKILL');
  }
  const when = new Date().toLocaleString('sv-SE', { timeZone: 'America/Toronto' }).replace(' ', 'T') + '-05:00';
  const file = (name) => new URL(name, OUT);
  writeFileSync(file(`${key}.txt`), text);
  writeFileSync(file(`${key}.url`), `${url}\n${finalUrl}\n${status}\n${when}\nbytes=${text.length}\nmodified=${modified}\ntitle=${title.replace(/\s+/g, ' ').slice(0, 180)}\nfetch_ms=${Date.now() - started}\n`);
  console.log(key, status, text.length, modified, `${((Date.now() - started) / 1000).toFixed(0)}s`);
}

const ports = [9222, 9223, 9224];
let cursor = 0;
async function worker(port) {
  while (cursor < JOBS.length) {
    const job = JOBS[cursor++];
    await fetchOne(job[0], job[1], port);
  }
}
await Promise.all(ports.map((p) => worker(p)));
console.log('DONE');
