# SAJAG (সজাগ) — Project Directory & Module Structure

| Field | Value |
| --- | --- |
| **Document ID** | `FE-03` |

---

## Directory Responsibilities (`src/`)

| Path | Responsibility |
| :--- | :--- |
| `src/app/` | App Router pages (`/`, `/report`, `/learn`, `/learn/[slug]`, `/about`, `/privacy`, `/admin`), `layout.tsx`, `globals.css`, `not-found.tsx`, `error.tsx`, `robots.ts`, `sitemap.ts`, `api/v1/health/` |
| `src/components/ui/` | Reusable headless/styled primitives (`Button`, `Input`, `Textarea`, `Label`, `Card`, `Badge`, `Alert`, `Dialog`, `Skeleton`, `EmptyState`, `ErrorState`) |
| `src/components/layout/` | Global shells (`SiteHeader`, `SiteFooter`, `SajagLogoMark`, `AdminShell`) |
| `src/components/checker/` | Message/URL input workspace (`CheckerWorkspace`) |
| `src/components/results/` | 4-tier verdict presentation (`VerdictCard`) |
| `src/lib/api/` | Typed HTTP client (`client.ts`) |
| `src/lib/validation/` | Zod schemas (`api.ts`, `forms.ts`) |
| `src/lib/security/` | URL safety & defanging helpers (`sanitize.ts`) |
| `src/lib/localization/` | Bilingual dictionary & `LocaleProvider` (`dictionary.ts`, `context.tsx`) |
| `src/lib/mock-data/` & `src/lib/mock-services/` | Strictly isolated prototype fixtures & simulated services (to be retired as Stage 5 APIs land) |
| `src/config/` & `src/db/` & `src/server/` | Server-only env validation, Drizzle client, and health service |
