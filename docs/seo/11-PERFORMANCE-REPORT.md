# 11 — Performance & Core Web Vitals Report

## Official Targets (`web.dev`, 75th percentile field data)
- **LCP:** ≤ 2.5 s · **INP:** ≤ 200 ms · **CLS:** ≤ 0.1

## Build Output Measurements (Measured `2027-12-26`, Post-Implementation)
| Asset / Chunk | Size (Raw) | Size (Gzip) | Notes |
|---|---|---|---|
| `dist/index.html` | 22.80 kB | 5.82 kB | Includes unified JSON-LD `@graph` + factual `<noscript>` |
| `dist/assets/index-*.js` | 22.79 kB | 7.19 kB | App shell + eager `Header`/`Hero`/`About` |
| `dist/assets/vendor-*.js` | 140.74 kB | 45.21 kB | `react` + `react-dom` split chunk |
| `dist/assets/lucide-*.js` | 16.13 kB | 3.62 kB | Icons split chunk |
| `dist/assets/index-*.css` | 68.37 kB | 10.65 kB | Tailwind + Inter `@font-face` declarations |
| `dist/assets/hero-students-*.webp` | 59.97 kB (opt) | — | LCP image, `eager`, `fetchPriority="high"`, `1200×800` |
| `dist/assets/trainer-rama-chandra-rao-*.webp` | 29.58 kB (opt) | — | `lazy`, `decoding="async"`, `640×640` |
| `dist/assets/shiftedutech-logo-*.png` | 5.72 kB (opt) | — | `-78%` from 25.62 kB, fixed `width={116} height={48}` |
| `dist/favicon.png` | 8.95 kB (opt) | — | `-65%` from 25.52 kB |
| `dist/og-image.png` | 183.57 kB (opt) | — | `-10%` from 202.33 kB (`1200×630`) |
| `dist/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` | **7.55 MiB (7.91 MB)** | — | **Flagged**: compress & update `shift.melmaatech.in` |

- Image optimizer saved **64.17 kB / 494.83 kB (~13%)** across bundled raster images.
- Lazy chunks isolate `Courses` (12.61 kB), `Contact` (7.07 kB), `Projects` (5.97 kB), `Footer` (5.59 kB), `Placement` (4.93 kB), `FAQ` (4.09 kB), `Testimonials` (1.46 kB).

## Third-Party Script Hygiene
- Elfsight (`elfsightcdn.com`) & Youform (`app.youform.com`) use `useLoadScriptWhenVisible` (`rootMargin: 200px 0px`) and reserved `min-h-[400px]` / `min-h-[700px]` wrappers to protect LCP and CLS.
- Optional GA4 (`src/utils/analytics.ts`) is completely dormant (0 bytes fetched) unless `VITE_GA_MEASUREMENT_ID` is configured.

## Measurement Status
- **Lighthouse (Lab) / Field CrUX:** **Not Measured** in this CLI environment (`chrome.exe`, `msedge.exe`, and `lighthouse` CLI were not available in PATH). Measure via PageSpeed Insights / Chrome DevTools after deploying to `https://javacourse.melmaatech.in/`.

## Recommended Next Perf Win
1. Compress `ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` (target < 1.5–2 MB) and replace `shift.melmaatech.in` links inside it.
2. Check live LCP & INP in PageSpeed Insights (mobile & desktop) with Elfsight/Youform active.
