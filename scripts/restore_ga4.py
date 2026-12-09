#!/usr/bin/env python3
"""Idempotently restore GA4 (G-XL6RCXZJE2) and Fullres (t.fullres.net) analytics across public pages."""
import re
from pathlib import Path

repo_root = Path(__file__).resolve().parent.parent

GA4_SNIPPET = """    <!-- Google Analytics 4 -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XL6RCXZJE2"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', 'G-XL6RCXZJE2');
    </script>
"""

FULLRES_SNIPPET = """    <!-- Fullres Analytics -->
    <script>
        (function () {
            var fullres = document.createElement('script');
            fullres.async = true;
            fullres.src = 'https://t.fullres.net/thehgtech.js?' + (new Date() - new Date() % 43200000);
            document.head.appendChild(fullres);
        })();
    </script>
"""

REDIRECT_STUBS = {
    "articles/windows-vs-macos-endpoint-security-2026.html",
    "articles/index.html",
    "guides/incident-response-plan.html",
    "guides.html",
    "comparisons.html",
}


def collect_standard_targets() -> list[Path]:
    targets = [
        repo_root / "index.html",
        repo_root / "articles.html",
        repo_root / "article-list.html",
        repo_root / "articles-list.html",
        repo_root / "cve-tracker.html",
        repo_root / "ransomware-tracker.html",
        repo_root / "threat-intel.html",
        repo_root / "hacker-chatter.html",
        repo_root / "about.html",
        repo_root / "editorial-standards.html",
        repo_root / "newsletter.html",
        repo_root / "community.html",
        repo_root / "privacy.html",
    ]
    for folder in ("articles", "guides", "comparisons", "workflows"):
        d = repo_root / folder
        if d.exists():
            for fp in sorted(d.glob("*.html")):
                rel = fp.relative_to(repo_root).as_posix()
                if rel not in REDIRECT_STUBS:
                    targets.append(fp)
    return targets


def main():
    ga4_added = 0
    fullres_added = 0
    for fpath in collect_standard_targets():
        if not fpath.exists():
            continue
        content = fpath.read_text(encoding="utf-8")
        if "</head>" not in content:
            continue
        # Skip redirect stubs
        head = content.split("</head>", 1)[0]
        if re.search(r'<meta\b[^>]*http-equiv=["\']refresh["\']', head, re.I):
            continue

        inject = ""
        if "G-XL6RCXZJE2" not in content:
            inject += GA4_SNIPPET
            ga4_added += 1
        if "fullres.net" not in content:
            inject += FULLRES_SNIPPET
            fullres_added += 1

        if inject:
            updated = content.replace("</head>", f"{inject}</head>", 1)
            fpath.write_text(updated, encoding="utf-8")

    print(f"Analytics restoration complete: GA4 injected in {ga4_added} files, Fullres injected in {fullres_added} files.")


if __name__ == "__main__":
    main()
