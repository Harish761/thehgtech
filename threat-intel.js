// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-12-02T20:45:46.134970+05:30 IST (2026-12-02 15:15 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-12-02T20:45:45.233851+05:30",
    "lastUpdatedFormatted": "Dec 02, 2026 at 08:45 PM IST",
    "lastUpdatedUtc": "2026-12-02 15:15 UTC",
    "comparisonPeriod": "Dec 01 \u2013 Dec 02, 2026",
    "stats": {
        "totalIOCs": 107488,
        "byType": {
            "url": 39554,
            "ip": 51968,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11399,
            "ip-range": 1768
        },
        "byVendor": {
            "OpenPhish": 3867,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1768,
            "CINS Army": 39270,
            "Blocklist.de": 10148,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 11399
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1794,
                "types": [
                    "hash",
                    "url",
                    "ssl-cert",
                    "domain"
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
                    "url",
                    "domain"
                ]
            },
            {
                "name": "OffLoader",
                "count": 588,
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
                "count": 445,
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
                "indicator": "853c7cbd33c41f2a4651942d34a733403c89910b",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-24 12:18:24",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
                "analysisTime": "2026-12-02 20:45 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-12-02T20:45:42.280225+05:30",
                "campaign": "OffLoader",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-12-02T20:45:45.233851+05:30",
        "lastUpdatedFormatted": "Dec 02, 2026 at 08:45 PM IST",
        "lastUpdatedUtc": "2026-12-02 15:15 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 3867,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 3867,
                "newInLastHour": 300,
                "lastUpdate": "2026-12-02 15:15 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxp://dzisiejszebiezacewydarzenia[.]pl/2513501[.]doc/18a80a/fad0f483-81b2-45c6-ad47-7272058d9cb6",
                "hxxps://webempresassafra[.]online/",
                "hxxp://cerosop[.]sbs/",
                "hxxp://2873864079789840413[.]alertas-de-viaje[.]mx/2513501[.]doc/18a80a/fad0f483-81b2-45c6-ad47-7272058d9cb6",
                "hxxp://midasnews-tw[.]topup-center[.]com/"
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
                "lastUpdate": "2026-12-02 15:15 UTC",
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
            "iocCount": 1768,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1768,
                "newInLastHour": 7,
                "lastUpdate": "2026-12-02 15:15 UTC",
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
            "iocCount": 39270,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 39270,
                "newInLastHour": 15000,
                "lastUpdate": "2026-12-02 15:15 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]232[.]51",
                "1[.]12[.]47[.]107",
                "1[.]13[.]245[.]241",
                "1[.]14[.]3[.]170",
                "1[.]170[.]251[.]10"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 10148,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 10148,
                "newInLastHour": 4216,
                "lastUpdate": "2026-12-02 15:15 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]1[.]220[.]166",
                "1[.]100[.]15[.]8",
                "1[.]12[.]55[.]80",
                "1[.]12[.]59[.]180",
                "1[.]12[.]65[.]20"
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
                "lastUpdate": "2026-12-02 15:15 UTC",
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
                "lastUpdate": "2026-12-02 15:15 UTC",
                "isStale": true,
                "feedStatus": "stale"
            },
            "types": [
                "hash",
                "url",
                "domain",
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
                "lastUpdate": "2026-12-02 15:15 UTC",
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
            "iocCount": 11399,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11399,
                "newInLastHour": 418,
                "lastUpdate": "2026-12-02 15:15 UTC",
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
            "indicator": "853c7cbd33c41f2a4651942d34a733403c89910b",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-24 12:18:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "6dabd1e1610022f44a5193e3f613d332b0449119",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-11-10 10:08:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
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
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b59fc9b78f8adfb12404d606d32f189309dcffdb",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-26 15:23:13",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "92ebef95bba7efc76f713e8b4aa8d40d45478645",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-26 12:56:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "72551f187ace5de0909186afdfea0756e9e3cd6d",
            "description": "Malicious SSL certificate - XoriumStealer C&C",
            "timestamp": "2026-10-26 09:43:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "XoriumStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bd8eb13b5f944ac4c4a03a22d8c1b574bd02ee4f",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-26 07:31:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a41e8528d9b464b9620f4cc5900c444f291366e7",
            "description": "Malicious SSL certificate - BridgeAgent C&C",
            "timestamp": "2026-10-26 07:28:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "BridgeAgent",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e6500b535b03160f06f2ca5c663ae180275dbb3b",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-26 07:24:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "52c7bf8fd5f6312e161c6fe20c68edfa90e137eb",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-26 07:24:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9769dce57ee77a6da94da9c824cd923cb9599892",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-11 15:39:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d621cfc19f287afe3b53ee95f4463732d2de342f",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-10-11 15:26:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1c14689e58ebc09098f7c23eec08a314eb17ec76",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-11 14:58:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4a0c5885230b991333569023a767f7cc3a773baf",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-11 14:53:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "650f90b14ecb5dc0160ea61d0620402c075c2f3d",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-11 14:53:50",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "64d01c8e86e0a3b51c270743879a1fe966af0db4",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-11 14:53:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "06fc4c98539ff52b4e4db8c2a69ba0b755d96bf9",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-11 14:51:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0f0a58e91f1c0f21ec7934e2f5e6b54187ed54be",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-11 14:51:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b90f2ec81722662f2f7650e521c362cfe29f8f57",
            "description": "Malicious SSL certificate - DCAgentRMM C&C",
            "timestamp": "2026-10-11 14:51:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "DCAgentRMM",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7fc6c2a32eed69593d705df8d2f29de51da78e0b",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-11 14:47:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "17658c947940cef2209381bda159a44a8f55883c",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-11 07:00:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "2d22783f272d8fb12ff94ac13466fcd9a9a2ccc2",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-10-04 08:00:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fec72b31ad1f9e2e080c83f3964b34fe81e4a8e4",
            "description": "Malicious SSL certificate - NyxarStealer C&C",
            "timestamp": "2026-10-04 07:55:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "NyxarStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "bfc3decb728fc2becb887cc23c6cf46a2fdcbb8d",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-04 07:48:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1c04120f29c25a1e06b4f48651fc9eaaecd45eaa",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-04 07:47:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "07fa3f9a48cdbe0d045c16a741f09237aacf2c3d",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-04 07:43:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "eceadbc9a65119bf8542ba54648dbfd4c46d86ff",
            "description": "Malicious SSL certificate - ParallaxRAT C&C",
            "timestamp": "2026-10-04 07:41:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "ParallaxRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "80a11d8978c116516b3e6e0dabdcd381bc3511a1",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-04 07:37:50",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "465359e97babc5c4e5729e628664281dbc8f1297",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-04 07:23:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "30cc75ff5ee466fba938458513d89d8270a5b882",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-04 07:22:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b292d5884328be709c0c79ffd7c82c3fe9846417",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-04 07:22:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "60fd7f114b0a4015ad7f634223491259bc50ab7d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-04 07:22:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "eabc77465bebeb1b8b4980dbaa185cfcf64b4f92",
            "description": "Malicious SSL certificate - QuasarRAT C&C",
            "timestamp": "2026-10-04 07:21:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "QuasarRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "db7000ad8c148580941840ce41d8efb95f478854",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-09-12 15:04:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "60d55d4ff506bc654814ba6b26308f999766054a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-12 15:03:11",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "93edc2f5b2504b5700af766157b2aa96d1edd20f",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-09-12 15:02:11",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "c78af78d930e82506823c8ececf1140c7035d8ef",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-12 15:01:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "74afa65e38769e7e58835fd799e353c2fea3a209",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-09-12 14:35:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f567b9fc86b00e059bdfea261466360804fbdb38",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-12 13:18:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-12-02 20:45 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-12-02T20:45:42.280225+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 107488,
            "activeSources": 9,
            "criticalAlerts": 46994,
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
                "count": 11644,
                "trend": "stable",
                "percentage": 3
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 3870,
                "trend": "stable",
                "percentage": -7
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
                "count": 39270,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]232[.]51",
                    "1[.]12[.]47[.]107",
                    "1[.]13[.]245[.]241"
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
                "count": 10148,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]1[.]220[.]166",
                    "1[.]100[.]15[.]8",
                    "1[.]12[.]55[.]80"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 3837,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxp://dzisiejszebiezacewydarzenia[.]pl/2513501[.]doc/18a80a/fad0f483-81b2-45c6-ad47-7272058d9cb6",
                    "hxxps://webempresassafra[.]online/",
                    "hxxp://cerosop[.]sbs/"
                ]
            },
            {
                "name": "Vidar",
                "count": 1794,
                "types": [
                    "hash",
                    "url",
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
                "name": "Spamhaus DROP List",
                "count": 1768,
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
        "totalAttacksThisHour": 19946,
        "lastCalculated": "2026-12-02 20:45 IST"
    }
};
