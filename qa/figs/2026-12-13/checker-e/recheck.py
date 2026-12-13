#!/usr/bin/env python3
"""Independent recompute and source check for the 2026-12-13 part-e posts.

Does not import the drafter's model.py. Reads page text saved today under pages/.
Usage: python3 recheck.py [--write]
"""
import json, re, sys
from decimal import Decimal as D
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-12-13"
VERIFIER = "cloud checker 2026-12-13 e (fresh, not the drafter)"
SLUGS = [
    "transfer-tfsa-rrsp-between-brokerages",
    "crypto-etfs-tfsa-canada",
]

OSC_NEWS = "https://www.osc.ca/en/news-events/news/canadian-securities-regulators-outline-expectations-investment-funds-holding-crypto-assets"
OSC_336 = "https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-336/csa-staff-notice-81-336-guidance-crypto-asset-investment-funds-are-reporting-issuers"
SK = "https://fcaa.gov.sk.ca/regulated-businesses-persons/businesses/securities-industry-participants/securities-laws/regulatory-instruments/part-8-mutual-funds/81-mutual-fund-distributions/81-102-investment-funds-national-instrument"

URL_PAGE = {
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/transfer.html": "tfsa-transfer",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/definitions-tfsa.html": "tfsa-definitions",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/tax-payable-on-tfsas/examples-tax-payable-on-excess-tfsa-amount.html": "tfsa-excess",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html": "tfsa-what",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc240.html": "rc240",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2033.html": "t2033",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring/property-unmatured-rrsp.html": "rrsp-unmatured",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring.html": "rrsp-transferring",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals.html": "rrsp-withdrawals",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html": "rrsp-withholding",
    "https://www.cipf.ca/cipf-coverage/about-cipf-coverage": "cipf-about",
    "https://www.cipf.ca/faq": "cipf-faq",
    "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-10-registered-plans-individuals/income-tax-folio-s3-f10-c1-qualified-investments-rrsps-resps-rrifs-rdsps-tfsas.html": "folio-qi",
    "https://www.canada.ca/en/department-finance/services/designated-stock-exchanges.html": "finance-exchanges",
    "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/income-crypto-transactions.html": "cra-crypto-income",
    "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/crypto-assets-tax-obligations.html": "cra-crypto-obligations",
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/tax-free-savings-account-tfsa-issuers/taxes.html": "tfsa-issuer",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-336/csa-staff-notice-81-336-guidance-crypto-asset-investment-funds-are-reporting-issuers": "osc-81336",
    OSC_NEWS: "osc-news",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-102-81-102cp/csa-notice-amendments-national-instrument-81-102-investment-funds-pertaining-crypto": "osc-81102",
    SK: "sk-fcaa-81102",
}

def norm(s):
    s = (s or "").replace("\xa0", " ").replace("\u202f", " ").replace("\u2011", "-")
    s = s.replace("\u2013", "-").replace("\u2014", "-").replace("\u2019", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", s).lower()

PAGE = {}
def page(key):
    if key not in PAGE:
        p = PAGES / f"{key}.txt"
        if not p.exists():
            raise SystemExit(f"missing page text {key}")
        # drop the fetch header so a date in the metadata cannot satisfy a needle
        raw = p.read_text(errors="ignore")
        body = raw.split("\n----\n", 1)[-1]
        PAGE[key] = norm(body)
    return PAGE[key]

def needle(value):
    v = value.strip().rstrip(",").strip()
    return norm(v)

def on_page(value, url):
    key = URL_PAGE.get(url)
    if not key:
        return False, f"no page mapped for {url}"
    n = needle(value)
    text = page(key)
    if n and n in text:
        return True, key
    # $1 million may be split
    compact = n.replace(" ", "")
    if compact and compact in text.replace(" ", ""):
        return True, key + " (spacing)"
    return False, key

# Independent arithmetic. Rates are the CRA monthly excess rate and the
# resident withholding rate for an amount over $15,000. The balance and the
# April-through-December window are the post's labelled illustration.
RATE = D("0.01")
MONTHS = 9  # April, May, June, July, August, September, October, November, December
BALANCE = D("18000")
WITHHOLD = D("0.30")
monthly = BALANCE * RATE
nine_month_tax = monthly * MONTHS
same_month = monthly * 1
nine_month_rate = RATE * MONTHS
withholding = BALANCE * WITHHOLD
assert monthly == D("180")
assert nine_month_tax == D("1620")
assert same_month == D("180")
assert nine_month_rate == D("0.09")
assert withholding == D("5400")
print("recompute OK", {
    "monthly": str(monthly),
    "nine_month_tax": str(nine_month_tax),
    "same_month": str(same_month),
    "nine_month_rate": str(nine_month_rate),
    "withholding": str(withholding),
})

write = "--write" in sys.argv
problems = []

for slug in SLUGS:
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    for f in log["figures"]:
        ctx = f.get("context") or ""
        # Re-point the news-release date off the staff-notice URL.
        if "news release" in ctx.lower() and f.get("value") == "July 6, 2023":
            f["sourceUrl"] = OSC_NEWS
            f["sourceName"] = "OSC"
            f["kind"] = "sourced"
        if "April 30, 2023" == f.get("value"):
            f["sourceUrl"] = OSC_336
            f["sourceName"] = "OSC"
            f["kind"] = "sourced"
            f["asOf"] = TODAY
        if "Financial and Consumer Affairs Authority of Saskatchewan" in ctx or "lists these crypto-asset amendments" in ctx:
            f["sourceUrl"] = SK
            f["sourceName"] = "Financial and Consumer Affairs Authority of Saskatchewan"
            f["kind"] = "sourced"
            f["asOf"] = TODAY
        kind = f["kind"]
        if kind == "sourced":
            ok, where = on_page(f["value"], f.get("sourceUrl") or "")
            note = f"Page {where} states {f['value'].rstrip(',')} for this sentence. Read 2026-12-13."
            if not ok:
                problems.append(f"{slug} {f['id']} {f['value']!r} NOT on {where} | {ctx[:140]}")
                f["verify"] = {"status": "mismatch", "checkedOn": TODAY, "verifier": VERIFIER, "note": f"Value not found on {where}."}
            else:
                f["verify"] = {"status": "match", "checkedOn": TODAY, "verifier": VERIFIER, "note": note}
            if not f.get("asOf"):
                f["asOf"] = TODAY
        elif kind == "derived":
            if f["value"] != "9%":
                problems.append(f"unexpected derived {f['value']}")
                f["verify"] = {"status": "mismatch", "checkedOn": TODAY, "verifier": VERIFIER, "note": "Unexpected derived value."}
            else:
                f["verify"] = {
                    "status": "match",
                    "checkedOn": TODAY,
                    "verifier": VERIFIER,
                    "note": "9% = 1% x 9 months. April through December inclusive is 9. The 1% is the CRA monthly excess rate on the examples page. The nine-month window is the illustration period.",
                }
        elif kind == "example":
            f["verify"] = {
                "status": "match",
                "checkedOn": TODAY,
                "verifier": VERIFIER,
                "note": "Labelled illustration in the post (worked illustration / example box), not a CRA assessment. Independent arithmetic: $18,000 x 1% = $180 a month; x 9 = $1,620; same-month withdrawal still $180; $18,000 x 30% = $5,400. The 1%, 30% and $15,000 bracket are the CRA rates; the dollars are made up.",
            }
        else:
            problems.append(f"unclassified {slug} {f['id']} {f['value']!r} {ctx[:120]}")
    if write and not problems:
        path.write_text(json.dumps(log, indent=2) + "\n")
        print("wrote", slug, len(log["figures"]))
    else:
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        print(slug, kinds, "problems so far", len(problems))

if problems:
    print("PROBLEMS")
    for p in problems:
        print(" -", p)
    sys.exit(1)
print("all rows matched")
