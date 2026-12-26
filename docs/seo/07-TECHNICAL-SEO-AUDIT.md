# 07 — Technical SEO Audit

> Audited on: `2026-12-26`  
> Scope: Full repository (`index.html`, `src/`, `public/`, `scripts/`, `package.json`, `vite.config.ts`)

## Findings by Severity

| ID | Severity | Finding | Evidence | Status |
|---|---|---|---|---|
| **T-01** | **P0** | Legacy production domain `javacourse.melmaatech.in` across metadata, JSON-LD, `robots.txt`, `sitemap.xml`, and docs | 14 refs in `index.html`, `robots.txt`, `sitemap.xml`, `.cursor/skills/...` | **Fixed** → `https://javacourse.melmaatech.in/` |
| **T-02** | **P0** | Factual mismatch in `<noscript>` fallback (`95% Placement Rate`, `Microservices`, `Tailwind`, `AWS, Docker & Cloud`) not matching visible React app | `index.html` pre-change `<noscript>` | **Fixed** — aligned 100% with visible React sections & added `id="main-content"` |
| **T-03** | **P1** | Client-side-only rendering (`<div id="root">` light shell) limits non-JS AI crawlers & preview bots | `index.html` + React CSR | **Partially mitigated** via factual `<noscript>` parity + `llms.txt`; full SSR/prerender documented as roadmap item |
| **T-04** | **P1** | Roadmap PDF is **7.91 MB** and still contains `shift.melmaatech.in` / `https://shift.melmaatech.in/` | `public/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf` | **Pending owner action** (binary asset — left unmodified) |
| **T-05** | **P1** | Incomplete structured data: missing `WebSite`, `WebPage`, `ImageObject`, `sameAs`, `hasMap`, `courseMode: ["onsite","online"]`, dangling/duplicate `@id` graphs | `index.html` pre-change JSON-LD | **Fixed** — unified `@graph` with all 7 entities & verified `@id` resolution |
| **T-06** | **P1** | `FAQPage` JSON-LD had only 5 FAQs; missing curriculum, class mode, and internship certificate answers | `index.html` & `src/components/FAQ.tsx` | **Fixed** — single source of truth (`src/data/faqs.ts`) with 8 FAQs mirrored & script-verified |
| **T-07** | **P2** | Obsolete meta tags (`keywords`, `revisit-after`, `rating`) present in `index.html` | `index.html` lines 18–19, 31–32 | **Fixed** — removed |
| **T-08** | **P2** | No centralized site configuration (`SITE_CONFIG`) | Hardcoded strings across components & HTML | **Fixed** — created `src/config/site.ts` |
| **T-09** | **P2** | Footer used `<button>` tags (not crawlable `<a>`) and omitted `Trainer`, `Projects`, `Placement`, `FAQs`, NAP, and social links | `src/components/Footer.tsx` | **Fixed** — upgraded to crawlable `<a href="#...">` + verified NAP + socials + PDF link |
| **T-10** | **P2** | Logo `<img>` aspect ratio attribute mismatch (`width={160} height={48}` vs actual `380×157`) | `src/components/Header.tsx` | **Fixed** → `width={116} height={48}` |
| **T-11** | **P2** | Missing `site.webmanifest` and `twitter:url` | `public/` & `index.html` | **Fixed** |
| **T-12** | **P2** | Minor brand copy typo `We Don’T` in Footer | `src/components/Footer.tsx:31` | **Fixed** → `We Don’t` |
| **T-13** | **P2** | No automated SEO regression checks | `package.json` | **Fixed** — created `scripts/seo-audit.mjs` + npm scripts |
| **T-14** | **P3** | Single-page architecture limits multi-keyword targeting (KPHB, Kondapur, Eluru, Roadmap, Blog) | `src/App.tsx` | **Documented** in `17-90-DAY-CONTENT-CALENDAR.md` & `18-2027-ORGANIC-GROWTH-ROADMAP.md` |
| **T-15** | **P3** | No hosting config committed (`vercel.json` / `netlify.toml` / `_redirects`) for 301 domain redirects & security headers | Root repo | **Documented** in `21-POST-DEPLOYMENT-VALIDATION.md` |
| **T-16** | **P3** | No GA4/GSC/Bing verification or event tracking | Repo | **Prepared** via opt-in `src/utils/analytics.ts` + `.env.example` (dormant until ID provided) |
| **T-17** | **P3** | `support@melmaa.com` uses `.com` domain while site migrated to `melmaatech.in` | `index.html`, `Contact.tsx`, `Footer.tsx` | **Confirmed unchanged** pending owner instruction |

## Existing Strengths Preserved
- Single `<h1>` on page (`Hero.tsx`) with clean section landmarks and `aria-labelledby` headings.
- Hero LCP image (`hero-students.webp`, 1200×800, 64.3 KB) uses `loading="eager"`, `fetchPriority="high"`, explicit width/height.
- Heavy third-party embeds (Elfsight & Youform) lazy-load on intersection (`useLoadScriptWhenVisible`) with CLS-reserving `min-h` wrappers.
- Self-hosted Inter font via `@fontsource/inter` (no render-blocking Google Fonts stylesheet).
- Accessibility basics already strong: skip link, `prefers-reduced-motion`, focus rings, descriptive `alt` text.
