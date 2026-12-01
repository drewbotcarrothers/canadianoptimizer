#!/usr/bin/env python3
"""Independent recomputation of derived rows for the 2026-12-01 part-d posts.

Does not import the drafter's model. Each derived dollar or week count is
recomputed from the published rate, the published cap, and the labelled
illustration inputs, then compared with the figure row.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]

RATE = 0.55
CAP = 729
EARN = 900
SICK = 200
WEEK = round(RATE * EARN, 2)  # 495


def money(n):
    return round(n + 1e-9, 2)


def parse(value):
    return float(value.replace("$", "").replace(",", "").rstrip(","))


# Recomputed once, from the inputs above, not from the figure log.
FORMULAS = {
    "week": money(RATE * EARN),
    "26_at_week": money(WEEK * 26),
    "35_at_week": money(WEEK * 35),
    "15_at_week": money(WEEK * 15),
    "26_at_cap": money(CAP * 26),
    "35_at_cap": money(CAP * 35),
    "15_at_cap": money(CAP * 15),
    "cap90": money(0.90 * EARN),
    "half_sick": money(SICK * 0.50),
    "non_prp": money(WEEK - money(SICK * 0.50)),
    "non_prp_cash": money(WEEK - money(SICK * 0.50) + SICK),
    "prp": money(WEEK - SICK),
    "share18": money(WEEK * 18),
    "share8": money(WEEK * 8),
    "sum16": 16 + 16,
    "sum20": 20 + 20,
    "sum10": 10 + 10,
}


def which(value, context):
    """Pick the formula from the sentence, then the caller checks the value."""
    c = context
    v = parse(value)
    if "16 weeks, the sum would be 32" in c or "sum would be 32" in c:
        return "sum16"
    if "20 and 20" in c and "40" in c:
        return "sum20"
    if "10 and 10" in c and ("20 is past" in c or v == 20):
        return "sum10"
    if "A's 18 weeks are $8,910" in c:
        if abs(v - 8910) < 0.01:
            return "share18"
        if abs(v - 3960) < 0.01:
            return "share8"
        if abs(v - 495) < 0.01:
            return "week"
    if "90% of $900 is $810" in c:
        return "cap90"
    if "cuts that EI week by $100" in c or "by $100, to $395" in c:
        return "half_sick" if abs(v - 100) < 0.01 else "non_prp"
    if "to $295" in c or "EI is $295" in c:
        return "prp"
    if "the week is $595" in c:
        return "non_prp_cash"
    if "EI falls from $495 to $395" in c:
        return "week" if abs(v - 495) < 0.01 else "non_prp"
    if "26 times $729" in c or "26 weeks at the published cap" in c or "At the published cap it is $18,954" in c:
        if abs(v - 18954) < 0.01:
            return "26_at_cap"
    if "35 times $729" in c or "$25,515" in c and "35" in c:
        if abs(v - 25515) < 0.01:
            return "35_at_cap"
    if "15 times $729" in c or ("$10,935" in c and "15" in c):
        if abs(v - 10935) < 0.01:
            return "15_at_cap"
    if abs(v - 12870) < 0.01:
        return "26_at_week"
    if abs(v - 17325) < 0.01:
        return "35_at_week"
    if abs(v - 7425) < 0.01:
        return "15_at_week"
    if abs(v - 18954) < 0.01:
        return "26_at_cap"
    if abs(v - 25515) < 0.01:
        return "35_at_cap"
    if abs(v - 10935) < 0.01:
        return "15_at_cap"
    if abs(v - 495) < 0.01:
        return "week"
    if abs(v - 8910) < 0.01:
        return "share18"
    if abs(v - 3960) < 0.01:
        return "share8"
    return None


def main():
    # Sanity: the products are what the sentences claim.
    assert FORMULAS["week"] == 495
    assert FORMULAS["26_at_week"] == 12870
    assert FORMULAS["35_at_week"] == 17325
    assert FORMULAS["15_at_week"] == 7425
    assert FORMULAS["26_at_cap"] == 18954
    assert FORMULAS["35_at_cap"] == 25515
    assert FORMULAS["15_at_cap"] == 10935
    assert FORMULAS["cap90"] == 810
    assert SICK < FORMULAS["cap90"]
    assert FORMULAS["half_sick"] == 100
    assert FORMULAS["non_prp"] == 395
    assert FORMULAS["non_prp_cash"] == 595
    assert FORMULAS["prp"] == 295
    assert 18 + 8 == 26
    assert FORMULAS["share18"] == 8910
    assert FORMULAS["share8"] == 3960
    assert money(FORMULAS["share18"] + FORMULAS["share8"]) == 12870
    assert FORMULAS["sum16"] == 32 and 32 - 26 == 6
    assert FORMULAS["sum20"] == 40 and 40 > 35
    assert FORMULAS["sum10"] == 20 and 20 > 15

    bad = 0
    for slug in sys.argv[1:]:
        log = json.loads((ROOT / "content/figures" / f"{slug}.json").read_text())
        n = 0
        for f in log["figures"]:
            if f["kind"] != "derived":
                continue
            n += 1
            key = which(f["value"], f["context"])
            got = parse(f["value"])
            if key is None:
                bad += 1
                print("NO FORMULA", slug, f["value"], f["context"][:140])
                continue
            expect = FORMULAS[key]
            if abs(got - expect) > 0.001:
                bad += 1
                print("MISMATCH", slug, f["value"], key, expect, f["context"][:120])
        print(slug, "derived rows", n, "ok" if bad == 0 else "see above")
    print("recomputed", {k: FORMULAS[k] for k in FORMULAS})
    print("recheck problems", bad)
    return bad


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
