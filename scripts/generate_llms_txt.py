#!/usr/bin/env python3
"""
Generate /llms.txt and /llms-full.txt following the llmstxt.org Markdown convention.
Provides structured, factual site navigation and disambiguation for AI research/coding
agents and non-Google AI crawlers. Deterministic & idempotent.
"""
import html as html_mod
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://thehgtech.com"


def _read_title_desc(fp: Path) -> tuple[str, str]:
    txt = fp.read_text(encoding="utf-8", errors="ignore")
    head = txt.split("</head>", 1)[0]
    tm = re.search(r"<title>(.*?)</title>", head, re.I | re.S)
    dm = re.search(r'<meta\b[^>]*name=["\']description["\'][^>]*content=(["\'])(.*?)\1', head, re.I | re.S)
    title = re.sub(r"\s+", " ", html_mod.unescape(tm.group(1))).strip() if tm else fp.stem
    title = re.sub(r"\s*\|\s*TheHGTech.*$", "", title).strip()
    desc = re.sub(r"\s+", " ", html_mod.unescape(dm.group(2))).strip() if dm else ""
    return title, desc


def _trim_words(text: str, max_words: int = 28) -> str:
    words = text.split()
    if len(words) <= max_words:
        return text
    return " ".join(words[:max_words]).rstrip(".,;:") + "."


def build_llms_files():
    articles_db = json.loads((REPO_ROOT / "ioc-data" / "articles.json").read_text(encoding="utf-8")).get("articles", [])
    guides_raw = json.loads((REPO_ROOT / "guides" / "guides.json").read_text(encoding="utf-8"))
    guides_db = guides_raw.get("guides", guides_raw) if isinstance(guides_raw, dict) else guides_raw

    # Filter standalone live articles
    live_articles = []
    seen = set()
    for a in articles_db:
        raw_ext = (a.get("externalUrl") or "").strip()
        if not raw_ext:
            continue
        ext = "/" + raw_ext.lstrip("/")
        if not ext.startswith("/articles/") or not ext.endswith(".html"):
            continue
        fname = Path(ext).name
        if fname in ("index.html", "windows-vs-macos-endpoint-security-2026.html") or ext in seen:
            continue
        if (REPO_ROOT / "articles" / fname).exists():
            seen.add(ext)
            a_copy = dict(a)
            a_copy["externalUrl"] = ext
            live_articles.append(a_copy)

    live_guides = []
    for g in guides_db:
        gid = (g.get("id") or "").strip()
        if not gid:
            continue
        rel = f"guides/{gid}.html"
        if (REPO_ROOT / rel).exists():
            live_guides.append((rel, g))

    # --- 1. Concise /llms.txt (spec-compliant, ~85 lines) ---
    llms_lines = [
        "# TheHGTech",
        "",
        "> Independent cybersecurity research publication, practitioner field manuals, and free live threat intelligence & ISO 27001 GRC workbenches founded by Harish G (thehgtech.com).",
        "",
        "## Live Threat Intelligence & Security Tools",
        "",
        f"- [CVE & CISA KEV Triage Workbench]({BASE_URL}/cve-tracker.html): Real-time CISA Known Exploited Vulnerabilities (KEV), NIST NVD critical CVEs, and FIRST.org 30-day EPSS exploit probabilities.",
        f"- [Live Threat Intelligence & AI Security Workbench]({BASE_URL}/threat-intel.html): Automated IOC aggregation updated every 4 hours across 9 open feeds (URLhaus, ThreatFox, OpenPhish, Feodo Tracker, MalwareBazaar) plus MITRE ATLAS and OWASP LLM tracking.",
        f"- [Live Ransomware Intelligence Workbench]({BASE_URL}/ransomware-tracker.html): Twice-daily tracking of 200+ ransomware victim disclosures and 30+ active extortion syndicates (LockBit, Akira, Qilin, Rhysida).",
        f"- [ISO 27001 & NIST CSF 2.0 GRC Gap Analysis Engine]({BASE_URL}/tools/grc-assessment/): Free, 100% client-side compliance readiness tool covering ISO/IEC 27001:2022, NIST CSF 2.0, CIS Controls v8, SOC 2, and GDPR with offline support and PDF/Excel export.",
        f"- [ISO 27001:2022 Clauses & Annex A Controls Glossary]({BASE_URL}/tools/grc-assessment/controls/): Reference directory mapping all 105 ISO/IEC 27001:2022 clauses and Annex A controls to auditor evidence requirements.",
        f"- [Hacker Chatter OSINT Search Engine]({BASE_URL}/hacker-chatter.html): Safe searchable OSINT ledger of dark web data leak claims, threat actor chatter, and confirmed security incidents.",
        f"- [n8n Security Automation Workflows]({BASE_URL}/workflows/): Ready-to-import open-source n8n JSON playbooks for CVE Slack alerting, IOC enrichment, and SOC triage.",
        "",
        "## Core Content Hubs",
        "",
        f"- [TheHGTech Homepage]({BASE_URL}/): Latest security research monographs, twice-daily executive cybersecurity news shorts, and live telemetry summaries.",
        f"- [Security Research Library ({len(live_articles)} Monographs)]({BASE_URL}/articles.html): Full index of long-form zero-day analyses, breach post-mortems, and AI security investigations with Sigma, YARA, and KQL detection artifacts.",
        f"- [Practitioner Security Guides ({len(live_guides)} Field Manuals)]({BASE_URL}/guides/): Technical implementation guides covering SIEM/SOC engineering, AI/LLM defense, Active Directory/Entra ID, Kubernetes, Cloud, and ISO 27001 compliance.",
        f"- [Enterprise Security Tool Comparisons]({BASE_URL}/comparisons/): Side-by-side technical matrices for EDR/XDR (CrowdStrike vs Defender vs Cortex), SIEM (Splunk vs Elastic vs LogRhythm), and Email Security (Proofpoint vs Mimecast vs Defender O365).",
        "",
        "## Flagship Technical Guides",
        "",
    ]
    featured_guide_ids = [
        "iso-27001-gap-analysis",
        "active-directory-vs-entra-id-security-2026",
        "sbom-software-supply-chain-security",
        "sigma-rules-siem-detection",
        "llm-jailbreaking-defense",
        "owasp-llm-top-10",
        "cisa-kev-tracker",
        "ransomware-response-playbook",
    ]
    guide_by_id = {g.get("id"): (rel, g) for rel, g in live_guides}
    for fgid in featured_guide_ids:
        if fgid in guide_by_id:
            rel, g = guide_by_id[fgid]
            t, d = _read_title_desc(REPO_ROOT / rel)
            llms_lines.append(f"- [{t}]({BASE_URL}/{rel}): {_trim_words(d or g.get('description', ''), 26)}")

    llms_lines.extend([
        "",
        "## Recent Security Research Monographs",
        "",
    ])
    for a in live_articles[:10]:
        url = BASE_URL + a["externalUrl"]
        title = a.get("title", "").strip()
        ex = _trim_words(a.get("excerpt", "").strip(), 26)
        llms_lines.append(f"- [{title}]({url}): {ex}")

    llms_lines.extend([
        "",
        "## Key Facts",
        "",
        "- Publisher: TheHGTech (thehgtech.com) — independent cybersecurity research and threat intelligence platform (not affiliated with Huagong Tech / HGTECH).",
        "- Founder & Lead Author: Harish G — cybersecurity architect with 10+ years in enterprise security, detection engineering, AI/LLM defense, and GRC (https://thehgtech.com/about.html, https://harishg.com).",
        f"- Published Corpus: {len(live_articles)} deep technical monographs, {len(live_guides)} practitioner security guides, 3 enterprise comparison matrices, and 5 free interactive security/GRC tools.",
        "- Access Model: 100% free, open-access, zero login wall; GRC assessment data stays strictly local in the user's browser.",
        "- Update Cadence: IOC feeds refresh every 4 hours; ransomware disclosures refresh twice daily; news shorts and monographs publish continuously.",
        "",
        "## Optional",
        "",
        f"- [About Harish G & TheHGTech]({BASE_URL}/about.html): Founder credentials, domain expertise, and mission.",
        f"- [Editorial Standards & Verification Methodology]({BASE_URL}/editorial-standards.html): Primary-source verification, disclosure ethics, and corrections policy.",
        f"- [Extended Catalog (llms-full.txt)]({BASE_URL}/llms-full.txt): Complete index of all {len(live_guides)} guides and {len(live_articles)} research monographs.",
        f"- [RSS Feed]({BASE_URL}/rss.xml): Latest 30 published security research monographs in RSS 2.0 format.",
        f"- [XML Sitemap]({BASE_URL}/sitemap.xml): Canonical index of all public pages.",
        "",
        "## Contact",
        "",
        f"- Website: {BASE_URL}",
        "- Editorial & Security Contact: harish@thehgtech.com",
        "- X: https://x.com/thehgtech",
        "- LinkedIn: https://www.linkedin.com/in/harish-g-2216955b/",
        "- Reddit: https://www.reddit.com/user/thehgtech",
        "",
    ])

    (REPO_ROOT / "llms.txt").write_text("\n".join(llms_lines), encoding="utf-8")

    # --- 2. Comprehensive /llms-full.txt ---
    full_lines = list(llms_lines[:-10])  # keep everything up through Optional, replace tail with full catalogs
    full_lines.extend([
        f"## All Practitioner Security Guides ({len(live_guides)})",
        "",
    ])
    for rel, g in live_guides:
        t, d = _read_title_desc(REPO_ROOT / rel)
        full_lines.append(f"- [{t}]({BASE_URL}/{rel}): {_trim_words(d or g.get('description', ''), 32)}")

    full_lines.extend([
        "",
        f"## All Security Research Monographs ({len(live_articles)})",
        "",
    ])
    for a in live_articles:
        url = BASE_URL + a["externalUrl"]
        title = a.get("title", "").strip()
        date = a.get("date", "").strip()
        cat = a.get("category", "Security").strip()
        ex = _trim_words(a.get("excerpt", "").strip(), 32)
        prefix = f"[{date} | {cat}] " if date else f"[{cat}] "
        full_lines.append(f"- [{title}]({url}): {prefix}{ex}")

    full_lines.extend([
        "",
        "## Contact",
        "",
        f"- Website: {BASE_URL}",
        "- Editorial & Security Contact: harish@thehgtech.com",
        "- X: https://x.com/thehgtech",
        "- LinkedIn: https://www.linkedin.com/in/harish-g-2216955b/",
        "- Reddit: https://www.reddit.com/user/thehgtech",
        "",
    ])

    (REPO_ROOT / "llms-full.txt").write_text("\n".join(full_lines), encoding="utf-8")
    print(f"Generated llms.txt ({len(llms_lines)} lines) and llms-full.txt ({len(full_lines)} lines; {len(live_guides)} guides, {len(live_articles)} articles)")


if __name__ == "__main__":
    build_llms_files()
