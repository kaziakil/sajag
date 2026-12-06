# 02 — Public Application Architecture

**Work Package:** `ST06-PH16-WP01`

SAJAG uses Next.js App Router (`src/app/`) with a shared `RootLayout` (`SiteHeader`, `<main id="main-content">`, `SiteFooter`, `LocaleProvider`, `MotionConfig`). Public routes (`/`, `/about`, `/how-it-works`, `/learn/*`, `/report`, `/privacy`, `/terms`, `/help`, `/check/*`, `/intelligence/*`) render as Server Components by default, keeping client JS minimal and isolated to interactive controls (`SiteHeader`, `CheckerWorkspace`, `Learn*Client`).
