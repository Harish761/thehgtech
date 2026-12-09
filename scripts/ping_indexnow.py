#!/usr/bin/env python3
"""
Submit updated canonical URLs from TheHGTech to IndexNow (Bing, Yandex, Naver, Seznam).
Bing's index feeds Microsoft Copilot and ChatGPT Search discovery.

Usage:
  python3 scripts/ping_indexnow.py                      # Submit recent/core URLs from sitemap.xml
  python3 scripts/ping_indexnow.py --all                # Submit all URLs in sitemap.xml
  python3 scripts/ping_indexnow.py --dry-run            # Print payload without sending HTTP request
"""
import argparse
import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
HOST = "thehgtech.com"
INDEXNOW_KEY = "c7e4a9b2f1084d638e52a19c4b7f03e8"
KEY_LOCATION = f"https://{HOST}/{INDEXNOW_KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"

CORE_URLS = [
    f"https://{HOST}/",
    f"https://{HOST}/articles.html",
    f"https://{HOST}/guides/",
    f"https://{HOST}/cve-tracker.html",
    f"https://{HOST}/threat-intel.html",
    f"https://{HOST}/ransomware-tracker.html",
    f"https://{HOST}/hacker-chatter.html",
    f"https://{HOST}/tools/grc-assessment/",
    f"https://{HOST}/comparisons/",
    f"https://{HOST}/about.html",
]


def load_sitemap_urls(days: int | None = 14) -> list[str]:
    sp = REPO_ROOT / "sitemap.xml"
    if not sp.exists():
        return list(CORE_URLS)
    tree = ET.parse(sp)
    root = tree.getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    cutoff = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%d") if days else None
    urls = []
    for u in root.findall("sm:url", ns):
        loc = (u.findtext("sm:loc", "", ns) or "").strip()
        lm = (u.findtext("sm:lastmod", "", ns) or "").strip()
        if not loc.startswith(f"https://{HOST}/"):
            continue
        if cutoff is None or not lm or lm >= cutoff:
            urls.append(loc)
    # Always include core hubs
    combined = list(dict.fromkeys(CORE_URLS + urls))
    return combined[:10000]


def submit(urls: list[str], dry_run: bool = False) -> int:
    key_file = REPO_ROOT / f"{INDEXNOW_KEY}.txt"
    if not key_file.exists():
        print(f"IndexNow key file missing: {key_file}", file=sys.stderr)
        return 1

    payload = {
        "host": HOST,
        "key": INDEXNOW_KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
    if dry_run:
        print(f"[DRY-RUN] Would submit {len(urls)} URLs to {ENDPOINT}")
        print(json.dumps({"host": HOST, "keyLocation": KEY_LOCATION, "sample": urls[:10], "total": len(urls)}, indent=2))
        return 0

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "TheHGTech-IndexNow/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print(f"IndexNow submitted {len(urls)} URLs -> HTTP {resp.status}")
            return 0
    except urllib.error.HTTPError as exc:
        body = exc.read(500).decode("utf-8", errors="ignore")
        print(f"IndexNow HTTP {exc.code}: {body}", file=sys.stderr)
        return 0  # Non-blocking in CI
    except Exception as exc:
        print(f"IndexNow network warning (non-fatal): {exc}", file=sys.stderr)
        return 0


def main():
    ap = argparse.ArgumentParser(description="Ping IndexNow with updated TheHGTech URLs.")
    ap.add_argument("--all", action="store_true", help="Submit all URLs from sitemap.xml")
    ap.add_argument("--days", type=int, default=14, help="Submit URLs modified within N days (default: 14)")
    ap.add_argument("--dry-run", action="store_true", help="Preview payload without network call")
    args = ap.parse_args()

    urls = load_sitemap_urls(days=None if args.all else args.days)
    sys.exit(submit(urls, dry_run=args.dry_run))


if __name__ == "__main__":
    main()
