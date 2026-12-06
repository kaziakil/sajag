# Alerts and Awareness Integration

## 1. Shared Backend Sources
- **Public Scam Alerts (`app/(tabs)/alerts.tsx`):** Fetches `GET /api/v1/intelligence` (returning only approved, non-expired, non-revoked public alerts).
- **Awareness Centre (`app/(tabs)/learn.tsx`):** Fetches `GET /api/v1/awareness` (`src/app/api/v1/awareness/route.ts`) serving published articles, quizzes, glossary, and FAQs from `src/server/awareness/`.

Zero separate mobile content database is maintained.
