# 22 — SEO Maintenance Guide

## Commands
```bash
npm run seo:validate   # full SEO validation (meta, JSON-LD, FAQ parity, sitemap, robots, links, manifest)
npm run seo:audit      # verbose output showing every passed check
npm run seo:links      # check internal anchors, alt attributes, single h1, legacy domain scan
npm run seo:sitemap    # validate sitemap.xml and robots.txt
```

## Editing Rules
- Update domain/contact/social info in `src/config/site.ts` **and** mirror in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.
- Update FAQs in `src/data/faqs.ts` **and** mirror verbatim in `index.html` `FAQPage` JSON-LD (`npm run seo:validate` enforces parity!).
- Update `public/sitemap.xml` `<lastmod>` and `WebPage.dateModified` in `index.html` only when meaningful content changes happen (never auto-stamp fake dates).
- Never add fabricated reviews, ratings, salaries, placement percentages, or street addresses.

## Monthly / Quarterly Cadence
- **Monthly:** Check GSC indexing/errors, review GBP Q&A & new reviews, verify Youform & Elfsight load cleanly.
- **Quarterly:** Refresh curriculum modules/roadmap (`2027` → `2027` only when updated), re-run PageSpeed Insights, verify zero broken external links, review AI Overviews / Search Console queries.

## Optional CI Workflow Snippet (GitHub Actions)
```yaml
name: SEO & Build Check
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build
      - run: npm run seo:validate
```
