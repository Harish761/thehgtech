#!/usr/bin/env python3
"""
Generate static progressive-enhancement HTML table snapshots inside the 3 live
intelligence workbenches so non-JS AI crawlers (PerplexityBot, OAI-SearchBot,
Claude-SearchBot) and initial Googlebot HTML fetches see real, fresh CVEs,
ransomware victim disclosures, and defanged IOCs instead of empty loading shells.

Client-side JS workbenches (cve-workbench.js, ransomware-workbench.js,
threat-workbench.js) replace tbody.innerHTML on load, so final interactive UI
and functionality remain 100% unchanged.
"""
import html as html_mod
import json
import re
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def defang(val: str) -> str:
    s = str(val or "").strip()
    s = s.replace("http://", "hxxp://").replace("https://", "hxxps://")
    s = s.replace(".", "[.]")
    return s


def _replace_marker_or_tbody(content: str, tbody_id: str, start_marker: str, end_marker: str, rows_html: str) -> tuple[str, bool]:
    block = f"{start_marker}\n{rows_html}\n                            {end_marker}"
    if start_marker in content and end_marker in content:
        new_content = re.sub(
            re.escape(start_marker) + r".*?" + re.escape(end_marker),
            lambda _: block,
            content,
            count=1,
            flags=re.S,
        )
        return new_content, new_content != content

    pat = rf'(<tbody\b[^>]*id=["\']{re.escape(tbody_id)}["\'][^>]*>)(.*?)(</tbody>)'
    new_content, n = re.subn(
        pat,
        lambda m: f"{m.group(1)}\n                            {block}\n                        {m.group(3)}",
        content,
        count=1,
        flags=re.I | re.S,
    )
    return new_content, n == 1 and new_content != content


def update_cve_snapshot() -> int:
    data_path = REPO_ROOT / "cve-data.json"
    html_path = REPO_ROOT / "cve-tracker.html"
    if not data_path.exists() or not html_path.exists():
        return 0
    data = json.loads(data_path.read_text(encoding="utf-8"))
    cves = data.get("cves", data) if isinstance(data, dict) else data

    # Prioritize CISA KEV first, then newest dateAdded, take top 15
    def sort_key(c):
        is_kev = 1 if (str(c.get("source", "")).upper() == "CISA" or c.get("cisaUrl") not in (None, "", "None")) else 0
        zd = 1 if c.get("isZeroDay") else 0
        dt = str(c.get("dateAdded") or "")
        return (-is_kev, -zd, dt)

    ranked = sorted(cves, key=lambda c: (0 if (str(c.get("source", "")).upper() == "CISA" or c.get("cisaUrl") not in (None, "", "None")) else 1, 0 if c.get("isZeroDay") else 1))
    # Within each bucket preserve recency by dateAdded descending
    ranked.sort(key=lambda c: str(c.get("dateAdded") or ""), reverse=True)
    ranked.sort(key=lambda c: (0 if (str(c.get("source", "")).upper() == "CISA" or c.get("cisaUrl") not in (None, "", "None")) else 1))
    top_cves = ranked[:15]

    rows = []
    for c in top_cves:
        cid = html_mod.escape(str(c.get("cveId") or ""))
        dt = html_mod.escape(str(c.get("dateAdded") or ""))
        vendor = str(c.get("vendor") or "").strip()
        product = str(c.get("product") or "").strip()
        target = f"{vendor} {product}".strip() if product and product.lower() != "unknown" else (vendor or "Multiple Vendors")
        desc = str(c.get("shortDescription") or c.get("description") or "").strip()
        if len(desc) > 155:
            desc = desc[:152].rsplit(" ", 1)[0] + "…"
        sev = html_mod.escape(str(c.get("severity") or "CRITICAL").upper())
        cvss = c.get("cvssScore")
        sev_label = f"{sev} (CVSS {cvss})" if cvss not in (None, "", "None") else sev
        is_kev = str(c.get("source", "")).upper() == "CISA" or c.get("cisaUrl") not in (None, "", "None")
        status_label = "CISA KEV · " + sev_label if is_kev else "NVD · " + sev_label
        epss_obj = c.get("epss")
        epss_str = "Unscored"
        if isinstance(epss_obj, dict) and epss_obj.get("score") is not None:
            try:
                epss_str = f"{float(epss_obj['score']) * 100:.1f}%"
            except Exception:
                pass
        rows.append(
            f'                            <tr class="wb-row" data-cve-id="{cid}">\n'
            f'                                <td class="wb-col-id"><strong>{cid}</strong><br><small>{dt}</small></td>\n'
            f'                                <td class="wb-col-target"><strong>{html_mod.escape(target)}</strong> — {html_mod.escape(desc)}</td>\n'
            f'                                <td class="wb-col-status">{html_mod.escape(status_label)}</td>\n'
            f'                                <td class="wb-col-epss">{html_mod.escape(epss_str)}</td>\n'
            f'                            </tr>'
        )

    orig = html_path.read_text(encoding="utf-8")
    updated, changed = _replace_marker_or_tbody(
        orig,
        "wbTableBody",
        "<!-- STATIC-CVE-SNAPSHOT-START -->",
        "<!-- STATIC-CVE-SNAPSHOT-END -->",
        "\n".join(rows),
    )
    if changed:
        html_path.write_text(updated, encoding="utf-8")
    return len(top_cves)


def update_ransomware_snapshot() -> int:
    data_path = REPO_ROOT / "ransomware-data.json"
    html_path = REPO_ROOT / "ransomware-tracker.html"
    if not data_path.exists() or not html_path.exists():
        return 0
    data = json.loads(data_path.read_text(encoding="utf-8"))
    victims = data.get("victims", []) if isinstance(data, dict) else []
    top_victims = victims[:15]

    rows = []
    for v in top_victims:
        dt = html_mod.escape(str(v.get("discovered_date") or str(v.get("discovered") or "")[:10]))
        vname = html_mod.escape(str(v.get("victim_name") or "Undisclosed"))
        group = html_mod.escape(str(v.get("group_name") or "Unknown"))
        sector = html_mod.escape(str(v.get("sector") or "Unclassified"))
        country = html_mod.escape(str(v.get("country") or v.get("country_code") or "Global"))
        source = html_mod.escape(str(v.get("source") or "ransomware.live"))
        rows.append(
            f'                            <tr>\n'
            f'                                <td>{dt}</td>\n'
            f'                                <td><strong>{vname}</strong></td>\n'
            f'                                <td>{group}</td>\n'
            f'                                <td>{sector}</td>\n'
            f'                                <td>{country}</td>\n'
            f'                                <td>{source}</td>\n'
            f'                            </tr>'
        )

    orig = html_path.read_text(encoding="utf-8")
    updated, changed = _replace_marker_or_tbody(
        orig,
        "rwLedgerBody",
        "<!-- STATIC-RANSOMWARE-SNAPSHOT-START -->",
        "<!-- STATIC-RANSOMWARE-SNAPSHOT-END -->",
        "\n".join(rows),
    )
    if changed:
        html_path.write_text(updated, encoding="utf-8")
    return len(top_victims)


def update_threat_intel_snapshot() -> int:
    html_path = REPO_ROOT / "threat-intel.html"
    ioc_dir = REPO_ROOT / "ioc-data"
    if not html_path.exists() or not ioc_dir.exists():
        return 0

    feed_specs = [
        ("threatfox.json", "ThreatFox", "Malware IOC"),
        ("urlhaus.json", "URLhaus", "Malicious URL"),
        ("feodo-tracker.json", "Feodo Tracker", "Botnet C2 IP"),
        ("malware-bazaar.json", "MalwareBazaar", "Malware Hash"),
        ("openphish.json", "OpenPhish", "Phishing URL"),
        ("cins-army.json", "CINS Army", "Malicious IP"),
    ]
    samples = []
    latest_date = ""
    for fname, source_name, default_ctx in feed_specs:
        fp = ioc_dir / fname
        if not fp.exists():
            continue
        try:
            d = json.loads(fp.read_text(encoding="utf-8"))
        except Exception:
            continue
        if isinstance(d, dict) and d.get("lastUpdated"):
            cand_dt = str(d["lastUpdated"])[:10]
            if re.match(r"^\d{4}-\d{2}-\d{2}$", cand_dt) and cand_dt > latest_date:
                latest_date = cand_dt
        items = d.get("indicators", d.get("iocs", d.get("data", []))) if isinstance(d, dict) else (d if isinstance(d, list) else [])
        for it in items[:2]:
            if not isinstance(it, dict):
                continue
            ind = it.get("indicator") or it.get("value") or it.get("url") or it.get("ip") or it.get("hash") or it.get("sha256")
            if not ind:
                continue
            itype = str(it.get("type") or it.get("ioc_type") or "IOC").upper()[:16]
            ctx = str(it.get("malware") or it.get("threat") or it.get("threat_type") or it.get("tags") or default_ctx)
            if isinstance(it.get("tags"), list) and it["tags"]:
                ctx = ", ".join(str(x) for x in it["tags"][:3])
            conf = str(it.get("confidence") or "High")
            samples.append((itype, defang(str(ind)[:88]), str(ctx)[:80], source_name, conf))

    if not samples:
        return 0

    rows = []
    for itype, ind_df, ctx, src, conf in samples[:12]:
        rows.append(
            f'                                    <tr>\n'
            f'                                        <td>{html_mod.escape(itype)}</td>\n'
            f'                                        <td><code>{html_mod.escape(ind_df)}</code></td>\n'
            f'                                        <td>{html_mod.escape(ctx)}</td>\n'
            f'                                        <td>{html_mod.escape(src)}</td>\n'
            f'                                        <td>{html_mod.escape(conf)}</td>\n'
            f'                                    </tr>'
        )

    orig = html_path.read_text(encoding="utf-8")
    updated, changed = _replace_marker_or_tbody(
        orig,
        "tiSocRecentBody",
        "<!-- STATIC-IOC-SNAPSHOT-START -->",
        "<!-- STATIC-IOC-SNAPSHOT-END -->",
        "\n".join(rows),
    )
    # Keep Article JSON-LD dateModified aligned with genuine feed sync date
    if latest_date:
        updated_dm = re.sub(
            r'("dateModified"\s*:\s*")\d{4}-\d{2}-\d{2}(")',
            rf'\g<1>{latest_date}\g<2>',
            updated,
            count=1,
        )
        if updated_dm != updated:
            updated = updated_dm
            changed = True

    if changed:
        html_path.write_text(updated, encoding="utf-8")
    return len(samples[:12])


def main():
    c_n = update_cve_snapshot()
    r_n = update_ransomware_snapshot()
    t_n = update_threat_intel_snapshot()
    print(f"Static snapshots updated: CVE={c_n} rows, Ransomware={r_n} rows, ThreatIntel={t_n} rows")


if __name__ == "__main__":
    main()
