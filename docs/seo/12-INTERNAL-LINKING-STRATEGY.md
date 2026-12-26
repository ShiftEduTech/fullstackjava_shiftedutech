# 12 — Internal Linking Strategy

## Current Single-Page Anchor Structure
All 8 sections are linked with real crawlable `<a href="#sectionId">` elements (validated by `npm run seo:links`):

| Section ID | Header Nav | Footer Nav | Primary CTA Links |
|---|---|---|---|
| `#home` | Logo + Home | Home | — |
| `#about` | Trainer | Trainer | — |
| `#courses` | Courses | Curriculum | Hero `View Curriculum` |
| `#projects` | Projects | Projects | — |
| `#testimonials` | Success | Reviews | — |
| `#placement` | — (kept compact on tablet) | Placement | — |
| `#faq` | — (kept compact on tablet) | FAQs | — |
| `#contact` | `Book Demo` CTA | Book Demo | Hero `Join Demo Class`, Courses `Enroll Now` |

## External & Resource Links
- Roadmap PDF (`/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf`) linked from both `Courses.tsx` and `Footer.tsx`.
- Google Maps (`https://share.google/AoRNyJz3Xge8wSQ73`) linked from `Contact.tsx` and `Footer.tsx`.
- Verified LinkedIn & Instagram profiles linked from `About.tsx` and `Footer.tsx`.

## Future Multi-Page Internal Linking Plan
When expanding beyond the single page:
- `/` links down to `/full-stack-java-syllabus`, `/full-stack-java-hyderabad-kphb`, `/full-stack-java-eluru`, `/projects`, and `/blog`.
- Every supporting article links contextually back to `/` (anchor variety), the matching location page, and `#contact` (demo conversion).
- Add `BreadcrumbList` schema once pages have depth ≥ 2.
