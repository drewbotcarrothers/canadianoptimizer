#!/usr/bin/env python3
"""Save official page text plus URL, HTTP status and fetch time."""
import html
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent / "pages"
OUT.mkdir(parents=True, exist_ok=True)

UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"


def curl_meta(url: str) -> tuple[str, str]:
    r = subprocess.run(
        ["curl", "-sI", "-L", "--http1.1", "-A", UA, "--max-time", "12", url],
        capture_output=True,
        text=True,
    )
    codes = re.findall(r"HTTP/\S+\s+(\d+)", r.stdout + r.stderr)
    status = codes[-1] if codes else "000"
    return status, (r.stdout or "")[:800]


def chrome_dom(url: str) -> str:
    # dump-dom writes the page then Chrome often stays up. Kill it once the DOM is on stdout.
    try:
        r = subprocess.run(
            [
                "google-chrome",
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--virtual-time-budget=12000",
                "--timeout=20000",
                "--dump-dom",
                url,
            ],
            capture_output=True,
            text=True,
            timeout=22,
        )
        return r.stdout or ""
    except subprocess.TimeoutExpired as e:
        out = e.stdout or ""
        if isinstance(out, bytes):
            out = out.decode("utf-8", "replace")
        return out


def to_text(dom: str) -> str:
    dom = re.sub(r"(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", dom)
    dom = re.sub(r"(?i)<br\s*/?>", "\n", dom)
    dom = re.sub(r"(?i)</(p|div|li|h1|h2|h3|tr|section)>", "\n", dom)
    text = re.sub(r"<[^>]+>", " ", dom)
    text = html.unescape(text)
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = re.sub(r"[ \t]{2,}", " ", text)
    return text.strip()


def fetch(name: str, url: str) -> None:
    started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    status, headers = curl_meta(url)
    try:
        dom = chrome_dom(url)
    except subprocess.TimeoutExpired:
        dom = ""
    text = to_text(dom)
    (OUT / f"{name}.txt").write_text(text + "\n", encoding="utf-8")
    meta = (
        f"url: {url}\n"
        f"http_status: {status}\n"
        f"fetched_at: {started}\n"
        f"bytes: {len(text)}\n"
        f"method: google-chrome --headless=new --dump-dom; status via curl -sI -L\n"
        f"--- curl headers ---\n{headers}\n"
    )
    (OUT / f"{name}.url").write_text(meta, encoding="utf-8")
    print(f"{name}\t{status}\t{len(text)}\t{url}", flush=True)


if __name__ == "__main__":
    # name url pairs on stdin or argv as name|url
    pairs = []
    if len(sys.argv) > 1 and sys.argv[1] == "-":
        for line in sys.stdin:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            name, url = line.split("|", 1)
            pairs.append((name.strip(), url.strip()))
    else:
        for arg in sys.argv[1:]:
            name, url = arg.split("|", 1)
            pairs.append((name, url))
    for name, url in pairs:
        fetch(name, url)
