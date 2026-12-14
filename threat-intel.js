// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-14T11:49:46.276412+05:30 IST (2026-12-14 06:19 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-14T11:49:45.484419+05:30",
    "lastUpdatedFormatted": "Dec 14, 2026 at 11:49 AM IST",
    "lastUpdatedUtc": "2026-12-14 06:19 UTC",
    "comparisonPeriod": "Dec 13 \u2013 Dec 14, 2026",
    "stats": {
        "totalIOCs": 105702,
        "byType": {
            "url": 39213,
            "ip": 50569,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11393,
            "ip-range": 1728
        },
        "byVendor": {
            "OpenPhish": 3526,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1728,
            "CINS Army": 37838,
            "Blocklist.de": 10181,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 11393
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1785,
                "types": [
                    "hash",
                    "domain",
                    "url",
                    "ssl-cert"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "hash",
                    "domain",
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "hash",
                    "domain",
                    "ip"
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
                "count": 730,
                "types": [
                    "hash",
                    "ssl-cert"
                ]
            },
            {
                "name": "IClickFix",
                "count": 708,
                "types": [
                    "url",
                    "domain"
                ]
            },
            {
                "name": "OffLoader",
                "count": 587,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "ConnectWise",
                "count": 561,
                "types": [
                    "hash",
                    "ssl-cert"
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
                "type": "ip",
                "indicator": "162[.]243[.]103[.]246",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-14T11:49:41.208210+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "178[.]62[.]3[.]223",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-14T11:49:41.208210+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "27[.]133[.]154[.]218",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-14T11:49:41.208210+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "34[.]204[.]119[.]63",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-14T11:49:41.208210+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "50[.]16[.]16[.]211",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-14T11:49:41.208210+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "1[.]12[.]252[.]163",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]14[.]60[.]125",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]162[.]241[.]239",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]214[.]214[.]114",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]42[.]237",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]80[.]212",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]53[.]65",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]75[.]76",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]235[.]192[.]214",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]27[.]251[.]252",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]4[.]135[.]161",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]92[.]78[.]200",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]94[.]215[.]157",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "100[.]58[.]93[.]206",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "101[.]126[.]11[.]137",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-14 11:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-14 11:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-14T11:49:39.335585+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            }
        ],
        "lastUpdated": "2026-12-14T11:49:45.484419+05:30",
        "lastUpdatedFormatted": "Dec 14, 2026 at 11:49 AM IST",
        "lastUpdatedUtc": "2026-12-14 06:19 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3526,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3526,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-14 06:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://www[.]roblox[.]com[.]ss/games/120124235577802/NEED-MORE-BADDIES?privateServerLinkCode=26091402563877487668989950564410",
                "hxxps://www[.]jpmorganasset[.]in/odoo",
                "hxxps://www[.]jpmorganasset[.]in/web/login?redirect=%2Fodoo%3F",
                "hxxps://webproxy[.]goku8[.]workers[.]dev/https:/www[.]wellsfargo[.]com/savings-cds",
                "hxxps://webproxy[.]goku8[.]workers[.]dev/http:/www[.]wellsfargo[.]com/mobile-online-banking/"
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
                "lastUpdate": "2026-12-14 06:19 UTC",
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
            "iocCount": 1728,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1728,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-14 06:19 UTC",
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
            "iocCount": 37838,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 37838,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-14 06:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]0[.]224[.]174",
                "1[.]14[.]3[.]170",
                "1[.]14[.]97[.]198",
                "1[.]15[.]14[.]29",
                "1[.]177[.]162[.]2"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 10181,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 10181,
                "newInLastHour": 4051,
                "lastUpdate": "2026-12-14 06:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]12[.]252[.]163",
                "1[.]14[.]60[.]125",
                "1[.]162[.]241[.]239",
                "1[.]214[.]214[.]114",
                "1[.]222[.]42[.]237"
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
                "lastUpdate": "2026-12-14 06:19 UTC",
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
                "lastUpdate": "2026-12-14 06:19 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "hash",
                "domain",
                "url",
                "ip"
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
                "lastUpdate": "2026-12-14 06:19 UTC",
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
            "iocCount": 11393,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11393,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-14 06:19 UTC",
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
            "type": "ip",
            "indicator": "162[.]243[.]103[.]246",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-14T11:49:41.208210+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-14T11:49:41.208210+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-14T11:49:41.208210+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-14T11:49:41.208210+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-14T11:49:41.208210+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]252[.]163",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]60[.]125",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]241[.]239",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]53[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]75[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]27[.]251[.]252",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]4[.]135[.]161",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]92[.]78[.]200",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]215[.]157",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]58[.]93[.]206",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]11[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]153[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]26[.]93",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]4[.]215",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]4[.]240",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]236[.]207",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]38[.]226",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]206[.]107[.]245",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]23[.]221",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]236[.]176",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]30[.]18[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]241[.]122",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]73[.]141",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]231[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]118[.]148",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]118[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]121[.]238",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]156[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]94[.]215",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]46[.]67[.]26",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]158[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]20[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]78[.]134",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]113",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]66[.]165[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]71[.]121[.]24",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]76[.]244[.]135",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]141[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]182[.]189",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]91[.]114[.]194",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]91[.]126[.]150",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]192[.]45",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]145",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]197[.]182",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]202[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]202[.]48",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]206[.]202",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]212[.]81",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]219[.]243",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]229[.]2",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]230[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]0[.]6[.]51",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]140[.]97[.]134",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]156[.]238[.]111",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]159[.]203[.]129",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]203[.]83[.]82",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]210[.]148[.]92",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]210[.]149[.]105",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]213[.]202[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]216[.]1[.]185",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]216[.]240[.]51",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]219[.]11[.]22",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]219[.]170[.]72",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]160[.]109",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]160[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]160[.]153",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]160[.]199",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]160[.]97",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]220[.]161[.]119",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]223[.]92[.]101",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]23[.]122[.]235",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]249[.]74[.]12",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]42[.]196[.]165",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]66[.]187[.]85",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]88[.]137[.]145",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]88[.]137[.]213",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]88[.]137[.]80",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]106[.]113[.]38",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]112[.]245[.]85",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]112[.]5[.]35",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]112[.]54[.]86",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]116[.]136[.]81",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]116[.]38[.]62",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]120[.]193[.]68",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "103[.]123[.]53[.]42",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-14 11:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-14 11:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-14T11:49:39.335585+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 105702,
            "activeSources": 9,
            "criticalAlerts": 46988,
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
                "count": 11638,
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
                "count": 3529,
                "trend": "stable",
                "percentage": 1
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
                "count": 37838,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]0[.]224[.]174",
                    "1[.]14[.]3[.]170",
                    "1[.]14[.]97[.]198"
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
                "count": 10181,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]12[.]252[.]163",
                    "1[.]14[.]60[.]125",
                    "1[.]162[.]241[.]239"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 3483,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://www[.]roblox[.]com[.]ss/games/120124235577802/NEED-MORE-BADDIES?privateServerLinkCode=26091402563877487668989950564410",
                    "hxxps://www[.]jpmorganasset[.]in/odoo",
                    "hxxps://www[.]jpmorganasset[.]in/web/login?redirect=%2Fodoo%3F"
                ]
            },
            {
                "name": "Vidar",
                "count": 1785,
                "types": [
                    "hash",
                    "domain",
                    "url",
                    "ssl-cert"
                ],
                "sampleIndicators": [
                    "963c8d952db068f9cd6b76e2313e69296ca6124f57755eeaa8c008ee05d349be",
                    "99b335ac5caf5249edc3223b100517d72f4fec0c6012955e3efc8d56c96880ef",
                    "6f38c0aedf5d1163cca3bf5721acb71cb54bf387a69827c8ccdc59064a19d6ed"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1728,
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
                    "hash",
                    "domain",
                    "ssl-cert",
                    "ip"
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
                    "hash",
                    "domain",
                    "ip"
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
                "count": 730,
                "types": [
                    "hash",
                    "ssl-cert"
                ],
                "sampleIndicators": [
                    "898a138ef42c7846cd641bd8406a9ec940991b26113389bbc847648a76cf104c",
                    "5c8922ff90e264e8d6c22b3c7d6c1c27d5a62d61",
                    "8053e4267e87455b7f8aa3a6ff698d65616aca26"
                ]
            }
        ]
    },
    "snapshotMetrics": {
        "topAttackVector": "Malicious IPs",
        "mostTargetedRegion": "North America",
        "fastestRisingThreat": "Generic Phishing",
        "totalAttacksThisHour": 19356,
        "lastCalculated": "2026-12-14 11:49 IST"
    }
};
