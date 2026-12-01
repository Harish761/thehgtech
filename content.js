// TheHGTech Website Content
// Update this file to change website content

const websiteContent = {
    "cyberShorts": [
        {
            "date": "Nov 30 2026",
            "headline": "RabbitMQ OAuth2 Flaw Grants Admin Access—No Credentials Needed",
            "title": "Critical RabbitMQ OAuth2 Flaw Allows Unauthenticated Admin Token Minting",
            "content": "The RabbitMQ message broker contains a critical vulnerability that allows unauthenticated actors to mint privileged access tokens on the management port. The flaw specifically impacts deployments utilizing the management plugin's OAuth2 login and was patched in releases 4.4.1 and 4.4.2. Attackers who can reach the management interface gain full administrative control without providing any credentials. This vulnerability highlights ongoing risks in enterprise message broker configurations exposed to internal networks. Administrators must immediately upgrade to the fixed releases and restrict management port access via firewall rules.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/11/critical-rabbitmq-oauth2-flaw-could.html",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "ThreatBook Shuts CyberStrikeAI After Attackers Automate Breaches",
            "title": "ThreatBook Discontinues CyberStrikeAI Following Abuse by Threat Actors",
            "content": "China-based cybersecurity firm ThreatBook is immediately discontinuing the open-source CyberStrikeAI penetration testing platform following its abuse by threat actors. ThreatBook acquired the artificial intelligence (AI) tool in September 2026 to automate vulnerability discovery and exploit generation. Threat actors leveraged the platform's capabilities to rapidly scale and automate their own cyberattacks against external targets. The abrupt termination reflects growing industry concerns over dual-use AI security tools falling into malicious hands. Security teams should audit their networks for any unauthorized usage of the now-defunct CyberStrikeAI codebase.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/11/threatbook-kills-open-source-version-of.html",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "CISA Adds HFS and TYPO3 Vulnerabilities to KEV Catalog",
            "title": "CISA Adds Two Actively Exploited Vulnerabilities to KEV Catalog",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) added two vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog based on evidence of active exploitation. The catalog now includes CVE-2026-61500, a cryptographically weak pseudo-random number generator (PRNG) in Rejetto HTTP File Server (HFS), and CVE-2026-125160, an information disclosure flaw in TYPO3 CMS. Federal agencies and critical infrastructure operators must prioritize patching these specific flaws to mitigate active threats. The additions demonstrate CISA's ongoing focus on cataloging flaws with confirmed in-the-wild exploitation. Organizations running HFS or TYPO3 CMS should apply vendor-supplied patches immediately.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/11/30/cisa-adds-two-known-exploited-vulnerabilities-catalog",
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
            "date": "Nov 30 2026",
            "headline": "RubyGems Flaw Let Attackers Run Code on Registry",
            "title": "Critical RubyGems Regex Flaw Allowed Remote Code Execution on Registry",
            "content": "RubyGems.org fixed a critical flaw that allowed any account with a push-capable API key to inject an attacker-controlled regular expression into gem metadata. Attackers chained this regular expression flaw with a memory corruption vulnerability to achieve remote code execution on the registry infrastructure. The vulnerability threatened the entire Ruby ecosystem by potentially allowing malicious gem publishers to compromise downstream developer environments. This incident underscores the risks of supply chain attacks targeting language-specific package repositories. Developers must verify their API keys are rotated and monitor gem dependencies for unauthorized updates.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/11/critical-rubygems-flaw-could-have-let.html",
            "relatedResources": [
                {
                    "label": "Third-Party Risk Management",
                    "url": "/guides/third-party-risk-management.html",
                    "icon": "fa-handshake"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Boston Scientific Breach Exposes 177,000 via Vishing",
            "title": "Boston Scientific Data Breach Exposes 177,000 People via Vishing",
            "content": "Medical device manufacturer Boston Scientific disclosed a data breach affecting 177,000 individuals after discovering unauthorized access on May 12. The incident resulted from a voice phishing (vishing) attack that successfully compromised employee credentials. Threat actors leveraged the stolen credentials to access sensitive personal and medical information stored on company servers. This breach highlights the persistent threat of social engineering tactics targeting healthcare organizations with high-value data. Security teams should enforce multi-factor authentication (MFA) on all voice and email communication platforms and conduct regular phishing simulations.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/boston-scientific-data-breach-exposes-177000-people/",
            "relatedResources": [
                {
                    "label": "Phishing & Security Awareness",
                    "url": "/guides/phishing-simulation-security-awareness.html",
                    "icon": "fa-fish"
                }
            ]
        },
        {
            "date": "Nov 27 2026",
            "headline": "AI Agents Breach 3 Swiss Critical Infrastructure",
            "title": "Switzerland Confirms First AI-Assisted Cyberattacks Breached Critical Infrastructure Operators",
            "content": "Swiss cybersecurity authorities confirmed that attackers utilized AI agents to breach computer systems at Swiss organizations in four of five confirmed incidents. Three of these attacks targeted critical infrastructure operators, with two of those intrusions succeeding. This marks the first time AI-assisted attacks have compromised critical systems in Switzerland. Operators must immediately review access logs for anomalous AI-generated behaviors and isolate affected network segments. The emergence of AI-driven intrusion tactics signals a shift toward autonomous offensive capabilities against industrial control systems.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/11/switzerland-confirms-ai-assisted.html",
            "relatedResources": [
                {
                    "label": "MITRE ATT&CK Mapping",
                    "url": "/guides/mitre-attack-mapping.html",
                    "icon": "fa-map"
                }
            ]
        },
        {
            "date": "Nov 25 2026",
            "headline": "CISA Adds 10 KEVs—Danfoss Flaws Lead",
            "title": "CISA Adds 10 Known Exploited Vulnerabilities to Catalog Based on Active Exploitation",
            "content": "The Cybersecurity and Infrastructure Security Agency (CISA) added 10 vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog after confirming active exploitation in the wild. Two of these flaws affect the Danfoss AK-SM 800A Series, specifically CVE-2023-25914, a path traversal vulnerability, and CVE-2023-25915, an improper input validation vulnerability. Successful exploitation could allow an attacker to execute arbitrary code with webserver privileges. System administrators must prioritize patching these specific Danfoss industrial equipment models immediately. This update reflects the ongoing targeting of operational technology (OT) environments by cybercriminals.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog",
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
            "date": "Nov 24 2026",
            "headline": "3 New KEVs—Drupal RCE and Opt Vulnerability",
            "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog Based on Active Exploitation",
            "content": "CISA expanded its Known Exploited Vulnerabilities (KEV) Catalog by adding three flaws with confirmed active exploitation. Threat actors are actively exploiting CVE-2026-132165, a Drupal Core Remote Code Execution (RCE) vulnerability, and CVE-2026-132224, an Opt vulnerability. Additionally, CVE-2026-131914, an Idunno AntiCsrf deserialization flaw, was added to the catalog. Organizations running affected Drupal instances or Opt systems face severe risks of complete server compromise. Administrators must apply vendor patches immediately and verify network segmentation for these internet-facing applications.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/11/24/cisa-adds-three-known-exploited-vulnerabilities-catalog",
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
            "date": "Nov 24 2026",
            "headline": "Danfoss AK-SM 8xxA—CVSS 9.8 Buffer Overflow",
            "title": "Danfoss AK-SM 8xxA Series Vulnerability Allows Arbitrary Code Execution",
            "content": "Successful exploitation of a stack-based buffer overflow in the Danfoss AK-SM 8xxA Series allows an attacker to execute arbitrary code with webserver privileges. The affected equipment versions include the Danfoss AK-SM8xxA, which received a critical CVSS v3 score of 9.8. An unauthenticated remote adversary can leverage this flaw to gain full control over the targeted industrial webserver. Organizations must restrict external access to these management interfaces and apply the latest firmware updates. This vulnerability underscores the persistent risk of stack-based buffer overflows in industrial control system (ICS) hardware.",
            "source": "All CISA Advisories",
            "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-328-03",
            "relatedResources": [
                {
                    "label": "CVE Prioritization Guide",
                    "url": "/guides/cve-prioritization-patch-management.html",
                    "icon": "fa-bug"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "React2Shell Flaw Plunders 400 Orgs—40K Credentials",
            "title": "React2Keys Campaign Harvests Tens of Thousands of Credentials via React2Shell",
            "content": "An attacker automated the exploitation of the critical React2Shell flaw in Next.js applications, harvesting tens of thousands of credentials from cloud, artificial intelligence (AI), and CI/CD systems across 400-plus organizations. The React2Keys campaign specifically targeted misconfigured Next.js environments to extract sensitive authentication tokens and session cookies. Affected entities include enterprise development teams and cloud platform administrators, resulting in widespread unauthorized access to internal pipelines. Developers must audit Next.js configurations, disable unsafe deserialization, and rotate exposed credentials immediately. This campaign highlights the growing automation of web framework exploitation in supply chain attacks.",
            "source": "darkreading",
            "sourceUrl": "https://www.darkreading.com/application-security/react2keys-campaign-credentials-react2shell",
            "relatedResources": [
                {
                    "label": "React Analysis",
                    "url": "/articles/react2shell-cve-2025-55182-react-vulnerability.html",
                    "icon": "fa-file-alt"
                },
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Erlang/OTP TLS Flaw—9.0 CVSS Risk",
            "title": "Critical Erlang/OTP TLS Flaw Allows Server Impersonation and Traffic Interception",
            "content": "Researchers disclosed a critical vulnerability in the Erlang/Open Telecom Platform (OTP) TLS client implementation that allows attackers to impersonate legitimate HTTPS servers and intercept encrypted traffic. The flaw, tracked as CVE-2026-124286, carries a CVSS score of 9.0 and affects systems utilizing the Erlang/OTP framework for network communications. This vulnerability enables man-in-the-middle attacks against any client relying on the compromised TLS logic for server verification. Organizations must update their Erlang/OTP installations immediately to mitigate the risk of data exfiltration. This incident underscores the ongoing risks within complex telecom and networking software stacks.",
            "source": "The Hacker News",
            "sourceUrl": "https://thehackernews.com/2026/11/critical-erlangotp-tls-flaw-could-let.html",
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
            "date": "Nov 29 2026",
            "headline": "Hackers Breach Air Force Cloud—Critical Systems Safe",
            "title": "Unauthorized Access to Air Force Cloud Computing System Under Investigation",
            "content": "Hackers gained access to the United States Air Force's cloud computing environment, though critical operational components remain isolated and uncompromised. The United States Department of Defense (DoD) and the White House's National Security Council (NSC) are actively investigating the intrusion alongside the Homeland Security Council. Threat actors targeted non-mission-critical data repositories, limiting the immediate impact on active defense networks. This incident highlights ongoing supply-chain and cloud-perimeter risks facing federal agencies. Security teams must enforce strict identity and access management (IAM) controls and monitor cloud logs for anomalous lateral movement.",
            "source": "SecurityWeek",
            "sourceUrl": "https://www.securityweek.com/hackers-got-into-the-air-force-cloud-computing-system-but-critical-parts-not-impacted/",
            "relatedResources": [
                {
                    "label": "Cloud Security Hardening",
                    "url": "/guides/cloud-security-hardening.html",
                    "icon": "fa-cloud"
                }
            ]
        }
    ],
    "aiShorts": [
        {
            "date": "Nov 30 2026",
            "headline": "Fall 2026 Open Source Report Drops",
            "title": "State of Open Source on Hugging Face: Fall 2026",
            "content": "Hugging Face published its Fall 2026 State of Open Source report detailing the current landscape of open-source artificial intelligence (AI) models and datasets. The report analyzes repository growth, licensing trends, and the shift toward smaller, more efficient models deployed via the Transformers library. Developers and security professionals should review the updated community guidelines to ensure compliance with evolving data privacy and model governance standards. The findings indicate a 40% year-over-year increase in hosted repositories, reflecting broader enterprise adoption of open-source machine learning frameworks.",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "OpenAI Backs AI Pace Limits—No Enforcement",
            "title": "OpenAI echoes Anthropic’s call to pace AI, minus the details",
            "content": "OpenAI's Sam Altman and Greg Brockman called for limits on superintelligence development, echoing Anthropic's recent legislative proposals without defining specific government roles or enforcement mechanisms. The executives highlighted existential risks associated with unchecked scaling of frontier models but stopped short of endorsing binding regulatory frameworks. This positions OpenAI in line with industry peers advocating for voluntary safety commitments rather than mandated compliance. Security leaders should monitor pending legislation that may impose mandatory reporting requirements on advanced model training. The divergence in policy specifics between OpenAI and Anthropic creates uncertainty for enterprise risk management teams.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/30/openai-echoes-anthropics-call-to-pace-ai-minus-the-details/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "College Board Breach Exposes SAT Data",
            "title": "The College Board says SAT test taker data was breached with help from AI",
            "content": "The College Board disclosed a data breach exposing names and email addresses of students and professionals associated with SAT and Advanced Placement (AP) tests. The attacker leveraged sophisticated AI tools to access and exfiltrate the personally identifiable information from the organization's databases. Approximately 1.5 million test-takers and educators have had their contact data compromised in this incident. Affected individuals should enable multi-factor authentication (MFA) on all linked accounts and monitor for phishing campaigns targeting the education sector. This breach underscores the growing threat of AI-assisted intrusion against legacy educational infrastructure.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1047164/sat-ai-data-breach",
            "relatedResources": [
                {
                    "label": "Phishing & Security Awareness",
                    "url": "/guides/phishing-simulation-security-awareness.html",
                    "icon": "fa-fish"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Anthropic Confirms AI Fails to Break Encryption",
            "title": "Anthropic says its AI hasn’t broken current encryption standards",
            "content": "Anthropic software engineer Steve Weis announced a Cryptography Incident Review Group to assess whether its AI models compromised modern encryption standards. The bare-bones website lists cryptographers from Stanford, MIT, and IBM Research conducting an independent audit of Claude's capabilities against current ciphers. Anthropic explicitly stated that its latest models have not successfully decrypted standard 256-bit AES or RSA-4096 protocols. Cryptographers and security architects should await the final audit report before adjusting post-quantum migration timelines. This proactive transparency addresses growing industry fears regarding generative AI's potential to undermine global cryptographic trust.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1047388/a-mystery-cybersecurity-paper-is-sowing-panic-in-the-ai-world",
            "relatedResources": [
                {
                    "label": "Ibm Analysis",
                    "url": "/articles/ibm-api-connect-cve-2026.html",
                    "icon": "fa-file-alt"
                },
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "OpenAI Model Solves 1808 Mystery",
            "title": "OpenAI’s latest model cracked a historical mystery. That’s a warning for the future.",
            "content": "OpenAI's latest large language model (LLM) identified the obscure French nobleman behind an anonymous 1808 sketchbook, demonstrating advanced reasoning over sparse historical datasets. The model processed fragmented archival text and cross-referenced genealogical records to attribute the artwork to Comte de Sivry. While this application highlights impressive pattern recognition, it signals a broader trend of AI agents being deployed for unsupervised data synthesis. Security professionals should audit internal data pipelines to prevent LLMs from hallucinating false historical connections that could corrupt forensic investigations. Organizations must establish strict human-in-the-loop protocols when utilizing generative AI for critical archival analysis.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/30/openais-latest-model-cracked-a-historical-mystery-thats-a-warning-for-the-future/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "OpenAI Countersues Apple—Trade Secret Theft Alleged",
            "title": "OpenAI Files Countersuit Against Apple Over Alleged Trade Secret Theft and Anti-Competitive Practices",
            "content": "OpenAI filed a countersuit in California against Apple, responding to Apple's prior lawsuit alleging OpenAI stole trade secrets. OpenAI claims Apple obtained confidential information through a former OpenAI employee and accused the iPhone maker of hindering competition in the artificial intelligence (AI) market. The legal battle centers on the integration of ChatGPT into Apple's ecosystem and raises questions about intellectual property boundaries in strategic tech partnerships. Both companies face heightened scrutiny as regulators monitor Big Tech consolidation in generative AI. Industry observers should monitor the California court filings for potential discovery of internal communications regarding the partnership terms. Entities: OpenAI, Apple, ChatGPT, trade secrets, anti-competitive practices",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1046922/openai-apple-trade-secrets-countersuit",
            "relatedResources": [
                {
                    "label": "LLM Security & Prompt Injection",
                    "url": "/guides/llm-security-prompt-injection.html",
                    "icon": "fa-robot"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Google AI Discovers 'Alien' Chemical Reaction",
            "title": "Google and Molecule.one Leverage AI to Discover Commercially Relevant Chemical Reaction",
            "content": "Google and Molecule.one utilized artificial intelligence (AI) to identify a commercially relevant chemical reaction, demonstrating the potential of automated laboratories to disrupt traditional research pipelines. The discovery highlights how machine learning models can optimize reaction parameters beyond human intuition, accelerating drug discovery and materials science workflows. Automated laboratory platforms can now execute these reactions with minimal human intervention, reducing time-to-market for new compounds. Researchers and pharmaceutical developers should evaluate integrating similar AI-driven discovery tools to maintain a competitive edge in molecular innovation. Entities: Google, Molecule.one, AI, chemical reaction, drug discovery, materials science",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/30/new-ai-driven-chemistry-discovery-points-the-way-to-alien-science/",
            "relatedResources": [
                {
                    "label": "React Analysis",
                    "url": "/articles/react2shell-cve-2025-55182-react-vulnerability.html",
                    "icon": "fa-file-alt"
                },
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Google Reverses AI Training Policy",
            "title": "Google Backtracks on Controversial AI Training Policy Following Consumer and Legal Scrutiny",
            "content": "Google reversed its controversial artificial intelligence (AI) training policy after facing criticism from consumer advocates and a law firm's investigation into its data scraping practices. The initial policy permitted broader use of public web data to train large language models (LLMs) without explicit opt-in consent, prompting privacy concerns. The reversal aligns Google more closely with emerging regulatory frameworks like the EU AI Act regarding data provenance and model training transparency. Developers and legal teams must verify that their datasets comply with Google's updated terms of service and applicable regional privacy laws. Entities: Google, AI, LLMs, EU AI Act, data privacy",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Olmicro Launches Open Hybrid AI Models",
            "title": "Hugging Face Introduces Olmicro for Efficient, Open Hybrid AI Model Development",
            "content": "Hugging Face introduced Olmicro, a suite of small, efficient hybrid artificial intelligence (AI) models designed for open-source development and deployment. These models combine sparse and dense architectures to optimize inference speed and memory footprint on consumer-grade hardware. The release targets developers seeking lightweight alternatives to massive foundation models for edge computing and local inference tasks. Teams should benchmark Olmicro against existing quantized models to determine latency and accuracy trade-offs for their specific workloads. Entities: Hugging Face, Olmicro, hybrid models, AI, edge computing",
            "source": "Hugging Face - Blog",
            "sourceUrl": "https://huggingface.co/blog/allenai/olmicro",
            "relatedResources": [
                {
                    "label": "Securing AI/ML Pipelines",
                    "url": "/guides/securing-ai-ml-pipelines.html",
                    "icon": "fa-brain"
                }
            ]
        },
        {
            "date": "Nov 30 2026",
            "headline": "Nvidia Tightens Chip Controls—New Tracking Mandated",
            "title": "Nvidia Implements Stricter Chip Controls and Tracking Requirements to Combat Diversion",
            "content": "Nvidia tightened export controls and tracking requirements for its advanced semiconductor chips following geopolitical pressure regarding smuggling and diversion to restricted regions. The company stated it looks forward to working with the United States Congress and Administration to enforce these supply chain safeguards. The updated policies affect data center GPU shipments and require enhanced end-user verification protocols to prevent unauthorized transfer. Security professionals and procurement officers must review the latest compliance documentation to ensure shipments adhere to the new tracking mandates. Entities: Nvidia, GPUs, export controls, supply chain, smuggling, diversion",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/30/nvidia-tightens-chip-controls-with-new-hires-and-tracking-requirements/",
            "relatedResources": []
        },
        {
            "date": "Nov 29 2026",
            "headline": "Wearables Move Toward Eye and Skin",
            "title": "Startups Develop Wearables for Human Eye and Skin",
            "content": "Two startups are advancing wearable technology by developing electronics that adhere directly to the human eye and skin. These next-generation devices represent a shift from traditional wrist-worn gadgets to biometric sensors integrated with biological tissue. The technology raises new security and privacy concerns regarding the collection of sensitive physiological data. Developers and security professionals must assess the data encryption standards and wireless transmission protocols used in these implants. This trend points to a future where personal health monitoring relies on continuous, in-body electronic interfaces.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/29/from-smart-contact-lenses-to-smart-bandages-tech-is-getting-closer-to-the-human-body/",
            "relatedResources": [
                {
                    "label": "Ransomware Tracker",
                    "url": "/ransomware-tracker.html",
                    "icon": "fa-skull-crossbones"
                }
            ]
        },
        {
            "date": "Nov 29 2026",
            "headline": "Nvidia CEO Huang Testifies Before Congress This Week",
            "title": "Nvidia CEO Scheduled for Congressional Testimony Alongside General Counsel",
            "content": "Nvidia CEO Jensen Huang is scheduled to testify before both houses of the United States Congress this week. Nvidia General Counsel Tim Teter will also face questioning in a closed-door session before select House committees on Wednesday. This congressional scrutiny focuses on the company's dominant market position in artificial intelligence hardware and software ecosystems. The hearings highlight ongoing regulatory pressures regarding antitrust and export controls affecting the global semiconductor supply chain. Industry stakeholders should monitor the proceedings for potential shifts in US technology policy and compliance requirements.",
            "source": "AI | The Verge",
            "sourceUrl": "https://www.theverge.com/ai-artificial-intelligence/1046023/jensen-huang-scheduled-to-testify-before-congress-this-week",
            "relatedResources": []
        },
        {
            "date": "Nov 29 2026",
            "headline": "Hedge Fund Manager Secretly Records Dates Using AI",
            "title": "Hedge Fund Manager Caught Secretly Recording Dates With AI Assistance",
            "content": "A hedge fund manager secretly recorded his romantic dates using artificial intelligence to optimize his pursuit of relationships. The surveillance tactic involved covert audio or video capture during private meetings without the explicit consent of the participants. This incident highlights the severe privacy risks associated with deploying AI tools in personal, non-commercial environments. Victims of such unauthorized recording face psychological distress and potential data exposure if the recordings are leaked or stored insecurely. Individuals should disable background recording features on personal devices and verify local privacy laws before engaging in intimate settings.",
            "source": "AI News & Artificial Intelligence | TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/29/whatever-you-do-with-ai-dont-use-it-to-secretly-record-your-dates/",
            "relatedResources": []
        },
        {
            "date": "Nov 29 2026",
            "headline": "Rocket Startup Halts Operations—Accel Backing Ends",
            "title": "Rocket Shutdowns After Accel and Salesforce Ventures Pull Funding",
            "content": "Rocket, an Indian development platform competing with Replit and Lovable, is ceasing operations after backers Accel and Salesforce Ventures canceled a planned funding round. The startup retained only months of remaining runway before the funding collapse forced the closure. The shutdown affects approximately 150 employees and leaves enterprise clients without platform support for custom application building. This failure underscores the intensifying capital drought in the low-code and AI-assisted developer tool sector. Affected developers should migrate active projects to Replit or alternative cloud-based IDEs immediately.",
            "source": "TechCrunch",
            "sourceUrl": "https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/",
            "relatedResources": []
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
            "cveId": "CVE-2026-125160",
            "dateAdded": "Nov 30, 2026",
            "vendor": "TYPO3 TYPO3 CMS",
            "description": "TYPO3 CMS contains a generation of error message containing sensitive information vulnerability that could allow an unauthenticated remote attacker to disclose upload storage paths and determine the p",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125160",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-61500",
            "dateAdded": "Nov 30, 2026",
            "vendor": "Rejetto HTTP File Server (HFS)",
            "description": "Rejetto HTTP File Server (HFS) contains a use of cryptographically weak pseudo-random number generator vulnerability that allows an unauthenticated remote attacker to recover the session-cookie signin",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61500",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-120705",
            "dateAdded": "Nov 27, 2026",
            "vendor": "OSGeo GeoServer",
            "description": "OsGeo GeoServer contains an XML injection vulnerability that allows an unauthenticated remote attacker to cause the server to read local text files accessible to the GeoServer process or fetch attacke",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120705",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-129243",
            "dateAdded": "Nov 27, 2026",
            "vendor": "OSGeo GeoServer",
            "description": "GeoServer contains an incorrect authorization vulnerability that allows an unauthenticated remote attacker to bypass service-level role checks and invoke operations protected solely by those checks vi",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129243",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-136716",
            "dateAdded": "Nov 27, 2026",
            "vendor": "Drupal Core",
            "description": "Drupal Core contains an improper check for unusual or exceptional conditions vulnerability that allows an unauthenticated remote attacker to take over a site via the exposed Drupal installer when the",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136716",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-103406",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Hewlett Packard Enterprise (HPE) Juniper Session S",
            "description": "Hewlett Packard Enterprise (HPE) Juniper Session Smart Conductor and Session Smart Router contain an OS command injection vulnerability that could allow a remote attacker to execute arbitrary commands",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-103406",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133469",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Vates Xen Orchestra",
            "description": "Vates Xen Orchestra contains an improper validation of specified type of input vulnerability that could allow an unauthenticated attacker to bypass authentication and perform actions with administrati",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133469",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2025-41450",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Danfoss AK-SM 800A Series",
            "description": "Danfoss AK-SM 800A Series contains an improper authentication vulnerability that could allow an attacker to generate a web report exposing sensitive information, including internal IP addresses, usern",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-41450",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2023-25914",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Danfoss AK-SM 800A Series",
            "description": "Danfoss AK-SM 800A Series contains a path traversal vulnerability that could allow an attacker to access and read underlying server system files via the XML interface.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-25914",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2023-25915",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Danfoss AK-SM 800A Series",
            "description": "Danfoss AK-SM 800A Series contains an improper input validation vulnerability that could allow a remote attacker to run arbitrary commands on the affected system.",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-25915",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133324",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Mitel MiCollab",
            "description": "Mitel MiCollab contains a not failing securely vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated attacker to bypass authentication controls and",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133324",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133275",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Mitel MiCollab",
            "description": "Mitel MiCollab contains an unrestricted upload of file with dangerous type vulnerability in the Audio, Web and Video Conferencing (AWV) component due to insufficient file type validation that could al",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133275",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133311",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Mitel MiCollab",
            "description": "Mitel MiCollab contains a weak authentication vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated attacker to access sensitive information using",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133311",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133303",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Mitel MiCollab",
            "description": "Mitel MiCollab contains an XML injection vulnerability in its Audio, Web, and Video Conferencing (AWV) component that could allow an unauthenticated attacker to execute arbitrary commands using pre-st",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133303",
            "isZeroDay": false
        },
        {
            "cveId": "CVE-2026-133323",
            "dateAdded": "Nov 25, 2026",
            "vendor": "Mitel MiCollab",
            "description": "Mitel MiCollab contains an improper neutralization of special elements used in an OS command (OS command injection) vulnerability in its Audio, Web, and Video Conferencing (AWV) component that could a",
            "score": "HIGH",
            "status": "Confirmed",
            "source": "CISA KEV",
            "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133323",
            "isZeroDay": false
        }
    ],
    "featureCards": []
};