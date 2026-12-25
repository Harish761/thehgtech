// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-25T05:34:33.161741+05:30 IST (2026-12-25 00:04 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-25T05:34:32.423948+05:30",
    "lastUpdatedFormatted": "Dec 25, 2026 at 05:34 AM IST",
    "lastUpdatedUtc": "2026-12-25 00:04 UTC",
    "comparisonPeriod": "Dec 24 \u2013 Dec 25, 2026",
    "stats": {
        "totalIOCs": 107500,
        "byType": {
            "url": 39539,
            "ip": 51979,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11413,
            "ip-range": 1770
        },
        "byVendor": {
            "OpenPhish": 3852,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1770,
            "CINS Army": 37468,
            "Blocklist.de": 11961,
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
                    "hash",
                    "ssl-cert",
                    "domain",
                    "url"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "hash",
                    "ip",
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
                "indicator": "50651a66977ae38a8f2c99440d2d80d11f691eb4",
                "description": "Malicious SSL certificate - PureRAT C&C",
                "timestamp": "2026-12-02 10:33:06",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "PureRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "91ad53a1fa3f5f3674d227a2382ed24520a45d77",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-12-02 10:11:08",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "b69639ec4943d897868ffb54de86160c1fa377b7",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-12-02 10:09:18",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "dc03397fd94a8b619a3297c24d09e36a61c9a266",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-12-02 10:09:01",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "6a4421d713c58ee439166ae243844b7ab5c62009",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-12-02 09:53:36",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "0ca3ce2e131ac00c51fa2c6baa1ec7d39f261fca",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-12-02 09:51:55",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "369bad3530d39a8d4d29c247b283c715c74f9880",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-12-01 18:10:48",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "7d920fe9a838b8a685fce3387e07c06e9b7a984f",
                "description": "Malicious SSL certificate - OffLoader C&C",
                "timestamp": "2026-12-01 17:35:16",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "2776fd3d3761874ff8c940ba30cd7b8edf5c21ec",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-12-01 17:34:40",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "afb39225c7c0666a2b1664b5932fc51928be94a1",
                "description": "Malicious SSL certificate - PureRAT C&C",
                "timestamp": "2026-12-01 17:34:08",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "PureRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "c3bd92fdc79a5737a9731ab6a22cfaa8cfa73f44",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-12-01 17:32:10",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "72d41920b5287185eb91130e7eaad5e221195bee",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-12-01 17:31:36",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9762eaa3eedae997f754154b0ae24fd582d7905a",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-12-01 17:28:01",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "853c7cbd33c41f2a4651942d34a733403c89910b",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-24 12:18:24",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "cfaeecab0d464737b0c8132f0302b4a2b5bbd149",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-24 12:18:23",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "4da3273d01b7073f7218b69acadf32b0c57f35de",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-24 12:15:46",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "5d534c73e1fcbaad51fe510e822619d91e173e52",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-24 12:15:45",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "85fcf32f16ea72d1c6327ab295a9bcbbfd08a644",
                "description": "Malicious SSL certificate - DCRat C&C",
                "timestamp": "2026-11-24 10:29:02",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "DCRat",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "a51757af2edfa00116ada88c46d530474b3eea07",
                "description": "Malicious SSL certificate - Malware C&C",
                "timestamp": "2026-11-24 10:05:32",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "Malware",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "ccc7b03dc0841123fac4c5a518b74953711d8362",
                "description": "Malicious SSL certificate - PureLogsStealer C&C",
                "timestamp": "2026-11-24 09:51:22",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-25 05:34 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-25T05:34:29.866520+05:30",
                "campaign": "PureLogsStealer",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-12-25T05:34:32.423948+05:30",
        "lastUpdatedFormatted": "Dec 25, 2026 at 05:34 AM IST",
        "lastUpdatedUtc": "2026-12-25 00:04 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3852,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3852,
                "newInLastHour": 449,
                "lastUpdate": "2026-12-25 00:04 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://mail-cpec-gov-pk-2faregistration[.]pages[.]dev/",
                "hxxps://syshub[.]com[.]au/?r=99e7ed2e-f0cd-4746-90b6-0d28d69e1995&rg=us",
                "hxxp://mrityunjaydeepak[.]github[.]io/Netflix_Clone_css_javascript_html[.]github[.]io",
                "hxxps://signin[.]broker/E[.]BMr3kd_TpfzU?/link?url=d42cf86bz535433d4918f6725dca3821r_348756293",
                "hxxps://www[.]ysguie-mai384903l[.]surge[.]sh/"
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
                "lastUpdate": "2026-12-25 00:04 UTC",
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
            "iocCount": 1770,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1770,
                "newInLastHour": 47,
                "lastUpdate": "2026-12-25 00:04 UTC",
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
            "iocCount": 37468,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 37468,
                "newInLastHour": 16688,
                "lastUpdate": "2026-12-25 00:04 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]58[.]78",
                "1[.]12[.]241[.]98",
                "1[.]183[.]225[.]6",
                "1[.]192[.]129[.]106",
                "1[.]192[.]216[.]192"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 11961,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11961,
                "newInLastHour": 5399,
                "lastUpdate": "2026-12-25 00:04 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]0[.]175[.]184",
                "1[.]15[.]135[.]116",
                "1[.]162[.]235[.]56",
                "1[.]2[.]252[.]192",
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
                "lastUpdate": "2026-12-25 00:04 UTC",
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
                "lastUpdate": "2026-12-25 00:04 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "hash",
                "ip",
                "domain",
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
                "lastUpdate": "2026-12-25 00:04 UTC",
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
                "newInLastHour": 979,
                "lastUpdate": "2026-12-25 00:04 UTC",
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
            "indicator": "50651a66977ae38a8f2c99440d2d80d11f691eb4",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-12-02 10:33:06",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "91ad53a1fa3f5f3674d227a2382ed24520a45d77",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-12-02 10:11:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b69639ec4943d897868ffb54de86160c1fa377b7",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-12-02 10:09:18",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "dc03397fd94a8b619a3297c24d09e36a61c9a266",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-12-02 10:09:01",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6a4421d713c58ee439166ae243844b7ab5c62009",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-12-02 09:53:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0ca3ce2e131ac00c51fa2c6baa1ec7d39f261fca",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-12-02 09:51:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "369bad3530d39a8d4d29c247b283c715c74f9880",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-12-01 18:10:48",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7d920fe9a838b8a685fce3387e07c06e9b7a984f",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-12-01 17:35:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2776fd3d3761874ff8c940ba30cd7b8edf5c21ec",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-12-01 17:34:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "afb39225c7c0666a2b1664b5932fc51928be94a1",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-12-01 17:34:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c3bd92fdc79a5737a9731ab6a22cfaa8cfa73f44",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-12-01 17:32:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "72d41920b5287185eb91130e7eaad5e221195bee",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-12-01 17:31:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9762eaa3eedae997f754154b0ae24fd582d7905a",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-12-01 17:28:01",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "853c7cbd33c41f2a4651942d34a733403c89910b",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-24 12:18:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cfaeecab0d464737b0c8132f0302b4a2b5bbd149",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-24 12:18:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4da3273d01b7073f7218b69acadf32b0c57f35de",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-24 12:15:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5d534c73e1fcbaad51fe510e822619d91e173e52",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-24 12:15:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "85fcf32f16ea72d1c6327ab295a9bcbbfd08a644",
            "description": "Malicious SSL certificate - DCRat C&C",
            "timestamp": "2026-11-24 10:29:02",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "DCRat",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a51757af2edfa00116ada88c46d530474b3eea07",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-24 10:05:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ccc7b03dc0841123fac4c5a518b74953711d8362",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-24 09:51:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c350ba2b9f3aeeb536476c111de25f3ccb5bb84e",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-24 08:52:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4d53fbd3a15b5220d7b092c0738564e7e6b8d00a",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-24 08:50:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b26fb89c001f599795543e012bb7c9314f2223ae",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-24 08:40:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2e6c34df036674422a595d391f1baedb3fb39027",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-24 07:56:25",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bf3205fa0b555799dac3790a69a124777b6ef00d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-24 07:26:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c3cff7f03d5d7568c2d309491b88e1e8cb357fa6",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-24 07:05:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "48b0dec6d012b2281e6a23ea563f86e3bfe9f7ac",
            "description": "Malicious SSL certificate - RatonRAT C&C",
            "timestamp": "2026-11-24 07:05:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RatonRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5dbf16080b42e16892a7e78809ee51ce2c488570",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-24 07:03:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0facb1061f06b727fa4ae203c7995b491c5b9720",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-23 19:44:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "42192f0ce811787f0916f65c01d526af6bf5ae76",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-23 19:44:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "eba4b82e9109fe20877835378d6f4c3613a0d72e",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-23 19:44:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2ff2de39746ccae87d18ddfc5a2131a079ec1a91",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-23 19:36:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "035fe40eafae762af44451fc432afb6ddc816b87",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-23 19:34:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ab8211e3a654f89353a344533a5ca66b1a60cf1c",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-23 09:03:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0d0d5cce18a498f7bd05f3b585fb73eacb1cf86b",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-23 09:00:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d36e7ea8c3bd11f3d64e2a454ca1850566a63df7",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-17 09:16:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "dd35950dcdc0d2afeb557ff622375cdafe938fc5",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-17 08:07:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "29a612773b379e945229a831f7d69280a2b0fd49",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-17 08:06:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "36210d41f78bcf7c4e3dcd32a9c6ea0392c435c2",
            "description": "Malicious SSL certificate - xeffStealer C&C",
            "timestamp": "2026-11-17 08:05:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "xeffStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4ab5b2103cc4653d78269daad5fdb8f598705843",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-17 08:02:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5ce11a4cab0a83a5675d71c4af0804e1c0843c94",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-17 08:02:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "beb63a581c0b40874ca784c11aaabf1de9dd6a79",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-17 08:00:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6af7a067b7cb261c98b699435c964976685bfa32",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-17 07:59:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f9e5d2b65403f7a11c01ac424729c955c6b4f177",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-16 16:04:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3dbb965b25e91a542ec6259e8aed5b1f1a0b4b32",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-16 15:24:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2f595bf93f35afe2252bb41c6f98372c9c258222",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-16 15:23:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b21e09ffa024b5a70529a23685341835fe70ee8e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-16 07:40:50",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f2584ca3bfd03dbc915a3d433ffc42f96c78bfb6",
            "description": "Malicious SSL certificate - MopsStealer C&C",
            "timestamp": "2026-11-16 07:25:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "MopsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3060dea64fbaa980b36f302f230cd21f3890fd6d",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-16 07:24:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d8eb421dccee89f3b8195d09f80329038161d339",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-16 07:23:03",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5b70b528b4396852cb7d36dd7d3951fb0c2fd271",
            "description": "Malicious SSL certificate - WARDENStealer C&C",
            "timestamp": "2026-11-16 07:16:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "WARDENStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "db5571bc18c450b7ff96110035b634440006a5fd",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-16 07:16:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e8bbdcda86189418cf712ef40f6c619669912c2d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-16 07:12:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6dabd1e1610022f44a5193e3f613d332b0449119",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-10 10:08:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4e13fc3de8cecc9a0238827e64ed0a530912dea0",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-10 10:06:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ae4f978f970ebd6485a1c6993022a9b905f269ba",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-10 10:03:06",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "311e268a12c312f6327c3d7a7d697320793481c8",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-10 10:02:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f645b552ec56cfc6550b89e3202c53f74c2e980a",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-10 10:01:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "96b81644c0b65e34116351415b2bec72bf7fc5be",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-10 10:01:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0de85864ac1b98530883c917890196a0c99fd520",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-10 09:59:02",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0d983264dd1f51176b28d44e1ab03223062c08ff",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-10 09:58:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "dea6f037aff488a491921f27b37d970d8abd1c62",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-10 09:58:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "855d5d0a4d703037ee1404d889ecb8549eeaaac2",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:50:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "16baeb91ce496edc5c00b62f0d799c5f2ee24d46",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-10 09:49:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "627456b815281ec00d4c2ab6a4db2b442e00fa4d",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-10 09:48:49",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3a03f1046b52bdbfb2fd7df0ad76d1eb648d9f8c",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:45:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "35609cd2534c4b828f923e7d81f479d4093d397f",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:45:58",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "103d4b40526cfcb8ae77723be16950b20841fcd3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:44:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "16c604429ce4dd69a4964d543af87dcce2a81666",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:43:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "12c04c8b919f955d8a3f74eca459dc64f2658674",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:42:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c362d3de5b0a3796b48049d602fa553aa7f33343",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:41:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "adf7798c7a783ec41102797a93cb392e583c4061",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-10 09:41:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "abc4b076eb276da57cf8a36e7eeca9df713dd83c",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-09 10:16:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "19191f7bd7d31b4da986d645a6dfba8fef74fdf9",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-09 10:06:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4943decccfc5b78cd1d60fab5424bd93d5243aa3",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-09 10:05:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "699efdab8a4d32ffa62dd1a97261e3edd5c5f87a",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-09 10:03:49",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d7f8e6d688805e759b5e9346215212cd246a4b3c",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-09 10:03:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5ccb6f0fb1de883e059a42b51e192eb4fca92373",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-09 10:02:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fb642f9c2a93001eca125a11326d4ff6c0edd834",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-09 10:02:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0a86f564799b68d6daec13f71654431f5bceba37",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-09 10:01:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ea53cd87676a1e4bcc32a376166e21c729695daf",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-09 09:59:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9b3e876bcc01d08cdcfaf88ee65cdd0a37d19ac9",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-09 09:58:39",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "105f909fc4a6d331ae1f63b5b85d5260c9bb5dfd",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-09 09:55:03",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "54f3060077130ecb0878934a52d37ec9994b2959",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-09 09:54:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3cca61aae64588c6aeb99e549121bd90845df64b",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-09 09:50:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "77c2751f1c3f54478af095b519ee9bda9ae6a893",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-09 09:50:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3196a6cb1fa37ee8fccc0ad7e384f3abb7e83116",
            "description": "Malicious SSL certificate - RemusStealer C&C",
            "timestamp": "2026-11-09 09:50:41",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RemusStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "74dbbbef44c355626c83aa8cedcbb86ea6acec58",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-09 09:50:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bfbccde2f1ab3e71036fa5b002fb9604a078ac48",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-09 09:48:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2da35ee777136d88d2a5808ab5c9453a40fa8662",
            "description": "Malicious SSL certificate - RevStealer C&C",
            "timestamp": "2026-11-08 16:23:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "RevStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0ee0b095e959aecfb96297890ea5720c00dbfbc9",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-08 16:12:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "66c657533cb5d25c1cef98a173f26b69536b67d6",
            "description": "Malicious SSL certificate - ResolverRAT C&C",
            "timestamp": "2026-11-02 16:09:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ResolverRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1b2f2ca48067d909791338a6c32cf2e0104f6a7f",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-02 13:12:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2c8903399677fe6022cab030e0049bcfff538bdd",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-11-02 07:49:48",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "589654a4ecbbc484056cc1bfeea1fcdc7ecc7d81",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-02 07:45:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4f63e391bda319474161cb4a2506c40acc8fca7a",
            "description": "Malicious SSL certificate - ACRStealer malware distribution",
            "timestamp": "2026-11-02 07:06:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "39addcc32a42a6e5e02bc47df50ae4382f7985ea",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-11-01 15:16:38",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "937b0696c1b45add349c0bb80ccb2c5bf1b45e8d",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-11-01 11:37:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7971c98d08ecbd1c681c9b7e24d9c051b2cab4d5",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-01 11:12:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ea4723a7e20c5d7a484f1839bbdeb7264e390b67",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-11-01 11:12:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-25 05:34 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-25T05:34:29.866520+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 107500,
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
                "percentage": 9
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 3855,
                "trend": "stable",
                "percentage": 4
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
                "count": 37468,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]58[.]78",
                    "1[.]12[.]241[.]98",
                    "1[.]183[.]225[.]6"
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
                "count": 11961,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]0[.]175[.]184",
                    "1[.]15[.]135[.]116",
                    "1[.]162[.]235[.]56"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 3821,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://mail-cpec-gov-pk-2faregistration[.]pages[.]dev/",
                    "hxxps://syshub[.]com[.]au/?r=99e7ed2e-f0cd-4746-90b6-0d28d69e1995&rg=us",
                    "hxxp://mrityunjaydeepak[.]github[.]io/Netflix_Clone_css_javascript_html[.]github[.]io"
                ]
            },
            {
                "name": "Vidar",
                "count": 1796,
                "types": [
                    "hash",
                    "ssl-cert",
                    "domain",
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
                "count": 1770,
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
                    "ip",
                    "ssl-cert",
                    "domain"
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
        "fastestRisingThreat": "Vidar",
        "totalAttacksThisHour": 23567,
        "lastCalculated": "2026-12-25 05:34 IST"
    }
};
