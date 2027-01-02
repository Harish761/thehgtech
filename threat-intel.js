// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2027-01-02T11:23:38.774015+05:30 IST (2027-01-02 05:53 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2027-01-02T11:23:37.983646+05:30",
    "lastUpdatedFormatted": "Jan 02, 2027 at 11:23 AM IST",
    "lastUpdatedUtc": "2027-01-02 05:53 UTC",
    "comparisonPeriod": "Jan 01 \u2013 Jan 02, 2027",
    "stats": {
        "totalIOCs": 99953,
        "byType": {
            "url": 38287,
            "ip": 54731,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 2572,
            "ip-range": 1564
        },
        "byVendor": {
            "OpenPhish": 2600,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1564,
            "CINS Army": 39333,
            "Blocklist.de": 12848,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 2572
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1516,
                "types": [
                    "url",
                    "domain",
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "ip",
                    "domain",
                    "hash"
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
                "name": "PureRAT",
                "count": 438,
                "types": [
                    "ip",
                    "ssl-cert"
                ]
            },
            {
                "name": "OffLoader",
                "count": 313,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "ConnectWise",
                "count": 273,
                "types": [
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 265,
                "types": [
                    "ip",
                    "domain",
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "Unknown Loader",
                "count": 258,
                "types": [
                    "url",
                    "domain",
                    "hash"
                ]
            },
            {
                "name": "MacSync",
                "count": 244,
                "types": [
                    "url",
                    "domain"
                ]
            },
            {
                "name": "AdaptixC2",
                "count": 243,
                "types": [
                    "ip",
                    "ssl-cert"
                ]
            },
            {
                "name": "Remus",
                "count": 199,
                "types": [
                    "url",
                    "ip"
                ]
            },
            {
                "name": "PureLogsStealer",
                "count": 197,
                "types": [
                    "ssl-cert",
                    "hash"
                ]
            },
            {
                "name": "DanaBot",
                "count": 177,
                "types": [
                    "ip"
                ]
            },
            {
                "name": "ACRStealer",
                "count": 168,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "Remcos",
                "count": 141,
                "types": [
                    "ip",
                    "domain"
                ]
            }
        ],
        "recentIOCs": [
            {
                "type": "ip",
                "indicator": "162[.]243[.]103[.]246",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-02T11:23:33.962877+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "178[.]62[.]3[.]223",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-02T11:23:33.962877+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "27[.]133[.]154[.]218",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-02T11:23:33.962877+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "34[.]204[.]119[.]63",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-02T11:23:33.962877+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "50[.]16[.]16[.]211",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-02T11:23:33.962877+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "1[.]1[.]220[.]166",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]12[.]55[.]80",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]13[.]79[.]144",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]100[.]114",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]127[.]23",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]135[.]116",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]149[.]217",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]179[.]199",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]236[.]69",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]24[.]14",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]60[.]197",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]86[.]179",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]97[.]181",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]162[.]202[.]173",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]174[.]8[.]158",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-02 11:23 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-02 11:23 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-02T11:23:31.707835+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            }
        ],
        "lastUpdated": "2027-01-02T11:23:37.983646+05:30",
        "lastUpdatedFormatted": "Jan 02, 2027 at 11:23 AM IST",
        "lastUpdatedUtc": "2027-01-02 05:53 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 2600,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 2600,
                "newInLastHour": 251,
                "lastUpdate": "2027-01-02 05:53 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://s[.]teaqwg[.]homes/p/bas-egi/jmencser/",
                "hxxps://trewzorisoestart[.]gitbook[.]io/us",
                "hxxps://trewzorisoestart[.]gitbook[.]io/",
                "hxxps://www[.]official-music[.]online/",
                "hxxp://roblox[.]com[.]pt/communities/722799972079/Salis3D"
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
                "lastUpdate": "2027-01-02 05:53 UTC",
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
            "iocCount": 1564,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1564,
                "newInLastHour": 0,
                "lastUpdate": "2027-01-02 05:53 UTC",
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
            "iocCount": 39333,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 39333,
                "newInLastHour": 15000,
                "lastUpdate": "2027-01-02 05:53 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]58[.]78",
                "1[.]14[.]3[.]170",
                "1[.]15[.]14[.]29",
                "1[.]161[.]161[.]122",
                "1[.]170[.]212[.]186"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 12848,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 12848,
                "newInLastHour": 5473,
                "lastUpdate": "2027-01-02 05:53 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]1[.]220[.]166",
                "1[.]12[.]55[.]80",
                "1[.]13[.]79[.]144",
                "1[.]15[.]100[.]114",
                "1[.]15[.]127[.]23"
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
                "lastUpdate": "2027-01-02 05:53 UTC",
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
                "lastUpdate": "2027-01-02 05:53 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "url",
                "ip",
                "domain",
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
                "lastUpdate": "2027-01-02 05:53 UTC",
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
            "iocCount": 2572,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 2572,
                "newInLastHour": 0,
                "lastUpdate": "2027-01-02 05:53 UTC",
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
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-02T11:23:33.962877+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-02T11:23:33.962877+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-02T11:23:33.962877+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-02T11:23:33.962877+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-02T11:23:33.962877+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]1[.]220[.]166",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]55[.]80",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]13[.]79[.]144",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]100[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]127[.]23",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]135[.]116",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]149[.]217",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]179[.]199",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]236[.]69",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]24[.]14",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]60[.]197",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]86[.]179",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]97[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]202[.]173",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]174[.]8[.]158",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]194[.]218[.]28",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]2[.]45",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]53[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]238[.]106[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]241[.]236[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]246[.]216[.]165",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]27[.]251[.]252",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]36[.]34[.]77",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]64[.]250[.]222",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]71[.]91[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]223[.]99",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]253[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]95[.]0[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]95[.]89[.]240",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]59[.]0[.]34",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]100[.]194[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]24[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]26[.]93",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]43[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]66[.]30",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]67[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]69[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]70[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]133[.]166[.]38",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]141[.]91",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]239[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]154[.]29",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]232[.]112",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]234[.]241",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]244[.]196",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]247[.]77",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]82[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]203[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]79[.]195",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]163[.]206",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]216[.]220",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]243[.]224",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]254[.]38",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]76[.]209",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]213[.]67",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]214[.]23",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]55[.]148",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]74[.]189",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]19[.]129",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]248[.]174",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]107[.]218",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]91",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]109[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]116[.]125",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]192",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]32",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]198",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]60",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]47",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]228[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]101[.]6",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]156[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]116[.]161",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]235[.]213",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]32[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]1[.]215",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]175[.]238",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]53[.]29",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]158[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]20[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]39[.]97",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]113",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]66[.]165[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]71[.]121[.]24",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]76[.]244[.]135",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]79[.]167[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]141[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-02 11:23 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-02 11:23 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-02T11:23:31.707835+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 99953,
            "activeSources": 9,
            "criticalAlerts": 38167,
            "activeCampaigns": 140
        },
        "topThreats": [
            {
                "category": "Malware",
                "count": 35323,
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
                "category": "C2",
                "count": 2844,
                "trend": "down",
                "percentage": -75
            },
            {
                "category": "Phishing",
                "count": 2603,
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
                "count": 39333,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]58[.]78",
                    "1[.]14[.]3[.]170",
                    "1[.]15[.]14[.]29"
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
                "count": 12848,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]1[.]220[.]166",
                    "1[.]12[.]55[.]80",
                    "1[.]13[.]79[.]144"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 2556,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://s[.]teaqwg[.]homes/p/bas-egi/jmencser/",
                    "hxxps://trewzorisoestart[.]gitbook[.]io/us",
                    "hxxps://trewzorisoestart[.]gitbook[.]io/"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1564,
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
                "name": "Vidar",
                "count": 1516,
                "types": [
                    "url",
                    "domain",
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
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "ip",
                    "domain",
                    "hash"
                ],
                "sampleIndicators": [
                    "4d12d57d6db212de40d9b28811b1e19b",
                    "cdn[.]img[.]5a09f6f2[.]PNAlumni[.]dgitd[.]anchorbolnorth[.]com",
                    "82[.]158[.]89[.]27"
                ]
            },
            {
                "name": "IClickFix",
                "count": 708,
                "types": [
                    "url",
                    "domain"
                ],
                "sampleIndicators": [
                    "kaizentekacademy[.]com",
                    "locandaskansen[.]it",
                    "polymathconsultant[.]com"
                ]
            },
            {
                "name": "Unknown malware",
                "count": 450,
                "types": [
                    "url",
                    "ip",
                    "domain",
                    "hash"
                ],
                "sampleIndicators": [
                    "hxxps://washinweb[.]com/",
                    "198[.]44[.]46[.]58",
                    "130[.]94[.]3[.]67"
                ]
            },
            {
                "name": "PureRAT",
                "count": 438,
                "types": [
                    "ip",
                    "ssl-cert"
                ],
                "sampleIndicators": [
                    "80[.]76[.]49[.]242",
                    "70[.]36[.]127[.]16",
                    "197[.]147[.]53[.]146"
                ]
            }
        ]
    },
    "snapshotMetrics": {
        "topAttackVector": "Malicious IPs",
        "mostTargetedRegion": "North America",
        "fastestRisingThreat": "Booking.com Phishing",
        "totalAttacksThisHour": 20729,
        "lastCalculated": "2027-01-02 11:23 IST"
    }
};
