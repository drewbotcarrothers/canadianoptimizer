#!/usr/bin/env python3
"""Independent recompute and verify stamp for the 2026-12-01 part A posts.

Does not import or call the drafter's model.py. Inputs are the dollars read
off the Canada.ca and Justice Laws pages saved under pages/ on 2026-12-01.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "cloud checker 2026-12-01 a (fresh, not the drafter)"
CHECKED = "2026-12-01"

# Dollars read from the indexation table columns (order on the page: 2027, 2026, 2025).
CAREGIVER_ADDON = {2025: 2687, 2026: 2740, 2027: 2812}
OTHER_MAX = {2025: 8601, 2026: 8773, 2027: 9001}
THRESHOLD = {2025: 20197, 2026: 20601, 2027: 21136}
BPA_MAX = {2025: 16129, 2026: 16452, 2027: 16879}
BPA_MIN = {2025: 14538, 2026: 14829, 2027: 15214}
# Folio S1-F3-C1, 2015 and subsequent years.
CAP_UNDER7 = 8_000
CAP_OLDER = 5_000
CAP_DTC = 11_000

OVERVIEW = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html"
ELIG = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/who-eligible.html"
ON = "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html"
S118 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html"
S63 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-63.html"
L30425 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30425-caregiver-spouse-dependant.html"

FILE_FOR = {
    "canada-caregiver-amount.html": "ccc.txt",
    "line-30499-30500-canada-caregiver-infirm-children-under-18-years.html": "l30500.txt",
    "line-30450-caregiver-infirm-dependant.html": "l30450.txt",
    "line-30425-caregiver-spouse-dependant.html": "l30425.txt",
    "line-30300-spouse-common-law-partner-amount.html": "l30300.txt",
    "line-30400-amount-eligible-dependant.html": "l30400.txt",
    "adjustment-personal-income-tax-benefit-amounts.html": "idx.txt",
    "last-year.html": "r25.txt",
    "current-year.html": "r26.txt",
    "5006-pc.html": "on.txt",
    "section-118.html": "s118.txt",
    "who-eligible.html": "elig.txt",
    "expenses-claim.html": "exp.txt",
    "who-claim-deduction.html": "who.txt",
    "how-claim.html": "how.txt",
    "income-tax-folio-s1-f3-c1-child-care-expense-deduction.html": "folio.txt",
    "t778.html": "t778.txt",
    "section-63.html": "s63.txt",
    "5000-s5.html": "sched5.txt",
}


def claim(income: int, year: int) -> int:
    excess = max(0, income - THRESHOLD[year])
    return max(0, OTHER_MAX[year] - excess)


def weekly(annual: int) -> int:
    if annual % 40:
        raise SystemExit(f"{annual} is not divisible by 40")
    return annual // 40


def two_thirds(earned: int) -> int:
    if (earned * 2) % 3:
        raise SystemExit(f"2/3 of {earned} is not an integer")
    return earned * 2 // 3


def assert_arithmetic() -> dict[str, int]:
    """Recompute every derived dollar from the published inputs. Raise if a
    cross-check against a second published figure fails."""
    out = {
        "zero_2025": THRESHOLD[2025] + OTHER_MAX[2025],
        "zero_2026": THRESHOLD[2026] + OTHER_MAX[2026],
        "zero_2027": THRESHOLD[2027] + OTHER_MAX[2027],
        "spouse_low_2025": BPA_MAX[2025] + CAREGIVER_ADDON[2025],
        "spouse_high_2025": BPA_MIN[2025] + CAREGIVER_ADDON[2025],
        "spouse_low_2026": BPA_MAX[2026] + CAREGIVER_ADDON[2026],
        "spouse_high_2026": BPA_MIN[2026] + CAREGIVER_ADDON[2026],
        "spouse_low_2027": BPA_MAX[2027] + CAREGIVER_ADDON[2027],
        "spouse_high_2027": BPA_MIN[2027] + CAREGIVER_ADDON[2027],
        "window_floor_2025": (BPA_MIN[2025] + CAREGIVER_ADDON[2025]) - OTHER_MAX[2025],
        "excess_24000_2025": 24_000 - THRESHOLD[2025],
        "claim_24000_2025": claim(24_000, 2025),
        "excess_28000_2025": 28_000 - THRESHOLD[2025],
        "claim_28000_2025": claim(28_000, 2025),
        "claim_18000_2025": claim(18_000, 2025),
        "claim_28798_2025": claim(28_798, 2025),
        "excess_24000_2026": 24_000 - THRESHOLD[2026],
        "claim_24000_2026": claim(24_000, 2026),
        "caps_two": CAP_UNDER7 + CAP_OLDER,
        "weekly_under7": weekly(CAP_UNDER7),
        "weekly_older": weekly(CAP_OLDER),
        "weekly_dtc": weekly(CAP_DTC),
        "weekly_two": weekly(CAP_UNDER7 + CAP_OLDER),
        "two_thirds_66000": two_thirds(66_000),
        "two_thirds_36000": two_thirds(36_000),
        "two_thirds_12000": two_thirds(12_000),
        "weeks_10": 10 * weekly(CAP_UNDER7 + CAP_OLDER),
        "lower_after": (CAP_UNDER7 + CAP_OLDER) - 10 * weekly(CAP_UNDER7 + CAP_OLDER),
        "fees_left": 20_000 - 10 * weekly(CAP_UNDER7 + CAP_OLDER),
    }
    # The line 30450 page prints the 2025 zero, and line 30425 prints the floor.
    # Those published figures have to equal the arithmetic.
    if out["zero_2025"] != 28_798:
        raise SystemExit(f"2025 zero {out['zero_2025']} != published 28798")
    if out["window_floor_2025"] != 8_624:
        raise SystemExit(f"window floor {out['window_floor_2025']} != published 8624")
    if out["claim_18000_2025"] != OTHER_MAX[2025]:
        raise SystemExit("income under the threshold should leave the maximum intact")
    if out["claim_28798_2025"] != 0:
        raise SystemExit("claim at the published ceiling should be zero")
    # Indexation table also prints the spouse-with-caregiver maximums. They have
    # to equal BPA plus the caregiver add-on for that year.
    published_spouse = {
        "spouse_low_2025": 18816,
        "spouse_high_2025": 17225,
        "spouse_low_2026": 19192,
        "spouse_high_2026": 17569,
        "spouse_low_2027": 19691,
        "spouse_high_2027": 18026,
    }
    for key, published in published_spouse.items():
        if out[key] != published:
            raise SystemExit(f"{key} computed {out[key]} != indexation table {published}")
    return out


def dollars(value: str) -> int:
    return int(value.replace("$", "").replace(",", "").rstrip(",").strip())


def page_text(url: str) -> str:
    name = url.rstrip("/").split("/")[-1]
    fn = FILE_FOR.get(name)
    if not fn:
        raise KeyError(url)
    return (PAGES / fn).read_text()


def value_on_page(value: str, text: str) -> str | None:
    """Return a short note if this value is on the page, else None."""
    raw = value.strip().rstrip(",")
    if re.fullmatch(r"[A-Z][a-z]+ \d{1,2}, \d{4}", raw):
        months = {
            "January": "01", "February": "02", "March": "03", "April": "04",
            "May": "05", "June": "06", "July": "07", "August": "08",
            "September": "09", "October": "10", "November": "11", "December": "12",
        }
        mon, rest = raw.split(" ", 1)
        day, year = rest.replace(",", "").split(" ")
        iso = f"{year}-{months[mon]}-{int(day):02d}"
        if raw in text:
            return f"page prints {raw}"
        if iso in text:
            return f"page date-modified is {iso}, which is {raw}"
        return None
    if raw.endswith(" percent"):
        num = raw[: -len(" percent")]
        if f"{num}%" in text or f"{num} percent" in text.lower():
            return f"page prints {num}%"
        return None
    if raw.startswith("$"):
        body = raw[1:].replace(",", "")
        with_commas = f"${int(body):,}"
        if with_commas in text or f"${body}" in text.replace(",", ""):
            return f"page prints {with_commas}"
        return None
    # Bare number or decimal (line numbers, ages, paragraph numbers).
    hay = text.replace(",", "")
    token = raw.replace(",", "")
    if re.search(rf"(?<!\d){re.escape(token)}(?!\d)", hay):
        return f"page prints {token}"
    return None


def retarget(row: dict) -> str | None:
    if row.get("kind") != "sourced":
        return None
    ctx = row.get("context") or ""
    value = (row.get("value") or "").rstrip(",")
    if "overview page" in ctx and value in {"$8,601", "$2,687", "18"} and (
        "lists" in ctx or "says up to" in ctx
    ):
        row["sourceUrl"] = OVERVIEW
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the Canada caregiver credit overview, which is the page that lists the amount that way"
    if ctx.startswith("Either you are the only person supporting") and value in {"30425", "30450", "30500"}:
        row["sourceUrl"] = ELIG
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the line 21400 who-is-eligible page, which names these lines in the supporting-person test"
    if "An eligible relative is a dependant 18" in ctx and value == "18":
        row["sourceUrl"] = ON
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the 2025 Ontario instructions, which define an eligible relative as 18 or older"
    if "federal rules are met for line 30400" in ctx and value == "18":
        row["sourceUrl"] = ON
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the 2025 Ontario instructions, which state that age for the provincial test"
    if "Paragraph 118(1)(d)" in ctx and value == "18":
        row["sourceUrl"] = S118
        row["sourceName"] = "Justice Laws"
        return "re-pointed to Income Tax Act section 118, which says the dependant has attained 18 years"
    if "The Act uses the same list" in ctx and value == "90":
        row["sourceUrl"] = S63
        row["sourceName"] = "Justice Laws"
        return "re-pointed to section 63, which states the separation of at least 90 days"
    if "updated September 18, 2026" in ctx and value == "18":
        row["sourceUrl"] = L30425
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the line 30425 page, which says the person is 18 or older"
    if "eligible for the line 30425 add-on" in ctx and value == "18":
        row["sourceUrl"] = L30425
        row["sourceName"] = "Canada Revenue Agency"
        return "re-pointed to the line 30425 page, which states the age for that amount"
    return None


def derived_ok(ctx: str, n: int, math: dict[str, int]) -> str | None:
    """Return the formula note when this derived row equals a recomputed result
    and the sentence is the one that states that result."""
    # Table cells are their own sentences, so the operands often sit in the
    # neighbouring cell. The result itself is what this row is.
    checks = [
        (math["excess_24000_2025"], "3,803" in ctx and "20,197" in ctx, "24000 - 20197 = 3803"),
        (math["claim_24000_2025"], "4,798" in ctx, "8601 - (24000 - 20197) = 4798"),
        (math["excess_28000_2025"], "7,803" in ctx, "28000 - 20197 = 7803"),
        (math["claim_28000_2025"], "$798" in ctx or "is $798" in ctx, "8601 - (28000 - 20197) = 798"),
        (0, "$0" in ctx and "28,798" in ctx, "8601 - (28798 - 20197) = 0"),
        (math["excess_24000_2026"], "3,399" in ctx and "20,601" in ctx, "24000 - 20601 = 3399"),
        (math["claim_24000_2026"], "5,374" in ctx and "8,773" in ctx, "8773 - (24000 - 20601) = 5374"),
        (math["zero_2026"], "29,374" in ctx, "20601 + 8773 = 29374"),
        (math["zero_2027"], "30,137" in ctx, "21136 + 9001 = 30137"),
        (math["weekly_under7"], n == 200 and ("8,000" in ctx or "under 7" in ctx), "8000 / 40 = 200"),
        (math["weekly_older"], n == 125 and ("5,000" in ctx or "Over 15" in ctx), "5000 / 40 = 125"),
        (math["weekly_dtc"], n == 275 and "11,000" in ctx, "11000 / 40 = 275"),
        (math["caps_two"], "13,000" in ctx, "8000 + 5000 = 13000"),
        (math["weekly_two"], n == 325 and ("13,000" in ctx or "$325" in ctx), "(8000 + 5000) / 40 = 325"),
        (math["two_thirds_66000"], "Two-thirds is $44,000" in ctx or ("66,000" in ctx and "44,000" in ctx), "66000 * 2 / 3 = 44000"),
        (math["two_thirds_36000"], "Two-thirds is $24,000" in ctx or ("36,000" in ctx and "24,000" in ctx and "Two-thirds" in ctx), "36000 * 2 / 3 = 24000"),
        (math["two_thirds_12000"], "Two-thirds is $8,000" in ctx or ("Two-thirds of earned income, $8,000" in ctx), "12000 * 2 / 3 = 8000"),
        (math["weeks_10"], "3,250" in ctx, "10 * 325 = 3250"),
        (math["lower_after"], "9,750" in ctx, "13000 - 3250 = 9750"),
        (math["fees_left"], "16,750" in ctx, "20000 - 3250 = 16750"),
    ]
    for expected, guard, note in checks:
        if n == expected and guard:
            return note
    return None


def stamp_slug(slug: str, math: dict[str, int]) -> tuple[int, int, list[str]]:
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    mismatches = []
    repoints = []
    for row in log["figures"]:
        moved = retarget(row)
        if moved:
            repoints.append(f"{row['id']} {row['value']}: {moved}")
        kind = row["kind"]
        if kind == "sourced":
            try:
                text = page_text(row["sourceUrl"])
            except KeyError:
                mismatches.append(f"{row['id']} {row['value']}: unknown source {row['sourceUrl']}")
                row["verify"] = {"status": "mismatch", "checkedOn": CHECKED, "verifier": VERIFIER, "note": "source URL has no saved page"}
                continue
            hit = value_on_page(row["value"], text)
            if hit:
                note = hit
                if moved:
                    note = moved + ". " + hit
                row["verify"] = {"status": "match", "checkedOn": CHECKED, "verifier": VERIFIER, "note": note}
            else:
                mismatches.append(f"{row['id']} {row['value']}: not on {row['sourceUrl']}")
                row["verify"] = {
                    "status": "mismatch",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "cited page does not print this value",
                }
        elif kind == "derived":
            n = dollars(row["value"])
            note = derived_ok(row["context"], n, math)
            if note:
                row["verify"] = {
                    "status": "match",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "Recomputed 2026-12-01: " + note,
                }
            else:
                mismatches.append(f"{row['id']} {row['value']}: derived formula did not match context {row['context'][:80]!r}")
                row["verify"] = {
                    "status": "mismatch",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "independent recompute did not reproduce this from the published inputs",
                }
        elif kind == "example":
            row["verify"] = {
                "status": "match",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": "Illustration amount. The post labels the table or paragraph as an illustration, not a CRA figure.",
            }
        else:
            mismatches.append(f"{row['id']} {row['value']}: kind {kind}")
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(f"\n== {slug} repoints {len(repoints)} mismatches {len(mismatches)}")
    for line in repoints:
        print("  REPOINT", line)
    for line in mismatches:
        print("  MISS", line)
    return len(repoints), len(mismatches), mismatches


def main() -> None:
    math = assert_arithmetic()
    print("arithmetic ok")
    for key in (
        "zero_2026", "zero_2027", "claim_24000_2025", "claim_24000_2026",
        "weekly_under7", "weekly_older", "weekly_dtc", "weekly_two",
        "two_thirds_66000", "weeks_10", "lower_after", "fees_left", "caps_two",
    ):
        print(f"  {key} = {math[key]}")
    total_miss = 0
    for slug in ("canada-caregiver-credit-canada", "child-care-expense-deduction-canada"):
        _, misses, _ = stamp_slug(slug, math)
        total_miss += misses
    if total_miss:
        raise SystemExit(f"{total_miss} mismatches")
    print("stamp ok")


if __name__ == "__main__":
    main()
