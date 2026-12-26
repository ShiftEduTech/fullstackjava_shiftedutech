# 01 — Project Intelligence

## Product Overview
- **Brand / Website:** ShiftEduTech (`https://javacourse.melmaatech.in/`)
- **Category:** EdTech / Local Software Training Institute (B2C)
- **Product:** 4-month Full Stack Java developer training program with placement assistance and 3 free demo classes
- **Founder / Lead Trainer:** Rama Chandra Rao Polamarasetti (7+ years experience, 2500+ students trained, 20+ college workshops — as stated in repo copy)
- **Founded:** 2017 (per `index.html` JSON-LD)
- **Locations:** Hyderabad (Kondapur / KPHB, Telangana) and Eluru (Andhra Pradesh), plus Live Online classes
- **Languages:** English, Telugu (per JSON-LD `availableLanguage`)
- **Contact:** `+91 96405 91713` · `support@melmaa.com` · `hr.shiftedutech@gmail.com`

## Technology Stack & Architecture
- **Framework:** Vite 5.4.8 + React 18.3.1 + TypeScript 5.5.3 + Tailwind CSS 3.4.1
- **Fonts:** Self-hosted `@fontsource/inter` (weights 400–900)
- **Icons:** `lucide-react`
- **Image Optimization:** `vite-plugin-image-optimizer` (sharp)
- **Routing:** Single-page marketing app (no React Router, no backend, no database, no authentication/private routes)
- **Third-Party Embeds:**
  - Youform (`0k4b6301`, `https://app.youform.com/embed.js`) — lazy-loaded via `useLoadScriptWhenVisible`
  - Elfsight Google Reviews (`elfsight-app-f570c807-818f-408f-a96c-19426a43e8d1`, `https://elfsightcdn.com/platform.js`) — lazy-loaded via `useLoadScriptWhenVisible`
- **Static Public Assets:** `favicon.png` (500×500), `og-image.png` (1200×630), `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`, `ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf` (7.91 MB)

## Business Model & Conversion Goals
1. **Primary Conversion:** Book a 3-day free demo class (Youform embed at `#contact`).
2. **Secondary Conversions:**
   - Direct phone call (`tel:+919640591713`)
   - Email inquiry (`support@melmaa.com` / `hr.shiftedutech@gmail.com`)
   - Roadmap PDF download (`/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf`)
   - Google Maps visit (`https://share.google/AoRNyJz3Xge8wSQ73`)
   - Social profile discovery (LinkedIn / Instagram)
3. **Revenue Model:** Tuition enrollment after the 3 free demo classes and counseling (exact fees are shared during counseling; not listed publicly).

## Public vs Private Surfaces
- **Public Indexable URL:** `https://javacourse.melmaatech.in/` (all sections live at `#home`, `#about`, `#courses`, `#projects`, `#testimonials`, `#placement`, `#faq`, `#contact`).
- **Private Routes:** None in this repository.
- **Noindex / Excluded:** None currently needed in this repo.

## Verified Differentiators (From Existing Repo Content)
- 3 free demo classes with zero upfront payment before enrolling
- Direct mentorship from named founding trainer Rama Chandra Rao Polamarasetti
- Modern curriculum adding **AI productivity tools** (Cursor, Antigravity IDEs, Lovable, Bolt.new, Vercel, Prompt Engineering) alongside Core/Advanced Java, Spring Boot, REST APIs, and SQL databases (MySQL, Oracle, Supabase)
- 4+ real-time projects from CLI → Desktop Swing/JavaFX → Static Web → Dynamic E-Commerce capstone
- Hybrid reach: physical training footprint in both **Hyderabad (Kondapur/KPHB)** and **Eluru (AP)** plus **live online**
- Internship Offer Letter on enrollment and Internship Certificate on completion
