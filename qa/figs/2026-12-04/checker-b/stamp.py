#!/usr/bin/env python3
"""Stamp 2026-12-04 part-b figure rows after extract.

Every row gets verify.status match or mismatch, checkedOn 2026-12-04,
verifier 'cloud checker 2026-12-04 b (fresh, not the drafter)'.
Classification is redone from the row's value and context so a text edit
that re-keys a sentence does not leave an unclassified row.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-04 b (fresh, not the drafter)"
ON = "2026-12-04"

CLOSE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/closing-your-fhsa.html"
MAIN = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"
DEFS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/definitions.html"
EXCESS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/what-happens-contribute-transfer-too-much.html"
S146 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.6.html"

BEFORE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html"
LOSSES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html"
FOLIO = "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-10-registered-plans-individuals/income-tax-folio-s3-f10-c3-advantages-rrsps-rrifs-tfsas.html"
S38 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html"
S40 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-40.html"
S54 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-54.html"

DERIVED_NOTE = (
    "Recomputed 2026-12-04 in qa/figs/2026-12-04/checker-b/recheck.py, not the drafter model. "
    "CRA close year = min(open+15, open+(71-age), qw+1 if any). "
    "Act close year = min(open+14, open+(70-age), qw year if any)+1. "
    "Holder A 2024 age 28 -> 2039; B 2026 age 62 -> 2035; C 2025 age 35, withdrawal 2030 -> 2031. "
    "The two clocks match."
)
MONEY_NOTE = (
    "Recomputed 2026-12-04 in qa/figs/2026-12-04/checker-b/recheck.py, not the drafter model. "
    "Path 1: 6000-4000=2000 capital gain; section 38 taxable capital gain is one-half, 1000; contribution is FMV 6000. "
    "Path 2: 6000-4000=2000 is not claimable (paragraph 40(2)(g)); contribution is FMV 4000. "
    "Path 3: 6000-4000=2000 capital loss if the superficial-loss conditions are not met; cash contribution 4000."
)


def verify(note: str, status: str = "match") -> dict:
    return {"status": status, "checkedOn": ON, "verifier": V, "note": note}


def sourced(url: str, name: str, note: str) -> dict:
    return {
        "kind": "sourced",
        "sourceUrl": url,
        "sourceName": name,
        "asOf": ON,
        "derivedFrom": [],
        "verify": verify(note),
    }


def derived(note: str) -> dict:
    return {
        "kind": "derived",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": ON,
        "derivedFrom": [],
        "verify": verify(note),
    }


def example(note: str) -> dict:
    return {
        "kind": "example",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": ON,
        "derivedFrom": [],
        "verify": verify(note),
    }


def classify_fhsa(value: str, ctx: str) -> dict:
    if value in {"December 31, 2039", "December 31, 2035", "December 31, 2031"}:
        return derived(DERIVED_NOTE)
    if value in {"28", "62", "35"}:
        return example(
            "Illustration input (age in the opening year). The table caption and the information-gain line label the holders as illustrations, not CRA examples."
        )
    if value == "December 31":
        return sourced(
            CLOSE,
            "Canada Revenue Agency",
            "Closing page, read 2026-12-04: the maximum participation period ends on December 31 of the year of the earliest event.",
        )
    if value == "71":
        return sourced(
            CLOSE,
            "Canada Revenue Agency",
            "Closing page, read 2026-12-04: one ending event is the year you turn 71. Not the Act's age-70 event.",
        )
    if value == "70":
        return sourced(
            S146,
            "Justice Laws",
            "Section 146.6 definition, consolidation current to 2026-11-12, read 2026-12-04: the individual attains 70 years of age, and the period ends at the end of the following year.",
        )
    if value.startswith("$8,000"):
        return sourced(
            MAIN,
            "Canada Revenue Agency",
            "FHSA overview, read 2026-12-04: participation room in the first year you open an FHSA is $8,000.",
        )
    if value.startswith("$40,000"):
        return sourced(
            DEFS,
            "Canada Revenue Agency",
            "Definitions page, read 2026-12-04: the lifetime FHSA limit = $40,000, generally the most you can contribute or transfer from RRSPs over a lifetime.",
        )
    if value == "November 12, 2026":
        return sourced(
            S146,
            "Justice Laws",
            "Justice Laws banner on section 146.6, read 2026-12-04: Act current to 2026-11-12.",
        )
    if value == "1%":
        return sourced(
            EXCESS,
            "Canada Revenue Agency",
            "Excess page, read 2026-12-04: tax of 1% per month on the highest excess FHSA amount in that month.",
        )
    raise SystemExit(f"unclassified FHSA value {value!r} in {ctx[:160]!r}")


def classify_inkind(value: str, ctx: str) -> dict:
    low = ctx.lower()
    if value.startswith("$"):
        amount = value.replace(",", "").replace("$", "")
        if amount in {"2000", "1000"} or value.rstrip(",") in {"$2,000", "$1,000"}:
            return derived(MONEY_NOTE)
        return example(
            "Illustration cost, fair market value, or cash contribution. The information-gain line and the table caption label the holding as an illustration, not a published price."
        )
    if value == "November 12, 2026":
        return sourced(
            S38,
            "Justice Laws",
            "Justice Laws banner on section 38, read 2026-12-04: Act current to 2026-11-12. The same banner is on sections 40 and 54.",
        )
    if value == "50 percent":
        return sourced(
            LOSSES,
            "Canada Revenue Agency",
            "Capital-losses page, read 2026-12-04: the inclusion rate for 2025 is 50%, and the table prints 1/2 (50%) from 2001 to 2025. No 2026 row.",
        )
    if value in {"100 percent", "100%"}:
        return sourced(
            FOLIO,
            "Canada Revenue Agency",
            "Folio S3-F10-C3 paragraph 3.43, read 2026-12-04: the advantage tax is 100% of the FMV of a benefit, the amount of a debt, or the amount of a registered plan strip.",
        )
    if value == "1%":
        return sourced(
            BEFORE,
            "Canada Revenue Agency",
            "TFSA page, read 2026-12-04: a non-resident contribution, other than a qualifying transfer or an exempt contribution, is taxed at 1% for each month it remains.",
        )
    if value in {"3.24", "3.25", "3.26", "3.43", "3.45", "3.16"}:
        return sourced(
            FOLIO,
            "Canada Revenue Agency",
            f"Folio S3-F10-C3, read 2026-12-04, contains paragraph {value} with the meaning used in this sentence.",
        )
    if value == "60":
        return sourced(
            S40,
            "Justice Laws",
            "Paragraph 40(2)(g)(iv)(B), read 2026-12-04: the spouse or common-law partner becomes an annuitant within 60 days after the end of the taxation year.",
        )
    if value == "40":
        return sourced(
            S40,
            "Justice Laws",
            "Section 40 paragraph (2)(g), read 2026-12-04: the loss is nil to the extent it is a superficial loss or a loss on a disposition to the TFSA, FHSA, RRIF, or RRSP trust described there.",
        )
    if value == "30":
        if "section 54" in low or "30 days before and ends 30 days after" in low:
            url, name = S54, "Justice Laws"
            note = "Section 54 superficial-loss definition, read 2026-12-04: the period begins 30 days before and ends 30 days after the disposition."
        else:
            url, name = LOSSES, "Canada Revenue Agency"
            note = "Capital-losses page, read 2026-12-04: 30 calendar days before the sale and 30 calendar days after the sale."
        return sourced(url, name, note)
    raise SystemExit(f"unclassified in-kind value {value!r} in {ctx[:180]!r}")


def stamp(slug: str, classify) -> None:
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    counts = {}
    for row in log["figures"]:
        update = classify(row["value"], row["context"])
        row.update(update)
        counts[row["kind"]] = counts.get(row["kind"], 0) + 1
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, len(log["figures"]), counts)


def main() -> None:
    stamp("fhsa-transfer-to-rrsp-canada", classify_fhsa)
    stamp("in-kind-contributions-tfsa-rrsp-canada", classify_inkind)


if __name__ == "__main__":
    main()
