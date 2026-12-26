# 19 — SEO Test Results

> Executed locally on `2027-12-26` (Windows PowerShell, Node.js, Vite 5.4.8).

## Commands Executed
| Command | Result | Details |
|---|---|---|
| `npm run lint` | **PASS** (exit 0) | Zero ESLint errors or warnings |
| `npm run typecheck` | **PASS** (exit 0) | `tsc --noEmit -p tsconfig.app.json` clean |
| `npm run build` | **PASS** (exit 0) | 1501 modules transformed, built in 4.79s, image optimizer saved 64.17 kB (~13%) |
| `npm run seo:validate` | **PASS** (exit 0) | **89 passed, 1 warning, 0 failed** (warning: Roadmap PDF is 7.55 MiB / 7.91 MB and contains `shift.melmaatech.in`) |
| `vite preview` HTTP probe (`127.0.0.1:4179`) | **PASS** (exit 0) | All 8 routes returned `200`: `/` (`text/html`), `/robots.txt` (`text/plain`), `/sitemap.xml` (`text/xml`), `/site.webmanifest` (`application/manifest+json`), `/llms.txt` (`text/plain`), `/og-image.png` (`image/png`), `/favicon.png` (`image/png`), `/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` (`application/pdf`) |

## Checks NOT Executed (Tool / Environment Limitations)
- **Lighthouse CLI / PageSpeed Insights:** Not installed locally (`chrome.exe`, `msedge.exe`, `lighthouse` unavailable in PATH) → **Not Measured**.
- **Real-user CrUX / Field CWV:** Requires live traffic on `https://javacourse.melmaatech.in/` → **Not Measured**.
- **Live external embed render (Youform / Elfsight):** Requires live browser / network access → verify post-deploy.
- **Google Rich Results Test / Search Console:** External web tools → pending post-deploy.
