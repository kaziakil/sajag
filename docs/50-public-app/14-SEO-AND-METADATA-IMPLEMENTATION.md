# 14 — SEO and Metadata Implementation

**Work Package:** `ST06-PH16-WP01`

- Page titles and meta descriptions are configured per route (`RootLayout`, `/how-it-works`, `/terms`, `/help`, `/about`, `/privacy`, `/learn/*`).
- [src/app/sitemap.ts](../../src/app/sitemap.ts) dynamically includes all public routes (including `/how-it-works`, `/terms`, `/help`) plus published awareness slugs.
- [src/app/robots.ts](../../src/app/robots.ts) configures crawler rules without exposing `/admin/` or `/api/`.
- Zero fabricated ratings, fake reviews, or unsupported certifications.
