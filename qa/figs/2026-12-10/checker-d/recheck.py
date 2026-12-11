#!/usr/bin/env python3
"""Independent recompute for the 2026-12-10 part-d check.
Does not import or read the drafter's model.py. Formulas are written here
from the posts and from the pages fetched on 2026-12-10.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
FIGS = ROOT / "content" / "figures"

# Ontario land transfer tax on $410,000, agreement after November 14, 2016.
# Bands from the calculating page: 0.5% to $55,000, 1% to $250,000,
# 1.5% to $400,000, 2% above $400,000 (2.5% only above $2,000,000 for 1–2 homes).
# The page's closed form for a single-family residence in that band is
# (value × 0.02) − $3,525.
LTT_275 = 55_000 * 0.005
LTT_WIDTH_1 = 250_000 - 55_000
LTT_1950 = LTT_WIDTH_1 * 0.01
LTT_WIDTH_15 = 400_000 - 250_000
LTT_2250 = LTT_WIDTH_15 * 0.015
LTT_TAIL = 410_000 - 400_000
LTT_200 = LTT_TAIL * 0.02
LTT_SUM = LTT_275 + LTT_1950 + LTT_2250 + LTT_200
LTT_CLOSED = 410_000 * 0.02 - 3_525

HST = round(0.13 * 40_000, 2)
CHARGES = 40_000 + 5_200 + 2_200 + 9_600 + 350
AFTER_CHARGES = 800_000 - CHARGES
CASH = AFTER_CHARGES - 240_000

SALE_CASH = 920_000 - 68_000 - 180_000
BEFORE_TFSA = SALE_CASH - 410_000 - LTT_SUM - 1_800
TFSA_TWO = 2 * 7_000
OUTSIDE = BEFORE_TFSA - TFSA_TWO
INCOME = 93_000 + 4_000
EXCESS = INCOME - 93_454
RECOVERY = round(EXCESS * 0.15, 2)
GAP = 93_454 - 93_000

PAGE_FOR_URL = {
    "charge-collect-which-rate.html": PAGES / "gst-rates.txt",
    "residential-property-flipping-rule.html": PAGES / "cra-flip.txt",
    "line-21900-moving-expenses.html": PAGES / "cra-move.txt",
    "calculating-land-transfer-tax": PAGES / "ont-ltt.txt",
    "recovery-tax.html": PAGES / "oas-recovery.txt",
    "line-23500-social-benefits-repayment.html": PAGES / "cra-23500.txt",
    "mp-rrsp-dpsp-tfsa-limits-ympe.html": PAGES / "cra-tfsa-limits.txt",
    "line-31285-home-accessibility-expenses.html": PAGES / "cra-hatc.txt",
    "current-year.html": PAGES / "cra-rates-2026.txt",
}


def money(n: float) -> str:
    if abs(n - round(n)) < 1e-9:
        return f"{int(round(n)):,}"
    return f"{n:,.2f}"


def parse_value(raw: str) -> float:
    s = raw.strip().rstrip(",").replace("$", "").replace(",", "").replace(" percent", "")
    return float(s)


def page_has(url: str, value: str, context: str) -> tuple[bool, str]:
    name = url.rstrip("/").split("/")[-1]
    path = PAGE_FOR_URL.get(name)
    if path is None or not path.exists():
        return False, f"no saved page for {name}"
    text = path.read_text(errors="replace")
    v = value.strip().rstrip(",")
    needles = []
    if v == "September 29, 2026":
        needles = ["2026-09-29"]
    elif v in ("65", "74", "75"):
        if "home-accessibility" in name:
            needles = ["65 years of age", "65 or older"]
        elif v == "75":
            needles = ["Age 75"]
        else:
            needles = ["Age 65 to 74"]
    elif v == "50 percent":
        needles = ["50-per-cent", "50%"]
    elif v == "40":
        needles = ["40 kilometre", "40 kilometres"]
    elif v.endswith(" percent"):
        num = v[: -len(" percent")]
        needles = [num + "%", num + ".0%", num + " percent", num + "-per-cent"]
    elif v.startswith("$"):
        needles = [v.rstrip(","), v.rstrip(",").replace("$", "")]
    else:
        needles = [v]
    # Keep the year/period attached for thresholds that also appear in other years.
    if "93,454" in v and "2024" in context:
        return False, "93,454 attached to the wrong income year in context"
    ok = any(n in text for n in needles)
    return ok, " / ".join(needles)


def expect_derived(value: str, context: str) -> float | None:
    c = context
    v = value.strip()
    # Selling illustration
    if v.startswith("$5,200") and ("13 percent" in c or "HST" in c or "$40,000" in c):
        return HST
    if v.startswith("$57,350"):
        return CHARGES
    if v.startswith("$742,650"):
        return AFTER_CHARGES
    if v.startswith("$502,650"):
        return CASH
    # Downsizing
    if v.startswith("$14,000"):
        return TFSA_TWO
    if v.startswith("$672,000"):
        return SALE_CASH
    if v.startswith("$255,525"):
        return BEFORE_TFSA
    if v.startswith("$241,525"):
        return OUTSIDE
    if v.startswith("$4,675"):
        return LTT_SUM
    if v.startswith("$275"):
        return LTT_275
    if v.startswith("$195,000"):
        return LTT_WIDTH_1
    if v.startswith("$1,950"):
        return LTT_1950
    if v.startswith("$150,000"):
        return LTT_WIDTH_15
    if v.startswith("$2,250"):
        return LTT_2250
    if v.startswith("$10,000"):
        return LTT_TAIL
    if v.startswith("$200"):
        return LTT_200
    if v.startswith("$97,000"):
        return INCOME
    if v.startswith("$3,546"):
        return EXCESS
    if v.startswith("$531.90"):
        return RECOVERY
    if v.startswith("$454"):
        return GAP
    return None


def main() -> int:
    problems = []
    # Arithmetic identities, independent of any one row's wording.
    identities = {
        "hst": (HST, 5200),
        "charges": (CHARGES, 57350),
        "after charges": (AFTER_CHARGES, 742650),
        "cash": (CASH, 502650),
        "ltt sum": (LTT_SUM, 4675),
        "ltt closed form": (LTT_CLOSED, 4675),
        "sale cash": (SALE_CASH, 672000),
        "before tfsa": (BEFORE_TFSA, 255525),
        "outside tfsa": (OUTSIDE, 241525),
        "tfsa two": (TFSA_TWO, 14000),
        "income": (INCOME, 97000),
        "excess": (EXCESS, 3546),
        "recovery": (RECOVERY, 531.90),
        "gap under threshold": (GAP, 454),
        "rest of interest": (4000 - GAP, EXCESS),
    }
    for name, (got, want) in identities.items():
        if abs(got - want) > 0.001:
            problems.append(f"identity {name}: {got} != {want}")

    for slug in ("cost-of-selling-a-house-canada", "downsizing-home-retirement-canada"):
        data = json.loads((FIGS / f"{slug}.json").read_text())
        for f in data["figures"]:
            if f["kind"] == "sourced":
                ok, detail = page_has(f["sourceUrl"], f["value"], f["context"])
                if not ok:
                    problems.append(f"{slug} sourced {f['id']} {f['value']!r} not on page ({detail})")
            elif f["kind"] == "derived":
                exp = expect_derived(f["value"], f["context"])
                if exp is None:
                    problems.append(f"{slug} derived {f['id']} {f['value']!r} has no independent formula")
                    continue
                got = parse_value(f["value"])
                if abs(got - exp) > 0.001:
                    problems.append(f"{slug} derived {f['id']} {f['value']!r} logged {got} computed {exp}")
    print("identities", {k: money(v[0]) for k, v in identities.items()})
    if problems:
        print(f"FAIL {len(problems)}")
        for p in problems:
            print(" -", p)
        return 1
    print("PASS independent recompute and sourced-page needles")
    return 0


if __name__ == "__main__":
    sys.exit(main())
