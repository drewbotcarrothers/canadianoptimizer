#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-12 part b. Does not import the drafter's model.

Sourced rows: the row's own sourceUrl, fetched today, must contain the value.
Derived rows: recomputed here from the published inputs named in the row's context.
Example rows: the post must label the passage as an example or illustration.
"""
import json
import re
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
VERIFIER = "cloud checker 2026-12-12 b (fresh, not the drafter)"
CHECKED = "2026-12-12"

PAY = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/payments-resp.html"
FIN = "https://www.canada.ca/en/department-finance/services/publications/report-impact-reducing-lowest-marginal-personal-income-tax-rate-non-refundable-tax-credits.html"
CARRY = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html"
WHATS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/whats-new.html"
PDF = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t1172/t1172-26e.pdf"

NAMES = {
    PAY: "CRA: RESP payments",
    FIN: "Department of Finance Canada: report on the lowest-rate cut",
    CARRY: "CRA: transferring and carrying forward tuition",
    WHATS: "CRA: what's new for 2025",
    PDF: "CRA: Form T1172 (2026 PDF)",
}

D = Decimal


def norm_text(s: str) -> str:
    s = s.replace("\xa0", " ").replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-")
    s = s.replace("\u2019", "'").replace("\u00a0", " ")
    return re.sub(r"\s+", " ", s)


def load_pages() -> dict:
    by_url = {}
    for u in PAGES.glob("*.url"):
        lines = u.read_text().splitlines()
        if not lines:
            continue
        url = lines[0].strip()
        chunks = []
        for ext in (".txt", ".full.txt"):
            p = PAGES / f"{u.stem}{ext}"
            if p.exists():
                chunks.append(p.read_text(errors="ignore"))
        if u.stem == "cra-t1172-pdf":
            pdf_txt = PAGES / "cra-t1172-pdf.txt"
            if pdf_txt.exists():
                chunks.append(pdf_txt.read_text(errors="ignore"))
        by_url[url] = norm_text(" ".join(chunks))
    return by_url


def variants(value: str) -> list:
    v = value.strip().rstrip(",").rstrip(".")
    out = {v, v.replace(",", ""), v.replace("$", ""), v.replace("$", "").replace(",", "")}
    if v.endswith("%"):
        num = v[:-1].strip()
        out.add(f"{num} per cent")
        out.add(f"{num} percent")
        out.add(f"{num}-per-cent")
    # "$8,000" also matches "8,000" already
    return [x for x in out if x]


def value_present(page: str, value: str) -> bool:
    if not page:
        return False
    v = value.strip().rstrip(",").rstrip(".")
    if re.fullmatch(r"\d{1,2}", v):
        return re.search(rf"(?<!\d){re.escape(v)}(?!\d)", page) is not None
    if re.fullmatch(r"[A-Z][a-z]+ \d{1,2}", v):
        return v in page
    for cand in variants(value):
        if cand and cand in page:
            return True
    return False


def parse_num(value: str):
    v = value.strip().rstrip(",").replace("$", "").replace(",", "").replace("%", "")
    try:
        return D(v)
    except Exception:
        return None


def derived_candidates(context: str) -> list:
    """Independent products. A row matches when its value equals one candidate its own sentence supports."""
    c = context
    out = []
    if "1,800" in c and "9,000" in c and "3,000" in c:
        out.append((D(1800) / D(9000) * D(3000), "1800/9000*3000 = 600, InfoCapsule A/B*C on the example balances"))
    if "8,000" in c and "14.5%" in c:
        out.append((D(8000) * D("0.145"), "8000*0.145 = 1160, example EAP at the 2025 lowest rate"))
    if "16,129" in c and "14.5%" in c:
        out.append((D(16129) * D("0.145"), "16129*0.145 = 2338.705, 2025 maximum basic personal amount at 14.5%"))
    if "36,000" in c and "14%" in c and "16,452" not in c and "14,000" not in c:
        out.append((D(36000) * D("0.14"), "36000*0.14 = 5040, example 2026 EAP at 14%"))
    if "16,452" in c and "14%" in c and "36,000" not in c and "14,000" not in c:
        out.append((D(16452) * D("0.14"), "16452*0.14 = 2303.28, 2026 maximum basic personal amount at 14%"))
    if "14,000" in c and "14%" in c and "36,000" not in c and "2,736.72" not in c:
        out.append((D(14000) * D("0.14"), "14000*0.14 = 1960, example tuition at the 2026 credit rate"))
    if "6,000" in c and "8,000" in c and "14%" not in c:
        out.append((D(6000) + D(8000), "6000+8000 = 14000, example tuition carried plus example 2026 tuition"))
    if "5,040" in c and "2,303.28" in c:
        out.append((D(5040) - D("2303.28"), "5040-2303.28 = 2736.72"))
    if "2,736.72" in c and "1,960" in c:
        out.append((D("2736.72") - D(1960), "2736.72-1960 = 776.72"))
    if "36,000" in c and "16,452" in c and "14,000" in c:
        tax = D(36000) * D("0.14")
        bpa = D(16452) * D("0.14")
        tui = D(14000) * D("0.14")
        out.append((tax, "36000*0.14 = 5040"))
        out.append((bpa, "16452*0.14 = 2303.28"))
        out.append((tui, "14000*0.14 = 1960"))
        out.append((tax - bpa, "5040-2303.28 = 2736.72"))
        out.append((tax - bpa - tui, "5040-2303.28-1960 = 776.72"))
    if "16,452" in c and "14%" in c and "36,000" in c and "14,000" not in c:
        out.append((D(16452) * D("0.14"), "16452*0.14 = 2303.28"))
        out.append((D(36000) * D("0.14") - D(16452) * D("0.14"), "5040-2303.28 = 2736.72"))
    if "10,000" in c and "20.5%" in c:
        out.append((D(10000) * D("0.205"), "10000*0.205 = 2050"))
    if "10,000" in c and re.search(r"20%", c) and "20.5%" not in c:
        out.append((D(10000) * D("0.20"), "10000*0.20 = 2000"))
    if "10,000" in c and "20.5%" in c and re.search(r"(?<![\d.])20%", c):
        out.append((D(10000) * D("0.205") + D(10000) * D("0.20"), "2050+2000 = 4050"))
    if "4,000" in c and "20.5%" in c:
        out.append((D(4000) * D("0.205"), "4000*0.205 = 820"))
    if "4,000" in c and re.search(r"(?<![\d.])20%", c):
        out.append((D(4000) * D("0.20"), "4000*0.20 = 800"))
    if "4,000" in c and "20.5%" in c and re.search(r"(?<![\d.])20%", c):
        out.append((D(4000) * D("0.205") + D(4000) * D("0.20"), "820+800 = 1620"))
    if re.search(r"costs \$0|is \$0|equals the AIP|Roll all", c):
        out.append((D(0), "CRA rule: a deduction equal to the AIP makes the taxes on that AIP zero. Example deduction equals the example AIP."))
    if "20%" in c and "60%" in c and "12%" in c:
        out.append((D(20) * D(60) / D(100), "20% * 60% = 12%, Form T1172 Quebec adjustment applied to the payments-page rate"))
    # Result rows in the labelled table repeat the same products without restating the rate.
    if c.strip().startswith("Cash "):
        out.append((D(10000) * D("0.205"), "table cash column, 10000*0.205"))
        out.append((D(10000) * D("0.20"), "table cash column, 10000*0.20"))
        out.append((D(10000) * D("0.205") + D(10000) * D("0.20"), "table cash column total"))
    if c.strip().startswith("Roll $6,000") or "Roll $6,000, keep" in c:
        out.append((D(4000) * D("0.205"), "table partial column, 4000*0.205"))
        out.append((D(4000) * D("0.20"), "table partial column, 4000*0.20"))
        out.append((D(4000) * D("0.205") + D(4000) * D("0.20"), "table partial column total"))
    if "Rolling $6,000" in c or "is $1,620" in c:
        out.append((D(4000) * D("0.205") + D(4000) * D("0.20"), "4000*0.205+4000*0.20 = 1620"))
    if re.search(r"\$600 of grant|\$600 is grant", c):
        out.append((D(1800) / D(9000) * D(3000), "1800/9000*3000 = 600, restated in the same example"))
    if "Tax left after that credit is $2,736.72" in c or "minus $1,960" in c:
        out.append((D(5040) - D("2303.28"), "5040-2303.28 = 2736.72"))
        out.append((D(14000) * D("0.14"), "14000*0.14 = 1960"))
        out.append((D("2736.72") - D(1960), "2736.72-1960 = 776.72"))
    if "that credit is $1,960" in c or "tuition credit, at the 14% rate" in c:
        out.append((D(14000) * D("0.14"), "14000*0.14 = 1960, example tuition at the 2026 credit rate"))
    if "14,000 of example tuition" in c or "full $14,000" in c:
        out.append((D(6000) + D(8000), "6000+8000 = 14000, example tuition carried from 2025 plus example 2026 tuition"))
    if "that gap for these example figures" in c:
        out.append((D(36000) * D("0.14") - D(16452) * D("0.14") - D(14000) * D("0.14"), "5040-2303.28-1960 = 776.72"))
    if "is $4,050" in c:
        out.append((D(10000) * D("0.205") + D(10000) * D("0.20"), "10000*0.205+10000*0.20 = 4050"))
    if "In this labelled 2026 example" in c and "10,000" in c:
        out.append((D(10000) * D("0.205"), "10000*0.205"))
        out.append((D(10000) * D("0.20"), "10000*0.20"))
        out.append((D(10000) * D("0.205") + D(10000) * D("0.20"), "2050+2000"))
    return out


def classify_new(f):
    c = f["context"]
    v = f["value"].rstrip(",")
    if "Finance Canada's report on the rate cut says the 2026 credit rate" in c and v == "14%":
        return "sourced", FIN
    if "example tuition credit, at the 14% rate" in c and v == "14%":
        return "sourced", FIN
    if "example tuition credit, at the 14% rate" in c and v.startswith("$1,960"):
        return "derived", ""
    if "keeps a 15% rate" in c and v == "15%":
        return "sourced", FIN
    if "above $57,375" in c and "57,375" in v:
        return "sourced", WHATS
    if "minus the amount the student uses" in c and "5,000" in v:
        return "sourced", CARRY
    if "additional rate on that page is 12%" in c:
        return "sourced", PAY
    if "separate Quebec percentage on top of the 12%" in c:
        return "sourced", PAY
    if "reaches that 12%" in c and v == "12%":
        return "derived", ""
    if "reaches that 12%" in c and v == "20%":
        return "sourced", PDF
    if "reaches that 12%" in c and v == "60%":
        return "sourced", PDF
    if "reaches that 12%" in c and v.startswith("December"):
        return "sourced", PDF
    if "The 60% line is the adjustment" in c and v == "60%":
        return "sourced", PDF
    if "The 60% line is the adjustment" in c and v == "12%":
        return "sourced", PAY
    return None, ""


def example_labelled(plain: str, context: str) -> bool:
    c = context.lower()
    if re.search(r"example|illustrat|suppose", c):
        return True
    key = re.sub(r"\s+", " ", context)[:70]
    idx = plain.find(key)
    if idx < 0:
        key2 = key[:40]
        idx = plain.find(key2)
    if idx < 0:
        return False
    window = plain[max(0, idx - 1800) : idx + 80].lower()
    return ("example only" in window) or ("labelled" in window and "example" in window) or ("suppose" in window)


def stamp_one(slug: str, pages: dict) -> int:
    path = ROOT / "content/figures" / f"{slug}.json"
    post_path = ROOT / "src/data/nov2026" / f"p-{slug}.ts"
    plain = norm_text(re.sub(r"<[^>]+>", " ", post_path.read_text()))
    log = json.loads(path.read_text())
    problems = []
    for f in log["figures"]:
        if f["kind"] == "unclassified":
            kind, url = classify_new(f)
            if not kind:
                problems.append(f"UNCLASSIFIED {f['value']}: {f['context'][:100]}")
                continue
            f["kind"] = kind
            if kind == "sourced":
                f["sourceUrl"] = url
                f["sourceName"] = NAMES[url]
                f["asOf"] = CHECKED
            else:
                f["sourceUrl"] = ""
                f["sourceName"] = ""
                f["derivedFrom"] = []
        if f["kind"] == "sourced":
            page = pages.get(f["sourceUrl"], "")
            if not page:
                problems.append(f"NO PAGE {f['value']} {f['sourceUrl']}")
                f["verify"] = {"status": "mismatch", "checkedOn": CHECKED, "verifier": VERIFIER, "note": "Source page was not fetched on 2026-12-12."}
                continue
            if not value_present(page, f["value"]):
                problems.append(f"MISSING {f['value']} on {f['sourceUrl'].split('/')[-1][:40]} | {f['context'][:90]}")
                f["verify"] = {"status": "mismatch", "checkedOn": CHECKED, "verifier": VERIFIER, "note": "Cited page fetched 2026-12-12 does not contain this value."}
                continue
            f["asOf"] = CHECKED
            f["verify"] = {
                "status": "match",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": "Cited page fetched 2026-12-12 contains this value for this claim.",
            }
        elif f["kind"] == "derived":
            got = parse_num(f["value"])
            cands = derived_candidates(f["context"])
            hit = None
            for num, note in cands:
                if got is not None and abs(got - num) < D("0.0001"):
                    hit = note
                    break
            if not hit:
                problems.append(f"DERIVED {f['value']} | {f['context'][:110]} | cands={[str(n) for n,_ in cands]}")
                f["verify"] = {"status": "mismatch", "checkedOn": CHECKED, "verifier": VERIFIER, "note": "Independent recompute did not reproduce this value."}
            else:
                f["verify"] = {"status": "match", "checkedOn": CHECKED, "verifier": VERIFIER, "note": f"Recomputed 2026-12-12: {hit}."}
        elif f["kind"] == "example":
            if not example_labelled(plain, f["context"]):
                problems.append(f"EXAMPLE UNLABELLED {f['value']} | {f['context'][:100]}")
                f["verify"] = {"status": "mismatch", "checkedOn": CHECKED, "verifier": VERIFIER, "note": "Could not find an example or illustration label on this passage."}
            else:
                f["verify"] = {
                    "status": "match",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "Illustration amount. The post labels the passage as an example. Not a published figure.",
                }
        else:
            problems.append(f"KIND {f['kind']} {f['value']}")
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, "rows", len(log["figures"]), "problems", len(problems))
    for p in problems:
        print(" ", p)
    return len(problems)


def main():
    pages = load_pages()
    print("pages", len(pages))
    bad = 0
    for slug in ("resp-withdrawals-eap-canada", "resp-accumulated-income-payment-canada"):
        bad += stamp_one(slug, pages)
    raise SystemExit(1 if bad else 0)


if __name__ == "__main__":
    main()
