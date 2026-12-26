# Live Production SEO Verification Report

> **Target:** `https://javacourse.melmaatech.in/`  
> **Legacy Domains Checked:** `https://javacourse.melmaa.tech/` & `https://shift.melmaatech.in`  
> **Verification Date:** `2026-12-26` (09:40 UTC / 15:10 IST — re-verified post-fix deployment)  
> **Hosting Detected:** `Vercel` (`Server: Vercel`, edge `bom1`, HSTS `max-age=63072000`)

---

## Executive Summary
- **Total URLs discovered:** 1 canonical page URL (`/`) + 8 supporting endpoints (`robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`, `og-image.png`, `favicon.png`, `RoadMap_2027.pdf`, redirected `RoadMap_2026.pdf`) + 4 hashed JS/CSS bundles + external/legacy/probe URLs
- **Total URLs tested via live HTTP:** 27 distinct live checks (`curl.exe`)
- **All deployed code/Vercel fixes verified LIVE:** Security headers, immutable `/assets/*` caching, 1-day image caching, branded HTTP `404`, `308` PDF redirect (`2026` → `2027`), accurate `2026-12-26` dates (`sitemap.xml`, JSON-LD `dateModified`, `<noscript>` copyright), and clean `npm run seo:validate` (`89 passed, 1 warning, 0 failed`).
- **Live Browser Rendering Check:** **Blocked / Not Executed** — `chrome_devtools` MCP server was unavailable in the browser subagent session, and no local Chrome/Edge/Lighthouse binary is installed in PATH. Zero fabricated browser/Lighthouse metrics.

---

## Clear Distinction: Crawlability vs Indexability vs Actual Indexing vs Ranking
- **Crawlability:** **Verified OK** (`200 OK`, Brotli `br`, TTFB `0.098 s`, `robots.txt` allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`).
- **Indexability:** **Verified OK** (self-referencing canonical, no `noindex`, valid `sitemap.xml` with `lastmod=2026-12-26`, valid 7-entity JSON-LD `@graph`, genuine HTTP `404` on unknown/private paths, `308` redirect on renamed PDF).
- **Actual Indexing:** **Not Verified** — requires authorized Google Search Console / Bing Webmaster Tools inspection.
- **Ranking Performance:** **Not Verified** — requires live GSC performance data over time.

---

## 1. Live HTTP, Redirects, Caching, Security Headers & Legacy Matrix

| URL Tested | HTTP Status | Headers / Notes | Result |
|---|---|---|---|
| `https://javacourse.melmaatech.in/` | `200 OK` | `br`, TTFB `0.098s`, `max-age=0, must-revalidate`, all 5 security headers | PASS |
| `http://javacourse.melmaatech.in/` | `308` | → `https://javacourse.melmaatech.in/` | PASS |
| `https://www.javacourse.melmaatech.in/` | **DNS error (`curl 6`)** | No DNS record / redirect to apex | **WARN (Optional)** |
| `https://javacourse.melmaa.tech/` | **DNS error (`curl 6`)** | Legacy domain unreachable — no `301` redirect active | **FAIL (External)** |
| `http://javacourse.melmaa.tech/` | **DNS error (`curl 6`)** | Legacy domain unreachable | **FAIL (External)** |
| `https://shift.melmaatech.in` | **DNS error (`curl 6`)** | Dead link embedded inside Roadmap PDF | **FAIL (Asset/External)** |
| `https://melmaatech.in/` | `308` | → `https://www.melmaatech.in/` (parent site live) | INFO |
| `/robots.txt` | `200 OK` | `text/plain; charset=utf-8`, points to `https://javacourse.melmaatech.in/sitemap.xml` | PASS |
| `/sitemap.xml` | `200 OK` | `application/xml`, `<loc>https://javacourse.melmaatech.in/</loc>`, `<lastmod>2026-12-26</lastmod>` | PASS |
| `/site.webmanifest` | `200 OK` | `application/manifest+json; charset=utf-8` | PASS |
| `/llms.txt` | `200 OK` | `text/plain; charset=utf-8`, references `RoadMap_2027.pdf` | PASS |
| `/og-image.png` | `200 OK` | `image/png`, `188,022` B, `max-age=86400, must-revalidate`, `nosniff` | PASS |
| `/favicon.png` | `200 OK` | `image/png` | PASS |
| `/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf` | `308` | → `https://javacourse.melmaatech.in/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` | PASS |
| `/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` | `200 OK` | `application/pdf`, `7,912,195` B (7.55 MiB — still embeds `shift.melmaa.tech`) | **WARN (Asset)** |
| `/?utm_source=live_audit` | `200 OK` | Canonical resolves to `https://javacourse.melmaatech.in/` | PASS |
| `/nonexistent-seo-test-404` | `404` | Genuine HTTP `404` serving branded `404.html` (`1,758` B) | PASS |
| `/INDEX.HTML`, `/admin`, `/login`, `/.env`, `/.git/config` | `404` | Genuine HTTP `404`, no private route exposure | PASS |
| `/assets/index-DOiOFWSc.js` | `200 OK` | `Cache-Control: public, max-age=31536000, immutable`, `nosniff` | PASS |
| `/assets/vendor-YsBxPMQB.js` | `200 OK` | `Cache-Control: public, max-age=31536000, immutable`, `nosniff` | PASS |
| `/assets/lucide-Cv8BtHww.js` | `200 OK` | `Cache-Control: public, max-age=31536000, immutable`, `nosniff` | PASS |
| `/assets/index-DeIAh28-.css` | `200 OK` | `Cache-Control: public, max-age=31536000, immutable`, `nosniff` | PASS |
| `https://app.youform.com/embed.js` | `200 OK` | Reachable (`application/javascript`) | PASS |
| `https://elfsightcdn.com/platform.js` | `200 OK` | Reachable (`application/javascript`) | PASS |
| `https://share.google/AoRNyJz3Xge8wSQ73` | `302` | → `https://www.google.com/share.google?q=AoRNyJz3Xge8wSQ73` | PASS |
| `https://www.instagram.com/ShiftEduTech/` | `200 OK` | Live profile reachable | PASS |
| `https://www.linkedin.com/company/ShiftEduTech/` | `999` | LinkedIn anti-bot status for `curl` (verify in browser) | Not Verified |

---

## 2. Live HTML, Metadata, Structured Data, Security & Analytics
- **Title:** `Full Stack Java Course in Hyderabad with Placement | ShiftEduTech`
- **Canonical / `og:url`:** `https://javacourse.melmaatech.in/`
- **`og:image` / `twitter:image`:** `https://javacourse.melmaatech.in/og-image.png`
- **Dates:** `sitemap.xml` `<lastmod>` = `2026-12-26`, JSON-LD `dateModified` = `2026-12-26`, `<noscript>` copyright = `2026`, zero occurrences of `2027-12-26`
- **Legacy Domain Refs:** Zero `melmaa.tech` references in live HTML or live JS (`index-DOiOFWSc.js`)
- **JSON-LD `@graph`:** 1 valid block with 7 connected entities (`WebSite`, `ImageObject`, `WebPage`, `EducationalOrganization` + `LocalBusiness`, `Person`, `Course`, `FAQPage`)
- **Security Headers (all live):** `Strict-Transport-Security: max-age=63072000`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Analytics (GA4):** No `G-*` Measurement ID compiled into `index-DOiOFWSc.js` (dormant by design until `VITE_GA_MEASUREMENT_ID` is set in Vercel env vars)
- **Local Repo Automated Audit:** `npm run seo:validate` → **89 passed, 1 warning, 0 failed** (working tree clean prior to this doc update)

---

## 3. Not Verified / Blocked (Never Fabricated)
- Live browser JS rendering (Elfsight widget, Youform embed visual display, console errors, LinkedIn profile check)
- Mobile responsiveness at `390×844` in a real browser
- Lighthouse scores (Performance / A11y / Best Practices / SEO) & Core Web Vitals (LCP / INP / CLS)
- Google Search Console / Bing Webmaster actual indexing status

---

## 4. Verified Production Readiness Classification
**B — Live & Production-Ready (with External / PDF Action Items Only)**

Zero repository-level regressions remain. All code, metadata, schema, redirects, caching, security headers, and branded 404 checks pass live.

### Remaining Manual Actions
1. **Regenerate & compress `ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf`** (< 2 MB) to replace dead `https://shift.melmaatech.in` links inside the PDF.
2. **Legacy domain redirect (if still owned):** Restore DNS for `javacourse.melmaa.tech` and configure a `301` redirect to `https://javacourse.melmaatech.in/*`.
3. **Optional `www.javacourse.melmaatech.in`:** Add DNS + redirect to apex only if needed.
4. **Browser visual check:** Open `https://javacourse.melmaatech.in/` on desktop & mobile to confirm Youform (`0k4b6301`), Elfsight reviews, LinkedIn link, and zero console errors.
5. **External SEO tools:** Run PageSpeed Insights, Google Rich Results Test, verify GSC & Bing Webmaster Tools, and submit `https://javacourse.melmaatech.in/sitemap.xml`.
6. **Optional GA4:** Add `VITE_GA_MEASUREMENT_ID` in Vercel Environment Variables and redeploy.

---

## 5. 30-Day Monitoring Recommendations
- **Days 1–7:** Check GSC URL Inspection & sitemap read status; confirm live Youform submissions & Elfsight widget rendering.
- **Days 8–14:** Watch Vercel/GSC 404 logs; capture PageSpeed Insights LCP/INP/CLS baseline (targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1).
- **Days 15–30:** Track organic impressions, queries (including AI Overviews reporting where available in GSC), CTR, and phone/demo conversions once GA4 is enabled.
