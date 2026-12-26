# 15 — Analytics Setup

## Built-In Privacy-Safe Implementation
- Utility: `src/utils/analytics.ts`
- Env template: `.env.example`
- **Dormant by default:** zero third-party requests are made unless `VITE_GA_MEASUREMENT_ID` matches `/^G-[A-Z0-9]+$/i`.
- Uses `anonymize_ip: true` and never sends PII (names, phone numbers, emails, form contents).

## Enabling GA4 (When Ready)
1. Create a GA4 property and Web Data Stream for `https://javacourse.melmaatech.in/`.
2. Copy `.env.example` → `.env.local` (or set in hosting build environment):
   ```env
   VITE_GA_MEASUREMENT_ID=G-YOURREALID
   ```
3. Rebuild (`npm run build`) and deploy.
4. In GA4 **Admin → Events / Key events**, mark primary lead events (`phone_click`, `email_click`, `roadmap_download`, and any Youform thank-you event once configured in Youform).

## Events Already Wired
| Event | Trigger | Parameters (Non-PII) |
|---|---|---|
| `cta_click` | Hero / Courses CTA buttons | `cta`, `destination` |
| `phone_click` | `tel:` links in Contact / Footer | `contact_id` |
| `email_click` | `mailto:` links in Contact / Footer | `contact_id` |
| `map_click` | Google Maps links in Contact / Footer | `contact_id` |
| `roadmap_download` | Roadmap PDF links in Courses / Footer | `asset` |
| `social_click` | LinkedIn / Instagram links in About / Footer | `network`, `profile` |
| `faq_open` | Expanding an FAQ accordion item | `faq_index` |

## Optional Tools (Do Not Enable Without Privacy Review)
- Microsoft Clarity (heatmaps/session replay) — add only with explicit consent/privacy policy if desired.
- Youform conversion redirect or webhook — configure directly in Youform dashboard (`0k4b6301`) to measure completed demo bookings accurately.
