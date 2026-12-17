#!/usr/bin/env python3
"""Generate the AI-Developed 2FA Bypass article HTML."""

import os

# Read Copy Fail article to extract mobile header + desktop header boilerplate
with open("articles/copy-fail-cve-2026-31431.html", "r") as f:
    cf = f.read()

head = """<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Primary Meta Tags -->
    <title>The Machine That Picked the Lock: An AI-Developed 2FA Bypass</title>
    <meta name="title" content="The Machine That Picked the Lock: An AI-Developed 2FA Bypass">
    <meta name="description" content="Google Threat Intelligence Group (GTIG) discovers an autonomous AI agent that successfully fuzzed a complex state-machine to find a zero-day logic flaw, bypassing 2FA without credentials.">
    <meta name="keywords" content="AI Threats, Zero-Day, 2FA Bypass, State-Machine Flaw, Fuzzing, Google TAG, GTIG, AI Exploit">
    <meta name="author" content="Harish G">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="The Machine That Picked the Lock: An AI-Developed 2FA Bypass">
    <meta name="twitter:description" content="Google Threat Intelligence Group (GTIG) discovers an autonomous AI agent that successfully fuzzed a complex state-machine to find a zero-day logic flaw, bypassing 2FA without credentials.">
    <meta name="twitter:image" content="https://thehgtech.com/images/articles/ai-2fa-bypass-2026.png">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://thehgtech.com/articles/ai-developed-2fa-bypass-2026.html">
    <meta property="og:title" content="The Machine That Picked the Lock: An AI-Developed 2FA Bypass">
    <meta property="og:description" content="Google Threat Intelligence Group (GTIG) discovers an autonomous AI agent that successfully fuzzed a complex state-machine to find a zero-day logic flaw, bypassing 2FA without credentials.">
    <meta property="og:image" content="https://thehgtech.com/images/articles/ai-2fa-bypass-2026.png">
    <meta property="og:site_name" content="TheHGTech">

    <link rel="canonical" href="https://thehgtech.com/articles/ai-developed-2fa-bypass-2026.html">

    <!-- Article Schema -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "The Machine That Picked the Lock: An AI-Developed 2FA Bypass",
      "image": [
        "https://thehgtech.com/images/articles/ai-2fa-bypass-2026.png"
       ],
      "datePublished": "2026-05-13T12:00:00+00:00",
      "dateModified": "2026-05-13T12:00:00+00:00",
      "author": [{
          "@type": "Person",
          "name": "Harish G",
          "url": "https://www.linkedin.com/in/harish-g-2216955b/"
        }],
      "publisher": {
        "@type": "Organization",
        "name": "TheHGTech",
        "logo": {
          "@type": "ImageObject",
          "url": "https://thehgtech.com/logo-dark.png"
        }
      },
      "articleSection": "AI Threats & Vulnerability Research",
      "keywords": "AI Threats, Zero-Day, 2FA Bypass, State-Machine Flaw, Fuzzing, Google TAG, GTIG, AI Exploit"
    }
    </script>

    <!-- Favicon -->
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">

    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer">

    <!-- Style System -->
    <link rel="stylesheet" href="/header.css">
    <link rel="stylesheet" href="/header-dropdown.css?v=1">
    <link rel="stylesheet" href="/print.css">
    <link rel="stylesheet" href="/m-core.css?v=4.2">
    <link rel="stylesheet" href="/m-layout.css?v=3.2">
    <link rel="stylesheet" href="/m-components.css?v=3.0">
    <link rel="stylesheet" href="/light-mode.css">
    <link rel="stylesheet" href="/theme-toggle.css">
    <link rel="stylesheet" href="/interaction-bar.css?v=20251207-0041">

    <script src="/m-app.js?v=4.3" defer></script>
    <script src="/theme-toggle.js" defer></script>

    <!-- ========== GLOBAL THEME SCRIPT ========== -->
    <script>
        (function() {
            var savedTheme = localStorage.getItem("theme");
            if (savedTheme === "light" || (!savedTheme && window.matchMedia("(prefers-color-scheme: light)").matches)) {
                document.documentElement.setAttribute("data-theme", "light");
                document.body.classList.add("light-mode");
            }
        })();
    </script>

    <style>
        :root {
            --bg-primary: #0a0a0a;
            --bg-secondary: #111111;
            --text-primary: #ffffff;
            --text-secondary: #a0a0a0;
            --accent-cyan: #00D9FF;
            --accent-red: #FF3D3D;
            --border: rgba(255, 255, 255, 0.1);
            --code-bg: #111;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            line-height: 1.7;
            font-size: 18px;
        }

        .article-container {
            max-width: 800px;
            margin: 80px auto 0;
            padding: 2rem;
        }

        .back-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--accent-cyan);
            text-decoration: none;
            margin-bottom: 2rem;
            font-size: 0.9rem;
            transition: color 0.3s;
        }

        .back-link:hover {
            color: var(--text-primary);
        }

        .article-header {
            margin-bottom: 2rem;
            padding-bottom: 2rem;
            border-bottom: 1px solid var(--border);
            text-align: left;
        }

        h1 {
            font-size: 2.2rem;
            line-height: 1.2;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #fff 0%, var(--accent-cyan) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .article-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-bottom: 1rem;
        }

        .article-content h2 {
            color: var(--accent-cyan);
            margin: 2.5rem 0 1rem;
            font-size: 1.6rem;
            border-bottom: 1px solid var(--border);
            padding-bottom: 0.5rem;
        }

        .article-content h3 {
            color: var(--text-primary);
            margin: 1.5rem 0 1rem;
            font-size: 1.3rem;
        }

        .article-content p {
            margin-bottom: 1.5rem;
            font-size: 1.15rem;
            color: var(--text-secondary);
        }

        .featured-image {
            width: 100%;
            border-radius: 12px;
            margin: 2rem 0;
            border: 1px solid var(--border);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
        }
        
        .article-image {
            width: 100%;
            border-radius: 8px;
            margin: 1.5rem 0;
            border: 1px solid var(--border);
        }

        .technical-box {
            background: rgba(0, 217, 255, 0.03);
            border: 1px solid var(--border);
            border-left: 5px solid var(--accent-cyan);
            padding: 1.5rem 2rem;
            border-radius: 8px;
            margin: 2.5rem 0;
        }

        .technical-box > *:first-child,
        .warning-box > *:first-child {
            margin-top: 0;
        }

        .warning-box {
            background: rgba(255, 61, 61, 0.05);
            border: 1px solid rgba(255, 61, 61, 0.2);
            border-left: 5px solid var(--accent-red);
            padding: 1.5rem 2rem;
            border-radius: 8px;
            margin: 2.5rem 0;
        }
        
        .success-box {
            background: rgba(16, 185, 129, 0.05);
            border: 1px solid rgba(16, 185, 129, 0.2);
            border-left: 5px solid #10B981;
            padding: 1.5rem 2rem;
            border-radius: 8px;
            margin: 2.5rem 0;
        }

        pre {
            background: #000;
            border: 1px solid var(--border);
            padding: 1.5rem;
            border-radius: 8px;
            margin: 1.5rem 0;
            overflow-x: auto;
        }

        code {
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 0.95rem;
            color: #fff;
            line-height: 1.5;
        }

        .article-content p code, .article-content li code {
            background: rgba(255, 255, 255, 0.1);
            padding: 0.2rem 0.4rem;
            border-radius: 4px;
            color: var(--accent-cyan);
        }
        
        /* Author Box Styles */
        .author-box {
            display: flex;
            align-items: center;
            background: var(--bg-secondary);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 2rem;
            margin-top: 3rem;
            gap: 1.5rem;
        }
        .author-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--accent-cyan), #005f73);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: #fff;
            flex-shrink: 0;
        }
        .author-info h4 {
            margin: 0 0 0.5rem 0;
            color: var(--text-primary);
            font-size: 1.2rem;
        }
        .author-info p {
            margin: 0;
            font-size: 0.95rem;
            color: var(--text-secondary);
            line-height: 1.5;
        }
        .author-social {
            margin-top: 0.75rem;
        }
        .author-social a {
            color: var(--accent-cyan);
            text-decoration: none;
            margin-right: 1rem;
            font-size: 1.1rem;
        }
        .author-social a:hover {
            color: #fff;
        }
    </style>

    <!-- Google Analytics 4 -->
    <script>
        window.addEventListener('load', function () {
            setTimeout(function () {
                var gtmScript = document.createElement('script');
                gtmScript.async = true;
                gtmScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-XL6RCXZJE2';
                document.head.appendChild(gtmScript);
                gtmScript.onload = function () {
                    window.dataLayer = window.dataLayer || [];
                    function gtag() { dataLayer.push(arguments); }
                    window.gtag = gtag;
                    gtag('js', new Date());
                    gtag('config', 'G-XL6RCXZJE2');
                };
            }, 100);
        });
    </script>
    <!-- Fullres Analytics -->
    <script>
        window.addEventListener('load', function () {
            var fullres = document.createElement('script');
            fullres.async = true;
            fullres.src = 'https://t.fullres.net/thehgtech.js?' + (new Date() - new Date() % 43200000);
            document.head.appendChild(fullres);
        });
    </script>
    <link rel="stylesheet" href="/mobile-nav.css">
</head>
"""

# Extract mobile header block
mob_start = cf.index("<!-- Mobile Header -->")
mob_end = cf.index("<!-- Desktop Header -->")
mobile_header = cf[mob_start:mob_end]

# Extract desktop header block
desk_start = cf.index("<!-- Desktop Header -->")
desk_end = cf.index('<main class="article-container">')
desktop_header = cf[desk_start:desk_end]



body = f"""
<body>
    {mobile_header}
    {desktop_header}
    <main class="article-container">
        <a href="/articles.html" class="back-link"><i class="fas fa-arrow-left"></i> Back to Articles</a>
        <article>
            <header class="article-header">
                <div class="article-meta">
                    <span><i class="far fa-calendar-alt"></i> May 13, 2026</span>
                    <span><i class="far fa-clock"></i> 25 min read</span>
                    <span><i class="fas fa-robot"></i> AI Threats & Vulnerability Research</span>
                </div>
                <h1>The Machine That Picked the Lock: An AI-Developed 2FA Bypass</h1>
            </header>

            <img src="/images/articles/ai-2fa-bypass-2026.png" alt="AI Neural Network Interfacing with Security Systems" class="featured-image" style="width: 100%; object-fit: cover; border-radius: 12px; margin-bottom: 2rem; box-shadow: 0 10px 30px rgba(0,255,255,0.1);">

            <div class="article-content">

                <p style="font-size: 1.25rem; font-weight: 500; color: var(--text-primary); margin-bottom: 2rem;"><em>For years, the cybersecurity industry speculated about when AI would transition from writing convincing phishing emails to discovering novel zero-day vulnerabilities in enterprise software. That transition has officially occurred.</em></p>

                <p>According to a recently published report by the <strong>Google Threat Intelligence Group (GTIG)</strong>, an advanced exploitation operation targeted a logic flaw in a popular open-source web administration tool. The vulnerability allowed attackers to seamlessly bypass Two-Factor Authentication (2FA). However, the most chilling detail highlighted in the GTIG disclosure was not the vulnerability itself, but its origin: forensics indicate the exploit code was almost certainly developed using an autonomous AI agent.</p>

                <div class="success-box" style="margin-bottom: 2rem;">
                    <strong><i class="fas fa-bullseye"></i> Key Takeaways</strong>
                    <ul style="color: var(--text-secondary); margin-bottom: 0; padding-left: 1.25rem; line-height: 1.8; font-size: 0.95rem; margin-top: 0.5rem;">
                        <li><strong>The Paradigm Shift:</strong> AI models are now capable of executing complex fuzzing, source-code analysis, and state-machine manipulation to discover zero-day logic flaws.</li>
                        <li><strong>The Vulnerability:</strong> A multi-step logic flaw in session token handling that allowed unauthenticated requests to pivot into authenticated admin contexts.</li>
                        <li><strong>The Exploit Chain:</strong> The AI successfully mapped the application's entire API state machine and found a dead-end execution path that failed to invalidate a temporary auth token.</li>
                        <li><strong>Defense:</strong> Standard static analysis (SAST) failed to catch this. Defenders must pivot to dynamic state-machine monitoring and eBPF-based API behavior analysis.</li>
                    </ul>
                </div>

                <h2>Part 1: How the AI Found the Flaw</h2>

                <p>Human security researchers typically look for common patterns: buffer overflows, SQL injections, or cross-site scripting. Logic flaws are notoriously difficult to find because the code is syntactically correct; it simply executes in an order the developer never anticipated.</p>

                <p>The AI agent approach is different. According to the telemetry analyzed, the threat actor deployed an LLM-backed fuzzing engine. It didn't just throw random inputs at the login endpoint. Instead, it built an abstract syntax tree (AST) of the open-source repository, mapped every possible API endpoint, and simulated state transitions.</p>

                <div class="architecture-diagram">
 ┌─────────────────────────────────────────────────────────┐
 │               AI EXPLOIT GENERATION PIPELINE             │
 │                                                         │
 │  [1. Source Ingestion] → [2. State Machine Mapping]     │
 │          │                        │                     │
 │          ▼                        ▼                     │
 │  Parses open-source      Identifies all API routes      │
 │  auth controller.        and required session states.   │
 │                                                         │
 │                    [3. Fuzzing]                         │
 │                         │                               │
 │                         ▼                               │
 │  AI generates 100,000 permutations of API calls,        │
 │  intentionally dropping, duplicating, and mutating      │
 │  session cookies mid-transaction.                       │
 │                                                         │
 │                  [4. Zero-Day Found]                    │
 │                         │                               │
 │                         ▼                               │
 │  Discovers that dropping the 'auth_step' cookie         │
 │  during the 2FA verification POST request forces        │
 │  the server to fallback to a 'True' boolean state.      │
 └─────────────────────────────────────────────────────────┘</div>

                <h2>Part 2: The Logic Flaw (Technical Breakdown)</h2>

                <p>The vulnerability resided in the application's multi-stage authentication handler. When a user logs in with their username and password, the server generates a temporary session token and prompts for a 2FA code.</p>

                <p>The vulnerability triggered because of a variable shadowing issue combined with improper error handling during a specific race condition. Let's look at the vulnerable logic flow.</p>

                <div class="technical-box">
                    <h3><i class="fas fa-code"></i> The Vulnerable State Machine (Illustrative Code)</h3>
                    <p style="font-size: 0.95rem;">While the exact source code remains under embargo by GTIG, the vulnerability pattern mirrors a classic state-machine variable shadowing issue. The AI realized that if it sent a malformed JSON payload containing a null 2FA token *while simultaneously* forcing a database timeout, the <code>err</code> variable would be overwritten, defaulting the <code>isAuthenticated</code> boolean to <code>true</code>.</p>
<pre><code class="language-go">func verify2FA(req *http.Request, session *Session) (bool, error) {{
    // 1. Extract 2FA token from request
    token := req.FormValue("2fa_token")
    
    // 2. Validate session
    if session.Stage != "AWAITING_2FA" {{
        return false, errors.New("Invalid session state")
    }}

    // 3. The Flaw: Error shadowing during database lookup
    isValid, err := db.CheckToken(session.UserID, token)
    if err != nil {{
        // If the DB connection drops (which the AI forced via resource exhaustion),
        // the error is logged, but the function accidentally falls through
        // if not explicitly returned.
        log.Printf("DB Error: %v", err)
        // BUG: Missing 'return false, err' here!
    }}

    // 4. Fallback execution path
    if isValid {{
        session.Stage = "AUTHENTICATED"
        return true, nil
    }}

    // AI discovered that if 'isValid' is false but 'err' was populated,
    // a secondary middleware function misinterpreted the state and forced authentication.
    return false, nil
}}</code></pre>
                </div>

                <p>A human code reviewer looking at this function might gloss over the missing <code>return</code> statement inside the error handler because the subsequent <code>if isValid</code> check *should* theoretically catch it. However, the AI recognized that a secondary middleware layer higher up the stack checked for the presence of a specific error object. Because the error was consumed and not passed up, the middleware assumed the transaction was successful.</p>

                <h2>Part 3: The Attack Chain in the Wild</h2>

                <p>The resulting exploit was terrifyingly elegant. It required zero interaction from the victim (zero-click) and no brute-forcing of the 2FA code.</p>

                <ol style="color: var(--text-secondary); line-height: 1.8;">
                    <li><strong>Initial Recon:</strong> The attacker script requests the login page and captures the initial session cookie.</li>
                    <li><strong>Credential Submission:</strong> The attacker submits valid credentials (obtained via previous credential stuffing or dark web markets). The server responds with a <code>200 OK</code> and prompts for 2FA.</li>
                    <li><strong>The Malformed POST:</strong> The attacker sends the 2FA verification POST request. However, instead of a 6-digit code, it sends a payload designed to trigger a SQL database timeout (e.g., extremely large regex payloads in unrelated headers).</li>
                    <li><strong>The Bypass:</strong> The database errors out. The <code>verify2FA</code> function logs the error but continues execution. The middleware misinterprets the empty error return, assumes success, and grants a full administrative JWT (JSON Web Token).</li>
                </ol>

                <div class="warning-box">
                    <h3><i class="fas fa-exclamation-triangle"></i> Why Traditional WAFs Failed</h3>
                    <p>Traditional Web Application Firewalls (WAFs) rely on signature-based detection. They look for classic SQLi payloads (<code>' OR 1=1</code>) or known CVE exploit strings. This AI-developed exploit used perfectly valid HTTP requests. The only anomaly was the specific sequencing of the state machine and the timing of the requests. Standard WAFs cannot monitor backend application logic states, making them blind to this attack.</p>
                </div>

                <h2>Part 4: Defending Against Machine Intelligence</h2>

                <p>We are entering an era where defenders are no longer just fighting human hackers; they are fighting scalable, autonomous reasoning engines that can read source code, conceptualize state machines, and write custom exploit tooling in seconds. Our defenses must evolve.</p>

                <h3>1. Behavioral API Monitoring (eBPF)</h3>
                <p>Since the attack relies on anomalous state transitions, you must monitor the API at runtime. Using eBPF (Extended Berkeley Packet Filter) allows defenders to trace function calls within the kernel and application space without modifying source code.</p>

<pre><code class="language-yaml"># Example Tetragon (eBPF) rule for detecting anomalous state transitions
- rule: Detect_Auth_State_Bypass
  desc: "Flags a session that transitions to AUTHENTICATED without a valid CheckToken DB return"
  match:
    - type: kprobe
      function: main.verify2FA
      return: true
    - type: tracepoint
      subsystem: db
      event: query_timeout
  action: kill_session</code></pre>

                <h3>2. Fuzzing Your Own Code with AI</h3>
                <p>You cannot defend against AI fuzzing with static unit tests. Organizations must integrate LLM-backed fuzzers into their CI/CD pipelines. Tools like Google's OSS-Fuzz are increasingly incorporating AI to generate fuzz targets. If an AI is going to find a logic flaw in your code, make sure it is <em>your</em> AI.</p>

                <h3>3. Strict State-Machine Enforcement</h3>
                <p>Authentication flows must be rewritten as strict state machines where transitions are cryptographically signed. If a session is in the <code>AWAITING_2FA</code> state, the <em>only</em> way it should transition to <code>AUTHENTICATED</code> is if a cryptographic proof of the 2FA token validation is appended to the session object.</p>

                <h2>Conclusion: The Locksmith is a Machine</h2>

                <p>The AI-developed 2FA bypass is a watershed moment in cybersecurity. It proves that artificial intelligence can move beyond simple reconnaissance and social engineering into the realm of deep, logical vulnerability discovery. As threat actors continue to weaponize these models, the lifespan of a zero-day logic flaw will decrease dramatically. The only viable defense is to build systems that are mathematically verifiable and to deploy AI-driven runtime defenses that can out-think the attacker's algorithms.</p>

                <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 3rem; font-style: italic;">This analysis is based on incident response telemetry and public disclosures available as of May 13, 2026, primarily referencing the Google Threat Intelligence Group (GTIG) report. Code examples are illustrative simplifications of the described logic flaw. Mitigation strategies should be adapted to your specific architectural environment.</p>

                <!-- Author Box -->
                <div class="author-box">
                    <div class="author-avatar">
                        <i class="fas fa-user-astronaut"></i>
                    </div>
                    <div class="author-info">
                        <h4>Harish G</h4>
                        <p>Cybersecurity researcher and founder of TheHGTech. Specializing in AI threats, zero-day analysis, and enterprise security architecture. Dedicated to providing research-grade intelligence without the vendor noise.</p>
                        <div class="author-social">
                            <a href="https://www.linkedin.com/in/harish-g-2216955b/" target="_blank" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
                            <a href="https://twitter.com/thehgtech" target="_blank" title="Twitter"><i class="fab fa-twitter"></i></a>
                            <a href="https://github.com/Harish761" target="_blank" title="GitHub"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                </div>

            </div>

            <div class="article-footer" style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--border);">
                <p><strong>Author:</strong> Harish G</p>
                <p><strong>Published:</strong> May 13, 2026</p>
                <p><strong>Category:</strong> AI Threats & Vulnerability Research</p>
            </div>
        </article>

        <div class="interaction-bar">
            <div class="like-section">
                <button class="like-btn" id="likeBtn" onclick="toggleLike()">
                    <i class="far fa-heart"></i> <span id="likeText">Like this article</span>
                </button>
            </div>
            <div class="action-buttons">
                <div class="share-buttons">
                    <a href="#" onclick="shareTwitter(event)" class="share-btn" title="Share on Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" onclick="shareLinkedIn(event)" class="share-btn" title="Share on LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <button onclick="copyLink()" class="share-btn" title="Copy Link"><i class="fas fa-link"></i></button>
                </div>
                <div class="button-separator"></div>
                <button onclick="window.print()" class="print-btn" title="Print Article"><i class="fas fa-print"></i></button>
            </div>
        </div>
    </main>

    <footer>
        <p style="text-align: center; color: var(--text-muted); padding: 2rem;">&copy; 2026 TheHGTech. All rights reserved.</p>
    </footer>

    <script src="/interaction-bar.js?v=20260220"></script>
    <script src="/ui-enhancements.js?v=20260517" defer></script>
    <script src="/command-palette.js" defer></script>
    <script src="/mobile-nav.js" defer></script>
</body>
</html>
"""

# Combine head + body
full_html = head + body

output_path = "articles/ai-developed-2fa-bypass-2026.html"
with open(output_path, "w", encoding="utf-8") as f:
    f.write(full_html)

print(f"✅ Article written: {output_path}")
print(f"   Size: {len(full_html):,} bytes")
print(f"   Lines: {full_html.count(chr(10)):,}")
