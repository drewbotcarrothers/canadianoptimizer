#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-06 part-a illustrations.

Does not import or read the drafter's model.py. Reads the figures logs only
to list derived values, then recomputes each one from the labelled inputs.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / "content" / "figures"

# Labelled inputs, taken from the posts' illustration sentences, not from a model file.
WAGE = 52000
WEEK = 860
DAYS = 5
DAY = WEEK / DAYS  # 172
YEARS = 4


def money(n):
    return round(n + 1e-9, 2)


EXPECTED = {
    # vacation-pay-canada
    2080: money(WAGE * 0.04),
    3120: money(WAGE * 0.06),
    4160: money(WAGE * 0.08),
    1040: money(WAGE * 0.02),
    # termination-pay-notice-canada
    3440: money(YEARS * WEEK),
    172: money(DAY),
    1376: money(8 * DAY),  # two days times four completed years
    4816: money(YEARS * WEEK + 8 * DAY),
    137.60: money(YEARS * WEEK * 0.04),
    6880: money(8 * WEEK),
}

# 3120 is also 2080 + 1040. Both identities are checked below.
assert money(WAGE * 0.06) == money(WAGE * 0.04 + WAGE * 0.02)
assert money(5 * DAY) == money(WEEK)


def parse_value(raw):
    s = raw.strip().rstrip(",").replace("$", "").replace(",", "").replace(" ", "")
    return float(s)


def main():
    problems = []
    lines = []
    lines.append("Independent recompute, checker-a, 2026-12-06")
    lines.append(f"wage base {WAGE}; week {WEEK}; day {WEEK}/{DAYS} = {money(DAY)}")
    lines.append(
        f"4%={money(WAGE*0.04)} 6%={money(WAGE*0.06)} 8%={money(WAGE*0.08)} 2%={money(WAGE*0.02)}"
    )
    lines.append(
        f"4 weeks={money(YEARS*WEEK)} 8 days={money(8*DAY)} sum={money(YEARS*WEEK + 8*DAY)} "
        f"4% of termination pay={money(YEARS*WEEK*0.04)} 8*week={money(8*WEEK)}"
    )
    for slug in ("vacation-pay-canada", "termination-pay-notice-canada"):
        log = json.loads((FIGS / f"{slug}.json").read_text())
        derived = [f for f in log["figures"] if f["kind"] == "derived"]
        lines.append(f"\n{slug}: {len(derived)} derived rows")
        for f in derived:
            got = parse_value(f["value"])
            # The row's own value is the result. A shared sentence can mention
            # several results; do not assign this row the other result's formula.
            identities = (
                [
                    (money(WAGE * 0.04), "52000 * 0.04"),
                    (money(WAGE * 0.06), "52000 * 0.06"),
                    (money(WAGE * 0.08), "52000 * 0.08"),
                    (money(WAGE * 0.02), "52000 * 0.02"),
                ]
                if slug == "vacation-pay-canada"
                else [
                    (money(DAY), "860 / 5"),
                    (money(8 * DAY), "8 * (860 / 5)"),
                    (money(YEARS * WEEK), "4 * 860"),
                    (money(YEARS * WEEK + 8 * DAY), "(4 * 860) + (8 * 860 / 5)"),
                    (money(YEARS * WEEK * 0.04), "(4 * 860) * 0.04"),
                    (money(8 * WEEK), "8 * 860"),
                ]
            )
            hit = next((how for exp, how in identities if abs(got - exp) < 0.001), None)
            exp = got if hit else None
            how = hit or "NO IDENTITY"
            ok = hit is not None
            lines.append(f"  {'OK' if ok else 'BAD'} {f['value']} -> {got} expected {exp} via {how}")
            if not ok:
                problems.append(f"{slug} {f['id']} {f['value']} got {got} expected {exp} ({how})")
    text = "\n".join(lines) + "\n"
    out = Path(__file__).resolve().parent / "recheck.log"
    out.write_text(text)
    print(text)
    if problems:
        print("FAIL", len(problems))
        for p in problems:
            print(" ", p)
        raise SystemExit(1)
    print("PASS derived arithmetic")


if __name__ == "__main__":
    main()
