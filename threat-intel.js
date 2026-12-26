// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-26T11:10:18.648720+05:30 IST (2026-12-26 05:40 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-26T11:10:17.992563+05:30",
    "lastUpdatedFormatted": "Dec 26, 2026 at 11:10 AM IST",
    "lastUpdatedUtc": "2026-12-26 05:40 UTC",
    "comparisonPeriod": "Dec 25 \u2013 Dec 26, 2026",
    "stats": {
        "totalIOCs": 107135,
        "byType": {
            "url": 38965,
            "ip": 52189,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11413,
            "ip-range": 1769
        },
        "byVendor": {
            "OpenPhish": 3278,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1769,
            "CINS Army": 37631,
            "Blocklist.de": 12008,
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
                    "hash",
                    "url"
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
                "indicator": "e3f4ba4c9edce49b6cd05a517115f1c555f35d81",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-26 06:43:06",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "fc106a1b721f1e8f48d8992745a69506ffbfb0f7",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-26 06:29:19",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9ca8233118bf720ea5c2e141f0dde31c4cc9c818",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-25 18:28:00",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "3ec4de7981b35b599489e6131411bfab779a3993",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-25 17:34:17",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "5531f1af029fc7cccf27c690b6e38a11689308e6",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-25 17:08:30",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "07afce465ef29e5bd8b2bf1c86e81cfe37424878",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-25 14:10:31",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "040ebeff29b5e3f41e6013e783035be7666fcc53",
                "description": "Malicious SSL certificate - WeedStealer C&C",
                "timestamp": "2026-11-25 12:54:15",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "c2c7c65a60e250f94f78944558c5db7d8086dca4",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-18 07:59:11",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "5d4337304f628324e97723e352148d9d259ef3c3",
                "description": "Malicious SSL certificate - FennecRAT C&C",
                "timestamp": "2026-11-18 03:51:44",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "FennecRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "13b6b2f68e58287e1fbe149b9ae41f5259406f38",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-18 03:30:41",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-26 11:10 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-26T11:10:15.631992+05:30",
                "campaign": "Malware",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-12-26T11:10:17.992563+05:30",
        "lastUpdatedFormatted": "Dec 26, 2026 at 11:10 AM IST",
        "lastUpdatedUtc": "2026-12-26 05:40 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3278,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3278,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-26 05:40 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxp://kelmari-zovkelo-ravzani[.]pages[.]dev/",
                "hxxp://instagramfeed[.]pages[.]dev/",
                "hxxps://7716dsboards-91123sttingsdvice[.]74-163-88-173[.]cpanel[.]site/?microcok",
                "hxxps://7716dsboards-91123sttingsdvice[.]74-163-88-173[.]cpanel[.]site/dash/microcoklogin[.]php?c_ds_na=FepdDMMLwLG9QFTeNyD27M6y5cqRS1XkzHuUpdtGGT&c_ds_no=%2A%2F%2A",
                "hxxp://574839129[.]amplify[.]app/"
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
                "lastUpdate": "2026-12-26 05:40 UTC",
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
            "iocCount": 1769,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1769,
                "newInLastHour": 202,
                "lastUpdate": "2026-12-26 05:40 UTC",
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
            "iocCount": 37631,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 37631,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-26 05:40 UTC",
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
                "1[.]183[.]225[.]6",
                "1[.]192[.]129[.]106"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 12008,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 12008,
                "newInLastHour": 5346,
                "lastUpdate": "2026-12-26 05:40 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]162[.]235[.]56",
                "1[.]2[.]252[.]192",
                "1[.]214[.]214[.]114",
                "1[.]222[.]42[.]237",
                "1[.]222[.]80[.]212"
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
                "lastUpdate": "2026-12-26 05:40 UTC",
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
                "lastUpdate": "2026-12-26 05:40 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "domain",
                "ip",
                "hash",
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
                "lastUpdate": "2026-12-26 05:40 UTC",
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
                "newInLastHour": 8841,
                "lastUpdate": "2026-12-26 05:40 UTC",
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
            "indicator": "e3f4ba4c9edce49b6cd05a517115f1c555f35d81",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-26 06:43:06",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fc106a1b721f1e8f48d8992745a69506ffbfb0f7",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-26 06:29:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9ca8233118bf720ea5c2e141f0dde31c4cc9c818",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-25 18:28:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3ec4de7981b35b599489e6131411bfab779a3993",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-25 17:34:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5531f1af029fc7cccf27c690b6e38a11689308e6",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-25 17:08:30",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "07afce465ef29e5bd8b2bf1c86e81cfe37424878",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-25 14:10:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "040ebeff29b5e3f41e6013e783035be7666fcc53",
            "description": "Malicious SSL certificate - WeedStealer C&C",
            "timestamp": "2026-11-25 12:54:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c2c7c65a60e250f94f78944558c5db7d8086dca4",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-18 07:59:11",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5d4337304f628324e97723e352148d9d259ef3c3",
            "description": "Malicious SSL certificate - FennecRAT C&C",
            "timestamp": "2026-11-18 03:51:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "FennecRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "13b6b2f68e58287e1fbe149b9ae41f5259406f38",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-18 03:30:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c51052b024b7b8fd7afff4c0912d6c00b3d2eb05",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-18 03:26:03",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "203fb6154172879c08291fefb46062b27eb73f55",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-11-18 03:25:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "52a71237e3ce64976990f68f176eb8a8c1daa052",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-18 03:24:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "110dc32c90365e41ccfc8eaf47b89c8f5adc45fc",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-18 03:04:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2c4f45913d2f0f0869145d6eb5399d6e00a303ea",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-11 13:41:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b60be83fabb664ff9b542c3f0f9d7d514b9c1fa3",
            "description": "Malicious SSL certificate - RatonRAT C&C",
            "timestamp": "2026-11-11 10:14:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "RatonRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "25235b80d03ab6eaf4e2b0eeed5663d302ec38b1",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-11 10:13:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bfa41aa99aa3dcd67f178a96fd369e74277234cf",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-11 10:11:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f04b05a8f3f341ac61c3244469516cc850edde00",
            "description": "Malicious SSL certificate - PavinLoader C&C",
            "timestamp": "2026-11-11 08:52:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PavinLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0796ad594b2148e4fe97407cc4703c2e78ffa752",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-11 08:01:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "baa0e54314fcd527db444d8782d41003a661f84d",
            "description": "Malicious SSL certificate - Havoc C&C",
            "timestamp": "2026-11-11 08:01:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Havoc",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9d191436a0dcb9dd826614de108db06cfc158b57",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-11 08:01:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "78fef26abba5424bfa791ced6cd78f0f87d34c1e",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-11 08:00:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "19a8b5f296bc373c894efccb1afb9ef601b495c6",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-10 17:21:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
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
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "CobraRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cd25fefedddbac11b8cba96ce39f6689968348e0",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-04 09:51:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c68ff15755ee7bc3663259b23f74ae0519b2b809",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-04 09:28:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "34caba1bef1d1006199db86c6e2d5bf1d67c884e",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-03 17:43:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "277a06bc0dfdd0da5455bdb3d5b92f7cd5fc9520",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-03 16:33:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b04b85ac36b0501fad420e3bc7976c3d31409b4e",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-03 16:33:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "70e5be14909fe413ceb33179b521e33253b23b25",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-03 16:32:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "aba67183b38e7af2ffbd3cde35fcaeb1ae838a6c",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-03 16:30:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cb99d5384d603d6553a543c657cdd10245327790",
            "description": "Malicious SSL certificate - AzaleaAgent C&C",
            "timestamp": "2026-11-03 16:19:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "AzaleaAgent",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "071723a919a59de8e12007a28efe58cdce47582f",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-03 16:13:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "51355dd769baf664063ba8e548fba4edbb43d30c",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-03 16:12:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d17c1ce0af678753b38a651d6739399aa8e1a9dd",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-03 16:12:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "14124f6716dafc9943ff7de4b0146934c488b6aa",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-03 16:10:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c9ef1afcd9bedbf2dc024330895598c74da7cf1a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-03 16:06:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d5374668b952d61a5b52d0f414ecf19c87302df7",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-03 16:05:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2264e0945e0afa792cdde7b564a6fb1d1e286618",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-03 12:23:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b3419f377a0765d386af3f3a61bede653db873f7",
            "description": "Malicious SSL certificate - ArvionRAT C&C",
            "timestamp": "2026-10-27 15:35:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ArvionRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "891b265025da1fe909b4792dfe0f3df462694bef",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 15:02:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d8d068667512bafa6720747c23266764f70638a9",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 15:01:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f7c6d6e9767952571df5b177956e71f6e664711d",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 15:00:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9c1e389a6cea4a7eb32b2e1d89acedfd5b7a52f9",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 15:00:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8a6380c8c1857ae5e6c215fc9593e152d2350c87",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:45:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "33f97c9513d957c407b1fb86aee23c20f9145680",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:44:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b850658af6eba65201db37e5e0491bc33b8bba8e",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:44:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d7ab2ab9aa49099722347f16ecdebd91097d1aa0",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:43:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bea642be1361616c46c371216f52414d41ad58d7",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:43:11",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6ea4447a4cff2bc512fc4d7ccc412111d64f8af8",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-27 13:41:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4f77e6691513a2677569524e2331ab29238f07b2",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-10-27 13:40:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e5eefcb70e310314c73361c957aa2a1f970fbd65",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-27 06:31:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a54ad395d86f7e564d4c23c150ce28359538d64d",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-27 06:27:02",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9aa781171a4918d3e4069dd810fb846797806db7",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-27 06:24:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ba95841b4146ce72ee532c53be1651bc97d73388",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-27 06:23:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "109f3ba748ac0f3a080d01039cfd0de392b83b30",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-27 06:23:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4500afbacb26f57137b330589027e0560957267f",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-27 06:22:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4d319fb9760ff822c5079e3ddbda8304de89f565",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-27 06:22:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4269a895d221ce05070c61672e42fc549739137e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-27 06:20:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5570df9517e8673cf294c4ae0314ff1e95e10c7a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-27 06:20:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9061737b3e3cb6dae0a02abe33346d72ccd27af4",
            "description": "Malicious SSL certificate - RatonRAT C&C",
            "timestamp": "2026-10-20 15:40:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "RatonRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "59fb8a90649cac57e345fbd3af9f76d6a73fac12",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-20 06:27:30",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9a2205a15c886d6278d9e0d60747e8ad287b6c7b",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-20 06:27:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "75964711a6e10849d232b5df09f428a4eaa48a68",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-20 06:25:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9001ac2344ddd1b2e32f5d25b5e56b323e6fc862",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-20 05:22:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "11cfb1e85c316e9b9785c6778bc077bb04093dfd",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-12 18:59:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c389945d4fc75250b291953e0abad0662dd9ce7d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 18:14:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "24ec954313877b212b522682aef606180ff6f343",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-12 18:14:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "515574d4dc4957fbd0043d3a4269485384e504e7",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 18:12:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "51f9d6339bfdb9321630392913941e04d921cf7d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 18:11:48",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9d4574e66ed485ca617fe78078a7dba674937bb3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 18:10:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "629700c6fb58a48ce5c34e9e830225fad3e62634",
            "description": "Malicious SSL certificate - DCAgentRMM C&C",
            "timestamp": "2026-10-12 07:35:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "DCAgentRMM",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6ae4974b641caa8b6aae8d3392e7fb4f8c7e3577",
            "description": "Malicious SSL certificate - DCAgentRMM C&C",
            "timestamp": "2026-10-12 07:35:25",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "DCAgentRMM",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "245f189a60a8b20a5dc562134b3d55d6539ac186",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 06:13:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ab1d61a4f4692b105daa345a7185119f0d29cb79",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-12 06:13:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6def2654b3b68fb89142113e6c5ad1b9e866134c",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-05 13:04:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "920de17c5bfce79df2950dacfb6a1f473e918edc",
            "description": "Malicious SSL certificate - AokigaharaStealer C&C",
            "timestamp": "2026-10-05 12:57:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "AokigaharaStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "184e5ede55f2eaf584182989d8a41411b6d34ae0",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-05 08:51:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "77c620cd80ac90a263808350b4133b607d973373",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-05 08:42:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4e01833ef19ddbe7747012a4b08e54601bc318ae",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-10-05 08:17:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9df78fcc97d1d3ee0d6a49ad2f2ac31559d77e8b",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-10-05 08:13:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4bacdd95bace5a7e29064123c1326e2035f617c6",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-05 08:13:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f8f56c66c440df5666400e34a532c04d6ca4e5b0",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-05 08:12:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a06e3d9da60d6d6b57b1ef0bc4bf4a5187196fef",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-05 08:12:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9d97ad9422a82188bb315281c6a5afdc851a04c1",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-05 08:11:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3ab97a242ba3d2cfb46ca928f9941131f0849b59",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-05 08:08:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ff19b149ab6b98a3051ae96de6c0942ab0444fa0",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-05 08:08:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a600c01abd88a26bd9187ec2805992644f98ae8f",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-05 08:04:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-26 11:10 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-26T11:10:15.631992+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 107135,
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
                "trend": "up",
                "percentage": 309
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 3281,
                "trend": "stable",
                "percentage": -4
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
                "count": 37631,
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
                "count": 12008,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]162[.]235[.]56",
                    "1[.]2[.]252[.]192",
                    "1[.]214[.]214[.]114"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 3253,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxp://kelmari-zovkelo-ravzani[.]pages[.]dev/",
                    "hxxp://instagramfeed[.]pages[.]dev/",
                    "hxxps://7716dsboards-91123sttingsdvice[.]74-163-88-173[.]cpanel[.]site/?microcok"
                ]
            },
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "domain",
                    "ssl-cert",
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
                "count": 1769,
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
        "fastestRisingThreat": "AsyncRAT",
        "totalAttacksThisHour": 29694,
        "lastCalculated": "2026-12-26 11:10 IST"
    }
};
