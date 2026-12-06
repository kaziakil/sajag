# SAJAG (সজাগ) — Routing & Page Metadata Specification

| Field | Value |
| --- | --- |
| **Document ID** | `FE-07` |

---

## Route Inventory & Indexing Policy

| Route | Scope | Indexing (`robots.ts` / `sitemap.ts`) |
| :--- | :--- | :--- |
| `/` | Public Homepage & Unified Checker | Allowed & Indexed |
| `/learn`, `/learn/[slug]` | Awareness Centre & Guides | Allowed & Indexed |
| `/about`, `/privacy` | Trust, FAQ & Privacy Centre | Allowed & Indexed |
| `/report` | Anonymous Scam Reporting | Allowed (never stores/indexes user submissions) |
| `/admin`, `/api/*` | Staff Portal & API Endpoints | **Disallowed** in `src/app/robots.ts` |
| `/alerts` (`F-08`) | Verified Intel Directory | Deferred / Pending `DEC-037` |
