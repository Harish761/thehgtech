// Auto-Generated Threat Intel (Multi-Vendor Dashboard)
// Updated: 2026-11-30T06:07:40.002494+05:30 IST (2026-11-30 00:37 UTC)
// Sources: OpenPhish, Malware Bazaar, Spamhaus DROP, CINS Army, Blocklist.de, URLhaus, ThreatFox, Feodo Tracker, SSL Blacklist
// NOTE: Full IOC lists are stored in GitHub Pages (ioc-data/) and loaded on-demand

window.threatIntelData = {
    "lastUpdated": "2026-11-30T06:07:39.128944+05:30",
    "lastUpdatedFormatted": "Nov 30, 2026 at 06:07 AM IST",
    "lastUpdatedUtc": "2026-11-30 00:37 UTC",
    "comparisonPeriod": "Nov 29 \u2013 Nov 30, 2026",
    "stats": {
        "totalIOCs": 111873,
        "byType": {
            "url": 39854,
            "ip": 56100,
            "hash": 641,
            "domain": 2158,
            "ssl-cert": 11383,
            "ip-range": 1737
        },
        "byVendor": {
            "OpenPhish": 4167,
            "Malware Bazaar": 476,
            "Spamhaus DROP": 1737,
            "CINS Army": 41778,
            "Blocklist.de": 11772,
            "URLhaus": 34528,
            "ThreatFox": 6027,
            "Feodo Tracker": 5,
            "SSL Blacklist": 11383
        },
        "topMalware": [
            {
                "name": "Vidar",
                "count": 1788,
                "types": [
                    "ssl-cert",
                    "url",
                    "hash",
                    "domain"
                ]
            },
            {
                "name": "AsyncRAT",
                "count": 1629,
                "types": [
                    "ssl-cert",
                    "domain",
                    "hash",
                    "ip"
                ]
            },
            {
                "name": "Cobalt Strike",
                "count": 1183,
                "types": [
                    "ip",
                    "hash",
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
                    "ssl-cert",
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
                "name": "OffLoader",
                "count": 578,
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
                "count": 459,
                "types": [
                    "ssl-cert",
                    "ip"
                ]
            },
            {
                "name": "Malware",
                "count": 444,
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
                "indicator": "022cb66ceb0defb1ec512772a91c0edf13dbc86e",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-29 19:22:14",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9e864ca319012abb77cf84fb2cb184311751d1fa",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-29 19:19:09",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "080010c727ab794204a109fee8271e2c28603d07",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-29 19:18:31",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "4a8b95cc5144c38487a37d4b2ffda383f827319c",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-29 07:49:23",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "7f90abd1eda829989c3ac509306166079bbdb275",
                "description": "Malicious SSL certificate - FunStealer C&C",
                "timestamp": "2026-11-29 07:49:23",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "FunStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "f221acb084cec20c94119bf8b7b972bad941e810",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-29 07:44:10",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "ed6e4229fd18fcea7efde8465e6fd531b717d992",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-29 07:43:52",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "fccef6bf642cf2cf648562817b24f7eadc89bd08",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-11-22 07:17:35",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "df20056c51a28bd1401b9108edbddb7120cee489",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-22 07:17:08",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "d58ed8869a314b2d52697142cc8d9d3762318190",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-22 07:15:33",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9c43558bb0f7fe4afdeb6ed73197abe2365589c3",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-11-07 07:52:09",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "f9542c3038dc3632d71c1e3735408c8577e8568a",
                "description": "Malicious SSL certificate - PureRAT C&C",
                "timestamp": "2026-10-31 10:58:29",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "PureRAT",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "3b1a9b1ca40319bdd405d0dd09923c58d250baa0",
                "description": "Malicious SSL certificate - ACRStealer C&C",
                "timestamp": "2026-10-31 08:52:19",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "44c6ec85d52ecb270148701bc655e2af697e010f",
                "description": "Malicious SSL certificate - ACRStealer malware distribution",
                "timestamp": "2026-10-31 08:15:05",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "9d47db624532e58342c036323af03246682b8535",
                "description": "Malicious SSL certificate - ACRStealer malware distribution",
                "timestamp": "2026-10-31 08:14:07",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "ACRStealer",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "d22e586d60cc68c0488c7ede7b46ebc0341cd3ce",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-10-31 08:07:33",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "cf7e51ae64c43d0e0ecf6f00bddb8899f51af644",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-10-31 08:06:36",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "dad953249b7dc6a1491183ca1f790b78038872c8",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-10-09 19:08:42",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "3013447f5f36ed0c97f878cd6106853088a49ef8",
                "description": "Malicious SSL certificate - Vidar C&C",
                "timestamp": "2026-10-09 18:40:04",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "Vidar",
                "confidence": "High"
            },
            {
                "type": "ssl-cert",
                "indicator": "3f7c12ee118bce0a51bcb4c1896fa9a79b30bfb7",
                "description": "Malicious SSL certificate - PureRAT C&C",
                "timestamp": "2026-10-09 14:57:51",
                "source": "SSL Blacklist",
                "sourceUrl": "https://sslbl.abuse.ch/",
                "analysisTime": "2026-11-30 06:07 IST",
                "tags": [
                    "ssl",
                    "certificate",
                    "c2"
                ],
                "addedAt": "2026-11-30T06:07:36.136739+05:30",
                "campaign": "PureRAT",
                "confidence": "High"
            }
        ],
        "lastUpdated": "2026-11-30T06:07:39.128944+05:30",
        "lastUpdatedFormatted": "Nov 30, 2026 at 06:07 AM IST",
        "lastUpdatedUtc": "2026-11-30 00:37 UTC"
    },
    "vendors": {
        "OpenPhish": {
            "description": "Real-time phishing URL feed updated every 15 minutes. Tracks active phishing sites targeting major brands and financial institutions.",
            "website": "https://openphish.com/",
            "updateFrequency": "Every 15 minutes",
            "iocCount": 4167,
            "iocDataUrl": "https://thehgtech.com/ioc-data/openphish.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 4167,
                "newInLastHour": 300,
                "lastUpdate": "2026-11-30 00:37 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "url"
            ],
            "sampleIndicators": [
                "hxxps://allegro[.]pl-oferta802389426[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il",
                "hxxps://allegro[.]pl-oferta-9312-39123-342132-2312[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il",
                "hxxps://vinted[.]pl-oferta-9312-39123-342132-2312[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il",
                "hxxp://att-1079[.]weeblysite[.]com/",
                "hxxp://smnx2-3zv-d9jo-i4jjt-05-10-2026-hh[.]pages[.]dev/"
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
                "lastUpdate": "2026-11-30 00:37 UTC",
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
            "iocCount": 1737,
            "iocDataUrl": "https://thehgtech.com/ioc-data/spamhaus-drop.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 1737,
                "newInLastHour": 18,
                "lastUpdate": "2026-11-30 00:37 UTC",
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
            "iocCount": 41778,
            "iocDataUrl": "https://thehgtech.com/ioc-data/cins-army.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 41778,
                "newInLastHour": 15000,
                "lastUpdate": "2026-11-30 00:37 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]117[.]232[.]51",
                "1[.]14[.]3[.]170",
                "1[.]170[.]195[.]220",
                "1[.]189[.]41[.]213",
                "1[.]189[.]82[.]235"
            ]
        },
        "Blocklist.de": {
            "description": "IPs conducting SSH brute-force attacks. Community-reported attackers targeting SSH services.",
            "website": "https://www.blocklist.de/",
            "updateFrequency": "Hourly",
            "iocCount": 11772,
            "iocDataUrl": "https://thehgtech.com/ioc-data/blocklist-de.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11772,
                "newInLastHour": 4244,
                "lastUpdate": "2026-11-30 00:37 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ip"
            ],
            "sampleIndicators": [
                "1[.]1[.]220[.]166",
                "1[.]117[.]70[.]64",
                "1[.]117[.]72[.]220",
                "1[.]12[.]252[.]163",
                "1[.]12[.]55[.]80"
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
                "lastUpdate": "2026-11-30 00:37 UTC",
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
                "lastUpdate": "2026-11-30 00:37 UTC",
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
                "lastUpdate": "2026-11-30 00:37 UTC",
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
            "iocCount": 11383,
            "iocDataUrl": "https://thehgtech.com/ioc-data/ssl-blacklist.json",
            "isStale": false,
            "feedStatus": "active",
            "stats": {
                "total": 11383,
                "newInLastHour": 250,
                "lastUpdate": "2026-11-30 00:37 UTC",
                "isStale": false,
                "feedStatus": "active"
            },
            "types": [
                "ssl-cert"
            ],
            "sampleIndicators": [
                "022cb66ceb0defb1ec512772a91c0edf13dbc86e",
                "9e864ca319012abb77cf84fb2cb184311751d1fa",
                "080010c727ab794204a109fee8271e2c28603d07",
                "4a8b95cc5144c38487a37d4b2ffda383f827319c",
                "7f90abd1eda829989c3ac509306166079bbdb275"
            ]
        }
    },
    "overview": [
        {
            "type": "ssl-cert",
            "indicator": "022cb66ceb0defb1ec512772a91c0edf13dbc86e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-29 19:22:14",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9e864ca319012abb77cf84fb2cb184311751d1fa",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-29 19:19:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "080010c727ab794204a109fee8271e2c28603d07",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-29 19:18:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4a8b95cc5144c38487a37d4b2ffda383f827319c",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-29 07:49:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7f90abd1eda829989c3ac509306166079bbdb275",
            "description": "Malicious SSL certificate - FunStealer C&C",
            "timestamp": "2026-11-29 07:49:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "FunStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f221acb084cec20c94119bf8b7b972bad941e810",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-29 07:44:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ed6e4229fd18fcea7efde8465e6fd531b717d992",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-29 07:43:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fccef6bf642cf2cf648562817b24f7eadc89bd08",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-11-22 07:17:35",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "df20056c51a28bd1401b9108edbddb7120cee489",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-22 07:17:08",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d58ed8869a314b2d52697142cc8d9d3762318190",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-22 07:15:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9c43558bb0f7fe4afdeb6ed73197abe2365589c3",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-11-07 07:52:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f9542c3038dc3632d71c1e3735408c8577e8568a",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-31 10:58:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3b1a9b1ca40319bdd405d0dd09923c58d250baa0",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-10-31 08:52:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "44c6ec85d52ecb270148701bc655e2af697e010f",
            "description": "Malicious SSL certificate - ACRStealer malware distribution",
            "timestamp": "2026-10-31 08:15:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9d47db624532e58342c036323af03246682b8535",
            "description": "Malicious SSL certificate - ACRStealer malware distribution",
            "timestamp": "2026-10-31 08:14:07",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d22e586d60cc68c0488c7ede7b46ebc0341cd3ce",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-31 08:07:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "cf7e51ae64c43d0e0ecf6f00bddb8899f51af644",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-31 08:06:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "dad953249b7dc6a1491183ca1f790b78038872c8",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-09 19:08:42",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3013447f5f36ed0c97f878cd6106853088a49ef8",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-09 18:40:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "3f7c12ee118bce0a51bcb4c1896fa9a79b30bfb7",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-10-09 14:57:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f1007872f795727c952c1f2b20966ec193b646a4",
            "description": "Malicious SSL certificate - MATCHBOIL C&C",
            "timestamp": "2026-10-09 09:14:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "MATCHBOIL",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f1d3bed8c625dc1785842ced7f1cf6aadb85942a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-09 09:11:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f9ec94288d3a56dcecced514f673587156167472",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-09 06:11:50",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d89e701e024880cfd5f20e3f6ca748ee002f6bcd",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-02 08:24:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ff21ba4cde93cf84c7160e7bbf2d54a236e3f0ba",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-10-02 08:21:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5a0eb0b51d758eeb090d150a8664bafbcaa4bc3d",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-10-02 08:11:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b243f74faeb0e8cf30b79e84c846f40b31ce5f55",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-10-02 08:11:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "894348a13bd989cadc0e7dab223b2d98dd2a2a8f",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-17 18:45:25",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "633df5171fe70f3fed9d56136ebfa187879b4fb6",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-17 18:44:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "96d6ce0654736e23138f54e29acbdb72ed65b5c2",
            "description": "Malicious SSL certificate - XWorm C&C",
            "timestamp": "2026-09-17 16:36:56",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "XWorm",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0e764db7ce91a22898f0083832b93da4d3b5d19e",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-17 14:57:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "56054f201f4b39e290583877f7cc026f0649605f",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-09-17 14:36:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "35f9f438c4787030939c64cb858a48b7bed8c69d",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-17 13:34:23",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "513c67627217e9e62bf86dad646acdccca6bae7d",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-17 13:32:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a2ff80e27a773bd7505ce4ecad1b5bb136b78e30",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-17 13:28:01",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a6849935d34ec88563267dcc290945712a22a382",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-17 13:27:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9523fa2cadc7c0e46d0f22350939737b8a85d3e6",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-17 13:27:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "66e45265f8da905b7538b0a81f1ec9b54ea12dd9",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-17 13:26:32",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "8a6c4a35948fff86f02ab87ac8ea353ddc3f8a8e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-17 13:25:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "aee6dc1596aba77bde72f0b66a8c32785c6b8e18",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-09-17 13:24:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1888b7695f250f9d18e89b7c2da95e4979b65044",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-09-17 13:24:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9d11e28c5eacd4bd250c9015c9dd1ba40e7e138b",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-09-17 13:22:20",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9ed32abf115bfd4fd041c03a567c44579db4ed4a",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-09-17 13:21:52",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "81b9727d11b0493a919a8faa01815430a0dddef2",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-17 13:21:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7f87bd5bde3e0a713e8554f419f7c80768c5ea60",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-17 13:19:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9700462dfd419d0295b2753079208e939a853dce",
            "description": "Malicious SSL certificate - AsyncRAT C&C",
            "timestamp": "2026-09-17 13:18:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "AsyncRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "45082929b125b5fb1336345d27ace6b7b85d1f77",
            "description": "Malicious SSL certificate - MiniRMM C&C",
            "timestamp": "2026-09-17 13:16:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "MiniRMM",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "f419fdfce448a7313ebd93fe4d93ea7d07a1e56d",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-17 13:01:28",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4a5cf0f4e8da154ed1c60ba064f0e733ce9c373e",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-10 13:47:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "da016d8c7ef2176f549cd35927d92a6d9cc9e253",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-10 05:58:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "199e1fd0a2f1c805aae75b33803d0e27b874b892",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-09-10 05:57:16",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5df1d8183a0c35eed21884c00e84299ded6ece0c",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-10 05:54:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ad1e251a18db0657b238f75305b312593a6276a4",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-10 05:54:46",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "28f2252914fd660fb663fae3995bfa2202285cfe",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-09-10 05:53:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "048bd151ab0a9c0add6d5bba9dc73521e42d9a20",
            "description": "Malicious SSL certificate - AsyncRAT C&C",
            "timestamp": "2026-09-10 05:52:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "AsyncRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4157992dbca11ebbe0938db99c79c0769ff4e1b1",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-09-03 06:13:51",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5e9de84aab8968d3a10710904a0844d0c360d2a8",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-03 05:31:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d2ea1d53e2027b0378fa9346965edbcc0215e251",
            "description": "Malicious SSL certificate - DCRat C&C",
            "timestamp": "2026-09-02 15:54:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "DCRat",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "dcd0ddb2675731126703bc235532e2fe60457b2a",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-09-02 15:53:43",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "145f0fa0f6134e66fa5c80989c13987baf799bda",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-09-02 13:22:02",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5df6480942779ca755ba42db5446f6492a3bb99b",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-26 12:56:40",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b73835be5d6f7dbb40f9df1347745bbb0963783c",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-26 12:56:09",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "a4a31d169043dc65fd2b36a0352564244c820b1d",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-08-26 08:33:17",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "aaf31b3f7acfe6dc859d1b6269c7e17337a61fd7",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-26 07:29:33",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b0dfb9c6353dc65a3b503bcb2258db457c5b5947",
            "description": "Malicious SSL certificate - Malware C&C",
            "timestamp": "2026-08-26 07:28:47",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Malware",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "674a11078348ede85c2e978063a1eb6ea1dbfd81",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-26 07:21:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "efed7c2a381b7d580caf89354c93991ac2de65b3",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-26 07:21:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "e265df346af246b4a57b638872957cacce04f289",
            "description": "Malicious SSL certificate - DumplingsRAT C&C",
            "timestamp": "2026-08-26 07:07:39",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "DumplingsRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0f4085482fb0664e22b9dc962bd87184a2048e28",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-08-26 06:56:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "eedeb11bc67df6c7b7a714512a59dc346c1b4271",
            "description": "Malicious SSL certificate - Socks5Systemz C&C",
            "timestamp": "2026-08-26 06:55:24",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Socks5Systemz",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "687928f5bd90cb243f29760de8d299236de2cadf",
            "description": "Malicious SSL certificate - PureRAT C&C",
            "timestamp": "2026-08-19 17:56:30",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "9ba597b7a850fe598927a226f6ab2efd3050ff95",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 16:49:31",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "16545697d78cbada6dac236b73dbeff19c9035d1",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-19 16:48:57",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "5e7110d4c25e3aef153d9d38610550ad510f23cf",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 15:15:21",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0b92ba05df90855d90170858ba91680d33f76e0f",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 15:15:05",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0b7abd7fefffcfe53a7ae01594e23d9488a214b4",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 15:15:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fca24c810592604f11de7dc12dc790c91cc118df",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 15:14:55",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "abacd13c43005d6868d9b586e029a1d6a74e1470",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 15:14:50",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "01b9a51320b270b527c744a7ebc9f9bc68a94f81",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 15:14:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ab43d834686476fef1094bb0f9c5eef7d0bcd2f9",
            "description": "Malicious SSL certificate - SparkRAT C&C",
            "timestamp": "2026-08-19 15:14:12",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "SparkRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fb23354c98647902b717bbcc68657256a5dddd37",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-08-19 14:45:34",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ab53f86d2ce32d9306f431e8e82f39cb31f48a53",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 09:10:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "304062e0d9d93dad14b84554abb56fd3af8266ff",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 09:09:29",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4442db8ed5780616c630362ab45b8e59f40a2e5a",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 09:08:27",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "173cb58c2538a3e2fccf3f3ae72b5713e4f810a3",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-08-19 08:25:36",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "79e9e22d16866b1126c524c08afda88a225d6545",
            "description": "Malicious SSL certificate - ACRStealer C&C",
            "timestamp": "2026-08-19 06:57:53",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ACRStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "ff4362ad98a2821b067bc4ae0624b7da832aad83",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-19 06:47:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "030279988932ee4115de7e6e8cdeb91927c078db",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-19 06:44:45",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4a6e8bfafdb4754d3fbc09a01e52a88d9d4dd57c",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-19 06:43:00",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "b72b8c162f5b2fe045e0445f9be1937d98279092",
            "description": "Malicious SSL certificate - OffLoader C&C",
            "timestamp": "2026-08-19 06:38:26",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "OffLoader",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "7f44d36f1f6bd375ba4e4a7866328a76047ce498",
            "description": "Malicious SSL certificate - AsyncRAT C&C",
            "timestamp": "2026-08-19 06:37:22",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "AsyncRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "57dd505a5d745deaa32411f3f7e247e6795164a5",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 06:35:10",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4f6db5622e97cb304f7a739d60c8c3acba13f260",
            "description": "Malicious SSL certificate - Stealc C&C",
            "timestamp": "2026-08-19 06:33:54",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Stealc",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "4c7132f9c8bfa60751049644820c6f3a90884ff2",
            "description": "Malicious SSL certificate - RatonRAT C&C",
            "timestamp": "2026-08-19 06:31:19",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "RatonRAT",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "fd6a25dcc16de5e9b0a4563f8d8c94a5941bf437",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 06:26:59",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "50c542ca788f012319a8f72453ae5431e0213a4f",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-19 06:25:15",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "09f261bec38f8f17f3aba55d8f24e0c11236de40",
            "description": "Malicious SSL certificate - PureLogsStealer C&C",
            "timestamp": "2026-08-19 06:24:49",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "PureLogsStealer",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "0a2f52fe0e41f4fa2154a7a42134187aa23b6289",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 06:22:37",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "1e7d6c983d80311dcecc580135dcc216732fd478",
            "description": "Malicious SSL certificate - Vidar C&C",
            "timestamp": "2026-08-19 06:13:44",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "Vidar",
            "confidence": "High"
        },
        {
            "type": "ssl-cert",
            "indicator": "d45abb7b4fc7a67b785708f4ba88c080b3d0207c",
            "description": "Malicious SSL certificate - ConnectWise C&C",
            "timestamp": "2026-08-19 06:04:04",
            "source": "SSL Blacklist",
            "sourceUrl": "https://sslbl.abuse.ch/",
            "analysisTime": "2026-11-30 06:07 IST",
            "tags": [
                "ssl",
                "certificate",
                "c2"
            ],
            "addedAt": "2026-11-30T06:07:36.136739+05:30",
            "campaign": "ConnectWise",
            "confidence": "High"
        }
    ],
    "dailySummary": {
        "stats": {
            "totalIndicators": 111873,
            "activeSources": 9,
            "criticalAlerts": 46978,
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
                "count": 11628,
                "trend": "stable",
                "percentage": 2
            },
            {
                "category": "Botnet",
                "count": 4297,
                "trend": "stable",
                "percentage": 0
            },
            {
                "category": "Phishing",
                "count": 4170,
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
                "count": 41778,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]117[.]232[.]51",
                    "1[.]14[.]3[.]170",
                    "1[.]170[.]195[.]220"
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
                "count": 11772,
                "types": [
                    "ip"
                ],
                "sampleIndicators": [
                    "1[.]1[.]220[.]166",
                    "1[.]117[.]70[.]64",
                    "1[.]117[.]72[.]220"
                ]
            },
            {
                "name": "Generic Phishing",
                "count": 4138,
                "types": [
                    "url"
                ],
                "sampleIndicators": [
                    "hxxps://allegro[.]pl-oferta802389426[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il",
                    "hxxps://allegro[.]pl-oferta-9312-39123-342132-2312[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il",
                    "hxxps://vinted[.]pl-oferta-9312-39123-342132-2312[.]sbs/sony-alpha-6000-z-obiektywem-i-t/hsua8il"
                ]
            },
            {
                "name": "Vidar",
                "count": 1788,
                "types": [
                    "ssl-cert",
                    "url",
                    "hash",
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
                "count": 1737,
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
                    "ssl-cert",
                    "domain",
                    "hash",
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
                    "ip",
                    "hash",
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
        "fastestRisingThreat": "Vidar",
        "totalAttacksThisHour": 19817,
        "lastCalculated": "2026-11-30 06:07 IST"
    }
};
