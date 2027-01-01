// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2027-01-01T06:50:56.182933+05:30 IST (2027-01-01 01:20 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2027-01-01T06:50:55.537342+05:30",
    "lastUpdatedFormatted": "Jan 01, 2027 at 06:50 AM IST",
    "lastUpdatedUtc": "2027-01-01 01:20 UTC",
    "comparisonPeriod": "Dec 31 \u2013 Jan 01, 2027",
    "stats": {
        "totalIOCs": 109746,
        "byType": {
            "url": 38488,
            "ip": 56299,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 10434,
            "ip-range": 1726
        },
        "byVendor": {
            "OpenPhish": 2801,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1726,
            "CINS Army": 40584,
            "Blocklist.de": 13165,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 10434
        },
        "topMalware": [
            {
                "name": "AsyncRAT",
                "count": 1587,
                "types": [
                    "hash",
                    "ip",
                    "domain",
                    "ssl-cert"
                ]
            },
            {
                "name": "Vidar",
                "count": 1539,
                "types": [
                    "ssl-cert",
                    "hash",
                    "url",
                    "domain"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "hash",
                    "ip",
                    "domain"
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
                "name": "IClickFix",
                "count": 708,
                "types": [
                    "domain",
                    "url"
                ]
            },
            {
                "name": "QuasarRAT",
                "count": 686,
                "types": [
                    "hash",
                    "ssl-cert"
                ]
            },
            {
                "name": "LummaStealer",
                "count": 549,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "OffLoader",
                "count": 488,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "ConnectWise",
                "count": 463,
                "types": [
                    "hash",
                    "ssl-cert"
                ]
            },
            {
                "name": "PureRAT",
                "count": 411,
                "types": [
                    "ip",
                    "ssl-cert"
                ]
            },
            {
                "name": "Malware",
                "count": 408,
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
                "name": "Gozi",
                "count": 349,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "DCRat",
                "count": 338,
                "types": [
                    "ip",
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
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-01T06:50:51.903093+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "178[.]62[.]3[.]223",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-01T06:50:51.903093+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "27[.]133[.]154[.]218",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-01T06:50:51.903093+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "34[.]204[.]119[.]63",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-01T06:50:51.903093+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "50[.]16[.]16[.]211",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2027-01-01T06:50:51.903093+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "1[.]1[.]220[.]166",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]12[.]55[.]80",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]13[.]79[.]144",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]14[.]1[.]5",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]100[.]114",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]149[.]217",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]86[.]179",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]15[.]97[.]181",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]162[.]202[.]173",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]174[.]8[.]158",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]214[.]214[.]114",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]221[.]195[.]174",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]42[.]237",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]222[.]80[.]212",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            },
            {
                "type": "ip",
                "indicator": "1[.]234[.]2[.]108",
                "description": "SSH brute-force attacker",
                "timestamp": "2027-01-01 06:50 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2027-01-01 06:50 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2027-01-01T06:50:50.068941+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            }
        ],
        "lastUpdated": "2027-01-01T06:50:55.537342+05:30",
        "lastUpdatedFormatted": "Jan 01, 2027 at 06:50 AM IST",
        "lastUpdatedUtc": "2027-01-01 01:20 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 2801,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 2801,
                "newInLastHour": 300,
                "lastUpdate": "2027-01-01 01:20 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://abcde29y-10[.]shanipolk544309gwmvmno8[.]workers[.]dev/",
                "hxxps://sup-robertgaulin359[.]pages[.]dev/help/contact/548261251820442",
                "hxxps://airbnb-buupu[.]vercel[.]app/",
                "hxxps://jus-sup-21399932[.]pages[.]dev/help/contact/172300384445479",
                "hxxps://customer-sp-bikashdaoust[.]pages[.]dev/help/contact/572434616244948"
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
                "lastUpdate": "2027-01-01 01:20 UTC",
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
            "iocCount": 1726,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1726,
                "newInLastHour": 7,
                "lastUpdate": "2027-01-01 01:20 UTC",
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
            "iocCount": 40584,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 40584,
                "newInLastHour": 15000,
                "lastUpdate": "2027-01-01 01:20 UTC",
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
                "1[.]170[.]212[.]186",
                "1[.]192[.]129[.]106"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 13165,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 13165,
                "newInLastHour": 4969,
                "lastUpdate": "2027-01-01 01:20 UTC",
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
                "1[.]14[.]1[.]5",
                "1[.]15[.]100[.]114"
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
                "lastUpdate": "2027-01-01 01:20 UTC",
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
                "lastUpdate": "2027-01-01 01:20 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "hash",
                "ip",
                "url",
                "domain"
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
                "lastUpdate": "2027-01-01 01:20 UTC",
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
            "iocCount": 10434,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 10434,
                "newInLastHour": 0,
                "lastUpdate": "2027-01-01 01:20 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ssl-cert"
            ],
            "sampleIndicators": [
                "3ddd99102c1aa0081caf976ce2aa4bbfdab22ae8",
                "022cb66ceb0defb1ec512772a91c0edf13dbc86e",
                "9e864ca319012abb77cf84fb2cb184311751d1fa",
                "080010c727ab794204a109fee8271e2c28603d07",
                "4a8b95cc5144c38487a37d4b2ffda383f827319c"
            ]
        }
    },
    "overview": [
        {
            "type": "ip",
            "indicator": "162[.]243[.]103[.]246",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-01T06:50:51.903093+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-01T06:50:51.903093+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-01T06:50:51.903093+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-01T06:50:51.903093+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2027-01-01T06:50:51.903093+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]1[.]220[.]166",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]55[.]80",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]13[.]79[.]144",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]1[.]5",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]100[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]149[.]217",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]86[.]179",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]97[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]202[.]173",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]174[.]8[.]158",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]221[.]195[.]174",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]2[.]108",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]53[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]238[.]106[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]241[.]236[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]246[.]216[.]165",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]27[.]251[.]252",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]36[.]34[.]77",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]64[.]250[.]222",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]71[.]51[.]191",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]71[.]91[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]223[.]99",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]253[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]95[.]89[.]240",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]24[.]4[.]210",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]100[.]194[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]153[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]24[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]55[.]95",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]67[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]69[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]70[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]168[.]7[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]239[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]200[.]243[.]197",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]234[.]241",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]244[.]196",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]247[.]77",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]82[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]203[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]23[.]221",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]79[.]195",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]245[.]102[.]199",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]163[.]206",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]216[.]220",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]243[.]224",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]254[.]38",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]76[.]209",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]213[.]67",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]231[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]218[.]104",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]107[.]218",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]7",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]108[.]91",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]109[.]74",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]111[.]78",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]112[.]247",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]117[.]248",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]192",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]122[.]32",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]198",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]123[.]60",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]124[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]185",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]126[.]47",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]228[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]101[.]6",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]156[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]189[.]242",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]235[.]213",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]25[.]107",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]118[.]120",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]175[.]238",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]20[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]39[.]97",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]113",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]50[.]2[.]190",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]71[.]121[.]24",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]76[.]244[.]135",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]79[.]167[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]141[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]182[.]189",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]76[.]249",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]91[.]114[.]194",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]131",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]195[.]253",
            "description": "SSH brute-force attacker",
            "timestamp": "2027-01-01 06:50 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2027-01-01 06:50 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2027-01-01T06:50:50.068941+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 109746,
            "activeSources": 9,
            "criticalAlerts": 46029,
            "activeCampaigns": 217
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
                "count": 10679,
                "trend": "stable",
                "percentage": -8
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 2804,
                "trend": "stable",
                "percentage": 9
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
                "count": 40584,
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
                "count": 13165,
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
                "count": 2760,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://abcde29y-10[.]shanipolk544309gwmvmno8[.]workers[.]dev/",
                    "hxxps://sup-robertgaulin359[.]pages[.]dev/help/contact/548261251820442",
                    "hxxps://airbnb-buupu[.]vercel[.]app/"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1726,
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
                "count": 1587,
                "types": [
                    "hash",
                    "ip",
                    "domain",
                    "ssl-cert"
                ],
                "sampleIndicators": [
                    "195fec1204186bb02fde9ac09f5a45add84dde09533400a354a2d97fd6b20acd",
                    "46[.]246[.]4[.]16",
                    "34[.]51[.]206[.]15"
                ]
            },
            {
                "name": "Vidar",
                "count": 1539,
                "types": [
                    "ssl-cert",
                    "hash",
                    "url",
                    "domain"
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
                    "hash",
                    "ip",
                    "domain"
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
                "name": "IClickFix",
                "count": 708,
                "types": [
                    "domain",
                    "url"
                ],
                "sampleIndicators": [
                    "kaizentekacademy[.]com",
                    "locandaskansen[.]it",
                    "polymathconsultant[.]com"
                ]
            }
        ]
    },
    "snapshotMetrics": {
        "topAttackVector": "Malicious IPs",
        "mostTargetedRegion": "North America",
        "fastestRisingThreat": "Generic Phishing",
        "totalAttacksThisHour": 20281,
        "lastCalculated": "2027-01-01 06:50 IST"
    }
};
