// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-24T00:26:33.002584+05:30 IST (2026-12-23 18:56 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-24T00:26:32.191260+05:30",
    "lastUpdatedFormatted": "Dec 24, 2026 at 12:26 AM IST",
    "lastUpdatedUtc": "2026-12-23 18:56 UTC",
    "comparisonPeriod": "Dec 23 \u2013 Dec 24, 2026",
    "stats": {
        "totalIOCs": 108016,
        "byType": {
            "url": 39805,
            "ip": 52318,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11413,
            "ip-range": 1681
        },
        "byVendor": {
            "OpenPhish": 4118,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1681,
            "CINS Army": 38181,
            "Blocklist.de": 11587,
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
                    "ssl-cert",
                    "domain",
                    "hash",
                    "url"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "domain",
                    "hash",
                    "ip",
                    "ssl-cert"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "domain",
                    "hash",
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
                "count": 732,
                "types": [
                    "hash",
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
                    "ip",
                    "ssl-cert"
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
                    "ip",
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
                "indicator": "3ddd99102c1aa0081caf976ce2aa4bbfdab22ae8",
                "description": "Malicious SSL certificate - XoriumStealer C&C",
                "timestamp": "2026-11-30 06:41:22",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "XoriumStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "ada4baf8f036019aaa197a7a8caa41f48d263490",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-22 18:36:35",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "1f2d77381dd6a71a09ca621790b98506cd065667",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-22 18:34:36",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "fcff16dcbf0ee69046510e2701339fd1bcf80743",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-11-22 16:40:05",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0e4d5b46dd2f307b6826ee0e1810aa4bc3dffda4",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-22 16:39:54",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "6104164ecfcc61a632111609af160f303f81f94b",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-22 16:39:01",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "079fa441563a8de8d3ed486126a310418e3b1846",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-22 16:32:48",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "2187472d18ae94eb9b84594963c762f4bccb2bdc",
                "description": "Malicious SSL certificate - ApolloAgent C&C",
                "timestamp": "2026-11-15 16:16:55",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "ApolloAgent",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "a0ced9d182ba868da0705b67b553d47fdae988e4",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-15 15:28:12",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "fc8993b811653fde5166bcc34d4a216096a93147",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-15 15:15:41",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "7bed55b6ae0398ce51ffb0eb1a2c70e696c80a55",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:15:34",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "8ca4afdbe8bd72257d4e55b29eeaec241a7e5e5c",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:15:30",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "e5c6bc2ac2d1652063eb67e480d46a4dc47540e5",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:15:20",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "05c6a9e036d113011f89780eeea7427fd93584d5",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:14:45",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "d85d66a961c9d2c9680b51f458425fb4f0d330cc",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:14:10",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "c59f75bda1bb56a514bdfda31674f7344ec534ed",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-11-15 15:13:59",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "16a95fe1ecb7f220df07fa546ccdef59bf5c9ca6",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-15 15:11:38",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "adc27d87353c64f0cedd18c66af8718a6dd0c4ab",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-15 13:47:38",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "f27ee2327532465a3db66496a09ad92e8d47abdb",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-08 10:59:59",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "2bd2f03a3b80945764e4f552162c5529447af270",
                "description": "Malicious SSL certificate - PureRAT C&C",
                "timestamp": "2026-11-08 10:58:26",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-24 00:26 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-24T00:26:28.779294+05:30",
                "campaign": "PureRAT",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-12-24T00:26:32.191260+05:30",
        "lastUpdatedFormatted": "Dec 24, 2026 at 12:26 AM IST",
        "lastUpdatedUtc": "2026-12-23 18:56 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 4118,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 4118,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-23 18:56 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://reyyi58476jlmbnzcas[.]s3[.]us-east-2[.]amazonaws[.]com/gh8wafzm3hgrtw/en/index[.]html",
                "hxxps://site-58q8vydfd[.]godaddysites[.]com/",
                "hxxps://www[.]roblox[.]com[.]et/games/120926508889714/eating-rocks-simulator?privateServerLinkCode=29776265187243320540779985243582",
                "hxxps://www[.]roblox[.]com[.]pt/communities/295563282319/One-Three-Family",
                "hxxps://zorkari-rulmero-mavzelo[.]pages[.]dev/"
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
                "lastUpdate": "2026-12-23 18:56 UTC",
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
            "iocCount": 1681,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1681,
                "newInLastHour": 85,
                "lastUpdate": "2026-12-23 18:56 UTC",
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
            "iocCount": 38181,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 38181,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-23 18:56 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]58[.]78",
                "1[.]121[.]220[.]64",
                "1[.]14[.]3[.]170",
                "1[.]15[.]14[.]29",
                "1[.]180[.]44[.]138"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 11587,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11587,
                "newInLastHour": 5001,
                "lastUpdate": "2026-12-23 18:56 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]0[.]175[.]184",
                "1[.]14[.]97[.]49",
                "1[.]15[.]135[.]116",
                "1[.]162[.]235[.]56",
                "1[.]20[.]178[.]157"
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
                "lastUpdate": "2026-12-23 18:56 UTC",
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
                "lastUpdate": "2026-12-23 18:56 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "domain",
                "hash",
                "ip",
                "url"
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
                "lastUpdate": "2026-12-23 18:56 UTC",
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
                "newInLastHour": 68,
                "lastUpdate": "2026-12-23 18:56 UTC",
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
            "indicator": "3ddd99102c1aa0081caf976ce2aa4bbfdab22ae8",
            "description": "Malicious SSL certificate - XoriumStealer C&C",
            "timestamp": "2026-11-30 06:41:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "XoriumStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ada4baf8f036019aaa197a7a8caa41f48d263490",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-22 18:36:35",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1f2d77381dd6a71a09ca621790b98506cd065667",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-22 18:34:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fcff16dcbf0ee69046510e2701339fd1bcf80743",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-22 16:40:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0e4d5b46dd2f307b6826ee0e1810aa4bc3dffda4",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-22 16:39:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6104164ecfcc61a632111609af160f303f81f94b",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-22 16:39:01",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "079fa441563a8de8d3ed486126a310418e3b1846",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-22 16:32:48",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2187472d18ae94eb9b84594963c762f4bccb2bdc",
            "description": "Malicious SSL certificate - ApolloAgent C&C",
            "timestamp": "2026-11-15 16:16:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "ApolloAgent",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a0ced9d182ba868da0705b67b553d47fdae988e4",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-15 15:28:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fc8993b811653fde5166bcc34d4a216096a93147",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-15 15:15:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7bed55b6ae0398ce51ffb0eb1a2c70e696c80a55",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:15:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8ca4afdbe8bd72257d4e55b29eeaec241a7e5e5c",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:15:30",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e5c6bc2ac2d1652063eb67e480d46a4dc47540e5",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:15:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "05c6a9e036d113011f89780eeea7427fd93584d5",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:14:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d85d66a961c9d2c9680b51f458425fb4f0d330cc",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:14:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c59f75bda1bb56a514bdfda31674f7344ec534ed",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-15 15:13:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "16a95fe1ecb7f220df07fa546ccdef59bf5c9ca6",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-15 15:11:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "adc27d87353c64f0cedd18c66af8718a6dd0c4ab",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-15 13:47:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f27ee2327532465a3db66496a09ad92e8d47abdb",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-08 10:59:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2bd2f03a3b80945764e4f552162c5529447af270",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-08 10:58:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f48a414a6782d7deca23276d565bb99d08ac12db",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-08 10:57:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5c8922ff90e264e8d6c22b3c7d6c1c27d5a62d61",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-11-08 10:54:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8fa3827a1b90344cd54cfc6944c21c4f75ca850d",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-08 10:54:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "92e16d2137a07d8ab017e77b9b4df276adb7da6a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-08 10:26:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4ba71ae232eabec25bd1f6d58119755ce775e2e4",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-08 10:24:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6da7883f712d99f8f033fe68e5682ca213d3118b",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-08 10:23:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c623097fd179ada308fce3bf4b41897663376eaa",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-08 10:23:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8053e4267e87455b7f8aa3a6ff698d65616aca26",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-11-08 10:22:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "17dd1280ab5b3b06277da820d5a03ff9fe288a31",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-08 10:22:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3f89d9d0eb3e155a997a890369407ef782db3b22",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:21:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "eec2a3c065b5c8691cabb9de8318153d7cc25dd4",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:21:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "49e5b1989534d928b9e721b97af6ab111e13c068",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:21:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b6378321ffd9d72455ca11793a82d8751aa1a015",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:21:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "28d3f43586a84692ed47cfceab86fcd04821d7e6",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:10:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1307a1af7baffe5d9e20109b288d99519f5059f8",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-08 10:10:03",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "680c5817193fcc2bc6514e111225b43aa56dc231",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-08 08:06:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "14d5e3c11ac5c5c5228c1365b20e383cffae0140",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-08 08:04:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "35661619ef7eb0f46354d9b8a6354a1115e338eb",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-24 08:49:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f74cfb538bdbd89cd3fbfccd91e6530561d87310",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-10-24 08:45:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f1943fdd37320ad09ea8985e9b86ae33aee4525d",
            "description": "Malicious SSL certificate - RevStealer C&C",
            "timestamp": "2026-10-24 08:45:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "RevStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "842b7c6b2ac561e7155bfdae757689f50ff6c634",
            "description": "Malicious SSL certificate - NetSupport RAT malware distribution",
            "timestamp": "2026-10-24 08:44:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "NetSupport",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "84abb61ca68f4b6b4a7f421516b188dae0516d0f",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-24 08:36:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "49ee355c74a19712c68535feccf60156ff4055f3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-24 08:36:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0922f0b5df139ddc07c5f43fea6d84c885ecc833",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-17 11:06:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8c4c2867daf5d6ef1cc9d304fb4c6be488cd645a",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-02 16:02:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6769e788ce8fb4744dfb2ca047f4aa428ed075d5",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-09-25 08:11:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "638b07a5521bc5b2de50dbed49e7eedcf451d838",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-25 07:59:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8130921b7ab8a3ed5d7df7dbedd7a583a7e55b8f",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-25 07:58:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "389be5fc932b66d82d59d3b499a37cb540fdb62c",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-25 07:58:48",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9f25b7b257319fcbba26fb666fb9fb139e6b1100",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-09-25 07:56:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a4138cfc3c588247705c5cba498d35324463dfa2",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-25 07:49:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c8f25096d3b14521a804d30fb8d618f4f0b33950",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-18 05:54:25",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d260d414670f40733184875b60bb353632e73fcc",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-18 05:54:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6e35a76a571969f0e27a8c8c1c11c8aa21330887",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-18 05:48:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e85536b156e0cd96f57d1925fb4f9fadaf825b9a",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-09-03 13:40:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "969b40a4fd2fb579a29aed9b2f81a7cf5cc0b1db",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-27 09:05:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2125bebc5912c9fb523a668daf7d116999488493",
            "description": "Malicious SSL certificate - Koadic C&C",
            "timestamp": "2026-08-27 08:49:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Koadic",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "be5b37f69a9cf825cca6d9b0e27e3aeaf0903721",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-08-27 08:12:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "42412a6aee2a4ff0234fc0afe142d5a2bf8f1e92",
            "description": "Malicious SSL certificate - HypeAgent C&C",
            "timestamp": "2026-08-27 08:08:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "HypeAgent",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fd78e771cab22c3afad8a5d5c448ff05268f20dd",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 08:00:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "53e5a73e14b16d4140421466795a2196a53e2bbc",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-08-27 07:57:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8b41b8741c4d2a24de0aba241f742f043f1014d1",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 07:55:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "240ce6287e5ee63adc65bde38ca08a7132f5b08b",
            "description": "Malicious SSL certificate - RatonRAT C&C",
            "timestamp": "2026-08-27 07:54:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "RatonRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "450a46fca2ded0fb7231080b7ec1fef089aa6abe",
            "description": "Malicious SSL certificate - Stealc C&C",
            "timestamp": "2026-08-27 07:46:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Stealc",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "db787c8625b794b3d2385274bfdf8f34d731d7d9",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 07:42:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a5d4974f89b3751853ea918b1dea7564c7cb8185",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 07:41:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "06c6a1e29b1948ac47c0fee2e8652a07fcde1f9e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 07:40:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "655b8a9e32dd444d708ab21eb8604f89332db8ab",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-27 07:39:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-24T00:26:28.779294+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ip",
            "indicator": "162[.]243[.]103[.]246",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-24T00:26:27.396456+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "178[.]62[.]3[.]223",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-24T00:26:27.396456+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "27[.]133[.]154[.]218",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-24T00:26:27.396456+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "34[.]204[.]119[.]63",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-24T00:26:27.396456+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "50[.]16[.]16[.]211",
            "description": "Botnet C2 server (Dridex/Emotet/TrickBot/QakBot/BazarLoader)",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Feodo Tracker",
            "sourceUrl": "https://feodotracker.abuse.ch/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "botnet",
                "c2",
                "banking-trojan"
            ],
            "addedAt": "2026-12-24T00:26:27.396456+05:30",
            "campaign": "Banking Malware C2",
            "confidence": "High (Active C2)"
        },
        {
            "type": "ip",
            "indicator": "1[.]0[.]175[.]184",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]14[.]97[.]49",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]15[.]135[.]116",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]162[.]235[.]56",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]20[.]178[.]157",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]214[.]214[.]114",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]42[.]237",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]222[.]80[.]212",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]234[.]53[.]65",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]235[.]192[.]214",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]238[.]106[.]229",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]241[.]236[.]117",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "1[.]34[.]11[.]147",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]100[.]194[.]181",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]109[.]45[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]153[.]162",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]24[.]71",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]26[.]93",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]38[.]71",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]4[.]240",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]55[.]95",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]64[.]76",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]66[.]30",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]126[.]67[.]70",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]13[.]2[.]183",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]132[.]137[.]250",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        },
        {
            "type": "ip",
            "indicator": "101[.]168[.]39[.]137",
            "description": "SSH brute-force attacker",
            "timestamp": "2026-12-24 00:26 UTC",
            "source": "Blocklist.de",
            "sourceUrl": "https://www.blocklist.de/",
            "analysisTime": "2026-12-24 00:26 IST",
            "tags": [
                "ssh",
                "brute-force"
            ],
            "addedAt": "2026-12-24T00:26:25.274037+05:30",
            "campaign": "SSH Attacks",
            "confidence": "Medium (Automated Report)"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 108016,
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
                "count": 4121,
                "trend": "stable",
                "percentage": 5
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
                "count": 38181,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]58[.]78",
                    "1[.]121[.]220[.]64",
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
                "count": 11587,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]0[.]175[.]184",
                    "1[.]14[.]97[.]49",
                    "1[.]15[.]135[.]116"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 4087,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://reyyi58476jlmbnzcas[.]s3[.]us-east-2[.]amazonaws[.]com/gh8wafzm3hgrtw/en/index[.]html",
                    "hxxps://site-58q8vydfd[.]godaddysites[.]com/",
                    "hxxps://www[.]roblox[.]com[.]et/games/120926508889714/eating-rocks-simulator?privateServerLinkCode=29776265187243320540779985243582"
                ]
            },
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "ssl-cert",
                    "domain",
                    "hash",
                    "url"
                ],
                "sampleIndicators": [
                    "963c8d952db068f9cd6b76e2313e69296ca6124f57755eeaa8c008ee05d349be",
                    "99b335ac5caf5249edc3223b100517d72f4fec0c6012955e3efc8d56c96880ef",
                    "6f38c0aedf5d1163cca3bf5721acb71cb54bf387a69827c8ccdc59064a19d6ed"
                ]
            },
            {
                "name": "Spamhaus DROP List",
                "count": 1681,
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
                    "hash",
                    "ip",
                    "ssl-cert"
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
                    "hash",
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
                "count": 732,
                "types": [
                    "hash",
                    "ssl-cert"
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
        "fastestRisingThreat": "Generic Phishing",
        "totalAttacksThisHour": 20459,
        "lastCalculated": "2026-12-24 00:26 IST"
    }
};
