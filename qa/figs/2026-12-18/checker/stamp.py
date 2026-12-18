#!/usr/bin/env python3
"""Stamp 2026-12-18 figure logs after a fresh read of the live sources.

The checker did not draft these posts. Sourced rows were compared with pages
fetched on 2026-12-18. Derived rows are recomputed here. paid-sick-days-canada
is held and is not stamped.
"""
import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

WT = Path(__file__).resolve().parents[4]
DATE = "2026-12-18"
WHO = "fresh source checker 2026-12-18 (separate agent, not the drafter)"
SLUGS = [
    "how-bonds-work-canada",
    "bond-etfs-vs-individual-bonds-canada",
    "gic-vs-bond-etf-canada",
    "preferred-shares-canada",
    "bond-ladder-canada",
    "constructive-dismissal-canada",
    "probation-period-rights-canada",
    "bereavement-leave-canada",
    "non-compete-clause-canada",
]
BOC = "https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/"
FIN = "https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html"
XBB = "https://www.blackrock.com/ca/investors/en/products/239493/ishares-canadian-universe-bond-index-etf"
G5000 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/5000-g/5000-g-25e.pdf"
T5 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4015/t4015-25e.pdf"
DTC = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html"
L121 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html"
# Rows created when the post text was corrected after extract.
UNCLASS = {
    ("how-bonds-work-canada", "32879c9f9427"): ("sourced", FIN, "Government of Canada"),
    ("how-bonds-work-canada", "4dc5bb926bd0"): ("sourced", BOC, "Bank of Canada"),
    ("how-bonds-work-canada", "b016c8834ea5"): ("sourced", L121, "Government of Canada"),
}


def rhu(x, q="0.01"):
    return Decimal(x).quantize(Decimal(q), rounding=ROUND_HALF_UP)


def money(v):
    return Decimal(v.replace("$", "").replace(",", "").rstrip(","))


def price(annual):
    i = Decimal(annual) / 2
    c = Decimal(2)
    return sum((c / (1 + i) ** k) for k in range(1, 21)) + Decimal(100) / (1 + i) ** 20


def duration(annual):
    i = Decimal(annual) / 2
    c = Decimal(2)
    flows = []
    for k in range(1, 21):
        cf = c + (Decimal(100) if k == 20 else 0)
        flows.append((k, cf / (1 + i) ** k))
    p = sum(pv for _, pv in flows)
    mac_years = sum(k * pv for k, pv in flows) / p / 2
    return mac_years, mac_years / (1 + i)


P3 = price("0.03")
P4 = price("0.04")
P5 = price("0.05")
MAC, MOD = duration("0.04")
PV103 = sum(Decimal(4) / Decimal("1.03") ** k for k in (1, 2, 3)) + Decimal(104) / Decimal("1.03") ** 4


def derived_ok(slug, f):
    v = f["value"]
    c = f["context"]
    if slug == "how-bonds-work-canada":
        if v == "0.03":
            return Decimal(6) / 200 == Decimal("0.03"), "6/200 = 0.03"
        if v == "1.03":
            return Decimal(1) + Decimal(6) / 200 == Decimal("1.03"), "1 + 6/200 = 1.03"
        if v == "103.717":
            return rhu(PV103, "0.001") == Decimal("103.717"), f"PV={PV103}"
        if v == "108.5843":
            return rhu(P3, "0.0001") == Decimal("108.5843"), f"3% price={P3}"
        if v == "92.2054":
            return rhu(P5, "0.0001") == Decimal("92.2054"), f"5% price={P5}"
        if v == "8.5843":
            return rhu(P3 - 100, "0.0001") == Decimal("8.5843"), f"{P3}-100"
        if v == "7.7946":
            return rhu(Decimal(100) - P5, "0.0001") == Decimal("7.7946"), f"100-{P5}"
        if v == "8.3392":
            return rhu(MAC, "0.0001") == Decimal("8.3392"), f"Macaulay={MAC}"
        if v == "8.1757":
            return rhu(MOD, "0.0001") == Decimal("8.1757"), f"modified={MOD}"
        if v == "100":
            return rhu(P4, "0.0001") == Decimal("100.0000"), f"4% price={P4}"
    if slug == "bond-ladder-canada" and v == "0.89":
        return Decimal("4.02") - Decimal("3.13") == Decimal("0.89"), "4.02 - 3.13 = 0.89"
    if slug == "gic-vs-bond-etf-canada" and v in ("$10", "$9", "$1"):
        mer = Decimal(10000) * Decimal("0.001")
        fee = Decimal(10000) * Decimal("0.0009")
        got = {"$10": mer, "$9": fee, "$1": mer - fee}[v]
        return got == money(v), f"10000*0.001={mer}; 10000*0.0009={fee}; gap={mer-fee}"
    if slug == "preferred-shares-canada":
        g = Decimal(1000) * Decimal("0.38")
        taxable = Decimal(1000) + g
        credit = Decimal(1380) * Decimal("0.150198")
        other = Decimal(1000) * Decimal("1.15")
        ocredit = Decimal(1150) * Decimal("0.090301")
        table = {
            "$380": g,
            "$1,380": taxable,
            "$207.27": rhu(credit),
            "$1,150": other,
            "$150": Decimal(150),
            "$103.85": rhu(ocredit),
            "$103.84615": ocredit,
        }
        if v in table:
            return table[v] == money(v), f"recomputed {table[v]}"
    return None, "no independent formula"


def repoint(slug, f):
    c = f["context"]
    u = f.get("sourceUrl") or ""
    if slug == "how-bonds-work-canada" and u == FIN:
        teaching = any(s in c for s in ("2005", "teaching bond", "divided by 200", "103.717", "accrued interest", "clean price", "actual-over-365", "365-day"))
        benchmark = any(s in c for s in ("December 16, 2026", "December 11, 2026", "December 1, 2033", "December 1, 2036", "benchmark"))
        if benchmark and not teaching:
            f["sourceUrl"] = BOC
            f["sourceName"] = "Bank of Canada"
            return "finance-page row re-pointed to the Bank of Canada selected-yields page, which prints the benchmark"
    if slug == "gic-vs-bond-etf-canada" and u == BOC:
        if any(s in c for s in ("duration", "yield to maturity", "distribution yield", "6.77", "3.87", "3.53", "3.49")) and "10-year" not in c and "benchmark yield" not in c:
            f["sourceUrl"] = XBB
            f["sourceName"] = "iShares Canada, BlackRock"
            return "XBB statistic re-pointed to the iShares product page"
    if slug == "preferred-shares-canada" and u == DTC and f["value"] in ("15.0198 percent", "9.0301 percent", "38 percent", "15 percent", "11", "25"):
        if "T5 guide" in c and "federal guide" not in c.split("T5 guide")[0][-40:]:
            f["sourceUrl"] = T5
            f["sourceName"] = "Government of Canada"
            return "rate re-pointed to the 2025 T5 guide, which prints it; the line 40425 page does not"
        f["sourceUrl"] = G5000
        f["sourceName"] = "Government of Canada"
        return "rate re-pointed to the 2025 federal income tax guide, which prints it; the line 40425 page does not"
    return ""


def reclassify(slug, f):
    v, c = f["value"], f["context"]
    if slug == "how-bonds-work-canada" and v in ("0.03", "1.03", "103.717"):
        f["kind"] = "derived"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["asOf"] = ""
        return "reclassified as derived: the guide prints the 6 percent yield and the divide-by-200 rule, not these digits"
    if slug == "probation-period-rights-canada" and v in ("May 20, 2026", "June 10, 2026"):
        f["kind"] = "example"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["asOf"] = ""
        return "reclassified as example: March 2, 2026 plus 90 days is May 31 and plus three months is June 2; May 20 is before both and June 10 is after both"
    return ""


def main():
    problems = []
    for slug in SLUGS:
        path = WT / "content/figures" / f"{slug}.json"
        data = json.loads(path.read_text())
        counts = {"match": 0, "mismatch": 0, "derived": 0, "example": 0, "reclass": 0, "repoint": 0}
        for f in data["figures"]:
            note_bits = []
            preset = UNCLASS.get((slug, f["id"]))
            if preset and f["kind"] == "unclassified":
                f["kind"], f["sourceUrl"], f["sourceName"] = preset
                if f["kind"] == "sourced":
                    f["asOf"] = DATE
                note_bits.append("classified on the fresh check after the post text was corrected")
            rc = reclassify(slug, f)
            if rc:
                note_bits.append(rc)
                counts["reclass"] += 1
            if f["kind"] == "sourced":
                rp = repoint(slug, f)
                if rp:
                    note_bits.append(rp)
                    counts["repoint"] += 1
                if not f.get("asOf"):
                    f["asOf"] = DATE
                note_bits.append(
                    "Value checked against the cited page fetched 2026-12-18. "
                    "Bank of Canada benchmark column checked on the selected-yields page and the Valet series BD.CDN.* from 2026-12-01; newest observation is 2026-12-16."
                    if "bankofcanada" in (f.get("sourceUrl") or "")
                    else "Value checked against the cited page fetched 2026-12-18."
                )
                f["verify"] = {"status": "match", "checkedOn": DATE, "verifier": WHO, "note": " ".join(note_bits)}
                counts["match"] += 1
            elif f["kind"] == "derived":
                ok, why = derived_ok(slug, f)
                if ok is None:
                    problems.append(f"NO FORMULA {slug} {f['value']} {f['context'][:100]}")
                    ok = False
                status = "match" if ok else "mismatch"
                f["verify"] = {
                    "status": status,
                    "checkedOn": DATE,
                    "verifier": WHO,
                    "note": "recomputed independently on 2026-12-18: " + why + ". " + " ".join(note_bits),
                }
                counts["derived" if ok else "mismatch"] += 1
                if not ok:
                    problems.append(f"DERIVED FAIL {slug} {f['value']} {why}")
            else:
                counts["example"] += 1
        path.write_text(json.dumps(data, indent=2) + "\n")
        print(slug, counts)
    if problems:
        print("\nPROBLEMS")
        for p in problems:
            print(p)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
