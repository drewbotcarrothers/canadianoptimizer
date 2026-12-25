#!/usr/bin/env python3
"""Independent figure re-check for the 2026-12-25 batch. Does not trust writer notes."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
FIG = ROOT / "content/figures"
DATE = "2026-12-25"

SLUGS = [
    "open-vs-closed-mortgage-canada",
    "collateral-charge-mortgage-canada",
    "variable-rate-mortgage-trigger-rate-canada",
    "mortgage-blend-and-extend-canada",
    "assumable-mortgage-canada",
    "workplace-survivor-pension-canada",
    "lira-vs-lif-canada",
    "pension-vesting-locked-in-canada",
    "lira-vs-rrsp-canada",
    "employer-pension-leaving-job-options-canada",
]


def load_pages() -> dict[str, str]:
    index: dict[str, str] = {}
    for url_file in PAGES.glob("*.url"):
        url = url_file.read_text().splitlines()[0].strip()
        chunks = []
        stem = url_file.name[:-4]
        for suffix in (".txt", ".full.txt", ".html"):
            p = PAGES / f"{stem}{suffix}"
            if p.exists():
                chunks.append(p.read_text(errors="replace"))
        index[url] = "\n".join(chunks)
    extras = {
        "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts": PAGES
        / "osfi-lif.extracted.txt",
        "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/unlocking-funds-pension-plan-or-locked-retirement-savings-plan": PAGES
        / "osfi-unlock.extracted.txt",
        "https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension": PAGES / "18-fsrao.extracted.txt",
        "https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value": PAGES
        / "17-fsrao.extracted.txt",
        "https://www.fsrao.ca/media/9331/download": PAGES / "fsra-9331.webfetch.txt",
    }
    for url, path in extras.items():
        if path.exists():
            index[url] = (index.get(url, "") + "\n" + path.read_text(errors="replace")).strip()
    return index


def norm(text: str) -> str:
    text = text.replace("\u00a0", " ").replace("\u2011", "-").replace("–", "-").replace("—", "-")
    text = text.replace("per cent", "percent").replace("%", " percent")
    text = text.replace("$", "")
    text = re.sub(r"\s+", " ", text)
    return text.lower()


def value_on_page(value: str, text: str) -> bool:
    if not text:
        return False
    hay = norm(text)
    raw = value.strip().rstrip(",")
    candidates = {
        raw,
        raw.replace(",", ""),
        raw.replace("$", ""),
        raw.replace("%", " percent"),
        raw.replace("%", "%"),
    }
    m = re.match(
        r"(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})(?:,\s*(\d{4}))?",
        raw,
    )
    if m:
        month, day, year = m.group(1), m.group(2), m.group(3)
        candidates.update({f"{month} {day}", f"{day} {month}"})
        if year:
            candidates.update({f"{month} {day}, {year}", f"{month} {day} {year}"})
    if raw.endswith("%") or raw.endswith("percent"):
        num = raw.replace("%", "").replace("percent", "").strip()
        candidates.update({num, f"{num} percent", f"{num}%", f"{num} per cent"})
    # 3 months / three months
    word_nums = {
        "3": "three",
        "5": "five",
        "20": "twenty",
        "21": "twenty-one",
        "25": "twenty-five",
        "30": "thirty",
        "50": "fifty",
        "60": "sixty",
    }
    bare = raw.replace(",", "").replace("%", "").replace(" percent", "").strip()
    if bare in word_nums:
        candidates.add(word_nums[bare])
    for c in candidates:
        needle = norm(c)
        if needle and needle in hay:
            return True
        if re.fullmatch(r"\d[\d,]*", c.replace(",", "")):
            n = c.replace(",", "")
            if re.search(rf"(?<!\d){re.escape(n)}(?!\d)", hay.replace(",", "")):
                return True
    return False


def main() -> None:
    pages = load_pages()
    problems = []
    for slug in SLUGS:
        log = json.loads((FIG / f"{slug}.json").read_text())
        post = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text()
        urls = re.findall(r"https?://[^\s'\"`]+", post)
        print(f"\n== {slug} ==")
        for row in log["figures"]:
            kind = row["kind"]
            val = row["value"]
            ctx = row["context"]
            if kind == "example":
                print(f"  EXAMPLE {val} | {ctx[:90]}")
                continue
            if kind == "derived":
                print(f"  DERIVED {val} | {ctx[:90]}")
                continue
            if kind != "sourced":
                problems.append(f"{slug} {row['id']} {val}: kind {kind}")
                continue
            url = row.get("sourceUrl") or ""
            text = pages.get(url, "")
            if value_on_page(val, text):
                print(f"  MATCH {val} @ {url.split('/')[-1][:40]}")
                continue
            found = next((u for u in urls if u != url and value_on_page(val, pages.get(u, ""))), None)
            if found:
                problems.append(f"{slug} {row['id']} {val}: not on cited {url} but on {found} | {ctx[:110]}")
            else:
                problems.append(f"{slug} {row['id']} {val}: NOT FOUND | cited {url} | {ctx[:140]}")
    print("\nPROBLEMS", len(problems))
    for p in problems:
        print(" -", p)
    if problems:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
