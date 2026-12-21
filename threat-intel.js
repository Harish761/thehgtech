// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-21T10:49:22.628564+05:30 IST (2026-12-21 05:19 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-21T10:49:21.687753+05:30",
    "lastUpdatedFormatted": "Dec 21, 2026 at 10:49 AM IST",
    "lastUpdatedUtc": "2026-12-21 05:19 UTC",
    "comparisonPeriod": "Dec 20 \u2013 Dec 21, 2026",
    "stats": {
        "totalIOCs": 108017,
        "byType": {
            "url": 39499,
            "ip": 52542,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11413,
            "ip-range": 1764
        },
        "byVendor": {
            "OpenPhish": 3812,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1764,
            "CINS Army": 38760,
            "Blocklist.de": 11232,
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
                    "ssl-cert",
                    "url",
                    "hash"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "domain",
                    "ssl-cert",
                    "ip",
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
                "type": "ip",
                "indicator": "162[.]243[.]103[.]246",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-21T10:49:12.608826+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "178[.]62[.]3[.]223",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-21T10:49:12.608826+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "27[.]133[.]154[.]218",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-21T10:49:12.608826+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "34[.]204[.]119[.]63",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-21T10:49:12.608826+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "50[.]16[.]16[.]211",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-21T10:49:12.608826+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "1[.]1[.]220[.]166",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]117[.]221[.]10",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]12[.]55[.]80",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]14[.]180[.]89",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]14[.]60[.]125",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]162[.]221[.]138",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]165[.]67[.]107",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]2[.]187[.]234",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]20[.]178[.]157",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]214[.]214[.]114",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]42[.]237",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]80[.]212",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]27[.]159",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]53[.]65",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]75[.]76",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-21 10:49 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-21 10:49 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-21T10:49:10.748652+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            }
        ],
        "lastUpdated": "2026-12-21T10:49:21.687753+05:30",
        "lastUpdatedFormatted": "Dec 21, 2026 at 10:49 AM IST",
        "lastUpdatedUtc": "2026-12-21 05:19 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3812,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3812,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-21 05:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://www[.]roblox[.]com[.]ss/users/7052906203/profile",
                "hxxps://support-wallet-ledger-live-login-cd-five[.]vercel[.]app/ledger%20form/index[.]html",
                "hxxps://tetes-air[.]pages[.]dev/product-reviews/B0DG4WZZPV/ref=acr_dp_hist_5?ie=UTF8&filterByStar=five_star&reviewerType=all_reviews/",
                "hxxps://tetes-air[.]pages[.]dev/dp/B0CP31QS6R?ref=MarsFS_KINDLE_rs/",
                "hxxps://tetes-air[.]pages[.]dev/dp/B085Q2ZF1X?ref=MarsFS_eero_ccc/"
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
                "lastUpdate": "2026-12-21 05:19 UTC",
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
            "iocCount": 1764,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1764,
                "newInLastHour": 0,
                "lastUpdate": "2026-12-21 05:19 UTC",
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
            "iocCount": 38760,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 38760,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-21 05:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]58[.]78",
                "1[.]13[.]79[.]252",
                "1[.]14[.]3[.]170",
                "1[.]189[.]115[.]127",
                "1[.]193[.]63[.]32"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 11232,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11232,
                "newInLastHour": 4800,
                "lastUpdate": "2026-12-21 05:19 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]1[.]220[.]166",
                "1[.]117[.]221[.]10",
                "1[.]12[.]55[.]80",
                "1[.]14[.]180[.]89",
                "1[.]14[.]60[.]125"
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
                "lastUpdate": "2026-12-21 05:19 UTC",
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
                "lastUpdate": "2026-12-21 05:19 UTC",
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
                "lastUpdate": "2026-12-21 05:19 UTC",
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
                "newInLastHour": 0,
                "lastUpdate": "2026-12-21 05:19 UTC",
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
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-21T10:49:12.608826+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-21T10:49:12.608826+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-21T10:49:12.608826+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-21T10:49:12.608826+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-21T10:49:12.608826+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]1[.]220[.]166",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]117[.]221[.]10",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]55[.]80",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]180[.]89",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]60[.]125",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]221[.]138",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]165[.]67[.]107",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]2[.]187[.]234",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]20[.]178[.]157",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]27[.]159",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]53[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]75[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]130",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]238[.]106[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]241[.]236[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]27[.]251[.]252",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]27[.]219[.]222",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]100[.]194[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]153[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]24[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]43[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]55[.]95",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]69[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]70[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]13[.]4[.]124",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]168[.]10[.]42",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]182[.]71[.]135",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]203[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]189[.]19",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]216[.]220",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]241[.]122",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]73[.]141",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]97[.]216",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]213[.]67",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]81[.]242",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]58[.]213",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]92[.]159",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]247",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]116[.]204",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]118[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]18",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]32",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]127[.]11",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]156[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]12[.]35",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]158[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]20[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]78[.]134",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]113",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]50[.]2[.]190",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]66[.]165[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]71[.]121[.]24",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]79[.]167[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]82[.]144[.]168",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]82[.]245[.]168",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]82[.]96[.]116",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]141[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]148[.]7",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]76[.]249",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]90[.]136[.]102",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]91[.]114[.]194",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]192[.]88",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]131",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]145",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]195[.]17",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]195[.]253",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]196[.]243",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]202[.]144",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]202[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]202[.]48",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]206[.]202",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]208[.]243",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]214[.]98",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]218[.]210",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]221[.]200",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]229[.]2",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]230[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]140[.]97[.]134",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]16[.]127[.]245",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]16[.]80[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]164[.]37[.]195",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]203[.]83[.]82",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]209[.]58[.]10",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]210[.]148[.]176",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]210[.]148[.]92",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "102[.]210[.]149[.]105",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-21 10:49 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-21 10:49 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-21T10:49:10.748652+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 108017,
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
                "count": 3815,
                "trend": "stable",
                "percentage": 7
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
                "count": 38760,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]58[.]78",
                    "1[.]13[.]79[.]252",
                    "1[.]14[.]3[.]170"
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
                "count": 11232,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]1[.]220[.]166",
                    "1[.]117[.]221[.]10",
                    "1[.]12[.]55[.]80"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 3781,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://www[.]roblox[.]com[.]ss/users/7052906203/profile",
                    "hxxps://support-wallet-ledger-live-login-cd-five[.]vercel[.]app/ledger%20form/index[.]html",
                    "hxxps://tetes-air[.]pages[.]dev/product-reviews/B0DG4WZZPV/ref=acr_dp_hist_5?ie=UTF8&filterByStar=five_star&reviewerType=all_reviews/"
                ]
            },
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "domain",
                    "ssl-cert",
                    "url",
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
                "count": 1764,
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
                    "ssl-cert",
                    "ip",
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
        "fastestRisingThreat": "CINS Threat List",
        "totalAttacksThisHour": 20105,
        "lastCalculated": "2026-12-21 10:49 IST"
    }
};
