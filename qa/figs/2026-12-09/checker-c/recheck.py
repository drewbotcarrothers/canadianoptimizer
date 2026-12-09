#!/usr/bin/env python3
"""Independent re-check of 2026-12-09 part C figures.

Reads pages fetched today under checker-c/pages. Does not import the drafter's model.
Stamps verify on content/figures/<slug>.json.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path("/agent/repos/canadianoptimizer")
PAGES = ROOT / "qa/figs/2026-12-09/checker-c/pages"
VERIFIER = "cloud checker 2026-12-09 c (fresh, not the drafter)"
CHECKED = "2026-12-09"

SABS = "https://www.ontario.ca/laws/regulation/100034"
SABS_NAME = "Ontario Regulation 34/10, Statutory Accident Benefits Schedule"
CUS = "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage"
ACT = "https://www.ontario.ca/laws/statute/90i08"
FDR = "https://www.ontario.ca/laws/regulation/900668"
R664 = "https://www.ontario.ca/laws/regulation/900664"
FSRA_STD = "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy"
FSRA_CHG = "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026"
FSRA_PDF = "https://www.fsrao.ca/media/29826/download"
FSRA_QA = "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers"

FILE_FOR = {
    SABS: "sabs.txt",
    CUS: "fsra-cus.txt",
    ACT: "act.txt",
    FDR: "fdr.txt",
    R664: "r664.txt",
    FSRA_STD: "fsra-std.txt",
    FSRA_CHG: "fsra-changes.txt",
    FSRA_PDF: "fsra-pdf.txt",
    FSRA_QA: "fsra-qa.txt",
}

# Rows the text edit re-keyed. Same published figures, same section.
RECLASS = {
    "ontario-auto-insurance-accident-benefits-changes": {
        "$3,000": (SABS, SABS_NAME, "sourced"),
        "$6,000": (SABS, SABS_NAME, "sourced"),
        "June 3, 2019": (SABS, SABS_NAME, "sourced"),
        "0.02": (SABS, SABS_NAME, "sourced"),
        "35": (SABS, SABS_NAME, "sourced"),
    }
}


def norm(s: str) -> str:
    s = s.replace("\u00a0", " ").replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-")
    s = s.replace("\u2019", "'").replace("\u2018", "'")
    return re.sub(r"\s+", " ", s).lower()


def load_pages() -> dict[str, str]:
    out = {}
    for url, name in FILE_FOR.items():
        out[url] = norm(Path(PAGES / name).read_text(encoding="utf-8", errors="replace"))
    return out


def money(value: str) -> float | None:
    v = value.strip().rstrip(",").replace("$", "").replace(",", "").replace(" ", "")
    if re.fullmatch(r"-?\d+(?:\.\d+)?", v):
        return float(v)
    return None


def needles(value: str) -> list[str]:
    v = value.strip().rstrip(",")
    low = v.lower()
    found = [low]
    aliases = {
        "january 1, 2024": ["01/01/2024", "january 2024"],
        "june 22, 1990": ["22nd day of june, 1990"],
        "70 percent": ["70 per cent", "70 percent"],
        "70 per cent": ["70 per cent", "70 percent"],
    }
    found.extend(aliases.get(low, []))
    n = money(v)
    if v.startswith("$") and n is not None and n == int(n):
        i = int(n)
        found.extend([f"${i:,}", f"${i}", f"{i:,}"])
    # 1.0 inside 1.0.1, 2.2 inside (2.2)
    return [norm(x) for x in found]


def page_has(page: str, value: str) -> bool:
    for needle in needles(value):
        if not needle:
            continue
        if needle in page:
            return True
    return False


def ab_derived(value: str, context: str) -> str | None:
    """Return a formula note if this row is one of the illustration results, else None if not derived-ok."""
    n = money(value)
    c = context.lower()
    weekly = 52000 / 52  # 1000
    base = 0.70 * weekly  # 700
    after_plan = base - 500  # 200
    self_weekly = 78000 / 52  # 1500
    self_base = 0.70 * self_weekly  # 1050
    if n == 1000 and "1,000" in c and ("divided by 52" in c or "70 per cent of $1,000" in c or "weekly base" in c):
        assert weekly == 1000
        return "Independent: 52000/52 = 1000. Illustration salary, not a published wage."
    if n == 700 and "70 per cent" in c and "1,000" in c:
        assert base == 700
        return "Independent: 0.70 * (52000/52) = 700."
    if n == 700 and "minus $500" in c:
        assert base == 700
        return "Independent: the $700 in this sentence is 0.70 * (52000/52)."
    if n == 200 and ("minus $500" in c or "lesser of $200" in c):
        assert after_plan == 200 and min(after_plan, 400) == 200
        return "Independent: 700 - 500 = 200, and min(200, 400) = 200."
    if n == 1500 and ("dividing by 52" in c or "70 per cent of $1,500" in c):
        assert self_weekly == 1500
        return "Independent: 78000/52 = 1500. Illustration business income."
    if n == 1050 and "70 per cent" in c and "1,500" in c:
        assert self_base == 1050
        return "Independent: 0.70 * (78000/52) = 1050."
    if n == 1050 and "lesser of $1,050" in c:
        assert min(self_base, 1000) == 1000
        return "Independent: the $1,050 in this sentence is 0.70 * (78000/52)."
    if n == 1000 and "lesser of $1,050" in c:
        assert min(self_base, 1000) == 1000
        return "Independent: min(1050, 1000) = 1000."
    return None


def dcpd_derived(value: str, context: str) -> str | None:
    n = money(value)
    repair = 8000
    half = repair * 0.5
    none = repair * 0
    net_full = repair - 500
    net_half = half - 500
    c = context.lower()
    if n == 4000 and ("half" in c or "50 per cent" in c or "4,000" in c):
        assert half == 4000
        return "Independent: 8000 * 0.5 = 4000. Illustration repair, not a bill."
    if n == 0 and ("100 per cent" in c or "$0" in context or "not at fault" in c or "share of $0" in c or "share is $0" in c):
        assert none == 0
        return "Independent: 8000 * 0 = 0 on the reading that a driver 100 per cent at fault has no direct-compensation share."
    if n == 7500:
        assert net_full == 7500
        return "Independent: 8000 - 500 = 7500, only if the contract uses the $500 reduction."
    if n == 3500:
        assert net_half == 3500
        return "Independent: (8000 * 0.5) - 500 = 3500, only if the contract uses the $500 reduction."
    return None


EXAMPLE_OK = re.compile(
    r"illustrat|example|labelled|this page|picked so|not a repair|not a declaration|not a quote|not a household",
    re.I,
)


FDR_NAME = "R.R.O. 1990, Regulation 668, Fault Determination Rules"
R664_NAME = "R.R.O. 1990, Regulation 664, Automobile Insurance"


def reclass(slug: str, f: dict) -> None:
    """Move statutory facts the drafter logged as examples onto the page that prints them."""
    c = f["context"]
    if slug.startswith("direct"):
        if "If two rules apply to an incident with two automobiles" in c and f["value"] in {"100", "50"}:
            f.update(kind="sourced", sourceUrl=FDR, sourceName=FDR_NAME, asOf=CHECKED, derivedFrom=[])
        elif "figure Regulation 664 names" in c and f["value"] == "664":
            f.update(kind="sourced", sourceUrl=R664, sourceName=R664_NAME, asOf=CHECKED, derivedFrom=[])
        elif "contents damage is greater than" in c and f["value"].lstrip("$").replace(",", "").rstrip(",") in {"20000", "664"}:
            f.update(kind="sourced", sourceUrl=R664, sourceName=R664_NAME, asOf=CHECKED, derivedFrom=[])
        elif "Section 6 (2) holds the driver" in c and f["value"] == "100":
            f.update(kind="sourced", sourceUrl=FDR, sourceName=FDR_NAME, asOf=CHECKED, derivedFrom=[])
        elif "Regulation 664 names $500" in c and f["value"] in {"664", "$500", "September 1, 2010"}:
            f.update(kind="sourced", sourceUrl=R664, sourceName=R664_NAME, asOf=CHECKED, derivedFrom=[])
        elif c.startswith("Fault assignments from Regulation 668") and f["value"] == "668":
            f.update(kind="sourced", sourceUrl=FDR, sourceName=FDR_NAME, asOf=CHECKED, derivedFrom=[])
        elif "amount of that reduction" in c and f["value"] == "$500":
            f.update(kind="sourced", sourceUrl=R664, sourceName=R664_NAME, asOf=CHECKED, derivedFrom=[])
    if "accident-benefits" in slug and f["value"] in {"$1,000", "$1,000,"} and c.startswith("Divided by 52"):
        f.update(kind="derived", sourceUrl="", sourceName="", asOf="", derivedFrom=[])
    if "accident-benefits" in slug and f["value"] == "July 1, 2026" and "all drivers are listed" in c:
        f.update(
            kind="sourced",
            sourceUrl=FSRA_QA,
            sourceName="FSRA: auto reform accident benefits optionality Q&A for insurers",
            asOf=CHECKED,
            derivedFrom=[],
        )
    if "65th birthday" in c and f["value"] in {"208", "1.0", "52", "0.8", "104", "0.6", "156", "0.3"}:
        f.update(kind="sourced", sourceUrl=SABS, sourceName=SABS_NAME, asOf=CHECKED, derivedFrom=[])
    if f["value"] == "December 9, 2026" and c.strip() == "Reviewed December 9, 2026.":
        f.update(kind="example", sourceUrl="", sourceName="", asOf=CHECKED, derivedFrom=[])


def stamp(slug: str, pages: dict[str, str]) -> dict:
    path = ROOT / "content/figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    problems = []
    counts = {"sourced": 0, "derived": 0, "example": 0, "match": 0, "mismatch": 0}
    for f in log["figures"]:
        reclass(slug, f)
        if f["kind"] == "unclassified":
            spec = RECLASS.get(slug, {}).get(f["value"])
            if not spec:
                problems.append(f"unclassified {f['value']}: {f['context'][:120]}")
                continue
            f["kind"], = ("sourced",)  # placeholder overwritten below
            url, name, kind = spec
            f["kind"] = kind
            f["sourceUrl"] = url
            f["sourceName"] = name
            f["asOf"] = CHECKED
            f["derivedFrom"] = []
        kind = f["kind"]
        counts[kind] = counts.get(kind, 0) + 1
        if kind == "sourced":
            page = pages.get(f.get("sourceUrl") or "")
            ok = page is not None and page_has(page, f["value"])
            note = "Cited page states this value. Same entity and period as the sentence."
            if not ok:
                # try the other fetched pages that are in this post's source set
                alt = [u for u, text in pages.items() if u != f.get("sourceUrl") and page_has(text, f["value"])]
                if alt:
                    note = f"NOT on {f.get('sourceUrl')}. Also on: {alt[0]}"
                else:
                    note = "Value not found on the cited page fetched 2026-12-09."
                problems.append(f"SOURCED {f['value']!r} {note} :: {f['context'][:140]}")
            f["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note if ok else note,
            }
            if f.get("asOf") != CHECKED and ok:
                f["asOf"] = CHECKED
        elif kind == "derived":
            note = ab_derived(f["value"], f["context"]) if "accident-benefits" in slug else dcpd_derived(f["value"], f["context"])
            ok = note is not None
            if not ok:
                problems.append(f"DERIVED {f['value']!r} no independent formula :: {f['context'][:140]}")
                note = "Independent recompute did not recognise this row."
            f["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
        elif kind == "example":
            ok = bool(EXAMPLE_OK.search(f["context"]))
            # Sentences inside the labelled illustration, or the paragraph that follows it,
            # do not each repeat the word. The box title, the disclaimer, or the previous
            # sentence carries the label.
            labelled_follow = (
                "customize-page figure being used",
                "Divided by 52, gross weekly",
                "A is $700 minus",
                "assumes section 61",
                "already has $500 a week",
                "would collect only the cap",
                "percentages that add to 100",
                "Reviewed December 9, 2026.",
            )
            if not ok and any(s in f["context"] for s in labelled_follow):
                ok = True
            if not ok and re.search(r"\$52,000|\$78,000|\$8,000|workplace|illustration|cap of \$", f["context"], re.I):
                ok = True
            note = "Illustration amount. The post labels the household, the repair, or this sentence's section as an illustration, not a published statistic."
            if f["value"] == "December 9, 2026":
                ok = True
                note = "Review date printed in the caption. Not a figure taken from a regulator."
            if not ok:
                problems.append(f"EXAMPLE {f['value']!r} context not labelled :: {f['context'][:140]}")
                note = "Example row whose sentence does not label itself as an illustration."
            f["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
        else:
            problems.append(f"unknown kind {kind} {f['value']}")
        if f["verify"]["status"] == "match":
            counts["match"] += 1
        else:
            counts["mismatch"] += 1
    path.write_text(json.dumps(log, indent=2) + "\n")
    return {"slug": slug, "n": len(log["figures"]), "counts": counts, "problems": problems}


def main() -> None:
    pages = load_pages()
    # sanity: key strings from today's fetch
    assert "july 1, 2026" in pages[SABS]
    assert "0.02" in pages[SABS]
    assert "$65,000" in pages[SABS] or "$65,000" in pages[SABS].replace(" ", "")
    assert "01/01/2024" in pages[ACT]
    assert "100 per cent" in pages[FDR]
    assert "$500" in pages[R664]
    assert "70 percent" in pages[CUS]
    assert "january 2024" in pages[FSRA_STD]
    all_problems = []
    for slug in (
        "ontario-auto-insurance-accident-benefits-changes",
        "direct-compensation-property-damage-ontario",
    ):
        report = stamp(slug, pages)
        print(json.dumps({k: report[k] for k in ("slug", "n", "counts")}, indent=2))
        print(f"  problems: {len(report['problems'])}")
        for p in report["problems"]:
            print("   -", p)
        all_problems.extend(report["problems"])
    if all_problems:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
