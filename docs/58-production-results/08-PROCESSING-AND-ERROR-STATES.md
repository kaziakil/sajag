# 08 — Processing and Error States

**Work Package:** `ST06-PH24-WP01`  
**Implementation:** `src/components/results/ResultPageClient.tsx`

Explicitly distinguishes `invalid_id`, `storage_unconfigured` (when `DATABASE_URL` is unset), `not_found`, and `ready` states — never fabricating a verdict or converting missing data into `"No red flags found"`.
