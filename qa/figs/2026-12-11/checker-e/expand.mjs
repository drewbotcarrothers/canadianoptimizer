// Re-fetch CMHC pages with accordions opened, and save PDF hrefs.
import { chromium } from '/home/ubuntu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGES = join(HERE, 'pages');

const JOBS = [
  ['cmhc-purchase', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase'],
  ['cmhc-home-start', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/home-start'],
  ['cmhc-rental-income', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income'],
  ['cmhc-premiums', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans'],
];

function nowToronto() {
  return new Date().toLocaleString('sv-SE', { timeZone: 'America/Toronto', hour12: false }).replace(' ', 'T');
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
});
const ctx = await browser.newContext({
  locale: 'en-CA',
  viewport: { width: 1400, height: 2400 },
  userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});

for (const [key, url] of JOBS) {
  const page = await ctx.newPage();
  const started = nowToronto();
  const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  const status = resp ? resp.status() : null;
  await page.waitForTimeout(3500);
  // Accept cookies if present so overlays do not block clicks.
  await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')];
    const accept = buttons.find((b) => /accept all/i.test(b.textContent || ''));
    if (accept) accept.click();
  }).catch(() => {});
  await page.waitForTimeout(500);
  const clicked = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('button, [role="button"], summary, .accordion-title, [aria-expanded]')];
    let n = 0;
    for (const el of nodes) {
      const label = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      if (/accept|customize|search|menu|sign in|français|share/i.test(label)) continue;
      try {
        el.click();
        n += 1;
      } catch (e) {}
    }
    document.querySelectorAll('details').forEach((d) => { d.open = true; });
    return n;
  });
  await page.waitForTimeout(1500);
  const text = await page.evaluate(() => {
    const main = document.querySelector('main') || document.body;
    const raw = main.innerText || '';
    const hidden = (main.textContent || '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
    return hidden.length > raw.length + 400 ? hidden : raw;
  });
  const links = await page.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.href).filter((h) => /pdf|fact/i.test(h)));
  const finished = nowToronto();
  writeFileSync(join(PAGES, `${key}.txt`), text || '');
  writeFileSync(join(PAGES, `${key}.url`), [
    `requested: ${url}`,
    `final: ${page.url()}`,
    `status: ${status ?? ''}`,
    `started: ${started}`,
    `finished: ${finished}`,
    `bytes: ${(text || '').length}`,
    `accordions_clicked: ${clicked}`,
    `pdf_links: ${links.join(' | ')}`,
    'method: playwright, accordions expanded',
  ].join('\n') + '\n');
  console.log(`${key} status=${status} bytes=${(text || '').length} clicked=${clicked}`);
  console.log('  pdfs', links.slice(0, 8).join('\n  '));
  const has = ['1,500,000', '95% LTV', 'Cannot proceed', '0.20%', '4.20%'].filter((s) => text.includes(s));
  console.log('  hits', has.join(', ') || 'NONE');
  await page.close();
}
await browser.close();
