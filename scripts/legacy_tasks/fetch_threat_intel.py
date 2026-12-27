#!/usr/bin/env python3
"""
Enhanced Threat Intel Automation - Multi-Vendor Dashboard
---------------------------------------------------------
Pulls from 9 reputable security sources with per-vendor tracking:
  • OpenPhish (phishing URLs)
  • Malware Bazaar (malware samples, hashes, URLs - abuse.ch)
  • Spamhaus DROP (hijacked IP ranges)
  • CINS Army (malicious IPs)
  • Blocklist.de (SSH/brute force attackers)
  • URLhaus (malware distribution URLs - abuse.ch)
  • ThreatFox (multi-type IOCs - abuse.ch)
  • Feodo Tracker (botnet C2 IPs - abuse.ch)
  • SSL Blacklist (malicious SSL certificates - abuse.ch)

Features:
  • Unlimited IOCs per vendor (stored in GitHub Pages)
  • NEW tag for IOCs added in last hour
  • RECENT tag for IOCs 1-6 hours old
  • Hourly data updates, daily analytics
  • Overview tab with aggregated view
  • Complete abuse.ch family integration (5 feeds)
"""

import os
import sys
import json
import csv
import time
from datetime import datetime, timedelta, timezone
from urllib.parse import urlparse
import re

try:
    from ai_router import ai_router
    AI_AVAILABLE = True
except ImportError:
    print("Warning: ai_router not found. AI insights will be disabled.")
    AI_AVAILABLE = False

# ──────────────────────────────────────────────────────────────
# Config
# ──────────────────────────────────────────────────────────────
# GitHub Pages Configuration (CORS-friendly static file hosting)
GITHUB_REPO = 'Harish761/thehgtech'
GITHUB_PAGES_URL = 'https://thehgtech.com/ioc-data'  # Browser-facing previews on main branch

# Separated Storage Paths (Batch 4 / REM-10):
# - IOC_SOURCE_DIR holds the complete, uncapped 7-day rolling source datasets (excluded from Pages via _config.yml).
# - IOC_PREVIEW_DIR holds capped browser-facing preview datasets published on GitHub Pages.
IOC_SOURCE_DIR = 'data/ioc-source'
IOC_PREVIEW_DIR = 'ioc-data'
PREVIEW_MAX_IOCS = 1000

# Optional per-vendor preview caps (default: PREVIEW_MAX_IOCS = 1,000 for browser previews ONLY;
# full 7-day source datasets under data/ioc-source/ are NEVER capped).
IOC_DISPLAY_CAPS = {}


def vendor_slug(vendor_name):
    """Canonical filename slug for a threat-intel vendor."""
    return vendor_name.lower().replace(' ', '-').replace('.', '-')

IOC_EXPIRY_HOURS = 168  # 7 days retention
OUTPUT_FILE = 'threat-intel.js'
HISTORY_FILE = 'threat-intel-history.json'

# IST Timezone
IST = timezone(timedelta(hours=5, minutes=30))

# Threat Categories
CATEGORIES = ['Phishing', 'Malware', 'C2', 'Botnet']

# Enhanced Threat Intel Feeds (6 vendors - all RSS/public, no API keys)
VENDORS = {
    "OpenPhish": {
        "url": "https://openphish.com/feed.txt",
        "type": "text",
        "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
        "website": "https://openphish.com/",
        "updateFrequency": "Every 15 minutes"
    },
    "Malware Bazaar": {
        "url": "https://bazaar.abuse.ch/export/csv/recent/",
        "type": "csv",
        "description": "Recent malware samples with hashes and URLs. Tracks active malware distribution from abuse.ch community.",
        "website": "https://bazaar.abuse.ch/",
        "updateFrequency": "Real-time"
    },
    "Spamhaus DROP": {
        "url": "https://www.spamhaus.org/drop/drop.txt",
        "type": "text",
        "description": "Don't Route Or Peer - hijacked/leased IP ranges controlled by criminals. Industry-standard malicious IP blocklist.",
        "website": "https://www.spamhaus.org/",
        "updateFrequency": "Daily"
    },
    "CINS Army": {
        "url": "http://cinsscore.com/list/ci-badguys.txt",
        "type": "text",
        "description": "Malicious IPs from CINS Army threat intelligence. Fast-updating list of confirmed attackers.",
        "website": "http://cinsscore.com/",
        "updateFrequency": "Every 15 minutes"
    },
    "Blocklist.de": {
        "url": "https://lists.blocklist.de/lists/ssh.txt",
        "type": "text",
        "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
        "website": "https://www.blocklist.de/",
        "updateFrequency": "Hourly"
    },
    "URLhaus": {
        "url": "https://urlhaus.abuse.ch/downloads/csv_recent/",
        "type": "csv",
        "description": "Malware distribution URLs from URLhaus. Tracks active malware hosting sites and payload delivery infrastructure.",
        "website": "https://urlhaus.abuse.ch/",
        "updateFrequency": "Real-time"
    },
    "ThreatFox": {
        "url": "https://threatfox.abuse.ch/export/csv/recent/",
        "type": "csv",
        "description": "Multi-type IOC feed from ThreatFox. Includes IPs, domains, URLs, and hashes with malware family attribution.",
        "website": "https://threatfox.abuse.ch/",
        "updateFrequency": "Real-time"
    },
    "Feodo Tracker": {
        "url": "https://feodotracker.abuse.ch/downloads/ipblocklist.txt",
        "type": "text",
        "description": "Botnet C2 server IPs from Feodo Tracker. Tracks Dridex, Emotet, TrickBot, QakBot, and BazarLoader.",
        "website": "https://feodotracker.abuse.ch/",
        "updateFrequency": "Hourly"
    },
    "SSL Blacklist": {
        "url": "https://sslbl.abuse.ch/blacklist/sslblacklist.csv",
        "type": "csv",
        "description": "Malicious SSL certificates used by botnet C2 servers. Helps detect encrypted malware communications.",
        "website": "https://sslbl.abuse.ch/",
        "updateFrequency": "Daily"
    }
}

def get_ist_now():
    return datetime.now(IST)

def parse_flexible_timestamp(ts):
    """Safely parse various ISO, UTC, and custom timestamp formats into timezone-aware datetime"""
    if not ts or not isinstance(ts, str):
        return None
    cleaned = ts.strip()
    if cleaned.lower() in ('just now', 'now', 'today'):
        return datetime.now(timezone.utc)
    cleaned = cleaned.replace('Z', '+00:00')
    if cleaned.endswith(' UTC'):
        cleaned = cleaned[:-4].strip() + '+00:00'
    try:
        dt = datetime.fromisoformat(cleaned)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt
    except Exception:
        for fmt in ('%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M', '%Y-%m-%d'):
            try:
                dt = datetime.strptime(cleaned, fmt)
                return dt.replace(tzinfo=timezone.utc)
            except Exception:
                pass
    return None

# ──────────────────────────────────────────────────────────────
# IOC Fetching & Parsing
# ──────────────────────────────────────────────────────────────
class IOCList(list):
    """List of IOC indicators carrying feed health/staleness metadata"""
    def __init__(self, items=(), is_stale=False, feed_status='active'):
        super().__init__(items)
        self.is_stale = is_stale
        self.feed_status = feed_status

    def __copy__(self):
        return IOCList(self, is_stale=self.is_stale, feed_status=self.feed_status)

    def __getitem__(self, item):
        res = super().__getitem__(item)
        if isinstance(item, slice):
            return IOCList(res, is_stale=self.is_stale, feed_status=self.feed_status)
        return res

    def __add__(self, other):
        combined = super().__add__(other)
        is_stale = getattr(self, 'is_stale', False) or getattr(other, 'is_stale', False)
        feed_status = 'stale' if is_stale else 'active'
        return IOCList(combined, is_stale=is_stale, feed_status=feed_status)

    def __radd__(self, other):
        combined = list(other) + list(self)
        is_stale = getattr(self, 'is_stale', False) or getattr(other, 'is_stale', False)
        feed_status = 'stale' if is_stale else 'active'
        return IOCList(combined, is_stale=is_stale, feed_status=feed_status)

def fetch_vendor_iocs(vendor_name, config):
    """Fetch IOCs from a single vendor"""
    iocs = []
    now = get_ist_now()
    
    # Load previous IOC data for persistence (7-day retention)
    previous_iocs = load_previous_ioc_data(vendor_name)
    ioc_history = build_ioc_history(previous_iocs)
    print(f"  - Loaded {len(ioc_history)} previous IOCs for {vendor_name}")
    
    # Helper function to get correct addedAt timestamp
    def get_added_at(indicator):
        """Get first-seen timestamp from history, or current time if new"""
        return ioc_history.get(indicator, now.isoformat())
    
    print(f"  - Fetching {vendor_name}...")
    fetch_success = False
    try:
        if config["type"] == "text":
            import requests
            resp = requests.get(config["url"], timeout=15, headers={'User-Agent': 'TheHGTech-ThreatIntel/2.0'})
            resp.raise_for_status()
            lines = resp.text.strip().split('\n')
            
            # Skip header lines (comments, CSV headers, etc)
            clean_lines = [l.strip() for l in lines if l.strip() and not l.startswith('#') and not l.startswith('//')]
            # No cap - store all IOCs
            if vendor_name == "OpenPhish":
                for line in clean_lines:
                    if line.startswith('http'):
                        iocs.append(parse_phishing_url(line, now, config, vendor_name, ioc_history))
            
            elif vendor_name == "Spamhaus DROP":
                for line in clean_lines:
                    # Spamhaus DROP format: CIDR ; SBL number
                    if line and not line.startswith(';'):
                        parts = line.split(';')
                        if parts and '/' in parts[0]:  # CIDR notation
                            iocs.append(parse_spamhaus(parts[0].strip(), now, config, vendor_name, ioc_history))
            
            elif vendor_name == "CINS Army":
                for line in clean_lines:
                    if re.match(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$', line):
                        iocs.append(parse_cins_army(line, now, config, vendor_name, ioc_history))
            
            elif vendor_name == "Blocklist.de":
                for line in clean_lines:
                    if re.match(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$', line):
                        iocs.append(parse_blocklist(line, now, config, vendor_name, ioc_history))
            
            elif vendor_name == "Feodo Tracker":
                for line in clean_lines:
                    if re.match(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$', line):
                        iocs.append(parse_feodo_tracker(line, now, config, vendor_name, ioc_history))
        
        elif config["type"] == "csv":
            # Malware Bazaar CSV format
            import requests
            resp = requests.get(config["url"], timeout=15, headers={'User-Agent': 'TheHGTech-ThreatIntel/2.0'})
            resp.raise_for_status()
            lines = resp.text.strip().split('\n')
            # No cap - store all IOCs
            if vendor_name == "SSL Blacklist":
                # SSL Blacklist CSV format: Listingdate,SHA1,Listingreason
                for line in lines:
                    if line.startswith('#') or not line.strip() or line.startswith('Listingdate'):
                        continue
                    ioc = parse_ssl_blacklist(line, now, config, vendor_name, ioc_history)
                    if ioc:
                        iocs.append(ioc)
            
            elif vendor_name == "URLhaus":
                # URLhaus CSV format
                for line in lines[9:]:  # Skip header
                    if line.startswith('#') or not line.strip():
                        continue
                    ioc = parse_urlhaus_csv(line, now, config, vendor_name, ioc_history)
                    if ioc:
                        iocs.append(ioc)
                        
            elif vendor_name == "ThreatFox":
                # ThreatFox CSV format
                for line in lines[9:]:  # Skip header
                    if line.startswith('#') or not line.strip():
                        continue
                    ioc = parse_threatfox_csv(line, now, config, vendor_name, ioc_history)
                    if ioc:
                        iocs.append(ioc)
                        
            else:
                # Malware Bazaar and other CSV feeds
                for line in lines[9:]:  # Skip 9-line header
                    if line.startswith('#') or not line.strip():
                        continue
                    ioc = parse_malware_bazaar(line, now, config, vendor_name, ioc_history)
                    if ioc:
                        iocs.append(ioc)
        
        else:  # RSS type (if any remain)
            feed = feedparser.parse(config["url"])
            if getattr(feed, 'bozo', False) and not getattr(feed, 'entries', []):
                raise Exception(f"RSS feed parse error: {getattr(feed, 'bozo_exception', 'unknown')}")
            # No cap - store all IOCs
            for entry in feed.entries:
                ioc = extract_ioc_from_entry(entry, vendor_name, now, config)
                if ioc:
                    iocs.append(ioc)
        
        print(f"    ✓ Got {len(iocs)} IOCs from {vendor_name}")
        time.sleep(1)  # Rate limiting
        fetch_success = True
        
    # HG-THREAT-INTEL-V1: RESILIENCE | FALLBACK_TO_LKG_ON_FETCH_ERROR | 2026-10-18
    except Exception as e:
        print(f"    ✗ Failed {vendor_name}: {e}")
        fetch_success = False

    # Check whether the fetch outcome yielded usable fresh data
    valid_fresh_count = len(iocs)
    cutoff_utc = (now - timedelta(hours=IOC_EXPIRY_HOURS)).astimezone(timezone.utc)

    def is_usable_recent_indicator(item):
        ts = item.get('addedAt') or item.get('timestamp')
        if not ts:
            return False
        dt = parse_flexible_timestamp(ts)
        if not dt:
            return False
        return dt.astimezone(timezone.utc) > cutoff_utc

    has_usable_fresh_data = fetch_success and valid_fresh_count > 0 and any(is_usable_recent_indicator(i) for i in iocs)

    if not has_usable_fresh_data:
        is_stale = True
        feed_status = 'stale'
        if previous_iocs:
            print(f"    ↳ Upstream failure/outage for {vendor_name}; retaining Last-Known-Good data")
            # First attempt to prune expired indicators within the LKG data
            pruned_previous = prune_old_iocs(previous_iocs, retention_days=7)
            if pruned_previous:
                iocs = pruned_previous
                print(f"    ✓ Preserving {len(iocs)} unexpired Last-Known-Good IOCs for {vendor_name}")
            else:
                # All previous IOCs are > 7 days old, but upstream feed is down/unavailable.
                # Preserve Last-Known-Good IOCs to avoid zeroing out the dataset during an upstream outage.
                iocs = list(previous_iocs)
                print(f"    ⚠️ Warning: All {len(previous_iocs)} previous IOCs for {vendor_name} exceed 7 days; preserving Last-Known-Good data due to upstream outage")
        else:
            iocs = []
    else:
        is_stale = False
        feed_status = 'active'
        # Successful fetch with fresh data: apply standard 7-day retention pruning
        iocs = prune_old_iocs(iocs, retention_days=7)
        print(f"    ✓ Returning {len(iocs)} IOCs after 7-day retention pruning")
    # /HG-THREAT-INTEL-V1

    return IOCList(iocs, is_stale=is_stale, feed_status=feed_status)

# ──────────────────────────────────────────────────────────────
# Existing Parsing Functions
# ──────────────────────────────────────────────────────────────
# HG-THREAT-INTEL-V1: FIX | SANITIZE_PARSERS_AND_REMOVE_DEAD_CODE | 2026-10-18
def parse_phishing_url(url, now, config, vendor, ioc_history):
    """Parse phishing URL (OpenPhish)"""
    clean_url = url.strip(' "\'\t\r\n')
    return {
        'type': 'url',
        'indicator': defang_indicator(clean_url, 'url'),
        'description': 'Active phishing URL',
        'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': ['phishing', 'live'],
        'addedAt': ioc_history.get(clean_url, now.isoformat()),
        'campaign': detect_campaign(clean_url, 'phishing'),
        'confidence': 'High (Active Feed)'
    }

def parse_malware_bazaar(csv_line, now, config, vendor, ioc_history):
    """Parse Malware Bazaar CSV line with robust field sanitization"""
    try:
        reader = csv.reader([csv_line], skipinitialspace=True)
        parts = next(reader)
        if len(parts) < 9:
            return None
        
        # CSV format: first_seen_utc,sha256_hash,md5_hash,sha1_hash,reporter,file_name,file_type,mime_type,signature,...
        first_seen_src = parts[0].strip(' "\'\t\r\n')
        sha256 = parts[1].strip(' "\'\t\r\n')
        file_type = parts[6].strip(' "\'\t\r\n') if len(parts) > 6 else 'unknown'
        signature = parts[8].strip(' "\'\t\r\n') if len(parts) > 8 else 'Unknown malware'
        
        if not sha256 or len(sha256) < 32:
            return None
            
        campaign_name = signature if signature.lower() not in ('n/a', '', 'unknown', 'none', 'unknown malware') else 'Unassigned Malware'
        
        return {
            'type': 'hash',
            'indicator': sha256,  # Pristine SHA256 without quotes or spaces
            'description': f'{campaign_name} ({file_type})' if file_type != 'unknown' else campaign_name,
            'timestamp': first_seen_src or now.strftime('%Y-%m-%d %H:%M UTC'),
            'source': vendor,
            'sourceUrl': config['website'],
            'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
            'tags': ['malware', 'hash'] + ([file_type] if file_type not in ('unknown', 'none', '') else []),
            'addedAt': ioc_history.get(sha256, now.isoformat()),
            'campaign': campaign_name,
            'confidence': 'High (Community Verified)'
        }
    except Exception:
        return None

def parse_spamhaus(ip_range, now, config, vendor, ioc_history):
    """Parse Spamhaus DROP CIDR range"""
    clean_range = ip_range.strip(' "\'\t\r\n')
    return {
        'type': 'ip-range',
        'indicator': clean_range,
        'description': 'Hijacked/leased IP range (criminal control)',
        'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': ['hijacked', 'criminal-network'],
        'addedAt': ioc_history.get(clean_range, now.isoformat()),
        'campaign': 'Spamhaus DROP List',
        'confidence': 'High (Authoritative)'
    }

def parse_cins_army(ip, now, config, vendor, ioc_history):
    """Parse CINS Army malicious IP"""
    clean_ip = ip.strip(' "\'\t\r\n')
    return {
        'type': 'ip',
        'indicator': defang_indicator(clean_ip, 'ip'),
        'description': 'Confirmed malicious IP',
        'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': ['malicious-ip', 'attacker'],
        'addedAt': ioc_history.get(clean_ip, now.isoformat()),
        'campaign': 'CINS Threat List',
        'confidence': 'High'
    }

def parse_blocklist(ip, now, config, vendor, ioc_history):
    """Parse Blocklist.de IP"""
    clean_ip = ip.strip(' "\'\t\r\n')
    return {
        'type': 'ip',
        'indicator': defang_indicator(clean_ip, 'ip'),
        'description': 'SSH brute-force attacker',
        'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': ['ssh', 'brute-force'],
        'addedAt': ioc_history.get(clean_ip, now.isoformat()),
        'campaign': 'SSH Attacks',
        'confidence': 'Medium (Automated Report)'
    }

def parse_feodo_tracker(ip, now, config, vendor, ioc_history):
    """Parse Feodo Tracker botnet C2 IP"""
    clean_ip = ip.strip(' "\'\t\r\n')
    return {
        'type': 'ip',
        'indicator': defang_indicator(clean_ip, 'ip'),
        'description': 'Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)',
        'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': ['botnet', 'c2', 'banking-trojan'],
        'addedAt': ioc_history.get(clean_ip, now.isoformat()),
        'campaign': 'Banking Malware C2',
        'confidence': 'High (Active C2)'
    }

def parse_ssl_blacklist(csv_line, now, config, vendor, ioc_history):
    """Parse SSL Blacklist CSV line"""
    try:
        reader = csv.reader([csv_line], skipinitialspace=True)
        parts = next(reader)
        if len(parts) < 3:
            return None
        
        listing_date = parts[0].strip(' "\'\t\r\n')
        sha1_fingerprint = parts[1].strip(' "\'\t\r\n')
        reason = parts[2].strip(' "\'\t\r\n') if len(parts) > 2 else 'Malicious SSL certificate'
        
        if not sha1_fingerprint or len(sha1_fingerprint) < 30:
            return None
            
        return {
            'type': 'ssl-cert',
            'indicator': sha1_fingerprint,
            'description': f'Malicious SSL certificate - {reason}',
            'timestamp': listing_date or now.strftime('%Y-%m-%d %H:%M UTC'),
            'source': vendor,
            'sourceUrl': config['website'],
            'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
            'tags': ['ssl', 'certificate', 'c2'],
            'addedAt': ioc_history.get(sha1_fingerprint, now.isoformat()),
            'campaign': reason.split()[0].strip(' "\'\t\r\n') if reason else 'SSL C2 Infrastructure',
            'confidence': 'High'
        }
    except Exception:
        return None

def parse_urlhaus_csv(csv_line, now, config, vendor, ioc_history):
    """Parse URLhaus CSV line"""
    try:
        reader = csv.reader([csv_line], skipinitialspace=True)
        parts = next(reader)
        if len(parts) < 6:
            return None
            
        dateadded = parts[1].strip(' "\'\t\r\n') if len(parts) > 1 else ''
        url = parts[2].strip(' "\'\t\r\n')
        if not url.startswith('http'):
            return None
            
        threat = parts[5].strip(' "\'\t\r\n') if len(parts) > 5 else 'malware_download'
        tags_raw = parts[6].strip(' "\'\t\r\n') if len(parts) > 6 else ''
        tags = [t.strip(' "\'\t\r\n') for t in tags_raw.split(',') if t.strip(' "\'\t\r\n') and t.strip().lower() != 'none']
        
        return {
            'type': 'url',
            'indicator': defang_indicator(url, 'url'),
            'description': f'Malicious URL - {threat}',
            'timestamp': dateadded or now.strftime('%Y-%m-%d %H:%M UTC'),
            'source': vendor,
            'sourceUrl': config['website'],
            'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
            'tags': ['malware', 'url'] + [t for t in tags if t],
            'addedAt': ioc_history.get(url, now.isoformat()),
            'campaign': threat if threat.lower() not in ('none', 'unknown') else 'Malware Delivery',
            'confidence': 'High'
        }
    except Exception:
        return None

def parse_threatfox_csv(csv_line, now, config, vendor, ioc_history):
    """Parse ThreatFox CSV line"""
    try:
        reader = csv.reader([csv_line], skipinitialspace=True)
        parts = next(reader)
        if len(parts) < 5:
            return None
            
        first_seen_utc = parts[0].strip(' "\'\t\r\n')
        ioc_value = parts[2].strip(' "\'\t\r\n')
        ioc_type_raw = parts[3].strip(' "\'\t\r\n')
        threat_type = parts[4].strip(' "\'\t\r\n')
        malware = parts[5].strip(' "\'\t\r\n') if len(parts) > 5 else 'Unknown'
        malware_printable = parts[7].strip(' "\'\t\r\n') if len(parts) > 7 and parts[7].strip(' "\'\t\r\n') else malware
        confidence_level = parts[9].strip(' "\'\t\r\n') if len(parts) > 9 else '100'
        tags_raw = parts[11].strip(' "\'\t\r\n') if len(parts) > 11 else ''
        tags = [t.strip(' "\'\t\r\n') for t in tags_raw.split(',') if t.strip(' "\'\t\r\n') and t.strip().lower() != 'none']
        
        type_map = {
            'url': 'url',
            'domain': 'domain',
            'ip:port': 'ip',
            'md5_hash': 'hash',
            'sha256_hash': 'hash'
        }
        ioc_type = type_map.get(ioc_type_raw, 'url')
        
        if ':' in ioc_value and ioc_type == 'ip':
            ioc_value = ioc_value.split(':')[0]
            
        clean_campaign = malware_printable if malware_printable.lower() not in ('unknown', 'none', '') else detect_campaign(ioc_value, threat_type)
        
        return {
            'type': ioc_type,
            'indicator': defang_indicator(ioc_value, ioc_type),
            'description': f"{clean_campaign} ({threat_type})" if threat_type else clean_campaign,
            'timestamp': first_seen_utc or now.strftime('%Y-%m-%d %H:%M UTC'),
            'source': vendor,
            'sourceUrl': config['website'],
            'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
            'tags': generate_tags(ioc_type, clean_campaign + ' ' + threat_type, vendor) + [t for t in tags if t not in ('live', 'malware', 'url')],
            'addedAt': ioc_history.get(ioc_value, now.isoformat()),
            'campaign': clean_campaign,
            'confidence': f"{confidence_level}%" if confidence_level else "High"
        }
    except Exception:
        return None

def parse_threatfox(item, now, config, vendor, ioc_history=None):
    """Parse ThreatFox JSON entry"""
    if not item:
        return None
    
    ioc_value = item.get('ioc', '').strip(' "\'\t\r\n')
    ioc_type_raw = item.get('ioc_type', 'url').strip(' "\'\t\r\n')
    
    type_map = {
        'url': 'url',
        'domain': 'domain',
        'ip:port': 'ip',
        'md5_hash': 'hash',
        'sha256_hash': 'hash'
    }
    ioc_type = type_map.get(ioc_type_raw, 'url')
    
    malware = item.get('malware', 'Unknown').strip(' "\'\t\r\n')
    threat_type = item.get('threat_type', '').strip(' "\'\t\r\n')
    
    if ':' in ioc_value and ioc_type == 'ip':
        ioc_value = ioc_value.split(':')[0]
    
    added_time = ioc_history.get(ioc_value, now.isoformat()) if ioc_history else now.isoformat()
    clean_campaign = malware if malware.lower() != 'unknown' else detect_campaign(ioc_value, threat_type)
    
    return {
        'type': ioc_type,
        'indicator': defang_indicator(ioc_value, ioc_type),
        'description': f"{clean_campaign} - {threat_type}" if threat_type else clean_campaign,
        'timestamp': item.get('first_seen_utc') or now.strftime('%Y-%m-%d %H:%M UTC'),
        'source': vendor,
        'sourceUrl': config['website'],
        'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
        'tags': generate_tags(ioc_type, clean_campaign + ' ' + threat_type, vendor),
        'addedAt': added_time,
        'campaign': clean_campaign,
        'confidence': f"{item.get('confidence_level', '100')}%"
    }

def extract_ioc_from_entry(entry, feed_name, now, config, ioc_history=None):
    """Extract IOC from RSS entry"""
    title = entry.get('title', '').strip()
    link = entry.get('link', '')
    desc = entry.get('description', '') or entry.get('summary', '')
    
    all_text = title + ' ' + desc
    
    url_match = re.search(r'https?://[^\s<>"\']+', all_text)
    if url_match:
        indicator = url_match.group(0).rstrip('.,;:)').strip(' "\'\t\r\n')
        clean_desc = clean_html(desc)[:150] if desc else "Malicious URL"
        added_time = ioc_history.get(indicator, now.isoformat()) if ioc_history else now.isoformat()
        
        return {
            'type': 'url',
            'indicator': defang_indicator(indicator, 'url'),
            'description': clean_desc,
            'timestamp': now.strftime('%Y-%m-%d %H:%M UTC'),
            'source': feed_name,
            'sourceUrl': link or config['website'],
            'analysisTime': now.strftime('%Y-%m-%d %H:%M IST'),
            'tags': generate_tags('url', clean_desc, feed_name),
            'addedAt': added_time,
            'campaign': detect_campaign(indicator, clean_desc),
            'confidence': 'High'
        }
    return None
# /HG-THREAT-INTEL-V1

# ──────────────────────────────────────────────────────────────
# IOC Persistence Functions (7-Day Retention)
# ──────────────────────────────────────────────────────────────

# HG-THREAT-INTEL-V1: FIX | VENDOR_SLUG_NORMALIZATION | 2026-10-18
def load_previous_ioc_data(vendor_name, source_dir=None, preview_dir=None):
    """Load previous IOC data for 7-day persistence tracking.
    Prefers full uncapped source datasets in data/ioc-source/ before falling back to ioc-data/."""
    src_dir = source_dir or IOC_SOURCE_DIR
    prv_dir = preview_dir or IOC_PREVIEW_DIR
    slug = vendor_slug(vendor_name)
    hyphen_name = vendor_name.lower().replace(' ', '-')
    candidates = [
        os.path.join(src_dir, f"{slug}.json"),
        os.path.join(src_dir, f"{hyphen_name}.json"),
        os.path.join(prv_dir, f"{slug}.json"),
        os.path.join(prv_dir, f"{hyphen_name}.json"),
        f"{slug}.json",
        f"{hyphen_name}.json",
    ]
    seen = set()
    for filename in candidates:
        if filename in seen:
            continue
        seen.add(filename)
        if os.path.exists(filename):
            try:
                with open(filename, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    iocs = data.get('iocs', [])
                    if iocs:
                        return iocs
            except (json.JSONDecodeError, IOError) as e:
                print(f"Warning: Could not load previous data for {vendor_name} from {filename}: {e}")
    return []
# /HG-THREAT-INTEL-V1

def build_ioc_history(previous_iocs):
    """Build lookup of indicator → first_seen timestamp for persistence"""
    history = {}
    for ioc in previous_iocs:
        if 'indicator' in ioc and 'addedAt' in ioc:
            history[ioc['indicator']] = ioc['addedAt']
    return history

def prune_old_iocs(iocs, retention_days=7):
    """Remove IOCs older than retention period (default 7 days)"""
    cutoff = datetime.now(timezone.utc) - timedelta(days=retention_days)
    pruned = []
    for ioc in iocs:
        # Default to keeping the IOC
        keep = True
        
        try:
            added_at = ioc.get('addedAt', '')
            if added_at and added_at != '':
                ioc_date = parse_flexible_timestamp(added_at)
                if ioc_date and ioc_date.astimezone(timezone.utc) <= cutoff:
                    keep = False
        except (ValueError, AttributeError, TypeError) as e:
            # If parsing fails, keep the IOC (better safe than sorry)
            keep = True
        
        if keep:
            pruned.append(ioc)
    
    removed_count = len(iocs) - len(pruned)
    if removed_count > 0:
        print(f"  Pruned {removed_count} IOCs older than {retention_days} days")
    
    if hasattr(iocs, 'is_stale'):
        return IOCList(pruned, is_stale=iocs.is_stale, feed_status=getattr(iocs, 'feed_status', 'active'))
    return pruned

# ──────────────────────────────────────────────────────────────
# Helper Functions
# ──────────────────────────────────────────────────────────────
# HG-THREAT-INTEL-V1: FIX | REFINED_HELPERS_AND_CAMPAIGN_DETECTION | 2026-10-18
def format_timestamp(dt):
    """Format timestamp in UTC ISO format"""
    if not dt:
        return datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    try:
        return dt.astimezone(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    except Exception:
        return datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')

def defang_indicator(indicator, ioc_type):
    """Defang IOC to prevent accidental clicks while preserving indicator integrity"""
    if not indicator:
        return ''
    clean = str(indicator).strip(' "\'\t\r\n')
    if ioc_type == 'url':
        return clean.replace('http://', 'hxxp://').replace('https://', 'hxxps://').replace('.', '[.]')
    elif ioc_type in ('ip', 'domain'):
        return clean.replace('.', '[.]')
    return clean

def refang_indicator(indicator, ioc_type=None):
    """Refang IOC for external analysis (VirusTotal, AbuseIPDB, URLhaus)"""
    if not indicator:
        return ''
    clean = str(indicator).strip(' "\'\t\r\n')
    return clean.replace('hxxps://', 'https://').replace('hxxp://', 'http://').replace('[.]', '.')

def clean_html(text):
    """Remove HTML tags from text"""
    if not text:
        return ''
    return re.sub(r'<[^>]+>', '', str(text)).strip(' "\'\t\r\n')

def generate_tags(ioc_type, description, source):
    """Generate relevant tags for IOC, omitting literal 'None' and generic noise"""
    tags = []
    desc_lower = str(description).lower()
    
    if ioc_type in ['url', 'domain']:
        if 'phish' in desc_lower:
            tags.append('phishing')
        if 'malware' in desc_lower or 'trojan' in desc_lower:
            tags.append('malware')
    elif ioc_type == 'ip':
        if 'c2' in desc_lower or 'command' in desc_lower:
            tags.append('c2')
        if 'bot' in desc_lower:
            tags.append('botnet')
    elif ioc_type == 'hash':
        tags.append('malware')
        tags.append('hash')
    
    tags.append('verified')
    return tags[:4]

def detect_campaign(indicator, description):
    """Detect campaign/malware family using word-boundary matching to prevent false positives"""
    text = (str(indicator) + ' ' + str(description)).lower()
    
    # Filter out MIME types and generic text artifacts
    if any(m in text for m in ('text/plain', 'application/octet-stream', 'text/html', 'application/x-dosexec')) or text.strip() in ('n/a', 'none', 'unknown'):
        return 'Unassigned Malware'
    
    # Known malware families with word boundary checking
    malware_families = [
        'emotet', 'trickbot', 'qakbot', 'cobalt strike', 'dridex',
        'icedid', 'hancitor', 'ursnif', 'formbook', 'agenttesla',
        'remcos', 'njrat', 'asyncrat', 'redline', 'vidar', 'raccoon',
        'mirai', 'gafgyt', 'mozi', 'nanocore', 'quasar', 'lumma'
    ]
    
    for family in malware_families:
        if re.search(r'\b' + re.escape(family) + r'\b', text):
            return family.title()
    
    # Generic categorization
    if 'phish' in text:
        if 'booking' in text:
            return 'Booking.com Phishing'
        elif 'bank' in text or 'paypal' in text:
            return 'Financial Phishing'
        return 'Generic Phishing'
    elif 'botnet' in text or 'c2' in text:
        return 'Botnet C2'
    elif 'ssh' in text:
        return 'SSH Attacks'
    elif 'ssl' in text or 'cert' in text:
        return 'SSL C2 Infrastructure'
    
    return 'General Threat'
# /HG-THREAT-INTEL-V1

# ──────────────────────────────────────────────────────────────
# File Management
# ──────────────────────────────────────────────────────────────
def load_existing():
    """Load existing threat-intel.js data"""
    if not os.path.exists(OUTPUT_FILE):
        return None
    try:
        with open(OUTPUT_FILE, 'r') as f:
            content = f.read()
            # Extract JSON from JS file (end-anchored greedy match avoids truncating on '};' inside URLs)
            match = re.search(r'window\.threatIntelData\s*=\s*(\{.*\});\s*$', content, re.DOTALL)
            if match:
                return json.loads(match.group(1))
    except Exception as e:
        print(f"Error loading existing data: {e}")
    return None

def load_history():
    """Load historical data"""
    if not os.path.exists(HISTORY_FILE):
        return {}
    try:
        with open(HISTORY_FILE, 'r') as f:
            return json.load(f)
    except:
        return {}

def save_history(data):
    """Save historical data"""
    with open(HISTORY_FILE, 'w') as f:
        json.dump(data, f, indent=2)

def save_daily_snapshot(all_vendors_data, snapshot_metrics):
    """Save daily snapshot for 7-day trend tracking"""
    history = load_history()
    
    # Initialize dailySnapshots if not exists
    if 'dailySnapshots' not in history:
        history['dailySnapshots'] = []
    
    today = get_ist_now().strftime('%Y-%m-%d')
    
    # Check if today's snapshot already exists
    existing_dates = [s['date'] for s in history['dailySnapshots']]
    if today in existing_dates:
        print(f"  ✓ Daily snapshot for {today} already exists")
        return history
    
    # Count total IOCs and new IOCs
    total_iocs = sum(v['stats']['total'] for v in all_vendors_data.values())
    new_iocs = sum(v['stats']['newInLastHour'] for v in all_vendors_data.values())
    
    # Get campaign counts
    all_iocs = []
    for vendor_data in all_vendors_data.values():
        all_iocs.extend(vendor_data.get('iocs', []))
    
    campaigns = detect_campaigns(all_iocs)
    campaign_counts = {name: data['count'] for name, data in campaigns.items()}
    
    # Create vendor stats
    vendor_stats = {}
    for vendor_name, vendor_data in all_vendors_data.items():
        vendor_stats[vendor_name] = {
            'total': vendor_data['stats']['total'],
            'new': vendor_data['stats']['newInLastHour']
        }
    
    # Create snapshot
    snapshot = {
        'date': today,
        'timestamp': get_ist_now().isoformat(),
        'metrics': {
            'totalIOCs': total_iocs,
            'newIOCs': new_iocs,
            'topAttackVector': snapshot_metrics.get('topAttackVector', 'N/A'),
            'mostTargetedRegion': snapshot_metrics.get('mostTargetedRegion', 'Global'),
            'campaignCounts': campaign_counts,
            'vendorStats': vendor_stats
        }
    }
    
    history['dailySnapshots'].append(snapshot)
    print(f"  ✓ Saved daily snapshot for {today}")
    
    return history

def maintain_rolling_window(history):
    """Keep only last 7 days of snapshots"""
    if 'dailySnapshots' not in history:
        return history
    
    # Sort by date descending
    history['dailySnapshots'].sort(key=lambda x: x['date'], reverse=True)
    
    # Keep only last 7 days
    history['dailySnapshots'] = history['dailySnapshots'][:7]
    
    print(f"  ✓ Maintaining {len(history['dailySnapshots'])}-day rolling window")
    return history

def generate_history_js(history):
    """Generate JavaScript file with historical data"""
    js_content = f"""// Threat Intelligence Historical Data
// Auto-generated by fetch_threat_intel.py
// Stores rolling 7-day window of threat metrics
// Updated: {get_ist_now().isoformat()} IST

const threatIntelHistory = {json.dumps(history, indent=4)};
"""
    
    with open('threat-intel-history.js', 'w') as f:
        f.write(js_content)
    
    print(f"  ✓ Generated threat-intel-history.js with {len(history.get('dailySnapshots', []))} snapshots")

# ──────────────────────────────────────────────────────────────
# AI-Powered Insights
# ──────────────────────────────────────────────────────────────
def call_ai_router(prompt, model=None):
    """Call AI Router with error handling"""
    if not AI_AVAILABLE:
        return None
    
    try:
        return ai_router.generate_content(
            prompt=prompt,
            task_type="threat_intel",
            max_tokens=1000,
            temperature=0.7
        )
    except Exception as e:
        print(f"  ⚠ AI Router error: {e}")
        return None

def generate_daily_ai_summary(vendors_data, snapshot_metrics):
    """Generate daily AI summary using Gemini"""
    if not AI_AVAILABLE:
        return None
    
    # Count total and new IOCs
    total_iocs = sum(v['stats']['total'] for v in vendors_data.values())
    new_iocs = sum(v['stats']['newInLastHour'] for v in vendors_data.values())
    
    # Get top campaigns
    all_iocs = []
    for vendor_data in vendors_data.values():
        all_iocs.extend(vendor_data.get('iocs', []))
    campaigns = detect_campaigns(all_iocs)
    top_campaigns = sorted(campaigns.items(), key=lambda x: x[1]['count'], reverse=True)[:5]
    campaign_str = ", ".join([f"{name} ({data['count']} IOCs)" for name, data in top_campaigns])
    
    # Calculate analytics metrics
    # IOC Type Distribution
    type_counts = {}
    severity_counts = {'Critical': 0, 'High': 0, 'Medium': 0, 'Low': 0}
    attack_vectors = {'Phishing': 0, 'Malware': 0, 'Network': 0, 'C2/Botnet': 0}
    
    for ioc in all_iocs:
        ioc_type = ioc.get('type', 'unknown')
        type_counts[ioc_type] = type_counts.get(ioc_type, 0) + 1
        
        # Severity based on source
        source = ioc.get('source', '')
        if 'Malware Bazaar' in source:
            severity_counts['Critical'] += 1
        elif source in ['Spamhaus DROP', 'CINS Army', 'Blocklist.de']:
            severity_counts['High'] += 1
        elif source == 'OpenPhish':
            severity_counts['Medium'] += 1
        else:
            severity_counts['Low'] += 1
        
        # Attack vectors
        if ioc_type == 'url':
            attack_vectors['Phishing'] += 1
        elif ioc_type == 'hash':
            attack_vectors['Malware'] += 1
        elif ioc_type in ['ip', 'cidr']:
            attack_vectors['Network'] += 1
    
    # Calculate threat velocity (IOCs per hour)
    threat_velocity = round(total_iocs / 24, 1)
    
    # Calculate data freshness (% from last 24h)
    now = get_ist_now()
    last_24h = now - timedelta(hours=24)
    fresh_count = 0
    for ioc in all_iocs:
        try:
            added = datetime.fromisoformat(ioc['addedAt'].replace('Z', '+00:00'))
            if added >= last_24h:
                fresh_count += 1
        except:
            pass
    data_freshness = round((fresh_count / max(total_iocs, 1)) * 100, 1)
    
    # Format analytics for prompt
    type_dist = ", ".join([f"{t}: {c}" for t, c in sorted(type_counts.items(), key=lambda x: x[1], reverse=True)])
    severity_dist = ", ".join([f"{s}: {c}" for s, c in severity_counts.items() if c > 0])
    vector_dist = ", ".join([f"{v}: {c}" for v, c in sorted(attack_vectors.items(), key=lambda x: x[1], reverse=True) if c > 0])
    
    prompt = f"""Analyze today's threat intelligence data and provide a concise, professional summary (3-4 sentences).

**Comprehensive Analytics:**
- Total IOCs: {total_iocs} ({new_iocs} new in last hour)
- Threat Velocity: {threat_velocity} IOCs/hour
- Data Freshness: {data_freshness}% from last 24h
- Critical Threats: {severity_counts['Critical']}

**IOC Type Distribution:** {type_dist}
**Threat Severity:** {severity_dist}
**Attack Vectors:** {vector_dist}
**Top Campaigns:** {campaign_str or 'None detected'}
**Primary Attack Vector:** {snapshot_metrics.get('topAttackVector', 'N/A')}

Focus on: Key trends, notable threats, severity distribution, and actionable insights. Be specific and technical."""
    
# HG-THREAT-INTEL-V1: FIX | SAFELY_ROUTE_AI_CALLS | 2026-10-18
    summary = call_ai_router(prompt)
    if summary:
        return {
            'date': get_ist_now().strftime('%Y-%m-%d'),
            'summary': summary.strip(),
            'keyFindings': [
                f"{new_iocs} new IOCs detected (Velocity: {threat_velocity}/hr)",
                f"Top vector: {snapshot_metrics.get('topAttackVector', 'N/A')}",
                f"Active campaigns: {len(campaigns)}",
                f"Critical threats: {severity_counts['Critical']}",
                f"Data freshness: {data_freshness}%"
            ],
            'generatedAt': get_ist_now().isoformat()
        }
    return None

def generate_weekly_ai_analysis(history):
    """Generate weekly AI analysis using AI Router"""
    if not AI_AVAILABLE:
        return None
    
    snapshots = history.get('dailySnapshots', [])
    if len(snapshots) < 2:
        return None
    
    # Sort by date
    snapshots.sort(key=lambda x: x['date'])
    
    # Prepare summary of 7 days
    summary_lines = []
    for snap in snapshots:
        metrics = snap['metrics']
        summary_lines.append(f"- {snap['date']}: {metrics['totalIOCs']} total, {metrics['newIOCs']} new, vector: {metrics['topAttackVector']}")
    
    snapshots_summary = "\n".join(summary_lines)
    
    prompt = f"""Analyze the past {len(snapshots)} days of threat intelligence data and provide a comprehensive analysis.

7-Day Data:
{snapshots_summary}

Provide a JSON response with:
1. "trends": Array of 2-3 key trends observed
2. "anomalies": Array of unusual patterns detected
3. "recommendations": Array of 2-3 actionable security recommendations

Be specific, technical, and focus on cybersecurity implications."""
    
    response = call_ai_router(prompt)
# /HG-THREAT-INTEL-V1
    if response:
        try:
            # Try to parse JSON response
            analysis = json.loads(response)
            return {
                'weekStart': snapshots[0]['date'],
                'weekEnd': snapshots[-1]['date'],
                'trends': analysis.get('trends', []),
                'anomalies': analysis.get('anomalies', []),
                'recommendations': analysis.get('recommendations', []),
                'generatedAt': get_ist_now().isoformat()
            }
        except json.JSONDecodeError:
            # Fallback if not JSON
            return {
                'weekStart': snapshots[0]['date'],
                'weekEnd': snapshots[-1]['date'],
                'summary': response.strip(),
                'generatedAt': get_ist_now().isoformat()
            }
    return None

def should_run_daily_ai(history):
    """Check if daily AI should run (once per day)"""
    today = get_ist_now().strftime('%Y-%m-%d')
    ai_insights = history.get('aiInsights', {})
    daily_summary = ai_insights.get('dailySummary', {})
    
    # Run if no summary exists or if it's from a different day
    return daily_summary.get('date') != today

def should_run_weekly_ai(history):
    """Check if weekly AI should run (Monday 12 AM IST)"""
    now = get_ist_now()
    
    # Check if it's Monday
    if now.weekday() != 0:  # 0 = Monday
        return False
    
    # Check if it's within first hour of Monday
    if now.hour != 0:
        return False
    
    ai_insights = history.get('aiInsights', {})
    weekly_summary = ai_insights.get('weeklySummary', {})
    
    # Run if no weekly summary or if it's from a different week
    if not weekly_summary:
        return True
    
    last_generated = weekly_summary.get('generatedAt', '')
    if not last_generated:
        return True
    
    # Check if last generated was more than 6 days ago
    try:
        last_gen_date = datetime.fromisoformat(last_generated)
        days_since = (now - last_gen_date).days
        return days_since >= 6
    except:
        return True

def smart_filter_iocs(iocs, vendor_name, max_count=PREVIEW_MAX_IOCS):
    """
    Intelligently filter IOCs to most critical subset for browser-facing previews.
    Priority: Recent threats + High-profile targets + Active status.
    Never modifies the caller's list or source records.

    Returns: (filtered_iocs, total_count, displayed_count)
    """
    if len(iocs) <= max_count:
        return list(iocs), len(iocs), len(iocs)

    # High-profile keywords for phishing/malware targets
    HIGH_PROFILE = [
        'paypal', 'amazon', 'microsoft', 'apple', 'google',
        'bank', 'chase', 'wellsfargo', 'citibank', 'bofa',
        'facebook', 'instagram', 'netflix', 'adobe', 'dropbox',
        'linkedin', 'twitter', 'coinbase', 'binance', 'metamask'
    ]

    scored_iocs = []
    now_utc = datetime.now(timezone.utc)

    for idx, ioc in enumerate(iocs):
        score = 0
        indicator = str(ioc.get('indicator', '')).lower()
        added_at = ioc.get('addedAt', '') or ioc.get('timestamp', '')
        sort_ts = 0.0

        # Recency score (0-100 points)
        if added_at:
            dt = parse_flexible_timestamp(added_at)
            if dt:
                dt_utc = dt.astimezone(timezone.utc)
                sort_ts = dt_utc.timestamp()
                hours_old = (now_utc - dt_utc).total_seconds() / 3600.0
                if hours_old < 24:
                    score += 100  # Last 24 hours - highest priority
                elif hours_old < 168:  # 7 days
                    score += 50
                elif hours_old < 720:  # 30 days
                    score += 25

        # High-profile target score (0-100 points)
        if any(keyword in indicator for keyword in HIGH_PROFILE):
            score += 100

        # Active status bonus
        if ioc.get('status') == 'active':
            score += 25

        scored_iocs.append((score, sort_ts, -idx, ioc))

    # Sort deterministically by priority score, then recency (newest first), then original order
    scored_iocs.sort(reverse=True, key=lambda x: (x[0], x[1], x[2]))
    filtered = [ioc for _, _, _, ioc in scored_iocs[:max_count]]

    return filtered, len(iocs), len(filtered)


def _compute_stale_metadata(iocs, vendor_data=None):
    """Determine isStale and feedStatus from fetch outcome and indicator ages."""
    vendor_data = vendor_data or {}
    fetch_is_stale = vendor_data.get('isStale', getattr(iocs, 'is_stale', False))
    feed_status = vendor_data.get(
        'feedStatus',
        getattr(iocs, 'feed_status', 'stale' if fetch_is_stale else 'active'),
    )

    all_expired = False
    if iocs and not fetch_is_stale:
        cutoff_utc = (get_ist_now() - timedelta(hours=IOC_EXPIRY_HOURS)).astimezone(timezone.utc)
        try:
            dated_iocs = [ioc for ioc in iocs if ioc.get('addedAt') or ioc.get('timestamp')]
            if dated_iocs:
                all_expired = all(
                    (
                        parse_flexible_timestamp(ioc.get('addedAt') or ioc.get('timestamp'))
                        or datetime.min.replace(tzinfo=timezone.utc)
                    ).astimezone(timezone.utc)
                    <= cutoff_utc
                    for ioc in dated_iocs
                )
        except Exception:
            all_expired = False

    is_stale = bool(fetch_is_stale or all_expired)
    if is_stale:
        feed_status = 'stale'
    return is_stale, feed_status


def _atomic_write_json(filepath, payload, compact=False):
    """Atomically write JSON payload to filepath via temp file + os.replace."""
    parent = os.path.dirname(filepath)
    if parent:
        os.makedirs(parent, exist_ok=True)
    tmp_path = f"{filepath}.tmp.{os.getpid()}"
    try:
        with open(tmp_path, 'w', encoding='utf-8') as f:
            if compact:
                json.dump(payload, f, ensure_ascii=False, separators=(',', ':'))
            else:
                json.dump(payload, f, indent=2, ensure_ascii=False)
        os.replace(tmp_path, filepath)
    finally:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass


def save_vendor_source_files(vendors_data, source_dir=IOC_SOURCE_DIR):
    """Persist complete, uncapped 7-day rolling IOC source datasets to data/ioc-source/."""
    os.makedirs(source_dir, exist_ok=True)
    saved_files = []

    for vendor_name, vendor_data in vendors_data.items():
        filename = f"{vendor_slug(vendor_name)}.json"
        filepath = os.path.join(source_dir, filename)
        iocs = vendor_data.get('iocs', [])

        # Safety guard: Never replace a populated source dataset with an empty dataset on upstream failure
        if not iocs:
            previous_disk_iocs = load_previous_ioc_data(vendor_name, source_dir=source_dir)
            if previous_disk_iocs:
                print(f"    ⚠️ Warning: Refusing to overwrite populated source {filepath} ({len(previous_disk_iocs)} IOCs) with empty dataset")
                saved_files.append(filepath)
                continue

        is_stale, feed_status = _compute_stale_metadata(iocs, vendor_data)
        total_count = len(iocs)

        source_payload = {
            'vendor': vendor_name,
            'lastUpdated': get_ist_now().isoformat(),
            'totalCount': total_count,
            'displayedCount': total_count,
            'isCapped': False,
            'cappingStrategy': None,
            'isStale': is_stale,
            'feedStatus': feed_status,
            'iocs': list(iocs),
        }

        try:
            _atomic_write_json(filepath, source_payload, compact=False)
            print(f"    ✓ Saved full source {filepath} ({total_count:,} IOCs)")
            saved_files.append(filepath)
        except Exception as e:
            print(f"    ✗ Failed to save source {filepath}: {e}")

    return saved_files


def generate_vendor_preview_files(
    source_dir=IOC_SOURCE_DIR,
    preview_dir=IOC_PREVIEW_DIR,
    max_preview=PREVIEW_MAX_IOCS,
    vendors_filter=None,
):
    """Generate capped browser-facing preview JSON files under ioc-data/ from data/ioc-source/.
    Never modifies or truncates source files."""
    os.makedirs(preview_dir, exist_ok=True)
    saved_files = []
    target_vendors = list(vendors_filter) if vendors_filter is not None else list(VENDORS.keys())

    for vendor_name in target_vendors:
        filename = f"{vendor_slug(vendor_name)}.json"
        source_path = os.path.join(source_dir, filename)
        preview_path = os.path.join(preview_dir, filename)

        if not os.path.exists(source_path):
            print(f"    ⚠️ Skipping preview for {vendor_name}: source file missing ({source_path})")
            continue

        try:
            with open(source_path, 'r', encoding='utf-8') as f:
                source_data = json.load(f)
        except Exception as e:
            print(f"    ✗ Failed reading source {source_path}: {e}")
            continue

        full_iocs = source_data.get('iocs', [])
        if not full_iocs:
            if os.path.exists(preview_path):
                try:
                    with open(preview_path, 'r', encoding='utf-8') as pf:
                        existing_prev = json.load(pf).get('iocs', [])
                    if existing_prev:
                        print(f"    ⚠️ Warning: Refusing to overwrite populated preview {preview_path} ({len(existing_prev)} IOCs) with empty dataset")
                        saved_files.append(preview_path)
                        continue
                except Exception:
                    pass

        cap = IOC_DISPLAY_CAPS.get(vendor_name, max_preview)
        if cap and len(full_iocs) > cap:
            preview_iocs, total_count, displayed_count = smart_filter_iocs(full_iocs, vendor_name, cap)
            print(f"    ✂️  {vendor_name} preview: {total_count:,} source → {displayed_count:,} browser preview")
        else:
            preview_iocs = list(full_iocs)
            total_count = displayed_count = len(full_iocs)

        is_capped = total_count > displayed_count
        preview_payload = {
            'vendor': source_data.get('vendor', vendor_name),
            'lastUpdated': source_data.get('lastUpdated', get_ist_now().isoformat()),
            'totalCount': total_count,
            'displayedCount': displayed_count,
            'isCapped': is_capped,
            'cappingStrategy': 'Recent threats + High-profile targets' if is_capped else None,
            'isStale': bool(source_data.get('isStale', False)),
            'feedStatus': source_data.get('feedStatus', 'stale' if source_data.get('isStale') else 'active'),
            'iocs': preview_iocs,
        }

        try:
            _atomic_write_json(preview_path, preview_payload, compact=True)
            size_kb = os.path.getsize(preview_path) / 1024.0
            print(f"    ✓ Saved browser preview {preview_path} ({displayed_count:,}/{total_count:,} IOCs, {size_kb:.1f} KB)")
            saved_files.append(preview_path)
        except Exception as e:
            print(f"    ✗ Failed to save preview {preview_path}: {e}")

    return saved_files


def save_vendor_json_files(
    vendors_data,
    source_dir=IOC_SOURCE_DIR,
    preview_dir=IOC_PREVIEW_DIR,
    max_preview=PREVIEW_MAX_IOCS,
    generate_previews=True,
):
    """Save full uncapped 7-day source files to data/ioc-source/ and (optionally) capped browser previews to ioc-data/."""
    source_files = save_vendor_source_files(vendors_data, source_dir=source_dir)
    if generate_previews:
        generate_vendor_preview_files(
            source_dir=source_dir,
            preview_dir=preview_dir,
            max_preview=max_preview,
            vendors_filter=list(vendors_data.keys()),
        )
    return source_files

# HG-THREAT-INTEL-V1: PERF | PRECOMPUTE_SERVER_SIDE_METRICS | 2026-10-18
def generate_js(data):
    """Generate lightweight JavaScript file with server-side aggregated metrics and top 100 recent IOCs"""
    now = get_ist_now()
    now_utc = datetime.now(timezone.utc)
    
    # Collect all retained IOCs across vendors for server-side aggregation
    all_iocs = []
    for vendor_data in data['vendors'].values():
        all_iocs.extend(vendor_data.get('iocs', []))
    
    # Pre-calculate IOC type distribution
    type_counts = {'url': 0, 'ip': 0, 'hash': 0, 'domain': 0, 'ssl-cert': 0, 'ip-range': 0}
    for ioc in all_iocs:
        ioc_type = ioc.get('type', 'unknown')
        type_counts[ioc_type] = type_counts.get(ioc_type, 0) + 1
    
    # Pre-calculate clean top malware families
    campaigns = detect_campaigns(all_iocs)
    top_malware = []
    ignored_campaign_names = {
        'unknown', 'unknown malware', 'n/a', 'none', 'generic phishing', 
        'malware_download', 'cins threat list', 'spamhaus drop list', 
        'ssh attacks', 'banking malware c2', 'ssl c2 infrastructure', 
        'text/plain', 'general threat', 'unassigned malware'
    }
    for camp_name, camp_data in sorted(campaigns.items(), key=lambda x: x[1]['count'], reverse=True):
        clean_name = str(camp_name).strip(' "\'\t\r\n')
        if clean_name and clean_name.lower() not in ignored_campaign_names:
            top_malware.append({
                'name': clean_name,
                'count': camp_data['count'],
                'types': camp_data.get('types', [])
            })
            if len(top_malware) >= 15:
                break
    
    # Sort all IOCs by recency and take the top 100 for the immediate live investigation table
    if all_iocs:
        all_iocs.sort(key=lambda x: x.get('addedAt', ''), reverse=True)
        overview_100 = all_iocs[:100]
    else:
        overview_100 = data.get('overview', [])

    existing_stats = data.get('stats', {})
    computed_stats = {
        'totalIOCs': len(all_iocs) if all_iocs else existing_stats.get('totalIOCs', 0),
        'byType': type_counts if all_iocs else existing_stats.get('byType', type_counts),
        'byVendor': {v: len(vd.get('iocs', [])) for v, vd in data['vendors'].items()} if all_iocs else existing_stats.get('byVendor', {}),
        'topMalware': top_malware if all_iocs else existing_stats.get('topMalware', []),
        'recentIOCs': overview_100[:20],
        'lastUpdated': data['lastUpdated'],
        'lastUpdatedFormatted': data['lastUpdatedFormatted'],
        'lastUpdatedUtc': now_utc.strftime('%Y-%m-%d %H:%M UTC')
    }

    # Assemble comprehensive lightweight payload (< 50 KB)
    lightweight_data = {
        'lastUpdated': data['lastUpdated'],
        'lastUpdatedFormatted': data['lastUpdatedFormatted'],
        'lastUpdatedUtc': now_utc.strftime('%Y-%m-%d %H:%M UTC'),
        'comparisonPeriod': data.get('comparisonPeriod', ''),
        'stats': computed_stats,
        'vendors': {},
        'overview': overview_100,
        'dailySummary': data.get('dailySummary', {}),
        'snapshotMetrics': data.get('snapshotMetrics', {})
    }
    
    for vendor_name, vendor_data in data['vendors'].items():
        lightweight_data['vendors'][vendor_name] = {
            'description': vendor_data['description'],
            'website': vendor_data['website'],
            'updateFrequency': vendor_data['updateFrequency'],
            'iocCount': vendor_data.get('stats', {}).get('total', len(vendor_data.get('iocs', []))),
            'iocDataUrl': vendor_data.get('iocDataUrl'),
            'isStale': vendor_data.get('isStale', False),
            'feedStatus': vendor_data.get('feedStatus', 'active'),
            'stats': vendor_data.get('stats', {}),
            'types': vendor_data.get('types', []),
            'sampleIndicators': vendor_data.get('sampleIndicators', [])
        }
    
    js_content = f"""// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: {now.isoformat()} IST ({now_utc.strftime('%Y-%m-%d %H:%M UTC')})
// Sources: {', '.join(data['vendors'].keys())}
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {json.dumps(lightweight_data, indent=4)};
"""
    return js_content
# /HG-THREAT-INTEL-V1

# ──────────────────────────────────────────────────────────────
# Data Processing
# ──────────────────────────────────────────────────────────────
def remove_expired_iocs(iocs):
    """Remove IOCs older than 7 days"""
    now = get_ist_now()
    cutoff = now - timedelta(hours=IOC_EXPIRY_HOURS)
    
    filtered = []
    for ioc in iocs:
        try:
            added = datetime.fromisoformat(ioc['addedAt'].replace('Z', '+00:00'))
            if added > cutoff:
                filtered.append(ioc)
        except:
            pass
    
    return filtered

def deduplicate_iocs(iocs):
    """Remove duplicate IOCs, keeping newest"""
    seen = {}
    for ioc in iocs:
        indicator = ioc.get('indicator', '')
        if indicator not in seen:
            seen[indicator] = ioc
        else:
            # Keep newer one
            existing_time = seen[indicator].get('addedAt', '')
            new_time = ioc.get('addedAt', '')
            if new_time > existing_time:
                seen[indicator] = ioc
    
    result = list(seen.values())
    if hasattr(iocs, 'is_stale'):
        return IOCList(result, is_stale=iocs.is_stale, feed_status=getattr(iocs, 'feed_status', 'active'))
    return result

def categorize_iocs(iocs):
    """Categorize IOCs by type"""
    cats = {cat: 0 for cat in CATEGORIES}
    sectors = {'Finance': 0, 'Tech': 0, 'Government': 0, 'General': 0}
    
    for ioc in iocs:
        tags = ioc.get('tags', [])
        desc = ioc.get('description', '').lower()
        indicator = ioc.get('indicator', '').lower()
        
        # Categorize
        if 'phishing' in tags or 'phish' in desc:
            cats['Phishing'] += 1
        elif 'malware' in tags or 'trojan' in desc or 'ransomware' in desc:
            cats['Malware'] += 1
        elif 'c2' in tags or 'command' in desc:
            cats['C2'] += 1
        elif 'botnet' in tags or 'bot' in desc:
            cats['Botnet'] += 1
        
        # Sectors
        if any(x in desc or x in indicator for x in ['bank', 'paypal', 'visa', 'mastercard', 'finance']):
            sectors['Finance'] += 1
        elif any(x in desc or x in indicator for x in ['.gov', 'government', 'federal']):
            sectors['Government'] += 1
        elif any(x in desc or x in indicator for x in ['cloud', 'aws', 'azure', 'microsoft', 'google', 'tech']):
            sectors['Tech'] += 1
        else:
            sectors['General'] += 1
    
    return cats, sectors

def detect_campaigns(iocs):
    """Detect and group IOCs by campaign"""
    campaigns = {}
    for ioc in iocs:
        campaign = ioc.get('campaign', 'Unknown')
        if campaign not in campaigns:
            campaigns[campaign] = {
                'name': campaign,
                'count': 0,
                'types': set(),
                'indicators': []
            }
        campaigns[campaign]['count'] += 1
        campaigns[campaign]['types'].add(ioc.get('type', 'unknown'))
        if len(campaigns[campaign]['indicators']) < 3:
            campaigns[campaign]['indicators'].append(ioc.get('indicator', ''))
    
    # Convert sets to lists
    for camp in campaigns.values():
        camp['types'] = list(camp['types'])
    
    return campaigns

def calculate_trends(current, previous):
    """Calculate trends compared to previous period"""
    trends = []
    for cat in CATEGORIES:
        cur = current.get(cat, 0)
        prev = previous.get(cat, cur)
        
        if prev > 0:
            pct = int(((cur - prev) / prev) * 100)
        else:
            pct = 100 if cur > 0 else 0
        
        if pct > 10:
            trend = 'up'
        elif pct < -10:
            trend = 'down'
        else:
            trend = 'stable'
        
        trends.append({
            'category': cat,
            'count': cur,
            'trend': trend,
            'percentage': pct
        })
    
    return sorted(trends, key=lambda x: x['count'], reverse=True)

def generate_snapshot_metrics(all_vendors_data, history):
    """
    Generate real-time snapshot metrics for homepage dashboard
    Returns: dict with top attack vector, most targeted region, fastest rising threat, hourly count
    """
    # Combine all IOCs for analysis
    all_iocs = []
    for vendor_data in all_vendors_data.values():
        all_iocs.extend(vendor_data.get('iocs', []))
    
    # Filter IOCs from last hour only
    now = get_ist_now()
    one_hour_ago = now - timedelta(hours=1)
    recent_iocs = []
    
    for ioc in all_iocs:
        try:
            added = datetime.fromisoformat(ioc['addedAt'].replace('Z', '+00:00'))
            if added >= one_hour_ago:
                recent_iocs.append(ioc)
        except:
            pass
    
    # 1. Top Attack Vector (most common IOC type in last hour)
    type_counts = {}
    for ioc in recent_iocs:
        ioc_type = ioc.get('type', 'unknown')
        type_counts[ioc_type] = type_counts.get(ioc_type, 0) + 1
    
    top_vector = 'N/A'
    if type_counts:
        top_type = max(type_counts.items(), key=lambda x: x[1])
        type_map = {
            'url': 'Malicious URLs',
            'ip': 'Malicious IPs',
            'domain': 'Malicious Domains',
            'hash': 'Malware Hashes',
            'cve': 'CVE Exploits'
        }
        top_vector = type_map.get(top_type[0], top_type[0].upper())
    
    # 2. Most Targeted Region (simple geo-analysis from campaigns/descriptions)
    region_keywords = {
        'North America': ['us', 'usa', 'united states', 'canada', 'american'],
        'Europe': ['eu', 'europe', 'european', 'uk', 'germany', 'france'],
        'Asia': ['asia', 'china', 'japan', 'korea', 'india', 'singapore'],
        'Global': ['global', 'worldwide', 'international']
    }
    
    region_counts = {region: 0 for region in region_keywords.keys()}
    
    for ioc in all_iocs:
        text = (ioc.get('description', '') + ' ' + ioc.get('campaign', '')).lower()
        for region, keywords in region_keywords.items():
            if any(kw in text for kw in keywords):
                region_counts[region] += 1
    
    most_targeted = 'Global'
    if sum(region_counts.values()) > 0:
        most_targeted = max(region_counts.items(), key=lambda x: x[1])[0]
    
    # 3. Fastest Rising Threat (campaign with highest growth rate)
    campaigns = detect_campaigns(all_iocs)
    prev_campaigns = history.get('previous_hour_campaigns', {})
    
    fastest_rising = 'N/A'
    max_growth = 0
    
    for campaign_name, campaign_data in campaigns.items():
        current_count = campaign_data['count']
        prev_count = prev_campaigns.get(campaign_name, 0)
        growth = current_count - prev_count
        
        if growth > max_growth:
            max_growth = growth
            fastest_rising = campaign_name
    
    # Update history with current campaigns
    hist = load_history()
    hist['previous_hour_campaigns'] = {name: data['count'] for name, data in campaigns.items()}
    save_history(hist)
    
    # 4. Total Attacks This Hour
    total_attacks = len(recent_iocs)
    
    return {
        'topAttackVector': top_vector,
        'mostTargetedRegion': most_targeted,
        'fastestRisingThreat': fastest_rising if fastest_rising != 'N/A' else 'No significant changes',
        'totalAttacksThisHour': total_attacks,
        'lastCalculated': now.strftime('%Y-%m-%d %H:%M IST')
    }

def generate_daily_summary(all_vendors_data, history):
    """Generate daily analytics (calculated at midnight)"""
    # Combine all IOCs for analysis
    all_iocs = []
    for vendor_data in all_vendors_data.values():
        all_iocs.extend(vendor_data.get('iocs', []))
    
    prev = history.get('previous_day', {})
    cats, secs = categorize_iocs(all_iocs)
    top = calculate_trends(cats, prev.get('categories', {}))
    campaigns = detect_campaigns(all_iocs)
    
    # Count unique sources
    sources = set(i.get('source', '') for i in all_iocs)
    
    # Critical alerts
    critical = cats.get('Malware', 0) + cats.get('C2', 0)
    
    # Active campaigns
    active_campaigns = [c for c in campaigns.values() if c['count'] >= 2]
    
    summary = {
        'stats': {
            'totalIndicators': len(all_iocs),
            'activeSources': len(sources),
            'criticalAlerts': critical,
            'activeCampaigns': len(active_campaigns)
        },
        'topThreats': top,
        'targetedSectors': [
            {'name': k, 'percentage': int((v/max(len(all_iocs), 1))*100)} 
            for k, v in sorted(secs.items(), key=lambda x: x[1], reverse=True) if v > 0
        ][:5],
        'campaigns': [
            {
                'name': c['name'],
                'count': c['count'],
                'types': c['types'],
                'sampleIndicators': c['indicators']
            }
            for c in sorted(active_campaigns, key=lambda x: x['count'], reverse=True)[:10]
        ]
    }
    
    # Update history
    hist = load_history()
    hist['previous_day'] = {
        'date': get_ist_now().strftime('%Y-%m-%d'),
        'categories': cats
    }
    save_history(hist)
    
    return summary

# ──────────────────────────────────────────────────────────────
# Static HTML Snapshot Generation (for SEO)
# ──────────────────────────────────────────────────────────────

def generate_html_snapshot(threat_data, snapshot_file='ti-snapshot.html'):
    """
    Generate static HTML snapshot for search engine indexing.
    This allows Google to see actual threat intelligence data while
    enforcing noindex to prevent indexing of automated raw snapshots.
    """
    html = []
    html.append('<!DOCTYPE html>')
    html.append('<html lang="en">')
    html.append('<head>')
    html.append('    <meta charset="UTF-8">')
    html.append('    <meta name="viewport" content="width=device-width, initial-scale=1.0">')
    html.append('    <title>Threat Intelligence Snapshot | TheHGTech</title>')
    html.append('    <meta name="robots" content="noindex, follow">')
    html.append('</head>')
    html.append('<body>')
    html.append('<!-- Static Threat Intelligence Snapshot for SEO -->')
    html.append('<div id="ti-static-snapshot" style="display: block;">')
    
    # Header
    last_updated = threat_data.get('lastUpdatedFormatted', 'Recently')
    html.append(f'<div style="margin-bottom: 2rem; padding: 1.5rem; background: rgba(255, 255, 255, 0.03); border-radius: 12px;">')
    html.append(f'<p style="color: var(--text-muted); margin: 0;"><strong>Last Updated:</strong> {last_updated}</p>')
    html.append(f'<p style="color: var(--text-muted); margin: 0.5rem 0 0 0;">Showing recent indicators of compromise from 6 security vendors</p>')
    html.append('</div>')
    
    # Vendors
    vendors = threat_data.get('vendors', {})
    for vendor_name, vendor_data in vendors.items():
        iocs = vendor_data.get('iocs', [])
        if not iocs:
            continue
            
        html.append(f'<div style="margin-bottom: 2rem; padding: 1.5rem; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 12px;">')
        html.append(f'<h3 style="color: var(--accent-cyan); margin: 0 0 1rem 0; font-size: 1.2rem;">{vendor_name}</h3>')
        html.append(f'<p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">{vendor_data.get("description", "")}</p>')
        
        # Show top 10 IOCs per vendor
        html.append('<ul style="list-style: none; padding: 0; margin: 0;">')
        for ioc in iocs[:10]:
            indicator = ioc.get('indicator', 'N/A')
            ioc_type = ioc.get('type', 'unknown')
            timestamp = ioc.get('timestamp', '')
            tags = ioc.get('tags', [])
            
            # Format tags
            tag_html = ''
            if 'NEW' in tags or 'new' in tags:
                tag_html = '<span style="background: rgba(255, 76, 76, 0.2); color: #ff4c4c; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; margin-left: 0.5rem;">NEW</span>'
            elif 'RECENT' in tags or 'recent' in tags:
                tag_html = '<span style="background: rgba(255, 165, 0, 0.2); color: #ffa500; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; margin-left: 0.5rem;">RECENT</span>'
            
            html.append(f'<li style="padding: 0.75rem; margin-bottom: 0.5rem; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 8px;">')
            html.append(f'<div style="display: flex; justify-content: space-between; align-items: center;">')
            html.append(f'<div>')
            html.append(f'<code style="color: var(--accent-cyan); font-size: 0.9rem;">{indicator}</code>{tag_html}')
            html.append(f'<div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;">Type: {ioc_type} | {timestamp}</div>')
            html.append(f'</div>')
            html.append(f'</div>')
            html.append('</li>')
        
        if len(iocs) > 10:
            html.append(f'<p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 1rem; text-align: center;">...and {len(iocs) - 10} more indicators</p>')
        
        html.append('</ul>')
        html.append('</div>')
    
    html.append('</div>')
    html.append('<!-- End Static Snapshot -->')
    html.append('</body>')
    html.append('</html>')
    
    snapshot_html = '\n'.join(html)
    
    # Save to file
    try:
        with open(snapshot_file, 'w', encoding='utf-8') as f:
            f.write(snapshot_html)
        print(f"✓ Generated HTML snapshot: {snapshot_file}")
    except Exception as e:
        print(f"✗ Error generating HTML snapshot: {e}")
    
    return snapshot_html

# ──────────────────────────────────────────────────────────────
# Runners
# ──────────────────────────────────────────────────────────────
def run_hourly(generate_previews=True):
    """Hourly update - fetch fresh IOCs from all vendors"""
    print(f"\n[{get_ist_now().isoformat()}] Hourly Multi-Vendor Update")
    print("="*60)
    
    existing = load_existing() or {}
    vendors_data = {}
    
    # Fetch from each vendor
    for vendor_name, config in VENDORS.items():
        # HG-THREAT-INTEL-V1: LKG | PERSIST_FROM_IOC_DATA_STORAGE | 2026-10-18
        previous_iocs = load_previous_ioc_data(vendor_name)
        if not previous_iocs:
            existing_vendor = existing.get('vendors', {}).get(vendor_name, {})
            previous_iocs = existing_vendor.get('iocs', [])
        current_iocs = remove_expired_iocs(previous_iocs)
        
        # Fetch new IOCs
        new_iocs = fetch_vendor_iocs(vendor_name, config)
        
        # Combine and deduplicate (NO CAP - store unlimited IOCs!)
        all_iocs = deduplicate_iocs(new_iocs + current_iocs)
        if not all_iocs and previous_iocs:
            print(f"  ⚠️ Preserving {len(previous_iocs)} previous IOCs for {vendor_name} (outage fallback)")
            all_iocs = list(previous_iocs)
        # /HG-THREAT-INTEL-V1
        
        # Determine stale feed status from fetch outcome AND indicator ages
        fetch_is_stale = getattr(new_iocs, 'is_stale', False)
        feed_status = getattr(new_iocs, 'feed_status', 'stale' if fetch_is_stale else 'active')

        all_expired = False
        if all_iocs and not fetch_is_stale:
            cutoff_utc = (get_ist_now() - timedelta(hours=IOC_EXPIRY_HOURS)).astimezone(timezone.utc)
            try:
                all_expired = all(
                    (parse_flexible_timestamp(ioc.get('addedAt') or ioc.get('timestamp')) or datetime.min.replace(tzinfo=timezone.utc)).astimezone(timezone.utc) <= cutoff_utc
                    for ioc in all_iocs
                    if ioc.get('addedAt') or ioc.get('timestamp')
                )
            except Exception:
                all_expired = False

        is_stale = fetch_is_stale or all_expired
        if is_stale:
            feed_status = 'stale'

        # Store vendor data
        vendors_data[vendor_name] = {
            'description': config['description'],
            'website': config['website'],
            'updateFrequency': config['updateFrequency'],
            'iocs': IOCList(all_iocs, is_stale=is_stale, feed_status=feed_status),
            'isStale': is_stale,
            'feedStatus': feed_status,
            'stats': {
                'total': len(all_iocs),
                'newInLastHour': len([i for i in all_iocs if is_new(i['addedAt'])]),
                'lastUpdate': format_timestamp(get_ist_now()),
                'isStale': is_stale,
                'feedStatus': feed_status
            },
            'types': list(set(ioc.get('type', 'unknown') for ioc in all_iocs)),
            'sampleIndicators': [ioc['indicator'] for ioc in all_iocs[:5]],
            # GitHub Pages URL for lazy loading
            'iocDataUrl': f"{GITHUB_PAGES_URL}/{vendor_name.lower().replace(' ', '-').replace('.', '-')}.json"
        }
    
    # Save full 7-day source files to data/ioc-source/ (and browser previews to ioc-data/ unless deferred)
    print("\nSaving vendor IOC datasets:")
    saved_files = save_vendor_json_files(vendors_data, generate_previews=generate_previews)
    print(f"  ✓ Saved {len(saved_files)} vendor source datasets")
    
    # Generate overview (top 20 most recent across all vendors)
    all_iocs_for_overview = []
    for vendor_data in vendors_data.values():
        all_iocs_for_overview.extend(vendor_data['iocs'])
    
    # Sort by addedAt timestamp and take top 20
    all_iocs_for_overview.sort(key=lambda x: x['addedAt'], reverse=True)
    overview = all_iocs_for_overview[:20]
    
    # Keep existing daily summary or create empty one
    daily_summary = existing.get('dailySummary', {
        'stats': {'totalIndicators': 0, 'activeSources': 0, 'criticalAlerts': 0, 'activeCampaigns': 0},
        'topThreats': [],
        'targetedSectors': [],
        'campaigns': []
    })
    
    # Generate snapshot metrics for homepage dashboard
    snapshot_metrics = generate_snapshot_metrics(vendors_data, load_history())
    
    # Save daily snapshot for 7-day trend tracking
    print("\n7-Day Trend Tracking:")
    history = save_daily_snapshot(vendors_data, snapshot_metrics)
    history = maintain_rolling_window(history)
    save_history(history)
    # Save updated history (AI insights generation removed to reduce API costs)
    save_history(history)
    generate_history_js(history)
    
    now = get_ist_now()
    period = f"{(now - timedelta(hours=24)).strftime('%b %d')} – {now.strftime('%b %d, %Y')}"
    
    output = {
        'lastUpdated': now.isoformat(),
        'lastUpdatedFormatted': now.strftime('%b %d, %Y at %I:%M %p IST'),
        'comparisonPeriod': period,
        'vendors': vendors_data,
        'overview': overview,
        'dailySummary': daily_summary,
        'snapshotMetrics': snapshot_metrics
    }
    
    with open(OUTPUT_FILE, 'w') as f:
        f.write(generate_js(output))
    
    # Generate static HTML snapshot for SEO
    generate_html_snapshot(output)
    
    total_iocs = sum(v['stats']['total'] for v in vendors_data.values())
    print("="*60)
    print(f"✓ Update complete - {total_iocs} total IOCs across {len(vendors_data)} vendors")
    print(f"  Output: {OUTPUT_FILE}")

def run_daily():
    """Daily update - calculate analytics at midnight"""
    print(f"\n[{get_ist_now().isoformat()}] Daily Analytics Calculation")
    print("="*60)
    
    existing = load_existing()
    if not existing or 'vendors' not in existing:
        print("  ✗ No existing data to calculate analytics from")
        return
    
    # Load full 7-day IOC data from data/ioc-source/ first (falling back to ioc-data/)
    # HG-THREAT-INTEL-V1: FIX | VENDOR_SLUG_NORMALIZATION_DAILY | 2026-10-18
    vendors_with_iocs = {}
    for vendor_name in existing['vendors'].keys():
        slug = vendor_slug(vendor_name)
        hyphen_name = vendor_name.lower().replace(' ', '-')
        candidates = [
            os.path.join(IOC_SOURCE_DIR, f"{slug}.json"),
            os.path.join(IOC_SOURCE_DIR, f"{hyphen_name}.json"),
            os.path.join(IOC_PREVIEW_DIR, f"{slug}.json"),
            os.path.join(IOC_PREVIEW_DIR, f"{hyphen_name}.json"),
            f"{slug}.json",
        ]
        ioc_file = next((f for f in candidates if os.path.exists(f)), candidates[0])
        if os.path.exists(ioc_file):
            try:
                with open(ioc_file, 'r', encoding='utf-8') as f:
                    ioc_data = json.load(f)
                    vendors_with_iocs[vendor_name] = {
                        **existing['vendors'][vendor_name],
                        'iocs': ioc_data.get('iocs', [])
                    }
                    print(f"  ✓ Loaded {len(ioc_data.get('iocs', []))} IOCs from {ioc_file}")
            except Exception as e:
                print(f"  ✗ Error loading {ioc_file}: {e}")
                vendors_with_iocs[vendor_name] = existing['vendors'][vendor_name]
        else:
            vendors_with_iocs[vendor_name] = existing['vendors'][vendor_name]
    # /HG-THREAT-INTEL-V1
    
    # Calculate daily summary with loaded IOC data
    summary = generate_daily_summary(vendors_with_iocs, load_history())
    
    # Update existing data with new summary and retain loaded IOCs for server-side aggregation
    existing['vendors'] = vendors_with_iocs
    existing['dailySummary'] = summary
    existing['comparisonPeriod'] = f"{(get_ist_now() - timedelta(days=1)).strftime('%b %d')} – {get_ist_now().strftime('%b %d, %Y')}"
    
    with open(OUTPUT_FILE, 'w') as f:
        f.write(generate_js(existing))
    
    print("="*60)
    print("✓ Daily analytics updated")
    print(f"  Total Indicators: {summary['stats']['totalIndicators']}")
    print(f"  Active Sources: {summary['stats']['activeSources']}")
    print(f"  Critical Alerts: {summary['stats']['criticalAlerts']}")
    print(f"  Active Campaigns: {summary['stats']['activeCampaigns']}")

def is_new(added_at_str):
    """Check if IOC was added in the last hour"""
    try:
        dt = parse_flexible_timestamp(added_at_str)
        if not dt:
            return False
        now_utc = get_ist_now().astimezone(timezone.utc)
        return (now_utc - dt.astimezone(timezone.utc)).total_seconds() < 3600
    except Exception:
        return False

# ──────────────────────────────────────────────────────────────
# Main
# ──────────────────────────────────────────────────────────────
def main():
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('--hourly', action='store_true', help='Run hourly data fetch')
    parser.add_argument('--daily', action='store_true', help='Run daily analytics calculation')
    parser.add_argument('--both', action='store_true', help='Run both hourly and daily')
    parser.add_argument('--skip-previews', action='store_true', help='Write full 7-day source files only (defer browser preview generation)')
    parser.add_argument('--build-previews-only', action='store_true', help='Regenerate capped browser previews in ioc-data/ from data/ioc-source/')
    args = parser.parse_args()

    if args.build_previews_only:
        print(f"\n[{get_ist_now().isoformat()}] Generating Browser IOC Previews from {IOC_SOURCE_DIR}")
        print("="*60)
        preview_files = generate_vendor_preview_files()
        print(f"✓ Generated {len(preview_files)} browser preview files in {IOC_PREVIEW_DIR}")
        return

    if not (args.hourly or args.daily or args.both):
        args.both = True

    if args.hourly or args.both:
        run_hourly(generate_previews=not args.skip_previews)
    if args.daily or args.both:
        run_daily()

    print("\n✓ All done!")



if __name__ == '__main__':
    main()
