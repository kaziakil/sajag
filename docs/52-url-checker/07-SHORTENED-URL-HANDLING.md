# 07 — Shortened URL Handling

**Work Package:** `ST06-PH18-WP01`  
**Implementation:** `src/server/url-processing/shorteners.ts`

Identifies known URL shorteners (`bit.ly`, etc.) and emits `URL_SHORTENER_DETECTED` warning without sending HTTP requests, following redirects, or calling third-party expansion services. The verdict explanation explicitly states that the final destination is unconfirmed.
