# 12 — Freshness, Expiry and Revocation

**Work Package:** `ST06-PH22-WP01`

`isIndicatorActive()` evaluates `expiresAt` against the current UTC timestamp and excludes expired, revoked, or withdrawn indicators from both active matching and public directory responses.
