# 13 — Indexing Checklist

Status key: `Implemented` · `Locally Tested` · `Production Verified` · `Submitted` · `Indexed` · `Pending External Action`

| Item | Status | Notes |
|---|---|---|
| Production domain updated to `https://javacourse.melmaatech.in/` | Locally Tested | `seo:validate` passed |
| Canonical URL self-referencing production domain | Locally Tested | `index.html` & `dist/index.html` |
| `robots.txt` allows crawling & points to new sitemap | Locally Tested | Verified on local preview |
| `sitemap.xml` valid XML, canonical URL, ISO `lastmod` | Locally Tested | Verified on local preview |
| No `noindex` blocking production homepage | Locally Tested | Checked by `seo:validate` |
| JSON-LD `@graph` valid, no dangling `@id`s | Locally Tested | 7 linked entities verified |
| `301` redirect from `javacourse.melmaatech.in/*` → `javacourse.melmaatech.in/*` | **Pending External Action** | Configure at DNS/hosting provider |
| Verify domain in Google Search Console | **Pending External Action** | See `14-SEARCH-CONSOLE-SETUP.md` |
| Submit `https://javacourse.melmaatech.in/sitemap.xml` to GSC | **Pending External Action** | Use Search Console UI |
| Submit site & sitemap to Bing Webmaster Tools (+ IndexNow optional) | **Pending External Action** | Import from GSC or DNS TXT |
| Run live URL Inspection & Request Indexing | **Pending External Action** | After deploy |
| Verify live indexation | **Pending External Action** | Re-check 7–14 days after deploy |
