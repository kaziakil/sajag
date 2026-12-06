# 12 — Public Navigation and Route Management

**Work Package:** `ST06-PH16-WP01`

- Primary navigation in `SiteHeader` routes cleanly to `/`, `/check/message`, `/check/url`, `/report`, `/learn`, and `/about`, with active-route `aria-current="page"` detection.
- `SiteFooter` exposes Explore, About/FAQ, and Trust & Privacy links.
- Admin (`/admin`) and internal developer (`/dev/design-system`) routes are excluded from public navigation.
- Missing routes render `src/app/not-found.tsx`.
