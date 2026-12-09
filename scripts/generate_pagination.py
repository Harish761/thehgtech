import os
import json
import re
import sys
import html
import shutil
from pathlib import Path

# Get the repo root based on the script location
script_dir = Path(__file__).resolve().parent
repo_root = script_dir.parent if script_dir.name == 'scripts' else Path.cwd()

articles_json_path = repo_root / 'ioc-data' / 'articles.json'
articles_html_path = repo_root / 'articles.html'
article_list_html_path = repo_root / 'article-list.html'
articles_list_html_path = repo_root / 'articles-list.html'
index_html_path = repo_root / 'index.html'
guides_json_path = repo_root / 'guides' / 'guides.json'
guides_html_path = repo_root / 'guides' / 'index.html'
pages_dir = repo_root / 'articles' / 'page'

pages_dir.mkdir(parents=True, exist_ok=True)

def prefer_webp_image(img_path: str) -> str:
    """Return smaller existing .webp sibling path on disk when available."""
    if not img_path or img_path.startswith('http'):
        return img_path
    has_lead = img_path.startswith('/')
    rel = img_path.lstrip('/')
    p = repo_root / rel
    if p.suffix.lower() in ('.png', '.jpg', '.jpeg') and p.exists():
        wp = p.with_suffix('.webp')
        if wp.exists() and wp.stat().st_size < p.stat().st_size:
            wrel = wp.relative_to(repo_root).as_posix()
            return ('/' + wrel) if has_lead else wrel
    return img_path

with open(articles_json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)
articles = data.get('articles', [])

# Filter for standalone articles with valid standalone URLs
standalone_articles = [
    a for a in articles 
    if a.get('externalUrl') and a.get('externalUrl') != '#' and a.get('externalUrl') != 'None'
]

loading_html_articles = '''<div class="loading">
                <div class="spinner"></div>
                <p>Loading articles...</p>
            </div>'''

loading_html_index = '''<div style="text-align: center; padding: 2rem; color: var(--text-muted);">
                                <i class="fas fa-spinner fa-spin"></i> Loading articles...
                            </div>'''

loading_html_guides = '''<div class="loading">
                <div class="spinner"></div>
                <p>Loading guides...</p>
            </div>'''

MARKER_ARTICLES_START = "<!-- GENERATED-ARTICLES-FALLBACK-START -->"
MARKER_ARTICLES_END = "<!-- GENERATED-ARTICLES-FALLBACK-END -->"

MARKER_INDEX_START = "<!-- GENERATED-INDEX-FALLBACK-START -->"
MARKER_INDEX_END = "<!-- GENERATED-INDEX-FALLBACK-END -->"

MARKER_GUIDES_START = "<!-- GENERATED-GUIDES-FALLBACK-START -->"
MARKER_GUIDES_END = "<!-- GENERATED-GUIDES-FALLBACK-END -->"

def make_absolute(match):
    attr = match.group(1)
    val = match.group(2)
    # Do not rewrite absolute URLs, schemes, anchors, or JS template literal expressions
    if (val.startswith('/') or val.startswith('http') or 
        val.startswith('data:') or val.startswith('#') or 
        val.startswith('mailto:') or val.startswith('javascript:') or 
        val.startswith('$') or val.startswith('{')):
        return match.group(0)
    return f'{attr}="/{val}"'

def clean_articles_template(content):
    """Extract clean template by removing any existing generated fallback or accumulated noscripts."""
    if MARKER_ARTICLES_START in content and MARKER_ARTICLES_END in content:
        pattern = re.compile(rf'\s*{re.escape(MARKER_ARTICLES_START)}.*?{re.escape(MARKER_ARTICLES_END)}', re.DOTALL)
        content = pattern.sub('', content)
    # Clean legacy static-article-list if present
    content = re.sub(r'\s*<noscript>\s*<div class="static-article-list".*?</noscript>', '', content, flags=re.DOTALL)
    # Also clean accumulated legacy noscripts if present
    pattern_legacy = re.compile(
        rf'({re.escape(loading_html_articles)})\s*(?:<noscript>\s*<div style=[\"\']display:grid; grid-template-columns: repeat\(auto-fill, minmax\(300px, 1fr\)\); gap:2rem;[\"\']>.*?</noscript>\s*)+',
        re.DOTALL
    )
    return pattern_legacy.sub(r'\1', content)

def clean_index_template(content):
    """Clean index.html by removing existing generated fallback or accumulated noscripts."""
    if MARKER_INDEX_START in content and MARKER_INDEX_END in content:
        pattern = re.compile(rf'\s*{re.escape(MARKER_INDEX_START)}.*?{re.escape(MARKER_INDEX_END)}', re.DOTALL)
        content = pattern.sub('', content)
    pattern_legacy = re.compile(
        rf'({re.escape(loading_html_index)})\s*(?:<noscript>\s*<div style=[\"\']display:flex; flex-direction:column; gap:1rem;[\"\']>.*?</noscript>\s*)+',
        re.DOTALL
    )
    return pattern_legacy.sub(r'\1', content)

def clean_guides_template(content):
    """Clean guides/index.html by removing existing generated fallback."""
    if MARKER_GUIDES_START in content and MARKER_GUIDES_END in content:
        pattern = re.compile(rf'\s*{re.escape(MARKER_GUIDES_START)}.*?{re.escape(MARKER_GUIDES_END)}', re.DOTALL)
        return pattern.sub('', content)
    return content

def generate_rl_card_html(article):
    url = article.get('externalUrl', '')
    if not url or url == '#' or url == 'None':
        return ""
    if not url.startswith('/') and not url.startswith('http'):
        url = '/' + url
    image_url = article.get('image', '')
    if image_url and not image_url.startswith('/') and not image_url.startswith('http'):
        image_url = '/' + image_url
    image_url = prefer_webp_image(image_url)
    title_escaped = html.escape(article.get('title', ''), quote=True)
    url_escaped = html.escape(url, quote=True)
    image_url_escaped = html.escape(image_url, quote=True)
    excerpt_escaped = html.escape(article.get('excerpt', ''), quote=True)
    category_escaped = html.escape(article.get('category', 'Threat Intelligence'), quote=True)
    date_escaped = html.escape(article.get('date', 'Recent'), quote=True)
    read_time_escaped = html.escape(article.get('readTime', '6 min read'), quote=True)
    author_escaped = html.escape(article.get('author', 'Harish G'), quote=True)
    aid_escaped = html.escape(article.get('id', ''), quote=True)
    
    if image_url:
        media_html = f'<img src="{image_url_escaped}" alt="{title_escaped}" class="rl-card-img" loading="lazy" onerror="this.outerHTML=getPlaceholderSvg(\'{category_escaped}\');">'
    else:
        media_html = f'''<div class="rl-card-placeholder">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" style="margin-bottom:0.5rem;color:var(--cs-brand-red);">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span style="font-family:var(--ed-font-mono);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">{category_escaped}</span>
        </div>'''
    
    return f"""
    <a href="{url_escaped}" class="rl-card" data-id="{aid_escaped}" aria-label="{title_escaped}">
        <div class="rl-card-media">
            {media_html}
            <span class="rl-card-category-pill">{category_escaped}</span>
            <span class="rl-card-read-badge">{read_time_escaped}</span>
        </div>
        <div class="rl-card-body">
            <div class="rl-card-meta">
                <span class="rl-card-date">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:3px;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                    {date_escaped}
                </span>
            </div>
            <h3 class="rl-card-title">{title_escaped}</h3>
            <p class="rl-card-excerpt">{excerpt_escaped}</p>
            <div class="rl-card-footer">
                <span class="rl-card-author">By {author_escaped}</span>
                <span class="rl-card-action">
                    Read Full Analysis
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
            </div>
        </div>
    </a>"""

def generate_rl_pagination_html(current_page, total_pages):
    html_out = '<nav class="rl-pagination" id="rlPagination" aria-label="Research Library Pagination">\n'
    if current_page > 1:
        prev_href = f"/articles/page/{current_page-1}/" if current_page > 2 else "/article-list.html"
        html_out += f'    <a href="{prev_href}" class="rl-page-btn" aria-label="Previous Page">&larr; Prev</a>\n'
    else:
        html_out += '    <button type="button" class="rl-page-btn" disabled aria-label="Previous Page">&larr; Prev</button>\n'
        
    for p in range(1, total_pages + 1):
        if p == current_page:
            html_out += f'    <button type="button" class="rl-page-btn active" aria-current="page">{p}</button>\n'
        else:
            p_href = f"/articles/page/{p}/" if p > 1 else "/article-list.html"
            html_out += f'    <a href="{p_href}" class="rl-page-btn">{p}</a>\n'
            
    if current_page < total_pages:
        next_href = f"/articles/page/{current_page+1}/"
        html_out += f'    <a href="{next_href}" class="rl-page-btn" aria-label="Next Page">Next &rarr;</a>\n'
    else:
        html_out += '    <button type="button" class="rl-page-btn" disabled aria-label="Next Page">Next &rarr;</button>\n'
        
    html_out += '</nav>'
    return html_out

def generate_article_html(article):
    url = article.get('externalUrl', '')
    if not url or url == '#' or url == 'None':
        return ""
    if not url.startswith('/') and not url.startswith('http'):
        url = '/' + url
    image_url = article.get('image', '')
    if image_url and not image_url.startswith('/') and not image_url.startswith('http'):
        image_url = '/' + image_url
    image_url = prefer_webp_image(image_url)
    title = article.get('title', '')
    title_escaped = html.escape(title, quote=True)
    url_escaped = html.escape(url, quote=True)
    image_url_escaped = html.escape(image_url, quote=True)
    excerpt_escaped = html.escape(article.get('excerpt', ''), quote=True)
    category_escaped = html.escape(article.get('category', 'Article'), quote=True)
    date_escaped = html.escape(article.get('date', ''), quote=True)
    read_time_escaped = html.escape(article.get('readTime', ''), quote=True)
    
    return f"""
    <article class="article-card" style="display:block;">
        <a href="{url_escaped}" style="text-decoration:none; color:inherit;">
            <div class="article-image">
                <img src="{image_url_escaped}" alt="{title_escaped}" loading="lazy">
                <div class="article-category">{category_escaped}</div>
            </div>
            <div class="article-content">
                <div class="article-meta">
                    <span>{date_escaped}</span>
                    <span>{read_time_escaped}</span>
                </div>
                <h2 class="article-title">{title_escaped}</h2>
                <p class="article-excerpt">{excerpt_escaped}</p>
            </div>
        </a>
    </article>
    """

with open(article_list_html_path, 'r', encoding='utf-8') as f:
    raw_articles_html = f.read()

# Strip redundant ~693 KB inline embeddedArticlesData blob (router loads /ioc-data/articles.json directly)
raw_articles_html = re.sub(
    r'\s*<!--\s*Embedded Articles Fallback Data[^>]*-->\s*<script id="embeddedArticlesData" type="application/json">.*?</script>',
    '',
    raw_articles_html,
    flags=re.DOTALL,
)
raw_articles_html = re.sub(
    r'\s*<script id="embeddedArticlesData" type="application/json">.*?</script>',
    '',
    raw_articles_html,
    flags=re.DOTALL,
)

clean_template = clean_articles_template(raw_articles_html)
template_abs = re.sub(r'(href)="([^"]+)"', make_absolute, clean_template)
template_abs = re.sub(r'(src)="([^"]+)"', make_absolute, template_abs)

ITEMS_PER_PAGE = 12
total_pages = (len(standalone_articles) + ITEMS_PER_PAGE - 1) // ITEMS_PER_PAGE

# 1. Generate Paginated Pages
for page in range(1, total_pages + 1):
    page_dir = pages_dir / str(page)
    page_dir.mkdir(parents=True, exist_ok=True)
        
    start_idx = (page - 1) * ITEMS_PER_PAGE
    end_idx = start_idx + ITEMS_PER_PAGE
    page_articles = standalone_articles[start_idx:end_idx]
    
    page_cards = "\n".join(generate_rl_card_html(a) for a in page_articles)
    page_nav = generate_rl_pagination_html(page, total_pages)
    
    page_content = template_abs
    
    # Replace the article grid with static HTML cards for this page
    page_content = re.sub(
        r'<section class="rl-grid" id="rlArticlesGrid"[^>]*>.*?</section>',
        lambda m: f'<section class="rl-grid" id="rlArticlesGrid" aria-label="Articles Listing">\n{page_cards}\n        </section>',
        page_content,
        flags=re.DOTALL
    )
    
    # Replace pagination controls
    page_content = re.sub(
        r'<nav class="rl-pagination" id="rlPagination"[^>]*>.*?</nav>',
        lambda m: page_nav,
        page_content,
        flags=re.DOTALL
    )
    
    # Update results counter
    page_content = re.sub(
        r'<div id="rlResultsCounter">[^<]*</div>',
        f'<div id="rlResultsCounter">Showing {start_idx + 1}–{min(end_idx, len(standalone_articles))} of {len(standalone_articles)} published analyses</div>',
        page_content
    )
    
    # Metadata adjustments for paginated pages
    # Enforce noindex, follow to keep archives out of search results while following article links
    page_content = re.sub(
        r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*["\'][^>]*>+',
        '<meta name="robots" content="noindex, follow">',
        page_content,
        count=1
    )
    if page == 1:
        # Page 1 canonical points to canonical indexable hub articles.html
        page_content = re.sub(
            r'<link\s+rel="canonical"\s+href="[^"]*"[^>]*>',
            '<link rel="canonical" href="https://thehgtech.com/articles.html">',
            page_content
        )
    else:
        # Page 2+ canonical
        page_content = re.sub(
            r'<link\s+rel="canonical"\s+href="[^"]*"[^>]*>',
            f'<link rel="canonical" href="https://thehgtech.com/articles/page/{page}/">',
            page_content
        )
        # Unique Title
        page_content = re.sub(
            r'<title>(.*?)</title>',
            f'<title>Cybersecurity & AI Articles - Page {page} | TheHGTech</title>',
            page_content,
            count=1
        )
        # Unique Meta Description
        page_content = re.sub(
            r'<meta\s+name="description"\s+content="[^"]*"',
            f'<meta name="description" content="Browse page {page} of expert cybersecurity analysis, AI security research, threat intelligence, and vulnerability research from TheHGTech."',
            page_content,
            count=1
        )
        # Unique OG tags
        page_content = re.sub(
            r'<meta\s+property="og:url"\s+content="[^"]*"',
            f'<meta property="og:url" content="https://thehgtech.com/articles/page/{page}/"',
            page_content,
            count=1
        )
        page_content = re.sub(
            r'<meta\s+property="og:title"\s+content="[^"]*"',
            f'<meta property="og:title" content="Cybersecurity & AI Articles - Page {page} | TheHGTech"',
            page_content,
            count=1
        )

    with open(page_dir / 'index.html', 'w', encoding='utf-8') as f:
        f.write(page_content)

# Clean up any obsolete page directories beyond total_pages
for entry in pages_dir.iterdir():
    if entry.is_dir() and entry.name.isdigit():
        if int(entry.name) > total_pages:
            shutil.rmtree(entry)
            print(f"Removed obsolete page directory: {entry}")

# 2. Update article-list.html and articles-list.html
page_1_cards = "\n".join(generate_rl_card_html(a) for a in standalone_articles[:ITEMS_PER_PAGE])
page_1_nav = generate_rl_pagination_html(1, total_pages)

final_articles_html = clean_template
final_articles_html = re.sub(
    r'<section class="rl-grid" id="rlArticlesGrid"[^>]*>.*?</section>',
    lambda m: f'<section class="rl-grid" id="rlArticlesGrid" aria-label="Articles Listing">\n{page_1_cards}\n        </section>',
    final_articles_html,
    flags=re.DOTALL
)
final_articles_html = re.sub(
    r'<nav class="rl-pagination" id="rlPagination"[^>]*>.*?</nav>',
    lambda m: page_1_nav,
    final_articles_html,
    flags=re.DOTALL
)
final_articles_html = re.sub(
    r'<div id="rlResultsCounter">[^<]*</div>',
    f'<div id="rlResultsCounter">Showing 1–{min(ITEMS_PER_PAGE, len(standalone_articles))} of {len(standalone_articles)} published analyses</div>',
    final_articles_html
)
final_articles_html = re.sub(
    r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*["\'][^>]*>+',
    '<meta name="robots" content="noindex, follow">',
    final_articles_html,
    count=1
)

with open(article_list_html_path, 'w', encoding='utf-8') as f:
    f.write(final_articles_html)

with open(articles_list_html_path, 'w', encoding='utf-8') as f:
    f.write(final_articles_html)

# 2B. Populate static crawlable article cards inside articles.html #rlArticlesGrid (keeping articles.html indexable)
if articles_html_path.exists():
    raw_portal_html = articles_html_path.read_text(encoding='utf-8')
    all_static_cards = "\n".join(generate_rl_card_html(a) for a in standalone_articles)
    portal_updated, n_portal = re.subn(
        r'<section class="rl-grid" id="rlArticlesGrid"[^>]*>.*?</section>',
        lambda m: (
            f'<section class="rl-grid" id="rlArticlesGrid" aria-label="Articles Listing">\n'
            f'{MARKER_ARTICLES_START}\n'
            f'{all_static_cards}\n'
            f'{MARKER_ARTICLES_END}\n'
            f'            </section>'
        ),
        raw_portal_html,
        count=1,
        flags=re.DOTALL,
    )
    if n_portal > 0:
        portal_updated = re.sub(
            r'<div id="rlResultsCounter">[^<]*</div>',
            f'<div id="rlResultsCounter">Showing 1–{min(ITEMS_PER_PAGE, len(standalone_articles))} of {len(standalone_articles)} published analyses</div>',
            portal_updated,
            count=1,
        )
        articles_html_path.write_text(portal_updated, encoding='utf-8')
        print(f"Populated {len(standalone_articles)} static crawlable article cards in articles.html")

# 3. Inject static crawlable lead & recent article links into index.html (matches js/homepage-dynamic.js DOM exactly)
with open(index_html_path, 'r', encoding='utf-8') as f:
    raw_index_html = f.read()

clean_index = clean_index_template(raw_index_html)

# Sort standalone non-bot monographs chronologically matching js/homepage-dynamic.js
def _article_sort_key(item_with_idx):
    idx, art = item_with_idx
    date_str = str(art.get('date') or '').strip()
    ts = 0
    if date_str:
        from datetime import datetime
        for fmt in ('%Y-%m-%d', '%B %d, %Y', '%b %d, %Y'):
            try:
                ts = int(datetime.strptime(date_str, fmt).timestamp())
                break
            except ValueError:
                continue
    return (-ts, idx)

monographs = [
    a for a in standalone_articles
    if a.get('author') != 'TheHGTech Bot' and not str(a.get('id') or '').startswith('report-')
]
sorted_monographs = [a for _, a in sorted(enumerate(monographs), key=_article_sort_key)]

final_index_html = clean_index
if sorted_monographs:
    lead = sorted_monographs[0]
    lead_url = html.escape(str(lead.get('externalUrl') or '').lstrip('/'), quote=True)
    lead_img = html.escape(prefer_webp_image(str(lead.get('image') or 'images/articles/enterprise-vulnerability-management-exposure-blind-spot-2026.png').lstrip('/')), quote=True)
    lead_cat = html.escape(str(lead.get('category') or (lead.get('tags') or ['Research'])[0]), quote=True)
    lead_date = html.escape(str(lead.get('date') or ''), quote=True)
    lead_read = html.escape(str(lead.get('readTime') or '10 min read'), quote=True)
    lead_title = html.escape(str(lead.get('title') or ''), quote=True)
    lead_excerpt = html.escape(str(lead.get('excerpt') or ''), quote=True)

    final_index_html = re.sub(
        r'<a id="heroCoverMediaLink" href="[^"]*" class="lg-cover-media-link">\s*<img id="heroCoverImg"[^>]*>\s*</a>',
        lambda m: (
            f'<a id="heroCoverMediaLink" href="{lead_url}" class="lg-cover-media-link">\n'
            f'                                <img id="heroCoverImg"\n'
            f'                                    class="lg-cover-img"\n'
            f'                                    src="{lead_img}"\n'
            f'                                    alt="{lead_title}"\n'
            f'                                    fetchpriority="high"\n'
            f'                                    width="880"\n'
            f'                                    height="484">\n'
            f'                            </a>'
        ),
        final_index_html,
        count=1,
        flags=re.DOTALL,
    )
    final_index_html = re.sub(
        r'(<span id="heroCoverBadge" class="lg-badge">)[^<]*(</span>)',
        lambda m: f'{m.group(1)}{lead_cat}{m.group(2)}',
        final_index_html,
        count=1,
    )
    final_index_html = re.sub(
        r'(<span id="heroCoverDate">)[^<]*(</span>)',
        lambda m: f'{m.group(1)}{lead_date}{m.group(2)}',
        final_index_html,
        count=1,
    )
    final_index_html = re.sub(
        r'(<span id="heroCoverReadTime">)[^<]*(</span>)',
        lambda m: f'{m.group(1)}{lead_read}{m.group(2)}',
        final_index_html,
        count=1,
    )
    final_index_html = re.sub(
        r'<a id="heroCoverTitleLink" href="[^"]*">.*?</a>',
        lambda m: f'<a id="heroCoverTitleLink" href="{lead_url}">\n                                        {lead_title}\n                                    </a>',
        final_index_html,
        count=1,
        flags=re.DOTALL,
    )
    final_index_html = re.sub(
        r'(<p id="heroCoverExcerpt" class="lg-cover-excerpt">).*?(</p>)',
        lambda m: f'{m.group(1)}\n                                    {lead_excerpt}\n                                {m.group(2)}',
        final_index_html,
        count=1,
        flags=re.DOTALL,
    )
    final_index_html = re.sub(
        r'<a id="heroPrimaryCta" href="[^"]*" class="lg-btn-primary">',
        lambda m: f'<a id="heroPrimaryCta" href="{lead_url}" class="lg-btn-primary">',
        final_index_html,
        count=1,
    )

    recent_items_html = []
    for r_idx, art in enumerate(sorted_monographs[1:5], start=1):
        art_url = str(art.get('externalUrl') or '').lstrip('/')
        art_img = prefer_webp_image(str(art.get('image') or 'images/articles/enterprise-vulnerability-management-exposure-blind-spot-2026.png').lstrip('/'))
        art_cat = html.escape(str(art.get('category') or (art.get('tags') or ['Research'])[0]), quote=True)
        art_date = html.escape(str(art.get('date') or ''), quote=True)
        art_read = html.escape(str(art.get('readTime') or '9 min read'), quote=True)
        art_title = html.escape(str(art.get('title') or ''), quote=True)
        recent_items_html.append(
            f'                            <a href="{html.escape(art_url, quote=True)}" class="lg-hero-recent-item" data-recent-idx="{r_idx}">\n'
            f'                                <div class="lg-hero-recent-thumb">\n'
            f'                                    <img src="{html.escape(art_img, quote=True)}" alt="{art_title}" loading="lazy" width="184" height="116">\n'
            f'                                </div>\n'
            f'                                <div class="lg-hero-recent-info">\n'
            f'                                    <div class="lg-hero-recent-meta">\n'
            f'                                        <span class="lg-hero-recent-cat">{art_cat}</span>\n'
            f'                                        <span>&bull;</span>\n'
            f'                                        <span>{art_date}</span>\n'
            f'                                        <span>&bull;</span>\n'
            f'                                        <span>{art_read}</span>\n'
            f'                                    </div>\n'
            f'                                    <h3 class="lg-hero-recent-title">{art_title}</h3>\n'
            f'                                </div>\n'
            f'                            </a>'
        )
    recent_block = (
        '<div id="heroRecentList" class="lg-hero-recent-list">\n'
        + f'                            {MARKER_INDEX_START}\n'
        + "\n".join(recent_items_html) + "\n"
        + f'                            {MARKER_INDEX_END}\n'
        + '                        </div>'
    )
    final_index_html, n_idx_recent = re.subn(
        r'<div id="heroRecentList" class="lg-hero-recent-list">.*?</div>(?=\s*<div class="lg-hero-recent-foot">)',
        lambda m: recent_block,
        final_index_html,
        count=1,
        flags=re.DOTALL,
    )
    if n_idx_recent == 0:
        # Legacy fallback for older index template
        index_articles_html = ""
        for article in standalone_articles[:6]:
            url = article.get('externalUrl', '#')
            if not url.startswith('/') and not url.startswith('http'):
                url = '/' + url
            image_url = article.get('image', '')
            if image_url and not image_url.startswith('/') and not image_url.startswith('http'):
                image_url = '/' + image_url
            title_escaped = html.escape(article.get('title', ''), quote=True)
            url_escaped = html.escape(url, quote=True)
            image_url_escaped = html.escape(image_url, quote=True)
            date_escaped = html.escape(article.get('date', ''), quote=True)
            index_articles_html += f"""
    <a href="{url_escaped}" class="featured-card" style="display:flex; gap:1.5rem; text-decoration:none; background:var(--bg-card); padding:1.5rem; border-radius:12px; border:1px solid var(--border);">
        <img src="{image_url_escaped}" alt="{title_escaped}" style="width:120px; height:80px; object-fit:cover; border-radius:8px;" loading="lazy">
        <div>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;">{date_escaped}</div>
            <h3 style="font-size:1.1rem; color:var(--text-primary); margin-bottom:0.5rem;">{title_escaped}</h3>
        </div>
    </a>
    """
        index_fallback = f"\n{MARKER_INDEX_START}\n<noscript>\n<div style='display:flex; flex-direction:column; gap:1rem;'>{index_articles_html}</div>\n</noscript>\n{MARKER_INDEX_END}"
        final_index_html = clean_index.replace(loading_html_index, loading_html_index + index_fallback)

with open(index_html_path, 'w', encoding='utf-8') as f:
    f.write(final_index_html)

# 4. Inject normal crawlable HTML guide cards into guides/index.html (no <noscript> wrapper)
def format_guide_display_date(date_str):
    if not date_str:
        return ""
    s = str(date_str).strip()
    m = re.match(r'^(\d{4})-(\d{2})-(\d{2})$', s)
    if m:
        from datetime import datetime
        try:
            dt = datetime.strptime(s, "%Y-%m-%d")
            return f"{dt.strftime('%b')} {dt.day}, {dt.year}"
        except ValueError:
            return s
    return s

def render_crawlable_guide_card(g, issue_num):
    gid = g.get('id', '').strip()
    gurl = gid if gid.startswith('/guides/') else f"/guides/{gid}.html"
    gurl_escaped = html.escape(gurl, quote=True)
    gtitle = html.escape(g.get('title', ''), quote=True)
    gcat = html.escape(g.get('category', 'Guide'), quote=True)
    gexcerpt = html.escape(g.get('excerpt', ''), quote=True)
    gread = html.escape(g.get('readTime', '15 min read'), quote=True)
    glevel_short = html.escape((g.get('level') or 'All Levels').split(' ')[0], quote=True)
    gdate = html.escape(format_guide_display_date(g.get('date', '')), quote=True)
    gimg = g.get('image') or '/images/guides/default-guide.png'
    if not gimg.startswith('/') and not gimg.startswith('http'):
        gimg = '/' + gimg
    gimg = prefer_webp_image(gimg)
    gimg_escaped = html.escape(gimg, quote=True)
    if g.get('badge'):
        badge_html = f'<span class="guide-new-badge">{html.escape(str(g.get("badge")), quote=True)}</span>'
    else:
        badge_html = f'<span class="ed-issue-tag">#{issue_num:03d}</span>'

    return (
        f'                <a href="{gurl_escaped}" class="guide-card">\n'
        f'                    <div class="guide-card-image-wrapper">\n'
        f'                        <img src="{gimg_escaped}" alt="{gtitle}" class="guide-card-image" loading="lazy" onerror="this.src=\'/images/guides/default-guide.png\'">\n'
        f'                    </div>\n'
        f'                    <div class="guide-card-body">\n'
        f'                        <div class="guide-card-header">\n'
        f'                            <span class="guide-category-badge">{gcat}</span>\n'
        f'                            {badge_html}\n'
        f'                        </div>\n'
        f'                        <h3 class="ed-card-title">{gtitle}</h3>\n'
        f'                        <p>{gexcerpt}</p>\n'
        f'                        <div class="guide-meta">\n'
        f'                            <span><i class="fas fa-clock" aria-hidden="true"></i> {gread}</span>\n'
        f'                            <span class="ed-level-indicator">{glevel_short}</span>\n'
        f'                            <span>{gdate}</span>\n'
        f'                        </div>\n'
        f'                    </div>\n'
        f'                </a>'
    )

if guides_json_path.exists() and guides_html_path.exists():
    with open(guides_json_path, 'r', encoding='utf-8') as f:
        gdata = json.load(f)
    guides_list = gdata.get('guides', gdata)

    with open(guides_html_path, 'r', encoding='utf-8') as f:
        raw_guides_html = f.read()

    final_guides_html = raw_guides_html
    total_guides = len(guides_list)
    unique_guide_cats = sorted({(g.get('category') or 'Guide').strip() for g in guides_list})

    # Keep static ledger & lead monograph synchronized with guides.json (zero duplicate of lead monograph in grid)
    final_guides_html = re.sub(
        r'(<span class="ed-ledger-value" id="totalGuides">)[^<]*(</span>)',
        rf'\g<1>{total_guides}\g<2>',
        final_guides_html,
        count=1,
    )
    final_guides_html = re.sub(
        r'(<span class="ed-ledger-value" id="totalCategories">)[^<]*(</span>)',
        rf'\g<1>{len(unique_guide_cats)}\g<2>',
        final_guides_html,
        count=1,
    )
    final_guides_html = re.sub(
        r'placeholder="Search \d+ technical guides',
        f'placeholder="Search {total_guides} technical guides',
        final_guides_html,
        count=1,
    )

    if guides_list:
        lead = guides_list[0]
        lead_id = lead.get('id', '').strip()
        lead_url = lead_id if lead_id.startswith('/guides/') else f"/guides/{lead_id}.html"
        lead_img = lead.get('image') or '/images/guides/default-guide.png'
        if not lead_img.startswith('/') and not lead_img.startswith('http'):
            lead_img = '/' + lead_img
        lead_img = prefer_webp_image(lead_img)
        lead_date = format_guide_display_date(lead.get('date', ''))
        latest_short = lead_date.split(',')[0] if lead_date else lead.get('date', '')

        final_guides_html = re.sub(
            r'(<span class="ed-ledger-value" id="latestDate">)[^<]*(</span>)',
            lambda m: f'{m.group(1)}{html.escape(latest_short)}{m.group(2)}',
            final_guides_html,
            count=1,
        )
        final_guides_html = re.sub(
            r'(<span id="featuredIssueCode">)[^<]*(</span>)',
            rf'\g<1>ISSUE NO. {total_guides:03d}\g<2>',
            final_guides_html,
            count=1,
        )
        featured_card_html = (
            f'<a href="{html.escape(lead_url, quote=True)}" class="ed-featured-card" id="featuredCard">\n'
            f'                    <div class="ed-featured-media">\n'
            f'                        <img src="{html.escape(lead_img, quote=True)}" alt="{html.escape(lead.get("title", ""), quote=True)}" id="featuredImage" width="800" height="430">\n'
            f'                    </div>\n'
            f'                    <div class="ed-featured-body">\n'
            f'                        <div class="ed-featured-eyebrow">\n'
            f'                            <span class="ed-domain-tag" id="featuredCategory">{html.escape(lead.get("category", "Guide"))}</span>\n'
            f'                            <span class="ed-issue-tag">ARCHITECTURAL ANALYSIS</span>\n'
            f'                        </div>\n'
            f'                        <h2 class="ed-featured-title" id="featuredTitle">{html.escape(lead.get("title", ""))}</h2>\n'
            f'                        <p class="ed-featured-excerpt" id="featuredExcerpt">\n'
            f'                            {html.escape(lead.get("excerpt", ""))}\n'
            f'                        </p>\n'
            f'                        <div class="ed-featured-footer">\n'
            f'                            <div class="ed-meta-cluster">\n'
            f'                                <span id="featuredTime"><i class="fas fa-clock" aria-hidden="true"></i> {html.escape(lead.get("readTime", "15 min read"))}</span>\n'
            f'                                <span id="featuredLevel"><i class="fas fa-layer-group" aria-hidden="true"></i> {html.escape(lead.get("level", "All Levels"))}</span>\n'
            f'                                <span id="featuredDate"><i class="fas fa-calendar-alt" aria-hidden="true"></i> {html.escape(lead_date)}</span>\n'
            f'                            </div>\n'
            f'                            <span class="ed-read-cta">Read Monograph <i class="fas fa-arrow-right" aria-hidden="true"></i></span>\n'
            f'                        </div>\n'
            f'                    </div>\n'
            f'                </a>'
        )
        final_guides_html = re.sub(
            r'<a href="[^"]*" class="ed-featured-card" id="featuredCard">.*?</a>',
            lambda m: featured_card_html,
            final_guides_html,
            count=1,
            flags=re.DOTALL,
        )

    grid_guides = guides_list[1:]
    final_guides_html = re.sub(
        r'(<span id="resultsCount">).*?(</span>)',
        lambda m: f'{m.group(1)}Showing <strong>{len(grid_guides)}</strong> technical monographs across all security domains (plus 1 Lead Monograph above){m.group(2)}',
        final_guides_html,
        count=1,
        flags=re.DOTALL,
    )

    guides_cards_html = "\n".join(
        render_crawlable_guide_card(g, total_guides - (idx + 1))
        for idx, g in enumerate(grid_guides)
    )
    guides_grid_replacement = (
        f'<div id="guidesGrid" class="guides-grid">\n'
        f'{MARKER_GUIDES_START}\n'
        f'{guides_cards_html}\n'
        f'{MARKER_GUIDES_END}\n'
        f'            </div>'
    )

    final_guides_html, n_replaced = re.subn(
        r'<div id="guidesGrid" class="guides-grid">.*?</div>(?=\s*<!-- GUIDES PAGINATION CONTROLS -->)',
        lambda m: guides_grid_replacement,
        final_guides_html,
        count=1,
        flags=re.DOTALL,
    )
    if n_replaced == 0:
        raise RuntimeError("Could not locate #guidesGrid container in guides/index.html")

    with open(guides_html_path, 'w', encoding='utf-8') as f:
        f.write(final_guides_html)
    print(f"Injected {len(grid_guides)} crawlable guide cards (+ 1 Lead Monograph = {total_guides} unique guides) into guides/index.html")

print(f"Pagination and static fallbacks generated successfully! Total pages: {total_pages}")
