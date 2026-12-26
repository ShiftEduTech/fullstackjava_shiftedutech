# 21 — Post-Deployment Validation

## 1. Old → New Domain Permanent Redirect (301)
Configure at the host serving `javacourse.melmaatech.in` (preserving paths & query params):
- **Vercel (`vercel.json` on old domain project):**
  ```json
  { "redirects": [{ "source": "/:path*", "destination": "https://javacourse.melmaatech.in/:path*", "permanent": true }] }
  ```
- **Netlify / Cloudflare Pages (`_redirects` on old domain):**
  ```
  /* https://javacourse.melmaatech.in/:splat 301!
  ```
- **Nginx:**
  ```nginx
  return 301 https://javacourse.melmaatech.in$request_uri;
  ```

## 2. Live HTTP & Asset Verification
Verify each returns `200 OK` over HTTPS with valid Content-Type:
- `https://javacourse.melmaatech.in/`
- `https://javacourse.melmaatech.in/robots.txt`
- `https://javacourse.melmaatech.in/sitemap.xml`
- `https://javacourse.melmaatech.in/site.webmanifest`
- `https://javacourse.melmaatech.in/llms.txt`
- `https://javacourse.melmaatech.in/og-image.png`
- `https://javacourse.melmaatech.in/favicon.png`
- `https://javacourse.melmaatech.in/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf`

## 3. Functional & Third-Party Embeds
- Hard-refresh homepage: full React UI renders (not the `Loading…` shell).
- Scroll to `#testimonials`: Elfsight Google Reviews renders (check Elfsight dashboard domain allowlist if blank).
- Scroll to `#contact` / click `Book Demo`: Youform `0k4b6301` renders and submits.
- Verify `tel:+919640591713`, `mailto:support@melmaa.com`, `mailto:hr.shiftedutech@gmail.com`, and Google Maps links.
- Share `https://javacourse.melmaatech.in/` in LinkedIn Post Inspector & WhatsApp to verify `og-image.png`.

## 4. Performance & Schema Validation
- Run PageSpeed Insights (Mobile & Desktop) and record LCP, INP, CLS, and Lighthouse scores.
- Run Google Rich Results Test & Schema Markup Validator.
