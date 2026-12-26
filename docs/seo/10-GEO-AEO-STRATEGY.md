# 10 — GEO & AEO Strategy

> Grounded in official Google Search Central, OpenAI (`platform.openai.com/docs/bots`), Perplexity, and Bing Webmaster Guidelines (verified `2026-12-26`).

## Core Principles
- **No separate AI index:** Google AI Overviews and AI Mode draw from the core Search index using RAG and query fan-out. Strong crawlability, clear entities, factual accuracy, and helpful answer-first structure drive eligibility.
- **Implemented On-Page Signals:**
  - Answer-first **Program At a Glance** `<dl>` grid in `Courses.tsx` (Duration, Schedule, Modes, Locations, Projects, Free Demo).
  - 8 direct, factual FAQs (`src/data/faqs.ts`) with semantic `<h3>` question headings and matching `FAQPage` JSON-LD.
  - Consistent named entity graph (`ShiftEduTech`, `Rama Chandra Rao Polamarasetti`, Hyderabad Kondapur/KPHB, Eluru AP) with `sameAs` links to verified social profiles.
  - Aligned `<noscript>` fallback reflecting verified curriculum and trainer facts for non-JS fetchers.

## AI Crawler Policy (`public/robots.txt`)
| Crawler | Role | Current Rule |
|---|---|---|
| `Googlebot` | Google Search & AI Overviews | `Allow: /` |
| `Bingbot` | Bing Search & Microsoft Copilot | `Allow: /` |
| `OAI-SearchBot` | ChatGPT Search discovery | `Allow: /` |
| `PerplexityBot` | Perplexity search indexing | `Allow: /` |
| `GPTBot` / `Google-Extended` | Model training opt-out tokens | Default allow (not explicitly restricted) |

**Owner policy decision:** Blocking `GPTBot` or `Google-Extended` prevents model training harvesting without affecting Google Search / ChatGPT Search inclusion (when `Googlebot` and `OAI-SearchBot` remain allowed). Add explicit `Disallow: /` entries for those two tokens only if ShiftEduTech wants to opt out of AI training.

## About `public/llms.txt`
- Added strictly as an **optional, experimental summary file** with verified links and facts.
- It is **not** a Google ranking factor and does **not** guarantee AI citations.

## Limitation to Address in 2027
- Because this is a Vite CSR SPA, migrating key public content to prerendered static HTML (e.g., `vite-plugin-ssr`/SSG or build-time `renderToString` once lazy boundaries are split into multi-page routes) will further guarantee full HTML visibility to non-JS AI agents.
