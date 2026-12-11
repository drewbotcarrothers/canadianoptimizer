// Fetch primary sources for the 2026-12-11 part-e independent check.
// Saves visible text and a .url sidecar (URL, final URL, HTTP status, fetch time).
import { chromium } from '/home/ubuntu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGES = join(HERE, 'pages');
mkdirSync(PAGES, { recursive: true });

const JOBS = [
  ['fcac-down-payment', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html'],
  ['finance-reforms', 'https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html'],
  ['cmhc-purchase', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase'],
  ['cmhc-premiums', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans'],
  ['cmhc-home-start', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/home-start'],
  ['cmhc-rental-income', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income'],
  ['cra-hbp', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html'],
  ['cra-fhsa', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html'],
  ['fcac-preapproval', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html'],
  ['fcac-preparing', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html'],
  ['osfi-mqr', 'https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages'],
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
  let status = null;
  let finalUrl = url;
  let err = '';
  let text = '';
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    status = resp ? resp.status() : null;
    finalUrl = page.url();
    await page.waitForTimeout(4000);
    await page.evaluate(() => {
      document.querySelectorAll('details').forEach((d) => { d.open = true; });
    }).catch(() => {});
    await page.waitForTimeout(1500);
    text = await page.evaluate(() => document.body ? document.body.innerText : '');
  } catch (e) {
    err = String(e && e.message ? e.message : e);
  }
  const finished = nowToronto();
  writeFileSync(join(PAGES, `${key}.txt`), text || '');
  writeFileSync(join(PAGES, `${key}.url`), [
    `requested: ${url}`,
    `final: ${finalUrl}`,
    `status: ${status ?? ''}`,
    `started: ${started}`,
    `finished: ${finished}`,
    `bytes: ${(text || '').length}`,
    err ? `error: ${err}` : '',
  ].filter(Boolean).join('\n') + '\n');
  console.log(`${key} status=${status} bytes=${(text || '').length} final=${finalUrl} ${err ? 'ERR ' + err.slice(0, 180) : ''}`);
  await page.close();
}
await browser.close();
