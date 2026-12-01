// Rebuild figure ids after the 2026-12-01 text updates, and correct rows whose
// cited pages do not state the claim. Uses the same figureKey as figures.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractNumbers, figureKey } from '../../../../scripts/content/figures.mjs';
import { loadSite } from '../../../../scripts/content/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'https://www.vanguard.ca/en/product/etf/asset-allocation/';
const B = 'https://www.blackrock.com/ca/investors/en/products/';
const URLS = {
  veqt: [V + '9692/vanguard-all-equity-etf-portfolio', 'Vanguard Canada: All-Equity ETF Portfolio (VEQT)'],
  vgro: [V + '9579/vanguard-growth-etf-portfolio', 'Vanguard Canada: Growth ETF Portfolio (VGRO)'],
  vbal: [V + '9578/vanguard-balanced-etf-portfolio', 'Vanguard Canada: Balanced ETF Portfolio (VBAL)'],
  vcns: [V + '9577/vanguard-conservative-etf-portfolio', 'Vanguard Canada: Conservative ETF Portfolio (VCNS)'],
  xeqt: [B + '309480/ishares-core-equity-etf-portfolio', 'BlackRock Canada: iShares Core Equity ETF Portfolio (XEQT)'],
  xgro: [B + '239447/ishares-balanced-growth-coreportfoliotm-fund', 'BlackRock Canada: iShares Core Growth ETF Portfolio (XGRO)'],
  xbal: [B + '239449/ishares-balanced-income-coreportfoliotm-fund', 'BlackRock Canada: iShares Core Balanced ETF Portfolio (XBAL)'],
  xcns: [B + '309484/ishares-core-conservative-balanced-etf-portfolio', 'BlackRock Canada: iShares Core Conservative Balanced ETF Portfolio (XCNS)'],
  vfeepress: ['https://www.vanguard.ca/content/dam/intl/americas/canada/en/documents/PressRelease_Vanguard_PriceChanges_Final.pdf', 'Vanguard Canada: fee reductions press release'],
  vgro_etffacts_raw: ['https://fund-docs.vanguard.com/VGRO_Growth_ETF_Portfolio_ETF_9579_EN_FACTS.pdf', 'Vanguard Investments Canada: VGRO ETF Facts'],
  vbuilt: ['https://www.vanguard.ca/en/latest-updates/built-for-investors', 'Vanguard Canada: Built for investors'],
  fcac_dc: ['https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html', 'Financial Consumer Agency of Canada: Debt consolidation'],
  fcac_pl: ['https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html', 'Financial Consumer Agency of Canada: Personal loans'],
  fcac_choose: ['https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html', 'Financial Consumer Agency of Canada: Choosing a credit card'],
  fcac_pay: ['https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html', 'Financial Consumer Agency of Canada: Paying off your credit card'],
  obsi_bt: ['https://www.obsi.ca/en/news/posts/consumer-bulletin-things-to-consider-before-you-accept-a-balance-transfer-offer/', 'Ombudsman for Banking Services and Investments: Things to consider before you accept a balance transfer offer'],
};

const REPLACEMENTS = [
  ['November 30, 2026', 'November 30, 2026'],
  ['November 30, 2026', 'November 30, 2026'],
  ['about 26.8%', '26.45%'],
  ['36.23%', '36.34%'],
  ['19.92%', '20.02%'],
  ['19.70%', '19.74%'],
  ['13.12%', '12.90%'],
  ['3.85%', '3.93%'],
  ['3.06%', '3.02%'],
  ['16.18%', '15.92%'],
  ['3.96%', '3.90%'],
  ['20.14%', '19.82%'],
  ['79.70%', '80.03%'],
  ['1.99%', '1.96%'],
  ['1.97%', '1.94%'],
  ['38.66%', '38.34%'],
  ['45.5%', '45.4%'],
  ['4.8%', '4.9%'],
  ['$19,920', '$20,020'],
  ['$19,700', '$19,740'],
  ['26.8%', '26.45%'],
];
const NEEDLE_REPLACEMENTS = [
  ['36\\.23', '36\\.34'],
  ['19\\.92', '20\\.02'],
  ['19\\.70', '19\\.74'],
  ['13\\.72', '13\\.66'],
  ['13\\.12', '12\\.90'],
  ['17\\.91', '18\\.11'],
  ['14\\.82', '14\\.97'],
  ['14\\.67', '14\\.76'],
  ['31\\.22', '31\\.45'],
  ['25\\.58', '25\\.59'],
  ['24\\.37', '24\\.29'],
  ['38\\.66', '38\\.34'],
  ['26\\.78', '26\\.45'],
  ['9\\.96', '9\\.92'],
  ['9\\.60', '9\\.70'],
  ['9\\.59', '9\\.72'],
  ['6\\.25', '6\\.19'],
  ['6\\.02', '5\\.98'],
  ['5\\.82', '5\\.77'],
  ['4\\.85', '4\\.92'],
  ['4\\.23', '4\\.17'],
  ['4\\.18', '4\\.13'],
  ['3\\.85', '3\\.93'],
  ['3\\.06', '3\\.02'],
  ['2\\.97', '3\\.04'],
  ['1\\.99', '1\\.96'],
  ['1\\.97', '1\\.94'],
  ['1\\.90', '1\\.95'],
  ['Nov 25, 2026', 'Nov 27, 2026'],
];

function applyText(s) {
  let o = s ?? '';
  for (const [a, b] of REPLACEMENTS) o = o.split(a).join(b);
  return o;
}
function applyNeedle(s) {
  if (!s || s.includes('Date.UTC') || s.includes('formattedX')) return '';
  let o = s;
  for (const [a, b] of NEEDLE_REPLACEMENTS) o = o.split(a).join(b);
  return o;
}
function walkNeedles(f) {
  if (f.needle) f.needle = applyNeedle(f.needle);
  if (Array.isArray(f.extraNeedles)) f.extraNeedles = f.extraNeedles.map(([k, rx]) => [k, applyNeedle(rx)]).filter(([, rx]) => rx);
  if (Array.isArray(f.combo)) f.combo = f.combo.map(([k, rx]) => [k, applyNeedle(rx)]).filter(([, rx]) => rx);
}

function narrow(f, keys) {
  const want = new Set(keys);
  if (Array.isArray(f.combo)) f.combo = f.combo.filter(([k]) => want.has(k));
  if (Array.isArray(f.extraNeedles)) f.extraNeedles = f.extraNeedles.filter(([k]) => want.has(k));
  if (f.needleSource && !want.has(f.needleSource)) {
    const first = (f.combo || [])[0];
    if (first) {
      f.needleSource = first[0];
      f.needle = first[1];
      f.combo = f.combo.slice(1);
      f.extraNeedles = f.combo.map((x) => [...x]);
    }
  }
  const used = new Set([f.needleSource, ...(f.combo || []).map((c) => c[0])].filter(Boolean));
  f.derivedFrom = [...used].filter((k) => URLS[k]).map((k) => URLS[k][0]);
}

const FULL = {
  '272,287,718': '5,272,287,718',
  '571,121,567': '3,571,121,567',
};

const site = await loadSite();
const slugs = ['vgro-vs-xgro-canada', 'best-all-in-one-etfs-canada', 'balance-transfer-vs-consolidation-loan-canada'];
for (const slug of slugs) {
  const post = site.all.find((p) => p.slug === slug);
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  const extracted = [];
  const seen = new Set();
  for (const n of extractNumbers(post.content)) {
    const id = figureKey(n.value, n.context);
    if (seen.has(id)) continue;
    seen.add(id);
    extracted.push({ ...n, id });
  }
  const byNew = new Map();
  for (const f of log.figures) {
    const extractedValue = applyText(f.value);
    const context = applyText(f.context);
    const id = figureKey(extractedValue, context);
    const row = { ...f, context, id };
    walkNeedles(row);
    const ctx = row.context;
    // Illustrative age, not the 60/40 target.
    if (/not automatically the right one at 60/.test(ctx) && row.value === '60') {
      row.kind = 'example';
      row.sourceUrl = '';
      row.sourceName = '';
      row.derivedFrom = [];
      row.combo = undefined;
      row.needle = '';
      row.needleSource = '';
      row.extraNeedles = [];
      row.formula = '';
      row.note = 'illustrative age in a sentence about revisiting the mix, not a 60/40 fund target';
    }
    // 0.18% MER of XBAL and XCNS is not XGRO's pre-cut management fee.
    if (row.value === '0.18%' && /XBAL and XCNS/.test(ctx) && /0\.18%/.test(ctx) && (row.combo || []).some((c) => c[0] === 'xgro')) {
      narrow(row, ['xbal', 'xcns']);
    }
    if (/Both target 60% stocks and 40% bonds/.test(ctx) && (row.value === '60%' || row.value === '40%')) narrow(row, ['vbal', 'xbal']);
    if (/Both target 40% stocks and 60% bonds/.test(ctx) && (row.value === '40%' || row.value === '60%')) narrow(row, ['vcns', 'xcns']);
    if (/difference between 100% stocks and 60% stocks/.test(ctx) && row.value === '60%') narrow(row, ['vbal', 'xbal']);
    if (/down to 40% stocks/.test(ctx) && row.value === '40%') narrow(row, ['vcns', 'xcns']);
    if (/moves from the 80\/20 mix to the 60\/40 mix|from the 80\/20 mix to the 60\/40 mix/.test(ctx) && (row.value === '60' || row.value === '40')) narrow(row, ['vbal', 'xbal']);
    if (/Both aim for 80% stocks and 20% bonds at a 0\.17% management fee/.test(ctx) && row.value === '0.17%') narrow(row, ['vgro', 'xgro']);
    if (/whose 0\.22% MER sits next to a 0\.17% fee/.test(ctx) && row.value === '0.17%') narrow(row, ['veqt', 'vgro', 'vbal', 'vcns']);
    // Published XBAL weight, not a chart point and not a rounded 26.8.
    if (row.value === '26.8%' || (extractedValue === '26.45%' && /Canadian universe bond ETF/.test(ctx))) {
      row.kind = 'sourced';
      row.value = '26.45%';
      row.sourceUrl = URLS.xbal[0];
      row.sourceName = URLS.xbal[1];
      row.derivedFrom = [];
      row.needle = 'XBB ISHS CORE CAD UNIV BND IDX ETF.{0,80}? 26\\.45 ';
      row.needleSource = 'xbal';
      row.extraNeedles = [];
      row.combo = undefined;
      row.formula = '';
      row.verify = { ...(row.verify || {}), note: '' };
    }
    if (FULL[extractedValue] && ctx.includes(FULL[extractedValue])) row.value = FULL[extractedValue];
    else row.value = extractedValue;
    row.asOf = '2026-12-01';
    byNew.set(id, row);
  }
  const next = [];
  const missing = [];
  for (const n of extracted) {
    const row = byNew.get(n.id);
    if (!row) {
      missing.push(n);
      continue;
    }
    if (row.context !== n.context) {
      // Keep the extracted sentence so the log matches the post.
      row.context = n.context;
    }
    next.push(row);
  }
  console.log(slug, 'extracted', extracted.length, 'kept', next.length, 'missing', missing.length);
  for (const n of missing) console.log('  MISSING', JSON.stringify(n.value), n.context.slice(0, 110));
  if (missing.length) process.exitCode = 1;
  fs.writeFileSync(file, JSON.stringify({ slug, publishDate: log.publishDate, figures: next }, null, 2) + '\n');
}
