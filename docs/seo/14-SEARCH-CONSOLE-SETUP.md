# 14 — Search Console & Bing Webmaster Setup

## 1. Google Search Console (GSC)
1. Go to Google Search Console → **Add property**.
2. Add **Domain property** (`melmaatech.in` or `javacourse.melmaatech.in` via URL prefix `https://javacourse.melmaatech.in/`).
3. Verify using DNS TXT record (recommended) or HTML verification file placed in `public/`.
   - *Never commit fake verification tokens.*
4. Open **Sitemaps** → submit `https://javacourse.melmaatech.in/sitemap.xml`.
5. Open **URL Inspection** → inspect `https://javacourse.melmaatech.in/` → verify:
   - Canonical matches `https://javacourse.melmaatech.in/`
   - Page is indexable (no `noindex`, HTTP `200 OK`)
   - Click **Request Indexing**.
6. If `javacourse.melmaatech.in` is also verified in GSC, configure **Settings → Change of Address** *after* the 301 redirect is live.
7. Monitor:
   - **Performance** (including generative AI / AI Overviews reporting where available in your account)
   - **Core Web Vitals** (real-user CrUX once traffic threshold is met)
   - **Enhancements / Rich Results**

## 2. Bing Webmaster Tools
1. Sign in to Bing Webmaster Tools.
2. Import the verified property directly from Google Search Console (fastest) or verify via DNS TXT / XML.
3. Confirm `https://javacourse.melmaatech.in/sitemap.xml` is submitted.
4. Optional: configure **IndexNow** if you later add multi-page content / blog posts (Note: Google does not use IndexNow; Bing & Copilot ecosystems do).

## 3. Rich Results & Social Preview Validation
- Google Rich Results Test: `https://javacourse.melmaatech.in/`
- Schema Markup Validator: `https://javacourse.melmaatech.in/`
- LinkedIn Post Inspector & WhatsApp share preview check for `og-image.png` (1200×630).
