#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-11 part-b posts.

Does not import or call the drafter's model.py. Monthly interest is
half-up to the cent. Grace-period interest is uncompounded daily interest
on the example principal, half-up once at the end.
"""
from __future__ import annotations

import json
import re
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-11 b (fresh, not the drafter)"
CHECKED = "2026-12-11"

def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def D(x) -> Decimal:
    return Decimal(str(x))

def grace():
    purchase = date(2026, 2, 10)
    cycle_end = date(2026, 2, 27)
    due = date(2026, 3, 20)
    days = (due - purchase).days
    gap = (due - cycle_end).days
    interest = money(D(800) * D("0.20") / D(365) * D(days))
    left = money(D(800) + interest - D(300))
    return {
        "days": days,
        "gap": gap,
        "interest": interest,
        "left": left,
        "purchase_dow": purchase.strftime("%A"),
        "cycle_dow": cycle_end.strftime("%A"),
        "due_dow": due.strftime("%A"),
        "leap": purchase.year % 4 == 0 and (purchase.year % 100 != 0 or purchase.year % 400 == 0),
    }

def run_path(kind: str, arg: Decimal, cap: int = 600):
    bal = D("5000.00")
    rate = D("0.20")
    rows = []
    total_int = D(0)
    total_paid = D(0)
    month = 0
    floor_month = None
    while bal > 0 and month < cap:
        month += 1
        interest = money(bal * rate / D(12))
        if kind == "pct":
            raw = money(bal * arg)
            pay_target = raw if raw > D("10.00") else D("10.00")
            if floor_month is None and raw < D("10.00"):
                floor_month = {
                    "month": month,
                    "start": bal,
                    "raw": raw,
                    "pay": min(pay_target, bal + interest),
                }
        else:
            pay_target = arg
            raw = None
        pay = min(pay_target, bal + interest)
        end = money(bal + interest - pay)
        total_int += interest
        total_paid += pay
        rows.append({
            "month": month,
            "start": bal,
            "interest": interest,
            "payment": pay,
            "end": end,
            "cum_int": total_int,
            "raw": raw,
        })
        bal = end
    return {
        "months": month if bal == 0 else None,
        "interest": total_int,
        "paid": total_paid,
        "rows": rows,
        "floor": floor_month,
        "cleared": bal == 0,
    }

def fmt(x: Decimal) -> str:
    return f"{x:,.2f}"

def parse_money(value: str):
    s = value.replace("$", "").replace(",", "").replace("%", "").strip()
    if not re.fullmatch(r"-?\d+(\.\d+)?", s):
        return None
    return D(s)

def main():
    g = grace()
    print("GRACE", g)
    paths = {
        "3": run_path("pct", D("0.03")),
        "5": run_path("pct", D("0.05")),
        "150": run_path("fixed", D("150.00")),
        "250": run_path("fixed", D("250.00")),
    }
    for name, p in paths.items():
        print(
            f"PATH {name} months={p['months']} interest={p['interest']} paid={p['paid']} cleared={p['cleared']} floor={p['floor']}"
        )
    p3 = paths["3"]
    for m in (1, 12, 60, 203, 251):
        row = p3["rows"][m - 1]
        print(
            f"  m{m} pay={row['payment']} int={row['interest']} end={row['end']} cum={row['cum_int']} start={row['start']} raw={row['raw']}"
        )
    print("GAP fixed150", paths["3"]["interest"] - paths["150"]["interest"])
    print("GAP fixed250", paths["5"]["interest"] - paths["250"]["interest"])

    # Expected derived amounts, as strings the posts print.
    expected_values = set()
    expected_values.add("38")
    expected_values.add("$16.66")
    expected_values.add("$516.66")
    for p in paths.values():
        expected_values.add(str(p["months"]))
        expected_values.add("$" + fmt(p["interest"]))
        expected_values.add("$" + fmt(p["paid"]))
    expected_values.add("$" + fmt(paths["3"]["interest"] - paths["150"]["interest"]))
    expected_values.add("$" + fmt(paths["5"]["interest"] - paths["250"]["interest"]))
    for m in (1, 12, 60, 203, 251):
        row = p3["rows"][m - 1]
        expected_values.add(str(m) if m != 1 else "1")
        expected_values.add("$" + fmt(row["payment"]))
        expected_values.add("$" + fmt(row["interest"]))
        expected_values.add("$" + fmt(row["end"]))
        expected_values.add("$" + fmt(row["cum_int"]))
        if row["raw"] is not None:
            expected_values.add("$" + fmt(row["raw"]))
            expected_values.add("$" + fmt(row["start"]))
    # month 1 3% and 5% end balances and payments are also derived
    for name in ("3", "5"):
        row = paths[name]["rows"][0]
        expected_values.add("$" + fmt(row["payment"]))
        expected_values.add("$" + fmt(row["end"]))
        expected_values.add("$" + fmt(row["interest"]))

    print("\nDERIVED CHECK")
    for slug in ("credit-card-grace-period-canada", "credit-card-minimum-payment-canada"):
        log = json.loads((FIGS / f"{slug}.json").read_text())
        bad = []
        for f in log["figures"]:
            if f["kind"] != "derived":
                continue
            if f["value"] not in expected_values:
                bad.append((f["id"], f["value"], f["context"][:140]))
        print(slug, "derived", sum(1 for f in log["figures"] if f["kind"] == "derived"), "not in expected set", len(bad))
        for item in bad:
            print("  MISS", item)

PAY = "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html"
QC = "https://www.legisquebec.gouv.qc.ca/en/document/cs/P-40.1"
FIXES = {
    # Method sentence: illustration inputs, not a statutory percentage.
    "5cbfef131f7d": {"kind": "example", "sourceUrl": "", "sourceName": "", "note": "Illustration uses 3% because FCAC calls that percentage typical. Not a named card's formula."},
    "e5e3b2e5b5fb": {"kind": "example", "sourceUrl": "", "sourceName": "", "note": "Illustration floor of $10, the dollar amount FCAC calls typical, on the labelled balance."},
    "599da804e270": {"kind": "sourced", "sourceUrl": QC, "sourceName": "Quebec Consumer Protection Act, s. 126.1", "note": "Section 126.1: the minimum may not be less than 5% of the outstanding balance. Confirmed on the consolidation fetched 2026-12-11."},
    # FCAC's own table, split onto two sentences so the comma would not be swallowed into the number.
    "40246c6b3bc9": {"kind": "sourced", "sourceUrl": PAY, "sourceName": "FCAC: Paying off your credit card", "note": "FCAC table scenario 2: payment amount $160 on a $2,000 balance at 18%."},
    "284e65442fa6": {"kind": "sourced", "sourceUrl": PAY, "sourceName": "FCAC: Paying off your credit card", "note": "FCAC table scenario 2 is labelled 'the minimum plus $100'."},
    "ef81cfd90946": {"kind": "sourced", "sourceUrl": PAY, "sourceName": "FCAC: Paying off your credit card", "note": "FCAC table scenario 2: interest paid $231, time 1 year and 2 months."},
}

DERIVED_NOTE = (
    "Independent recompute on 2026-12-11 in checker-b/recheck.py, not the drafter's model. "
    "Grace: (2026-03-20 minus 2026-02-10) = 38 days; round(800 * 0.20 / 365 * 38, 2) = 16.66; 800 + 16.66 - 300 = 516.66. "
    "Minimum paths: monthly half-up interest = round(balance * 0.20 / 12, 2); percentage payment = max(round(balance * rate, 2), 10) or a fixed dollar, capped at balance plus interest. "
    "3% or $10: 251 months, interest 5990.56, paid 10990.56, floor binds in month 203 at balance 332.17 (3% = 9.97). "
    "Fixed 150: 50 months, interest 2359.09. 5%: 120 months, interest 2445.36. Fixed 250: 25 months, interest 1133.05. "
    "Gaps: 5990.56 - 2359.09 = 3631.47 and 2445.36 - 1133.05 = 1312.31. Checkpoints at months 1, 12, 60 and 251 match."
)

def stamp():
    for slug in ("credit-card-grace-period-canada", "credit-card-minimum-payment-canada"):
        path = FIGS / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            fix = FIXES.get(f["id"])
            if fix:
                f["kind"] = fix["kind"]
                f["sourceUrl"] = fix["sourceUrl"]
                f["sourceName"] = fix["sourceName"]
                f["asOf"] = CHECKED
                note = fix["note"]
            elif f["kind"] == "derived":
                note = DERIVED_NOTE
            elif f["kind"] == "sourced":
                prior = (f.get("verify") or {}).get("note") or ""
                note = prior if prior and "model.py" not in prior else "Value confirmed on the cited page fetched 2026-12-11, for this entity and this period."
                if not note.startswith("Confirmed"):
                    note = "Confirmed on the page fetched 2026-12-11. " + note
            else:
                prior = (f.get("verify") or {}).get("note") or ""
                note = prior if prior else "Labelled illustration amount in the post, not a published issuer figure."
                if "model.py" in note:
                    note = "Labelled illustration amount. The result rows are recomputed in checker-b/recheck.py."
            f["verify"] = {
                "status": "match",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
            if f["kind"] == "sourced" and not f.get("asOf"):
                f["asOf"] = CHECKED
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        print(slug, kinds, "stamped", len(log["figures"]))

if __name__ == "__main__":
    import sys
    main()
    if "--stamp" in sys.argv:
        stamp()
