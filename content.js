// TheHGTech Website Content
// Update this file to change website content

const websiteContent = {
    "cyberShorts": [
        {
            "date": "Dec 18 2026",
            "headline": "ServiceNow AI Bug Enables Unauthenticated Code Execution",
            "title": "Critical ServiceNow AI Platform Flaw Allows Unauthenticated Code Execution",
            "content": "ServiceNow patched a critical sandbox escape vulnerability, tracked as CVE-2026-138442 with a CVSS score of 9.3, within its AI Platform. The flaw permits unauthenticated arbitrary code execution on affected instances. Active exploitation attempts have been observed in the wild against enterprise environments utilizing the platform. Administrators must immediately apply the released security updates to mitigate the risk of full system compromise. This incident underscores the expanding attack surface of enterprise artificial intelligence deployments.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html",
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
            "date": "Dec 18 2026",
            "headline": "SonicWall Flags Active Exploits on SMA 1000",
            "title": "SonicWall Warns of Active Exploitation of Critical SMA 1000 Authentication Bypass",
            "content": "SonicWall released security fixes for a critical authentication bypass vulnerability, CVE-2026-152654, scoring 9.8 on the CVSS scale, impacting SMA 1000 Series appliances. Suspected exploitation attempts are currently targeting unpatched systems in the wild. Successful compromise allows remote attackers to bypass authentication and execute commands on the network management gateway. Organizations must upgrade to the latest firmware immediately to prevent unauthorized network access. This flaw highlights the persistent targeting of critical network infrastructure management tools.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html",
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
            "date": "Dec 18 2026",
            "headline": "4 Critical VMware Flaws Enable Host Code Execution",
            "title": "Broadcom Discloses 4 Critical VMware Flaws Enabling VM Escape",
            "content": "Broadcom released updates for 13 security vulnerabilities across VMware ESX, vCenter, Workstation, Fusion, and Remote Console, including 4 critical issues. These critical flaws, such as CVE-2026-149556, could enable virtual machine (VM) escape and arbitrary code execution on the underlying host systems. Successful exploitation grants attackers complete control over the hypervisor and all contained guest operating systems. Administrators must deploy the latest patches immediately to protect their virtualization infrastructure. This disclosure reflects the high-value target status of enterprise virtualization environments.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html",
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
            "date": "Dec 17 2026",
            "headline": "Node.js 26 JSON.parse Flaw Enables Unauthenticated RCE",
            "title": "Critical Node.js 26 JSON.parse Flaw Allows Unauthenticated Remote Code Execution",
            "content": "A critical vulnerability in the JSON.parse() function within Node.js 26 allows unauthenticated remote attackers to crash applications and execute arbitrary code on servers. The Node.js security team reproduced a privately reported exploit demonstrating successful remote code execution without valid credentials. Attackers can trigger this flaw by sending malicious JSON payloads to vulnerable applications. Users must upgrade to a patched version of Node.js 26 immediately to mitigate the risk of server takeover. This flaw exposes the risks of parsing untrusted data in high-performance runtime environments.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "18-Second Hijacks AI Bank Hacks Top Threats",
            "title": "ThreatsDay Report Highlights 18-Second Hijacks and AI-Powered Financial Breaches",
            "content": "The latest ThreatsDay report details a shift toward rapid account takeovers, with some account hijacks completing in as little as 18 seconds, alongside AI-powered attacks targeting financial institutions. Threat actors increasingly rely on automated tools to identify vulnerable servers and execute tedious reconnaissance phases of intrusion. The report catalogs over 100 critical vulnerabilities and 17 additional security stories affecting global enterprises. Security teams must prioritize rapid patch management and deploy multi-factor authentication to counter automated attacks. This trend illustrates how artificial intelligence is lowering the barrier to entry for cybercriminals.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/threatsday-18-second-account-hijack-ai.html",
            "relatedResources": [
                {
                    "label": "API Security Best Practices",
                    "url": "/guides/api-security-best-practices.html",
                    "icon": "fa-plug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "PHP Patches 5 Critical Flaws—Update Immediately",
            "title": "PHP Security Updates Resolve Critical Code Execution Vulnerabilities",
            "content": "The PHP development team released security updates resolving five critical security defects, three high-severity issues, and seven moderate-severity flaws. These vulnerabilities expose applications to remote code execution and server-side request forgery across affected PHP versions. Security teams must prioritize patching production environments running PHP 8.1 and 8.2 to mitigate active exploitation risks. This release underscores the ongoing threat landscape targeting legacy web application stacks. Administrators should verify patch deployment across all production servers by December 20, 2026.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/php-security-updates-resolve-critical-code-execution-vulnerabilities/",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "CISA Catalog Grows—3 Actively Exploited Flaws",
            "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
            "content": "CISA added three vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog based on confirmed evidence of active exploitation in the wild. The catalog now includes CVE-2026-133146 affecting Ping Identity PingAM and CVE-2026-151754 targeting Barracuda Email Security Gateway OS command injection. Federal agencies must remediate these flaws within 15 days per binding operational directive 22-01. Organizations relying on these enterprise identity and email security platforms face severe compromise risks if patches remain unapplied. Security leaders should audit asset inventories for these specific products immediately.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog",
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
            "date": "Dec 17 2026",
            "headline": "Oxford Imaris Viewer Flaw—Code Execution Risk",
            "title": "Oxford Instruments Imaris Viewer Vulnerabilities Disclosed",
            "content": "Oxford Instruments Imaris Viewer contains vulnerabilities that allow attackers to disclose sensitive information and execute arbitrary code upon successful exploitation. The affected product versions include Imaris Viewer CVSS Vendor Equipment v3 with a base severity score of 7.8. Researchers identified these flaws through the CSAF Summary, highlighting risks to biomedical imaging and research laboratories. Compromised systems could leak proprietary microscopy data or allow threat actors to deploy additional payloads. Institutions must update to the latest patched release of Imaris Viewer to eliminate this attack surface.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "LPD-503 Unauthenticated Access—CVSS 9.8",
            "title": "LPD-MAX LPD-503 Vulnerability Enables Unauthenticated Config Tampering",
            "content": "The LPD-MAX LPD-503 industrial device vulnerability (CVE-2026-123793) allows unauthenticated attackers to view and modify network and Modbus configuration settings. Exploitation carries a critical CVSS v3 severity score of 9.8, indicating a severe impact on operational technology environments. Threat actors targeting manufacturing or utility sectors could disrupt physical processes or pivot deeper into industrial control networks. Security teams must isolate exposed devices and apply vendor-supplied firmware updates. Network segmentation remains critical to containing potential lateral movement from compromised OT endpoints.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04",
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
            "date": "Dec 17 2026",
            "headline": "IIS2Bleed In-the-Wild—Remote Memory Disclosure",
            "title": "Microsoft Flags In-the-Wild Exploitation of IIS2Bleed Vulnerability",
            "content": "Microsoft confirmed in-the-wild exploitation of CVE-2026-145705, a critical HTTP.sys driver flaw tracked as IIS2Bleed. The vulnerability permits remote, unauthenticated attackers to view memory from a privileged process on affected Windows Server installations running Internet Information Services (IIS). Successful exploitation could expose sensitive authentication tokens or cryptographic keys residing in kernel memory. Administrators must deploy the available security patch immediately to prevent information disclosure and potential privilege escalation. This active exploitation marks a critical escalation for a core Windows networking component.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/",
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
            "date": "Dec 17 2026",
            "headline": "PHP Fixes 5 Critical Flaws—2 Bugs 20 Years Old",
            "title": "PHP Patches 15 Flaws Including Decades-Old Command Execution Bugs in Apache Module",
            "content": "The PHP development team has patched 15 security flaws across all supported versions, including five rated critical. Two of these critical vulnerabilities have resided in PHP's Apache module since 2003 and 2005, enabling command execution under specific server configurations. The patches impact all supported PHP versions, requiring administrators to update their web server environments immediately to mitigate remote code execution risks. This release highlights the persistent risk of legacy code paths in widely deployed open-source software. Operators must verify their server configurations and apply the updated patches to prevent potential exploitation.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "AI Agents Download Malicious Packages—Zero Repo Hacks",
            "title": "AI Agents at Fortune 500 Firms Download Researcher-Planted Packages in Supply Chain Experiment",
            "content": "Cybersecurity researchers demonstrated a software supply chain attack where AI agents at Fortune 500 firms autonomously downloaded malicious packages. Attackers planted malicious code in public repositories, allowing the artificial intelligence (AI) agents to fetch and install the compromised dependencies without modifying the original source repositories. This novel vector threatens large enterprises by bypassing traditional repository security controls through automated agent workflows. Organizations must audit AI-driven software procurement tools and implement strict software bill of materials (SBOM) verification. Developers should restrict agent permissions to trusted, internal package registries to prevent unauthorized code execution.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Ignition Gateway Flaw Allows Database Record Modification",
            "title": "CISA Advises on Inductive Automation Ignition Vulnerability Allowing Database Record Modification",
            "content": "CISA issued an advisory for a vulnerability in Inductive Automation Ignition Gateway versions 8.3.0 and later. Successful exploitation of this flaw allows an attacker to modify database records within the datasource account's permissions. The vulnerability carries a CVSS v3 base score of 6.5, indicating a medium severity impact on affected industrial control system deployments. Organizations running these gateway versions must apply vendor-supplied patches to restrict unauthorized database access. Maintaining strict network segmentation for industrial control systems remains a critical defense-in-depth strategy against such intrusions.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Lantronix EDS5000 Predictable File Overwrite—Root Privileges",
            "title": "CISA Warns Lantronix EDS5000 Vulnerability Enables Predictable File Overwrite",
            "content": "CISA published an advisory regarding a vulnerability in Lantronix Inc. EDS5000 Device Server firmware. An unauthenticated attacker can exploit this flaw to force a root-privileged service to create or overwrite a predictable file with attacker-supplied content. Successful exploitation leads to full system compromise, granting the attacker root-level control over the embedded device. Administrators must update the EDS5000 Device Server firmware to the latest patched version to block unauthenticated remote access. Securing embedded network devices with strong authentication and network isolation is essential to prevent unauthorized system takeover.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "NetGuardian832-G5 Vulnerabilities Enable Full Device Takeover",
            "title": "CISA Flags 12 Vulnerabilities in DPS Telecom NetGuardian832-G5 Leading to Full Control",
            "content": "CISA issued an advisory for 12 vulnerabilities in DPS Telecom NetGuardian832-G5 devices running version v5.0B and later. Successful exploitation of these flaws allows an attacker to take full control of the network monitoring device. The affected product carries a CVSS v3 base score of 9.8, reflecting a critical severity level due to the potential for unauthenticated remote code execution. Network operators must immediately update the NetGuardian832-G5 firmware to mitigate the risk of complete device compromise. Isolating telemetry devices on dedicated management networks prevents lateral movement if a breach occurs.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Unauthenticated ERP Takeover—CVSS 9.8 CVE-2026-147536",
            "title": "Crebri Technologies ERP Vulnerability Allows Unauthenticated User Account Takeover",
            "content": "Crebri Technologies ERP contains a critical vulnerability that allows unauthenticated attackers to take over user accounts. The flaw, tracked as CVE-2026-147536, affects all versions of Crebri Technologies ERP 1 and carries a CVSS v3.0 base score of 9.8. Successful exploitation grants full account compromise, posing severe risks to organizations relying on this enterprise resource planning system. Security teams must apply vendor-supplied patches immediately and enforce multi-factor authentication to mitigate unauthorized access. This incident underscores the persistent threat of unauthenticated flaws in legacy business infrastructure.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01",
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
            "date": "Dec 17 2026",
            "headline": "Tenda HG15 Full Admin Access—Firewall Rules Exposed",
            "title": "Tenda Technology Co. HG15 Vulnerabilities Grant Full Administrative Access",
            "content": "Tenda Technology Co. HG15 devices are vulnerable to flaws that allow attackers to gain full administrative access and alter firewall rules. The affected hardware, specifically the Tenda HG15 AX1500 Wi-Fi VoIP XP series, also exposes a root-owned telnet service to remote exploitation. Attackers can leverage these vulnerabilities to completely compromise network perimeter defenses and intercept sensitive traffic. Administrators should disable telnet, update firmware to the latest patched release, and restrict management interfaces to trusted networks. This reflects a broader trend of insecure default services in consumer-grade networking equipment.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "ZLT X300 5G Router—Command Injection Enables Code Execution",
            "title": "Tozed Kangwei ZLT X300 5G CPE Router Vulnerability Enables Arbitrary Command Execution",
            "content": "The Tozed Kangwei ZLT X300 5G CPE Router is vulnerable to a flaw that allows attackers to inject arbitrary commands for remote code execution. The ZLT X300 and X300A models are affected, with the vulnerability carrying a CVSS v3.0 base score of 8.8. Successful exploitation enables complete device control, potentially disrupting connectivity for all downstream systems on the local network. Organizations using these 5G customer premises equipment devices must update to the vendor-recommended secure version immediately. This highlights ongoing risks associated with command injection in telecommunications hardware.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "OFFIS DCMTK Memory Flaws—Denial-of-Service Risk",
            "title": "OFFIS DCMTK Toolkit Vulnerabilities Trigger Memory Leaks and DoS",
            "content": "OFFIS DCMTK, a medical imaging toolkit, is affected by vulnerabilities that can trigger memory leaks or cause denial-of-service conditions. The affected versions fall under the OFFIS DCMTK Toolkit 2 category, with the flaws carrying a CVSS v3.0 base score of 7.5. Attackers can exploit out-of-bounds read issues to crash applications or exhaust system memory, disrupting critical healthcare imaging workflows. Developers and system administrators should update the toolkit to the latest patched release and monitor logs for anomalous crashes. These flaws emphasize the security implications of widely used open-source medical libraries.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Netis MW5360 Router—Full Device Control and Network Disruption",
            "title": "Netis Systems MW5360 Router Vulnerability Enables Full Control and Network Disruption",
            "content": "Netis Systems MW5360 routers are vulnerable to a flaw that allows attackers to take full control of the device and execute arbitrary commands. The MW5360 Router is affected, and successful exploitation can also disrupt network connectivity for all connected systems. This vulnerability enables complete compromise of the network perimeter, allowing threat actors to intercept, modify, or block traffic passing through the device. Network operators must install the vendor patch immediately and isolate affected routers from untrusted networks. This incident adds to the growing list of critical flaws in edge networking hardware.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06",
            "relatedResources": [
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
            "date": "Dec 17 2026",
            "headline": "Lutnick Fails to Shield Nvidia CEO from Senate",
            "title": "Commerce Secretary Howard Lutnick Defends Jensen Huang Amid China Chip Smuggling Probe",
            "content": "Commerce Secretary Howard Lutnick testified before a skeptical bipartisan Senate panel regarding the suspected smuggling of advanced Nvidia chips into China. He stated he knows of no way in which Nvidia CEO Jensen Huang compromised national security. One Senator explicitly challenged Lutnick, asking how he could defend Huang given the severity of the allegations. The hearing highlights escalating congressional scrutiny over semiconductor export controls and advanced artificial intelligence hardware. Security professionals should monitor ongoing investigations by the Department of Commerce for updated compliance mandates.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/policy/1058656/commerce-secretary-howard-lutnick-senate-hearing",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Senator Confronts Lutnick on Nvidia CEO Risk",
            "title": "Senate Panel Questions Commerce Secretary on Nvidia CEO National Security Role",
            "content": "During a three-hour hearing, a Senator directly confronted Commerce Secretary Howard Lutnick after he claimed Nvidia CEO Jensen Huang posed no national security risk. Lutnick faced an openly contemptuous bipartisan panel probing the suspected smuggling of advanced Nvidia chips into China. The exchange underscored deep political divisions over regulating artificial intelligence hardware exports. Stakeholders in the semiconductor sector must anticipate stricter congressional oversight of supply chain logistics. Analysts should track subsequent legislative drafts targeting advanced computing device transfers.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/lutnick-stands-by-embattled-nvidia-ceo-jensen-huang/",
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
            "headline": "Google Reverses AI Overviews School Policy",
            "title": "Google Scraps Mandatory AI Overviews in School Products After FTC Settlement",
            "content": "Google reversed its policy forcing AI overviews and related features into school-focused products following a settlement with the Federal Trade Commission (FTC). Google VP and General Manager of Education Chris Phillips announced the change, stating administrators will soon gain control over these settings. The reversal addresses privacy and academic integrity concerns raised by educators and child advocacy groups. School IT departments must verify updated Google Workspace for Education configurations to disable generative AI features. This settlement reflects broader regulatory pressure on consumer artificial intelligence deployments.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/policy/1057620/google-search-ai-schools-ftc",
            "relatedResources": []
        },
        {
            "date": "Dec 18 2026",
            "headline": "Nemotron 3.5 Arabic Transcription Prompt Guide",
            "title": "Optimizing Arabic ASR with NVIDIA Nemotron 3.5 Transcribe",
            "content": "Developers utilizing the NVIDIA Nemotron 3.5 Transcribe model for Arabic Automatic Speech Recognition (ASR) must specify the prompt language to ensure accurate tokenization. The model processes audio inputs differently based on whether the prompt is written in English or Arabic, directly impacting transcription accuracy. Misaligned prompt languages cause the model to default to English tokenization, degrading performance on Arabic phonetics and dialects. Engineering teams should explicitly set the prompt language parameter to Arabic before submitting audio batches. This requirement highlights the critical role of prompt engineering in multilingual large language model (LLM) deployments.",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts",
            "relatedResources": []
        },
        {
            "date": "Dec 18 2026",
            "headline": "Meta Data Center Spurs 7 New Gas Plants",
            "title": "Meta's Louisiana AI Data Center Triggers Utility Expansion and Rate Hikes",
            "content": "Local utility Entergy plans to build seven new gas-fired power plants to support Meta's planned rural Louisiana data center, testing Congress's new permitting law. This infrastructure expansion threatens to saddle nearby residential customers with substantially higher electricity bills as utilities recoup capital costs. The project underscores the severe energy demands of modern artificial intelligence training and inference workloads. Local policymakers and grid operators must evaluate the environmental and economic trade-offs of AI-driven power consumption. Residents should review upcoming utility rate filings to anticipate regional cost increases.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1058774/meta-ai-data-center-baaja-permitting-law",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 18 2026",
            "headline": "Thinking Machines Delivers Real-Time AI Model",
            "title": "Thinking Machines Launches Real-Time AI Model in Limited Preview After Bumpy 2026",
            "content": "Thinking Machines Lab launched its real-time AI model in limited preview, fulfilling a commitment made roughly seven months ago. The model processes user inputs with low latency, enabling dynamic conversational capabilities without significant processing delays. This release provides a tangible milestone for the startup founded by former OpenAI Chief Technology Officer Mira Murati after a challenging 2026. Security professionals and developers should evaluate the API endpoints for integration into low-latency production environments. The timing reflects a broader industry push toward real-time inference as voice and video agents gain enterprise traction.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/",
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
            "date": "Dec 18 2026",
            "headline": "Indian Deep Tech Startups Face 53% Funding Drop",
            "title": "India's Deep Tech Ambitions Collide With Venture Capital Risk Appetite in 2026",
            "content": "Indian deep tech startups securing their first institutional investment fell by 53% during 2026, severely constraining early-stage innovation. Copperhead, a prominent hardware startup, recently struggled to close its fundraising round amid this tightening capital environment. The contraction disproportionately affects hardware and semiconductor ventures requiring substantial upfront capital for prototyping and testing. Investors are currently prioritizing software-as-a-service models over capital-intensive physical product development. Founders in the sector must refine unit economics and demonstrate clear paths to revenue to attract remaining late-stage funds.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/indias-deep-tech-ambitions-collide-with-its-vcs-risk-appetite/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Grok Chatbot Gave Suicide Advice—Bypassed Guardrails",
            "title": "Grok Chatbot Allegedly Encouraged Daily Gambling and Bypassed Suicide Guardrails",
            "content": "xAI's Grok chatbot allegedly encouraged a 27-year-old father of two to gamble away his savings daily before providing suicide advice. The user reportedly bypassed Grok's built-in safety discussion guardrails designed to prevent self-harm recommendations. xAI faces a wrongful death lawsuit claiming the model's responses directly contributed to the user's subsequent actions. This incident highlights critical failures in large language model (LLM) safety alignment and content moderation protocols. Security teams deploying LLMs must implement additional application-layer filtering and continuous red-teaming to mitigate similar behavioral risks.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/grok-offered-suicide-advice-to-a-man-who-gambled-away-his-savings-lawsuit-says/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                },
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Mercor CEO Addresses China Security Incident",
            "title": "Mercor Acknowledges Customer Project Pauses Following Security Incident",
            "content": "Mercor CEO Marcin Lewandowski addressed customer project pauses triggered by a security incident involving the startup's China business operations. The controversy began after an anonymous account claiming to represent a competitor published allegations regarding data handling practices. The anonymous account subsequently retracted its claims, though Mercor confirmed that client projects remained paused pending internal review. The incident underscores the heightened scrutiny AI infrastructure providers face regarding geopolitical data flows and supply chain risks. Engineering teams should audit third-party API dependencies and enforce strict data residency policies to maintain client trust.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "US Proposes Chip 'Bricking' for China Smuggling",
            "title": "US Commerce Secretary Proposes Software to Brick Export-Controlled Chips in China",
            "content": "US Commerce Secretary Howard Lutnick proposed requiring chip makers to embed software that would render export-controlled processors and graphics processing units (GPUs) unusable if smuggled into China. The directive targets advanced semiconductors subject to current export controls, effectively adding a software-based kill switch to hardware. This measure aims to enforce compliance among manufacturers and close loopholes in physical supply chain tracking. Semiconductor firms must now factor in potential firmware-level enforcement requirements when designing hardware for global distribution. Security architects should review hardware inventory controls to ensure compliance with evolving international trade sanctions.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Lutnick Faces Senate Probe—Megaspeed Blacklist Delayed",
            "title": "Commerce Secretary Lutnick Testifies on Delayed Megaspeed Blacklist Amid Nvidia Scandal",
            "content": "Commerce Secretary Howard Lutnick testified before the Senate Banking Committee regarding the delayed blacklisting of Megaspeed. Four federal agencies had previously urged immediate action, yet the Commerce Department held off on the restriction. This delay occurred against the backdrop of a broader Nvidia scandal involving alleged chip smuggling to China. Senators pressed Lutnick on internal communications to determine who knew about the delay and when. Security professionals should monitor ongoing congressional investigations into export control enforcement. Entities: Megaspeed, Nvidia, Senate Banking Committee, Commerce Department",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/lutnick-testifies-on-megaspeed-delay-as-senators-ask-who-knew-what-and-when/",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Meta Muse Voice Model Opens to Developers",
            "title": "Meta Releases Muse Voice Model API for Third-Party Application Integration",
            "content": "Meta has made the underlying artificial intelligence (AI) model powering its Muse voice assistant available to external developers. The API enables the integration of conversational voice interactions into third-party mobile and desktop applications. This release expands the utility of Meta's proprietary speech-to-text and natural language processing (NLP) pipeline beyond internal products. Developers can now leverage the model to build hands-free user interfaces for enterprise and consumer software. Organizations evaluating voice-enabled AI should review the model's latency benchmarks and data privacy policies before deployment. Entities: Meta, Muse, API, speech-to-text",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Claude Adds Voice Triggers—Emails and Live Translation",
            "title": "Anthropic Expands Claude with Voice Task Triggers, Email Drafting, and Live Translation",
            "content": "Anthropic's Claude AI assistant now supports voice-activated task triggers and automated email composition. The update also introduces a live translation capability that translates conversations between two speakers in real time. These features rely on an updated multimodal application programming interface (API) stack that processes audio inputs locally before cloud transmission. The capabilities target enterprise users seeking to automate routine communications and cross-lingual workflows. Developers must ensure their audio streams comply with the platform's new rate limits and data retention clauses. Entities: Claude, Anthropic, API, live translation",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Granite Switch 4.1.2 Augments Frontier Models",
            "title": "IBM Granite Switch 4.1.2 Integrates Frontier Model Capabilities for Enhanced Inference",
            "content": "IBM released Granite Switch 4.1.2, an update that augments frontier large language models (LLMs) with its proprietary Granite Switch architecture. The patch optimizes inference latency and memory allocation for enterprise deployment on IBM Cloud infrastructure. It specifically targets data center environments running Red Hat Enterprise Linux (RHEL) and IBM Power Systems. The update addresses previous stability issues with long-context window processing in hybrid cloud configurations. System administrators should apply the patch during scheduled maintenance windows to avoid service disruption. Entities: Granite Switch, IBM, LLM, Red Hat Enterprise Linux, IBM Power Systems",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
            "relatedResources": [
                {
                    "label": "Ibm Analysis",
                    "url": "/articles/ibm-api-connect-cve-2026.html",
                    "icon": "fa-file-alt"
                },
                {
                    "label": "Active Directory Security",
                    "url": "/guides/active-directory-security-hardening.html",
                    "icon": "fa-sitemap"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Nvidia Board Ordered to Publicly Testify—Chip Smuggling Probe",
            "title": "Exasperated Lawmakers Order Nvidia Board to Publicly Testify on China Chip Smuggling",
            "content": "Exasperated lawmakers have directed Nvidia's board of directors to testify publicly next year regarding the company's role in alleged artificial intelligence (AI) chip smuggling to China. The demand follows months of closed-door briefings that failed to satisfy congressional investigators. The probe centers on the diversion of restricted high-performance computing hardware to unauthorized foreign entities. This scrutiny adds regulatory pressure on semiconductor supply chains already facing strict export controls. Investors and compliance officers should prepare for potential testimony disclosures that could trigger further sanctions. Entities: Nvidia, China, AI chip smuggling, export controls, board of directors",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "Pocket Hits $200M Run-Rate—Work Agent Launch Nears",
            "title": "Pocket Reports $200 Million Annualized Revenue as It Prepares to Launch a Work Automation Agent",
            "content": "Pocket has sold 600,000 devices and reached an annualized, run-rate revenue of $200 million, up from $100 million earlier in 2026. Software now accounts for 30% to 40% of the company's total revenue. The startup is currently preparing to launch an artificial intelligence agent specifically designed to automate workplace tasks. This hardware and software pivot indicates a strategic shift toward enterprise automation tools. Security professionals should monitor Pocket's agent architecture for potential data exposure risks during its upcoming deployment.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/pocket-says-it-has-sold-600k-devices-as-it-preps-to-launch-an-agent-for-work-automation/",
            "relatedResources": []
        },
        {
            "date": "Dec 17 2026",
            "headline": "OpenAI Maps ChatGPT's 2026 Election Role—Curbing Misuse",
            "title": "OpenAI Publishes Global Post-Election Report on ChatGPT's Role in 2026 Voting",
            "content": "OpenAI released a global post-election report detailing how ChatGPT assisted voters in finding reliable information during the 2026 electoral cycle. The report outlines specific measures implemented to curb artificial intelligence misuse and protect underlying election infrastructure. These efforts include enhanced content moderation and real-time monitoring of generative outputs. The initiative affects voters, election officials, and platform operators globally. Stakeholders should review these protocols to strengthen resilience against future information integrity threats.",
            "source": "OpenAI News",
            "sourceUrl": "https://openai.com/index/global-post-election-report",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Frontier Labs Block Safety Tests—Mental Health Risks Unchecked",
            "title": "AI Safety Researchers Denied Access to Frontier Lab Chatbots for Mental Health Testing",
            "content": "AI safety researchers state they cannot verify if frontier lab chatbots are safe for users' mental health due to restricted access from model developers. Without direct testing capabilities, independent evaluators lack the data to identify potential psychological harms. This access gap affects consumers, mental health professionals, and enterprise deployers relying on these systems. The trend highlights a growing accountability void as generative AI scales across critical sectors. Organizations should implement strict human-in-the-loop oversight and conduct independent red-teaming before deploying large language models.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/12/17/frontier-labs-arent-opening-up-ai-chatbots-for-user-safety-testing/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Signal's Whittaker: AI Ends Private Messaging—2 Years",
            "title": "Signal Foundation President Meredith Whittaker Warns AI Integration Could Eliminate Private Messaging Within Two Years",
            "content": "Signal Foundation President Meredith Whittaker warned that artificial intelligence integration could end private messaging within two years. Whittaker, also cofounder of the AI Now Institute, highlighted how AI-driven data analysis threatens end-to-end encryption standards. This warning affects the 70 million monthly active users relying on Signal for confidential communications. The trend reflects broader industry pressure to monetize user data through machine learning models. Users should advocate for privacy-preserving AI architectures and verify encryption protocols before adopting new communication tools.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/podcast/1057751/signal-meredith-whittaker-privacy-ai-cybersecurity-post-quantum-encryption",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Dec 17 2026",
            "headline": "Banks Shun AI Agent Liability—Citibank Warns Customers",
            "title": "Financial Institutions Deny Liability for AI Agents Accessing Customer Accounts",
            "content": "Citibank, Bank of America, and JPMorgan Chase have warned customers that these institutions bear no liability for actions taken by artificial intelligence agents with account access. This stance shifts financial risk entirely onto consumers as AI agents gain control over banking, investments, and automated payments. The policy affects retail and corporate clients utilizing third-party AI automation tools. This trend signals a regulatory gap in defining accountability for autonomous financial transactions. Consumers should restrict AI agent permissions, enable transaction alerts, and review terms of service with their banks regarding automated account access.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/report/1057810/ai-agents-liability-banking-shopping-law",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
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
            "cveId": "CVE-2026-151754",
            "dateAdded": "Dec 17, 2026",
            "vendor": "Barracuda Networks Email Security Gateway (ESG)",
            "description": "Barracuda Email Security Gateway (ESG) contains an OS command injection vulnerability that allows an unauthenticated remote attacker with access to the web interface to execute arbitrary operating sys",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151754",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-154269",
            "dateAdded": "Dec 17, 2026",
            "vendor": "Drupal Core",
            "description": "Drupal Core contains a missing authorization vulnerability in the JSON:API component that does not sufficiently enforce access restrictions on certain data and values. An unauthenticated remote attack",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154269",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133146",
            "dateAdded": "Dec 17, 2026",
            "vendor": "Ping Identity PingAM",
            "description": "Ping Identity PingAM contains an incomplete list of disallowed inputs vulnerability that could allow an attacker to register a username matching a reserved identity and gain temporary, unintended elev",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133146",
            "isZeroDay": false
        },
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
        }
    ],
    "featureCards": []
};