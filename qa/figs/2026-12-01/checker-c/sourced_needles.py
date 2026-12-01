#!/usr/bin/env python3
"""Confirm each sourced figure's value appears on the page fetched 2026-12-01.

Percent wording in the posts ("14.5 percent") is accepted when the page prints
"14.5%". Section numbers are accepted with or without the word "section".
A hit is necessary but not sufficient: the checker still reads the sentence.
"""
import json
import re
from pathlib import Path

ROOT = Path("/agent/repos/canadianoptimizer")
PAGES = ROOT / "qa/figs/2026-12-01/checker-c/pages"
URL_FILE = {
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html": "rates2025",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html": "rates2026",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/eligible-tuition-fees.html": "fees",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html": "transfer",
    "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-2-students/income-tax-folio-s1-f2-c2-tuition-tax-credit.html": "folio",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.5.html": "ita1185",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.81.html": "ita11881",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32600-amounts-transferred-your-spouse-common-law-partner.html": "line32600",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45350-canada-training-credit.html": "line45350",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/p105/p105-students-income-tax.html": "p105",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html": "indexation",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.91.html": "ita12291",
}
TEXT = {k: (PAGES / f"{v}.txt").read_text().replace("\xa0", " ") for k, v in URL_FILE.items()}


def needles(value: str) -> list[str]:
    v = value.strip().rstrip(",").strip()
    out = [v]
    if v.lower().endswith(" percent"):
        num = v[: -len(" percent")].strip()
        out += [f"{num}%", f"{num} per cent", f"{num} percent"]
    if v.startswith("$"):
        out.append(v[1:].replace(",", ""))
        out.append(v.replace(",", ""))
    if re.fullmatch(r"\d{1,2}", v):
        out.append(v)
    # dates
    m = re.fullmatch(r"([A-Z][a-z]+ \d{1,2}), (\d{4})", v)
    if m:
        out.append(f"{m.group(1)}, {m.group(2)}")
    return out


def hit(page: str, value: str) -> bool:
    hay = page
    for n in needles(value):
        if n.lower() in hay.lower():
            return True
    # bare decimals such as 1.1 / 1.2 inside subsection markers
    bare = value.strip().rstrip(",").strip()
    if re.fullmatch(r"\d+\.\d+", bare) and bare in hay:
        return True
    return False


def main() -> None:
    misses = 0
    for slug in ("tuition-tax-credit-canada", "canada-training-credit-canada"):
        figs = json.loads((ROOT / f"content/figures/{slug}.json").read_text())["figures"]
        print(f"\n== {slug} sourced {sum(1 for f in figs if f['kind']=='sourced')}")
        for f in figs:
            if f["kind"] != "sourced":
                continue
            page = TEXT.get(f["sourceUrl"])
            if page is None:
                print("NO PAGE", f["id"], f["value"], f["sourceUrl"])
                misses += 1
                continue
            if not hit(page, f["value"]):
                misses += 1
                print("MISS", f["id"], repr(f["value"]), f["context"][:140])
    print("\nmisses", misses)


if __name__ == "__main__":
    main()
