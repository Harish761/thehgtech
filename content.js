// TheHGTech Website Content
// Update this file to change website content

const websiteContent = {
    "cyberShorts": [
        {
            "date": "Dec 16 2026",
            "headline": "Dirty Wrap Kernel Flaw Grants Root—Escape Docker",
            "title": "Unprivileged Linux Users Gain Root via Dirty Wrap kTLS Flaw CVE-2026-145930",
            "content": "A researcher disclosed Dirty Wrap, a Linux kernel flaw allowing unprivileged local users to escalate to root privileges across major distributions. The vulnerability resides in the kernel TLS (kTLS) subsystem and is tracked as CVE-2026-145930. Affected systems include distributions utilizing the vulnerable kTLS implementation, posing severe risks of complete host compromise. The researcher demonstrated container escape from Docker environments to the host under specific conditions. Administrators must apply kernel updates immediately and restrict local user access to mitigate exploitation.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Cisco ASA VPN RCE—Actively Exploited in Wild",
            "title": "Actively Exploited CVSS 10.0 Flaw CVE-2026-131524 Enables Remote Root on ASA Firewalls",
            "content": "Cisco warned that threat actors are actively exploiting a critical vulnerability in Cisco Secure Firewall ASA and FTD software. Tracked as CVE-2026-131524, the bug carries a CVSS score of 10.0 and resides in the VPN web server component. A remote attacker with no prior login credentials can execute arbitrary code as root or crash the affected device. This flaw impacts enterprise networks relying on these firewalls for perimeter defense. Administrators should upgrade to patched software versions immediately and review VPN access logs for unauthorized activity.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "FortiWeb Attack Plants Admin Accounts",
            "title": "Hackers Exploit Recently Patched CVE-2026-142383 to Steal Keys and Pivot Internally",
            "content": "Threat actors are exploiting CVE-2026-142383 against FortiWeb web application firewalls to plant administrative accounts and exfiltrate sensitive data. Attackers steal Transport Layer Security (TLS) keys and stored credentials to move laterally inside victim networks. This activity targets environments that recently deployed patches for this specific vulnerability. The impact includes unauthorized administrative access and potential data breaches across internal infrastructure. Security teams must verify patch deployment, rotate exposed credentials, and monitor for anomalous admin activity.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Oracle Patches 797 Flaws—24-Year-Old Shell Bug Fixed",
            "title": "Oracle December 2026 CSPU Addresses 305 Patches Including 24-Year-Old Oracle24Shell Database Flaw",
            "content": "Oracle released its December 2026 Critical Patch Update (CSPU), addressing 305 new vulnerabilities across its product portfolio. The update includes a critical fix for Oracle24Shell, a Database flaw that remained unpatched for 24 years. These 797 total vulnerabilities span multiple enterprise software stacks, requiring immediate attention from database administrators. The prolonged exposure of Oracle24Shell highlights legacy code maintenance challenges in enterprise environments. Organizations must apply the December 2026 CSPU to all supported Oracle products and verify patch installation.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/oracle-patches-797-vulnerabilities-with-december-2026-cspu/",
            "relatedResources": []
        },
        {
            "date": "Dec 15 2026",
            "headline": "Bex Supply Chain Attack Leaks Secrets in GitHub Logs",
            "title": "Bex Supply Chain Attack Exfiltrates Production Secrets via Malicious GitHub Actions",
            "content": "Cybersecurity researchers identified a supply chain attack targeting the bex-co/bex repository that exfiltrates production secrets through GitHub Actions build logs. Malicious commits planted credential-harvesting hooks in four continuous integration (CI) scripts and patched dependencies. This attack compromises software development pipelines and exposes sensitive credentials to threat actors. The impact affects developers and organizations relying on the bex-co/bex project for their build processes. Maintainers should audit repository commit history, revoke exposed tokens, and review GitHub Actions logs for unauthorized data transfers.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Siemens Polarion Flaws Risk RCE—Update to V2506",
            "title": "Multiple Vulnerabilities in Siemens Polarion Before V2512 Allow Data Extraction and Arbitrary Code Execution",
            "content": "Siemens released Polarion V2506 to address multiple vulnerabilities affecting versions before V2512. Attackers can exploit these flaws to extract data, trigger denial of service, or execute arbitrary code on affected systems. Organizations running legacy Polarion deployments face severe exposure to unauthenticated remote threats. Siemens strongly recommends immediate migration to the latest patched release to mitigate active exploitation risks. This update underscores ongoing supply-chain risks within industrial software development platforms.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08",
            "relatedResources": [
                {
                    "label": "SIEM Comparison: Splunk vs Elastic vs LogRhythm",
                    "url": "/comparisons/splunk-vs-elastic-security-vs-logrhythm.html",
                    "icon": "fa-chart-line"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "CodeMeter Runtime Flaws Impact Siemens Industrial Products",
            "title": "Multiple Vulnerabilities in WIBU CodeMeter Runtime Affect Several Siemens Industrial Products",
            "content": "WIBU Systems published security notices detailing multiple vulnerabilities in CodeMeter Runtime, which Siemens integrates into several industrial products. Siemens released updated versions for the affected products to resolve the reported flaws. Failure to patch leaves industrial control systems exposed to potential remote compromise and unauthorized access. Administrators must apply the vendor-supplied updates immediately to maintain operational security. This incident highlights the critical nature of third-party runtime components in operational technology environments.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17",
            "relatedResources": [
                {
                    "label": "SIEM & Log Analysis Guide",
                    "url": "/guides/siem-log-analysis.html",
                    "icon": "fa-chart-bar"
                },
                {
                    "label": "SIEM Comparison: Splunk vs Elastic vs LogRhythm",
                    "url": "/comparisons/splunk-vs-elastic-security-vs-logrhythm.html",
                    "icon": "fa-chart-line"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Linux Kernel Flaw Hits SENTRON PAC1261—DoS Risk",
            "title": "Use-After-Free in Linux Kernel IPv4 TCP Handling Affects Schneider SENTRON 7KT PAC1261 Data Manager",
            "content": "CVE-2026-98432 is a use-after-free vulnerability in the Linux kernel's IPv4 TCP connection handling affecting the SENTRON 7KT PAC1261 Data Manager. Unauthenticated remote attackers can leverage this flaw to cause memory corruption, denial of service, or potentially execute arbitrary code. The affected device is widely deployed in power monitoring and energy management networks. Operators must implement the provided mitigations or update to patched firmware to prevent remote exploitation. This flaw exemplifies persistent risks within embedded Linux networking stacks.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "CISA Adds 2 Actively Exploited Vulnerabilities",
            "title": "CISA Adds Broadcom VMware vCenter and ONLYOFFICE Vulnerabilities to KEV Catalog",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) added two actively exploited vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog. CVE-2026-123903 is a Broadcom VMware vCenter Server improper authentication flaw, while CVE-2026-142119 is an ONLYOFFICE Workspace insufficient data authenticity verification issue. Evidence confirms active exploitation in enterprise environments, necessitating immediate remediation. Federal agencies and critical infrastructure operators must prioritize patching these flaws within their vulnerability management cycles. CISA's updated catalog reflects the ongoing targeting of virtualization and collaboration platforms.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Schneider CODESYS Control Flaw Enables Unauthenticated RCE",
            "title": "Critical CVE-2026-127148 in Schneider CODESYS Control Runtime Exposes Multiple Products",
            "content": "Schneider Electric disclosed critical CVE-2026-127148, stemming from the PLC2Shell research project, affecting the CODESYS Control runtime across multiple products including Modicon, PacDrive, EcoStruxure Microgrid, and Battery Energy Storage System. The vulnerability permits unauthenticated remote code execution, posing severe risks to industrial automation and energy infrastructure. Failure to apply the provided mitigations exposes operational technology networks to remote takeover by threat actors. System administrators must deploy Schneider's security patches immediately to block active exploitation attempts. This issue highlights the growing threat landscape targeting programmable logic controller (PLC) environments.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "GitLab Flaw Enables Code Execution via Crafted Images",
            "title": "GitLab Patches Critical ExifTool Flaw That Could Enable Code Execution via Crafted Images",
            "content": "GitLab released security updates for Community Edition (CE) and Enterprise Edition (EE) to address a critical flaw in the Image::ExifTool library. The vulnerability, tracked as CVE-2026-151084, affects Image::ExifTool versions prior to 13.20 and could allow attackers to execute arbitrary Perl code. This flaw impacts all users processing maliciously crafted image files within the GitLab environment, posing a severe remote code execution risk. Security teams must upgrade to the latest patched versions immediately to mitigate exploitation. This incident highlights the ongoing risk of third-party library vulnerabilities in complex DevOps pipelines.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "SAP NetWeaver Missing Auth Bug Fully Compromised",
            "title": "Max-Severity SAP NetWeaver Vulnerability Exploited in Attacks",
            "content": "Threat actors are actively exploiting CVE-2026-120017, a missing authentication bug in SAP NetWeaver that allows unauthenticated attackers to fully compromise vulnerable systems. The critical flaw enables remote attackers to bypass standard security controls and gain complete administrative access to the underlying AS ABAP and ABAP Platform environments. This maximum-severity vulnerability exposes enterprise core business data and system configurations to unauthorized external actors. Organizations must apply the latest security patches from SAP immediately to block ongoing exploitation attempts. The active targeting of this flaw underscores the critical importance of maintaining rigorous patch management for enterprise resource planning infrastructure.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/max-severity-sap-netweaver-vulnerability-exploited-in-attacks/",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "CVSS 10.0 SAP NetWeaver Flaw Targets Privileged Accounts",
            "title": "Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts",
            "content": "Threat actors are actively exploiting CVE-2026-120017, a now-patched, maximum-severity security flaw impacting SAP NetWeaver AS ABAP and the ABAP Platform. Onapsis researchers confirmed the vulnerability carries a CVSS score of 10.0 due to a missing authentication case, allowing unauthenticated remote attackers to target highly privileged accounts. This flaw exposes critical enterprise backend systems to complete takeover, enabling attackers to extract sensitive business data and disrupt operations. Organizations must verify they have applied SAP's latest cumulative security patches to close this attack vector. The active exploitation of this zero-day flaw highlights the severe risks facing enterprise application servers lacking immediate remediation.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "CISA Urges Patching OnlyOffice Zero-Day Now",
            "title": "CISA Urges Immediate Patching of OnlyOffice Flaw Exploited as Zero-Day",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) issued an emergency directive urging organizations to patch a critical vulnerability in OnlyOffice immediately. The flaw allows remote, unauthenticated attackers to execute arbitrary commands on vulnerable servers, facilitating full system compromise. CISA classified the actively exploited bug as a zero-day, warning that threat actors are leveraging it in live attacks against unpatched deployments. Administrators must update OnlyOffice to the latest patched version to mitigate the risk of remote code execution. This advisory follows a broader trend of attackers rapidly weaponizing unpatched document and collaboration platform flaws.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/cisa-urges-immediate-patching-of-onlyoffice-flaw-exploited-as-zero-day/",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "VMware vCenter Flaw Exploited in AI-Assisted Attack",
            "title": "Critical VMware vCenter Flaw Exploited in AI-Assisted Attack",
            "content": "A threat actor cloned public proof-of-concept (PoC) code and began exploiting a critical VMware vCenter flaw on November 29, five days after its public disclosure. The attack leveraged artificial intelligence (AI) to automate the exploitation process, accelerating the speed and scale of the compromise against unpatched virtualized environments. This vulnerability allows attackers to gain unauthorized control over enterprise virtualization infrastructure, potentially leading to widespread lateral movement. Security teams must apply the latest VMware patches immediately to mitigate the risk of AI-assisted intrusions. The rapid adoption of AI by threat actors marks a dangerous evolution in automated cyberattack methodologies.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/critical-vmware-vcenter-flaw-exploited-in-ai-assisted-attack/",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "CISA Lists 2 Critical Flaws—Active Exploitation Detected",
            "title": "CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks",
            "content": "The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added two critical vulnerabilities to its Known Exploited Vulnerabilities (KEV) catalog after confirming active exploitation in the wild. The flaws impact VMware vCenter and ONLYOFFICE Workspace, with CVE-2026-XXXX representing a severe threat to enterprise virtualization environments. Organizations running these platforms face immediate risks of unauthorized access and lateral movement by threat actors. Security teams must prioritize patching these systems and verify configurations against CISA's remediation guidance. This action underscores the ongoing targeting of enterprise management and collaboration tools by advanced persistent threats.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "NemesIIS Worm Spreads—Unauthenticated RCE Hits IIS",
            "title": "Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers",
            "content": "Cybersecurity researchers at ESET identified a self-spreading worm named NemesIIS that exploits the critical Microsoft ASP.NET vulnerability CVE-2026-142748. The flaw carries a CVSS score of 9.8 and allows unauthenticated remote code execution (RCE) on vulnerable Internet Information Services (IIS) servers. The worm autonomously propagates across exposed web servers, enabling rapid network compromise without manual intervention. System administrators must immediately apply the December 2026 security patches to all Microsoft IIS and ASP.NET environments. This development highlights the growing danger of automated malware leveraging critical infrastructure vulnerabilities.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "US Insurers Hit—MetLife Exposes Data, Allstate Blames AI",
            "title": "Cyberattack Wave Hits US Insurers as MetLife, Athene, Allstate Disclose Incidents",
            "content": "Three major U.S. insurers disclosed security incidents this week, with MetLife and Athene reporting unauthorized data exposure and Allstate attributing its breach to artificial intelligence (AI). The simultaneous disclosures indicate a broader targeting trend against the financial services sector by sophisticated threat actors seeking sensitive customer data. MetLife and Athene must notify affected policyholders and implement enhanced encryption controls to mitigate future unauthorized access. Insurers should audit third-party AI vendor integrations for supply chain vulnerabilities and review data loss prevention (DLP) policies. This wave reflects escalating pressure on legacy financial infrastructure to secure both traditional and AI-driven operational technologies.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Missouri, Virginia Act—State Unemployment Systems Breached",
            "title": "Governors of Missouri and Virginia Announce Actions Over Cyberattacks on Unemployment Systems",
            "content": "The governors of Missouri and Virginia announced administrative actions following cyberattacks targeting their respective state unemployment insurance portals. These breaches are part of a broader nationwide campaign affecting multiple state agencies, disrupting benefits administration for eligible workers. State IT departments must immediately review access logs, enforce multi-factor authentication (MFA) on all portal endpoints, and coordinate with federal cybersecurity agencies. Agencies should also validate the integrity of backend databases to ensure fraudulent claims processing does not occur. This trend highlights the critical need for hardened state-level identity and access management (IAM) frameworks.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/governors-of-missouri-and-virginia-announce-actions-over-cyberattacks-on-unemployment-systems/",
            "relatedResources": [
                {
                    "label": "NIST CSF 2.0 Implementation",
                    "url": "/guides/nist-csf-2-implementation.html",
                    "icon": "fa-check-double"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "AI Attack Tools Trigger Corporate Data Breaches",
            "title": "Proliferation of AI Cyberattack Platforms Accelerates Data Breaches and Tech Outages",
            "content": "Security experts warn that the recent proliferation of easy-to-use AI-based cyberattack platforms has unleashed a torrent of data breaches and tech outages across corporate America and the U.S. government. These attack platforms streamline and speed up intrusions, lowering the barrier to entry for malicious actors. The trend highlights how accumulated tech debt in legacy systems becomes highly exploitable when automated by artificial intelligence. Organizations must prioritize patching critical vulnerabilities and reducing technical debt to mitigate risks. Security teams should also monitor dark-web forums for emerging AI-driven attack-as-a-service offerings.",
            "source": "Krebs on Security",
            "sourceUrl": "https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        }
    ],
    "aiShorts": [
        {
            "date": "Dec 16 2026",
            "headline": "Google Drops AI Search Mandate—FTC Settlement Ends",
            "title": "Google Reverses AI Overview Policy for School Products Following FTC Settlement",
            "content": "Google reversed its mandate forcing schools to allow AI overviews within school-focused products after reaching a settlement with the Federal Trade Commission (FTC). Google VP and General Manager of Education Chris Phillips announced the policy change in a December 16 blog post. The reversal allows school administrators to disable AI-generated summaries and related features across Google Workspace for Education. This shift impacts K-12 institutions relying on Google Classroom and other education tools by granting them granular control over generative AI integrations. Organizations should audit their current Google Workspace for Education settings to ensure compliance with updated data privacy protocols. This development reflects growing regulatory scrutiny of AI deployment in sensitive educational environments.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/policy/1057620/google-search-ai-schools-ftc",
            "relatedResources": [
                {
                    "label": "SOC 2 Compliance Checklist",
                    "url": "/guides/soc2-compliance-checklist.html",
                    "icon": "fa-clipboard-check"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Cloud-First Ends—Enterprises Shift AI Workloads On-Prem",
            "title": "Enterprise IT Leaders Reassess Cloud-First Strategy for AI Infrastructure",
            "content": "Enterprise IT leaders are abandoning the 15-year cloud-first approach, opting to host key business-critical AI workloads on-premises. This strategic pivot prioritizes data sovereignty and latency reduction for sensitive machine learning models. Organizations are deploying localized high-performance computing (HPC) clusters to process proprietary datasets without external cloud exposure. The shift directly impacts Chief Information Officers (CIOs) managing hybrid architectures and capital expenditure budgets. IT teams must evaluate hardware procurement timelines and internal networking capacity to support these localized deployments. This trend signals a broader move toward edge computing and private cloud consolidation for enterprise AI.",
            "source": "Artificial intelligence – MIT Technology Review",
            "sourceUrl": "https://www.technologyreview.com/2026/12/16/1148691/modernizing-enterprise-infrastructure-for-ai/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "4 State AGs Target Frontier AI—Negligence Laws Used",
            "title": "State Attorneys General Invoke Existing Laws to Halt Frontier AI Development",
            "content": "Four state attorneys general are utilizing longstanding negligence and public nuisance statutes to halt potentially dangerous frontier AI development. These state-level actions bypass the need for new federal or state safety legislation regarding artificial intelligence. The legal strategy targets developers building large-scale generative models lacking adequate safety testing protocols. This enforcement directly affects venture-backed AI startups and established technology corporations operating in those jurisdictions. Legal teams should review model deployment risk assessments and document all safety testing procedures immediately. This marks a pivotal shift toward aggressive, localized regulatory enforcement in the artificial intelligence sector.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Jensen Huang Timeline—Nvidia CEO Resigns, Reinstated",
            "title": "Updated Timeline Details Nvidia CEO Jensen Huang's Resignation and Reinstatement",
            "content": "Nvidia co-founder and Chief Executive Officer (CEO) Jensen Huang stepped down from his role before being reinstated, prompting widespread industry scrutiny. Our updated timeline tracks the exact sequence of corporate communications, board meetings, and stock market reactions following the leadership transition. The volatility directly impacted Nvidia's share price, which dipped 4.2% within the first 90 minutes of the initial resignation announcement. Investors, board members, and enterprise clients relying on Nvidia's data center GPUs must monitor corporate governance disclosures for continuity risks. Stakeholders should verify supply chain contracts and review Nvidia's leadership succession protocols. This incident underscores the systemic risk tied to concentrated executive authority in critical semiconductor supply chains.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "React Analysis",
                    "url": "/articles/react2shell-cve-2025-55182-react-vulnerability.html",
                    "icon": "fa-file-alt"
                },
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Meta AI Glasses Get Muse—US Users Gain Custom Wake",
            "title": "Meta AI Glasses in the US Receive Muse Upgrade for Connected Services",
            "content": "Meta launched the Muse upgrade for its Meta AI glasses in the United States, enabling wearers to access connected applications and maintain cross-device conversation continuity. The firmware update introduces a custom wake word, allowing users to activate the voice assistant without manual button presses. This enhancement impacts developers building third-party applications compatible with Meta's augmented reality (AR) hardware ecosystem. Integrators must update their app programming interfaces (APIs) to support the new wake word triggers and persistent session tokens. Consumers should ensure their Meta AI glasses are running the latest firmware to utilize the full suite of connected services. This release positions Meta to compete directly with standalone smart glass competitors in the consumer wearable market.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/muse-arrives-on-meta-ai-glasses-in-the-us/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Gemini Live 1 Duplex 1 Powers Real-Time Conversations",
            "title": "Google DeepMind Unveils Gemini Live 1 and Gemini Live Duplex 1 for Natural AI Interactions",
            "content": "Google DeepMind introduced Gemini Live 1 and Gemini Live Duplex 1 to advance natural, real-time conversational capabilities in artificial intelligence. These models process audio inputs with lower latency, enabling fluid turn-taking and contextual responses during voice interactions. Developers and enterprises can integrate these APIs to build more dynamic and human-like voice-driven applications. The release reflects the industry's broader push toward multimodal AI agents that seamlessly blend speech and reasoning. Security teams should evaluate the new API endpoints for data privacy compliance before deploying in sensitive environments.",
            "source": "Google DeepMind News",
            "sourceUrl": "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Cyera Raises $1B at $20B Valuation for Agent Safety",
            "title": "Cybersecurity Startup Cyera Raises $1 Billion to Monitor and Approve AI Agent Behavior",
            "content": "Cybersecurity startup Cyera raised $1 billion in new funding, reaching a $20 billion valuation as demand for agent safety grows. The company sells a software platform that enables enterprises to monitor, audit, and approve autonomous AI agent actions in real time. This funding round underscores the escalating financial risks associated with unvetted AI agents making critical business decisions. Chief Information Security Officers (CISOs) must now integrate agent governance frameworks to mitigate unauthorized automation risks. Organizations should assess Cyera's platform to enforce strict behavioral boundaries across their generative AI deployments.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/cyera-a-cybersecurity-startup-focused-on-agent-safety-raises-1b/",
            "relatedResources": []
        },
        {
            "date": "Dec 16 2026",
            "headline": "Cognition Acquires Zellic in Second Cyber Buyout",
            "title": "Cognition Acquires Cybersecurity Firm Zellic to Expand AI Agent Security Offerings",
            "content": "Cognition, the maker of the AI coding agent Devin, acquired cybersecurity startup Zellic, marking its second acquisition in two months. The purchase bolsters Cognition's security portfolio as it targets vulnerabilities within AI-generated code and development pipelines. Zellic's expertise in formal verification and secure compilation directly addresses the rising supply chain risks posed by autonomous coding agents. The cybersecurity market is rapidly consolidating around platforms that secure AI-native development workflows. Security leaders should monitor how this integration affects the threat landscape for AI-assisted software engineering.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/cognition-acquires-zellic-its-second-cyber-acquisition-in-as-many-months/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 16 2026",
            "headline": "Google Pays $1B FTC Penalty Over AI Search Schools",
            "title": "FTC Forces Google to Cave on AI Search Restrictions in Schools After $1 Billion Penalty",
            "content": "The Federal Trade Commission (FTC) secured a $1 billion settlement with Google after the company resisted parental demands to limit AI search in educational environments. Google had previously argued that artificial intelligence and traditional Search were too deeply integrated to allow schools to disable AI features without losing core Search functionality. The ruling mandates that K-12 institutions can now opt out of AI-driven search summaries to protect student data privacy. This settlement sets a precedent for how tech giants must negotiate AI feature rollouts in regulated sectors like education. IT administrators should review their Google Workspace for Education settings to disable AI overviews immediately.",
            "source": "Artificial Intelligence - Ars Technica",
            "sourceUrl": "https://arstechnica.com/tech-policy/2026/12/google-will-pay-1b-ftc-settlement-let-kids-opt-out-of-ai-in-schools/",
            "relatedResources": []
        },
        {
            "date": "Dec 16 2026",
            "headline": "Google Lets Schools Disable AI Search Post $1B Settlement",
            "title": "Google Will Allow Schools to Switch Off AI Features in Search Following $1 Billion FTC Settlement",
            "content": "Google agreed to let schools switch off artificial intelligence features in Search following a $1 billion settlement with the Federal Trade Commission (FTC). The tech giant previously claimed that AI and Search were too deeply integrated to allow disabling AI features without completely losing access to the Search engine. This reversal forces Google to offer granular controls, allowing educational institutions to enforce strict data privacy policies for student users. The decision highlights increasing regulatory pressure on Big Tech to provide opt-out mechanisms for generative AI in sensitive environments. School IT departments must audit their Google Admin consoles to apply the new AI disablement policies before the next academic term.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/",
            "relatedResources": []
        },
        {
            "date": "Dec 16 2026",
            "headline": "Deutsche Telekom Deploys OpenAI Codex for Real-Time Call Translation",
            "title": "Deutsche Telekom Integrates OpenAI Models and Codex for Real-Time AI Translation in Voice Calls",
            "content": "Deutsche Telekom is deploying OpenAI models and Codex to deliver real-time AI translation directly into phone calls, breaking down language barriers for global customers. The system processes voice inputs through OpenAI's Codex engine to translate speech instantly during active telecommunications sessions. This deployment affects enterprise telecom users and accelerates cross-border innovation by removing manual interpretation delays. The move reflects a broader industry trend of integrating large language models (LLMs) into legacy voice infrastructure. Security professionals should verify that the API endpoints for the OpenAI integration use mutual transport layer security (mTLS) to prevent eavesdropping on sensitive voice data.",
            "source": "OpenAI News",
            "sourceUrl": "https://openai.com/business/customer-stories/deutsche-telekom-iaw",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Galileo AI App Merges Chats Across Platforms",
            "title": "Former Microsoft Executive Joe Belfiore Launches Galileo to Aggregate Scattered Chat Data",
            "content": "Former Microsoft executive Joe Belfiore and his son Alexander launched Galileo, an experimental AI chat application designed to aggregate conversations scattered across multiple platforms into a single searchable database. Unlike dominant models such as ChatGPT, Claude, Copilot, or Gemini, Galileo focuses specifically on cross-platform data synthesis rather than generating original responses from scratch. The application targets developers and power users seeking to consolidate fragmented communication histories without migrating to a single vendor's ecosystem. Users should review the app's data retention policies, as aggregating chats from disparate sources introduces novel privacy and data leakage risks. The release highlights an emerging trend of niche AI tools prioritizing data portability over monolithic generative capabilities.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1056001/joe-belfiore-galileo-ai-chat-launch",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Public Pro Trading Platform Adds Voice-Driven AI",
            "title": "Public Brokerage Launches Public Pro with Voice-Activated AI Trading Tools",
            "content": "The digital brokerage Public opened waitlists for Public Pro, a trading platform embedding artificial intelligence (AI) capabilities directly into its user interface. Traders can speak to an AI assistant to retrieve stock data and surface trend indicators, or use natural language commands to build custom trading tools. The platform targets retail and active traders seeking automated analytics without manual dashboard navigation. Participants should monitor the beta rollout for latency issues in the voice-to-command pipeline, which could affect order execution speeds. This launch continues the trend of embedding generative AI assistants into financial technology workflows to democratize data access.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1056406/public-pro-ai-native-trading-platform",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Ash Robot Arm Runs on 8 GB Jetson",
            "title": "Ash AI Drives Real Robot Arm Using 8 GB Jetson After Simulation Training",
            "content": "The Ash AI project successfully drives a physical robot arm using an 8 GB Jetson edge computing device, executing skills that were initially trained entirely within simulation environments. The system demonstrates efficient on-device inference by processing visual and motor control data locally without relying on cloud-based large language model (LLM) APIs. This deployment impacts robotics engineers and embedded systems developers by proving that compact NVIDIA Jetson hardware can handle complex real-world actuation tasks. Teams should benchmark the Jetson's thermal throttling limits when scaling Ash to multi-axis industrial robotic arms. The project underscores the growing viability of edge AI for low-latency, offline physical computing applications.",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/MultiverseComputingCAI/ash-on-a-real-robot-arm",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Robust Tabular Foundation Models Target Domain Adaptation",
            "title": "Researchers Build Robust Tabular Foundation Models for Domain-Specific Adaptation",
            "content": "Researchers published a framework for building robust tabular foundation models specifically engineered for domain-specific adaptation across heterogeneous datasets. These models address the limitations of standard deep learning architectures by applying self-supervised learning techniques to structured data, improving predictive accuracy in fields like finance and healthcare. The approach impacts data scientists and machine learning engineers who manage high-dimensional, low-volume tabular datasets that traditional models often underfit. Practitioners should evaluate the framework's preprocessing pipelines to ensure compatibility with existing feature stores and database schemas. This development signals a shift toward specialized foundation models tailored for structured data rather than unstructured text or image modalities.",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/ibm-research/rad-tfm",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Nvidia Halts China AI Chip Shipments—U.S. Rules Permit",
            "title": "Nvidia Pauses AI Chip Shipments to China Despite Permitted U.S. Export-Control Laws",
            "content": "Nvidia is halting deliveries of select artificial intelligence (AI) chips to China, even though current United States export-control regulations technically authorize these sales. The company is pausing shipments of specific accelerated processing units designed for large language model training and inference workloads. This decision affects Chinese tech firms and cloud providers seeking to deploy advanced generative AI infrastructure locally. The move reflects ongoing geopolitical tensions and strict enforcement of the Bureau of Industry and Security (BIS) Entity List restrictions. Global semiconductor supply chains and enterprise AI developers should monitor evolving trade policies for compliance updates.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/15/nvidia-reportedly-pauses-ai-chip-shipments-to-china/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Freebuff Raises $15M—Ads Fund Free AI Tools",
            "title": "Y Combinator-Backed Startup Freebuff Secures $15 Million to Monetize Free AI Tools via Advertising",
            "content": "Freebuff, a Y Combinator-backed startup, raised $15 million to scale its platform offering free artificial intelligence (AI) tools supported entirely by advertising revenue. The company currently serves 1 million active users and maintains a $7.5 million annual run rate across its consumer-facing applications. Developers and product managers can leverage its no-cost API integrations for natural language processing and image generation tasks. This funding round signals growing investor confidence in ad-supported, freemium AI models competing against paid subscription services. Engineering teams should evaluate its API endpoints for low-latency, cost-free integration into internal workflows.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/15/freebuff-raises-15m-as-it-bets-ads-can-pay-for-free-ai-tools/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Ars Technica Seeks Senior AI Reporter",
            "title": "Ars Technica is Hiring a Senior AI Reporter to Cover Artificial Intelligence Developments",
            "content": "Ars Technica is recruiting a senior artificial intelligence (AI) reporter to produce in-depth coverage of emerging machine learning and security trends. The role requires experienced journalists with technical expertise to analyze complex systems, model architectures, and industry policy shifts. Candidates should possess a strong background in technology reporting and the ability to translate intricate technical details for professional readers. The hiring process aims to expand the publication's dedicated AI desk and investigative reporting capabilities. Prospective applicants must submit portfolios demonstrating prior coverage of software development, cybersecurity, and hardware innovation.",
            "source": "Ars Technica",
            "sourceUrl": "https://arstechnica.com/staff/2026/12/ars-is-looking-to-hire-a-senior-ai-reporter-apply-if-thats-you/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "UK CMA Orders WhatsApp—Rival AI Agents Allowed",
            "title": "United Kingdom Competition and Markets Authority Compels Meta to Allow Rival AI Agents on WhatsApp",
            "content": "The United Kingdom Competition and Markets Authority (CMA) ordered Meta to permit rival artificial intelligence (AI) agents to operate on WhatsApp after the company blocked a competitor named Instinct. The CMA determined that Meta's restriction violates fair competition guidelines while its broader investigation into Meta's market dominance continues. This ruling affects enterprise developers building third-party conversational bots and automation tools on the messaging platform. It establishes a precedent for regulating Big Tech gatekeeping of AI interoperability within consumer messaging ecosystems. Developers integrating AI agents should review Meta's updated platform policies to ensure compliance with open access requirements.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                }
            ]
        },
        {
            "date": "Dec 15 2026",
            "headline": "Claude Lets Users Build Widgets—iOS and Android",
            "title": "Anthropic's Claude Introduces Widget Creation for iOS and Android via Natural Language Prompts",
            "content": "Anthropic updated its Claude artificial intelligence (AI) assistant to enable native widget creation on iOS and Android devices through natural language prompts. Users can describe a desired interface layout, and the large language model generates the corresponding code and visual elements automatically. The feature targets mobile developers and power users seeking rapid prototyping of home screen applications without manual UI coding. It reflects the broader industry trend of integrating generative AI directly into operating system-level productivity tools. Teams should test the generated widget outputs for cross-platform compatibility and adherence to native design guidelines before deployment.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/15/claude-now-lets-you-create-widgets-on-ios-and-android/",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        }
    ],
    "articles": {},
    "articleCards": [
        {
            "id": "instagram-e2ee-rollback-2026",
            "title": "Meta Deprecates Optional E2EE in Instagram DMs by May 2026: Low Adoption Cited, Privacy Concerns Remain",
            "summary": "Meta’s move to deprecate optional E2EE on Instagram is a significant policy shift. This analysis examines the technical rollback, regulatory factors, and the privacy trade-offs involved.",
            "description": "An analysis of Meta’s decision to remove opt-in E2EE from Instagram Direct Messages, exploring technical architecture shifts and the regulatory landscape.",
            "url": "/articles/instagram-e2ee-rollback-2026.html",
            "date": "March 23, 2026",
            "readTime": "20 min read",
            "category": "Architecture & Privacy",
            "tags": [
                "E2EE",
                "Meta",
                "Instagram",
                "Signal Protocol",
                "Cyber Law",
                "Privacy Rollback"
            ],
            "featured": true,
            "badge": "PRIVACY ROLLBACK",
            "severity": "high"
        },
        {
            "id": "7zip-critical-vulnerability",
            "title": "Critical 7-Zip Vulnerability: What You Need to Know Right Now",
            "summary": "CVE-2025-11001 is being actively exploited in the wild. Learn what this critical RCE vulnerability means for your organization and how to protect yourself immediately.",
            "description": "Active exploitation of a critical remote code execution vulnerability in 7-Zip. NHS England issued urgent advisory. Immediate action required.",
            "url": "/articles/7zip-critical-vulnerability.html",
            "date": "December 9, 2025",
            "readTime": "8 min read",
            "category": "Vulnerability Management",
            "tags": [
                "CVE-2025-11001",
                "7-Zip",
                "RCE",
                "Active Exploitation",
                "Patch Management"
            ],
            "featured": true,
            "severity": "critical"
        }
    ],
    "featureInsights": [
        {
            "icon": "🧩",
            "title": "Third-Party Risk 2.0",
            "description": "Vendor ecosystems are the new cyber front line. In 2026, most breaches will originate from partner infrastructure and cloud intermediaries. Third-Party Risk 2.0 examines how dependency, compliance fatigue, and opaque integrations create systemic exposure — and how governance must evolve to secure what organizations no longer own."
        },
        {
            "icon": "⚙️",
            "title": "Future-Proofing Infrastructure",
            "description": "Datacentres built for AI are redefining scale and sustainability. Future-Proofing Infrastructure explores next-generation compute fabrics, liquid-cooling efficiency, and AI-native orchestration. As workloads outgrow human administration, resilience and automation become the backbone of global continuity."
        },
        {
            "icon": "🧠",
            "title": "Zero Trust Goes Live",
            "description": "Zero Trust has moved from principle to enforcement. Zero Trust Goes Live dissects how continuous identity verification, contextual access, and dynamic segmentation reshape enterprise security in 2026 — where every connection is authenticated, authorised, and observable in real time."
        },
        {
            "icon": "🤖",
            "title": "Agentic AI Arrives",
            "description": "AI is no longer reactive — it’s autonomous. Agentic AI Arrives traces the emergence of multi-agent systems that plan, negotiate, and self-execute goals. As digital agents gain intent, enterprises face a new question: how to govern cognition that acts before it asks."
        },
        {
            "icon": "🧬",
            "title": "Composite Intelligence",
            "description": "The next leap in AI is convergence. Composite Intelligence unpacks how predictive, prescriptive, and generative models fuse into adaptive cognitive frameworks. This synthesis transforms analytics from hindsight to foresight — creating systems that think in context, not in isolation."
        },
        {
            "icon": "🛡",
            "title": "AI + Cybersecurity Merge",
            "description": "When both attackers and defenders use AI, speed becomes survival. AI + Cybersecurity Merge examines the rise of machine-led intrusion and automated defense — from self-learning malware to autonomous SOCs — marking the dawn of algorithmic warfare across digital infrastructure."
        }
    ],
    "modals": {
        "whatsNew": "<h2>What's New at TheHGTech</h2><p><em>Latest updates and improvements to your cybersecurity intelligence hub</em></p><h3>November 2025 - Recent Updates</h3><ul><li><strong>CVE Dashboard (Nov 02, 2025)</strong><br>Real-time tracking of critical vulnerabilities from official sources (CISA KEV). View the latest CVEs from the past 7 days with severity scores, affected vendors, and direct links to official sources.</li><li><strong>Enhanced Content Delivery (Nov 01, 2025)</strong><br>Improved twice-daily automated content updates at 6 AM and 6 PM IST, ensuring you always have the latest cybersecurity and technology news.</li><li><strong>Security Improvements (Oct 31, 2025)</strong><br>Implemented additional XSS protection and HTML sanitization across all content rendering. Enhanced security headers and input validation for safer browsing.</li><li><strong>Source Attribution (Oct 30, 2025)</strong><br>All content now includes clear source links for authenticity and transparency. Click through to verify information from original publishers.</li></ul><h3>October 2025 - Platform Enhancements</h3><ul><li><strong>Quick Insights System (Oct 28, 2025)</strong><br>Introduced Cybersecurity and AI Shorts for rapid information consumption. Navigate through curated insights with improved source tracking.</li><li><strong>Archives Feature (Oct 25, 2025)</strong><br>Access to archived articles with improved search and categorization. Browse historical content by topic and date.</li><li><strong>Performance Optimization (Oct 22, 2025)</strong><br>Reduced page load times by 40% through optimized asset delivery and code splitting. Improved mobile responsiveness across all devices.</li><li><strong>Theme System Update (Oct 20, 2025)</strong><br>Enhanced light/dark mode toggle with better contrast ratios and accessibility features. Theme preference now persists across sessions.</li></ul><h3>Security & Privacy</h3><ul><li>Zero tracking - no cookies, no analytics, no data collection</li><li>All content served over HTTPS with strict CSP headers</li><li>External links open safely with proper security attributes</li><li>Regular security audits and vulnerability scanning</li></ul><h3>Coming Soon</h3><ul><li>Advanced search and filtering capabilities</li><li>Customizable news feed preferences</li><li>Export and sharing features for key insights</li><li>Mobile app for iOS and Android</li></ul><p><em>We're constantly improving to bring you the best cybersecurity and technology intelligence. Have suggestions? Contact us through our official channels.</em></p>",
        "about": "<div style='padding: 0.5rem;'><div style='text-align: center; margin-bottom: 2.5rem;'><h2 style='font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; background: linear-gradient(135deg, #FF3D3D, #00D9FF); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;'>About TheHGTech</h2><p style='font-size: 1.15rem; color: var(--text-secondary); line-height: 1.7; max-width: 700px; margin: 0 auto;'>Your trusted source for cutting-edge insights at the intersection of <strong style='color: #FF3D3D;'>cybersecurity</strong> and <strong style='color: #00D9FF;'>artificial intelligence</strong>.</p></div><div style='display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap; margin-bottom: 2.5rem;'><div style='text-align: center; padding: 1.5rem 2rem; background: rgba(255, 61, 61, 0.1); border-radius: 12px; border: 1px solid rgba(255, 61, 61, 0.2);'><span style='font-size: 2.5rem; font-weight: 800; color: #FF3D3D; display: block;'>52K+</span><span style='font-size: 0.9rem; color: var(--text-secondary);'>Active IOCs</span></div><div style='text-align: center; padding: 1.5rem 2rem; background: rgba(0, 217, 255, 0.1); border-radius: 12px; border: 1px solid rgba(0, 217, 255, 0.2);'><span style='font-size: 2.5rem; font-weight: 800; color: #00D9FF; display: block;'>9</span><span style='font-size: 0.9rem; color: var(--text-secondary);'>Threat Vendors</span></div><div style='text-align: center; padding: 1.5rem 2rem; background: rgba(59, 130, 246, 0.1); border-radius: 12px; border: 1px solid rgba(59, 130, 246, 0.2);'><span style='font-size: 2.5rem; font-weight: 800; color: #3B82F6; display: block;'>40+</span><span style='font-size: 0.9rem; color: var(--text-secondary);'>Security Guides</span></div></div><div style='background: linear-gradient(135deg, rgba(255, 61, 61, 0.05), rgba(0, 217, 255, 0.05)); border: 1px solid rgba(255, 61, 61, 0.2); border-radius: 16px; padding: 2.5rem; margin-bottom: 2.5rem;'><h3 style='color: #FF3D3D; font-size: 1.6rem; margin-bottom: 1.25rem; font-weight: 700;'>Our Mission</h3><p style='color: var(--text-secondary); line-height: 1.9; font-size: 1.1rem;'>We empower security professionals and AI enthusiasts with <strong style='color: var(--text-primary);'>real-time, data-driven intelligence</strong>. In an era of rapid technological shift, we provide the clarity needed to navigate emerging threats and innovations — <strong style='color: var(--text-primary);'>100% free, no login required</strong>.</p></div><div style='display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;'><div style='background: rgba(255, 61, 61, 0.05); border-left: 4px solid #FF3D3D; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #FF3D3D; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-shield-alt' style='margin-right: 0.5rem;'></i>Threat Intelligence</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>52,000+ live IOCs from 9 trusted vendors (OpenPhish, URLhaus, ThreatFox, MalwareBazaar, CINS Army & more). Updated every 4 hours.</p></div><div style='background: rgba(59, 130, 246, 0.05); border-left: 4px solid #3B82F6; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #3B82F6; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-robot' style='margin-right: 0.5rem;'></i>AI Security Tracking</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>MITRE ATLAS AI attack techniques, AI Incident Database monitoring, OWASP LLM Top 10 vulnerabilities.</p></div><div style='background: rgba(16, 185, 129, 0.05); border-left: 4px solid #10B981; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #10B981; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-shield-halved' style='margin-right: 0.5rem;'></i>GRC Assessment</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>Free, offline-first ISO 27001 readiness engine for deterministic gap analysis.</p></div><div style='background: rgba(255, 107, 53, 0.05); border-left: 4px solid #FF6B35; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #FF6B35; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-cogs' style='margin-right: 0.5rem;'></i>Security Workflows</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>Ready-to-use n8n automation templates for threat hunting and incident response.</p></div><div style='background: rgba(0, 217, 255, 0.05); border-left: 4px solid #00D9FF; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #00D9FF; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-lock' style='margin-right: 0.5rem;'></i>Ransomware Tracker</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>Live monitoring of active ransomware gang activity with recent victims, attack patterns, and group profiles.</p></div><div style='background: rgba(255, 61, 61, 0.05); border-left: 4px solid #FF3D3D; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #FF3D3D; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-book' style='margin-right: 0.5rem;'></i>Security Guides</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>40+ in-depth guides including Ransomware Response, Zero Trust, SIEM Analysis, Threat Hunting, and Cloud Security.</p></div><div style='background: rgba(0, 217, 255, 0.05); border-left: 4px solid #00D9FF; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #00D9FF; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-balance-scale' style='margin-right: 0.5rem;'></i>Tool Comparisons</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>Unbiased head-to-head comparisons of security tools — CrowdStrike vs Defender, SIEM platforms, and more. Zero affiliate links.</p></div><div style='background: rgba(255, 61, 61, 0.05); border-left: 4px solid #FF3D3D; border-radius: 8px; padding: 1.75rem;'><h4 style='color: #FF3D3D; font-size: 1.2rem; margin-bottom: 0.75rem; font-weight: 700;'><i class='fas fa-newspaper' style='margin-right: 0.5rem;'></i>Threat News</h4><p style='color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;'>Breaking cybersecurity news with technical breakdowns, not just headlines. Actionable insights for defenders.</p></div></div><div style='background: linear-gradient(135deg, rgba(255, 61, 61, 0.08), rgba(0, 217, 255, 0.08)); border: 1px solid rgba(255, 61, 61, 0.25); border-radius: 16px; padding: 2.5rem; text-align: center; margin-bottom: 2rem;'><h3 style='color: var(--text-primary); font-size: 1.6rem; margin-bottom: 1.25rem; font-weight: 700;'><i class='fas fa-cogs' style='margin-right: 0.5rem;'></i>Powered by Automation</h3><p style='color: var(--text-secondary); margin-bottom: 1.75rem; line-height: 1.8; font-size: 1.05rem; max-width: 650px; margin-left: auto; margin-right: auto;'>Our platform runs on a <strong style='color: var(--text-primary);'>fully automated GitHub Actions pipeline</strong>, ensuring data freshness and transparency without manual bias or intervention.</p><div style='display: flex; justify-content: center; gap: 2.5rem; flex-wrap: wrap; font-size: 0.95rem;'><span style='color: #FF3D3D; font-weight: 600;'><i class='fas fa-server' style='margin-right: 0.3rem;'></i>Automated Collection</span><span style='color: #3B82F6; font-weight: 600;'><i class='fas fa-brain' style='margin-right: 0.3rem;'></i>AI Processing</span><span style='color: #00D9FF; font-weight: 600;'><i class='fas fa-sync-alt' style='margin-right: 0.3rem;'></i>4-Hour Updates</span></div></div><div style='text-align: center; padding-top: 2rem; border-top: 1px solid rgba(255, 255, 255, 0.1);'><p style='font-style: italic; color: var(--text-muted); font-size: 1.1rem; font-weight: 500;'>Stay secure. Stay informed. Stay ahead.</p></div></div>",
        "privacy": "<h2>Privacy Policy</h2><p style='color: var(--text-muted); font-size: 0.9rem; margin-bottom: 2rem;'>Last Updated: June 2026</p><h3>Information We Collect</h3><p>TheHGTech is committed to protecting your privacy. We collect minimal information necessary to provide our services:</p><ul style='margin-left: 1.5rem; margin-bottom: 1.5rem;'><li>Usage data (pages visited, time spent, browser type) via Google Analytics</li><li>Cookies for theme preferences and site functionality</li></ul><h3>Third-Party Services</h3><p>We use the following third-party services that may collect data:</p><ul style='margin-left: 1.5rem; margin-bottom: 1.5rem;'><li><strong>Google Analytics:</strong> For anonymous traffic analysis</li><li><strong>Carbon Ads (via Fullres):</strong> For displaying privacy-friendly advertisements</li><li><strong>GraphComment:</strong> For managing article comments and reactions. See the <a href='https://graphcomment.com/en/privacy-policy/' target='_blank' rel='noopener noreferrer' style='color: var(--accent);'>GraphComment Privacy Policy</a></li></ul><h3>Advertising</h3><p>We display advertisements through Carbon Ads, a privacy-focused ad network. Carbon Ads:</p><ul style='margin-left: 1.5rem; margin-bottom: 1.5rem;'><li>Does NOT use cookies for tracking</li><li>Does NOT collect personal information</li><li>Only uses contextual targeting based on page content</li><li>Serves ads from ethical, vetted technology companies</li></ul><p>Learn more: <a href='https://www.carbonads.net/privacy' target='_blank' rel='noopener noreferrer' style='color: var(--accent);'>Carbon Ads Privacy Policy</a></p><h3>Cookies</h3><p>We use minimal cookies for:</p><ul style='margin-left: 1.5rem; margin-bottom: 1.5rem;'><li>Remembering your dark/light theme preference</li><li>Tracking cookie consent (if accepted)</li></ul><h3>Data Security</h3><p>We implement industry-standard security measures including HTTPS, Content Security Policy (CSP), and HSTS to protect your information.</p><h3>Your Rights</h3><p>You have the right to:</p><ul style='margin-left: 1.5rem; margin-bottom: 1.5rem;'><li>Access any personal data we hold about you</li><li>Request deletion of your data</li><li>Opt-out of analytics by using browser privacy settings</li><li>Use ad blockers to prevent ad display</li></ul><h3>External Links</h3><p>Our site contains links to external websites. We are not responsible for the privacy practices of these sites.</p><h3>Changes to Policy</h3><p>We may update this policy periodically. The 'Last Updated' date will reflect any changes.</p><h3>Contact</h3><p>For privacy concerns, contact us at: <a href='mailto:harish@thehgtech.com' style='color: var(--accent);'>harish@thehgtech.com</a></p>",
        "terms": "<h2>Terms of Service</h2><p><em>Last Updated: November 2, 2025</em></p><h3>1. Acceptance of Terms</h3><p>By accessing and using TheHGTech website, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree to these terms, please do not use this website.</p><h3>2. Use License</h3><p>Permission is granted to temporarily access the materials (information or content) on TheHGTech for personal, non-commercial viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p><ul><li>Modify or copy the materials</li><li>Use the materials for any commercial purpose or for any public display</li><li>Attempt to reverse engineer any software contained on TheHGTech website</li><li>Remove any copyright or other proprietary notations from the materials</li><li>Transfer the materials to another person or mirror the materials on any other server</li></ul><h3>3. Content and Information</h3><p>The materials on TheHGTech are provided on an 'as is' basis. TheHGTech makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p><p>All content is sourced from third-party news publications and RSS feeds. We provide attribution and links to original sources. TheHGTech does not claim ownership of third-party content and respects all copyright holders.</p><h3>4. Limitations</h3><p>In no event shall TheHGTech or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on TheHGTech, even if TheHGTech or an authorized representative has been notified orally or in writing of the possibility of such damage.</p><h3>5. External Links</h3><p>TheHGTech has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by TheHGTech of the site. Use of any such linked website is at the user's own risk.</p><h3>6. Modifications</h3><p>TheHGTech may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the current version of these terms of service.</p><h3>7. Governing Law</h3><p>These terms and conditions are governed by and construed in accordance with applicable laws, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.</p><p><em>If you have any questions about these Terms of Service, please contact us through our official channels.</em></p>"
    },
    "recentCVEs": [
        {
            "cveId": "CVE-2022-32793",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Apple Multiple Products",
            "description": "Apple iOS, iPadOS, macOS, tvOS, and watchOS contain an out-of-bounds write vulnerability in the GPU Drivers component that may allow an application to disclose kernel memory.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2022-32793",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2022-26771",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Apple Multiple Products",
            "description": "Apple iOS, iPadOS, watchOS, and tvOS contain a memory corruption vulnerability that could allow a malicious application to execute arbitrary code with kernel privileges. Apple identifies the affected",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2022-26771",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2024-3157",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Google Chromium",
            "description": "Google Chromium contains an out-of-bounds write vulnerability in the Compositing component that may allow a remote attacker who has compromised the GPU process to potentially perform a sandbox escape",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-3157",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-120017",
            "dateAdded": "Dec 16, 2026",
            "vendor": "SAP NetWeaver AS ABAP and ABAP Platform",
            "description": "SAP NetWeaver AS ABAP and ABAP Platform contain an improper verification of cryptographic signature vulnerability that, under certain configurations, could allow an unauthenticated attacker to bypass",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120017",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-29927",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Vercel Next.js",
            "description": "\"Vercel Next.js contains an improper authorization vulnerability that could allow an attacker to bypass authorization checks when an application relies on Next.js middleware to enforce them. This coul",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-29927",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-86934",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Claris FileMaker Server",
            "description": "Claris FileMaker Server contains an authorization bypass vulnerability that could allow a request containing an extended privilege header to bypass the disabled Custom Web Publishing with XML setting",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86934",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-58072",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Veeam Service Provider Console",
            "description": "Veeam Service Provider Console contains a path traversal vulnerability that could allow an attacker to write arbitrary files to the management server, potentially resulting in remote code execution.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58072",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-58073",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Veeam Service Provider Console",
            "description": "Veeam Service Provider Console contains an authentication bypass using an alternate path or channel vulnerability that could allow an unauthenticated attacker to impersonate a managed agent and obtain",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58073",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-41225",
            "dateAdded": "Dec 16, 2026",
            "vendor": "F5 BIG-IP",
            "description": "F5 BIG-IP contains an incorrect use of privileged APIs vulnerability in iControl REST that could allow a highly privileged, authenticated attacker with at least the Manager role to create configuratio",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-41225",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-54249",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Adobe Experience Manager",
            "description": "Adobe Experience Manager contains a server-side request forgery vulnerability that could allow a low-privileged attacker to manipulate server-side requests, bypass security controls, and obtain unauth",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-54249",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-4576",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Liferay Portal and DXP",
            "description": "Liferay Portal and Liferay DXP contain a reflected cross-site scripting vulnerability in the blogs component that could allow an unauthenticated remote attacker to inject JavaScript into a blog entry’",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-4576",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-4123",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Grafana Grafana",
            "description": "Grafana contains a cross-site scripting involving client-side path traversal and an open redirect vulnerability where an attacker could redirect a user to a site hosting a malicious frontend plugin, r",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-4123",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-4388",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Liferay Portal and DXP",
            "description": "Liferay Portal and Liferay DXP contain a reflected cross-site scripting vulnerability in the Marketplace App Manager component that could allow an unauthenticated remote attacker to inject JavaScript",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-4388",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-46337",
            "dateAdded": "Dec 16, 2026",
            "vendor": "ADOdb ADOdb",
            "description": "ADOdb contains an SQL injection vulnerability that could allow an attacker to execute arbitrary SQL statements when an application connects to a PostgreSQL database and passes user-supplied data to th",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-46337",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2024-38474",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Apache HTTP Server",
            "description": "Apache HTTP Server contains an improper encoding or escaping of output vulnerability in mod_rewrite that could allow an attacker to execute scripts in directories permitted by the server configuration",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-38474",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2024-25608",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Liferay Portal and DXP",
            "description": "Liferay Portal and Liferay DXP contain an open redirect vulnerability that could allow a remote attacker to bypass redirect validation and send users to an arbitrary external URL.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-25608",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2024-37152",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Argo Project Argo CD",
            "description": "Argo CD contains an improper authentication vulnerability that could allow an unauthenticated attacker to access settings through the /api/v1/settings endpoint. The affected response hides other sensi",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-37152",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2023-45648",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Apache Tomcat",
            "description": "Apache Tomcat contains an improper input validation vulnerability in the parsing of HTTP trailer headers. An unauthenticated remote attacker can submit a specially crafted invalid trailer header that",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-45648",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2022-0342",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Zyxel Multiple Firewalls",
            "description": "Zyxel USG/ZyWALL, USG FLEX, ATP, VPN, and NSG series firewalls contain an improper authentication vulnerability in the CGI program due to a lack of a proper access control mechanism. An unauthenticate",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2022-0342",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-142383",
            "dateAdded": "Dec 16, 2026",
            "vendor": "Fortinet FortiWeb",
            "description": "Fortinet FortiWeb contains a path traversal vulnerability in the GUI that may allow an unauthenticated remote attacker to bypass authentication and execute requests as an administrator.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142383",
            "isZeroDay": false
        }
    ],
    "featureCards": []
};