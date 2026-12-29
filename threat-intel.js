// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-29T08:24:39.417391+05:30 IST (2026-12-29 02:54 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-29T08:24:38.643958+05:30",
    "lastUpdatedFormatted": "Dec 29, 2026 at 08:24 AM IST",
    "lastUpdatedUtc": "2026-12-29 02:54 UTC",
    "comparisonPeriod": "Dec 28 \u2013 Dec 29, 2026",
    "stats": {
        "totalIOCs": 107456,
        "byType": {
            "url": 38577,
            "ip": 52901,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11413,
            "ip-range": 1766
        },
        "byVendor": {
            "OpenPhish": 2890,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1766,
            "CINS Army": 38112,
            "Blocklist.de": 12239,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 11413
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "domain",
                    "url",
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "domain",
                    "ip",
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "domain",
                    "ip",
                    "hash"
                ]
            },
            {
                "name": "Dridex",
                "count": 737,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "QuasarRAT",
                "count": 732,
                "types": [
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "IClickFix",
                "count": 708,
                "types": [
                    "domain",
                    "url"
                ]
            },
            {
                "name": "OffLoader",
                "count": 589,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "ConnectWise",
                "count": 561,
                "types": [
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "LummaStealer",
                "count": 558,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "PureRAT",
                "count": 461,
                "types": [
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "Malware",
                "count": 447,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "Rhadamanthys",
                "count": 355,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "DCRat",
                "count": 351,
                "types": [
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "Gozi",
                "count": 349,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "Quakbot",
                "count": 292,
                "types": [
                    "ssl-cert"
                ]
            }
        ],
        "recentIOCs": [
            {
                "type": "ssl-cert",
                "indicator": "7b300d4e1d68c65b07fecb53031c40f91f965a0f",
                "description": "Malicious SSL certificate - WARDENStealer C&C",
                "timestamp": "2026-11-21 19:20:38",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "WARDENStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "c8daa804756c213ecc0d8f48e4231765ad1914f4",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-21 19:20:05",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "963ff7dc4fd9d851ba7c7a3da113a1091a9582b3",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-21 19:18:56",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "e8fd09728405f4135a200e7adf15303dfa8cbf35",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-21 18:55:18",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "cbe8f557e3190083e91514273c218917ec46534a",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-14 15:43:07",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "02d3e8f5f12d2b94432870d2c5a07e819001b6f3",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-14 15:40:56",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "e0df07e0a7e6dc641bca1a7f24403a0f2ef6996f",
                "description": "Malicious SSL certificate - RemusStealer C&C",
                "timestamp": "2026-11-14 15:38:57",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "RemusStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "c8e6fc7bb95a5fe2122679cfca61f87c7ce2875a",
                "description": "Malicious SSL certificate - NativeLoader C&C",
                "timestamp": "2026-11-14 09:14:20",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "NativeLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0d04a50138c74a1ecfa1a7b4a3afddeb2a4be571",
                "description": "Malicious SSL certificate - QuasarRAT C&C",
                "timestamp": "2026-11-14 08:35:11",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "QuasarRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "d43053e6c4c7f1b6d00e860b690cdf1b964e1afa",
                "description": "Malicious SSL certificate - WARDENStealer C&C",
                "timestamp": "2026-11-14 08:34:04",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "WARDENStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0038c1179510d131864264eb4a4a6648e8c54425",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-14 08:31:41",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "06ba62804f9d40f0ffb38ecd4c42b0229921cbde",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-09-24 13:01:38",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "aca5d4a8d82ba3feb8e85cd90158efba0d02f03f",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-09-24 12:54:24",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "fd081cbaf79596b443b9d591f9dd1390268db7f0",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-09-24 05:45:33",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9780ed18b0a63e77e19611e7f46f640a64c1ad5e",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-09-24 05:23:20",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "cadf6b3f7ceb64de2253e8c0734b867a2762987a",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-09-24 05:23:07",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "e0fdfb5fb34b59f3d9d4999eecec5cdfdd47be13",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-09-24 05:18:54",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0ce212056f34e68b2912a643dc8488d63512b4a5",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-09-24 05:15:25",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9c6bff6fdc543dd366ea35f536945acd7177853a",
                "description": "Malicious SSL certificate - QuasarRAT C&C",
                "timestamp": "2026-09-24 05:14:33",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "QuasarRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "75fa04b2a1f77a646a0839d5239fe330a41cd551",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-09-24 05:14:18",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-29 08:24 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-29T08:24:36.259033+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-12-29T08:24:38.643958+05:30",
        "lastUpdatedFormatted": "Dec 29, 2026 at 08:24 AM IST",
        "lastUpdatedUtc": "2026-12-29 02:54 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 2890,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 2890,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxp://landmark-ledger-app-demo[.]pages[.]dev/",
                "hxxps://www[.]barnestruck-portal[.]vercel[.]app/",
                "hxxp://www[.]greenval-portal[.]vercel[.]app/",
                "hxxps://eliteelectric-shared-document-v23-sign-l03690[.]e-documents-mslive3650481[.]workers[.]dev/",
                "hxxps://fg03182-fluency-group-secdocs-review[.]profile-expolredoc-sec840360m[.]workers[.]dev/"
            ]
        },
        "Malware Bazaar": {
            "description": "Recent malware samples with hashes and URLs. Tracks active malware distribution from abuse.ch community.",
            "website": "https://bazaar.abuse.ch/",
            "updateFrequency": "Real-time",
            "iocCount": 476,
            "iocDataUrl": "https://thehgtech.com/ioc-data/malware-bazaar.json",
            "isStale": true,
            "feedStatus": "stale",
            "stats": {
                "total": 476,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "hash"
            ],
            "sampleIndicators": [
                "02414b05a19c9ff826c3cfca15849c0a32a26dd5593ce6165f01e883a6fc6ae2",
                "f3e50b8e9f28213c52ad0001a3fd251075bc79583d80d433b4e47d95a238bebd",
                "d73112757c5e01bf2fb84dfb69f5d51bba8e63e72d4eb862266665a93a76be0a",
                "4504dca6f7874b8c561ec4af241fcce472cf760e9b66cafe2aa09fe09116a28c",
                "1c1e6ff2befc51e413c37961e0cfc2e4bca62043560964e9df56abd477568b77"
            ]
        },
        "Spamhaus DROP": {
            "description": "Don't Route Or Peer - hijacked/leased IP ranges controlled by criminals. Industry-standard malicious IP blocklist.",
            "website": "https://www.spamhaus.org/",
            "updateFrequency": "Daily",
            "iocCount": 1766,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1766,
                "newInLastHour": 37,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip-range"
            ],
            "sampleIndicators": [
                "1.10.16.0/20",
                "1.19.0.0/16",
                "1.32.128.0/18",
                "2.26.75.0/24",
                "2.27.5.0/24"
            ]
        },
        "CINS Army": {
            "description": "Malicious IPs from CINS Army threat intelligence. Fast-updating list of confirmed attackers.",
            "website": "http://cinsscore.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 38112,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 38112,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]14[.]3[.]170",
                "1[.]15[.]14[.]29",
                "1[.]168[.]173[.]248",
                "1[.]183[.]225[.]6",
                "1[.]192[.]129[.]106"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 12239,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 12239,
                "newInLastHour": 5651,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]13[.]79[.]144",
                "1[.]15[.]135[.]116",
                "1[.]15[.]179[.]199",
                "1[.]15[.]86[.]179",
                "1[.]162[.]202[.]173"
            ]
        },
        "URLhaus": {
            "description": "Malware distribution URLs from URLhaus. Tracks active malware hosting sites and payload delivery infrastructure.",
            "website": "https://urlhaus.abuse.ch/",
            "updateFrequency": "Real-time",
            "iocCount": 34528,
            "iocDataUrl": "https://thehgtech.com/ioc-data/urlhaus.json",
            "isStale": true,
            "feedStatus": "stale",
            "stats": {
                "total": 34528,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://raw[.]githubusercontent[.]com/rcrishabh/Loud-No-More/refs/heads/master/endotys/No-More-Loud-v1[.]0[.]zip",
                "hxxps://raw[.]githubusercontent[.]com/Shishir-Singh-666/nodepay2nd/refs/heads/main/src/nd_nodepay_v1[.]9[.]zip",
                "hxxps://raw[.]githubusercontent[.]com/Kurvaan/ptx-tutorial-by-aislop/refs/heads/main/sections/by_ptx_tutorial_aislop_3[.]2[.]zip",
                "hxxps://raw[.]githubusercontent[.]com/Gajaa-Azhura/MERN-application/refs/heads/master/src/assets/application_MER_2[.]1[.]zip",
                "hxxps://raw[.]githubusercontent[.]com/Gourdja/sonic-skills/refs/heads/main/skills/audio-numerics-review/skills-sonic-v3[.]4[.]zip"
            ]
        },
        "ThreatFox": {
            "description": "Multi-type IOC feed from ThreatFox. Includes IPs, domains, URLs, and hashes with malware family attribution.",
            "website": "https://threatfox.abuse.ch/",
            "updateFrequency": "Real-time",
            "iocCount": 6027,
            "iocDataUrl": "https://thehgtech.com/ioc-data/threatfox.json",
            "isStale": true,
            "feedStatus": "stale",
            "stats": {
                "total": 6027,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "domain",
                "url",
                "ip",
                "hash"
            ],
            "sampleIndicators": [
                "b4ec1ea1528a1cf690b1067a214751cfee1ef0eca037c7989b4bef17fbf6b53b",
                "89[.]32[.]41[.]109",
                "89[.]32[.]41[.]111",
                "89[.]32[.]41[.]117",
                "202cd87d43a3908174e7b219c61ad3728cc6d46469a54f86861470c19677a6da"
            ]
        },
        "Feodo Tracker": {
            "description": "Botnet C2 server IPs from Feodo Tracker. Tracks Dridex, Emotet, TrickBot, QakBot, and BazarLoader.",
            "website": "https://feodotracker.abuse.ch/",
            "updateFrequency": "Hourly",
            "iocCount": 5,
            "iocDataUrl": "https://thehgtech.com/ioc-data/feodo-tracker.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 5,
                "newInLastHour": 5,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "162[.]243[.]103[.]246",
                "178[.]62[.]3[.]223",
                "27[.]133[.]154[.]218",
                "34[.]204[.]119[.]63",
                "50[.]16[.]16[.]211"
            ]
        },
        "SSL Blacklist": {
            "description": "Malicious SSL certificates used by botnet C2 servers. Helps detect encrypted malware communications.",
            "website": "https://sslbl.abuse.ch/",
            "updateFrequency": "Daily",
            "iocCount": 11413,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11413,
                "newInLastHour": 20,
                "lastUpdate": "2026-12-29 02:54 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ssl-cert"
            ],
            "sampleIndicators": [
                "50651a66977ae38a8f2c99440d2d80d11f691eb4",
                "91ad53a1fa3f5f3674d227a2382ed24520a45d77",
                "b69639ec4943d897868ffb54de86160c1fa377b7",
                "dc03397fd94a8b619a3297c24d09e36a61c9a266",
                "6a4421d713c58ee439166ae243844b7ab5c62009"
            ]
        }
    },
    "overview": [
        {
            "type": "ssl-cert",
            "indicator": "7b300d4e1d68c65b07fecb53031c40f91f965a0f",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-21 19:20:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c8daa804756c213ecc0d8f48e4231765ad1914f4",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-21 19:20:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "963ff7dc4fd9d851ba7c7a3da113a1091a9582b3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-21 19:18:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e8fd09728405f4135a200e7adf15303dfa8cbf35",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-21 18:55:18",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cbe8f557e3190083e91514273c218917ec46534a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-14 15:43:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "02d3e8f5f12d2b94432870d2c5a07e819001b6f3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-14 15:40:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e0df07e0a7e6dc641bca1a7f24403a0f2ef6996f",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-14 15:38:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c8e6fc7bb95a5fe2122679cfca61f87c7ce2875a",
            "description": "Malicious SSL certificate - NativeLoader C&C",
            "timestamp": "2026-11-14 09:14:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "NativeLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0d04a50138c74a1ecfa1a7b4a3afddeb2a4be571",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-11-14 08:35:11",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d43053e6c4c7f1b6d00e860b690cdf1b964e1afa",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-14 08:34:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0038c1179510d131864264eb4a4a6648e8c54425",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-14 08:31:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "06ba62804f9d40f0ffb38ecd4c42b0229921cbde",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-24 13:01:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "aca5d4a8d82ba3feb8e85cd90158efba0d02f03f",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-09-24 12:54:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fd081cbaf79596b443b9d591f9dd1390268db7f0",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-24 05:45:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9780ed18b0a63e77e19611e7f46f640a64c1ad5e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-24 05:23:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cadf6b3f7ceb64de2253e8c0734b867a2762987a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-24 05:23:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e0fdfb5fb34b59f3d9d4999eecec5cdfdd47be13",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-24 05:18:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0ce212056f34e68b2912a643dc8488d63512b4a5",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-24 05:15:25",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9c6bff6fdc543dd366ea35f536945acd7177853a",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-09-24 05:14:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "75fa04b2a1f77a646a0839d5239fe330a41cd551",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-24 05:14:18",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-29T08:24:36.259033+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ip",
            "indicator": "162[.]243[.]103[.]246",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-29T08:24:35.016985+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-29T08:24:35.016985+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-29T08:24:35.016985+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-29T08:24:35.016985+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-29T08:24:35.016985+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]13[.]79[.]144",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]135[.]116",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]179[.]199",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]86[.]179",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]202[.]173",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]2[.]252[.]192",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]2[.]108",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]241[.]236[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]55[.]163[.]57",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]71[.]91[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]92[.]76[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]223[.]99",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]58[.]115[.]172",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]100[.]194[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]11[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]26[.]93",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]43[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]67[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]69[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]13[.]2[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]13[.]4[.]128",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]13[.]5[.]26",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]132[.]159[.]172",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]133[.]167[.]0",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]168[.]39[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]237[.]93",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]243[.]197",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]38[.]226",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]203[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]23[.]221",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]79[.]195",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]216[.]220",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]254[.]38",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]76[.]209",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]214[.]23",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]74[.]189",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]105[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]19[.]129",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]229[.]50",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]248[.]174",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]107[.]218",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]50",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]7",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]91",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]109[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]110[.]83",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]111[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]111[.]78",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]101",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]247",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]62",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]118[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]121[.]120",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]198",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]32",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]198",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]124[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]125[.]173",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]125[.]84",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]185",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]47",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]75",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]127[.]197",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]228[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]97[.]172",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-29 08:24 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-29 08:24 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-29T08:24:32.923756+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 107456,
            "activeSources": 9,
            "criticalAlerts": 47008,
            "activeCampaigns": 224
        },
        "topThreats": [
            {
                "category": "Malware",
                "count": 35350,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "C2",
                "count": 11658,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 2893,
                "trend": "stable",
                "percentage": 0
            }
        ],
        "targetedSectors": [
            {
                "name": "General",
                "percentage": 99
            },
            {
                "name": "Tech",
                "percentage": 0
            },
            {
                "name": "Finance",
                "percentage": 0
            },
            {
                "name": "Government",
                "percentage": 0
            }
        ],
        "campaigns": [
            {
                "name": "CINS Threat List",
                "count": 38112,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]14[.]3[.]170",
                    "1[.]15[.]14[.]29",
                    "1[.]168[.]173[.]248"
                ]
            },
            {
                "name": "malware_download",
                "count": 34528,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://raw[.]githubusercontent[.]com/rcrishabh/Loud-No-More/refs/heads/master/endotys/No-More-Loud-v1[.]0[.]zip",
                    "hxxps://raw[.]githubusercontent[.]com/Shishir-Singh-666/nodepay2nd/refs/heads/main/src/nd_nodepay_v1[.]9[.]zip",
                    "hxxps://raw[.]githubusercontent[.]com/Kurvaan/ptx-tutorial-by-aislop/refs/heads/main/sections/by_ptx_tutorial_aislop_3[.]2[.]zip"
                ]
            },
            {
                "name": "SSH Attacks",
                "count": 12239,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]13[.]79[.]144",
                    "1[.]15[.]135[.]116",
                    "1[.]15[.]179[.]199"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 2870,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxp://landmark-ledger-app-demo[.]pages[.]dev/",
                    "hxxps://www[.]barnestruck-portal[.]vercel[.]app/",
                    "hxxp://www[.]greenval-portal[.]vercel[.]app/"
                ]
            },
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "domain",
                    "url",
                    "ssl-cert",
                    "hash"
                ],
                "sampleIndicators": [
                    "963c8d952db068f9cd6b76e2313e69296ca6124f57755eeaa8c008ee05d349be",
                    "99b335ac5caf5249edc3223b100517d72f4fec0c6012955e3efc8d56c96880ef",
                    "6f38c0aedf5d1163cca3bf5721acb71cb54bf387a69827c8ccdc59064a19d6ed"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1766,
                "types": [
                    "ip-range"
                ],
                "sampleIndicators": [
                    "1.10.16.0/20",
                    "1.19.0.0/16",
                    "1.32.128.0/18"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "domain",
                    "ip",
                    "ssl-cert",
                    "hash"
                ],
                "sampleIndicators": [
                    "195fec1204186bb02fde9ac09f5a45add84dde09533400a354a2d97fd6b20acd",
                    "46[.]246[.]4[.]16",
                    "34[.]51[.]206[.]15"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "domain",
                    "ip",
                    "hash"
                ],
                "sampleIndicators": [
                    "4d12d57d6db212de40d9b28811b1e19b",
                    "cdn[.]img[.]5a09f6f2[.]PNAlumni[.]dgitd[.]anchorbolnorth[.]com",
                    "82[.]158[.]89[.]27"
                ]
            },
            {
                "name": "Dridex",
                "count": 737,
                "types": [
                    "ssl-cert"
                ],
                "sampleIndicators": [
                    "550e1cde5c59d03b6f3b9bd3ebfc4af6c7dbec48",
                    "38ecc7c543c90d25571eae05fbd1948a310761b7",
                    "6c1cd5f3b4f1a6da97a199397b1bae8226aac7bc"
                ]
            },
            {
                "name": "QuasarRAT",
                "count": 732,
                "types": [
                    "ssl-cert",
                    "hash"
                ],
                "sampleIndicators": [
                    "898a138ef42c7846cd641bd8406a9ec940991b26113389bbc847648a76cf104c",
                    "0d04a50138c74a1ecfa1a7b4a3afddeb2a4be571",
                    "5c8922ff90e264e8d6c22b3c7d6c1c27d5a62d61"
                ]
            }
        ]
    },
    "snapshotMetrics": {
        "topAttackVector": "Malicious IPs",
        "mostTargetedRegion": "North America",
        "fastestRisingThreat": "SSH Attacks",
        "totalAttacksThisHour": 21013,
        "lastCalculated": "2026-12-29 08:24 IST"
    }
};
