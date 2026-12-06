# SAJAG (সজাগ) — SEO & Metadata Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-09` |
| **Files** | `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` |

---

## Metadata & Indexing Rules

- **Root Metadata (`layout.tsx`):** `title: "SAJAG (সজাগ) — Digital Scam Verification"`, `description: APP_TAGLINE`, `<html lang="bn">`.
- **Robots (`robots.ts`):** Allows public pages (`/`, `/learn`, `/about`, `/privacy`, `/report`) and disallows `/admin` and `/api/`.
- **Sitemap (`sitemap.ts`):** Lists public static routes without exposing private/admin paths.
