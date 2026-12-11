// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-11T14:51:44.326322+05:30 IST (2026-12-11 09:21 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-11T14:51:43.791614+05:30",
    "lastUpdatedFormatted": "Dec 11, 2026 at 02:51 PM IST",
    "lastUpdatedUtc": "2026-12-11 09:21 UTC",
    "comparisonPeriod": "Dec 10 \u2013 Dec 11, 2026",
    "stats": {
        "totalIOCs": 97731,
        "byType": {
            "url": 39502,
            "ip": 51289,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 2586,
            "ip-range": 1555
        },
        "byVendor": {
            "OpenPhish": 3815,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1555,
            "CINS Army": 38304,
            "Blocklist.de": 10435,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 2586
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1518,
                "types": [
                    "url",
                    "hash",
                    "ssl-cert",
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
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "OffLoader",
                "count": 314,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "ConnectWise",
                "count": 273,
                "types": [
                    "hash",
                    "ssl-cert"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 265,
                "types": [
                    "domain",
                    "hash",
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "Unknown Loader",
                "count": 258,
                "types": [
                    "url",
                    "hash",
                    "domain"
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
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "PureLogsStealer",
                "count": 199,
                "types": [
                    "hash",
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
                "name": "DanaBot",
                "count": 177,
                "types": [
                    "ip"
                ]
            },
            {
                "name": "ACRStealer",
                "count": 169,
                "types": [
                    "ssl-cert"
                ]
            },
            {
                "name": "Remcos",
                "count": 141,
                "types": [
                    "domain",
                    "ip"
                ]
            }
        ],
        "recentIOCs": [
            {
                "type": "ssl-cert",
                "indicator": "040ebeff29b5e3f41e6013e783035be7666fcc53",
                "description": "Malicious SSL certificate - WeedStealer C&C",
                "timestamp": "2026-11-25 12:54:15",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "WeedStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9112f43d7b63c2165e9d4f5e0a4b0fbeb2655e23",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-25 12:53:37",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "7b9d238f14baeab95bdaf3180491bfe280ce44f3",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-25 12:52:51",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "2e1c386f86155aa8886428c40f01681c692f286f",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-25 12:51:36",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "900cfd996ea2d66b333f8a2408cb4071b2239ff7",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-25 12:51:28",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0f2c70bc8079380e50364e46bbe8458606091fe3",
                "description": "Malicious SSL certificate - Malware distribution",
                "timestamp": "2026-11-25 12:51:08",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "d7d6b0e7c29950bee702ea2b0f253d6d4a232bd8",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-25 11:58:32",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "8ba9366306a3c0801ab5b7a4a52d9a19293cc867",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-25 11:57:29",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0946c008154ff2809eca3d8c9e28e0ec0b8bacac",
                "description": "Malicious SSL certificate - SeroRAT C&C",
                "timestamp": "2026-11-25 11:10:07",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "SeroRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "5848fc12988a902dc95fd31897fc72884d332a47",
                "description": "Malicious SSL certificate - WeedStealer C&C",
                "timestamp": "2026-11-25 07:32:30",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "WeedStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "85aa46f55739ebba1c0ad050262fdab387ab3db3",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-25 07:01:56",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "19a8b5f296bc373c894efccb1afb9ef601b495c6",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-10 17:21:31",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "b05b9b740f218f28eb17bfded00a13c2aba7798d",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-11-10 17:21:01",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "1cffce18a067f905ef42108b7c833bc6d80edf89",
                "description": "Malicious SSL certificate - CobraRAT C&C",
                "timestamp": "2026-11-10 12:36:07",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-11T14:51:41.391018+05:30",
                "campaign": "CobraRAT",
                "confidence": "High"
            },
            {
                "type": "ip",
                "indicator": "162[.]243[.]103[.]246",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-11T14:51:40.221196+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "178[.]62[.]3[.]223",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-11T14:51:40.221196+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "27[.]133[.]154[.]218",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-11T14:51:40.221196+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "34[.]204[.]119[.]63",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-11T14:51:40.221196+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "50[.]16[.]16[.]211",
                "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Feodo Tracker",
                "sourceUrl": "https://feodotracker.abuse.ch/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "botnet",
                    "c2",
                    "banking-trojan"
                ],
                "addedAt": "2026-12-11T14:51:40.221196+05:30",
                "campaign": "Banking Malware C2",
                "confidence": "High (Active C2)"
            },
            {
                "type": "ip",
                "indicator": "1[.]116[.]125[.]33",
                "description": "SSH brute-force attacker",
                "timestamp": "2026-12-11 14:51 UTC",
                "source": "Blocklist.de",
                "sourceUrl": "https://www.blocklist.de/",
                "analysisTime": "2026-12-11 14:51 IST",
                "tags": [
                    "ssh",
                    "brute-force"
                ],
                "addedAt": "2026-12-11T14:51:38.528255+05:30",
                "campaign": "SSH Attacks",
                "confidence": "Medium (Automated Report)"
            }
        ],
        "lastUpdated": "2026-12-11T14:51:43.791614+05:30",
        "lastUpdatedFormatted": "Dec 11, 2026 at 02:51 PM IST",
        "lastUpdatedUtc": "2026-12-11 09:21 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3815,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3815,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-11 09:21 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://exoneration-clearance-10ba[.]s4564[.]workers[.]dev/analysis_workspace/",
                "hxxps://4824uhi2ds021-sjkfdbbqkw3ugkdjsaerf[.]vercel[.]app/case/100081295808699",
                "hxxps://okjhgfr[.]eu[.]cc/",
                "hxxps://nlpscience[.]ro/find/investmentcapitalsolutions[.]html",
                "hxxps://netflixclone-eight-snowy[.]vercel[.]app/"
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
                "lastUpdate": "2026-12-11 09:21 UTC",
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
            "iocCount": 1555,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1555,
                "newInLastHour": 2,
                "lastUpdate": "2026-12-11 09:21 UTC",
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
            "iocCount": 38304,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 38304,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-11 09:21 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]14[.]3[.]170",
                "1[.]145[.]6[.]181",
                "1[.]15[.]14[.]29",
                "1[.]189[.]170[.]70",
                "1[.]189[.]41[.]213"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 10435,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 10435,
                "newInLastHour": 4582,
                "lastUpdate": "2026-12-11 09:21 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]116[.]125[.]33",
                "1[.]12[.]252[.]163",
                "1[.]12[.]55[.]80",
                "1[.]14[.]174[.]234",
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
                "lastUpdate": "2026-12-11 09:21 UTC",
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
                "lastUpdate": "2026-12-11 09:21 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "domain",
                "url",
                "hash",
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
                "lastUpdate": "2026-12-11 09:21 UTC",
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
            "iocCount": 2586,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 2586,
                "newInLastHour": 14,
                "lastUpdate": "2026-12-11 09:21 UTC",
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
            "indicator": "040ebeff29b5e3f41e6013e783035be7666fcc53",
            "description": "Malicious SSL certificate - WeedStealer C&C",
            "timestamp": "2026-11-25 12:54:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "WeedStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9112f43d7b63c2165e9d4f5e0a4b0fbeb2655e23",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-25 12:53:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7b9d238f14baeab95bdaf3180491bfe280ce44f3",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-25 12:52:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2e1c386f86155aa8886428c40f01681c692f286f",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-25 12:51:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "900cfd996ea2d66b333f8a2408cb4071b2239ff7",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-25 12:51:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0f2c70bc8079380e50364e46bbe8458606091fe3",
            "description": "Malicious SSL certificate - Malware distribution",
            "timestamp": "2026-11-25 12:51:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d7d6b0e7c29950bee702ea2b0f253d6d4a232bd8",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-25 11:58:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8ba9366306a3c0801ab5b7a4a52d9a19293cc867",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-25 11:57:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0946c008154ff2809eca3d8c9e28e0ec0b8bacac",
            "description": "Malicious SSL certificate - SeroRAT C&C",
            "timestamp": "2026-11-25 11:10:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "SeroRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5848fc12988a902dc95fd31897fc72884d332a47",
            "description": "Malicious SSL certificate - WeedStealer C&C",
            "timestamp": "2026-11-25 07:32:30",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "WeedStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "85aa46f55739ebba1c0ad050262fdab387ab3db3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-25 07:01:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "19a8b5f296bc373c894efccb1afb9ef601b495c6",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-10 17:21:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b05b9b740f218f28eb17bfded00a13c2aba7798d",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-10 17:21:01",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1cffce18a067f905ef42108b7c833bc6d80edf89",
            "description": "Malicious SSL certificate - CobraRAT C&C",
            "timestamp": "2026-11-10 12:36:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-11T14:51:41.391018+05:30",
            "campaign": "CobraRAT",
            "confidence": "High"
        },
        {
            "type": "ip",
            "indicator": "162[.]243[.]103[.]246",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-11T14:51:40.221196+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-11T14:51:40.221196+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-11T14:51:40.221196+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-11T14:51:40.221196+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-11T14:51:40.221196+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]116[.]125[.]33",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]252[.]163",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]12[.]55[.]80",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]174[.]234",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]60[.]125",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]111[.]11",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]179[.]115",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]231[.]179",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]241[.]239",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]179[.]232[.]194",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]27[.]159",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]27[.]251[.]252",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]64[.]16[.]166",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]85[.]204[.]199",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]94[.]223[.]99",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]36[.]117[.]39",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "100[.]53[.]132[.]122",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]124[.]0[.]151",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]11[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]153[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]21[.]120",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]21[.]236",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]22[.]10",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]22[.]109",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]22[.]11",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]22[.]139",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]22[.]77",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]23[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]4[.]240",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]43[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]70[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]201[.]71[.]54",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]206[.]211[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]203[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]227[.]236[.]176",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]240[.]31",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]241[.]122",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]32[.]97[.]216",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]213[.]67",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]33[.]231[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]34[.]58[.]213",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]105[.]177",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]35[.]136[.]62",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]114[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]118[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]119[.]203",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]127[.]11",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]36[.]228[.]201",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]37[.]156[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]42[.]222[.]64",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]11[.]106",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]118[.]120",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]175[.]238",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]53[.]29",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]77[.]85",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]43[.]94[.]215",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]46[.]67[.]26",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]158[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]20[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]78[.]134",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]113",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]47[.]8[.]188",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]53[.]149[.]146",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]53[.]149[.]165",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]66[.]165[.]103",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]76[.]244[.]135",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]112[.]4",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]141[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]89[.]76[.]249",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]91[.]114[.]194",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]192[.]45",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]192[.]88",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]131",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]145",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]193[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]96[.]195[.]17",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-11 14:51 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-11 14:51 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-11T14:51:38.528255+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 97731,
            "activeSources": 9,
            "criticalAlerts": 38181,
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
                "category": "Phishing",
                "count": 3818,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "C2",
                "count": 2858,
                "trend": "down",
                "percentage": -75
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
                "count": 38304,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]14[.]3[.]170",
                    "1[.]145[.]6[.]181",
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
                "count": 10435,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]116[.]125[.]33",
                    "1[.]12[.]252[.]163",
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
                    "hxxps://exoneration-clearance-10ba[.]s4564[.]workers[.]dev/analysis_workspace/",
                    "hxxps://4824uhi2ds021-sjkfdbbqkw3ugkdjsaerf[.]vercel[.]app/case/100081295808699",
                    "hxxps://okjhgfr[.]eu[.]cc/"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1555,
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
                "count": 1518,
                "types": [
                    "url",
                    "hash",
                    "ssl-cert",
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
                    "domain",
                    "url",
                    "hash",
                    "ip"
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
                    "ssl-cert",
                    "ip"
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
        "fastestRisingThreat": "CINS Threat List",
        "totalAttacksThisHour": 19903,
        "lastCalculated": "2026-12-11 14:51 IST"
    }
};
