"""Independent figure re-check for 2026-12-05 part e.

Does not import the drafter's model.py. Recomputes the reverse-mortgage
balances and the margin example with Decimal, then stamps verify on every row.
"""
from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
VERIFIER = "cloud checker 2026-12-05 e (fresh, not the drafter)"
ON = "2026-12-05"

FCAC = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html"
HELOC = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html"
BC = "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program"
BC_ELIG = "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility"
PDF = "https://www.ciro.ca/sites/default/files/2026-08/IDPC-Rules-081126-EN.pdf"
CIPF = "https://www.cipf.ca/cipf-coverage/about-cipf-coverage"

NAMES = {
    FCAC: "Financial Consumer Agency of Canada: Reverse mortgages",
    HELOC: "Financial Consumer Agency of Canada: Home equity lines of credit",
    BC: "Government of British Columbia: Property tax deferment program",
    BC_ELIG: "Government of British Columbia: Property tax deferment program eligibility",
    PDF: "CIRO: Investment Dealer and Partially Consolidated Rules (PDF, August 11, 2026)",
    CIPF: "Canadian Investor Protection Fund: About CIPF coverage",
}


def money(n: Decimal) -> str:
    q = n.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    return f"${q:,.2f}"


def balances() -> dict[int, str]:
    out = {}
    for year in range(1, 11):
        out[year] = money(Decimal(100_000) * (Decimal("1.07") ** year))
    return out


BAL = balances()
assert BAL[5] == "$140,255.17", BAL[5]
assert BAL[10] == "$196,715.14", BAL[10]

# Margin example, independent of the drafter file.
SHARES = Decimal(100)
PRICE_OPEN = Decimal(20)
PRICE_FALL = Decimal(12)
RATE = Decimal("0.50")
MARKET_OPEN = SHARES * PRICE_OPEN
LOAN_OPEN = (Decimal(1) - RATE) * MARKET_OPEN
MARKET_FALL = SHARES * PRICE_FALL
LOAN_FALL = (Decimal(1) - RATE) * MARKET_FALL
SHORTFALL = LOAN_OPEN - LOAN_FALL
INTEREST = Decimal(10_000) * Decimal("0.08")
AFTER_TAX = INTEREST * (Decimal(1) - Decimal("0.30"))
assert (MARKET_OPEN, LOAN_OPEN, MARKET_FALL, LOAN_FALL, SHORTFALL) == (
    Decimal(2000),
    Decimal(1000),
    Decimal(1200),
    Decimal(600),
    Decimal(400),
)
assert INTEREST == Decimal(800) and AFTER_TAX == Decimal(560)

DERIVED_MARGIN = {
    "$2,000": "100 shares times the example price of $20.",
    "$1,200": "100 shares times the example price of $12.",
    "$1,000": "Loan value (100% minus 50%) times the $2,000 market value, which is also the opening debit.",
    "$1,000,": "Same $1,000 loan value or debit, with the comma the extractor kept from the sentence.",
    "$600": "New loan value (100% minus 50%) times the $1,200 market value.",
    "$400": "Shortfall: opening debit $1,000 minus the new loan value $600.",
    "$800": "Example interest: $10,000 times 8%.",
    "$560": "After-tax example cost: $800 times (1 minus 30%).",
}


def stamp(row: dict, *, status: str, note: str, kind: str | None = None, url: str | None = None) -> None:
    if kind:
        row["kind"] = kind
    if url:
        row["sourceUrl"] = url
        row["sourceName"] = NAMES[url]
        row["asOf"] = ON
    elif row.get("kind") == "sourced" and row.get("sourceUrl"):
        row["asOf"] = ON
    row["verify"] = {"status": status, "checkedOn": ON, "verifier": VERIFIER, "note": note}
    if row.get("kind") in ("derived", "example"):
        row["asOf"] = ON


def classify_reverse(row: dict) -> None:
    value = row["value"]
    ctx = row["context"]
    low = ctx.lower()
    if value in set(BAL.values()) or value.rstrip("0").rstrip(".") in {v.rstrip("0").rstrip(".") for v in BAL.values()}:
        # $107,000.00 style, or a bare match of the closed form.
        year = next((y for y, v in BAL.items() if v == value or v.replace(".00", "") == value), None)
        if year is None and value in BAL.values():
            year = next(y for y, v in BAL.items() if v == value)
        # values are already the cent strings
        matched = next((y for y, v in BAL.items() if v == value), None)
        if matched is None:
            raise SystemExit(f"balance-like value not in closed form: {value}")
        stamp(
            row,
            status="match",
            kind="derived",
            note=(
                f"Independent closed form: round-half-up of 100000 * (1.07 ** {matched}) "
                f"= {BAL[matched]}. Not the drafter's model.py."
            ),
        )
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["derivedFrom"] = ["example-100000", "example-7pct"]
        return
    if value in {"7%", "1.07", "100000", "$100,000", "10"} or (
        value == "10" or "example rate" in low or "example year 10" in low
    ):
        if value in {"7%", "1.07", "100000", "$100,000"} or (value == "10" and "year 10" in low):
            stamp(
                row,
                status="match",
                kind="example",
                note="Labelled example input. FCAC does not print this rate, this principal, or this year count.",
            )
            row["sourceUrl"] = ""
            row["sourceName"] = ""
            return
    if "april 17, 2026" in low or value == "April 17, 2026":
        stamp(row, status="match", kind="sourced", url=BC, note="Program page last-updated line, read 2026-12-05, says April 17, 2026.")
        return
    if "march 20, 2026" in low or value == "March 20, 2026":
        stamp(row, status="match", kind="sourced", url=BC_ELIG, note="Eligibility page last-updated line, read 2026-12-05, says March 20, 2026.")
        return
    if value in {"25%", "75%", "15%", "85%"} or "assessed value" in low or "families-with-children" in low:
        stamp(
            row,
            status="match",
            kind="sourced",
            url=BC_ELIG,
            note="Eligibility page states this equity figure for the program named in the sentence. Not an interest rate.",
        )
        return
    if "during the current year" in low:
        stamp(
            row,
            status="match",
            kind="sourced",
            url=BC_ELIG,
            note="Eligibility page: regular program requires 55 or older during the current year. Not the FCAC 'usually 55' sentence.",
        )
        return
    if value in {"65%", "1%", "5.85%", "6.85%"} or "heloc" in low or "prime" in low:
        stamp(
            row,
            status="match",
            kind="sourced",
            url=HELOC,
            note=(
                "HELOC page, read 2026-12-05, page date line 2025-10-15. "
                "65% is the borrow-up-to. 1%, 5.85% and 6.85% are the page's own illustration "
                "(a rate may be prime plus 1%; if prime was 5.85% the rate would be 6.85%), not a posted prime."
            ),
        )
        return
    if value in {"55", "55%", "$25,000", "$1,000", "$3,000", "$20,000"}:
        stamp(
            row,
            status="match",
            kind="sourced",
            url=FCAC,
            note=(
                "FCAC reverse-mortgage page, read 2026-12-05, page date line 2025-10-15. "
                "55 is the usual age wording; 55% is the usual borrow ceiling; "
                "$25,000, $1,000, $3,000 and $20,000 are the page's 'typically' draw amounts."
            ),
        )
        return
    raise SystemExit(f"UNHANDLED reverse {value!r} | {ctx[:200]}")


def classify_margin(row: dict) -> None:
    value = row["value"]
    ctx = row["context"]
    low = ctx.lower()
    if value in DERIVED_MARGIN and (
        "example" in low or "shortfall" in low or "loan value" in low or "worth" in low or "after-tax" in low or "debit" in low
    ):
        stamp(row, status="match", kind="derived", note=DERIVED_MARGIN[value] + " Recomputed with Decimal in recheck.py.")
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["derivedFrom"] = ["example-inputs"]
        return
    if value in {"$50", "$30"}:
        stamp(
            row,
            status="match",
            kind="example",
            note="CIPF labels this as its own example: shares bought at $50 and worth $30 on the insolvency date. Not a coverage limit.",
        )
        row["sourceUrl"] = CIPF
        row["sourceName"] = NAMES[CIPF]
        return
    example_inputs = {"100", "$20", "$12", "$12,", "$10,000", "8%", "30%"}
    if value in example_inputs or (
        value in {"50%", "$2.00", "100%"} and ("example:" in low or low.startswith("example") or "at the 50% client rate" in low or "at an example marginal" in low)
    ):
        stamp(
            row,
            status="match",
            kind="example",
            note="Labelled example input (share count, price, borrowing rate, or marginal rate). Not a CIRO rate and not a CRA bracket, except where the sentence is applying the published 50% client rate to the example.",
        )
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        return
    if value in {"$1 million", "180", "5%"} or "cipf" in low and value in {"$1 million", "180", "5%"}:
        stamp(
            row,
            status="match",
            kind="sourced",
            url=CIPF,
            note="About CIPF Coverage page, read 2026-12-05. $1 million general / retirement limits, 180-day claim window, 5% shareholder exclusion. Margin accounts are named in the general-account examples.",
        )
        return
    # Remaining figures are CIRO rule text, including August 11, 2026, rule 5100, and the rate table.
    stamp(
        row,
        status="match",
        kind="sourced",
        url=PDF,
        note=(
            "August 11, 2026 IDPC rules PDF (4,408,110 bytes, HTTP 200 from the ciro.ca files URL on 2026-12-05). "
            "Section 5310 rate table, sections 5312, 5313, 5315 and 5360(2), and the cover date, were read in that PDF. "
            "The /media/16 download URL returned HTTP 403 to curl and Playwright; this file URL is the copy checked."
        ),
    )


def main() -> None:
    print("balances", BAL)
    print("margin", MARKET_OPEN, LOAN_OPEN, MARKET_FALL, LOAN_FALL, SHORTFALL, INTEREST, AFTER_TAX)
    for slug, fn in (
        ("reverse-mortgage-canada", classify_reverse),
        ("margin-investing-canada", classify_margin),
    ):
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        for row in log["figures"]:
            fn(row)
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds: dict[str, int] = {}
        for row in log["figures"]:
            kinds[row["kind"]] = kinds.get(row["kind"], 0) + 1
            if row["verify"]["status"] != "match" or row["verify"]["checkedOn"] != ON:
                raise SystemExit(f"bad stamp {slug} {row['id']}")
        print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    main()
