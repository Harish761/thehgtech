import unittest
from pathlib import Path

REDIRECT_STUBS = {
    "windows-vs-macos-endpoint-security-2026.html",
    "index.html",
}


class TestGA4Tracking(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.repo_root = Path(__file__).resolve().parent.parent

    def test_01_all_core_pages_have_ga4_and_fullres(self):
        core_pages = [
            "index.html",
            "articles.html",
            "cve-tracker.html",
            "ransomware-tracker.html",
            "threat-intel.html",
            "hacker-chatter.html",
            "about.html",
            "editorial-standards.html",
            "newsletter.html",
            "community.html",
            "privacy.html",
            "guides/index.html",
            "comparisons/index.html",
            "workflows/index.html",
            "tools/grc-assessment/iso27001-grc-guide.html",
            "tools/grc-assessment/controls/index.html",
            "articles/tcs-digital-experience-monitoring-controversy.html",
            "articles/beyond-klue-salesforce-saas-trust-crisis-2026.html",
        ]
        for p in core_pages:
            path = self.repo_root / p
            self.assertTrue(path.exists(), f"File does not exist: {p}")
            content = path.read_text(encoding="utf-8")
            self.assertIn("G-XL6RCXZJE2", content, f"GA4 missing from {p}")
            self.assertIn("t.fullres.net/thehgtech.js", content, f"Fullres missing from {p}")

    def test_02_all_standalone_articles_have_ga4_and_fullres(self):
        articles = sorted((self.repo_root / "articles").glob("*.html"))
        checked = 0
        for art in articles:
            if art.name in REDIRECT_STUBS:
                continue
            content = art.read_text(encoding="utf-8")
            self.assertIn("G-XL6RCXZJE2", content, f"GA4 missing from articles/{art.name}")
            self.assertIn("t.fullres.net/thehgtech.js", content, f"Fullres missing from articles/{art.name}")
            checked += 1
        self.assertGreaterEqual(checked, 125)

    def test_03_index_html_no_artificial_delay(self):
        index_content = (self.repo_root / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("setTimeout(initGA, 3500)", index_content)
        self.assertNotIn("initGA()", index_content)


if __name__ == "__main__":
    unittest.main()
