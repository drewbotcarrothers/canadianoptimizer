// Open one Canada.ca page, click "text version" / expand details, save innerText.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import http from 'node:http';

const url = process.argv[2];
const out = process.argv[3];
const port = Number(process.argv[4] || 9333);
const profile = `/tmp/cca-expand-${port}`;
const chrome = spawn('google-chrome', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, 'about:blank',
], { stdio: 'ignore' });

function get(u) {
  return new Promise((resolve, reject) => {
    http.get(u, (res) => { let d = ''; res.on('data', (c) => (d += c)); res.on('end', () => resolve(d)); }).on('error', reject);
  });
}

try {
  let wsUrl = '';
  for (let i = 0; i < 40 && !wsUrl; i++) {
    await delay(250);
    try {
      const list = JSON.parse(await get(`http://127.0.0.1:${port}/json/list`));
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) wsUrl = page.webSocketDebuggerUrl;
    } catch { /* wait */ }
  }
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params }));
  });
  await send('Page.enable');
  await send('Page.navigate', { url });
  await delay(4000);
  const clicked = await send('Runtime.evaluate', {
    expression: `(() => {
      const hits = [];
      document.querySelectorAll('details').forEach(d => { d.open = true; });
      const nodes = [...document.querySelectorAll('a, button, summary')];
      for (const n of nodes) {
        const t = (n.innerText || '').trim().toLowerCase();
        if (t.includes('text version') || t.includes('view text') || t === 'basic html') {
          hits.push(t.slice(0, 80) + ' | ' + (n.href || ''));
          try { n.click(); } catch (e) {}
        }
      }
      return hits.join('\\n');
    })()`,
    returnByValue: true,
  });
  await delay(2500);
  const inner = await send('Runtime.evaluate', { expression: 'document.body.innerText', returnByValue: true });
  const links = await send('Runtime.evaluate', {
    expression: `[...document.querySelectorAll('a')].map(a => a.href).filter(h => /30400|text|basic|s5|5000/.test(h)).slice(0, 40).join('\\n')`,
    returnByValue: true,
  });
  writeFileSync(out, (inner.result?.result?.value || '') + '\n\n---CLICKS---\n' + (clicked.result?.result?.value || '') + '\n\n---LINKS---\n' + (links.result?.result?.value || ''));
  console.log('wrote', out, 'chars', (inner.result?.result?.value || '').length);
  ws.close();
} finally {
  chrome.kill('SIGKILL');
}
