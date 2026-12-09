// Fresh fetch of 2026-12-09 checker-c sources. Headless Chrome via puppeteer-core.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'pages');
fs.mkdirSync(OUT, { recursive: true });

const JOBS = [
  ['sabs', 'https://www.ontario.ca/laws/regulation/100034'],
  ['fsra-changes', 'https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026'],
  ['fsra-std', 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy'],
  ['fsra-cus', 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage'],
  ['fsra-qa', 'https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers'],
  ['act', 'https://www.ontario.ca/laws/statute/90i08'],
  ['fdr', 'https://www.ontario.ca/laws/regulation/900668'],
  ['r664', 'https://www.ontario.ca/laws/regulation/900664'],
  ['fsra-pdf', 'https://www.fsrao.ca/media/29826/download'],
];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--disable-blink-features=AutomationControlled'],
});

async function expand(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('details').forEach((d) => { d.open = true; });
    const buttons = [...document.querySelectorAll('button, [role="button"], a')];
    for (const el of buttons) {
      const t = (el.innerText || el.getAttribute('aria-label') || '').trim().toLowerCase();
      if (/expand all|show all|read more|view more/.test(t)) {
        try { el.click(); } catch { /* ignore */ }
      }
    }
    const collapsed = [...document.querySelectorAll('button[aria-expanded="false"]')];
    for (const el of collapsed) {
      if (el.closest('header, nav, footer')) continue;
      try { el.click(); } catch { /* ignore */ }
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
}

for (const [key, url] of JOBS) {
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1400, height: 2400 });
  const started = new Date().toISOString();
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    const status = resp ? resp.status() : null;
    const headers = resp ? resp.headers() : {};
    const ctype = headers['content-type'] || '';
    if (key === 'fsra-pdf' || ctype.includes('pdf')) {
      const buf = Buffer.from(await resp.bytes());
      const pdfPath = path.join(OUT, `${key}.pdf`);
      fs.writeFileSync(pdfPath, buf);
      fs.writeFileSync(path.join(OUT, `${key}.url`), `${url}\n${page.url()}\n${status}\n${started}\ncontent-type: ${ctype}\nbytes: ${buf.length}\n`);
      console.log(key, status, ctype, buf.length);
      await page.close();
      continue;
    }
    // e-Laws is a SPA. Wait until the regulation body is actually in the DOM.
    const deadline = Date.now() + 45000;
    let text = '';
    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 1500));
      text = await page.evaluate(() => (document.body ? document.body.innerText : ''));
      if (text.length > 8000 && /currency|section|benefit|fault|direct compensation/i.test(text)) break;
      if (!url.includes('ontario.ca') && text.length > 1500 && !/just a moment|checking your browser/i.test(text)) break;
    }
    await expand(page);
    await new Promise((r) => setTimeout(r, 2000));
    text = await page.evaluate(() => (document.body ? document.body.innerText : '')).then((t) => t.replace(/\u00a0/g, ' '));
    fs.writeFileSync(path.join(OUT, `${key}.txt`), text);
    fs.writeFileSync(path.join(OUT, `${key}.url`), `${url}\n${page.url()}\n${status}\n${started}\ncontent-type: ${ctype}\nchars: ${text.length}\n`);
    console.log(key, status, page.url(), text.length);
  } catch (err) {
    fs.writeFileSync(path.join(OUT, `${key}.url`), `${url}\nERROR\n\n${started}\n${String(err).slice(0, 500)}\n`);
    console.log(key, 'ERR', String(err).slice(0, 200));
  }
  await page.close();
}

await browser.close();
console.log('fetch done');
