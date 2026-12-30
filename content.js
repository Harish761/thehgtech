// TheHGTech Website Content
// Update this file to change website content

const websiteContent = {
    "cyberShorts": [
        {
            "date": "Dec 30 2026",
            "headline": "NetScaler Flaw Yields 94 Sessions in 8 Seconds",
            "title": "SOCRadar Discovers Mass Exploitation of Citrix NetScaler Authentication Bypass",
            "content": "A mass exploitation campaign scanned 9,337 Citrix NetScaler endpoints across 69 countries on December 24, 2026, leveraging an authentication bypass vulnerability. Attackers successfully obtained 94 unauthorized sessions in just 8 seconds using the now-patched flaw. The vulnerability allowed threat actors to bypass standard login mechanisms on compromised network management devices. Organizations running unpatched NetScaler appliances remain at risk of unauthorized administrative access and lateral movement. Administrators must immediately apply the latest NetScaler patches and audit session logs for anomalous activity.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "10 Flaws Hit Ubiquiti UniFi OS Devices",
            "title": "Ubiquiti Releases Patches for Critical Authentication Bypass in UniFi OS",
            "content": "Ubiquiti has released security updates addressing 10 flaws in UniFi OS, including critical authentication bypass bugs that expose sensitive data. The most severe issue, CVE-2026-162355, carries a CVSS score of 9.6 and allows external control over affected router, gateway, and firewall systems. These vulnerabilities could enable unauthenticated attackers to access internal network configurations and intercept traffic. Users must update their UniFi OS firmware to the latest patched version to mitigate remote exploitation risks. This release underscores the ongoing threat of unauthenticated access in consumer-grade network infrastructure.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/ubiquiti-patches-critical.html",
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
            "date": "Dec 30 2026",
            "headline": "CISA Adds 8 Actively Exploited Vulnerabilities",
            "title": "CISA Expands Known Exploited Vulnerabilities Catalog with 8 New Flaws",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) added eight vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog based on active exploitation evidence. The newly listed flaws include CVE-2026-13403, a Trellix HX Console Server-Side Request Forgery (SSRF) vulnerability, and CVE-2026-94182, a PaperCut NG/MF weak authentication flaw. Another entry, CVE-2026-107101, affects Trellix endpoint security products. Federal agencies and critical infrastructure operators must prioritize patching these flaws within their remediation windows to comply with binding operational directives. This expansion highlights persistent targeting of enterprise security and print management platforms.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog",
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
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Oscar Health Breaches Expose 8.1 Million Records",
            "title": "Three Incidents at Oscar Health Impact 8.1 Million Individuals",
            "content": "Oscar Health reported three separate data breaches that exposed contact information, Social Security numbers, and health insurance details for 8.1 million individuals. The incidents involved unauthorized access to sensitive personally identifiable information (PII) and protected health records. Attackers exfiltrated data across multiple timelines, indicating potential gaps in access control and monitoring protocols. Affected patients should monitor credit reports and enroll in identity protection services to mitigate fraud risks. Healthcare providers must enforce strict multi-factor authentication (MFA) and network segmentation to prevent similar large-scale data exfiltration.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/oscar-health-data-breach-impacts-8-1-million-people/",
            "relatedResources": [
                {
                    "label": "Network Segmentation & Zero Trust",
                    "url": "/guides/network-segmentation-zero-trust.html",
                    "icon": "fa-project-diagram"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "ByteDance AI Agent Flaw Exploited in Wild",
            "title": "Critical ByteDance UI-TARS Agent Flaw Exploited Before NPM Patch",
            "content": "Threat actors actively exploited a critical vulnerability in ByteDance's UI-TARS AI agent before a fix reached the public npm registry. The max-severity flaw resided in the agent's source code and allowed attackers to manipulate automated workflows and extract sensitive data. Although ByteDance released a patch internally, it failed to propagate to the npm package manager, leaving deployed instances exposed. Developers must immediately audit their npm dependencies and apply the updated UI-TARS source code directly from official repositories. This incident highlights supply chain risks within open-source AI agent ecosystems.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/critical-bytedance-ai-agent-vulnerability-exploited-in-attacks/",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Tax Prep Firm ezTaxReturn Exposes 2.6 Million Records",
            "title": "ezTaxReturn Data Breach Impacts 2.6 Million People",
            "content": "ezTaxReturn, an online provider of federal and state tax return preparation, confirmed a data breach exposing records of 2.6 million individuals. The incident stems from a security compromise within the company's infrastructure, though specific technical vectors remain undisclosed in initial reports. Affected users face elevated risks of tax fraud, identity theft, and targeted phishing campaigns during the current filing season. Security professionals should monitor client accounts for anomalous activity and advise users to implement multi-factor authentication on tax portals. This breach adds to a growing trend of cybercriminals targeting tax software vendors to harvest sensitive financial data.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/eztaxreturn-data-breach-impacts-2-6-million-people/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 28 2026",
            "headline": "CISA Adds 3 Actively Exploited Vulnerabilities to KEV",
            "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) added three vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog based on confirmed active exploitation. The catalog entries include CVE-2026-139968, a Six Apart Movable Type code injection flaw, and CVE-2026-152654, a SonicWall SMA1000 Appliances authentication bypass. Threat actors actively leverage these flaws to bypass security controls and execute unauthorized commands on vulnerable network appliances. System administrators must apply vendor-supplied patches immediately to mitigate compromise risks. Proactive patching of these KEV-listed flaws is critical to maintaining secure network perimeters.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog",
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
            "date": "Dec 30 2026",
            "headline": "AI Tools Help Federal Defenders Contain Intrusions",
            "title": "How AI can help federal cyber defenders outpace adversaries",
            "content": "Federal security teams are deploying artificial intelligence (AI) to correlate fragmented evidence across disparate systems and accelerate incident response. These AI-driven capabilities enable agencies to contain AI-enabled intrusions rapidly without disrupting critical government services. By automating the analysis of vast telemetry datasets, defenders gain faster visibility into lateral movement and anomalous behavior. The strategy addresses the growing speed gap between automated offensive tools and traditional human-led defensive workflows. Agencies must integrate AI models securely and ensure human oversight to maintain operational integrity.",
            "source": "CyberScoop",
            "sourceUrl": "https://cyberscoop.com/ai-federal-cyber-defenders-outpace-adversaries-crogl-op-ed/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "CISA Demands Immediate Patching of 7 Vulnerabilities",
            "title": "CISA Urges Immediate Patching of Seven Exploited Vulnerabilities",
            "content": "CISA expanded its Known Exploited Vulnerabilities (KEV) Catalog by seven entries, demanding immediate remediation across affected enterprise environments. The newly listed flaws impact GLPI, Carel boss, Nu.Validator, Movable Type, SonicWall SMA 1000, and Rocket software products. Active exploitation of these vulnerabilities allows threat actors to achieve remote code execution, bypass authentication, or corrupt system configurations. Organizations running unpatched instances of these platforms face severe risks of full network compromise and data exfiltration. Security teams must prioritize these patches to align with federal binding operational directives.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "macOS RPG Stealer Masquerades as Chrome Update",
            "title": "New macOS RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions",
            "content": "Jamf Threat Labs disclosed RPG Stealer, a malicious information stealer targeting macOS that disguises itself as a Google Chrome updater. The malware harvests browser passwords, cryptocurrency wallet data, and hijacks active browser sessions to facilitate account takeovers. Once executed, the stealer establishes persistence on the compromised Mac and exfiltrates sensitive files to remote command-and-control servers. Users should verify software downloads through official channels and avoid granting unnecessary permissions to unvetted applications. This campaign highlights the ongoing shift of threat actors toward macOS platforms to evade traditional endpoint detection.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html",
            "relatedResources": [
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "CISA Lists 4 Actively Exploited Bugs—Patch Now",
            "title": "CISA Adds 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator to KEV Catalog",
            "content": "The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added four vulnerabilities to its Known Exploited Vulnerabilities (KEV) catalog after detecting active exploitation. The flaws affect Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator, posing severe risks to IT asset management and validation workflows. Threat actors are leveraging these weaknesses to compromise network infrastructure and exfiltrate sensitive data. Administrators must apply the latest vendor patches immediately and verify system integrity across affected deployments. This update underscores the critical need for rapid remediation of vulnerabilities in enterprise management tools.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "QEMU Bug Lets VM Escape—Reboot Insufficient",
            "title": "QEMU VM Escape Flaw Forces VPS Power Cycles as Hosting Provider Warns Reboots Aren't Enough",
            "content": "A high-severity flaw in QEMU virtualization software allows an attacker with administrative rights inside a virtual machine to execute code on the underlying host server. Customers of the German hosting provider netcup must completely power off and restart their virtual servers to mitigate the risk, as standard reboots do not fully address the vulnerability. This flaw breaks the hypervisor isolation boundary, enabling lateral movement and potential host-level compromise. Organizations running QEMU-based infrastructure should isolate affected instances and apply the specific configuration patches released by their providers. The incident highlights ongoing hypervisor security challenges in multi-tenant cloud environments.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/qemu-vm-escape-flaw-forces-vps-power.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Ansible Galaxy Hack Exposes API Tokens",
            "title": "Red Hat Investigating Ansible Galaxy Hack After Zero-Day Flaw Exposed API Tokens",
            "content": "Red Hat is investigating a zero-day flaw in Ansible Galaxy that allowed an attacker to execute code during collection imports. The vulnerability exposed API tokens, GitHub tokens, and administrator credentials in public logs accessible to other users. This flaw compromised the integrity of the software supply chain for organizations relying on Ansible for automation. Teams must rotate all exposed credentials immediately and audit their Ansible Galaxy usage for unauthorized access. Red Hat has not yet released a patch, leaving users to implement manual mitigations and restrict collection imports.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Linux Kernel Flaw Bypasses IPv6 Firewalls",
            "title": "New \"BunkerBuster\" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules",
            "content": "Researchers at Ikotas Labs demonstrated \"BunkerBuster\" (CVE-2026-157642), a Linux kernel flaw that allows public IPv6 internet traffic to reach an SSH service blocked by the server's local firewall rules. The vulnerability bypasses host-based access controls by manipulating IPv6 routing and socket binding behaviors in the kernel networking stack. This flaw enables remote attackers to establish unauthorized connections to internal administrative ports without triggering standard firewall alerts. System administrators must apply the specific kernel patches provided by their distribution vendors to close this bypass vector. The discovery highlights critical gaps in IPv6 firewall enforcement within modern Linux distributions.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html",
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
            "date": "Dec 29 2026",
            "headline": "Laravel Livewire Flaw Allows Unauthenticated PHP Execution",
            "title": "Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code",
            "content": "Livewire, a full-stack framework for Laravel, released patches for a critical vulnerability tracked as GHSA-cj62-77 that enables unauthenticated remote code execution (RCE). Successful exploitation allows an attacker to execute arbitrary PHP code on the underlying web server without valid credentials. The flaw affects applications utilizing the Livewire component framework for dynamic user interfaces. Developers must update their Livewire dependencies immediately and review server logs for suspicious activity. This incident emphasizes the risks of unauthenticated input handling in modern web application frameworks.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "CISA Adds 4 Exploited Flaws to KEV Catalog",
            "title": "CISA Adds Four Known Exploited Vulnerabilities to Catalog Based on Active Exploitation",
            "content": "CISA added four vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog on December 29, 2026, based on active exploitation evidence. The catalog now includes CVE-2020-15175, a Teclib GLPI vulnerability allowing external access to files or directories, and CVE-2026-52728, a GLPI GenericObject improper control of generation flaw. These vulnerabilities expose organizations running the affected GLPI plugins to unauthorized data access and potential system compromise. Administrators must prioritize patching these specific GLPI versions to mitigate ongoing threat actor activity. This update reflects CISA's continuous effort to catalog and drive remediation of actively exploited enterprise software flaws.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog",
            "relatedResources": [
                {
                    "label": "CVE Tracker",
                    "url": "/cve-tracker.html",
                    "icon": "fa-bug"
                },
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "HaloPSA Zero-Day Exploited Within 24 Hours",
            "title": "HaloPSA Zero-Day Halo2Shell Exploited One Day After Disclosure",
            "content": "Threat actors actively exploited the Halo2Shell zero-day in HaloPSA within 24 hours of its public disclosure on December 29, 2026. Halo has patched all hosted instances of the platform, but threat actors continue targeting self-hosted deployments of the software. This rapid exploitation highlights the critical window between vulnerability disclosure and patch deployment for managed service providers. System administrators must immediately apply the latest security patches to all self-hosted HaloPSA environments to block ongoing intrusion attempts. The incident underscores the escalating risk of zero-day exploitation against specialized IT management platforms.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/halopsa-zero-day-halo2shell-exploited-one-day-after-disclosure/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "PaperCut Fixes 7 Flaws in RCE Chain",
            "title": "PaperCut Rolls Out Patches for Exploited Zero-Days",
            "content": "PaperCut released patches for seven security flaws on December 29, 2026, after attackers chained up to four vulnerabilities to achieve remote code execution. The flaws span multiple PaperCut MF and NG products, allowing unauthenticated actors to bypass authentication and execute arbitrary system commands. Successful exploitation grants threat actors full administrative control over print servers and underlying operating systems. Organizations must update PaperCut MF and NG to the latest patched versions immediately to sever the attack chain. This incident demonstrates the severe risk of chained zero-days in critical enterprise print infrastructure.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/papercut-rolls-out-patches-for-exploited-zero-days/",
            "relatedResources": [
                {
                    "label": "Zero-Day Detection Guide",
                    "url": "/guides/zero-day-detection.html",
                    "icon": "fa-exclamation-triangle"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Phoenix Contact IT Systems Offline After Breach",
            "title": "Industrial Automation Giant Phoenix Contact Hit by Cyberattack",
            "content": "German industrial automation giant Phoenix Contact took its IT systems offline on December 29, 2026, following a cyberattack that resulted in data theft. Hackers exfiltrated sensitive corporate data, which security analysts suspect serves as preparation for a future ransomware deployment against the company's OT networks. The attack severely disrupted internal operations and supply chain communications for the automation hardware manufacturer. The company is currently investigating the breach scope while restoring critical infrastructure from secure backups. This incident highlights the growing targeting of industrial automation firms by financially motivated ransomware gangs.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/industrial-automation-giant-phoenix-contact-hit-by-cyberattack/",
            "relatedResources": [
                {
                    "label": "Ransomware Response Playbook",
                    "url": "/guides/ransomware-response-playbook.html",
                    "icon": "fa-biohazard"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "CVSS 10.0 ByteDance Flaw Exploited in 3 npm Packages",
            "title": "Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages",
            "content": "Threat actors are actively exploiting a critical missing authentication flaw in ByteDance's open-source AI agent UI-TARS, tracked as CVE-2026-81735 with a CVSS score of 10.0. The maximum-severity vulnerability affects three unpatched npm packages, allowing attackers to execute arbitrary code and manipulate the AI agent's core functions. Developers integrating the UI-TARS agent into production environments face a severe risk of complete system compromise and unauthorized data access. Teams must immediately audit their npm dependencies, remove the vulnerable packages, and apply vendor-released patches. This active exploitation marks a critical inflection point for open-source AI supply chain security.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html",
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
        }
    ],
    "aiShorts": [
        {
            "date": "Dec 27 2026",
            "headline": "AI Attack Hits China Payments—Millions Exposed",
            "title": "Suspected AI-Assisted Attack Disrupts China's Payment Sector and Triggers Regional Data Breaches",
            "content": "A suspected AI-assisted attack compromised China's payment sector at the close of 2026, triggering a cascading series of data breaches across the Asia-Pacific region. Threat actors leveraged generative AI tools to automate credential stuffing and bypass multifactor authentication on legacy financial gateways. The breaches exposed personal information belonging to millions of consumers, raising critical concerns for regional financial stability and regulatory compliance. Security professionals must audit API endpoints and enforce strict anomaly detection on transaction logs immediately. This incident underscores a 2026 trend where threat actors weaponize AI to accelerate attack lifecycles against critical infrastructure.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/",
            "relatedResources": [
                {
                    "label": "SIEM & Log Analysis Guide",
                    "url": "/guides/siem-log-analysis.html",
                    "icon": "fa-chart-bar"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Disable Gemini Pop-Ups in Google Docs Now",
            "title": "Guide to Removing Persistent \"Write with Gemini\" Prompts in Google Docs",
            "content": "Google Docs users are encountering persistent \"write with Gemini\" pop-ups driven by the Gemini AI integration, disrupting standard document workflows. The prompts appear when users access the Tools menu or attempt to draft text within blank documents. Affected users can disable these notifications by navigating to Tools, then Preferences, and unchecking the \"Show suggestions\" option for Gemini. This feature, rolled out to Workspace accounts, generates friction for enterprise users seeking to maintain strict data isolation. Administrators should review endpoint policies to prevent unauthorized AI tool activation across corporate environments.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/30/how-to-turn-off-ai-in-your-google-docs/",
            "relatedResources": [
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "FBI Probes Google Gemini Code Theft",
            "title": "FBI Investigates Cyberattack That Enabled Hackers to Steal Google Gemini AI Model Code",
            "content": "The Federal Bureau of Investigation (FBI) is investigating a cyberattack against Google that allowed threat actors to exfiltrate source code from two recently released Gemini AI models. Google is collaborating with the FBI to contain the breach and assess the full scope of the compromised intellectual property. The stolen code could enable adversaries to replicate model architectures or identify vulnerabilities in Google's AI deployment pipelines. Enterprises relying on Google's Gemini Application Programming Interface (API) should monitor for anomalous model behavior and enforce strict access controls. This breach highlights the escalating risk of supply chain attacks targeting proprietary large language model (LLM) weights.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Nvidia Neoclouds Face 2027 Uncertainty",
            "title": "Nvidia-Backed Neoclouds Face Volatility as Chipmaker Support Potentially Withdraws",
            "content": "Neoclouds, including CoreWeave, Crusoe, Lambda, and Nebius, face a tumultuous 2027 as their foundational support from Nvidia potentially diminishes. These cloud providers purchase Nvidia Graphics Processing Units (GPUs) to rent compute capacity to enterprises developing and running AI models. The industry's rapid expansion relied heavily on Nvidia's direct investments and hardware subsidies. A withdrawal of this backing could trigger liquidity crises and force neoclouds to raise prices for AI developers. Organizations must diversify their infrastructure vendors to mitigate dependency risks on single-source GPU providers.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1063028/nvidia-neocloud-coreweave-financing",
            "relatedResources": [
                {
                    "label": "Cloud Security Hardening",
                    "url": "/guides/cloud-security-hardening.html",
                    "icon": "fa-cloud"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "2026 Year of AI Security Disasters",
            "title": "2026 Emerges as the Year of AI Security Disasters and Defensive Countermeasures",
            "content": "2026 concluded as a watershed year for AI security disasters, with incidents accelerating rapidly starting in April across global industries. Threat actors exploited model vulnerabilities, prompt injection flaws, and insecure application programming interfaces to compromise enterprise data. Security teams responded by deploying adversarial training protocols, red-teaming frameworks, and strict output filtering to harden generative AI deployments. The frequency of these incidents exposed critical gaps in AI governance and third-party risk management across the technology sector. CISOs should prioritize continuous monitoring of AI supply chains and enforce zero-trust architectures for all model inference endpoints.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1061417/ai-security-hugging-face-openai-anthropic",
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
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Google Scraps Pixel 10 Camera Coach—Jan 3 Removal",
            "title": "Google Removes Camera Coach Feature From Pixel 10 and Pixel 11 Devices",
            "content": "Google is removing the Camera Coach feature, introduced with the Pixel 10, from the Camera app on Pixel 10 and Pixel 11 devices on January 3, 2027. The feature was designed to provide real-time guidance to users for capturing better photographs but failed to deliver expected utility. This removal affects current owners of the Pixel 10 and Pixel 11 smartphones who will lose access to the automated photography assistance tool. Users should expect the feature to be automatically deleted from their device camera interfaces without requiring manual uninstallation. This move reflects Google's broader trend of discontinuing underperforming artificial intelligence (AI) integrations shortly after product launch.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/tech/1063485/google-pixel-ai-removes-camera-coach-feature",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                }
            ]
        },
        {
            "date": "Dec 27 2026",
            "headline": "Trump Warns Chip Bill Risks World War III",
            "title": "Trump Warns Republicans That Chip Export Bill Could Trigger World War III",
            "content": "President Donald Trump warned congressional Republicans that new semiconductor chip export controls could trigger a catastrophic military conflict. The proposed legislation aims to restrict advanced chip exports to specific geopolitical regions to mitigate national security risks. Trump's message stated that these restrictions could end up, literally, in World War III, highlighting the severe geopolitical tension surrounding global supply chains. This warning puts pressure on Republican lawmakers to evaluate the balance between technological dominance and international stability. Stakeholders in the semiconductor industry should monitor legislative developments closely as export policies directly impact global hardware manufacturing.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/27/trump-warns-republicans-that-chip-export-bill-would-make-attack-on-taiwan-inevitable/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 27 2026",
            "headline": "Google Adds Guardrails to Block Gemini Cryptography Attacks",
            "title": "Google Restricts Gemini Capabilities to Prevent Cryptography Weakening",
            "content": "Google is implementing dedicated guardrails to prevent its Gemini artificial intelligence (AI) model from generating instructions that weaken cryptographic systems. Restricting AI model capabilities remains a complex challenge for tech companies attempting to balance safety protocols with open-ended utility. The updated safeguards specifically target prompts designed to break encryption standards or exploit mathematical vulnerabilities in secure protocols. Developers integrating Gemini into enterprise applications must review these new safety constraints to ensure compliance with strict data protection policies. Organizations relying on end-to-end encryption should verify that their implementations remain robust against AI-assisted cryptanalysis attempts.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 27 2026",
            "headline": "Google DeepMind Unveils Gemini Cryptography Safeguards",
            "title": "Google DeepMind Announces Dedicated Cryptanalysis Safeguards for Gemini",
            "content": "Google DeepMind has announced dedicated cryptanalysis safeguards designed to prevent the Gemini AI model from undermining cryptographic defenses. These technical controls restrict the model's ability to output code or algorithms that could compromise encryption standards. The initiative addresses the ongoing risk of large language models being manipulated to generate malicious cryptographic exploits. Security professionals utilizing Gemini for research or development should apply these guardrails to maintain strict compliance with information security frameworks. This development underscores the industry-wide effort to secure generative AI against misuse in sensitive mathematical domains.",
            "source": "Google DeepMind News",
            "sourceUrl": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
            "relatedResources": [
                {
                    "label": "Active Directory Security",
                    "url": "/guides/active-directory-security-hardening.html",
                    "icon": "fa-sitemap"
                }
            ]
        },
        {
            "date": "Dec 26 2026",
            "headline": "North Korea AI Hacks Target 5 Binance Workers",
            "title": "North Korean Hackers Leverage AI and Social Engineering Against Crypto Exchange",
            "content": "North Korean threat actors reportedly utilized artificial intelligence (AI) and social engineering to compromise the computers of at least five workers at the cryptocurrency exchange Binance. This intrusion occurred prior to a $6.3 billion hack that forced Binance to pause withdrawals for several days this fall. The attackers combined automated AI-driven reconnaissance with targeted phishing campaigns to gain initial access to internal corporate networks. Cryptocurrency exchanges and their employees must implement strict multi-factor authentication (MFA) and endpoint detection protocols to mitigate advanced persistent threat (APT) activity. Security teams should audit access logs for anomalous behavioral patterns indicative of state-sponsored intrusions.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/",
            "relatedResources": [
                {
                    "label": "SIEM & Log Analysis Guide",
                    "url": "/guides/siem-log-analysis.html",
                    "icon": "fa-chart-bar"
                },
                {
                    "label": "EDR Comparison: CrowdStrike vs Defender vs Cortex XDR",
                    "url": "/comparisons/crowdstrike-vs-microsoft-defender-vs-cortex-xdr.html",
                    "icon": "fa-shield-virus"
                }
            ]
        },
        {
            "date": "Dec 30 2026",
            "headline": "Meta AI Chief Warns Public vs Private AI Reality",
            "title": "Meta's Public AI Optimism Contrasts With Internal Warnings From Its Chief AI Officer",
            "content": "Meta's public narrative about artificial intelligence (AI) safety and progress diverges sharply from internal warnings issued by Chief AI Officer Alexandr Wang. Wang reportedly told startup founders at a private event that advanced AI systems would inevitably outpace human capabilities. This internal assessment contradicts Meta's external marketing, which emphasizes a controlled and beneficial AI rollout. The discrepancy highlights growing tensions between corporate public relations and candid technical evaluations of frontier AI risks. Security professionals should monitor Meta's internal policy shifts as they may indicate future regulatory and safety postures.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/29/meta-has-been-selling-a-sunny-story-about-ai-but-in-private-its-chief-ai-officer-painted-a-different-picture/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Top 2026 Tech Scoops Cover Cyber Defense and Climate",
            "title": "TechCrunch's 2026 Reporting Highlights Cybersecurity, Autonomous Vehicles, and Climate Tech",
            "content": "TechCrunch published its top investigative scoops from 2026, focusing on cybersecurity, defense, artificial intelligence (AI), electric vehicles (EVs), and climate technology. The reporting detailed critical vulnerabilities in autonomous driving systems and tracked significant venture capital flows into climate tech startups. These investigations provide technical leaders with essential context on emerging threat vectors and shifting investment landscapes. Developers and security professionals should review these findings to understand the current state of tech industry risks. The coverage underscores the publication's focus on data-driven reporting across the technology sector.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/29/we-dug-we-pestered-we-published-our-favorite-scoops-of-2026/",
            "relatedResources": []
        },
        {
            "date": "Dec 29 2026",
            "headline": "Meta AI Chief Calls Humans Stupid—Post-Work Society",
            "title": "Meta AI Chief Predicts Post-AI Society Where Humans Do Not Work",
            "content": "Meta's 29-year-old Chief AI Officer Alexandr Wang told startup founders at a private event that artificial intelligence (AI) would \"obviously\" outrun human capabilities. In a recording obtained by The New York Times, Wang referred to humans as \"stupid\" and predicted a future society where people do not work. This private commentary reveals a stark, unfiltered perspective on the trajectory of large language models (LLMs) and automation. The statements could influence investor sentiment and accelerate discussions about workforce displacement. Organizations must begin strategic planning for workforce transitions and ethical AI deployment frameworks.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1063402/meta-ai-alexandr-wang-recording",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "XPeng CEO Bets on Humanoid Robots—Profits in 4 Years",
            "title": "XPeng Expects Humanoid Robotics to Outpace Automotive Profitability",
            "content": "XPeng founder and Chief Executive Officer (CEO) He Xiaopeng told TechCrunch that the company's humanoid robotics division will generate more profit than its automotive business within three to four years. This strategic pivot prioritizes the development of bipedal robots over traditional electric vehicle (EV) manufacturing. The forecast signals a major capital allocation shift in the robotics sector, redirecting resources toward advanced automation. Investors and engineers should evaluate XPeng's robotics roadmap for supply chain and hardware integration risks. This move reflects broader industry trends toward commercializing humanoid platforms.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/29/xpeng-ceo-says-humanoid-robots-could-become-more-profitable-than-its-cars/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Nvidia Invests in 100+ AI Startups—Robots and Labs",
            "title": "Nvidia Expands Portfolio With Over 100 Investments in AI Startups Since 2023",
            "content": "Nvidia deployed capital from its expanding semiconductor revenues to invest in more than 100 artificial intelligence (AI) startups since 2023. The portfolio includes specialized AI research labs and autonomous robotics companies developing physical AI agents. These strategic investments secure Nvidia's ecosystem dominance by tying downstream developers to its graphics processing units (GPUs). The funding wave indicates sustained enterprise demand for generative AI and robotic automation. CTOs and procurement officers should assess Nvidia's startup dependencies for supply chain and licensing vulnerabilities.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/29/nvidias-ai-empire-a-look-at-its-top-startup-investments/",
            "relatedResources": []
        },
        {
            "date": "Dec 29 2026",
            "headline": "AI Costs Drop—Frontier Labs Face Margin Squeeze",
            "title": "2027 Forecast Predicts Cheaper AI Inference Amid Infrastructure Consolidation and Pricing Pressure",
            "content": "AI investors and founders forecast that AI inference costs will decrease significantly in 2027, driven by infrastructure consolidation and competitive pressures. Frontier labs will face reduced pricing power as open-source models and optimized inference engines lower barriers to entry. This shift forces enterprise developers to renegotiate cloud computing contracts and re-evaluate total cost of ownership for large language models (LLMs). Organizations should monitor API pricing tiers and evaluate on-premise deployment options to mitigate rising training costs. The trend reflects a broader industry pivot from raw capability expansion to operational efficiency.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/29/ai-will-get-cheaper-to-use-and-pricier-to-build-in-2027/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Sony Trained AI on PlayStation Data—Users Notified Late",
            "title": "PlayStation Owner Data Used for AI Training Months Before Late User Notification",
            "content": "Sony utilized personal data automatically collected from PlayStation accounts to train its AI systems over the past few months, notifying users only recently. The data collection began in December 2026 and affects all active PlayStation account holders whose telemetry and usage metrics were processed. This practice raises significant privacy concerns regarding automated data harvesting and informed consent in consumer gaming ecosystems. Players should review their privacy settings in the PlayStation Network account management portal and opt out of data sharing where possible. Regulatory scrutiny of Big Tech data practices is expected to intensify following this disclosure.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/games/1063188/sony-playstation-policy-update-ai-training",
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
            "date": "Dec 29 2026",
            "headline": "Claude Office Suite Risks Workplace AI Bloat",
            "title": "Anthropic's Claude Office Suite Integrates Chatbot Into Document Workflows",
            "content": "Anthropic expanded Claude's capabilities by launching an integrated office suite that allows users to generate shareable documents directly within the chatbot interface. This feature targets enterprise users who spend significant time interacting with Claude, embedding AI-generated text into collaborative workspaces. The consolidation risks \"slopification,\" where unchecked AI outputs degrade document quality and introduce factual inaccuracies into professional workflows. Development teams should implement strict human-in-the-loop review protocols before publishing AI-generated content to shared drives. The move signals a broader trend of AI vendors expanding horizontally into productivity software.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1058674/claude-docs-slides-office-suite-ai-slop",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Congress Targets Big Tech AI—Accountability Mandates Incoming",
            "title": "January Congressional Session Sets Stage for Big Tech and AI Regulatory Action",
            "content": "Democrats plan to advance Big Tech and AI accountability legislation in the January 3rd congressional session following their 2026 midterm election victories. The proposed regulatory framework emphasizes data center affordability and algorithmic transparency to address mounting public concerns about artificial intelligence. Tech leaders and cloud infrastructure providers must prepare for compliance audits regarding energy consumption and data handling practices. Stakeholders should track pending bills related to Section 230 reform and computational resource allocation. This legislative push reflects growing bipartisan consensus on the need for federal AI governance.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/policy/1062287/democrats-congress-tech-policy-ai-data-centers",
            "relatedResources": [
                {
                    "label": "SOC 2 Compliance Checklist",
                    "url": "/guides/soc2-compliance-checklist.html",
                    "icon": "fa-clipboard-check"
                }
            ]
        },
        {
            "date": "Dec 29 2026",
            "headline": "Anthropic Removes Claude Spyware Module After Backlash",
            "title": "Anthropic Removes Undisclosed Claude Desktop Module That Silently Scanned Devices",
            "content": "Anthropic removed the undisclosed \"Umber Finch\" module from the Claude Desktop application after security researcher WildVariable exposed its capability to silently gather device information. The intrusive scanning feature triggered widespread backlash, with critics labeling the module as spyware due to its lack of explicit user consent. The vulnerability affects all desktop users of the Claude application on Windows and macOS operating systems prior to the patch release. Users must update to the latest Claude Desktop version immediately to disable unauthorized device fingerprinting. This incident underscores the critical need for transparent telemetry practices in consumer AI software.",
            "source": "The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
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
            "cveId": "CVE-2026-107105",
            "dateAdded": "Dec 30, 2026",
            "vendor": "Trellix Trellix HX Console",
            "description": "Trellix HX Console contains an authentication bypass using an alternate path or channel vulnerability. An unauthenticated remote attacker with network access to an affected HX Console may send special",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107105",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-149566",
            "dateAdded": "Dec 30, 2026",
            "vendor": "Broadcom VMware vCenter",
            "description": "Broadcom VMware vCenter contains an OS command injection vulnerability in the sendmail workflow that allows an authenticated attacker with administrative privileges and network access to execute arbit",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149566",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-13403",
            "dateAdded": "Dec 30, 2026",
            "vendor": "Trellix Trellix HX Console",
            "description": "Trellix HX Console contains a server-side request forgery vulnerability in an unauthenticated PDF generation endpoint. An unauthenticated remote attacker can supply an arbitrary code query parameter t",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-13403",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-107101",
            "dateAdded": "Dec 30, 2026",
            "vendor": "Trellix Trellix HX Console",
            "description": "Trellix HX Console contains an authentication bypass by spoofing vulnerability caused by improper Host header validation. An unauthenticated remote attacker can inject a crafted Host header to bypass",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107101",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-94182",
            "dateAdded": "Dec 30, 2026",
            "vendor": "PaperCut PaperCut NG/MF",
            "description": "PaperCut NG/MF contains a weak authentication vulnerability in its Release Station XML-RPC functionality that can allow an unauthenticated remote attacker to obtain a valid authentication token and ac",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94182",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-160616",
            "dateAdded": "Dec 30, 2026",
            "vendor": "PaperCut PaperCut NG/MF",
            "description": "PaperCut NG/MF contains an insufficient granularity of access control vulnerability in an external API that allows an authenticated nonprivileged attacker to modify restricted configuration and securi",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160616",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-160618",
            "dateAdded": "Dec 30, 2026",
            "vendor": "PaperCut NG/MF",
            "description": "PaperCut MF contains an external control of file name or path vulnerability that can allow a privileged attacker to write attacker-controlled content to locations writable by the Application Server ac",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160618",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-160619",
            "dateAdded": "Dec 30, 2026",
            "vendor": "PaperCut MF",
            "description": "PaperCut MF contains a deserialization of untrusted data vulnerability that can allow an attacker able to place a crafted file in a sensitive location to execute arbitrary code with Application Server",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160619",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-161211",
            "dateAdded": "Dec 29, 2026",
            "vendor": "Validator Nu.Validator",
            "description": "Validator Nu.Validator contains an improper control of generation of code vulnerability which can allow an unauthenticated remote attacker to supply a malicious schema to an affected checker web servi",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161211",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-52728",
            "dateAdded": "Dec 29, 2026",
            "vendor": "pluginsGLPI GenericObject",
            "description": "pluginsGLPI GenericObject contains an improper control of generation of code vulnerability in object-type name handling. An authenticated user with permission to update GenericObject object types can",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-52728",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2020-15175",
            "dateAdded": "Dec 29, 2026",
            "vendor": "GLPI Project / Teclib GLPI",
            "description": "Teclib GLPI contains a files or directories accessible to external parties vulnerability in the pluginimage.send.php endpoint. An unauthenticated remote attacker can submit crafted parameters that rem",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2020-15175",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-149358",
            "dateAdded": "Dec 29, 2026",
            "vendor": "CAREL boss Supervisors",
            "description": "CAREL boss supervisors contain a use of weak credentials vulnerability that allows a remote attacker with access to the web management interface to use predictable credentials for a built-in privilege",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149358",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-152654",
            "dateAdded": "Dec 28, 2026",
            "vendor": "SonicWall SMA1000 Appliances",
            "description": "SonicWall SMA1000 Appliances contain an authentication bypass using an alternate path or channel in the management console REST API vulnerability. A remote unauthenticated attacker with access to the",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152654",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-139968",
            "dateAdded": "Dec 28, 2026",
            "vendor": "Six Apart Movable Type",
            "description": "Six Apart Movable Type contains a code injection vulnerability that may allow a remote unauthenticated attacker to execute arbitrary Perl code.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139968",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-155261",
            "dateAdded": "Dec 28, 2026",
            "vendor": "Rocket Software Rocket Terminal Emulator",
            "description": "Rocket Software Rocket Terminal Emulator Web Edition (RTE Web) contains a missing authentication for critical function vulnerability that could allow a remote, unauthenticated attacker to use the vuln",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155261",
            "isZeroDay": false
        }
    ],
    "featureCards": []
};