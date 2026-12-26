# Live Production SEO Verification Report

> **Target:** `https://javacourse.melmaatech.in/`  
> **Legacy Domain Checked:** `https://javacourse.melmaatech.in/` & `https://shift.melmaatech.in/`  
> **Verification Date:** `2026-12-26` (09:22 UTC / 14:52 IST)  
> **Hosting Detected:** `Vercel` (`Server: Vercel`, region edge `bom1`, HSTS `max-age=63072000`)

---

## Executive Summary
- **Total URLs discovered:** 1 canonical page URL (`/`) + 7 supporting public endpoints/assets (`robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`, `og-image.png`, `favicon.png`, PDF) + 4 hashed JS/CSS bundles + external links + probe paths
- **Total URLs tested via live HTTP:** 24 distinct live requests (`curl.exe`)
- **Byte-for-byte HTML parity:** Live `https://javacourse.melmaatech.in/` (`22,811` bytes) is an **exact match** with local `dist/index.html` (`22,811` bytes).
- **Live Browser Rendering Check:** **Blocked / Not Executed** — `chrome_devtools` MCP server was unavailable in the browser subagent environment, and no local Chrome/Edge/Lighthouse binary is installed in PATH. All checks below are strictly real HTTP / header / HTML / JS-bundle observations (zero fabricated browser/Lighthouse metrics).

---

## Clear Distinction: Crawlability vs Indexability vs Actual Indexing vs Ranking
- **Crawlability:** **Verified OK** (`200 OK`, TTFB `~88 ms`, Brotli `br`, valid `robots.txt` allowing `Googlebot`/`Bingbot`/`OAI-SearchBot`/`PerplexityBot`).
- **Indexability:** **Verified OK** (self-referencing canonical, no `noindex` meta, valid sitemap, valid unified 7-entity JSON-LD `@graph`, genuine HTTP `404` on unknown routes).
- **Actual Indexing:** **Not Verified** — requires authorized Google Search Console / Bing Webmaster Tools inspection.
- **Ranking Performance:** **Not Verified** — requires live GSC performance data over time.

---

## 1. Live HTTP, Redirects, Private Paths & Legacy Domain Matrix

| URL Tested | HTTP Status | Content-Type / Notes | Result |
|---|---|---|---|
| `https://javacourse.melmaatech.in/` | `200 OK` | `text/html; charset=utf-8`, `br`, TTFB `0.088s`, `22,811` B | PASS |
| `http://javacourse.melmaatech.in/` | `308` | Redirects permanently → `https://javacourse.melmaatech.in/` | PASS |
| `https://www.javacourse.melmaatech.in/` | **DNS error (`curl 6`)** | Host does not resolve (no DNS record / redirect) | **WARN** |
| `https://javacourse.melmaatech.in/` | **DNS error (`curl 6`)** | Legacy domain unreachable — **NO 301 redirect active** | **FAIL (External)** |
| `http://javacourse.melmaatech.in/` | **DNS error (`curl 6`)** | Legacy domain unreachable — **NO 301 redirect active** | **FAIL (External)** |
| `https://javacourse.melmaatech.in/robots.txt` | **DNS error (`curl 6`)** | Legacy domain unreachable | **FAIL (External)** |
| `https://shift.melmaatech.in/` | **DNS error (`curl 6`)** | **Dead link embedded inside live Roadmap PDF** | **FAIL (Asset/External)** |
| `https://melmaatech.in/` | `308` | Redirects → `https://www.melmaatech.in/` (parent site live) | INFO |
| `/robots.txt` | `200 OK` | `text/plain; charset=utf-8`, `482` B, exact match | PASS |
| `/sitemap.xml` | `200 OK` | `application/xml`, `275` B, `<loc>` & `lastmod=2026-12-26` | PASS |
| `/site.webmanifest` | `200 OK` | `application/manifest+json; charset=utf-8`, `488` B | PASS |
| `/llms.txt` | `200 OK` | `text/plain; charset=utf-8`, `2,302` B | PASS |
| `/og-image.png` | `200 OK` | `image/png`, `188,022` B (`1200×630`) | PASS |
| `/favicon.png` | `200 OK` | `image/png` | PASS |
| `/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf` | `200 OK` | `application/pdf`, **`7,912,195` B (7.55 MiB)**, contains dead `shift.melmaatech.in` links | **WARN** |
| `/?utm_source=seo_test` | `200 OK` | Canonical still resolves to `https://javacourse.melmaatech.in/` | PASS |
| `/nonexistent-seo-test-404` | `404` | Genuine `404` (`text/plain; charset=utf-8`, plain Vercel default) | PASS (UX improved via repo `public/404.html`) |
| `/INDEX.HTML` | `404` | Case-sensitive genuine `404` | PASS |
| `/admin`, `/login`, `/.env`, `/.git/config` | `404` | No accidental exposure of sensitive/private paths | PASS |
| `/assets/index-DIdku-uq.js` | `200 OK` | `gzip`, `22,797` B decoded; **`Cache-Control: public, max-age=0, must-revalidate`** | **WARN → Fixed in repo `vercel.json`** |
| `/assets/vendor-YsBxPMQB.js` | `200 OK` | `gzip`; **`max-age=0, must-revalidate`** | **WARN → Fixed in repo `vercel.json`** |
| `/assets/lucide-Cv8BtHww.js` | `200 OK` | `gzip`; **`max-age=0, must-revalidate`** | **WARN → Fixed in repo `vercel.json`** |
| `/assets/index-DeIAh28-.css` | `200 OK` | `gzip`; **`max-age=0, must-revalidate`** | **WARN → Fixed in repo `vercel.json`** |
| `https://app.youform.com/embed.js` | `200 OK` | Reachable (`application/javascript`) | PASS |
| `https://elfsightcdn.com/platform.js` | `200 OK` | Reachable (`application/javascript`) | PASS |
| `https://share.google/AoRNyJz3Xge8wSQ73` | `302` | → `https://www.google.com/share.google?q=AoRNyJz3Xge8wSQ73` | PASS |
| `https://www.instagram.com/ShiftEduTech/` | `200 OK` | Live profile reachable | PASS |
| `https://www.linkedin.com/company/ShiftEduTech/` | `999` | LinkedIn anti-bot status for non-browser `curl` | Not Verified (manual browser check) |

---

## 2. Live HTML, Structured Data, Legacy Refs & Analytics
- **Production domain consistency:** Zero occurrences of `melmaatech.in` in live HTML (`live-home.html`) or live JS bundle (`index-DIdku-uq.js`). `canonical`, `og:url`, `og:image`, `twitter:image`, `sitemap.xml`, `robots.txt`, and `llms.txt` all point consistently to `https://javacourse.melmaatech.in/`.
- **Structured Data (`@graph`):** 1 valid JSON-LD block containing all **7 expected entities** (`WebSite`, `ImageObject`, `WebPage`, `EducationalOrganization` + `LocalBusiness`, `Person`, `Course`, `FAQPage`) with exact matching `@id`s.
- **Security Headers:** `Strict-Transport-Security: max-age=63072000` is present. `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and `Permissions-Policy` were **absent** on live Vercel responses → **fixed in repo `vercel.json`** (pending next authorized deploy).
- **Analytics (GA4):** Live JS bundle (`index-DIdku-uq.js`) contains **no** `G-*` Measurement ID (`VITE_GA_MEASUREMENT_ID` was not set in Vercel environment variables; `analytics.ts` remains safely dormant).
- **Search Console / Bing:** **Not Verified** (no authorized API access in this environment).

---

## 3. Repository-Level Fixes Applied (Not Redeployed)
1. Created [vercel.json](../../vercel.json):
   - Adds `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` (no restrictive CSP so Youform/Elfsight continue working cleanly).
   - Sets `Cache-Control: public, max-age=31536000, immutable` on hashed `/assets/(.*)` bundles (fixing the confirmed production caching miss).
   - Sets `Cache-Control: public, max-age=86400, must-revalidate` on `/favicon.png` and `/og-image.png`.
2. Created [public/404.html](../../public/404.html):
   - Branded, `noindex, follow` 404 page linking back to `https://javacourse.melmaatech.in/` (Vercel continues returning genuine HTTP `404` status).

---

## 4. Not Verified / Blocked Checks (Never Fabricated)
- **Live JavaScript browser render (DOM, Elfsight reviews widget, Youform embed visual load, console errors):** Not Verified (`chrome_devtools` MCP unavailable in browser subagent session).
- **Mobile responsiveness at `390×844`:** Not Verified visually in live browser.
- **Lighthouse (Performance / A11y / Best Practices / SEO) & Core Web Vitals (LCP / INP / CLS):** Not Measured (no Chrome/Lighthouse CLI locally).
- **Google Search Console / Bing indexing status:** Not Verified (requires authorized account access).

---

## 5. Production Readiness Classification
**B — Live & Healthy with Documented External/Asset Action Items**

### Priority Remaining Manual Actions
1. **Deploy pending repo changes (`vercel.json` & `public/404.html`)** when authorized, then verify headers (`max-age=31536000, immutable` on `/assets/*`, security headers present) and branded `404.html`.
2. **Legacy domain redirect (`javacourse.melmaatech.in`):** DNS currently returns NXDOMAIN (`curl 6`). If you still own `melmaatech.in`, point DNS back to Vercel/host and add a `301` redirect to `https://javacourse.melmaatech.in/*` so old backlinks/bookmarks do not fail.
3. **Replace/compress live Roadmap PDF:** `ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf` is `7.91 MB` and embeds **dead links to `https://shift.melmaatech.in/`** (DNS does not resolve). Regenerate with `https://javacourse.melmaatech.in/` and compress below 2 MB.
4. **Optional `www.javacourse.melmaatech.in` DNS redirect:** Currently returns NXDOMAIN; add CNAME/redirect only if users might type `www.`.
5. **Run browser-based visual verification:** Open `https://javacourse.melmaatech.in/` in Chrome (desktop + mobile) to confirm Youform (`0k4b6301`), Elfsight reviews, LinkedIn link, and zero console errors.
6. **Run PageSpeed Insights & Rich Results Test** on `https://javacourse.melmaatech.in/`.
7. **Complete GSC & Bing Webmaster setup** (`14-SEARCH-CONSOLE-SETUP.md`) and submit `https://javacourse.melmaatech.in/sitemap.xml`.
8. **Optional GA4:** Add `VITE_GA_MEASUREMENT_ID` in Vercel Project Settings → Environment Variables and redeploy.

---

## 6. 30-Day Post-Deploy Monitoring Recommendations
- **Days 1–7:** Check GSC Coverage/Indexing & URL Inspection, verify `sitemap.xml` read status, test live Youform submission and Elfsight rendering, confirm security/cache headers after next deploy.
- **Days 8–14:** Monitor 404/crawl errors in Vercel logs & GSC; check PageSpeed Insights lab scores (aim LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1).
- **Days 15–30:** Track first organic impressions, queries (including AI Overviews where reported in GSC), branded vs non-branded CTR, and phone/demo conversion events once GA4 is enabled.
