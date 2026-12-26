# 09 — Structured Data Report

## Implementation Architecture
- Single unified `<script type="application/ld+json">` `@graph` in `index.html`.
- Consistent `@id` base: `https://javacourse.melmaatech.in/#...`
- All internal `@id` references verified automatically by `scripts/seo-audit.mjs` (zero dangling refs).

## Entity Graph
| Entity `@type` | `@id` | Purpose |
|---|---|---|
| `WebSite` | `#website` | Site identity, `inLanguage: en-IN`, `publisher -> #organization` |
| `ImageObject` | `#og-image` | `1200×630` branded share image (`og-image.png`) |
| `WebPage` | `#webpage` | Primary page, `dateModified: 2027-12-26`, `mainEntity -> #fullstack-java-course` |
| `EducationalOrganization`, `LocalBusiness` | `#organization` | ShiftEduTech NAP, `foundingDate: 2017`, `founder`, `sameAs`, `hasMap`, `address` (Hyderabad + Eluru), `areaServed`, 2 `contactPoint`s |
| `Person` | `#founder` | Rama Chandra Rao Polamarasetti, `worksFor -> #organization`, verified `sameAs` |
| `Course` | `#fullstack-java-course` | 16 `teaches` skills matching `Courses.tsx`, `inLanguage: ["en","te"]`, 2 `CourseInstance`s (`courseMode: ["onsite","online"]`, `courseWorkload: "P4M"`), `FreeTrial` `Offer` (`price: "0"`, `INR`) |
| `FAQPage` | `#faq` | 8 Q&As verified verbatim against `src/data/faqs.ts` |

## Schema.org Validity vs Google Rich Result Eligibility
- **`FAQPage`:** Valid Schema.org and safe to retain for semantic/AI comprehension; Google restricts visual FAQ rich results primarily to authoritative government and health sites.
- **`Course` / `CourseInstance`:** Valid Schema.org and useful for entity understanding and AI retrieval; Google retired specialized course-info rich result widgets/reports while maintaining carousel/list patterns via `ItemList` where applicable.
- **No fabricated properties:** Zero invented `aggregateRating`, `review`, tuition fee amounts, postal codes, or opening hours.

## Verification
- Validated by `npm run seo:validate` (JSON parse, `@id` resolution, `FAQPage` parity).
- External check pending post-deploy: Google Rich Results Test & Schema Markup Validator on `https://javacourse.melmaatech.in/`.
